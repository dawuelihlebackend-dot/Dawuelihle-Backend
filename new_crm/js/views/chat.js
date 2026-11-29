/* ══════════════════════════════════════════════════════════════
   CLIENT CHAT, JOB TRACKING & BILLING WORKSPACE
   Linear-style 3-pane layout:
     Left  (240px) — Client/thread list with search & filter tabs
     Center (flex)  — Chronological thread: messages + doc cards
     Right (320px)  — Job pipeline, checklist & payment inspector
   ══════════════════════════════════════════════════════════════ */

/* ── LOCAL STATE ──────────────────────────────────────────── */
const CHAT_STATE = {
  selectedClientId: null,
  filter: 'all',           // 'all' | 'active' | 'unpaid'
  search: '',
  messages: {},            // { clientId: [msg, ...] }
  payments: {},            // { clientId: [pmt, ...] }
  checklistEdits: {},      // { jobId: [task, ...] }
};

/* ── COLLECTIONS stored alongside existing DB ─────────────── */
/* messages: { id, company_id, client_id, type: 'text'|'quote'|'invoice'|'job_card',
               doc_id, text, sender, created_at }
   payments:  { id, company_id, client_id, invoice_id, amount, method, reference, paid_at }
   Each stored in Firestore via API.save / API.del patterns                                 */

/* ── ICON HELPERS ─────────────────────────────────────────── */
const chatIco = {
  chat:    ph('chat',    { size: 18 }),
  chatFill:ph('chat',    { size: 18, weight: 'fill' }),
  paper:   ph('paper',   { size: 16 }),
  quote:   ph('filetext',{ size: 14 }),
  inv:     ph('filecheck',{size: 14 }),
  job:     ph('briefcase',{size: 14 }),
  pmt:     ph('dollar',  { size: 14 }),
  attach:  ph('paperclip',{size: 16 }),
  send:    ph('send',    { size: 16 }),
  plus:    ph('plus',    { size: 14 }),
  chevron: ph('caret',   { size: 12 }),
  check:   ph('check',   { size: 12 }),
  trash:   ph('trash',   { size: 14 }),
  pdf:     ph('download', {size: 14 }),
  wa:      ph('whatsapp',{ size: 14 }),
  mail:    ph('mail',    { size: 14 }),
  edit:    ph('edit',    { size: 14 }),
  filter:  ph('funnel',  { size: 14 }),
  circle:  ph('circle',  { size: 14 }),
  circleFill: ph('circle',{ size: 14, weight:'fill' }),
  chevronRight: ph('caret-right',{size:12}),
};

/* ── MAIN RENDER ──────────────────────────────────────────── */
function renderChat() {
  // Write directly into content-inner (bypass el() redirect to avoid layout issues)
  const wrap = document.getElementById('content-inner') || document.getElementById('content');
  if (!wrap) return;

  // Ensure parent #content has chat-active class for CSS overrides
  const contentEl = document.getElementById('content');
  if (contentEl) contentEl.classList.add('chat-active');

  wrap.innerHTML = `
    <div class="chat-workspace">
      <div class="chat-left" id="chat-left"></div>
      <div class="chat-center" id="chat-center">
        <div class="chat-empty-state">
          ${ph('chats', { size: 40 })}
          <p>Select a client to open their workspace</p>
        </div>
      </div>
      <div class="chat-right" id="chat-right"></div>
    </div>
  `;
  _renderClientList();

  if (CHAT_STATE.selectedClientId) {
    _renderThread();
    _renderJobInspector();
  } else if (DB.clients && DB.clients.length > 0) {
    const firstClient = DB.clients[0];
    CHAT_STATE.selectedClientId = firstClient.id;
    _renderClientList();
    _renderThread();
    _renderJobInspector();
    Promise.all([_loadMessages(firstClient.id), _loadPayments(firstClient.id)]).then(() => {
      _renderThread();
      _renderJobInspector();
    });
  } else {
    _renderJobInspector();
  }
}

/* ═══════════════════════════════════════════════════════════
   LEFT PANE — Client / Thread List
   ═══════════════════════════════════════════════════════════ */
function _getFilteredClients() {
  const { filter, search } = CHAT_STATE;
  let clients = [...(DB.clients || [])];
  if (search) {
    const q = search.toLowerCase();
    clients = clients.filter(c =>
      (c.name || '').toLowerCase().includes(q) ||
      (c.company || '').toLowerCase().includes(q) ||
      (c.phone || '').toLowerCase().includes(q)
    );
  }
  if (filter === 'active') {
    const activeClientIds = new Set([
      ...(DB.job_cards || []).filter(j => j.status === 'In Progress' || j.status === 'Pending').map(j => j.client_id),
      ...(DB.quotes || []).filter(q => q.status === 'Pending' || q.status === 'Sent').map(q => q.client_id)
    ]);
    clients = clients.filter(c => activeClientIds.has(c.id));
  }
  if (filter === 'unpaid') {
    const unpaidIds = new Set(
      (DB.invoices || []).filter(i => i.status === 'Unpaid' || i.status === 'Overdue').map(i => i.client_id)
    );
    clients = clients.filter(c => unpaidIds.has(c.id));
  }
  return clients;
}

