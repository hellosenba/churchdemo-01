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
let calMonth=null,showPublicForm=false,assignRequest=null,financeForm='',finTab='Overview',finMonth='';
const expenseCategories=['Supplies','Utilities','Repairs','Events','Printing','Food and supplies','Equipment','Insurance','Missions support','Professional services','Care for a family in need'];

function sampleOfferings(){
 // Sunday, then in person and online for each fund.
 const weeks=[['2026-11-01',6120,4380,900,640,1400,900,420,210],['2026-11-08',5875,4410,720,580,1250,860,380,260],['2026-11-15',6340,4625,810,610,1500,940,450,190],['2026-11-22',7210,5180,1240,760,1720,1080,690,340],['2026-11-29',4980,4720,640,590,1100,870,310,280],['2026-12-06',6455,4790,880,650,1380,910,430,240],['2026-12-13',6690,4935,930,720,1450,980,470,260],['2026-12-20',8240,5860,1360,890,1900,1240,720,410],['2026-12-27',5180,4960,760,620,1180,890,360,270]];
 const out=[];let id=1;
 weeks.forEach(([date,...n])=>['General Fund','Missions Fund','Building Fund','Benevolence Fund'].forEach((fund,i)=>out.push({id:id++,date,fund,inPerson:n[i*2],online:n[i*2+1]})));
 [['2026-11-22',820,430],['2026-12-20',1540,960]].forEach(([date,a,b])=>out.push({id:id++,date,fund:'Youth Fund',inPerson:a,online:b}));
 return out;
}
function sampleExpenses(){
 return [['2026-11-03','Administration','General Fund','Office supplies','Office supply order',640],['2026-11-05','Facilities','Building Fund','Utilities','Electric, water and gas',3150],['2026-11-10','Administration','General Fund','Insurance','Property and liability premium',4200],['2026-11-12','Worship','General Fund','Equipment','Microphones and cables',1850],['2026-11-14','Hospitality','General Fund','Food and supplies','Coffee and welcome table',925],['2026-11-17','Communications','General Fund','Printing','Bulletins and mailers',1450],['2026-11-19','Outreach','Missions Fund','Missions support','Partner support, November',2400],['2026-11-21','Youth','Youth Fund','Events','Fall youth night',1650],['2026-11-24','Finance','General Fund','Professional services','Bookkeeping, November',550],
  ['2026-12-03','Facilities','Building Fund','Utilities','Electric, water and gas',3480],['2026-12-04','Facilities','Building Fund','Repairs','Roof repair, east wing',5770],['2026-12-08','Worship','General Fund','Events','Christmas program',2250],['2026-12-10','Communications','General Fund','Printing','Christmas invitations',2200],['2026-12-12','Hospitality','General Fund','Food and supplies','Christmas dinner supplies',1950],['2026-12-15','Outreach','Missions Fund','Missions support','Partner support, December',2400],['2026-12-16','Outreach','Missions Fund','Supplies','Winter coat drive',1400],['2026-12-17','Administration','General Fund','Software and subscriptions','Annual renewals',4360],['2026-12-18','Youth','Youth Fund','Events','Winter retreat deposit',2250],['2026-12-22','Finance','General Fund','Professional services','Bookkeeping, December',550]]
  .map(([date,dept,fund,category,note,amount],i)=>({id:i+1,date,dept,fund,category,note,amount}));
}
function resetOps(mode){
 const sample=mode==='sample';
 calMonth=null;showPublicForm=false;assignRequest=null;financeForm='';finTab='Overview';finMonth='';
 ops={
  sending:sample,log:[],audit:[],invites:[],muted:new Set(),
  funds:sample?[{name:'General Fund',opening:84350},{name:'Missions Fund',opening:28600},{name:'Building Fund',opening:47200},{name:'Benevolence Fund',opening:13800},{name:'Youth Fund',opening:10250}]:[],
  offerings:sample?sampleOfferings():[],expenses:sample?sampleExpenses():[],
  budgets:sample?[
   {dept:'Administration',fund:'General Fund',amount:38000},{dept:'Facilities',fund:'Building Fund',amount:31000},
   {dept:'Worship',fund:'General Fund',amount:17500},{dept:'Communications',fund:'General Fund',amount:12000},
   {dept:'Hospitality',fund:'General Fund',amount:9000},{dept:'Youth',fund:'Youth Fund',amount:8500},
   {dept:'Outreach',fund:'Missions Fund',amount:21000},{dept:'Finance',fund:'General Fund',amount:6000}]:[],
  allocations:sample?[
   {id:1,fund:'Building Fund',dept:'Facilities',amount:8400,purpose:'HVAC repair, main hall',by:'Tony Delgado',date:'2026-12-29',status:'Waiting for approval'},
   {id:2,fund:'Youth Fund',dept:'Youth',amount:1200,purpose:'Volunteer background checks',by:'Hannah Kim',date:'2026-12-28',status:'Waiting for approval'},
   {id:3,fund:'Missions Fund',dept:'Outreach',amount:3000,purpose:'Easter outreach supplies',by:'Victor Ramos',date:'2026-12-18',status:'Approved',decided:'Pastor Micah Thompson'}]:[],
  requests:sample?[
   {id:1,name:'Angela Morris',email:'angela.morris@example.org',type:'Room or building use',details:'Fellowship hall for a family reunion lunch, about 60 people, Saturday afternoon.',date:'2026-12-29',status:'New'},
   {id:2,name:'David Osei',email:'david.osei@example.org',type:'Volunteer',details:'I would like to help with the welcome table once or twice a month.',date:'2026-12-28',status:'New'}]:[]
 };
 if(typeof resetSpend==='function')resetSpend(sample);
}
resetOps('sample');
function can(cap,view){const p=permissions[cap];return !!(p&&p[view||currentView])}
const meName=()=>(currentPerson()||{}).name||currentView;
function record(what){ops.audit.unshift({at:stamp(),who:meName()+' ('+currentView+' view)',what})}

