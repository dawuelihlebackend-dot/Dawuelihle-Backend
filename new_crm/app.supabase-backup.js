/* ═══════════════════════════════════════════════════════════════
   NEXUS CRM — Vanilla JS Application
═══════════════════════════════════════════════════════════════ */

/* ── SVG Icons ─────────────────────────────────────────────── */
const ico = {
  dashboard:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" w="7" h="7" width="7" height="7"/><rect x="14" y="3" w="7" h="7" width="7" height="7"/><rect x="14" y="14" w="7" h="7" width="7" height="7"/><rect x="3" y="14" w="7" h="7" width="7" height="7"/></svg>',
  users:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  package:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
  briefcase:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
  filetext:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>',
  filecheck:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><polyline points="9 15 11 17 15 13"/></svg>',
  banknote:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>',
  plus:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
  edit:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  trash:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
  arrow:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
  x:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  check:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  zap:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  dollar:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
  settings:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
  trend:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  clock:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  alert:'<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>',
  eye:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  mail:'<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
};

/* ── Helpers ───────────────────────────────────────────────── */
const genId  = ()=>Math.random().toString(36).substr(2,9);
const today  = ()=>new Date().toISOString().split('T')[0];
const cur    = v=>'R '+Number(v||0).toLocaleString('en-ZA',{minimumFractionDigits:2,maximumFractionDigits:2});
const sumLI  = (li=[])=>li.reduce((s,x)=>s+(Number(x.quantity)||0)*(Number(x.price)||0),0);
const esc    = s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const deep   = x=>JSON.parse(JSON.stringify(x));
const el     = id=>document.getElementById(id);

const badgeCls = s=>{
  const m={Paid:'b-green',Won:'b-green','In Progress':'b-blue',Pending:'b-amber',Sent:'b-amber',
    Unpaid:'b-red',Overdue:'b-red',Lost:'b-red',Lead:'b-gray',Proposal:'b-purple',
    Negotiating:'b-purple',Draft:'b-gray',Completed:'b-green',Cancelled:'b-red',
    Accepted:'b-green',Rejected:'b-red'};
  return m[s]||'b-gray';
};
const badge = s=>`<span class="badge ${badgeCls(s)}"><span class="bdot"></span>${esc(s)}</span>`;

