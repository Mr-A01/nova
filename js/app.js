'use strict';
/* ============ ICONS ============ */
var ICONS={
'layout-dashboard':'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
'bot':'<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 8V5"/><circle cx="12" cy="3.5" r="1"/><path d="M9 13v1.5M15 13v1.5"/><path d="M3 12.5v2M21 12.5v2"/>',
'list-checks':'<path d="M10 6h11M10 12h11M10 18h11"/><path d="m3 6 1.5 1.5L7 5"/><path d="m3 12 1.5 1.5L7 11"/><path d="m3 18 1.5 1.5L7 17"/>',
'workflow':'<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h6a3 3 0 0 1 3 3v6"/>',
'activity':'<path d="M22 12h-3l-3 8-6-16-3 8H2"/>',
'bar-chart-3':'<path d="M3 3v18h18"/><path d="M8 17v-6M13 17V7M18 17v-3"/>',
'users':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8"/><path d="M17.5 14.4a6.5 6.5 0 0 1 4 5.6"/>',
'blocks':'<rect x="14" y="3" width="7" height="7" rx="1.5"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5"/>',
'book-open':'<path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z"/>',
'settings':'<path d="M20 7h-9M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
'search':'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
'bell':'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
'circle-help':'<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4"/><path d="M12 17.5h.01"/>',
'menu':'<path d="M4 6h16M4 12h16M4 18h16"/>',
'x':'<path d="M18 6 6 18M6 6l12 12"/>',
'plus':'<path d="M12 5v14M5 12h14"/>',
'play':'<path d="m6 4 14 8-14 8z"/>',
'pause':'<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
'pencil':'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
'eye':'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
'copy':'<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
'download':'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
'trash-2':'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/>',
'more-horizontal':'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
'chevron-down':'<path d="m6 9 6 6 6-6"/>',
'chevron-up':'<path d="m18 15-6-6-6 6"/>',
'chevrons-up-down':'<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
'arrow-left':'<path d="M19 12H5M12 19l-7-7 7-7"/>',
'arrow-right':'<path d="M5 12h14M12 5l7 7-7 7"/>',
'arrow-up-right':'<path d="M7 17 17 7M8 7h9v9"/>',
'arrow-down-right':'<path d="m7 7 10 10M17 8v9H8"/>',
'clock':'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
'check':'<path d="M20 6 9 17l-5-5"/>',
'circle-check':'<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/>',
'circle-alert':'<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/>',
'info':'<circle cx="12" cy="12" r="9"/><path d="M12 16v-5M12 8h.01"/>',
'zap':'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
'calendar':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
'rotate-cw':'<path d="M21 8a9 9 0 1 0 .4 4"/><path d="M21 3v5h-5"/>',
'key-round':'<circle cx="7.5" cy="16.5" r="4.5"/><path d="m11 13 8.5-8.5M21 8l-3-3M17.5 11.5 15 9"/>',
'log-out':'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
'crown':'<path d="M3 7l4.5 4L12 4l4.5 7L21 7l-2 12H5Z"/>',
'user-minus':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M17 11h6"/>',
'user-plus':'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M20 8v6M17 11h6"/>',
'send':'<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
'unlink':'<circle cx="12" cy="12" r="9"/><path d="m5.5 5.5 13 13"/>',
'archive':'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>',
'history':'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/>',
'message-circle':'<path d="M21 12a8.5 8.5 0 0 1-8.5 8.5c-1.6 0-3.1-.4-4.4-1.2L3 21l1.7-5.1A8.5 8.5 0 1 1 21 12Z"/>',
'message-square':'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
'keyboard':'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
'shield-check':'<path d="M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z"/><path d="m9 11.5 2 2 4-4.5"/>',
'credit-card':'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
'code':'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
'building-2':'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"/><path d="M2 22h20"/><path d="M10 6h1M13 6h1M10 10h1M13 10h1M10 14h1M13 14h1"/>',
'gauge':'<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
'file-text':'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13h6M9 17h6"/>',
'hard-drive':'<path d="M22 12H2"/><path d="M5.5 5h13l3.5 7v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5z"/><path d="M6 16h.01M10 16h.01"/>',
'git-branch':'<path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
'cloud':'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
'hash':'<path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/>',
'contact':'<rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="9" cy="11" r="2.5"/><path d="M5 18a4 4 0 0 1 8 0"/><path d="M16 9h3M16 13h3"/>',
'square-kanban':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 7v7M12 7v4M16 7v9"/>',
'target':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
'life-buoy':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5"/>',
'receipt':'<path d="M4 2v20l2-1.5L8 22l2-1.5L12 22l2-1.5L16 22l2-1.5 2 1.5V2l-2 1.5L16 2l-2 1.5L12 2l-2 1.5L8 2 6 3.5Z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
'scale':'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
'rss':'<path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.5"/>',
'pen-line':'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4Z"/>',
'inbox':'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13l3.5 7v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5z"/>',
'database':'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
'sparkles':'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z"/>',
'layout-grid':'<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/>',
'rows':'<rect x="3" y="4" width="18" height="4.5" rx="1.2"/><rect x="3" y="10" width="18" height="4.5" rx="1.2"/><rect x="3" y="16" width="18" height="4.5" rx="1.2"/>'
};
function ic(n,s,cls){s=s||16;return '<svg class="ic'+(cls?' '+cls:'')+'" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[n]||ICONS.info)+'</svg>';}
/* ============ HELPERS ============ */
function $(s){return document.querySelector(s);}
function $$(s){return Array.prototype.slice.call(document.querySelectorAll(s));}
var timers=[];
function later(fn,ms){var t=setTimeout(fn,ms);timers.push(t);return t;}
function clearTimers(){timers.forEach(function(t){clearTimeout(t);clearInterval(t);});timers=[];}
function fmtD(d){return d.toLocaleDateString('en-US',{month:'short',day:'numeric'});}
function nowHM(){var d=new Date();return (d.getHours()<10?'0':'')+d.getHours()+':'+(d.getMinutes()<10?'0':'')+d.getMinutes();}
var _seed=7;function rnd(){_seed=(_seed*1103515245+12345)%2147483648;return _seed/2147483648;}
/* ============ DATA ============ */
var HUES={indigo:['#EEF0FE','#4338CA'],sky:['#E8F2FB','#0B6BA8'],emerald:['#E7F6EE','#0E7A4E'],amber:['#FBF3E4','#A16207'],rose:['#FDECEF','#BE123C'],violet:['#F1EDFE','#6D28D9'],teal:['#E5F5F3','#0F766E'],slate:['#EEF0F3','#475569']};
var AGENTS=[
 {id:'a1',name:'Research Analyst',icon:'search',hue:'indigo',status:'running',model:'Claude Sonnet 4.5',task:'Analyzing competitor positioning',progress:72,eta:'4 min',today:32,total:214,success:98.2,avg:'5m 12s',tokens:'1.24M',last:'2 min ago',lastMin:2,desc:'Collects sources and synthesizes market, competitor and pricing research into structured briefs.'},
 {id:'a2',name:'Marketing Writer',icon:'pen-line',hue:'violet',status:'running',model:'GPT-4o',task:'Drafting launch email sequence',progress:41,eta:'6 min',today:21,total:187,success:97.1,avg:'7m 44s',tokens:'986k',last:'Just now',lastMin:0,desc:'Produces on-brand copy for campaigns, lifecycle emails, landing pages and product launches.'},
 {id:'a3',name:'Customer Support',icon:'life-buoy',hue:'emerald',status:'running',model:'Claude Haiku 4',task:'Handling inbound conversations',progress:58,eta:'—',today:86,total:512,success:99.0,avg:'1m 52s',tokens:'2.31M',last:'Just now',lastMin:0,desc:'Answers tier-1 conversations, drafts macros and escalates edge cases with full context.'},
 {id:'a4',name:'Data Analyst',icon:'bar-chart-3',hue:'sky',status:'idle',model:'Gemini 2.5 Pro',task:null,progress:0,eta:null,today:12,total:143,success:96.4,avg:'8m 20s',tokens:'1.02M',last:'18 min ago',lastMin:18,desc:'Runs SQL against the warehouse and turns raw usage data into weekly narrative reports.'},
 {id:'a5',name:'Sales Assistant',icon:'target',hue:'amber',status:'idle',model:'GPT-4.1',task:null,progress:0,eta:null,today:9,total:98,success:95.8,avg:'4m 05s',tokens:'412k',last:'42 min ago',lastMin:42,desc:'Prepares call briefs, enriches leads and keeps CRM fields current across the pipeline.'},
 {id:'a6',name:'Invoice Processor',icon:'receipt',hue:'slate',status:'error',model:'GPT-4o mini',task:'PDF parsing error — batch #218',progress:0,eta:null,today:4,total:76,success:91.3,avg:'0m 58s',tokens:'188k',last:'12 min ago',lastMin:12,desc:'Extracts line items from vendor invoices and posts structured data to the finance stack.'},
 {id:'a7',name:'Content QA',icon:'shield-check',hue:'teal',status:'paused',model:'Claude Sonnet 4.5',task:null,progress:0,eta:null,today:0,total:64,success:94.9,avg:'3m 31s',tokens:'301k',last:'3 h ago',lastMin:180,desc:'Reviews drafted content against style, claims and compliance checklists before publish.'},
 {id:'a8',name:'Recruiting Screener',icon:'users',hue:'rose',status:'idle',model:'Claude Sonnet 4.5',task:null,progress:0,eta:null,today:6,total:41,success:97.7,avg:'2m 47s',tokens:'154k',last:'1 h ago',lastMin:60,desc:'Screens inbound applications against role scorecards and drafts recruiter summaries.'},
 {id:'a9',name:'Legal Reviewer',icon:'scale',hue:'indigo',status:'running',model:'Claude Opus 4.1',task:'Reviewing vendor MSA redlines',progress:63,eta:'9 min',today:3,total:29,success:99.2,avg:'16m 12s',tokens:'642k',last:'5 min ago',lastMin:5,desc:'Flags risk in commercial contracts and compares redlines against the approved playbook.'},
 {id:'a10',name:'Social Monitor',icon:'rss',hue:'sky',status:'idle',model:'Gemini 2.5 Flash',task:null,progress:0,eta:null,today:11,total:88,success:96.8,avg:'2m 14s',tokens:'233k',last:'26 min ago',lastMin:26,desc:'Tracks brand and competitor mentions across social and communities, scored by relevance.'}
];
function agent(id){for(var i=0;i<AGENTS.length;i++)if(AGENTS[i].id===id)return AGENTS[i];return AGENTS[0];}
var TASKS=[
 {id:'t1',title:'Analyze Q3 competitor landscape',agent:'a1',status:'completed',created:'Aug 11, 08:12',duration:'14m 32s',cost:'$0.84'},
 {id:'t2',title:'Generate product positioning report',agent:'a2',status:'running',created:'Aug 11, 09:26',duration:'6m 12s',cost:'$0.42'},
 {id:'t5',title:'Analyze website conversion funnel',agent:'a4',status:'running',created:'Aug 11, 09:31',duration:'3m 44s',cost:'$0.19'},
 {id:'t12',title:'Review vendor MSA redlines',agent:'a9',status:'running',created:'Aug 11, 09:44',duration:'2m 05s',cost:'$0.47'},
 {id:'t8',title:'Extract invoices — vendor batch #218',agent:'a6',status:'failed',created:'Aug 11, 09:36',duration:'1m 02s',cost:'$0.03'},
 {id:'t7',title:'Triage overnight support tickets',agent:'a3',status:'completed',created:'Aug 11, 06:00',duration:'4m 18s',cost:'$0.08'},
 {id:'t3',title:'Summarize July customer feedback',agent:'a4',status:'completed',created:'Aug 10, 16:40',duration:'9m 08s',cost:'$0.36'},
 {id:'t13',title:'Weekly social listening digest',agent:'a10',status:'completed',created:'Aug 10, 18:00',duration:'6m 12s',cost:'$0.18'},
 {id:'t6',title:'Draft onboarding email sequence',agent:'a2',status:'completed',created:'Aug 10, 11:05',duration:'12m 51s',cost:'$0.63'},
 {id:'t9',title:'Monitor competitor pricing changes',agent:'a1',status:'completed',created:'Aug 10, 09:00',duration:'7m 24s',cost:'$0.41'},
 {id:'t4',title:'Prepare weekly sales report',agent:'a5',status:'scheduled',created:'Runs Aug 12, 08:00',duration:'—',cost:'~$0.55'},
 {id:'t11',title:'Score accounts for churn risk',agent:'a4',status:'scheduled',created:'Runs Aug 12, 07:00',duration:'—',cost:'~$0.48'}
];
function taskById(id){for(var i=0;i<TASKS.length;i++)if(TASKS[i].id===id)return TASKS[i];return null;}
var AUTOMATIONS=[
 {id:'au1',name:'Weekly competitor report',desc:'Every Monday at 09:00',chain:['a1','a4','a2'],on:true,last:'Aug 10, 09:00 · Succeeded',next:'Aug 17, 09:00',runs:24,rate:'100%'},
 {id:'au2',name:'Daily customer sentiment report',desc:'Every day at 18:00',chain:['a3','a4'],on:true,last:'Aug 10, 18:00 · Succeeded',next:'Today, 18:00',runs:61,rate:'98%'},
 {id:'au3',name:'Invoice failure alerts',desc:'When an invoice task fails',chain:['a6'],on:true,last:'Today, 09:36 · Triggered',next:'On event',runs:17,rate:'100%'},
 {id:'au4',name:'New lead enrichment',desc:'When a demo form is submitted (HubSpot)',chain:['a5'],on:true,last:'Aug 10, 16:22 · Succeeded',next:'On event',runs:208,rate:'96%'},
 {id:'au5',name:'Pre-publish content QA',desc:'Manual trigger',chain:['a7','a2'],on:false,last:'Aug 6, 14:10 · Succeeded',next:'—',runs:9,rate:'89%'}
];
var INTEGRATIONS=[
 {id:'slack',name:'Slack',cat:'Communication',icon:'hash',hue:'emerald',desc:'Deliver reports and alerts to channels; let agents post and respond.',on:true},
 {id:'notion',name:'Notion',cat:'Productivity',icon:'file-text',hue:'slate',desc:'Sync knowledge bases and write agent outputs straight into pages.',on:true},
 {id:'gdrive',name:'Google Drive',cat:'Storage',icon:'hard-drive',hue:'sky',desc:'Index folders as knowledge sources and attach outputs to Drive.',on:true},
 {id:'github',name:'GitHub',cat:'Developer tools',icon:'git-branch',hue:'slate',desc:'Let agents read repositories, open issues and draft release notes.',on:false},
 {id:'hubspot',name:'HubSpot',cat:'CRM',icon:'contact',hue:'amber',desc:'Trigger agents on form submissions and enrich contact records.',on:true},
 {id:'linear',name:'Linear',cat:'Productivity',icon:'square-kanban',hue:'indigo',desc:'Create and update issues from agent workflows and digests.',on:false},
 {id:'salesforce',name:'Salesforce',cat:'CRM',icon:'cloud',hue:'sky',desc:'Write enriched lead and account data back to your CRM.',on:false},
 {id:'stripe',name:'Stripe',cat:'Data',icon:'credit-card',hue:'violet',desc:'Give finance agents read access to invoices and revenue metrics.',on:false},
 {id:'zapier',name:'Zapier',cat:'Developer tools',icon:'zap',hue:'amber',desc:'Connect NOVA to 5,000+ apps with event-driven zaps.',on:false}
];
var MEMBERS=[
 {id:'m1',name:'Alex Rivera',email:'alex@northwind.io',role:'Owner',status:'Active',last:'Active now',hue:'indigo'},
 {id:'m2',name:'Maya Chen',email:'maya@northwind.io',role:'Admin',status:'Active',last:'Active now',hue:'violet'},
 {id:'m3',name:'Jonas Weber',email:'jonas@northwind.io',role:'Member',status:'Active',last:'12 min ago',hue:'emerald'},
 {id:'m4',name:'Priya Sharma',email:'priya@northwind.io',role:'Member',status:'Active',last:'1 h ago',hue:'amber'},
 {id:'m5',name:'Tom Okafor',email:'tom@northwind.io',role:'Viewer',status:'Invited',last:'—',hue:'slate'}
];
var KNOWLEDGE=[
 {name:'Product documentation',src:'Notion',icon:'file-text',hue:'slate',docs:'128 docs',sync:'Synced 2 h ago',st:'ok'},
 {name:'Competitive research folder',src:'Google Drive',icon:'hard-drive',hue:'sky',docs:'42 files',sync:'Synced 24 min ago',st:'ok'},
 {name:'Support transcripts (H1)',src:'Google Drive',icon:'message-square',hue:'emerald',docs:'1,204 conversations',sync:'Synced 12 min ago',st:'ok'},
 {name:'Sales enablement one-pagers',src:'Notion',icon:'sparkles',hue:'amber',docs:'36 docs',sync:'Syncing · 64%',st:'sync'},
 {name:'Engineering wiki',src:'GitHub',icon:'git-branch',hue:'slate',docs:'210 pages',sync:'Synced 1 h ago',st:'ok'}
];
var NOTIFS=[
 {ic:'file-text',hue:'emerald',tx:'<b>Weekly competitor report</b> is ready — delivered to #research',tm:'8 min ago',un:true},
 {ic:'circle-alert',hue:'rose',tx:'<b>Invoice Processor</b> failed batch #218 — PDF parsing error',tm:'12 min ago',un:true},
 {ic:'gauge',hue:'amber',tx:'Token usage reached <b>62% of monthly budget</b>',tm:'1 h ago',un:false},
 {ic:'message-square',hue:'indigo',tx:'<b>Maya Chen</b> commented on “Positioning report”',tm:'2 h ago',un:false},
 {ic:'blocks',hue:'sky',tx:'New integration available: <b>BigQuery</b>',tm:'Yesterday',un:false}
];
var ACTIVITY=[
 {day:'Today',t:'09:48',a:'a1',tx:'completed',task:'Competitor pricing scan',st:'completed'},
 {day:'Today',t:'09:47',a:'a1',tx:'generated comparison matrix for',task:'Q3 competitor landscape',st:'running'},
 {day:'Today',t:'09:44',a:'a9',tx:'started',task:'Review vendor MSA redlines',st:'running'},
 {day:'Today',t:'09:42',a:'a2',tx:'started',task:'Landing page hero copy',st:'running'},
 {day:'Today',t:'09:36',a:'a6',tx:'failed',task:'Extract invoices — batch #218',st:'failed'},
 {day:'Today',t:'09:31',a:'a4',tx:'started',task:'Analyze website conversion funnel',st:'running'},
 {day:'Today',t:'09:26',a:'a2',tx:'started',task:'Generate product positioning report',st:'running'},
 {day:'Today',t:'09:12',a:'a3',tx:'processed 18 conversations in',task:'Overnight support triage',st:'completed'},
 {day:'Today',t:'08:47',a:'a4',tx:'completed automation run',task:'Daily customer sentiment report',st:'completed'},
 {day:'Today',t:'08:12',a:'a1',tx:'started',task:'Analyze Q3 competitor landscape',st:'completed'},
 {day:'Today',t:'07:58',a:null,tx:'updated configuration for',task:'Content QA',st:'info'},
 {day:'Today',t:'06:00',a:'a3',tx:'completed',task:'Triage overnight support tickets',st:'completed'},
 {day:'Yesterday',t:'18:02',a:'a10',tx:'completed',task:'Weekly social listening digest',st:'completed'},
 {day:'Yesterday',t:'16:40',a:'a4',tx:'completed',task:'Summarize July customer feedback',st:'completed'},
 {day:'Yesterday',t:'16:22',a:'a5',tx:'enriched 14 new leads from',task:'HubSpot demo form',st:'completed'},
 {day:'Yesterday',t:'11:05',a:'a2',tx:'completed',task:'Draft onboarding email sequence',st:'completed'},
 {day:'Yesterday',t:'09:00',a:'a1',tx:'completed',task:'Monitor competitor pricing changes',st:'completed'}
];
var STREAMS={
 a1:[{t:'09:41',tx:'Started competitor research',k:'run'},{t:'09:43',tx:'Collected 24 sources across web + knowledge base',k:'ok'},{t:'09:45',tx:'Analyzed pricing pages for 6 competitors',k:'ok'},{t:'09:47',tx:'Generated comparison matrix',k:'ok'},{t:'09:49',tx:'Writing recommendations…',k:'run'}],
 a2:[{t:'09:26',tx:'Started positioning report',k:'run'},{t:'09:31',tx:'Pulled ICP notes from Notion',k:'ok'},{t:'09:38',tx:'Drafted sections 1–3 of 6',k:'run'}],
 a3:[{t:'09:00',tx:'Picked up 18 queued conversations',k:'run'},{t:'09:08',tx:'Resolved 16 · escalated 2 with context',k:'ok'}],
 a9:[{t:'09:44',tx:'Started MSA redline review',k:'run'},{t:'09:50',tx:'Flagged 3 clauses against playbook',k:'ok'}]
};
var ACT=(function(){var out=[],now=new Date(),base=46,i,d,wd,total,failed;
 for(i=89;i>=0;i--){d=new Date(now);d.setDate(d.getDate()-i);wd=d.getDay();var wk=(wd===0||wd===6)?0.52:1;
  base+=(rnd()-0.47)*5;base=Math.min(78,Math.max(34,base));
  total=Math.max(8,Math.round(base*wk+rnd()*10));
  failed=Math.max(0,Math.round(total*(0.012+rnd()*0.035)));
  out.push({d:d,total:total,failed:failed,success:total-failed});}
 return out;})();
var SPEND=(function(){var raw=ACT.map(function(r){return 14+r.total*0.28+rnd()*6;});
 var sum=0,i;for(i=raw.length-30;i<raw.length;i++)sum+=raw[i];
 var f=842.4/sum;return raw.map(function(v){return v*f;});})();
/* ============ STATE ============ */
var S={route:'overview',agentId:'a1',taskId:'t1',agentTab:'overview',range:30,boot:true,
 aq:'',afilter:'all',asort:{k:'total',dir:-1},agentView:'list',
 ttab:'all',tq:'',sel:[],
 actq:'',actf:'all',actMore:false,
 integ:'all',setTab:'general',
 anRange:30,anAgent:'all',
 autoStep:1,auto:{name:'',desc:'',trig:'schedule',freq:'weekly',time:'09:00',day:'Monday',event:'task_failed',chain:['a1'],dest:'slack'},
 pickIcon:'search',indInit:false,
 sw:{retry:true,archive:true,sso:true,tfa:true,notifDone:true,notifFail:true,notifDigest:true,notifUsage:true,notifMention:false}};
var ROUTE_LABEL={overview:'Overview',agents:'Agents',agent:'Agent',tasks:'Tasks',task:'Task',automations:'Automations',activity:'Activity',analytics:'Analytics',team:'Team',integrations:'Integrations',knowledge:'Knowledge',settings:'Settings'};
/* ============ COMPONENTS ============ */
var ST={running:['Running','bd-g','pulse'],idle:['Idle','bd-n',''],paused:['Paused','bd-a',''],error:['Error','bd-r',''],completed:['Completed','bd-g',''],failed:['Failed','bd-r',''],scheduled:['Scheduled','bd-i',''],connected:['Connected','bd-g',''],invited:['Invited','bd-i',''],active:['Active','bd-g',''],info:['Info','bd-n','']};
function badge(st){var m=ST[st]||['—','bd-n',''];return '<span class="bd '+m[1]+' '+m[2]+'"><span class="dt"></span>'+m[0]+'</span>';}
function aAva(a,sz){var h=HUES[a.hue];return '<span class="ava '+(sz||'')+'" style="--ab:'+h[0]+';--af:'+h[1]+'">'+ic(a.icon,sz==='lg'?20:(sz==='sm'?13:15))+'</span>';}
function uAva(m,sz){var h=HUES[m.hue];var ini=m.name.split(' ').map(function(x){return x[0];}).join('');return '<span class="uava '+(sz||'')+'" style="--ab:'+h[0]+';--af:'+h[1]+'">'+ini+'</span>';}
function smoothPath(p){if(p.length<2)return'';var d='M '+p[0][0]+','+p[0][1],i,a,b,c,e;
 for(i=0;i<p.length-1;i++){a=p[Math.max(0,i-1)];b=p[i];c=p[i+1];e=p[Math.min(p.length-1,i+2)];
  d+=' C '+(b[0]+(c[0]-a[0])/6).toFixed(1)+','+(b[1]+(c[1]-a[1])/6).toFixed(1)+' '+(c[0]-(e[0]-b[0])/6).toFixed(1)+','+(c[1]-(e[1]-b[1])/6).toFixed(1)+' '+c[0].toFixed(1)+','+c[1].toFixed(1);}
 return d;}
function spark(vals,color,w,h){w=w||92;h=h||34;var mn=Math.min.apply(null,vals),mx=Math.max.apply(null,vals);
 var pts=vals.map(function(v,i){return [1+i/(vals.length-1)*(w-2),h-3-((v-mn)/((mx-mn)||1))*(h-9)];});
 var d=smoothPath(pts);
 return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><path d="'+d+' L '+(w-1)+','+(h-1)+' L 1,'+(h-1)+' Z" fill="'+color+'" opacity=".08"/><path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="1.6" stroke-linecap="round"/></svg>';}
function buildChart(wrap,series,labels,opts){
 opts=opts||{};
 var W=Math.max(300,(wrap.clientWidth||600)-24),H=opts.H||250,PL=opts.PL||42,PR=10,PT=14,PB=28,n=labels.length;
 var allMax=1;series.forEach(function(s){s.vals.forEach(function(v){if(v>allMax)allMax=v;});});
 var maxY=Math.ceil(allMax*1.12/10)*10||10;
 function X(i){return +(PL+(W-PL-PR)*(n<=1?0.5:i/(n-1))).toFixed(1);}
 function Y(v){return +(PT+(H-PT-PB)*(1-v/maxY)).toFixed(1);}
 var grid='',t,v,y;
 for(t=0;t<=4;t++){v=maxY*t/4;y=Y(v);grid+='<line x1="'+PL+'" x2="'+(W-PR)+'" y1="'+y+'" y2="'+y+'" class="cgrid"/><text x="'+(PL-8)+'" y="'+(y+3.5)+'" class="cty" text-anchor="end">'+(opts.yFmt?opts.yFmt(Math.round(v)):Math.round(v))+'</text>';}
 var k=Math.max(1,Math.ceil(n/7)),xl='',i;
 for(i=0;i<n;i+=k){xl+='<text x="'+X(i)+'" y="'+(H-8)+'" class="ctx" text-anchor="middle">'+labels[i]+'</text>';}
 var paths='';
 series.forEach(function(s){var pts=s.vals.map(function(v2,i2){return [X(i2),Y(v2)];});var d=smoothPath(pts);
  if(s.fill)paths+='<path class="carea" d="'+d+' L '+X(n-1)+','+Y(0)+' L '+X(0)+','+Y(0)+' Z" fill="'+s.color+'" opacity="'+(s.fillOp||0.07)+'"/>';
  paths+='<path class="cline" d="'+d+'" fill="none" stroke="'+s.color+'" stroke-width="'+(s.w||1.8)+'" stroke-linecap="round"/>';});
 var hov='<g class="chov" opacity="0"><line class="chgl" y1="'+PT+'" y2="'+(H-PB)+'" x1="0" x2="0"/>'+series.map(function(s){return '<circle r="3.2" fill="'+s.color+'" stroke="#fff" stroke-width="1.5" class="chd"/>';}).join('')+'</g>';
 wrap.innerHTML='<svg class="csvg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'">'+grid+xl+paths+hov+'</svg><div class="ctip" hidden></div>';
 var svg=wrap.querySelector('svg'),g=wrap.querySelector('.chov'),line=wrap.querySelector('.chgl'),dots=wrap.querySelectorAll('.chd'),tip=wrap.querySelector('.ctip');
 svg.addEventListener('mousemove',function(e){
  var r=svg.getBoundingClientRect(),x=e.clientX-r.left;
  var idx=Math.round((x-PL)/((W-PL-PR)/((n-1)||1)));idx=Math.max(0,Math.min(n-1,idx));
  var px=X(idx);g.setAttribute('opacity','1');line.setAttribute('x1',px);line.setAttribute('x2',px);
  for(var di=0;di<dots.length;di++){dots[di].setAttribute('cx',px);dots[di].setAttribute('cy',Y(series[di].vals[idx]));}
  tip.hidden=false;
  var html='<div class="d">'+labels[idx]+'</div>';
  series.forEach(function(s2){html+='<div class="r"><i style="background:'+s2.color+'"></i>'+s2.name+'<b>'+(opts.tipFmt?opts.tipFmt(s2.vals[idx]):s2.vals[idx])+'</b></div>';});
  tip.innerHTML=html;
  var tw=tip.offsetWidth,lx=px+26;if(lx+tw>W)lx=px-tw+2;tip.style.left=Math.max(4,lx)+'px';});
 svg.addEventListener('mouseleave',function(){g.setAttribute('opacity','0');tip.hidden=true;});
}
function donut(segs,size,th){size=size||158;th=th||13;var r=(size-th)/2,c=2*Math.PI*r,off=0,out='',i,len;
 for(i=0;i<segs.length;i++){len=c*segs[i].v/100;
  out+='<circle class="dseg" data-len="'+(len-2.5)+'" data-c="'+c+'" cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+segs[i].color+'" stroke-width="'+th+'" stroke-dasharray="0 '+c+'" stroke-dashoffset="'+(-off)+'" transform="rotate(-90 '+size/2+' '+size/2+')"/>';off+=len;}
 return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="#F0F0ED" stroke-width="'+th+'"/>'+out+'</svg>';}
function mountDonuts(){
 $$('.dseg').forEach(function(el){
  var len=+el.getAttribute('data-len'),c=+el.getAttribute('data-c');
  setTimeout(function(){el.setAttribute('stroke-dasharray',Math.max(0,len)+' '+(c-len));},60);});
}
function mountBars(){
 $$('.hbar i[data-w]').forEach(function(el){
  setTimeout(function(){el.style.width=el.getAttribute('data-w')+'%';},80);});
}
function empty(icon,title,desc,btn){return '<div class="empty"><div class="eic">'+ic(icon,20)+'</div><h3>'+title+'</h3><p>'+desc+'</p>'+(btn||'')+'</div>';}
function sk(w,h,r){return '<div class="sk" style="width:'+w+';height:'+(h||12)+'px;border-radius:'+(r||6)+'px"></div>';}
function phead(t,s,a){return '<div class="phead"><div><h1>'+t+'</h1>'+(s?'<p>'+s+'</p>':'')+'</div>'+(a?'<div class="phead-a">'+a+'</div>':'')+'</div>';}
function countUp(el){var target=parseFloat(el.getAttribute('data-cv'));var cf=el.getAttribute('data-cf')||'int';
 var start=null;function fmt(x){if(cf==='int')return Math.round(x).toLocaleString('en-US');if(cf==='pct')return x.toFixed(1)+'%';if(cf==='money')return '$'+x.toFixed(2);return String(Math.round(x));}
 function step(ts){if(!start)start=ts;var p=Math.min(1,(ts-start)/650);p=1-Math.pow(1-p,3);el.textContent=fmt(target*p);if(p<1)requestAnimationFrame(step);}
 requestAnimationFrame(step);}
function mountReveal(){
 var els=$$('.rv:not(.in)');
 if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('in');});return;}
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:0.08});
 els.forEach(function(el){io.observe(el);});
}
/* ============ SHELL ============ */
function sidebarHTML(){
 function on(r){return S.route===r||(S.route==='agent'&&r==='agents')||(S.route==='task'&&r==='tasks');}
 function it(r,l,i,c){return '<button class="sb-item '+(on(r)?'on':'')+'" data-act="nav" data-r="'+r+'">'+ic(i,16)+'<span>'+l+'</span>'+(c?'<span class="cnt">'+c+'</span>':'')+'</button>';}
 var running=AGENTS.filter(function(a){return a.status==='running';}).length;
 return '<div class="sb-logo"><svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="7" fill="#4F46E5"/><path d="M14 5.5l1.9 6.6 6.6 1.9-6.6 1.9-1.9 6.6-1.9-6.6-6.6-1.9 6.6-1.9z" fill="#fff"/></svg><span class="word">NOVA</span><span class="env">PROD</span></div>'
 +'<nav class="sb-nav" aria-label="Main"><span class="sb-ind" id="sbInd" style="opacity:0"></span>'
 +it('overview','Overview','layout-dashboard')+it('agents','Agents','bot',running)+it('tasks','Tasks','list-checks')+it('automations','Automations','workflow')+it('activity','Activity','activity')+it('analytics','Analytics','bar-chart-3')
 +'<div class="sb-sec">Workspace</div>'
 +it('team','Team','users')+it('integrations','Integrations','blocks')+it('knowledge','Knowledge','book-open')
 +'<div class="sb-status"><span class="gdot"></span>All systems operational · <span id="sbClock">--:--</span></div>'
 +'</nav>'
 +'<div class="sb-bottom">'+it('settings','Settings','settings')
 +'<button class="sb-user" data-act="user"><span class="uava" style="--ab:#EEF0FE;--af:#4338CA">AR</span><span style="flex:1;min-width:0"><span class="nm">Alex Rivera</span><span class="rl">Owner · Northwind</span></span>'+ic('chevrons-up-down',14)+'</button></div>';
}
function placeInd(){
 var nav=$('.sb-nav'),ind=$('#sbInd'),on=$('.sb-item.on');
 if(!nav||!ind||!on)return;
 var nr=nav.getBoundingClientRect(),r=on.getBoundingClientRect();
 if(!S.indInit){ind.style.transition='none';}
 ind.style.top=(r.top-nr.top+nav.scrollTop)+'px';
 ind.style.height=r.height+'px';
 ind.style.opacity='1';
 if(!S.indInit){ind.getBoundingClientRect();ind.style.transition='';S.indInit=true;}
}
function topbarHTML(){
 var un=NOTIFS.some(function(n){return n.un;});
 return '<div class="tb-l"><button class="ibtn menu-btn" data-act="drawer" aria-label="Open navigation">'+ic('menu',18)+'</button><nav class="crumb" aria-label="Breadcrumb"><span>Northwind</span><span class="sep">/</span><span class="cur">'+ROUTE_LABEL[S.route]+'</span></nav></div>'
 +'<div class="tb-r">'
 +'<button class="tb-search" data-act="palette" aria-label="Search">'+ic('search',15)+'<span>Search…</span><span class="kbd">⌘K</span></button>'
 +'<button class="ibtn" data-act="bell" aria-label="Notifications">'+ic('bell',17)+(un?'<span class="ndot"></span>':'')+'</button>'
 +'<button class="ibtn" data-act="help" aria-label="Help">'+ic('circle-help',17)+'</button>'
 +'<button class="ibtn" data-act="user" aria-label="Account"><span class="uava" style="--ab:#EEF0FE;--af:#4338CA">AR</span></button></div>';
}
/* ============ LIST RENDERERS ============ */
function filteredAgents(){
 var list=AGENTS.filter(function(a){return (S.afilter==='all'||a.status===S.afilter)&&(!S.aq||(a.name+' '+a.model).toLowerCase().indexOf(S.aq)>-1);});
 var k=S.asort.k,dir=S.asort.dir;
 list.sort(function(a,b){var va,vb;
  if(k==='name'){va=a.name.toLowerCase();vb=b.name.toLowerCase();}
  else if(k==='last'){va=a.lastMin;vb=b.lastMin;}
  else{va=a[k];vb=b[k];}
  return (va>vb?1:va<vb?-1:0)*dir;});
 return list;
}
function agentsRows(){
 var list=filteredAgents();
 if(!list.length)return '<tr><td colspan="7" style="border:none">'+empty('bot','No agents found','Try a different search or filter, or create a new agent.','<button class="btn btn-p btn-sm" data-act="modal" data-m="newagent">'+ic('plus',14)+'Create agent</button>')+'</td></tr>';
 return list.map(function(a){return '<tr class="click" data-act="agent-open" data-id="'+a.id+'">'
  +'<td data-th="Agent" class="no-lb"><div class="cell-main">'+aAva(a)+'<div><div class="cell-t">'+a.name+'</div><div class="cell-s">'+a.model+'</div></div></div></td>'
  +'<td data-th="Status">'+badge(a.status)+'</td>'
  +'<td data-th="Tasks" class="num">'+a.total+'</td>'
  +'<td data-th="Success" class="num">'+a.success.toFixed(1)+'%</td>'
  +'<td data-th="Today" class="num">'+a.today+'</td>'
  +'<td data-th="Last active" style="color:var(--text3)">'+a.last+'</td>'
  +'<td data-th="" class="no-lb" style="text-align:right"><button class="ibtn" data-act="agent-menu" data-id="'+a.id+'" aria-label="Actions for '+a.name+'" style="width:28px;height:28px">'+ic('more-horizontal',16)+'</button></td></tr>';}).join('');
}
function agentsCards(){
 var list=filteredAgents();
 if(!list.length)return empty('bot','No agents found','Try a different search or filter, or create a new agent.','<button class="btn btn-p btn-sm" data-act="modal" data-m="newagent">'+ic('plus',14)+'Create agent</button>');
 return '<div class="ag-grid">'+list.map(function(a,idx){
  var run=a.status==='running'&&a.task;
  return '<div class="card ag-card" data-act="agent-open" data-id="'+a.id+'" style="animation-delay:'+(idx*0.04)+'s" role="button" tabindex="0">'
  +'<div class="ag-card-top">'+aAva(a,'lg')+'<div style="flex:1;min-width:0"><div class="cell-t" style="font-size:14px">'+a.name+'</div><div class="cell-s">'+a.model+'</div></div><button class="ibtn" data-act="agent-menu" data-id="'+a.id+'" aria-label="Actions" style="width:28px;height:28px">'+ic('more-horizontal',15)+'</button></div>'
  +'<div style="margin-top:12px">'+badge(a.status)+'</div>'
  +(run?'<div style="margin-top:12px"><div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--text3);margin-bottom:5px"><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+a.task+'</span><span class="num">'+Math.round(a.progress)+'%</span></div><div class="prog"><i style="width:'+a.progress+'%"></i></div></div>':'')
  +'<div class="ag-stats"><span><b>'+a.total+'</b>tasks</span><span><b>'+a.success.toFixed(1)+'%</b>success</span><span><b>'+a.today+'</b>today</span><span style="margin-left:auto">'+a.last+'</span></div></div>';}).join('')+'</div>';
}
function agentsHeadHTML(){
 function th(label,k){return '<th class="sortable" data-act="sort" data-k="'+k+'">'+label+(S.asort.k===k?(' '+ic(S.asort.dir===1?'chevron-up':'chevron-down',12)):'')+'</th>';}
 return '<tr><th>Agent</th><th>Status</th>'+th('Tasks','total')+th('Success','success')+'<th>Today</th>'+th('Last active','last')+'<th style="width:44px"></th></tr>';
}
function tasksRows(){
 var list=TASKS.filter(function(t){return (S.ttab==='all'||t.status===S.ttab)&&(!S.tq||(t.title+' '+agent(t.agent).name).toLowerCase().indexOf(S.tq)>-1);});
 if(!list.length)return '<tr><td colspan="7" style="border:none">'+empty('inbox','No tasks here','Tasks matching this view will appear here. Try another filter or create a task.','<button class="btn btn-p btn-sm" data-act="modal" data-m="newtask">'+ic('plus',14)+'New task</button>')+'</td></tr>';
 return list.map(function(t){var a=agent(t.agent);var checked=S.sel.indexOf(t.id)>-1;
  return '<tr class="click" data-act="task-open" data-id="'+t.id+'">'
  +'<td data-th="" class="no-lb" style="width:36px" data-noclick="1"><input type="checkbox" class="chk" data-selcb="'+t.id+'"'+(checked?' checked':'')+' aria-label="Select task"></td>'
  +'<td data-th="Task" class="no-lb"><div class="cell-t">'+t.title+'</div><div class="cell-s">'+t.id.toUpperCase()+'</div></td>'
  +'<td data-th="Agent" class="no-lb"><div class="cell-main">'+aAva(a,'sm')+'<span>'+a.name+'</span></div></td>'
  +'<td data-th="Status">'+badge(t.status)+'</td>'
  +'<td data-th="Created" style="color:var(--text3)">'+t.created+'</td>'
  +'<td data-th="Duration" class="num">'+t.duration+'</td>'
  +'<td data-th="Cost" class="num">'+t.cost+'</td>'
  +'<td data-th="" class="no-lb" style="text-align:right;width:44px"><button class="ibtn" data-act="task-menu" data-id="'+t.id+'" aria-label="Task actions" style="width:28px;height:28px">'+ic('more-horizontal',15)+'</button></td></tr>';}).join('');
}
function tasksTabsHTML(){
 var tabs=['all','running','completed','failed','scheduled'];
 return tabs.map(function(t){var c=TASKS.filter(function(x){return t==='all'||x.status===t;}).length;
  return '<button class="tab '+(S.ttab===t?'on':'')+'" data-act="chip" data-g="ttab" data-v="'+t+'" role="tab">'+(t[0].toUpperCase()+t.slice(1))+'<span class="n">'+c+'</span></button>';}).join('');
}
function activityRows(){
 var list=ACTIVITY.filter(function(e){return (S.actf==='all'||e.st===S.actf)&&(!S.actq||((e.a?agent(e.a).name:'Alex Rivera')+' '+e.tx+' '+e.task).toLowerCase().indexOf(S.actq)>-1);});
 if(!S.actMore)list=list.filter(function(e){return e.day==='Today';});
 if(!list.length)return empty('activity','No activity found','Nothing matches this filter. Try clearing the search or choosing another status.');
 var html='',lastDay='';
 list.forEach(function(e){
  if(e.day!==lastDay){html+='<div class="day-h">'+e.day+'</div>';lastDay=e.day;}
  var av=e.a?aAva(agent(e.a),'sm'):'<span class="ava sm" style="--ab:#EEF0FE;--af:#4338CA">'+ic('sparkles',13)+'</span>';
  var name=e.a?agent(e.a).name:'Alex Rivera';
  html+='<div class="act-row"><span class="act-time">'+e.t+'</span>'+av+'<div class="act-tx"><b>'+name+'</b> '+e.tx+' <span style="color:var(--text3)">·</span> '+e.task+'</div>'+badge(e.st==='info'?'info':e.st)+'</div>';});
 return html;
}
/* ============ PAGES ============ */
function insightsHTML(){
 var err=AGENTS.filter(function(a){return a.status==='error';})[0];
 var items=['AI spend is down <b>8.3%</b> this month — mostly from routing support traffic to Haiku.'];
 if(err)items.push('<b>'+err.name+'</b> failed 3 tasks in 24h. Consider upgrading its parser or enabling OCR.');
 items.push('<b>Research Analyst</b> is your most reliable agent — 98.2% success over 214 tasks.');
 return '<div class="card insights rv"><span class="ava" style="--ab:var(--accent-soft);--af:var(--accent-text)">'+ic('sparkles',16)+'</span>'
 +'<div style="flex:1"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><span class="card-t" style="font-size:13.5px">Insights</span><span class="bd bd-i">AI</span></div>'
 +'<ul>'+items.map(function(x){return '<li><span>'+x+'</span></li>';}).join('')+'</ul></div></div>';
}
function pgOverview(){
 var h=new Date().getHours();var g=h<12?'Good morning':(h<18?'Good afternoon':'Good evening');
 var t30=ACT.slice(-30),p30=ACT.slice(-60,-30);
 var tasks=0,ptasks=0,i;for(i=0;i<t30.length;i++)tasks+=t30[i].total;for(i=0;i<p30.length;i++)ptasks+=p30[i].total;
 var dT=(tasks-ptasks)/ptasks*100;
 var succ=0;for(i=0;i<t30.length;i++)succ+=t30[i].success;
 var sr=succ/tasks*100;
 var sp=0,psp=0;for(i=0;i<30;i++){sp+=SPEND[SPEND.length-30+i];psp+=SPEND[SPEND.length-60+i];}
 var dS=(sp-psp)/psp*100;
 var s14=ACT.slice(-14);
 var errA=AGENTS.filter(function(a){return a.status==='error';})[0];
 var attn=errA?'<div class="attn"><span class="ava" style="--ab:var(--amber-bg);--af:var(--amber-t)">'+ic('circle-alert',16)+'</span><div style="flex:1"><div class="t">'+errA.name+' needs attention</div><div class="d">'+errA.task+' · failed 12 min ago</div></div><button class="btn btn-s btn-sm" data-act="agent-open" data-id="'+errA.id+'">View agent</button></div>':'';
 var M=[
  {l:'Active agents',v:24,f:'int',tr:'+12.4%',up:true,good:true,sub:'6 running now',sp:spark([17,18,18,19,20,20,21,22,22,23,23,24,24,24],'#4F46E5')},
  {l:'Tasks completed',v:tasks,f:'int',tr:(dT>=0?'+':'')+dT.toFixed(1)+'%',up:dT>=0,good:dT>=0,sub:'last 30 days',sp:spark(s14.map(function(r){return r.total;}),'#4F46E5')},
  {l:'Success rate',v:sr,f:'pct',tr:'+2.1%',up:true,good:true,sub:'last 30 days',sp:spark(s14.map(function(r){return r.success/r.total*100;}),'#0E8A5A')},
  {l:'AI spend',v:sp,f:'money',tr:(dS>=0?'+':'')+dS.toFixed(1)+'%',up:dS>=0,good:dS<0,sub:'of $1,200 budget',sp:spark(SPEND.slice(-14),'#B45309')}
 ];
 var metrics=M.map(function(m){return '<div class="card metric"><div class="m-top"><span class="m-label">'+m.l+'</span><span class="m-trend '+(m.good?'good':'bad')+'">'+ic(m.up?'arrow-up-right':'arrow-down-right',12)+m.tr+'</span></div><div class="m-row"><div><div class="m-val" data-cv="'+m.v+'" data-cf="'+m.f+'">0</div><div class="m-sub">'+m.sub+'</div></div>'+m.sp+'</div></div>';}).join('');
 var rows=AGENTS.filter(function(a){return ['a1','a2','a3','a4','a9'].indexOf(a.id)>-1;}).map(function(a){
  return '<tr class="click" data-act="agent-open" data-id="'+a.id+'">'
  +'<td data-th="Agent" class="no-lb"><div class="cell-main">'+aAva(a)+'<div><div class="cell-t">'+a.name+'</div><div class="cell-s">'+a.model+'</div></div></div></td>'
  +'<td data-th="Status">'+badge(a.status)+'</td>'
  +'<td data-th="Current task" class="td-task"><span style="color:'+(a.task?'var(--text)':'var(--text3)')+'">'+(a.task||'—')+'</span></td>'
  +'<td data-th="Success" class="num td-num">'+a.success.toFixed(1)+'%</td></tr>';}).join('');
 var acts=ACTIVITY.slice(0,7).map(function(e){
  var av=e.a?aAva(agent(e.a),'sm'):'<span class="ava sm" style="--ab:#EEF0FE;--af:#4338CA">'+ic('sparkles',13)+'</span>';
  var nm=e.a?agent(e.a).name:'Alex Rivera';
  return '<div class="act-row" style="padding:10px 20px">'+av+'<div class="act-tx"><b>'+nm+'</b> '+e.tx+' <span style="color:var(--text3)">· '+e.task+'</span><div style="font-size:11.5px;color:var(--text3);margin-top:1px">'+e.t+' · '+e.day+'</div></div></div>';}).join('');
 return phead(g+', Alex','Here’s what’s happening across your AI workspace.','<button class="btn btn-s" data-act="modal" data-m="newagent">'+ic('bot',15)+'Create agent</button><button class="btn btn-p" data-act="modal" data-m="newtask">'+ic('plus',15)+'New task</button>')
 +attn
 +'<div class="kpis">'+metrics+'</div>'
 +insightsHTML()
 +'<div class="card rv" style="margin-bottom:14px"><div class="card-h"><div><div class="card-t">AI activity</div><div class="card-s">Task volume across your workspace</div></div>'
 +'<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div class="legend"><span><i style="background:#4F46E5"></i>Tasks</span><span><i style="background:#0E8A5A"></i>Successful</span><span><i style="background:#DC2626"></i>Failed</span></div>'
 +'<div class="seg" role="tablist" aria-label="Range">'+[7,30,90].map(function(r){return '<button class="'+(S.range===r?'on':'')+'" data-act="range" data-r="'+r+'">'+r+' days</button>';}).join('')+'</div></div></div>'
 +'<div class="cwrap" id="mainChart" style="min-height:250px"></div></div>'
 +'<div class="grid-2"><div class="card rv"><div class="card-h"><div><div class="card-t">Active agents</div><div class="card-s">Live view of your AI workforce</div></div><button class="link" data-act="nav" data-r="agents">View all '+ic('arrow-right',14)+'</button></div>'
 +'<div class="tbl-wrap ov-agents-tbl" style="margin-top:10px"><table class="tbl"><thead><tr><th>Agent</th><th>Status</th><th>Current task</th><th>Success</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>'
 +'<div class="card rv"><div class="card-h"><div><div class="card-t">Recent activity</div><div class="card-s">Latest events in this workspace</div></div><span class="live"><i></i>Live</span></div><div style="margin-top:8px">'+acts+'</div>'
 +'<div style="padding:10px 20px;border-top:1px solid var(--border);text-align:center"><button class="link" data-act="nav" data-r="activity">View all activity '+ic('arrow-right',14)+'</button></div></div></div>';
}
function pgAgents(){
 var counts={all:AGENTS.length};AGENTS.forEach(function(a){counts[a.status]=(counts[a.status]||0)+1;});
 var chips=['all','running','idle','paused','error'].map(function(f){return '<button class="chip '+(S.afilter===f?'on':'')+'" data-act="chip" data-g="afilter" data-v="'+f+'">'+(f[0].toUpperCase()+f.slice(1))+' <span class="n">'+(counts[f]||0)+'</span></button>';}).join('');
 var body=S.agentView==='grid'
  ?'<div id="agentsArea">'+agentsCards()+'</div>'
  :'<div class="card" id="agentsArea"><div class="tbl-wrap"><table class="tbl"><thead id="agentsHead">'+agentsHeadHTML()+'</thead><tbody id="agentsBody">'+agentsRows()+'</tbody></table></div><div id="agentsCount" style="padding:10px 16px;font-size:12px;color:var(--text3);border-top:1px solid var(--border)">Showing '+filteredAgents().length+' of '+AGENTS.length+' agents</div></div>';
 return phead('Agents','Build and manage your AI workforce.','<button class="btn btn-p" data-act="modal" data-m="newagent">'+ic('plus',15)+'Create agent</button>')
 +'<div class="toolbar"><div class="grow srch">'+ic('search',15)+'<input class="input" id="agentSearch" placeholder="Search agents…" value="'+S.aq+'" data-q="aq" aria-label="Search agents"></div><div class="chips" id="agentChips">'+chips+'</div>'
 +'<div class="seg" style="margin-left:auto"><button class="'+(S.agentView==='list'?'on':'')+'" data-act="aview" data-v="list" aria-label="List view">'+ic('rows',14)+'</button><button class="'+(S.agentView==='grid'?'on':'')+'" data-act="aview" data-v="grid" aria-label="Grid view">'+ic('layout-grid',14)+'</button></div></div>'
 +body;
}
function refreshAgentsArea(){
 var area=$('#agentsArea');if(!area)return;
 if(S.agentView==='grid'){area.innerHTML=agentsCards();}
 else{
  area.innerHTML='<div class="tbl-wrap"><table class="tbl"><thead id="agentsHead">'+agentsHeadHTML()+'</thead><tbody id="agentsBody">'+agentsRows()+'</tbody></table></div><div id="agentsCount" style="padding:10px 16px;font-size:12px;color:var(--text3);border-top:1px solid var(--border)">Showing '+filteredAgents().length+' of '+AGENTS.length+' agents</div>';
 }
}
function agentBodyHTML(){
 var a=agent(S.agentId),tab=S.agentTab;
 if(tab==='tasks'){
  var ts=TASKS.filter(function(t){return t.agent===a.id;});
  if(!ts.length)return '<div class="card">'+empty('list-checks','No tasks yet','Assign a task to '+a.name+' to get started.','<button class="btn btn-p btn-sm" data-act="a-run">'+ic('play',14)+'Run task</button>')+'</div>';
  return '<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Task</th><th>Status</th><th>Created</th><th>Duration</th><th>Cost</th></tr></thead><tbody>'
  +ts.map(function(t){return '<tr class="click" data-act="task-open" data-id="'+t.id+'"><td data-th="Task" class="no-lb"><span class="cell-t">'+t.title+'</span></td><td data-th="Status">'+badge(t.status)+'</td><td data-th="Created" style="color:var(--text3)">'+t.created+'</td><td data-th="Duration" class="num">'+t.duration+'</td><td data-th="Cost" class="num">'+t.cost+'</td></tr>';}).join('')
  +'</tbody></table></div></div>';
 }
 if(tab==='activity'){
  var st=STREAMS[a.id]||[{t:'09:00',tx:'Heartbeat check — all systems nominal',k:'ok'},{t:'08:52',tx:'Reviewed queued work',k:'ok'}];
  return '<div class="card" style="padding:20px"><div style="display:flex;justify-content:space-between;margin-bottom:16px"><div class="card-t" style="font-size:14px">Execution stream</div><span class="live"><i></i>Live</span></div><div class="tl">'
  +st.map(function(e,i){var dc=e.k==='run'?'run':(e.k==='err'?'err':'ok');
   return '<div class="tl-item" style="animation-delay:'+(i*0.05)+'s"><span class="tl-dot '+dc+'"></span><div class="tl-t" style="font-size:13px">'+e.tx+'</div><div class="tl-m">'+e.t+'</div></div>';}).join('')
  +'</div></div>';
 }
 if(tab==='configuration'){
  var models=['Claude Sonnet 4.5','Claude Opus 4.1','Claude Haiku 4','GPT-4o','GPT-4.1','GPT-4o mini','Gemini 2.5 Pro','Gemini 2.5 Flash'];
  var tools=[['Web search',true],['Knowledge base',true],['Code execution',false],['Send email',false]];
  return '<div class="card set-card"><h3>Configuration</h3><p class="dsc">Model and behavior settings for '+a.name+'.</p>'
  +'<div class="f-2" style="margin-bottom:16px"><div><label class="label" for="cfg-model">Model</label><select class="select" id="cfg-model">'+models.map(function(m){return '<option '+(m===a.model?'selected':'')+'>'+m+'</option>';}).join('')+'</select></div>'
  +'<div><label class="label" for="cfg-steps">Max steps per task</label><input class="input" id="cfg-steps" type="number" value="24"></div></div>'
  +'<div style="margin-bottom:18px"><label class="label" for="cfg-temp">Temperature <span class="num" id="tempVal" style="color:var(--text3);font-weight:500">0.4</span></label><input type="range" min="0" max="1" step="0.1" value="0.4" id="cfg-temp" data-rng="temp" style="width:100%;accent-color:var(--accent)"></div>'
  +'<div class="label">Tools</div>'
  +tools.map(function(t2){return '<div class="set-row" style="padding:10px 0"><div class="l" style="font-size:13px">'+t2[0]+'</div><button class="sw" role="switch" aria-checked="'+t2[1]+'" data-act="sw" data-k="tool-'+t2[0]+'" aria-label="'+t2[0]+'"></button></div>';}).join('')
  +'<div style="margin-top:18px;display:flex;justify-content:flex-end"><button class="btn btn-p" data-act="copy-toast" data-msg="Configuration saved">Save changes</button></div></div>';
 }
 var current=a.task
  ?'<div style="margin-top:10px;font-size:14px;font-weight:600">'+a.task+'</div>'
   +'<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text3);margin:12px 0 6px"><span>Progress</span><span class="num">'+Math.round(a.progress)+'%</span></div>'
   +'<div class="prog"><i id="agentProg" style="width:'+a.progress+'%"></i></div>'
   +'<div style="display:flex;gap:18px;margin-top:12px;font-size:12.5px;color:var(--text3);flex-wrap:wrap"><span>'+ic('clock',13)+' Estimated completion: <b style="color:var(--text2)">'+(a.eta||'—')+'</b></span><span>'+ic('zap',13)+' Started 09:41</span></div>'
  :'<p style="color:var(--text3);font-size:13px;margin-top:8px">No task in progress. Run a task to see live progress here.</p><button class="btn btn-p btn-sm" style="margin-top:12px" data-act="a-run">'+ic('play',14)+'Run task</button>';
 return '<div class="grid-2" style="grid-template-columns:1.2fr 1fr">'
 +'<div class="card" style="padding:18px 20px"><div class="card-t" style="font-size:14px">Current task</div>'+current+'</div>'
 +'<div class="card" style="padding:18px 20px"><div class="card-t" style="font-size:14px">Performance</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px">'
 +[['Success rate',a.success.toFixed(1)+'%'],['Avg execution',a.avg],['Tasks completed',String(a.total)],['Tokens used',a.tokens]].map(function(m){return '<div><div style="font-size:12px;color:var(--text3)">'+m[0]+'</div><div style="font-size:17px;font-weight:700;margin-top:2px;font-variant-numeric:tabular-nums">'+m[1]+'</div></div>';}).join('')
 +'</div></div></div>';
}
function pgAgent(){
 var a=agent(S.agentId);
 var paused=a.status==='paused';
 var tabs=['overview','tasks','activity','configuration'].map(function(t){return '<button class="tab '+(S.agentTab===t?'on':'')+'" role="tab" aria-selected="'+(S.agentTab===t)+'" data-act="a-tab" data-t="'+t+'">'+(t[0].toUpperCase()+t.slice(1))+'</button>';}).join('');
 return '<div class="phead"><div style="display:flex;gap:14px;align-items:center">'+aAva(a,'lg')+'<div><h1 style="font-size:22px;display:flex;align-items:center;gap:10px;flex-wrap:wrap">'+a.name+' '+badge(a.status)+'</h1><p style="max-width:520px">'+a.desc+'</p></div></div>'
 +'<div class="phead-a"><button class="btn btn-s" data-act="a-pause">'+ic(paused?'play':'pause',15)+(paused?'Resume':'Pause')+'</button><button class="btn btn-p" data-act="a-run">'+ic('play',15)+'Run task</button><button class="ibtn" style="border:1px solid var(--border2);background:var(--surface)" data-act="modal" data-m="editagent" aria-label="Edit agent">'+ic('pencil',15)+'</button></div></div>'
 +'<div class="tabs" role="tablist">'+tabs+'</div><div id="agentBody">'+agentBodyHTML()+'</div>';
}
/* ---- Tasks page (fixed) ---- */
function selBarHTML(){return '<div class="selbar" id="selBar" hidden>'+ic('check',15)+'<b id="selCount" style="font-size:13px">0 selected</b><div style="margin-left:auto;display:flex;gap:8px"><button class="btn btn-g btn-sm" data-act="sel-clear">Clear</button><button class="btn btn-s btn-sm" data-act="sel-archive">'+ic('archive',13)+'Archive</button><button class="btn btn-d btn-sm" data-act="sel-delete">'+ic('trash-2',13)+'Delete</button></div></div>';}
function updateSelBar(){
 var bar=$('#selBar');if(!bar)return;
 if(S.sel.length){bar.hidden=false;var c=$('#selCount');if(c)c.textContent=S.sel.length+' selected';}
 else bar.hidden=true;
}
function pgTasks(){
 return phead('Tasks','Every task across your agents, in one queue.','<button class="btn btn-p" data-act="modal" data-m="newtask">'+ic('plus',15)+'New task</button>')
 +'<div class="tabs" role="tablist" id="tasksTabs">'+tasksTabsHTML()+'</div>'
 +'<div class="toolbar" style="margin-top:-2px"><div class="srch" style="width:260px;max-width:100%">'+ic('search',15)+'<input class="input" placeholder="Search tasks…" value="'+S.tq+'" data-q="tq" aria-label="Search tasks"></div></div>'
 +selBarHTML()
 +'<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th style="width:36px"><input type="checkbox" class="chk" data-selall aria-label="Select all"></th><th>Task</th><th>Agent</th><th>Status</th><th>Created</th><th>Duration</th><th>Cost</th><th style="width:44px"></th></tr></thead><tbody id="tasksBody">'+tasksRows()+'</tbody></table></div></div>';
}
function taskTimeline(t){
 if(t.status==='failed')return [{n:'Task received',s:'ok',d:'0s',x:'Batch uploaded by Jonas Weber via API'},{n:'Parsing',s:'ok',d:'41s',x:'Pages 1–2 extracted successfully'},{n:'Extraction',s:'err',d:'1m 02s',x:'PDF parsing failed on page 3 — scanned image format not supported'},{n:'Retry',s:'err',d:'—',x:'Automatic retry failed with the same error'}];
 if(t.status==='running')return [{n:'Task received',s:'ok',d:'0s',x:'Queued and assigned to '+agent(t.agent).name},{n:'Planning',s:'ok',d:'38s',x:'Decomposed request into research tracks'},{n:'Execution',s:'run',d:'in progress',x:'Working through plan — live steps stream here'},{n:'Validation',s:'wait',d:'—',x:'Pending'},{n:'Final output',s:'wait',d:'—',x:'Pending'}];
 if(t.status==='scheduled')return [{n:'Scheduled',s:'ok',d:'—',x:'Will run '+t.created.replace('Runs ','')},{n:'Execution',s:'wait',d:'—',x:'Pending'}];
 return [{n:'Task received',s:'ok',d:'0s',x:'Submitted from the dashboard'},{n:'Planning',s:'ok',d:'42s',x:'Decomposed request into 4 work streams'},{n:'Research',s:'ok',d:'6m 10s',x:'Collected 24 sources across web and internal knowledge'},{n:'Analysis',s:'ok',d:'5m 05s',x:'Built comparison matrix across 6 competitors'},{n:'Validation',s:'ok',d:'1m 38s',x:'Cross-checked claims against primary sources'},{n:'Final output',s:'ok',d:'57s',x:'Report generated and delivered to #research'}];
}
function taskDocRight(t){
 var a=agent(t.agent);
 if(t.status==='failed'){
  return '<div class="err-panel"><div class="err-ic">'+ic('circle-alert',17)+'</div><div style="flex:1"><div style="font-weight:700;font-size:14px">The agent couldn’t complete this task</div>'
  +'<p style="font-size:13px;color:var(--text2);margin:6px 0 12px;line-height:1.6">PDF parsing failed on page 3 of <b>invoice_2218.pdf</b>. The document uses a scanned-image format the current parser doesn’t support. The task was retried once and failed with the same error.</p>'
  +'<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-p btn-sm" data-act="retry">'+ic('rotate-cw',13)+'Retry task</button><button class="btn btn-s btn-sm" data-act="copy-toast" data-msg="Opening logs…">View logs</button></div></div></div>';
 }
 if(t.status==='running'){
  return '<div class="card" style="padding:22px"><div class="card-t" style="font-size:15px;display:flex;align-items:center;justify-content:space-between">Output in progress <span class="live"><i></i>Live</span></div><p style="font-size:13px;color:var(--text2);margin-top:6px;line-height:1.6">The agent is currently working through its plan. The final output will appear here when the task completes — you’ll also get a notification.</p><div class="prog" style="margin-top:14px"><i style="width:46%"></i></div><div style="font-size:12px;color:var(--text3);margin-top:8px">Section 3 of 6 drafted…</div></div>';
 }
 if(t.status==='scheduled'){
  return '<div class="card" style="padding:22px"><div class="card-t" style="font-size:15px">Scheduled task</div><p style="font-size:13px;color:var(--text2);margin-top:6px;line-height:1.6">This task will start '+t.created.replace('Runs ','')+'. You can run it now or edit the schedule.</p><div style="display:flex;gap:8px;margin-top:14px"><button class="btn btn-p btn-sm" data-act="retry">'+ic('play',13)+'Run now</button></div></div>';
 }
 if(t.id==='t1'){
  return '<div class="card doc"><h2>Competitor Landscape — Q3</h2><div class="dmeta"><span>Prepared by Research Analyst</span><span>Aug 11, 2026</span><span>24 sources</span><span>Confidence: High</span></div>'
  +'<h3>Executive summary</h3><p>The mid-market operations platform segment consolidated further in Q3. Vertex Dynamics and Corelink competed aggressively on price, while Meridian Labs continued to differentiate on analytics depth. Across the 24 sources reviewed, buyer conversations shifted toward vendor consolidation, procurement scrutiny of AI spend, and demand for usage-based pricing transparency.</p>'
  +'<h3>Key findings</h3><ul><li>Two competitors (Corelink, Halcyon) shipped agent-marketplace features, but adoption appears limited — under 8% of their customers have activated a workflow.</li><li>Median quoted price for a comparable 50-seat deployment fell 11% quarter-over-quarter, driven primarily by Corelink’s June repricing.</li><li>Meridian Labs remains the most frequent alternative in enterprise RFPs, appearing in 61% of deals tracked this quarter.</li><li>Support quality is becoming a churn driver for Corelink: 34% of sampled reviews mention response times, up from 21% in Q2.</li></ul>'
  +'<h3>Competitor comparison</h3><table><tr><th>Competitor</th><th>Focus</th><th>Strengths</th><th>Gaps</th></tr>'
  +'<tr><td>Vertex Dynamics</td><td>Enterprise ops automation</td><td>Deep SSO / SCIM, audit tooling</td><td>Slow implementation, legacy UX</td></tr>'
  +'<tr><td>Corelink</td><td>SMB price competitor</td><td>Fast setup, aggressive discounting</td><td>Thin analytics, support complaints</td></tr>'
  +'<tr><td>Meridian Labs</td><td>Analytics-led operations</td><td>Best-in-class reporting, open API</td><td>Premium pricing, no self-serve tier</td></tr>'
  +'<tr><td>Halcyon</td><td>Healthcare vertical</td><td>Compliance depth</td><td>Narrow ICP, limited integrations</td></tr></table>'
  +'<h3>Pricing analysis</h3><table><tr><th>Vendor</th><th>Entry</th><th>Mid-tier</th><th>Enterprise</th></tr>'
  +'<tr><td>Vertex Dynamics</td><td>$49</td><td>$89</td><td>Custom</td></tr><tr><td>Corelink</td><td>$29</td><td>$59</td><td>$119</td></tr><tr><td>Meridian Labs</td><td>—</td><td>$129</td><td>Custom</td></tr><tr><td><b>NOVA (us)</b></td><td>$35</td><td>$75</td><td>Custom</td></tr></table>'
  +'<p style="font-size:12px;color:var(--text3)">Per seat / month, billed annually.</p>'
  +'<h3>Recommendations</h3><ul><li><b>Hold pricing, compete on outcomes.</b> The 11% median price drop suggests competitors are buying share — lead with time-to-value instead.</li><li><b>Target Corelink renewals in September.</b> Support-driven churn makes their Q4 renewal cohort unusually open to switching.</li><li><b>Publish a TCO comparison vs. Meridian Labs</b> for 50+ seat deployments.</li><li><b>Escalate the Halcyon vertical threat</b> — healthcare compliance was the most requested gap in this quarter’s sales calls.</li></ul>'
  +'<div style="display:flex;gap:8px;margin-top:20px;border-top:1px solid var(--border);padding-top:16px;flex-wrap:wrap"><button class="btn btn-s btn-sm" data-act="copy" data-copy="doc">'+ic('copy',13)+'Copy report</button><button class="btn btn-s btn-sm" data-act="copy-toast" data-msg="Export started — we’ll notify you when it’s ready">'+ic('download',13)+'Download PDF</button></div></div>';
 }
 return '<div class="card doc"><h2>'+t.title+'</h2><div class="dmeta"><span>Prepared by '+a.name+'</span><span>'+t.created+'</span><span>Confidence: High</span></div>'
 +'<h3>Summary</h3><p>The task completed successfully. Findings were compiled from the workspace knowledge base and delivered to the configured destination. Highlights are listed below.</p>'
 +'<h3>Highlights</h3><ul><li>Volume and sentiment moved in line with the prior period; no anomalies detected.</li><li>Three items were flagged for follow-up and routed to the owning team.</li><li>Full structured output is available in the connected destination.</li></ul>'
 +'<div style="display:flex;gap:8px;margin-top:20px;border-top:1px solid var(--border);padding-top:16px"><button class="btn btn-s btn-sm" data-act="copy" data-copy="doc">'+ic('copy',13)+'Copy</button><button class="btn btn-s btn-sm" data-act="copy-toast" data-msg="Export started">'+ic('download',13)+'Download</button></div></div>';
}
function pgTask(){
 var t=taskById(S.taskId);
 if(!t)return pgTasks();
 var a=agent(t.agent);
 var tl=taskTimeline(t).map(function(s,i){var dc=s.s==='run'?'run':(s.s==='err'?'err':(s.s==='wait'?'':'ok'));
  return '<div class="tl-item" style="animation-delay:'+(i*0.06)+'s"><span class="tl-dot '+dc+'"></span><div class="tl-t">'+s.n+'</div><div class="tl-s">'+s.x+'</div><div class="tl-m">'+s.d+'</div></div>';}).join('');
 return '<button class="link" data-act="nav" data-r="tasks" style="margin-bottom:14px">'+ic('arrow-left',14)+'All tasks</button>'
 +'<div class="phead"><div><h1 style="font-size:22px">'+t.title+'</h1><p style="display:flex;gap:8px;align-items:center;margin-top:6px">'+badge(t.status)+'</p></div>'
 +'<div class="phead-a">'+(t.status==='failed'?'<button class="btn btn-p" data-act="retry">'+ic('rotate-cw',15)+'Retry</button>':'')+'<button class="btn btn-s" data-act="copy-toast" data-msg="Task duplicated to queue">'+ic('copy',15)+'Duplicate</button></div></div>'
 +'<div class="card" style="padding:16px 20px;margin-bottom:14px;display:flex;gap:28px;flex-wrap:wrap">'
 +[['Agent',a.name],['Started',t.created],['Completed',t.status==='completed'?'Aug 11, 08:26':'—'],['Duration',t.duration],['AI cost',t.cost]].map(function(m){return '<div><div style="font-size:11.5px;color:var(--text3);text-transform:uppercase;letter-spacing:.04em;font-weight:600">'+m[0]+'</div><div style="font-size:13.5px;font-weight:600;margin-top:3px">'+m[1]+'</div></div>';}).join('')
 +'</div>'
 +'<div class="grid-2" style="grid-template-columns:1fr 1.6fr;align-items:start"><div class="card" style="padding:20px"><div class="card-t" style="font-size:14px;margin-bottom:16px">Execution timeline</div><div class="tl">'+tl+'</div></div><div>'+taskDocRight(t)+'</div></div>';
}
function pgAnalytics(){
 var maxA=1;AGENTS.forEach(function(a){if(a.total>maxA)maxA=a.total;});
 var bars=AGENTS.slice().sort(function(a,b){return b.total-a.total;}).slice(0,6).map(function(a){return '<div class="hbar-row"><div style="font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+a.name+'</div><div class="hbar"><i data-w="'+Math.round(a.total/maxA*100)+'"></i></div><div class="v">'+a.total+' · '+a.success.toFixed(0)+'%</div></div>';}).join('');
 return phead('Analytics','Understand how your AI workforce performs.')
 +'<div class="toolbar"><div class="seg">'+[7,30,90].map(function(r){return '<button class="'+(S.anRange===r?'on':'')+'" data-act="chip" data-g="anRange" data-v="'+r+'">'+r+'d</button>';}).join('')+'</div>'
 +'<select class="select" style="width:170px" data-sel="an-agent" aria-label="Agent filter"><option value="all">All agents</option>'+AGENTS.map(function(a){return '<option value="'+a.id+'" '+(S.anAgent===a.id?'selected':'')+'>'+a.name+'</option>';}).join('')+'</select>'
 +'<select class="select" style="width:150px" data-sel="an-type" aria-label="Task type"><option>All task types</option><option>Research</option><option>Writing</option><option>Analysis</option><option>Support</option></select>'
 +'<select class="select" style="width:170px" data-sel="an-model" aria-label="Model"><option>All models</option><option>Claude Sonnet 4.5</option><option>GPT-4o</option><option>Gemini 2.5 Pro</option><option>Claude Haiku 4</option></select></div>'
 +'<div class="kpis">'+[['Total tasks','1,284','+18.7%'],['Success rate','97.8%','+2.1%'],['Avg execution time','6m 42s','−0.9%'],['Total AI spend','$842.40','−8.3%']].map(function(m){return '<div class="card metric"><div class="m-top"><span class="m-label">'+m[0]+'</span><span class="m-trend good">'+ic('arrow-up-right',12)+m[2]+'</span></div><div class="m-val">'+m[1]+'</div><div class="m-sub">vs. previous '+S.anRange+' days</div></div>';}).join('')+'</div>'
 +'<div class="card rv" style="margin-bottom:14px"><div class="card-h"><div><div class="card-t">Task volume</div><div class="card-s">Tasks executed per day</div></div><div class="legend"><span><i style="background:#4F46E5"></i>Tasks</span><span><i style="background:#0E8A5A"></i>Successful</span></div></div><div class="cwrap" id="anVol" style="min-height:240px"></div></div>'
 +'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">'
 +'<div class="card rv" style="padding:18px 20px"><div class="card-t" style="font-size:14px">Agent performance</div><div class="card-s" style="margin-bottom:12px">Tasks completed, 90 days</div>'+bars+'</div>'
 +'<div class="card rv"><div class="card-h"><div><div class="card-t">Cost over time</div><div class="card-s">Daily AI spend (USD)</div></div></div><div class="cwrap" id="anCost" style="min-height:220px"></div></div>'
 +'<div class="card rv" style="padding:18px 20px"><div class="card-t" style="font-size:14px">Model usage</div><div class="card-s" style="margin-bottom:14px">Share of tokens by model</div>'
 +'<div style="display:flex;align-items:center;gap:20px;flex-wrap:wrap">'+donut([{v:38,color:'#4F46E5'},{v:27,color:'#8B93F8'},{v:18,color:'#0E8A5A'},{v:11,color:'#C7CBFB'},{v:6,color:'#D5D6DA'}])
 +'<div style="font-size:12.5px;color:var(--text2);flex:1">'+[['#4F46E5','Claude Sonnet 4.5','38%'],['#8B93F8','GPT-4o','27%'],['#0E8A5A','Gemini 2.5 Pro','18%'],['#C7CBFB','Claude Haiku 4','11%'],['#D5D6DA','Other','6%']].map(function(l){return '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px"><i style="width:8px;height:8px;border-radius:50%;background:'+l[0]+'"></i>'+l[1]+'<b style="margin-left:auto;padding-left:14px" class="num">'+l[2]+'</b></div>';}).join('')+'</div></div></div></div>';
}
function pgActivity(){
 return phead('Activity','A chronological log of everything in your workspace.')
 +'<div class="toolbar"><div class="grow srch">'+ic('search',15)+'<input class="input" id="actSearch" placeholder="Search activity…" value="'+S.actq+'" data-q="actq" aria-label="Search activity"></div>'
 +'<div class="chips">'+['all','completed','running','failed'].map(function(f){return '<button class="chip '+(S.actf===f?'on':'')+'" data-act="chip" data-g="actf" data-v="'+f+'">'+(f==='all'?'All':f[0].toUpperCase()+f.slice(1))+'</button>';}).join('')+'</div></div>'
 +'<div class="card"><div id="actList">'+activityRows()+'</div>'
 +'<div id="actMore" style="padding:12px;text-align:center;border-top:1px solid var(--border);'+((!S.actMore&&S.actf==='all'&&!S.actq)?'':'display:none')+'"><button class="btn btn-g btn-sm" data-act="more-act">'+ic('chevron-down',14)+'Show yesterday</button></div></div>';
}
function pgAutomations(){
 return phead('Automations','Put recurring work on autopilot with multi-agent workflows.','<button class="btn btn-p" data-act="modal" data-m="newauto">'+ic('plus',15)+'Create automation</button>')
 +'<div class="auto-grid">'+AUTOMATIONS.map(function(a,idx){
  var chain=a.chain.map(function(c,i2){return (i2?'<span class="arr">'+ic('arrow-right',13)+'</span>':'')+'<span style="display:inline-flex;align-items:center;gap:7px;border:1px solid var(--border);border-radius:999px;padding:4px 10px 4px 5px;font-size:12px;font-weight:600;background:var(--surface2)">'+aAva(agent(c),'sm')+agent(c).name+'</span>';}).join('');
  return '<div class="card auto-card" style="animation-delay:'+(idx*0.05)+'s">'
  +'<div style="display:flex;align-items:flex-start;gap:12px"><div class="auto-ic">'+ic('workflow',16)+'</div><div style="flex:1;min-width:0"><div style="display:flex;align-items:center;gap:10px;justify-content:space-between"><div class="cell-t" style="font-size:14px">'+a.name+'</div><button class="sw" role="switch" aria-checked="'+a.on+'" aria-label="Toggle '+a.name+'" data-act="auto-tgl" data-id="'+a.id+'"></button></div><div class="cell-s" style="margin-top:2px">'+a.desc+'</div></div></div>'
  +'<div class="auto-chain">'+chain+'</div>'
  +'<div class="auto-f"><span>Last run <b>'+a.last+'</b></span><span>Next <b>'+(a.on?a.next:'—')+'</b></span><span><b>'+a.runs+'</b> runs · <b>'+a.rate+'</b></span><button class="ibtn" style="margin-left:auto;width:26px;height:26px" data-act="auto-menu" data-id="'+a.id+'" aria-label="Automation actions">'+ic('more-horizontal',15)+'</button></div></div>';}).join('')+'</div>';
}
function pgIntegrations(){
 var cats=['all','Communication','Productivity','Data','CRM','Storage','Developer tools'];
 var list=INTEGRATIONS.filter(function(i){return S.integ==='all'||i.cat===S.integ;});
 return phead('Integrations','Connect the tools your agents read from and write to.')
 +'<div class="toolbar"><div class="chips">'+cats.map(function(c){return '<button class="chip '+(S.integ===c?'on':'')+'" data-act="chip" data-g="integ" data-v="'+c+'">'+(c==='all'?'All':c)+'</button>';}).join('')+'</div></div>'
 +'<div class="int-grid">'+(list.length?list.map(function(i,idx){
  return '<div class="card int-card" style="animation-delay:'+(idx*0.04)+'s"><div class="int-top"><div class="int-ic" style="background:'+HUES[i.hue][0]+';color:'+HUES[i.hue][1]+'">'+ic(i.icon,18)+'</div><div><div class="cell-t" style="font-size:14px">'+i.name+'</div><div class="cell-s">'+i.cat+'</div></div></div>'
  +'<p>'+i.desc+'</p><div class="int-f">'+(i.on?'<span class="bd bd-g"><span class="dt"></span>Connected</span>':'<span style="font-size:12px;color:var(--text3)">Not connected</span>')
  +(i.on?'<button class="btn btn-s btn-sm" data-act="int-manage" data-id="'+i.id+'">Manage</button>':'<button class="btn btn-p btn-sm" data-act="connect" data-id="'+i.id+'">Connect</button>')+'</div></div>';}).join(''):empty('blocks','Nothing in this category','No integrations here yet — check another category.'))+'</div>';
}
function pgTeam(){
 return phead('Team','Manage who can access and configure this workspace.','<button class="btn btn-p" data-act="modal" data-m="invite">'+ic('user-plus',15)+'Invite member</button>')
 +'<div class="card"><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Member</th><th>Role</th><th>Status</th><th>Last active</th><th style="width:44px"></th></tr></thead><tbody>'
 +MEMBERS.map(function(m){return '<tr><td data-th="Member" class="no-lb"><div class="cell-main">'+uAva(m)+'<div><div class="cell-t">'+m.name+'</div><div class="cell-s">'+m.email+'</div></div></div></td>'
 +'<td data-th="Role">'+(m.role==='Owner'?'<span class="bd bd-i">Owner</span>':'<select class="select" style="height:28px;font-size:12.5px;width:110px" data-sel="role" data-id="'+m.id+'" aria-label="Role for '+m.name+'"><option '+(m.role==='Admin'?'selected':'')+'>Admin</option><option '+(m.role==='Member'?'selected':'')+'>Member</option><option '+(m.role==='Viewer'?'selected':'')+'>Viewer</option></select>')+'</td>'
 +'<td data-th="Status">'+badge(m.status==='Active'?'active':'invited')+'</td>'
 +'<td data-th="Last active" style="color:var(--text3)">'+m.last+'</td>'
 +'<td data-th="" class="no-lb" style="text-align:right"><button class="ibtn" style="width:28px;height:28px" data-act="member-menu" data-id="'+m.id+'" aria-label="Actions">'+ic('more-horizontal',15)+'</button></td></tr>';}).join('')
 +'</tbody></table></div></div>';
}
function pgKnowledge(){
 return phead('Knowledge','Sources your agents can search and cite.','<button class="btn btn-p" data-act="modal" data-m="source">'+ic('plus',15)+'Add source</button>')
 +'<div class="card">'+KNOWLEDGE.map(function(k,idx){
  return '<div class="act-row"><span class="ava" style="--ab:'+HUES[k.hue][0]+';--af:'+HUES[k.hue][1]+'">'+ic(k.icon,16)+'</span><div class="act-tx" style="white-space:normal"><b>'+k.name+'</b><div class="cell-s">'+k.src+' · '+k.docs+'</div></div>'
  +(k.st==='sync'?'<span class="bd bd-a"><span class="dt"></span>Syncing</span>':'<span class="bd bd-g"><span class="dt"></span>Synced</span>')
  +'<span style="font-size:12px;color:var(--text3);width:120px;text-align:right">'+k.sync+'</span>'
  +'<button class="ibtn" style="width:28px;height:28px" data-act="ks-sync" data-i="'+idx+'" aria-label="Re-sync '+k.name+'">'+ic('rotate-cw',14)+'</button></div>';}).join('')
 +'<div style="padding:12px 20px;border-top:1px solid var(--border);font-size:12.5px;color:var(--text3);display:flex;gap:7px;align-items:center">'+ic('info',13)+'Agents cite these sources in their outputs. Stale sources are re-indexed automatically.</div></div>';
}
function settingsSection(){
 var T=S.setTab;
 if(T==='general')return '<h3>General</h3><p class="dsc">Basic information about this workspace.</p>'
  +'<div class="f-row"><label class="label" for="g1">Workspace name</label><input class="input" id="g1" value="Northwind Inc"></div>'
  +'<div class="f-2 f-row"><div><label class="label" for="g2">URL slug</label><input class="input" id="g2" value="northwind"></div><div><label class="label" for="g3">Timezone</label><select class="select" id="g3"><option>Europe/Berlin (CET)</option><option selected>UTC</option><option>America/New_York (ET)</option></select></div></div>'
  +'<div style="display:flex;justify-content:flex-end"><button class="btn btn-p" data-act="copy-toast" data-msg="Workspace settings saved">Save changes</button></div>';
 if(T==='workspace')return '<h3>Workspace defaults</h3><p class="dsc">Defaults applied to new agents and tasks.</p>'
  +'<div class="f-2 f-row"><div><label class="label">Default model</label><select class="select"><option selected>Claude Sonnet 4.5</option><option>GPT-4o</option><option>Gemini 2.5 Pro</option></select></div><div><label class="label">Task timeout</label><select class="select"><option>15 minutes</option><option selected>30 minutes</option><option>60 minutes</option></select></div></div>'
  +'<div class="set-row"><div><div class="l">Automatic retries</div><div class="s">Retry failed tasks once before alerting</div></div><button class="sw" role="switch" aria-checked="'+S.sw.retry+'" data-act="sw" data-k="retry"></button></div>'
  +'<div class="set-row"><div><div class="l">Auto-archive idle tasks</div><div class="s">Archive tasks with no activity for 14 days</div></div><button class="sw" role="switch" aria-checked="'+S.sw.archive+'" data-act="sw" data-k="archive"></button></div>';
 if(T==='members')return '<h3>Members</h3><p class="dsc">'+MEMBERS.length+' people in this workspace.</p>'
  +MEMBERS.map(function(m){return '<div class="set-row"><div style="display:flex;gap:10px;align-items:center">'+uAva(m)+'<div><div class="l">'+m.name+'</div><div class="s">'+m.email+'</div></div></div><span class="bd '+(m.role==='Owner'?'bd-i':'bd-n')+'">'+m.role+'</span></div>';}).join('')
  +'<div style="margin-top:16px"><button class="btn btn-p btn-sm" data-act="modal" data-m="invite">'+ic('user-plus',14)+'Invite member</button></div>';
 if(T==='billing')return '<h3>Billing</h3><p class="dsc">Plan, usage and invoices.</p>'
  +'<div style="border:1px solid var(--accent-bd);background:var(--accent-soft);border-radius:10px;padding:14px 16px;display:flex;align-items:center;gap:14px;margin-bottom:18px;flex-wrap:wrap"><div style="flex:1"><div style="font-weight:700">Scale plan</div><div style="font-size:12.5px;color:var(--text2)">$249 / month · renews Sep 1, 2026</div></div><button class="btn btn-s btn-sm" data-act="copy-toast" data-msg="Our sales team will reach out shortly">Change plan</button></div>'
  +'<div class="label">Token usage</div><div class="prog" style="margin-bottom:6px"><i style="width:62%"></i></div><div class="hint" style="margin-bottom:16px">6.2M of 10M tokens used this cycle</div>'
  +'<div class="label">AI spend</div><div class="prog" style="margin-bottom:6px"><i style="width:70%;background:var(--amber)"></i></div><div class="hint" style="margin-bottom:20px">$842.40 of $1,200 budget</div>'
  +'<div class="label">Invoices</div>'+[['INV-0042','Aug 1, 2026','$249.00'],['INV-0041','Jul 1, 2026','$249.00'],['INV-0040','Jun 1, 2026','$249.00']].map(function(i){return '<div class="set-row"><div><div class="l">'+i[0]+'</div><div class="s">'+i[1]+'</div></div><div style="display:flex;align-items:center;gap:12px"><span class="num" style="font-weight:600">'+i[2]+'</span><span class="bd bd-g">Paid</span><button class="ibtn" style="width:28px;height:28px" data-act="copy-toast" data-msg="Downloading '+i[0]+'…" aria-label="Download '+i[0]+'">'+ic('download',15)+'</button></div></div>';}).join('');
 if(T==='security')return '<h3>Security</h3><p class="dsc">Access and session controls.</p>'
  +'<div class="set-row"><div><div class="l">SAML single sign-on</div><div class="s">Okta configured · 5 members enrolled</div></div><button class="sw" role="switch" aria-checked="'+S.sw.sso+'" data-act="sw" data-k="sso"></button></div>'
  +'<div class="set-row"><div><div class="l">Enforce two-factor auth</div><div class="s">Required for all members with edit access</div></div><button class="sw" role="switch" aria-checked="'+S.sw.tfa+'" data-act="sw" data-k="tfa"></button></div>'
  +'<div class="set-row"><div><div class="l">Session length</div><div class="s">Members are signed out after inactivity</div></div><select class="select" style="width:130px"><option>7 days</option><option selected>14 days</option><option>30 days</option></select></div>'
  +'<div class="label" style="margin-top:18px">Active sessions</div>'
  +'<div class="set-row"><div><div class="l">MacBook Pro · Berlin</div><div class="s">This device · Chrome on macOS</div></div><span class="bd bd-g">Current</span></div>'
  +'<div class="set-row"><div><div class="l">iPhone 15 · Berlin</div><div class="s">Last active 2 h ago</div></div><button class="btn btn-g btn-sm" data-act="copy-toast" data-msg="Session revoked">Revoke</button></div>';
 if(T==='notifications')return '<h3>Notifications</h3><p class="dsc">Choose what you hear about, and where.</p>'
  +[['notifDone','Task completed','When any agent finishes a task'],['notifFail','Task failed','Immediate alert on failures or errors'],['notifDigest','Weekly digest','Monday summary of workspace activity'],['notifUsage','Usage alerts','At 60%, 80% and 100% of budget'],['notifMention','Mentions & comments','When a teammate mentions you']].map(function(n){return '<div class="set-row"><div><div class="l">'+n[1]+'</div><div class="s">'+n[2]+'</div></div><button class="sw" role="switch" aria-checked="'+S.sw[n[0]]+'" data-act="sw" data-k="'+n[0]+'"></button></div>';}).join('');
 return '<h3>API</h3><p class="dsc">Programmatic access to your workspace.</p>'
 +'<div class="label">Production key</div>'
 +'<div style="display:flex;gap:8px"><input class="input" style="font-family:ui-monospace,Menlo,monospace;font-size:12.5px" type="password" value="nova_live_sk_9f27c1ab44e08d3f6a1c" id="apikey" readonly><button class="btn btn-s" data-act="key-eye" aria-label="Reveal key">'+ic('eye',15)+'</button><button class="btn btn-s" data-act="copy" data-copy="key">'+ic('copy',15)+'Copy</button></div>'
 +'<div class="hint" style="margin-bottom:18px">Rate limit: 600 req/min · Full reference at docs.nova.ai</div>'
 +'<div style="border:1px solid #F2D4D4;background:#FDFAFA;border-radius:10px;padding:14px 16px"><div style="font-weight:700;color:var(--red-t);font-size:13px">Danger zone</div><p style="font-size:12.5px;color:var(--text2);margin:4px 0 12px">Regenerating immediately invalidates the current key.</p><button class="btn btn-d btn-sm" style="border:1px solid #F2D4D4" data-act="modal" data-m="regen">'+ic('key-round',14)+'Regenerate key</button></div>';
}
function pgSettings(){
 var nav=['general','workspace','members','billing','security','notifications','api'].map(function(t){
  var ico={general:'settings',workspace:'building-2',members:'users',billing:'credit-card',security:'shield-check',notifications:'bell',api:'code'}[t];
  return '<button class="'+(S.setTab===t?'on':'')+'" data-act="set-tab" data-t="'+t+'">'+ic(ico,15)+(t[0].toUpperCase()+t.slice(1))+'</button>';}).join('');
 return phead('Settings','Configure your workspace, team and platform preferences.')
 +'<div class="set-grid"><nav class="set-nav" aria-label="Settings">'+nav+'</nav><div class="card set-card" id="setCard">'+settingsSection()+'</div></div>';
}
/* ============ MODALS ============ */
function openModal(inner,lg){
 $('#modal-root').innerHTML='<div class="mwrap" data-act="mbg"><div class="modal '+(lg?'lg':'')+'" role="dialog" aria-modal="true">'+inner+'</div></div>';
 var f=$('#modal-root input');
 if(f)f.focus();
}
function closeModal(){$('#modal-root').innerHTML='';}
function mHead(t,s){return '<div class="m-head"><div><div class="m-title">'+t+'</div><div class="m-sub">'+s+'</div></div><button class="ibtn" data-act="mclose" aria-label="Close">'+ic('x',17)+'</button></div>';}
function mNewTask(){
 openModal(mHead('New task','Assign work to one of your agents.')+'<div class="m-body">'
 +'<div class="f-row"><label class="label" for="nt-t">Task name</label><input class="input" id="nt-t" placeholder="e.g. Summarize this week’s churn drivers"></div>'
 +'<div class="f-row"><label class="label" for="nt-d">Description <span style="color:var(--text3);font-weight:400">(optional)</span></label><textarea class="input" id="nt-d" rows="3" placeholder="Give the agent context, sources and expected output format…"></textarea></div>'
 +'<div class="f-2"><div><label class="label" for="nt-a">Agent</label><select class="select" id="nt-a">'+AGENTS.map(function(a){return '<option value="'+a.id+'">'+a.name+'</option>';}).join('')+'</select></div>'
 +'<div><label class="label" for="nt-w">When</label><select class="select" id="nt-w"><option>Run now</option><option>Schedule for later</option></select></div></div></div>'
 +'<div class="m-foot"><button class="btn btn-g" data-act="mclose">Cancel</button><button class="btn btn-p" data-act="msubmit" data-kind="task" id="ntBtn">'+ic('play',14)+'Start task</button></div>');
}
function mNewAgent(){
 openModal(mHead('Create agent','Define a new member of your AI workforce.')+'<div class="m-body">'
 +'<div class="f-row"><label class="label" for="na-n">Agent name</label><input class="input" id="na-n" placeholder="e.g. Pricing Analyst"></div>'
 +'<div class="f-row"><label class="label">Icon</label><div class="chips" id="iconPick">'+['search','pen-line','bar-chart-3','life-buoy','target','shield-check','database','sparkles'].map(function(i2){return '<button class="chip '+(S.pickIcon===i2?'on':'')+'" data-act="icon-pick" data-v="'+i2+'" style="width:34px;justify-content:center;padding:0" aria-label="Icon">'+ic(i2,15)+'</button>';}).join('')+'</div></div>'
 +'<div class="f-row"><label class="label" for="na-m">Model</label><select class="select" id="na-m"><option>Claude Sonnet 4.5</option><option>Claude Opus 4.1</option><option>GPT-4o</option><option>Gemini 2.5 Pro</option></select></div>'
 +'<div class="f-row"><label class="label" for="na-d">What should this agent do?</label><textarea class="input" id="na-d" rows="3" placeholder="Describe its responsibility, sources and output style…"></textarea></div></div>'
 +'<div class="m-foot"><button class="btn btn-g" data-act="mclose">Cancel</button><button class="btn btn-p" data-act="msubmit" data-kind="agent">'+ic('bot',14)+'Create agent</button></div>');
}
function mEditAgent(){
 var a=agent(S.agentId);
 openModal(mHead('Edit agent','Update '+a.name+'’s definition.')+'<div class="m-body">'
 +'<div class="f-row"><label class="label" for="ea-n">Agent name</label><input class="input" id="ea-n" value="'+a.name+'"></div>'
 +'<div class="f-row"><label class="label" for="ea-m">Model</label><select class="select" id="ea-m">'+['Claude Sonnet 4.5','Claude Opus 4.1','GPT-4o','GPT-4.1','Gemini 2.5 Pro'].map(function(m){return '<option '+(m===a.model?'selected':'')+'>'+m+'</option>';}).join('')+'</select></div>'
 +'<div class="f-row"><label class="label" for="ea-d">Description</label><textarea class="input" id="ea-d" rows="3">'+a.desc+'</textarea></div></div>'
 +'<div class="m-foot"><button class="btn btn-g" data-act="mclose">Cancel</button><button class="btn btn-p" data-act="msubmit" data-kind="editagent">Save changes</button></div>');
}
function mAutoHTML(){
 var A=S.auto,steps=['Details','Trigger','Actions & output'],body='';
 if(S.autoStep===1){
  body='<div class="f-row"><label class="label" for="au-n">Automation name</label><input class="input" id="au-n" value="'+A.name+'" placeholder="e.g. Weekly competitor report"></div>'
  +'<div class="f-row"><label class="label" for="au-d">Description <span style="color:var(--text3);font-weight:400">(optional)</span></label><input class="input" id="au-d" value="'+A.desc+'" placeholder="What does this automation achieve?"></div>';
 }else if(S.autoStep===2){
  body='<div class="f-row"><label class="label">Trigger</label><div class="seg" style="width:100%;display:flex">'+['schedule','event','manual'].map(function(t){return '<button style="flex:1" class="'+(A.trig===t?'on':'')+'" data-act="trig" data-t="'+t+'">'+(t[0].toUpperCase()+t.slice(1))+'</button>';}).join('')+'</div></div>';
  if(A.trig==='schedule'){
   body+='<div class="f-2"><div><label class="label" for="au-f">Repeat</label><select class="select" id="au-f" data-sel="freq"><option '+(A.freq==='daily'?'selected':'')+'>Daily</option><option '+(A.freq==='weekly'?'selected':'')+'>Weekly</option><option '+(A.freq==='monthly'?'selected':'')+'>Monthly</option></select></div>'
   +(A.freq==='weekly'?'<div><label class="label" for="au-day">On</label><select class="select" id="au-day">'+['Monday','Tuesday','Wednesday','Thursday','Friday'].map(function(d){return '<option '+(A.day===d?'selected':'')+'>'+d+'</option>';}).join('')+'</select></div>':'<div><label class="label">&nbsp;</label><div class="hint" style="margin-top:9px">Runs automatically</div></div>')
   +'</div><div class="f-2" style="margin-top:12px"><div><label class="label" for="au-time">At</label><input class="input" id="au-time" type="time" value="'+A.time+'"></div></div>';
  }else if(A.trig==='event'){
   body+='<div class="f-row"><label class="label" for="au-ev">When this happens</label><select class="select" id="au-ev"><option value="task_failed" '+(A.event==='task_failed'?'selected':'')+'>Any task fails</option><option value="form" '+(A.event==='form'?'selected':'')+'>Demo form submitted (HubSpot)</option><option value="mention" '+(A.event==='mention'?'selected':'')+'>Agent mentioned in Slack</option></select></div>';
  }else{
   body+='<p class="hint">This automation only runs when triggered manually from the dashboard or API.</p>';
  }
 }else{
  body='<div class="f-row"><label class="label">Agent sequence</label>'
  +'<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:10px">'+A.chain.map(function(c,i){return (i?'<span style="color:var(--border2)">'+ic('arrow-right',13)+'</span>':'')+'<span style="display:inline-flex;align-items:center;gap:7px;border:1px solid var(--border);border-radius:999px;padding:4px 6px 4px 5px;font-size:12px;font-weight:600;background:var(--surface2)">'+aAva(agent(c),'sm')+agent(c).name+'<button class="ibtn" style="width:18px;height:18px" data-act="chain-rm" data-a="'+c+'" aria-label="Remove">'+ic('x',12)+'</button></span>';}).join('')+'</div>'
  +'<div class="chips">'+AGENTS.filter(function(a){return A.chain.indexOf(a.id)<0;}).map(function(a){return '<button class="chip" data-act="chain-add" data-a="'+a.id+'">'+ic('plus',12)+a.name+'</button>';}).join('')+'</div></div>'
  +'<div class="f-row"><label class="label" for="au-out">Output destination</label><select class="select" id="au-out"><option value="slack">Slack · #research</option><option value="notion">Notion · Reports page</option><option value="email">Email digest</option><option value="dash">Dashboard only</option></select></div>';
 }
 openModal('<div class="m-head"><div><div class="m-title">Create automation</div><div class="m-sub">Step '+S.autoStep+' of 3 — '+steps[S.autoStep-1]+'</div></div><button class="ibtn" data-act="mclose" aria-label="Close">'+ic('x',17)+'</button></div>'
 +'<div style="padding:14px 24px 0"><div class="prog"><i style="width:'+(S.autoStep/3*100)+'%"></i></div></div>'
 +'<div class="m-body">'+body+'</div>'
 +'<div class="m-foot"><button class="btn btn-g" data-act="mclose">Cancel</button>'
 +(S.autoStep>1?'<button class="btn btn-s" data-act="auto-step" data-d="-1">'+ic('arrow-left',14)+'Back</button>':'')
 +(S.autoStep<3?'<button class="btn btn-p" data-act="auto-step" data-d="1">Next '+ic('arrow-right',14)+'</button>':'<button class="btn btn-p" data-act="msubmit" data-kind="auto">'+ic('workflow',14)+'Create automation</button>')+'</div>');
}
function mInvite(){
 openModal(mHead('Invite member','They’ll get an email with a join link.')+'<div class="m-body">'
 +'<div class="f-row"><label class="label" for="iv-e">Work email</label><input class="input" id="iv-e" type="email" placeholder="teammate@northwind.io"></div>'
 +'<div class="f-row"><label class="label" for="iv-r">Role</label><select class="select" id="iv-r"><option>Member</option><option>Admin</option><option>Viewer</option></select></div>'
 +'<p class="hint">Members can create tasks · Admins also manage agents and integrations · Viewers have read-only access.</p></div>'
 +'<div class="m-foot"><button class="btn btn-g" data-act="mclose">Cancel</button><button class="btn btn-p" data-act="msubmit" data-kind="invite">'+ic('send',14)+'Send invite</button></div>');
}
function mSource(){
 openModal(mHead('Add knowledge source','Give your agents more ground truth.')+'<div class="m-body">'
 +'<div class="f-row"><label class="label" for="ks-n">Source name</label><input class="input" id="ks-n" placeholder="e.g. Q3 sales deck folder"></div>'
 +'<div class="f-2"><div><label class="label" for="ks-t">Type</label><select class="select" id="ks-t"><option>Notion</option><option>Google Drive</option><option>GitHub</option><option>Website crawl</option></select></div><div><label class="label" for="ks-u">URL</label><input class="input" id="ks-u" placeholder="https://…"></div></div></div>'
 +'<div class="m-foot"><button class="btn btn-g" data-act="mclose">Cancel</button><button class="btn btn-p" data-act="msubmit" data-kind="source">'+ic('book-open',14)+'Add source</button></div>');
}
function mShortcuts(){
 openModal(mHead('Keyboard shortcuts','Move around NOVA without touching the mouse.')+'<div class="m-body">'
 +[['⌘ K','Command palette'],['N','New task'],['Esc','Close dialogs & popovers'],['↑ ↓','Navigate palette results'],['Enter','Open selected result']].map(function(s){return '<div class="set-row"><div class="l">'+s[1]+'</div><span class="kbd">'+s[0]+'</span></div>';}).join('')+'</div>');
}
function mRegen(){
 openModal(mHead('Regenerate API key?','Your current key stops working immediately.')+'<div class="m-body"><p style="font-size:13.5px;color:var(--text2);line-height:1.6">Any services using <code style="background:var(--field);border:1px solid var(--border);border-radius:5px;padding:1px 5px;font-size:12px">nova_live_sk_…</code> will start returning 401 errors. Update your deployments after regenerating.</p></div>'
 +'<div class="m-foot"><button class="btn btn-g" data-act="mclose">Cancel</button><button class="btn" style="background:var(--red);color:#fff" data-act="msubmit" data-kind="regen">Regenerate key</button></div>');
}
/* ============ POPOVERS / TOASTS / PALETTE ============ */
var popEl=null,popOwner=null;
function closePop(){if(popEl){popEl.remove();popEl=null;popOwner=null;}}
function openPop(owner,html,w){
 closePop();popOwner=owner;w=w||240;
 var r=owner.getBoundingClientRect();
 popEl=document.createElement('div');popEl.className='pop';popEl.style.width=w+'px';popEl.innerHTML=html;
 document.body.appendChild(popEl);
 var left=r.right-w,top=r.bottom+6;
 left=Math.max(8,Math.min(left,window.innerWidth-w-8));
 if(top+popEl.offsetHeight>window.innerHeight-8)top=r.top-popEl.offsetHeight-6;
 popEl.style.left=left+'px';popEl.style.top=Math.max(8,top)+'px';
}
function toast(msg,type,sub){
 type=type||'success';
 var el=document.createElement('div');el.className='toast t-'+type;
 el.innerHTML='<span class="t-ic">'+ic(type==='success'?'circle-check':(type==='error'?'circle-alert':'info'),15)+'</span><div class="t-tx">'+msg+(sub?'<div class="t-sub">'+sub+'</div>':'')+'</div><button class="t-x" data-act="toast-x" aria-label="Dismiss">'+ic('x',13)+'</button>';
 $('#toasts').appendChild(el);
 later(function(){el.classList.add('out');later(function(){if(el.parentNode)el.remove();},260);},4200);
}
var palItems=[],palIdx=0;
function palData(){
 var out=[];
 var pages=['overview','agents','tasks','automations','activity','analytics','team','integrations','knowledge','settings'];
 var pic={overview:'layout-dashboard',agents:'bot',tasks:'list-checks',automations:'workflow',activity:'activity',analytics:'bar-chart-3',team:'users',integrations:'blocks',knowledge:'book-open',settings:'settings'};
 pages.forEach(function(r){out.push({g:'Pages',l:ROUTE_LABEL[r],ic:pic[r],fn:function(){navigate(r);}});});
 out.push({g:'Actions',l:'New task',ic:'plus',fn:function(){closePal();mNewTask();}});
 out.push({g:'Actions',l:'Create agent',ic:'bot',fn:function(){closePal();S.pickIcon='search';mNewAgent();}});
 out.push({g:'Actions',l:'Create automation',ic:'workflow',fn:function(){closePal();S.autoStep=1;S.auto={name:'',desc:'',trig:'schedule',freq:'weekly',time:'09:00',day:'Monday',event:'task_failed',chain:['a1'],dest:'slack'};mAutoHTML();}});
 out.push({g:'Actions',l:'Invite teammate',ic:'user-plus',fn:function(){closePal();mInvite();}});
 AGENTS.forEach(function(a){out.push({g:'Agents',l:a.name,ic:a.icon,fn:function(){navigate('agent',{agentId:a.id});}});});
 TASKS.slice(0,5).forEach(function(t){out.push({g:'Tasks',l:t.title,ic:'list-checks',fn:function(){navigate('task',{taskId:t.id});}});});
 return out;
}
function renderPal(q){
 palItems=palData().filter(function(i){return !q||i.l.toLowerCase().indexOf(q)>-1;});palIdx=0;
 var groups={},order=[];
 palItems.forEach(function(i,x){if(!groups[i.g]){groups[i.g]=[];order.push(i.g);}groups[i.g].push({it:i,x:x});});
 if(!palItems.length){$('#palList').innerHTML='<div style="padding:26px;text-align:center;color:var(--text3);font-size:13px">No results for “'+q+'”</div>';return;}
 var html='';
 order.forEach(function(g){html+='<div class="pal-g">'+g+'</div>';
  groups[g].forEach(function(e){html+='<button class="pal-item '+(e.x===palIdx?'on':'')+'" data-pal="'+e.x+'">'+ic(e.it.ic,15)+'<span>'+e.it.l+'</span></button>';});});
 $('#palList').innerHTML=html;
}
function palHi(){$$('.pal-item').forEach(function(el){el.classList.toggle('on',+el.getAttribute('data-pal')===palIdx);});var on=$('.pal-item.on');if(on)on.scrollIntoView({block:'nearest'});}
function openPal(){
 $('#modal-root').innerHTML='<div class="pal" data-act="palbg"><div class="pal-box" role="dialog" aria-modal="true" aria-label="Command palette">'
 +'<div class="pal-in">'+ic('search',16)+'<input id="palIn" placeholder="Search pages, agents, tasks and actions…" autocomplete="off"><span class="kbd">Esc</span></div>'
 +'<div class="pal-list" id="palList"></div>'
 +'<div class="pal-foot"><span><span class="kbd">↑↓</span> navigate</span><span><span class="kbd">↵</span> open</span><span style="margin-left:auto">NOVA v3.0</span></div></div></div>';
 renderPal('');
 var inp=$('#palIn');inp.focus();
 inp.addEventListener('input',function(e){renderPal(e.target.value.toLowerCase());});
 inp.addEventListener('keydown',function(e){
  if(e.key==='ArrowDown'){e.preventDefault();palIdx=Math.min(palItems.length-1,palIdx+1);palHi();}
  else if(e.key==='ArrowUp'){e.preventDefault();palIdx=Math.max(0,palIdx-1);palHi();}
  else if(e.key==='Enter'&&palItems[palIdx]){closePal();palItems[palIdx].fn();}
 });
 $('#palList').addEventListener('click',function(e){var b=e.target.closest('[data-pal]');if(b){closePal();palItems[+b.getAttribute('data-pal')].fn();}});
}
function closePal(){if($('.pal'))$('#modal-root').innerHTML='';}
/* ============ SIMULATION ============ */
var simTimer=null;
function stopSim(){if(simTimer){clearInterval(simTimer);simTimer=null;}}
function startSim(a){
 stopSim();a.status='running';a.progress=6;a.task='Preparing analysis brief';a.eta='—';a._m1=false;a._m2=false;
 toast('Task started — '+a.name,'info','You’ll be notified when it completes.');
 ACTIVITY.unshift({day:'Today',t:nowHM(),a:a.id,tx:'started',task:'Analysis brief',st:'running'});
 if(!STREAMS[a.id])STREAMS[a.id]=[];
 STREAMS[a.id].push({t:nowHM(),tx:'Started new analysis brief',k:'run'});
 simTimer=setInterval(function(){
  a.progress=Math.min(100,a.progress+2+Math.random()*5);
  if(!a._m1&&a.progress>40){a._m1=true;STREAMS[a.id].push({t:nowHM(),tx:'Collected sources and outlined brief',k:'ok'});}
  if(!a._m2&&a.progress>75){a._m2=true;STREAMS[a.id].push({t:nowHM(),tx:'Validating findings against knowledge base',k:'ok'});}
  if(a.progress>=100){
   stopSim();a.status='idle';a.task=null;a.progress=0;a.last='Just now';a.lastMin=0;a.today++;
   ACTIVITY.unshift({day:'Today',t:nowHM(),a:a.id,tx:'completed',task:'Analysis brief',st:'completed'});
   STREAMS[a.id].push({t:nowHM(),tx:'Task completed — output delivered',k:'ok'});
   toast(a.name+' completed the task','success','Output is ready to review.');
  }
  if(S.route==='agent'&&S.agentId===a.id&&!$('.pal')&&!$('#modal-root .modal'))render(true);
 },420);
}
/* ============ CHART MOUNTERS ============ */
function mountMain(){
 var wrap=$('#mainChart');if(!wrap)return;
 var rows=ACT.slice(-S.range);
 buildChart(wrap,[
  {name:'Tasks',color:'#4F46E5',vals:rows.map(function(r){return r.total;}),fill:true},
  {name:'Successful',color:'#0E8A5A',vals:rows.map(function(r){return r.success;})},
  {name:'Failed',color:'#DC2626',vals:rows.map(function(r){return r.failed;}),w:1.4}
 ],rows.map(function(r){return fmtD(r.d);}),{H:252});
}
function anFactor(){
 if(S.anAgent==='all')return 1;
 var sum=0;AGENTS.forEach(function(a){sum+=a.total;});
 return (agent(S.anAgent).total/sum)*1.15;
}
function mountAnalytics(){
 var f=anFactor(),rows=ACT.slice(-S.anRange);
 var v=$('#anVol');
 if(v)buildChart(v,[
  {name:'Tasks',color:'#4F46E5',vals:rows.map(function(r){return Math.round(r.total*f);}),fill:true},
  {name:'Successful',color:'#0E8A5A',vals:rows.map(function(r){return Math.round(r.success*f);})}
 ],rows.map(function(r){return fmtD(r.d);}),{H:236});
 var c=$('#anCost');
 if(c)buildChart(c,[{name:'Spend',color:'#B45309',vals:SPEND.slice(-S.anRange).map(function(x){return +(x*f).toFixed(1);}),fill:true,fillOp:0.1}],
  rows.map(function(r){return fmtD(r.d);}),{H:210,PL:46,yFmt:function(v){return '$'+v;},tipFmt:function(v){return '$'+v.toFixed(2);}});
}
/* ============ RENDER / ROUTER ============ */
var PAGE_FN={
 overview:pgOverview,agents:pgAgents,agent:pgAgent,tasks:pgTasks,task:pgTask,
 analytics:pgAnalytics,activity:pgActivity,automations:pgAutomations,integrations:pgIntegrations,
 team:pgTeam,knowledge:pgKnowledge,settings:pgSettings
};
function bootSkeleton(){
 return '<div class="phead"><div>'+sk('220px',26)+'<div style="margin-top:10px">'+sk('300px',13)+'</div></div></div>'
 +'<div class="kpis">'+[0,1,2,3].map(function(){return '<div class="card metric">'+sk('70px',12)+'<div style="margin:14px 0 8px">'+sk('90px',24)+'</div>'+sk('100%',10)+'</div>';}).join('')+'</div>'
 +'<div class="card" style="height:320px;padding:20px">'+sk('140px',14)+'<div style="margin-top:24px">'+sk('100%',220,10)+'</div></div>';
}
function render(soft){
 if(!soft)clearTimers();
 try{
  $('#sidebar').innerHTML=sidebarHTML();
  $('#topbar').innerHTML=topbarHTML();
  if(S.boot&&S.route==='overview'){
   $('#view').innerHTML='<div class="vwrap">'+bootSkeleton()+'</div>';
   later(function(){S.boot=false;if(S.route==='overview')render(true);},600);
   return;
  }
  $('#view').innerHTML='<div class="vwrap">'+(PAGE_FN[S.route]||pgOverview)()+'</div>';
  if(S.route==='overview'){mountMain();$$('.m-val[data-cv]').forEach(countUp);}
  if(S.route==='analytics'){mountAnalytics();mountDonuts();mountBars();}
  mountReveal();
  placeInd();
  if(S.route==='tasks')updateSelBar();
 }catch(err){
  $('#view').innerHTML='<div class="card">'+empty('circle-alert','Something went wrong','A rendering error occurred. Your data is safe — try reloading the view.','<button class="btn btn-p btn-sm" data-act="reload-view">'+ic('rotate-cw',14)+'Reload</button>')+'</div>';
  if(window.console)console.error(err);
 }
}
function navigate(r,extra){
 clearTimers();stopSim();closePop();
 S.route=r;if(extra)for(var k in extra)S[k]=extra[k];
 $('#sidebar').classList.remove('open');$('#scrim').classList.remove('on');
 render();window.scrollTo(0,0);
}
/* ============ EVENTS ============ */
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-act]');
 if(!t){if(popEl&&!e.target.closest('.pop'))closePop();return;}
 var a=t.getAttribute('data-act');
 function stop(){e.stopPropagation();}
 switch(a){
 case 'nav':navigate(t.getAttribute('data-r'));break;
 case 'drawer':$('#sidebar').classList.add('open');$('#scrim').classList.add('on');break;
 case 'scrim':$('#sidebar').classList.remove('open');$('#scrim').classList.remove('on');break;
 case 'palette':openPal();break;
 case 'palbg':if(e.target===t)closePal();break;
 case 'mbg':if(e.target===t)closeModal();break;
 case 'mclose':closeModal();break;
 case 'reload-view':render(true);break;
 case 'bell':
  stop();
  if(popOwner===t){closePop();break;}
  openPop(t,'<div class="pop-head"><b style="font-size:13px">Notifications</b><button class="link" style="font-size:12px" data-act="mread">Mark all read</button></div><div style="max-height:340px;overflow:auto">'+NOTIFS.map(function(n){return '<div class="notif '+(n.un?'unread':'')+'"><span class="ava sm" style="--ab:'+HUES[n.hue][0]+';--af:'+HUES[n.hue][1]+'">'+ic(n.ic,13)+'</span><div><div class="tx">'+n.tx+'</div><div class="tm">'+n.tm+'</div></div></div>';}).join('')+'</div>',340);
  break;
 case 'mread':NOTIFS.forEach(function(n){n.un=false;});closePop();render(true);toast('All notifications marked as read','info');break;
 case 'help':
  stop();
  if(popOwner===t){closePop();break;}
  openPop(t,'<button class="pop-item" data-act="copy-toast" data-msg="Opening documentation…">'+ic('book-open',15)+'Documentation</button><button class="pop-item" data-act="modal" data-m="shortcuts">'+ic('keyboard',15)+'Keyboard shortcuts</button><button class="pop-item" data-act="copy-toast" data-msg="v3.0 — shipped Aug 11, 2026">'+ic('history',15)+'Changelog</button><div class="pop-sep"></div><button class="pop-item" data-act="copy-toast" data-msg="Support request created — we reply within 4h">'+ic('message-circle',15)+'Contact support</button>',230);
  break;
 case 'user':
  stop();
  if(popOwner===t){closePop();break;}
  openPop(t,'<div style="padding:10px 12px"><b style="font-size:13px">Alex Rivera</b><div style="font-size:12px;color:var(--text3)">alex@northwind.io</div></div><div class="pop-sep"></div><button class="pop-item" data-act="nav" data-r="settings">'+ic('settings',15)+'Workspace settings</button><button class="pop-item" data-act="modal" data-m="shortcuts">'+ic('keyboard',15)+'Keyboard shortcuts</button><div class="pop-sep"></div><button class="pop-item danger" data-act="copy-toast" data-msg="Signed out of other devices">'+ic('log-out',15)+'Sign out</button>',230);
  break;
 case 'range':
  S.range=+t.getAttribute('data-r');
  $$('.seg [data-act="range"]').forEach(function(b){b.classList.toggle('on',+b.getAttribute('data-r')===S.range);});
  var mw=$('#mainChart');if(mw)mw.innerHTML='<div class="cloading"></div>';
  later(mountMain,420);
  break;
 case 'aview':
  S.agentView=t.getAttribute('data-v');render(true);break;
 case 'modal':{
  stop();
  var m=t.getAttribute('data-m');
  if(m==='newtask')mNewTask();
  else if(m==='newagent'){S.pickIcon='search';mNewAgent();}
  else if(m==='editagent')mEditAgent();
  else if(m==='invite')mInvite();
  else if(m==='source')mSource();
  else if(m==='shortcuts')mShortcuts();
  else if(m==='regen')mRegen();
  else if(m==='newauto'){S.autoStep=1;S.auto={name:'',desc:'',trig:'schedule',freq:'weekly',time:'09:00',day:'Monday',event:'task_failed',chain:['a1'],dest:'slack'};mAutoHTML();}
  break;}
 case 'msubmit':{
  var kk=t.getAttribute('data-kind');
  if(kk==='task'){
   var title=$('#nt-t').value.trim()||'Untitled task',aid=$('#nt-a').value,sched=$('#nt-w').value.indexOf('Schedule')>-1;
   t.disabled=true;t.textContent='Starting…';
   later(function(){
    TASKS.unshift({id:'t'+Date.now(),title:title,agent:aid,status:sched?'scheduled':'running',created:sched?'Runs tomorrow, 08:00':'Today, '+nowHM(),duration:'—',cost:'—'});
    ACTIVITY.unshift({day:'Today',t:nowHM(),a:aid,tx:sched?'scheduled':'started',task:title,st:sched?'scheduled':'running'});
    closeModal();toast(sched?'Task scheduled':'Task started','success',agent(aid).name+' picked up “'+title+'”.');render(true);
   },700);
  }else if(kk==='agent'){
   var nm=$('#na-n').value.trim();
   if(!nm){toast('Give your agent a name','error');break;}
   AGENTS.unshift({id:'a'+Date.now(),name:nm,icon:S.pickIcon,hue:'indigo',status:'idle',model:$('#na-m').value,task:null,progress:0,eta:null,today:0,total:0,success:100,avg:'—',tokens:'0',last:'Just now',lastMin:0,desc:$('#na-d').value.trim()||'Newly created agent.'});
   closeModal();toast('Agent created successfully','success',nm+' is ready to receive tasks.');navigate('agents');
  }else if(kk==='editagent'){
   var ag=agent(S.agentId);ag.name=$('#ea-n').value.trim()||ag.name;ag.model=$('#ea-m').value;ag.desc=$('#ea-d').value.trim()||ag.desc;
   closeModal();toast('Agent updated','success');render(true);
  }else if(kk==='auto'){
   var A=S.auto;
   if(!A.name){toast('Name your automation first','error');S.autoStep=1;mAutoHTML();break;}
   AUTOMATIONS.unshift({id:'au'+Date.now(),name:A.name,desc:A.trig==='schedule'?('Every '+(A.freq==='weekly'?A.day+' at ':(A.freq==='daily'?'day at ':'month at '))+A.time):(A.trig==='event'?'On event':'Manual trigger'),chain:A.chain.slice(),on:true,last:'—',next:A.trig==='schedule'?'Scheduled':'On event',runs:0,rate:'—'});
   closeModal();toast('Automation created','success','“'+A.name+'” is now active.');render(true);
  }else if(kk==='invite'){
   var em=$('#iv-e').value.trim();
   if(!em||em.indexOf('@')<0){toast('Enter a valid work email','error');break;}
   MEMBERS.push({id:'m'+Date.now(),name:em.split('@')[0].replace(/[._]/g,' ').replace(/\b\w/g,function(c){return c.toUpperCase();}),email:em,role:$('#iv-r').value,status:'Invited',last:'—',hue:'teal'});
   closeModal();toast('Invite sent','success',em+' will receive a join link.');render(true);
  }else if(kk==='source'){
   var kn=$('#ks-n').value.trim()||'New source';
   KNOWLEDGE.unshift({name:kn,src:$('#ks-t').value,icon:'book-open',hue:'indigo',docs:'Indexing…',sync:'Syncing · 8%',st:'sync'});
   closeModal();toast('Source added','success','Indexing started — agents can use it shortly.');render(true);
  }else if(kk==='regen'){
   closeModal();toast('API key regenerated','info','Update your deployments with the new key.');
  }
  break;}
 case 'auto-step':{
  var d=+t.getAttribute('data-d');
  if(d===1&&S.autoStep===1){var n2=$('#au-n').value.trim();if(!n2){toast('Name your automation','error');break;}S.auto.name=n2;S.auto.desc=$('#au-d').value.trim();}
  if(d===1&&S.autoStep===2){var fEl=$('#au-f');if(fEl)S.auto.freq=fEl.value.toLowerCase();var dEl=$('#au-day');if(dEl)S.auto.day=dEl.value;var tEl=$('#au-time');if(tEl)S.auto.time=tEl.value;var ev=$('#au-ev');if(ev)S.auto.event=ev.value;}
  S.autoStep=Math.max(1,Math.min(3,S.autoStep+d));mAutoHTML();
  break;}
 case 'trig':S.auto.trig=t.getAttribute('data-t');mAutoHTML();break;
 case 'chain-add':if(S.auto.chain.length<4){S.auto.chain.push(t.getAttribute('data-a'));mAutoHTML();}break;
 case 'chain-rm':if(S.auto.chain.length>1){S.auto.chain=S.auto.chain.filter(function(c){return c!==t.getAttribute('data-a');});mAutoHTML();}break;
 case 'icon-pick':S.pickIcon=t.getAttribute('data-v');$$('#iconPick .chip').forEach(function(c){c.classList.remove('on');});t.classList.add('on');break;
 case 'chip':{
  var g=t.getAttribute('data-g'),v=t.getAttribute('data-v');
  if(g==='afilter'){
   S.afilter=v;
   var counts={all:AGENTS.length};AGENTS.forEach(function(a2){counts[a2.status]=(counts[a2.status]||0)+1;});
   $('#agentChips').innerHTML=['all','running','idle','paused','error'].map(function(f){return '<button class="chip '+(S.afilter===f?'on':'')+'" data-act="chip" data-g="afilter" data-v="'+f+'">'+(f[0].toUpperCase()+f.slice(1))+' <span class="n">'+(counts[f]||0)+'</span></button>';}).join('');
   refreshAgentsArea();
  }
  else if(g==='ttab'){S.ttab=v;S.sel=[];$('#tasksTabs').innerHTML=tasksTabsHTML();$('#tasksBody').innerHTML=tasksRows();updateSelBar();}
  else if(g==='actf'){S.actf=v;$$('[data-g="actf"]').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-v')===S.actf);});$('#actList').innerHTML=activityRows();var am=$('#actMore');if(am)am.style.display=(S.actf==='all'&&!S.actq&&!S.actMore)?'':'none';}
  else if(g==='integ'){S.integ=v;render(true);}
  else if(g==='anRange'){S.anRange=+v;$$('[data-g="anRange"]').forEach(function(b){b.classList.toggle('on',+b.getAttribute('data-v')===S.anRange);});mountAnalytics();}
  break;}
 case 'sort':{
  var k2=t.getAttribute('data-k');
  if(S.asort.k===k2)S.asort.dir*=-1;else S.asort={k:k2,dir:k2==='name'?1:-1};
  refreshAgentsArea();
  break;}
 case 'agent-open':closePop();navigate('agent',{agentId:t.getAttribute('data-id'),agentTab:'overview'});break;
 case 'task-open':
  if(e.target.closest('[data-noclick]'))break;
  navigate('task',{taskId:t.getAttribute('data-id')});break;
 case 'task-menu':
  stop();
  openPop(t,'<button class="pop-item" data-act="task-open" data-id="'+t.getAttribute('data-id')+'">'+ic('eye',15)+'View task</button><button class="pop-item" data-act="copy-toast" data-msg="Task duplicated to queue">'+ic('copy',15)+'Duplicate</button><div class="pop-sep"></div><button class="pop-item danger" data-act="task-del" data-id="'+t.getAttribute('data-id')+'">'+ic('trash-2',15)+'Delete</button>',200);
  break;
 case 'task-del':{
  var tid=t.getAttribute('data-id'),tx=-1,tname='';
  TASKS.forEach(function(x,i5){if(x.id===tid){tx=i5;tname=x.title;}});
  if(tx>-1){TASKS.splice(tx,1);closePop();toast('Task deleted','info','“'+tname+'” was removed.');render(true);}
  break;}
 case 'agent-menu':
  stop();
  var am=agent(t.getAttribute('data-id'));
  openPop(t,'<button class="pop-item" data-act="agent-open" data-id="'+am.id+'">'+ic('eye',15)+'View agent</button><button class="pop-item" data-act="agent-quickpause" data-id="'+am.id+'">'+ic(am.status==='paused'?'play':'pause',15)+(am.status==='paused'?'Resume':'Pause')+'</button><button class="pop-item" data-act="copy-toast" data-msg="Agent duplicated">'+ic('copy',15)+'Duplicate</button><div class="pop-sep"></div><button class="pop-item danger" data-act="copy-toast" data-msg="Agent archived">'+ic('archive',15)+'Archive</button>',210);
  break;
 case 'agent-quickpause':{
  var aq=agent(t.getAttribute('data-id'));aq.status=aq.status==='paused'?'idle':'paused';closePop();toast(aq.status==='paused'?aq.name+' paused':aq.name+' resumed','info');render(true);break;}
 case 'a-tab':S.agentTab=t.getAttribute('data-t');render(true);break;
 case 'a-pause':{
  var ap=agent(S.agentId);
  if(ap.status==='paused'){ap.status='running';toast(ap.name+' resumed','info');}
  else{stopSim();ap.status='paused';toast(ap.name+' paused','info','Running tasks were safely checkpointed.');}
  render(true);break;}
 case 'a-run':startSim(agent(S.agentId));render(true);break;
 case 'retry':{
  var rt=taskById(S.taskId);
  if(rt){rt.status='running';rt.duration='0m 12s';}
  toast('Task restarted','info','The agent is retrying now.');render(true);break;}
 case 'more-act':S.actMore=true;$('#actList').innerHTML=activityRows();var am2=$('#actMore');if(am2)am2.style.display='none';break;
 case 'connect':
  t.disabled=true;t.textContent='Connecting…';
  var ci=t.getAttribute('data-id');
  later(function(){INTEGRATIONS.forEach(function(x){if(x.id===ci)x.on=true;});var nm4=INTEGRATIONS.filter(function(x){return x.id===ci;})[0];toast(nm4.name+' connected','success','Agents can now use this integration.');render(true);},900);
  break;
 case 'int-manage':
  stop();openPop(t,'<button class="pop-item" data-act="copy-toast" data-msg="Opening sync settings…">'+ic('settings',15)+'Sync settings</button><button class="pop-item danger" data-act="int-disc" data-id="'+t.getAttribute('data-id')+'">'+ic('unlink',15)+'Disconnect</button>',200);break;
 case 'int-disc':{
  var ii=t.getAttribute('data-id');INTEGRATIONS.forEach(function(x){if(x.id===ii)x.on=false;});closePop();toast('Integration disconnected','info');render(true);break;}
 case 'auto-tgl':{
  var au=null;AUTOMATIONS.forEach(function(x){if(x.id===t.getAttribute('data-id'))au=x;});
  if(au){au.on=!au.on;toast(au.on?'“'+au.name+'” activated':'“'+au.name+'” paused','info');render(true);}break;}
 case 'auto-menu':
  stop();openPop(t,'<button class="pop-item" data-act="auto-run" data-id="'+t.getAttribute('data-id')+'">'+ic('play',15)+'Run now</button><button class="pop-item" data-act="copy-toast" data-msg="Automation duplicated">'+ic('copy',15)+'Duplicate</button><div class="pop-sep"></div><button class="pop-item danger" data-act="auto-del" data-id="'+t.getAttribute('data-id')+'">'+ic('trash-2',15)+'Delete</button>',200);break;
 case 'auto-run':
  closePop();toast('Run triggered','info','Check Activity for progress.');
  ACTIVITY.unshift({day:'Today',t:nowHM(),a:'a1',tx:'started automation run',task:'Manual trigger',st:'running'});break;
 case 'auto-del':{
  var ad=t.getAttribute('data-id');var adx=-1;AUTOMATIONS.forEach(function(x,i3){if(x.id===ad)adx=i3;});
  if(adx>-1){var nm3=AUTOMATIONS[adx].name;AUTOMATIONS.splice(adx,1);closePop();toast('Automation deleted','info','“'+nm3+'” was removed.');render(true);}break;}
 case 'member-menu':
  stop();openPop(t,'<button class="pop-item" data-act="copy-toast" data-msg="Ownership transfer requires Admin approval">'+ic('crown',15)+'Make owner</button><div class="pop-sep"></div><button class="pop-item danger" data-act="member-rm" data-id="'+t.getAttribute('data-id')+'">'+ic('user-minus',15)+'Remove</button>',210);break;
 case 'member-rm':{
  var mr=t.getAttribute('data-id'),mx=-1,mname='';
  MEMBERS.forEach(function(x,i4){if(x.id===mr){mx=i4;mname=x.name;}});
  if(mx>-1){MEMBERS.splice(mx,1);closePop();toast(mname+' removed from workspace','info');render(true);}break;}
 case 'set-tab':S.setTab=t.getAttribute('data-t');render(true);break;
 case 'sw':{
  var cur=t.getAttribute('aria-checked')==='true';t.setAttribute('aria-checked',String(!cur));
  var k3=t.getAttribute('data-k');if(S.sw[k3]!==undefined)S.sw[k3]=!cur;break;}
 case 'key-eye':{var inp=$('#apikey');if(inp)inp.type=inp.type==='password'?'text':'password';break;}
 case 'copy':{
  var val=(t.getAttribute('data-copy')==='key'&&$('#apikey'))?$('#apikey').value:'NOVA report — Competitor Landscape Q3 (full text)';
  try{navigator.clipboard.writeText(val);}catch(e2){}
  toast('Copied to clipboard','success');break;}
 case 'copy-toast':toast(t.getAttribute('data-msg')||'Done','info');closePop();break;
 case 'toast-x':{var tx2=t.closest('.toast');if(tx2)tx2.remove();break;}
 case 'sel-clear':S.sel=[];$('#tasksBody').innerHTML=tasksRows();updateSelBar();break;
 case 'sel-archive':{
  var cn=S.sel.length;TASKS=TASKS.filter(function(x){return S.sel.indexOf(x.id)<0;});
  toast(cn+' tasks archived','success');S.sel=[];render(true);break;}
 case 'sel-delete':{
  var dn=S.sel.length;TASKS=TASKS.filter(function(x){return S.sel.indexOf(x.id)<0;});
  toast(dn+' tasks deleted','info','You can restore them from the audit log.');S.sel=[];render(true);break;}
 case 'ks-sync':{
  var kx=+t.getAttribute('data-i');KNOWLEDGE[kx].st='sync';KNOWLEDGE[kx].sync='Syncing · 12%';
  render(true);toast('Re-sync started','info',KNOWLEDGE[kx].name);
  (function(idx){later(function(){KNOWLEDGE[idx].st='ok';KNOWLEDGE[idx].sync='Synced just now';if(S.route==='knowledge')render(true);toast('Source re-indexed','success',KNOWLEDGE[idx].name);},1800);})(kx);
  break;}
 }
});
document.addEventListener('change',function(e){
 var el=e.target,s=el.getAttribute('data-sel');
 if(el.hasAttribute&&el.hasAttribute('data-selcb')){
  var id=el.getAttribute('data-selcb');
  if(el.checked){if(S.sel.indexOf(id)<0)S.sel.push(id);}else{S.sel=S.sel.filter(function(x){return x!==id;});}
  updateSelBar();return;
 }
 if(el.hasAttribute&&el.hasAttribute('data-selall')){
  var boxes=$$('[data-selcb]');
  S.sel=el.checked?boxes.map(function(b){return b.getAttribute('data-selcb');}):[];
  $('#tasksBody').innerHTML=tasksRows();updateSelBar();return;
 }
 if(!s)return;
 if(s==='role'){var mm=null;MEMBERS.forEach(function(x){if(x.id===el.getAttribute('data-id'))mm=x;});if(mm){mm.role=el.value;toast(mm.name+' is now '+el.value,'success');}}
 else if(s==='an-agent'){S.anAgent=el.value;mountAnalytics();}
 else if(s==='an-type'||s==='an-model'){mountAnalytics();}
 else if(s==='freq'){S.auto.freq=el.value.toLowerCase();mAutoHTML();}
});
document.addEventListener('input',function(e){
 var el=e.target,q=el.getAttribute('data-q');
 if(q){
  S[q]=el.value.toLowerCase();
  if(q==='aq'){refreshAgentsArea();}
  if(q==='tq'){var tb=$('#tasksBody');if(tb)tb.innerHTML=tasksRows();}
  if(q==='actq'){var al=$('#actList');if(al)al.innerHTML=activityRows();var am3=$('#actMore');if(am3)am3.style.display=(S.actf==='all'&&!S.actq&&!S.actMore)?'':'none';}
  return;
 }
 if(el.getAttribute('data-rng')==='temp'){var tv=$('#tempVal');if(tv)tv.textContent=(+el.value).toFixed(1);}
});
document.addEventListener('keydown',function(e){
 var typing=e.target&&(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA'||e.target.tagName==='SELECT');
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if($('.pal'))closePal();else openPal();return;}
 if(e.key==='Escape'){
  if($('.pal'))closePal();
  else if($('#modal-root .modal'))closeModal();
  else closePop();
  $('#sidebar').classList.remove('open');$('#scrim').classList.remove('on');
  return;
 }
 if(!typing&&!$('.pal')&&!$('#modal-root .modal')&&(e.key==='n'||e.key==='N')){e.preventDefault();mNewTask();}
});
var rT=null;
window.addEventListener('resize',function(){clearTimeout(rT);rT=setTimeout(function(){if(S.route==='overview')mountMain();if(S.route==='analytics')mountAnalytics();placeInd();},180);});
/* init */
try{
 render();
 setInterval(function(){var c=$('#sbClock');if(c)c.textContent=nowHM();},15000);
 (function(){var c=$('#sbClock');if(c)c.textContent=nowHM();})();
}catch(err){
 document.getElementById('view').innerHTML='<div class="card" style="padding:40px;text-align:center"><h3>Failed to initialize</h3><p style="color:var(--text3);margin:8px 0 16px">'+String(err)+'</p><button class="btn btn-p" onclick="location.reload()">Reload</button></div>';
 if(window.console)console.error(err);
}
