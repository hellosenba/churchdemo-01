let users=[
{id:1,name:'Pastor Micah Thompson',title:'Senior Pastor',dept:'Administration',role:'Pastor',email:'micah.thompson@example.org',phone:'(555) 010-1001'},
{id:2,name:'Renee Alvarez',title:'Executive Assistant',dept:'Administration',role:'Executive Assistant',email:'renee.alvarez@example.org',phone:'(555) 010-1002'},
{id:3,name:'Grace Okafor',title:'Hospitality Lead',dept:'Hospitality',role:'Department Lead',email:'grace.okafor@example.org',phone:'(555) 010-1003'},
{id:4,name:'Walter Hughes',title:'Finance Lead',dept:'Finance',role:'Department Lead',email:'walter.hughes@example.org',phone:'(555) 010-1004'},
{id:5,name:'Tony Delgado',title:'Facilities Lead',dept:'Facilities',role:'Department Lead',email:'tony.delgado@example.org',phone:'(555) 010-1005'},
{id:6,name:'Priya Nair',title:'Communications Lead',dept:'Communications',role:'Department Lead',email:'priya.nair@example.org',phone:'(555) 010-1006'},
{id:7,name:'Caleb Foster',title:'Worship Lead',dept:'Worship',role:'Department Lead',email:'caleb.foster@example.org',phone:'(555) 010-1007'},
{id:8,name:'Hannah Kim',title:'Youth Lead',dept:'Youth',role:'Department Lead',email:'hannah.kim@example.org',phone:'(555) 010-1008'},
{id:9,name:'Victor Ramos',title:'Outreach Lead',dept:'Outreach',role:'Department Lead',email:'victor.ramos@example.org',phone:'(555) 010-1009'},
{id:10,name:'Maya Ellis',title:'Hospitality Team Member',dept:'Hospitality',role:'Member',email:'maya.ellis@example.org',phone:'(555) 010-1010'},
{id:11,name:'Noah Bennett',title:'Finance Team Member',dept:'Finance',role:'Member',email:'noah.bennett@example.org',phone:'(555) 010-1011'},
{id:12,name:'Elena Brooks',title:'Media Team Member',dept:'Communications',role:'Member',email:'elena.brooks@example.org',phone:'(555) 010-1012'},
{id:13,name:'Jonah Price',title:'Youth Volunteer',dept:'Youth',role:'Member',email:'jonah.price@example.org',phone:'(555) 010-1013'}
];
const statuses=['Not Started','In Progress','Waiting for approval','Needs a decision','Needs help','On hold','Complete'];
let tasks=[
{id:1,title:'Recruit six greeters for the 11 AM service',owner:3,dept:'Hospitality',due:'2027-01-08',status:'In Progress',priority:'High',project:'Sunday Welcome'},
{id:2,title:'Submit Q1 ministry budget requests',owner:4,dept:'Finance',due:'2027-01-09',status:'Waiting for approval',priority:'High',project:'Q1 Planning'},
{id:3,title:'Approve HVAC vendor quote',owner:5,dept:'Facilities',due:'2027-01-07',status:'Needs a decision',priority:'Urgent',project:'Building Care'},
{id:4,title:'Finalize January sermon series graphics',owner:6,dept:'Communications',due:'2027-01-11',status:'In Progress',priority:'Normal',project:'January Series'},
{id:5,title:'Schedule background checks for youth volunteers',owner:8,dept:'Youth',due:'2027-01-12',status:'Needs help',priority:'High',project:'Youth Safety'},
{id:6,title:'Draft Easter outreach plan',owner:9,dept:'Outreach',due:'2027-01-20',status:'Not Started',priority:'Normal',project:'Easter Outreach'},
{id:7,title:'Order communion supplies for Q1',owner:7,dept:'Worship',due:'2027-01-14',status:'In Progress',priority:'Normal',project:'Sunday Worship'},
{id:8,title:'Confirm guest speaker travel for revival week',owner:2,dept:'Administration',due:'2027-01-06',status:'In Progress',priority:'Urgent',project:'Revival Week'},
{id:9,title:'Plan new member luncheon',owner:3,dept:'Hospitality',due:'2027-01-18',status:'Not Started',priority:'Normal',project:'Sunday Welcome'},
{id:10,title:'Reconcile December giving report',owner:4,dept:'Finance',due:'2027-01-10',status:'In Progress',priority:'High',project:'Q1 Planning'},
{id:11,title:'Prepare welcome table materials',owner:10,dept:'Hospitality',due:'2027-01-09',status:'In Progress',priority:'Normal',project:'Sunday Welcome'},
{id:12,title:'Confirm usher roster for Sunday',owner:10,dept:'Hospitality',due:'2027-01-08',status:'Complete',priority:'Normal',project:'Sunday Welcome'},
{id:13,title:'Review benevolence request process',owner:1,dept:'Administration',due:'2027-01-15',status:'Needs a decision',priority:'High',project:'Care Ministry'},
{id:14,title:'Update lobby directional signs',owner:5,dept:'Facilities',due:'2027-01-22',status:'On hold',priority:'Low',project:'Building Care'}
];
let projects=[
{name:'Sunday Welcome',owner:3,dept:'Hospitality',due:'2027-01-18'},
{name:'Q1 Planning',owner:4,dept:'Finance',due:'2027-01-31'},
{name:'Building Care',owner:5,dept:'Facilities',due:'2027-01-22'},
{name:'January Series',owner:6,dept:'Communications',due:'2027-01-31'},
{name:'Revival Week',owner:2,dept:'Administration',due:'2027-02-12'}
];
let sermons=[
{title:'Grace for the Road Ahead',series:'New Beginnings',date:'2027-01-03',scripture:'Joshua 1:1-9',speaker:'Pastor Micah Thompson'},
{title:'A Table in the Wilderness',series:'New Beginnings',date:'2026-12-27',scripture:'Exodus 16:1-18',speaker:'Pastor Micah Thompson'},
{title:'The Work of Welcome',series:'Faith. Family. Community.',date:'2026-12-20',scripture:'Romans 15:1-7',speaker:'Pastor Micah Thompson'},
{title:'Hope That Holds',series:'Advent',date:'2026-12-13',scripture:'Isaiah 40:28-31',speaker:'Pastor Micah Thompson'},
{title:'Hands Open, Hearts Ready',series:'Stewardship',date:'2026-12-06',scripture:'2 Corinthians 9:6-15',speaker:'Pastor Micah Thompson'},
{title:'When God Builds the House',series:'Kingdom Work',date:'2026-11-29',scripture:'Psalm 127',speaker:'Pastor Micah Thompson'}
];
let notes=[
{title:'January Leadership Planning',date:'2027-01-04',dept:'Administration',body:'Budget requests, HVAC quote, greeter recruiting, youth background checks, and revival travel were reviewed. Decisions needed on the HVAC quote and benevolence process.'},
{title:'Finance Committee Notes',date:'2026-12-18',dept:'Finance',body:'Q1 ministry requests are due January 9. December giving report reconciliation is in progress.'},
{title:'Hospitality Team Notes',date:'2026-12-15',dept:'Hospitality',body:'Welcome table staffing, new member luncheon planning, and usher roster coverage for January.'},
{title:'Worship Planning Notes',date:'2026-12-12',dept:'Worship',body:'January series music, communion supplies, and guest speaker coordination.'}
];
const viewDefs={
Admin:{person:2,label:'Admin view',detail:'Renee Alvarez, workspace administrator',nav:['Dashboard','Tasks','Projects','Create with AI','People','Sermons','Meeting Notes','Weekly Update','Automations','Admin','Try it with your team']},
Pastor:{person:1,label:"Pastor's view",detail:'Pastor Micah Thompson, Senior Pastor',nav:['Dashboard','Tasks','Projects','Create with AI','People','Sermons','Meeting Notes','Weekly Update','Try it with your team']},
'Executive Assistant':{person:2,label:'Executive Assistant view',detail:'Renee Alvarez, Executive Assistant',nav:['Dashboard','Tasks','Projects','Create with AI','People','Sermons','Meeting Notes','Weekly Update','Automations','Try it with your team']},
Finance:{person:4,label:'Finance view',detail:'Walter Hughes, Finance Lead',nav:['Dashboard','Tasks','Projects','Create with AI','People','Sermons','Meeting Notes','Weekly Update','Try it with your team']},
Member:{person:10,label:'Member view',detail:'Maya Ellis, Hospitality Team Member',nav:['Dashboard','Tasks','Projects','Create with AI','People','Sermons','Try it with your team']}
};
let currentView='Admin',currentPage='Dashboard',taskFilter='All',taskSearch='',hiddenWidgets=new Set(),suggestions=[],meetings=[];
let workspaceMode='sample',churchName='Grace Community Church',departments=['Administration','Communications','Finance','Facilities','Hospitality','Worship','Youth','Outreach'];
const TEST_KEY='leadershipOsTestWorkspaceV1';
const sampleSnapshot=JSON.parse(JSON.stringify({users,tasks,projects,sermons,notes,departments,churchName}));
let permissions={
'View all tasks':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:0,Member:0},
'Create tasks and projects':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:1},
'Edit people':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:0,Member:0},
'View meeting notes':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:0},
'Manage automations':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:0,Member:0},
'Approve decisions':{Admin:1,Pastor:1,'Executive Assistant':0,Finance:0,Member:0},
'Send weekly update':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:0,Member:0},
'Manage roles and permissions':{Admin:1,Pastor:0,'Executive Assistant':0,Finance:0,Member:0},
'Export data':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:0,Member:0}
};
let automations=[
{name:'Assignment confirmations',detail:'Send owner, due date, and update link when a task is created.',on:true},
{name:'Due date reminders',detail:'Remind owners 3 days before, 1 day before, and after a missed due date.',on:true},
{name:'Decision escalation',detail:'Escalate Needs a decision and Waiting for approval items to the approver.',on:true},
{name:'Monday weekly update',detail:'Draft the leadership update from current task activity.',on:true},
{name:'Archive completed work',detail:'Archive tasks completed more than 90 days ago.',on:false}
];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const user=id=>users.find(u=>u.id===Number(id))||users[0]||{id:0,name:'No person yet',title:'Add your team',dept:'Administration',role:'Member',email:'',phone:''};
const initials=n=>n.replace('Pastor ','').split(' ').map(x=>x[0]).slice(0,2).join('');
function currentPerson(){
 if(workspaceMode==='sample')return user(viewDefs[currentView].person);
 if(currentView==='Pastor')return users.find(u=>u.role==='Pastor')||users[0];
 if(currentView==='Executive Assistant')return users.find(u=>u.role==='Executive Assistant')||users[0];
 if(currentView==='Finance')return users.find(u=>u.dept==='Finance'&&u.role==='Department Lead')||users.find(u=>u.dept==='Finance')||users[0];
 if(currentView==='Member')return users.find(u=>u.role==='Member')||users[users.length-1]||users[0];
 return users.find(u=>u.role==='Admin')||users.find(u=>u.role==='Executive Assistant')||users[0];
}
function saveTest(){
 if(workspaceMode!=='test')return;
 try{localStorage.setItem(TEST_KEY,JSON.stringify({churchName,departments,users,tasks,projects,sermons,notes,meetings}))}catch(e){}
}
function applyWorkspace(data,mode){
 workspaceMode=mode;churchName=data.churchName||'Your Church';departments=data.departments||departments;
 users=data.users||[];tasks=data.tasks||[];projects=data.projects||[];sermons=data.sermons||[];notes=data.notes||[];meetings=data.meetings||[];suggestions=[];
}
function scopedTasks(){
 if(currentView==='Finance')return tasks.filter(t=>t.dept===(currentPerson()||{}).dept);
 if(currentView==='Member')return tasks.filter(t=>t.owner===(currentPerson()||{}).id);
 return tasks;
}
function scopedPeople(){
 if(currentView==='Finance')return users.filter(u=>u.dept===(currentPerson()||{}).dept||u.dept==='Administration');
 if(currentView==='Member'){const me=currentPerson()||{};return users.filter(u=>u.dept===me.dept||u.role==='Pastor'||u.role==='Executive Assistant')}
 return users;
}
function statusClass(s){return {'In Progress':'progress','Waiting for approval':'approval','Needs a decision':'decision','Needs help':'help','On hold':'hold','Complete':'complete'}[s]||''}
function personCell(id){const u=user(id);return `<span class="person"><span class="avatar" tabindex="0" data-tip="${esc(u.name)}, ${esc(u.title)}">${initials(u.name)}</span><span>${esc(u.name)}<small>${esc(u.title)}</small></span></span>`}
function renderChrome(){
 const me=currentPerson();
 $('#viewName').textContent=viewDefs[currentView].label;
 $('#viewDetail').textContent=(me?me.name+', '+me.title:'')+' | '+churchName+' | '+(workspaceMode==='test'?'Test workspace':'Sample workspace');
 document.title=churchName+' Leadership OS '+(workspaceMode==='test'?'Test Workspace':'Demo');
 const foot=$('#footerText');if(foot)foot.textContent=workspaceMode==='test'?churchName+' test workspace. Your entries stay in this browser until you export them.':'Grace Community Church sample demo. All people and records are fictional.';
 $('#demoTabs').innerHTML='<span>Demo, switch view</span>'+Object.keys(viewDefs).map(v=>`<button class="tab ${v===currentView?'active':''}" data-action="view" data-view="${v}">${v}</button>`).join('')+'<button class="tab try-tab" data-action="page" data-page="Try it with your team">Try it with your team</button>';
 $('#mainNav').innerHTML=viewDefs[currentView].nav.map(p=>`<button class="navbtn ${p===currentPage?'active':''}" data-action="page" data-page="${p}">${p}</button>`).join('');
}
function widget(id,label,value,filter){if(hiddenWidgets.has(id))return '';return `<button class="widget" data-action="stat" data-filter="${filter}"><b>${value}</b><span>${label}</span></button>`}
function dashboard(){
 const list=scopedTasks(),open=list.filter(t=>t.status!=='Complete');
 const attention=list.filter(t=>['Needs a decision','Waiting for approval','Needs help'].includes(t.status));
 const widgets=[
  widget('open','Open tasks',open.length,'All'),
  widget('decision','Needs a decision',list.filter(t=>t.status==='Needs a decision').length,'Needs a decision'),
  widget('approval','Waiting for approval',list.filter(t=>t.status==='Waiting for approval').length,'Waiting for approval'),
  widget('complete','Complete',list.filter(t=>t.status==='Complete').length,'Complete')
 ].join('');
 return `<section class="panel try-card"><p class="eyebrow">Test your process</p><h2>Try it with your team</h2><p class="lede">Clear the sample church and plug in your own team and meeting notes to test the system. Nothing is sent anywhere.</p><button class="btn gold" data-action="page" data-page="Try it with your team">${workspaceMode==='test'?'Open your test workspace':'Start with your team'}</button></section><section class="panel"><p class="eyebrow">${esc(viewDefs[currentView].label)}</p><h1>Good morning.</h1><p class="lede">Here is the work that needs attention in your view. Select a number to open the matching tasks.</p>
 <div class="grid">${widgets}</div>
 <div class="toolbar"><button class="btn primary" data-action="page" data-page="Create with AI">Create with AI</button><button class="btn" data-action="page" data-page="Tasks">Create a task</button><button class="btn" id="customizeBtn">Customize widgets</button></div>
 <div id="customizeBox" class="hidden notice"><strong>Show widgets</strong>${[['open','Open tasks'],['decision','Needs a decision'],['approval','Waiting for approval'],['complete','Complete']].map(w=>`<label class="checkrow"><input type="checkbox" class="widgetToggle" value="${w[0]}" ${hiddenWidgets.has(w[0])?'':'checked'}> ${w[1]}</label>`).join('')}</div>
 </section>
 <section class="panel"><h2>Needs attention</h2>${taskTable(attention.slice(0,6))}</section>
 <section class="grid2"><div class="panel"><h2>Latest sermon</h2>${sermons[0]?`<p><strong>${esc(sermons[0].title)}</strong></p><p class="meta">${esc(sermons[0].series)} | ${esc(sermons[0].scripture)} | ${esc(sermons[0].date)}</p>`:'<p class="lede">No sermons in this workspace yet.</p>'}<button class="btn" data-action="page" data-page="Sermons">Open sermon library</button></div>
 <div class="panel"><h2>Upcoming meetings</h2>${meetings.length?meetings.map(m=>`<p><strong>${esc(m.topic)}</strong><br><span class="meta">With ${esc(user(m.with).name)} | ${esc(m.when)}</span></p>`).join(''):'<p class="lede">No meetings booked in this demo session. Open a profile to book one.</p>'}</div></section>`;
}
function taskTable(list){
 if(!list.length)return '<p class="lede">No tasks match this view.</p>';
 return `<table><thead><tr><th>Task</th><th>Owner</th><th>Department</th><th>Due</th><th>Status</th><th>Priority</th></tr></thead><tbody>${list.map(t=>`<tr><td><strong>${esc(t.title)}</strong><br><span class="meta">${esc(t.project||'No project')}</span></td><td>${personCell(t.owner)}</td><td>${esc(t.dept)}</td><td>${esc(t.due)}</td><td><span class="status"><span class="dot ${statusClass(t.status)}"></span>${esc(t.status)}</span></td><td>${esc(t.priority)}</td></tr>`).join('')}</tbody></table>`;
}
function tasksPage(){
 let list=scopedTasks().filter(t=>(taskFilter==='All'||t.status===taskFilter)&&(t.title+' '+t.dept+' '+user(t.owner).name).toLowerCase().includes(taskSearch.toLowerCase()));
 return `<section class="panel"><p class="eyebrow">Tasks</p><h1>Tasks</h1><p class="lede">Every task has one owner, one department, and one due date.</p>
 <div class="toolbar"><input id="taskSearch" placeholder="Search tasks" value="${esc(taskSearch)}"><select id="taskFilter"><option>All</option>${statuses.map(s=>`<option ${s===taskFilter?'selected':''}>${s}</option>`).join('')}</select>
 ${['Admin','Executive Assistant'].includes(currentView)?'<button class="btn" id="exportBtn">Export tasks CSV</button>':''}</div>
 ${taskTable(list)}</section>
 <section class="panel"><h2>Create a task</h2><form id="taskForm" class="formgrid">
 <div class="field full"><label>Task title</label><input name="title" required placeholder="Confirm Sunday greeter roster"></div>
 <div class="field"><label>Owner</label><select name="owner">${scopedPeople().map(u=>`<option value="${u.id}">${esc(u.name)}, ${esc(u.dept)}</option>`).join('')}</select></div>
 <div class="field"><label>Due date</label><input type="date" name="due" required value="2027-01-15"></div>
 <div class="field"><label>Status</label><select name="status">${statuses.map(s=>`<option>${s}</option>`).join('')}</select></div>
 <div class="field"><label>Priority</label><select name="priority"><option>Normal</option><option>High</option><option>Urgent</option><option>Low</option></select></div>
 <div class="field"><label>Project</label><input name="project" placeholder="Sunday Welcome"></div>
 <div class="field"><label>&nbsp;</label><button class="btn primary" type="submit">Create task</button></div></form><p id="taskMsg" class="notice hidden"></p></section>`;
}
function projectsPage(){
 const me=currentPerson()||{};const visible=projects.filter(p=>['Finance','Member'].includes(currentView)?p.dept===me.dept:true);
 return `<section class="panel"><p class="eyebrow">Projects</p><h1>Projects</h1><p class="lede">Projects group related tasks and show progress from the work underneath.</p>
 <div class="grid2">${visible.map(p=>{const pt=tasks.filter(t=>t.project===p.name),done=pt.filter(t=>t.status==='Complete').length,pct=pt.length?Math.round(done/pt.length*100):0;return `<article class="card"><h3>${esc(p.name)}</h3><p class="meta">${esc(p.dept)} | Due ${esc(p.due)} | ${done} of ${pt.length} tasks complete</p><div class="progress"><i style="width:${pct}%"></i></div>${personCell(p.owner)}</article>`}).join('')}</div></section>
 <section class="panel"><h2>Create a project</h2><form id="projectForm" class="formgrid"><div class="field"><label>Project name</label><input name="name" required></div>
 <div class="field"><label>Owner</label><select name="owner">${scopedPeople().map(u=>`<option value="${u.id}">${esc(u.name)}, ${esc(u.dept)}</option>`).join('')}</select></div>
 <div class="field"><label>Due date</label><input type="date" name="due" required value="2027-02-01"></div><div class="field"><label>&nbsp;</label><button class="btn primary">Create project</button></div></form><p id="projectMsg" class="notice hidden"></p></section>`;
}
function aiPage(){
 return `<section class="panel"><p class="eyebrow">Create with AI</p><h1>Turn meeting notes into assigned work.</h1><p class="lede">Paste notes below. The system suggests tasks with owners, departments, dates, and statuses for review before anything is added.</p>
 <form id="aiForm"><div class="field"><label>Meeting notes</label><textarea name="notes" placeholder="Paste your meeting notes here, one action item per line.">${workspaceMode==='sample'?'Grace will recruit 6 greeters for the 11 AM service by Friday.\nWalter to submit Q1 ministry budget requests by January 9.\nTony is waiting for approval on the HVAC vendor quote.\nHannah needs help scheduling background checks for youth volunteers by January 12.\nRenee, urgent, confirm guest speaker travel by tomorrow.':''}</textarea></div>
 <div class="toolbar"><button class="btn primary">Find suggested tasks</button></div></form><div id="suggestionBox">${suggestionHtml()}</div></section>`;
}
function suggestionHtml(){
 if(!suggestions.length)return '';
 return `<div class="notice">Found ${suggestions.length} suggested tasks. Review them, then add the ones you want.</div>
 ${suggestions.map((s,i)=>`<article class="card" style="margin-bottom:10px"><h3>${esc(s.title)}</h3><p class="meta">${esc(user(s.owner).name)} | ${esc(s.dept)} | Due ${esc(s.due)} | ${esc(s.status)} | ${esc(s.priority)}</p><p class="meta">Source: ${esc(s.source)}</p><button class="btn small" data-action="addSuggestion" data-index="${i}">Add</button> <button class="btn small" data-action="dismissSuggestion" data-index="${i}">Dismiss</button></article>`).join('')}
 <button class="btn gold" data-action="addAllSuggestions">Add all suggested tasks</button>`;
}
function parseNotes(text){
 return text.split(/\n+/).map(x=>x.trim()).filter(Boolean).map(line=>{
  const low=line.toLowerCase();let owner=(users.find(u=>u.role==='Executive Assistant')||users[0]||{}).id;
  users.forEach(u=>{const parts=u.name.replace('Pastor ','').toLowerCase().split(' ');if(parts.some(n=>n.length>2&&new RegExp('\\b'+n+'\\b').test(low)))owner=u.id});
  const deptMatch=departments.find(d=>low.includes(d.toLowerCase()));if(deptMatch&&!users.some(u=>u.id===owner&&u.dept===deptMatch)){const lead=users.find(u=>u.dept===deptMatch);if(lead)owner=lead.id}
  let status='Not Started';
  if(low.includes('waiting for approval')||low.includes('approve'))status='Waiting for approval';
  if(low.includes('needs a decision')||low.includes('decide'))status='Needs a decision';
  if(low.includes('needs help')||low.includes('help'))status='Needs help';
  if(low.includes('on hold')||low.includes('paused'))status='On hold';
  let due='2027-01-15';
  const jan=low.match(/january\s+(\d{1,2})/);if(jan)due='2027-01-'+String(jan[1]).padStart(2,'0');
  if(low.includes('tomorrow'))due='2027-01-06';if(low.includes('friday'))due='2027-01-08';if(low.includes('monday'))due='2027-01-11';if(low.includes('thursday'))due='2027-01-14';
  let title=line;users.forEach(u=>{u.name.replace('Pastor ','').split(' ').forEach(n=>{title=title.replace(new RegExp('^'+n+'\\b[:,]?\\s*','i'),'')})});title=title.replace(/\bwill\b/i,'').trim();
  title=title.charAt(0).toUpperCase()+title.slice(1);
  return {title,owner,dept:user(owner).dept,due,status,priority:low.includes('urgent')?'Urgent':'Normal',project:'Leadership Meeting',source:line};
 });
}
function peoplePage(){
 const people=scopedPeople(),depts=[...new Set(people.map(u=>u.dept))];
 return `<section class="panel"><p class="eyebrow">People</p><h1>Org chart</h1><p class="lede">Hover a photo for name and title. Select a person to open the profile and book a meeting.</p>
 ${users[0]?`<div class="notice"><strong>${esc((users.find(u=>u.role==='Pastor')||users[0]).name)}</strong>, ${esc((users.find(u=>u.role==='Pastor')||users[0]).title)}, leads the leadership team. Department leads report through the Executive Assistant for weekly follow-up.</div>`:'<div class="notice">No people yet. Add your team in Try it with your team.</div>'}
 <div class="org">${depts.map(d=>`<section class="dept"><h3>${esc(d)}</h3>${people.filter(u=>u.dept===d).map(u=>`<button class="member" data-action="profile" data-id="${u.id}"><span class="avatar" tabindex="0" data-tip="${esc(u.name)}, ${esc(u.title)}">${initials(u.name)}</span><span><strong>${esc(u.name)}</strong><br><span class="meta">${esc(u.title)}</span></span></button>`).join('')}</section>`).join('')}</div></section>`;
}
function sermonsPage(){
 return `<section class="panel"><p class="eyebrow">Sermon library</p><h1>Sermons</h1><p class="lede">Search by title, series, scripture, or speaker.</p>
 <div class="toolbar"><input id="sermonSearch" placeholder="Search sermons"></div><div id="sermonList">${sermonList('')}</div></section>`;
}
function sermonList(q){const list=sermons.filter(s=>(s.title+s.series+s.scripture+s.speaker).toLowerCase().includes(q.toLowerCase()));return `<div class="grid2">${list.map(s=>`<article class="card"><h3>${esc(s.title)}</h3><p class="meta">${esc(s.series)} | ${esc(s.date)}</p><p>${esc(s.scripture)}<br><span class="meta">${esc(s.speaker)}</span></p><button class="btn small" data-action="sermon" data-title="${esc(s.title)}">Watch sermon</button></article>`).join('')||'<p>No sermons match.</p>'}</div>`}
function notesPage(){
 return `<section class="panel"><p class="eyebrow">Meeting notes</p><h1>Meeting notes</h1><p class="lede">Searchable notes for users with permission. Create with AI can turn these notes into suggested tasks.</p>
 <div class="toolbar"><input id="noteSearch" placeholder="Search meeting notes"></div><div id="noteList">${noteList('')}</div></section>`;
}
function noteList(q){const list=notes.filter(n=>(n.title+n.dept+n.body).toLowerCase().includes(q.toLowerCase()));return list.map(n=>`<article class="card" style="margin-bottom:10px"><h3>${esc(n.title)}</h3><p class="meta">${esc(n.dept)} | ${esc(n.date)}</p><p>${esc(n.body)}</p></article>`).join('')||'<p>No notes match.</p>'}
function weeklyPage(){
 const list=scopedTasks(),done=list.filter(t=>t.status==='Complete'),decisions=list.filter(t=>['Needs a decision','Waiting for approval'].includes(t.status)),help=list.filter(t=>t.status==='Needs help'),open=list.filter(t=>t.status!=='Complete');
 const section=(title,items)=>`<h2>${title}</h2>${items.length?`<ul>${items.map(t=>`<li><strong>${esc(t.title)}</strong>, ${esc(user(t.owner).name)}, due ${esc(t.due)}, ${esc(t.status)}</li>`).join('')}</ul>`:'<p>None this week.</p>'}`;
 return `<section class="panel"><p class="eyebrow">Weekly update</p><h1>Leadership weekly update</h1><p class="lede">Generated from current tasks in the ${esc(viewDefs[currentView].label)}. Review before sending.</p>
 ${section('Completed',done)}${section('Decisions needed',decisions)}${section('Needs help',help)}${section('Open work',open)}
 <div class="toolbar"><button class="btn primary" id="copyWeekly">Copy weekly update</button><button class="btn" onclick="window.print()">Print</button></div><p id="weeklyMsg" class="notice hidden"></p></section>`;
}
function automationsPage(){
 return `<section class="panel"><p class="eyebrow">Automations</p><h1>Automations</h1><p class="lede">Visible to Admin and Executive Assistant views only. In this demo, messages are queued and logged in the workspace.</p>
 ${automations.map((a,i)=>`<article class="card" style="margin-bottom:10px"><h3>${esc(a.name)}</h3><p>${esc(a.detail)}</p><button class="switch ${a.on?'on':''}" data-action="automation" data-index="${i}" aria-label="Toggle ${esc(a.name)}"></button> <span class="meta">${a.on?'On':'Off'}</span></article>`).join('')}
 <h2>Recent activity</h2><ul><li>Reminder queued for HVAC vendor quote decision.</li><li>Confirmation queued for guest speaker travel task.</li><li>Weekly update draft prepared for Monday review.</li></ul></section>`;
}
function adminPage(){
 const roles=Object.keys(viewDefs);
 return `<section class="panel"><p class="eyebrow">Admin</p><h1>Roles and permissions</h1><p class="lede">Admin controls what each role can see and do. Changes take effect immediately in this demo.</p>
 <table><thead><tr><th>Capability</th>${roles.map(r=>`<th>${r}</th>`).join('')}</tr></thead><tbody>
 ${Object.keys(permissions).map(cap=>`<tr><td>${esc(cap)}</td>${roles.map(r=>`<td><button class="switch ${permissions[cap][r]?'on':''}" data-action="permission" data-cap="${esc(cap)}" data-role="${r}" aria-label="${esc(cap)} for ${r}"></button></td>`).join('')}</tr>`).join('')}
 </tbody></table></section>
 <section class="panel"><h2>Branding</h2><p><img src="logo.svg" alt="Grace Community Church logo" style="width:320px;max-width:100%;background:var(--paper);padding:8px;border:1px solid var(--line)"></p>
 <p class="meta">Church name: Grace Community Church | Tagline: Faith. Family. Community. | Palette: deep navy and warm gold.</p>
 <h2>Launch checklist</h2><ul><li>Custom domain: pending client setup</li><li>Favicon: added</li><li>Privacy policy: added</li><li>Terms and conditions: added</li><li>Sample data labeled</li></ul>
 <div class="toolbar"><button class="btn" id="exportBtn2">Export tasks CSV</button></div></section>`;
}

