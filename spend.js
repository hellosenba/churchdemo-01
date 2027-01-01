// My expenses and Travel. Loaded after ops.js and before app.js.
// Everything lives in memory and clears when the window closes.
const RECEIPT_MIN=25;
const CLAIM_STAGES=['Draft','Submitted','Approved','Paid back','Sent back'];
const TRIP_STAGES=['Planning','Waiting for approval','Booking','Booked','Sent'];
const TRIP_HELP={'Planning':'Add flights, a hotel, and a car, then send it for approval.','Waiting for approval':'Someone other than the planner and the traveler approves the cost.','Booking':'Book each part, then enter its confirmation number here.','Booked':'Everything is confirmed. Build the itinerary and send it.','Sent':'The traveler has one itinerary with everything in it.'};
const OWN='My own money',CARD='Church card';
let sp={};
function resetSpendView(){sp={view:typeof currentView==='undefined'?'':currentView,claimStage:'',claimForm:null,receipt:null,tripStage:'',trip:null,tripForm:false,profiles:false,profile:'',itemForm:null,share:false}}
resetSpendView();
const syncSpendView=()=>{if(sp.view!==currentView){const trip=sp.trip;resetSpendView();sp.trip=trip}};
['Travel','Meals','Fuel and mileage'].forEach(x=>{if(!expenseCategories.includes(x))expenseCategories.push(x)});