/* ── State ─────────────────────────────────────────────────── */
const DB = {
  settings:{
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
  },
  clients:[
    {id:'c1',name:'Alice Mokoena',company:'Acme Corp',email:'alice@acme.co.za',phone:'011 123 4567'},
    {id:'c2',name:'Brian Nkosi',company:'Global Tech',email:'brian@globaltech.co.za',phone:'021 987 6543'},
  ],
  deals:[
    {id:'d1',client_id:'c1',title:'Website Redesign',value:18000,status:'Proposal'},
    {id:'d2',client_id:'c2',title:'Annual SEO Retainer',value:6000,status:'Won'},
    {id:'d3',client_id:'c1',title:'Social Media Package',value:4500,status:'Lead'},
  ],
  items:[
    {id:'it1',name:'+- 30 COMMERCIAL THERMOSTAT',description:'',default_price:370.0},
    {id:'it2',name:'1/3+ COMPRESSOR',description:'',default_price:2890.0},
    {id:'it3',name:'10 WATTS FAN MOTOR',description:'',default_price:835.0},
    {id:'it4',name:'16 WATTS FAN MOTOR',description:'',default_price:985.0},
    {id:'it5',name:'25 WATTS FAN MOTOR',description:'',default_price:1152.0},
    {id:'it6',name:'A/C CONSOLE UNITS MAJOR SERVICE',description:'Remove unit Strip the unit Clean fan blades Clean drain pans and pipes Check the thermostat Check fan motors and blades Check the heating and cooling Troubleshoot for any faults on units',default_price:350.0},
    {id:'it7',name:'A/C INSTALLATION',description:'Install the indoor unit. Install the Outdoor unit with brackets. Drill pipe openings on the wall. Run piping between indoor and outdoor units. Run interconnection cables and wire indoors and outdoors. Wire power supply to isolators. Vacuum piping and indoor unit. Top up refrigerant if necessary. COMMISSION UNIT.',default_price:1950.0},
    {id:'it8',name:'A/C MAJOR SERVICE',description:'A/C UNITS 36000BTU TO 60000BTU *Remove all filters, wash and dry them *Strip the evaporator coils *Clean coils with evaporator coil cleaner *Clean Evaporator covers *Clean louvers *Put filters back. *Check heating and cooling *Check refrigerant level pressures *Top up add refrigerant *Clean condenser panels. *Clean condenser coils with coil cleaner.',default_price:1850.0},
    {id:'it9',name:'A/C MIDWAL SPLIT MAJOR SERVICE',description:'9000BTU TO 24000BTU *Remove all filters, wash and dry them *Strip the evaporator coils *Clean coils with evaporator coil cleaner *Clean Evaporator covers *Clean louvers *Put filters back. *Check heating and cooling *Check refrigerant level pressures *Top up add refrigerant *Clean condenser panels. *Clean condenser coils with coil cleaner.',default_price:1250.0},
    {id:'it10',name:'A/C MIDWAL SPLIT MINOR SERVICE',description:'9000BTU TO 24000BTU *Remove all filters, wash and dry them *Strip the evaporator coils *Clean coils with evaporator coil cleaner *Clean Evaporator covers *Clean louvers *Put filters back. *Check heating and cooling *Check refrigerant level pressures *Top up add refrigerant *Clean condenser panels. *Clean condenser coils with coil cleaner.',default_price:850.0},
    {id:'it11',name:'A/C MIDWALL SPLIT MINOR SERVICE',description:'9000BTU TO 24000BTU Remove and wash filters. Clean Evaporator covers Clean loovers Check heating and cooling Check refrigerant level pressures Clean condenser panels.',default_price:850.0},
    {id:'it12',name:'A/C MINOR SERVICE',description:'A/C 36000BTU TO 60000BTU UNITS Remove and wash filters. Clean Evaporator covers Clean louvers Check heating and cooling Check refrigerant level pressures Clean condenser panels.',default_price:1150.0},
    {id:'it13',name:'AIR CURTAIN STRAPS REPLACEMENT',description:'',default_price:650.0},
    {id:'it14',name:'AIR CURTAINS',description:'*Strip unit *Remove fan barrels to clean *Clean the motor',default_price:350.0},
    {id:'it15',name:'AIR STRIP CURTAINS',description:'Remove and replace.',default_price:1250.0},
    {id:'it16',name:'AIRCON BRACKET',description:'',default_price:389.0},
    {id:'it17',name:'ASSISTANT - LABOUR',description:'',default_price:375.0},
    {id:'it18',name:'BILTONG DRIER FANS',description:'Strip and clean all the fans Clean all the grills Clean all fan cowling Check all connections Check heaters Check thermostat',default_price:280.0},
    {id:'it19',name:'BLAST CHILLERS MAJOR SERVICE',description:'INDOOR EVAPORATOR UNIT *Strip evaporator. *Clean coils. *Clean drip trays. *Clean the drain system. *Clean fans and blades. OUTDOOR CONDENSING UNIT *Clean condenser coils. *Check fan motors. *Check blades. *Check the compressor pumping efficiency. *Check all electrical connections and tighten them. *Check the HP LP pressure switches. *Check the power supply and amps. *Check refrigerant pressures. *Top-up refrigerant gas.',default_price:1650.0},
    {id:'it20',name:'BLAST FREEZER MINOR SERVICE',description:'INDOOR EVAPORATOR UNIT *Strip evaporator. *Clean coils. *Clean drip trays. *Clean the drain system. *Clean fans and blades. OUTDOOR CONDENSING UNIT *Clean condenser coils. *Check fan motors. *Check blades. *Check all electrical connections and tighten them. *Check the power supply and amps. *Check refrigerant pressures.',default_price:1150.0},
    {id:'it21',name:'CABLES',description:'',default_price:46.0},
    {id:'it22',name:'CALL OUT AND REPAIRS',description:'RESPOND TO CALL OUT Found unit',default_price:680.0},
    {id:'it23',name:'CALL-OUT FEE',description:'Troubleshooting and fault finding. No repairs done.',default_price:650.0},
    {id:'it24',name:'COMMERCIAL COMPRESSOR REPLACEMENT',description:'SUPPLY AND REPLACEMENT OF COMPRESSOR. *Remove the old compressor. *Flush system *Fit in a new compressor *Replace filter drier *Fill the refrigerant to check for leaks *Vacuum system *Refill refrigerant *Commission unit. * Service the unit',default_price:4980.0},
    {id:'it25',name:'COMMERCIAL FAN MOTOR REPLACEMENT',description:'',default_price:1650.0},
    {id:'it26',name:'COMMERCIAL FRIDGE MAJOR SERVICE',description:'Clean coils Clean drip trays Clean the drain system Clean fans and blades Clean condenser coils Check all electrical connections and tighten them. Check the power supply and amps. Check refrigerant pressures',default_price:1450.0},
    {id:'it27',name:'COMMERCIAL LASH AND STRIKE',description:'',default_price:1850.0},
    {id:'it28',name:'COMMERCIAL OVEN REPAIRS',description:'Troubleshooting and fault finding',default_price:0.0},
    {id:'it29',name:'COMMERCIAL REFRIGERATION INSTALLATION',description:'',default_price:7500.0},
    {id:'it30',name:'COMMISSIONING REFRIGERATION UNITS',description:'Check for refrigerant leaks Vacuum system. Wiring of all controls and components Lp Hp, timers calibration.',default_price:680.0},
    {id:'it31',name:'COMPRESSOR DAMAGE REPORT',description:'',default_price:0.0},
    {id:'it32',name:'COMPRESSOR MOTOR STATER OVERLOAD PROTECTOR',description:'',default_price:1845.0},
    {id:'it33',name:'COMPRESSOR REFURBISHMENT LABOUR',description:'REPAIRS & REPLACEMENT *Strip down the compressor *Identify the faulty components. *Removed them. *Send crankshaft to engineering. *Replaced valve palates *Replaced worn out conrods *Replaced all the gaskets. *Replaced piston and rings *Service and cleaned the oil pump. *Assemble back all components. *fill in new poe oil.',default_price:8650.0},
    {id:'it34',name:'COMPRESSOR REPLACEMENT AS PER QUOTATION',description:'1)Remove old compressor 2)flush system 3)fit in a new compressor 4)Replace filter drier 5)Fit in shradder valve by brazing them on 6)vacuum system 7)Refill refrigerant R134a. 8)Service unit.',default_price:2150.0},
    {id:'it35',name:'CONDENSING UNIT',description:'',default_price:0.0},
    {id:'it36',name:'CONDENSING UNIT INSTALLATION',description:'Installation of outdoor unit',default_price:1250.0},
    {id:'it37',name:'CONTACTOR',description:'',default_price:0.0},
    {id:'it38',name:'DEFROST HEATERS',description:'',default_price:0.0},
    {id:'it39',name:'DEFROST TIMER',description:'',default_price:1380.0},
    {id:'it40',name:'DIGITAL TEMPERATURE CONTROLLER',description:'',default_price:1695.0},
    {id:'it41',name:'DOMESTIC COMPRESSOR SUPPLY AND REPLACEMENT',description:'1)Remove the old compressor 2)flush system 3)fit in a new compressor 4)Replace the filter drier 5)Fit in shredder valve by brazing it on 6)vacuum system 7)Refill refrigerant R134a. 8)Service unit.',default_price:1850.0},
    {id:'it42',name:'DOMESTIC FRIDGE REGAS',description:'Replace filter drier Install shredder valve Flushing system Weld back all pipes Vacuum system Refill refrigerant',default_price:0.0},
    {id:'it43',name:'DOOR HINGES WALK-IN FRIDGE FREEZER',description:'Two door hinge',default_price:1263.0},
    {id:'it44',name:'DOOR SEALS GASKET',description:'',default_price:0.0},
    {id:'it45',name:'DRAIN PIPE',description:'',default_price:0.0},
    {id:'it46',name:'DRAIN PIPE INSTALLATION',description:'Drain installation for 5 meters and less An additional 45 Rands a meter for 5 meters and above',default_price:700.0},
    {id:'it47',name:'ELECTRICAL LABOUR',description:'ELECTRICAL REPAIRS',default_price:720.0},
    {id:'it48',name:'ELECTRICAL MOTOR REPAIRS',description:'Send in the motor for repairs',default_price:0.0},
    {id:'it49',name:'ELECTRICAL PC BOARD REPAIRS',description:'REPLACEMENT OF PC BOARD',default_price:720.0},
    {id:'it50',name:'ELECTRICAL SUPPLY AND REPAIR',description:'',default_price:0.0},
    {id:'it51',name:'EVAPORATIVE COOLER MAJOR SERVICE',description:'Remove all cooling pads Remove filters and wash them Strip the water pump and clean it Clean water reservoir Check water levels Check the drain valve. Clean water sensors',default_price:1850.0},
    {id:'it52',name:'EVAPORATOR COIL',description:'',default_price:0.0},
    {id:'it53',name:'EXPANSION VALVE',description:'',default_price:1260.0},
    {id:'it54',name:'FAN MOTOR REFURBISHMENT',description:'',default_price:0.0},
    {id:'it55',name:'FAULT FINDING AND TROUBLESHOOTING',description:'Test, check, and locket the problems',default_price:680.0},
    {id:'it56',name:'FILTERS DRIER',description:'',default_price:478.0},
    {id:'it57',name:'FISCHER NAILS',description:'BOX',default_price:492.0},
    {id:'it58',name:'FLUSHING AGENT',description:'',default_price:185.0},
    {id:'it59',name:'HEATER',description:'',default_price:0.0},
    {id:'it60',name:'ICE CREAM MACHINE MAJOR SERVICE',description:'COMMERCIAL UNIT Clean fans and blades Clean condenser coils Check fan motors Grease up all bearings Check the compressors pumping efficiency Check all electrical connections and tighten them. Check the power supply and amps. Check refrigerant pressures. Top up refrigerant',default_price:2150.0},
    {id:'it61',name:'ICE MAKING MACHINE MAINTANANCE',description:'COMMERCIAL UNIT Strip evaporator Clean the float valve and float switches Clean Evaporator coils Clean water reservoir trays Clean the drain system Clean fans and blades Clean condenser coils Check fan motors Check the compressor pumping efficiency Check all electrical connections and tighten them. Check the power supply and amps. Check refrigerant pressures. Top up refrigerant',default_price:1950.0},
    {id:'it62',name:'INDOOR EVAPORATOR INSTALLATION',description:'Install evaporator using 8mm treaded rodes,washers and nuts',default_price:1600.0},
    {id:'it63',name:'INSTALLATION',description:'',default_price:0.0},
    {id:'it64',name:'INSULATED PANELS INSTALLATION',description:'',default_price:680.0},
    {id:'it65',name:'INTERCONNECTION CABLES',description:'4 + E Cable',default_price:73.0},
    {id:'it66',name:'LABOUR',description:'',default_price:520.0},
    {id:'it67',name:'LABOUR MISCELLANEOUS',description:'',default_price:680.0},
    {id:'it68',name:'LABOUR PIPING',description:'Piping per meter length',default_price:35.0},
    {id:'it69',name:'LABOUR REFRIGERATION',description:'Piping, refrigerant leak repairs',default_price:620.0},
    {id:'it70',name:'LABOUR TRAYS',description:'Cable Trays instalation per metre',default_price:40.0},
    {id:'it71',name:'LABOUR, MAILAGE AND MISCELLANEOUS',description:'',default_price:650.0},
    {id:'it72',name:'LASH AND STRIKE',description:'',default_price:1850.0},
    {id:'it73',name:'LP HP SWITCH',description:'',default_price:0.0},
    {id:'it74',name:'MILAGE',description:'Traveling too and from site',default_price:12.5},
    {id:'it75',name:'MINI CONDENSATE PUMP',description:'SUPPLY and Replacement of condensate pump',default_price:2660.0},
    {id:'it76',name:'NITROGEN GAS',description:'',default_price:1430.0},
    {id:'it77',name:'PAINT',description:'',default_price:0.0},
    {id:'it78',name:'PANELS AND REFRIGERATION INSTALLATION',description:'Erect panels and secure them. Install door Install evaporator coil Install condensing unit. Install piping 3 meters and less. Evacuate system and refill refrigerant. Wire all components to supplied control Box. Commission unit.',default_price:0.0},
    {id:'it79',name:'PENCIL DRIER',description:'',default_price:65.0},
    {id:'it80',name:'POP REVERTS',description:'Box',default_price:485.0},
    {id:'it81',name:'POWER SUPPLY CABLE',description:'',default_price:65.0},
    {id:'it82',name:'PULLING OF COMMUNICATION CABLES',description:'Pull and secure communication cables for each unit.',default_price:0.0},
    {id:'it83',name:'PVC CLAMPS',description:'',default_price:0.0},
    {id:'it84',name:'PVC COUPLINGS',description:'',default_price:0.0},
    {id:'it85',name:'PVC ELBOWS',description:'',default_price:0.0},
    {id:'it86',name:'PVC GLUE',description:'',default_price:285.0},
    {id:'it87',name:'PVC T PIECE',description:'',default_price:0.0},
    {id:'it88',name:'RAW BOLTS',description:'',default_price:0.0},
    {id:'it89',name:'REFEERS MAJOR SERVICE',description:'Strip evaporator to defrost and remove ice Clean air grills Clean coils Clean drip trays Clean drain system Clean fans and blades Clean condenser coils Clean condenser fan Check fan motors direction Check fan blades Check fan motor bearing and movement Check compressor pumping efficiency Check all electrical connections and tighten them. Check power supply and amps. Check refrigerant pressures. Top up add refrigerant R134a',default_price:2650.0},
    {id:'it90',name:'REFEERS MINOR SERVICE',description:'INDOOR EVAPORATOR UNIT Clean drip trays Clean drain system Clean fans and blades OUTDOOR CONDENSING UNIT Clean condenser coils Check fan motors direction Check all electrical connections and tighten them. Check power supply and amps. Check refrigerant pressures. Top up add refrigerant R134a',default_price:1650.0},
    {id:'it91',name:'REFRIGERANT',description:'R404a',default_price:2350.0},
    {id:'it92',name:'REFRIGERANT GAS',description:'',default_price:0.0},
    {id:'it93',name:'REFRIGERANT R134A',description:'',default_price:215.0},
    {id:'it94',name:'Refrigerant R22',description:'',default_price:215.0},
    {id:'it95',name:'REFRIGERANT R404a',description:'',default_price:215.0},
    {id:'it96',name:'REFRIGERANT R410a',description:'',default_price:215.0},
    {id:'it97',name:'REFRIGERATION ELECTRICAL CONTROL BOX',description:'',default_price:6580.0},
    {id:'it98',name:'REFRIGERATION PIPES',description:'',default_price:0.0},
    {id:'it99',name:'REFRIGERATION REPAIRS',description:'',default_price:620.0},
    {id:'it100',name:'REFRIGERATION SERVICE',description:'',default_price:1950.0},
    {id:'it101',name:'REFURBISHED COMPRESSOR',description:'',default_price:0.0},
    {id:'it102',name:'REMOVE AND REINSTALL',description:'',default_price:0.0},
    {id:'it103',name:'REMOVE AND REPLACEMENT',description:'',default_price:0.0},
    {id:'it104',name:'REPAIRS',description:'',default_price:520.0},
    {id:'it105',name:'REPAIRS AS PER QUOTE',description:'',default_price:0.0},
    {id:'it106',name:'REPAIRS ROOM 11',description:'1) Strip Evaporator to clean blocked coils. 2) Regas system R410a',default_price:0.0},
    {id:'it107',name:'SERVER ROOM',description:'',default_price:0.0},
    {id:'it108',name:'SERVICE AND REPAIRS',description:'',default_price:0.0},
    {id:'it109',name:'Shredder valve',description:'',default_price:48.0},
    {id:'it110',name:'SILICONE',description:'',default_price:75.0},
    {id:'it111',name:'SOLENOID VALVES',description:'',default_price:1460.0},
    {id:'it112',name:'SPARE PARTS',description:'',default_price:0.0},
    {id:'it113',name:'SUPPLY A NEW COMPRESSOR',description:'',default_price:0.0},
    {id:'it114',name:'SUPPLY A/C UNIT',description:'',default_price:0.0},
    {id:'it115',name:'SUPPLY AND INSTALL A/C AS PER QUOTE',description:'*9000 BTU back-to-back full installation, with a five-meter pipe run allowance *Install indoor unit *Install the Outdoor unit with brackets. *Run piping between indoor and outdoor units. *Run interconnection cables and wire indoors and outdoors. *Wire power supply to isolators. *Vacuum piping and indoor unit. *Top up refrigerant if necessary. *COMMISSION UNIT.',default_price:1950.0},
    {id:'it116',name:'SUPPLY AND INSTALL FAN MOTOR',description:'',default_price:0.0},
    {id:'it117',name:'SUPPLY AND INSTALL REFRIGERATION EQUIPMENT',description:'Complete condensing unit Complete evaporator unit Piping Controls box with Wiring Drain system Heating system and install Dial thermometer',default_price:0.0},
    {id:'it118',name:'SUPPLY AND REPAIRS',description:'',default_price:0.0},
    {id:'it119',name:'SUPPLY CONTROL PC BOARD',description:'',default_price:2680.0},
    {id:'it120',name:'SUPPLY DUCT',description:'',default_price:0.0},
    {id:'it121',name:'SUPPLY FAN',description:'',default_price:0.0},
    {id:'it122',name:'SUPPLY MATERIALS',description:'',default_price:0.0},
    {id:'it123',name:'SUPPLY REFRIGERATION PIPES',description:'',default_price:0.0},
    {id:'it124',name:'SUPPLY REPLACEMENT SPARE PARTS',description:'',default_price:0.0},
    {id:'it125',name:'Suspending tray bracket',description:'Brackets to hang trays from concrete slab using treaded rods',default_price:75.0},
    {id:'it126',name:'TECHNICIAN - LABOUR',description:'',default_price:450.0},
    {id:'it127',name:'TRAVELING',description:'Distance, too, and from the site.',default_price:8.5},
    {id:'it128',name:'TREADED RODS',description:'8mm treaded rods',default_price:89.0},
    {id:'it129',name:'TRUNKING',description:'',default_price:226.0},
    {id:'it130',name:'UPRIGHT DISPLAY FRIDGE SERVICE',description:'',default_price:950.0},
    {id:'it131',name:'WALK-IN FRIDGE, FREEZER MAJOR SERVICE',description:'*Strip evaporator. *Clean coils. *Clean drip trays. *Clean the drain system. *Clean fans and blades. *Check thermostat. * Check the timer and set it where necessary. *Clean condenser coils. *Check fan motors. *Check blades. *Check the compressor pumping efficiency. *Check all electrical connections and tighten them. *Check the HP LP pressure switches. *Check the power supply and amps. *Check refrigerant pressures. *Top-up refrigerant gas.',default_price:2850.0},
    {id:'it132',name:'WALK-IN FRIDGE, FREEZERS MINOR SERVICE',description:'*Clean coils *Clean drip trays *Clean the drain system *Clean fans and blades *Clean condenser coils *Check all electrical connections and tighten them. *Check the power supply and amps. *Check refrigerant pressures *Top up refrigerant were necessary.',default_price:1650.0},
    {id:'it133',name:'WALK-IN FRIDGES, FREEZERS MINOR SERVICE',description:'Clean Evaporator coils Clean condenser coils Clean the drain pan and drain system. Top up refrigerant gas.',default_price:1950.0},
    {id:'it134',name:'WARRANTY',description:'A 12-month warranty is given to all the work done, provided the units are serviced periodically (quarterly) from the day of repairs. Each unit is R1350 per service. Without a service plan, it is difficult to offer a warranty.',default_price:0.0},
    {id:'it135',name:'WARRANTY ON WORK DONE',description:'A 3-month warranty is given to all the work done, provided the units are serviced periodically from the day of repairs. Without a service agreement or plan, it is difficult to offer a warranty.',default_price:0.0},
    {id:'it136',name:'WIRING',description:'Wiring per unit',default_price:630.0},
  ],
  payslips:[]
};

