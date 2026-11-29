/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   TEAM & USERS
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function renderTeam() {
  const tRows = DB.teams?.length
    ? DB.teams.map(t => `<tr>
        <td class="td-name">${esc(t.name)}</td>
        <td class="text-sec text-sm">${esc(t.description || 'â€”')}</td>
        <td class="text-sm">${DB.users?.filter(u => u.team_id === t.id).length || 0} members</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-team="${t.id}">${ico.edit}</button>
          <button class="btn btn-danger btn-ico btn-sm" data-del-team="${t.id}">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="4" class="empty-td">No teams created.</td></tr>`;

  const uRows = DB.users?.length
    ? DB.users.map(u => `<tr>
        <td><span class="td-name">${esc(u.display_name)}</span><div class="td-sub">${esc(u.email)}</div></td>
        <td>${badge(u.role)}</td>
        <td class="text-sec text-sm">${esc(DB.teams?.find(t => t.id === u.team_id)?.name || 'Unassigned')}</td>
        <td class="text-sm">${cur(u.daily_rate || 0)}/day</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-prof-user="${u.id}" title="View Worker Profile">${ico.filetext}</button>
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-user="${u.id}" title="Edit User Role">${ico.edit}</button>
          ${u.id !== DB.currentUser.id ? `<button class="btn btn-danger btn-ico btn-sm" data-del-user="${u.id}" title="Delete User">${ico.trash}</button>` : ''}
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="5" class="empty-td">No users found.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="row">
    <div class="card" style="flex:1">
      <div class="card-hdr"><div><div class="card-title">Teams</div><div class="card-sub">Group users into operating teams</div></div>
      <button class="btn btn-primary btn-sm" id="btn-add-team">${ico.plus} New Team</button></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>Team Name</th><th>Description</th><th>Members</th><th class="td-r">Actions</th></tr></thead>
        <tbody>${tRows}</tbody>
      </table></div>
    </div>
  </div>
  <div class="row" style="margin-top:24px">
    <div class="card" style="flex:1">
      <div class="card-hdr"><div><div class="card-title">Workspace Users</div><div class="card-sub">Manage user roles and team assignments</div></div>
      <button class="btn btn-secondary btn-sm" id="btn-invite-user">${ico.users} Copy Invite Link</button></div>
      <div class="tbl-wrap"><table>
        <thead><tr><th>User</th><th>Role</th><th>Team</th><th>Daily Rate</th><th class="td-r">Actions</th></tr></thead>
        <tbody>${uRows}</tbody>
      </table></div>
    </div>
  </div>
  </div>`;

  el('btn-invite-user').onclick = () => {
    const inviteLink = window.location.href.split('?')[0] + '?invite=' + encodeURIComponent(DB.currentUser.company_id);
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = inviteLink;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('Invite link copied to clipboard!'); }
      catch (e) { toast('Failed to copy. ' + inviteLink, 'danger'); }
      document.body.removeChild(ta);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(inviteLink).then(() => toast('Invite link copied!')).catch(fallback);
    } else {
      fallback();
    }
  };

  el('btn-add-team').onclick = () => openTeamModal();

  document.querySelectorAll('[data-edit-team]').forEach(b => b.onclick = () => openTeamModal(DB.teams.find(x => x.id === b.dataset.editTeam)));
  document.querySelectorAll('[data-del-team]').forEach(b => b.onclick = async () => { await API.del('teams', b.dataset.delTeam); toast('Team removed', 'danger'); renderTeam(); });
  document.querySelectorAll('[data-edit-user]').forEach(b => b.onclick = () => openUserModal(DB.users.find(x => x.id === b.dataset.editUser)));
  document.querySelectorAll('[data-prof-user]').forEach(b => b.onclick = () => openWorkerProfile(DB.users.find(x => x.id === b.dataset.profUser)));
  document.querySelectorAll('[data-del-user]').forEach(b => b.onclick = async () => { await API.del('app_users', b.dataset.delUser); toast('User removed', 'danger'); renderTeam(); });
}

function openTeamModal(t = null) {
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${t ? 'Edit Team' : 'New Team'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Team Name *</label><input class="fc" id="t-name" value="${esc(t?.name)}" placeholder="e.g. HVAC Installers"/></div>
      <div class="fg"><label class="lbl">Description</label><input class="fc" id="t-desc" value="${esc(t?.description)}" placeholder="Optional"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Team</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const name = el('t-name').value.trim(); if (!name) return;
    const rec = { id: t ? t.id : fbDb.collection('teams').doc().id, name, description: el('t-desc').value };
    await API.save('teams', rec);
    await API.fetchAll();
    toast(t ? 'Team updated' : 'Team created');
    closeModal(); renderTeam();
  };
}

