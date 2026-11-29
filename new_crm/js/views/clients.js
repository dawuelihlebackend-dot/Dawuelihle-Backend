/* ═══════════════════════════════════════════════════════════════
   CLIENTS & DEALS
═══════════════════════════════════════════════════════════════ */

function renderClients() {
  const filter = el('client-filter')?.value || '';
  const search = (el('client-search')?.value || '').toLowerCase();
  const clients = DB.clients.filter(c => {
    if (filter && c.status !== filter) return false;
    if (search && !c.name?.toLowerCase().includes(search) && !c.company?.toLowerCase().includes(search) && !c.email?.toLowerCase().includes(search)) return false;
    return true;
  });

  const rows = clients.length
    ? clients.map(c => {
        const totalBilled = DB.invoices.filter(i => i.client_id === c.id).reduce((s, i) => s + sumLI(i.line_items), 0);
        const noteCount = (DB.client_notes || []).filter(n => n.client_id === c.id).length;
        return `<tr data-row-client="${c.id}">
          <td class="td-name">${esc(c.name)}<br><span class="text-xs text-muted">${esc(c.company || '')}</span></td>
          <td class="text-sec text-sm">${esc(c.email || '—')}</td>
          <td class="text-sec text-sm">${esc(c.phone || '—')}</td>
          <td>${c.status ? `<span class="badge ${badgeCls(c.status)}"><span class="bdot"></span>${esc(c.status)}</span>` : '—'}</td>
          <td class="fw7">${cur(totalBilled)}</td>
          <td class="td-r"><div class="td-act">
            <button class="btn btn-secondary btn-ico btn-sm" data-hist-client="${c.id}" title="History & Notes">${ico.history}${noteCount > 0 ? `<sup style="font-size:0.55rem;background:var(--blue);color:#fff;border-radius:50%;width:14px;height:14px;display:inline-flex;align-items:center;justify-content:center;margin-left:2px">${noteCount}</sup>` : ''}</button>
            <button class="btn btn-secondary btn-ico btn-sm" data-edit-client="${c.id}" title="Edit">${ico.edit}</button>
            <button class="btn btn-danger btn-ico btn-sm" data-del-client="${c.id}" title="Delete">${ico.trash}</button>
          </div></td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="6" class="empty-td">No clients found. Add your first client to get started.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="vh mb3">
    <h2>Clients &amp; Deals</h2>
    <button class="btn btn-primary" id="btn-add-client">${ico.plus} New Client</button>
  </div>
  <div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap">
    <input type="text" id="client-search" class="fc" style="max-width:220px" placeholder="Search clients..." value="${esc(search)}" />
    <select id="client-filter" class="fc" style="max-width:160px">
      <option value="">All statuses</option>
      ${['Active','Inactive','Lead'].map(s=>`<option${filter===s?' selected':''}>${s}</option>`).join('')}
    </select>
  </div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Name / Company</th><th>Email</th><th>Phone</th><th>Status</th><th>Billed</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>

  <div class="vh" style="margin:28px 0 12px"><h3>Deal Pipeline</h3></div>
  <div class="pipeline">
    ${['Lead','Proposal','Negotiating','Won','Lost'].map(stage => {
      const deals = DB.deals.filter(d => d.stage === stage);
      const val = deals.reduce((s, d) => s + (Number(d.value) || 0), 0);
      return `<div class="pipeline-col">
        <div class="pipeline-hdr">${stage} <span class="badge b-gray" style="margin-left:6px">${deals.length}</span></div>
        <div style="font-size:0.7rem;color:var(--t3);margin-bottom:8px">${cur(val)}</div>
        ${deals.map(d => {
          const client = DB.clients.find(c => c.id === d.client_id) || {};
          return `<div class="pipeline-card" data-edit-deal="${d.id}">
            <div style="font-weight:600;font-size:0.82rem">${esc(d.title)}</div>
            <div style="font-size:0.72rem;color:var(--t3)">${esc(client.name || '—')}</div>
            <div style="font-size:0.8rem;font-weight:700;color:var(--green);margin-top:4px">${cur(d.value)}</div>
          </div>`;
        }).join('')}
        <button class="btn btn-secondary btn-full btn-sm" data-add-deal="${stage}" style="margin-top:8px">${ico.plus}</button>
      </div>`;
    }).join('')}
  </div>
  </div>`;

  el('btn-add-client').onclick = () => openClientModal();
  el('client-search').oninput = renderClients;
  el('client-filter').onchange = renderClients;
  document.querySelectorAll('[data-hist-client]').forEach(b => b.onclick = () => openClientHistoryModal(DB.clients.find(x => x.id === b.dataset.histClient)));
  document.querySelectorAll('[data-edit-client]').forEach(b => b.onclick = () => openClientModal(DB.clients.find(x => x.id === b.dataset.editClient)));
  document.querySelectorAll('[data-del-client]').forEach(b => b.onclick = async () => {
    if (!confirm(`Delete this client? This cannot be undone.`)) return;
    await API.del('clients', b.dataset.delClient);
    auditLog('Deleted client', b.dataset.delClient);
    toast('Client deleted', 'danger');
    renderClients();
  });
  document.querySelectorAll('[data-edit-deal]').forEach(b => b.onclick = () => openDealModal(DB.deals.find(x => x.id === b.dataset.editDeal)));
  document.querySelectorAll('[data-add-deal]').forEach(b => b.onclick = () => openDealModal(null, b.dataset.addDeal));
}

function openClientModal(c = null) {
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${c ? 'Edit Client' : 'New Client'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fr">
        <div class="fg"><label class="lbl">Full Name *</label><input class="fc" id="cl-name" value="${esc(c?.name)}" placeholder="John Smith"/></div>
        <div class="fg"><label class="lbl">Company</label><input class="fc" id="cl-company" value="${esc(c?.company)}" placeholder="Acme Corp"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Email</label><input class="fc" id="cl-email" type="email" value="${esc(c?.email)}" placeholder="john@acme.co.za"/></div>
        <div class="fg"><label class="lbl">Phone</label><input class="fc" id="cl-phone" value="${esc(c?.phone)}" placeholder="+27 xx xxx xxxx"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Status</label>
          <select class="fc" id="cl-status">
            ${['Active','Lead','Inactive'].map(s=>`<option${c?.status===s?' selected':''}>${s}</option>`).join('')}
          </select>
        </div>
        <div class="fg"><label class="lbl">VAT Number</label><input class="fc" id="cl-vat" value="${esc(c?.vat)}" placeholder="Optional"/></div>
      </div>
      <div class="fg"><label class="lbl">Address</label><textarea class="fc" id="cl-addr" rows="2" placeholder="Street, Suburb, City, Code">${esc(c?.address)}</textarea></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Client</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const name = el('cl-name').value.trim(); if (!name) return;
    const rec = { id: c ? c.id : genId(), name, company: el('cl-company').value, email: el('cl-email').value, phone: el('cl-phone').value, status: el('cl-status').value, vat: el('cl-vat').value, address: el('cl-addr').value };
    await API.save('clients', rec);
    auditLog(c ? 'Edited client' : 'Created client', name);
    toast(c ? 'Client updated' : 'Client created');
    closeModal(); renderClients();
  };
}

function openDealModal(deal = null, defaultStage = 'Lead') {
  const clientOpts = DB.clients.map(c => `<option value="${c.id}"${deal?.client_id === c.id ? ' selected' : ''}>${esc(c.name)} — ${esc(c.company || '')}</option>`).join('');
  const stageOpts = ['Lead','Proposal','Negotiating','Won','Lost'].map(s => `<option${(deal?.stage || defaultStage) === s ? ' selected' : ''}>${s}</option>`).join('');
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${deal ? 'Edit Deal' : 'New Deal'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Deal Title *</label><input class="fc" id="dl-title" value="${esc(deal?.title)}" placeholder="AC Installation – Acme Corp"/></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Client *</label><select class="fc" id="dl-client"><option value="">Select client…</option>${clientOpts}</select></div>
        <div class="fg"><label class="lbl">Stage</label><select class="fc" id="dl-stage">${stageOpts}</select></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Value (R)</label><input class="fc" id="dl-val" type="number" value="${deal?.value || ''}"/></div>
        <div class="fg"><label class="lbl">Close Date</label><input class="fc" id="dl-close" type="date" value="${esc(deal?.close_date || '')}"/></div>
      </div>
      <div class="fg"><label class="lbl">Notes</label><textarea class="fc" id="dl-notes" rows="2">${esc(deal?.notes)}</textarea></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      ${deal ? `<button class="btn btn-danger" id="m-del" style="margin-right:auto">Delete</button>` : ''}
      <button class="btn btn-primary" id="m-save">Save Deal</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  if (deal && el('m-del')) el('m-del').onclick = async () => { await API.del('deals', deal.id); toast('Deal removed', 'danger'); closeModal(); renderClients(); };
  el('m-save').onclick = async () => {
    const title = el('dl-title').value.trim(), client_id = el('dl-client').value; if (!title || !client_id) return;
    const rec = { id: deal ? deal.id : genId(), title, client_id, stage: el('dl-stage').value, value: Number(el('dl-val').value) || 0, close_date: el('dl-close').value, notes: el('dl-notes').value };
    await API.save('deals', rec);
    auditLog(deal ? 'Edited deal' : 'Created deal', title);
    toast(deal ? 'Deal updated' : 'Deal created');
    closeModal(); renderClients();
  };
}

/* ── Item Catalog ──────────────────────────────────────────── */
function renderCatalog() {
  const rows = DB.items.length
    ? DB.items.map(i => `<tr>
        <td class="td-name">${esc(i.name)}</td>
        <td class="text-sec text-sm">${esc(i.description || '—')}</td>
        <td class="fw7">${cur(i.default_price)}</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-item="${i.id}">${ico.edit}</button>
          <button class="btn btn-danger btn-ico btn-sm" data-del-item="${i.id}">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="4" class="empty-td">No catalog items. Add standard services or parts used in quotes.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="vh mb3"><h2>Item Catalog</h2><button class="btn btn-primary" id="btn-add-item">${ico.plus} New Item</button></div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Item / Service</th><th>Description</th><th>Default Price</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-item').onclick = () => openItemModal();
  document.querySelectorAll('[data-edit-item]').forEach(b => b.onclick = () => openItemModal(DB.items.find(x => x.id === b.dataset.editItem)));
  document.querySelectorAll('[data-del-item]').forEach(b => b.onclick = async () => { await API.del('items', b.dataset.delItem); toast('Item removed', 'danger'); renderCatalog(); });
}

function openItemModal(item = null) {
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${item ? 'Edit Item' : 'New Catalog Item'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Name *</label><input class="fc" id="it-name" value="${esc(item?.name)}" placeholder="e.g. AC Service &amp; Clean"/></div>
      <div class="fg"><label class="lbl">Description</label><input class="fc" id="it-desc" value="${esc(item?.description)}" placeholder="Optional"/></div>
      <div class="fg"><label class="lbl">Default Price (R)</label><input class="fc" id="it-price" type="number" value="${item?.default_price || ''}" placeholder="0.00"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Item</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const name = el('it-name').value.trim(); if (!name) return;
    const rec = { id: item ? item.id : genId(), name, description: el('it-desc').value, default_price: Number(el('it-price').value) || 0 };
    await API.save('items', rec);
    toast(item ? 'Item updated' : 'Item added to catalog');
    closeModal(); renderCatalog();
  };
}

/* ── Client History Modal ──────────────────────────────────── */
function openClientHistoryModal(clientOrId) {
  const client = (typeof clientOrId === 'string')
    ? (DB.clients.find(c => c.id === clientOrId) || { id: clientOrId, name: 'Client' })
    : clientOrId;
  if (!client) return;

  const docTypes = [
    { key: 'invoices', label: 'Invoices', prefix: 'INV', color: 'var(--green)' },
    { key: 'quotes', label: 'Quotes', prefix: 'QT', color: 'var(--amber)' },
    { key: 'job_cards', label: 'Job Cards', prefix: 'JC', color: 'var(--blue)' },
  ];

  const totalBilled = DB.invoices.filter(i => i.client_id === client.id).reduce((s, i) => s + sumLI(i.line_items), 0);
  const totalPaid   = DB.invoices.filter(i => i.client_id === client.id && i.status === 'Paid').reduce((s, i) => s + sumLI(i.line_items), 0);
  const outstanding = totalBilled - totalPaid;

  const docSections = docTypes.map(({ key, label, prefix, color }) => {
    const docs = DB[key].filter(d => d.client_id === client.id);
    if (!docs.length) return `<div style="margin-bottom:12px"><div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--t3);margin-bottom:4px">${label} (0)</div></div>`;
    return `<div style="margin-bottom:18px">
      <div style="font-size:0.7rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--t3);margin-bottom:8px">${label} (${docs.length})</div>
      ${docs.map(d => {
        const docNum = d.doc_num || `${prefix}-${d.id.substr(0,6).toUpperCase()}`;
        const total = cur(sumLI(d.line_items));
        return `<div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border-radius:var(--r1);background:var(--bg2);border:1px solid var(--bdr);margin-bottom:5px;gap:8px;">
          <div>
            <div style="font-size:0.8rem;font-weight:600;color:var(--t1)">${esc(d.title)}</div>
            <div style="font-size:0.7rem;color:var(--t3);margin-top:1px">${docNum} &middot; ${esc(d.created_at || '-')}${d.last_sent_at ? ` &middot; <span style="color:var(--green)">Sent ${esc(d.last_sent_at)}</span>` : ''}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
            <span style="font-size:0.78rem;font-weight:700;color:${color}">${total}</span>
            <span class="badge ${badgeCls(d.status)}"><span class="bdot"></span>${esc(d.status)}</span>
          </div>
        </div>`;
      }).join('')}
    </div>`;
  }).join('');

  const waNum    = (client.phone || '').replace(/\D/g, '').replace(/^0/, '27');
  const waHref   = waNum ? `https://wa.me/${waNum}` : '#';
  const mailHref = client.email ? `mailto:${encodeURIComponent(client.email)}` : '#';

  const notes      = (DB.client_notes || []).filter(n => n.client_id === client.id).sort((a,b)=>(b.created_at||'').localeCompare(a.created_at||''));
  const renderNote = n => `<div style="padding:10px;background:var(--bg2);border:1px solid var(--bdr);border-radius:var(--r2);margin-bottom:8px">
    <div style="font-size:0.7rem;color:var(--t3);margin-bottom:4px">${esc(n.created_at||'')} &middot; ${esc(n.author||'Admin')}</div>
    <div style="font-size:0.82rem;color:var(--t1);white-space:pre-wrap">${esc(n.text)}</div>
  </div>`;
  const notesHtml = notes.length ? notes.map(renderNote).join('') : '<div class="empty-td">No notes yet.</div>';

  showModal(`
    <div class="mod-hdr">
      <span class="mod-title">${ico.history} ${esc(client.name)}</span>
      <button class="mod-close">${ico.x}</button>
    </div>
    <div class="mod-body">
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:16px">
        <div style="padding:12px;background:var(--greens);border:1px solid var(--greenb);border-radius:var(--r2)">
          <div style="font-size:0.62rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--green);margin-bottom:3px">Billed</div>
          <div style="font-size:1.05rem;font-weight:800;color:var(--green)">${cur(totalBilled)}</div>
        </div>
        <div style="padding:12px;background:var(--blues);border:1px solid rgba(79,124,255,.2);border-radius:var(--r2)">
          <div style="font-size:0.62rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--blue);margin-bottom:3px">Paid</div>
          <div style="font-size:1.05rem;font-weight:800;color:var(--blue)">${cur(totalPaid)}</div>
        </div>
        <div style="padding:12px;background:var(--reds);border:1px solid var(--redb);border-radius:var(--r2)">
          <div style="font-size:0.62rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--red);margin-bottom:3px">Outstanding</div>
          <div style="font-size:1.05rem;font-weight:800;color:var(--red)">${cur(outstanding)}</div>
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">
        ${client.phone ? `<a href="${waHref}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:var(--r1);background:#dcfce7;color:#166534;font-size:0.78rem;font-weight:600;text-decoration:none">${ico.whatsapp} WhatsApp</a>` : ''}
        ${client.email ? `<a href="${mailHref}" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:var(--r1);background:var(--blues);color:var(--blue);font-size:0.78rem;font-weight:600;text-decoration:none">${ico.mail} Email</a>` : ''}
        ${client.phone ? `<a href="tel:${client.phone}" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:var(--r1);background:var(--bg2);color:var(--t2);font-size:0.78rem;font-weight:600;text-decoration:none;border:1px solid var(--bdr)">${ico.phone} Call</a>` : ''}
      </div>
      <div style="display:flex;gap:0;border-bottom:2px solid var(--bdr);margin-bottom:14px">
        <button id="tab-history-btn" style="padding:7px 14px;font-size:0.82rem;font-weight:600;border:none;background:none;cursor:pointer;color:var(--blue);border-bottom:2px solid var(--blue);margin-bottom:-2px">Documents</button>
        <button id="tab-notes-btn" style="padding:7px 14px;font-size:0.82rem;font-weight:600;border:none;background:none;cursor:pointer;color:var(--t3)">Notes &amp; Timeline</button>
      </div>
      <div id="tab-history"><div style="max-height:40vh;overflow-y:auto;padding-right:4px">${docSections}</div></div>
      <div id="tab-notes" style="display:none">
        <div id="notes-list" style="max-height:26vh;overflow-y:auto;padding-right:4px;margin-bottom:12px">${notesHtml}</div>
        <div class="fr" style="gap:8px;align-items:flex-end">
          <div class="fg" style="flex:1"><label class="lbl">New Note</label><textarea class="fc" id="note-text" rows="2" placeholder="Add an internal note about this client..."></textarea></div>
          <button class="btn btn-primary" id="btn-add-note" style="flex-shrink:0;height:38px">${ico.note} Add</button>
        </div>
      </div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Close</button>
      <button class="btn btn-primary" id="hist-new-quote">${ico.plus} New Quote</button>
    </div>`, { lg: true });

  el('m-cancel').onclick = closeModal;
  el('hist-new-quote').onclick = () => { closeModal(); navigate('quotes'); openWFModal('quotes', { client_id: client.id }); };

  el('tab-history-btn').onclick = () => {
    el('tab-history').style.display = ''; el('tab-notes').style.display = 'none';
    el('tab-history-btn').style.color = 'var(--blue)'; el('tab-history-btn').style.borderBottom = '2px solid var(--blue)';
    el('tab-notes-btn').style.color = 'var(--t3)'; el('tab-notes-btn').style.borderBottom = 'none';
  };
  el('tab-notes-btn').onclick = () => {
    el('tab-history').style.display = 'none'; el('tab-notes').style.display = '';
    el('tab-notes-btn').style.color = 'var(--blue)'; el('tab-notes-btn').style.borderBottom = '2px solid var(--blue)'; el('tab-notes-btn').style.marginBottom = '-2px';
    el('tab-history-btn').style.color = 'var(--t3)'; el('tab-history-btn').style.borderBottom = 'none';
  };

  el('btn-add-note').onclick = async () => {
    const text = el('note-text').value.trim(); if (!text) return;
    const note = { id: genId(), client_id: client.id, text, author: DB.currentUser?.display_name || DB.currentUser?.email || 'Admin', created_at: new Date().toISOString().slice(0,16).replace('T',' ') };
    await API.save('client_notes', note);
    auditLog('Added client note', client.name);
    el('note-text').value = '';
    const updated = DB.client_notes.filter(n => n.client_id === client.id).sort((a,b)=>(b.created_at||'').localeCompare(a.created_at||''));
    el('notes-list').innerHTML = updated.length ? updated.map(renderNote).join('') : '<div class="empty-td">No notes yet.</div>';
    toast('Note added');
  };
}