const API = {
  async fetchAll() {
    const { data: { user } } = await dbClient.auth.getUser();
    if(!user) return;
    try {
      // 1. Fetch user profile
      let { data: profile } = await dbClient.from('app_users').select('*').eq('id', user.id).single();
      
      if (!profile) {
        // Provision new company and admin user for first-time login
        const compId = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) { var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8); return v.toString(16); });
        
        await dbClient.from('companies').insert({ id: compId, name: 'Dawuelihle CRM' });
        const { data: newProf, error: pErr } = await dbClient.from('app_users').insert({
          id: user.id, 
          company_id: compId, 
          role: 'admin', 
          display_name: user.email.split('@')[0], 
          email: user.email
        }).select().single();
        
        if (pErr) console.error("Profile creation error:", pErr);
        profile = newProf || { id: user.id, company_id: compId, role: 'admin', display_name: user.email.split('@')[0] };
      }
      DB.currentUser = profile;

      const [sett, cli, itm, dea, quo, inv, jc, ps, teams, users] = await Promise.all([
        dbClient.from('settings').select('*').single(),
        dbClient.from('clients').select('*'),
        dbClient.from('items').select('*'),
        dbClient.from('deals').select('*'),
        dbClient.from('quotes').select('*'),
        dbClient.from('invoices').select('*'),
        dbClient.from('job_cards').select('*'),
        dbClient.from('payslips').select('*'),
        dbClient.from('teams').select('*'),
        dbClient.from('app_users').select('*')
      ]);
      
      if(sett.data) DB.settings = sett.data;
      else {
        const defSett = {...DB.settings, id: genId(), company_id: profile.company_id};
        await dbClient.from('settings').insert(defSett);
        DB.settings = defSett;
      }
      
      if(cli.data) DB.clients = cli.data;
      if(dea.data) DB.deals = dea.data;
      if(quo.data) DB.quotes = quo.data;
      if(inv.data) DB.invoices = inv.data;
      if(jc.data) DB.job_cards = jc.data;
      if(ps.data) DB.payslips = ps.data;
      if(teams.data) DB.teams = teams.data;
      if(users.data) DB.users = users.data;
      
      if(itm.data?.length === 0) {
        const itemsToSeed = DB.items.map(x=>({...x, company_id: profile.company_id}));
        await dbClient.from('items').insert(itemsToSeed);
      } else if (itm.data) {
        DB.items = itm.data;
      }
    } catch(err) {
      console.error(err);
      toast('Failed to load data from cloud', 'danger');
    }
  },
  async save(table, record) {
    record.company_id = DB.currentUser.company_id;
    const { error } = await dbClient.from(table).upsert(record);
    if(error) { toast(error.message, 'danger'); throw error; }
    
    if(table==='settings') DB.settings = record;
    else {
      const idx = DB[table].findIndex(x=>x.id===record.id);
      if(idx>-1) DB[table][idx] = record;
      else DB[table].push(record);
    }
  },
  async del(table, id) {
    const { error } = await dbClient.from(table).delete().eq('id', id);
    if(error) { toast(error.message, 'danger'); throw error; }
    DB[table] = DB[table].filter(x=>x.id!==id);
  }
};

const clientName = id=>{const c=DB.clients.find(x=>x.id===id);return c?(c.company||c.name):'—'};

/* ── Toast ─────────────────────────────────────────────────── */
function toast(msg,type='success'){
  const colors={success:['var(--green)','var(--greens)',ico.check],danger:['var(--red)','var(--reds)',ico.alert],info:['var(--blue)','var(--blues)',ico.zap]};
  const [clr,bg,ic]=colors[type]||colors.info;
  const t=document.createElement('div');
  t.className='toast';
  t.innerHTML=`<span style="color:${clr}">${ic}</span><span class="toast-msg">${esc(msg)}</span>`;
  t.style.borderLeft=`3px solid ${clr}`;
  el('toast-wrap').appendChild(t);
  setTimeout(()=>{t.style.animation='toastOut .25s var(--ease) forwards';setTimeout(()=>t.remove(),260)},2800);
}

/* ── Modal system ──────────────────────────────────────────── */
let _overlay=null;
function showModal(html,{lg=false}={}){
  closeModal();
  _overlay=document.createElement('div');
  _overlay.className='overlay';
  _overlay.innerHTML=`<div class="modal${lg?' modal-lg':''}">${html}</div>`;
  _overlay.addEventListener('mousedown',e=>{if(e.target===_overlay)closeModal();});
  document.body.appendChild(_overlay);
  const cl=_overlay.querySelector('.mod-close');
  if(cl)cl.addEventListener('click',closeModal);
}
function closeModal(){if(_overlay){_overlay.remove();_overlay=null;}}

/* ── Line Items Editor ─────────────────────────────────────── */
function renderLIEditor(containerId, items){
  const c=el(containerId);if(!c)return;
  const rows=c.querySelectorAll('.li-row');
  // clear then re-render
  const addBtn=c.querySelector('.li-add-btn');
  const oldRows=c.querySelectorAll('.li-row');
  oldRows.forEach(r=>r.remove());
  if(addBtn)addBtn.before(...buildLIRows(items,containerId));
}

function buildLIHTML(items){
  const opts=DB.items.map(it=>`<option value="${esc(it.id)}">${esc(it.name)} — ${cur(it.default_price)}</option>`).join('');
  return items.map(li=>`
    <div class="li-row" data-liid="${esc(li.id)}">
      <div>
        <div style="display:flex;gap:4px;margin-bottom:.3rem">
          <input class="fc li-search" placeholder="Search catalog..." style="flex:1"/>
          <select class="fc li-catalog" style="flex:2">
            <option value="">— Pick from catalog —</option>${opts}
          </select>
        </div>
        <input class="fc li-name" placeholder="Or type description…" value="${esc(li.name)}"/>
      </div>
      <input class="fc li-qty" type="number" min="1" value="${li.quantity}" placeholder="Qty"/>
      <input class="fc li-price" type="number" min="0" value="${li.price}" placeholder="Price"/>
      <button class="btn btn-danger btn-ico btn-sm li-del" title="Remove">${ico.x}</button>
    </div>`).join('');
}

function getLIFromContainer(containerId){
  const rows=el(containerId).querySelectorAll('.li-row');
  return Array.from(rows).map(row=>({
    id: row.dataset.liid,
    name: row.querySelector('.li-name').value,
    quantity: Number(row.querySelector('.li-qty').value)||1,
    price: Number(row.querySelector('.li-price').value)||0,
  }));
}

function initLIEditor(containerId){
  const c=el(containerId);if(!c)return;
  function rebindEvents(){
    c.querySelectorAll('.li-search').forEach(inp=>{
      if(inp.dataset.bound) return; inp.dataset.bound='1';
      inp.addEventListener('input',function(){
        const term = this.value.toLowerCase();
        const sel = this.nextElementSibling;
        Array.from(sel.options).forEach(opt=>{
          if(opt.value==='') return;
          opt.style.display = opt.text.toLowerCase().includes(term) ? '' : 'none';
        });
      });
    });
    c.querySelectorAll('.li-catalog').forEach(sel=>{
      if(sel.dataset.bound) return; sel.dataset.bound='1';
      sel.addEventListener('change',function(){
        const it=DB.items.find(x=>x.id===this.value);
        if(!it)return;
        const row=this.closest('.li-row');
        row.querySelector('.li-name').value=it.name;
        row.querySelector('.li-price').value=it.default_price;
        updateLITotal(containerId);
      });
    });
    c.querySelectorAll('.li-del').forEach(btn=>{
      btn.addEventListener('click',function(){
        this.closest('.li-row').remove();
        updateLITotal(containerId);
      });
    });
    c.querySelectorAll('.li-qty,.li-price').forEach(inp=>{
      inp.addEventListener('input',()=>updateLITotal(containerId));
    });
    c.querySelector('.li-add-btn').addEventListener('click',()=>{
      const newRow=document.createElement('div');
      const li={id:genId(),name:'',quantity:1,price:0};
      newRow.innerHTML=buildLIHTML([li]);
      const rowEl=newRow.querySelector('.li-row');
      c.querySelector('.li-add-btn').before(rowEl);
      rebindEvents();
      updateLITotal(containerId);
    });
  }
  rebindEvents();
  updateLITotal(containerId);
}

function updateLITotal(containerId){
  const c=el(containerId);if(!c)return;
  const items=getLIFromContainer(containerId);
  const totEl=c.querySelector('.tot-val');
  if(totEl)totEl.textContent=cur(sumLI(items));
}

