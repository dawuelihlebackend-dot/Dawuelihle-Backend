/* âââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
   NEXUS CRM â Navigation, Routing & UI Shell
âââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ */

/* ââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
   NAV
ââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ */
const NAV = [
  { s: 'Main', items: [{ id: 'dashboard', l: 'Dashboard', ic: 'dashboard' }, { id: 'chat', l: 'Chat & Jobs', ic: 'chat' }] },
  { s: 'Business', items: [{ id: 'clients', l: 'Clients & Deals', ic: 'users', roles: ['admin', 'manager', 'sales'] }, { id: 'catalog', l: 'Item Catalog', ic: 'package', roles: ['admin', 'manager'] }, { id: 'expenses', l: 'Expenses', ic: 'trend', roles: ['admin', 'manager'] }] },
  { s: 'Operations', items: [{ id: 'job_cards', l: 'Job Cards', ic: 'briefcase' }, { id: 'quotes', l: 'Quotes', ic: 'filetext', roles: ['admin', 'manager', 'sales'] }, { id: 'invoices', l: 'Invoices', ic: 'filecheck', roles: ['admin', 'manager', 'sales'] }, { id: 'inventory', l: 'Inventory', ic: 'box', roles: ['admin', 'manager'] }, { id: 'field_reports', l: 'Field Reports', ic: 'clipboard', roles: ['admin', 'manager'] }] },
  { s: 'Payroll', items: [{ id: 'payslips', l: 'Payslips', ic: 'banknote', roles: ['admin'] }] },
  { s: 'System', items: [{ id: 'team', l: 'Team & Users', ic: 'users', roles: ['admin'] }, { id: 'settings', l: 'Settings', ic: 'settings', roles: ['admin'] }] },
];

let currentView = 'dashboard';

function renderSidebar() {
  const logoSrc = typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg';
  const userRole = DB.currentUser?.role || 'admin';
  el('sidebar').innerHTML = `
    <div class="brand">
      <div style="width:40px;height:40px;margin-right:12px;flex-shrink:0;background:#fff;border-radius:8px;padding:2px;"><img src="${logoSrc}" style="width:100%;height:100%;object-fit:contain;"/></div>
      <div><div class="brand-name">Dawuelihle</div><div class="brand-sub">HVAC &amp; Refrigeration</div></div>
    </div>
    ${NAV.map(({ s, items }) => {
      const allowed = items.filter(i => !i.roles || i.roles.includes(userRole));
      if (!allowed.length) return '';
      return `
        <div class="nav-sec">${s}</div>
        ${allowed.map(({ id, l, ic }) => {
          const isActive = currentView === id;
          return `
          <div class="nav-item${isActive ? ' active' : ''}" data-view="${id}" onclick="navigate('${id}')">
            ${typeof ph === 'function' ? ph(ic, { size: 18, weight: isActive ? 'fill' : 'regular' }) : (ico[ic] || '')}<span>${l}</span>
          </div>`;
        }).join('')}
      `;
    }).join('')}
    <div class="sidebar-user-card" style="margin-top:auto;border-top:1px solid var(--bdr);padding:1rem 0.75rem 0.75rem;display:flex;align-items:center;gap:10px;">
      <div class="sidebar-user-avatar" style="width:36px;height:36px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;flex-shrink:0;">${(DB.currentUser?.display_name || DB.currentUser?.email || 'Admin').split(' ').filter(Boolean).map(w=>w[0]).join('').slice(0,2).toUpperCase() || 'AD'}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:0.8rem;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(DB.currentUser?.display_name || DB.currentUser?.email || 'Administrator')}</div>
        <div style="font-size:0.7rem;color:var(--t3);text-transform:capitalize;">${esc(userRole)}</div>
      </div>
      <button id="btn-logout" title="Sign Out" aria-label="Sign Out" style="background:none;border:none;cursor:pointer;color:var(--t3);padding:4px;border-radius:var(--r1);display:flex;align-items:center;" onmouseover="this.style.color='var(--red)'" onmouseout="this.style.color='var(--t3)'">
        ${typeof ph === 'function' ? ph('signout', { size: 18 }) : (ico.signout || '')}
      </button>
    </div>
    `;
  if (el('btn-logout')) el('btn-logout').onclick = () => fbAuth.signOut();
}