/* ---------- messages ---------- */
const automationOn=name=>{const a=automations.find(x=>x.name===name);return !!(a&&a.on)};
function draftMessage(kind,t,extra){
 const u=t?user(t.owner):(extra&&extra.to)||currentPerson()||{},first=(u.name||'').replace('Pastor ','').split(' ')[0]||'there';
 if(extra&&extra.subject)return {kind,to:u.email||'',name:u.name||u.email||'',userId:u.id,subject:extra.subject,body:extra.body.startsWith('Hi ')?extra.body:'Hi '+first+',\n\n'+extra.body};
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
 const direct=['Team invitation','Travel itinerary'].includes(kind);
 if(!direct&&!automationOn(kind))return null;
 const m=draftMessage(kind,t,extra);
 m.at=stamp();
 m.result=!ops.sending?'Held, sending is off':ops.muted.has(m.userId)&&!direct?'Skipped, unsubscribed':!m.to?'Skipped, no email address':'Sample, not sent';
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
 <p class="meta">${m.kind==='Travel itinerary'?'Sent by the '+esc(churchName)+' office.':'You receive this because you are on the '+esc(churchName)+' team. Unsubscribe from reminders at any time.'}</p>
 <div class="toolbar"><button class="btn" data-action="closeModal">Close</button></div></section></div>`;
}
const samplesFor=name=>{
 const own=spendSample(name);if(own)return own;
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
const total=list=>Math.round(list.reduce((n,x)=>n+x,0)*100)/100;
const offeringSum=o=>total([o.inPerson,o.online]);
const fundReceived=name=>{const f=ops.funds.find(x=>x.name===name);return f?total([f.opening,...ops.offerings.filter(o=>o.fund===name).map(offeringSum)]):0};
const spentOn=b=>total(ops.expenses.filter(x=>x.dept===b.dept&&x.fund===b.fund).map(x=>x.amount));
const fundUsed=name=>total(ops.budgets.filter(b=>b.fund===name).map(b=>b.amount));
const fundLeft=name=>total([fundReceived(name),-fundUsed(name)]);
const bar=(part,whole)=>{const p=whole>0?Math.max(0,Math.min(100,Math.round(part/whole*100))):0;return `<div class="progress" role="img" aria-label="${p} percent"><i style="width:${p}%"></i></div>`};
const sundayOf=iso=>{const x=new Date(iso+'T00:00:00');x.setDate(x.getDate()-x.getDay());return isoDate(x)};
const monthName=ym=>new Date(ym+'-01T00:00:00').toLocaleDateString('en-US',{month:'long',year:'numeric'});
const signed=n=>n<0?'-'+money(-n):money(n);
const statHtml=list=>`<div class="grid">${list.map(([v,l,bad])=>`<div class="widget"><b class="${bad?'over':''}">${v}</b><span>${l}</span></div>`).join('')}</div>`;
const FIN_TABS=['Overview','Submitted expenses','Weekly offerings','Monthly','Expenses'];
function financesPage(){
 const edit=can('Allocate funds'),btn=(form,label,main)=>edit?`<button class="btn ${main?'primary':''}" data-action="financeForm" data-form="${form}">${label}</button>`:'';
 const actions={'Overview':btn('allocate','Request an allocation',1),'Weekly offerings':btn('offering','Record an offering',1),'Monthly':'','Submitted expenses':'','Expenses':btn('expense','Record an expense',1)}[finTab]+(can('Export data')?'<button class="btn" data-action="exportFinance">Export finances CSV</button>':'');
 const body={'Overview':finOverview,'Weekly offerings':finWeekly,'Monthly':finMonthly,'Expenses':finExpenses,'Submitted expenses':finReview}[finTab]();
 return `${flashHtml()}${financeForm?financeFormHtml():''}<section class="panel"><p class="eyebrow">Finances</p><h1>${{'Overview':'Funds and ministry budgets','Monthly':'Monthly summary'}[finTab]||finTab}</h1>
 <div class="subtabs" role="group" aria-label="Finances sections">${FIN_TABS.map(t=>`<button class="tab ${t===finTab?'active':''}" aria-pressed="${t===finTab}" data-action="finTab" data-tab="${t}">${t}${t==='Submitted expenses'&&ops.claims.some(c=>c.status==='Submitted')?' ('+ops.claims.filter(c=>c.status==='Submitted').length+')':''}</button>`).join('')}</div>
 ${workspaceMode==='sample'?'<p class="meta">Sample amounts. Individual giving records are not shown here.</p>':'<p class="meta">Enter totals only. Individual giving records do not belong here.</p>'}
 ${body.top}${actions?`<div class="toolbar">${actions}</div>`:''}</section>${body.rest}`;
}
function finOverview(){
 const received=total(ops.funds.map(f=>fundReceived(f.name))),set=total(ops.budgets.map(b=>b.amount)),spent=total(ops.budgets.map(spentOn));
 const waiting=ops.allocations.filter(a=>a.status==='Waiting for approval');
 return {top:statHtml([[money(received),'Received'],[money(set),'Allocated to ministries'],[money(spent),'Spent'],[signed(total([received,-set])),'Not yet allocated']]),
 rest:`<section class="panel"><h2>Allocation requests</h2>${ops.allocations.length?`<table><thead><tr><th>Purpose</th><th>From</th><th>To</th><th>Amount</th><th>Requested by</th><th>Status</th></tr></thead><tbody>${ops.allocations.map(a=>`<tr><td><strong>${esc(a.purpose)}</strong><br><span class="meta">${esc(niceDate(a.date))}</span></td><td>${esc(a.fund)}</td><td>${esc(a.dept)}</td><td>${money(a.amount)}</td><td>${esc(a.by)}</td><td>${esc(a.status)}${a.decided?`<br><span class="meta">${esc(a.decided)}</span>`:''}${a.status==='Waiting for approval'&&can('Approve allocations')?(a.by===meName()?'<br><span class="meta">Someone else must approve your request</span>':`<div class="toolbar tight"><button class="btn small" data-action="allocation" data-id="${a.id}" data-ok="1">Approve</button><button class="btn small" data-action="allocation" data-id="${a.id}">Decline</button></div>`):''}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">No requests yet.</p>'}
 ${waiting.length&&!can('Approve allocations')?'<p class="meta">Requests wait for the pastor or an admin to approve them.</p>':''}</section>
 <section class="panel"><h2>Funds</h2>${ops.funds.length?`<table><thead><tr><th>Fund</th><th>Received</th><th>Allocated</th><th>Available</th><th>Used</th></tr></thead><tbody>${ops.funds.map(f=>`<tr><td><strong>${esc(f.name)}</strong><br><span class="meta">Includes ${money(f.opening)} starting balance</span></td><td>${money(fundReceived(f.name))}</td><td>${money(fundUsed(f.name))}</td><td class="${fundLeft(f.name)<0?'over':''}">${signed(fundLeft(f.name))}</td><td>${bar(fundUsed(f.name),fundReceived(f.name))}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">No funds yet. Record an offering to start.</p>'}</section>
 <section class="panel"><h2>Ministry budgets</h2>${ops.budgets.length?`<table><thead><tr><th>Ministry</th><th>Fund</th><th>Allocated</th><th>Spent</th><th>Left</th><th>Spent so far</th></tr></thead><tbody>${ops.budgets.map(b=>{const sp=spentOn(b),left=total([b.amount,-sp]);return `<tr><td><strong>${esc(b.dept)}</strong></td><td>${esc(b.fund)}</td><td>${money(b.amount)}</td><td>${money(sp)}</td><td class="${left<0?'over':''}">${left<0?'Over by '+money(-left):money(left)}</td><td>${bar(sp,b.amount)}</td></tr>`}).join('')}</tbody></table>`:'<p class="lede">No budgets yet. Approve an allocation to create one.</p>'}</section>`};
}
function finWeeks(){
 return [...new Set(ops.offerings.map(o=>sundayOf(o.date)))].sort().reverse().map(w=>{const own=ops.offerings.filter(o=>sundayOf(o.date)===w);return {w,own,inPerson:total(own.map(o=>o.inPerson)),online:total(own.map(o=>o.online)),sum:total(own.map(offeringSum))}});
}
const removeCell=(kind,id,label)=>can('Allocate funds')?`<td><button class="foot-link" data-action="removeMoney" data-kind="${kind}" data-id="${id}" aria-label="Remove ${esc(label)}">Remove</button></td>`:'';
function finWeekly(){
 const weeks=finWeeks(),last=weeks[0],max=Math.max(1,...weeks.map(x=>x.sum)),avg=weeks.length?total(weeks.map(x=>x.sum))/weeks.length:0,edit=can('Allocate funds');
 return {top:weeks.length?statHtml([[money(last.sum),'Week of '+niceDate(last.w)],[money(Math.round(avg)),'Weekly average'],[money(last.inPerson),'In person, latest week'],[money(last.online),'Online, latest week']]):'<p class="lede">No offerings yet. Record the first one to see weekly totals.</p>',
 rest:weeks.length?`<section class="panel"><h2>By week</h2><table><thead><tr><th>Week of</th><th>In person</th><th>Online</th><th>Total</th><th>Change</th><th></th></tr></thead><tbody>${weeks.map((x,i)=>{const p=weeks[i+1],d=p?total([x.sum,-p.sum]):null;return `<tr><td><strong>${esc(niceDate(x.w))}</strong></td><td>${money(x.inPerson)}</td><td>${money(x.online)}</td><td><strong>${money(x.sum)}</strong></td><td>${d===null?'First week':d===0?'No change':(d>0?'Up ':'Down ')+money(Math.abs(d))}</td><td>${bar(x.sum,max)}</td></tr>`}).join('')}</tbody></table></section>
 <section class="panel"><h2>Offerings recorded</h2><table><thead><tr><th>Date</th><th>Fund</th><th>In person</th><th>Online</th><th>Total</th>${edit?'<th></th>':''}</tr></thead><tbody>${[...ops.offerings].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,30).map(o=>`<tr><td>${esc(niceDate(o.date))}</td><td>${esc(o.fund)}</td><td>${money(o.inPerson)}</td><td>${money(o.online)}</td><td>${money(offeringSum(o))}</td>${removeCell('offerings',o.id,o.fund+' offering')}</tr>`).join('')}</tbody></table>${ops.offerings.length>30?'<p class="meta">Showing the latest 30. The export has all of them.</p>':''}</section>`:''};
}
function finMonthly(){
 const months=[...new Set([...ops.offerings,...ops.expenses].map(x=>x.date.slice(0,7)))].sort().reverse();
 if(!months.length)return {top:'<p class="lede">Record an offering or an expense to see monthly totals.</p>',rest:''};
 const row=m=>{const o=ops.offerings.filter(x=>x.date.startsWith(m)),e=ops.expenses.filter(x=>x.date.startsWith(m)),i=total(o.map(offeringSum)),x=total(e.map(v=>v.amount));return {m,o,e,income:i,spent:x,net:total([i,-x])}};
 if(!months.includes(finMonth))finMonth=months[0];
 const all=months.map(row),cur=all.find(x=>x.m===finMonth),max=Math.max(1,...all.flatMap(x=>[x.income,x.spent]));
 const group=(list,key,val)=>[...new Set(list.map(x=>x[key]))].map(k=>({k,n:total(list.filter(x=>x[key]===k).map(val))})).sort((a,b)=>b.n-a.n);
 const table=(label,rows,sum)=>rows.length?`<table><thead><tr><th>${label}</th><th>Amount</th><th>Share</th></tr></thead><tbody>${rows.map(x=>`<tr><td><strong>${esc(x.k)}</strong></td><td>${money(x.n)}</td><td>${bar(x.n,sum)}</td></tr>`).join('')}</tbody></table>`:'<p class="lede">Nothing recorded this month.</p>';
 return {top:`<div class="toolbar"><label for="finMonth">Month</label><select id="finMonth">${months.map(m=>`<option value="${m}" ${m===finMonth?'selected':''}>${monthName(m)}</option>`).join('')}</select></div>${statHtml([[money(cur.income),'Offerings'],[money(cur.spent),'Expenses'],[signed(cur.net),cur.net<0?'Spent more than received':'Left over',cur.net<0],[money(cur.o.length?Math.round(cur.income/new Set(cur.o.map(x=>sundayOf(x.date))).size):0),'Average week']])}`,
 rest:`<section class="grid2"><div class="panel"><h2>Offerings by fund</h2>${table('Fund',group(cur.o,'fund',offeringSum),cur.income)}</div><div class="panel"><h2>Expenses by category</h2>${table('Category',group(cur.e,'category',x=>x.amount),cur.spent)}</div></section>
 <section class="panel"><h2>Month by month</h2><table><thead><tr><th>Month</th><th>Offerings</th><th>Expenses</th><th>Difference</th><th>Offerings and expenses</th></tr></thead><tbody>${all.map(x=>`<tr><td><strong>${monthName(x.m)}</strong></td><td>${money(x.income)}</td><td>${money(x.spent)}</td><td class="${x.net<0?'over':''}">${signed(x.net)}</td><td>${bar(x.income,max)}<div class="spentbar">${bar(x.spent,max)}</div></td></tr>`).join('')}</tbody></table><p class="meta">Gold is offerings, navy is expenses.</p></section>`};
}
function finExpenses(){
 const list=[...ops.expenses].sort((a,b)=>b.date.localeCompare(a.date)),edit=can('Allocate funds'),latest=list[0]?list[0].date.slice(0,7):'';
 const big=[...new Set(list.map(x=>x.category))].map(k=>({k,n:total(list.filter(x=>x.category===k).map(x=>x.amount))})).sort((a,b)=>b.n-a.n)[0];
 const over=ops.budgets.filter(b=>spentOn(b)>b.amount).length;
 return {top:list.length?statHtml([[money(total(list.map(x=>x.amount))),'All expenses'],[money(total(list.filter(x=>x.date.startsWith(latest)).map(x=>x.amount))),monthName(latest)],[money(big.n),'Largest category: '+esc(big.k)],[over,over===1?'Ministry over budget':'Ministries over budget',over>0]]):'<p class="lede">No expenses yet.</p>',
 rest:list.length?`<section class="panel"><h2>Expenses recorded</h2><table><thead><tr><th>Date</th><th>What it was for</th><th>Category</th><th>Ministry</th><th>Fund</th><th>Amount</th>${edit?'<th></th>':''}</tr></thead><tbody>${list.slice(0,40).map(x=>`<tr><td>${esc(niceDate(x.date))}</td><td><strong>${esc(x.note)}</strong></td><td>${esc(x.category)}</td><td>${esc(x.dept)}</td><td>${esc(x.fund)}</td><td>${money(x.amount)}</td>${x.claimId||x.tripId?(edit?`<td>${x.claimId?`<button class="foot-link" data-action="openClaim" data-id="${x.claimId}">Receipt</button>`:'<span class="meta">From Travel</span>'}</td>`:''):removeCell('expenses',x.id,x.note)}</tr>`).join('')}</tbody></table>${list.length>40?'<p class="meta">Showing the latest 40. The export has all of them.</p>':''}</section>`:''};
}
function financeFormHtml(){
 const amount=(name,label,req)=>`<div class="field"><label for="f-${name}">${label}</label><input id="f-${name}" name="${name}" type="number" min="${req?'0.01':'0'}" step="0.01" inputmode="decimal" ${req?'required':''} placeholder="${req?'500':'0'}"></div>`;
 const buttons=t=>`<div class="field full toolbar"><button class="btn primary">${t}</button><button class="btn" type="button" data-action="financeForm" data-form="">Cancel</button></div>`;
 const box=(t,l,f)=>`<section class="panel"><h1>${t}</h1><p class="lede">${l}</p><form id="financeForm" class="formgrid">${f}</form></section>`;
 const funds=label=>pick('fund',label,ops.funds.map(f=>({value:f.name,label:f.name+', '+signed(fundLeft(f.name))+' available'})),'Add a new fund',ops.funds[0]?ops.funds[0].name:'');
 const days=list=>[...new Set(list)].map(v=>({value:v,label:new Date(v+'T00:00:00').toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'})}));
 if(financeForm==='offering'){const sun=sundayOf(todayIso());return box('Record an offering','Enter the totals for the week. Do not enter donor names.',pick('date','Sunday',days([0,7,14,21].map(n=>addDays(sun,-n))),'Pick another date',sun,'date')+funds('Fund')+amount('inPerson','In person total')+amount('online','Online total')+buttons('Save offering'))}
 if(financeForm==='expense')return ops.budgets.length?box('Record an expense','Spending comes out of the ministry budget you choose.',
  `<div class="field"><label for="f-line">Ministry budget</label><select id="f-line" name="line" required>${ops.budgets.map((b,i)=>{const left=total([b.amount,-spentOn(b)]);return `<option value="${i}">${esc(b.dept)}, ${esc(b.fund)}, ${left<0?'over by '+money(-left):money(left)+' left'}</option>`}).join('')}</select></div>`+
  pick('category','Category',plain([...expenseCategories,...ops.expenses.map(x=>x.category)]),'Add a new category','')+pick('date','Date',days([0,1,2,7].map(n=>addDays(todayIso(),-n))),'Pick another date',todayIso(),'date')+amount('amount','Amount',1)+'<div class="field full"><label for="f-note">What was it for?</label><input id="f-note" name="note" required maxlength="120"></div>'+buttons('Save expense'))
  :box('Set a ministry budget first','Expenses come out of a ministry budget. Request an allocation and have it approved, then come back.','<div class="field full toolbar"><button class="btn" type="button" data-action="financeForm" data-form="">Close</button></div>');
 return box('Request an allocation','Choose where the money comes from and which ministry it goes to. It takes effect once someone else approves it.',
  funds('From fund')+pick('dept','Ministry',plain([...departments,...ops.budgets.map(b=>b.dept)]),'Add a new ministry',(currentPerson()||{}).dept||departments[0])+amount('amount','Amount',1)+pick('purpose','Purpose',plain(['Supplies','Event','Repairs','Training','Missions support','Care for a family in need']),'Add a new purpose','')+buttons('Send for approval'));
}
const cents=v=>Math.round(Number(v||0)*100)/100;
function bindFinance(){
 const m=$('#finMonth');if(m)m.onchange=()=>{finMonth=m.value;render();$('#finMonth').focus()};
 const f=$('#financeForm');if(!f)return;
 f.onsubmit=e=>{e.preventDefault();if(!can('Allocate funds'))return;const d=new FormData(f);
  const fundNamed=name=>{let x=ops.funds.find(v=>v.name.toLowerCase()===name.toLowerCase());if(!x){x={name,opening:0};ops.funds.push(x)}return x};
  if(financeForm==='offering'){const date=picked(d,'date'),name=picked(d,'fund'),inPerson=cents(d.get('inPerson')),online=cents(d.get('online'));
   if(!date||!name||inPerson<0||online<0)return;if(!(inPerson+online>0)){const i=$('#f-inPerson');i.setCustomValidity('Enter an in person or online total.');i.reportValidity();i.oninput=()=>i.setCustomValidity('');return}
   const fund=fundNamed(name),o={id:Date.now(),date,fund:fund.name,inPerson,online};ops.offerings.push(o);record('Recorded an offering of '+money(offeringSum(o))+' to '+fund.name+' for '+niceDate(date));flash=money(offeringSum(o))+' added to '+fund.name+'.'}
  else if(financeForm==='expense'){const b=ops.budgets[Number(d.get('line'))],amount=cents(d.get('amount')),category=picked(d,'category'),date=picked(d,'date'),note=String(d.get('note')).trim();if(!b||!(amount>0)||!category||!date||!note)return;
   ops.expenses.push({id:Date.now(),date,dept:b.dept,fund:b.fund,category:remember(expenseCategories,category),note,amount});record('Recorded an expense of '+money(amount)+' for '+b.dept+': '+note);flash=money(amount)+' recorded for '+b.dept+'.'+(spentOn(b)>b.amount?' This ministry is now over its budget.':'')}
  else{const name=picked(d,'fund'),dept=picked(d,'dept'),purpose=picked(d,'purpose'),amount=cents(d.get('amount'));if(!name||!dept||!purpose||!(amount>0))return;const fund=fundNamed(name);
   ops.allocations.unshift({id:Date.now(),fund:fund.name,dept:remember(departments,dept),amount,purpose,by:meName(),date:todayIso(),status:'Waiting for approval'});record('Requested '+money(amount)+' from '+fund.name+' for '+dept);flash='Request sent for approval.'}
  financeForm='';render();window.scrollTo(0,0)};
}
function decideAllocation(id,ok){
 const a=ops.allocations.find(x=>String(x.id)===String(id));
 if(!a||a.status!=='Waiting for approval'||!can('Approve allocations')||a.by===meName())return;
 if(ok&&a.amount>fundLeft(a.fund)){flash=a.fund+' has '+signed(fundLeft(a.fund))+' available, so '+money(a.amount)+' cannot be approved.';render();window.scrollTo(0,0);return}
 a.status=ok?'Approved':'Declined';a.decided=meName();
 if(ok){const b=ops.budgets.find(x=>x.dept===a.dept&&x.fund===a.fund);if(b)b.amount+=a.amount;else ops.budgets.push({dept:a.dept,fund:a.fund,amount:a.amount})}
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
 saveFile('church-workspace.json','application/json',JSON.stringify({churchName,exported:new Date().toISOString(),departments,people:users,tasks:tasks.map(({files,...t})=>({...t,files:(files||[]).map(f=>f.name)})),projects,meetings,notes,sermons,funds:ops.funds,offerings:ops.offerings,expenses:ops.expenses,budgets:ops.budgets,allocations:ops.allocations,claims:ops.claims.map(({receipt,...c})=>({...c,receipt:receipt?receipt.name:''})),cards:ops.cards,trips:ops.trips,travelers:ops.travelers,requests:ops.requests,activity:ops.audit,messages:ops.log},null,1));record('Exported the workspace');
}
function exportFinance(){
 const by=(a,b)=>a.date.localeCompare(b.date);
 saveFile('church-finances.csv','text/csv',csvText([['Weekly offerings'],['Date','Fund','In person','Online','Total'],...[...ops.offerings].sort(by).map(o=>[o.date,o.fund,o.inPerson,o.online,offeringSum(o)]),[],['Expenses'],['Date','What for','Category','Ministry','Fund','Amount'],...[...ops.expenses].sort(by).map(x=>[x.date,x.note,x.category,x.dept,x.fund,x.amount]),[],['Ministry budgets'],['Ministry','Fund','Allocated','Spent','Left'],...ops.budgets.map(b=>[b.dept,b.fund,b.amount,spentOn(b),total([b.amount,-spentOn(b)])]),[],['Funds'],['Fund','Starting balance','Received','Allocated','Available'],...ops.funds.map(f=>[f.name,f.opening,fundReceived(f.name),fundUsed(f.name),fundLeft(f.name)]),[],['Submitted expenses'],['Date','Person','Where','What for','Category','Ministry','Paid with','Amount','Stage','Receipt'],...ops.claims.filter(c=>c.status!=='Draft').sort(by).map(c=>[c.date,user(c.userId).name,c.merchant,c.note,c.category,c.dept,c.paid,c.amount,c.status,c.receipt?'Yes':'No'])]));record('Exported finances');
}

/* ---------- navigation rules and actions ---------- */
const NAV=[['Dashboard'],['Tasks'],['Projects'],['Calendar'],['Requests','Handle requests'],['My expenses','Submit expenses'],['Travel','View travel'],['Finances','View finances'],['Upload meeting notes','Create tasks and projects'],['Meeting Notes','View meeting notes'],['Sermons'],['People'],['Weekly Update','Send weekly update'],['Reports','View reports'],['Automations','Manage automations'],['Admin','Manage roles and permissions']];
const navFor=view=>NAV.filter(([,cap])=>!cap||can(cap,view)).map(([p])=>p);
const pageAllowed=p=>p==='Your team and data'?navFor(currentView).includes('Admin'):navFor(currentView).includes(p);
function opsAction(a,el){
 if(spendAction(a,el))return true;
 const id=el.dataset.id;
 if(a==='financeForm'){financeForm=el.dataset.form;render();window.scrollTo(0,0);return true}
 if(a==='finTab'){finTab=el.dataset.tab;financeForm='';render();return true}
 if(a==='removeMoney'&&can('Allocate funds')){const list=ops[el.dataset.kind],i=list.findIndex(x=>String(x.id)===id),x=list[i];if(x&&confirm('Remove this entry? Totals update right away.')){list.splice(i,1);record('Removed '+(el.dataset.kind==='offerings'?'an offering of '+money(offeringSum(x))+' to '+x.fund:'an expense of '+money(x.amount)+': '+x.note));render()}return true}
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