function liEditorHTML(items){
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

/* ══════════════════════════════════════════════════════════════
   NAV
══════════════════════════════════════════════════════════════ */
const NAV=[
  {s:'Main',      items:[{id:'dashboard',l:'Dashboard',       ic:'dashboard'}]},
  {s:'Business',  items:[{id:'clients',  l:'Clients & Deals', ic:'users', roles:['admin','manager','sales']},{id:'catalog',l:'Item Catalog',ic:'package', roles:['admin','manager']}]},
  {s:'Operations',items:[{id:'job_cards',l:'Job Cards',       ic:'briefcase'},{id:'quotes',l:'Quotes',ic:'filetext', roles:['admin','manager','sales']},{id:'invoices',l:'Invoices',ic:'filecheck', roles:['admin','manager','sales']}]},
  {s:'Payroll',   items:[{id:'payslips', l:'Payslips',        ic:'banknote', roles:['admin']}]},
  {s:'System',    items:[{id:'team',     l:'Team & Users',    ic:'users', roles:['admin']},{id:'settings', l:'Settings',        ic:'settings', roles:['admin']}]},
];
const META={
  dashboard:{t:'Dashboard',s:'Overview of your business performance'},
  clients:  {t:'Clients & Deals',s:'Manage relationships and track your pipeline'},
  catalog:  {t:'Item Catalog',s:'Products and services for all documents'},
  job_cards:{t:'Job Cards',s:'Track work in progress and convert to quotes'},
  quotes:   {t:'Quotes',s:'Generate and send quotes to clients'},
  invoices: {t:'Invoices',s:'Bill clients and track payment status'},
  payslips: {t:'Employee Payslips',s:'Generate and manage internal staff payslips'},
  team:     {t:'Team & Users',s:'Manage your workspace members and teams'},
  settings: {t:'Settings',s:'Configure company details and app preferences'},
};
let currentView='dashboard';

function renderSidebar(){
  el('sidebar').innerHTML=`
    <div class="brand">
      <div style="width:40px;height:40px;margin-right:12px;flex-shrink:0;background:#fff;border-radius:8px;padding:2px;"><img src="logo.jpg" style="width:100%;height:100%;object-fit:contain;"/></div>
      <div><div class="brand-name">Dawuelihle</div><div class="brand-sub">HVAC & Refrigeration</div></div>
    </div>
    ${NAV.map(({s,items})=>{
      const allowed = items.filter(i => !i.roles || i.roles.includes(DB.currentUser?.role));
      if(!allowed.length) return '';
      return `
      <div class="nav-sec">${s}</div>
      ${allowed.map(({id,l,ic})=>`
        <div class="nav-item${currentView===id?' active':''}" data-view="${id}">
          ${ico[ic]}<span>${l}</span>
        </div>`).join('')}
      `
    }).join('')}
    
    <div class="nav-sec" style="margin-top:auto">Account</div>
    <div class="nav-item text-red" id="btn-logout" style="color:var(--red)">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
      <span>Sign Out</span>
    </div>
    `;
  el('sidebar').querySelectorAll('.nav-item[data-view]').forEach(item=>{
    item.addEventListener('click',()=>navigate(item.dataset.view));
  });
  // Bind logout
  if(el('btn-logout')) el('btn-logout').onclick = () => dbClient.auth.signOut();
}

/* ── Mobile Sidebar Toggle ─────────────────────────────────── */
function toggleSidebar(forceClose) {
  const sidebar = el('sidebar');
  const backdrop = el('sidebar-backdrop');
  const isOpen = sidebar.classList.contains('open');
  if (forceClose || isOpen) {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
  } else {
    sidebar.classList.add('open');
    backdrop.classList.add('active');
  }
}

// Wire up hamburger + backdrop once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = el('hamburger-btn');
  const backdrop = el('sidebar-backdrop');
  if (hamburger) hamburger.addEventListener('click', () => toggleSidebar());
  if (backdrop) backdrop.addEventListener('click', () => toggleSidebar(true));
});

function navigate(view){
  currentView=view;
  toggleSidebar(true); // auto-close mobile sidebar on navigation
  renderSidebar();
  const m=META[view]||META.dashboard;
  el('page-title').textContent=m.t;
  el('page-sub').textContent=m.s;
  const views={dashboard:renderDashboard,clients:renderClients,catalog:renderCatalog,
    job_cards:()=>renderWorkflow('job_cards'),quotes:()=>renderWorkflow('quotes'),
    invoices:()=>renderWorkflow('invoices'),payslips:renderPayslips,team:renderTeam,settings:renderSettings};
  (views[view]||renderDashboard)();
}

/* ══════════════════════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════════════════════ */
function renderDashboard(){
  const revenue=DB.invoices.filter(i=>i.status==='Paid').reduce((s,i)=>s+sumLI(i.line_items),0);
  const unpaidAmt=DB.invoices.filter(i=>i.status!=='Paid').reduce((s,i)=>s+sumLI(i.line_items),0);
  const actDeals=DB.deals.filter(d=>!['Won','Lost'].includes(d.status)).length;
  const pQuotes=DB.quotes.filter(q=>['Pending','Sent','Draft'].includes(q.status)).length;

  el('content').innerHTML=`<div class="ani">
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Total Revenue</span><div class="stat-ico" style="background:var(--greens)">${ico.dollar.replace('stroke="currentColor"','stroke="var(--green)"')}</div></div>
      <div class="stat-val" style="color:var(--green)">${cur(revenue)}</div>
      <div class="stat-chg text-green">From paid invoices</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Active Deals</span><div class="stat-ico" style="background:var(--blues)">${ico.trend.replace('stroke="currentColor"','stroke="var(--blue)"')}</div></div>
      <div class="stat-val" style="color:var(--blue)">${actDeals}</div>
      <div class="stat-chg text-blue">${DB.deals.filter(d=>d.status==='Won').length} won total</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Pending Quotes</span><div class="stat-ico" style="background:var(--ambers)">${ico.filetext.replace('stroke="currentColor"','stroke="var(--amber)"')}</div></div>
      <div class="stat-val" style="color:var(--amber)">${pQuotes}</div>
      <div class="stat-chg text-amber">${DB.quotes.length} quotes total</div>
    </div>
    <div class="stat-card">
      <div class="stat-hdr"><span class="stat-lbl">Unpaid Invoices</span><div class="stat-ico" style="background:var(--reds)">${ico.clock.replace('stroke="currentColor"','stroke="var(--red)"')}</div></div>
      <div class="stat-val" style="color:var(--red)">${cur(unpaidAmt)}</div>
      <div class="stat-chg text-red">${DB.invoices.filter(i=>i.status!=='Paid').length} outstanding</div>
    </div>
  </div>
  <div class="row">
    <div class="card" style="flex:2">
      <div class="card-hdr"><div><div class="card-title">Recent Activity</div><div class="card-sub">Latest updates across your workspace</div></div></div>
      <div class="act-item"><div class="act-dot" style="background:var(--blue)"></div><div><div class="act-txt"><b>Quote Q-001</b> generated for Acme Corp</div><div class="act-time">2 hours ago</div></div></div>
      <div class="act-item"><div class="act-dot" style="background:var(--green)"></div><div><div class="act-txt"><b>Invoice INV-001</b> marked as Paid by Global Tech</div><div class="act-time">5 hours ago</div></div></div>
      <div class="act-item"><div class="act-dot" style="background:var(--amber)"></div><div><div class="act-txt"><b>Job Card J-001</b> status updated to In Progress</div><div class="act-time">Yesterday</div></div></div>
      <div class="act-item"><div class="act-dot" style="background:var(--purple)"></div><div><div class="act-txt"><b>Brian Nkosi</b> added as new client</div><div class="act-time">2 days ago</div></div></div>
    </div>
    <div class="card" style="flex:1">
      <div class="card-hdr"><div class="card-title">Quick Actions</div></div>
      <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--blue)" data-view="clients">${ico.plus} New Client</button>
      <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--amber)" data-view="job_cards">${ico.plus} New Job Card</button>
      <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--purple)" data-view="quotes">${ico.plus} Create Quote</button>
      <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--green)" data-view="invoices">${ico.plus} Create Invoice</button>
      <button class="btn btn-secondary btn-full" style="border-left:3px solid var(--red)" data-view="payslips">${ico.plus} Add Payslip</button>
    </div>
  </div>
  </div>`;
  el('content').querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.view)));
}

/* ══════════════════════════════════════════════════════════════
   CLIENTS & DEALS
══════════════════════════════════════════════════════════════ */
const STAGES=['Lead','Proposal','Negotiating','Won','Lost'];