window.setChatFilter = async function(filter) {
  CHAT_STATE.filter = filter;
  const filtered = _getFilteredClients();
  const currentStillInList = filtered.some(c => c.id === CHAT_STATE.selectedClientId);
  if (!currentStillInList) {
    CHAT_STATE.selectedClientId = filtered.length ? filtered[0].id : null;
  }
  _renderClientList();
  _renderThread();
  _renderJobInspector();
  if (CHAT_STATE.selectedClientId) {
    await Promise.all([
      _loadMessages(CHAT_STATE.selectedClientId),
      _loadPayments(CHAT_STATE.selectedClientId)
    ]);
    _renderThread();
    _renderJobInspector();
  }
};

window.selectChatClient = async function(clientId) {
  if (CHAT_STATE.selectedClientId === clientId) return;
  CHAT_STATE.selectedClientId = clientId;
  _renderClientList();
  _renderThread();
  _renderJobInspector();
  await Promise.all([
    _loadMessages(clientId),
    _loadPayments(clientId)
  ]);
  _renderThread();
  _renderJobInspector();
};

function _renderClientList() {
  const pane = el('chat-left');
  if (!pane) return;

  const { filter, search } = CHAT_STATE;
  const clients = _getFilteredClients();

  pane.innerHTML = `
    <div class="cl-header">
      <div style="display:flex;align-items:center;justify-content:space-between;padding:0 1rem;margin-bottom:10px;">
        <span style="font-size:0.8rem;font-weight:600;color:var(--t1);">Clients</span>
        <span class="badge b-gray">${clients.length}</span>
      </div>
      <div class="cl-search">
        ${ph('magnifying-glass', { size: 14 })}
        <input type="text" id="chat-search" placeholder="Search clients…" value="${esc(search)}" autocomplete="off" />
      </div>
      <div class="cl-tabs">
        <button type="button" class="cl-tab${filter==='all'?' active':''}" data-filter="all" onclick="setChatFilter('all')">All</button>
        <button type="button" class="cl-tab${filter==='active'?' active':''}" data-filter="active" onclick="setChatFilter('active')">Active Jobs</button>
        <button type="button" class="cl-tab${filter==='unpaid'?' active':''}" data-filter="unpaid" onclick="setChatFilter('unpaid')">Unpaid</button>
      </div>
    </div>
    <div class="cl-list" id="cl-list">
      ${clients.length ? clients.map(c => _clientThread(c)).join('') : `
        <div style="padding:2rem 1rem;text-align:center;color:var(--t3);font-size:12px;">No clients match</div>
      `}
    </div>
  `;

  // Search input
  const searchInput = document.getElementById('chat-search');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      CHAT_STATE.search = e.target.value;
      const filtered = _getFilteredClients();
      if (!filtered.some(c => c.id === CHAT_STATE.selectedClientId)) {
        CHAT_STATE.selectedClientId = filtered.length ? filtered[0].id : null;
        _renderThread();
        _renderJobInspector();
      }
      _renderClientList();
    });
  }
}

