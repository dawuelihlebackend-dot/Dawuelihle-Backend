/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   DASHBOARD
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function renderDashboard() {
  const revenue = DB.invoices.filter(i => i.status === 'Paid').reduce((s, i) => s + sumLI(i.line_items), 0);
  const unpaidAmt = DB.invoices.filter(i => i.status !== 'Paid').reduce((s, i) => s + sumLI(i.line_items), 0);
  const actDeals = DB.deals.filter(d => !['Won', 'Lost'].includes(d.stage)).length;
  const pQuotes = DB.quotes.filter(q => ['Pending', 'Sent', 'Draft'].includes(q.status)).length;

  // Chart Data Preparation (Last 6 months)
  const chartData = [];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const d = new Date();
  for (let i = 5; i >= 0; i--) {
    const d2 = new Date(d.getFullYear(), d.getMonth() - i, 1);
    const mStr = `${d2.getFullYear()}-${String(d2.getMonth() + 1).padStart(2, '0')}`;
    const mRev = DB.invoices.filter(inv => inv.status === 'Paid' && inv.created_at && inv.created_at.startsWith(mStr)).reduce((s, inv) => s + sumLI(inv.line_items), 0);
    chartData.push({ label: monthNames[d2.getMonth()], value: mRev });
  }
  const maxVal = Math.max(...chartData.map(d => d.value), 1); // Avoid div by 0

  // Activity Feed (Last 5 documents)
  const allDocs = [
    ...DB.invoices.map(d => ({ ...d, type: 'Invoice', icon: ico.filetext, color: 'var(--green)' })),
    ...DB.quotes.map(d => ({ ...d, type: 'Quote', icon: ico.filetext, color: 'var(--amber)' })),
    ...DB.job_cards.map(d => ({ ...d, type: 'Job Card', icon: ico.filetext, color: 'var(--blue)' }))
  ].sort((a, b) => (b.created_at || '').localeCompare(a.created_at || '')).slice(0, 5);

  el('content').innerHTML = `<div class="ani">
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Total Revenue</span><div class="stat-ico" style="background:var(--greens)">${ico.dollar.replace('stroke="currentColor"', 'stroke="var(--green)"')}</div></div>
      <div class="stat-val" style="color:var(--green)">${cur(revenue)}</div>
      <div class="stat-chg text-green">From paid invoices</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Active Deals</span><div class="stat-ico" style="background:var(--blues)">${ico.trend.replace('stroke="currentColor"', 'stroke="var(--blue)"')}</div></div>
      <div class="stat-val" style="color:var(--blue)">${actDeals}</div>
      <div class="stat-chg text-blue">${DB.deals.filter(d => d.stage === 'Won').length} won total</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Pending Quotes</span><div class="stat-ico" style="background:var(--ambers)">${ico.filetext.replace('stroke="currentColor"', 'stroke="var(--amber)"')}</div></div>
      <div class="stat-val" style="color:var(--amber)">${pQuotes}</div>
      <div class="stat-chg text-amber">${DB.quotes.length} quotes total</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Unpaid Invoices</span><div class="stat-ico" style="background:var(--reds)">${ico.clock.replace('stroke="currentColor"', 'stroke="var(--red)"')}</div></div>
      <div class="stat-val" style="color:var(--red)">${cur(unpaidAmt)}</div>
      <div class="stat-chg text-red">${DB.invoices.filter(i => i.status !== 'Paid').length} outstanding</div>
    </div>
  </div>

  <div class="dash-layout" style="display:grid;grid-template-columns:2fr 1fr;gap:20px;margin-top:20px;">
    
    <!-- Left Column -->
    <div style="display:flex;flex-direction:column;gap:20px">
      <!-- Chart -->
      <div class="card" style="width:100%;height:300px;display:flex;flex-direction:column;">
        <div class="card-hdr"><div class="card-title">Revenue (Last 6 Months)</div></div>
        <div style="flex:1;display:flex;align-items:flex-end;gap:12px;padding:10px 0;margin-top:10px;">
          ${chartData.map(d => {
            const pct = Math.round((d.value / maxVal) * 100);
            return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;">
              <div style="font-size:0.65rem;color:var(--t3);margin-bottom:4px;font-weight:600" title="${cur(d.value)}">${d.value > 0 ? 'R'+(d.value/1000).toFixed(1)+'k' : ''}</div>
              <div style="width:100%;max-width:40px;background:var(--blue);border-radius:4px 4px 0 0;height:${pct}%;min-height:2px;transition:height 0.5s ease-out"></div>
              <div style="font-size:0.75rem;color:var(--t2);margin-top:8px;font-weight:600">${d.label}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
      
      <!-- Activity Feed -->
      <div class="card" style="width:100%;">
        <div class="card-hdr"><div class="card-title">Recent Activity</div></div>
        <div style="display:flex;flex-direction:column;gap:12px;margin-top:10px;">
          ${allDocs.length ? allDocs.map(d => {
            const client = DB.clients.find(c => c.id === d.client_id)?.name || 'Unknown';
            return `<div style="display:flex;align-items:center;gap:12px;padding:10px;background:var(--bg2);border-radius:var(--r1);border:1px solid var(--bdr)">
              <div style="width:36px;height:36px;border-radius:50%;background:${d.color}20;color:${d.color};display:flex;align-items:center;justify-content:center;flex-shrink:0">
                ${d.icon}
              </div>
              <div style="flex:1">
                <div style="font-size:0.85rem;font-weight:600;color:var(--t1)">New ${d.type} created for ${esc(client)}</div>
                <div style="font-size:0.75rem;color:var(--t3);margin-top:2px">${esc(d.title)} &nbsp;·&nbsp; ${esc(d.created_at || 'Just now')}</div>
              </div>
              <div style="font-size:0.85rem;font-weight:700;color:var(--t1)">${cur(sumLI(d.line_items))}</div>
            </div>`;
          }).join('') : '<div class="empty-td">No recent activity</div>'}
        </div>
      </div>
    </div>

    <!-- Right Column: Target + Aging + Quick Actions -->
    <div style="display:flex;flex-direction:column;gap:20px">

      <!-- Revenue Target -->
      <div class="card" style="width:100%;">
        <div class="card-hdr"><div class="card-title">${ico.target} Monthly Target</div></div>
        <div style="padding:12px 16px 16px">
          ${(() => {
            const target = Number(DB.settings.monthlyTarget) || 0;
            const mStr = new Date().toISOString().slice(0,7);
            const monthRev = DB.invoices.filter(i => i.status === 'Paid' && (i.created_at||'').startsWith(mStr)).reduce((s, i) => s + sumLI(i.line_items), 0);
            const pct = target > 0 ? Math.min(100, Math.round(monthRev / target * 100)) : 0;
            const barColor = pct >= 100 ? 'var(--green)' : pct >= 60 ? 'var(--amber)' : 'var(--red)';
            return target === 0
              ? `<div class="empty-td" style="padding:10px 0">Set a monthly target in <strong style="cursor:pointer;color:var(--blue)" onclick="navigate('settings')">Settings</strong></div>`
              : `<div style="display:flex;justify-content:space-between;margin-bottom:8px;font-size:0.82rem">
                  <span style="color:var(--t2)">${cur(monthRev)} earned</span>
                  <span style="font-weight:700;color:${barColor}">${pct}%</span>
                </div>
                <div style="height:10px;border-radius:5px;background:var(--bg3)">
                  <div style="height:100%;border-radius:5px;background:${barColor};width:${pct}%;transition:width .5s ease"></div>
                </div>
                <div style="text-align:right;font-size:0.7rem;color:var(--t3);margin-top:6px">Target: ${cur(target)}</div>`;
          })()}
        </div>
      </div>

      <!-- Client Aging Report -->
      <div class="card" style="width:100%;">
        <div class="card-hdr"><div class="card-title">${ico.clock} Invoice Aging</div></div>
        <div style="padding:12px 16px 16px">
          ${(() => {
            const today2 = new Date();
            const buckets = { current: 0, d30: 0, d60: 0, d90: 0 };
            DB.invoices.filter(i => i.status !== 'Paid' && i.status !== 'Cancelled').forEach(i => {
              const amt = sumLI(i.line_items);
              if (!i.due_date) { buckets.current += amt; return; }
              const days = Math.floor((today2 - new Date(i.due_date)) / 86400000);
              if (days <= 0) buckets.current += amt;
              else if (days <= 30) buckets.d30 += amt;
              else if (days <= 60) buckets.d60 += amt;
              else buckets.d90 += amt;
            });
            const agingRows = [
              { label: 'Current', amt: buckets.current, color: 'var(--green)' },
              { label: '1–30 days', amt: buckets.d30, color: 'var(--amber)' },
              { label: '31–60 days', amt: buckets.d60, color: 'var(--orange, #f97316)' },
              { label: '60+ days', amt: buckets.d90, color: 'var(--red)' },
            ];
            return agingRows.map(r => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--bdr)">
                <span style="font-size:0.8rem;color:var(--t2)">${r.label}</span>
                <span style="font-weight:700;color:${r.color};font-size:0.85rem">${cur(r.amt)}</span>
              </div>`).join('');
          })()}
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="card" style="width:100%;align-self:start;">
        <div class="card-hdr"><div class="card-title">Quick Actions</div></div>
        <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--blue)" id="da-client">${ico.plus} New Client</button>
        <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--amber)" id="da-jc">${ico.plus} New Job Card</button>
        <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--purple)" id="da-quote">${ico.plus} Create Quote</button>
        <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--green)" id="da-inv">${ico.plus} Create Invoice</button>
        <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--red)" id="da-ps">${ico.plus} Add Payslip</button>
        <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--t3)" id="da-exp">${ico.plus} Log Expense</button>
      </div>

    </div>
  </div>
  </div>`;
  el('da-client').onclick = () => { navigate('clients'); openClientModal(); };
  el('da-jc').onclick = () => { navigate('job_cards'); openWFModal('job_cards'); };
  el('da-quote').onclick = () => { navigate('quotes'); openWFModal('quotes'); };
  el('da-inv').onclick = () => { navigate('invoices'); openWFModal('invoices'); };
  el('da-ps').onclick = () => { navigate('payslips'); openPayslipModal(); };
  el('da-exp').onclick = () => { navigate('expenses'); openExpenseModal(); };
}
