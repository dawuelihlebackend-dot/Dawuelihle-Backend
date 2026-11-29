
const DOC_LABELS = {
  job_cards: { title: 'JOB CARD', prefix: 'JC', color: '#4f7cff' },
  quotes: { title: 'QUOTATION', prefix: 'QT', color: '#f59e0b' },
  invoices: { title: 'INVOICE', prefix: 'INV', color: '#10b981' },
};

function shortId(id) { return id.substr(0, 6).toUpperCase(); }

function docPrintCSS() {
  return `
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'Segoe UI',system-ui,sans-serif;background:#f4f6fb;color:#1a2236;-webkit-font-smoothing:antialiased;font-size:13px;}
    .toolbar{display:flex;align-items:center;justify-content:space-between;padding:12px 24px;background:#1a2236;color:#fff;position:sticky;top:0;z-index:100;gap:12px;flex-wrap:wrap;}
    .toolbar-title{font-weight:700;font-size:15px;letter-spacing:-.01em;}
    .toolbar-btns{display:flex;gap:8px;}
    .tbtn{display:inline-flex;align-items:center;gap:6px;padding:7px 16px;border-radius:7px;font-weight:600;font-size:12px;cursor:pointer;border:none;transition:all 120ms;white-space:nowrap;}
    .tbtn-primary{background:#4f7cff;color:#fff;}
    .tbtn-primary:hover{background:#3a68e6;}
    .tbtn-secondary{background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.2);}
    .tbtn-secondary:hover{background:rgba(255,255,255,.22);}
    .tbtn-green{background:#10b981;color:#fff;}
    .tbtn-green:hover{background:#0da271;}
    .page{max-width:820px;margin:28px auto;background:#fff;border-radius:14px;box-shadow:0 4px 32px rgba(0,0,0,.1);overflow:hidden;}
    .doc-header{padding:36px 40px 28px;display:flex;justify-content:space-between;align-items:flex-start;}
    .doc-logo-area .doc-company{font-size:20px;font-weight:800;letter-spacing:-.02em;}
    .doc-logo-area .doc-tagline{font-size:11px;color:#7a8aaa;margin-top:2px;letter-spacing:.04em;text-transform:uppercase;}
    .doc-logo-area .doc-contact{margin-top:12px;font-size:11.5px;color:#5a6a8a;line-height:1.7;}
    .doc-type-badge{text-align:right;}
    .doc-type-badge .doc-type-label{font-size:26px;font-weight:900;letter-spacing:.04em;}
    .doc-type-badge .doc-number{font-size:13px;font-weight:600;color:#7a8aaa;margin-top:4px;}
    .doc-type-badge .doc-date{font-size:11.5px;color:#9aaac0;margin-top:2px;}
    .doc-divider{height:3px;margin:0 40px;border-radius:2px;}
    .doc-parties{display:grid;grid-template-columns:1fr 1fr;gap:24px;padding:28px 40px;background:#f8faff;border-bottom:1px solid #e8edf8;}
    .party-label{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#9aaac0;margin-bottom:6px;}
    .party-name{font-size:15px;font-weight:700;color:#1a2236;}
    .party-detail{font-size:11.5px;color:#5a6a8a;line-height:1.7;margin-top:3px;}
    .doc-meta{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:20px 40px;background:#f0f4ff;border-bottom:1px solid #e8edf8;}
    .meta-item .meta-label{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#9aaac0;margin-bottom:3px;}
    .meta-item .meta-value{font-size:13px;font-weight:600;color:#1a2236;}
    .doc-items{padding:28px 40px;}
    .items-title{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#9aaac0;margin-bottom:12px;}
    table.items-tbl{width:100%;border-collapse:collapse;}
    table.items-tbl thead th{padding:9px 12px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#7a8aaa;border-bottom:2px solid #e8edf8;background:#f8faff;}
    table.items-tbl thead th:last-child{text-align:right;}
    table.items-tbl tbody td{padding:11px 12px;border-bottom:1px solid #f0f4ff;color:#3a4a6a;font-size:12.5px;vertical-align:top;}
    table.items-tbl tbody td:last-child{text-align:right;font-weight:600;}
    table.items-tbl tbody tr:last-child td{border-bottom:none;}
    .doc-totals{margin:0 40px;padding:16px 20px;background:#f8faff;border:1px solid #e8edf8;border-radius:10px;}
    .total-row{display:flex;justify-content:space-between;font-size:12px;color:#5a6a8a;padding:4px 0;}
    .total-row.grand{font-size:15px;font-weight:800;color:#1a2236;border-top:2px solid #e8edf8;margin-top:8px;padding-top:10px;}
    .doc-footer{padding:24px 40px 32px;margin-top:24px;border-top:1px solid #f0f4ff;display:flex;justify-content:space-between;align-items:flex-start;gap:20px;}
    .footer-note{font-size:11px;color:#9aaac0;line-height:1.6;max-width:340px;}
    .footer-reg{font-size:10.5px;color:#b0bdd0;text-align:right;line-height:1.7;}
    @media print{
      .toolbar{display:none!important;}
      body{background:#fff;}
      .page{margin:0;border-radius:0;box-shadow:none;max-width:100%;}
    }
  `;
}