function _clientThread(c) {
  const isActive = CHAT_STATE.selectedClientId === c.id;
  const hasUnpaid = (DB.invoices || []).some(i => i.client_id === c.id && (i.status === 'Unpaid' || i.status === 'Overdue'));
  const hasActiveJob = (DB.job_cards || []).some(j => j.client_id === c.id && (j.status === 'In Progress' || j.status === 'Pending'));
  const msgs = (CHAT_STATE.messages[c.id] || []);
  const lastMsg = msgs[msgs.length - 1];
  const lastActivity = lastMsg?.created_at || c.updated_at || '';
  const initials = (c.name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

  return `
    <div class="cl-row${isActive ? ' active' : ''}" data-client-id="${c.id}" onclick="selectChatClient('${c.id}')">
      <div class="cl-avatar">${initials}</div>
      <div class="cl-meta">
        <div class="cl-name-row">
          <span class="cl-name">${esc(c.name || '—')}</span>
          <span class="cl-time">${_shortDate(lastActivity)}</span>
        </div>
        <div class="cl-preview">${esc(c.company || c.phone || '—')}</div>
        <div class="cl-pills" style="margin-top:3px;display:flex;gap:4px;">
          ${hasActiveJob ? `<span class="badge b-blue" style="font-size:10px;padding:1px 5px;">Job</span>` : ''}
          ${hasUnpaid  ? `<span class="badge b-red"  style="font-size:10px;padding:1px 5px;">Unpaid</span>` : ''}
        </div>
      </div>
    </div>
  `;
}

/* ═══════════════════════════════════════════════════════════
   CENTER PANE — Thread (Messages + Document Cards)
   ═══════════════════════════════════════════════════════════ */
function _renderThread() {
  const center = el('chat-center');
  if (!center) return;
  const clientId = CHAT_STATE.selectedClientId;
  if (!clientId) return;

  const client = DB.clients.find(c => c.id === clientId) || {};

  // Build thread items: messages + documents, sorted by date
  const msgs   = (CHAT_STATE.messages[clientId] || []).map(m => ({ ...m, _kind: 'msg' }));
  const docs   = [
    ...(DB.quotes    || []).filter(d => d.client_id === clientId).map(d => ({ ...d, _kind: 'doc', _type: 'quote' })),
    ...(DB.invoices  || []).filter(d => d.client_id === clientId).map(d => ({ ...d, _kind: 'doc', _type: 'invoice' })),
    ...(DB.job_cards || []).filter(d => d.client_id === clientId).map(d => ({ ...d, _kind: 'doc', _type: 'job_card' })),
  ];
  const thread = [...msgs, ...docs].sort((a, b) => (a.created_at || '').localeCompare(b.created_at || ''));

  center.innerHTML = `
    <div class="ct-header">
      <div style="display:flex;align-items:center;gap:10px;">
        <div class="cl-avatar" style="width:30px;height:30px;font-size:11px;">
          ${(client.name || 'U').split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
        </div>
        <div>
          <div style="font-size:13px;font-weight:600;color:var(--t1);">${esc(client.name || '—')}</div>
          <div style="font-size:11px;color:var(--t3);">${esc(client.company || client.phone || '')}</div>
        </div>
      </div>
      <div style="display:flex;gap:6px;">
        <button class="btn btn-secondary btn-sm" onclick="openClientHistoryModal('${clientId}')" title="History & Notes">
          ${ph('clock-counter-clockwise', { size: 14 })} Notes
        </button>
      </div>
    </div>

    <div class="ct-thread" id="ct-thread">
      ${thread.length ? thread.map(item =>
          item._kind === 'msg' ? _renderMsgBubble(item) : _renderDocCard(item, clientId)
        ).join('') :
        `<div class="ct-empty">${ph('chat-centered-dots', { size: 32 })}<p>No activity yet. Send a message or create a document below.</p></div>`
      }
    </div>

    <div class="ct-composer" id="ct-composer">
      <div class="ct-composer-actions">
        <button class="composer-action-btn" data-action="quote"   title="New Quote">
          ${ph('file-text', { size: 14 })} <span>Quote</span>
        </button>
        <button class="composer-action-btn" data-action="invoice" title="New Invoice">
          ${ph('receipt', { size: 14 })} <span>Invoice</span>
        </button>
        <button class="composer-action-btn" data-action="job_card" title="New Job Card">
          ${ph('briefcase', { size: 14 })} <span>Job Card</span>
        </button>
      </div>
      <div class="ct-input-row">
        <textarea id="chat-msg-input" class="ct-textarea" placeholder="Type a message…" rows="1"></textarea>
        <button class="ct-send-btn" id="ct-send-btn" title="Send">
          ${ph('paper-plane-tilt', { size: 16, weight: 'fill' })}
        </button>
      </div>
    </div>
  `;

  // Auto-scroll thread to bottom
  const threadEl = document.getElementById('ct-thread');
  if (threadEl) threadEl.scrollTop = threadEl.scrollHeight;

  // Textarea auto-resize
  const textarea = document.getElementById('chat-msg-input');
  if (textarea) {
    textarea.addEventListener('input', () => {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    });
    textarea.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        _sendMessage();
      }
    });
  }

  // Send button
  const sendBtn = document.getElementById('ct-send-btn');
  if (sendBtn) sendBtn.addEventListener('click', _sendMessage);

  // Composer action buttons
  center.querySelectorAll('.composer-action-btn').forEach(btn => {
    btn.addEventListener('click', () => openDocSlideOver(btn.dataset.action, clientId));
  });

  // Wire doc card buttons (delegated)
  center.querySelectorAll('[data-chat-preview]').forEach(btn => {
    btn.addEventListener('click', e => {
      const type = btn.dataset.chatPreview;
      const id   = btn.dataset.chatId;
      const record = _findDoc(type, id);
      if (record) openDocPreview(type, record);
    });
  });

  center.querySelectorAll('[data-chat-send-doc]').forEach(btn => {
    btn.addEventListener('click', e => {
      const type = btn.dataset.chatSendDoc;
      const id   = btn.dataset.chatId;
      const record = _findDoc(type, id);
      if (record) openSendModal(type, record);
    });
  });

  center.querySelectorAll('[data-chat-wa]').forEach(btn => {
    btn.addEventListener('click', () => {
      const clientPhone = client.phone?.replace(/[^+\d]/g,'');
      if (clientPhone) window.open(`https://wa.me/${clientPhone}`, '_blank');
      else toast('No phone on file', 'danger');
    });
  });

  center.querySelectorAll('[data-chat-status]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const type = btn.dataset.chatStatus;
      const id   = btn.dataset.chatId;
      const status = btn.dataset.status;
      const rec = _findDoc(type, id);
      if (!rec) return;
      rec.status = status;
      await API.save(WF_CFG[type]?.key || type, rec);
      // Fire OS notification
      _notifyOS(`Status Updated`, `${type.replace('_',' ')} marked as ${status}`);
      toast(`Marked as ${status}`);
      _renderThread();
      _renderJobInspector();
    });
  });
}

function _renderMsgBubble(msg) {
  const isMe = msg.sender === DB.currentUser?.id || msg.sender === DB.currentUser?.email;
  const isWA = msg.channel === 'whatsapp';
  return `
    <div class="ct-bubble-wrap ${isMe ? 'me' : 'them'}">
      <div class="ct-bubble ${isMe ? 'bubble-me' : 'bubble-them'}" style="${isWA ? 'border-left: 3px solid #25D366;' : ''}">
        ${isWA ? `<div style="display:flex;align-items:center;gap:4px;font-size:10px;font-weight:600;color:#25D366;margin-bottom:3px;">
          ${ph('whatsapp', { size: 12 })} <span>WhatsApp • ${esc(msg.sender || 'Customer')}</span>
        </div>` : ''}
        <div class="bubble-text">${esc(msg.text || '')}</div>
        <div class="bubble-time">${_shortDate(msg.created_at)}</div>
      </div>
    </div>
  `;
}