function openUserModal(u) {
  const tOpts = [{ id: '', name: 'None (Unassigned)' }, ...(DB.teams || [])].map(t => `<option value="${t.id}"${u.team_id === t.id ? ' selected' : ''}>${esc(t.name)}</option>`).join('');
  const rOpts = ['admin', 'manager', 'sales', 'technician', 'worker'].map(r => `<option value="${r}"${u.role === r ? ' selected' : ''}>${r.toUpperCase()}</option>`).join('');
  showModal(`
    <div class="mod-hdr"><span class="mod-title">Edit User Role &amp; Team</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Display Name</label><input class="fc" id="u-name" value="${esc(u.display_name)}"/></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Role</label><select class="fc" id="u-role">${rOpts}</select></div>
        <div class="fg"><label class="lbl">Team</label><select class="fc" id="u-team">${tOpts}</select></div>
      </div>
      <div class="fg"><label class="lbl">Daily Rate (R)</label><input type="number" step="0.01" class="fc" id="u-rate" value="${u.daily_rate || 0}"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save User</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const rec = { id: u.id, display_name: el('u-name').value.trim(), role: el('u-role').value, team_id: el('u-team').value || null, daily_rate: Number(el('u-rate').value) || 0 };
    await API.save('app_users', rec);
    if (u.id === DB.currentUser.id) DB.currentUser = { ...DB.currentUser, ...rec };
    toast('User updated');
    closeModal();
    renderSidebar();
    renderTeam();
  };
}

async function openWorkerProfile(u) {
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${esc(u.display_name)}'s Profile &amp; Logs</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body" style="min-height: 300px; padding: 24px;">
      <div style="text-align:center; padding: 40px; color: var(--text-muted);">Loading logs...</div>
    </div>
  `);
  
  document.querySelector('.overlay .mod-close').onclick = closeModal;

  try {
    const logsSnap = await fbDb.collection('daily_logs').where('employee_id', '==', u.id).orderBy('date', 'desc').limit(30).get();
    const checksSnap = await fbDb.collection('checklists').where('employee_id', '==', u.id).orderBy('service_date', 'desc').limit(20).get();
    
    let logsHtml = '';
    if (logsSnap.empty) {
      logsHtml = '<div class="empty-td" style="padding:16px;">No daily logs found for this worker.</div>';
    } else {
      logsSnap.forEach(doc => {
        const d = doc.data();
        const photosHtml = (d.photos && d.photos.length) ? `<div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">${d.photos.map(url => `<a href="${esc(url)}" target="_blank" style="display:block; width:60px; height:60px; border-radius:6px; overflow:hidden; border:1px solid var(--border);"><img src="${esc(url)}" style="width:100%;height:100%;object-fit:cover;"/></a>`).join('')}</div>` : '';
        const kmHtml = d.kilometers ? `<div class="text-sm text-sec" style="margin-top:4px;"><span style="display:inline-flex;align-items:center;gap:6px;">${ico.car} ${d.kilometers} km travelled</span></div>` : '';
        logsHtml += `
          <div style="border:1px solid var(--border); padding: 12px; border-radius: 8px; margin-bottom: 12px; background: #fafafa;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <strong>${esc(d.date)}</strong>
              <span class="text-sm text-sec">${esc(d.start_time || '')} - ${esc(d.end_time || '')}</span>
            </div>
            <div class="text-sm" style="margin-bottom:4px;"><strong>Sites:</strong> ${esc(d.sites || 'â€”')}</div>
            <div class="text-sm"><strong>Summary:</strong> ${esc(d.summary || 'â€”')}</div>
            ${kmHtml}
            ${photosHtml}
          </div>
        `;
      });
    }

    let chkHtml = '';
    if (checksSnap.empty) {
      chkHtml = '<div class="empty-td" style="padding:16px;">No checklists found for this worker.</div>';
    } else {
      checksSnap.forEach(doc => {
        const d = doc.data();
        const failCount = (d.items || []).filter(i => i.status === 'Fail').length;
        const failBadge = failCount ? `<span style="background:#fef2f2; color:#b91c1c; padding:2px 8px; border-radius:4px; font-size:12px; font-weight:600;">${failCount} Failed</span>` : `<span style="background:#ecfdf5; color:#047857; padding:2px 8px; border-radius:4px; font-size:12px; font-weight:600;">All Clear</span>`;
        chkHtml += `
          <div style="border:1px solid var(--border); padding: 12px; border-radius: 8px; margin-bottom: 12px; background: #fafafa;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
              <strong>${esc(d.service_date || '')} â€” ${esc(d.client || '')}</strong>
              ${failBadge}
            </div>
            <div class="text-sm text-sec">Site: ${esc(d.site || 'â€”')} &bull; Type: ${esc(d.unit_type || 'â€”')}</div>
          </div>
        `;
      });
    }

    const modBody = document.querySelector('.overlay .mod-body');
    modBody.innerHTML = `
      <div class="row" style="gap: 24px;">
        <div style="flex: 1;">
          <h3 style="margin-bottom: 12px; font-size: 15px;">Recent Daily Logs</h3>
          <div style="max-height: 400px; overflow-y: auto; padding-right: 8px;">${logsHtml}</div>
        </div>
        <div style="flex: 1;">
          <h3 style="margin-bottom: 12px; font-size: 15px;">Recent Checklists</h3>
          <div style="max-height: 400px; overflow-y: auto; padding-right: 8px;">${chkHtml}</div>
        </div>
      </div>
    `;
  } catch (err) {
    console.error(err);
    const modBody = document.querySelector('.overlay .mod-body');
    if (modBody) {
      modBody.innerHTML = `<div class="alert alert-danger" style="margin: 24px;">Failed to load logs. Missing indexes or permissions. Check console.</div>`;
    }
  }
}
