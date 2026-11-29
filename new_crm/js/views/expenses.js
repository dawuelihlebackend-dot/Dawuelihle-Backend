/* ══════════════════════════════════════════════════════════════
   EXPENSES — Track costs & profit/loss
══════════════════════════════════════════════════════════════ */

const EXPENSE_CATS = ['Fuel', 'Materials', 'Tools', 'Labour', 'Admin', 'Marketing', 'Utilities', 'Other'];

function renderExpenses() {
  const totalExpenses = DB.expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const totalRevenue  = DB.invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + sumLI(i.line_items), 0);
  const netProfit     = totalRevenue - totalExpenses;
  const profitColor   = netProfit >= 0 ? 'var(--green)' : 'var(--red)';

  const catTotals = {};
  EXPENSE_CATS.forEach(c => catTotals[c] = 0);
  DB.expenses.forEach(e => { catTotals[e.category] = (catTotals[e.category] || 0) + (Number(e.amount) || 0); });

  const byMonth = {};
  DB.expenses.forEach(e => {
    const m = (e.date || '').slice(0, 7);
    if (m) byMonth[m] = (byMonth[m] || 0) + (Number(e.amount) || 0);
  });
  const months = Object.keys(byMonth).sort().slice(-6);

  const rows = DB.expenses.length
    ? [...DB.expenses].sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(e => `
        <tr>
          <td class="text-sec text-sm">${esc(e.date || '—')}</td>
          <td><span class="badge b-gray">${esc(e.category || 'Other')}</span></td>
          <td>${esc(e.description || '—')}</td>
          <td class="fw7 text-red">${cur(e.amount)}</td>
          <td class="td-r"><div class="td-act">
            <button class="btn btn-secondary btn-ico btn-sm" data-edit-exp="${e.id}">${ico.edit}</button>
            <button class="btn btn-danger btn-ico btn-sm" data-del-exp="${e.id}">${ico.trash}</button>
          </div></td>
        </tr>`).join('')
    : `<tr><td colspan="5" class="empty-td">No expenses yet. Add your first expense to track costs.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="stats-grid" style="margin-bottom:20px">
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Total Revenue</span><div class="stat-ico" style="background:var(--greens)">${ico.dollar.replace('stroke="currentColor"','stroke="var(--green)"')}</div></div>
      <div class="stat-val" style="color:var(--green)">${cur(totalRevenue)}</div>
      <div class="stat-chg text-green">From paid invoices</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Total Expenses</span><div class="stat-ico" style="background:var(--reds)">${ico.trend.replace('stroke="currentColor"','stroke="var(--red)"')}</div></div>
      <div class="stat-val" style="color:var(--red)">${cur(totalExpenses)}</div>
      <div class="stat-chg text-red">${DB.expenses.length} transactions</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Net Profit</span><div class="stat-ico" style="background:${netProfit>=0?'var(--greens)':'var(--reds)'}">${ico.target.replace('stroke="currentColor"','stroke="'+profitColor+'"')}</div></div>
      <div class="stat-val" style="color:${profitColor}">${cur(netProfit)}</div>
      <div class="stat-chg" style="color:${profitColor}">${netProfit>=0?'Profitable':'Loss'}</div>
    </div>
  </div>

  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:20px">
    <div class="card">
      <div class="card-hdr"><div class="card-title">By Category</div></div>
      <div style="padding:4px 16px 16px">
        ${EXPENSE_CATS.map(c => {
          const amt = catTotals[c] || 0;
          const pct = totalExpenses > 0 ? Math.round(amt / totalExpenses * 100) : 0;
          if (!amt) return '';
          return `<div style="margin-top:12px">
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px">
              <span style="font-weight:600;color:var(--t1)">${esc(c)}</span>
              <span style="color:var(--t3)">${cur(amt)} &nbsp;(${pct}%)</span>
            </div>
            <div style="height:6px;border-radius:4px;background:var(--bg3)">
              <div style="height:100%;border-radius:4px;background:var(--blue);width:${pct}%"></div>
            </div>
          </div>`;
        }).join('')}
        ${totalExpenses === 0 ? '<div class="empty-td">No data yet</div>' : ''}
      </div>
    </div>
    <div class="card">
      <div class="card-hdr"><div class="card-title">Monthly Spend (Last 6 mo.)</div></div>
      <div style="padding:4px 16px 16px">
        ${months.length ? months.map(m => {
          const amt = byMonth[m] || 0;
          const maxM = Math.max(...months.map(x => byMonth[x] || 0), 1);
          const pct = Math.round(amt / maxM * 100);
          return `<div style="margin-top:12px">
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:4px">
              <span style="font-weight:600;color:var(--t1)">${m}</span>
              <span style="color:var(--red)">${cur(amt)}</span>
            </div>
            <div style="height:6px;border-radius:4px;background:var(--bg3)">
              <div style="height:100%;border-radius:4px;background:var(--red);width:${pct}%"></div>
            </div>
          </div>`;
        }).join('') : '<div class="empty-td">No data yet</div>'}
      </div>
    </div>
  </div>

  <div class="vh mb3">
    <h2>All Expenses</h2>
    <button class="btn btn-primary" id="btn-add-exp">${ico.plus} Add Expense</button>
  </div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-exp').onclick = () => openExpenseModal();
  document.querySelectorAll('[data-edit-exp]').forEach(b => b.onclick = () => openExpenseModal(DB.expenses.find(x => x.id === b.dataset.editExp)));
  document.querySelectorAll('[data-del-exp]').forEach(b => b.onclick = async () => {
    if (!confirm('Delete this expense? This cannot be undone.')) return;
    await API.del('expenses', b.dataset.delExp);
    auditLog('Deleted expense', b.dataset.delExp);
    toast('Expense deleted', 'danger');
    renderExpenses();
  });

}

function openExpenseModal(exp = null) {
  const catOpts = EXPENSE_CATS.map(c => `<option${exp?.category === c ? ' selected' : ''}>${c}</option>`).join('');
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${exp ? 'Edit Expense' : 'New Expense'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fr">
        <div class="fg"><label class="lbl">Date *</label><input class="fc" id="exp-date" type="date" value="${esc(exp?.date || today())}"/></div>
        <div class="fg"><label class="lbl">Category</label><select class="fc" id="exp-cat">${catOpts}</select></div>
      </div>
      <div class="fg"><label class="lbl">Description</label><input class="fc" id="exp-desc" value="${esc(exp?.description)}" placeholder="e.g. Fuel for site visit"/></div>
      <div class="fg"><label class="lbl">Amount (R) *</label><input class="fc" id="exp-amt" type="number" min="0" step="0.01" value="${exp?.amount || ''}"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Expense</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const amt = parseFloat(el('exp-amt').value);
    if (!amt || isNaN(amt)) return;
    const rec = {
      id: exp ? exp.id : genId(),
      date: el('exp-date').value,
      category: el('exp-cat').value,
      description: el('exp-desc').value,
      amount: amt
    };
    await API.save('expenses', rec);
    auditLog(exp ? 'Edited expense' : 'Added expense', rec.description);
    toast(exp ? 'Expense updated' : 'Expense added');
    closeModal(); renderExpenses();
  };
}
