/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   FIELD REPORTS â€” Daily Logs & Checklists from Worker Portal
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

async function renderFieldReports() {
  el('content').innerHTML = `<div class="ani">
    <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;align-items:center;">
      <input type="text" id="fr-search" class="fc" placeholder="Search by name or site..." style="max-width:240px;padding:8px 12px;"/>
      <input type="date" id="fr-date-from" class="fc" style="max-width:160px;padding:8px 12px;"/>
      <input type="date" id="fr-date-to" class="fc" style="max-width:160px;padding:8px 12px;"/>
      <select id="fr-employee" class="fc" style="max-width:200px;padding:8px 12px;">
        <option value="">All Employees</option>
      </select>
      <button class="btn btn-secondary btn-sm" id="fr-clear">Clear Filters</button>
    </div>

    <div style="display:flex;gap:8px;margin-bottom:20px;">
      <button class="btn btn-primary btn-sm" id="fr-tab-logs" style="border-radius:20px;">${ico.clipboard} Daily Logs</button>
      <button class="btn btn-secondary btn-sm" id="fr-tab-chk" style="border-radius:20px;">${ico.wrench} Checklists</button>
    </div>

    <div id="fr-logs-panel">
      <div class="card">
        <div class="card-hdr">
          <div><div class="card-title">Daily Work Logs</div><div class="card-sub">Submitted by technicians via the Worker Portal</div></div>
          <span id="fr-logs-count" class="badge b-blue"></span>
        </div>
        <div id="fr-logs-list" style="padding:8px 0;">
          <div style="text-align:center;padding:40px;color:var(--t3);">Loading logs...</div>
        </div>
      </div>
    </div>

    <div id="fr-chk-panel" style="display:none;">
      <div class="card">
        <div class="card-hdr">
          <div><div class="card-title">Maintenance Checklists</div><div class="card-sub">HVAC & Refrigeration inspection reports from technicians</div></div>
          <span id="fr-chk-count" class="badge b-blue"></span>
        </div>
        <div id="fr-chk-list" style="padding:8px 0;">
          <div style="text-align:center;padding:40px;color:var(--t3);">Loading checklists...</div>
        </div>
      </div>
    </div>
  </div>`;

  // Tab switching
  let activeTab = 'logs';
  el('fr-tab-logs').onclick = () => {
    activeTab = 'logs';
    el('fr-logs-panel').style.display = 'block';
    el('fr-chk-panel').style.display = 'none';
    el('fr-tab-logs').className = 'btn btn-primary btn-sm';
    el('fr-tab-chk').className = 'btn btn-secondary btn-sm';
    el('fr-tab-logs').style.borderRadius = '20px';
    el('fr-tab-chk').style.borderRadius = '20px';
  };
  el('fr-tab-chk').onclick = () => {
    activeTab = 'chk';
    el('fr-logs-panel').style.display = 'none';
    el('fr-chk-panel').style.display = 'block';
    el('fr-tab-logs').className = 'btn btn-secondary btn-sm';
    el('fr-tab-chk').className = 'btn btn-primary btn-sm';
    el('fr-tab-logs').style.borderRadius = '20px';
    el('fr-tab-chk').style.borderRadius = '20px';
  };

  // Load data
  let allLogs = [], allChklists = [], allEmployees = DB.users || [];
  try {
    if (!DB.fieldLogsCache || !DB.fieldChkCache) {
      const [logsSnap, chkSnap] = await Promise.all([
        fbDb.collection('daily_logs').orderBy('date', 'desc').limit(200).get(),
        fbDb.collection('checklists').orderBy('service_date', 'desc').limit(200).get()
      ]);
      DB.fieldLogsCache = logsSnap.docs.map(d => ({ id: d.id, ...d.data() }));
      DB.fieldChkCache = chkSnap.docs.map(d => ({ id: d.id, ...d.data() }));
    }
    allLogs = DB.fieldLogsCache;
    allChklists = DB.fieldChkCache;

    // Populate employee filter
    const empSel = el('fr-employee');
    if (empSel) {
      allEmployees.forEach(u => {
        const opt = document.createElement('option');
        opt.value = u.id;
        opt.textContent = u.display_name || u.email;
        empSel.appendChild(opt);
      });
    }
  } catch (e) {
    const listEl = el('fr-logs-list');
    if (listEl) {
      listEl.innerHTML = `<div style="color:var(--red);padding:20px;text-align:center;">Error loading data: ${esc(e.message)}</div>`;
    }
    return;
  }

  function renderLogs(logs) {
    if (currentView !== 'field_reports') return;
    const count = logs.length;
    const countEl = el('fr-logs-count');
    const listEl = el('fr-logs-list');
    if (countEl) countEl.textContent = `${count} log${count !== 1 ? 's' : ''}`;
    if (!listEl) return;
    if (!logs.length) {
      listEl.innerHTML = `<div style="text-align:center;padding:40px;color:var(--t3);">No logs found matching your filters.</div>`;
      return;
    }
    listEl.innerHTML = logs.map(log => `
      <div style="border-bottom:1px solid var(--bdr);padding:16px 20px;" class="fr-log-row">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-weight:700;color:var(--t1);font-size:15px;">${esc(log.employee_name || 'Unknown')}</div>
            <div style="font-size:12px;color:var(--t3);margin-top:2px;">${esc(log.date || '—')} &nbsp;·&nbsp; ${esc(log.start_time || '?')} – ${esc(log.end_time || '?')}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${log.kilometers ? `<span class="badge b-blue">${ico.car} ${esc(String(log.kilometers))} km</span>` : ''}
            ${log.photos?.length ? `<span class="badge b-green">${ico.camera} ${log.photos.length} photo${log.photos.length > 1 ? 's' : ''}</span>` : ''}
            <button class="btn btn-secondary btn-sm" onclick="frEditLog('${log.id}')">Edit</button>
            <button class="btn btn-secondary btn-sm" onclick="frViewLog('${log.id}')">View Details</button>
          </div>
        </div>
        <div style="margin-top:10px;font-size:13px;color:var(--t2);">
          <strong>Sites:</strong> ${esc(log.sites || 'â€”')}
        </div>
        <div style="margin-top:6px;font-size:13px;color:var(--t2);line-height:1.5;">
          ${esc(log.summary || '').substring(0, 200)}${(log.summary || '').length > 200 ? '...' : ''}
        </div>
        ${log.photos?.length ? `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;">
          ${log.photos.slice(0, 5).map(url => `<img src="${esc(url)}" style="height:64px;width:64px;object-fit:cover;border-radius:8px;cursor:pointer;border:1px solid var(--bdr);" onclick="frLightbox('${esc(url)}')" />`).join('')}
          ${log.photos.length > 5 ? `<div style="height:64px;width:64px;background:var(--bg3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--t3);font-weight:700;">+${log.photos.length - 5}</div>` : ''}
        </div>` : ''}
      </div>`).join('');
  }

  function renderChecklists(chklists) {
    const count = chklists.length;
    el('fr-chk-count').textContent = `${count} report${count !== 1 ? 's' : ''}`;
    if (!chklists.length) {
      el('fr-chk-list').innerHTML = `<div style="text-align:center;padding:40px;color:var(--t3);">No checklists found matching your filters.</div>`;
      return;
    }
    el('fr-chk-list').innerHTML = chklists.map(chk => {
      const items = chk.items || chk.inspection_items || [];
      const passed = items.filter(i => i.status === 'Pass').length;
      const failed = items.filter(i => i.status === 'Fail').length;
      const techNotes = chk.technician_notes || (chk.perf && chk.perf.notes);
      return `
      <div style="border-bottom:1px solid var(--bdr);padding:16px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-weight:700;color:var(--t1);font-size:15px;">${esc(chk.employee_name || 'Unknown')} â€” ${esc(chk.client || 'â€”')}</div>
            <div style="font-size:12px;color:var(--t3);margin-top:2px;">${esc(chk.service_date || 'â€”')} &nbsp;Â·&nbsp; ${esc(chk.unit_type || 'â€”')}</div>
            <div style="font-size:12px;color:var(--t3);">${esc(chk.site_address || 'â€”')}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            ${failed > 0 ? `<span class="badge b-red">âš ï¸ ${failed} Failed</span>` : ''}
            ${passed > 0 ? `<span class="badge b-green">âœ… ${passed} Passed</span>` : ''}
            <button class="btn btn-secondary btn-sm" onclick="frViewChecklist('${chk.id}')">View Report</button>
          </div>
        </div>
        ${techNotes ? `<div style="margin-top:8px;font-size:13px;color:var(--t2);">${esc(techNotes)}</div>` : ''}
      </div>`;
    }).join('');
  }

  function applyFilters() {
    const search = (el('fr-search')?.value || '').toLowerCase();
    const from = el('fr-date-from')?.value || '';
    const to = el('fr-date-to')?.value || '';
    const emp = el('fr-employee')?.value || '';

    const filteredLogs = allLogs.filter(l => {
      if (emp && l.employee_id !== emp) return false;
      if (from && l.date < from) return false;
      if (to && l.date > to) return false;
      if (search && !`${l.employee_name} ${l.sites} ${l.summary}`.toLowerCase().includes(search)) return false;
      return true;
    });

    const filteredChk = allChklists.filter(c => {
      if (emp && c.employee_id !== emp) return false;
      if (from && c.service_date < from) return false;
      if (to && c.service_date > to) return false;
      if (search && !`${c.employee_name} ${c.client} ${c.site_address}`.toLowerCase().includes(search)) return false;
      return true;
    });

    renderLogs(filteredLogs);
    renderChecklists(filteredChk);
  }

  ['fr-search', 'fr-date-from', 'fr-date-to', 'fr-employee'].forEach(id => {
    const elem = el(id);
    if (elem) elem.addEventListener('input', applyFilters);
  });

  el('fr-clear').onclick = () => {
    el('fr-search').value = '';
    el('fr-date-from').value = '';
    el('fr-date-to').value = '';
    el('fr-employee').value = '';
    applyFilters();
  };

  applyFilters();
}