function _renderDocCard(doc, clientId) {
  const type = doc._type;
  const cfg = WF_CFG[type] || {};
  const total = sumLI(doc.line_items);
  const statusCls = badgeCls(doc.status);

  const typeLabel = type === 'quote' ? 'Quote' : type === 'invoice' ? 'Invoice' : 'Job Card';
  const typeIcon  = type === 'quote'
    ? ph('file-text', { size: 14 })
    : type === 'invoice'
    ? ph('receipt',   { size: 14 })
    : ph('briefcase', { size: 14 });

  // Next status quick-action
  const nextStatus = _nextDocStatus(type, doc.status);

  return `
    <div class="ct-doc-card" data-doc-type="${type}" data-doc-id="${doc.id}">
      <div class="doc-card-hdr">
        <div style="display:flex;align-items:center;gap:6px;">
          <span style="color:var(--t3)">${typeIcon}</span>
          <span class="doc-card-label">${typeLabel}</span>
          <span class="badge b-gray" style="font-size:10px;">${esc(doc.doc_num || doc.id?.slice(0,6)?.toUpperCase() || '')}</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <span class="badge ${statusCls}"><span class="bdot"></span>${esc(doc.status || 'Draft')}</span>
          <span class="doc-card-time">${_shortDate(doc.created_at)}</span>
        </div>
      </div>
      <div class="doc-card-body">
        <div class="doc-card-title">${esc(doc.title || '—')}</div>
        ${(doc.line_items || []).slice(0, 3).map(li => `
          <div class="doc-li-row">
            <span>${esc(li.description || li.desc || li.name || 'Item')}</span>
            <span class="fw7">${cur((li.quantity || li.qty || 1) * (li.price || li.rate || 0))}</span>
          </div>
        `).join('')}
        ${(doc.line_items || []).length > 3 ? `<div class="doc-li-row" style="color:var(--t3);font-size:11px;">+${(doc.line_items||[]).length - 3} more items…</div>` : ''}
        <div class="doc-card-total">
          <span>Total</span>
          <span class="fw7" style="font-size:1rem">${cur(total)}</span>
        </div>
      </div>
      <div class="doc-card-footer">
        <button class="btn btn-secondary btn-sm" data-chat-preview="${type}" data-chat-id="${doc.id}">
          ${ph('eye', { size: 13 })} Preview
        </button>
        <button class="btn btn-secondary btn-sm" data-chat-send-doc="${type}" data-chat-id="${doc.id}">
          ${ph('paper-plane-tilt', { size: 13 })} Send
        </button>
        <button class="btn btn-secondary btn-sm" data-chat-wa data-chat-id="${doc.id}" title="WhatsApp">
          ${ph('whatsapp', { size: 13 })}
        </button>
        ${nextStatus ? `
          <button class="btn btn-primary btn-sm" data-chat-status="${type}" data-chat-id="${doc.id}" data-status="${nextStatus}">
            ${_statusIcon(nextStatus)} ${nextStatus}
          </button>
        ` : ''}
      </div>
    </div>
  `;
}

function _nextDocStatus(type, current) {
  const flows = {
    quote:    { Draft: 'Sent', Sent: 'Accepted', Pending: 'Accepted' },
    invoice:  { Draft: 'Sent', Unpaid: 'Paid', Overdue: 'Paid' },
    job_card: { Pending: 'In Progress', 'In Progress': 'Completed' },
  };
  return (flows[type] || {})[current] || null;
}

function _statusIcon(status) {
  if (status === 'Paid' || status === 'Completed' || status === 'Accepted') return ph('check-circle', { size: 13 });
  if (status === 'In Progress') return ph('play-circle', { size: 13 });
  return ph('arrow-right', { size: 13 });
}

function _findDoc(type, id) {
  const key = WF_CFG[type]?.key || type;
  return (DB[key] || []).find(d => d.id === id) || null;
}

/* ── Send plain text message ─────────────────────────────── */
async function _sendMessage() {
  const textarea = document.getElementById('chat-msg-input');
  const text = (textarea?.value || '').trim();
  if (!text || !CHAT_STATE.selectedClientId) return;

  const msg = {
    id: genId(),
    company_id: DB.currentUser?.company_id,
    client_id: CHAT_STATE.selectedClientId,
    type: 'text',
    text,
    sender: DB.currentUser?.id || DB.currentUser?.email,
    created_at: new Date().toISOString(),
  };

  if (!CHAT_STATE.messages[CHAT_STATE.selectedClientId]) {
    CHAT_STATE.messages[CHAT_STATE.selectedClientId] = [];
  }
  CHAT_STATE.messages[CHAT_STATE.selectedClientId].push(msg);

  // Persist to Firestore
  try { await fbDb.collection('messages').doc(msg.id).set(msg); } catch (e) {}

  textarea.value = '';
  textarea.style.height = 'auto';
  _renderThread();
}

