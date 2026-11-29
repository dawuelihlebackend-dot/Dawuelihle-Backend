/* -- js/config.js -- */
/* Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
   CONFIG, ICONS, AND GLOBAL STATE
Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â */

const ico = {
  dashboard: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  package: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  briefcase: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  filetext: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>',
  filecheck: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></svg>',
  banknote: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>',
  plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  edit: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  trash: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
  arrow: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  x: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  zap: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  dollar: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  settings: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  trend: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  alert: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  eye: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  mail: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
  clipboard: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg>',
  whatsapp: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>',
  send: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  phone: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  history: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.51"/></svg>',
  target: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  note: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
  loader: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg>',
  box: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
};


/* Ã¢â€â‚¬Ã¢â€â‚¬ State Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
const DB = {
  settings: {
    name: 'Dawuelihle Refrigeration & HVAC Technicians',
    tagline: 'HVAC & Refrigeration Specialists',
    email: 'Dawuelihle@gmail.com',
    phone: '074 319 0362',
    address: '1105 Maxim Street, Buhle Park, Germiston',
    vatNo: '',
    regNo: '',
    bankName: 'FNB Business',
    accountName: 'Dawuelihle Refrigeration',
    accountNo: '625 000 0000',
    branchCode: '250 655',
    accountType: 'Cheque / Current',
    accent: '#0ea5e9',
    enableVat: true,
    monthlyTarget: 0,
  },
  clients: [],
  deals: [],
  items: [],
  payslips: [],
  quotes: [],
  invoices: [],
  job_cards: [],
  teams: [],
  users: [],
  expenses: [],
  inventory: [],
  client_notes: [],
  audit_log: [],
  recurring_invoices: [],
};

const STAGES = ['Lead', 'Proposal', 'Negotiating', 'Won', 'Lost'];

const META = {
  dashboard: { t: 'Dashboard', s: 'Overview & metrics' },
  clients: { t: 'Clients & Deals', s: 'Manage CRM pipelines' },
  catalog: { t: 'Product Catalog', s: 'Standardized pricing & items' },
  job_cards: { t: 'Job Cards', s: 'Track field work & service' },
  quotes: { t: 'Quotes', s: 'Manage estimates' },
  invoices: { t: 'Invoices', s: 'Billing & receivables' },
  payslips: { t: 'Payslips', s: 'Generate employee payslips' },
  expenses: { t: 'Expenses', s: 'Track costs & net profit' },
  inventory: { t: 'Inventory', s: 'Stock & parts management' },
  field_reports: { t: 'Field Reports', s: 'Daily logs & checklists from portal' },
  team: { t: 'Team Management', s: 'Manage staff and access' },
  settings: { t: 'Settings', s: 'Workspace config' }
};

const WF_CFG = {
  quotes: {
    key: 'quotes', label: 'Quote', plural: 'Quotes',
    statuses: ['Draft', 'Pending', 'Sent', 'Accepted', 'Rejected'],
    extraFields: r => `<div class="fr">
      <div class="fg"><label class="lbl">Status</label><select class="fc" id="wf-status">
        <option${r?.status === 'Draft' ? ' selected' : ''}>Draft</option>
        <option${r?.status === 'Pending' ? ' selected' : ''}>Pending</option>
        <option${r?.status === 'Sent' ? ' selected' : ''}>Sent</option>
        <option${r?.status === 'Accepted' ? ' selected' : ''}>Accepted</option>
        <option${r?.status === 'Rejected' ? ' selected' : ''}>Rejected</option>
      </select></div>
      <div class="fg"><label class="lbl">Valid Until</label><input class="fc" id="wf-valid" type="date" value="${r?.valid_until || ''}"/></div>
    </div>`,
    cvt: r => { r.status = 'Accepted'; API.save('quotes', r); r.id = genId(); r.status = 'Unpaid'; r.due_date = ''; r.title = r.title.replace('Quote', 'Invoice'); API.save('invoices', r); toast('Converted to Invoice'); renderWorkflow('quotes'); }
  },
  invoices: {
    key: 'invoices', label: 'Invoice', plural: 'Invoices',
    statuses: ['Draft', 'Unpaid', 'Overdue', 'Paid', 'Cancelled'],
    extraFields: r => `<div class="fr">
      <div class="fg"><label class="lbl">Status</label><select class="fc" id="wf-status">
        <option${r?.status === 'Draft' ? ' selected' : ''}>Draft</option>
        <option${r?.status === 'Unpaid' ? ' selected' : ''}>Unpaid</option>
        <option${r?.status === 'Overdue' ? ' selected' : ''}>Overdue</option>
        <option${r?.status === 'Paid' ? ' selected' : ''}>Paid</option>
        <option${r?.status === 'Cancelled' ? ' selected' : ''}>Cancelled</option>
      </select></div>
      <div class="fg"><label class="lbl">Due Date</label><input class="fc" id="wf-due" type="date" value="${r?.due_date || ''}"/></div>
    </div>`,
    cvt: r => { r.status = 'Paid'; API.save('invoices', r); toast('Marked as Paid'); renderWorkflow('invoices'); }
  },
  job_cards: {
    key: 'job_cards', label: 'Job Card', plural: 'Job Cards',
    statuses: ['Pending', 'In Progress', 'Completed', 'Cancelled'],
    extraFields: r => `<div class="fr">
      <div class="fg"><label class="lbl">Status</label><select class="fc" id="wf-status">
        <option${r?.status === 'Pending' ? ' selected' : ''}>Pending</option>
        <option${r?.status === 'In Progress' ? ' selected' : ''}>In Progress</option>
        <option${r?.status === 'Completed' ? ' selected' : ''}>Completed</option>
        <option${r?.status === 'Cancelled' ? ' selected' : ''}>Cancelled</option>
      </select></div>
      <div class="fg"><label class="lbl">Assigned Team/User</label><div style="display:flex;gap:8px">
        <select class="fc" id="wf-team"><option value="">Select Team...</option>${DB.teams?.map(t => `<option value="${t.id}"${r?.team_id === t.id ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select>
        <select class="fc" id="wf-user"><option value="">Select User...</option>${DB.users?.map(u => `<option value="${u.id}"${r?.assigned_to === u.id ? ' selected' : ''}>${esc(u.display_name)}</option>`).join('')}</select>
      </div></div>
    </div>`,
    cvt: r => { r.status = 'Completed'; API.save('job_cards', r); toast('Marked as Completed'); renderWorkflow('job_cards'); }
  }
};


/* -- js/utils.js -- */
/* â”€â”€ Helpers â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const genId = () => Math.random().toString(36).substr(2, 9);
const today = () => new Date().toISOString().split('T')[0];
const cur = v => 'R ' + Number(v || 0).toLocaleString('en-ZA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sumLI = (li = []) => li.reduce((s, x) => s + (Number(x.quantity) || 0) * (Number(x.price) || 0), 0);
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const deep = x => JSON.parse(JSON.stringify(x));
const el = id => document.getElementById(id);

const badgeCls = s => {
  const m = {
    Paid: 'b-green', Won: 'b-green', 'In Progress': 'b-blue', Pending: 'b-amber', Sent: 'b-amber',
    Unpaid: 'b-red', Overdue: 'b-red', Lost: 'b-red', Lead: 'b-gray', Proposal: 'b-purple',
    Negotiating: 'b-purple', Draft: 'b-gray', Completed: 'b-green', Cancelled: 'b-red',
    Accepted: 'b-green', Rejected: 'b-red'
  };
  return m[s] || 'b-gray';
};
const badge = s => `<span class="badge ${badgeCls(s)}"><span class="bdot"></span>${esc(s)}</span>`;
const clientName = id => { const c = DB.clients.find(x => x.id === id); return c ? (c.company || c.name) : 'â€”'; };

/* â”€â”€ Toast â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function toast(msg, type = 'success') {
  const colors = { success: ['var(--green)', 'var(--greens)', ico.check], danger: ['var(--red)', 'var(--reds)', ico.alert], info: ['var(--blue)', 'var(--blues)', ico.zap] };
  const [clr, bg, ic] = colors[type] || colors.info;
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span style="color:${clr}">${ic}</span><span class="toast-msg">${esc(msg)}</span>`;
  t.style.borderLeft = `3px solid ${clr}`;
  el('toast-wrap').appendChild(t);
  setTimeout(() => { t.style.animation = 'toastOut .25s var(--ease) forwards'; setTimeout(() => t.remove(), 260); }, 2800);
}

/* â”€â”€ Modal system â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
let _overlay = null;
function showModal(html, { lg = false } = {}) {
  closeModal();
  _overlay = document.createElement('div');
  _overlay.className = 'overlay';
  _overlay.innerHTML = `<div class="modal${lg ? ' modal-lg' : ''}">${html}</div>`;
  _overlay.addEventListener('mousedown', e => { if (e.target === _overlay) closeModal(); });
  document.body.appendChild(_overlay);
  const cl = _overlay.querySelector('.mod-close');
  if (cl) cl.addEventListener('click', closeModal);
}
function closeModal() { if (_overlay) { _overlay.remove(); _overlay = null; } }

/* â”€â”€ Line Items Editor â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function buildLIHTML(items) {
  const opts = DB.items.map(it => `<option value="${esc(it.id)}">${esc(it.name)} â€” ${cur(it.default_price)}</option>`).join('');
  return items.map(li => `
    <div class="li-row" data-liid="${esc(li.id)}">
      <div>
        <div style="display:flex;gap:4px;margin-bottom:.3rem">
          <input class="fc li-search" placeholder="Search catalog..." style="flex:1"/>
          <select class="fc li-catalog" style="flex:2">
            <option value="">â€” Pick from catalog â€”</option>${opts}
          </select>
        </div>
        <input class="fc li-name" placeholder="Or type descriptionâ€¦" value="${esc(li.name)}"/>
      </div>
      <input class="fc li-qty" type="number" min="1" value="${li.quantity}" placeholder="Qty"/>
      <input class="fc li-price" type="number" min="0" value="${li.price}" placeholder="Price"/>
      <button class="btn btn-danger btn-ico btn-sm li-del" title="Remove">${ico.x}</button>
    </div>`).join('');
}

function getLIFromContainer(containerId) {
  const rows = el(containerId).querySelectorAll('.li-row');
  return Array.from(rows).map(row => ({
    id: row.dataset.liid,
    name: row.querySelector('.li-name').value,
    quantity: Number(row.querySelector('.li-qty').value) || 1,
    price: Number(row.querySelector('.li-price').value) || 0,
  }));
}

function initLIEditor(containerId) {
  const c = el(containerId); if (!c) return;
  function rebindEvents() {
    c.querySelectorAll('.li-search').forEach(inp => {
      if (inp.dataset.bound) return; inp.dataset.bound = '1';
      inp.addEventListener('input', function () {
        const term = this.value.toLowerCase();
        const sel = this.nextElementSibling;
        Array.from(sel.options).forEach(opt => {
          if (opt.value === '') return;
          opt.style.display = opt.text.toLowerCase().includes(term) ? '' : 'none';
        });
      });
    });
    c.querySelectorAll('.li-catalog').forEach(sel => {
      if (sel.dataset.bound) return; sel.dataset.bound = '1';
      sel.addEventListener('change', function () {
        const it = DB.items.find(x => x.id === this.value);
        if (!it) return;
        const row = this.closest('.li-row');
        row.querySelector('.li-name').value = it.name;
        row.querySelector('.li-price').value = it.default_price;
        updateLITotal(containerId);
      });
    });
    c.querySelectorAll('.li-del').forEach(btn => {
      if (btn.dataset.bound) return; btn.dataset.bound = '1';
      btn.addEventListener('click', function () {
        this.closest('.li-row').remove();
        updateLITotal(containerId);
      });
    });
    c.querySelectorAll('.li-qty,.li-price').forEach(inp => {
      if (inp.dataset.bound) return; inp.dataset.bound = '1';
      inp.addEventListener('input', () => updateLITotal(containerId));
    });
  }

  const addBtn = c.querySelector('.li-add-btn');
  if (addBtn && !addBtn.dataset.bound) {
    addBtn.dataset.bound = '1';
    addBtn.addEventListener('click', () => {
      const temp = document.createElement('div');
      const li = { id: genId(), name: '', quantity: 1, price: 0 };
      temp.innerHTML = buildLIHTML([li]);
      addBtn.before(temp.firstElementChild);
      rebindEvents();
      updateLITotal(containerId);
    });
  }

  rebindEvents();
  updateLITotal(containerId);
}

function updateLITotal(containerId) {
  const c = el(containerId); if (!c) return;
  const items = getLIFromContainer(containerId);
  const totEl = c.querySelector('.tot-val');
  if (totEl) totEl.textContent = cur(sumLI(items));
}

function liEditorHTML(items) {
  return `
    <div class="li-sec-title">Line Items</div>
    <div id="li-editor">
      ${buildLIHTML(items)}
      <button class="btn btn-secondary btn-sm mt2 li-add-btn">${ico.plus} Add Row</button>
      <div class="li-total">
        <span class="tot-lbl">Total</span>
        <span class="tot-val">${cur(sumLI(items))}</span>
      </div>
    </div>`;
}

/* ── Canvas & File Utils ─────────────────────────────────── */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = e => reject(e);
  });
}

function initCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#000';
  let drawing = false;
  
  const pos = e => {
    const rect = canvas.getBoundingClientRect();
    const evt = e.touches ? e.touches[0] : e;
    return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
  };
  
  const start = e => { e.preventDefault(); drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
  const move = e => { if (!drawing) return; e.preventDefault(); const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); canvas.dataset.drawn = '1'; };
  const stop = e => { if(drawing) { e.preventDefault(); drawing = false; } };
  
  canvas.addEventListener('mousedown', start);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', stop);
  canvas.addEventListener('touchstart', start, {passive:false});
  canvas.addEventListener('touchmove', move, {passive:false});
  window.addEventListener('touchend', stop);
}

function clearCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  canvas.dataset.drawn = '';
}

function isCanvasDrawn(canvas) {
  return canvas.dataset.drawn === '1';
}


/* -- js/api.js -- */
const API = {
  async fetchAll() {
    const user = fbAuth.currentUser;
    if (!user) return;
    try {
      const profileSnap = await fbDb.collection('app_users').doc(user.uid).get();
      let profile = profileSnap.exists ? profileSnap.data() : null;

      if (!profile) {
        const urlParams = new URLSearchParams(window.location.search);
        const inviteId = urlParams.get('invite');
        let compId, role;

        if (inviteId && inviteId !== 'true') {
          compId = inviteId;
          role = 'staff';
        } else {
          compId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : genId();
          await fbDb.collection('companies').doc(compId).set({ id: compId, name: 'Dawuelihle CRM' });
          role = 'admin';
        }

        profile = {
          id: user.uid,
          company_id: compId,
          role: role,
          display_name: user.displayName || user.email.split('@')[0],
          email: user.email
        };
        await fbDb.collection('app_users').doc(user.uid).set(profile);
      }
      DB.currentUser = profile;

      const companyId = profile.company_id;
      const collections = ['clients', 'items', 'deals', 'quotes', 'invoices', 'job_cards', 'payslips', 'teams', 'app_users', 'expenses', 'inventory', 'client_notes', 'audit_log', 'recurring_invoices'];

      const snapshots = await Promise.all(
        collections.map(col => {
          if (col === 'app_users') return fbDb.collection(col).get();
          return fbDb.collection(col).where('company_id', '==', companyId).get();
        })
      );

      const dataMap = {};
      collections.forEach((col, i) => {
        dataMap[col] = snapshots[i].docs.map(d => d.data());
      });

      const settSnap = await fbDb.collection('settings').doc(companyId).get();
      if (settSnap.exists) {
        DB.settings = settSnap.data();
      } else {
        const defSett = { ...DB.settings, id: companyId, company_id: companyId };
        await fbDb.collection('settings').doc(companyId).set(defSett);
        DB.settings = defSett;
      }

      DB.clients = dataMap.clients || [];
      DB.deals = dataMap.deals || [];
      DB.quotes = dataMap.quotes || [];
      DB.invoices = dataMap.invoices || [];
      DB.job_cards = dataMap.job_cards || [];
      DB.payslips = dataMap.payslips || [];
      DB.teams = dataMap.teams || [];
      DB.users = dataMap.app_users || [];
      DB.expenses = dataMap.expenses || [];
      DB.inventory = dataMap.inventory || [];
      DB.client_notes = dataMap.client_notes || [];
      DB.audit_log = (dataMap.audit_log || []).sort((a, b) => (b.ts || '').localeCompare(a.ts || ''));
      DB.recurring_invoices = dataMap.recurring_invoices || [];

      if (!dataMap.items?.length) {
        const batch = fbDb.batch();
        DB.items.forEach(x => {
          const itemWithCo = { ...x, company_id: companyId };
          batch.set(fbDb.collection('items').doc(x.id), itemWithCo);
        });
        await batch.commit();
      } else {
      DB.items = dataMap.items;
      }

      /* â”€â”€ Auto-flag overdue invoices â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
      const todayStr = new Date().toISOString().slice(0, 10);
      const overdueUpdates = [];
      DB.invoices.forEach(inv => {
        if (inv.status !== 'Paid' && inv.due_date && inv.due_date < todayStr && inv.status !== 'Overdue') {
          inv.status = 'Overdue';
          overdueUpdates.push(
            fbDb.collection('invoices').doc(inv.id).set({ status: 'Overdue' }, { merge: true })
          );
        }
      });
      if (overdueUpdates.length) {
        await Promise.all(overdueUpdates);
        toast(`${overdueUpdates.length} invoice${overdueUpdates.length > 1 ? 's are' : ' is'} overdue`, 'danger');
      }

      /* â”€â”€ Auto-run Recurring Invoices â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
      const lastRunKey = `recurring_last_run_${companyId}`;
      const lastRun = localStorage.getItem(lastRunKey);
      if (lastRun !== todayStr) {
        localStorage.setItem(lastRunKey, todayStr);

        let newCount = 0;
        for (const ri of DB.recurring_invoices) {
          if (!ri.next_due || ri.next_due > todayStr || ri.paused) continue;
          const newInv = { ...ri.template, id: genId(), created_at: todayStr, status: 'Unpaid', doc_num: nextDocNum('INV') };
          await fbDb.collection('invoices').doc(newInv.id).set({ ...newInv, company_id: companyId });
          DB.invoices.push(newInv);
          // Advance next due date
          const nextDate = new Date(ri.next_due);
          if (ri.frequency === 'weekly') nextDate.setDate(nextDate.getDate() + 7);
          else nextDate.setMonth(nextDate.getMonth() + 1);
          ri.next_due = nextDate.toISOString().slice(0, 10);
          await fbDb.collection('recurring_invoices').doc(ri.id).set({ next_due: ri.next_due }, { merge: true });
          newCount++;
        }
        if (newCount > 0) toast(`${newCount} recurring invoice${newCount > 1 ? 's' : ''} auto-created`, 'info');
      }

      /* â”€â”€ Auto-send overdue email reminders â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
      const reminderKey = `email_reminder_last_${companyId}`;
      const lastReminder = localStorage.getItem(reminderKey);
      if (lastReminder !== todayStr) {
        localStorage.setItem(reminderKey, todayStr);
        const overdueInvs = DB.invoices.filter(inv =>
          inv.status === 'Overdue' && inv.client_id
        );
        for (const inv of overdueInvs.slice(0, 5)) { // cap at 5 per day
          const client = DB.clients.find(c => c.id === inv.client_id);
          if (!client?.email) continue;
          const dueDate = inv.due_date || '';
          const daysPast = dueDate ? Math.floor((new Date(todayStr) - new Date(dueDate)) / 86400000) : 0;
          if (![7, 14, 30].includes(daysPast)) continue;
          const docNum = inv.doc_num || `INV-${inv.id.substr(0,6).toUpperCase()}`;
          fetch('https://crm.dawuelihle.co.za/send_email.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              to_email: client.email,
              to_name: client.name,
              subject: `Friendly Reminder: ${docNum} is overdue`,
              message: `Dear ${client.name},\n\nThis is a friendly reminder that ${docNum} for ${cur(sumLI(inv.line_items))} is now ${daysPast} days overdue.\n\nPlease contact us to arrange payment.\n\nKind regards,\n${DB.settings.name}`
            })
          }).catch(() => {});
        }
      }


    } catch (err) {
      console.error(err);
      toast('Failed to load data from cloud', 'danger');
    }
  },
  async save(table, record) {
    record.company_id = DB.currentUser.company_id;

    const deepClean = obj => {
      if (Array.isArray(obj)) return obj.map(deepClean);
      if (obj !== null && typeof obj === 'object') {
        return Object.fromEntries(
          Object.entries(obj)
            .filter(([_, v]) => v !== undefined)
            .map(([k, v]) => [k, deepClean(v)])
        );
      }
      return obj;
    };
    const cleanRecord = deepClean(record);

    try {
      if (table === 'settings') {
        await fbDb.collection('settings').doc(cleanRecord.company_id).set(cleanRecord, { merge: true });
        DB.settings = cleanRecord;
      } else {
        if (!cleanRecord.id) {
          cleanRecord.id = fbDb.collection(table).doc().id;
        }
        await fbDb.collection(table).doc(cleanRecord.id).set(cleanRecord, { merge: true });
        const idx = DB[table] ? DB[table].findIndex(x => x.id === cleanRecord.id) : -1;
        if (idx > -1) DB[table][idx] = cleanRecord;
        else if (DB[table]) DB[table].push(cleanRecord);
      }
    } catch (err) {
      toast(err.message, 'danger');
      throw err;
    }
  },
  async del(table, id) {
    try {
      await fbDb.collection(table).doc(id).delete();
      if (DB[table]) DB[table] = DB[table].filter(x => x.id !== id);
    } catch (err) {
      toast(err.message, 'danger');
      throw err;
    }
  }
};


/* -- js/views/preview.js -- */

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

/* â”€â”€ Document HTML Generators â”€â”€ */
function getQuoteHTML(r) {
  const client = DB.clients.find(c => c.id === r.client_id) || {};
  const sub = sumLI(r.line_items);
  const vat = DB.settings.enableVat ? (sub * 0.15) : 0;
  const total = sub + vat;
  const qNum = 'QT-' + shortId(r.id);

  const rows = r.line_items.map((li, i) => `<tr>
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
        <img src="${typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg'}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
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
        <div class="q-pname">${esc(client.company || client.name || 'â€”')}</div>
        <div class="q-pdet">${esc(client.name || '')}<br/>${esc(client.email || '')}${client.phone ? '<br/>' + esc(client.phone) : ''}</div>
      </div>
    </div>
    <div class="q-meta">
      <div class="q-mi"><label>Quote No.</label><span>${qNum}</span></div>
      <div class="q-mi"><label>Issue Date</label><span>${esc(r.created_at || today())}</span></div>
      <div class="q-mi"><label>Valid Until</label><span>${esc(r.valid_until || 'â€”')}</span></div>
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

  const taskRows = r.line_items.map((li, i) => `<tr>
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
        <img src="${typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg'}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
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
        <div class="jc-pname">${esc(client.company || client.name || 'â€”')}</div>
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

  const rows = r.line_items.map((li, i) => `<tr>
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
        <img src="${typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg'}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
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
        <div class="inv-pname">${esc(client.company || client.name || 'â€”')}</div>
        <div class="inv-pdet">${esc(client.name || '')}<br/>${esc(client.email || '')}${client.phone ? '<br/>' + esc(client.phone) : ''}</div>
      </div>
    </div>
    <div class="inv-meta">
      <div class="inv-mi"><label>Invoice No.</label><span>${iNum}</span></div>
      <div class="inv-mi"><label>Issue Date</label><span>${esc(r.created_at || today())}</span></div>
      <div class="inv-mi"><label>Due Date</label><span>${esc(r.due_date || 'â€”')}</span></div>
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

/* â”€â”€ Document preview router â”€â”€ */
function openDocPreview(type, record) {
  const qNum = (type === 'quotes' ? 'QT' : type === 'job_cards' ? 'JC' : 'INV') + '-' + shortId(record.id);
  const client = DB.clients.find(c => c.id === record.client_id) || {};
  let subject = '';
  if (type === 'quotes') subject = 'Quotation ' + qNum + ' from ' + DB.settings.name;
  else if (type === 'job_cards') subject = 'Job Card ' + qNum + ' â€” ' + DB.settings.name;
  else subject = 'Invoice ' + qNum + ' from ' + DB.settings.name;
  
  const mailto = `mailto:${encodeURIComponent(client.email || '')}?subject=${encodeURIComponent(subject)}`;
  const tbar = toolbar(DOC_LABELS[type].title + ' â€” ' + qNum, mailto);
  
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
          <img src="${typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg'}" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
          <div><div class="ps-co-name">${esc(DB.settings.name)}</div><div class="ps-co-sub">${esc(DB.settings.tagline)}</div></div>
        </div>
        <div class="ps-doc-label"><div class="label">PAYSLIP</div><div class="period">${esc(ps.period_start)} to ${esc(ps.period_end)}</div></div>
      </div>
      <div class="ps-emp-section">
        <div class="ps-emp-box">
          <div class="box-label">Employee</div>
          <div class="box-name">${esc(ps.employee_name)}</div>
          <div class="box-detail">ID: ${esc(ps.employee_id || 'Ã¢â‚¬â€')}<br/>Position: ${esc(ps.position || 'Ã¢â‚¬â€')}</div>
        </div>
        <div class="ps-emp-box">
          <div class="box-label">Pay Period</div>
          <div class="box-name">${esc(ps.period_start)} Ã¢â‚¬â€œ ${esc(ps.period_end)}</div>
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


/* -- js/views/dashboard.js -- */
/* Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
   DASHBOARD
Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â */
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
                <div style="font-size:0.75rem;color:var(--t3);margin-top:2px">${esc(d.title)} &nbsp;Â·&nbsp; ${esc(d.created_at || 'Just now')}</div>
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
              { label: '1â€“30 days', amt: buckets.d30, color: 'var(--amber)' },
              { label: '31â€“60 days', amt: buckets.d60, color: 'var(--orange, #f97316)' },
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


/* -- js/views/clients.js -- */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   CLIENTS & DEALS
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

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
        return `<tr>
          <td class="td-name">${esc(c.name)}<br><span class="text-xs text-muted">${esc(c.company || '')}</span></td>
          <td class="text-sec text-sm">${esc(c.email || 'â€”')}</td>
          <td class="text-sec text-sm">${esc(c.phone || 'â€”')}</td>
          <td>${c.status ? `<span class="badge ${badgeCls(c.status)}"><span class="bdot"></span>${esc(c.status)}</span>` : 'â€”'}</td>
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
            <div style="font-size:0.72rem;color:var(--t3)">${esc(client.name || 'â€”')}</div>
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
  const clientOpts = DB.clients.map(c => `<option value="${c.id}"${deal?.client_id === c.id ? ' selected' : ''}>${esc(c.name)} â€” ${esc(c.company || '')}</option>`).join('');
  const stageOpts = ['Lead','Proposal','Negotiating','Won','Lost'].map(s => `<option${(deal?.stage || defaultStage) === s ? ' selected' : ''}>${s}</option>`).join('');
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${deal ? 'Edit Deal' : 'New Deal'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Deal Title *</label><input class="fc" id="dl-title" value="${esc(deal?.title)}" placeholder="AC Installation â€“ Acme Corp"/></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Client *</label><select class="fc" id="dl-client"><option value="">Select clientâ€¦</option>${clientOpts}</select></div>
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

/* â”€â”€ Item Catalog â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function renderCatalog() {
  const rows = DB.items.length
    ? DB.items.map(i => `<tr>
        <td class="td-name">${esc(i.name)}</td>
        <td class="text-sec text-sm">${esc(i.description || 'â€”')}</td>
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

/* â”€â”€ Client History Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function openClientHistoryModal(client) {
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
    DB.client_notes = DB.client_notes || [];
    DB.client_notes.push(note);
    auditLog('Added client note', client.name);
    el('note-text').value = '';
    const updated = DB.client_notes.filter(n => n.client_id === client.id).sort((a,b)=>(b.created_at||'').localeCompare(a.created_at||''));
    el('notes-list').innerHTML = updated.length ? updated.map(renderNote).join('') : '<div class="empty-td">No notes yet.</div>';
    toast('Note added');
  };
}


/* -- js/views/workflow.js -- */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   WORKFLOW (Job Cards / Quotes / Invoices)
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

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
        const lastSent = r.last_sent_at ? `<span class="sent-badge" title="Last sent ${r.last_sent_via || ''} on ${r.last_sent_at}">âœ“ Sent</span>` : '';
        const followUpBtn = isUnpaid && client.phone
          ? `<button class="btn btn-secondary btn-ico btn-sm" data-followup-wf="${r.id}" title="WhatsApp Follow-Up" style="color:#25d366">${ico.whatsapp}</button>`
          : '';
        return `<tr${isOverdue ? ' style="background:var(--reds)"' : ''}>
          <td class="td-name">${esc(r.title)}${lastSent}</td>
          <td class="text-sec">${esc(clientName(r.client_id))}</td>
          <td class="text-xs text-muted">${esc(r.created_at || 'â€“')}</td>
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

/* â”€â”€ Send Modal â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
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
  const waMsg = `Hi ${client.name || 'there'} ðŸ‘‹\n\nHope you're well! Please find your *${cfg.label} ${docNum}* from *${companyName}*.\n\nðŸ’° Total: ${total}${r.due_date ? '\nðŸ“… Due: ' + r.due_date : ''}\n\nPlease don't hesitate to reach out if you have any questions.\n\nThank you! ðŸ™`;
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
        <div style="color:var(--t3);">Client: <strong style="color:var(--t2)">${esc(client.name || 'â€“')}</strong> &nbsp;|&nbsp; Total: <strong style="color:var(--green)">${total}</strong></div>
        ${r.last_sent_at ? `<div style="color:var(--t3);margin-top:4px;font-size:0.72rem;">Last sent via ${esc(r.last_sent_via || 'â€“')} on ${esc(r.last_sent_at)}</div>` : ''}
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

        ${!hasPhone && !hasEmail ? `<div style="padding:10px;background:var(--reds);border-radius:var(--r1);font-size:0.78rem;color:var(--red);margin-top:10px;">${ico.alert} This client has no email or phone. <strong style="cursor:pointer;text-decoration:underline" id="go-edit-client">Edit client â†’</strong></div>` : ''}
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

/* â”€â”€ WhatsApp Follow-Up for Overdue/Unpaid Invoices â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function sendWhatsAppFollowUp(inv) {
  const client = DB.clients.find(c => c.id === inv.client_id) || {};
  const waNum = (client.phone || '').replace(/\D/g, '').replace(/^0/, '27');
  const docNum = `INV-${inv.id.substr(0, 6).toUpperCase()}`;
  const total = cur(sumLI(inv.line_items));
  const companyName = DB.settings.name || 'Dawuelihle';
  const msg = `Hi ${client.name || 'there'} ðŸ‘‹\n\nThis is a friendly reminder from *${companyName}* that your invoice *${docNum}* for *${total}* ${inv.due_date ? `was due on ${inv.due_date}` : 'is outstanding'}.\n\nPlease don't hesitate to reach out if you have any questions or need to arrange payment.\n\nThank you! ðŸ™`;
  window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, '_blank');
  toast('WhatsApp opened for follow-up');
}

function openWFModal(type, record = null) {
  const cfg = WF_CFG[type];
  const li = record ? deep(record.line_items) : [{ id: genId(), name: '', quantity: 1, price: 0 }];
  const clientOpts = DB.clients.map(c => `<option value="${c.id}"${record?.client_id === c.id ? ' selected' : ''}>${esc(c.name)} â€“ ${esc(c.company || '')}</option>`).join('');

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
          <div class="fg"><label class="lbl">Client *</label><select class="fc" id="wf-client"><option value="">Select clientâ€¦</option>${clientOpts}</select></div>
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


/* -- js/views/payslips.js -- */
/* Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
   PAYSLIPS
Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â */
function renderPayslips() {
  const rows = DB.payslips.length
    ? DB.payslips.map(ps => `<tr>
        <td><span class="td-name">${esc(ps.employee_name)}</span><div class="td-sub">${esc(ps.employee_id || '')}</div></td>
        <td class="text-sec text-sm">${esc(ps.position || 'Ã¢â‚¬â€')}</td>
        <td class="text-xs text-muted">${esc(ps.period_start)} Ã¢â€ â€™ ${esc(ps.period_end)}</td>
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


/* -- js/views/team.js -- */
/* Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
   TEAM & USERS
Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â */
function renderTeam() {
  const tRows = DB.teams?.length
    ? DB.teams.map(t => `<tr>
        <td class="td-name">${esc(t.name)}</td>
        <td class="text-sec text-sm">${esc(t.description || 'Ã¢â‚¬â€')}</td>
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
        const kmHtml = d.kilometers ? `<div class="text-sm text-sec" style="margin-top:4px;">ðŸ“ ${d.kilometers} km travelled</div>` : '';
        logsHtml += `
          <div style="border:1px solid var(--border); padding: 12px; border-radius: 8px; margin-bottom: 12px; background: #fafafa;">
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
              <strong>${esc(d.date)}</strong>
              <span class="text-sm text-sec">${esc(d.start_time || '')} - ${esc(d.end_time || '')}</span>
            </div>
            <div class="text-sm" style="margin-bottom:4px;"><strong>Sites:</strong> ${esc(d.sites || 'Ã¢â‚¬â€')}</div>
            <div class="text-sm"><strong>Summary:</strong> ${esc(d.summary || 'Ã¢â‚¬â€')}</div>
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
              <strong>${esc(d.service_date || '')} Ã¢â‚¬â€ ${esc(d.client || '')}</strong>
              ${failBadge}
            </div>
            <div class="text-sm text-sec">Site: ${esc(d.site || 'Ã¢â‚¬â€')} &bull; Type: ${esc(d.unit_type || 'Ã¢â‚¬â€')}</div>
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


/* -- js/views/settings.js -- */
/* Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
   SETTINGS
Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â */
function renderSettings() {
  const s = DB.settings;
  el('content').innerHTML = `<div class="ani">
  <div class="card" style="max-width:800px;margin:0 auto;">
    <div class="card-hdr"><div class="card-title">Company Profile</div></div>
    <div style="padding:16px;">
      <div class="fr">
        <div class="fg"><label class="lbl">Company Name</label><input class="fc" id="set-name" value="${esc(s.name)}"/></div>
        <div class="fg"><label class="lbl">Tagline / Slogan</label><input class="fc" id="set-tagline" value="${esc(s.tagline)}"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Email Address</label><input class="fc" id="set-email" value="${esc(s.email)}"/></div>
        <div class="fg"><label class="lbl">Phone Number</label><input class="fc" id="set-phone" value="${esc(s.phone)}"/></div>
      </div>
      <div class="fg"><label class="lbl">Physical Address</label><input class="fc" id="set-address" value="${esc(s.address)}"/></div>
      <div class="fr">
        <div class="fg"><label class="lbl">VAT Number</label><input class="fc" id="set-vatno" value="${esc(s.vatNo)}" placeholder="Optional"/></div>
        <div class="fg"><label class="lbl">Registration Number</label><input class="fc" id="set-regno" value="${esc(s.regNo)}" placeholder="Optional"/></div>
      </div>
      <div style="border-top:1px solid var(--bdr);margin:24px 0;"></div>
      <div class="card-title mb3">Banking Details</div>
      <div class="fr">
        <div class="fg"><label class="lbl">Bank Name</label><input class="fc" id="set-bank" value="${esc(s.bankName)}"/></div>
        <div class="fg"><label class="lbl">Account Name</label><input class="fc" id="set-accname" value="${esc(s.accountName)}"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Account No.</label><input class="fc" id="set-accno" value="${esc(s.accountNo)}"/></div>
        <div class="fg"><label class="lbl">Branch Code</label><input class="fc" id="set-branch" value="${esc(s.branchCode)}"/></div>
      </div>
      <div class="fg"><label class="lbl">Account Type</label><input class="fc" id="set-acctype" value="${esc(s.accountType)}"/></div>
      <div style="border-top:1px solid var(--bdr);margin:24px 0;"></div>
      <div class="card-title mb3">App Preferences</div>
      <div class="fr" style="margin-top:12px;">
        <div class="fg"><label class="lbl">Monthly Revenue Target (R)</label><input class="fc" id="set-target" type="number" min="0" value="${s.monthlyTarget || 0}" placeholder="e.g. 50000"/></div>
        <div class="fg"><label class="lbl" for="set-vat">VAT Setting</label>
          <div style="display:flex;align-items:center;gap:12px;height:38px;">
            <input type="checkbox" id="set-vat" style="width:18px;height:18px;" ${s.enableVat ? 'checked' : ''}/>
            <span style="font-size:0.82rem;color:var(--t2)">Enable 15% VAT on Quotes &amp; Invoices</span>
          </div>
        </div>
      </div>
      <div style="margin-top:32px;display:flex;justify-content:flex-end;">
        <button class="btn btn-primary" id="btn-save-settings">Save Settings</button>
      </div>
    </div>
  </div>
  </div>`;
  el('btn-save-settings').onclick = async () => {
    const rec = {
      ...DB.settings,          // preserve logo, accent, and any other existing fields
      id: DB.settings.id,
      name: el('set-name').value,
      tagline: el('set-tagline').value,
      email: el('set-email').value,
      phone: el('set-phone').value,
      address: el('set-address').value,
      vatNo: el('set-vatno').value,
      regNo: el('set-regno').value,
      bankName: el('set-bank').value,
      accountName: el('set-accname').value,
      accountNo: el('set-accno').value,
      branchCode: el('set-branch').value,
      accountType: el('set-acctype').value,
      enableVat: el('set-vat').checked,
      monthlyTarget: Number(el('set-target').value) || 0,
    };
    await API.save('settings', rec);
    toast('Settings saved successfully!');
    renderSidebar();
  };
}


/* -- js/views/expenses.js -- */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   EXPENSES â€” Track costs & profit/loss
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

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
          <td class="text-sec text-sm">${esc(e.date || 'â€”')}</td>
          <td><span class="badge b-gray">${esc(e.category || 'Other')}</span></td>
          <td>${esc(e.description || 'â€”')}</td>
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


/* -- js/views/inventory.js -- */
/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
   INVENTORY â€” Parts & Stock Tracker
â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */

function renderInventory() {
  const lowStock = DB.inventory.filter(i => Number(i.qty_in_stock) <= Number(i.reorder_level || 0));
  const totalValue = DB.inventory.reduce((s, i) => s + (Number(i.qty_in_stock) || 0) * (Number(i.unit_cost) || 0), 0);

  const rows = DB.inventory.length
    ? [...DB.inventory].sort((a, b) => esc(a.name).localeCompare(esc(b.name))).map(i => {
        const qty = Number(i.qty_in_stock) || 0;
        const reorder = Number(i.reorder_level) || 0;
        const isLow = qty <= reorder;
        return `<tr${isLow ? ' style="background:var(--reds)"' : ''}>
          <td class="td-name">${esc(i.name)}${isLow ? ` <span class="badge b-red" style="margin-left:6px">Low Stock</span>` : ''}</td>
          <td class="text-sec text-sm">${esc(i.sku || 'â€”')}</td>
          <td class="fw7" style="color:${isLow?'var(--red)':'var(--t1)'}">${qty}</td>
          <td class="text-sec text-sm">${reorder}</td>
          <td class="fw7">${cur(i.unit_cost)}</td>
          <td class="text-sec">${cur(qty * Number(i.unit_cost || 0))}</td>
          <td class="td-r"><div class="td-act">
            <button class="btn btn-secondary btn-ico btn-sm" data-adj-inv="${i.id}" title="Adjust Stock">${ico.plus}</button>
            <button class="btn btn-secondary btn-ico btn-sm" data-edit-inv="${i.id}">${ico.edit}</button>
            <button class="btn btn-danger btn-ico btn-sm" data-del-inv="${i.id}">${ico.trash}</button>
          </div></td>
        </tr>`;
      }).join('')
    : `<tr><td colspan="7" class="empty-td">No inventory items yet. Start tracking your parts and stock.</td></tr>`;

  el('content').innerHTML = `<div class="ani">
  <div class="stats-grid" style="margin-bottom:20px">
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Total Items</span><div class="stat-ico" style="background:var(--blues)">${ico.box.replace('stroke="currentColor"','stroke="var(--blue)"')}</div></div>
      <div class="stat-val" style="color:var(--blue)">${DB.inventory.length}</div>
      <div class="stat-chg text-blue">Parts & materials</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Low Stock Alerts</span><div class="stat-ico" style="background:var(--reds)">${ico.alert.replace('stroke="currentColor"','stroke="var(--red)"')}</div></div>
      <div class="stat-val" style="color:var(--red)">${lowStock.length}</div>
      <div class="stat-chg text-red">${lowStock.length > 0 ? 'Need restocking' : 'All good'}</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Stock Value</span><div class="stat-ico" style="background:var(--greens)">${ico.dollar.replace('stroke="currentColor"','stroke="var(--green)"')}</div></div>
      <div class="stat-val" style="color:var(--green)">${cur(totalValue)}</div>
      <div class="stat-chg text-green">Total at cost</div>
    </div>
  </div>

  ${lowStock.length ? `<div style="background:var(--reds);border:1px solid var(--redb);border-radius:var(--r2);padding:12px 16px;margin-bottom:16px;display:flex;align-items:center;gap:10px;color:var(--red)">
    ${ico.alert} <strong>${lowStock.length} item${lowStock.length>1?'s':''} need restocking:</strong> ${lowStock.map(i=>esc(i.name)).join(', ')}
  </div>` : ''}

  <div class="vh mb3">
    <h2>Stock List</h2>
    <button class="btn btn-primary" id="btn-add-inv">${ico.plus} Add Item</button>
  </div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Part / Item</th><th>SKU</th><th>In Stock</th><th>Reorder At</th><th>Unit Cost</th><th>Stock Value</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-inv').onclick = () => openInventoryModal();
  document.querySelectorAll('[data-edit-inv]').forEach(b => b.onclick = () => openInventoryModal(DB.inventory.find(x => x.id === b.dataset.editInv)));
  document.querySelectorAll('[data-del-inv]').forEach(b => b.onclick = async () => {
    if (!confirm('Delete this inventory item? This cannot be undone.')) return;
    await API.del('inventory', b.dataset.delInv);
    auditLog('Deleted inventory item', b.dataset.delInv);
    toast('Item deleted', 'danger');
    renderInventory();
  });

  document.querySelectorAll('[data-adj-inv]').forEach(b => b.onclick = () => openStockAdjustModal(DB.inventory.find(x => x.id === b.dataset.adjInv)));
}

function openInventoryModal(item = null) {
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${item ? 'Edit Item' : 'New Inventory Item'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fr">
        <div class="fg"><label class="lbl">Part / Item Name *</label><input class="fc" id="inv-name" value="${esc(item?.name)}" placeholder="e.g. Refrigerant R410A"/></div>
        <div class="fg"><label class="lbl">SKU / Code</label><input class="fc" id="inv-sku" value="${esc(item?.sku)}" placeholder="Optional"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Qty In Stock *</label><input class="fc" id="inv-qty" type="number" min="0" value="${item?.qty_in_stock ?? ''}"/></div>
        <div class="fg"><label class="lbl">Reorder Level</label><input class="fc" id="inv-reorder" type="number" min="0" value="${item?.reorder_level ?? 0}" placeholder="Alert when stock hits this"/></div>
      </div>
      <div class="fg"><label class="lbl">Unit Cost (R)</label><input class="fc" id="inv-cost" type="number" min="0" step="0.01" value="${item?.unit_cost ?? ''}"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Item</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const name = el('inv-name').value.trim(); if (!name) return;
    const rec = {
      id: item ? item.id : genId(),
      name, sku: el('inv-sku').value,
      qty_in_stock: Number(el('inv-qty').value) || 0,
      reorder_level: Number(el('inv-reorder').value) || 0,
      unit_cost: parseFloat(el('inv-cost').value) || 0
    };
    await API.save('inventory', rec);
    auditLog(item ? 'Updated inventory' : 'Added inventory item', name);
    toast(item ? 'Item updated' : 'Item added to inventory');
    closeModal(); renderInventory();
  };
}

function openStockAdjustModal(item) {
  if (!item) return;
  showModal(`
    <div class="mod-hdr"><span class="mod-title">Adjust Stock &mdash; ${esc(item.name)}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div style="padding:12px;background:var(--bg2);border-radius:var(--r2);margin-bottom:16px;text-align:center">
        <div style="font-size:0.7rem;color:var(--t3);font-weight:700;text-transform:uppercase;letter-spacing:.08em">Current Stock</div>
        <div style="font-size:2rem;font-weight:900;color:var(--blue)">${item.qty_in_stock}</div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Adjustment Type</label>
          <select class="fc" id="adj-type">
            <option value="add">Add Stock (+)</option>
            <option value="remove">Remove Stock (-)</option>
            <option value="set">Set to exact value</option>
          </select>
        </div>
        <div class="fg"><label class="lbl">Quantity</label><input class="fc" id="adj-qty" type="number" min="0" value="1"/></div>
      </div>
      <div class="fg"><label class="lbl">Reason (optional)</label><input class="fc" id="adj-reason" placeholder="e.g. Used on Job Card JC-2026-001"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Apply Adjustment</button>
    </div>`);
  el('m-cancel').onclick = closeModal;
  el('m-save').onclick = async () => {
    const type = el('adj-type').value;
    const qty = Number(el('adj-qty').value) || 0;
    const reason = el('adj-reason').value;
    let newQty = Number(item.qty_in_stock) || 0;
    if (type === 'add') newQty += qty;
    else if (type === 'remove') newQty = Math.max(0, newQty - qty);
    else newQty = qty;
    const rec = { ...item, qty_in_stock: newQty };
    await API.save('inventory', rec);
    auditLog('Stock adjusted', `${item.name}: ${type} ${qty} (${reason || 'no reason'})`);
    toast(`Stock updated to ${newQty}`);
    closeModal(); renderInventory();
  };
}


/* -- js/views/field_reports.js -- */
/* Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
   FIELD REPORTS Ã¢â‚¬â€ Daily Logs & Checklists from Worker Portal
Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â */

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
      <button class="btn btn-primary btn-sm" id="fr-tab-logs" style="border-radius:20px;">ðŸ“‹ Daily Logs</button>
      <button class="btn btn-secondary btn-sm" id="fr-tab-chk" style="border-radius:20px;">ðŸ›  Checklists</button>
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
    allEmployees.forEach(u => {
      const opt = document.createElement('option');
      opt.value = u.id;
      opt.textContent = u.display_name || u.email;
      empSel.appendChild(opt);
    });
  } catch (e) {
    el('fr-logs-list').innerHTML = `<div style="color:var(--red);padding:20px;text-align:center;">Error loading data: ${esc(e.message)}</div>`;
    return;
  }

  function renderLogs(logs) {
    const count = logs.length;
    el('fr-logs-count').textContent = `${count} log${count !== 1 ? 's' : ''}`;
    if (!logs.length) {
      el('fr-logs-list').innerHTML = `<div style="text-align:center;padding:40px;color:var(--t3);">No logs found matching your filters.</div>`;
      return;
    }
    el('fr-logs-list').innerHTML = logs.map(log => `
      <div style="border-bottom:1px solid var(--bdr);padding:16px 20px;" class="fr-log-row">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:8px;">
          <div>
            <div style="font-weight:700;color:var(--t1);font-size:15px;">${esc(log.employee_name || 'Unknown')}</div>
            <div style="font-size:12px;color:var(--t3);margin-top:2px;">${esc(log.date || 'â€”')} &nbsp;Â·&nbsp; ${esc(log.start_time || '?')} â€“ ${esc(log.end_time || '?')}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${log.kilometers ? `<span class="badge b-blue">ðŸš— ${esc(String(log.kilometers))} km</span>` : ''}
            ${log.photos?.length ? `<span class="badge b-green">ðŸ“· ${log.photos.length} photo${log.photos.length > 1 ? 's' : ''}</span>` : ''}
            <button class="btn btn-secondary btn-sm" onclick="frEditLog('${log.id}')">Edit</button>
            <button class="btn btn-secondary btn-sm" onclick="frViewLog('${log.id}')">View Details</button>
          </div>
        </div>
        <div style="margin-top:10px;font-size:13px;color:var(--t2);">
          <strong>Sites:</strong> ${esc(log.sites || 'Ã¢â‚¬â€')}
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
            <div style="font-weight:700;color:var(--t1);font-size:15px;">${esc(chk.employee_name || 'Unknown')} Ã¢â‚¬â€ ${esc(chk.client || 'Ã¢â‚¬â€')}</div>
            <div style="font-size:12px;color:var(--t3);margin-top:2px;">${esc(chk.service_date || 'Ã¢â‚¬â€')} &nbsp;Ã‚Â·&nbsp; ${esc(chk.unit_type || 'Ã¢â‚¬â€')}</div>
            <div style="font-size:12px;color:var(--t3);">${esc(chk.site_address || 'Ã¢â‚¬â€')}</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            ${failed > 0 ? `<span class="badge b-red">Ã¢Å¡Â Ã¯Â¸Â ${failed} Failed</span>` : ''}
            ${passed > 0 ? `<span class="badge b-green">Ã¢Å“â€¦ ${passed} Passed</span>` : ''}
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

/* Ã¢â€â‚¬Ã¢â€â‚¬ View log detail modal Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
window.frViewLog = async function(id) {
  const snap = await fbDb.collection('daily_logs').doc(id).get();
  if (!snap.exists) return;
  const l = snap.data();
  showModal(`
    <div class="mod-hdr"><div><div class="mod-title">ðŸ“‹ Daily Work Log</div><div class="mod-sub">${esc(l.employee_name)} Â· ${esc(l.date)}</div></div><button class="mod-close">âœ•</button></div>
    <div class="mod-body" style="display:grid;gap:16px;">
      <div class="row" style="gap:16px;">
        <div class="fg" style="flex:1"><label class="lbl">Date</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(l.date)}</div></div>
        <div class="fg" style="flex:1"><label class="lbl">Hours</label><div class="fc" style="background:var(--bg3);cursor:default;">${esc(l.start_time)} Ã¢â‚¬â€œ ${esc(l.end_time)}</div></div>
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

/* Ã¢â€â‚¬Ã¢â€â‚¬ View checklist detail modal Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
window.frEditLog = async function(id) {
  const snap = await fbDb.collection('daily_logs').doc(id).get();
  if (!snap.exists) return;
  const l = snap.data();
  showModal(`
    <div class="mod-hdr"><div><div class="mod-title">ðŸ“‹ Edit Daily Work Log</div><div class="mod-sub">${esc(l.employee_name)} â€¢ ${esc(l.date)}</div></div><button class="mod-close">âœ•</button></div>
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
    <div class="mod-hdr"><div><div class="mod-title">ðŸ›  Maintenance Checklist</div><div class="mod-sub">${esc(c.employee_name)} Â· ${esc(c.service_date)}</div></div><button class="mod-close">âœ•</button></div>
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

/* Ã¢â€â‚¬Ã¢â€â‚¬ Photo lightbox Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
window.frLightbox = function(url) {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);z-index:99999;display:flex;align-items:center;justify-content:center;cursor:pointer;';
  overlay.innerHTML = `<img src="${esc(url)}" style="max-width:95vw;max-height:95vh;object-fit:contain;border-radius:8px;">`;
  overlay.onclick = () => overlay.remove();
  document.body.appendChild(overlay);
};


/* -- js/auth.js -- */
/* Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â
   BOOT & AUTHENTICATION Ã¢â‚¬â€ FIREBASE
Ã¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢ÂÃ¢â€¢Â */

const firebaseConfig = {
  apiKey: "AIzaSyD13AymoM5D7MIMGMiCy1nGGL7LQtYkNxA",
  authDomain: "dawuelihle-crm.firebaseapp.com",
  databaseURL: "https://dawuelihle-crm-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "dawuelihle-crm",
  storageBucket: "dawuelihle-crm.firebasestorage.app",
  messagingSenderId: "446384072942",
  appId: "1:446384072942:web:9817079d8ff7760359abff",
  measurementId: "G-8LPPDVERKN"
};

const fbApp = firebase.initializeApp(firebaseConfig);
const fbAuth = firebase.auth();
const fbDb = firebase.firestore();

try {
  const origWarn = console.warn;
  console.warn = function (...args) {
    if (args[0] && typeof args[0] === 'string') {
      if (args[0].includes('will be deprecated in the future')) return;
      if (args[0].includes('BloomFilter error')) return;
    }
    origWarn.apply(console, args);
  };
  fbDb.enablePersistence({ synchronizeTabs: true });
} catch (err) {
  console.warn('Firestore persistence setup error:', err);
}

/* Ã¢â€â‚¬Ã¢â€â‚¬ Auth UI Helpers Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
function showAuthError(msg, isSuccess = false) {
  const errEl = isSuccess ? el('auth-success') : el('auth-error');
  const otherEl = isSuccess ? el('auth-error') : el('auth-success');
  if (otherEl) otherEl.style.display = 'none';
  if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
}
function clearAuthErrors() {
  if (el('auth-error')) el('auth-error').style.display = 'none';
  if (el('auth-success')) el('auth-success').style.display = 'none';
}
function toggleAuthLoading(btnId, isLoading) {
  const btn = el(btnId);
  if (!btn) return;
  if (isLoading) { btn.dataset.original = btn.innerHTML; btn.innerHTML = 'Wait...'; btn.disabled = true; }
  else { btn.innerHTML = btn.dataset.original || 'Submit'; btn.disabled = false; }
}
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateAuth(email, pass, isSignup = false) {
  if (!email || !emailRegex.test(email)) return 'Please enter a valid email address.';
  if (!pass) return 'Please enter a password.';
  if (isSignup) {
    if (pass.length < 8) return 'Password must be at least 8 characters long.';
  }
  return null;
}

/* Ã¢â€â‚¬Ã¢â€â‚¬ Reveal signup button if invite link Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
if (new URLSearchParams(window.location.search).has('invite')) {
  const signupBtn = el('btn-signup');
  if (signupBtn) signupBtn.style.display = 'flex';
}

/* Ã¢â€â‚¬Ã¢â€â‚¬ Forgot password navigation Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
if (el('auth-forgot-link')) el('auth-forgot-link').onclick = (e) => {
  e.preventDefault(); clearAuthErrors();
  el('auth-view-login').style.display = 'none';
  el('auth-view-forgot').style.display = 'block';
};
if (el('btn-back-login')) el('btn-back-login').onclick = () => {
  clearAuthErrors();
  el('auth-view-forgot').style.display = 'none';
  el('auth-view-login').style.display = 'block';
};

/* Ã¢â€â‚¬Ã¢â€â‚¬ Sign In Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
if (el('btn-login')) el('btn-login').onclick = async () => {
  clearAuthErrors();
  const email = el('auth-email').value, pass = el('auth-pass').value;
  const vErr = validateAuth(email, pass);
  if (vErr) { showAuthError(vErr); return; }
  toggleAuthLoading('btn-login', true);
  try {
    await fbAuth.signInWithEmailAndPassword(email, pass);
  } catch (error) {
    showAuthError(error.message);
  }
  toggleAuthLoading('btn-login', false);
};

/* Ã¢â€â‚¬Ã¢â€â‚¬ Google Sign In Ã¢â‚¬â€ DISABLED for security Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
/* Google sign-in removed. Only email/password login is allowed.
   Workers must be invited via the CRM invite link. */

/* Ã¢â€â‚¬Ã¢â€â‚¬ Signup Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
if (el('btn-signup')) el('btn-signup').onclick = async () => {
  clearAuthErrors();
  const email = el('auth-email').value, pass = el('auth-pass').value;
  const vErr = validateAuth(email, pass, true);
  if (vErr) { showAuthError(vErr); return; }
  toggleAuthLoading('btn-signup', true);
  try {
    await fbAuth.createUserWithEmailAndPassword(email, pass);
  } catch (error) {
    showAuthError(error.message);
  }
  toggleAuthLoading('btn-signup', false);
};

/* Ã¢â€â‚¬Ã¢â€â‚¬ Send Password Reset Email Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
if (el('btn-send-reset')) el('btn-send-reset').onclick = async () => {
  clearAuthErrors();
  const email = el('auth-forgot-email').value;
  if (!email || !emailRegex.test(email)) { showAuthError('Please enter a valid email address.'); return; }
  toggleAuthLoading('btn-send-reset', true);
  try {
    await fbAuth.sendPasswordResetEmail(email);
    showAuthError('Password reset link sent! Please check your email.', true);
  } catch (error) {
    showAuthError(error.message);
  }
  toggleAuthLoading('btn-send-reset', false);
};

/* Ã¢â€â‚¬Ã¢â€â‚¬ Update Password Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
if (el('btn-update-pass')) el('btn-update-pass').onclick = async () => {
  clearAuthErrors();
  const pass = el('auth-update-pass').value;
  if (pass.length < 8) { showAuthError('Password must be at least 8 characters long.'); return; }
  toggleAuthLoading('btn-update-pass', true);
  try {
    const user = fbAuth.currentUser;
    if (user) {
      await user.updatePassword(pass);
      showAuthError('Password updated successfully! Redirecting...', true);
      setTimeout(() => window.location.reload(), 1500);
    } else {
      showAuthError('No authenticated user found. Please log in again.');
    }
  } catch (error) {
    showAuthError(error.message);
  }
  toggleAuthLoading('btn-update-pass', false);
};

/* Ã¢â€â‚¬Ã¢â€â‚¬ Auth State Listener Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬ */
fbAuth.onAuthStateChanged(async (user) => {
  if (user) {
    // Security check: verify user has an app_users record
    try {
      const userDoc = await fbDb.collection('app_users').doc(user.uid).get();
      if (userDoc.exists) {
        const userData = userDoc.data();
        if (userData.role === 'technician' || userData.role === 'worker') {
          // Portal users must use the employee portal, not the CRM
          await fbAuth.signOut();
          showAuthError('Access denied. Employee accounts must log in through the Employee Portal.');
          return;
        }
      }
    } catch (authCheckErr) {
      console.error('Auth check failed:', authCheckErr);
      // If we can't verify, sign out for safety
      await fbAuth.signOut();
      showAuthError('Unable to verify your account. Please try again.');
      return;
    }

    await API.fetchAll();
    el('auth-portal').style.display = 'none';
    el('app').style.display = 'flex';
    renderSidebar();
    if (typeof updateHeaderAvatar === 'function') updateHeaderAvatar();
    renderDashboard();
    
    // Background automations (silently checks and runs if needed)
    if (typeof checkAndRunMonthlyAutomations === 'function') {
      checkAndRunMonthlyAutomations();
    }
  } else {
    el('auth-portal').style.display = 'flex';
    el('app').style.display = 'none';
  }
});


/* -- live_app.js -- */
/* Ã¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•Â
   NEXUS CRM Ã¢Â€Â” Navigation, Routing & UI Shell
Ã¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•Â */

/* Ã¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•Â
   NAV
Ã¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•Â */
const NAV = [
  { s: 'Main', items: [{ id: 'dashboard', l: 'Dashboard', ic: 'dashboard' }] },
  { s: 'Business', items: [{ id: 'clients', l: 'Clients & Deals', ic: 'users', roles: ['admin', 'manager', 'sales'] }, { id: 'catalog', l: 'Item Catalog', ic: 'package', roles: ['admin', 'manager'] }, { id: 'expenses', l: 'Expenses', ic: 'trend', roles: ['admin', 'manager'] }] },
  { s: 'Operations', items: [{ id: 'job_cards', l: 'Job Cards', ic: 'briefcase' }, { id: 'quotes', l: 'Quotes', ic: 'filetext', roles: ['admin', 'manager', 'sales'] }, { id: 'invoices', l: 'Invoices', ic: 'filecheck', roles: ['admin', 'manager', 'sales'] }, { id: 'inventory', l: 'Inventory', ic: 'box', roles: ['admin', 'manager'] }, { id: 'field_reports', l: 'Field Reports', ic: 'clipboard', roles: ['admin', 'manager'] }] },
  { s: 'Payroll', items: [{ id: 'payslips', l: 'Payslips', ic: 'banknote', roles: ['admin'] }] },
  { s: 'System', items: [{ id: 'team', l: 'Team & Users', ic: 'users', roles: ['admin'] }, { id: 'settings', l: 'Settings', ic: 'settings', roles: ['admin'] }] },
];

let currentView = 'dashboard';

function renderSidebar() {
  const logoSrc = typeof LOGO_B64 !== 'undefined' ? LOGO_B64 : 'logo.jpg';
  el('sidebar').innerHTML = `
    <div class="brand">
      <div style="width:40px;height:40px;margin-right:12px;flex-shrink:0;background:#fff;border-radius:8px;padding:2px;"><img src="${logoSrc}" style="width:100%;height:100%;object-fit:contain;"/></div>
      <div><div class="brand-name">Dawuelihle</div><div class="brand-sub">HVAC &amp; Refrigeration</div></div>
    </div>
    ${NAV.map(({ s, items }) => {
      const allowed = items.filter(i => !i.roles || i.roles.includes(DB.currentUser?.role));
      if (!allowed.length) return '';
      return `
        <div class="nav-sec">${s}</div>
        ${allowed.map(({ id, l, ic }) => `
          <div class="nav-item${currentView === id ? ' active' : ''}" data-view="${id}">
            ${ico[ic]}<span>${l}</span>
          </div>`).join('')}
      `;
    }).join('')}
    <div class="sidebar-user-card" style="margin-top:auto;border-top:1px solid var(--bdr);padding:1rem 0.75rem 0.75rem;display:flex;align-items:center;gap:10px;">
      <div class="sidebar-user-avatar" style="width:36px;height:36px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.85rem;flex-shrink:0;">${(DB.currentUser?.display_name || DB.currentUser?.email || 'U').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()}</div>
      <div style="flex:1;min-width:0;">
        <div style="font-size:0.8rem;font-weight:600;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(DB.currentUser?.display_name || DB.currentUser?.email || 'User')}</div>
        <div style="font-size:0.7rem;color:var(--t3);text-transform:capitalize;">${esc(DB.currentUser?.role || 'user')}</div>
      </div>
      <button id="btn-logout" title="Sign Out" style="background:none;border:none;cursor:pointer;color:var(--t3);padding:4px;border-radius:var(--r1);display:flex;align-items:center;" onmouseover="this.style.color='var(--red)'" onmouseout="this.style.color='var(--t3)'">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
      </button>
    </div>
    `;
  el('sidebar').querySelectorAll('.nav-item[data-view]').forEach(item => {
    item.addEventListener('click', () => {
      navigate(item.dataset.view);
      el('sidebar').classList.remove('open');
      if (el('sidebar-backdrop')) el('sidebar-backdrop').classList.remove('active');
    });
  });
  if (el('btn-logout')) el('btn-logout').onclick = () => fbAuth.signOut();
}

/* Ã¢Â”Â€Ã¢Â”Â€ Mobile Sidebar Toggle Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€Ã¢Â”Â€ */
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
});

function navigate(view) {
  currentView = view;
  toggleSidebar(true);
  renderSidebar();
  const m = META[view] || { t: 'Dashboard', s: 'Overview' };
  if (el('page-title')) el('page-title').textContent = m.t;
  if (el('page-sub')) el('page-sub').textContent = m.s;
  const views = {
    dashboard: renderDashboard, clients: renderClients, catalog: renderCatalog,
    job_cards: () => renderWorkflow('job_cards'), quotes: () => renderWorkflow('quotes'),
    invoices: () => renderWorkflow('invoices'), payslips: renderPayslips,
    expenses: renderExpenses, inventory: renderInventory,
    field_reports: renderFieldReports,
    team: renderTeam, settings: renderSettings
  };
  (views[view] || renderDashboard)();
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   HEADER â€” show logged-in user avatar
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
function updateHeaderAvatar() {
  const avatarEl = el('user-avatar');
  if (!avatarEl || !DB.currentUser) return;
  const initials = (DB.currentUser.display_name || DB.currentUser.email || 'U')
    .split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  avatarEl.textContent = initials;
  avatarEl.title = DB.currentUser.display_name || DB.currentUser.email || '';
}

/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
   THEME MANAGEMENT (LIGHT/DARK MODE)
â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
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

/* Ã¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•Â
   HEADER ACTIONS
Ã¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•ÂÃ¢Â•Â */
window.showUserMenu = function () {
  navigate('settings');
};




