// Operations: finances, calendar, requests, reports, messages, activity log, team access.
// Loaded before app.js. Everything lives in memory and clears when the window closes.
let ops={};
const money=n=>'$'+Number(n||0).toLocaleString('en-US',{minimumFractionDigits:Number(n)%1?2:0,maximumFractionDigits:2});
const isoDate=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
const addDays=(iso,n)=>{const x=new Date(iso+'T00:00:00');x.setDate(x.getDate()+n);return isoDate(x)};
const todayIso=()=>isoDate(new Date());
const niceDate=iso=>{const x=new Date(iso+'T00:00:00');return isNaN(x)?'No date':x.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})};
const nextWeekday=d=>{const x=new Date();x.setDate(x.getDate()+((d-x.getDay()+7)%7||7));return isoDate(x)};
const stamp=()=>new Date().toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const repeats=['Does not repeat','Every week','Every two weeks','Every month'];
const FILE_LIMIT=5*1024*1024;
let calMonth=null,showPublicForm=false,assignRequest=null,financeForm='';

function resetOps(mode){
 const sample=mode==='sample';
 calMonth=null;showPublicForm=false;assignRequest=null;financeForm='';
 ops={
  sending:sample,log:[],audit:[],invites:[],muted:new Set(),
  funds:sample?[
   {name:'General Fund',received:186000},{name:'Missions Fund',received:42000},{name:'Building Fund',received:68000},
   {name:'Benevolence Fund',received:18500},{name:'Youth Fund',received:14000}]:[],
  budgets:sample?[
   {dept:'Administration',fund:'General Fund',amount:38000,spent:9200},{dept:'Facilities',fund:'Building Fund',amount:31000,spent:12400},
   {dept:'Worship',fund:'General Fund',amount:17500,spent:4100},{dept:'Communications',fund:'General Fund',amount:12000,spent:3650},
   {dept:'Hospitality',fund:'General Fund',amount:9000,spent:2875},{dept:'Youth',fund:'Youth Fund',amount:8500,spent:3900},
   {dept:'Outreach',fund:'Missions Fund',amount:21000,spent:6200},{dept:'Finance',fund:'General Fund',amount:6000,spent:1100}]:[],
  allocations:sample?[
   {id:1,fund:'Building Fund',dept:'Facilities',amount:8400,purpose:'HVAC repair, main hall',by:'Tony Delgado',date:'2026-12-29',status:'Waiting for approval'},
   {id:2,fund:'Youth Fund',dept:'Youth',amount:1200,purpose:'Volunteer background checks',by:'Hannah Kim',date:'2026-12-28',status:'Waiting for approval'},
   {id:3,fund:'Missions Fund',dept:'Outreach',amount:3000,purpose:'Easter outreach supplies',by:'Victor Ramos',date:'2026-12-18',status:'Approved',decided:'Pastor Micah Thompson'}]:[],
  requests:sample?[
   {id:1,name:'Angela Morris',email:'angela.morris@example.org',type:'Room or building use',details:'Fellowship hall for a family reunion lunch, about 60 people, Saturday afternoon.',date:'2026-12-29',status:'New'},
   {id:2,name:'David Osei',email:'david.osei@example.org',type:'Volunteer',details:'I would like to help with the welcome table once or twice a month.',date:'2026-12-28',status:'New'}]:[]
 };
}
resetOps('sample');
function can(cap,view){const p=permissions[cap];return !!(p&&p[view||currentView])}
const meName=()=>(currentPerson()||{}).name||currentView;
function record(what){ops.audit.unshift({at:stamp(),who:meName()+' ('+currentView+' view)',what})}