/* ---------- sample data ---------- */
function receiptImage(c){
 const e=s=>String(s).replace(/[&<>"]/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[x]));
 const tax=Math.round(c.amount*7.5)/100,sub=Math.round((c.amount-tax)*100)/100;
 const row=(y,a,b,w)=>`<text x="24" y="${y}"${w?' font-weight="bold"':''}>${e(a)}</text><text x="276" y="${y}" text-anchor="end"${w?' font-weight="bold"':''}>${e(b)}</text>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 330" width="300" height="330" font-family="Courier New,Courier,monospace" font-size="13" fill="#202833"><path d="M0 0H300V322L285 330 270 322 255 330 240 322 225 330 210 322 195 330 180 322 165 330 150 322 135 330 120 322 105 330 90 322 75 330 60 322 45 330 30 322 15 330 0 322Z" fill="#fffdf8" stroke="#d9d4c8"/><text x="150" y="42" text-anchor="middle" font-size="16" font-weight="bold">${e(c.merchant)}</text><text x="150" y="62" text-anchor="middle">${e(c.date)}</text><path d="M24 80H276M24 178H276" stroke="#68707c" stroke-dasharray="4 4"/>${row(106,String(c.category).slice(0,22),'$'+sub.toFixed(2))}${row(132,'Tax','$'+tax.toFixed(2))}${row(206,'TOTAL','$'+Number(c.amount).toFixed(2),1)}${row(234,'Paid with',c.paid===CARD?'Card':'Personal')}<text x="150" y="288" text-anchor="middle" fill="#9b3a32">SAMPLE RECEIPT</text></svg>`;
 return {name:String(c.merchant).toLowerCase().replace(/[^a-z0-9]+/g,'-')+'-receipt.svg',url:'data:image/svg+xml,'+encodeURIComponent(svg),image:true};
}
function sampleClaims(){
 const blurry='The photo cuts off the total. Please add one that shows the whole receipt.';
 const rows=[
  [10,'Draft','Corner Market','2026-12-30',64.2,'Food and supplies','Hospitality',OWN,'Snacks for the welcome table',0],
  [10,'Submitted','Harvest Bakery','2026-12-28',48.75,'Food and supplies','Hospitality',OWN,'Pastries for new member Sunday',1],
  [10,'Approved','Parkway Party Supply','2026-12-21',86.1,'Events','Hospitality',OWN,'Christmas dinner table covers',1],
  [10,'Paid back','Corner Market','2026-12-12',112.35,'Food and supplies','Hospitality',OWN,'Coffee and creamer',1],
  [10,'Sent back','Main Street Print','2026-12-19',39.5,'Printing','Hospitality',OWN,'Welcome cards',1,blurry],
  [1,'Draft','Oak Table Cafe','2026-12-30',42.8,'Meals','Administration',CARD,'Lunch with a new member family',0],
  [1,'Submitted','Cornerstone Books','2026-12-27',96.4,'Supplies','Administration',CARD,'Commentaries for the January series',1],
  [1,'Approved','Oak Table Cafe','2026-12-15',58.25,'Meals','Administration',CARD,'Elder lunch meeting',1],
  [1,'Paid back','Quick Fuel','2026-12-10',47.6,'Fuel and mileage','Administration',OWN,'Hospital visits',1],
  [1,'Sent back','Airport Parking','2026-12-17',54,'Travel','Administration',OWN,'Parking, regional meeting',1,'Which trip was this for? Please add it to the note.'],
  [2,'Draft','Paper and Post','2026-12-30',31.9,'Supplies','Administration',CARD,'Certified mail',0],
  [2,'Submitted','Paper and Post','2026-12-29',127.48,'Supplies','Administration',CARD,'Binders for the January planning meeting',1],
  [2,'Approved','Harvest Bakery','2026-12-18',74.3,'Meals','Administration',CARD,'Staff breakfast',1],
  [2,'Paid back','Quick Fuel','2026-12-09',38.15,'Fuel and mileage','Administration',OWN,'Bank and supply run',1],
  [2,'Sent back','Main Street Print','2026-12-16',68,'Printing','Administration',CARD,'Guest speaker folders',1,blurry],
  [4,'Draft','Paper and Post','2026-12-30',29.95,'Supplies','Finance',CARD,'Year end mailing envelopes',0],
  [4,'Submitted','Ledger Supply Co','2026-12-28',83.6,'Supplies','Finance',OWN,'Deposit bags and receipt books',1],
  [4,'Approved','Paper and Post','2026-12-14',44.2,'Supplies','Finance',CARD,'Giving statement paper',1],
  [4,'Paid back','Quick Fuel','2026-12-08',26.4,'Fuel and mileage','Finance',OWN,'Bank deposits',1],
  [4,'Sent back','Ledger Supply Co','2026-12-11',61.75,'Supplies','Finance',OWN,'Filing boxes',1,'Please split the personal item from this receipt.'],
  [5,'Submitted','Benton Hardware','2026-12-29',318.9,'Repairs','Facilities',CARD,'Door closer for the east entrance',1],
  [8,'Submitted','Pizza Corner','2026-12-27',142.6,'Food and supplies','Youth',CARD,'Youth night dinner',1],
  [8,'Submitted','Pizza Corner','2026-12-27',142.6,'Food and supplies','Youth',CARD,'Youth night dinner',1],
  [7,'Submitted','Stage and Sound','2026-12-26',214,'Equipment','Worship',OWN,'Replacement guitar cable and stands',1]];
 return rows.map(([userId,status,merchant,date,amount,category,dept,paid,note,hasReceipt,reason],i)=>{
  const c={id:i+1,userId,status,merchant,date,amount,category,dept,paid,note,reason:reason||'',receipt:null,history:[]};
  if(hasReceipt)c.receipt=receiptImage(c);
  const day=niceDate(date);c.history.push({at:day,text:'Created'});
  if(status!=='Draft')c.history.unshift({at:day,text:'Submitted to Finance'});
  if(['Approved','Paid back'].includes(status))c.history.unshift({at:day,text:'Approved by '+(userId===4?'Renee Alvarez':'Walter Hughes')});
  if(status==='Paid back')c.history.unshift({at:day,text:'Marked as paid back'});
  if(status==='Sent back')c.history.unshift({at:day,text:'Sent back by '+(userId===4?'Renee Alvarez':'Walter Hughes')+': '+reason});
  return c;
 });
}
function sampleTrips(){
 const F=(provider,number,from,to,start,end,conf,cost,details)=>({type:'Flight',provider,number,from,to,start,end,conf,cost,details,phone:'(555) 010-2001'});
 const H=(provider,place,start,end,conf,cost,details)=>({type:'Hotel',provider,place,start,end,conf,cost,details,phone:'(555) 010-2002'});
 const C=(provider,place,start,end,conf,cost,details)=>({type:'Rental car',provider,place,start,end,conf,cost,details,phone:'(555) 010-2003'});
 const E=(provider,place,start,end,details)=>({type:'Event',provider,place,start,end,conf:'',cost:0,details,phone:''});
 const T=(id,status,title,purpose,traveler,email,userId,city,dept,fund,items,more)=>({id,status,title,purpose,traveler,email,userId,city,dept,fund,by:'Renee Alvarez',approved:0,sent:[],history:[{at:'Dec 22, 2026',text:'Planned by Renee Alvarez'}],items:items.map((x,i)=>({id:id*100+i,...x})),...more});
 const ok=(amount,who)=>({approved:amount,history:[{at:'Dec 28, 2026',text:'Approved by '+who},{at:'Dec 22, 2026',text:'Planned by Renee Alvarez'}]});
 return [
  T(1,'Planning','Youth leaders conference','Conference','Hannah Kim','hannah.kim@example.org',8,'Nashville, TN','Youth','Youth Fund',[
   F('Northline Air','NL 218','DFW','BNA','2027-03-11T08:15','2027-03-11T10:10','',248,'')]),
  T(2,'Waiting for approval','Missions partner visit','Missions','Victor Ramos','victor.ramos@example.org',9,'San Antonio, TX','Outreach','Missions Fund',[
   F('Northline Air','NL 1160','DFW','SAT','2027-02-22T07:30','2027-02-22T08:40','',164,''),H('Mission Plaza Hotel','410 Garden Street, San Antonio, TX','2027-02-22T15:00','2027-02-24T11:00','',298,'One room'),F('Northline Air','NL 1187','SAT','DFW','2027-02-24T17:20','2027-02-24T18:30','',158,'')],{history:[{at:'Dec 30, 2026',text:'Sent for approval by Renee Alvarez'},{at:'Dec 22, 2026',text:'Planned by Renee Alvarez'}]}),
  T(3,'Booking','Regional pastors gathering','Conference','Pastor Micah Thompson','micah.thompson@example.org',1,'Atlanta, GA','Administration','General Fund',[
   F('Northline Air','NL 604','DFW','ATL','2027-02-01T09:05','2027-02-01T12:10','QX7M2L',226,'Seat 14C'),H('Peachtree House','88 Ridge Avenue, Atlanta, GA','2027-02-01T16:00','2027-02-03T11:00','',342,'King room'),C('Crestline Rental','ATL airport, rental center','2027-02-01T12:45','2027-02-03T15:00','',131,'Compact'),F('Northline Air','NL 655','ATL','DFW','2027-02-03T17:10','2027-02-03T18:35','QX7M2L',219,'Seat 11A')],ok(918,'Walter Hughes')),
  T(4,'Booked','Revival Week guest speaker','Guest speaker','Dr. Lena Whitfield','lena.whitfield@example.org',null,'Dallas, TX','Administration','General Fund',[
   F('Northline Air','NL 331','CLT','DFW','2027-02-08T10:20','2027-02-08T12:05','RW4K9T',284,'Seat 8C, one checked bag'),C('Crestline Rental','DFW airport, rental center','2027-02-08T12:40','2027-02-12T09:00','CR-58213',214,'Midsize'),H('The Alder Hotel','1200 Market Street, Dallas, TX','2027-02-08T15:00','2027-02-12T08:00','AH-77402',612,'King room, breakfast included'),E('Revival Week opening service','Grace Community Church, main sanctuary','2027-02-09T19:00','2027-02-09T20:30','Arrive by 6:15 PM. Renee meets you at the east entrance.'),F('Northline Air','NL 348','DFW','CLT','2027-02-12T10:45','2027-02-12T14:20','RW4K9T',271,'Seat 9A')],ok(1381,'Pastor Micah Thompson')),
  T(5,'Sent','Leadership retreat','Retreat','Pastor Micah Thompson','micah.thompson@example.org',1,'Denver, CO','Administration','General Fund',[
   F('Northline Air','NL 902','DFW','DEN','2027-01-18T08:30','2027-01-18T09:35','PL3T8V',198,'Seat 6D'),C('Crestline Rental','DEN airport, rental center','2027-01-18T10:15','2027-01-20T14:30','CR-51907',148,'Midsize SUV'),H('Pine Ridge Lodge','25 Summit Road, Denver, CO','2027-01-18T15:00','2027-01-20T11:00','PR-20388',376,'King room'),E('Retreat sessions','Pine Ridge Lodge, Aspen Room','2027-01-19T09:00','2027-01-19T16:00','Lunch is provided.'),F('Northline Air','NL 937','DEN','DFW','2027-01-20T16:40','2027-01-20T19:35','PL3T8V',204,'Seat 7A')],{...ok(926,'Walter Hughes'),sent:[{name:'Pastor Micah Thompson',to:'micah.thompson@example.org',at:'Dec 29, 2026'}]}),
  T(6,'Sent','Hospitality team training','Training','Maya Ellis','maya.ellis@example.org',10,'Austin, TX','Hospitality','General Fund',[
   C('Crestline Rental','450 Commerce Drive, Dallas, TX','2027-01-22T08:00','2027-01-23T18:00','CR-52260',96,'Compact'),H('Lakeline Inn','700 Shore Lane, Austin, TX','2027-01-22T15:00','2027-01-23T11:00','LI-41175',129,'Two queens'),E('Welcome team workshop','Lakeline Inn, Hall B','2027-01-22T17:00','2027-01-22T20:00','Dinner is included.')],{...ok(225,'Pastor Micah Thompson'),sent:[{name:'Maya Ellis',to:'maya.ellis@example.org',at:'Dec 29, 2026'}]})];
}
function sampleTravelers(){
 const A='Flight',H='Hotel',C='Rental car';
 return [['Pastor Micah Thompson','Aisle seat, near the front','King room, quiet floor',[[A,'Northline Air','NL-12345',1],[A,'Bluefield Airways','BF-60718',0],[H,'Peachtree House','PH-4482',1],[C,'Crestline Rental','CL-90021',1]]],
  ['Dr. Lena Whitfield','Aisle seat','King room',[[A,'Northline Air','NL-77310',1],[H,'The Alder Hotel','AH-2056',1],[C,'Crestline Rental','CL-55148',1]]],
  ['Maya Ellis','','Two queens',[[H,'Lakeline Inn','LI-3390',1],[C,'Crestline Rental','CL-20417',1]]],
  ['Victor Ramos','Window seat','',[[A,'Northline Air','NL-40962',1]]]]
  .map(([name,seat,room,list],n)=>({name,seat,room,saved:list.map(([type,company,number,preferred],i)=>({id:n*10+i+1,type,company,number,preferred:!!preferred}))}));
}
function resetSpend(sample){
 resetSpendView();
 ops.travelers=sample?sampleTravelers():[];ops.claims=sample?sampleClaims():[];ops.trips=sample?sampleTrips():[];
 ops.cards=sample?[{userId:1,limit:1000},{userId:2,limit:1500},{userId:4,limit:750},{userId:5,limit:1200},{userId:8,limit:250}]:[];
 const fundOf={Youth:'Youth Fund',Facilities:'Building Fund',Outreach:'Missions Fund'};
 ops.claims.filter(c=>['Approved','Paid back'].includes(c.status)).forEach(c=>{c.fund=fundOf[c.dept]||'General Fund';claimLedger(c)});
 ops.trips.forEach(t=>{t.items.forEach(x=>{const s=savedFor(t.traveler,x.type,x.provider);if(s)x.member=s.number});tripLedger(t,'2026-12-29')});
}

/* ---------- shared pieces ---------- */
const me=()=>currentPerson()||{};
// On a phone the menu fills the first screen, so go to the page itself.
const toTop=()=>innerWidth<=900?$('#app').scrollIntoView():window.scrollTo(0,0);
const newId=()=>Date.now()+Math.floor(Math.random()*1000);
const note=(x,text)=>x.history.unshift({at:stamp(),text});
const stageLine=(stages,now)=>{const at=stages.indexOf(now);return `<ol class="stages">${stages.map((s,i)=>`<li class="${i<at?'done':i===at?'now':''}" ${i===at?'aria-current="step"':''}>${s}</li>`).join('')}</ol>`};
const stageFilter=(stages,counts,current,action)=>`<div class="stagebar" role="group" aria-label="Filter by stage">${[['','All'],...stages.map(s=>[s,s])].map(([v,l])=>`<button class="${v===current?'active':''}" aria-pressed="${v===current}" data-action="${action}" data-stage="${v}"><b>${v?counts(v):stages.reduce((n,s)=>n+counts(s),0)}</b>${l}</button>`).join('')}</div>`;
const tag=(s,cls)=>`<span class="status"><span class="dot ${cls}"></span>${esc(s)}</span>`;
const claimTag=s=>tag(s,{Draft:'',Submitted:'approval',Approved:'progress','Paid back':'complete','Sent back':'help'}[s]);
const tripTag=s=>tag(s,{Planning:'','Waiting for approval':'approval',Booking:'progress',Booked:'complete',Sent:'complete'}[s]);
const historyHtml=x=>`<h3>History</h3><ul>${x.history.map(h=>`<li>${esc(h.text)}<br><span class="meta">${esc(h.at)}</span></li>`).join('')}</ul>`;
function tell(kind,to,subject,body){return to?queue(kind,null,{to,subject,body}):null}

/* ---------- my expenses ---------- */
function claimLedger(c){
 ops.expenses=ops.expenses.filter(x=>x.claimId!==c.id);
 if(['Approved','Paid back'].includes(c.status))ops.expenses.push({id:'c'+c.id,claimId:c.id,date:c.date,dept:c.dept,fund:c.fund||'Not assigned',category:c.category,note:c.merchant+', '+user(c.userId).name,amount:c.amount});
}
const cardMonth=()=>{const now=todayIso().slice(0,7),all=ops.claims.filter(c=>c.paid===CARD).map(c=>c.date.slice(0,7)).sort();return all.includes(now)||!all.length?now:all[all.length-1]};
const cardUsed=id=>total(ops.claims.filter(c=>c.userId===id&&c.paid===CARD&&c.date.startsWith(cardMonth())).map(c=>c.amount));
function claimChecks(c){
 const out=[];
 if(!c.receipt&&c.amount>=RECEIPT_MIN)out.push('Needs a receipt');
 if(ops.claims.some(x=>x.id!==c.id&&x.userId===c.userId&&x.date===c.date&&x.amount===c.amount&&x.merchant.toLowerCase()===c.merchant.toLowerCase()))out.push('Possible duplicate');
 const card=ops.cards.find(x=>x.userId===c.userId);
 if(c.paid===CARD&&card&&c.date.startsWith(cardMonth())&&cardUsed(c.userId)>card.limit)out.push('Over the card limit');
 return out;
}
const flagsHtml=c=>claimChecks(c).map(x=>`<br><span class="health help">${x}</span>`).join('');
function myExpensesPage(){
 syncSpendView();
 const id=me().id,mine=ops.claims.filter(c=>c.userId===id),card=ops.cards.find(x=>x.userId===id);
 const list=mine.filter(c=>!sp.claimStage||c.status===sp.claimStage).sort((a,b)=>CLAIM_STAGES.indexOf(a.status)-CLAIM_STAGES.indexOf(b.status)||b.date.localeCompare(a.date));
 const sum=f=>money(total(mine.filter(f).map(c=>c.amount)));
 const stats=[[sum(c=>c.status==='Submitted'),'Waiting for Finance'],[sum(c=>c.paid===OWN&&c.status==='Approved'),'Approved, on its way back to you'],[mine.filter(c=>['Draft','Sent back'].includes(c.status)).length,'Need something from you']];
 if(card)stats.push([money(total([card.limit,-cardUsed(id)])),'Left on your church card, '+monthName(cardMonth()),cardUsed(id)>card.limit]);
 return `${flashHtml()}${sp.claimForm?claimFormHtml():''}<section class="panel"><p class="eyebrow">My expenses</p><h1>Your receipts and payback</h1><p class="lede">Upload a receipt and submit it. Finance reviews it, and you can follow it here. Only you and people with access to Finances can see it.</p>
 ${statHtml(stats)}<div class="toolbar"><button class="btn primary" data-action="newClaim">Upload an expense</button></div></section>
 <section class="panel"><h2>Where each one stands</h2>${mine.length?stageFilter(CLAIM_STAGES,s=>mine.filter(c=>c.status===s).length,sp.claimStage,'claimStage'):''}
 ${list.length?`<table><thead><tr><th>Expense</th><th>Date</th><th>Amount</th><th>Paid with</th><th>Stage</th><th></th></tr></thead><tbody>${list.map(c=>`<tr><td><button class="task-link" data-action="openClaim" data-id="${c.id}"><strong>${esc(c.merchant)}</strong></button><br><span class="meta">${esc(c.note)}</span></td><td>${esc(niceDate(c.date))}</td><td>${money(c.amount)}</td><td>${c.paid}</td><td>${claimTag(c.status)}${flagsHtml(c)}${c.status==='Sent back'?`<br><span class="meta">${esc(c.reason)}</span>`:''}</td><td>${['Draft','Sent back'].includes(c.status)?`<button class="btn small" data-action="editClaim" data-id="${c.id}">${c.status==='Draft'?'Finish':'Fix and resend'}</button>`:`<button class="btn small" data-action="openClaim" data-id="${c.id}">View</button>`}</td></tr>`).join('')}</tbody></table>`:`<p class="lede">${mine.length?'Nothing is at this stage.':'No expenses yet. Upload your first receipt.'}</p>`}</section>`;
}
const receiptHtml=r=>!r?'<p class="meta">No receipt yet.</p>':r.image?`<a href="${esc(r.url)}" download="${esc(r.name)}"><img class="receipt" src="${esc(r.url)}" alt="Receipt, ${esc(r.name)}" onerror="this.replaceWith(document.createTextNode(this.alt))"></a>`:`<p><a href="${esc(r.url)}" download="${esc(r.name)}">${esc(r.name)}</a></p>`;
function claimFormHtml(){
 const c=sp.claimForm,card=ops.cards.some(x=>x.userId===me().id);
 return `<section class="panel"><h1>${c.id?'Update this expense':'Upload an expense'}</h1>${c.status==='Sent back'?`<p class="notice"><strong>Finance asked:</strong> ${esc(c.reason)}</p>`:'<p class="lede">Add the receipt first, then check the details.</p>'}
 <form id="claimForm"><div class="claimgrid"><div><label class="drop" id="dropzone"><strong>Choose or drop a receipt</strong><span class="meta">Photo or PDF, 5 MB or smaller. On a phone you can take the photo.</span><input type="file" id="c-file" accept="image/*,application/pdf,.pdf"></label>
 <div id="receiptBox">${receiptHtml(sp.receipt)}</div><button class="foot-link" type="button" data-action="sampleReceipt">Try it with a sample receipt</button></div>
 <div class="formgrid"><div class="field"><label for="c-merchant">Where you paid</label><input id="c-merchant" name="merchant" required maxlength="80" value="${esc(c.merchant||'')}"></div>
 <div class="field"><label for="c-amount">Amount</label><input id="c-amount" name="amount" type="number" min="0.01" step="0.01" inputmode="decimal" required value="${c.amount||''}"></div>
 <div class="field"><label for="c-date">Date</label><input id="c-date" name="date" type="date" required max="${todayIso()}" value="${esc(c.date||todayIso())}"></div>
 ${pick('category','Category',plain([...expenseCategories,...(c.category?[c.category]:[])]),'Add a new category',c.category||'')}
 ${pick('dept','Ministry',plain([...departments,...(c.dept?[c.dept]:[])]),'Add a new ministry',c.dept||me().dept||departments[0])}
 <div class="field"><label for="c-paid">Paid with</label><select id="c-paid" name="paid">${[...(card||c.paid===CARD?[CARD]:[]),OWN].map(x=>`<option ${x===c.paid?'selected':''}>${x}</option>`).join('')}</select></div>
 <div class="field full"><label for="c-note">What was it for?</label><input id="c-note" name="note" required maxlength="140" value="${esc(c.note||'')}"></div></div></div>
 <p id="claimMsg" class="over" role="alert"></p>
 <div class="toolbar"><button class="btn primary" value="submit">Submit to Finance</button><button class="btn" value="draft">Save as a draft</button><button class="btn" type="button" data-action="cancelClaim">Cancel</button>${c.id?`<button class="foot-link" type="button" data-action="deleteClaim" data-id="${c.id}">Delete</button>`:''}</div>
 <p class="meta">A receipt is needed for ${money(RECEIPT_MIN)} or more. Do not enter card or bank numbers.</p></form></section>`;
}
const guessCategory=m=>([[/hardware|repair/i,'Repairs'],[/market|grocer|bakery|coffee/i,'Food and supplies'],[/cafe|restaurant|grill/i,'Meals'],[/print/i,'Printing'],[/fuel|gas/i,'Fuel and mileage'],[/office|paper|supply/i,'Supplies'],[/hotel|inn|airport|parking|rental/i,'Travel']].find(([r])=>r.test(m))||[])[1];
function bindClaims(){
 const f=$('#claimForm');if(!f)return;
 const msg=t=>{$('#claimMsg').textContent=t};
 const setCategory=v=>{const s=f.querySelector('[name=category]');if(v&&!s.value)s.value=v};
 const take=x=>{if(!x)return;const image=/^image\//.test(x.type),pdf=x.type==='application/pdf'||/\.pdf$/i.test(x.name);
  if(!image&&!pdf){msg('Choose a photo or a PDF.');return}if(x.size>FILE_LIMIT){msg('That file is larger than 5 MB. Choose a smaller one.');return}
  msg('');sp.receipt={name:x.name,url:URL.createObjectURL(x),image};$('#receiptBox').innerHTML=receiptHtml(sp.receipt)};
 $('#c-file').onchange=e=>{take(e.target.files[0]);e.target.value=''};
 const z=$('#dropzone');z.ondragover=e=>{e.preventDefault();z.classList.add('over-drop')};z.ondragleave=()=>z.classList.remove('over-drop');z.ondrop=e=>{e.preventDefault();z.classList.remove('over-drop');take(e.dataTransfer.files[0])};
 $('#c-merchant').onchange=e=>setCategory(guessCategory(e.target.value));
 f.onsubmit=e=>{e.preventDefault();if(!can('Submit expenses'))return;
  const d=new FormData(f),send=!(e.submitter&&e.submitter.value==='draft'),amount=cents(d.get('amount')),merchant=String(d.get('merchant')).trim(),text=String(d.get('note')).trim(),category=picked(d,'category'),dept=picked(d,'dept');
  if(!merchant||!text||!category||!dept||!(amount>0)||!d.get('date')){msg('Fill in every box.');return}
  if(send&&!sp.receipt&&amount>=RECEIPT_MIN){msg('Add a receipt to submit this, or save it as a draft for now.');return}
  let c=ops.claims.find(x=>x.id===sp.claimForm.id&&x.userId===me().id);
  if(!c){c={id:newId(),userId:me().id,history:[],status:'Draft'};ops.claims.unshift(c);note(c,'Created')}
  Object.assign(c,{merchant,amount,date:d.get('date'),category:remember(expenseCategories,category),dept:remember(departments,dept),paid:d.get('paid'),note:text,receipt:sp.receipt});
  if(send){c.status='Submitted';c.reason='';note(c,'Submitted to Finance');record('Submitted '+money(amount)+' at '+merchant+' to Finance');
   const lead=users.find(u=>u.dept==='Finance'&&u.role==='Department Lead'&&u.id!==c.userId)||users.find(u=>u.dept==='Finance'&&u.id!==c.userId);
   tell('Expense updates',lead,'Expense to review: '+money(amount)+' at '+merchant,meName()+' submitted an expense.\n\nFor: '+text+'\nAmount: '+money(amount)+'\nPaid with: '+c.paid);
   flash=money(amount)+' at '+merchant+' is now on the Finance page for review.'}
  else flash='Draft saved. Finish it when you are ready.';
  sp.claimForm=null;sp.receipt=null;sp.claimStage='';render();toTop()};
}
const mayReview=c=>can('Review expenses')&&c.userId!==me().id;
function openClaim(id){
 const c=ops.claims.find(x=>String(x.id)===String(id));if(!c||!(c.userId===me().id||can('View finances')&&c.status!=='Draft'))return;
 const review=mayReview(c),match=ops.budgets.findIndex(b=>b.dept===c.dept),flags=claimChecks(c);
 $('#modalRoot').innerHTML=`<div class="modal-back"><section class="modal wide" role="dialog" aria-modal="true" aria-label="Expense"><h2 class="serif">${esc(c.merchant)}, ${money(c.amount)}</h2>
 ${c.status==='Sent back'?`<p class="notice"><strong>Sent back:</strong> ${esc(c.reason)}</p>`:stageLine(c.paid===OWN?['Draft','Submitted','Approved','Paid back']:['Draft','Submitted','Approved'],c.status)}
 <div class="claimgrid"><div>${receiptHtml(c.receipt)}</div><div>${personCell(c.userId)}
 <table class="facts"><tbody>${[['For',c.note],['Date',niceDate(c.date)],['Category',c.category],['Ministry',c.dept],['Paid with',c.paid],...(c.fund?[['Fund',c.fund]]:[])].map(([a,b])=>`<tr><th>${a}</th><td>${esc(b)}</td></tr>`).join('')}</tbody></table>
 ${flags.length?`<p class="over">${flags.join('. ')}.</p>`:'<p class="meta">No problems found with this expense.</p>'}
 ${review&&c.status==='Submitted'?`<div class="field"><label for="rv-line">Take it from</label><select id="rv-line">${ops.budgets.map((b,i)=>`<option value="${i}" ${i===match?'selected':''}>${esc(b.dept)}, ${esc(b.fund)}, ${signed(total([b.amount,-spentOn(b)]))} left</option>`).join('')}<option value="" ${match<0?'selected':''}>No budget yet</option></select></div><div class="toolbar"><button class="btn primary" data-action="approveClaim" data-id="${c.id}">Approve</button></div>`:''}
 ${review&&['Submitted','Approved'].includes(c.status)?`<div class="field"><label for="rv-why">What needs fixing?</label><input id="rv-why" maxlength="200"></div><div class="toolbar"><button class="btn" data-action="returnClaim" data-id="${c.id}">Send back</button>${c.status==='Approved'&&c.paid===OWN?`<button class="btn primary" data-action="payClaim" data-id="${c.id}">Mark as paid back</button>`:''}</div>`:''}
 ${can('Review expenses')&&c.userId===me().id&&c.status==='Submitted'?'<p class="meta">Someone else must review your own expense.</p>':''}
 ${historyHtml(c)}</div></div><div class="toolbar"><button class="btn" data-action="closeModal">Close</button></div></section></div>`;
}
const closeBox=()=>{$('#modalRoot').innerHTML=''};
function finReview(){
 const by=s=>ops.claims.filter(c=>c.status===s).sort((a,b)=>b.date.localeCompare(a.date)),wait=by('Submitted'),pay=by('Approved').filter(c=>c.paid===OWN),done=[...by('Approved').filter(c=>c.paid===CARD),...by('Paid back'),...by('Sent back')];
 const sum=l=>money(total(l.map(c=>c.amount))),edit=can('Review expenses');
 const table=(list,empty,act)=>list.length?`<table><thead><tr><th>Expense</th><th>Person</th><th>Amount</th><th>Paid with</th><th>Stage</th><th></th></tr></thead><tbody>${list.map(c=>`<tr><td><strong>${esc(c.merchant)}</strong><br><span class="meta">${esc(c.note)}, ${esc(niceDate(c.date))}</span></td><td>${esc(user(c.userId).name)}<br><span class="meta">${esc(c.dept)}</span></td><td>${money(c.amount)}</td><td>${c.paid}</td><td>${claimTag(c.status)}${c.status==='Submitted'?flagsHtml(c):''}</td><td><button class="btn small" data-action="openClaim" data-id="${c.id}">${mayReview(c)?act:'View'}</button></td></tr>`).join('')}</tbody></table>`:`<p class="lede">${empty}</p>`;
 return {top:statHtml([[wait.length,'Waiting for review'],[sum(wait),'Total waiting'],[sum(pay),'To pay back to people'],[wait.filter(c=>claimChecks(c).length).length,'Need a closer look',wait.some(c=>claimChecks(c).length)]]),
 rest:`<section class="panel"><h2>Waiting for review</h2>${table(wait,'You are all caught up.','Review')}</section>
 <section class="panel"><h2>Approved, to pay back</h2>${table(pay,'No one is waiting to be paid back.','Pay back')}<p class="meta">Marking an expense as paid back keeps the record. It does not move money.</p></section>
 <section class="panel"><h2>Church cards</h2>${ops.cards.length?`<table><thead><tr><th>Person</th><th>Monthly limit</th><th>Used, ${monthName(cardMonth())}</th><th></th></tr></thead><tbody>${ops.cards.map(k=>{const u=cardUsed(k.userId),n=user(k.userId).name;return `<tr><td><strong>${esc(n)}</strong></td><td>${edit?`<input class="due-input cardLimit" type="number" min="0" step="50" data-id="${k.userId}" value="${k.limit}" aria-label="Monthly limit for ${esc(n)}">`:money(k.limit)}</td><td class="${u>k.limit?'over':''}">${money(u)}</td><td>${bar(u,k.limit)}</td></tr>`}).join('')}</tbody></table>`:'<p class="lede">No church cards yet.</p>'}
 ${edit&&users.some(u=>!ops.cards.some(k=>k.userId===u.id))?`<form id="cardForm" class="toolbar"><label for="k-who">Give a card to</label><select id="k-who" name="who">${users.filter(u=>!ops.cards.some(k=>k.userId===u.id)).map(u=>`<option value="${u.id}">${esc(u.name)}</option>`).join('')}</select><button class="btn">Add with a $500 limit</button></form>`:''}</section>
 <section class="panel"><h2>Finished and sent back</h2>${table(done,'Nothing here yet.','View')}</section>`};
}
function bindReview(){
 document.querySelectorAll('.cardLimit').forEach(x=>x.onchange=()=>{const k=ops.cards.find(v=>v.userId===Number(x.dataset.id)),n=cents(x.value);if(k&&n>=0&&can('Review expenses')){k.limit=n;record('Set the card limit for '+user(k.userId).name+' to '+money(n))}render()});
 const f=$('#cardForm');if(f)f.onsubmit=e=>{e.preventDefault();const id=Number(new FormData(f).get('who'));if(!can('Review expenses')||ops.cards.some(k=>k.userId===id))return;ops.cards.push({userId:id,limit:500});record('Added a church card for '+user(id).name);render()};
}

/* ---------- traveler profiles ---------- */
const COMPANY={Flight:'Airline',Hotel:'Hotel','Rental car':'Rental company'};
const same=(a,b)=>String(a).toLowerCase()===String(b).toLowerCase();
const profileOf=name=>ops.travelers.find(p=>same(p.name,name));
const savedFor=(name,type,company)=>((profileOf(name)||{saved:[]}).saved).find(s=>s.type===type&&same(s.company,company));
const profileFor=name=>{let p=profileOf(name);if(!p){p={name,seat:'',room:'',saved:[]};ops.travelers.push(p)}return p};
const companies=type=>[...new Set([...ops.travelers.flatMap(p=>p.saved.filter(s=>s.type===type).map(s=>s.company)),...ops.trips.flatMap(t=>t.items.filter(x=>x.type===type).map(x=>x.provider))])].sort();
function saveCompany(name,type,company,number,preferred){
 const p=profileFor(name);let s=p.saved.find(x=>x.type===type&&same(x.company,company));
 if(!s){s={id:newId(),type,company,number:'',preferred:!p.saved.some(x=>x.type===type)};p.saved.push(s)}
 if(number)s.number=number;if(preferred)p.saved.forEach(x=>{if(x.type===type)x.preferred=x===s});
}
// Stops a payment card number from being saved as a member number.
const looksLikeCard=v=>{const d=String(v).replace(/[\s-]/g,'');if(!/^\d{15,16}$/.test(d))return false;return [...d].reverse().reduce((n,c,i)=>{let k=Number(c);if(i%2){k*=2;if(k>9)k-=9}return n+k},0)%10===0};
const mayEditProfile=name=>can('Manage travel')||same(name,meName());
function profilesPage(){
 const manage=can('Manage travel'),name=manage?sp.profile:meName();
 const names=[...new Set([...users.map(u=>u.name),...ops.trips.map(t=>t.traveler),...ops.travelers.map(p=>p.name)])].sort((a,b)=>!!(profileOf(b)||{saved:[]}).saved.length-!!(profileOf(a)||{saved:[]}).saved.length||a.localeCompare(b));
 const fav=(p,type)=>{const s=p&&(p.saved.find(x=>x.type===type&&x.preferred)||p.saved.find(x=>x.type===type));return s?`${esc(s.company)}<br><span class="meta">${esc(s.number||'No member number')}</span>`:''};
 return `${flashHtml()}${name?profileHtml(name):''}${manage?`<section class="panel"><p><button class="foot-link" data-action="closeProfiles">Back to trips</button></p><h1>Traveler profiles</h1><p class="lede">Save each person's preferred companies and member numbers once. They fill in when you plan a trip.</p>
 <table><thead><tr><th>Traveler</th><th>Airline</th><th>Hotel</th><th>Rental car</th><th></th></tr></thead><tbody>${names.map(n=>{const p=profileOf(n);return `<tr><td><strong>${esc(n)}</strong></td><td>${fav(p,'Flight')}</td><td>${fav(p,'Hotel')}</td><td>${fav(p,'Rental car')}</td><td><button class="btn small" data-action="openProfileTravel" data-name="${esc(n)}">${p&&p.saved.length?'Edit':'Set up'}</button></td></tr>`}).join('')}</tbody></table></section>`:''}`;
}
function profileHtml(name){
 const p=profileOf(name)||{saved:[],seat:'',room:''};
 return `<section class="panel"><p><button class="foot-link" data-action="${can('Manage travel')?'closeProfile':'closeProfiles'}">${can('Manage travel')?'Close':'Back to trips'}</button></p><h1>${esc(name)}</h1><p class="lede">Only the traveler and the people who plan travel see member numbers.</p>
 ${p.saved.length?`<table><thead><tr><th>Type</th><th>Company</th><th>Member number</th><th>Preferred</th><th></th></tr></thead><tbody>${Object.keys(COMPANY).flatMap(type=>p.saved.filter(s=>s.type===type)).map(s=>`<tr><td>${COMPANY[s.type]}</td><td><strong>${esc(s.company)}</strong></td><td><input class="due-input memberNo" data-id="${s.id}" maxlength="30" value="${esc(s.number)}" aria-label="Member number for ${esc(s.company)}"></td><td>${s.preferred?'Preferred':`<button class="btn small" data-action="preferCompany" data-id="${s.id}">Make preferred</button>`}</td><td><button class="foot-link" data-action="removeCompany" data-id="${s.id}" aria-label="Remove ${esc(s.company)}">Remove</button></td></tr>`).join('')}</tbody></table>`:'<p class="lede">Nothing saved yet. Add a company below.</p>'}
 <h2 class="gap">Add a company</h2><form id="companyForm" class="formgrid" data-name="${esc(name)}"><div class="field"><label for="m-type">Type</label><select id="m-type" name="type">${Object.entries(COMPANY).map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></div>
 <div class="field"><label for="m-company">Company</label><input id="m-company" name="company" required maxlength="60" list="m-list"><datalist id="m-list">${[...new Set(Object.keys(COMPANY).flatMap(companies))].map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
 <div class="field"><label for="m-number">Member number</label><input id="m-number" name="number" maxlength="30"></div><div class="field"><label class="checkrow lower"><input type="checkbox" name="preferred"> Use this one first</label></div>
 <p id="companyMsg" class="over field full" role="alert"></p><div class="field full toolbar"><button class="btn primary">Save company</button></div></form>
 <h2 class="gap">Preferences</h2><form id="prefForm" class="formgrid" data-name="${esc(name)}"><div class="field"><label for="m-seat">Seat</label><input id="m-seat" name="seat" maxlength="80" value="${esc(p.seat)}" placeholder="Aisle, near the front"></div><div class="field"><label for="m-room">Hotel room</label><input id="m-room" name="room" maxlength="80" value="${esc(p.room)}" placeholder="King room, quiet floor"></div><div class="field full toolbar"><button class="btn">Save preferences</button></div></form>
 <p class="meta">Save member numbers only. Do not enter passwords, card numbers, or passport numbers.</p></section>`;
}
const CARD_MSG='That looks like a payment card number. Enter the member number instead.';
function bindProfiles(){
 const f=$('#companyForm'),g=$('#prefForm');
 if(f)f.onsubmit=e=>{e.preventDefault();const name=f.dataset.name,d=new FormData(f),company=String(d.get('company')).trim(),number=String(d.get('number')).trim();if(!mayEditProfile(name)||!company)return;
  if(looksLikeCard(number)){$('#companyMsg').textContent=CARD_MSG;return}
  saveCompany(name,d.get('type'),company,number,!!d.get('preferred'));record('Saved '+company+' to the travel profile for '+name);flash=company+' saved for '+name+'.';render();toTop()};
 if(g)g.onsubmit=e=>{e.preventDefault();if(!mayEditProfile(g.dataset.name))return;const d=new FormData(g);Object.assign(profileFor(g.dataset.name),{seat:String(d.get('seat')).trim(),room:String(d.get('room')).trim()});record('Updated travel preferences for '+g.dataset.name);flash='Preferences saved for '+g.dataset.name+'.';render();toTop()};
 document.querySelectorAll('.memberNo').forEach(x=>x.onchange=()=>{const name=f.dataset.name,s=profileFor(name).saved.find(v=>String(v.id)===x.dataset.id);if(!s||!mayEditProfile(name))return;
  if(looksLikeCard(x.value)){x.value=s.number;$('#companyMsg').textContent=CARD_MSG;return}
  s.number=x.value.trim();record('Updated the '+s.company+' member number for '+name);flash='Member number saved for '+s.company+'.';render();toTop()});
}

/* ---------- travel ---------- */
const tripTotal=t=>total(t.items.map(x=>x.cost||0));
const sorted=t=>[...t.items].sort((a,b)=>a.start.localeCompare(b.start));
const tripDates=t=>{if(!t.items.length)return 'Dates not set';const a=sorted(t)[0].start.slice(0,10),b=t.items.map(x=>(x.end||x.start).slice(0,10)).sort().pop();return a===b?niceDate(a):niceDate(a)+' to '+niceDate(b)};
const needsConf=t=>t.items.filter(x=>x.type!=='Event'&&!x.conf);
const clock=dt=>{const x=new Date(dt);return isNaN(x)?'':x.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})};
const dayName=iso=>new Date(iso+'T00:00:00').toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
const seesAllTrips=()=>can('Manage travel')||can('Approve travel');
const tripShared=t=>['Booked','Sent'].includes(t.status)&&t.userId===me().id||t.sent.some(s=>s.to&&s.to===me().email||s.name===me().name);
const myTrips=()=>ops.trips.filter(t=>seesAllTrips()||tripShared(t));
const mayApprove=t=>can('Approve travel')&&t.status==='Waiting for approval'&&t.by!==meName()&&t.userId!==me().id;
function tripLedger(t,date){
 const old=ops.expenses.find(x=>x.tripId===t.id);ops.expenses=ops.expenses.filter(x=>x.tripId!==t.id);
 if(['Booked','Sent'].includes(t.status)&&tripTotal(t)>0)ops.expenses.push({id:'t'+t.id,tripId:t.id,date:date||(old&&old.date)||todayIso(),dept:t.dept,fund:t.fund,category:'Travel',note:t.title+', '+t.traveler,amount:tripTotal(t)});
}
// After a change, a trip steps back only as far as it needs to.
function tripChanged(t){
 if(['Booking','Booked','Sent'].includes(t.status)){
  const was=t.status;
  if(tripTotal(t)>t.approved*1.1){t.status='Waiting for approval';note(t,'Cost rose to '+money(tripTotal(t))+', so it needs approval again');flash='The cost is more than 10 percent over the approved '+money(t.approved)+', so it went back for approval.'}
  else if(!t.items.length||needsConf(t).length)t.status='Booking';
  else if(was==='Sent'){t.status='Booked';flash='Saved. Send the itinerary again so everyone has the change.'}
 }
 tripLedger(t);
}
function travelPage(){
 syncSpendView();
 if(sp.profiles)return profilesPage();
 const open=sp.trip&&myTrips().find(t=>t.id===sp.trip);if(open)return tripPage(open);
 const all=myTrips(),list=all.filter(t=>!sp.tripStage||t.status===sp.tripStage),manage=can('Manage travel');
 return `${flashHtml()}${sp.tripForm&&manage?tripFormHtml():''}<section class="panel"><p class="eyebrow">Travel</p><h1>${seesAllTrips()?'Trips':'Your trips'}</h1><p class="lede">${manage?'Plan a trip, get it approved, book it, and send the traveler one itinerary with everything in it.':seesAllTrips()?'Approve trips and open any itinerary.':'Itineraries that were shared with you.'}</p>
 <div class="toolbar">${manage?'<button class="btn primary" data-action="newTrip">Plan a trip</button>':''}<button class="btn" data-action="openProfiles">${manage?'Traveler profiles':'Your travel preferences'}</button></div>
 ${seesAllTrips()&&all.length?stageFilter(TRIP_STAGES,s=>all.filter(t=>t.status===s).length,sp.tripStage,'tripStage'):''}
 ${list.length?`<table><thead><tr><th>Trip</th><th>Traveler</th><th>Dates</th>${seesAllTrips()?'<th>Cost</th>':''}<th>Stage</th><th></th></tr></thead><tbody>${list.map(t=>`<tr><td><button class="task-link" data-action="openTrip" data-id="${t.id}"><strong>${esc(t.title)}</strong></button><br><span class="meta">${esc(t.city)}</span></td><td>${esc(t.traveler)}</td><td>${esc(tripDates(t))}</td>${seesAllTrips()?`<td>${money(tripTotal(t))}</td>`:''}<td>${tripTag(t.status)}</td><td><button class="btn small" data-action="openTrip" data-id="${t.id}">${mayApprove(t)?'Review':'Open'}</button></td></tr>`).join('')}</tbody></table>`:`<p class="lede">${all.length?'No trips are at this stage.':'No trips yet.'}</p>`}</section>`;
}
function tripFormHtml(){
 return `<section class="panel"><h1>Plan a trip</h1><p class="lede">Start with who is going and where. You add flights, the hotel, and a car next.</p><form id="tripForm" class="formgrid">
 ${pick('traveler','Traveler',users.map(u=>({value:u.id,label:u.name})),'Add a guest','')}<div class="field"><label for="t-mail">Guest email, if not on your team</label><input id="t-mail" name="email" type="email" maxlength="120"></div>
 <div class="field"><label for="t-title">Trip name</label><input id="t-title" name="title" required maxlength="80"></div>${pick('purpose','Reason',plain(['Conference','Guest speaker','Missions','Retreat','Training',...ops.trips.map(t=>t.purpose)]),'Add a new reason','')}
 <div class="field"><label for="t-city">Going to</label><input id="t-city" name="city" required maxlength="80" placeholder="City, state"></div>
 <div class="field"><label for="t-line">Budget</label><select id="t-line" name="line">${ops.budgets.map((b,i)=>`<option value="${i}">${esc(b.dept)}, ${esc(b.fund)}, ${signed(total([b.amount,-spentOn(b)]))} left</option>`).join('')}<option value="">No budget yet</option></select></div>
 <div class="field full toolbar"><button class="btn primary">Start planning</button><button class="btn" type="button" data-action="cancelTrip">Cancel</button></div></form></section>`;
}
const ITEM_FIELDS={
 Flight:[['provider','Airline',1],['number','Flight number',1],['from','From',1,'DFW'],['to','To',1,'ATL'],['start','Departs',1],['end','Lands',1],['details','Seat and notes']],
 Hotel:[['provider','Hotel',1],['place','Address',1],['start','Check in',1],['end','Check out',1],['details','Room and notes']],
 'Rental car':[['provider','Rental company',1],['place','Pick up at',1],['start','Pick up',1],['end','Return',1],['details','Car type and notes']],
 Event:[['provider','Event',1],['place','Where',1],['start','Starts',1],['end','Ends',1],['details','Notes']]};