/* â”€â”€ View log detail modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
window.frViewLog = async function(id) {
  const snap = await fbDb.collection('daily_logs').doc(id).get();
  if (!snap.exists) return;
  const l = snap.data();
  showModal(`
    <div class="mod-hdr"><div><div class="mod-title"><span style="display:inline-flex;align-items:center;gap:6px;">${ico.clipboard} Daily Work Log</span></div><div class="mod-sub">${esc(l.employee_name)} · ${esc(l.date)}</div></div><button class="mod-close">✕</button></div>
    <div class="mod-body" style="display:grid;gap:16px;">
      <div class="row" style="gap:16px;">
        <div class="fg" style="flex:1"><label class="lbl">Date</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(l.date)}</div></div>
        <div class="fg" style="flex:1"><label class="lbl">Hours</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(l.start_time)} â€“ ${esc(l.end_time)}</div></div>
        <div class="fg" style="flex:1"><label class="lbl">Kilometres</label><div class="fc" style="background:var(--bg3);cursor:default;">${l.kilometers || 0} km</div></div>
      </div>
      <div class="fg"><label class="lbl">Sites / Clients Visited</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(l.sites)}</div></div>
      <div class="fg"><label class="lbl">Work Summary</label><div class="fc" style="background:var(--bg3);cursor:default;min-height:80px;white-space:pre-wrap;">${esc(l.summary)}</div></div>
      ${l.photos?.length ? `
      <div class="fg">
        <label class="lbl">Photos (${l.photos.length})</label>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
          ${l.photos.map(url => `<img src="${esc(url)}" style="height:80px;width:80px;object-fit:cover;border-radius:8px;cursor:pointer;border:1px solid var(--bdr);" onclick="frLightbox('${esc(url)}')" />`).join('')}
        </div>
      </div>` : ''}
    </div>`, { lg: true });
};

/* â”€â”€ View checklist detail modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
window.frEditLog = async function(id) {
  const snap = await fbDb.collection('daily_logs').doc(id).get();
  if (!snap.exists) return;
  const l = snap.data();
  showModal(`
    <div class="mod-hdr"><div><div class="mod-title"><span style="display:inline-flex;align-items:center;gap:6px;">${ico.clipboard} Edit Daily Work Log</span></div><div class="mod-sub">${esc(l.employee_name)} • ${esc(l.date)}</div></div><button class="mod-close">✕</button></div>
    <div class="mod-body" style="display:grid;gap:16px;">
      <div class="row" style="gap:16px;">
        <div class="fg" style="flex:1"><label class="lbl">Date</label><input type="date" class="fc" id="e-log-date" value="${esc(l.date)}"/></div>
        <div class="fg" style="flex:1"><label class="lbl">Start Time</label><input type="time" class="fc" id="e-log-start" value="${esc(l.start_time)}"/></div>
        <div class="fg" style="flex:1"><label class="lbl">End Time</label><input type="time" class="fc" id="e-log-end" value="${esc(l.end_time)}"/></div>
        <div class="fg" style="flex:1"><label class="lbl">Kilometres</label><input type="number" class="fc" id="e-log-km" value="${l.kilometers || 0}"/></div>
      </div>
      <div class="fg"><label class="lbl">Sites / Clients Visited</label><input type="text" class="fc" id="e-log-sites" value="${esc(l.sites)}"/></div>
      <div class="fg"><label class="lbl">Work Summary</label><textarea class="fc" id="e-log-summary" rows="4">${esc(l.summary)}</textarea></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-primary" id="e-log-save">Save Changes</button>
      <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
    </div>
  `);

  el('e-log-save').onclick = async () => {
    const updates = {
      date: el('e-log-date').value,
      start_time: el('e-log-start').value,
      end_time: el('e-log-end').value,
      kilometers: Number(el('e-log-km').value) || 0,
      sites: el('e-log-sites').value.trim(),
      summary: el('e-log-summary').value.trim()
    };
    try {
      el('e-log-save').textContent = 'Saving...';
      el('e-log-save').disabled = true;
      await fbDb.collection('daily_logs').doc(id).update(updates);
      toast('Log updated successfully');
      closeModal();
      delete DB.fieldLogsCache;
      renderFieldReports();
    } catch (e) {
      toast(e.message, 'danger');
      el('e-log-save').textContent = 'Save Changes';
      el('e-log-save').disabled = false;
    }
  };
};

window.frViewChecklist = async function(id) {
  const snap = await fbDb.collection('checklists').doc(id).get();
  if (!snap.exists) return;
  const c = snap.data();
  const items = c.items || c.inspection_items || [];
  const techNotes = c.technician_notes || (c.perf && c.perf.notes);
  const statusColor = { Pass: 'var(--green)', Fail: 'var(--red)', 'N/A': 'var(--t3)' };
  showModal(`
    <div class="mod-hdr"><div><div class="mod-title"><span style="display:inline-flex;align-items:center;gap:6px;">${ico.wrench} Maintenance Checklist</span></div><div class="mod-sub">${esc(c.employee_name)} · ${esc(c.service_date)}</div></div><button class="mod-close">✕</button></div>
    <div class="mod-body" style="display:grid;gap:16px;">
      <div class="row" style="gap:16px;">
        <div class="fg" style="flex:1"><label class="lbl">Client</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(c.client)}</div></div>
        <div class="fg" style="flex:1"><label class="lbl">Unit Type</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(c.unit_type)}</div></div>
      </div>
      <div class="fg"><label class="lbl">Site Address</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(c.site_address)}</div></div>
      ${c.make_model ? `<div class="fg"><label class="lbl">Make & Model / Serial</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(c.make_model)}${c.serial_number ? ' / ' + esc(c.serial_number) : ''}</div></div>` : ''}
      ${items.length ? `
      <div class="fg">
        <label class="lbl">Inspection Results</label>
        <div style="margin-top:6px;border:1px solid var(--bdr);border-radius:8px;overflow:hidden;">
          ${items.map(item => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--bdr);font-size:13px;">
              <span style="color:var(--t1);">${esc(item.name)}</span>
              <div style="display:flex;gap:12px;align-items:center;">
                ${item.note ? `<span style="color:var(--t3);font-size:12px;">${esc(item.note)}</span>` : ''}
                <span style="font-weight:700;color:${statusColor[item.status] || 'var(--t3)'};">${esc(item.status)}</span>
              </div>
            </div>`).join('')}
        </div>
      </div>` : ''}
      ${techNotes ? `<div class="fg"><label class="lbl">Technician Notes</label><div class="fc" style="background:var(--bg3);cursor:default;white-space:pre-wrap;">${esc(techNotes)}</div></div>` : ''}
    </div>`, { lg: true });
};

/* â”€â”€ Photo lightbox â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
window.frLightbox = function(url) {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:99999;display:flex;align-items:center;justify-content:center;cursor:pointer;';
  overlay.innerHTML = `<img src="${esc(url)}" style="max-width:95vw;max-height:95vh;object-fit:contain;border-radius:8px;">`;
  overlay.onclick = () => overlay.remove();
  document.body.appendChild(overlay);
};