function personRowHtml(){
 return `<div class="person-row">
 <div class="field"><label>Name</label><input name="pname" placeholder="Full name"></div>
 <div class="field"><label>Title</label><input name="ptitle" placeholder="Finance Lead"></div>
 <div class="field"><label>Department</label><input name="pdept" list="deptList" placeholder="Finance"></div>
 <div class="field"><label>Role</label><select name="prole"><option>Department Lead</option><option>Pastor</option><option>Executive Assistant</option><option>Admin</option><option>Member</option></select></div>
 </div>`;
}
function tryPage(){
 if(workspaceMode==='test'){
  return `<section class="panel try-card"><p class="eyebrow">Test your process</p><h1>Try it with your team</h1>
  <p class="lede">You are in the ${esc(churchName)} test workspace. Your entries stay in this browser. Nothing is sent anywhere.</p>
  <div class="toolbar"><button class="btn" data-action="backToSample">Switch back to sample demo</button>
  <button class="btn" data-action="resetTest">Reset test workspace</button>
  <button class="btn gold" id="exportSetupBtn">Export setup file</button>
  <label class="btn file-btn">Import setup file<input type="file" id="importSetupInput" accept="application/json,.json" hidden></label></div>
  <p class="notice">Download the setup file when you are done testing. If you sign and pay, this information carries over into your live workspace, so your team, departments, and tasks do not have to be entered twice.</p>
  <p id="tryMsg" class="notice hidden"></p></section>
  <section class="panel"><p class="eyebrow">Step 2</p><h2>Paste your meeting notes</h2>
  <p class="lede">One action item per line works best. The system suggests tasks with owners, departments, and dates for your review.</p>
  <form id="aiForm"><div class="field"><label>Meeting notes</label><textarea name="notes" placeholder="Example: Dana will confirm Sunday greeters by Friday."></textarea></div>
  <div class="toolbar"><button class="btn primary">Find suggested tasks</button></div></form>
  <div id="suggestionBox">${suggestionHtml()}</div></section>
  <section class="panel"><h2>Your workspace so far</h2><p>${users.length} people | ${departments.length} departments | ${tasks.length} tasks | ${projects.length} projects</p>
  <div class="toolbar"><button class="btn" data-action="page" data-page="Dashboard">Open dashboard</button><button class="btn" data-action="page" data-page="People">Open org chart</button><button class="btn" data-action="page" data-page="Tasks">Open tasks</button></div></section>`;
 }
 return `<section class="panel try-card"><p class="eyebrow">Test your process</p><h1>Try it with your team</h1>
 <p class="lede">Clear the sample church and plug in your own team and meeting notes to test the system. Nothing is sent anywhere.</p>
 <form id="trySetupForm">
 <p class="eyebrow">Step 1</p><h2>Your church and departments</h2>
 <div class="formgrid">
 <div class="field"><label>Church name</label><input name="church" required placeholder="Your church name"></div>
 <div class="field"><label>Departments, one per line</label><textarea name="departments" style="min-height:86px">${departments.join('\n')}</textarea></div>
 </div>
 <datalist id="deptList">${departments.map(d=>`<option value="${esc(d)}">`).join('')}</datalist>
 <h2 style="margin-top:18px">Your people</h2>
 <p class="lede">Add the pastor, the executive assistant, and a few department leads. You can test with a small team.</p>
 <div id="peopleRows">${personRowHtml()}${personRowHtml()}${personRowHtml()}</div>
 <div class="toolbar"><button class="btn" type="button" id="addPersonRow">Add another person</button></div>
 <p class="notice">Starting clears the sample church from this browser session. You can switch back to the sample demo at any time. If you sign and pay, the information you enter here can carry over into your live workspace.</p>
 <div class="toolbar"><button class="btn gold" type="submit">Clear sample and start my test workspace</button>
 <label class="btn file-btn">Import setup file<input type="file" id="importSetupInput" accept="application/json,.json" hidden></label></div>
 <p id="tryMsg" class="notice hidden"></p>
 </form></section>`;
}
function exportSetup(){
 const data={format:'leadership-os-setup',version:1,exportedAt:new Date().toISOString(),note:'Setup file for carry-over into a live workspace after signing and payment.',churchName,departments,users,tasks,projects,notes,meetings};
 const slug=churchName.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'church';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 a.download=slug+'-test-workspace-setup.json';a.click();URL.revokeObjectURL(a.href);
}
function importSetup(file){
 const reader=new FileReader();
 reader.onload=()=>{
  try{
   const data=JSON.parse(reader.result);
   if(!data||!Array.isArray(data.users)||!data.churchName)throw new Error('bad file');
   if(!confirm('Import this setup file and replace the current workspace in this browser?'))return;
   applyWorkspace({churchName:data.churchName,departments:data.departments||departments,users:data.users,tasks:data.tasks||[],projects:data.projects||[],sermons:[],notes:data.notes||[],meetings:data.meetings||[]},'test');
   currentPage='Try it with your team';saveTest();render();
  }catch(e){alert('That file could not be imported. Please choose a setup file exported from this demo.')}
 };
 reader.readAsText(file);
}
function render(){
 renderChrome();
 const pages={Dashboard:dashboard,Tasks:tasksPage,Projects:projectsPage,'Create with AI':aiPage,People:peoplePage,Sermons:sermonsPage,'Meeting Notes':notesPage,'Weekly Update':weeklyPage,Automations:automationsPage,Admin:adminPage,'Try it with your team':tryPage};
 $('#app').innerHTML=(pages[currentPage]||dashboard)();
 bindPage();saveTest();
}
function bindPage(){
 const cb=$('#customizeBtn');if(cb)cb.onclick=()=>$('#customizeBox').classList.toggle('hidden');
 document.querySelectorAll('.widgetToggle').forEach(x=>x.onchange=()=>{x.checked?hiddenWidgets.delete(x.value):hiddenWidgets.add(x.value);render()});
 const ts=$('#taskSearch');if(ts)ts.oninput=()=>{taskSearch=ts.value;const pos=ts.selectionStart;render();const n=$('#taskSearch');n.focus();n.setSelectionRange(pos,pos)};
 const tf=$('#taskFilter');if(tf)tf.onchange=()=>{taskFilter=tf.value;render()};
 const form=$('#taskForm');if(form)form.onsubmit=e=>{e.preventDefault();const d=new FormData(form),owner=user(d.get('owner'));tasks.unshift({id:Date.now(),title:d.get('title'),owner:owner.id,dept:owner.dept,due:d.get('due'),status:d.get('status'),priority:d.get('priority'),project:d.get('project')||'General'});render();const m=$('#taskMsg');m.textContent='Task created and confirmation queued for '+owner.name+'.';m.classList.remove('hidden')};
 const pf=$('#projectForm');if(pf)pf.onsubmit=e=>{e.preventDefault();const d=new FormData(pf),owner=user(d.get('owner'));projects.unshift({name:d.get('name'),owner:owner.id,dept:owner.dept,due:d.get('due')});render();const m=$('#projectMsg');m.textContent='Project created for '+owner.dept+'.';m.classList.remove('hidden')};
 const ai=$('#aiForm');if(ai)ai.onsubmit=e=>{e.preventDefault();suggestions=parseNotes(new FormData(ai).get('notes'));render()};
 const ss=$('#sermonSearch');if(ss)ss.oninput=()=>{$('#sermonList').innerHTML=sermonList(ss.value)};
 const ns=$('#noteSearch');if(ns)ns.oninput=()=>{$('#noteList').innerHTML=noteList(ns.value)};
 const ex=$('#exportBtn')||$('#exportBtn2');if(ex)ex.onclick=exportCsv;
 const addRow=$('#addPersonRow');if(addRow)addRow.onclick=()=>{$('#peopleRows').insertAdjacentHTML('beforeend',personRowHtml())};
 const setup=$('#trySetupForm');if(setup)setup.onsubmit=e=>{e.preventDefault();
  if(!confirm('Clear the sample church and start your test workspace?'))return;
  const d=new FormData(setup);
  const depts=String(d.get('departments')).split(/\n+/).map(x=>x.trim()).filter(Boolean);
  const names=d.getAll('pname'),titles=d.getAll('ptitle'),pdepts=d.getAll('pdept'),roles=d.getAll('prole');
  const people=names.map((name,i)=>({name:String(name).trim(),title:String(titles[i]||'').trim(),dept:String(pdepts[i]||'').trim(),role:roles[i]})).filter(x=>x.name)
   .map((x,i)=>({id:i+1,name:x.name,title:x.title||x.role,dept:x.dept||depts[0]||'Administration',role:x.role,email:'',phone:''}));
  if(!people.length){const m=$('#tryMsg');m.textContent='Add at least one person to start your test workspace.';m.classList.remove('hidden');return}
  applyWorkspace({churchName:String(d.get('church')).trim(),departments:depts.length?depts:departments,users:people,tasks:[],projects:[],sermons:[],notes:[],meetings:[]},'test');
  currentView='Admin';currentPage='Try it with your team';saveTest();render()};
 const expSetup=$('#exportSetupBtn');if(expSetup)expSetup.onclick=exportSetup;
 const imp=$('#importSetupInput');if(imp)imp.onchange=()=>{if(imp.files[0])importSetup(imp.files[0])};
 const copy=$('#copyWeekly');if(copy)copy.onclick=async()=>{const text=document.querySelector('main').innerText;try{await navigator.clipboard.writeText(text)}catch(e){}const m=$('#weeklyMsg');m.textContent='Weekly update copied for review.';m.classList.remove('hidden')};
}
function exportCsv(){
 const rows=[['Title','Owner','Department','Due','Status','Priority','Project'],...scopedTasks().map(t=>[t.title,user(t.owner).name,t.dept,t.due,t.status,t.priority,t.project])];
 const csv=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='grace-community-church-tasks.csv';a.click();URL.revokeObjectURL(a.href);
}
function openProfile(id){
 const u=user(id),mine=tasks.filter(t=>t.owner===u.id&&t.status!=='Complete');
 $('#modalRoot').innerHTML=`<div class="modal-back"><section class="modal" role="dialog" aria-modal="true">
 <div class="person"><span class="avatar large" tabindex="0" data-tip="${esc(u.name)}, ${esc(u.title)}">${initials(u.name)}</span><span><h2 style="font-family:Georgia,serif;color:var(--navy);margin:0">${esc(u.name)}</h2><span class="meta">${esc(u.title)} | ${esc(u.dept)} | ${esc(u.role)}</span></span></div>
 <p>Email: <a href="mailto:${esc(u.email)}">${esc(u.email)}</a><br>Phone: <a href="tel:${esc(u.phone.replace(/[^0-9]/g,''))}">${esc(u.phone)}</a></p>
 <h3>Open tasks</h3>${mine.length?`<ul>${mine.map(t=>`<li>${esc(t.title)} <span class="meta">due ${esc(t.due)}, ${esc(t.status)}</span></li>`).join('')}</ul>`:'<p>No open tasks.</p>'}
 <h3>Book a meeting</h3><form id="meetingForm" class="formgrid"><div class="field"><label>Date and time</label><input type="datetime-local" name="when" required value="2027-01-12T10:00"></div>
 <div class="field"><label>Topic</label><input name="topic" required placeholder="Weekly check-in"></div>
 <div class="field"><button class="btn primary">Book meeting</button></div><div class="field"><button class="btn" type="button" data-action="closeModal">Close</button></div></form>
 <p id="meetingMsg" class="notice hidden"></p></section></div>`;
 $('#meetingForm').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);meetings.unshift({with:u.id,when:d.get('when').replace('T',' '),topic:d.get('topic')});const m=$('#meetingMsg');m.textContent='Meeting booked with '+u.name+'. Calendar invite queued for both people.';m.classList.remove('hidden')};
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return;const a=el.dataset.action;
 if(a==='view'){currentView=el.dataset.view;if(!viewDefs[currentView].nav.includes(currentPage))currentPage='Dashboard';render()}
 if(a==='page'){currentPage=el.dataset.page;render()}
 if(a==='stat'){taskFilter=el.dataset.filter;currentPage='Tasks';render()}
 if(a==='profile')openProfile(el.dataset.id);
 if(a==='closeModal')$('#modalRoot').innerHTML='';
 if(a==='sermon')alert('Demo sermon player: '+el.dataset.title);
 if(a==='addSuggestion'){const s=suggestions.splice(Number(el.dataset.index),1)[0];tasks.unshift({id:Date.now(),...s});render()}
 if(a==='dismissSuggestion'){suggestions.splice(Number(el.dataset.index),1);render()}
 if(a==='addAllSuggestions'){suggestions.forEach(s=>tasks.unshift({id:Date.now()+Math.random(),...s}));suggestions=[];currentPage='Tasks';taskFilter='All';render()}
 if(a==='automation'){const i=Number(el.dataset.index);automations[i].on=!automations[i].on;render()}
 if(a==='backToSample'){if(confirm('Switch back to the sample demo? Your test workspace stays saved in this browser.')){applyWorkspace(JSON.parse(JSON.stringify(sampleSnapshot)),'sample');currentPage='Dashboard';render()}}
 if(a==='resetTest'){if(confirm('Reset the test workspace? This clears your test team, tasks, and notes from this browser.')){try{localStorage.removeItem(TEST_KEY)}catch(e){}applyWorkspace(JSON.parse(JSON.stringify(sampleSnapshot)),'sample');currentPage='Try it with your team';render()}}
 if(a==='permission'){const cap=el.dataset.cap,role=el.dataset.role;permissions[cap][role]=permissions[cap][role]?0:1;render()}
});
try{const saved=JSON.parse(localStorage.getItem(TEST_KEY)||'null');if(saved&&saved.churchName&&Array.isArray(saved.users)&&saved.users.length)applyWorkspace(saved,'test')}catch(e){}
render();
