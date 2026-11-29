/* ══════════════════════════════════════════════════════════════
   WORKFLOW (Job Cards / Quotes / Invoices)
══════════════════════════════════════════════════════════════ */

function renderWorkflow(type) {
  const cfg = WF_CFG[type];
  let data = DB[cfg.key] || [];
  if (type === 'job_cards' && DB.currentUser?.role === 'technician') {
    data = data.filter(r => r.assigned_to === DB.currentUser.id || (DB.currentUser.team_id && r.team_id === DB.currentUser.team_id));
  }

  const rows = data.length
    ? data.map(r => {
        const isOverdue = r.status === 'Overdue';
        const isUnpaid = type === 'invoices' && r.status !== 'Paid';
        const client = DB.clients.find(c => c.id === r.client_id) || {};
        const lastSent = r.last_sent_at ? `<span class="sent-badge" title="Last sent ${r.last_sent_via || ''} on ${r.last_sent_at}">✓ Sent</span>` : '';
        const followUpBtn = isUnpaid && client.phone
          ? `<button class="btn btn-secondary btn-ico btn-sm" data-followup-wf="${r.id}" title="WhatsApp Follow-Up" style="color:#25d366">${ico.whatsapp}</button>`
          : '';
        return `<tr data-row-wf="${type}" data-row-id="${r.id}"${isOverdue ? ' style="background:var(--reds)"' : ''}>
          <td class="td-name">${esc(r.title)}${lastSent}</td>
          <td class="text-sec">${esc(clientName(r.client_id))}</td>
          <td class="text-xs text-muted">${esc(r.created_at || '–')}</td>
          <td class="fw7">${cur(sumLI(r.line_items))}</td>
          <td>${badge(r.status)}</td>
          <td class="td-r"><div class="td-act">
            <button class="btn btn-secondary btn-ico btn-sm" data-send-wf="${r.id}" title="Send to Client" style="color:var(--blue)">${ico.send}</button>
            ${followUpBtn}
            <button class="btn btn-secondary btn-ico btn-sm" data-preview-wf="${r.id}" title="Preview / PDF">${ico.eye}</button>
            <button class="btn btn-secondary btn-ico btn-sm" data-edit-wf="${r.id}" title="Edit">${ico.edit}</button>
            <button class="btn btn-danger btn-ico btn-sm" data-del-wf="${r.id}" title="Delete">${ico.trash}</button>
          </div></td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="6" class="empty-td">No ${cfg.plural.toLowerCase()} yet.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="vh"><h2>${cfg.plural}</h2><button class="btn btn-primary" id="btn-add-wf">${ico.plus} New ${cfg.label}</button></div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Title</th><th>Client</th><th>Date</th><th>Total</th><th>Status</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-wf').onclick = () => openWFModal(type);
  document.querySelectorAll('[data-send-wf]').forEach(b => b.onclick = () => {
    const r = data.find(x => x.id === b.dataset.sendWf);
    if (r) openSendModal(type, r);
  });
  document.querySelectorAll('[data-followup-wf]').forEach(b => b.onclick = () => {
    const r = data.find(x => x.id === b.dataset.followupWf);
    if (r) sendWhatsAppFollowUp(r);
  });
  document.querySelectorAll('[data-preview-wf]').forEach(b => b.onclick = () => {
    const r = data.find(x => x.id === b.dataset.previewWf);
    if (r) openDocPreview(type, r);
  });
  document.querySelectorAll('[data-edit-wf]').forEach(b => b.onclick = () => openWFModal(type, data.find(x => x.id === b.dataset.editWf)));
  document.querySelectorAll('[data-del-wf]').forEach(b => b.onclick = async () => {
    if (!confirm(`Delete this ${cfg.label}? This cannot be undone.`)) return;
    await API.del(cfg.key, b.dataset.delWf);
    toast(`${cfg.label} deleted`, 'danger');
    renderWorkflow(type);
  });
}

/* ── Send Modal ──────────────────────────────────────────────── */
function openSendModal(type, r) {
  const client = DB.clients.find(c => c.id === r.client_id) || {};
  const cfg = WF_CFG[type];
  const prefixes = { quotes: 'QT', invoices: 'INV', job_cards: 'JC' };
  const prefix = prefixes[type];
  const docNum = `${prefix}-${r.id.substr(0, 6).toUpperCase()}`;
  const total = cur(sumLI(r.line_items));
  const companyName = DB.settings.name || 'Dawuelihle';
  const companyPhone = DB.settings.phone || '';
  const companyEmail = DB.settings.email || '';

  /* Email body */
  const emailSubject = `${cfg.label} ${docNum} from ${companyName}`;
  const emailBody = `Dear ${client.name || 'Client'},\n\nPlease find your ${cfg.label.toLowerCase()} ${docNum} from ${companyName}.\n\nTotal: ${total}\n${r.valid_until ? 'Valid until: ' + r.valid_until + '\n' : ''}${r.due_date ? 'Due date: ' + r.due_date + '\n' : ''}\nTo view or download your document, please open it in the link provided.\n\nFor any queries, please contact us:\nPhone: ${companyPhone}\nEmail: ${companyEmail}\n\nThank you for your business!\n\nKind regards,\n${companyName}`;
  const mailtoHref = `mailto:${encodeURIComponent(client.email || '')}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

  /* WhatsApp message */
  const waNum = (client.phone || '').replace(/\D/g, '').replace(/^0/, '27');
  const waMsg = `Hi ${client.name || 'there'} 👋\n\nHope you're well! Please find your *${cfg.label} ${docNum}* from *${companyName}*.\n\n💰 Total: ${total}${r.due_date ? '\n📅 Due: ' + r.due_date : ''}\n\nPlease don't hesitate to reach out if you have any questions.\n\nThank you! 🙏`;
  const waHref = `https://wa.me/${waNum}?text=${encodeURIComponent(waMsg)}`;

  const hasEmail = !!client.email;
  const hasPhone = !!client.phone;

  showModal(`
    <div class="mod-hdr">
      <span class="mod-title">${ico.send} Send ${cfg.label} to Client</span>
      <button class="mod-close">${ico.x}</button>
    </div>
    <div class="mod-body">
      <div style="background:var(--bg2);border:1px solid var(--bdr);border-radius:var(--r2);padding:12px 14px;margin-bottom:16px;font-size:0.8rem;">
        <div style="font-weight:700;color:var(--t1);margin-bottom:4px;">${esc(r.title)} &mdash; ${docNum}</div>
        <div style="color:var(--t3);">Client: <strong style="color:var(--t2)">${esc(client.name || '–')}</strong> &nbsp;|&nbsp; Total: <strong style="color:var(--green)">${total}</strong></div>
        ${r.last_sent_at ? `<div style="color:var(--t3);margin-top:4px;font-size:0.72rem;">Last sent via ${esc(r.last_sent_via || '–')} on ${esc(r.last_sent_at)}</div>` : ''}
      </div>

      <div style="display:flex;flex-direction:column;gap:10px;">
        <!-- WhatsApp -->
        <a href="${hasPhone ? waHref : '#'}" target="_blank" id="send-wa-btn"
          style="display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:var(--r2);background:#dcfce7;border:1.5px solid #86efac;text-decoration:none;color:#166534;${!hasPhone ? 'opacity:.45;pointer-events:none;' : ''}" >
          <span style="font-size:1.5rem;color:#25d366">${ico.whatsapp}</span>
          <div>
            <div style="font-weight:700;font-size:0.85rem;">Send via WhatsApp</div>
            <div style="font-size:0.72rem;opacity:.8;">${hasPhone ? waNum : 'No phone number on client record'}</div>
          </div>
        </a>

        <!-- EmailJS Inline Composer -->
        <div style="background:var(--bg2);border:1px solid var(--bdr);border-radius:var(--r2);padding:14px;margin-top:4px;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px;color:var(--t1);font-weight:600;">
            <span style="color:var(--blue)">${ico.mail}</span> Email to ${hasEmail ? esc(client.email) : '<span class="text-red">No Email</span>'}
          </div>
          <div class="fg" style="margin-bottom:10px;">
            <label class="lbl">Subject</label>
            <input type="text" class="fc" id="email-subject-input" value="${esc(emailSubject)}" ${!hasEmail ? 'disabled' : ''} />
          </div>
          <div class="fg" style="margin-bottom:12px;">
            <label class="lbl">Message</label>
            <textarea class="fc" id="email-body-input" rows="5" ${!hasEmail ? 'disabled' : ''}>${esc(emailBody)}</textarea>
          </div>
          <button class="btn btn-primary btn-full" id="send-email-btn" ${!hasEmail ? 'disabled' : ''} style="justify-content:center;">
            ${ico.send} Send Email via CRM
          </button>
        </div>

        ${!hasPhone && !hasEmail ? `<div style="padding:10px;background:var(--reds);border-radius:var(--r1);font-size:0.78rem;color:var(--red);margin-top:10px;">${ico.alert} This client has no email or phone. <strong style="cursor:pointer;text-decoration:underline" id="go-edit-client">Edit client →</strong></div>` : ''}
      </div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Close</button>
      <button class="btn btn-secondary" id="m-log-sent">${ico.check} Mark Manually Sent</button>
    </div>`);

  el('m-cancel').onclick = closeModal;
  if (el('go-edit-client')) el('go-edit-client').onclick = () => { closeModal(); navigate('clients'); };

  /* When WhatsApp or Email link is clicked, mark as sent */
  const markSent = async (via) => {
    const now = new Date().toISOString().slice(0, 10);
    const updated = { ...r, status: type === 'quotes' && r.status === 'Draft' ? 'Sent' : r.status, last_sent_at: now, last_sent_via: via };
    await API.save(WF_CFG[type].key, updated);
    toast(`Marked as sent via ${via}`);
  };

  if (el('send-wa-btn') && hasPhone) el('send-wa-btn').addEventListener('click', () => markSent('WhatsApp'));
  
  if (el('send-email-btn') && hasEmail) {
    el('send-email-btn').addEventListener('click', async () => {
      try {
        const btn = el('send-email-btn');
        btn.innerHTML = `<span style="font-size:1.3rem;">${ico.loader || ico.mail}</span> <div><div style="font-weight:700;font-size:0.85rem;">Generating PDF & Sending...</div></div>`;
        btn.style.pointerEvents = 'none';

        const subjectVal = el('email-subject-input').value;
        const bodyVal = el('email-body-input').value;
        
        // Generate PDF
        const htmlContent = getDocHTML(type, r);
        let pdfBase64 = null;
        if (typeof html2pdf !== 'undefined') {
          pdfBase64 = await html2pdf().set({
            margin: 0,
            filename: `${docNum}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
          }).from(htmlContent).outputPdf('datauristring');
        }
        
        // POST to your Plesk PHP script
        const phpUrl = "https://crm.dawuelihle.co.za/send_email.php";
        
        const response = await fetch(phpUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to_email: client.email, 
            to_name: client.name,
            subject: subjectVal, 
            message: bodyVal,
            attachment: pdfBase64,
            filename: `${docNum}.pdf`
          })
        });

        if (!response.ok) throw new Error("Server error");
        
        toast("Email sent successfully!");
        
        await markSent('Email');
        closeModal();
        renderWorkflow(type);
      } catch(e) {
        toast("Failed to send email. Check PHP script URL.", "danger");
        console.error("Email Error:", e);
      }
    });
  }

  el('m-log-sent').onclick = async () => { await markSent('Manual'); closeModal(); renderWorkflow(type); };
}

/* ── WhatsApp Follow-Up for Overdue/Unpaid Invoices ─────────── */
function sendWhatsAppFollowUp(inv) {
  const client = DB.clients.find(c => c.id === inv.client_id) || {};
  const waNum = (client.phone || '').replace(/\D/g, '').replace(/^0/, '27');
  const docNum = `INV-${inv.id.substr(0, 6).toUpperCase()}`;
  const total = cur(sumLI(inv.line_items));
  const companyName = DB.settings.name || 'Dawuelihle';
  const msg = `Hi ${client.name || 'there'} 👋\n\nThis is a friendly reminder from *${companyName}* that your invoice *${docNum}* for *${total}* ${inv.due_date ? `was due on ${inv.due_date}` : 'is outstanding'}.\n\nPlease don't hesitate to reach out if you have any questions or need to arrange payment.\n\nThank you! 🙏`;
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
  toast('WhatsApp opened for follow-up');
}

function openWFModal(type, record = null) {
  const cfg = WF_CFG[type];
  const li = record ? deep(record.line_items) : [{ id: genId(), name: '', quantity: 1, price: 0 }];
  const clientOpts = DB.clients.map(c => `<option value="${c.id}"${record?.client_id === c.id ? ' selected' : ''}>${esc(c.name)} – ${esc(c.company || '')}</option>`).join('');

  el('content').innerHTML = `<div class="ani">
    <div class="vh mb4">
      <h2>${record ? `Edit ${cfg.label}` : `New ${cfg.label}`}</h2>
      <div>
        <button class="btn btn-secondary" id="m-cancel">Cancel</button>
        <button class="btn btn-primary" id="m-save" style="margin-left:12px">Save ${cfg.label}</button>
      </div>
    </div>
    <div class="card" style="max-width:900px;margin:0 auto;padding:12px;">
      <div class="mod-body" style="padding:24px;">
        <div class="fg"><label class="lbl">Title *</label><input class="fc" id="wf-title" value="${esc(record?.title)}" placeholder="${cfg.label} for Acme Corp"/></div>
        <div class="fr">
          <div class="fg"><label class="lbl">Client *</label><select class="fc" id="wf-client"><option value="">Select client…</option>${clientOpts}</select></div>
          <div class="fg"><label class="lbl">Date</label><input class="fc" id="wf-date" type="date" value="${esc(record?.created_at || today())}"/></div>
        </div>
        ${cfg.extraFields(record)}
        <div class="divider"></div>
        ${liEditorHTML(li)}
      </div>
    </div>
  </div>`;

  el('m-cancel').onclick = () => renderWorkflow(type);
  initLIEditor('li-editor');
  el('m-save').onclick = async () => {
    const title = el('wf-title').value.trim(), client_id = el('wf-client').value;
    if (!title || !client_id) return;
    const rec = {
      ...(record || {}),  // preserve all existing fields (signature, photos, doc_num, last_sent_at, etc.)
      id: record ? record.id : genId(),
      title, client_id,
      created_at: el('wf-date')?.value || today(),
      status: el('wf-status')?.value || cfg.statuses[0],
      valid_until: el('wf-valid')?.value || undefined,
      due_date: el('wf-due')?.value || undefined,
      team_id: el('wf-team')?.value || undefined,
      assigned_to: el('wf-user')?.value || undefined,
      line_items: getLIFromContainer('li-editor'),
    };
    await API.save(cfg.key, rec);
    toast(record ? `${cfg.label} updated` : `${cfg.label} created`);
    renderWorkflow(type);
  };
}
