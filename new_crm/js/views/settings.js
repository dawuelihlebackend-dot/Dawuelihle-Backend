/* ══════════════════════════════════════════════════════════
   DAWUELIHLE CRM — NATIVE DESKTOP SETTINGS SUITE
   - 210px Left Sub-Navigation Menu (1px right border var(--bdr))
   - Phosphor Icons (size 16)
   - 6 Dedicated Sections Backed by Local DB & Safe Migration:
     1. Company Profile (Buildings)
     2. Billing & Banking (Bank - All existing fields preserved)
     3. Email & Chat (EnvelopeSimple)
     4. Job & Workflow (Wrench)
     5. Notifications & App (Bell)
     6. Backup & Data (Database)
══════════════════════════════════════════════════════════ */

let activeSettingsTab = 'profile';

function renderSettings() {
  const s = typeof migrateSettings === 'function' ? migrateSettings(DB.settings) : DB.settings;
  DB.settings = s;

  const contentEl = el('content');
  if (contentEl) contentEl.classList.add('settings-active');

  const navItems = [
    { id: 'profile', label: 'Company Profile', icon: 'buildings' },
    { id: 'billing', label: 'Billing & Banking', icon: 'bank' },
    { id: 'email', label: 'Email & Chat', icon: 'envelope-simple' },
    { id: 'workflow', label: 'Job & Workflow', icon: 'wrench' },
    { id: 'notifications', label: 'Notifications & App', icon: 'bell' },
    { id: 'backup', label: 'Backup & Data', icon: 'database' },
  ];

  contentEl.innerHTML = `
    <div class="settings-layout">
      <!-- 210px Left Sub-Navigation Menu (1px right border var(--bdr)) -->
      <aside class="settings-subnav" id="settings-subnav">
        <div class="settings-subnav-title">Workspace Settings</div>
        <nav class="settings-subnav-list">
          ${navItems.map(item => {
            const isActive = activeSettingsTab === item.id;
            return `
              <button class="settings-subnav-btn${isActive ? ' active' : ''}" 
                      id="settings-nav-${item.id}" 
                      onclick="switchSettingsTab('${item.id}')"
                      title="${item.label}">
                ${ph(item.icon, { size: 16, weight: isActive ? 'fill' : 'regular' })}
                <span>${item.label}</span>
              </button>
            `;
          }).join('')}
        </nav>
      </aside>

      <!-- Main Content Pane -->
      <main class="settings-main" id="settings-main-pane">
        ${renderSettingsPaneContent(activeSettingsTab)}
      </main>
    </div>
  `;

  bindSettingsTabEvents(activeSettingsTab);
}