/* ---------- messages ---------- */
const automationOn=name=>{const a=automations.find(x=>x.name===name);return !!(a&&a.on)};
function draftMessage(kind,t,extra){
 const u=t?user(t.owner):(extra&&extra.to)||currentPerson()||{},first=(u.name||'').replace('Pastor ','').split(' ')[0]||'there';
 const line=t?t.title+'\nDue: '+niceDate(t.due)+'\nStatus: '+t.status+'\nProject: '+(t.project||'None'):'';
 const copy={
  'Assignment confirmations':['You have a new task: '+(t||{}).title,'Hi '+first+',\n\nThis task is now yours.\n\n'+line+'\n\nOpen it to update the status or ask for help.'],
  'Due date reminders':[(t&&t.due<todayIso()?'Past due: ':'Coming up: ')+(t||{}).title,'Hi '+first+',\n\n'+(t&&t.due<todayIso()?'This task is past its due date. Please finish it, or choose a new date.':'This task is due soon.')+'\n\n'+line],
  'Status change notices':['Status update: '+(t||{}).title,'Hi '+first+',\n\nThe status of this task changed.\n\n'+line],
  'Decision escalation':['Your decision is needed: '+(t||{}).title,'Hi '+first+',\n\nThe team is waiting on a decision before this can move.\n\n'+line],
  'Friday sermon notes':['Sermon notes are due today','Hi '+first+',\n\nPlease send this week\'s sermon notes to the Communications team today so they can prepare Sunday\'s materials.'],
  'Monday weekly update':['Leadership weekly update','Hi '+first+',\n\nHere is where the work stands this week.\n\n'+weeklyLines()],
  'Summary distribution':['Meeting summary: '+((extra&&extra.title)||'Leadership Meeting'),'Hi '+first+',\n\nThe summary, decisions, and action items from this meeting are below.\n\n'+((extra&&extra.body)||'')],
  'Team invitation':['You are invited to '+churchName,'Hello,\n\n'+meName()+' invited you to join '+churchName+' as '+((extra&&extra.role)||'Member')+'.\n\nUse the link in this message to set your password.']
 }[kind]||['Update from '+churchName,line];
 return {kind,to:(extra&&extra.email)||u.email||'',name:(extra&&extra.email)||u.name||'',userId:u.id,subject:copy[0],body:copy[1]};
}
function weeklyLines(){
 const open=tasks.filter(t=>t.status!=='Complete'),late=open.filter(t=>t.due<todayIso());
 return 'Open: '+open.length+'\nPast due: '+late.length+'\nNeeds a decision: '+tasks.filter(t=>['Needs a decision','Waiting for approval'].includes(t.status)).length+'\nCompleted: '+tasks.filter(t=>t.status==='Complete').length;
}
function queue(kind,t,extra){
 if(kind!=='Team invitation'&&!automationOn(kind))return null;
 const m=draftMessage(kind,t,extra);
 m.at=stamp();
 m.result=!ops.sending?'Held, sending is off':ops.muted.has(m.userId)&&kind!=='Team invitation'?'Skipped, unsubscribed':!m.to?'Skipped, no email address':'Sample, not sent';
 ops.log.unshift(m);return m;
}
function onTaskCreated(t){t.created=t.created||todayIso();queue('Assignment confirmations',t);record('Created task "'+t.title+'" for '+user(t.owner).name)}
function runReminders(){
 const today=todayIso();let n=0;
 tasks.filter(t=>t.status!=='Complete'&&t.status!=='On hold').forEach(t=>{
  if(t.due<today||t.due===addDays(today,1)||t.due===addDays(today,3)){if(queue('Due date reminders',t))n++}
 });
 const approver=users.find(u=>u.role==='Pastor')||users[0];
 tasks.filter(t=>['Needs a decision','Waiting for approval'].includes(t.status)).forEach(t=>{const m=approver&&queue('Decision escalation',{...t,owner:approver.id});if(m)n++});
 if(new Date().getDay()===5&&approver&&queue('Friday sermon notes',null,{to:approver}))n++;
 record('Ran today\'s reminders, '+n+' messages');return n;
}
function previewMessage(m){
 $('#modalRoot').innerHTML=`<div class="modal-back"><section class="modal" role="dialog" aria-modal="true" aria-label="Message preview">
 <p class="meta">Sample message. Nothing is sent from this demo.</p>
 <table class="mail-head"><tbody><tr><th>From</th><td>${esc(churchName)}</td></tr><tr><th>To</th><td>${esc(m.name)}${m.to&&m.to!==m.name?', '+esc(m.to):''}</td></tr><tr><th>Subject</th><td><strong>${esc(m.subject)}</strong></td></tr></tbody></table>
 <div class="mail-body">${esc(m.body)}</div>
 <p class="meta">You receive this because you are on the ${esc(churchName)} team. Unsubscribe from reminders at any time.</p>
 <div class="toolbar"><button class="btn" data-action="closeModal">Close</button></div></section></div>`;
}
const samplesFor=name=>{
 const t=tasks.find(x=>x.status!=='Complete')||{title:'Sample task',owner:(users[0]||{}).id,due:todayIso(),status:'Not Started',project:'Sample'};
 const pastor=users.find(u=>u.role==='Pastor')||users[0];
 if(name==='Friday sermon notes'||name==='Monday weekly update')return draftMessage(name,null,{to:pastor});
 if(name==='Decision escalation')return draftMessage(name,{...(tasks.find(x=>x.status==='Needs a decision')||t),owner:(pastor||{}).id});
 if(name==='Summary distribution'&&notes[0])return draftMessage(name,null,{to:pastor,title:notes[0].title,body:summaryText(notes[0])});
 return draftMessage(name,t);
};
function messageLogHtml(){
 return `<section class="panel"><h2>Message log</h2><p class="lede">Every message is listed with who it was for, when, and the result.</p>
 ${ops.log.length?`<table><thead><tr><th>Time</th><th>To</th><th>Message</th><th>Result</th></tr></thead><tbody>${ops.log.slice(0,40).map((m,i)=>`<tr><td>${esc(m.at)}</td><td>${esc(m.name)}</td><td><button class="task-link" data-action="previewLog" data-index="${i}">${esc(m.subject)}</button></td><td>${esc(m.result)}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">No messages yet. Create a task or run today\'s reminders to see them here.</p>'}</section>`;
}

/* ---------- finances ---------- */
const fundUsed=name=>ops.budgets.filter(b=>b.fund===name).reduce((s,b)=>s+b.amount,0);
const fundLeft=name=>{const f=ops.funds.find(x=>x.name===name);return f?f.received-fundUsed(name):0};
const bar=(part,whole)=>{const p=whole>0?Math.min(100,Math.round(part/whole*100)):0;return `<div class="progress" role="img" aria-label="${p} percent"><i style="width:${p}%"></i></div>`};
function financesPage(){
 const mine=(currentPerson()||{}).dept;
 const received=ops.funds.reduce((s,f)=>s+f.received,0),set=ops.budgets.reduce((s,b)=>s+b.amount,0),spent=ops.budgets.reduce((s,b)=>s+b.spent,0);
 const waiting=ops.allocations.filter(a=>a.status==='Waiting for approval');
 return `${flashHtml()}${financeForm?financeFormHtml():''}<section class="panel"><p class="eyebrow">Church finances</p><h1>Funds and ministry budgets</h1>
 <p class="lede">${workspaceMode==='sample'?'Sample amounts. ':''}See what each fund holds, what each ministry has been given, and what is left. Individual giving records are not shown here.</p>
 <div class="grid"><div class="widget"><b>${money(received)}</b><span>Received</span></div><div class="widget"><b>${money(set)}</b><span>Allocated to ministries</span></div><div class="widget"><b>${money(spent)}</b><span>Spent</span></div><div class="widget"><b>${money(received-set)}</b><span>Not yet allocated</span></div></div>
 <div class="toolbar">${can('Allocate funds')?'<button class="btn primary" data-action="financeForm" data-form="allocate">Request an allocation</button><button class="btn" data-action="financeForm" data-form="expense">Record an expense</button><button class="btn" data-action="financeForm" data-form="income">Add money to a fund</button>':''}${can('Export data')?'<button class="btn" data-action="exportFinance">Export finances CSV</button>':''}</div></section>
 <section class="panel"><h2>Allocation requests</h2>${ops.allocations.length?`<table><thead><tr><th>Purpose</th><th>From</th><th>To</th><th>Amount</th><th>Requested by</th><th>Status</th></tr></thead><tbody>${ops.allocations.map(a=>`<tr><td><strong>${esc(a.purpose)}</strong><br><span class="meta">${esc(niceDate(a.date))}</span></td><td>${esc(a.fund)}</td><td>${esc(a.dept)}</td><td>${money(a.amount)}</td><td>${esc(a.by)}</td><td>${esc(a.status)}${a.decided?`<br><span class="meta">${esc(a.decided)}</span>`:''}${a.status==='Waiting for approval'&&can('Approve allocations')?(a.by===meName()?'<br><span class="meta">Someone else must approve your request</span>':`<div class="toolbar tight"><button class="btn small" data-action="allocation" data-id="${a.id}" data-ok="1">Approve</button><button class="btn small" data-action="allocation" data-id="${a.id}">Decline</button></div>`):''}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">No requests yet.</p>'}
 ${waiting.length&&!can('Approve allocations')?'<p class="meta">Requests wait for the pastor or an admin to approve them.</p>':''}</section>
 <section class="panel"><h2>Funds</h2>${ops.funds.length?`<table><thead><tr><th>Fund</th><th>Received</th><th>Allocated</th><th>Available</th><th>Used</th></tr></thead><tbody>${ops.funds.map(f=>`<tr><td><strong>${esc(f.name)}</strong></td><td>${money(f.received)}</td><td>${money(fundUsed(f.name))}</td><td>${money(fundLeft(f.name))}</td><td>${bar(fundUsed(f.name),f.received)}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">No funds yet. Add money to a fund to start.</p>'}</section>
 <section class="panel"><h2>Ministry budgets</h2>${ops.budgets.length?`<table><thead><tr><th>Ministry</th><th>Fund</th><th>Allocated</th><th>Spent</th><th>Left</th><th>Spent so far</th></tr></thead><tbody>${ops.budgets.map(b=>`<tr><td><strong>${esc(b.dept)}</strong></td><td>${esc(b.fund)}</td><td>${money(b.amount)}</td><td>${money(b.spent)}</td><td class="${b.spent>b.amount?'over':''}">${b.spent>b.amount?'Over by '+money(b.spent-b.amount):money(b.amount-b.spent)}</td><td>${bar(b.spent,b.amount)}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">No budgets yet. Approve an allocation to create one.</p>'}</section>`;
}
function financeFormHtml(){
 const amount='<div class="field"><label for="f-amount">Amount</label><input id="f-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" required placeholder="500"></div>';
 const fund=pick('fund','Fund',ops.funds.map(f=>({value:f.name,label:f.name+', '+money(fundLeft(f.name))+' available'})),'Add a new fund',ops.funds[0]?ops.funds[0].name:'');
 const dept=pick('dept','Ministry',plain([...departments,...ops.budgets.map(b=>b.dept)]),'Add a new ministry',(currentPerson()||{}).dept||departments[0]);
 const buttons=t=>`<div class="field full toolbar"><button class="btn primary">${t}</button><button class="btn" type="button" data-action="financeForm" data-form="">Cancel</button></div>`;
 const box=(t,l,f)=>`<section class="panel"><h1>${t}</h1><p class="lede">${l}</p><form id="financeForm" class="formgrid">${f}</form></section>`;
 if(financeForm==='allocate')return box('Request an allocation','Choose where the money comes from and which ministry it goes to. It takes effect once someone else approves it.',
  pick('fund','From fund',ops.funds.map(f=>({value:f.name,label:f.name+', '+money(fundLeft(f.name))+' available'})),'Add a new fund',ops.funds[0]?ops.funds[0].name:'')+dept+amount+
  pick('purpose','Purpose',plain(['Supplies','Event','Repairs','Training','Missions support','Care for a family in need']),'Add a new purpose','')+buttons('Send for approval'));
 if(financeForm==='expense')return box('Record an expense','Spending is taken from the ministry budget you choose.',
  `<div class="field"><label for="f-line">Ministry budget</label><select id="f-line" name="line" required>${ops.budgets.map((b,i)=>`<option value="${i}">${esc(b.dept)}, ${esc(b.fund)}, ${money(b.amount-b.spent)} left</option>`).join('')}</select></div>`+amount+'<div class="field full"><label for="f-note">What was it for?</label><input id="f-note" name="note" required></div>'+buttons('Record expense'));
 return box('Add money to a fund','Record a total received, such as a weekly offering. Do not enter donor names.',fund+amount+buttons('Add to fund'));
}
function bindFinance(){
 const f=$('#financeForm');if(!f)return;
 f.onsubmit=e=>{e.preventDefault();if(!can('Allocate funds'))return;const d=new FormData(f),amount=Math.round(Number(d.get('amount'))*100)/100;if(!(amount>0))return;
  if(financeForm==='expense'){const b=ops.budgets[Number(d.get('line'))];if(!b)return;b.spent+=amount;record('Recorded '+money(amount)+' spent by '+b.dept+' for '+d.get('note'));flash=money(amount)+' recorded for '+b.dept+'.'+(b.spent>b.amount?' This ministry is now over its budget.':'')}
  else{
   const name=picked(d,'fund');if(!name)return;let fund=ops.funds.find(x=>x.name.toLowerCase()===name.toLowerCase());
   if(financeForm==='income'){if(!fund){fund={name,received:0};ops.funds.push(fund)}fund.received+=amount;record('Added '+money(amount)+' to '+fund.name);flash=money(amount)+' added to '+fund.name+'.'}
   else{const dept=picked(d,'dept'),purpose=picked(d,'purpose');if(!dept||!purpose)return;if(!fund){fund={name,received:0};ops.funds.push(fund)}
    ops.allocations.unshift({id:Date.now(),fund:fund.name,dept:remember(departments,dept),amount,purpose,by:meName(),date:todayIso(),status:'Waiting for approval'});record('Requested '+money(amount)+' from '+fund.name+' for '+dept);flash='Request sent for approval.'}
  }
  financeForm='';render();window.scrollTo(0,0)};
}
function decideAllocation(id,ok){
 const a=ops.allocations.find(x=>String(x.id)===String(id));
 if(!a||a.status!=='Waiting for approval'||!can('Approve allocations')||a.by===meName())return;
 if(ok&&a.amount>fundLeft(a.fund)){flash=a.fund+' has '+money(fundLeft(a.fund))+' available, so '+money(a.amount)+' cannot be approved.';render();window.scrollTo(0,0);return}
 a.status=ok?'Approved':'Declined';a.decided=meName();
 if(ok){const b=ops.budgets.find(x=>x.dept===a.dept&&x.fund===a.fund);if(b)b.amount+=a.amount;else ops.budgets.push({dept:a.dept,fund:a.fund,amount:a.amount,spent:0})}
 record(a.status+' '+money(a.amount)+' from '+a.fund+' for '+a.dept);flash=money(a.amount)+' for '+a.dept+' was '+a.status.toLowerCase()+'.';render();window.scrollTo(0,0);
}

/* ---------- calendar ---------- */
function calendarPage(){
 const now=new Date(),soon=scopedTasks().filter(t=>t.status!=='Complete'&&t.due>=todayIso()).map(t=>t.due).sort()[0],first=soon?new Date(soon+'T00:00:00'):now,m=calMonth||new Date(first.getFullYear(),first.getMonth(),1);calMonth=m;
 const start=new Date(m);start.setDate(1-m.getDay());const list=scopedTasks().filter(t=>t.status!=='Complete');
 const cells=[];const weeks=Math.ceil((m.getDay()+new Date(m.getFullYear(),m.getMonth()+1,0).getDate())/7);
 for(let i=0;i<weeks*7;i++){const d=new Date(start);d.setDate(start.getDate()+i);const iso=isoDate(d);
  const items=list.filter(t=>t.due===iso).map(t=>`<button class="cal-item ${taskHealth(t).cls}" data-action="taskDetail" data-id="${t.id}">${esc(t.title)}</button>`)
   .concat(meetings.filter(x=>x.when.slice(0,10)===iso).map(x=>`<span class="cal-item meet">${esc(x.when.slice(11,16))} ${esc(x.topic)}</span>`));
  cells.push(`<div class="cal-day ${d.getMonth()!==m.getMonth()?'other':''} ${iso===todayIso()?'today':''} ${items.length?'':'none'}"><span class="cal-num"><span class="cal-long">${d.toLocaleDateString('en-US',{weekday:'long',month:'short'})} </span>${d.getDate()}</span>${items.join('')}</div>`)}
 return `<section class="panel"><p class="eyebrow">Calendar</p><h1>${m.toLocaleDateString('en-US',{month:'long',year:'numeric'})}</h1><p class="lede">Due dates and booked meetings in your view. Select a task to open it.</p>
 <div class="toolbar"><button class="btn" data-action="calMove" data-by="-1">Previous month</button><button class="btn" data-action="calMove" data-by="0">This month</button><button class="btn" data-action="calMove" data-by="1">Next month</button><button class="btn" data-action="exportCalendar">Download calendar file</button></div>
 ${cells.some(c=>c.includes('cal-item'))?'':'<p class="lede">Nothing is due this month.</p>'}<div class="cal"><div class="cal-head">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<span>${x}</span>`).join('')}</div><div class="cal-grid">${cells.join('')}</div></div>
 <p class="meta">The calendar file opens in Google Calendar, Outlook, and Apple Calendar. Automatic two way sync comes with live accounts.</p></section>`;
}
function exportCalendar(){
 const clean=s=>String(s).replace(/\\/g,'\\\\').replace(/[,;]/g,'\\$&').replace(/\n/g,'\\n'),now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 const ev=scopedTasks().filter(t=>t.status!=='Complete'&&/^\d{4}-\d\d-\d\d$/.test(t.due)).map(t=>['BEGIN:VEVENT','UID:task-'+t.id+'@leadership','DTSTAMP:'+now,'DTSTART;VALUE=DATE:'+t.due.replace(/-/g,''),'DTEND;VALUE=DATE:'+addDays(t.due,1).replace(/-/g,''),'SUMMARY:'+clean(t.title),'DESCRIPTION:'+clean('Owner: '+user(t.owner).name+'\nStatus: '+t.status),'END:VEVENT'].join('\r\n'))
  .concat(meetings.map((x,i)=>{const s=x.when.replace(/[-:]/g,'').replace(' ','T')+'00';return ['BEGIN:VEVENT','UID:meeting-'+i+'@leadership','DTSTAMP:'+now,'DTSTART:'+s,'DURATION:PT30M','SUMMARY:'+clean(x.topic+' with '+user(x.with).name),'END:VEVENT'].join('\r\n')}));
 saveFile('church-calendar.ics','text/calendar',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Leadership OS//EN',...ev,'END:VCALENDAR'].join('\r\n')+'\r\n');
}
function saveFile(name,type,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const csvText=rows=>rows.map(r=>r.map(x=>{let v=String(x==null?'':x);if(/^[=+\-@]/.test(v)&&isNaN(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'}).join(',')).join('\n');

/* ---------- requests ---------- */
const requestTypes=['Prayer or care','Room or building use','Volunteer','Event support','Communications','Other'];
function requestsPage(){
 if(showPublicForm)return `<section class="panel"><p><button class="foot-link" data-action="publicForm">Back to requests</button></p><p class="meta">This is what your congregation sees. No login needed.</p>
 <h1>How can we help?</h1><p class="lede">Send a request to the ${esc(churchName)} office. Someone will follow up with you.</p>
 <form id="intakeForm" class="formgrid"><div class="field"><label for="r-name">Your name</label><input id="r-name" name="name" required maxlength="80"></div><div class="field"><label for="r-email">Email</label><input id="r-email" name="email" type="email" required maxlength="120"></div>
 <div class="field full"><label for="r-type">What do you need?</label><select id="r-type" name="type">${requestTypes.map(x=>`<option>${x}</option>`).join('')}</select></div>
 <div class="field full"><label for="r-details">Tell us more</label><textarea id="r-details" name="details" required maxlength="1200"></textarea></div>
 <div class="offscreen" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
 <div class="field full toolbar"><button class="btn primary">Send request</button></div></form></section>`;
 const fresh=ops.requests.filter(r=>r.status==='New');
 return `${flashHtml()}<section class="panel"><p class="eyebrow">Requests</p><h1>Requests from the congregation</h1><p class="lede">Each request needs an owner and a due date before it becomes a task, so nothing gets lost.</p>
 <div class="toolbar"><button class="btn primary" data-action="publicForm">See the public form</button></div>
 ${ops.requests.length?ops.requests.map(r=>`<article class="card spaced"><h3>${esc(r.type)}</h3><p>${esc(r.details)}</p><p class="meta">From ${esc(r.name)}, ${esc(r.email)}, ${esc(niceDate(r.date))}. ${esc(r.status)}.</p>
 ${r.status==='New'?(String(assignRequest)===String(r.id)?`<form id="assignForm" class="formgrid" data-id="${r.id}">${pick('owner','Owner',ownerOptions(),'Add a new person','')}${pick('dept','Department',plain(departments),'Add a new department',departments[0])}${pick('due','Due date',dueOptions(),'Pick another date',dueOptions()[1].value,'date')}<div class="field full toolbar"><button class="btn primary">Create task</button><button class="btn" type="button" data-action="assignRequest" data-id="">Cancel</button></div></form>`:`<div class="toolbar tight">${can('Create tasks and projects')?`<button class="btn small" data-action="assignRequest" data-id="${r.id}">Assign as a task</button>`:''}<button class="btn small" data-action="closeRequest" data-id="${r.id}">Close request</button></div>`):''}</article>`).join(''):'<p class="lede">No requests yet.</p>'}
 ${ops.requests.length&&!fresh.length?'<p class="meta">Every request has been handled.</p>':''}</section>`;
}
function bindRequests(){
 const f=$('#intakeForm');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);if(!d.get('website'))ops.requests.unshift({id:Date.now(),name:d.get('name').trim(),email:d.get('email').trim(),type:d.get('type'),details:d.get('details').trim(),date:todayIso(),status:'New'});showPublicForm=false;flash='Request received. It is now in the list below.';render();window.scrollTo(0,0)};
 const g=$('#assignForm');if(g)g.onsubmit=e=>{e.preventDefault();if(!can('Create tasks and projects'))return;const r=ops.requests.find(x=>String(x.id)===g.dataset.id),d=new FormData(g);if(!r||['owner','dept','due'].some(k=>!picked(d,k)))return;
  const dept=remember(departments,picked(d,'dept')),owner=ownerFrom(d,dept);const t={id:Date.now(),title:r.type+' request from '+r.name,owner:owner.id,dept,due:picked(d,'due'),status:'Not Started',priority:'Normal',project:'Congregation requests',notes:r.details};
  tasks.unshift(t);onTaskCreated(t);r.status='Assigned to '+owner.name;assignRequest=null;flash='Task created for '+owner.name+'.';render();window.scrollTo(0,0)};
}

/* ---------- reports ---------- */
function reportsPage(){
 const list=scopedTasks(),today=todayIso(),done=list.filter(t=>t.status==='Complete'),open=list.filter(t=>t.status!=='Complete'),late=open.filter(t=>t.due<today);
 const row=(name,own)=>{const o=own.filter(t=>t.status!=='Complete');return {name,open:o.length,late:o.filter(t=>t.due<today).length,done:own.length-o.length}};
 const byDept=[...new Set(list.map(t=>t.dept))].map(d=>row(d,list.filter(t=>t.dept===d))).sort((a,b)=>b.open-a.open);
 const byPerson=[...new Set(list.map(t=>t.owner))].map(id=>row(user(id).name,list.filter(t=>t.owner===id))).sort((a,b)=>b.open-a.open);
 const table=(label,rows)=>{const max=Math.max(1,...rows.map(r=>r.open));return `<table><thead><tr><th>${label}</th><th>Open</th><th>Past due</th><th>Complete</th><th>Workload</th></tr></thead><tbody>${rows.map(r=>`<tr><td><strong>${esc(r.name)}</strong></td><td>${r.open}</td><td class="${r.late?'over':''}">${r.late}</td><td>${r.done}</td><td>${bar(r.open,max)}</td></tr>`).join('')}</tbody></table>`};
 return `<section class="panel"><p class="eyebrow">Reports</p><h1>Where the work stands</h1><p class="lede">Built from the tasks in your view, as of ${esc(niceDate(today))}.</p>
 <div class="grid"><div class="widget"><b>${open.length}</b><span>Open</span></div><div class="widget"><b>${late.length}</b><span>Past due</span></div><div class="widget"><b>${done.length}</b><span>Complete</span></div><div class="widget"><b>${list.length?Math.round(done.length/list.length*100):0}%</b><span>Finished</span></div></div>
 <div class="toolbar"><button class="btn" onclick="window.print()">Print</button>${can('Export data')?'<button class="btn" id="exportBtn">Export tasks CSV</button>':''}</div></section>
 <section class="panel"><h2>Workload by department</h2>${byDept.length?table('Department',byDept):'<p class="lede">No tasks yet.</p>'}</section>
 <section class="panel"><h2>Workload by person</h2>${byPerson.length?table('Person',byPerson):'<p class="lede">No tasks yet.</p>'}</section>
 <section class="panel"><h2>Past due</h2>${taskTable(late)}</section>`;
}

/* ---------- tasks: status, repeat, files ---------- */
function taskExtras(t){
 return `<div class="formgrid"><div class="field"><label for="t-status">Status</label><select id="t-status">${[...new Set([...statuses,t.status])].map(s=>`<option ${s===t.status?'selected':''}>${esc(s)}</option>`).join('')}</select></div>
 <div class="field"><label for="t-repeat">Repeats</label><select id="t-repeat">${repeats.map(r=>`<option ${r===(t.repeat||repeats[0])?'selected':''}>${r}</option>`).join('')}</select></div></div>
 ${t.notes?`<p>${esc(t.notes)}</p>`:''}
 ${['Needs a decision','Waiting for approval'].includes(t.status)&&can('Approve decisions')?`<div class="toolbar"><button class="btn primary" data-action="decide" data-id="${t.id}" data-ok="1">Approve</button><button class="btn" data-action="decide" data-id="${t.id}">Send back</button></div>`:''}
 <h3>Files</h3>${(t.files||[]).length?`<ul>${t.files.map((f,i)=>`<li><a href="${f.url}" download="${esc(f.name)}">${esc(f.name)}</a> <span class="meta">${Math.max(1,Math.round(f.size/1024))} KB</span> <button class="foot-link" data-action="removeFile" data-id="${t.id}" data-index="${i}">Remove</button></li>`).join('')}</ul>`:'<p class="meta">No files yet.</p>'}
 <div class="field"><label for="t-file">Attach a file, 5 MB or smaller</label><input id="t-file" type="file"></div><p id="t-msg" class="meta" role="status"></p>`;
}
function bindTaskExtras(t){
 const s=$('#t-status');if(s)s.onchange=()=>{setStatus(t,s.value);render();openTaskDetail(t.id)};
 const r=$('#t-repeat');if(r)r.onchange=()=>{t.repeat=r.value;record('Set "'+t.title+'" to repeat: '+r.value);$('#t-msg').textContent=r.value===repeats[0]?'This task no longer repeats.':'The next one is created when this one is marked Complete.'};
 const f=$('#t-file');if(f)f.onchange=()=>{const x=f.files[0];if(!x)return;if(x.size>FILE_LIMIT){$('#t-msg').textContent='That file is larger than 5 MB. Choose a smaller one.';f.value='';return}
  t.files=t.files||[];t.files.push({name:x.name,size:x.size,url:URL.createObjectURL(x)});record('Attached '+x.name+' to "'+t.title+'"');openTaskDetail(t.id)};
}
function nextDue(t){
 if(t.repeat===repeats[1])return addDays(t.due,7);if(t.repeat===repeats[2])return addDays(t.due,14);
 const d=new Date(t.due+'T00:00:00'),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+1);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return isoDate(d);
}
function setStatus(t,status){
 if(t.status===status)return;const was=t.status;t.status=status;t.history=t.history||[];
 t.history.unshift({at:new Date().toISOString(),who:meName(),text:'Status changed from '+was+' to '+status});
 record('Changed "'+t.title+'" from '+was+' to '+status);queue('Status change notices',t);
 if(status==='Complete'&&t.repeat&&t.repeat!==repeats[0]&&!t.repeated){t.repeated=true;const n={...t,id:Date.now()+Math.random(),status:'Not Started',due:nextDue(t),history:[],files:[],repeated:false};tasks.unshift(n);onTaskCreated(n);flash='Done. The next one is due '+niceDate(n.due)+'.'}
}

/* ---------- admin panels ---------- */
const inviteRoles=['Member','Department Lead','Executive Assistant','Pastor','Admin'];
function teamAccessHtml(){
 return `<section class="panel"><h2>Team access</h2><p class="lede">Invite people by email and choose what they can do. In the live system, each person signs in with their own account and sees only their church.</p>
 <form id="inviteForm" class="formgrid"><div class="field"><label for="i-email">Email</label><input id="i-email" name="email" type="email" required></div><div class="field"><label for="i-role">Role</label><select id="i-role" name="role">${inviteRoles.map(r=>`<option>${r}</option>`).join('')}</select></div>
 <div class="field full toolbar"><button class="btn primary">Add invitation</button></div></form>
 ${ops.invites.length?`<table><thead><tr><th>Email</th><th>Role</th><th>Status</th><th></th></tr></thead><tbody>${ops.invites.map((x,i)=>`<tr><td>${esc(x.email)}</td><td>${esc(x.role)}</td><td>Sample, not sent</td><td><button class="foot-link" data-action="removeInvite" data-index="${i}">Remove</button></td></tr>`).join('')}</tbody></table>`:''}
 <h3>Reminder emails by person</h3><div class="checks">${users.map(u=>`<label class="checkrow"><input type="checkbox" class="muteToggle" value="${u.id}" ${ops.muted.has(u.id)?'':'checked'}> ${esc(u.name)}</label>`).join('')}</div></section>`;
}
function auditHtml(){
 return `<section class="panel"><h2>Activity log</h2><p class="lede">Permission changes, due dates, status changes, and money decisions, newest first.</p>
 ${ops.audit.length?`<table><thead><tr><th>Time</th><th>Who</th><th>What changed</th></tr></thead><tbody>${ops.audit.slice(0,60).map(x=>`<tr><td>${esc(x.at)}</td><td>${esc(x.who)}</td><td>${esc(x.what)}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">Nothing yet. Change a permission or a due date and it appears here.</p>'}</section>`;
}
function securityHtml(){
 return `<section class="panel"><h2>Security and data</h2><div class="grid2"><div><h3>In this demo</h3><ul><li>The people, records, and amounts are fictional.</li><li>Nothing you enter is sent or stored. It clears when you close this window.</li><li>No emails go out.</li></ul></div>
 <div><h3>Planned for live accounts</h3><ul><li>A separate workspace for each church.</li><li>Permissions checked by the server on every request.</li><li>Daily backups and a full export at any time.</li><li>Data deleted on request when a church leaves.</li></ul></div></div>
 ${can('Export data')?'<div class="toolbar"><button class="btn" data-action="exportAll">Export everything</button></div>':''}</section>`;
}
function bindAdmin(){
 const f=$('#inviteForm');if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f),email=d.get('email').trim().toLowerCase(),role=d.get('role');if(ops.invites.some(x=>x.email===email)){flash=email+' is already on the list.'}else{ops.invites.unshift({email,role});queue('Team invitation',null,{email,role});record('Invited '+email+' as '+role);flash='Invitation added for '+email+'. Nothing is sent from this demo.'}render();window.scrollTo(0,0)};
 document.querySelectorAll('.muteToggle').forEach(x=>x.onchange=()=>{const id=Number(x.value);x.checked?ops.muted.delete(id):ops.muted.add(id);record((x.checked?'Turned on':'Turned off')+' reminder emails for '+user(id).name)});
}
function exportAll(){
 saveFile('church-workspace.json','application/json',JSON.stringify({churchName,exported:new Date().toISOString(),departments,people:users,tasks:tasks.map(({files,...t})=>({...t,files:(files||[]).map(f=>f.name)})),projects,meetings,notes,sermons,funds:ops.funds,budgets:ops.budgets,allocations:ops.allocations,requests:ops.requests,activity:ops.audit,messages:ops.log},null,1));record('Exported the workspace');
}
function exportFinance(){
 saveFile('church-finances.csv','text/csv',csvText([['Ministry','Fund','Allocated','Spent','Left'],...ops.budgets.map(b=>[b.dept,b.fund,b.amount,b.spent,b.amount-b.spent]),[],['Fund','Received','Allocated','Available'],...ops.funds.map(f=>[f.name,f.received,fundUsed(f.name),fundLeft(f.name)])]));record('Exported finances');
}

/* ---------- navigation rules and actions ---------- */
const NAV=[['Dashboard'],['Tasks'],['Projects'],['Calendar'],['Requests','Handle requests'],['Church Finances','View church finances'],['Upload meeting notes','Create tasks and projects'],['Meeting Notes','View meeting notes'],['Sermons'],['People'],['Weekly Update','Send weekly update'],['Reports','View reports'],['Automations','Manage automations'],['Admin','Manage roles and permissions']];
const navFor=view=>NAV.filter(([,cap])=>!cap||can(cap,view)).map(([p])=>p);
const pageAllowed=p=>p==='Your team and data'?navFor(currentView).includes('Admin'):navFor(currentView).includes(p);
function opsAction(a,el){
 const id=el.dataset.id;
 if(a==='financeForm'){financeForm=el.dataset.form;render();window.scrollTo(0,0);return true}
 if(a==='allocation'){decideAllocation(id,!!el.dataset.ok);return true}
 if(a==='exportFinance'&&can('Export data')){exportFinance();return true}
 if(a==='exportAll'&&can('Export data')){exportAll();return true}
 if(a==='exportCalendar'){exportCalendar();return true}
 if(a==='calMove'){const n=Number(el.dataset.by),now=new Date();calMonth=n?new Date(calMonth.getFullYear(),calMonth.getMonth()+n,1):new Date(now.getFullYear(),now.getMonth(),1);render();return true}
 if(a==='publicForm'){showPublicForm=!showPublicForm;render();window.scrollTo(0,0);return true}
 if(a==='assignRequest'){assignRequest=id||null;render();return true}
 if(a==='closeRequest'){const r=ops.requests.find(x=>String(x.id)===id);if(r){r.status='Closed';record('Closed a request from '+r.name)}render();return true}
 if(a==='decide'&&can('Approve decisions')){const t=tasks.find(x=>String(x.id)===id);if(t){setStatus(t,el.dataset.ok?'In Progress':'Needs help');render();openTaskDetail(id)}return true}
 if(a==='removeFile'){const t=tasks.find(x=>String(x.id)===id);if(t){const f=t.files.splice(Number(el.dataset.index),1)[0];URL.revokeObjectURL(f.url);record('Removed '+f.name+' from "'+t.title+'"');openTaskDetail(id)}return true}
 if(a==='removeInvite'){const x=ops.invites.splice(Number(el.dataset.index),1)[0];record('Removed the invitation for '+x.email);render();return true}
 if(a==='previewLog'){previewMessage(ops.log[Number(el.dataset.index)]);return true}
 if(a==='previewAutomation'){previewMessage(samplesFor(automations[Number(el.dataset.index)].name));return true}
 if(a==='sending'){ops.sending=!ops.sending;record('Turned sending '+(ops.sending?'on':'off'));render();return true}
 if(a==='runReminders'){const n=runReminders();flash=n?n+' reminder'+(n===1?'':'s')+' added to the log. Nothing is sent from this demo.':'No reminders are due today.';render();window.scrollTo(0,0);return true}
 if(a==='sendSummary'&&lastUpload){let n=0;const to=(lastUpload.attendees||[]).map(x=>users.find(u=>u.name===x)).filter(Boolean);(to.length?to:users.slice(0,3)).forEach(u=>{if(queue('Summary distribution',null,{to:u,title:lastUpload.title,body:summaryText(lastUpload)}))n++});record('Prepared the summary of '+lastUpload.title+' for '+n+' people');const m=$('#summaryMsg');if(m){m.textContent=n?'Prepared for '+n+' people and added to the message log. Nothing is sent from this demo.':'Summary distribution is off under Automations.';m.classList.remove('hidden')}return true}
 return false;
}
