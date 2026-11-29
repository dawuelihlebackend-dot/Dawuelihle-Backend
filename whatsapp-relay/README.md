# WhatsApp Business Cloud API — Cloudflare Worker + D1 Webhook Relay

Lightweight, high-performance Cloudflare Worker and D1 SQLite webhook relay designed to ingest incoming WhatsApp Business messages from Meta's Cloud API and queue them for the Dawuelihle CRM desktop app.

---

## 🏗️ Architecture

```
┌────────────────────────────────┐
│ Meta WhatsApp Cloud API        │
│ (Incoming customer messages)   │
└───────────────┬────────────────┘
                │ POST /webhook (Immediate 200 OK)
                ▼
┌────────────────────────────────┐
│ Cloudflare Worker (Edge)       │
│ - Webhook verification         │
│ - Message parsing & extraction │
└───────────────┬────────────────┘
                │ Stores into
                ▼
┌────────────────────────────────┐
│ Cloudflare D1 (SQLite)         │
│ table: incoming_messages       │
└───────────────┬────────────────┘
                │ GET /pull (Secured by Bearer RELAY_API_KEY)
                │ POST /ack (Confirms local SQLite storage)
                ▼
┌────────────────────────────────┐
│ Dawuelihle CRM Desktop App     │
│ - Background 15s Tokio poller  │
│ - Local SQLite storage         │
│ - Native OS notifications      │
└────────────────────────────────┘
```

---

## 🚀 Quick Setup & Deployment Guide

### Step 1: Install Dependencies
Open a terminal in the `whatsapp-relay` folder:
```bash
cd whatsapp-relay
npm install
```

---

### Step 2: Create Cloudflare D1 SQLite Database
Run the following wrangler command to create the D1 database:
```bash
npx wrangler d1 create whatsapp-relay-db
```

This output will display your unique `database_id`, for example:
```
[[d1_databases]]
binding = "DB"
database_name = "whatsapp-relay-db"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

Copy the `database_id` and paste it into `wrangler.toml`:
```toml
[[d1_databases]]
binding = "DB"
database_name = "whatsapp-relay-db"
database_id = "YOUR_ACTUAL_D1_DATABASE_ID"
```

---

### Step 3: Run Database Migrations
Initialize the `incoming_messages` table and performance indexes in your D1 database:

**For Remote (Production):**
```bash
npx wrangler d1 execute whatsapp-relay-db --file=./schema.sql
```

**For Local Development:**
```bash
npx wrangler d1 execute whatsapp-relay-db --local --file=./schema.sql
```

---

### Step 4: Configure Environment Secrets
Configure the required security secrets using Wrangler:

1. **Meta Webhook Verification Token** (matching the token you enter in Meta Developers Portal):
```bash
npx wrangler secret put META_VERIFY_TOKEN
```
*(Enter a secure random string, e.g. `dawuelihle_verify_secret_2026`)*

2. **Relay API Key** (used by Dawuelihle CRM desktop app to authenticate polling requests):
```bash
npx wrangler secret put RELAY_API_KEY
```
*(Enter a secure API key, e.g. `dwh_relay_sec_9941a87b`)*

---

### Step 5: Deploy the Worker
Deploy the relay worker to Cloudflare's global edge network:
```bash
npx wrangler deploy
```

Upon completion, Wrangler will output your live URL:
```
https://whatsapp-relay.<your-subdomain>.workers.dev
```

---

## 🔗 Meta WhatsApp Cloud API Webhook Setup

1. Go to the [Meta for Developers Portal](https://developers.facebook.com/).
2. Select your App → **WhatsApp** → **Configuration**.
3. Under **Webhook**, click **Edit**:
   - **Callback URL:** `https://whatsapp-relay.<your-subdomain>.workers.dev/webhook`
   - **Verify Token:** The exact value configured in `META_VERIFY_TOKEN`
4. Click **Verify and Save**.
5. Under **Webhook fields**, click **Manage** and subscribe to **`messages`**.

---

## 🔌 API Endpoints Reference

### 1. `GET /webhook`
Meta WhatsApp Webhook Verification Challenge.
- **Query Params:** `hub.mode=subscribe&hub.verify_token=<META_VERIFY_TOKEN>&hub.challenge=<CHALLENGE>`
- **Response:** `<CHALLENGE>` (HTTP 200)

### 2. `POST /webhook`
Receives WhatsApp Cloud API message payloads from Meta.
- **Payload:** Standard Meta WhatsApp Webhook JSON.
- **Behavior:** Parses `messages` array, extracts `id`, `phone_number_id`, `from_number`, `sender_name`, `message_type`, `body`, `media_id`, and `timestamp`, inserts them into D1 SQLite `incoming_messages`, and immediately responds with HTTP 200 OK.

### 3. `GET /pull`
Polled by Dawuelihle CRM Desktop App to retrieve unread/queued messages.
- **Headers:** `Authorization: Bearer <RELAY_API_KEY>`
- **Query Params:**
  - `phone_number_id` *(Required)*: WhatsApp Business Phone Number ID
  - `limit` *(Optional, default 100)*
  - `auto_ack` *(Optional, default false)*: If `true`, deletes returned messages immediately.
- **Response:**
```json
{
  "success": true,
  "count": 1,
  "messages": [
    {
      "id": "wamid.HBgLMjc3...",
      "phone_number_id": "100609346426...",
      "from_number": "27743190362",
      "sender_name": "Sipho Khumalo",
      "message_type": "text",
      "body": "Good day, I need emergency refrigeration repair.",
      "media_id": null,
      "timestamp": 1732721400,
      "created_at": "2026-11-27 16:50:00"
    }
  ]
}
```

### 4. `POST /ack`
Acknowledges messages after local CRM SQLite storage is confirmed.
- **Headers:** `Authorization: Bearer <RELAY_API_KEY>`
- **Body:**
```json
{
  "message_ids": [
    "wamid.HBgLMjc3..."
  ]
}
```
- **Response:**
```json
{
  "success": true,
  "acknowledged": 1,
  "deleted": 1
}
```

### 5. `GET /health`
Connection test endpoint.
- **Response:**
```json
{
  "status": "ok",
  "service": "whatsapp-relay",
  "version": "1.0.0",
  "d1_bound": true,
  "timestamp": 1732721400
}
```

---

## 🖥️ Connecting to Dawuelihle CRM Desktop

1. Open **Dawuelihle CRM**.
2. Navigate to **Settings** → **Email & Chat**.
3. Under **WhatsApp Business Cloud API**:
   - Check **Enable WhatsApp Incoming Relay**
   - **Webhook Relay URL:** `https://whatsapp-relay.<your-subdomain>.workers.dev`
   - **Relay API Key:** Your configured `RELAY_API_KEY`
   - **Phone Number ID:** Your Meta WhatsApp Phone Number ID
   - **Meta Permanent Access Token:** Your System User Token (for outbound replies)
4. Click **Test Relay Connection** to verify end-to-end communication.
5. Click **Save Email Settings**.