/* ââ Mobile Sidebar Toggle âââââââââââââââââââââââââââââââââââ */
function toggleSidebar(forceClose) {
  const sidebar = el('sidebar');
  const backdrop = el('sidebar-backdrop');
  if (!sidebar) return;
  const isOpen = sidebar.classList.contains('open');
  if (forceClose || isOpen) {
    sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
  } else {
    sidebar.classList.add('open');
    if (backdrop) backdrop.classList.add('active');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const hamburger = el('hamburger-btn');
  const backdrop = el('sidebar-backdrop');
  if (hamburger) hamburger.addEventListener('click', () => toggleSidebar());
  if (backdrop) backdrop.addEventListener('click', () => toggleSidebar(true));

  // Global delegated click listener for table rows to open the Master-Detail Inspector
  document.addEventListener('click', (e) => {
    // If click was on a button, link, input, or inside .td-act, don't trigger inspector row selection
    if (e.target.closest('button, a, input, select, textarea, .td-act')) return;

    const row = e.target.closest('tbody tr');
    if (!row) return;

    if (row.dataset.rowClient) {
      document.querySelectorAll('tbody tr.selected').forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');
      openInspector('client', row.dataset.rowClient);
    } else if (row.dataset.rowWf && row.dataset.rowId) {
      document.querySelectorAll('tbody tr.selected').forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');
      openInspector(row.dataset.rowWf, row.dataset.rowId);
    } else if (row.dataset.rowInv) {
      document.querySelectorAll('tbody tr.selected').forEach(r => r.classList.remove('selected'));
      row.classList.add('selected');
      openInspector('inventory', row.dataset.rowInv);
    }
  });
});

function navigate(view) {
  currentView = view;
  try { toggleSidebar(true); } catch(e) {}
  try { if (window.closeInspector) window.closeInspector(); } catch(e) {}
  try { renderSidebar(); } catch(e) {}
  const m = META[view] || { t: 'Dashboard', s: 'Overview' };
  if (el('page-title')) el('page-title').textContent = m.t;
  if (el('page-sub')) el('page-sub').textContent = m.s;
  // Toggle chat-active and settings-active on the real #content div
  const contentEl = document.getElementById('content');
  if (contentEl) {
    contentEl.classList.toggle('chat-active', view === 'chat');
    contentEl.classList.toggle('settings-active', view === 'settings');
  }
  const views = {
    dashboard: renderDashboard, chat: renderChat, clients: renderClients, catalog: renderCatalog,
    job_cards: () => renderWorkflow('job_cards'), quotes: () => renderWorkflow('quotes'),
    invoices: () => renderWorkflow('invoices'), payslips: renderPayslips,
    expenses: renderExpenses, inventory: renderInventory,
    field_reports: renderFieldReports,
    team: renderTeam, settings: renderSettings
  };
  try {
    (views[view] || renderDashboard)();
  } catch(err) {
    console.error('Error rendering view ' + view, err);
  }
}
window.navigate = navigate;

/* ──────────────────────────────────────────────────────────
   HEADER — show logged-in user avatar
──────────────────────────────────────────────────────────── */
function updateHeaderAvatar() {
  const avatarEl = el('user-avatar');
  if (!avatarEl || !DB.currentUser) return;
  const initials = (DB.currentUser.display_name || DB.currentUser.email || 'U')
    .split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  avatarEl.textContent = initials;
  avatarEl.title = DB.currentUser.display_name || DB.currentUser.email || '';
}

