/**
 * Cloudflare Worker + D1 SQLite Webhook Relay for WhatsApp Business Cloud API
 * 
 * Endpoints:
 *  - GET  /webhook : Meta Webhook Verification Challenge
 *  - POST /webhook : Ingestion of incoming WhatsApp Cloud API messages
 *  - GET  /pull    : Secured polling endpoint for desktop CRM (Authorization: Bearer <RELAY_API_KEY>)
 *  - POST /ack     : Acknowledges and clears processed messages from D1
 *  - GET  /health  : Health check & connection test endpoint
 */

export interface Env {
  DB: D1Database;
  META_VERIFY_TOKEN: string;
  RELAY_API_KEY: string;
}

export interface IncomingMessageRow {
  id: string;
  phone_number_id: string;
  from_number: string;
  sender_name: string | null;
  message_type: string;
  body: string | null;
  media_id: string | null;
  timestamp: number;
  created_at?: string;
}

// CORS headers helper
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders,
    },
  });
}

function verifyRelayAuth(request: Request, env: Env): boolean {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const token = authHeader.substring(7).trim();
  return Boolean(env.RELAY_API_KEY && token === env.RELAY_API_KEY);
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, ''); // normalize trailing slash

    // Handle OPTIONS for CORS
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // Health check / connection test endpoint
    if (pathname === '' || pathname === '/health') {
      const isAuthorized = verifyRelayAuth(request, env);
      return jsonResponse({
        status: 'ok',
        service: 'whatsapp-relay',
        version: '1.0.0',
        d1_bound: Boolean(env.DB),
        authorized: isAuthorized,
        timestamp: Math.floor(Date.now() / 1000),
      });
    }

    // ──────────────────────────────────────────────────────────
    // 1. GET /webhook — Meta WhatsApp Webhook Verification
    // ──────────────────────────────────────────────────────────
    if (request.method === 'GET' && pathname === '/webhook') {
      const mode = url.searchParams.get('hub.mode');
      const token = url.searchParams.get('hub.verify_token');
      const challenge = url.searchParams.get('hub.challenge');

      if (mode === 'subscribe' && token && token === env.META_VERIFY_TOKEN) {
        console.log('[Meta Webhook Verified]');
        return new Response(challenge || '', {
          status: 200,
          headers: { 'Content-Type': 'text/plain' },
        });
      }

      console.warn('[Meta Webhook Verification Failed] Invalid token or mode:', { mode, token });
      return new Response('Forbidden', { status: 403 });
    }

    // ──────────────────────────────────────────────────────────
    // 2. POST /webhook — Parse & Store Incoming Messages
    // ──────────────────────────────────────────────────────────
    if (request.method === 'POST' && pathname === '/webhook') {
      try {
        const bodyText = await request.text();
        if (!bodyText) {
          return new Response('Empty body', { status: 200 });
        }

        const payload: any = JSON.parse(bodyText);

        // Quick check for Meta object format
        if (payload.object === 'whatsapp_business_account' && Array.isArray(payload.entry)) {
          const insertStatements: D1PreparedStatement[] = [];

          for (const entry of payload.entry) {
            const changes = entry.changes || [];
            for (const change of changes) {
              if (change.field !== 'messages') continue;
              const val = change.value;
              if (!val) continue;

              const phoneNumberId = val.metadata?.phone_number_id || entry.id || 'unknown';
              const contacts = val.contacts || [];
              const contactMap: Record<string, string> = {};
              for (const c of contacts) {
                if (c.wa_id) {
                  contactMap[c.wa_id] = c.profile?.name || '';
                }
              }

              const messages = val.messages || [];
              for (const msg of messages) {
                const id = msg.id;
                const fromNumber = msg.from;
                const senderName = contactMap[fromNumber] || null;
                const messageType = msg.type || 'unknown';
                let body: string | null = null;
                let mediaId: string | null = null;

                // Extract body and media based on message type
                switch (messageType) {
                  case 'text':
                    body = msg.text?.body || '';
                    break;
                  case 'image':
                    body = msg.image?.caption || msg.image?.mime_type || '[Image]';
                    mediaId = msg.image?.id || null;
                    break;
                  case 'document':
                    body = msg.document?.filename || msg.document?.caption || '[Document]';
                    mediaId = msg.document?.id || null;
                    break;
                  case 'audio':
                  case 'voice':
                    body = msg.audio?.mime_type || msg.voice?.mime_type || '[Audio]';
                    mediaId = msg.audio?.id || msg.voice?.id || null;
                    break;
                  case 'video':
                    body = msg.video?.caption || msg.video?.mime_type || '[Video]';
                    mediaId = msg.video?.id || null;
                    break;
                  case 'location':
                    body = msg.location ? `Location: ${msg.location.name || ''} (${msg.location.latitude}, ${msg.location.longitude})` : '[Location]';
                    break;
                  case 'interactive':
                    body = msg.interactive?.button_reply?.title || msg.interactive?.list_reply?.title || '[Interactive Response]';
                    break;
                  case 'button':
                    body = msg.button?.text || '[Button Click]';
                    break;
                  default:
                    body = typeof msg[messageType] === 'object' ? JSON.stringify(msg[messageType]) : `[${messageType}]`;
                    mediaId = msg[messageType]?.id || null;
                }

                const timestamp = parseInt(msg.timestamp, 10) || Math.floor(Date.now() / 1000);

                if (id && fromNumber) {
                  insertStatements.push(
                    env.DB.prepare(
                      `INSERT OR IGNORE INTO incoming_messages (
                        id, phone_number_id, from_number, sender_name, message_type, body, media_id, timestamp
                      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
                    ).bind(
                      id,
                      phoneNumberId,
                      fromNumber,
                      senderName,
                      messageType,
                      body,
                      mediaId,
                      timestamp
                    )
                  );
                }
              }
            }
          }

          if (insertStatements.length > 0) {
            await env.DB.batch(insertStatements);
            console.log(`[WhatsApp Ingested] ${insertStatements.length} message(s) stored in D1.`);
          }
        }

        // Meta requires an immediate 200 OK response
        return new Response('EVENT_RECEIVED', { status: 200 });
      } catch (err: any) {
        console.error('[WhatsApp Ingest Error]', err);
        // Always return 200 so Meta does not continuously retry broken payloads
        return new Response('ERROR_ACK', { status: 200 });
      }
    }

    // ──────────────────────────────────────────────────────────
    // 3. GET /pull — Retrieve Queued Messages for Desktop CRM
    // ──────────────────────────────────────────────────────────
    if (request.method === 'GET' && pathname === '/pull') {
      if (!verifyRelayAuth(request, env)) {
        return jsonResponse({ error: 'Unauthorized: Invalid or missing RELAY_API_KEY' }, 401);
      }

      const phoneNumberId = url.searchParams.get('phone_number_id');
      if (!phoneNumberId) {
        return jsonResponse({ error: 'Missing required query parameter: phone_number_id' }, 400);
      }

      const limit = Math.min(parseInt(url.searchParams.get('limit') || '100', 10), 500);
      const autoAck = url.searchParams.get('auto_ack') === 'true' || url.searchParams.get('auto_ack') === '1';

      try {
        const query = await env.DB.prepare(
          `SELECT id, phone_number_id, from_number, sender_name, message_type, body, media_id, timestamp, created_at
           FROM incoming_messages
           WHERE phone_number_id = ?
           ORDER BY timestamp ASC
           LIMIT ?`
        ).bind(phoneNumberId, limit).all<IncomingMessageRow>();

        const messages = query.results || [];

        // If client requested auto_ack, clear returned rows immediately
        if (autoAck && messages.length > 0) {
          const ids = messages.map(m => m.id);
          const placeholders = ids.map(() => '?').join(',');
          await env.DB.prepare(`DELETE FROM incoming_messages WHERE id IN (${placeholders})`).bind(...ids).run();
        }

        return jsonResponse({
          success: true,
          count: messages.length,
          messages,
          auto_acked: autoAck,
        });
      } catch (err: any) {
        console.error('[D1 Pull Error]', err);
        return jsonResponse({ error: 'Database query failed', details: err.message }, 500);
      }
    }

    // ──────────────────────────────────────────────────────────
    // 4. POST /ack — Acknowledge & Delete Processed Messages
    // ──────────────────────────────────────────────────────────
    if (request.method === 'POST' && pathname === '/ack') {
      if (!verifyRelayAuth(request, env)) {
        return jsonResponse({ error: 'Unauthorized: Invalid or missing RELAY_API_KEY' }, 401);
      }

      try {
        const body: any = await request.json();
        const messageIds: string[] = Array.isArray(body?.message_ids) ? body.message_ids : [];

        if (messageIds.length === 0) {
          return jsonResponse({ success: true, deleted: 0, message: 'No message IDs provided' });
        }

        // Delete in batches of up to 100
        const batchSize = 100;
        let totalDeleted = 0;

        for (let i = 0; i < messageIds.length; i += batchSize) {
          const slice = messageIds.slice(i, i + batchSize);
          const placeholders = slice.map(() => '?').join(',');
          const res = await env.DB.prepare(`DELETE FROM incoming_messages WHERE id IN (${placeholders})`).bind(...slice).run();
          totalDeleted += (res.meta?.changes || slice.length);
        }

        return jsonResponse({
          success: true,
          acknowledged: messageIds.length,
          deleted: totalDeleted,
        });
      } catch (err: any) {
        console.error('[D1 Ack Error]', err);
        return jsonResponse({ error: 'Failed to acknowledge messages', details: err.message }, 500);
      }
    }

    return jsonResponse({ error: 'Not Found', path: pathname }, 404);
  },
};