function renderClients(){
  const clientsHtml=DB.clients.length
    ? DB.clients.map(c=>`<tr>
        <td class="td-name">${esc(c.name)}</td>
        <td class="text-sec">${esc(c.company||'—')}</td>
        <td class="text-sec text-sm">${esc(c.email||'—')}</td>
        <td class="text-sec text-sm">${esc(c.phone||'—')}</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-client="${c.id}" title="Edit">${ico.edit}</button>
          <button class="btn btn-danger btn-ico btn-sm" data-del-client="${c.id}" title="Delete">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="5" class="empty-td">No clients yet.</td></tr>`;

  const pipeHtml=STAGES.map(stage=>{
    const ds=DB.deals.filter(d=>d.status===stage);
    return `<div class="pipe-col">
      <div class="pipe-hdr"><span class="pipe-lbl">${esc(stage)}</span><span class="pipe-cnt">${ds.length}</span></div>
      ${ds.length?ds.map(d=>`<div class="deal-card" data-edit-deal="${d.id}">
        <div class="deal-title">${esc(d.title)}</div>
        <div class="deal-client">${esc(clientName(d.client_id))}</div>
        <div class="deal-footer">
          <span class="deal-value">${cur(d.value)}</span>
          <button class="btn btn-danger btn-ico btn-sm" data-del-deal="${d.id}" title="Delete">${ico.trash}</button>
        </div>
      </div>`).join('') : `<div class="pipe-empty">Empty</div>`}
    </div>`;
  }).join('');

  el('content').innerHTML=`<div class="ani">
  <div class="vh mb4"><h2>Clients</h2><button class="btn btn-primary" id="btn-add-client">${ico.plus} Add Client</button></div>
  <div class="card mb4">
    <div class="tbl-wrap"><table>
      <thead><tr><th>Name</th><th>Company</th><th>Email</th><th>Phone</th><th class="td-r">Actions</th></tr></thead>
      <tbody>${clientsHtml}</tbody>
    </table></div>
  </div>
  <div class="vh mb3"><h2>Deal Pipeline</h2><button class="btn btn-primary" id="btn-add-deal">${ico.plus} Add Deal</button></div>
  <div class="pipeline">${pipeHtml}</div>
  </div>`;

  el('btn-add-client').onclick=()=>openClientModal();
  el('btn-add-deal').onclick=()=>openDealModal();
  document.querySelectorAll('[data-edit-client]').forEach(b=>b.onclick=()=>openClientModal(DB.clients.find(x=>x.id===b.dataset.editClient)));
  document.querySelectorAll('[data-del-client]').forEach(b=>b.onclick=async e=>{e.stopPropagation();await API.del('clients',b.dataset.delClient);toast('Client removed','danger');renderClients();});
  document.querySelectorAll('[data-edit-deal]').forEach(b=>b.addEventListener('click',function(e){if(e.target.closest('[data-del-deal]'))return;openDealModal(DB.deals.find(x=>x.id===b.dataset.editDeal));}));
  document.querySelectorAll('[data-del-deal]').forEach(b=>b.onclick=async e=>{e.stopPropagation();await API.del('deals',b.dataset.delDeal);toast('Deal removed','danger');renderClients();});
}

function openClientModal(client=null){
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${client?'Edit Client':'New Client'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fr">
        <div class="fg"><label class="lbl">Full Name *</label><input class="fc" id="c-name" value="${esc(client?.name)}" placeholder="Jane Doe"/></div>
        <div class="fg"><label class="lbl">Company</label><input class="fc" id="c-company" value="${esc(client?.company)}" placeholder="Acme Ltd"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Email</label><input class="fc" id="c-email" type="email" value="${esc(client?.email)}" placeholder="jane@company.com"/></div>
        <div class="fg"><label class="lbl">Phone</label><input class="fc" id="c-phone" value="${esc(client?.phone)}" placeholder="011 000 0000"/></div>
      </div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Client</button>
    </div>`);
  el('m-cancel').onclick=closeModal;
  el('m-save').onclick=async()=>{
    const name=el('c-name').value.trim();if(!name)return;
    const rec={id: client ? client.id : genId(),name,company:el('c-company').value,email:el('c-email').value,phone:el('c-phone').value};
    await API.save('clients', rec);
    toast(client?'Client updated':'Client added');
    closeModal();renderClients();
  };
}

function openDealModal(deal=null){
  const clientOpts=DB.clients.map(c=>`<option value="${c.id}"${deal?.client_id===c.id?' selected':''}>${esc(c.name)}</option>`).join('');
  const stageOpts=STAGES.map(s=>`<option${deal?.status===s?' selected':''}>${s}</option>`).join('');
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${deal?'Edit Deal':'New Deal'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Deal Title *</label><input class="fc" id="d-title" value="${esc(deal?.title)}" placeholder="e.g. Website Redesign"/></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Client *</label><select class="fc" id="d-client"><option value="">Select…</option>${clientOpts}</select></div>
        <div class="fg"><label class="lbl">Value (R)</label><input class="fc" id="d-value" type="number" value="${deal?.value||''}" placeholder="0.00"/></div>
      </div>
      <div class="fg"><label class="lbl">Stage</label><select class="fc" id="d-stage">${stageOpts}</select></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Deal</button>
    </div>`);
  el('m-cancel').onclick=closeModal;
  el('m-save').onclick=async()=>{
    const title=el('d-title').value.trim(),client_id=el('d-client').value;
    if(!title||!client_id)return;
    const rec={id: deal ? deal.id : genId(),title,client_id,value:Number(el('d-value').value)||0,status:el('d-stage').value};
    await API.save('deals', rec);
    toast(deal?'Deal updated':'Deal added');
    closeModal();renderClients();
  };
}

/* ══════════════════════════════════════════════════════════════
   ITEM CATALOG
══════════════════════════════════════════════════════════════ */
function renderCatalog(){
  const rows=DB.items.length
    ? DB.items.map(it=>`<tr>
        <td class="td-name">${esc(it.name)}</td>
        <td class="text-sec text-sm">${esc(it.description||'—')}</td>
        <td class="text-green fw7">${cur(it.default_price)}</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-item="${it.id}">${ico.edit}</button>
          <button class="btn btn-danger btn-ico btn-sm" data-del-item="${it.id}">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="4" class="empty-td">No items yet.</td></tr>`;

  el('content').innerHTML=`<div class="ani">
  <div class="vh"><h2>Product & Service Catalog</h2><button class="btn btn-primary" id="btn-add-item">${ico.plus} Add Item</button></div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Name</th><th>Description</th><th>Default Price</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-item').onclick=()=>openItemModal();
  document.querySelectorAll('[data-edit-item]').forEach(b=>b.onclick=()=>openItemModal(DB.items.find(x=>x.id===b.dataset.editItem)));
  document.querySelectorAll('[data-del-item]').forEach(b=>b.onclick=async ()=>{await API.del('items',b.dataset.delItem);toast('Item removed','danger');renderCatalog();});
}

function openItemModal(item=null){
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${item?'Edit Item':'New Catalog Item'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Item Name *</label><input class="fc" id="it-name" value="${esc(item?.name)}" placeholder="e.g. Web Development"/></div>
      <div class="fg"><label class="lbl">Description</label><input class="fc" id="it-desc" value="${esc(item?.description)}" placeholder="Short description"/></div>
      <div class="fg"><label class="lbl">Default Price (R)</label><input class="fc" id="it-price" type="number" value="${item?.default_price||''}" placeholder="0.00"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Item</button>
    </div>`);
  el('m-cancel').onclick=closeModal;
  el('m-save').onclick=async()=>{
    const name=el('it-name').value.trim();if(!name)return;
    const rec={id: item ? item.id : genId(),name,description:el('it-desc').value,default_price:Number(el('it-price').value)||0};
    await API.save('items', rec);
    toast(item?'Item updated':'Item added to catalog');
    closeModal();renderCatalog();
  };
}

/* ══════════════════════════════════════════════════════════════
   WORKFLOW (Job Cards / Quotes / Invoices)
══════════════════════════════════════════════════════════════ */
const WF_CFG={
  job_cards:{
    label:'Job Card',plural:'Job Cards',key:'job_cards',
    statuses:['Draft','In Progress','Completed','Cancelled'],
    extraFields:(r)=>{
      const tOpts = [{id:'',name:'Unassigned'}, ...(DB.teams||[])].map(t=>`<option value="${t.id}"${r?.team_id===t.id?' selected':''}>${esc(t.name)}</option>`).join('');
      const uOpts = [{id:'',display_name:'Unassigned'}, ...(DB.users?.filter(u=>u.role==='technician')||[])].map(u=>`<option value="${u.id}"${r?.assigned_to===u.id?' selected':''}>${esc(u.display_name)}</option>`).join('');
      return `
      <div class="fr">
        <div class="fg"><label class="lbl">Status</label>
          <select class="fc" id="wf-status">${['Draft','In Progress','Completed','Cancelled'].map(s=>`<option${r?.status===s?' selected':''}>${s}</option>`).join('')}</select>
        </div>
        <div class="fg"><label class="lbl">Assign Team</label><select class="fc" id="wf-team">${tOpts}</select></div>
        <div class="fg"><label class="lbl">Assign Tech</label><select class="fc" id="wf-user">${uOpts}</select></div>
      </div>`
    },
    cvtLabel:'Convert → Quote',
    cvt:async(r)=>{
      await API.save('quotes', {id:genId(),client_id:r.client_id,title:r.title,status:'Draft',created_at:today(),valid_until:'',line_items:deep(r.line_items)});
      toast('Job Card converted to Quote!','info');navigate('quotes');
    },
  },
  quotes:{
    label:'Quote',plural:'Quotes',key:'quotes',
    statuses:['Draft','Pending','Sent','Accepted','Rejected'],
    extraFields:(r)=>`
      <div class="fr">
        <div class="fg"><label class="lbl">Valid Until</label><input class="fc" id="wf-valid" type="date" value="${esc(r?.valid_until)}"/></div>
        <div class="fg"><label class="lbl">Status</label>
          <select class="fc" id="wf-status">${['Draft','Pending','Sent','Accepted','Rejected'].map(s=>`<option${r?.status===s?' selected':''}>${s}</option>`).join('')}</select>
        </div>
      </div>`,
    cvtLabel:'Convert → Invoice',
    cvt:async(r)=>{
      await API.save('invoices', {id:genId(),quote_id:r.id,client_id:r.client_id,title:r.title,status:'Unpaid',created_at:today(),due_date:'',line_items:deep(r.line_items)});
      toast('Quote converted to Invoice!','info');navigate('invoices');
    },
  },
  invoices:{
    label:'Invoice',plural:'Invoices',key:'invoices',
    statuses:['Unpaid','Partial','Paid','Overdue'],
    extraFields:(r)=>`
      <div class="fr">
        <div class="fg"><label class="lbl">Due Date</label><input class="fc" id="wf-due" type="date" value="${esc(r?.due_date)}"/></div>
        <div class="fg"><label class="lbl">Status</label>
          <select class="fc" id="wf-status">${['Unpaid','Partial','Paid','Overdue'].map(s=>`<option${r?.status===s?' selected':''}>${s}</option>`).join('')}</select>
        </div>
      </div>`,
    cvtLabel:null,cvt:null,
  },
};

function renderWorkflow(type){
  const cfg=WF_CFG[type];
  let data=DB[cfg.key]||[];
  if(type==='job_cards' && DB.currentUser?.role==='technician'){
    data = data.filter(r => r.assigned_to === DB.currentUser.id || (DB.currentUser.team_id && r.team_id === DB.currentUser.team_id));
  }
  const rows=data.length
    ? data.map(r=>`<tr>
        <td class="td-name">${esc(r.title)}</td>
        <td class="text-sec">${esc(clientName(r.client_id))}</td>
        <td class="text-xs text-muted">${esc(r.created_at||'—')}</td>
        <td class="fw7">${cur(sumLI(r.line_items))}</td>
        <td>${badge(r.status)}</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-preview-wf="${r.id}" title="Preview / PDF">${ico.eye}</button>
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-wf="${r.id}" title="Edit">${ico.edit}</button>
          ${cfg.cvt?`<button class="btn btn-success btn-sm" data-cvt-wf="${r.id}" title="${cfg.cvtLabel}">${ico.arrow} ${esc(cfg.cvtLabel)}</button>`:''}
          <button class="btn btn-danger btn-ico btn-sm" data-del-wf="${r.id}" title="Delete">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="6" class="empty-td">No ${cfg.plural.toLowerCase()} yet.</td></tr>`;

  el('content').innerHTML=`<div class="ani">
  <div class="vh"><h2>${cfg.plural}</h2><button class="btn btn-primary" id="btn-add-wf">${ico.plus} New ${cfg.label}</button></div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Title</th><th>Client</th><th>Date</th><th>Total</th><th>Status</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-wf').onclick=()=>openWFModal(type);
  document.querySelectorAll('[data-preview-wf]').forEach(b=>b.onclick=()=>{const r=data.find(x=>x.id===b.dataset.previewWf);if(r)openDocPreview(type,r);});
  document.querySelectorAll('[data-edit-wf]').forEach(b=>b.onclick=()=>openWFModal(type,data.find(x=>x.id===b.dataset.editWf)));
  document.querySelectorAll('[data-cvt-wf]').forEach(b=>b.onclick=()=>{const r=data.find(x=>x.id===b.dataset.cvtWf);if(r)cfg.cvt(r);});
  document.querySelectorAll('[data-del-wf]').forEach(b=>b.onclick=async ()=>{await API.del(cfg.key,b.dataset.delWf);toast(`${cfg.label} deleted`,'danger');renderWorkflow(type);});
}

function openWFModal(type,record=null){
  const cfg=WF_CFG[type];
  const li=record?deep(record.line_items):[{id:genId(),name:'',quantity:1,price:0}];
  const clientOpts=DB.clients.map(c=>`<option value="${c.id}"${record?.client_id===c.id?' selected':''}>${esc(c.name)} — ${esc(c.company||'')}</option>`).join('');
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${record?`Edit ${cfg.label}`:`New ${cfg.label}`}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Title *</label><input class="fc" id="wf-title" value="${esc(record?.title)}" placeholder="${cfg.label} for Acme Corp"/></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Client *</label><select class="fc" id="wf-client"><option value="">Select client…</option>${clientOpts}</select></div>
        <div class="fg"><label class="lbl">Date</label><input class="fc" id="wf-date" type="date" value="${esc(record?.created_at||today())}"/></div>
      </div>
      ${cfg.extraFields(record)}
      <div class="divider"></div>
      ${liEditorHTML(li)}
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save ${cfg.label}</button>
    </div>`,{lg:true});
  el('m-cancel').onclick=closeModal;
  initLIEditor('li-editor');
  el('m-save').onclick=async()=>{
    const title=el('wf-title').value.trim(),client_id=el('wf-client').value;
    if(!title||!client_id)return;
    const rec={
      id: record ? record.id : genId(),
      title,client_id,
      created_at:el('wf-date')?.value||today(),
      status:el('wf-status')?.value||cfg.statuses[0],
      valid_until:el('wf-valid')?.value||undefined,
      due_date:el('wf-due')?.value||undefined,
      team_id:el('wf-team')?.value||undefined,
      assigned_to:el('wf-user')?.value||undefined,
      line_items:getLIFromContainer('li-editor'),
    };
    await API.save(cfg.key, rec);
    toast(record?`${cfg.label} updated`:`${cfg.label} created`);
    closeModal();renderWorkflow(type);
  };
}

/* ══════════════════════════════════════════════════════════════
   PAYSLIPS
══════════════════════════════════════════════════════════════ */
function renderPayslips(){
  const rows=DB.payslips.length
    ? DB.payslips.map(ps=>`<tr>
        <td><span class="td-name">${esc(ps.employee_name)}</span><div class="td-sub">${esc(ps.employee_id||'')}</div></td>
        <td class="text-sec text-sm">${esc(ps.position||'—')}</td>
        <td class="text-xs text-muted">${esc(ps.period_start)} → ${esc(ps.period_end)}</td>
        <td class="text-sm">${cur(ps.gross_salary)}</td>
        <td class="text-red text-sm">-${cur(ps.deductions)}</td>
        <td class="text-green fw7">${cur(ps.net_salary)}</td>
        <td>${badge(ps.status)}</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-preview-ps="${ps.id}" title="Preview / PDF">${ico.eye}</button>
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-ps="${ps.id}" title="Edit">${ico.edit}</button>
          ${ps.status!=='Paid'?`<button class="btn btn-success btn-sm" data-paid-ps="${ps.id}">${ico.check} Mark Paid</button>`:''}
          <button class="btn btn-danger btn-ico btn-sm" data-del-ps="${ps.id}" title="Delete">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="8" class="empty-td">No payslips generated yet.</td></tr>`;

  el('content').innerHTML=`<div class="ani">
  <div class="vh"><h2>Employee Payslips</h2><button class="btn btn-primary" id="btn-add-ps">${ico.plus} Generate Payslip</button></div>
  <div class="card"><div class="tbl-wrap"><table>
    <thead><tr><th>Employee</th><th>Position</th><th>Period</th><th>Gross</th><th>Deductions</th><th>Net Pay</th><th>Status</th><th class="td-r">Actions</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div></div>
  </div>`;

  el('btn-add-ps').onclick=()=>openPayslipModal();
  document.querySelectorAll('[data-preview-ps]').forEach(b=>b.onclick=()=>{const ps=DB.payslips.find(x=>x.id===b.dataset.previewPs);if(ps)openPayslipPreview(ps);});
  document.querySelectorAll('[data-edit-ps]').forEach(b=>b.onclick=()=>openPayslipModal(DB.payslips.find(x=>x.id===b.dataset.editPs)));
  document.querySelectorAll('[data-paid-ps]').forEach(b=>b.onclick=async ()=>{const ps=DB.payslips.find(x=>x.id===b.dataset.paidPs);if(ps){ps.status='Paid';await API.save('payslips',ps);toast('Marked as Paid');renderPayslips();}});
  document.querySelectorAll('[data-del-ps]').forEach(b=>b.onclick=async ()=>{await API.del('payslips',b.dataset.delPs);toast('Payslip deleted','danger');renderPayslips();});
}

function openPayslipModal(ps=null){
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${ps?'Edit Payslip':'Generate Payslip'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fr">
        <div class="fg"><label class="lbl">Employee Name *</label><input class="fc" id="ps-name" value="${esc(ps?.employee_name)}" placeholder="Jane Smith"/></div>
        <div class="fg"><label class="lbl">Employee ID</label><input class="fc" id="ps-id" value="${esc(ps?.employee_id)}" placeholder="EMP001"/></div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Position</label><input class="fc" id="ps-pos" value="${esc(ps?.position)}" placeholder="Lead Designer"/></div>
        <div class="fg"><label class="lbl">Status</label>
          <select class="fc" id="ps-status">
            <option${ps?.status==='Draft'?' selected':''}>Draft</option>
            <option${ps?.status==='Pending'?' selected':''}>Pending</option>
            <option${ps?.status==='Paid'?' selected':''}>Paid</option>
          </select>
        </div>
      </div>
      <div class="fr">
        <div class="fg"><label class="lbl">Period Start</label><input class="fc" id="ps-start" type="date" value="${esc(ps?.period_start||today())}"/></div>
        <div class="fg"><label class="lbl">Period End</label><input class="fc" id="ps-end" type="date" value="${esc(ps?.period_end||today())}"/></div>
      </div>
      <div class="divider"></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Hours Worked</label><input class="fc" id="ps-hours" type="number" value="${ps?.hours_worked||''}" placeholder="e.g. 160"/></div>
        <div class="fg"><label class="lbl">Hourly Rate (R)</label><input class="fc" id="ps-rate-val" type="number" value="${ps?.hourly_rate||''}" placeholder="e.g. 150"/></div>
      </div>
      <div class="fg"><label class="lbl">Gross Salary (R) *</label><input class="fc" id="ps-gross" type="number" value="${ps?.gross_salary||''}" placeholder="Calculated from hours, or type manually"/></div>
      
      <div class="divider"></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Tax (PAYE) (R)</label><input class="fc" id="ps-tax" type="number" value="${ps?.tax_amount||''}" placeholder="0.00"/></div>
        <div class="fg"><label class="lbl">UIF (R)</label><input class="fc" id="ps-uif" type="number" value="${ps?.uif_amount||''}" placeholder="Auto-calculated at 1%"/></div>
      </div>
      <div class="fg"><label class="lbl">Total Deductions (R)</label><input class="fc" id="ps-ded" type="number" value="${ps?.deductions||''}" readonly style="background:#f8fafc"/></div>

      <div class="ps-grid" id="ps-calc">
        <div class="ps-field" style="border-color:var(--greenb)"><div class="ps-lbl">Net Pay</div><div class="ps-val text-green" id="ps-net">${cur((ps?.net_salary)||0)}</div></div>
        <div class="ps-field"><div class="ps-lbl">Deduction Rate</div><div class="ps-val" id="ps-rate">${ps?((ps.deductions/Math.max(ps.gross_salary,1))*100).toFixed(1):'0.0'}%</div></div>
      </div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Payslip</button>
    </div>`);
  el('m-cancel').onclick=closeModal;
  function updateCalc(e){
    if (e?.target?.id === 'ps-hours' || e?.target?.id === 'ps-rate-val') {
       const hrs = Number(el('ps-hours').value)||0;
       const rt = Number(el('ps-rate-val').value)||0;
       if (hrs && rt) el('ps-gross').value = (hrs * rt).toFixed(2);
    }
    const g=Number(el('ps-gross').value)||0;
    if (e?.target?.id === 'ps-gross' || e?.target?.id === 'ps-hours' || e?.target?.id === 'ps-rate-val') {
       el('ps-uif').value = (g * 0.01).toFixed(2);
    }
    const tax=Number(el('ps-tax').value)||0, uif=Number(el('ps-uif').value)||0;
    const d = tax + uif;
    el('ps-ded').value = d.toFixed(2);
    el('ps-net').textContent=cur(g-d);
    el('ps-rate').textContent=((d/Math.max(g,1))*100).toFixed(1)+'%';
  }
  ['ps-hours','ps-rate-val','ps-gross','ps-tax','ps-uif'].forEach(id=>{
    el(id).addEventListener('input', updateCalc);
  });

  el('m-save').onclick=async()=>{
    const name=el('ps-name').value.trim();if(!name)return;
    const g=Number(el('ps-gross').value)||0,d=Number(el('ps-ded').value)||0;
    const rec={
      id: ps ? ps.id : genId(),
      employee_name:name, employee_id:el('ps-id').value, position:el('ps-pos').value, status:el('ps-status').value,
      period_start:el('ps-start').value, period_end:el('ps-end').value,
      hours_worked:Number(el('ps-hours').value)||0, hourly_rate:Number(el('ps-rate-val').value)||0,
      tax_amount:Number(el('ps-tax').value)||0, uif_amount:Number(el('ps-uif').value)||0,
      gross_salary:g, deductions:d, net_salary:g-d
    };
    await API.save('payslips', rec);
    toast(ps?'Payslip updated':'Payslip created');
    closeModal();renderPayslips();
  };
}

/* ══════════════════════════════════════════════════════════════
   TEAM & USERS
══════════════════════════════════════════════════════════════ */
function renderTeam(){
  const tRows=DB.teams?.length
    ? DB.teams.map(t=>`<tr>
        <td class="td-name">${esc(t.name)}</td>
        <td class="text-sec text-sm">${esc(t.description||'—')}</td>
        <td class="text-sm">${DB.users?.filter(u=>u.team_id===t.id).length||0} members</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-team="${t.id}">${ico.edit}</button>
          <button class="btn btn-danger btn-ico btn-sm" data-del-team="${t.id}">${ico.trash}</button>
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="4" class="empty-td">No teams created.</td></tr>`;

  const uRows=DB.users?.length
    ? DB.users.map(u=>`<tr>
        <td><span class="td-name">${esc(u.display_name)}</span><div class="td-sub">${esc(u.email)}</div></td>
        <td>${badge(u.role)}</td>
        <td class="text-sec text-sm">${esc(DB.teams?.find(t=>t.id===u.team_id)?.name||'Unassigned')}</td>
        <td class="td-r"><div class="td-act">
          <button class="btn btn-secondary btn-ico btn-sm" data-edit-user="${u.id}">${ico.edit}</button>
          ${u.id!==DB.currentUser.id?`<button class="btn btn-danger btn-ico btn-sm" data-del-user="${u.id}">${ico.trash}</button>`:''}
        </div></td>
      </tr>`).join('')
    : `<tr><td colspan="4" class="empty-td">No users found.</td></tr>`;

  el('content').innerHTML=`<div class="ani">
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
        <thead><tr><th>User</th><th>Role</th><th>Team</th><th class="td-r">Actions</th></tr></thead>
        <tbody>${uRows}</tbody>
      </table></div>
    </div>
  </div>
  </div>`;

  el('btn-invite-user').onclick = () => {
    const inviteLink = window.location.href.split('?')[0] + '?invite=true';
    navigator.clipboard.writeText(inviteLink);
    toast('Invite link copied to clipboard!');
  };

  el('btn-add-team').onclick=()=>openTeamModal();
  document.querySelectorAll('[data-edit-team]').forEach(b=>b.onclick=()=>openTeamModal(DB.teams.find(x=>x.id===b.dataset.editTeam)));
  document.querySelectorAll('[data-del-team]').forEach(b=>b.onclick=async ()=>{await API.del('teams',b.dataset.delTeam);toast('Team removed','danger');renderTeam();});
  
  document.querySelectorAll('[data-edit-user]').forEach(b=>b.onclick=()=>openUserModal(DB.users.find(x=>x.id===b.dataset.editUser)));
  document.querySelectorAll('[data-del-user]').forEach(b=>b.onclick=async ()=>{await API.del('app_users',b.dataset.delUser);toast('User removed','danger');renderTeam();});
}

function openTeamModal(t=null){
  showModal(`
    <div class="mod-hdr"><span class="mod-title">${t?'Edit Team':'New Team'}</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Team Name *</label><input class="fc" id="t-name" value="${esc(t?.name)}" placeholder="e.g. HVAC Installers"/></div>
      <div class="fg"><label class="lbl">Description</label><input class="fc" id="t-desc" value="${esc(t?.description)}" placeholder="Optional"/></div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save Team</button>
    </div>`);
  el('m-cancel').onclick=closeModal;
  el('m-save').onclick=async()=>{
    const name=el('t-name').value.trim();if(!name)return;
    const rec={id: t ? t.id : undefined, name, description:el('t-desc').value};
    // Let API auto-assign gen_random_uuid if no id by skipping id, but our API layer expects an id.
    // However uuid cannot be genId(). Let's fetch Supabase to generate it, or let Supabase default it if absent.
    if(!rec.id) delete rec.id; 
    await API.save('teams', rec);
    // Since API.save doesn't return the record if we omit ID, we need to refresh data
    await API.fetchAll();
    toast(t?'Team updated':'Team created');
    closeModal();renderTeam();
  };
}

function openUserModal(u){
  const tOpts = [{id:'',name:'None (Unassigned)'}, ...(DB.teams||[])].map(t=>`<option value="${t.id}"${u.team_id===t.id?' selected':''}>${esc(t.name)}</option>`).join('');
  const rOpts = ['admin','manager','sales','technician'].map(r=>`<option value="${r}"${u.role===r?' selected':''}>${r.toUpperCase()}</option>`).join('');
  
  showModal(`
    <div class="mod-hdr"><span class="mod-title">Edit User Role & Team</span><button class="mod-close">${ico.x}</button></div>
    <div class="mod-body">
      <div class="fg"><label class="lbl">Display Name</label><input class="fc" id="u-name" value="${esc(u.display_name)}"/></div>
      <div class="fr">
        <div class="fg"><label class="lbl">Role</label><select class="fc" id="u-role">${rOpts}</select></div>
        <div class="fg"><label class="lbl">Team</label><select class="fc" id="u-team">${tOpts}</select></div>
      </div>
    </div>
    <div class="mod-foot">
      <button class="btn btn-secondary" id="m-cancel">Cancel</button>
      <button class="btn btn-primary" id="m-save">Save User</button>
    </div>`);
  el('m-cancel').onclick=closeModal;
  el('m-save').onclick=async()=>{
    const rec={id: u.id, display_name: el('u-name').value.trim(), role: el('u-role').value, team_id: el('u-team').value||null};
    await API.save('app_users', rec);
    // Update local current user if editing self
    if(u.id === DB.currentUser.id) DB.currentUser = {...DB.currentUser, ...rec};
    toast('User updated');
    closeModal();
    renderSidebar(); // refresh nav in case role changed
    renderTeam();
  };
}

/* ══════════════════════════════════════════════════════════════
   SETTINGS
══════════════════════════════════════════════════════════════ */
function renderSettings(){
  const s = DB.settings;
  el('content').innerHTML=`<div class="ani">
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
      <div class="fg" style="display:flex;align-items:center;gap:12px;">
        <input type="checkbox" id="set-vat" style="width:18px;height:18px;" ${s.enableVat?'checked':''}/>
        <label class="lbl" for="set-vat" style="margin:0;">Enable 15% VAT calculation on Quotes and Invoices</label>
      </div>

      <div style="margin-top:32px;display:flex;justify-content:flex-end;">
        <button class="btn btn-primary" id="btn-save-settings">Save Settings</button>
      </div>
    </div>
  </div>
  </div>`;
  el('btn-save-settings').onclick=async()=>{
    const rec = {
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
      enableVat: el('set-vat').checked
    };
    await API.save('settings', rec);
    toast('Settings saved successfully!');
    renderSidebar();
  };
}

/* ══════════════════════════════════════════════════════════════
   DOCUMENT PREVIEW & PDF
══════════════════════════════════════════════════════════════ */

const DOC_LABELS = {
  job_cards: {title:'JOB CARD', prefix:'JC', color:'#4f7cff'},
  quotes:    {title:'QUOTATION', prefix:'QT', color:'#f59e0b'},
  invoices:  {title:'TAX INVOICE', prefix:'INV', color:'#10b981'},
};

function shortId(id){ return id.substr(0,6).toUpperCase(); }

function docPrintCSS(){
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

/* ── Document preview router ───────────────────────────────── */
function openDocPreview(type, record){
  if(type==='quotes')    return previewQuote(record);
  if(type==='job_cards') return previewJobCard(record);
  previewInvoice(record);
}

/* shared toolbar HTML */
function toolbar(title, mailtoLink){
  return `<div class="toolbar">
    <span class="toolbar-title">${title}</span>
    <div class="toolbar-btns">
      <button class="tbtn tbtn-green" onclick="window.print()">&#128438; Print / Save PDF</button>
      <a class="tbtn tbtn-secondary" href="${mailtoLink}">&#9993; Send via Email</a>
      <button class="tbtn tbtn-secondary" onclick="window.close()">&#10005; Close</button>
    </div>
  </div>`;
}
function openWin(html, w=920, h=760){ const win=window.open('','_blank',`width=${w},height=${h}`); win.document.write(html); win.document.close(); }

/* ── QUOTATION ─────────────────────────────────────────────── */
function previewQuote(r){
  const client = DB.clients.find(c=>c.id===r.client_id)||{};
  const sub    = sumLI(r.line_items);
  const vat    = DB.settings.enableVat ? (sub*0.15) : 0;
  const total  = sub+vat;
  const qNum   = 'QT-'+shortId(r.id);
  const mailto = `mailto:${encodeURIComponent(client.email||'')}?subject=${encodeURIComponent('Quotation '+qNum+' from '+DB.settings.name)}&body=${encodeURIComponent('Dear '+( client.name||'Client')+',\n\nPlease find our quotation '+qNum+' attached for your consideration.\n\nTotal: '+cur(total)+'\nValid until: '+(r.valid_until||'—')+'\n\nTo accept, please sign and return this quotation.\n\nKind regards,\n'+DB.settings.name+'\n'+DB.settings.phone+'\n'+DB.settings.email)}`;

  const rows = r.line_items.map((li,i)=>`<tr>
    <td>${i+1}</td><td>${esc(li.name)}</td>
    <td class="tc">${li.quantity||1}</td>
    <td class="tr">${cur(li.price||0)}</td>
    <td class="tr">${cur((li.quantity||1)*(li.price||0))}</td>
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

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>Quotation ${qNum}</title><style>${css}</style></head><body>
  ${toolbar('QUOTATION — '+qNum, mailto)}
  <div class="q-wrap">
    <div class="q-head">
      <div style="display:flex;gap:16px;align-items:center;">
        <img src="logo.jpg" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
        <div>
          <div class="q-co-name">${esc(DB.settings.name)}</div>
          <div class="q-co-sub">${esc(DB.settings.tagline)}</div>
          <div class="q-co-contact">${esc(DB.settings.address)}<br/>${esc(DB.settings.phone)} &bull; ${esc(DB.settings.email)}<br/>VAT No: ${esc(DB.settings.vatNo)} &bull; Reg: ${esc(DB.settings.regNo)}</div>
        </div>
      </div>
      <div class="q-badge">
        <div class="q-type">QUOTATION</div>
        <div class="q-num">${qNum}</div>
        <div class="q-date">Date: ${esc(r.created_at||today())}</div>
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
        <div class="q-pname">${esc(client.company||client.name||'—')}</div>
        <div class="q-pdet">${esc(client.name||'')}<br/>${esc(client.email||'')}${client.phone?'<br/>'+esc(client.phone):''}</div>
      </div>
    </div>
    <div class="q-meta">
      <div class="q-mi"><label>Quote No.</label><span>${qNum}</span></div>
      <div class="q-mi"><label>Issue Date</label><span>${esc(r.created_at||today())}</span></div>
      <div class="q-mi"><label>Valid Until</label><span>${esc(r.valid_until||'—')}</span></div>
      <div class="q-mi"><label>Status</label><span>${esc(r.status||'Draft')}</span></div>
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
  openWin(html);
}

/* ── JOB CARD ──────────────────────────────────────────────── */
function previewJobCard(r){
  const client = DB.clients.find(c=>c.id===r.client_id)||{};
  const jNum   = 'JC-'+shortId(r.id);
  const total  = sumLI(r.line_items);
  const mailto = `mailto:${encodeURIComponent(client.email||'')}?subject=${encodeURIComponent('Job Card '+jNum+' — '+DB.settings.name)}&body=${encodeURIComponent('Dear '+(client.name||'Client')+',\n\nPlease find Job Card '+jNum+' attached.\nStatus: '+r.status+'\n\nKind regards,\n'+DB.settings.name)}`;

  const statusColor = {Draft:'#6b7280','In Progress':'#3b82f6',Completed:'#10b981',Cancelled:'#ef4444'}[r.status]||'#6b7280';

  const taskRows = r.line_items.map((li,i)=>`<tr>
    <td>${i+1}</td>
    <td>${esc(li.name)}</td>
    <td class="tc">${li.quantity||1}</td>
    <td class="tc">&#9744;</td>
    <td class="tr">${cur((li.quantity||1)*(li.price||0))}</td>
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

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>Job Card ${jNum}</title><style>${css}</style></head><body>
  ${toolbar('JOB CARD — '+jNum, mailto)}
  <div class="jc-wrap">
    <div class="jc-head">
      <div style="display:flex;gap:16px;align-items:center;">
        <img src="logo.jpg" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
        <div>
          <div class="jc-co-name">${esc(DB.settings.name)}</div>
          <div class="jc-co-sub">${esc(DB.settings.tagline)}</div>
          <div class="jc-co-contact">${esc(DB.settings.address)}<br/>${esc(DB.settings.phone)} &bull; ${esc(DB.settings.email)}</div>
        </div>
      </div>
      <div class="jc-badge">
        <div class="jc-type">JOB CARD</div>
        <div class="jc-num">${jNum}</div>
        <div class="jc-date">Issued: ${esc(r.created_at||today())}</div>
      </div>
    </div>
    <div class="jc-status-bar">
      <span class="jc-status-label">Current Status:</span>
      <span class="jc-status-pill">${esc(r.status||'Draft')}</span>
    </div>
    <div class="jc-parties">
      <div>
        <div class="jc-pl">Assigned By</div>
        <div class="jc-pname">${esc(DB.settings.name)}</div>
        <div class="jc-pdet">${esc(DB.settings.email)}<br/>${esc(DB.settings.phone)}</div>
      </div>
      <div>
        <div class="jc-pl">Client</div>
        <div class="jc-pname">${esc(client.company||client.name||'—')}</div>
        <div class="jc-pdet">${esc(client.name||'')}<br/>${esc(client.email||'')}${client.phone?'<br/>'+esc(client.phone):''}</div>
      </div>
    </div>
    <div class="jc-meta">
      <div class="jc-mi"><label>Job Card No.</label><span>${jNum}</span></div>
      <div class="jc-mi"><label>Date Issued</label><span>${esc(r.created_at||today())}</span></div>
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
      <div class="jc-sig-grid">
        <div class="jc-sig-box">Technician / Operator Signature</div>
        <div class="jc-sig-box">Client Signature &amp; Date</div>
        <div class="jc-sig-box">Supervisor Approval</div>
      </div>
    </div>
    <div class="jc-foot">
      <span>${esc(DB.settings.name)} &bull; ${esc(DB.settings.address)}</span>
      <span>Printed: ${today()} &bull; ${jNum}</span>
    </div>
  </div></body></html>`;
  openWin(html);
}

/* ── TAX INVOICE ───────────────────────────────────────────── */
function previewInvoice(r){
  const client = DB.clients.find(c=>c.id===r.client_id)||{};
  const sub    = sumLI(r.line_items);
  const vat    = DB.settings.enableVat ? (sub*0.15) : 0;
  const total  = sub+vat;
  const iNum   = 'INV-'+shortId(r.id);
  const statusColor = {Paid:'#10b981',Unpaid:'#ef4444',Overdue:'#ef4444',Partial:'#f59e0b'}[r.status]||'#6b7280';
  const mailto = `mailto:${encodeURIComponent(client.email||'')}?subject=${encodeURIComponent('Tax Invoice '+iNum+' from '+DB.settings.name)}&body=${encodeURIComponent('Dear '+(client.name||'Client')+',\n\nPlease find Tax Invoice '+iNum+' attached.\nAmount Due: '+cur(total)+'\nDue Date: '+(r.due_date||'—')+'\n\nKind regards,\n'+DB.settings.name+'\n'+DB.settings.phone+'\n'+DB.settings.email)}`;

  const rows = r.line_items.map((li,i)=>`<tr>
    <td>${i+1}</td><td>${esc(li.name)}</td>
    <td class="tc">${li.quantity||1}</td>
    <td class="tr">${cur(li.price||0)}</td>
    <td class="tr">${cur((li.quantity||1)*(li.price||0))}</td>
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

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"/><title>Tax Invoice ${iNum}</title><style>${css}</style></head><body>
  ${toolbar('TAX INVOICE — '+iNum, mailto)}
  <div class="inv-wrap">
    <div class="inv-head">
      <div style="display:flex;gap:16px;align-items:center;">
        <img src="logo.jpg" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
        <div>
          <div class="inv-co-name">${esc(DB.settings.name)}</div>
          <div class="inv-co-sub">${esc(DB.settings.tagline)}</div>
          <div class="inv-co-contact">${esc(DB.settings.address)}<br/>${esc(DB.settings.phone)} &bull; ${esc(DB.settings.email)}<br/>VAT No: ${esc(DB.settings.vatNo)} &bull; Reg: ${esc(DB.settings.regNo)}</div>
        </div>
      </div>
      <div class="inv-badge">
        <div class="inv-type">TAX INVOICE</div>
        <div class="inv-num">${iNum}</div>
        <div class="inv-date">Date: ${esc(r.created_at||today())}</div>
      </div>
    </div>
    <div class="inv-status">
      <span style="font-size:11px;color:#5a6a8a;">Payment Status:</span>
      <span class="inv-spill">${esc(r.status||'Unpaid')}</span>
    </div>
    <div class="inv-parties">
      <div>
        <div class="inv-pl">From (Supplier)</div>
        <div class="inv-pname">${esc(DB.settings.name)}</div>
        <div class="inv-pdet">VAT No: ${esc(DB.settings.vatNo)}<br/>${esc(DB.settings.email)}<br/>${esc(DB.settings.phone)}</div>
      </div>
      <div>
        <div class="inv-pl">Bill To (Client)</div>
        <div class="inv-pname">${esc(client.company||client.name||'—')}</div>
        <div class="inv-pdet">${esc(client.name||'')}<br/>${esc(client.email||'')}${client.phone?'<br/>'+esc(client.phone):''}</div>
      </div>
    </div>
    <div class="inv-meta">
      <div class="inv-mi"><label>Invoice No.</label><span>${iNum}</span></div>
      <div class="inv-mi"><label>Issue Date</label><span>${esc(r.created_at||today())}</span></div>
      <div class="inv-mi"><label>Due Date</label><span>${esc(r.due_date||'—')}</span></div>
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
  openWin(html);
}

function openPayslipPreview(ps){
  const net = ps.net_salary || (ps.gross_salary - ps.deductions);
  const emailSubject = encodeURIComponent(`Payslip ${ps.period_start} – ${ps.period_end} | ${DB.settings.name}`);
  const emailBody = encodeURIComponent(`Dear ${ps.employee_name},\n\nPlease find your payslip for the period ${ps.period_start} to ${ps.period_end}.\n\nNet Pay: ${cur(net)}\n\nKind regards,\n${DB.settings.name}`);
  const mailtoLink = `mailto:?subject=${emailSubject}&body=${emailBody}`;

  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"/><title>Payslip — ${esc(ps.employee_name)}</title><style>${docPrintCSS()}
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
      <span class="toolbar-title">PAYSLIP — ${esc(ps.employee_name)}</span>
      <div class="toolbar-btns">
        <button class="tbtn tbtn-green" onclick="window.print()">&#128438; Print / Save PDF</button>
        <a class="tbtn tbtn-secondary" href="${mailtoLink}">&#9993; Send via Email</a>
        <button class="tbtn tbtn-secondary" onclick="window.close()">&#10005; Close</button>
      </div>
    </div>
    <div class="ps-page">
      <div class="ps-head">
        <div style="display:flex;gap:16px;align-items:center;">
          <img src="logo.jpg" style="width:80px;height:80px;object-fit:contain;border-radius:8px;background:#fff;padding:4px;"/>
          <div><div class="ps-co-name">${esc(DB.settings.name)}</div><div class="ps-co-sub">${esc(DB.settings.tagline)}</div></div>
        </div>
        <div class="ps-doc-label"><div class="label">PAYSLIP</div><div class="period">${esc(ps.period_start)} to ${esc(ps.period_end)}</div></div>
      </div>
      <div class="ps-emp-section">
        <div class="ps-emp-box">
          <div class="box-label">Employee</div>
          <div class="box-name">${esc(ps.employee_name)}</div>
          <div class="box-detail">ID: ${esc(ps.employee_id||'—')}<br/>Position: ${esc(ps.position||'—')}</div>
        </div>
        <div class="ps-emp-box">
          <div class="box-label">Pay Period</div>
          <div class="box-name">${esc(ps.period_start)} – ${esc(ps.period_end)}</div>
          <div class="box-detail">Employer: ${esc(DB.settings.name)}<br/>Status: <strong>${esc(ps.status)}</strong></div>
        </div>
      </div>
      <div class="ps-earnings">
        <div class="ps-section-title">Earnings</div>
        <table class="ps-tbl">
          ${ps.hours_worked ? `<tr><td>Basic Wage (${ps.hours_worked} hrs @ ${cur(ps.hourly_rate||0)}/hr)</td><td>${cur(ps.gross_salary)}</td></tr>` : `<tr><td>Basic Salary</td><td>${cur(ps.gross_salary)}</td></tr>`}
          <tr style="font-weight:700"><td>Gross Earnings</td><td>${cur(ps.gross_salary)}</td></tr>
        </table>
        <div style="height:16px"></div>
        <div class="ps-section-title">Deductions</div>
        <table class="ps-tbl">
          ${ps.tax_amount ? `<tr><td>Tax (PAYE)</td><td style="color:#ef4444">- ${cur(ps.tax_amount)}</td></tr>` : ''}
          ${ps.uif_amount ? `<tr><td>UIF</td><td style="color:#ef4444">- ${cur(ps.uif_amount)}</td></tr>` : ''}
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

  const w = window.open('','_blank','width=820,height=700');
  w.document.write(html);
  w.document.close();
}

/* ══════════════════════════════════════════════════════════════
   BOOT & AUTHENTICATION
══════════════════════════════════════════════════════════════ */
const supabaseUrl = 'https://jnflkhnddtdqgsfobmmz.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpuZmxraG5kZHRkcWdzZm9ibW16Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc1MDMxMDMsImV4cCI6MjEwMzA3OTEwM30.I6ZgmpGOi09Xc_NzMMogUxZf0LHiTSI6__GmolXbTTQ';
const dbClient = window.supabase.createClient(supabaseUrl, supabaseKey);

function showAuthError(msg, isSuccess=false) {
  const errEl = isSuccess ? el('auth-success') : el('auth-error');
  const otherEl = isSuccess ? el('auth-error') : el('auth-success');
  if(otherEl) otherEl.style.display = 'none';
  if(errEl) {
    errEl.textContent = msg;
    errEl.style.display = 'block';
  }
}
function clearAuthErrors() {
  if(el('auth-error')) el('auth-error').style.display='none';
  if(el('auth-success')) el('auth-success').style.display='none';
}
function toggleAuthLoading(btnId, isLoading) {
  const btn = el(btnId);
  if(!btn) return;
  if(isLoading) {
    btn.dataset.original = btn.innerHTML;
    btn.innerHTML = 'Loading...';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  } else {
    btn.innerHTML = btn.dataset.original;
    btn.disabled = false;
    btn.style.opacity = '1';
  }
}
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateAuth(email, pass, isSignup=false) {
  if(!email || !emailRegex.test(email)) return 'Please enter a valid email address.';
  if(!pass) return 'Please enter a password.';
  if(isSignup) {
    if(pass.length < 8) return 'Password must be at least 8 characters long.';
    if(!/[A-Z]/.test(pass)) return 'Password must contain at least one uppercase letter.';
    if(!/[0-9]/.test(pass)) return 'Password must contain at least one number.';
  }
  return null;
}

// Reveal signup button if invite link
if(new URLSearchParams(window.location.search).has('invite')) {
  el('btn-signup').style.display = 'flex';
}

if(el('auth-forgot-link')) el('auth-forgot-link').onclick = (e) => {
  e.preventDefault(); clearAuthErrors();
  el('auth-view-login').style.display='none';
  el('auth-view-forgot').style.display='block';
};
if(el('btn-back-login')) el('btn-back-login').onclick = () => {
  clearAuthErrors();
  el('auth-view-forgot').style.display='none';
  el('auth-view-login').style.display='block';
};

if(el('btn-login')) el('btn-login').onclick = async () => {
  clearAuthErrors();
  const email=el('auth-email').value, pass=el('auth-pass').value;
  const vErr = validateAuth(email, pass);
  if(vErr){ showAuthError(vErr); return; }
  
  toggleAuthLoading('btn-login', true);
  const { error } = await dbClient.auth.signInWithPassword({ email, password: pass });
  toggleAuthLoading('btn-login', false);
  if (error) showAuthError(error.message);
};

if(el('btn-signup')) el('btn-signup').onclick = async () => {
  clearAuthErrors();
  const email=el('auth-email').value, pass=el('auth-pass').value;
  const vErr = validateAuth(email, pass, true);
  if(vErr){ showAuthError(vErr); return; }
  
  toggleAuthLoading('btn-signup', true);
  const { error } = await dbClient.auth.signUp({ email, password: pass });
  toggleAuthLoading('btn-signup', false);
  if (error) showAuthError(error.message);
  else showAuthError('Check your email for the confirmation link!', true);
};

if(el('btn-send-reset')) el('btn-send-reset').onclick = async () => {
  clearAuthErrors();
  const email = el('auth-forgot-email').value;
  if(!email || !emailRegex.test(email)) { showAuthError('Please enter a valid email address.'); return; }
  
  toggleAuthLoading('btn-send-reset', true);
  const { error } = await dbClient.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.href
  });
  toggleAuthLoading('btn-send-reset', false);
  if (error) showAuthError(error.message);
  else showAuthError('Password reset link sent! Please check your email.', true);
};

if(el('btn-update-pass')) el('btn-update-pass').onclick = async () => {
  clearAuthErrors();
  const pass = el('auth-update-pass').value;
  if(pass.length < 8) { showAuthError('Password must be at least 8 characters long.'); return; }
  
  toggleAuthLoading('btn-update-pass', true);
  const { error } = await dbClient.auth.updateUser({ password: pass });
  toggleAuthLoading('btn-update-pass', false);
  
  if (error) showAuthError(error.message);
  else {
    showAuthError('Password updated successfully! Redirecting...', true);
    setTimeout(()=>window.location.reload(), 1500);
  }
};

dbClient.auth.onAuthStateChange(async (event, session) => {
  if (event === 'PASSWORD_RECOVERY') {
    el('auth-view-login').style.display='none';
    el('auth-view-forgot').style.display='none';
    el('auth-view-update').style.display='block';
    return;
  }
  if (event === 'SIGNED_IN' || event === 'INITIAL_SESSION') {
    if (session) {
      await API.fetchAll();
      el('auth-portal').style.display = 'none';
      el('app').style.display = 'flex';
      renderSidebar();
      renderDashboard();
      
      // Logout binding is now handled inside renderSidebar()
    } else {
      el('auth-portal').style.display = 'flex';
      el('app').style.display = 'none';
    }
  } else if (event === 'SIGNED_OUT') {
    el('auth-portal').style.display = 'flex';
    el('app').style.display = 'none';
  }
});
