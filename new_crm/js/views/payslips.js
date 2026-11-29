/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   PAYSLIPS
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */
function renderPayslips() {
  const rows = DB.payslips.length
    ? DB.payslips.map(ps => `<tr>
        <td><span class="td-name">${esc(ps.employee_name)}</span><div class="td-sub">${esc(ps.employee_id || '')}</div></td>
        <td class="text-sec text-sm">${esc(ps.position || 'â€”')}</td>
        <td class="text-xs text-muted">${esc(ps.period_start)} â†’ ${esc(ps.period_end)}</td>
        <td class="text-sm">${cur(ps.gross_salary)}</td>
        <td class="text-red text-sm">-${cur(ps.deductions)}</td>
        <td class="text-green fw7">${cur(ps.net_salary)}</td>
        <td>${badge(ps.status)}</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-preview-ps="${ps.id}" title="Preview / PDF">${ico.eye}</button>
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-ps="${ps.id}" title="Edit">${ico.edit}</button>
          ${ps.status !== 'Paid' ? `<button class="btn btn-success btn-sm" data-paid-ps="${ps.id}">${ico.check} Mark Paid</button>` : ''}
          <button class="btn btn-danger btn-ico btn-sm" data-del-ps="${ps.id}" title="Delete">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="8" class="empty-td">No payslips generated yet.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="vh"><h2>Employee Payslips</h2>
    <div>
      <button class="btn btn-secondary" id="btn-auto-ps">${ico.zap} Auto-Generate</button>
      <button class="btn btn-primary" id="btn-add-ps" style="margin-left:8px">${ico.plus} Generate Payslip</button>
    </div>
  </div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Employee</th><th>Position</th><th>Period</th><th>Gross</th><th>Deductions</th><th>Net Pay</th><th>Status</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-ps').onclick = () => openPayslipModal();
  el('btn-auto-ps').onclick = () => openAutoGenerateModal();
  document.querySelectorAll('[data-preview-ps]').forEach(b => b.onclick = () => { const ps = DB.payslips.find(x => x.id === b.dataset.previewPs); if (ps) openPayslipPreview(ps); });
  document.querySelectorAll('[data-edit-ps]').forEach(b => b.onclick = () => openPayslipModal(DB.payslips.find(x => x.id === b.dataset.editPs)));
  document.querySelectorAll('[data-paid-ps]').forEach(b => b.onclick = async () => { const ps = DB.payslips.find(x => x.id === b.dataset.paidPs); if (ps) { ps.status = 'Paid'; await API.save('payslips', ps); toast('Marked as Paid'); renderPayslips(); } });
  document.querySelectorAll('[data-del-ps]').forEach(b => b.onclick = async () => { await API.del('payslips', b.dataset.delPs); toast('Payslip deleted', 'danger'); renderPayslips(); });
}

function openAutoGenerateModal() {
  const d = new Date();
  const defMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  showModal(`
    <div class="mod-hdr"><span class="mod-title">Auto-Generate Payslips</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <p style="margin-bottom:12px; color:var(--t2); font-size:14px;">This will scan all submitted daily logs for the selected month and automatically generate draft payslips for all workers.</p>
      <div class="fg"><label class="lbl">Select Month</label><input type="month" class="fc" id="auto-month" value="${defMonth}"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Generate</button>
    </div>
  `);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const month = el('auto-month').value;
    if(!month) return;
    
    // Disable button to prevent double clicks
    const btn = el('m-save');
    btn.disabled = true;
    btn.textContent = 'Processing...';

    // Figure out start and end dates of the month
    const year = parseInt(month.split('-')[0]);
    const mNum = parseInt(month.split('-')[1]);
    const startDate = `${year}-${String(mNum).padStart(2, '0')}-01`;
    const lastDay = new Date(year, mNum, 0).getDate();
    const endDate = `${year}-${String(mNum).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;

    try {
      // Fetch all daily logs in that date range
      const snap = await fbDb.collection('daily_logs')
        .where('date', '>=', startDate)
        .where('date', '<=', endDate)
        .get();
      
      const logsByEmp = {};
      snap.forEach(doc => {
        const d = doc.data();
        if(d.employee_id && d.date) {
          if(!logsByEmp[d.employee_id]) logsByEmp[d.employee_id] = new Set();
          logsByEmp[d.employee_id].add(d.date);
        }
      });

      let generated = 0;
      for (const u of (DB.users || [])) {
        // Only auto-generate payslips for technicians and workers
        if (u.role !== 'technician' && u.role !== 'worker') continue;

        const dates = logsByEmp[u.id] || new Set();
        const daysWorked = dates.size;

        const rate = Number(u.daily_rate) || 0;
        const gross = daysWorked * rate;
        
        const rec = {
          id: genId(),
          employee_name: u.display_name,
          employee_id: u.id,
          position: u.role ? u.role.charAt(0).toUpperCase() + u.role.slice(1) : '',
          status: 'Draft',
          period_start: startDate,
          period_end: endDate,
          hours_worked: daysWorked,
          hourly_rate: rate,
          gross_salary: gross,
          deductions: 0,
          net_salary: gross
        };
        await API.save('payslips', rec);
        generated++;
      }
      
      closeModal();
      toast('Generated ' + generated + ' payslips for ' + month, 'success');
      await API.fetchAll(); // Refresh payslips in DB
      renderPayslips();
    } catch(e) {
      console.error(e);
      alert('Error generating payslips: ' + e.message);
      btn.disabled = false;
      btn.textContent = 'Generate';
    }
  };
}

// Background engine for generating payslips
async function autoGeneratePayslipsForMonth(month) {
  try {
    // Check if any payslips for this month already exist
    const alreadyExists = DB.payslips?.some(p => p.period_start && p.period_start.startsWith(month));
    if (alreadyExists) {
      console.log(`Payslips for ${month} already exist. Skipping auto-generation.`);
      return false; // Skip
    }

    const year = parseInt(month.split('-')[0]);
    const mNum = parseInt(month.split('-')[1]);
    const startDate = `${year}-${String(mNum).padStart(2, '0')}-01`;
    const lastDay = new Date(year, mNum, 0).getDate();
    const endDate = `${year}-${String(mNum).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`;

    const snap = await fbDb.collection('daily_logs')
      .where('date', '>=', startDate)
      .where('date', '<=', endDate)
      .get();
    
    // We no longer return early if snap.empty, because we want to generate payslips with 0 days worked for all workers

    const logsByEmp = {};
    snap.forEach(doc => {
      const d = doc.data();
      if (d.employee_id && d.date) {
        if (!logsByEmp[d.employee_id]) logsByEmp[d.employee_id] = new Set();
        logsByEmp[d.employee_id].add(d.date);
      }
    });

    let generated = 0;
    for (const u of (DB.users || [])) {
      // Only auto-generate payslips for technicians and workers
      if (u.role !== 'technician' && u.role !== 'worker') continue;

      const dates = logsByEmp[u.id] || new Set();
      const daysWorked = dates.size;

      const rate = Number(u.daily_rate) || 0;
      const gross = daysWorked * rate;
      
      const rec = {
        id: genId(),
        employee_name: u.display_name,
        employee_id: u.id,
        position: u.role ? u.role.charAt(0).toUpperCase() + u.role.slice(1) : '',
        status: 'Draft',
        period_start: startDate,
        period_end: endDate,
        hours_worked: daysWorked,
        hourly_rate: rate,
        gross_salary: gross,
        deductions: 0,
        net_salary: gross
      };
      await API.save('payslips', rec);
      generated++;
    }
    
    if (generated > 0) {
      toast(`Automated Payslips Generated for ${month}!`, 'success');
      await API.fetchAll(); // Refresh payslips in DB
      if (window.currentView === 'payslips') renderPayslips();
    }
    return true;
  } catch (err) {
    console.error('Background payslip generation failed:', err);
    return false;
  }
}

// Called on login/app load
async function checkAndRunMonthlyAutomations() {
  // Only admins can trigger background automations to avoid duplicate runs from multiple users
  if (DB.currentUser?.role !== 'admin') return;

  const d = new Date();
  const year = d.getFullYear();
  const mNum = d.getMonth() + 1; // 1-12
  const day = d.getDate();

  const lastDayOfMonth = new Date(year, mNum, 0).getDate();
  const currentMonthStr = `${year}-${String(mNum).padStart(2, '0')}`;
  
  // If it's the last day of the month, generate for current month
  if (day === lastDayOfMonth) {
    await autoGeneratePayslipsForMonth(currentMonthStr);
  }
  // If it's the first 5 days of a month, generate for the PREVIOUS month just in case they didn't log in on the last day
  else if (day <= 5) {
    const prevMonthDate = new Date(year, d.getMonth() - 1, 1);
    const prevMonthStr = `${prevMonthDate.getFullYear()}-${String(prevMonthDate.getMonth() + 1).padStart(2, '0')}`;
    await autoGeneratePayslipsForMonth(prevMonthStr);
  }
}


function openPayslipModal(ps = null) {
  el('content').innerHTML = `<div class="ani">
    <div class="vh mb4">
      <h2>${ps ? 'Edit Payslip' : 'Generate Payslip'}</h2>
      <div>
        <button class="btn btn-secondary" id="m-cancel">Cancel</button>
        <button class="btn btn-primary" id="m-save" style="margin-left:12px">Save Payslip</button>
      </div>
    </div>
    <div class="card" style="max-width:900px;margin:0 auto;padding:12px;">
      <div class="mod-body" style="padding:24px;">
        <div class="fr">
          <div class="fg">
            <label class="lbl">Select Employee (Auto-fill)</label>
            <select class="fc" id="ps-user-select">
              <option value="">-- Custom / Manual Entry --</option>
              ${(DB.users || []).map(u => `<option value="${u.id}"${ps?.employee_id === u.id ? ' selected' : ''}>${esc(u.display_name)}</option>`).join('')}
            </select>
          </div>
          <div class="fg"><label class="lbl">Employee Name *</label><input class="fc" id="ps-name" value="${esc(ps?.employee_name)}" placeholder="Jane Smith"/></div>
          <div class="fg"><label class="lbl">Employee ID</label><input class="fc" id="ps-id" value="${esc(ps?.employee_id)}" placeholder="EMP001"/></div>
        </div>
        <div class="fr">
          <div class="fg"><label class="lbl">Position</label><input class="fc" id="ps-pos" value="${esc(ps?.position)}" placeholder="Lead Technician"/></div>
          <div class="fg"><label class="lbl">Status</label>
            <select class="fc" id="ps-status">
              <option${ps?.status === 'Draft' ? ' selected' : ''}>Draft</option>
              <option${ps?.status === 'Pending' ? ' selected' : ''}>Pending</option>
              <option${ps?.status === 'Paid' ? ' selected' : ''}>Paid</option>
            </select>
          </div>
        </div>
        <div class="fr">
          <div class="fg"><label class="lbl">Period Start</label><input class="fc" id="ps-start" type="date" value="${esc(ps?.period_start || today())}"/></div>
          <div class="fg"><label class="lbl">Period End</label><input class="fc" id="ps-end" type="date" value="${esc(ps?.period_end || today())}"/></div>
        </div>
        <div class="divider"></div>
        <div class="fr">
          <div class="fg"><label class="lbl">Days Worked</label><input class="fc" id="ps-hours" type="number" value="${ps?.hours_worked || ''}" placeholder="e.g. 20"/></div>
          <div class="fg"><label class="lbl">Daily Rate (R)</label><input class="fc" id="ps-rate-val" type="number" value="${ps?.hourly_rate || ''}" placeholder="e.g. 1500"/></div>
        </div>
        <div class="fg"><label class="lbl">Gross Salary (R) *</label><input class="fc" id="ps-gross" type="number" value="${ps?.gross_salary || ''}" placeholder="Calculated from days, or type manually"/></div>
        <div class="divider"></div>
        <div class="fg"><label class="lbl">Total Deductions (R)</label><input class="fc" id="ps-ded" type="number" value="${ps?.deductions || ''}" placeholder="0.00"/></div>
        <div class="ps-grid" id="ps-calc">
          <div class="ps-field" style="border-color:var(--greenb)"><div class="ps-lbl">Net Pay</div><div class="ps-val text-green" id="ps-net">${cur(ps?.net_salary || 0)}</div></div>
          <div class="ps-field"><div class="ps-lbl">Deduction Rate</div><div class="ps-val" id="ps-rate">${ps ? ((ps.deductions / Math.max(ps.gross_salary, 1)) * 100).toFixed(1) : '0.0'}%</div></div>
        </div>
      </div>
    </div>
  </div>`;

  el('m-cancel').onclick = renderPayslips;
  function updateCalc(e) {
    if (e?.target?.id === 'ps-hours' || e?.target?.id === 'ps-rate-val') {
      const hrs = Number(el('ps-hours').value) || 0;
      const rt = Number(el('ps-rate-val').value) || 0;
      if (hrs && rt) el('ps-gross').value = (hrs * rt).toFixed(2);
    }
    const g = Number(el('ps-gross').value) || 0;
    const d = Number(el('ps-ded').value) || 0;
    el('ps-net').textContent = cur(g - d);
    el('ps-rate').textContent = ((d / Math.max(g, 1)) * 100).toFixed(1) + '%';
  }
  ['ps-hours', 'ps-rate-val', 'ps-gross', 'ps-ded'].forEach(id => {
    el(id).addEventListener('input', updateCalc);
  });

  async function calcDaysWorked() {
    const empId = el('ps-id').value.trim();
    const start = el('ps-start').value;
    const end = el('ps-end').value;
    if (!empId || !start || !end || start > end) return;

    try {
      const snap = await fbDb.collection('daily_logs')
        .where('employee_id', '==', empId)
        .where('date', '>=', start)
        .where('date', '<=', end)
        .get();
      
      const uniqueDates = new Set();
      snap.forEach(doc => {
        const d = doc.data().date;
        if (d) uniqueDates.add(d);
      });
      
      if (uniqueDates.size > 0) {
        el('ps-hours').value = uniqueDates.size;
        updateCalc({ target: { id: 'ps-hours' } });
        toast(`Found ${uniqueDates.size} day${uniqueDates.size > 1 ? 's' : ''} logged from the portal.`);
      } else {
        toast('No portal logs found for this period.', 'warning');
      }
    } catch (err) {
      console.warn('Could not auto-calculate days worked:', err.message);
    }
  }

  el('ps-user-select').onchange = (e) => {
    const uid = e.target.value;
    if (!uid) return;
    const u = (DB.users || []).find(x => x.id === uid);
    if (u) {
      el('ps-name').value = u.display_name || '';
      el('ps-id').value = u.id;
      el('ps-pos').value = u.role ? u.role.charAt(0).toUpperCase() + u.role.slice(1) : '';
      calcDaysWorked();
    }
  };
  
  el('ps-start').onchange = calcDaysWorked;
  el('ps-end').onchange = calcDaysWorked;

  el('m-save').onclick = async () => {
    const name = el('ps-name').value.trim(); if (!name) return;
    const g = Number(el('ps-gross').value) || 0, d = Number(el('ps-ded').value) || 0;
    const rec = {
      id: ps ? ps.id : genId(),
      employee_name: name, employee_id: el('ps-id').value, position: el('ps-pos').value, status: el('ps-status').value,
      period_start: el('ps-start').value, period_end: el('ps-end').value,
      hours_worked: Number(el('ps-hours').value) || 0, hourly_rate: Number(el('ps-rate-val').value) || 0,
      gross_salary: g, deductions: d, net_salary: g - d
    };
    await API.save('payslips', rec);
    toast(ps ? 'Payslip updated' : 'Payslip created');
    renderPayslips();
  };
}