/* ── Document HTML Generators ── */
function getQuoteHTML(r) {
  const client = DB.clients.find(c => c.id === r.client_id) || {};
  const sub = sumLI(r.line_items);
  const vat = DB.settings.enableVat ? (sub * 0.15) : 0;
  const total = sub + vat;
  const qNum = 'QT-' + shortId(r.id);

  const rows = (r.line_items || []).map((li, i) => `<tr>
    <td>${i + 1}</td><td>${esc(li.name)}</td>
    <td class="tc">${li.quantity || 1}</td>
    <td class="tr">${cur(li.price || 0)}</td>
    <td class="tr">${cur((li.quantity || 1) * (li.price || 0))}</td>
  </tr>`).join('');

  const css = docPrintCSS() + `
    .q-wrap{max-width:840px;margin:24px auto;font-size:13px;}
    .q-head{display:flex;justify-content:space-between;align-items:flex-start;padding:32px 36px 24px;background:#fff;border-bottom:4px solid #f59e0b;}
    .q-co-name{font-size:21px;font-weight:900;color:#f59e0b;letter-spacing:-.02em;}
    .q-co-sub{font-size:10px;color:#7a8aaa;text-transform:uppercase;letter-spacing:.08em;margin-top:2px;}
    .q-co-contact{margin-top:10px;font-size:11px;color:#5a6a8a;line-height:1.75;}
    .q-badge{text-align:right;}
    .q-badge .q-type{font-size:28px;font-weight:900;color:#1a2236;letter-spacing:.04em;}
    .q-badge .q-num{font-size:12px;font-weight:700;color:#f59e0b;margin-top:3px;}
    .q-badge .q-date{font-size:11px;color:#9aaac0;margin-top:2px;}
    .q-parties{display:grid;grid-template-columns:1fr 1fr;background:#fffbeb;padding:20px 36px;border-bottom:1px solid #fde68a;gap:20px;}
    .q-pl{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#b45309;margin-bottom:5px;}
    .q-pname{font-size:14px;font-weight:700;color:#1a2236;}
    .q-pdet{font-size:11px;color:#5a6a8a;line-height:1.7;margin-top:2px;}
    .q-meta{display:grid;grid-template-columns:repeat(4,1fr);padding:14px 36px;background:#fef9ee;border-bottom:1px solid #fde68a;gap:12px;}
    .q-mi label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#b45309;display:block;margin-bottom:2px;}
    .q-mi span{font-size:12.5px;font-weight:600;color:#1a2236;}
    .q-items{padding:24px 36px;}
    .q-items-title{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#b45309;margin-bottom:10px;}
    table.qt{width:100%;border-collapse:collapse;}
    table.qt th{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#7a8aaa;padding:8px 10px;border-bottom:2px solid #fde68a;background:#fffbeb;text-align:left;}
    table.qt td{padding:10px 10px;border-bottom:1px solid #fef3c7;color:#374151;font-size:12.5px;}
    table.qt tr:last-child td{border:none;}
    .tc{text-align:center;} .tr{text-align:right;font-weight:600;}
    .q-totals{margin:0 36px;padding:14px 18px;background:#fffbeb;border:1px solid #fde68a;border-radius:8px;}
    .q-trow{display:flex;justify-content:space-between;padding:3px 0;font-size:12px;color:#5a6a8a;}
    .q-trow.grand{font-size:15px;font-weight:900;color:#92400e;border-top:2px solid #fde68a;margin-top:7px;padding-top:8px;}
    .q-tcs{margin:20px 36px;padding:14px 18px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;}
    .q-tcs-title{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#9ca3af;margin-bottom:7px;}
    .q-tcs ul{padding-left:16px;font-size:11px;color:#6b7280;line-height:2;}
    .q-accept{margin:20px 36px 0;padding:20px;border:1.5px dashed #fde68a;border-radius:8px;background:#fffbeb;}
    .q-accept-title{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#b45309;margin-bottom:12px;}
    .sig-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;margin-top:4px;}
    .sig-box{border-top:1.5px solid #d1d5db;padding-top:6px;font-size:10px;color:#9ca3af;}
    .q-foot{display:flex;justify-content:space-between;padding:16px 36px;margin-top:16px;border-top:1px solid #fde68a;font-size:10.5px;color:#9ca3af;}
    .q-bank{margin:16px 36px 0;padding:14px 18px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;}
    .q-bank-title{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#166534;margin-bottom:7px;}
    .q-bank-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font-size:11px;}
    .q-bank-grid label{display:block;font-size:9px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:2px;}
    .q-bank-grid span{color:#1a2236;font-weight:600;}
    @media print{.toolbar{display:none!important;}.q-wrap{margin:0;}}
  `;

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>Quotation ${qNum}</title><style>${css}</style></head><body>
  <div class="q-wrap">
    <div class="q-head">
      <div style="display:flex;gap:16px;align-items:center;">
        <img src="${(DB.settings && DB.settings.logo) || (typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg')}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
        <div>
          <div class="q-co-name">${esc(DB.settings.name)}</div>
          <div class="q-co-sub">${esc(DB.settings.tagline)}</div>
          <div class="q-co-contact">${esc(DB.settings.address)}<br/>${esc(DB.settings.phone)} &bull; ${esc(DB.settings.email)}<br/>VAT No: ${esc(DB.settings.vatNo)} &bull; Reg: ${esc(DB.settings.regNo)}</div>
        </div>
      </div>
      <div class="q-badge">
        <div class="q-type">QUOTATION</div>
        <div class="q-num">${qNum}</div>
        <div class="q-date">Date: ${esc(r.created_at || today())}</div>
      </div>
    </div>
    <div class="q-parties">
      <div>
        <div class="q-pl">Prepared By</div>
        <div class="q-pname">${esc(DB.settings.name)}</div>
        <div class="q-pdet">${esc(DB.settings.address)}<br/>${esc(DB.settings.email)}<br/>${esc(DB.settings.phone)}</div>
      </div>
      <div>
        <div class="q-pl">Prepared For</div>
        <div class="q-pname">${esc(client.company || client.name || '—')}</div>
        <div class="q-pdet">${esc(client.name || '')}<br/>${esc(client.email || '')}${client.phone ? '<br/>' + esc(client.phone) : ''}</div>
      </div>
    </div>
    <div class="q-meta">
      <div class="q-mi"><label>Quote No.</label><span>${qNum}</span></div>
      <div class="q-mi"><label>Issue Date</label><span>${esc(r.created_at || today())}</span></div>
      <div class="q-mi"><label>Valid Until</label><span>${esc(r.valid_until || '—')}</span></div>
      <div class="q-mi"><label>Status</label><span>${esc(r.status || 'Draft')}</span></div>
    </div>
    <div class="q-items">
      <div class="q-items-title">Scope of Work &amp; Pricing</div>
      <table class="qt">
        <thead><tr><th>#</th><th>Description</th><th class="tc">Qty</th><th class="tr">Unit Price</th><th class="tr">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="q-totals">
      ${DB.settings.enableVat ? `
      <div class="q-trow"><span>Subtotal (excl. VAT)</span><span>${cur(sub)}</span></div>
      <div class="q-trow"><span>VAT @ 15%</span><span>${cur(vat)}</span></div>
      <div class="q-trow grand"><span>TOTAL (VAT Inclusive)</span><span>${cur(total)}</span></div>
      ` : `
      <div class="q-trow grand"><span>TOTAL AMOUNT DUE</span><span>${cur(total)}</span></div>
      `}
    </div>
    <div class="q-bank">
      <div class="q-bank-title">&#128970; Banking Details (for payment upon acceptance)</div>
      <div class="q-bank-grid">
        <div><label>Bank</label><span>${esc(DB.settings.bankName)}</span></div>
        <div><label>Account Name</label><span>${esc(DB.settings.accountName)}</span></div>
        <div><label>Account No.</label><span>${esc(DB.settings.accountNo)}</span></div>
        <div><label>Branch Code</label><span>${esc(DB.settings.branchCode)}</span></div>
        <div><label>Account Type</label><span>${esc(DB.settings.accountType)}</span></div>
        <div><label>Reference</label><span>${qNum}</span></div>
      </div>
    </div>
    <div class="q-tcs">
      <div class="q-tcs-title">Terms &amp; Conditions</div>
      <ul>
        <li>This quotation is valid for <strong>30 days</strong> from the date of issue.</li>
        <li>A <strong>50% deposit</strong> is required before work commences.</li>
        <li>The balance is due upon project completion / delivery.</li>
        <li>Prices are quoted in South African Rand (ZAR) and inclusive of 15% VAT where stated.</li>
        <li>This quotation is subject to the availability of materials and resources at time of acceptance.</li>
      </ul>
    </div>
    <div class="q-accept">
      <div class="q-accept-title">&#9997; Acceptance &amp; Sign-Off</div>
      <p style="font-size:11px;color:#6b7280;margin-bottom:14px;">By signing below, the client confirms acceptance of this quotation and its terms &amp; conditions.</p>
      <div class="sig-grid">
        <div class="sig-box">Client Signature</div>
        <div class="sig-box">Full Name &amp; Date</div>
        <div class="sig-box">Company Stamp (if applicable)</div>
      </div>
    </div>
    <div class="q-foot">
      <span>${esc(DB.settings.name)} &bull; ${esc(DB.settings.address)}</span>
      <span>Quote generated: ${today()}</span>
    </div>
  </div></body></html>`;
}

function getJobCardHTML(r) {
  const client = DB.clients.find(c => c.id === r.client_id) || {};
  const jNum = 'JC-' + shortId(r.id);
  const total = sumLI(r.line_items);
  const statusColor = { Draft: '#6b7280', 'In Progress': '#3b82f6', Completed: '#10b981', Cancelled: '#ef4444' }[r.status] || '#6b7280';

  const taskRows = (r.line_items || []).map((li, i) => `<tr>
    <td>${i + 1}</td>
    <td>${esc(li.name)}</td>
    <td class="tc">${li.quantity || 1}</td>
    <td class="tc">&#9744;</td>
    <td class="tr">${cur((li.quantity || 1) * (li.price || 0))}</td>
  </tr>`).join('');

  const css = docPrintCSS() + `
    .jc-wrap{max-width:840px;margin:24px auto;font-size:13px;}
    .jc-head{background:linear-gradient(135deg,#1e3a5f,#1a2236);color:#fff;padding:28px 36px;display:flex;justify-content:space-between;align-items:flex-start;}
    .jc-co-name{font-size:20px;font-weight:900;letter-spacing:-.02em;}
    .jc-co-sub{font-size:10px;opacity:.6;text-transform:uppercase;letter-spacing:.08em;margin-top:2px;}
    .jc-co-contact{margin-top:10px;font-size:11px;opacity:.7;line-height:1.7;}
    .jc-badge{text-align:right;}
    .jc-badge .jc-type{font-size:26px;font-weight:900;letter-spacing:.06em;color:#60a5fa;}
    .jc-badge .jc-num{font-size:12px;font-weight:700;color:rgba(255,255,255,.65);margin-top:3px;}
    .jc-badge .jc-date{font-size:11px;color:rgba(255,255,255,.45);margin-top:2px;}
    .jc-status-bar{padding:10px 36px;background:#1e3a5f;border-bottom:3px solid #3b82f6;display:flex;align-items:center;gap:10px;}
    .jc-status-pill{padding:4px 14px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.04em;background:${statusColor};color:#fff;}
    .jc-status-label{font-size:11px;color:rgba(255,255,255,.5);}
    .jc-parties{display:grid;grid-template-columns:1fr 1fr;background:#f0f6ff;padding:20px 36px;border-bottom:1px solid #bfdbfe;gap:20px;}
    .jc-pl{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#1d4ed8;margin-bottom:5px;}
    .jc-pname{font-size:14px;font-weight:700;color:#1a2236;}
    .jc-pdet{font-size:11px;color:#5a6a8a;line-height:1.7;margin-top:2px;}
    .jc-meta{display:grid;grid-template-columns:repeat(4,1fr);padding:14px 36px;background:#eff6ff;border-bottom:1px solid #bfdbfe;gap:12px;}
    .jc-mi label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#1d4ed8;display:block;margin-bottom:2px;}
    .jc-mi span{font-size:12.5px;font-weight:600;color:#1a2236;}
    .jc-scope{padding:22px 36px 10px;}
    .jc-section-title{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#1d4ed8;margin-bottom:10px;padding-bottom:5px;border-bottom:2px solid #bfdbfe;}
    table.jct{width:100%;border-collapse:collapse;}
    table.jct th{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#7a8aaa;padding:8px 10px;border-bottom:2px solid #bfdbfe;background:#eff6ff;text-align:left;}
    table.jct td{padding:11px 10px;border-bottom:1px solid #dbeafe;color:#374151;font-size:12.5px;}
    table.jct tr:last-child td{border:none;}
    .tc{text-align:center;} .tr{text-align:right;font-weight:600;}
    .jc-cost-box{margin:10px 36px;padding:14px 18px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;display:flex;justify-content:space-between;align-items:center;}
    .jc-cost-label{font-size:10px;color:#5a6a8a;font-weight:600;text-transform:uppercase;letter-spacing:.06em;}
    .jc-cost-val{font-size:16px;font-weight:900;color:#1d4ed8;}
    .jc-notes{margin:16px 36px;padding:14px 18px;background:#fafafa;border:1px solid #e5e7eb;border-radius:8px;min-height:60px;}
    .jc-signoff{margin:16px 36px;border:1.5px dashed #bfdbfe;border-radius:8px;background:#f0f6ff;padding:18px;}
    .jc-signoff-title{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.07em;color:#1d4ed8;margin-bottom:12px;}
    .jc-sig-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;}
    .jc-sig-box{border-top:1.5px solid #93c5fd;padding-top:6px;font-size:10px;color:#9ca3af;}
    .jc-foot{display:flex;justify-content:space-between;padding:14px 36px;border-top:1px solid #dbeafe;margin-top:14px;font-size:10px;color:#9aaac0;}
    @media print{.toolbar{display:none!important;}.jc-wrap{margin:0;}}
  `;

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>Job Card ${jNum}</title><style>${css}</style></head><body>
  <div class="jc-wrap">
    <div class="jc-head">
      <div style="display:flex;gap:16px;align-items:center;">
        <img src="${(DB.settings && DB.settings.logo) || (typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg')}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
        <div>
          <div class="jc-co-name">${esc(DB.settings.name)}</div>
          <div class="jc-co-sub">${esc(DB.settings.tagline)}</div>
          <div class="jc-co-contact">${esc(DB.settings.address)}<br/>${esc(DB.settings.phone)} &bull; ${esc(DB.settings.email)}</div>
        </div>
      </div>
      <div class="jc-badge">
        <div class="jc-type">JOB CARD</div>
        <div class="jc-num">${jNum}</div>
        <div class="jc-date">Issued: ${esc(r.created_at || today())}</div>
      </div>
    </div>
    <div class="jc-status-bar">
      <span class="jc-status-label">Current Status:</span>
      <span class="jc-status-pill">${esc(r.status || 'Draft')}</span>
    </div>
    <div class="jc-parties">
      <div>
        <div class="jc-pl">Assigned By</div>
        <div class="jc-pname">${esc(DB.settings.name)}</div>
        <div class="jc-pdet">${esc(DB.settings.email)}<br/>${esc(DB.settings.phone)}</div>
      </div>
      <div>
        <div class="jc-pl">Client</div>
        <div class="jc-pname">${esc(client.company || client.name || '—')}</div>
        <div class="jc-pdet">${esc(client.name || '')}<br/>${esc(client.email || '')}${client.phone ? '<br/>' + esc(client.phone) : ''}</div>
      </div>
    </div>
    <div class="jc-meta">
      <div class="jc-mi"><label>Job Card No.</label><span>${jNum}</span></div>
      <div class="jc-mi"><label>Date Issued</label><span>${esc(r.created_at || today())}</span></div>
      <div class="jc-mi"><label>Job Title</label><span>${esc(r.title)}</span></div>
      <div class="jc-mi"><label>Status</label><span>${esc(r.status)}</span></div>
    </div>
    <div class="jc-scope">
      <div class="jc-section-title">&#9998; Scope of Work / Tasks</div>
      <table class="jct">
        <thead><tr><th>#</th><th>Task / Material Description</th><th class="tc">Qty</th><th class="tc">Done &#10004;</th><th class="tr">Est. Cost</th></tr></thead>
        <tbody>${taskRows}</tbody>
      </table>
    </div>
    <div class="jc-cost-box">
      <span class="jc-cost-label">Estimated Total Cost</span>
      <span class="jc-cost-val">${cur(total)} <span style="font-size:11px;font-weight:500;color:#6b7280;">(excl. VAT)</span></span>
    </div>
    <div class="jc-scope">
      <div class="jc-section-title">&#128203; Work Notes / Special Instructions</div>
    </div>
    <div class="jc-notes"></div>
    <div class="jc-signoff">
      <div class="jc-signoff-title">&#9997; Completion &amp; Sign-Off</div>
      <p style="font-size:11px;color:#6b7280;margin-bottom:14px;">Both parties confirm the work described above has been completed to satisfaction.</p>
      <div class="jc-sig-grid" style="margin-bottom:16px;">
        <div class="jc-sig-box">Technician / Operator Signature</div>
        ${r.signature ? 
        `<div style="text-align:center;font-size:10px;color:#9ca3af;border-top:1.5px solid #93c5fd;padding-top:6px;">
           <img src="${r.signature}" style="max-height:60px;margin-bottom:4px;display:block;margin-left:auto;margin-right:auto;">
           Client Signature &amp; Date
         </div>` : 
        `<div class="jc-sig-box">Client Signature &amp; Date</div>`}
        <div class="jc-sig-box">Supervisor Approval</div>
      </div>
      ${r.photos && r.photos.length ? `
      <div style="margin-top:20px;border-top:1px solid #e5e7eb;padding-top:16px;">
        <div style="font-size:11px;font-weight:700;color:#1e40af;margin-bottom:12px;text-transform:uppercase;letter-spacing:0.05em">Job Photos / Attachments</div>
        <div style="display:flex;gap:12px;flex-wrap:wrap">
          ${r.photos.map(p => `<img src="${p}" style="height:120px;border-radius:6px;border:1px solid #d1d5db;object-fit:cover">`).join('')}
        </div>
      </div>` : ''}
    </div>
    <div class="jc-foot">
      <span>${esc(DB.settings.name)} &bull; ${esc(DB.settings.address)}</span>
      <span>Printed: ${today()} &bull; ${jNum}</span>
    </div>
  </div></body></html>`;
}

function getInvoiceHTML(r) {
  const client = DB.clients.find(c => c.id === r.client_id) || {};
  const sub = sumLI(r.line_items);
  const vat = DB.settings.enableVat ? (sub * 0.15) : 0;
  const total = sub + vat;
  const iNum = 'INV-' + shortId(r.id);
  const statusColor = { Paid: '#10b981', Unpaid: '#ef4444', Overdue: '#ef4444', Partial: '#f59e0b' }[r.status] || '#6b7280';

  const rows = (r.line_items || []).map((li, i) => `<tr>
    <td>${i + 1}</td><td>${esc(li.name)}</td>
    <td class="tc">${li.quantity || 1}</td>
    <td class="tr">${cur(li.price || 0)}</td>
    <td class="tr">${cur((li.quantity || 1) * (li.price || 0))}</td>
  </tr>`).join('');

  const css = docPrintCSS() + `
    .inv-wrap{max-width:840px;margin:24px auto;font-size:13px;}
    .inv-head{display:flex;justify-content:space-between;align-items:flex-start;padding:32px 36px 24px;border-bottom:4px solid #10b981;background:#fff;}
    .inv-co-name{font-size:22px;font-weight:900;color:#10b981;letter-spacing:-.02em;}
    .inv-co-sub{font-size:10px;color:#7a8aaa;text-transform:uppercase;letter-spacing:.08em;margin-top:2px;}
    .inv-co-contact{margin-top:10px;font-size:11px;color:#5a6a8a;line-height:1.75;}
    .inv-badge .inv-type{font-size:26px;font-weight:900;letter-spacing:.06em;color:#1a2236;text-align:right;}
    .inv-badge .inv-num{font-size:12px;font-weight:700;color:#10b981;text-align:right;margin-top:3px;}
    .inv-badge .inv-date{font-size:11px;color:#9aaac0;text-align:right;margin-top:2px;}
    .inv-status{padding:10px 36px;display:flex;align-items:center;gap:8px;background:#f0fdf4;border-bottom:1px solid #bbf7d0;}
    .inv-spill{padding:4px 14px;border-radius:999px;font-size:11px;font-weight:700;background:${statusColor};color:#fff;}
    .inv-parties{display:grid;grid-template-columns:1fr 1fr;background:#f0fdf4;padding:20px 36px;border-bottom:1px solid #bbf7d0;gap:20px;}
    .inv-pl{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:#166534;margin-bottom:5px;}
    .inv-pname{font-size:14px;font-weight:700;color:#1a2236;}
    .inv-pdet{font-size:11px;color:#5a6a8a;line-height:1.7;margin-top:2px;}
    .inv-meta{display:grid;grid-template-columns:repeat(4,1fr);padding:14px 36px;background:#ecfdf5;border-bottom:1px solid #bbf7d0;gap:12px;}
    .inv-mi label{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#166534;display:block;margin-bottom:2px;}
    .inv-mi span{font-size:12.5px;font-weight:600;color:#1a2236;}
    .inv-items{padding:24px 36px;}
    .inv-items-title{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#166534;margin-bottom:10px;}
    table.invt{width:100%;border-collapse:collapse;}
    table.invt th{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#7a8aaa;padding:8px 10px;border-bottom:2px solid #bbf7d0;background:#f0fdf4;text-align:left;}
    table.invt td{padding:11px 10px;border-bottom:1px solid #dcfce7;color:#374151;font-size:12.5px;}
    table.invt tr:last-child td{border:none;}
    .tc{text-align:center;} .tr{text-align:right;font-weight:600;}
    .inv-totals{margin:0 36px;padding:16px 20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;}
    .inv-trow{display:flex;justify-content:space-between;padding:4px 0;font-size:12px;color:#5a6a8a;}
    .inv-trow.grand{font-size:16px;font-weight:900;color:#166534;border-top:2px solid #bbf7d0;margin-top:8px;padding-top:9px;}
    .inv-bank{margin:16px 36px 0;padding:14px 18px;background:#f0f6ff;border:1px solid #bfdbfe;border-radius:8px;}
    .inv-bank-title{font-size:9px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#1d4ed8;margin-bottom:7px;}
    .inv-bank-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;font-size:11px;}
    .inv-bank-grid label{display:block;font-size:9px;color:#6b7280;font-weight:700;text-transform:uppercase;margin-bottom:2px;}
    .inv-bank-grid span{color:#1a2236;font-weight:600;}
    .inv-foot{display:flex;justify-content:space-between;padding:16px 36px;margin-top:16px;border-top:1px solid #dcfce7;font-size:10.5px;color:#9aaac0;}
    @media print{.toolbar{display:none!important;}.inv-wrap{margin:0;}}
  `;

  return `<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>Invoice ${iNum}</title><style>${css}</style></head><body>
  <div class="inv-wrap">
    <div class="inv-head">
      <div style="display:flex;gap:16px;align-items:center;">
        <img src="${(DB.settings && DB.settings.logo) || (typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg')}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
        <div>
          <div class="inv-co-name">${esc(DB.settings.name)}</div>
          <div class="inv-co-sub">${esc(DB.settings.tagline)}</div>
          <div class="inv-co-contact">${esc(DB.settings.address)}<br/>${esc(DB.settings.phone)} &bull; ${esc(DB.settings.email)}<br/>VAT No: ${esc(DB.settings.vatNo)} &bull; Reg: ${esc(DB.settings.regNo)}</div>
        </div>
      </div>
      <div class="inv-badge">
        <div class="inv-type">INVOICE</div>
        <div class="inv-num">${iNum}</div>
        <div class="inv-date">Date: ${esc(r.created_at || today())}</div>
      </div>
    </div>
    <div class="inv-status">
      <span style="font-size:11px;color:#5a6a8a;">Payment Status:</span>
      <span class="inv-spill">${esc(r.status || 'Unpaid')}</span>
    </div>
    <div class="inv-parties">
      <div>
        <div class="inv-pl">From (Supplier)</div>
        <div class="inv-pname">${esc(DB.settings.name)}</div>
        <div class="inv-pdet">VAT No: ${esc(DB.settings.vatNo)}<br/>${esc(DB.settings.email)}<br/>${esc(DB.settings.phone)}</div>
      </div>
      <div>
        <div class="inv-pl">Bill To (Client)</div>
        <div class="inv-pname">${esc(client.company || client.name || '—')}</div>
        <div class="inv-pdet">${esc(client.name || '')}<br/>${esc(client.email || '')}${client.phone ? '<br/>' + esc(client.phone) : ''}</div>
      </div>
    </div>
    <div class="inv-meta">
      <div class="inv-mi"><label>Invoice No.</label><span>${iNum}</span></div>
      <div class="inv-mi"><label>Issue Date</label><span>${esc(r.created_at || today())}</span></div>
      <div class="inv-mi"><label>Due Date</label><span>${esc(r.due_date || '—')}</span></div>
      <div class="inv-mi"><label>Payment Ref</label><span>${iNum}</span></div>
    </div>
    <div class="inv-items">
      <div class="inv-items-title">Invoice Items</div>
      <table class="invt">
        <thead><tr><th>#</th><th>Description</th><th class="tc">Qty</th><th class="tr">Unit Price</th><th class="tr">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    <div class="inv-totals">
      ${DB.settings.enableVat ? `
      <div class="inv-trow"><span>Subtotal (excl. VAT)</span><span>${cur(sub)}</span></div>
      <div class="inv-trow"><span>VAT @ 15%</span><span>${cur(vat)}</span></div>
      <div class="inv-trow grand"><span>TOTAL AMOUNT DUE</span><span>${cur(total)}</span></div>
      ` : `
      <div class="inv-trow grand"><span>TOTAL AMOUNT DUE</span><span>${cur(total)}</span></div>
      `}
    </div>
    <div class="inv-bank">
      <div class="inv-bank-title">&#128970; Payment Details &mdash; Please use reference <strong>${iNum}</strong></div>
      <div class="inv-bank-grid">
        <div><label>Bank</label><span>${esc(DB.settings.bankName)}</span></div>
        <div><label>Account Name</label><span>${esc(DB.settings.accountName)}</span></div>
        <div><label>Account No.</label><span>${esc(DB.settings.accountNo)}</span></div>
        <div><label>Branch Code</label><span>${esc(DB.settings.branchCode)}</span></div>
        <div><label>Account Type</label><span>${esc(DB.settings.accountType)}</span></div>
        <div><label>Reference</label><span>${iNum}</span></div>
      </div>
    </div>
    <div class="inv-foot">
      <div>
        <strong>Payment Terms:</strong> Payment due within 30 days of invoice date.<br/>
        Late payments may incur interest at 2% per month.
      </div>
      <div style="text-align:right">
        ${esc(DB.settings.name)}<br/>
        VAT No: ${esc(DB.settings.vatNo)} &bull; Reg: ${esc(DB.settings.regNo)}
      </div>
    </div>
  </div></body></html>`;
}

function getDocHTML(type, r) {
  if (type === 'quotes') return getQuoteHTML(r);
  if (type === 'job_cards') return getJobCardHTML(r);
  return getInvoiceHTML(r);
}

/* ── Document preview router ── */
function openDocPreview(type, record) {
  const qNum = (type === 'quotes' ? 'QT' : type === 'job_cards' ? 'JC' : 'INV') + '-' + shortId(record.id);
  const client = DB.clients.find(c => c.id === record.client_id) || {};
  let subject = '';
  if (type === 'quotes') subject = 'Quotation ' + qNum + ' from ' + DB.settings.name;
  else if (type === 'job_cards') subject = 'Job Card ' + qNum + ' — ' + DB.settings.name;
  else subject = 'Invoice ' + qNum + ' from ' + DB.settings.name;
  
  const mailto = `mailto:${encodeURIComponent(client.email || '')}?subject=${encodeURIComponent(subject)}`;
  const tbar = toolbar(DOC_LABELS[type].title + ' — ' + qNum, mailto);
  
  // Inject toolbar into HTML
  let html = getDocHTML(type, record);
  html = html.replace('<body>', '<body>' + tbar);
  
  openWin(html);
}

/* shared toolbar HTML */
function toolbar(title, mailtoLink) {
  return `<div class="toolbar">
    <span class="toolbar-title">${title}</span>
    <div class="toolbar-btns">
      <button class="tbtn tbtn-green" onclick="window.print()">&#128438; Print / Save PDF</button>
      <button class="tbtn tbtn-secondary" onclick="window.parent.postMessage('close-doc', '*')">&#10005; Close</button>
    </div>
  </div>`;
}
function openWin(html, w = 920, h = 760) {
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);

  let viewer = document.getElementById('iframe-viewer');
  if (!viewer) {
    viewer = document.createElement('div');
    viewer.id = 'iframe-viewer';
    viewer.style.cssText = 'position:fixed; inset:0; z-index:9999; background:rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; backdrop-filter:blur(4px);';

    const iframe = document.createElement('iframe');
    iframe.id = 'iframe-viewer-frame';
    iframe.style.cssText = 'width:96%; height:96%; max-width:1200px; background:#fff; border:none; border-radius:12px; box-shadow:0 10px 40px rgba(0,0,0,0.5);';
    viewer.appendChild(iframe);
    document.body.appendChild(viewer);

    viewer.addEventListener('click', (e) => {
      if (e.target === viewer) {
        viewer.style.display = 'none';
        document.getElementById('iframe-viewer-frame').src = '';
      }
    });

    window.addEventListener('message', (e) => {
      if (e.data === 'close-doc') {
        viewer.style.display = 'none';
        document.getElementById('iframe-viewer-frame').src = '';
      }
    });
  }
  
  viewer.style.display = 'flex';
  document.getElementById('iframe-viewer-frame').src = url;
}

function openPayslipPreview(ps) {
  const net = ps.net_salary || (ps.gross_salary - ps.deductions);
  const mailtoLink = `mailto:?subject=${encodeURIComponent('Payslip - ' + ps.employee_name)}`;


  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>Payslip &ndash; ${esc(ps.employee_name)}</title><style>${docPrintCSS()}
    .ps-page{max-width:720px;margin:28px auto;background:#fff;border-radius:14px;box-shadow:0 4px 32px rgba(0,0,0,.1);overflow:hidden;}
    .ps-head{background:linear-gradient(135deg,#1a2236,#243351);color:#fff;padding:32px 36px;display:flex;justify-content:space-between;align-items:flex-start;}
    .ps-head .ps-co-name{font-size:18px;font-weight:800;letter-spacing:-.02em;}
    .ps-head .ps-co-sub{font-size:10.5px;opacity:.6;margin-top:3px;letter-spacing:.06em;text-transform:uppercase;}
    .ps-head .ps-doc-label{text-align:right;}
    .ps-head .ps-doc-label .label{font-size:22px;font-weight:900;letter-spacing:.06em;color:#4f7cff;}
    .ps-head .ps-doc-label .period{font-size:11px;color:rgba(255,255,255,.55);margin-top:4px;}
    .ps-emp-section{display:grid;grid-template-columns:1fr 1fr;gap:0;border-bottom:1px solid #e8edf8;}
    .ps-emp-box{padding:20px 28px;}
    .ps-emp-box:first-child{border-right:1px solid #e8edf8;background:#f8faff;}
    .ps-emp-box .box-label{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#9aaac0;margin-bottom:8px;}
    .ps-emp-box .box-name{font-size:15px;font-weight:700;color:#1a2236;}
    .ps-emp-box .box-detail{font-size:11.5px;color:#5a6a8a;margin-top:3px;}
    .ps-earnings{padding:24px 28px;}
    .ps-section-title{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:#9aaac0;margin-bottom:10px;}
    table.ps-tbl{width:100%;border-collapse:collapse;}
    table.ps-tbl td{padding:9px 10px;font-size:12.5px;border-bottom:1px solid #f0f4ff;}
    table.ps-tbl td:last-child{text-align:right;font-weight:600;}
    table.ps-tbl tr:last-child td{border-bottom:none;}
    .ps-net-bar{background:linear-gradient(90deg,#4f7cff,#7c3aed);color:#fff;padding:20px 28px;display:flex;justify-content:space-between;align-items:center;}
    .ps-net-bar .net-label{font-size:12px;font-weight:600;opacity:.85;}
    .ps-net-bar .net-value{font-size:24px;font-weight:900;letter-spacing:-.03em;}
    .ps-foot{padding:16px 28px;display:flex;justify-content:space-between;font-size:10.5px;color:#9aaac0;border-top:1px solid #f0f4ff;}
  </style></head><body>
    <div class="toolbar">
      <span class="toolbar-title">PAYSLIP &ndash; ${esc(ps.employee_name)}</span>
      <div class="toolbar-btns">
        <button class="tbtn tbtn-green" onclick="window.print()">&#128438; Print / Save PDF</button>
        <a class="tbtn tbtn-secondary" href="${mailtoLink}">&#9993; Email</a>
        <button class="tbtn tbtn-secondary" onclick="window.parent.postMessage('close-doc','*')">&#10005; Close</button>
      </div>
    </div>
    <div class="ps-page">

      <div class="ps-head">
        <div style="display:flex;gap:16px;align-items:center;">
          <img src="${(DB.settings && DB.settings.logo) || (typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg')}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
          <div><div class="ps-co-name">${esc(DB.settings.name)}</div><div class="ps-co-sub">${esc(DB.settings.tagline)}</div></div>
        </div>
        <div class="ps-doc-label"><div class="label">PAYSLIP</div><div class="period">${esc(ps.period_start)} to ${esc(ps.period_end)}</div></div>
      </div>
      <div class="ps-emp-section">
        <div class="ps-emp-box">
          <div class="box-label">Employee</div>
          <div class="box-name">${esc(ps.employee_name)}</div>
          <div class="box-detail">ID: ${esc(ps.employee_id || 'â€”')}<br/>Position: ${esc(ps.position || 'â€”')}</div>
        </div>
        <div class="ps-emp-box">
          <div class="box-label">Pay Period</div>
          <div class="box-name">${esc(ps.period_start)} â€“ ${esc(ps.period_end)}</div>
          <div class="box-detail">Employer: ${esc(DB.settings.name)}<br/>Status: <strong>${esc(ps.status)}</strong></div>
        </div>
      </div>
      <div class="ps-earnings">
        <div class="ps-section-title">Earnings</div>
        <table class="ps-tbl">
          ${ps.hours_worked ? `<tr><td>Basic Wage (${ps.hours_worked} days @ ${cur(ps.hourly_rate || 0)}/day)</td><td>${cur(ps.gross_salary)}</td></tr>` : `<tr><td>Basic Salary</td><td>${cur(ps.gross_salary)}</td></tr>`}
          <tr style="font-weight:700"><td>Gross Earnings</td><td>${cur(ps.gross_salary)}</td></tr>
        </table>
        <div style="height:16px"></div>
        <div class="ps-section-title">Deductions</div>
        <table class="ps-tbl">
          <tr style="font-weight:700;border-top:2px solid #f0f4ff"><td>Total Deductions</td><td style="color:#ef4444">- ${cur(ps.deductions)}</td></tr>
        </table>
      </div>
      <div class="ps-net-bar">
        <div class="net-label">NET PAY (Take Home)</div>
        <div class="net-value">${cur(net)}</div>
      </div>
      <div class="ps-foot">
        <span>${esc(DB.settings.name)} &bull; ${esc(DB.settings.address)}</span>
        <span>Generated: ${today()}</span>
      </div>
    </div>
  </body></html>`;
  openWin(html);
}