const article=type=>type==='Event'?'an event':'a '+type.toLowerCase();
function itemFormHtml(t){
 const x=sp.itemForm,isEvent=x.type==='Event',p=profileOf(t.traveler)||{saved:[]},mine=p.saved.filter(s=>s.type===x.type).sort((a,b)=>b.preferred-a.preferred),first=x.id?x.provider:mine[0]?mine[0].company:'';
 const list=[...mine.map(s=>({value:s.company,label:s.company+(s.number?', member '+s.number:'')+(s.preferred?', preferred':'')})),...[...companies(x.type),...(x.provider?[x.provider]:[])].filter((c,i,all)=>all.indexOf(c)===i&&!mine.some(s=>same(s.company,c))).map(c=>({value:c,label:c}))];
 const wish=x.type==='Flight'?p.seat:x.type==='Hotel'?p.room:'',member=x.member!=null?x.member:(mine.find(s=>s.company===first)||{}).number||'';
 return `<section class="panel"><h2>${x.id?'Update '+esc(x.provider):'Add '+article(x.type)}</h2><form id="itemForm" class="formgrid">${ITEM_FIELDS[x.type].map(([n,l,req,ph])=>n==='provider'&&!isEvent?pick('provider',l,list,'Add a new company',first)+`<div class="field"><label for="i-member">Member number</label><input id="i-member" name="member" maxlength="30" value="${esc(member)}"></div>`:`<div class="field"><label for="i-${n}">${l}</label><input id="i-${n}" name="${n}" ${['start','end'].includes(n)?'type="datetime-local"':'maxlength="140"'} ${req?'required':''} ${ph?`placeholder="${ph}"`:''} value="${esc(x[n]||'')}"></div>`).join('')}
 ${isEvent?'':`<div class="field"><label for="i-cost">Cost</label><input id="i-cost" name="cost" type="number" min="0" step="0.01" inputmode="decimal" required value="${x.cost==null?'':x.cost}"></div><div class="field"><label for="i-conf">Confirmation number, once booked</label><input id="i-conf" name="conf" maxlength="40" value="${esc(x.conf||'')}"></div>`}
 <div class="field"><label for="i-phone">Phone</label><input id="i-phone" name="phone" type="tel" maxlength="30" value="${esc(x.phone||'')}"></div>
 ${isEvent?'':`<label class="checkrow field full lower"><input type="checkbox" name="save" checked> Save this company and member number for ${esc(t.traveler)}</label>`}
 <p class="meta field full">${wish?esc(t.traveler)+' prefers: '+esc(wish)+'. ':''}Use the local time in each city.</p><p id="itemMsg" class="over field full" role="alert"></p>
 <div class="field full toolbar"><button class="btn primary">Save</button><button class="btn" type="button" data-action="cancelItem">Cancel</button>${x.id?`<button class="foot-link" type="button" data-action="removeItem" data-id="${x.id}">Remove from this trip</button>`:''}</div></form></section>`;
}
const itemTitle=x=>x.type==='Flight'?x.provider+' '+x.number+', '+x.from+' to '+x.to:x.provider;
const itemWhen=x=>x.type==='Event'||x.type==='Flight'?niceDate(x.start.slice(0,10))+', '+clock(x.start)+' to '+clock(x.end):niceDate(x.start.slice(0,10))+' to '+niceDate(x.end.slice(0,10));
function tripPage(t){
 const manage=can('Manage travel'),ready=['Booked','Sent'].includes(t.status),miss=needsConf(t);
 const back=`<p><button class="foot-link" data-action="closeTrip">Back to trips</button></p>`;
 if(!seesAllTrips())return `${flashHtml()}<section class="panel">${back}${itineraryActions(t)}</section>${itineraryHtml(t)}`;
 const next={'Planning':manage?`<button class="btn primary" data-action="requestTrip" ${t.items.length?'':'disabled'}>Send for approval</button>`:'',
  'Waiting for approval':mayApprove(t)?`<button class="btn primary" data-action="approveTrip">Approve ${money(tripTotal(t))}</button><button class="btn" data-action="returnTrip">Send back to planning</button>`:`<p class="meta">${can('Approve travel')?'Someone other than the planner and the traveler must approve this.':'Waiting for the pastor or Finance. Switch to one of those views to approve it.'}</p>`,
  'Booking':manage?(miss.length||!t.items.length?`<p class="meta">${miss.length} ${miss.length===1?'part still needs':'parts still need'} a confirmation number.</p>`:'<button class="btn primary" data-action="bookTrip">Everything is booked</button>'):'',
  'Booked':manage?'<button class="btn primary" data-action="shareTrip">Send itinerary</button>':'','Sent':manage?'<button class="btn" data-action="shareTrip">Send to someone else</button>':''}[t.status];
 return `${flashHtml()}<section class="panel">${back}<h1>${esc(t.title)}</h1><p class="lede">${esc(t.traveler)}, ${esc(t.city)}, ${esc(tripDates(t))}</p>${stageLine(TRIP_STAGES,t.status)}<p>${TRIP_HELP[t.status]}</p>
 ${t.sent.length?`<p class="meta">Sent to ${esc(t.sent.map(s=>s.name+', '+s.at).join('; '))}</p>`:''}<div class="toolbar">${next}</div></section>
 ${sp.share&&manage&&ready?shareHtml(t):''}${sp.itemForm&&manage?itemFormHtml(t):''}
 <section class="panel"><h2>Trip details and cost</h2>${t.items.length?`<table><thead><tr><th>Part</th><th>When</th><th>Confirmation</th><th>Cost</th>${manage?'<th></th>':''}</tr></thead><tbody>${sorted(t).map(x=>`<tr><td><strong>${esc(itemTitle(x))}</strong><br><span class="meta">${x.type}${x.member&&!hideMember(t)?', member '+esc(x.member):''}${x.details?', '+esc(x.details):''}</span></td><td>${esc(itemWhen(x))}</td><td>${x.type==='Event'?'':x.conf?esc(x.conf):'<span class="health decision">Not booked yet</span>'}</td><td>${x.cost?money(x.cost):''}</td>${manage?`<td><button class="btn small" data-action="editItem" data-id="${x.id}">${x.conf||x.type==='Event'||t.status!=='Booking'?'Edit':'Add confirmation'}</button></td>`:''}</tr>`).join('')}<tr><td colspan="3"><strong>Total</strong><br><span class="meta">${esc(t.dept)}, ${esc(t.fund)}${t.approved?', '+money(t.approved)+' approved':''}</span></td><td><strong>${money(tripTotal(t))}</strong></td>${manage?'<td></td>':''}</tr></tbody></table>`:'<p class="lede">Nothing added yet. Start with a flight.</p>'}
 ${manage?`<div class="toolbar">${Object.keys(ITEM_FIELDS).map(x=>`<button class="btn" data-action="addItem" data-type="${x}">Add ${article(x)}</button>`).join('')}</div>`:''}</section>
 ${ready?`<section class="panel"><h2>The itinerary</h2><p class="lede">This is exactly what the traveler gets.</p>${itineraryActions(t)}</section>${itineraryHtml(t)}`:''}<section class="panel">${historyHtml(t)}</section>`;
}
function shareHtml(t){
 return `<section class="panel"><h2>Send the itinerary</h2><p class="lede">Each person gets one message with the full trip, the PDF, and the wallet pass. Member numbers go only to the traveler.</p><form id="shareForm">
 <label class="checkrow"><input type="checkbox" name="who" value="traveler" checked> <strong>${esc(t.traveler)}, traveler</strong></label><div class="checks">${users.filter(u=>u.id!==t.userId).map(u=>`<label class="checkrow"><input type="checkbox" name="who" value="${u.id}"> ${esc(u.name)}</label>`).join('')}</div>
 <div class="formgrid"><div class="field"><label for="s-email">Someone else, by email</label><input id="s-email" name="email" type="email" maxlength="120"></div><div class="field"><label for="s-note">Add a note</label><input id="s-note" name="note" maxlength="300" placeholder="Call me if anything changes."></div></div>
 <p id="shareMsg" class="over" role="alert"></p><div class="toolbar"><button class="btn primary">Send itinerary</button><button class="btn" type="button" data-action="cancelShare">Cancel</button></div><p class="meta">Nothing leaves this demo. Each message is added to the log so you can read it.</p></form></section>`;
}
function bindTravel(){
 const t=ops.trips.find(x=>x.id===sp.trip);
 const f=$('#tripForm');if(f)f.onsubmit=e=>{e.preventDefault();if(!can('Manage travel'))return;const d=new FormData(f),guest=d.get('traveler')===ADD,name=guest?picked(d,'traveler'):user(d.get('traveler')).name,title=String(d.get('title')).trim(),city=String(d.get('city')).trim(),purpose=picked(d,'purpose');if(!name||!title||!city||!purpose)return;
  const b=d.get('line')===''?null:ops.budgets[Number(d.get('line'))],u=guest?null:user(d.get('traveler'));
  const n={id:newId(),status:'Planning',title,purpose,traveler:name,email:u?u.email:String(d.get('email')).trim(),userId:u?u.id:null,city,dept:b?b.dept:'Administration',fund:b?b.fund:'Not assigned',by:meName(),approved:0,sent:[],history:[],items:[]};note(n,'Planned by '+meName());ops.trips.unshift(n);record('Planned a trip: '+title);
  sp.tripForm=false;sp.trip=n.id;flash='Trip started. Add a flight, a hotel, or a car.';render();toTop()};
 const pv=$('#itemForm [name=provider]');if(pv&&t&&pv.tagName==='SELECT')pv.addEventListener('change',()=>{const s=savedFor(t.traveler,sp.itemForm.type,pv.value);$('#i-member').value=s?s.number:''});
 const g=$('#itemForm');if(g&&t)g.onsubmit=e=>{e.preventDefault();if(!can('Manage travel'))return;const d=new FormData(g),x=sp.itemForm,v={};
  for(const [k,val] of d)v[k]=String(val).trim();
  const keep=!!v.save;delete v.save;
  if(x.type!=='Event'){v.provider=picked(d,'provider');delete v.provider_new;if(!v.provider)return;if(looksLikeCard(v.member)){$('#itemMsg').textContent=CARD_MSG;return}}
  // Flights can land earlier on the clock when they cross time zones.
  if(x.type==='Flight'?v.end.slice(0,10)<addDays(v.start.slice(0,10),-1):v.end<=v.start){$('#itemMsg').textContent='The end has to be after the start.';return}
  v.cost=x.type==='Event'?0:cents(v.cost);if(v.cost<0)return;v.conf=(v.conf||'').toUpperCase();
  const old=t.items.find(i=>i.id===x.id);old?Object.assign(old,v):t.items.push({id:newId(),type:x.type,...v});
  if(keep)saveCompany(t.traveler,x.type,v.provider,v.member);
  flash='Saved.';note(t,(old?'Updated ':'Added ')+itemTitle(old||t.items[t.items.length-1]));tripChanged(t);sp.itemForm=null;render();toTop()};
 const s=$('#shareForm');if(s&&t)s.onsubmit=e=>{e.preventDefault();if(!can('Manage travel')||!['Booked','Sent'].includes(t.status))return;const d=new FormData(s),extra=String(d.get('email')).trim(),words=String(d.get('note')).trim();
  const to=d.getAll('who').map(w=>w==='traveler'?{id:t.userId,name:t.traveler,email:t.email}:user(w));if(extra)to.push({name:extra,email:extra});
  if(!to.length){$('#shareMsg').textContent='Choose at least one person.';return}
  if(!ops.sending){$('#shareMsg').textContent='Sending is off for this workspace. Turn on All sending under Automations first.';return}
  const missing=to.filter(p=>!p.email);if(missing.length){$('#shareMsg').textContent='Add an email for '+missing.map(p=>p.name).join(', ')+' in the box below the list, or uncheck them.';return}
  to.forEach(p=>{queue('Travel itinerary',null,{to:p,...itineraryMessage(t,p,words)});t.sent=t.sent.filter(q=>q.to!==p.email);t.sent.push({name:p.name,to:p.email,at:stamp()})});
  t.status='Sent';note(t,'Itinerary sent to '+to.map(p=>p.name).join(', '));record('Sent the itinerary for '+t.title+' to '+to.length+(to.length===1?' person':' people'));sp.share=false;flash='Itinerary ready for '+to.map(p=>p.name).join(', ')+'. Nothing leaves this demo.';render();toTop();previewMessage(ops.log[to.length-1])};
}