/* ──────────────────────────────────────────────────────────
   THEME MANAGEMENT (LIGHT/DARK MODE)
──────────────────────────────────────────────────────────── */
const initTheme = () => {
  const savedTheme = localStorage.getItem('crm_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const toggleBtn = el('theme-toggle');
  if (toggleBtn) {
    const iconMoon = el('theme-icon-moon');
    const iconSun = el('theme-icon-sun');

    if (savedTheme === 'light') {
      if (iconMoon) iconMoon.style.display = 'none';
      if (iconSun) iconSun.style.display = 'block';
    }

    toggleBtn.onclick = () => {
      const isCurrentlyLight = document.documentElement.getAttribute('data-theme') === 'light';
      const newTheme = isCurrentlyLight ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('crm_theme', newTheme);
      if (newTheme === 'light') {
        if (iconMoon) iconMoon.style.display = 'none';
        if (iconSun) iconSun.style.display = 'block';
      } else {
        if (iconMoon) iconMoon.style.display = 'block';
        if (iconSun) iconSun.style.display = 'none';
      }
    };
  }
};

initTheme();

/* ââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ
   HEADER ACTIONS
ââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââââ */
window.showUserMenu = function () {
  navigate('settings');
};

/* ──────────────────────────────────────────────────────────
   MASTER-DETAIL INSPECTOR PANEL CONTROLLER
   High-density right inspector (340px) that updates on row click
──────────────────────────────────────────────────────────── */
let currentInspectorItem = null;
let currentInspectorType = null;

window.openDocPreviewById = function(type, id) {
  const coll = (WF_CFG[type]?.key || type);
  const rec = (DB[coll] || []).find(x => x.id === id);
  if (rec && typeof openDocPreview === 'function') openDocPreview(type, rec);
};
window.openSendModalById = function(type, id) {
  const coll = (WF_CFG[type]?.key || type);
  const rec = (DB[coll] || []).find(x => x.id === id);
  if (rec && typeof openSendModal === 'function') openSendModal(type, rec);
};
window.openWFModalById = function(type, id) {
  const coll = (WF_CFG[type]?.key || type);
  const rec = (DB[coll] || []).find(x => x.id === id);
  if (rec && typeof openWFModal === 'function') openWFModal(type, rec);
};

window.closeInspector = function() {
  const inspector = el('detail-inspector');
  if (inspector) inspector.classList.add('hidden');
  document.querySelectorAll('tbody tr.selected').forEach(tr => tr.classList.remove('selected'));
  currentInspectorItem = null;
  currentInspectorType = null;
};

window.openInspector = function(type, id) {
  const inspector = el('detail-inspector');
  if (!inspector) return;

  currentInspectorType = type;
  let item = null;
  let title = 'Details';
  let bodyHtml = '';

  if (type === 'client') {
    item = DB.clients.find(c => c.id === id);
    if (!item) return;
    title = esc(item.name || 'Client Details');
    const totalBilled = DB.invoices.filter(i => i.client_id === item.id).reduce((s, i) => s + sumLI(i.line_items), 0);
    const invoiceCount = DB.invoices.filter(i => i.client_id === item.id).length;
    const quoteCount = DB.quotes.filter(q => q.client_id === item.id).length;
    const jobCount = DB.job_cards.filter(j => j.client_id === item.id).length;
    const notes = (DB.client_notes || []).filter(n => n.client_id === item.id);

    bodyHtml = `
      <div class="inspector-field">
        <span class="inspector-field-lbl">Status</span>
        <div><span class="badge ${badgeCls(item.status)}"><span class="bdot"></span>${esc(item.status || 'Active')}</span></div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Company</span>
        <div class="inspector-field-val">${esc(item.company || '—')}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Email</span>
        <div class="inspector-field-val selectable">${esc(item.email || '—')}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Phone</span>
        <div class="inspector-field-val selectable">${esc(item.phone || '—')}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Address</span>
        <div class="inspector-field-val">${esc(item.address || '—')}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Total Billed</span>
        <div class="inspector-field-val fw7" style="color:var(--t1);font-size:1.1rem">${cur(totalBilled)}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Activity Summary</span>
        <div style="display:flex;gap:8px;margin-top:4px;">
          <span class="badge b-blue">${jobCount} Jobs</span>
          <span class="badge b-amber">${quoteCount} Quotes</span>
          <span class="badge b-green">${invoiceCount} Invoices</span>
        </div>
      </div>
      ${notes.length ? `
      <div class="inspector-field">
        <span class="inspector-field-lbl">Recent Notes (${notes.length})</span>
        <div style="display:flex;flex-direction:column;gap:6px;max-height:140px;overflow-y:auto;padding-right:4px;">
          ${notes.slice(0, 3).map(n => `<div style="background:var(--bg2);padding:6px 8px;border-radius:var(--r1);font-size:11px;border:1px solid var(--bdr);">
            <div style="color:var(--t3);font-size:10px;margin-bottom:2px;">${esc(n.created_at || '')}</div>
            <div style="color:var(--t1);">${esc(n.text || '')}</div>
          </div>`).join('')}
        </div>
      </div>` : ''}
      <div class="inspector-actions">
        <button class="btn btn-primary btn-sm btn-full" onclick="openClientHistoryModal('${item.id}')">${typeof ph === 'function' ? ph('history', { size: 14 }) : ''} Full History</button>
        <button class="btn btn-secondary btn-sm" onclick="openClientModal(DB.clients.find(c=>c.id==='${item.id}'))">${typeof ph === 'function' ? ph('edit', { size: 14 }) : ''} Edit</button>
      </div>
    `;
  } else if (type === 'quotes' || type === 'invoices' || type === 'job_cards') {
    const list = DB[WF_CFG[type]?.key] || [];
    item = list.find(x => x.id === id);
    if (!item) return;
    const client = DB.clients.find(c => c.id === item.client_id) || {};
    const total = sumLI(item.line_items);
    title = esc(item.title || WF_CFG[type]?.label);

    bodyHtml = `
      <div class="inspector-field">
        <span class="inspector-field-lbl">Status</span>
        <div>${badge(item.status)}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Client</span>
        <div class="inspector-field-val">${esc(client.name || '—')}</div>
        <div style="font-size:11px;color:var(--t3);">${esc(client.company || '')}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Created Date</span>
        <div class="inspector-field-val">${esc(item.created_at || '—')}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Total Amount</span>
        <div class="inspector-field-val fw7" style="color:var(--t1);font-size:1.15rem">${cur(total)}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Line Items (${(item.line_items || []).length})</span>
        <div style="display:flex;flex-direction:column;gap:4px;max-height:150px;overflow-y:auto;border:1px solid var(--bdr);border-radius:var(--r1);padding:6px;background:var(--bg2);">
          ${(item.line_items || []).map(li => `
            <div style="display:flex;justify-content:space-between;font-size:12px;">
              <span style="color:var(--t1);">${esc(li.desc || li.name || 'Item')} × ${li.qty || 1}</span>
              <span class="fw7">${cur((li.qty || 1) * (li.rate || li.price || 0))}</span>
            </div>
          `).join('') || '<div style="font-size:11px;color:var(--t3);">No items</div>'}
        </div>
      </div>
      ${item.notes ? `
      <div class="inspector-field">
        <span class="inspector-field-lbl">Notes</span>
        <div style="background:var(--bg2);padding:6px 8px;border-radius:var(--r1);font-size:12px;border:1px solid var(--bdr);color:var(--t2);">${esc(item.notes)}</div>
      </div>` : ''}
      <div class="inspector-actions" style="flex-direction:column;">
        <button class="btn btn-primary btn-sm btn-full" onclick="openDocPreviewById('${type}', '${item.id}')">${typeof ph === 'function' ? ph('eye', { size: 14 }) : ''} View / Print Document</button>
        <div style="display:flex;gap:6px;">
          <button class="btn btn-secondary btn-sm" style="flex:1" onclick="openSendModalById('${type}', '${item.id}')">${typeof ph === 'function' ? ph('send', { size: 14 }) : ''} Send</button>
          <button class="btn btn-secondary btn-sm" style="flex:1" onclick="openWFModalById('${type}', '${item.id}')">${typeof ph === 'function' ? ph('edit', { size: 14 }) : ''} Edit</button>
        </div>
      </div>
    `;
  } else if (type === 'inventory') {
    item = (DB.inventory || []).find(x => x.id === id);
    if (!item) return;
    title = esc(item.name || 'Inventory Item');
    const isLow = Number(item.qty || 0) <= Number(item.min_qty || 0);

    bodyHtml = `
      <div class="inspector-field">
        <span class="inspector-field-lbl">SKU</span>
        <div class="inspector-field-val selectable">${esc(item.sku || '—')}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Stock Status</span>
        <div><span class="badge ${isLow ? 'b-red' : 'b-green'}"><span class="bdot"></span>${isLow ? 'Low Stock' : 'In Stock'} (${item.qty || 0} ${esc(item.unit || 'units')})</span></div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Unit Price</span>
        <div class="inspector-field-val fw7" style="color:var(--t1);font-size:1.15rem">${cur(item.price || 0)}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Cost Price</span>
        <div class="inspector-field-val">${cur(item.cost || 0)}</div>
      </div>
      <div class="inspector-field">
        <span class="inspector-field-lbl">Location / Category</span>
        <div class="inspector-field-val">${esc(item.category || item.location || 'General')}</div>
      </div>
      <div class="inspector-actions">
        <button class="btn btn-secondary btn-sm btn-full" onclick="openInventoryModal(DB.inventory.find(x=>x.id==='${item.id}'))">${typeof ph === 'function' ? ph('edit', { size: 14 }) : ''} Edit Item</button>
      </div>
    `;
  }

  if (!item) return;
  currentInspectorItem = item;

  inspector.innerHTML = `
    <div class="inspector-hdr">
      <div style="display:flex;align-items:center;gap:6px;">
        <span class="inspector-title" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px;">${title}</span>
      </div>
      <button class="btn btn-secondary btn-ico btn-sm" onclick="closeInspector()" title="Close Inspector" aria-label="Close Inspector">
        ${typeof ph === 'function' ? ph('x', { size: 14 }) : '✕'}
      </button>
    </div>
    <div class="inspector-body">
      ${bodyHtml}
    </div>
  `;
  inspector.classList.remove('hidden');
};