/* ── Load messages from Firestore & Local SQLite for current client ─────── */
async function _loadMessages(clientId) {
  let list = [];
  try {
    const snap = await fbDb.collection('messages')
      .where('company_id', '==', DB.currentUser?.company_id)
      .where('client_id', '==', clientId)
      .get();
    list = snap.docs.map(d => d.data());
  } catch (e) {
    list = [];
  }

  // Also merge local SQLite messages if running in Tauri desktop mode
  if (window.__TAURI_INTERNALS__ && window.__TAURI_INTERNALS__.invoke) {
    try {
      const localMsgs = await window.__TAURI_INTERNALS__.invoke('get_whatsapp_messages', { clientId });
      if (Array.isArray(localMsgs) && localMsgs.length) {
        const existingIds = new Set(list.map(m => m.id));
        for (const lm of localMsgs) {
          if (!existingIds.has(lm.id)) {
            list.push({
              id: lm.id,
              client_id: lm.client_id,
              sender: lm.sender_name || lm.from_number,
              text: lm.text,
              channel: lm.channel || 'whatsapp',
              created_at: lm.created_at || (lm.timestamp ? new Date(lm.timestamp * 1000).toISOString() : new Date().toISOString()),
            });
          }
        }
      }
    } catch (err) {
      console.warn('[Chat] SQLite local messages load non-fatal error:', err);
    }
  }

  CHAT_STATE.messages[clientId] = list.sort((a, b) => (a.created_at || '').localeCompare(b.created_at || ''));
}

// Global listener for live incoming WhatsApp messages via Tauri event emitter
if (typeof window !== 'undefined' && !window._waListenerAttached) {
  window._waListenerAttached = true;
  if (window.__TAURI__ && window.__TAURI__.event) {
    window.__TAURI__.event.listen('whatsapp-message-received', (event) => {
      const data = event.payload;
      if (data && data.client_id) {
        if (typeof CHAT_STATE !== 'undefined' && CHAT_STATE.selectedClientId === data.client_id) {
          _loadMessages(data.client_id).then(() => _renderThread());
        } else if (typeof _renderClientList === 'function') {
          _renderClientList();
        }
      }
    });
  }
}

/* ── Load payments from Firestore for current client ──────── */
async function _loadPayments(clientId) {
  try {
    const snap = await fbDb.collection('payments')
      .where('company_id', '==', DB.currentUser?.company_id)
      .where('client_id', '==', clientId)
      .get();
    CHAT_STATE.payments[clientId] = snap.docs.map(d => d.data());
  } catch (e) {
    CHAT_STATE.payments[clientId] = [];
  }
}

/* ═══════════════════════════════════════════════════════════
   RIGHT PANE — Job Pipeline, Checklist & Payment Inspector
   ═══════════════════════════════════════════════════════════ */