/* ---------- one itinerary: page, PDF, calendar, wallet ---------- */
// Member numbers show only to the traveler and the people who plan travel.
const hideMember=t=>!(can('Manage travel')||t.userId===me().id);
function tripMoments(t,hide=hideMember(t)){
 const out=[];
 t.items.forEach(x=>{
  const member=x.member&&!hide?'Member number '+x.member:'';
  if(x.type==='Flight')out.push({at:x.start,x,head:x.from+' to '+x.to,lines:['Departs '+clock(x.start)+', lands '+clock(x.end)+(x.end.slice(0,10)>x.start.slice(0,10)?' on '+niceDate(x.end.slice(0,10)):''),x.provider+' '+x.number+(member?', member number '+x.member:''),x.details]});
  else if(x.type==='Event')out.push({at:x.start,x,head:x.provider,lines:[clock(x.start)+' to '+clock(x.end),x.place,x.details]});
  else{const h=x.type==='Hotel';out.push({at:x.start,x,head:(h?'Check in at ':'Pick up car from ')+x.provider,lines:[x.place,x.details,member]},{at:x.end,x,head:(h?'Check out of ':'Return car to ')+x.provider,lines:[h?'':x.place],end:true})}
 });
 return out.sort((a,b)=>a.at.localeCompare(b.at)).map(m=>({...m,lines:m.lines.filter(Boolean)}));
}
const tripDays=(t,hide)=>{const m=tripMoments(t,hide);return [...new Set(m.map(x=>x.at.slice(0,10)))].map(d=>({d,list:m.filter(x=>x.at.startsWith(d))}))};
const itineraryActions=t=>`<div class="toolbar"><button class="btn primary" data-action="tripPdf" data-id="${t.id}">Download PDF</button><button class="btn" data-action="wallet" data-id="${t.id}">Add to wallet</button><button class="btn" data-action="tripIcs" data-id="${t.id}">Add to calendar</button>${t.userId===me().id&&can('Submit expenses')?`<button class="btn" data-action="tripExpense" data-id="${t.id}">Add an expense from this trip</button>`:''}</div>`;
function itineraryHtml(t){
 return `<article class="itin"><header><p>${esc(churchName)}</p><h2>${esc(t.title)}</h2><p>${esc(t.traveler)}<br>${esc(t.city)}, ${esc(tripDates(t))}</p></header>
 ${tripDays(t).map(({d,list})=>`<section><h3>${dayName(d)}</h3>${list.map(m=>`<div class="moment"><time>${clock(m.at)}</time><div><strong>${esc(m.head)}</strong>${m.lines.map(l=>`<span>${esc(l)}</span>`).join('')}${!m.end&&m.x.phone?`<span><a href="tel:${esc(m.x.phone.replace(/[^\d+]/g,''))}">${esc(m.x.phone)}</a></span>`:''}</div>${m.x.conf&&!m.end?`<div class="conf"><span>Confirmation</span><b>${esc(m.x.conf)}</b></div>`:''}</div>`).join('')}</section>`).join('')}
 <footer>All times are local to each city.${t.by?' Questions? Contact '+esc(t.by)+'.':''}</footer></article>`;
}
function itineraryText(t,hide){return tripDays(t,hide).map(({d,list})=>dayName(d)+'\n'+list.map(m=>clock(m.at)+'  '+m.head+m.lines.map(l=>'\n    '+l).join('')+(m.x.conf&&!m.end?'\n    Confirmation '+m.x.conf:'')).join('\n')).join('\n\n')}
function itineraryMessage(t,p,words){return {subject:'Your itinerary: '+t.title+', '+tripDates(t),body:'Hi '+(p.email===p.name?'there':p.name.replace(/^(Pastor|Dr\.|Rev\.) /,'').split(' ')[0])+',\n\n'+(words?words+'\n\n':'')+'Here is the full trip for '+t.traveler+'.\n\n'+itineraryText(t,p.name!==t.traveler)+'\n\nAttached: itinerary PDF, calendar file, and wallet pass.'}}
const tripFile=t=>(t.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'trip')+'-itinerary';
function tripIcs(t){
 const clean=s=>String(s).replace(/\\/g,'\\\\').replace(/[,;]/g,'\\$&').replace(/\n/g,'\\n'),local=s=>s.replace(/[-:]/g,'').slice(0,13)+'00',now=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
 // Flights and events keep their own length. Hotel and car moments are short reminders.
 const ev=tripMoments(t).map((m,i)=>['BEGIN:VEVENT','UID:trip-'+t.id+'-'+i+'@leadership','DTSTAMP:'+now,'DTSTART:'+local(m.at),['Event','Flight'].includes(m.x.type)&&m.x.end>m.at?'DTEND:'+local(m.x.end):'DURATION:PT30M','SUMMARY:'+clean((m.x.type==='Flight'?'Flight '+m.x.number+', ':'')+m.head),'LOCATION:'+clean(m.x.place||m.x.from||''),'DESCRIPTION:'+clean([...m.lines,m.x.conf?'Confirmation '+m.x.conf:'',m.x.phone].filter(Boolean).join('\n')),'END:VEVENT'].join('\r\n'));
 saveFile(tripFile(t)+'.ics','text/calendar',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Leadership OS//EN',...ev,'END:VCALENDAR'].join('\r\n')+'\r\n');
}
// A small PDF writer, so the download opens on any phone or computer.
function tripPdf(t){
 const W=612,H=792,L=54,R=558,pages=[];let out,y;
 const latin=s=>[...String(s).replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"').replace(/[\u2013\u2014]/g,'-')].map(c=>c.charCodeAt(0)<256&&c.length===1?c:(c.normalize('NFKD').replace(/[^\x20-\x7e]/g,'')||'?')).join('');
 const ctx=document.createElement('canvas').getContext('2d');
 const width=(s,z,b)=>{ctx.font=(b?'bold ':'')+z+'px "Times New Roman",Times,"Liberation Serif",serif';return ctx.measureText(s).width*1.02};
 const text=(s,x,yy,z,b,c)=>{out.push((c||'0.13 0.16 0.2')+' rg BT /'+(b?'F2':'F1')+' '+z+' Tf '+x.toFixed(1)+' '+yy.toFixed(1)+' Td ('+latin(s).replace(/[\\()]/g,'\\$&')+') Tj ET')};
 const wrap=(s,z,b,max)=>{const lines=[];let cur='';latin(s).split(/\s+/).forEach(w=>{while(width(w,z,b)>max&&w.length>1){let n=w.length;while(n>1&&width(w.slice(0,n),z,b)>max)n--;if(cur){lines.push(cur);cur=''}lines.push(w.slice(0,n));w=w.slice(n)}const next=cur?cur+' '+w:w;if(cur&&width(next,z,b)>max){lines.push(cur);cur=w}else cur=next});if(cur)lines.push(cur);return lines};
 const box=(x,yy,w,h,c)=>out.push(c+' rg '+x+' '+yy+' '+w+' '+h+' re f'),navy='0.086 0.157 0.247',gold='0.722 0.537 0.231',gray='0.41 0.44 0.49',white='1 1 1';
 const page=()=>{out=[];pages.push(out);y=H-60};
 page();
 const title=wrap(t.title,26,1,R-L),sub=wrap(t.traveler+', '+t.city+', '+tripDates(t),13,0,R-L),head=52+title.length*30+sub.length*17;
 box(0,H-head,W,head,navy);box(0,H-head-4,W,4,gold);text(churchName,L,H-32,12,0,white);title.forEach((l,i)=>text(l,L,H-62-i*30,26,1,white));sub.forEach((l,i)=>text(l,L,H-58-title.length*30-i*17+8,13,0,white));
 y=H-head-36;
 tripDays(t).forEach(({d,list})=>{list.forEach((m,i)=>{
  const heads=wrap(m.head,14,1,290),lines=[...m.lines,...(!m.end&&m.x.phone?[m.x.phone]:[])].flatMap(l=>wrap(l,12,0,290)),tall=heads.length*17+lines.length*14+13;
  if(y-tall-(i?0:34)<48)page();
  if(!i){text(dayName(d),L,y,17,1,navy);box(L,y-9,R-L,1,gold);y-=32}
  text(clock(m.at),L,y,13,1,navy);let yy=y;heads.forEach(l=>{text(l,134,yy,14,1);yy-=17});lines.forEach(l=>{text(l,134,yy,12,0,gray);yy-=14});
  if(m.x.conf&&!m.end){text('Confirmation',442,y,10,0,gray);wrap(m.x.conf,14,1,R-442).forEach((l,k)=>text(l,442,y-17-k*16,14,1))}
  y-=Math.max(tall,m.x.conf&&!m.end?48:0)})
  y-=10});
 pages.forEach((p,i)=>{out=p;text('All times are local to each city.'+(t.by?' Questions? Contact '+t.by+'.':''),L,34,10,0,gray);text('Page '+(i+1)+' of '+pages.length,R-60,34,10,0,gray)});
 const objs=['<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Count '+pages.length+'/Kids['+pages.map((_,i)=>(5+i*2)+' 0 R').join(' ')+']>>','<</Type/Font/Subtype/Type1/BaseFont/Times-Roman/Encoding/WinAnsiEncoding>>','<</Type/Font/Subtype/Type1/BaseFont/Times-Bold/Encoding/WinAnsiEncoding>>'];
 pages.forEach((p,i)=>{const s=p.join('\n');objs.push('<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+W+' '+H+']/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents '+(6+i*2)+' 0 R>>','<</Length '+s.length+'>>stream\n'+s+'\nendstream')});
 let pdf='%PDF-1.4\n';const at=objs.map((o,i)=>{const p=pdf.length;pdf+=(i+1)+' 0 obj\n'+o+'\nendobj\n';return p}),xref=pdf.length;
 pdf+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+at.map(p=>String(p).padStart(10,'0')+' 00000 n \n').join('')+'trailer<</Size '+(objs.length+1)+'/Root 1 0 R>>\nstartxref\n'+xref+'\n%%EOF';
 saveFile(tripFile(t)+'.pdf','application/pdf',Uint8Array.from(pdf,c=>c.charCodeAt(0)));
}
function openWallet(t,index){
 const list=sorted(t),i=Math.min(index||0,list.length-1),x=list[i];if(!x)return;
 const pair=(a,b,big)=>b?`<div class="${big?'big':''}"><span>${a}</span><b>${esc(b)}</b></div>`:'',day=s=>niceDate(s.slice(0,10)).replace(/, \d{4}$/,'');
 const face=x.type==='Flight'?`<div class="passroute">${pair(clock(x.start),x.from,1)}<i>to</i>${pair(clock(x.end),x.to,1)}</div><div class="passrow">${pair('Date',day(x.start))}${pair('Flight',x.number)}${pair('Confirmation',x.conf)}</div>`
  :`<div class="passroute">${pair(x.type,x.provider,1)}</div><div class="passrow">${pair({Hotel:'Check in',Event:'Starts'}[x.type]||'Pick up',day(x.start)+', '+clock(x.start))}${pair({Hotel:'Check out',Event:'Ends'}[x.type]||'Return',day(x.end)+', '+clock(x.end))}${pair('Confirmation',x.conf)}</div><p>${esc(x.place||'')}</p>`;
 $('#modalRoot').innerHTML=`<div class="modal-back"><section class="modal passbox" role="dialog" aria-modal="true" aria-label="Wallet pass"><div class="pass"><header><strong>${esc(churchName)}</strong><span>${esc(t.traveler)}</span></header><h2>${esc(t.title)}</h2>${face}<p>${esc(x.details||'')}${x.member&&!hideMember(t)?'<br>Member number '+esc(x.member):''}</p>
 <div class="passsteps">${list.map((v,k)=>`<button class="${k===i?'active':''}" aria-pressed="${k===i}" data-action="wallet" data-id="${t.id}" data-index="${k}"><b>${day(v.start)}</b>${v.type==='Flight'?v.from+' to '+v.to:v.type}</button>`).join('')}</div></div>
 <p class="meta">One pass holds the whole trip. This is a preview of the pass. Live accounts are needed to save it to a phone wallet. The calendar file works on your phone now.</p>
 <div class="toolbar"><button class="btn primary" data-action="tripIcs" data-id="${t.id}">Add to calendar</button><button class="btn" data-action="closeModal">Close</button></div></section></div>`;
}
function spendSample(name){
 if(name==='Expense updates')return draftMessage(name,null,{to:users.find(u=>u.role==='Member')||users[0],subject:'Your expense was approved',body:'Walter Hughes approved $86.10 at Parkway Party Supply.\n\nFinance will pay you back.'});
 if(name==='Travel updates')return draftMessage(name,null,{to:users.find(u=>u.role==='Pastor')||users[0],subject:'Trip to approve: Missions partner visit',body:'Renee Alvarez planned a trip for Victor Ramos.\n\nSan Antonio, TX\nFeb 22, 2027 to Feb 24, 2027\nEstimated cost: $620'});
 return null;
}

/* ---------- actions ---------- */
function spendAction(a,el){
 if(a==='page'){resetSpendView();return false}
 const id=el.dataset.id,top=()=>{render();toTop();return true};
 const claim=ops.claims.find(x=>String(x.id)===id),mine=claim&&claim.userId===me().id&&['Draft','Sent back'].includes(claim.status);
 if(a==='claimStage'){sp.claimStage=el.dataset.stage;render();return true}
 if(a==='newClaim'){sp.claimForm={};sp.receipt=null;return top()}
 if(a==='cancelClaim'){sp.claimForm=null;sp.receipt=null;return top()}
 if(a==='editClaim'){if(mine){sp.claimForm={...claim};sp.receipt=claim.receipt}return top()}
 if(a==='deleteClaim'){if(mine&&confirm('Delete this expense?')){ops.claims=ops.claims.filter(x=>x!==claim);record('Deleted a draft expense at '+claim.merchant);sp.claimForm=null;sp.receipt=null;flash='Expense deleted.'}return top()}
 if(a==='sampleReceipt'){const f=$('#claimForm'),c={merchant:'Harvest Bakery',amount:37.85,date:todayIso(),category:'Food and supplies',paid:f.paid.value};['merchant','amount','date','category'].forEach(k=>{f[k].value=c[k]});f.category.onchange();if(!f.note.value)f.note.value='Breakfast for the volunteer team';sp.receipt=receiptImage(c);$('#receiptBox').innerHTML=receiptHtml(sp.receipt);$('#claimMsg').textContent='';return true}
 if(a==='openClaim'){openClaim(id);return true}
 if(a==='approveClaim'){if(claim&&claim.status==='Submitted'&&mayReview(claim)){const v=$('#rv-line').value,b=v===''?null:ops.budgets[Number(v)];if(b)claim.dept=b.dept;claim.fund=b?b.fund:'';claim.status='Approved';claimLedger(claim);note(claim,'Approved by '+meName());record('Approved '+money(claim.amount)+' at '+claim.merchant+' for '+user(claim.userId).name);
  tell('Expense updates',user(claim.userId),'Your expense was approved',meName()+' approved '+money(claim.amount)+' at '+claim.merchant+'.'+(claim.paid===OWN?'\n\nFinance will pay you back.':''));flash='Approved and added to Expenses.'+(b&&spentOn(b)>b.amount?' '+b.dept+' is now over its budget.':claim.paid===OWN?' It is now under Approved, to pay back.':'')}closeBox();return top()}
 if(a==='returnClaim'){if(claim&&['Submitted','Approved'].includes(claim.status)&&mayReview(claim)){const why=$('#rv-why'),text=why.value.trim();if(!text){why.setCustomValidity('Say what needs fixing.');why.reportValidity();why.oninput=()=>why.setCustomValidity('');return true}
  claim.status='Sent back';claim.reason=text;claim.fund='';claimLedger(claim);note(claim,'Sent back by '+meName()+': '+text);record('Sent back '+money(claim.amount)+' at '+claim.merchant);tell('Expense updates',user(claim.userId),'Your expense needs a fix',money(claim.amount)+' at '+claim.merchant+' was sent back.\n\n'+text);flash='Sent back to '+user(claim.userId).name+'.'}closeBox();return top()}
 if(a==='payClaim'){if(claim&&claim.status==='Approved'&&claim.paid===OWN&&mayReview(claim)){claim.status='Paid back';note(claim,'Marked as paid back by '+meName());record('Marked '+money(claim.amount)+' as paid back to '+user(claim.userId).name);tell('Expense updates',user(claim.userId),'You were paid back '+money(claim.amount),'Finance marked '+money(claim.amount)+' at '+claim.merchant+' as paid back.');flash=money(claim.amount)+' marked as paid back to '+user(claim.userId).name+'.'}closeBox();return top()}

 const seen=i=>myTrips().find(x=>String(x.id)===String(i)),t=seen(sp.trip),manage=can('Manage travel');
 if(a==='openProfiles'||a==='closeProfiles'){const on=a==='openProfiles';resetSpendView();sp.profiles=on;return top()}
 if(a==='openProfileTravel'){if(manage)sp.profile=el.dataset.name;return top()}
 if(a==='closeProfile'){sp.profile='';return top()}
 if(a==='preferCompany'||a==='removeCompany'){const name=$('#companyForm').dataset.name,p=profileOf(name),s=p&&p.saved.find(x=>String(x.id)===id);
  if(s&&mayEditProfile(name)){if(a==='preferCompany'){saveCompany(name,s.type,s.company,'',true);flash=s.company+' is now preferred for '+name+'.'}
   else if(confirm('Remove '+s.company+' from this profile?')){p.saved=p.saved.filter(x=>x!==s);const next=p.saved.find(x=>x.type===s.type);if(s.preferred&&next)next.preferred=true;record('Removed '+s.company+' from the travel profile for '+name);flash='Removed.'}}return top()}
 if(a==='tripStage'){sp.tripStage=el.dataset.stage;render();return true}
 if(a==='newTrip'){sp.tripForm=true;return top()}
 if(a==='cancelTrip'){sp.tripForm=false;return top()}
 if(a==='openTrip'||a==='closeTrip'){sp.trip=a==='openTrip'?Number(id):null;sp.itemForm=null;sp.share=false;return top()}
 if(a==='tripPdf'||a==='tripIcs'||a==='wallet'){const x=seen(id);if(x)a==='tripPdf'?tripPdf(x):a==='tripIcs'?tripIcs(x):openWallet(x,Number(el.dataset.index||0));return true}
 if(a==='tripExpense'){const x=seen(id);if(x){currentPage='My expenses';sp.claimForm={category:'Travel',dept:x.dept,note:x.title+': '};sp.receipt=null}return top()}
 if(!t)return false;
 if(a==='approveTrip'||a==='returnTrip'){if(mayApprove(t)){const ok=a==='approveTrip';t.status=ok?'Booking':'Planning';if(ok){t.approved=tripTotal(t);if(t.items.length&&!needsConf(t).length){t.status='Booked';tripLedger(t)}}note(t,(ok?'Approved by ':'Sent back to planning by ')+meName());record((ok?'Approved ':'Sent back ')+'the trip '+t.title);tell('Travel updates',users.find(u=>u.name===t.by),(ok?'Trip approved: ':'Trip sent back: ')+t.title,meName()+(ok?' approved ':' sent back ')+t.title+' for '+t.traveler+'.');flash=ok?'Approved. The Executive Assistant can book it now.':'Sent back to planning.'}return top()}
 if(!manage)return false;
 if(a==='addItem'){sp.itemForm={type:el.dataset.type};sp.share=false;return top()}
 if(a==='editItem'){const x=t.items.find(v=>String(v.id)===id);if(x)sp.itemForm={...x};sp.share=false;return top()}
 if(a==='cancelItem'){sp.itemForm=null;return top()}
 if(a==='removeItem'){const x=t.items.find(v=>String(v.id)===id);if(x&&confirm('Remove this from the trip?')){t.items=t.items.filter(v=>v!==x);flash='Removed.';note(t,'Removed '+itemTitle(x));tripChanged(t);sp.itemForm=null}return top()}
 if(a==='requestTrip'){if(t.status==='Planning'&&t.items.length){t.status='Waiting for approval';note(t,'Sent for approval by '+meName());record('Sent the trip '+t.title+' for approval');const who=users.find(u=>u.role==='Pastor'&&u.id!==t.userId)||users.find(u=>u.dept==='Finance'&&u.id!==t.userId);tell('Travel updates',who,'Trip to approve: '+t.title,meName()+' planned a trip for '+t.traveler+'.\n\n'+t.city+'\n'+tripDates(t)+'\nEstimated cost: '+money(tripTotal(t)));flash='Sent for approval. Switch to the Pastor or Finance view to approve it.'}return top()}
 if(a==='bookTrip'){if(t.status==='Booking'&&t.items.length&&!needsConf(t).length){t.status='Booked';tripLedger(t);note(t,'Booked by '+meName());record('Booked the trip '+t.title);flash='Booked. '+money(tripTotal(t))+' was added to Expenses in Finances.'}return top()}
 if(a==='shareTrip'){sp.share=true;sp.itemForm=null;return top()}
 if(a==='cancelShare'){sp.share=false;return top()}
 return false;
}