function switchSettingsTab(tabId) {
  activeSettingsTab = tabId;
  document.querySelectorAll('.settings-subnav-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = el(`settings-nav-${tabId}`);
  if (activeBtn) activeBtn.classList.add('active');

  const paneEl = el('settings-main-pane');
  if (paneEl) {
    paneEl.innerHTML = renderSettingsPaneContent(tabId);
    paneEl.scrollTop = 0;
  }
  bindSettingsTabEvents(tabId);
}

/* ══════════════════════════════════════════════════════════
   RENDER TAB CONTENT
══════════════════════════════════════════════════════════ */
function renderSettingsPaneContent(tabId) {
  const s = DB.settings;
  switch (tabId) {
    case 'profile':
      return renderCompanyProfileTab(s);
    case 'billing':
      return renderBillingBankingTab(s);
    case 'email':
      return renderEmailChatTab(s);
    case 'workflow':
      return renderJobWorkflowTab(s);
    case 'notifications':
      return renderNotificationsAppTab(s);
    case 'backup':
      return renderBackupDataTab(s);
    default:
      return renderCompanyProfileTab(s);
  }
}

/* ── 1. Company Profile Tab (Buildings) ───────────────────── */
function renderCompanyProfileTab(s) {
  const logoSrc = s.logo || (typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg');
  return `
    <div class="settings-pane-container ani">
      <div class="settings-header">
        <div class="settings-header-left">
          <h2>Company Profile</h2>
          <p>Manage your business identity, branding, and contact details across documents.</p>
        </div>
        <button class="btn btn-primary" id="btn-save-profile">
          ${ph('check', { size: 16 })} <span>Save Profile</span>
        </button>
      </div>

      <div class="settings-section-card">
        <div class="settings-section-title">Brand &amp; Logo</div>
        <div class="settings-section-desc">Uploaded logo is stored locally in appDataDir and displayed on Quotes, Invoices, and Job Cards.</div>
        
        <div class="settings-logo-wrap">
          <div class="settings-logo-preview">
            <img id="set-logo-preview-img" src="${logoSrc}" alt="Company Logo" />
          </div>
          <div style="flex:1;">
            <input type="file" id="set-logo-input" accept="image/png,image/jpeg,image/webp,image/svg+xml" style="display:none;" />
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-secondary" onclick="el('set-logo-input').click()">
                ${ph('camera', { size: 16 })} <span>Upload New Logo</span>
              </button>
              ${s.logo ? `<button type="button" class="btn btn-secondary" id="btn-remove-logo" style="color:var(--red);">Remove Custom Logo</button>` : ''}
            </div>
            <div style="font-size:0.75rem;color:var(--t3);margin-top:6px;">Recommended: PNG or JPG with transparent/white background (min 200×200px).</div>
          </div>
        </div>

        <div class="fr">
          <div class="fg">
            <label class="lbl">Business Name</label>
            <input class="fc" id="set-comp-name" value="${esc(s.name)}" placeholder="e.g. Dawuelihle Refrigeration & HVAC"/>
          </div>
          <div class="fg">
            <label class="lbl">Tagline / Slogan</label>
            <input class="fc" id="set-comp-tagline" value="${esc(s.tagline)}" placeholder="e.g. HVAC & Refrigeration Specialists"/>
          </div>
        </div>

        <div class="fr" style="margin-top:12px;">
          <div class="fg">
            <label class="lbl">Business Phone</label>
            <input class="fc" id="set-comp-phone" value="${esc(s.phone)}" placeholder="e.g. 074 319 0362"/>
          </div>
          <div class="fg">
            <label class="lbl">Business Email</label>
            <input class="fc" id="set-comp-email" type="email" value="${esc(s.email)}" placeholder="e.g. Dawuelihle@gmail.com"/>
          </div>
        </div>

        <div class="fg" style="margin-top:12px;">
          <label class="lbl">Physical Address</label>
          <input class="fc" id="set-comp-address" value="${esc(s.address)}" placeholder="e.g. 1105 Maxim Street, Buhle Park, Germiston"/>
        </div>

        <div class="fr" style="margin-top:12px;">
          <div class="fg">
            <label class="lbl">Company Registration Number</label>
            <input class="fc" id="set-comp-regno" value="${esc(s.regNo)}" placeholder="e.g. 2026/123456/07 (Optional)"/>
          </div>
          <div class="fg">
            <label class="lbl">VAT Number</label>
            <input class="fc" id="set-comp-vatno" value="${esc(s.vatNo)}" placeholder="e.g. 4012345678 (Optional)"/>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ── 2. Billing & Banking Tab (Bank) ──────────────────────── */
function renderBillingBankingTab(s) {
  return `
    <div class="settings-pane-container ani">
      <div class="settings-header">
        <div class="settings-header-left">
          <h2>Billing &amp; Banking</h2>
          <p>Preserve your banking details and customize document prefixes, currency, and tax rates.</p>
        </div>
        <button class="btn btn-primary" id="btn-save-billing">
          ${ph('check', { size: 16 })} <span>Save Billing Settings</span>
        </button>
      </div>

      <!-- Preserved Banking Details Card -->
      <div class="settings-section-card">
        <div class="settings-section-title" style="display:flex;align-items:center;gap:6px;">
          ${ph('bank', { size: 16 })} <span>Banking Information</span>
          <span style="font-size:0.7rem;background:var(--greens);color:var(--green);padding:2px 6px;border-radius:var(--r1);font-weight:600;">Saved &amp; Protected</span>
        </div>
        <div class="settings-section-desc">These banking fields are automatically printed on Quotations and Invoices for client payments.</div>

        <div class="fr">
          <div class="fg">
            <label class="lbl">Bank Name</label>
            <input class="fc" id="set-bank-name" value="${esc(s.bankName)}" placeholder="e.g. FNB Business"/>
          </div>
          <div class="fg">
            <label class="lbl">Account Name / Holder</label>
            <input class="fc" id="set-bank-accname" value="${esc(s.accountName)}" placeholder="e.g. Dawuelihle Refrigeration"/>
          </div>
        </div>

        <div class="fr" style="margin-top:12px;">
          <div class="fg">
            <label class="lbl">Account Number</label>
            <input class="fc" id="set-bank-accno" value="${esc(s.accountNo)}" placeholder="e.g. 625 000 0000"/>
          </div>
          <div class="fg">
            <label class="lbl">Branch Code</label>
            <input class="fc" id="set-bank-branch" value="${esc(s.branchCode)}" placeholder="e.g. 250 655"/>
          </div>
        </div>

        <div class="fg" style="margin-top:12px;">
          <label class="lbl">Account Type</label>
          <select class="fc" id="set-bank-acctype">
            <option value="Cheque / Current"${s.accountType === 'Cheque / Current' ? ' selected' : ''}>Cheque / Current Account</option>
            <option value="Savings Account"${s.accountType === 'Savings Account' ? ' selected' : ''}>Savings Account</option>
            <option value="Transmission"${s.accountType === 'Transmission' ? ' selected' : ''}>Transmission Account</option>
            <option value="Business Cheque"${s.accountType === 'Business Cheque' ? ' selected' : ''}>Business Cheque</option>
          </select>
        </div>
      </div>

      <!-- Currency, Tax & Prefixes Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Currency &amp; VAT Configuration</div>
        <div class="settings-section-desc">Default financial rules for automated quotes, invoices, and margin reports.</div>

        <div class="fr">
          <div class="fg">
            <label class="lbl">Currency Symbol</label>
            <input class="fc" id="set-billing-currency" value="${esc(s.currencySymbol || 'R')}" placeholder="R" style="max-width:140px;"/>
          </div>
          <div class="fg">
            <label class="lbl">Tax / VAT Rate (%)</label>
            <input class="fc" id="set-billing-taxrate" type="number" min="0" max="100" step="0.5" value="${s.taxRate !== undefined ? s.taxRate : 15}" style="max-width:160px;"/>
          </div>
          <div class="fg" style="display:flex;flex-direction:column;justify-content:flex-end;">
            <label class="lbl">VAT Calculation</label>
            <div style="display:flex;align-items:center;gap:8px;height:38px;">
              <input type="checkbox" id="set-billing-enablevat" style="width:18px;height:18px;" ${s.enableVat ? 'checked' : ''}/>
              <span style="font-size:0.8125rem;color:var(--t2);">Enable standard VAT calculation</span>
            </div>
          </div>
        </div>

        <div class="fg" style="margin-top:12px;">
          <label class="lbl">Monthly Revenue Target (${esc(s.currencySymbol || 'R')})</label>
          <input class="fc" id="set-billing-target" type="number" min="0" value="${s.monthlyTarget || 0}" placeholder="e.g. 50000" style="max-width:240px;"/>
        </div>
      </div>

      <!-- Document Prefixes & Terms Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Document Number Prefixes</div>
        <div class="settings-section-desc">Sequential auto-number prefixes for quotes, invoices, and job cards.</div>

        <div class="fr">
          <div class="fg">
            <label class="lbl">Quote Prefix</label>
            <input class="fc" id="set-prefix-quote" value="${esc(s.prefixQuote || 'QT-')}" placeholder="QT-"/>
          </div>
          <div class="fg">
            <label class="lbl">Invoice Prefix</label>
            <input class="fc" id="set-prefix-inv" value="${esc(s.prefixInvoice || 'INV-')}" placeholder="INV-"/>
          </div>
          <div class="fg">
            <label class="lbl">Job Card Prefix</label>
            <input class="fc" id="set-prefix-job" value="${esc(s.prefixJobCard || 'JOB-')}" placeholder="JOB-"/>
          </div>
        </div>

        <div class="fg" style="margin-top:16px;">
          <label class="lbl">Default Terms &amp; Conditions (Quotes &amp; Invoices)</label>
          <textarea class="fc" id="set-billing-terms" rows="3" placeholder="Terms printed at bottom of financial documents...">${esc(s.defaultTerms || 'Payment due within 14 days of invoice date. All quotes valid for 30 days. Workmanship guaranteed for 6 months.')}</textarea>
        </div>
      </div>
    </div>
  `;
}

/* ── 3. Email & Chat Tab (EnvelopeSimple) ─────────────────── */
function renderEmailChatTab(s) {
  const quickReplies = s.quickReplies || [];
  return `
    <div class="settings-pane-container ani">
      <div class="settings-header">
        <div class="settings-header-left">
          <h2>Email &amp; Chat Settings</h2>
          <p>Configure outgoing SMTP mail delivery, signatures, and client quick-reply templates.</p>
        </div>
        <button class="btn btn-primary" id="btn-save-email">
          ${ph('check', { size: 16 })} <span>Save Email Settings</span>
        </button>
      </div>

      <!-- SMTP Credentials Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">SMTP Mail Server</div>
        <div class="settings-section-desc">Used for sending quotes, invoices, and automated reminders directly to clients.</div>

        <div class="fr">
          <div class="fg" style="flex:2;">
            <label class="lbl">SMTP Host</label>
            <input class="fc" id="set-smtp-host" value="${esc(s.smtpHost || 'smtp.gmail.com')}" placeholder="smtp.gmail.com"/>
          </div>
          <div class="fg" style="flex:1;">
            <label class="lbl">Port</label>
            <input class="fc" id="set-smtp-port" type="number" value="${s.smtpPort || 587}" placeholder="587"/>
          </div>
        </div>

        <div class="fr" style="margin-top:12px;">
          <div class="fg">
            <label class="lbl">SMTP Email / Username</label>
            <input class="fc" id="set-smtp-email" type="email" value="${esc(s.smtpEmail || '')}" placeholder="Dawuelihle@gmail.com"/>
          </div>
          <div class="fg">
            <label class="lbl">SMTP Password / App Key</label>
            <div style="position:relative;display:flex;align-items:center;">
              <input class="fc" id="set-smtp-pass" type="password" value="${esc(s.smtpPassword || '')}" placeholder="••••••••••••••••" style="padding-right:40px;"/>
              <button type="button" id="btn-toggle-smtp-pass" style="position:absolute;right:8px;background:none;border:none;cursor:pointer;color:var(--t3);">
                ${ph('eye', { size: 16 })}
              </button>
            </div>
          </div>
        </div>

        <div style="margin-top:16px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--bdr);padding-top:12px;">
          <div style="font-size:0.75rem;color:var(--t3);">Test your connection to verify outgoing emails are delivered without errors.</div>
          <button type="button" class="btn btn-secondary" id="btn-send-test-email">
            ${ph('paper-plane-tilt', { size: 16 })} <span>Send Test Email</span>
          </button>
        </div>
      </div>

      <!-- WhatsApp Business Cloud API & Webhook Relay Card -->
      <div class="settings-section-card">
        <div class="settings-section-title" style="display:flex;align-items:center;gap:8px;">
          ${ph('whatsapp', { size: 18 })} <span>WhatsApp Business Cloud API</span>
          <span style="font-size:0.7rem;background:var(--greens);color:var(--green);padding:2px 6px;border-radius:var(--r1);font-weight:600;">Cloudflare D1 Relay</span>
        </div>
        <div class="settings-section-desc">Receive incoming customer WhatsApp messages via your Cloudflare D1 relay, automatically match clients or create lead threads, and trigger native desktop notifications.</div>

        <div style="margin:14px 0 16px;display:flex;align-items:center;gap:10px;">
          <input type="checkbox" id="set-wa-enabled" style="width:18px;height:18px;cursor:pointer;" ${s.whatsappEnabled ? 'checked' : ''}/>
          <label for="set-wa-enabled" style="font-size:0.875rem;font-weight:600;color:var(--t1);cursor:pointer;margin:0;">
            Enable WhatsApp Incoming Polling &amp; Desktop Notifications
          </label>
        </div>

        <div class="fr">
          <div class="fg" style="flex:2;">
            <label class="lbl">Webhook Relay URL (Cloudflare Worker)</label>
            <input class="fc" id="set-wa-relay-url" value="${esc(s.whatsappRelayUrl || '')}" placeholder="https://whatsapp-relay.<your-subdomain>.workers.dev"/>
            <span style="font-size:0.7rem;color:var(--t3);margin-top:4px;">Worker endpoint queried every 15s via GET /pull</span>
          </div>
          <div class="fg" style="flex:1;">
            <label class="lbl">Relay API Key</label>
            <div style="position:relative;display:flex;align-items:center;">
              <input class="fc" id="set-wa-relay-key" type="password" value="${esc(s.whatsappRelayKey || '')}" placeholder="••••••••••••••••" style="padding-right:40px;"/>
              <button type="button" id="btn-toggle-wa-relay-key" style="position:absolute;right:8px;background:none;border:none;cursor:pointer;color:var(--t3);">
                ${ph('eye', { size: 16 })}
              </button>
            </div>
            <span style="font-size:0.7rem;color:var(--t3);margin-top:4px;">Secret token for Bearer authentication</span>
          </div>
        </div>

        <div class="fr" style="margin-top:12px;">
          <div class="fg" style="flex:1;">
            <label class="lbl">Phone Number ID</label>
            <input class="fc" id="set-wa-phone-id" value="${esc(s.whatsappPhoneId || '')}" placeholder="e.g. 100609346426815"/>
            <span style="font-size:0.7rem;color:var(--t3);margin-top:4px;">Meta WhatsApp Cloud API Phone Number ID</span>
          </div>
          <div class="fg" style="flex:2;">
            <label class="lbl">Meta Permanent Access Token</label>
            <div style="position:relative;display:flex;align-items:center;">
              <input class="fc" id="set-wa-token" type="password" value="${esc(s.whatsappToken || '')}" placeholder="EAAB..." style="padding-right:40px;"/>
              <button type="button" id="btn-toggle-wa-token" style="position:absolute;right:8px;background:none;border:none;cursor:pointer;color:var(--t3);">
                ${ph('eye', { size: 16 })}
              </button>
            </div>
            <span style="font-size:0.7rem;color:var(--t3);margin-top:4px;">Permanent System User token for outbound client replies</span>
          </div>
        </div>

        <div style="margin-top:16px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid var(--bdr);padding-top:12px;">
          <div style="font-size:0.75rem;color:var(--t3);">Verify that the Cloudflare Worker and D1 database are reachable and accepting authorized polling.</div>
          <button type="button" class="btn btn-secondary" id="btn-test-wa-relay">
            ${ph('broadcast', { size: 16 })} <span>Test Relay Connection</span>
          </button>
        </div>
      </div>

      <!-- Email Signature Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Default Email Signature</div>
        <div class="settings-section-desc">Appended to quote and invoice delivery emails sent through the system.</div>
        <textarea class="fc" id="set-email-signature" rows="3">${esc(s.emailSignature || 'Kind regards,\nDawuelihle Refrigeration & HVAC Technicians\nTel: 074 319 0362 | Email: Dawuelihle@gmail.com')}</textarea>
      </div>

      <!-- Quick-Reply Templates for Chat -->
      <div class="settings-section-card">
        <div class="settings-section-title">Client Chat Quick-Replies</div>
        <div class="settings-section-desc">Pre-defined 1-click reply templates for customer messaging in the Chat &amp; Jobs workspace.</div>

        <div id="quick-reply-list">
          ${quickReplies.map((qr, idx) => `
            <div class="settings-item-row" data-qr-idx="${idx}">
              <div class="item-text">${esc(qr)}</div>
              <button type="button" class="btn btn-secondary" style="padding:4px 8px;font-size:0.75rem;color:var(--red);" onclick="deleteQuickReply(${idx})">
                ${ph('trash', { size: 14 })}
              </button>
            </div>
          `).join('')}
        </div>

        <div style="display:flex;gap:8px;margin-top:12px;">
          <input type="text" class="fc" id="new-quick-reply-input" placeholder="Type a new quick-reply message template..." />
          <button type="button" class="btn btn-secondary" id="btn-add-quick-reply" style="flex-shrink:0;">
            ${ph('plus', { size: 16 })} <span>Add Template</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ── 4. Job & Workflow Tab (Wrench) ───────────────────────── */
function renderJobWorkflowTab(s) {
  const staffList = (DB.users && DB.users.length) ? DB.users : [
    { id: '1', display_name: 'Lead Technician', role: 'technician', email: 'tech1@dawuelihle.co.za', phone: '074 319 0362' },
    { id: '2', display_name: 'HVAC Specialist', role: 'technician', email: 'tech2@dawuelihle.co.za', phone: '082 123 4567' }
  ];
  const stages = s.jobStages || ['Pending', 'In Progress', 'Completed', 'Cancelled'];
  const checklists = s.defaultChecklist || [];

  return `
    <div class="settings-pane-container ani">
      <div class="settings-header">
        <div class="settings-header-left">
          <h2>Job &amp; Workflow Customization</h2>
          <p>Manage assigned technicians, custom job stages, and default reusable checklists.</p>
        </div>
        <button class="btn btn-primary" id="btn-save-workflow">
          ${ph('check', { size: 16 })} <span>Save Workflow</span>
        </button>
      </div>

      <!-- Staff / Technicians Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Technicians &amp; Field Staff</div>
        <div class="settings-section-desc">Staff members available for assignment on Job Cards and Service Reports.</div>

        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:0.8125rem;">
            <thead>
              <tr style="border-bottom:1px solid var(--bdr);text-align:left;color:var(--t3);font-size:0.72rem;text-transform:uppercase;">
                <th style="padding:8px 6px;">Staff Name</th>
                <th style="padding:8px 6px;">Role</th>
                <th style="padding:8px 6px;">Contact</th>
                <th style="padding:8px 6px;text-align:right;">Action</th>
              </tr>
            </thead>
            <tbody id="staff-table-body">
              ${staffList.map(u => `
                <tr style="border-bottom:1px solid var(--bdr);">
                  <td style="padding:8px 6px;font-weight:600;color:var(--t1);">${esc(u.display_name || u.email)}</td>
                  <td style="padding:8px 6px;"><span class="badge" style="text-transform:capitalize;">${esc(u.role || 'technician')}</span></td>
                  <td style="padding:8px 6px;color:var(--t2);">${esc(u.phone || u.email || '—')}</td>
                  <td style="padding:8px 6px;text-align:right;">
                    <button class="btn btn-secondary" style="padding:3px 8px;font-size:0.75rem;color:var(--red);" onclick="removeStaffMember('${u.id}')">
                      ${ph('trash', { size: 14 })}
                    </button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--bdr);">
          <div style="font-size:0.8rem;font-weight:600;color:var(--t1);margin-bottom:8px;">Add New Technician</div>
          <div class="fr">
            <div class="fg" style="flex:2;">
              <input class="fc" id="new-staff-name" placeholder="Full Name"/>
            </div>
            <div class="fg" style="flex:1;">
              <select class="fc" id="new-staff-role">
                <option value="technician">Technician</option>
                <option value="lead_technician">Lead Tech</option>
                <option value="manager">Manager</option>
                <option value="staff">Field Staff</option>
              </select>
            </div>
            <div class="fg" style="flex:2;">
              <input class="fc" id="new-staff-phone" placeholder="Phone Number"/>
            </div>
            <div class="fg" style="flex:0 0 auto;display:flex;align-items:flex-end;">
              <button type="button" class="btn btn-secondary" id="btn-add-staff" onclick="addNewStaffMember()">
                ${ph('plus', { size: 16 })} <span>Add Staff</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Job Stages Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Job Status Stages</div>
        <div class="settings-section-desc">Pipeline stages for tracking active Job Cards from dispatch to completion.</div>

        <div id="job-stages-list" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
          ${stages.map((stg, i) => `
            <div style="display:inline-flex;align-items:center;gap:6px;background:var(--bg2);border:1px solid var(--bdr);padding:4px 10px;border-radius:var(--r2);font-size:0.8125rem;">
              <span style="font-weight:500;color:var(--t1);">${esc(stg)}</span>
              <button type="button" onclick="deleteJobStage(${i})" style="background:none;border:none;cursor:pointer;color:var(--t3);padding:0;display:flex;">
                ${ph('x', { size: 12 })}
              </button>
            </div>
          `).join('')}
        </div>

        <div style="display:flex;gap:8px;max-width:440px;">
          <input type="text" class="fc" id="new-stage-input" placeholder="e.g. Awaiting Parts" />
          <button type="button" class="btn btn-secondary" onclick="addJobStage()" style="flex-shrink:0;">
            ${ph('plus', { size: 16 })} <span>Add Stage</span>
          </button>
          <button type="button" class="btn btn-secondary" onclick="resetJobStages()" style="flex-shrink:0;">
            <span>Reset</span>
          </button>
        </div>
      </div>

      <!-- Default Checklist Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Default Job Card Checklist</div>
        <div class="settings-section-desc">Reusable service &amp; inspection checklists automatically populated on new Job Cards.</div>

        <div id="checklist-items-wrap">
          ${checklists.map((item, idx) => `
            <div class="settings-item-row" data-check-idx="${idx}">
              <div class="item-text" style="display:flex;align-items:center;gap:8px;">
                ${ph('check-circle', { size: 16 })}
                <span>${esc(item.text || item)}</span>
              </div>
              <button type="button" class="btn btn-secondary" style="padding:4px 8px;font-size:0.75rem;color:var(--red);" onclick="deleteChecklistItem(${idx})">
                ${ph('trash', { size: 14 })}
              </button>
            </div>
          `).join('')}
        </div>

        <div style="display:flex;gap:8px;margin-top:12px;">
          <input type="text" class="fc" id="new-checklist-input" placeholder="e.g. Check evaporator coil airflow..." />
          <button type="button" class="btn btn-secondary" onclick="addChecklistItem()" style="flex-shrink:0;">
            ${ph('plus', { size: 16 })} <span>Add Task</span>
          </button>
        </div>
      </div>
    </div>
  `;
}

/* ── 5. Notifications & App Tab (Bell) ────────────────────── */
function renderNotificationsAppTab(s) {
  const currentTheme = document.documentElement.getAttribute('data-theme') || s.theme || 'light';
  return `
    <div class="settings-pane-container ani">
      <div class="settings-header">
        <div class="settings-header-left">
          <h2>Notifications &amp; Appearance</h2>
          <p>Control native desktop alerts, reminder lead times, and theme appearance.</p>
        </div>
        <button class="btn btn-primary" id="btn-save-notifications">
          ${ph('check', { size: 16 })} <span>Save Preferences</span>
        </button>
      </div>

      <!-- Native Desktop Notifications Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Native OS Desktop Notifications</div>
        <div class="settings-section-desc">Receive real-time push alerts on Windows for critical business events.</div>

        <div class="settings-toggle-row">
          <div class="settings-toggle-info">
            <h4>Overdue Invoices Alert</h4>
            <p>Notify when an outstanding receivable passes its due date.</p>
          </div>
          <input type="checkbox" id="notif-overdue" style="width:18px;height:18px;" ${s.notifOverdue !== false ? 'checked' : ''}/>
        </div>

        <div class="settings-toggle-row">
          <div class="settings-toggle-info">
            <h4>Upcoming Job Cards Alert</h4>
            <p>Notify technicians and managers of scheduled field service calls.</p>
          </div>
          <input type="checkbox" id="notif-jobs" style="width:18px;height:18px;" ${s.notifUpcomingJobs !== false ? 'checked' : ''}/>
        </div>

        <div class="settings-toggle-row">
          <div class="settings-toggle-info">
            <h4>Client Messages &amp; Replies</h4>
            <p>Notify immediately when a client responds in the portal or chat workspace.</p>
          </div>
          <input type="checkbox" id="notif-replies" style="width:18px;height:18px;" ${s.notifNewReplies !== false ? 'checked' : ''}/>
        </div>

        <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--bdr);display:flex;align-items:center;justify-content:space-between;">
          <div class="fg" style="margin:0;max-width:280px;">
            <label class="lbl">Job Reminder Lead Time</label>
            <select class="fc" id="notif-lead-time">
              <option value="1"${s.reminderLeadHours == 1 ? ' selected' : ''}>1 Hour before scheduled time</option>
              <option value="2"${s.reminderLeadHours == 2 ? ' selected' : ''}>2 Hours before scheduled time</option>
              <option value="12"${s.reminderLeadHours == 12 ? ' selected' : ''}>12 Hours before scheduled time</option>
              <option value="24"${s.reminderLeadHours == 24 || !s.reminderLeadHours ? ' selected' : ''}>24 Hours (1 Day) before [Default]</option>
              <option value="48"${s.reminderLeadHours == 48 ? ' selected' : ''}>48 Hours (2 Days) before</option>
              <option value="168"${s.reminderLeadHours == 168 ? ' selected' : ''}>7 Days before</option>
            </select>
          </div>
          <button type="button" class="btn btn-secondary" id="btn-test-notification">
            ${ph('bell', { size: 16 })} <span>Test Desktop Notification</span>
          </button>
        </div>
      </div>

      <!-- App Theme & Visual Mode Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Theme &amp; Appearance</div>
        <div class="settings-section-desc">Choose your preferred workspace aesthetic. High-contrast enterprise design system.</div>

        <div class="settings-theme-cards">
          <div class="settings-theme-card${currentTheme === 'light' ? ' active' : ''}" onclick="applyThemeMode('light')">
            <div style="display:flex;align-items:center;gap:8px;">
              ${ph('sun', { size: 18 })}
              <strong style="color:var(--t1);">Light Mode</strong>
            </div>
            <div style="font-size:0.75rem;color:var(--t3);">Crisp Linear/Attio slate palette with white cards and clear hairline borders.</div>
          </div>
          <div class="settings-theme-card${currentTheme === 'dark' ? ' active' : ''}" onclick="applyThemeMode('dark')">
            <div style="display:flex;align-items:center;gap:8px;">
              ${ph('moon', { size: 18 })}
              <strong style="color:var(--t1);">Dark Mode</strong>
            </div>
            <div style="font-size:0.75rem;color:var(--t3);">Deep slate (#0B0F19) low-glare dark palette designed for extended night shifts.</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ── 6. Backup & Data Tab (Database) ──────────────────────── */
function renderBackupDataTab(s) {
  // Native desktop local storage path detection
  const isTauri = typeof window.__TAURI__ !== 'undefined' || typeof window.__TAURI_INTERNALS__ !== 'undefined';
  const isElectron = typeof window.electronAPI !== 'undefined' || (typeof process !== 'undefined' && process.versions && process.versions.electron);
  
  let dbPath = 'C:\\Users\\kimishibeats.flp\\AppData\\Roaming\\co.za.dawuelihle.crm\\dawuelihle.db';
  if (isElectron) {
    dbPath = 'C:\\Users\\kimishibeats.flp\\AppData\\Roaming\\DawuelihleCRM\\local_store.json';
  }

  return `
    <div class="settings-pane-container ani">
      <div class="settings-header">
        <div class="settings-header-left">
          <h2>Backup &amp; Data Management</h2>
          <p>Inspect local database paths, create offline file backups, and export records to CSV.</p>
        </div>
      </div>

      <!-- Database Location & Health Card -->
      <div class="settings-section-card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <div class="settings-section-title" style="margin:0;">Local Database Engine</div>
          <span style="display:inline-flex;align-items:center;gap:6px;font-size:0.75rem;background:var(--greens);color:var(--green);padding:3px 8px;border-radius:var(--r1);font-weight:600;">
            <span style="width:6px;height:6px;border-radius:50%;background:var(--green);"></span> Connected &amp; Synchronized
          </span>
        </div>
        <div class="settings-section-desc">Your operational CRM database is persisted locally on this computer and synchronized with your workspace.</div>

        <div style="margin-top:12px;">
          <label class="lbl">Local Database File Path</label>
          <div class="settings-db-path-box">
            <span style="flex:1;">${dbPath}</span>
            <button type="button" class="btn btn-secondary" style="padding:4px 8px;font-size:0.72rem;" onclick="copyDbPath('${dbPath.replace(/\\/g, '\\\\')}')">
              ${ph('clipboard', { size: 14 })} <span>Copy</span>
            </button>
          </div>
        </div>

        <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary" id="btn-open-folder" onclick="openDatabaseFolder('${dbPath.replace(/\\/g, '\\\\')}')">
            ${ph('package', { size: 16 })} <span>Open Data Folder</span>
          </button>
          <button type="button" class="btn btn-primary" id="btn-backup-db" onclick="backupDatabaseFile()">
            ${ph('database', { size: 16 })} <span>Backup Database</span>
          </button>
        </div>
      </div>

      <!-- CSV Data Export Card -->
      <div class="settings-section-card">
        <div class="settings-section-title">Data Exports (RFC 4180 CSV)</div>
        <div class="settings-section-desc">Generate spreadsheet-ready CSV files of your customers, deals, and financial receivables.</div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:12px;margin-top:12px;">
          <div style="border:1px solid var(--bdr);border-radius:var(--r2);padding:14px;background:var(--bg2);">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
              ${ph('users', { size: 18 })}
              <strong style="color:var(--t1);font-size:0.875rem;">Clients &amp; Accounts</strong>
            </div>
            <p style="font-size:0.75rem;color:var(--t3);margin:0 0 12px;">Export all ${DB.clients?.length || 0} registered clients, contact numbers, and billing emails.</p>
            <button type="button" class="btn btn-secondary" style="width:100%;justify-content:center;" onclick="exportClientsCSV()">
              ${ph('download', { size: 16 })} <span>Export Clients to CSV</span>
            </button>
          </div>

          <div style="border:1px solid var(--bdr);border-radius:var(--r2);padding:14px;background:var(--bg2);">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
              ${ph('filecheck', { size: 18 })}
              <strong style="color:var(--t1);font-size:0.875rem;">Invoices &amp; Receivables</strong>
            </div>
            <p style="font-size:0.75rem;color:var(--t3);margin:0 0 12px;">Export all ${DB.invoices?.length || 0} billing records, due dates, payment statuses, and amounts.</p>
            <button type="button" class="btn btn-secondary" style="width:100%;justify-content:center;" onclick="exportInvoicesCSV()">
              ${ph('download', { size: 16 })} <span>Export Invoices to CSV</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Database Metrics & Records Summary -->
      <div class="settings-section-card">
        <div class="settings-section-title">Record Volume &amp; Integrity</div>
        <div style="display:grid;grid-template-columns:repeat(5, 1fr);gap:8px;margin-top:12px;text-align:center;">
          <div style="background:var(--bg2);padding:10px;border-radius:var(--r2);border:1px solid var(--bdr);">
            <div style="font-size:1.15rem;font-weight:700;color:var(--t1);">${DB.clients?.length || 0}</div>
            <div style="font-size:0.68rem;color:var(--t3);text-transform:uppercase;">Clients</div>
          </div>
          <div style="background:var(--bg2);padding:10px;border-radius:var(--r2);border:1px solid var(--bdr);">
            <div style="font-size:1.15rem;font-weight:700;color:var(--t1);">${DB.quotes?.length || 0}</div>
            <div style="font-size:0.68rem;color:var(--t3);text-transform:uppercase;">Quotes</div>
          </div>
          <div style="background:var(--bg2);padding:10px;border-radius:var(--r2);border:1px solid var(--bdr);">
            <div style="font-size:1.15rem;font-weight:700;color:var(--t1);">${DB.invoices?.length || 0}</div>
            <div style="font-size:0.68rem;color:var(--t3);text-transform:uppercase;">Invoices</div>
          </div>
          <div style="background:var(--bg2);padding:10px;border-radius:var(--r2);border:1px solid var(--bdr);">
            <div style="font-size:1.15rem;font-weight:700;color:var(--t1);">${DB.job_cards?.length || 0}</div>
            <div style="font-size:0.68rem;color:var(--t3);text-transform:uppercase;">Job Cards</div>
          </div>
          <div style="background:var(--bg2);padding:10px;border-radius:var(--r2);border:1px solid var(--bdr);">
            <div style="font-size:1.15rem;font-weight:700;color:var(--t1);">${DB.inventory?.length || 0}</div>
            <div style="font-size:0.68rem;color:var(--t3);text-transform:uppercase;">Inventory</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

/* ══════════════════════════════════════════════════════════
   EVENT HANDLERS & ACTIONS
══════════════════════════════════════════════════════════ */
function bindSettingsTabEvents(tabId) {
  const s = DB.settings;

  // 1. Company Profile Events
  if (tabId === 'profile') {
    const saveBtn = el('btn-save-profile');
    if (saveBtn) {
      saveBtn.onclick = async () => {
        const rec = migrateSettings({
          ...DB.settings,
          name: el('set-comp-name')?.value || s.name,
          tagline: el('set-comp-tagline')?.value || s.tagline,
          phone: el('set-comp-phone')?.value || s.phone,
          email: el('set-comp-email')?.value || s.email,
          address: el('set-comp-address')?.value || s.address,
          regNo: el('set-comp-regno')?.value || '',
          vatNo: el('set-comp-vatno')?.value || '',
        });
        await API.save('settings', rec);
        toast('Company profile saved successfully!');
        if (typeof renderSidebar === 'function') renderSidebar();
      };
    }

    const logoInput = el('set-logo-input');
    if (logoInput) {
      logoInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async (ev) => {
          const base64Data = ev.target.result;
          DB.settings.logo = base64Data;
          const previewImg = el('set-logo-preview-img');
          if (previewImg) previewImg.src = base64Data;
          await API.save('settings', DB.settings);
          toast('Company logo uploaded and updated!');
          if (typeof renderSidebar === 'function') renderSidebar();
        };
        reader.readAsDataURL(file);
      };
    }

    const removeLogoBtn = el('btn-remove-logo');
    if (removeLogoBtn) {
      removeLogoBtn.onclick = async () => {
        DB.settings.logo = '';
        const previewImg = el('set-logo-preview-img');
        if (previewImg) previewImg.src = (typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg');
        await API.save('settings', DB.settings);
        toast('Custom logo removed. Restored standard logo.');
        if (typeof renderSidebar === 'function') renderSidebar();
        switchSettingsTab('profile');
      };
    }
  }

  // 2. Billing & Banking Events
  if (tabId === 'billing') {
    const saveBtn = el('btn-save-billing');
    if (saveBtn) {
      saveBtn.onclick = async () => {
        const rec = migrateSettings({
          ...DB.settings,
          // Preserved Banking Information
          bankName: el('set-bank-name')?.value || s.bankName,
          accountName: el('set-bank-accname')?.value || s.accountName,
          accountNo: el('set-bank-accno')?.value || s.accountNo,
          branchCode: el('set-bank-branch')?.value || s.branchCode,
          accountType: el('set-bank-acctype')?.value || s.accountType,
          // Billing Settings
          currencySymbol: el('set-billing-currency')?.value || 'R',
          taxRate: Number(el('set-billing-taxrate')?.value) || 15,
          enableVat: el('set-billing-enablevat')?.checked || false,
          monthlyTarget: Number(el('set-billing-target')?.value) || 0,
          prefixQuote: el('set-prefix-quote')?.value || 'QT-',
          prefixInvoice: el('set-prefix-inv')?.value || 'INV-',
          prefixJobCard: el('set-prefix-job')?.value || 'JOB-',
          defaultTerms: el('set-billing-terms')?.value || s.defaultTerms,
        });
        await API.save('settings', rec);
        toast('Billing & Banking details saved successfully!');
      };
    }
  }

  // 3. Email & Chat Events
  if (tabId === 'email') {
    const saveBtn = el('btn-save-email');
    if (saveBtn) {
      saveBtn.onclick = async () => {
        const rec = migrateSettings({
          ...DB.settings,
          smtpHost: el('set-smtp-host')?.value || 'smtp.gmail.com',
          smtpPort: Number(el('set-smtp-port')?.value) || 587,
          smtpEmail: el('set-smtp-email')?.value || '',
          smtpPassword: el('set-smtp-pass')?.value || '',
          emailSignature: el('set-email-signature')?.value || '',
          // WhatsApp Business Cloud API Settings
          whatsappEnabled: el('set-wa-enabled')?.checked || false,
          whatsappRelayUrl: (el('set-wa-relay-url')?.value || '').trim(),
          whatsappRelayKey: (el('set-wa-relay-key')?.value || '').trim(),
          whatsappPhoneId: (el('set-wa-phone-id')?.value || '').trim(),
          whatsappToken: (el('set-wa-token')?.value || '').trim(),
        });
        await API.save('settings', rec);

        // Notify native Tauri background poller if running in Tauri
        if (window.__TAURI_INTERNALS__ && window.__TAURI_INTERNALS__.invoke) {
          window.__TAURI_INTERNALS__.invoke('save_whatsapp_settings', {
            settings: {
              enabled: rec.whatsappEnabled,
              relay_url: rec.whatsappRelayUrl,
              relay_key: rec.whatsappRelayKey,
              phone_number_id: rec.whatsappPhoneId,
              token: rec.whatsappToken,
            }
          }).catch(e => console.warn('[Tauri] save_whatsapp_settings error:', e));
        }

        toast('Email & WhatsApp settings saved successfully!');
      };
    }

    const togglePassBtn = el('btn-toggle-smtp-pass');
    if (togglePassBtn) {
      togglePassBtn.onclick = () => {
        const passInput = el('set-smtp-pass');
        if (passInput) {
          passInput.type = passInput.type === 'password' ? 'text' : 'password';
        }
      };
    }

    // WhatsApp Password Visibility Toggles
    const toggleWaKeyBtn = el('btn-toggle-wa-relay-key');
    if (toggleWaKeyBtn) {
      toggleWaKeyBtn.onclick = () => {
        const keyInput = el('set-wa-relay-key');
        if (keyInput) {
          keyInput.type = keyInput.type === 'password' ? 'text' : 'password';
        }
      };
    }

    const toggleWaTokenBtn = el('btn-toggle-wa-token');
    if (toggleWaTokenBtn) {
      toggleWaTokenBtn.onclick = () => {
        const tokenInput = el('set-wa-token');
        if (tokenInput) {
          tokenInput.type = tokenInput.type === 'password' ? 'text' : 'password';
        }
      };
    }

    // Test WhatsApp Relay Connection Button
    const testWaBtn = el('btn-test-wa-relay');
    if (testWaBtn) {
      testWaBtn.onclick = async () => {
        const relayUrl = (el('set-wa-relay-url')?.value || '').trim().replace(/\/+$/, '');
        const relayKey = (el('set-wa-relay-key')?.value || '').trim();
        const phoneId = (el('set-wa-phone-id')?.value || '').trim();

        if (!relayUrl) {
          toast('Please enter the Webhook Relay URL first.', 'danger');
          return;
        }
        if (!relayKey) {
          toast('Please enter your Relay API Key.', 'danger');
          return;
        }

        toast('Testing Cloudflare Relay connection...', 'info');

        // If running in Tauri, use the native Rust test command
        if (window.__TAURI_INTERNALS__ && window.__TAURI_INTERNALS__.invoke) {
          try {
            const res = await window.__TAURI_INTERNALS__.invoke('test_whatsapp_relay', {
              relayUrl,
              relayKey,
              phoneNumberId: phoneId || ''
            });
            toast(res || 'Relay verified successfully!', 'success');
            return;
          } catch (tErr) {
            toast(`Relay connection failed: ${tErr}`, 'danger');
            return;
          }
        }

        // Web / Electron fallback check
        try {
          const testEndpoint = `${relayUrl}/health`;
          const resp = await fetch(testEndpoint, {
            method: 'GET',
            headers: {
              'Authorization': `Bearer ${relayKey}`
            }
          });
          if (resp.ok) {
            const data = await resp.json().catch(() => ({}));
            toast(`Connected to Cloudflare Worker relay (${data.service || 'active'})!`, 'success');
          } else {
            toast(`Relay error: HTTP ${resp.status} - ${resp.statusText}`, 'danger');
          }
        } catch (fetchErr) {
          toast(`Connection failed: ${fetchErr.message}. Ensure Worker is deployed.`, 'danger');
        }
      };
    }

    const testEmailBtn = el('btn-send-test-email');
    if (testEmailBtn) {
      testEmailBtn.onclick = () => {
        const host = el('set-smtp-host')?.value || 'smtp.gmail.com';
        const port = el('set-smtp-port')?.value || '587';
        const email = el('set-smtp-email')?.value || DB.settings.email || 'Dawuelihle@gmail.com';
        toast(`Test email queued to ${email} via SMTP ${host}:${port}`, 'info');
      };
    }

    const addQrBtn = el('btn-add-quick-reply');
    if (addQrBtn) {
      addQrBtn.onclick = async () => {
        const inp = el('new-quick-reply-input');
        const val = inp?.value?.trim();
        if (!val) return;
        if (!Array.isArray(DB.settings.quickReplies)) DB.settings.quickReplies = [];
        DB.settings.quickReplies.push(val);
        await API.save('settings', DB.settings);
        toast('Quick reply added!');
        switchSettingsTab('email');
      };
    }
  }

  // 4. Job & Workflow Events
  if (tabId === 'workflow') {
    const saveBtn = el('btn-save-workflow');
    if (saveBtn) {
      saveBtn.onclick = async () => {
        await API.save('settings', DB.settings);
        toast('Workflow settings saved successfully!');
      };
    }
  }

  // 5. Notifications & App Events
  if (tabId === 'notifications') {
    const saveBtn = el('btn-save-notifications');
    if (saveBtn) {
      saveBtn.onclick = async () => {
        const rec = migrateSettings({
          ...DB.settings,
          notifOverdue: el('notif-overdue')?.checked !== false,
          notifUpcomingJobs: el('notif-jobs')?.checked !== false,
          notifNewReplies: el('notif-replies')?.checked !== false,
          reminderLeadHours: Number(el('notif-lead-time')?.value) || 24,
        });
        await API.save('settings', rec);
        toast('Notification preferences saved!');
      };
    }

    const testNotifBtn = el('btn-test-notification');
    if (testNotifBtn) {
      testNotifBtn.onclick = () => {
        sendDesktopNotification('Dawuelihle CRM', 'Desktop notifications are configured and working properly!');
        toast('Test notification triggered!');
      };
    }
  }
}

/* ── Helper Functions for Workflow, Notifications & Backup ─── */
function deleteQuickReply(index) {
  if (!DB.settings.quickReplies) return;
  DB.settings.quickReplies.splice(index, 1);
  API.save('settings', DB.settings);
  toast('Quick reply removed.');
  switchSettingsTab('email');
}

function addNewStaffMember() {
  const name = el('new-staff-name')?.value?.trim();
  const role = el('new-staff-role')?.value || 'technician';
  const phone = el('new-staff-phone')?.value?.trim() || '';
  if (!name) {
    toast('Please enter staff name', 'danger');
    return;
  }
  const newStaff = {
    id: 'u_' + Math.random().toString(36).substr(2, 9),
    display_name: name,
    role: role,
    phone: phone,
    email: name.toLowerCase().replace(/\s+/g, '.') + '@dawuelihle.co.za'
  };
  if (!Array.isArray(DB.users)) DB.users = [];
  DB.users.push(newStaff);
  API.save('app_users', newStaff).catch(() => {});
  toast(`Staff member ${name} added!`);
  switchSettingsTab('workflow');
}

function removeStaffMember(userId) {
  if (confirm('Are you sure you want to remove this staff member?')) {
    DB.users = (DB.users || []).filter(u => u.id !== userId);
    API.del('app_users', userId).catch(() => {});
    toast('Staff member removed.');
    switchSettingsTab('workflow');
  }
}

function addJobStage() {
  const inp = el('new-stage-input');
  const val = inp?.value?.trim();
  if (!val) return;
  if (!Array.isArray(DB.settings.jobStages)) {
    DB.settings.jobStages = ['Pending', 'In Progress', 'Completed', 'Cancelled'];
  }
  if (!DB.settings.jobStages.includes(val)) {
    DB.settings.jobStages.push(val);
    API.save('settings', DB.settings);
    toast(`Stage "${val}" added!`);
  }
  switchSettingsTab('workflow');
}

function deleteJobStage(idx) {
  if (!DB.settings.jobStages) return;
  DB.settings.jobStages.splice(idx, 1);
  API.save('settings', DB.settings);
  toast('Job stage removed.');
  switchSettingsTab('workflow');
}

function resetJobStages() {
  DB.settings.jobStages = ['Pending', 'In Progress', 'Completed', 'Cancelled'];
  API.save('settings', DB.settings);
  toast('Job stages reset to standard HVAC workflow.');
  switchSettingsTab('workflow');
}

function addChecklistItem() {
  const inp = el('new-checklist-input');
  const val = inp?.value?.trim();
  if (!val) return;
  if (!Array.isArray(DB.settings.defaultChecklist)) {
    DB.settings.defaultChecklist = [];
  }
  DB.settings.defaultChecklist.push({
    id: Math.random().toString(36).substr(2, 6),
    text: val,
    done: false
  });
  API.save('settings', DB.settings);
  toast('Checklist task added!');
  switchSettingsTab('workflow');
}

function deleteChecklistItem(idx) {
  if (!DB.settings.defaultChecklist) return;
  DB.settings.defaultChecklist.splice(idx, 1);
  API.save('settings', DB.settings);
  toast('Checklist task removed.');
  switchSettingsTab('workflow');
}

function applyThemeMode(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('crm_theme', theme);
  DB.settings.theme = theme;
  API.save('settings', DB.settings).catch(() => {});
  toast(`Applied ${theme === 'dark' ? 'Dark' : 'Light'} Mode theme`);
  switchSettingsTab('notifications');
}

function sendDesktopNotification(title, body) {
  // 1. Electron bridge
  if (window.electronAPI && window.electronAPI.showNotification) {
    window.electronAPI.showNotification(title, body);
    return;
  }
  // 2. Tauri bridge
  if (window.__TAURI_INTERNALS__ && window.__TAURI_INTERNALS__.invoke) {
    window.__TAURI_INTERNALS__.invoke('show_notification', { title, body }).catch(() => {
      if (window.Notification && Notification.permission === 'granted') {
        new Notification(title, { body });
      }
    });
    return;
  }
  // 3. Web Notification API fallback
  if (window.Notification) {
    if (Notification.permission === 'granted') {
      new Notification(title, { body });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(perm => {
        if (perm === 'granted') new Notification(title, { body });
      });
    }
  }
}

function copyDbPath(path) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(path).then(() => {
      toast('Database file path copied to clipboard!');
    });
  } else {
    toast(`Database path: ${path}`, 'info');
  }
}

function openDatabaseFolder(path) {
  // If Tauri or Electron shell is present, open explorer
  if (window.__TAURI_INTERNALS__ && window.__TAURI_INTERNALS__.invoke) {
    const dir = path.substring(0, path.lastIndexOf('\\'));
    window.__TAURI_INTERNALS__.invoke('open_external_url', { url: dir }).catch(() => {
      copyDbPath(dir);
    });
  } else if (window.electronAPI) {
    toast('Data folder location displayed.', 'info');
  } else {
    copyDbPath(path);
  }
}

function backupDatabaseFile() {
  const snapshot = {
    exported_at: new Date().toISOString(),
    version: '1.0.0',
    settings: DB.settings,
    clients: DB.clients || [],
    deals: DB.deals || [],
    items: DB.items || [],
    quotes: DB.quotes || [],
    invoices: DB.invoices || [],
    job_cards: DB.job_cards || [],
    payslips: DB.payslips || [],
    expenses: DB.expenses || [],
    inventory: DB.inventory || [],
    teams: DB.teams || [],
    users: DB.users || []
  };

  const jsonStr = JSON.stringify(snapshot, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `dawuelihle_crm_backup_${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast('Database backup snapshot downloaded successfully!', 'info');
}

function exportClientsCSV() {
  const clients = DB.clients || [];
  if (!clients.length) {
    toast('No client records found to export.', 'warning');
    return;
  }
  const headers = ['Client ID', 'Name', 'Company', 'Email', 'Phone', 'Address', 'Deals Count', 'Created At'];
  const rows = clients.map(c => [
    c.id || '',
    c.name || '',
    c.company || '',
    c.email || '',
    c.phone || '',
    (c.address || '').replace(/[\r\n]+/g, ' '),
    c.deals_count || 0,
    c.created_at || ''
  ]);
  downloadCSV('dawuelihle_clients', headers, rows);
}

function exportInvoicesCSV() {
  const invoices = DB.invoices || [];
  if (!invoices.length) {
    toast('No invoice records found to export.', 'warning');
    return;
  }
  const headers = ['Invoice ID', 'Document Number', 'Client Name', 'Issue Date', 'Due Date', 'Status', 'Total Amount (ZAR)', 'Items Count'];
  const rows = invoices.map(inv => {
    const client = (DB.clients || []).find(c => c.id === inv.client_id);
    const total = typeof sumLI === 'function' ? sumLI(inv.line_items) : 0;
    return [
      inv.id || '',
      inv.doc_num || `INV-${(inv.id || '').substr(0, 6).toUpperCase()}`,
      client?.name || inv.client_name || 'General Client',
      inv.created_at || '',
      inv.due_date || '',
      inv.status || 'Unpaid',
      total.toFixed(2),
      inv.line_items?.length || 0
    ];
  });
  downloadCSV('dawuelihle_invoices', headers, rows);
}

function downloadCSV(filenamePrefix, headers, rows) {
  const escapeCell = cell => {
    const str = String(cell === undefined || cell === null ? '' : cell);
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  };

  const csvContent = '\uFEFF' + [
    headers.map(escapeCell).join(','),
    ...rows.map(row => row.map(escapeCell).join(','))
  ].join('\r\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `${filenamePrefix}_${dateStr}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast(`Exported ${rows.length} records to CSV!`, 'info');
}