function _renderJobInspector() {
  const pane = el('chat-right');
  if (!pane) return;
  const clientId = CHAT_STATE.selectedClientId;
  if (!clientId) {
    pane.innerHTML = `
      <div style="padding:3rem 1.5rem;text-align:center;color:var(--t3);display:flex;flex-direction:column;align-items:center;gap:12px;">
        ${ph('briefcase', { size: 36 })}
        <div style="font-size:13px;font-weight:600;color:var(--t2);">No Client Selected</div>
        <div style="font-size:11px;line-height:1.4;">Select a client from the left pane to view their job pipeline, checklist, and payment tracker.</div>
      </div>
    `;
    return;
  }

  const client   = DB.clients.find(c => c.id === clientId) || {};
  const jobs     = (DB.job_cards || []).filter(j => j.client_id === clientId);
  const invoices = (DB.invoices  || []).filter(i => i.client_id === clientId);
  const payments = (CHAT_STATE.payments[clientId] || []);
  const quotes   = (DB.quotes    || []).filter(q => q.client_id === clientId);

  const totalInvoiced = invoices.reduce((s, i) => s + sumLI(i.line_items), 0);
  const totalPaid     = payments.reduce((s, p) => s + (Number(p.amount) || 0), 0);
  const balance       = totalInvoiced - totalPaid;

  const pipelineStages = ['Quoted', 'Job Card Issued', 'In Progress', 'Completed'];

  // Determine overall client stage
  const hasCompletedJob  = jobs.some(j => j.status === 'Completed');
  const hasInProgressJob = jobs.some(j => j.status === 'In Progress');
  const hasJobCard       = jobs.length > 0;
  const hasQuote         = quotes.length > 0;
  let currentStageIdx = 0;
  if (hasQuote)         currentStageIdx = 1;
  if (hasJobCard)       currentStageIdx = 1;
  if (hasInProgressJob) currentStageIdx = 2;
  if (hasCompletedJob)  currentStageIdx = 3;

  pane.innerHTML = `
    <div class="cr-section cr-pipeline-section">
      <div class="cr-sec-title">${ph('path', { size: 14 })} Job Pipeline</div>
      <div class="cr-pipeline">
        ${pipelineStages.map((stage, i) => `
          <div class="cr-stage ${i <= currentStageIdx ? 'done' : ''} ${i === currentStageIdx ? 'current' : ''}">
            <div class="cr-stage-dot">${i < currentStageIdx ? ph('check', { size: 10, weight: 'bold' }) : ''}</div>
            <div class="cr-stage-label">${stage}</div>
          </div>
          ${i < pipelineStages.length - 1 ? `<div class="cr-stage-line ${i < currentStageIdx ? 'done' : ''}"></div>` : ''}
        `).join('')}
      </div>
    </div>

    ${jobs.length > 0 ? `
    <div class="cr-section">
      <div class="cr-sec-title">${ph('briefcase', { size: 14 })} Job Cards (${jobs.length})</div>
      ${jobs.map(j => _renderJobChecklist(j)).join('')}
    </div>` : ''}

    <div class="cr-section cr-payment-section">
      <div class="cr-sec-title">${ph('currency-dollar', { size: 14 })} Payment Tracker</div>
      <div class="cr-payment-grid">
        <div class="cr-pmt-item">
          <div class="cr-pmt-lbl">Total Invoiced</div>
          <div class="cr-pmt-val">${cur(totalInvoiced)}</div>
        </div>
        <div class="cr-pmt-item">
          <div class="cr-pmt-lbl">Amount Paid</div>
          <div class="cr-pmt-val" style="color:var(--green)">${cur(totalPaid)}</div>
        </div>
        <div class="cr-pmt-item" style="grid-column:1/-1;border-top:1px solid var(--bdr);padding-top:8px;margin-top:4px;">
          <div class="cr-pmt-lbl">Balance Due</div>
          <div class="cr-pmt-val" style="color:${balance > 0 ? 'var(--red)' : 'var(--green)'};font-size:1.2rem;font-weight:700;">${cur(balance)}</div>
        </div>
      </div>

      ${payments.length > 0 ? `
        <div class="cr-pmt-history">
          ${payments.map(p => `
            <div class="cr-pmt-row">
              <div>
                <div style="font-size:12px;font-weight:500;color:var(--t1);">${cur(Number(p.amount)||0)}</div>
                <div style="font-size:11px;color:var(--t3);">${esc(p.method||'Cash')} · ${_shortDate(p.paid_at)}</div>
              </div>
              ${p.reference ? `<span class="badge b-gray" style="font-size:10px;">${esc(p.reference)}</span>` : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}

      <button class="btn btn-primary btn-sm btn-full" style="margin-top:10px;" onclick="openRecordPaymentModal('${clientId}')">
        ${ph('plus', { size: 13 })} Record Payment
      </button>
    </div>

    <div class="cr-section">
      <div class="cr-sec-title">${ph('files', { size: 14 })} Documents</div>
      <div style="display:flex;flex-direction:column;gap:4px;">
        ${[...quotes.map(q=>({...q,_type:'quote',_coll:'quotes'})), ...invoices.map(i=>({...i,_type:'invoice',_coll:'invoices'})), ...jobs.map(j=>({...j,_type:'job_card',_coll:'job_cards'}))].map(d => `
          <div class="cr-doc-row" onclick="openDocPreview('${d._type}', (DB['${d._coll}']||[]).find(x=>x.id==='${d.id}'))">
            ${d._type === 'quote' ? ph('file-text',{size:13}) : d._type==='invoice' ? ph('receipt',{size:13}) : ph('briefcase',{size:13})}
            <span style="flex:1;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d.title||'—')}</span>
            <span class="badge ${badgeCls(d.status)}" style="font-size:10px;">${esc(d.status||'')}</span>
          </div>
        `).join('')}
        ${(quotes.length + invoices.length + jobs.length) === 0 ? `<div style="font-size:12px;color:var(--t3);text-align:center;padding:8px 0;">No documents yet</div>` : ''}
      </div>
    </div>
  `;

  // Checklist toggles
  pane.querySelectorAll('.cr-task-check').forEach(cb => {
    cb.addEventListener('change', () => _toggleTask(cb.dataset.jobId, cb.dataset.taskIdx, cb.checked));
  });
}

function _renderJobChecklist(job) {
  const checklist = job.checklist || [];
  const done = checklist.filter(t => t.done).length;
  const pct  = checklist.length ? Math.round((done / checklist.length) * 100) : 0;

  return `
    <div class="cr-job-card">
      <div class="cr-job-header">
        <div>
          <div style="font-size:12px;font-weight:600;color:var(--t1);">${esc(job.title||'Job Card')}</div>
          <div style="margin-top:2px;"><span class="badge ${badgeCls(job.status)}" style="font-size:10px;"><span class="bdot"></span>${esc(job.status)}</span></div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:11px;color:var(--t3);">${done}/${checklist.length} tasks</div>
        </div>
      </div>
      ${checklist.length > 0 ? `
        <div class="cr-progress-bar">
          <div class="cr-progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="cr-checklist">
          ${checklist.map((task, i) => `
            <label class="cr-task">
              <input type="checkbox" class="cr-task-check" data-job-id="${job.id}" data-task-idx="${i}" ${task.done ? 'checked' : ''}>
              <span class="cr-task-label ${task.done ? 'done' : ''}">${esc(task.text || task.label || '')}</span>
            </label>
          `).join('')}
        </div>
      ` : `<div style="font-size:11px;color:var(--t3);margin-top:4px;">No checklist items</div>`}
    </div>
  `;
}

async function _toggleTask(jobId, taskIdx, checked) {
  const job = (DB.job_cards || []).find(j => j.id === jobId);
  if (!job) return;
  if (!job.checklist) job.checklist = [];
  if (job.checklist[taskIdx]) job.checklist[taskIdx].done = checked;
  // Auto-advance status
  const allDone = job.checklist.every(t => t.done);
  if (allDone && job.status === 'In Progress') job.status = 'Completed';
  await API.save('job_cards', job);
  _renderJobInspector();
}

/* ═══════════════════════════════════════════════════════════
   SLIDE-OVER MODAL — New Quote / Invoice / Job Card
   ═══════════════════════════════════════════════════════════ */
function openDocSlideOver(type, clientId) {
  const cfg = WF_CFG[type] || {};
  const client = DB.clients.find(c => c.id === clientId) || {};
  const statuses = cfg.statuses || ['Draft'];

  // Checklist UI only for job_cards
  const checklistSection = type === 'job_card' ? `
    <div class="fg" style="margin-top:12px;">
      <label class="lbl">Checklist Tasks (one per line)</label>
      <textarea class="fc" id="slide-checklist" placeholder="Check refrigerant levels&#10;Test thermostat&#10;Clean filters" rows="4"></textarea>
    </div>
  ` : '';

  const scheduledSection = type === 'job_card' ? `
    <div class="fr">
      <div class="fg"><label class="lbl">Scheduled Date</label><input class="fc" type="date" id="slide-sched" value="${today()}"/></div>
      <div class="fg"><label class="lbl">Assigned To</label>
        <select class="fc" id="slide-user"><option value="">Select user…</option>
          ${(DB.users||[]).map(u=>`<option value="${u.id}">${esc(u.display_name||u.email)}</option>`).join('')}
        </select>
      </div>
    </div>
  ` : '';

  showModal(`
    <div class="mod-hdr">
      <div class="mod-title">New ${type === 'quote' ? 'Quote' : type === 'invoice' ? 'Invoice' : 'Job Card'}</div>
      <button class="mod-close btn btn-secondary btn-ico btn-sm">${ph('x', {size:14})}</button>
    </div>
    <div class="mod-body" style="overflow-y:auto;max-height:70vh;">
      <div class="fr">
        <div class="fg"><label class="lbl">Title</label><input class="fc" id="slide-title" placeholder="e.g. AC Service – ${esc(client.name||'')}" value=""/></div>
        <div class="fg"><label class="lbl">Status</label>
          <select class="fc" id="slide-status">
            ${statuses.map(s=>`<option value="${s}">${s}</option>`).join('')}
          </select>
        </div>
      </div>
      ${scheduledSection}
      <div class="fg" style="margin-top:4px;"><label class="lbl">Notes</label><textarea class="fc" id="slide-notes" rows="2" placeholder="Internal notes…"></textarea></div>
      <div id="slide-li-wrap">${liEditorHTML([])}</div>
      ${checklistSection}
    </div>
    <div class="mod-ftr" style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn btn-secondary mod-close">Cancel</button>
      <button class="btn btn-primary" id="slide-save-btn">
        ${ph('paper-plane-tilt', {size:14})} Create & Insert into Thread
      </button>
    </div>
  `, { lg: true });

  // Wire LI
  wireLIModal();

  document.getElementById('slide-save-btn')?.addEventListener('click', async () => {
    const title  = document.getElementById('slide-title')?.value?.trim();
    if (!title) { toast('Title is required', 'danger'); return; }

    const lineItems = collectLI();
    const status    = document.getElementById('slide-status')?.value || statuses[0];
    const notes     = document.getElementById('slide-notes')?.value?.trim() || '';

    const record = {
      id: genId(),
      company_id: DB.currentUser?.company_id,
      client_id: clientId,
      title,
      status,
      notes,
      line_items: lineItems,
      created_at: today(),
      doc_num: typeof nextDocNum === 'function' ? nextDocNum(type === 'quote' ? 'QT' : type === 'invoice' ? 'INV' : 'JC') : undefined,
    };

    if (type === 'job_card') {
      record.scheduled_date = document.getElementById('slide-sched')?.value || '';
      record.assigned_to    = document.getElementById('slide-user')?.value || '';
      const rawChecklist    = document.getElementById('slide-checklist')?.value || '';
      record.checklist      = rawChecklist.split('\n').filter(Boolean).map(t => ({ text: t.trim(), done: false }));
    }

    const dbKey = WF_CFG[type]?.key || type;
    await API.save(dbKey, record);

    // Also post a thread message linking this doc
    const docMsg = {
      id: genId(),
      company_id: DB.currentUser?.company_id,
      client_id: clientId,
      type,
      doc_id: record.id,
      text: `Created ${type.replace('_',' ')}: ${title}`,
      sender: DB.currentUser?.id,
      created_at: new Date().toISOString(),
    };
    if (!CHAT_STATE.messages[clientId]) CHAT_STATE.messages[clientId] = [];
    // Don't double-render; doc card shows from DB automatically
    try { await fbDb.collection('messages').doc(docMsg.id).set(docMsg); } catch(e) {}

    closeModal();
    toast(`${type.replace('_',' ')} created & inserted`);
    _renderThread();
    _renderJobInspector();
    _renderClientList();
  });
}

/* ═══════════════════════════════════════════════════════════
   RECORD PAYMENT MODAL
   ═══════════════════════════════════════════════════════════ */
function openRecordPaymentModal(clientId) {
  const client   = DB.clients.find(c => c.id === clientId) || {};
  const invoices = (DB.invoices || []).filter(i => i.client_id === clientId && i.status !== 'Paid');
  const payments = (CHAT_STATE.payments[clientId] || []);
  const totalPaid = payments.reduce((s, p) => s + (Number(p.amount)||0), 0);

  showModal(`
    <div class="mod-hdr">
      <div class="mod-title">Record Payment — ${esc(client.name||'Client')}</div>
      <button class="mod-close btn btn-secondary btn-ico btn-sm">${ph('x',{size:14})}</button>
    </div>
    <div class="mod-body">
      <div class="fr">
        <div class="fg">
          <label class="lbl">Link to Invoice</label>
          <select class="fc" id="pmt-invoice">
            <option value="">No specific invoice</option>
            ${invoices.map(i=>`<option value="${i.id}">${esc(i.title||i.doc_num||i.id.slice(0,6))} — ${cur(sumLI(i.line_items))}</option>`).join('')}
          </select>
        </div>
        <div class="fg">
          <label class="lbl">Amount (R)</label>
          <input class="fc" type="number" id="pmt-amount" min="0" step="0.01" placeholder="0.00">
        </div>
      </div>
      <div class="fr">
        <div class="fg">
          <label class="lbl">Payment Method</label>
          <select class="fc" id="pmt-method">
            <option>EFT / Bank Transfer</option>
            <option>Cash</option>
            <option>Card</option>
            <option>SnapScan</option>
            <option>PayFast</option>
          </select>
        </div>
        <div class="fg">
          <label class="lbl">Reference / Proof No.</label>
          <input class="fc" id="pmt-ref" placeholder="e.g. TXN-00123">
        </div>
      </div>
      <div class="fg">
        <label class="lbl">Date Paid</label>
        <input class="fc" type="date" id="pmt-date" value="${today()}">
      </div>
      <div style="margin-top:12px;padding:10px;background:var(--bg2);border-radius:var(--r2);border:1px solid var(--bdr);display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <div><div style="font-size:11px;color:var(--t3);">Previously Paid</div><div class="fw7 tabular-nums">${cur(totalPaid)}</div></div>
        <div><div style="font-size:11px;color:var(--t3);">Total Invoiced</div><div class="fw7 tabular-nums">${cur((DB.invoices||[]).filter(i=>i.client_id===clientId).reduce((s,i)=>s+sumLI(i.line_items),0))}</div></div>
      </div>
    </div>
    <div class="mod-ftr" style="display:flex;gap:8px;justify-content:flex-end;">
      <button class="btn btn-secondary mod-close">Cancel</button>
      <button class="btn btn-primary" id="pmt-save-btn">${ph('check-circle',{size:14})} Record Payment</button>
    </div>
  `);

  document.getElementById('pmt-save-btn')?.addEventListener('click', async () => {
    const amount = parseFloat(document.getElementById('pmt-amount')?.value || '0');
    if (!amount || amount <= 0) { toast('Enter a valid amount', 'danger'); return; }

    const invoiceId = document.getElementById('pmt-invoice')?.value || '';
    const method    = document.getElementById('pmt-method')?.value || 'Cash';
    const reference = document.getElementById('pmt-ref')?.value?.trim() || '';
    const paidAt    = document.getElementById('pmt-date')?.value || today();

    const pmt = {
      id: genId(),
      company_id: DB.currentUser?.company_id,
      client_id: clientId,
      invoice_id: invoiceId,
      amount,
      method,
      reference,
      paid_at: paidAt,
    };

    if (!CHAT_STATE.payments[clientId]) CHAT_STATE.payments[clientId] = [];
    CHAT_STATE.payments[clientId].push(pmt);

    // Persist to Firestore
    try { await fbDb.collection('payments').doc(pmt.id).set(pmt); } catch(e) {}

    // If linked to invoice, check if fully paid and update status
    if (invoiceId) {
      const inv = (DB.invoices||[]).find(i => i.id === invoiceId);
      if (inv) {
        const totalInv = sumLI(inv.line_items);
        const pmtsForInv = CHAT_STATE.payments[clientId].filter(p => p.invoice_id === invoiceId);
        const paidForInv = pmtsForInv.reduce((s, p) => s + (Number(p.amount)||0), 0);
        if (paidForInv >= totalInv) {
          inv.status = 'Paid';
          await API.save('invoices', inv);
          toast('Invoice marked as Paid ✓');
        }
      }
    }

    // OS notification
    _notifyOS('Payment Recorded', `${cur(amount)} recorded from ${client.name || 'client'}`);

    closeModal();
    toast(`Payment of ${cur(amount)} recorded`);
    _renderJobInspector();
    _renderThread();
  });
}

/* ═══════════════════════════════════════════════════════════
   PDF GENERATION (Client-side via printable HTML)
   ═══════════════════════════════════════════════════════════ */
function generateAndPrintDoc(type, record) {
  if (!record) return;
  // openDocPreview handles the PDF generation via preview.js
  openDocPreview(type, record);
}

/* ── OS Notification helper ──────────────────────────────── */
async function _notifyOS(title, body) {
  if (window.__TAURI_INTERNALS__) {
    try {
      await window.__TAURI_INTERNALS__.invoke('show_notification', { title, body });
    } catch(e) {}
  }
}

/* ── Date formatter ──────────────────────────────────────── */
function _shortDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const now = new Date();
  const diff = now - d;
  if (diff < 60000)   return 'now';
  if (diff < 3600000) return Math.floor(diff/60000) + 'm';
  if (diff < 86400000)return Math.floor(diff/3600000) + 'h';
  if (diff < 604800000) return Math.floor(diff/86400000) + 'd';
  return d.toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' });
}

/* ── Override navigate to load messages when switching to chat */
const _origNavigate = typeof navigate === 'function' ? navigate : null;

async function chatNavigate(clientId) {
  CHAT_STATE.selectedClientId = clientId;
  await Promise.all([_loadMessages(clientId), _loadPayments(clientId)]);
  _renderThread();
  _renderJobInspector();
  _renderClientList();
}

/* ── Expose globally for nav wiring ─────────────────────── */
window.renderChat             = renderChat;
window.openRecordPaymentModal = openRecordPaymentModal;
window.openDocSlideOver       = openDocSlideOver;
window.chatNavigate           = chatNavigate;
window.setChatFilter          = setChatFilter;
window.selectChatClient       = selectChatClient;
