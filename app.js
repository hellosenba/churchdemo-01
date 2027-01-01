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
{id:14,title:'Update lobby directional signs',owner:5,dept:'Facilities',due:'2027-01-22',status:'On hold',priority:'Low',project:'Building Care'},
{id:15,title:'Submit sermon notes to the Communications team',owner:1,dept:'Administration',due:'2027-01-08',status:'Not Started',priority:'High',project:'January Series',repeat:'Every week'}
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

const sermonNotesSeed={
'Grace for the Road Ahead':{
 intro:'A new year can feel like a doorway and a cliff at the same time. Joshua stood between a promise he had heard for years and a river he had never crossed. This message names the fear honestly, then anchors courage in the presence of God rather than in our confidence about the route.',
 points:[
  ['God speaks before He sends','Before Joshua gives one command, God gives him a promise. The order matters. We do not move toward God to earn His presence. We move because His presence is already pledged to us.',['Moses is gone, but the mission is not abandoned.','The promise is personal: as I was with Moses, so I will be with you.','Courage begins with listening, not with a plan.'],['Joshua 1:1-5','Deuteronomy 31:8']],
  ['Courage is obedience with trembling hands','God does not tell Joshua to feel brave. He tells him to be strong and courageous, which means courage is a practice. We take the next faithful step while our hands are still shaking.',['Name the river in front of you instead of speaking in general fear.','Take one concrete step this week, not ten vague ones.','Let the Word stay in your mouth and in your schedule.'],['Joshua 1:6-8','Psalm 27:14']],
  ['The road is walked together','Joshua leads, but he does not cross alone. Officers prepare the people, tribes carry one another, and the whole community moves. Grace for the road ahead is rarely a solo gift.',['Tell one trusted person where you need prayer.','Carry someone else across a hard week with a call, a meal, or a ride.','Refuse isolation as a spiritual strategy.'],['Joshua 1:10-18','Ecclesiastes 4:9-12']]
 ],
 application:['Write down the one river you are facing this month and pray Joshua 1:9 over it each morning.','Choose one obedient step you can complete within seven days.','Ask one person to walk with you and offer the same support in return.','Keep a short record of where God met you, so fear does not rewrite the story later.'],
 closing:'The road ahead is not safe because we control it. It is held because God goes with us. Cross with trembling hands if you must, but cross. The same God who brought you here will not leave you at the riverbank.',
 questions:['Where do you most need to hear, I will be with you, right now?','What is the difference between feeling brave and practicing courage?','Who helps you cross hard seasons, and who might need your help this week?','What one step will you take before next Sunday?']},
'A Table in the Wilderness':{
 intro:'Israel learned that God can set a table in places that look empty. Manna was not only food. It was daily training in trust, gratitude, and enough.',
 points:[
  ['God hears hunger without shaming it','The people complain, and God responds with bread. He corrects their unbelief, but He also feeds them. Grace meets need before it lectures need.',['Bring honest need to God in prayer.','Do not confuse complaining with confession; bring the real ache into the light.','Receive provision as gift, not as proof of worthiness.'],['Exodus 16:1-12','Psalm 107:9']],
  ['Enough is a spiritual discipline','Manna could not be hoarded. Each household gathered what it needed, and those who gathered much had no excess while those who gathered little had no lack. God was forming a people who could trust daily bread.',['Practice gratitude before asking for more.','Share surplus quickly and quietly.','Let Sabbath teach your body that God provides while you rest.'],['Exodus 16:13-30','Matthew 6:11']],
  ['The wilderness becomes a witness','A jar of manna was kept so future generations would remember. Testimony turns survival into instruction. What God did in a hard season becomes bread for someone else.',['Tell the story of provision with specifics.','Keep a gratitude record for your household.','Point discouraged people to evidence, not slogans.'],['Exodus 16:31-36','Psalm 78:4']]
 ],
 application:['Name one daily provision you have been treating as ordinary and thank God for it out loud.','Share food, money, time, or skill with one household this week.','Build one unhurried meal into the week and invite someone to the table.','Rest on purpose as an act of trust.'],
 closing:'The wilderness is not the end of the story. God still sets tables in dry places, and He still teaches His people to receive enough with open hands.',
 questions:['Where are you tempted to hoard because you fear tomorrow?','What has God provided daily that you have stopped noticing?','How could your table become a place of welcome this month?','What would Sabbath trust look like in your actual schedule?']},
'The Work of Welcome':{
 intro:'Welcome is more than being friendly at the door. In Romans 15, welcome is the practiced work of making room for people Christ has already received.',
 points:[
  ['Christ sets the pattern','Paul grounds welcome in the welcome of Christ. We do not receive people because they are easy, similar, or useful. We receive them because Jesus received us.',['Welcome begins with memory: remember how grace found you.','Refuse to make people earn belonging through performance.','Let the cross set the tone of the room.'],['Romans 15:1-7','Luke 14:12-14']],
  ['Strength is for carrying, not showing off','The strong are called to bear with the weak. In a healthy church, maturity is measured by patience, not by how quickly we correct people.',['Listen longer before answering.','Make room for questions, grief, and slow growth.','Use influence to protect the vulnerable.'],['Romans 15:1-3','Galatians 6:2']],
  ['One voice glorifies God','Welcome leads to worship. When different people are received into one family, the praise is richer and the witness is clearer.',['Learn names and stories across generations and cultures.','Invite someone new into a meal, a group, or a serving team.','Celebrate unity without demanding sameness.'],['Romans 15:5-7','Revelation 7:9-10']]
 ],
 application:['Learn the name of one person you usually pass by on Sunday.','Invite one newer person to coffee, lunch, or a small group.','Check one ministry process for unnecessary barriers.','Pray for someone whose background or opinions differ from yours.'],
 closing:'The work of welcome is holy work. Every open seat, learned name, and shared table tells the truth about Jesus, who makes room for sinners and calls them family.',
 questions:['Who might feel unseen in our church right now?','Where does patience need to grow in your relationships?','What barrier could we remove for guests and new members?','How does welcome strengthen worship?']},
'Hope That Holds':{
 intro:'Isaiah speaks to tired people who wonder whether God sees them. Hope that holds is not denial. It is strength renewed by the God who does not faint.',
 points:[
  ['God sees the weary','The complaint in Isaiah is familiar: my way is hidden from the Lord. God answers by revealing who He is, Creator of the ends of the earth, never weary, never finished.',['Bring exhaustion to God without editing it.','Remember that being unseen by people is not being unseen by God.','Let God be God when answers are slow.'],['Isaiah 40:27-28','Psalm 121:1-4']],
  ['Strength is given, not manufactured','God gives power to the faint. Renewal is received through waiting, worship, Word, rest, and community. We do not squeeze hope out of ourselves.',['Wait on the Lord in prayer before rushing to fix.','Receive help as grace, not failure.','Build rhythms that restore rather than drain.'],['Isaiah 40:29-31','Matthew 11:28-30']],
  ['Hope lifts ordinary obedience','Mounting up with wings is beautiful, but the promise also covers running and walking. Most faithfulness is walking: showing up, forgiving, working, praying, and loving again.',['Honor small obedience in long seasons.','Keep walking when flying is not the assignment.','Encourage one tired person with presence, not pressure.'],['Isaiah 40:31','Galatians 6:9']]
 ],
 application:['Tell God plainly where you are tired and ask for renewed strength.','Take one real rest step this week without apology.','Send encouragement to someone carrying a long burden.','Choose one small act of obedience and complete it with care.'],
 closing:'Hope holds because God holds. The weary are not disqualified. They are invited to wait, receive, and walk again.',
 questions:['Where do you feel hidden or forgotten?','What drains you, and what renews you in God?','How can we carry tired people well as a church?','What does walking faithfully look like this week?']},
'Hands Open, Hearts Ready':{
 intro:'Generosity is not a fundraising technique. It is worship with open hands. Paul teaches the church to give cheerfully because God has already been generous toward us.',
 points:[
  ['Sowing is an act of trust','Seed in the hand looks small, but seed in the ground carries harvest. Giving loosens fear and declares that God is our source.',['Give from gratitude, not panic.','Plan generosity instead of waiting for leftovers.','Trust God with outcomes you cannot control.'],['2 Corinthians 9:6-8','Proverbs 11:25']],
  ['Cheerful giving tells the truth about grace','God loves a cheerful giver because cheerfulness reveals a heart that knows it has received. Reluctant giving may move money, but joyful giving moves worship.',['Thank God for specific provision before you give.','Give in a way that blesses people, not your image.','Let generosity become a family practice.'],['2 Corinthians 9:7','Acts 20:35']],
  ['Generosity produces thanksgiving','Paul says gifts meet needs and overflow in thanks to God. The goal is not only funded ministry. The goal is people praising God because love became tangible.',['Look for needs that can be met quietly.','Support the work of the church with consistency.','Share testimonies of provision to stir faith.'],['2 Corinthians 9:11-15','Philippians 4:18-19']]
 ],
 application:['Review your budget and choose a planned amount or percentage for giving.','Meet one practical need for a neighbor, member, or ministry partner.','Teach children or mentees one simple generosity practice.','Pray over your giving as worship, not as a transaction.'],
 closing:'Open hands are ready hearts. The God who gave His Son can be trusted with our seed, our schedule, and our future.',
 questions:['What makes generosity joyful or difficult for you?','Where is God inviting you to sow with trust?','How can our church meet needs with dignity and care?','What testimony of provision can you share?']},
'When God Builds the House':{
 intro:'Psalm 127 corrects our hurry. Building, guarding, working, and raising a family are good callings, but they become anxious when we try to carry what only God can carry.',
 points:[
  ['Unless the Lord builds, labor becomes anxious','The psalm does not bless laziness. It blesses dependence. We work with skill while trusting God for fruit, timing, and protection.',['Pray before planning and while planning.','Release outcomes that belong to God.','Measure faithfulness before measuring size.'],['Psalm 127:1-2','Proverbs 16:3']],
  ['Rest is part of the blueprint','God gives sleep to His beloved. Rest is not a reward for finished people. It is a confession that the house stands by grace.',['Stop working at a set time.','Protect sleep as stewardship.','Let Sabbath interrupt hurry.'],['Psalm 127:2','Exodus 20:8-10']],
  ['Children and legacy are gifts','The house God builds includes generations. Children are heritage, not interruption. Legacy grows through blessing, instruction, patience, and presence.',['Speak blessing over the next generation.','Invest time in mentoring and discipleship.','Build rhythms at home that point to God.'],['Psalm 127:3-5','Deuteronomy 6:4-9']]
 ],
 application:['Bring one building project, family concern, or ministry plan to God in prayer before acting.','Choose a stopping time for work this week and keep it.','Bless a child, student, or younger believer with words and time.','Remove one anxious habit that treats rest as weakness.'],
 closing:'God builds houses that hurry cannot. Work hard, rest well, bless the next generation, and trust the Builder.',
 questions:['Where are you building in anxiety rather than trust?','What would rest look like as obedience this week?','Who is part of the legacy God is forming through you?','What needs to be released back to God?']}
};
function fallbackSermonNotes(s){
 return {intro:'Notes for '+s.title+' from '+s.scripture+'. Use this outline for review, small group discussion, and personal application.',
 points:[
  ['Hear the Word','Read '+s.scripture+' slowly and notice what the passage reveals about God, His people, and the response He invites.',['Read the passage aloud.','Mark repeated words and promises.','Name the main burden of the text.'],[s.scripture]],
  ['Respond with faith','Let the message move from information to obedience. Choose a response that is specific, prayerful, and shared with trusted people.',['Confess where the Word corrects you.','Thank God for His grace.','Take one concrete step this week.'],[s.scripture]],
  ['Carry it into community','Sermon notes become stronger when they are discussed. Bring questions, encouragement, and prayer into your group or household.',['Share one insight.','Pray for one another.','Encourage someone who needs this truth.'],[s.scripture]]
 ],
 application:['Read '+s.scripture+' again this week.','Write one sentence of response.','Share the message with one person.'],
 closing:'May the Word dwell in us richly and bear fruit in ordinary life.',
 questions:['What stood out from '+s.scripture+'?','What response is God inviting?','Who can pray with you about this?']};
}
function normalizeSermon(s){
 const base={id:s.id||('sermon-'+Math.random().toString(36).slice(2,9)),title:s.title||'Untitled sermon',series:s.series||'Sermon Notes',
 date:s.date||'',scripture:s.scripture||'',speaker:s.speaker||'Pastor Micah Thompson',custom:!!s.custom};
 base.notes=s.notes&&Array.isArray(s.notes.points)?s.notes:(sermonNotesSeed[base.title]||fallbackSermonNotes(base));
 return base;
}
sermons=sermons.map(normalizeSermon);
function sermonText(s){
 const n=s.notes||fallbackSermonNotes(s);
 return [s.title,s.series,s.date,s.scripture,s.speaker,n.intro,n.closing,
  ...(n.points||[]).flatMap(p=>[p[0],p[1],...(p[2]||[]),...(p[3]||[])]),
  ...(n.application||[]),...(n.questions||[])].join(' ');
}
function sermonSummaryBullets(s){
 const n=s.notes||fallbackSermonNotes(s);
 return [n.intro,...(n.points||[]).map(p=>p[0]+': '+p[1]),...(n.application||[]).map(a=>'Application: '+a),n.closing].filter(Boolean);
}
function sermonNotesText(s,summaryOnly){
 const n=s.notes||fallbackSermonNotes(s);
 if(summaryOnly)return [churchName,s.title,'Summary bullets',s.series+' | '+s.date+' | '+s.scripture+' | '+s.speaker,'',
  ...sermonSummaryBullets(s).map(b=>'- '+b),'','Discussion questions',...(n.questions||[]).map(q=>'- '+q)].join('\n');
 const lines=[churchName,s.title,s.series+' | '+s.date+' | '+s.scripture+' | '+s.speaker,'','Introduction',n.intro,'','Outline'];
 (n.points||[]).forEach((p,i)=>{lines.push('',(i+1)+'. '+p[0],p[1]);(p[2]||[]).forEach(x=>lines.push('   - '+x));
  if((p[3]||[]).length)lines.push('   Scripture: '+p[3].join(', '))});
 lines.push('','Application',...(n.application||[]).map(a=>'- '+a),'','Closing',n.closing,'','Discussion questions',...(n.questions||[]).map(q=>'- '+q));
 return lines.join('\n');
}
function downloadSermonNotes(s,summaryOnly){
 const title=s.title+(summaryOnly?' Summary':' Sermon Notes');
 const doc='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>'+esc(title)+'</title>'+
 '<style>body{font-family:Verdana,Geneva,Tahoma,sans-serif;color:#202833;max-width:840px;margin:32px auto;padding:0 24px;line-height:1.55}h1,h2,h3{font-family:Georgia,serif;color:#16283f;font-weight:normal}.brand{border-bottom:4px solid #b8893b;padding-bottom:14px;margin-bottom:20px}.meta{color:#68707c}li{margin:5px 0}</style></head><body>'+
 '<div class="brand"><p class="meta">'+esc(churchName)+' | Faith. Family. Community.</p><h1>'+esc(title)+'</h1><p class="meta">'+esc(s.series)+' | '+esc(s.date)+' | '+esc(s.scripture)+' | '+esc(s.speaker)+'</p></div>'+
 '<pre style="white-space:pre-wrap;font:inherit">'+esc(sermonNotesText(s,summaryOnly))+'</pre></body></html>';
 const slug=s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'sermon';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([doc],{type:'text/html'}));
 a.download=slug+(summaryOnly?'-summary.html':'-sermon-notes.html');a.click();URL.revokeObjectURL(a.href);
}
function parseSermonNotes(text,fields){
 const lines=String(text||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
 const getLabel=name=>{const line=lines.find(x=>new RegExp('^'+name+'\\s*:','i').test(x));return line?line.replace(new RegExp('^'+name+'\\s*:\\s*','i'),'').trim():''};
 const scriptureMatch=String(text).match(/\b(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Psalms?|Proverbs|Ecclesiastes|Isaiah|Jeremiah|Ezekiel|Daniel|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Hebrews|James|Peter|Revelation)\s+\d+(?::\d+(?:-\d+)?)?/i);
 const sermon=normalizeSermon({id:'sermon-'+Date.now(),custom:true,
  title:fields.title||getLabel('Title')||lines[0]||'Untitled sermon',
  series:fields.series||getLabel('Series')||'Sermon Notes',
  date:fields.date||getLabel('Date')||'',
  scripture:fields.scripture||getLabel('Scripture')||(scriptureMatch?scriptureMatch[0]:''),
  speaker:fields.speaker||getLabel('Speaker')||'Pastor Micah Thompson'});
 const points=[];let section='intro';const intro=[],application=[],questions=[],closing=[];
 let current=null;
 lines.forEach(line=>{
  if(/^(title|series|date|scripture|speaker)\s*:/i.test(line))return;
  if(/^introduction\b/i.test(line)){section='intro';return}
  if(/^(outline|main points|points)\b/i.test(line)){section='points';return}
  if(/^application\b/i.test(line)){section='application';return}
  if(/^closing\b/i.test(line)){section='closing';return}
  if(/^(discussion questions|questions)\b/i.test(line)){section='questions';return}
  const point=line.match(/^(?:main point\s*)?(\d+)[.)]\s+(.+)$/i);
  if(point){section='points';current=[point[2].trim(),' ',[],[]];points.push(current);return}
  const bullet=line.replace(/^[-*•]\s*/,'');
  if(section==='points'&&current){
   if(/^scripture\s*:/i.test(bullet))current[3].push(bullet.replace(/^scripture\s*:\s*/i,''));
   else if(/^[-*•]/.test(line))current[2].push(bullet);
   else current[1]=(current[1].trim()?current[1].trim()+' ':'')+line;
  }else if(section==='application')application.push(bullet);
  else if(section==='questions')questions.push(bullet);
  else if(section==='closing')closing.push(line);
  else intro.push(line);
 });
 if(points.length)sermon.notes={intro:intro.join(' ')||sermon.notes.intro,
  points:points.map(p=>[p[0],p[1].trim()||p[0],p[2],p[3].length?p[3]:[sermon.scripture].filter(Boolean)]),
  application:application.length?application:sermon.notes.application,
  closing:closing.join(' ')||sermon.notes.closing,
  questions:questions.length?questions:sermon.notes.questions};
 else if(lines.length)sermon.notes.intro=lines.slice(0,4).join(' ');
 return sermon;
}

let notes=[
 {
  "id": "leadership-2027-01-04",
  "title": "January Leadership Planning",
  "date": "2027-01-04",
  "dept": "Administration",
  "attendees": [
   "Pastor Micah Thompson",
   "Renee Alvarez",
   "Grace Okafor",
   "Walter Hughes",
   "Tony Delgado",
   "Priya Nair",
   "Caleb Foster",
   "Hannah Kim",
   "Victor Ramos"
  ],
  "turns": [
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "00:00",
    "text": "Good morning, everyone. Thank you for starting the year with clear eyes and open hands. Today we will review January priorities, name owners, and leave with dates we can trust."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "00:42",
    "text": "I will keep the running list as we go. By the end of the meeting, every assignment needs one owner and one due date, and I will send the weekly update from those items."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "01:15",
    "text": "That is the standard. If it has no owner, it is only a discussion point. If it has no date, it is not assigned yet. Renee, please flag anything that slips through."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "01:48",
    "text": "Hospitality is the first pressure point. We had strong attendance on Sunday, but the 11 AM service only had two greeters at the main doors and the welcome table backed up twice."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "02:24",
    "text": "What do you need to make that feel calm instead of rushed?"
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "02:39",
    "text": "Six trained greeters for the 11 AM service, two at each entrance and two floating near the welcome table. I will recruit six greeters for the 11 AM service by Friday, January 8."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "03:18",
    "text": "I have Grace as owner, Hospitality, due January 8. Do you want the names in the weekly update or only the count?"
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "04:02",
    "text": "Finance needs the same clarity. Q1 ministry budget requests are still coming in, and two departments have not separated one time costs from monthly costs."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "04:38",
    "text": "What date keeps the review on schedule?"
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "04:52",
    "text": "Walter to submit Q1 ministry budget requests by January 9, with one time and monthly costs separated. I also need department leads to send their final requests to Finance by Thursday so I can consolidate them."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "05:31",
    "text": "I will note Thursday for department requests and January 9 for the consolidated submission. Walter, the December giving report is also open."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "06:04",
    "text": "Yes. I am reconciling the December giving report now and expect to finish by January 10. The delay is a batch of year end gifts that posted after the first report ran."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "06:42",
    "text": "Facilities has the decision item. The HVAC vendor quote is in, but the repair touches the sanctuary unit and the classroom wing. Tony is waiting for approval on the HVAC vendor quote before scheduling the work."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "07:26",
    "text": "Walk us through the choice in plain terms."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "07:41",
    "text": "Option one repairs the failing parts now and keeps both systems running through winter. Option two replaces the sanctuary unit this year and costs more up front, but it lowers the risk of a Sunday failure."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "08:22",
    "text": "Finance can support the repair from the building reserve. Replacement would need a designated gift or a phased plan, so I recommend repair now and plan replacement in the capital budget."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "09:03",
    "text": "I agree with the repair path, but I want the full quote and warranty terms in front of me before final approval. Tony, send the quote packet to Renee and me by Wednesday."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "09:41",
    "text": "I will send the HVAC quote packet by Wednesday, January 6, and hold the vendor slot until approval comes through."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "10:12",
    "text": "Then the task stays Needs a decision until Pastor Micah approves the packet. I will escalate it in the weekly update if approval is still open on Monday."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "10:44",
    "text": "Communications is on track for the January series. The main graphic is approved, but the social sizes and lobby slide need final text from the sermon titles."
   },
   {
    "speaker": "Caleb Foster",
    "title": "Worship Lead",
    "time": "11:18",
    "text": "Caleb will confirm the final January sermon titles by Thursday so Priya can finish the graphics without another revision round."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "11:47",
    "text": "Priya will finalize the January sermon series graphics by Monday, January 11, once the titles are locked."
   },
   {
    "speaker": "Hannah Kim",
    "title": "Youth Lead",
    "time": "12:20",
    "text": "Youth needs help with background checks. We have new volunteers ready to serve, but several checks are still unscheduled and the renewal list is longer than expected."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "12:58",
    "text": "Safety comes before speed here. No volunteer serves alone with students until the check is complete."
   },
   {
    "speaker": "Hannah Kim",
    "title": "Youth Lead",
    "time": "13:24",
    "text": "Agreed. Hannah needs help scheduling background checks for youth volunteers by January 12. Renee, can Administration send the reminder to volunteers who have not picked a time?"
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "14:02",
    "text": "Yes. Renee will send background check reminders to youth volunteers by Wednesday, and Hannah will confirm the completed list before the next youth night."
   },
   {
    "speaker": "Victor Ramos",
    "title": "Outreach Lead",
    "time": "14:38",
    "text": "Outreach is looking ahead to Easter. I want the plan to include neighborhood invitations, a service project, and a clear follow up path for guests who attend."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "15:16",
    "text": "What is the first deliverable?"
   },
   {
    "speaker": "Victor Ramos",
    "title": "Outreach Lead",
    "time": "15:31",
    "text": "Victor will draft the Easter outreach plan by January 20, including budget needs and volunteer roles, and I will bring it back for review before anything is printed."
   },
   {
    "speaker": "Caleb Foster",
    "title": "Worship Lead",
    "time": "16:08",
    "text": "Worship also needs communion supplies for the quarter. Caleb will order communion supplies for Q1 by Thursday, January 14, and confirm storage with Facilities."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "16:44",
    "text": "Please use the locked cabinet by the choir room. I will check the shelf labels this week so the supplies do not end up in the kitchen again."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "17:12",
    "text": "Revival week travel is the urgent item. Renee, urgent, confirm guest speaker travel by tomorrow, January 5, including arrival time, hotel, and who is meeting the speaker at the airport."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "17:52",
    "text": "Thank you. Guest care is part of the ministry, not an afterthought. Please send me the confirmed itinerary once it is set."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "18:24",
    "text": "The new member luncheon is planned for January 18. Grace will plan the new member luncheon by January 18 and confirm table hosts from each department."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "19:32",
    "text": "One more finance note. The benevolence request process needs a decision before requests increase after the holidays."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "20:05",
    "text": "We will review the benevolence process on January 15. The goal is a clear path that protects dignity and keeps approvals consistent."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "20:44",
    "text": "I have decisions recorded: repair path for HVAC pending final packet approval, background checks required before youth service, and benevolence review set for January 15."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "21:22",
    "text": "Good. Let us close by naming the win for January. We want guests welcomed well, leaders clear on their assignments, and no quiet pile of undecided items."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "23:36",
    "text": "Thank you, team. Renee will send the weekly update, and we will review open decisions first next Monday."
   }
  ],
  "decisions": [
   "Repair the HVAC systems now and plan replacement in the capital budget, pending final quote packet approval.",
   "No youth volunteer serves alone with students until the background check is complete.",
   "Review the benevolence request process on January 15."
  ],
  "actions": [
   {
    "text": "Grace will recruit six greeters for the 11 AM service by Friday, January 8.",
    "owner": "Grace Okafor",
    "speaker": "Grace Okafor",
    "time": "02:39"
   },
   {
    "text": "Walter to submit Q1 ministry budget requests by January 9.",
    "owner": "Walter Hughes",
    "speaker": "Walter Hughes",
    "time": "04:52"
   },
   {
    "text": "Tony will send the HVAC quote packet by Wednesday, January 6.",
    "owner": "Tony Delgado",
    "speaker": "Tony Delgado",
    "time": "09:41"
   },
   {
    "text": "Priya will finalize the January sermon series graphics by Monday, January 11.",
    "owner": "Priya Nair",
    "speaker": "Priya Nair",
    "time": "11:47"
   },
   {
    "text": "Hannah needs help scheduling background checks for youth volunteers by January 12.",
    "owner": "Hannah Kim",
    "speaker": "Hannah Kim",
    "time": "13:24"
   },
   {
    "text": "Victor will draft the Easter outreach plan by January 20.",
    "owner": "Victor Ramos",
    "speaker": "Victor Ramos",
    "time": "15:31"
   },
   {
    "text": "Caleb will order communion supplies for Q1 by Thursday, January 14.",
    "owner": "Caleb Foster",
    "speaker": "Caleb Foster",
    "time": "16:08"
   },
   {
    "text": "Renee, urgent, confirm guest speaker travel by tomorrow, January 5.",
    "owner": "Renee Alvarez",
    "speaker": "Renee Alvarez",
    "time": "17:12"
   },
   {
    "text": "Grace will plan the new member luncheon by January 18.",
    "owner": "Grace Okafor",
    "speaker": "Grace Okafor",
    "time": "18:24"
   }
  ]
 },
 {
  "id": "finance-facilities-2026-12-18",
  "title": "Finance and Facilities Review",
  "date": "2026-12-18",
  "dept": "Finance",
  "attendees": [
   "Pastor Micah Thompson",
   "Renee Alvarez",
   "Walter Hughes",
   "Tony Delgado",
   "Grace Okafor",
   "Priya Nair"
  ],
  "turns": [
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "00:00",
    "text": "Thank you for meeting before the holiday schedule gets crowded. We have three items: December giving, Q1 budget requests, and the HVAC quote."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "00:31",
    "text": "December giving is strong, but the first report does not include every year end gift. I do not want leadership making decisions from a partial number."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "01:08",
    "text": "What is the clean reporting date?"
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "01:22",
    "text": "Walter will reconcile the December giving report by January 10 and send a one page summary to Pastor Micah and Renee."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "01:55",
    "text": "I will keep the giving report open in the weekly update until the summary is sent."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "02:18",
    "text": "Facilities is seeing the sanctuary unit short cycle on cold mornings. It has not failed during a service, but the pattern is getting worse."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "02:57",
    "text": "What are we choosing between?"
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "03:12",
    "text": "Repair now, or replace the sanctuary unit and repair the classroom wing. Tony will request a revised HVAC vendor quote with warranty terms by December 23."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "03:54",
    "text": "Finance can cover the repair from the building reserve if the quote stays in the range we discussed. Replacement needs a capital plan and should not be rushed in December."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "04:36",
    "text": "Hospitality can adjust room assignments if work happens during the week, but Sunday entrances need to stay clear and warm."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "05:08",
    "text": "The vendor can work Tuesday through Thursday. I will confirm the work window with Grace before any date is locked."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "05:42",
    "text": "If the building work affects service times or entrances, Communications needs the exact wording early so guests are not confused."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "06:15",
    "text": "Decision for today: repair path first, replacement planned in the capital budget, and no public announcement unless service access changes."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "06:52",
    "text": "Agreed. Tony, bring the quote packet to the January leadership meeting with the warranty terms highlighted."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "07:24",
    "text": "Tony will bring the HVAC quote packet to the January leadership meeting."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "07:52",
    "text": "On Q1 requests, departments need to separate one time purchases from monthly costs. Last year those were mixed together and the review took twice as long."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "08:31",
    "text": "Renee will send the Q1 budget request template to department leads by December 20."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "09:02",
    "text": "Hospitality will submit the welcome and luncheon costs in the template, including the January new member luncheon."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "09:34",
    "text": "Communications will submit printing, signage, and series graphic costs by January 7."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "10:06",
    "text": "Thank you. Walter to submit Q1 ministry budget requests by January 9 after department requests are consolidated."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "10:42",
    "text": "What about benevolence requests during the holidays?"
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "11:05",
    "text": "Requests are steady. The process works, but approvals depend too much on who is available that day."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "11:38",
    "text": "Renee will draft a benevolence approval rotation by January 13 for Pastor Micah to review."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "12:14",
    "text": "Good. Dignity and consistency both matter. No names or private details go into the leadership tracker."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "12:47",
    "text": "Hospitality also needs lobby directional signs updated before the January series. Guests still ask where the youth rooms are."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "13:20",
    "text": "Tony will update lobby directional signs by January 22, after Communications confirms the wording."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "13:52",
    "text": "Priya will confirm lobby sign wording by January 15."
   },
   {
    "speaker": "Walter Hughes",
    "title": "Finance Lead",
    "time": "14:24",
    "text": "Finance will hold sign costs under Building Care so the project total stays visible."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "14:55",
    "text": "I have four dates: template December 20, quote December 23, consolidated budget January 9, and giving summary January 10."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "15:31",
    "text": "That is clean. Let us protect the holiday week, keep Sunday warm and welcoming, and come back in January ready to decide."
   },
   {
    "speaker": "Tony Delgado",
    "title": "Facilities Lead",
    "time": "16:04",
    "text": "Facilities will check the sanctuary temperature before both Sunday services and report any change to Renee."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "16:36",
    "text": "Hospitality will place two greeters near the side entrance in case the main doors are cold or crowded."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "17:08",
    "text": "I will send these assignments today and carry the open decisions into the January leadership meeting."
   }
  ],
  "decisions": [
   "Use the repair path for HVAC first and plan replacement in the capital budget.",
   "No public building announcement unless service access changes.",
   "Keep private benevolence details out of the leadership tracker."
  ],
  "actions": [
   {
    "text": "Walter will reconcile the December giving report by January 10.",
    "owner": "Walter Hughes",
    "speaker": "Walter Hughes",
    "time": "01:22"
   },
   {
    "text": "Tony will request a revised HVAC vendor quote with warranty terms by December 23.",
    "owner": "Tony Delgado",
    "speaker": "Tony Delgado",
    "time": "03:12"
   },
   {
    "text": "Renee will send the Q1 budget request template to department leads by December 20.",
    "owner": "Renee Alvarez",
    "speaker": "Renee Alvarez",
    "time": "08:31"
   },
   {
    "text": "Walter to submit Q1 ministry budget requests by January 9.",
    "owner": "Walter Hughes",
    "speaker": "Walter Hughes",
    "time": "10:06"
   },
   {
    "text": "Renee will draft a benevolence approval rotation by January 13.",
    "owner": "Renee Alvarez",
    "speaker": "Renee Alvarez",
    "time": "11:38"
   },
   {
    "text": "Tony will update lobby directional signs by January 22.",
    "owner": "Tony Delgado",
    "speaker": "Tony Delgado",
    "time": "13:20"
   },
   {
    "text": "Priya will confirm lobby sign wording by January 15.",
    "owner": "Priya Nair",
    "speaker": "Priya Nair",
    "time": "13:52"
   }
  ]
 },
 {
  "id": "sunday-experience-2026-12-15",
  "title": "Sunday Experience and Outreach Planning",
  "date": "2026-12-15",
  "dept": "Hospitality",
  "attendees": [
   "Pastor Micah Thompson",
   "Renee Alvarez",
   "Grace Okafor",
   "Priya Nair",
   "Caleb Foster",
   "Hannah Kim",
   "Victor Ramos"
  ],
  "turns": [
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "00:00",
    "text": "Thank you for planning the Sunday experience as one team. Guests should feel expected, not processed, from the parking lot to the final song."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "00:38",
    "text": "The welcome table is working, but the line forms when one person has to greet, answer questions, and hand out materials at the same time."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "01:14",
    "text": "Clear signs would help. Guests ask about restrooms, youth rooms, and where to take children during the first ten minutes."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "01:47",
    "text": "Grace will prepare welcome table materials by January 9 and assign one host to questions only."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "02:18",
    "text": "I will add welcome table materials to Sunday Welcome with Grace as owner."
   },
   {
    "speaker": "Caleb Foster",
    "title": "Worship Lead",
    "time": "02:44",
    "text": "Worship can support the flow by starting the prelude earlier, so the room feels settled before the welcome."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "03:16",
    "text": "That helps. A calm room gives guests time to find a seat without feeling watched."
   },
   {
    "speaker": "Caleb Foster",
    "title": "Worship Lead",
    "time": "03:45",
    "text": "Caleb will confirm the January worship flow by January 7, including prelude timing and communion Sundays."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "04:20",
    "text": "Communications needs final sermon titles before the graphics can be finished. Priya will finalize the January sermon series graphics by Monday, January 11."
   },
   {
    "speaker": "Hannah Kim",
    "title": "Youth Lead",
    "time": "04:58",
    "text": "Youth families need the same clarity. Parents ask where students check in and who is responsible for pickup."
   },
   {
    "speaker": "Hannah Kim",
    "title": "Youth Lead",
    "time": "05:31",
    "text": "Hannah will publish the youth check in and pickup guide by January 12."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "06:02",
    "text": "Background checks are tied to that guide. Hannah needs help scheduling background checks for youth volunteers by January 12."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "06:38",
    "text": "We will not rush safety to fill a roster. If a volunteer is not cleared, they serve in a public role with another adult present."
   },
   {
    "speaker": "Victor Ramos",
    "title": "Outreach Lead",
    "time": "07:15",
    "text": "Outreach wants to invite nearby apartment communities in January, but I do not want an invitation to outrun our welcome capacity."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "07:52",
    "text": "If greeter coverage is strong, Hospitality can receive more guests well. Grace will recruit six greeters for the 11 AM service by Friday, January 8."
   },
   {
    "speaker": "Victor Ramos",
    "title": "Outreach Lead",
    "time": "08:31",
    "text": "Then Victor will draft the Easter outreach plan by January 20 and keep January invitations focused on personal follow up."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "09:08",
    "text": "Priya will prepare a guest follow up card by January 13 with service times, next steps, and a simple contact option."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "09:44",
    "text": "Who owns follow up after a guest card comes in?"
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "10:05",
    "text": "Hospitality owns the first contact within two days. Grace will confirm the guest follow up rotation by January 14."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "10:42",
    "text": "Good. A guest should hear from a person, not only receive a printed card."
   },
   {
    "speaker": "Caleb Foster",
    "title": "Worship Lead",
    "time": "11:15",
    "text": "Communion supplies also need to be ready before the January series. Caleb will order communion supplies for Q1 by Thursday, January 14."
   },
   {
    "speaker": "Hannah Kim",
    "title": "Youth Lead",
    "time": "11:52",
    "text": "Youth will host a family lunch after the second service in late January if the room is available."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "12:24",
    "text": "Renee will check room availability for the youth family lunch by January 16."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "12:55",
    "text": "The new member luncheon is January 18. Grace will plan the new member luncheon by January 18 and confirm table hosts."
   },
   {
    "speaker": "Priya Nair",
    "title": "Communications Lead",
    "time": "13:33",
    "text": "Communications will send the luncheon invitation after Grace confirms the RSVP deadline."
   },
   {
    "speaker": "Victor Ramos",
    "title": "Outreach Lead",
    "time": "14:05",
    "text": "Outreach will invite table hosts to bring one guest connection story, so new members hear how people found community here."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "14:42",
    "text": "That is the heart of it. Faith, family, and community have to be visible in the details."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "15:16",
    "text": "Decisions recorded: welcome table gets a questions host, youth safety stays ahead of roster speed, and guest follow up happens within two days."
   },
   {
    "speaker": "Grace Okafor",
    "title": "Hospitality Lead",
    "time": "15:55",
    "text": "Hospitality will report greeter coverage and guest follow up counts each week."
   },
   {
    "speaker": "Hannah Kim",
    "title": "Youth Lead",
    "time": "16:27",
    "text": "Youth will report cleared volunteers and check in coverage before each youth night."
   },
   {
    "speaker": "Caleb Foster",
    "title": "Worship Lead",
    "time": "16:58",
    "text": "Worship will keep the room calm and the transitions clear."
   },
   {
    "speaker": "Pastor Micah Thompson",
    "title": "Senior Pastor",
    "time": "17:29",
    "text": "Thank you. Let us make Sunday feel like a home that was expecting company."
   },
   {
    "speaker": "Renee Alvarez",
    "title": "Executive Assistant",
    "time": "18:02",
    "text": "I will send the assignments today and bring open items to the January leadership meeting."
   }
  ],
  "decisions": [
   "Assign one welcome table host to questions only during peak arrival.",
   "Youth safety stays ahead of roster speed.",
   "Guest follow up happens within two days."
  ],
  "actions": [
   {
    "text": "Grace will prepare welcome table materials by January 9.",
    "owner": "Grace Okafor",
    "speaker": "Grace Okafor",
    "time": "01:47"
   },
   {
    "text": "Caleb will confirm the January worship flow by January 7.",
    "owner": "Caleb Foster",
    "speaker": "Caleb Foster",
    "time": "03:45"
   },
   {
    "text": "Priya will finalize the January sermon series graphics by Monday, January 11.",
    "owner": "Priya Nair",
    "speaker": "Priya Nair",
    "time": "04:20"
   },
   {
    "text": "Hannah will publish the youth check in and pickup guide by January 12.",
    "owner": "Hannah Kim",
    "speaker": "Hannah Kim",
    "time": "05:31"
   },
   {
    "text": "Grace will recruit six greeters for the 11 AM service by Friday, January 8.",
    "owner": "Grace Okafor",
    "speaker": "Grace Okafor",
    "time": "07:52"
   },
   {
    "text": "Victor will draft the Easter outreach plan by January 20.",
    "owner": "Victor Ramos",
    "speaker": "Victor Ramos",
    "time": "08:31"
   },
   {
    "text": "Priya will prepare a guest follow up card by January 13.",
    "owner": "Priya Nair",
    "speaker": "Priya Nair",
    "time": "09:08"
   },
   {
    "text": "Caleb will order communion supplies for Q1 by Thursday, January 14.",
    "owner": "Caleb Foster",
    "speaker": "Caleb Foster",
    "time": "11:15"
   },
   {
    "text": "Grace will plan the new member luncheon by January 18.",
    "owner": "Grace Okafor",
    "speaker": "Grace Okafor",
    "time": "12:55"
   }
  ]
 }
];
const viewDefs={
Admin:{person:2,label:'Admin view',detail:'Renee Alvarez, workspace administrator'},
Pastor:{person:1,label:"Pastor's view",detail:'Pastor Micah Thompson, Senior Pastor'},
'Executive Assistant':{person:2,label:'Executive Assistant view',detail:'Renee Alvarez, Executive Assistant'},
Finance:{person:4,label:'Finance view',detail:'Walter Hughes, Finance Lead'},
Member:{person:10,label:'Member view',detail:'Maya Ellis, Hospitality Team Member'}
};
let currentView='Admin',currentPage='Dashboard',taskFilter='All',taskSearch='',hiddenWidgets=new Set(),suggestions=[],meetings=[],taskFormOpen=false,projectFormOpen=false,flash='';
let selectedNoteId=null,noteSearch='',transcriptSearch='';
let selectedSermonId=null,sermonSearch='',showSermonSummary=false;
let lastUpload=null,showSummary=false,showTaskReview=false;
let workspaceMode='sample',churchName='Grace Community Church',departments=['Administration','Communications','Finance','Facilities','Hospitality','Worship','Youth','Outreach'];
const TEST_KEY='leadershipOsTestWorkspaceV1';
const NOTES_KEY='leadershipOsCustomTranscriptsV1';
const TASKS_KEY='leadershipOsTaskDueDatesV1';
const SERMONS_KEY='leadershipOsCustomSermonsV1';
const sampleSnapshot=JSON.parse(JSON.stringify({users,tasks,projects,sermons,notes,departments,churchName}));
let permissions={
'View all tasks':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:0,Member:0},
'Create tasks and projects':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:1},
'Edit people':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:0,Member:0},
'Edit due dates':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:1,Member:1},
'View meeting notes':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:0},
'Manage automations':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:0,Member:0},
'Approve decisions':{Admin:1,Pastor:1,'Executive Assistant':0,Finance:0,Member:0},
'Send weekly update':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:0,Member:0},
'Manage roles and permissions':{Admin:1,Pastor:0,'Executive Assistant':0,Finance:0,Member:0},
'Export data':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:1,Member:0},
'View reports':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:0},
'Handle requests':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:0,Member:0},
'View finances':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:0},
'Allocate funds':{Admin:1,Pastor:0,'Executive Assistant':0,Finance:1,Member:0},
'Approve allocations':{Admin:1,Pastor:1,'Executive Assistant':0,Finance:0,Member:0},
'Submit expenses':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:1},
'Review expenses':{Admin:1,Pastor:0,'Executive Assistant':0,Finance:1,Member:0},
'View travel':{Admin:1,Pastor:1,'Executive Assistant':1,Finance:1,Member:1},
'Manage travel':{Admin:1,Pastor:0,'Executive Assistant':1,Finance:0,Member:0},
'Approve travel':{Admin:1,Pastor:1,'Executive Assistant':0,Finance:1,Member:0}
};
let automations=[
{name:'Assignment confirmations',detail:'Send owner, due date, and update link when a task is created.',on:true},
{name:'Due date reminders',detail:'Remind owners 3 days before, 1 day before, and after a missed due date.',on:true},
{name:'Status change notices',detail:'Tell the owner when the status of a task changes.',on:true},
{name:'Decision escalation',detail:'Escalate Needs a decision and Waiting for approval items to the approver.',on:true},
{name:'Monday weekly update',detail:'Draft the leadership update from current task activity.',on:true},
{name:'Friday sermon notes',detail:'Every Friday, remind the pastor to submit sermon notes to the Communications team.',on:true},
{name:'Summary distribution',detail:'Send a meeting summary to everyone who attended.',on:true},
{name:'Expense updates',detail:'Tell Finance about a new expense, and tell the person when it is approved, sent back, or paid back.',on:true},
{name:'Travel updates',detail:'Tell the approver about a new trip, and tell the planner what was decided.',on:true},
{name:'Archive completed work',detail:'Archive tasks completed more than 90 days ago.',on:false}
];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const user=id=>users.find(u=>u.id===Number(id))||users[0]||{id:0,name:'No person yet',title:'Add your team',dept:'Administration',role:'Member',email:'',phone:''};
resetSpend(true);
const initials=n=>n.replace('Pastor ','').split(' ').map(x=>x[0]).slice(0,2).join('');
function currentPerson(){
 if(workspaceMode==='sample')return user(viewDefs[currentView].person);
 if(currentView==='Pastor')return users.find(u=>u.role==='Pastor')||users[0];
 if(currentView==='Executive Assistant')return users.find(u=>u.role==='Executive Assistant')||users[0];
 if(currentView==='Finance')return users.find(u=>u.dept==='Finance'&&u.role==='Department Lead')||users.find(u=>u.dept==='Finance')||users[0];
 if(currentView==='Member')return users.find(u=>u.role==='Member')||users[users.length-1]||users[0];
 return users.find(u=>u.role==='Admin')||users.find(u=>u.role==='Executive Assistant')||users[0];
}

function normalizeNote(n){
 if(!n)return n;
 const turns=Array.isArray(n.turns)&&n.turns.length?n.turns:[{speaker:'Meeting notes',title:'',time:'00:00',text:n.body||''}];
 return {id:n.id||('note-'+Math.random().toString(36).slice(2,9)),title:n.title||'Untitled transcript',date:n.date||'',dept:n.dept||'Administration',
 attendees:Array.isArray(n.attendees)?n.attendees:[],turns:turns.map(t=>({speaker:t.speaker||'Speaker',title:t.title||'',time:t.time||'',text:t.text||''})),
 decisions:Array.isArray(n.decisions)?n.decisions:[],actions:Array.isArray(n.actions)?n.actions:[],custom:!!n.custom};
}
function noteText(n){return [n.title,n.date,n.dept,(n.attendees||[]).join(' '),(n.decisions||[]).join(' '),
 (n.actions||[]).map(a=>a.text+' '+a.owner+' '+a.speaker+' '+a.time).join(' '),
 (n.turns||[]).map(t=>t.speaker+' '+t.title+' '+t.time+' '+t.text).join(' ')].join(' ')}
function extractDecisions(n){
 if(n.decisions&&n.decisions.length)return n.decisions;
 return n.turns.filter(t=>/\b(decided|decision|agreed|approved|we will go with|decision recorded|decisions recorded)\b/i.test(t.text)).map(t=>t.text);
}
function extractActions(n){
 if(n.actions&&n.actions.length)return n.actions;
 const out=[];
 n.turns.forEach(t=>{
  t.text.split(/(?<=[.!?])\s+/).forEach(sentence=>{
   if(/\b(will|needs help|waiting for approval|to submit|to confirm|to draft|to order|to prepare|to publish|to send|to update)\b/i.test(sentence)&&sentence.length>18){
    const found=users.find(u=>sentence.toLowerCase().includes(u.name.replace('Pastor ','').split(' ')[0].toLowerCase()));
    out.push({text:sentence.trim(),owner:found?found.name:t.speaker,speaker:t.speaker,time:t.time});
   }});
 });
 return out.slice(0,14);
}
function parseTranscript(text){
 const turns=[];let current=null;
 const cleanName=x=>x.replace(/[\[\]()]/g,'').trim();
 text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).forEach(line=>{
  let m=line.match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?)\]?\s+([^:]{2,60}):\s*(.+)$/);
  if(!m){const m2=line.match(/^([^:(]{2,60})\s*\((\d{1,2}:\d{2}(?::\d{2})?)\)\s*:\s*(.+)$/);if(m2)m=[m2[0],m2[2],m2[1],m2[3]]}
  if(!m){const m3=line.match(/^([A-Z][A-Za-z.' -]{1,58}):\s*(.+)$/);if(m3)m=[m3[0],'',m3[1],m3[2]]}
  if(m){
   const speaker=cleanName(m[2]);
   const known=users.find(u=>u.name.toLowerCase()===speaker.toLowerCase()||u.name.replace('Pastor ','').toLowerCase()===speaker.toLowerCase());
   current={speaker:known?known.name:speaker,title:known?known.title:'',time:m[1]||'',text:m[3].trim()};
   turns.push(current);
  }else if(current){current.text+=' '+line}
  else{current={speaker:'Speaker',title:'',time:'',text:line};turns.push(current)}
 });
 return turns;
}
function highlight(text,q){
 const safe=esc(text);if(!q)return safe;
 const pattern=q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return safe.replace(new RegExp('('+pattern+')','ig'),'<mark>$1</mark>');
}
// Nothing is saved: everything a visitor adds clears when the window closes.
function saveTest(){}
function applyWorkspace(data,mode){
 workspaceMode=mode;churchName=data.churchName||'Your Church';departments=data.departments||departments;
 users=data.users||[];tasks=data.tasks||[];projects=data.projects||[];sermons=(data.sermons||[]).map(normalizeSermon);notes=(data.notes||[]).map(normalizeNote);meetings=data.meetings||[];suggestions=[];selectedNoteId=null;transcriptSearch='';selectedSermonId=null;showSermonSummary=false;resetOps(mode);
}
function scopedTasks(){
 if(can('View all tasks'))return tasks;
 if(currentView==='Pastor'||currentView==='Executive Assistant'||currentView==='Admin')return tasks.filter(t=>t.owner===(currentPerson()||{}).id);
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
 $('#viewDetail').textContent=(me?me.name+', '+me.title:'')+' | '+churchName+' | '+(workspaceMode==='test'?'Your team':'Sample workspace');
 document.title=churchName+' Leadership OS '+(workspaceMode==='test'?'':'Demo');
 const foot=$('#footerText');if(foot)foot.textContent=workspaceMode==='test'?churchName+' workspace. Everything you add clears when you close this window.':'Grace Community Church sample demo. All people and records are fictional.';
 $('#demoTabs').innerHTML='<span>Demo, switch view</span>'+Object.keys(viewDefs).map(v=>`<button class="tab ${v===currentView?'active':''}" data-action="view" data-view="${v}">${v}</button>`).join('');
 $('#mainNav').innerHTML=navFor(currentView).map(p=>`<button class="navbtn ${p===currentPage||(p==='Admin'&&currentPage==='Your team and data')?'active':''}" data-action="page" data-page="${p}">${p}</button>`).join('');
}
function widget(id,label,value,filter){if(hiddenWidgets.has(id))return '';return `<button class="widget" data-action="stat" data-filter="${filter}"><b>${value}</b><span>${label}</span></button>`}

function canEditDue(t){
 if(!permissions['Edit due dates']||!permissions['Edit due dates'][currentView])return false;
 if(currentView==='Admin'||currentView==='Executive Assistant')return true;
 if(currentView==='Finance')return t.dept===(currentPerson()||{}).dept;
 return t.owner===(currentPerson()||{}).id||currentView==='Pastor';
}
function taskHealth(t){
 if(t.status==='Complete')return {label:'Complete',cls:'complete'};
 if(t.status==='On hold')return {label:'On hold',cls:'hold'};
 const today=new Date();today.setHours(0,0,0,0);
 const due=new Date(t.due+'T00:00:00');
 const days=Math.round((due-today)/86400000);
 if(isNaN(days))return {label:'No due date',cls:'help'};
 if(days<0)return {label:'Overdue by '+Math.abs(days)+' day'+(Math.abs(days)===1?'':'s'),cls:'help'};
 if(days===0)return {label:'Due today',cls:'decision'};
 if(days<=3)return {label:'Due soon, '+days+' day'+(days===1?'':'s'),cls:'decision'};
 return {label:'On track',cls:'progress'};
}
function dueCell(t){
 const h=taskHealth(t);
 const picker=canEditDue(t)
  ? `<input type="date" class="due-input" data-task-id="${t.id}" value="${esc(t.due)}" aria-label="Due date for ${esc(t.title)}">`
  : `<span>${esc(t.due)}</span>`;
 return `${picker}<br><span class="health ${h.cls}">${esc(h.label)}</span>`;
}
function changeDueDate(id,newDue){
 const t=tasks.find(x=>String(x.id)===String(id));
 if(!t||!newDue||t.due===newDue||!canEditDue(t))return false;
 const oldDue=t.due,me=currentPerson()||{};
 t.due=newDue;
 t.history=Array.isArray(t.history)?t.history:[];
 t.history.unshift({at:new Date().toISOString(),who:(me.name||currentView)+' ('+currentView+' view)',oldDue,newDue});
 record('Moved "'+t.title+'" from '+niceDate(oldDue)+' to '+niceDate(newDue));
 saveTest();render();
 return true;
}
function openTaskDetail(id){
 const t=tasks.find(x=>String(x.id)===String(id));if(!t)return;
 const h=taskHealth(t),history=Array.isArray(t.history)?t.history:[];
 $('#modalRoot').innerHTML=`<div class="modal-back"><section class="modal" role="dialog" aria-modal="true">
 <p class="eyebrow">Task detail</p><h2 style="font-family:Georgia,serif;color:var(--navy);margin:0 0 6px">${esc(t.title)}</h2>
 <p class="meta">${esc(t.project||'No project')} | ${esc(t.dept)} | ${esc(t.status)} | ${esc(t.priority)} priority</p>
 ${personCell(t.owner)}
 <div class="field" style="margin-top:14px"><label>Due date ${canEditDue(t)?'(editable in '+esc(currentView)+' view)':'(not editable in '+esc(currentView)+' view)'}</label>
 ${canEditDue(t)?`<input type="date" class="due-input" data-task-id="${t.id}" value="${esc(t.due)}" aria-label="Due date for ${esc(t.title)}">`:`<input type="date" value="${esc(t.due)}" disabled>`}
 <span class="health ${h.cls}">${esc(h.label)}</span></div>
 ${taskExtras(t)}
 <h3>History</h3>${history.length?`<ul>${history.map(x=>`<li>${x.text?esc(x.text):`Due date changed from ${esc(x.oldDue)} to ${esc(x.newDue)}`} by ${esc(x.who)} on ${esc(String(x.at).slice(0,10))}.</li>`).join('')}</ul>`:'<p>No changes recorded yet.</p>'}
 <div class="toolbar"><button class="btn" data-action="closeModal">Close</button></div></section></div>`;
 bindDueInputs();bindTaskExtras(t);
}
function bindDueInputs(){
 document.querySelectorAll('.due-input').forEach(input=>{
  input.onchange=()=>{changeDueDate(input.dataset.taskId,input.value)};
 });
}
function dashboard(){
 const list=scopedTasks(),open=list.filter(t=>t.status!=='Complete');
 const attention=list.filter(t=>['Needs a decision','Waiting for approval','Needs help'].includes(t.status)||['help','decision'].includes(taskHealth(t).cls)&&t.status!=='Complete');
 const widgets=[
  widget('open','Open tasks',open.length,'All'),
  widget('decision','Needs a decision',list.filter(t=>t.status==='Needs a decision').length,'Needs a decision'),
  widget('approval','Waiting for approval',list.filter(t=>t.status==='Waiting for approval').length,'Waiting for approval'),
  widget('complete','Complete',list.filter(t=>t.status==='Complete').length,'Complete')
 ].join('');
 return `<section class="panel"><p class="eyebrow">${esc(viewDefs[currentView].label)}</p><h1>Good morning.</h1><p class="lede">Here is the work that needs attention in your view. Select a number to open the matching tasks.</p>
 <div class="grid">${widgets}</div>
 <div class="toolbar">${can('Create tasks and projects')?'<button class="btn primary" data-action="page" data-page="Upload meeting notes">Upload meeting notes</button><button class="btn" data-action="newTask">Create a task</button>':''}<button class="btn" id="customizeBtn">Customize widgets</button></div>
 <div id="customizeBox" class="hidden notice"><strong>Show widgets</strong>${[['open','Open tasks'],['decision','Needs a decision'],['approval','Waiting for approval'],['complete','Complete']].map(w=>`<label class="checkrow"><input type="checkbox" class="widgetToggle" value="${w[0]}" ${hiddenWidgets.has(w[0])?'':'checked'}> ${w[1]}</label>`).join('')}</div>
 </section>
 <section class="panel"><h2>Needs attention</h2>${taskTable(attention.slice(0,6))}</section>
 <section class="grid2"><div class="panel"><h2>Latest sermon</h2>${sermons[0]?`<p><strong>${esc(sermons[0].title)}</strong></p><p class="meta">${esc(sermons[0].series)} | ${esc(sermons[0].scripture)} | ${esc(sermons[0].date)}</p>`:'<p class="lede">No sermons in this workspace yet.</p>'}<button class="btn" data-action="page" data-page="Sermons">Open sermon notes</button></div>
 <div class="panel"><h2>Upcoming meetings</h2>${meetings.length?meetings.map(m=>`<p><strong>${esc(m.topic)}</strong><br><span class="meta">With ${esc(user(m.with).name)} | ${esc(m.when)}</span></p>`).join(''):'<p class="lede">No meetings booked in this demo session. Open a profile to book one.</p>'}</div></section>`;
}
function taskTable(list){
 if(!list.length)return '<p class="lede">No tasks match this view.</p>';
 return `<table><thead><tr><th>Task</th><th>Owner</th><th>Department</th><th>Due</th><th>Status</th><th>Priority</th></tr></thead><tbody>${list.map(t=>`<tr><td><button class="task-link" data-action="taskDetail" data-id="${t.id}"><strong>${esc(t.title)}</strong></button><br><span class="meta">${esc(t.project||'No project')}</span></td><td>${personCell(t.owner)}</td><td>${esc(t.dept)}</td><td>${dueCell(t)}</td><td><span class="status"><span class="dot ${statusClass(t.status)}"></span>${esc(t.status)}</span></td><td>${esc(t.priority)}</td></tr>`).join('')}</tbody></table>`;
}
const priorities=['Normal','High','Urgent','Low'];
const commonTasks=['Recruit greeters','Confirm usher roster','Schedule volunteers','Order supplies','Submit a budget request','Get a vendor quote','Plan an event','Submit sermon notes to the Communications team','Prepare the bulletin','Follow up with visitors','Book a guest speaker'];
const ADD='__add';
// A dropdown whose last choice opens a box for adding something new.
function pick(name,label,options,addLabel,selected,type){
 return `<div class="field"><label for="f-${name}">${label}</label><select id="f-${name}" name="${name}" data-pick required>${selected===''?`<option value="" selected disabled>Choose one</option>`:''}${options.map(o=>`<option value="${esc(o.value)}" ${String(o.value)===String(selected)?'selected':''}>${esc(o.label)}</option>`).join('')}<option value="${ADD}">${addLabel}</option></select>
 <input class="pick-new hidden" name="${name}_new" type="${type||'text'}" aria-label="${addLabel}" placeholder="${addLabel}" disabled></div>`;
}
const plain=list=>[...new Set(list)].map(x=>({value:x,label:x}));
const picked=(d,name)=>d.get(name)===ADD?String(d.get(name+'_new')||'').trim():String(d.get(name)||'');
function remember(list,value){const hit=list.find(x=>x.toLowerCase()===value.toLowerCase());if(hit)return hit;list.push(value);return value}
function dueOptions(){
 const iso=x=>x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0');
 const now=new Date(),plus=n=>{const x=new Date(now);x.setDate(x.getDate()+n);return x};
 const show=x=>x.toLocaleDateString('en-US',{month:'short',day:'numeric'});
 const seen=new Set();
 return [['Tomorrow',plus(1)],['This Friday',plus((5-now.getDay()+7)%7||7)],['This Sunday',plus((7-now.getDay())%7||7)],['In two weeks',plus(14)],['In one month',plus(30)]]
  .filter(([,x])=>!seen.has(iso(x))&&seen.add(iso(x))).map(([l,x])=>({value:iso(x),label:l+', '+show(x)}));
}
const ownerOptions=()=>scopedPeople().map(u=>({value:u.id,label:u.name+', '+u.dept}));
function ownerFrom(d,dept){
 if(d.get('owner')!==ADD)return user(d.get('owner'));
 const name=picked(d,'owner'),hit=users.find(u=>u.name.toLowerCase()===name.toLowerCase());if(hit)return hit;
 const u={id:Math.max(0,...users.map(x=>x.id))+1,name,title:'New team member',dept,role:'Member',email:'',phone:''};users.push(u);return u;
}
function taskFormHtml(){
 const me=scopedPeople()[0]||{},dept=me.dept||departments[0];
 return `<section class="panel" id="taskFormPanel"><h1>Create a task</h1><p class="lede">Choose from each list, or pick the last option to add your own.</p><form id="taskForm" class="formgrid">
 ${pick('title','Task',plain([...commonTasks,...tasks.map(t=>t.title)]),'Add a new task','')}
 ${pick('project','Project',plain([...projects.map(p=>p.name),...tasks.map(t=>t.project)].filter(Boolean)),'Add a new project','')}
 ${pick('owner','Owner',ownerOptions(),'Add a new person',me.id)}
 ${pick('dept','Department',plain([...departments,...users.map(u=>u.dept)]),'Add a new department',dept)}
 ${pick('due','Due date',dueOptions(),'Pick another date',dueOptions()[1].value,'date')}
 ${pick('status','Status',plain(statuses),'Add a new status','Not Started')}
 ${pick('priority','Priority',plain(priorities),'Add a new priority','Normal')}
 <div class="field"><label for="f-repeat">Repeats</label><select id="f-repeat" name="repeat">${repeats.map(x=>`<option>${x}</option>`).join('')}</select></div>
 <div class="field full toolbar"><button class="btn primary" type="submit">Create task</button><button class="btn" type="button" data-action="closeForms">Cancel</button></div></form></section>`;
}
function projectFormHtml(){
 const me=scopedPeople()[0]||{},dept=me.dept||departments[0];
 return `<section class="panel" id="projectFormPanel"><h1>Create a project</h1><p class="lede">Choose from each list, or pick the last option to add your own.</p><form id="projectForm" class="formgrid">
 <div class="field"><label for="f-name">Project name</label><input id="f-name" name="name" required></div>
 ${pick('owner','Owner',ownerOptions(),'Add a new person',me.id)}
 ${pick('dept','Department',plain([...departments,...users.map(u=>u.dept)]),'Add a new department',dept)}
 ${pick('due','Due date',dueOptions(),'Pick another date',dueOptions().slice(-1)[0].value,'date')}
 <div class="field full toolbar"><button class="btn primary" type="submit">Create project</button><button class="btn" type="button" data-action="closeForms">Cancel</button></div></form></section>`;
}
const flashHtml=()=>{const m=flash;flash='';return m?`<p class="notice" role="status">${esc(m)}</p>`:''};
function tasksPage(){
 let list=scopedTasks().filter(t=>(taskFilter==='All'||t.status===taskFilter)&&(t.title+' '+t.dept+' '+user(t.owner).name).toLowerCase().includes(taskSearch.toLowerCase()));
 return `${flashHtml()}${taskFormOpen?taskFormHtml():''}<section class="panel"><p class="eyebrow">Tasks</p><h1>Tasks</h1><p class="lede">Every task has one owner, one department, and one due date. Select a task to change its status, repeat it, or attach a file.</p>
 <div class="toolbar">${taskFormOpen?'':can('Create tasks and projects')?'<button class="btn primary" data-action="newTask">Create a task</button>':''}<input id="taskSearch" placeholder="Search tasks" value="${esc(taskSearch)}"><select id="taskFilter"><option>All</option>${statuses.map(s=>`<option ${s===taskFilter?'selected':''}>${s}</option>`).join('')}</select>
 ${can('Export data')?'<button class="btn" id="exportBtn">Export tasks CSV</button>':''}</div>
 ${taskTable(list)}</section>`;
}
function projectsPage(){
 const me=currentPerson()||{};const visible=projects.filter(p=>['Finance','Member'].includes(currentView)?p.dept===me.dept:true);
 return `${flashHtml()}${projectFormOpen?projectFormHtml():''}<section class="panel"><p class="eyebrow">Projects</p><h1>Projects</h1><p class="lede">Projects group related tasks and show progress from the work underneath.</p>${projectFormOpen||!can('Create tasks and projects')?'':'<div class="toolbar"><button class="btn primary" data-action="newProject">Create a project</button></div>'}
 <div class="grid2">${visible.map(p=>{const pt=tasks.filter(t=>t.project===p.name),done=pt.filter(t=>t.status==='Complete').length,pct=pt.length?Math.round(done/pt.length*100):0;return `<article class="card"><h3>${esc(p.name)}</h3><p class="meta">${esc(p.dept)} | Due ${esc(p.due)} | ${done} of ${pt.length} tasks complete</p><div class="progress"><i style="width:${pct}%"></i></div>${personCell(p.owner)}</article>`}).join('')}</div></section>`;
}
function uploadMeetingPage(){
 return `<section class="panel"><p class="eyebrow">Upload meeting notes</p><h1>Upload meeting notes.</h1>
 <p class="lede">Upload or paste meeting notes or a full transcript once. Then choose a summary document, tasks for the tracker, or both.</p>
 <form id="uploadMeetingForm"><div class="formgrid">
 <div class="field"><label>Meeting title</label><input name="title" value="Leadership Meeting"></div>
 <div class="field"><label>Date</label><input type="date" name="date" value="2027-01-04"></div>
 <div class="field"><label>Attendees, separated by commas</label><input name="attendees" placeholder="Pastor Micah Thompson, Renee Alvarez"></div>
 <div class="field"><label>Upload notes file</label><input type="file" id="notesFileInput" accept=".txt,.md,text/plain"></div>
 <div class="field full"><label>Meeting notes or transcript</label><textarea name="notes" id="notesText" placeholder="Paste meeting notes or a transcript with speaker labels and timestamps.">${workspaceMode==='sample'?'[02:39] Grace Okafor: Grace will recruit six greeters for the 11 AM service by Friday, January 8.\n[04:52] Walter Hughes: Walter to submit Q1 ministry budget requests by January 9.\n[07:26] Tony Delgado: Tony is waiting for approval on the HVAC vendor quote.\n[13:24] Hannah Kim: Hannah needs help scheduling background checks for youth volunteers by January 12.\n[17:12] Renee Alvarez: Renee, urgent, confirm guest speaker travel by tomorrow.':''}</textarea></div>
 </div><div class="toolbar"><button class="btn primary">Upload meeting notes</button></div></form></section>
 ${uploadOutputHtml()}`;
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
  let due=addDays(todayIso(),14);
  ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'].forEach((d,i)=>{if(low.includes(d))due=nextWeekday(i)});
  if(low.includes('tomorrow'))due=addDays(todayIso(),1);
  const md=low.match(/\b(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2})\b/);
  if(md){const mo=['january','february','march','april','may','june','july','august','september','october','november','december'].indexOf(md[1]),n=new Date();let x=new Date(n.getFullYear(),mo,Number(md[2]));if(isoDate(x)<todayIso())x=new Date(n.getFullYear()+1,mo,Number(md[2]));due=isoDate(x)}
  let title=line;users.forEach(u=>{u.name.replace('Pastor ','').split(' ').forEach(n=>{title=title.replace(new RegExp('^'+n+'\\b[:,]?\\s*','i'),'')})});title=title.replace(/\bwill\b\s*/i,'').trim().replace(/^(?:needs to|has to|is going to|to)\s+/i,'').replace(/^is waiting for approval (?:on|for)\s+/i,'Get approval for ').replace(/^needs help (?:with\s+)?/i,'Get help ').replace(/^urgent[,:]?\s*/i,'').replace(/[.\s]+$/,'');
  title=title.charAt(0).toUpperCase()+title.slice(1);
  return {title,owner,dept:user(owner).dept,due,status,priority:low.includes('urgent')?'Urgent':'Normal',project:'Leadership Meeting',source:line};
 });
}
function peoplePage(){
 const people=scopedPeople(),depts=[...new Set(people.map(u=>u.dept))];
 return `<section class="panel"><p class="eyebrow">People</p><h1>Org chart</h1><p class="lede">Hover a photo for name and title. Select a person to open the profile and book a meeting.</p>
 ${users[0]?`<div class="notice"><strong>${esc((users.find(u=>u.role==='Pastor')||users[0]).name)}</strong>, ${esc((users.find(u=>u.role==='Pastor')||users[0]).title)}, leads the leadership team. Department leads report through the Executive Assistant for weekly follow-up.</div>`:'<div class="notice">No people yet. Add your team under Admin.</div>'}
 <div class="org">${depts.map(d=>`<section class="dept"><h3>${esc(d)}</h3>${people.filter(u=>u.dept===d).map(u=>`<button class="member" data-action="profile" data-id="${u.id}"><span class="avatar" tabindex="0" data-tip="${esc(u.name)}, ${esc(u.title)}">${initials(u.name)}</span><span><strong>${esc(u.name)}</strong><br><span class="meta">${esc(u.title)}</span></span></button>`).join('')}</section>`).join('')}</div></section>`;
}
function sermonsPage(){
 const selected=sermons.find(s=>s.id===selectedSermonId);
 if(selected)return sermonNotesPage(selected);
 return `<section class="panel"><p class="eyebrow">Sermon library</p><h1>Sermons and sermon notes</h1>
 <p class="lede">Open any sermon for full notes with outline, scripture references, application, closing, and discussion questions. Search runs across the notes text.</p>
 <div class="toolbar"><input id="sermonSearch" placeholder="Search sermon notes" value="${esc(sermonSearch)}"></div><div id="sermonList">${sermonList(sermonSearch)}</div></section>
 <section class="panel"><p class="eyebrow">Add notes</p><h2>Upload sermon notes</h2>
 <p class="lede">Paste sermon notes with title, scripture, numbered main points, application, closing, and discussion questions. The system reads the structure, saves the notes to this library, and keeps them searchable until you close this window.</p>
 <form id="sermonNotesForm" class="formgrid">
 <div class="field"><label>Title</label><input name="title" placeholder="Grace for the Road Ahead"></div>
 <div class="field"><label>Series</label><input name="series" placeholder="New Beginnings"></div>
 <div class="field"><label>Date</label><input type="date" name="date" value="2027-01-10"></div>
 <div class="field"><label>Scripture</label><input name="scripture" placeholder="Joshua 1:1-9"></div>
 <div class="field"><label>Speaker</label><input name="speaker" placeholder="Pastor Micah Thompson"></div>
 <div class="field"><label>Notes file</label><input type="file" id="sermonFileInput" accept=".txt,.md,.csv"></div>
 <div class="field full"><label>Sermon notes</label><textarea id="sermonNotesText" name="notes" required style="min-height:210px" placeholder="Title: Grace for the Road Ahead&#10;Scripture: Joshua 1:1-9&#10;Introduction&#10;God meets us at the river.&#10;1. God speaks before He sends&#10;- His presence is promised.&#10;Scripture: Joshua 1:5&#10;Application&#10;- Take one obedient step this week.&#10;Closing&#10;Cross with trembling hands if you must, but cross.&#10;Discussion questions&#10;- Where do you need courage?"></textarea></div>
 <div class="field"><button class="btn primary">Save sermon notes</button></div>
 </form><p id="sermonMsg" class="notice hidden"></p></section>`;
}
function sermonList(q){
 const list=sermons.filter(s=>sermonText(s).toLowerCase().includes(q.toLowerCase()));
 return `<div class="grid2">${list.map(s=>`<article class="card"><h3>${esc(s.title)}</h3><p class="meta">${esc(s.series)} | ${esc(s.date)}</p>
 <p>${esc(s.scripture)}<br><span class="meta">${esc(s.speaker)}</span></p>
 <p class="meta">${(s.notes.points||[]).length} main points | ${(s.notes.questions||[]).length} discussion questions</p>
 <div class="toolbar"><button class="btn small primary" data-action="openSermon" data-id="${esc(s.id)}">Open sermon notes</button>
 <button class="btn small" data-action="sermonSummary" data-id="${esc(s.id)}">Create summary</button></div></article>`).join('')||'<p>No sermon notes match. Try another word from the outline, scripture, or application.</p>'}</div>`;
}
function sermonNotesPage(s){
 const n=s.notes||fallbackSermonNotes(s);
 return `<section class="panel sermon-doc">
 <button class="btn small" data-action="backSermons">Back to sermons</button>
 <div class="summary-head" style="margin-top:16px"><img src="logo.svg" alt="${esc(churchName)} logo">
 <div><p class="eyebrow">Sermon notes</p><h1>${esc(s.title)}</h1>
 <p class="meta">${esc(s.series)} | ${esc(s.date)} | ${esc(s.scripture)} | ${esc(s.speaker)}</p></div></div>
 <div class="toolbar">
 <button class="btn primary" id="copySermonBtn">Copy notes</button>
 <button class="btn" id="printSermonBtn">Print notes</button>
 <button class="btn" id="downloadSermonBtn">Download notes</button>
 <button class="btn gold" data-action="sermonSummary" data-id="${esc(s.id)}">Create summary</button>
 </div><p id="sermonDocMsg" class="notice hidden"></p>
 ${showSermonSummary?`<div class="summary-doc"><p class="eyebrow">For distribution</p><h2>${esc(s.title)} summary</h2>
 <ul>${sermonSummaryBullets(s).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>
 <h3>Discussion questions</h3><ul>${(n.questions||[]).map(q=>`<li>${esc(q)}</li>`).join('')}</ul>
 <div class="toolbar"><button class="btn primary" id="copySermonSummaryBtn">Copy summary</button>
 <button class="btn" id="printSermonSummaryBtn">Print summary</button>
 <button class="btn" id="downloadSermonSummaryBtn">Download summary</button></div></div>`:''}
 <h2>Introduction</h2><p>${esc(n.intro)}</p>
 <h2>Outline</h2>
 ${(n.points||[]).map((p,i)=>`<article class="sermon-point"><h3>${i+1}. ${esc(p[0])}</h3><p>${esc(p[1])}</p>
 ${(p[2]||[]).length?`<ul>${p[2].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${(p[3]||[]).length?`<p class="meta"><strong>Scripture references:</strong> ${esc(p[3].join(', '))}</p>`:''}</article>`).join('')}
 <h2>Application</h2><ul>${(n.application||[]).map(a=>`<li>${esc(a)}</li>`).join('')}</ul>
 <h2>Closing</h2><p>${esc(n.closing)}</p>
 <h2>Discussion questions</h2><ol>${(n.questions||[]).map(q=>`<li>${esc(q)}</li>`).join('')}</ol>
 </section>`;
}

function notesPage(){
 const selected=notes.find(n=>n.id===selectedNoteId);
 if(selected)return transcriptPage(selected);
 return `<section class="panel"><p class="eyebrow">Meeting transcripts</p><h1>Meeting transcripts</h1>
 <p class="lede">Full transcripts for users with permission. Search every word, open a transcript, and turn its action items into suggested tasks.</p>
 <div class="toolbar"><input id="noteSearch" placeholder="Search all transcripts" value="${esc(noteSearch)}"></div>
 <div id="noteList">${noteList(noteSearch)}</div></section>
 <section class="panel"><h2>Paste a transcript</h2>
 <p class="lede">Paste a full transcript with speaker labels and timestamps when you have them. The system reads the speakers, saves the transcript to this library, and keeps it searchable until you close this window.</p>
 <form id="transcriptForm" class="formgrid">
 <div class="field"><label>Title</label><input name="title" required placeholder="Leadership Meeting"></div>
 <div class="field"><label>Date</label><input type="date" name="date" required value="2027-01-11"></div>
 <div class="field"><label>Department</label><select name="dept">${departments.map(d=>`<option>${esc(d)}</option>`).join('')}</select></div>
 <div class="field"><label>Attendees, separated by commas</label><input name="attendees" placeholder="Pastor Micah Thompson, Renee Alvarez"></div>
 <div class="field full"><label>Transcript</label><textarea name="transcript" required style="min-height:180px" placeholder="[00:00] Pastor Micah Thompson: Good morning, everyone.&#10;[00:42] Renee Alvarez: I will send the weekly update on Monday."></textarea></div>
 <div class="field"><button class="btn primary">Save transcript</button></div>
 </form><p id="transcriptMsg" class="notice hidden"></p></section>`;
}
function noteList(q){
 const list=notes.filter(n=>noteText(n).toLowerCase().includes(q.toLowerCase()));
 return list.map(n=>`<article class="card" style="margin-bottom:10px"><h3>${esc(n.title)}</h3>
 <p class="meta">${esc(n.dept)} | ${esc(n.date)} | ${n.turns.length} speaker turns | ${extractDecisions(n).length} decisions | ${extractActions(n).length} action items</p>
 <p class="meta">Attendees: ${esc((n.attendees||[]).join(', ')||'Not listed')}</p>
 <p>${esc((n.turns[0]||{}).text||'')}</p>
 <button class="btn small" data-action="openNote" data-id="${esc(n.id)}">Open transcript</button>
 <button class="btn small" data-action="uploadFromTranscript" data-id="${esc(n.id)}">Use for summary and tasks</button></article>`).join('')||'<p>No transcripts match.</p>';
}
function transcriptPage(n){
 const q=transcriptSearch.trim();
 const decisions=extractDecisions(n),actions=extractActions(n);
 const matchCount=q?n.turns.filter(t=>(t.speaker+' '+t.title+' '+t.text).toLowerCase().includes(q.toLowerCase())).length:0;
 return `<section class="panel"><button class="btn small" data-action="backNotes">Back to transcripts</button>
 <p class="eyebrow" style="margin-top:14px">Meeting transcript</p><h1>${esc(n.title)}</h1>
 <p class="meta">${esc(n.dept)} | ${esc(n.date)} | ${n.turns.length} speaker turns</p>
 <p class="meta">Attendees: ${esc((n.attendees||[]).join(', ')||'Not listed')}</p>
 <div class="toolbar"><input id="transcriptSearch" placeholder="Search within this transcript" value="${esc(transcriptSearch)}">
 <button class="btn gold" data-action="uploadFromTranscript" data-id="${esc(n.id)}">Use for summary and tasks</button></div>
 ${q?`<p class="notice">${matchCount} matching speaker turn${matchCount===1?'':'s'} for "${esc(q)}". Matches are highlighted below.</p>`:''}
 <div class="grid2">
 <section class="card"><h3>Decisions</h3>${decisions.length?`<ul>${decisions.map(d=>`<li>${highlight(d,q)}</li>`).join('')}</ul>`:'<p>No decisions were extracted from this transcript.</p>'}</section>
 <section class="card"><h3>Action items</h3>${actions.length?`<ul>${actions.map(a=>`<li><strong>${highlight(a.text,q)}</strong><br><span class="meta">Owner: ${esc(a.owner||'To confirm')} | Source: ${esc(a.speaker)}${a.time?' at '+esc(a.time):''}</span></li>`).join('')}</ul>`:'<p>No action items were extracted from this transcript.</p>'}</section>
 </div></section>
 <section class="panel transcript-doc"><h2>Full transcript</h2>
 ${n.turns.map(t=>`<article class="turn"><div class="turn-head"><span class="turn-time">${esc(t.time||'--:--')}</span><strong>${highlight(t.speaker,q)}</strong>${t.title?`<span class="meta">${esc(t.title)}</span>`:''}</div><p>${highlight(t.text,q)}</p></article>`).join('')}
 </section>`;
}
function weeklyPage(){
 const list=scopedTasks(),done=list.filter(t=>t.status==='Complete'),decisions=list.filter(t=>['Needs a decision','Waiting for approval'].includes(t.status)),help=list.filter(t=>t.status==='Needs help'),open=list.filter(t=>t.status!=='Complete');
 const section=(title,items)=>`<h2>${title}</h2>${items.length?`<ul>${items.map(t=>`<li><strong>${esc(t.title)}</strong>, ${esc(user(t.owner).name)}, due ${esc(t.due)} (${esc(taskHealth(t).label)}), ${esc(t.status)}</li>`).join('')}</ul>`:'<p>None this week.</p>'}`;
 return `<section class="panel"><p class="eyebrow">Weekly update</p><h1>Leadership weekly update</h1><p class="lede">Generated from current tasks in the ${esc(viewDefs[currentView].label)}. Review before sending.</p>
 ${section('Overdue and due soon',open.filter(t=>['help','decision'].includes(taskHealth(t).cls)))}${section('Completed',done)}${section('Decisions needed',decisions)}${section('Needs help',help)}${section('Open work',open)}
 <div class="toolbar"><button class="btn primary" id="copyWeekly">Copy weekly update</button><button class="btn" onclick="window.print()">Print</button></div><p id="weeklyMsg" class="notice hidden"></p></section>`;
}
function automationsPage(){
 return `${flashHtml()}<section class="panel"><p class="eyebrow">Automations</p><h1>Automations</h1><p class="lede">Choose which messages go out. This demo shows each message and logs it, and never sends one.</p>
 <div class="card spaced"><h3>All sending</h3><p>Nothing goes out unless this is on.</p><button class="switch ${ops.sending?'on':''}" data-action="sending" aria-pressed="${ops.sending}" aria-label="All sending"></button> <span class="meta">${ops.sending?'On':'Off'}</span></div>
 ${automations.map((a,i)=>`<article class="card spaced"><h3>${esc(a.name)}</h3><p>${esc(a.detail)}</p><button class="switch ${a.on?'on':''}" data-action="automation" data-index="${i}" aria-pressed="${a.on}" aria-label="${esc(a.name)}"></button> <span class="meta">${a.on?'On':'Off'}</span>${a.name==='Archive completed work'?'':` <button class="btn small" data-action="previewAutomation" data-index="${i}">Preview email</button>`}</article>`).join('')}
 <div class="toolbar"><button class="btn primary" data-action="runReminders">Run today's reminders</button></div></section>${messageLogHtml()}`;
}
function adminPage(){
 const roles=Object.keys(viewDefs);
 return `${flashHtml()}<section class="panel"><p class="eyebrow">Admin</p><h1>Roles and permissions</h1><p class="lede">Admin controls what each role can see and do. Changes take effect immediately in this demo.</p>
 <table><thead><tr><th>Capability</th>${roles.map(r=>`<th>${r}</th>`).join('')}</tr></thead><tbody>
 ${Object.keys(permissions).map(cap=>`<tr><td>${esc(cap)}</td>${roles.map(r=>`<td><button class="switch ${permissions[cap][r]?'on':''}" data-action="permission" data-cap="${esc(cap)}" data-role="${r}" aria-label="${esc(cap)} for ${r}"></button></td>`).join('')}</tr>`).join('')}
 </tbody></table></section>
 ${teamAccessHtml()}
 <section class="panel"><h2>Build your team and data</h2><p class="lede">${workspaceMode==='test'?'You are using your own team. Everything you add clears when you close this window.':'Try the system with your own people, departments, and meeting notes. Everything you add clears when you close this window.'}</p><button class="btn" data-action="page" data-page="Your team and data">${workspaceMode==='test'?'Open your team and data':'Build your team'}</button></section>
 ${auditHtml()}${securityHtml()}
 <section class="panel"><h2>Branding</h2><p><img src="logo.svg" alt="Grace Community Church logo" style="width:320px;max-width:100%;background:var(--paper);padding:8px;border:1px solid var(--line)"></p>
 <p class="meta">Church name: Grace Community Church | Tagline: Faith. Family. Community. | Palette: deep navy and warm gold.</p></section>`;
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
  return `<section class="panel try-card"><p><button class="foot-link" data-action="page" data-page="Admin">Back to Admin</button></p><h1>Build your team and data</h1>
  <p class="lede">You are working in ${esc(churchName)}. Nothing is sent anywhere, and everything you add clears when you close this window.</p>
  <div class="toolbar"><button class="btn" data-action="backToSample">Back to Grace Community Church</button>
  <button class="btn" data-action="resetTest">Start over</button>
  <button class="btn gold" id="exportSetupBtn">Export setup file</button>
  <label class="btn file-btn">Import setup file<input type="file" id="importSetupInput" accept="application/json,.json" hidden></label></div>
  <p class="notice">Want to keep your setup? Export the setup file before you close this window. If you sign and pay, this information carries over into your live workspace, so your team, departments, and tasks do not have to be entered twice.</p>
  <p id="tryMsg" class="notice hidden"></p></section>
  <section class="panel"><p class="eyebrow">Step 2</p><h2>Upload meeting notes</h2>
  <p class="lede">One action item per line works best. The system suggests tasks with owners, departments, and dates for your review.</p>
  <form id="uploadMeetingForm"><div class="formgrid"><div class="field"><label>Meeting title</label><input name="title" value="Leadership Meeting"></div>
  <div class="field"><label>Date</label><input type="date" name="date" value="2027-01-11"></div>
  <div class="field"><label>Attendees, separated by commas</label><input name="attendees" placeholder="Names from your team"></div>
  <div class="field"><label>Upload notes file</label><input type="file" id="notesFileInput" accept=".txt,.md,text/plain"></div>
  <div class="field full"><label>Meeting notes or transcript</label><textarea name="notes" id="notesText" placeholder="Example: [00:42] Dana Lee: Dana will confirm Sunday greeters by Friday."></textarea></div></div>
  <div class="toolbar"><button class="btn primary">Upload meeting notes</button></div></form></section>${uploadOutputHtml()}
  <section class="panel"><h2>Your workspace so far</h2><p>${users.length} people | ${departments.length} departments | ${tasks.length} tasks | ${projects.length} projects</p>
  <div class="toolbar"><button class="btn" data-action="page" data-page="Dashboard">Open dashboard</button><button class="btn" data-action="page" data-page="People">Open org chart</button><button class="btn" data-action="page" data-page="Tasks">Open tasks</button></div></section>`;
 }
 return `<section class="panel try-card"><p><button class="foot-link" data-action="page" data-page="Admin">Back to Admin</button></p><h1>Build your team and data</h1>
 <p class="lede">Replace the sample church with your own team and meeting notes. Nothing is sent anywhere, and everything you add clears when you close this window.</p>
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
 <p class="notice">You can go back to the sample church at any time. If you sign and pay, the information you enter here can carry over into your live workspace.</p>
 <div class="toolbar"><button class="btn gold" type="submit">Start with my team</button>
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
   if(!confirm('Import this setup file and replace what is here now?'))return;
   applyWorkspace({churchName:data.churchName,departments:data.departments||departments,users:data.users,tasks:data.tasks||[],projects:data.projects||[],sermons:[],notes:data.notes||[],meetings:data.meetings||[]},'test');
   currentPage='Your team and data';saveTest();render();
  }catch(e){alert('That file could not be imported. Please choose a setup file exported from this demo.')}
 };
 reader.readAsText(file);
}

function uploadFromText(text,meta){
 const turns=parseTranscript(text);
 const note=normalizeNote({id:'upload-'+Date.now(),title:(meta&&meta.title)||'Leadership Meeting',
  date:(meta&&meta.date)||'',dept:(meta&&meta.dept)||'Administration',
  attendees:(meta&&meta.attendees&&meta.attendees.length)?meta.attendees:[...new Set(turns.map(t=>t.speaker))],turns,decisions:[],actions:[]});
 note.decisions=extractDecisions(note);note.actions=extractActions(note);
 lastUpload=note;showSummary=false;showTaskReview=false;
 suggestions=note.actions.length?note.actions.map(a=>{const parsed=parseNotes(a.text)[0]||{};
  return {...parsed,source:a.speaker+(a.time?' at '+a.time:'')+': '+a.text}}):parseNotes(text);
 return note;
}
function summaryBullets(n){
 const bullets=[];
 (n.decisions||[]).forEach(d=>bullets.push('Decision: '+d));
 const topics=n.turns.filter(t=>t.text.length>70&&!/\b(will|needs help|waiting for approval)\b/i.test(t.text)).slice(0,4);
 topics.forEach(t=>bullets.push(t.speaker+': '+t.text));
 if(!bullets.length)n.turns.slice(0,5).forEach(t=>bullets.push(t.speaker+': '+t.text));
 return bullets.slice(0,8);
}
function summaryActionRows(n){
 return extractActions(n).map(a=>{const parsed=parseNotes(a.text)[0]||{};
  return {text:a.text,owner:a.owner||user(parsed.owner).name,due:parsed.due||'',speaker:a.speaker,time:a.time||''}});
}
function summaryText(n){
 const lines=[churchName,n.title,(n.date||'')+' | Attendees: '+((n.attendees||[]).join(', ')||'Not listed'),'','Summary'];
 summaryBullets(n).forEach(b=>lines.push('- '+b));
 lines.push('','Decisions');
 (extractDecisions(n).length?extractDecisions(n):['No decisions recorded.']).forEach(d=>lines.push('- '+d));
 lines.push('','Action items');
 summaryActionRows(n).forEach(a=>lines.push('- '+a.text+' Owner: '+a.owner+'. Due: '+a.due+'. Source: '+a.speaker+(a.time?' at '+a.time:'')+'.'));
 return lines.join('\n');
}
function summaryHtml(n){
 const rows=summaryActionRows(n);
 return `<article class="summary-doc" id="summaryDoc">
 <div class="summary-head"><img src="logo.svg" alt="${esc(churchName)} logo">
 <div><p class="eyebrow">Meeting summary</p><h2>${esc(n.title)}</h2>
 <p class="meta">${esc(churchName)} | ${esc(n.date||'Date not set')}</p>
 <p class="meta">Attendees: ${esc((n.attendees||[]).join(', ')||'Not listed')}</p></div></div>
 <h3>Summary</h3><ul>${summaryBullets(n).map(b=>`<li>${esc(b)}</li>`).join('')}</ul>
 <h3>Decisions</h3>${extractDecisions(n).length?`<ul>${extractDecisions(n).map(d=>`<li>${esc(d)}</li>`).join('')}</ul>`:'<p>No decisions recorded.</p>'}
 <h3>Action items</h3>${rows.length?`<table><thead><tr><th>Action item</th><th>Owner</th><th>Due</th><th>Source</th></tr></thead>
 <tbody>${rows.map(a=>`<tr><td>${esc(a.text)}</td><td>${esc(a.owner)}</td><td>${esc(a.due)}</td><td>${esc(a.speaker)}${a.time?' at '+esc(a.time):''}</td></tr>`).join('')}</tbody></table>`:'<p>No action items extracted.</p>'}
 </article>
 <div class="toolbar"><button class="btn" id="copySummaryBtn">Copy summary</button>
 <button class="btn" id="printSummaryBtn">Print summary</button>
 <button class="btn" data-action="sendSummary">Send to attendees</button>
 <button class="btn gold" id="downloadSummaryBtn">Download summary</button></div>
 <p id="summaryMsg" class="notice hidden"></p>`;
}
function uploadOutputHtml(){
 if(!lastUpload)return '';
 return `<section class="panel output-panel"><p class="eyebrow">Choose outputs</p>
 <h2>What should this upload become?</h2>
 <p class="lede">Choose one or both. Both come from the same upload, with no need to paste the notes again.</p>
 <form id="outputForm">
 <label class="checkrow"><input type="checkbox" name="summary" ${showSummary?'checked':''}> <span><strong>Create a summary</strong><br><span class="meta">Bullet summary plus action items as a clean branded document to distribute.</span></span></label>
 <label class="checkrow"><input type="checkbox" name="tasks" ${showTaskReview?'checked':''}> <span><strong>Add tasks to tracker</strong><br><span class="meta">Review suggested tasks linked to the source speaker and timestamp, then add all.</span></span></label>
 <div class="toolbar"><button class="btn primary">Generate selected outputs</button></div></form>
 ${showSummary?summaryHtml(lastUpload):''}
 ${showTaskReview?`<h2 style="margin-top:18px">Suggested tasks for the tracker</h2><div id="suggestionBox">${suggestionHtml()}</div>`:''}
 </section>`;
}
function downloadSummary(){
 if(!lastUpload)return;
 const doc='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>'+esc(lastUpload.title)+' Summary</title>'+
 '<style>body{font-family:Verdana,Geneva,Tahoma,sans-serif;color:#202833;max-width:820px;margin:32px auto;padding:0 24px;line-height:1.5}h1{font-family:Georgia,serif;color:#16283f;font-weight:normal}.brand{border-bottom:4px solid #b8893b;padding-bottom:14px;margin-bottom:20px}.meta{color:#68707c}table{width:100%;border-collapse:collapse}th,td{border-bottom:1px solid #d9d4c8;padding:8px;text-align:left;vertical-align:top}</style></head><body>'+
 '<div class="brand"><p class="meta">'+esc(churchName)+'</p><h1>'+esc(lastUpload.title)+'</h1><p class="meta">'+esc(lastUpload.date||'')+' | Attendees: '+esc((lastUpload.attendees||[]).join(', '))+'</p></div>'+
 '<h2>Summary</h2><ul>'+summaryBullets(lastUpload).map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul>'+
 '<h2>Decisions</h2><ul>'+extractDecisions(lastUpload).map(d=>'<li>'+esc(d)+'</li>').join('')+'</ul>'+
 '<h2>Action items</h2><table><thead><tr><th>Action item</th><th>Owner</th><th>Due</th><th>Source</th></tr></thead><tbody>'+
 summaryActionRows(lastUpload).map(a=>'<tr><td>'+esc(a.text)+'</td><td>'+esc(a.owner)+'</td><td>'+esc(a.due)+'</td><td>'+esc(a.speaker)+(a.time?' at '+esc(a.time):'')+'</td></tr>').join('')+
 '</tbody></table></body></html>';
 const slug=lastUpload.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'meeting';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([doc],{type:'text/html'}));
 a.download=slug+'-summary.html';a.click();URL.revokeObjectURL(a.href);
}
function render(){
 if(!pageAllowed(currentPage))currentPage='Dashboard';
 renderChrome();
 const pages={Dashboard:dashboard,Tasks:tasksPage,Projects:projectsPage,'Upload meeting notes':uploadMeetingPage,People:peoplePage,Sermons:sermonsPage,'Meeting Notes':notesPage,'Weekly Update':weeklyPage,Automations:automationsPage,Admin:adminPage,Calendar:calendarPage,Requests:requestsPage,'My expenses':myExpensesPage,Travel:travelPage,'Finances':financesPage,Reports:reportsPage,'Your team and data':tryPage};
 $('#app').innerHTML=(pages[currentPage]||dashboard)();
 bindPage();saveTest();
}
function bindPage(){
 bindDueInputs();bindFinance();bindClaims();bindReview();bindTravel();bindProfiles();bindRequests();bindAdmin();
 const cb=$('#customizeBtn');if(cb)cb.onclick=()=>$('#customizeBox').classList.toggle('hidden');
 document.querySelectorAll('.widgetToggle').forEach(x=>x.onchange=()=>{x.checked?hiddenWidgets.delete(x.value):hiddenWidgets.add(x.value);render()});
 const ts=$('#taskSearch');if(ts)ts.oninput=()=>{taskSearch=ts.value;const pos=ts.selectionStart;render();const n=$('#taskSearch');n.focus();n.setSelectionRange(pos,pos)};
 const tf=$('#taskFilter');if(tf)tf.onchange=()=>{taskFilter=tf.value;render()};
 document.querySelectorAll('[data-pick]').forEach(sel=>sel.onchange=()=>{
  const box=sel.parentElement.querySelector('.pick-new'),on=sel.value===ADD;
  box.classList.toggle('hidden',!on);box.disabled=!on;box.required=on;if(on)box.focus();
  if(sel.name==='owner'&&!on){const dep=sel.form.querySelector('[name="dept"]');if(dep){dep.value=user(sel.value).dept;dep.onchange()}}
 });
 const form=$('#taskForm');if(form)form.onsubmit=e=>{e.preventDefault();if(!can('Create tasks and projects'))return;const d=new FormData(form);
  if(['title','project','owner','dept','due','status','priority'].some(k=>!picked(d,k)))return;
  const dept=remember(departments,picked(d,'dept')),owner=ownerFrom(d,dept),project=picked(d,'project'),title=picked(d,'title');
  if(d.get('project')===ADD&&!projects.some(p=>p.name.toLowerCase()===project.toLowerCase()))projects.unshift({name:project,owner:owner.id,dept,due:picked(d,'due')});
  if(d.get('title')===ADD)remember(commonTasks,title);
  tasks.unshift({id:Date.now(),title,owner:owner.id,dept,due:picked(d,'due'),status:remember(statuses,picked(d,'status')),priority:remember(priorities,picked(d,'priority')),project,repeat:d.get('repeat')});onTaskCreated(tasks[0]);
  taskFormOpen=false;taskFilter='All';taskSearch='';flash='Task created for '+owner.name+'.'+(automationOn('Assignment confirmations')?' A confirmation is in the message log.':'');render();window.scrollTo(0,0)};
 const pf=$('#projectForm');if(pf)pf.onsubmit=e=>{e.preventDefault();const d=new FormData(pf);
  if(!String(d.get('name')).trim()||['owner','dept','due'].some(k=>!picked(d,k)))return;
  const dept=remember(departments,picked(d,'dept')),owner=ownerFrom(d,dept);
  projects.unshift({name:String(d.get('name')).trim(),owner:owner.id,dept,due:picked(d,'due')});
  projectFormOpen=false;flash='Project created for '+dept+'.';render();window.scrollTo(0,0)};
 const ai=$('#uploadMeetingForm');if(ai)ai.onsubmit=e=>{e.preventDefault();const d=new FormData(ai);
  uploadFromText(String(d.get('notes')||''),{title:String(d.get('title')||'Leadership Meeting').trim(),
   date:d.get('date'),attendees:String(d.get('attendees')||'').split(',').map(x=>x.trim()).filter(Boolean)});render()};
 const nfile=$('#notesFileInput');if(nfile)nfile.onchange=()=>{const f=nfile.files[0];if(!f)return;const reader=new FileReader();
  reader.onload=()=>{const box=$('#notesText');if(box)box.value=String(reader.result||'')};reader.readAsText(f)};
 const out=$('#outputForm');if(out)out.onsubmit=e=>{e.preventDefault();const d=new FormData(out);
  showSummary=!!d.get('summary');showTaskReview=!!d.get('tasks');render()};
 const copyS=$('#copySummaryBtn');if(copyS)copyS.onclick=async()=>{try{await navigator.clipboard.writeText(summaryText(lastUpload))}catch(e){}
  const m=$('#summaryMsg');if(m){m.textContent='Summary copied for distribution.';m.classList.remove('hidden')}};
 const printS=$('#printSummaryBtn');if(printS)printS.onclick=()=>{const w=window.open('','_blank');
  if(w){w.document.write('<title>'+esc(lastUpload.title)+' Summary</title><pre style="font-family:Verdana,sans-serif;white-space:pre-wrap;line-height:1.5">'+esc(summaryText(lastUpload))+'</pre>');w.document.close();w.focus();w.print()}};
 const dlS=$('#downloadSummaryBtn');if(dlS)dlS.onclick=downloadSummary;
 const ss=$('#sermonSearch');if(ss)ss.oninput=()=>{sermonSearch=ss.value;$('#sermonList').innerHTML=sermonList(ss.value)};
 const sermonFile=$('#sermonFileInput');if(sermonFile)sermonFile.onchange=()=>{const f=sermonFile.files[0];if(!f)return;const reader=new FileReader();
  reader.onload=()=>{const box=$('#sermonNotesText');if(box)box.value=String(reader.result||'')};reader.readAsText(f)};
 const sermonForm=$('#sermonNotesForm');if(sermonForm)sermonForm.onsubmit=e=>{e.preventDefault();const d=new FormData(sermonForm);
  const sermon=parseSermonNotes(String(d.get('notes')||''),{title:String(d.get('title')||'').trim(),series:String(d.get('series')||'').trim(),
   date:d.get('date'),scripture:String(d.get('scripture')||'').trim(),speaker:String(d.get('speaker')||'').trim()});
  sermons.unshift(sermon);selectedSermonId=sermon.id;showSermonSummary=false;saveTest();render()};
 const selectedSermon=sermons.find(x=>x.id===selectedSermonId);
 const sermonMsg=text=>{const m=$('#sermonDocMsg');if(m){m.textContent=text;m.classList.remove('hidden')}};
 const copySermon=$('#copySermonBtn');if(copySermon&&selectedSermon)copySermon.onclick=async()=>{try{await navigator.clipboard.writeText(sermonNotesText(selectedSermon,false))}catch(e){}sermonMsg('Sermon notes copied for distribution.')};
 const printSermon=$('#printSermonBtn');if(printSermon&&selectedSermon)printSermon.onclick=()=>{const w=window.open('','_blank');
  if(w){w.document.write('<title>'+esc(selectedSermon.title)+' Sermon Notes</title><pre style="font-family:Verdana,sans-serif;white-space:pre-wrap;line-height:1.55">'+esc(sermonNotesText(selectedSermon,false))+'</pre>');w.document.close();w.focus();w.print()}};
 const downloadSermon=$('#downloadSermonBtn');if(downloadSermon&&selectedSermon)downloadSermon.onclick=()=>downloadSermonNotes(selectedSermon,false);
 const copySermonSummary=$('#copySermonSummaryBtn');if(copySermonSummary&&selectedSermon)copySermonSummary.onclick=async()=>{try{await navigator.clipboard.writeText(sermonNotesText(selectedSermon,true))}catch(e){}sermonMsg('Summary bullets copied for distribution.')};
 const printSermonSummary=$('#printSermonSummaryBtn');if(printSermonSummary&&selectedSermon)printSermonSummary.onclick=()=>{const w=window.open('','_blank');
  if(w){w.document.write('<title>'+esc(selectedSermon.title)+' Summary</title><pre style="font-family:Verdana,sans-serif;white-space:pre-wrap;line-height:1.55">'+esc(sermonNotesText(selectedSermon,true))+'</pre>');w.document.close();w.focus();w.print()}};
 const downloadSermonSummary=$('#downloadSermonSummaryBtn');if(downloadSermonSummary&&selectedSermon)downloadSermonSummary.onclick=()=>downloadSermonNotes(selectedSermon,true);
 const ns=$('#noteSearch');if(ns)ns.oninput=()=>{noteSearch=ns.value;$('#noteList').innerHTML=noteList(ns.value)};
 const tsearch=$('#transcriptSearch');if(tsearch)tsearch.oninput=()=>{transcriptSearch=tsearch.value;const pos=tsearch.selectionStart;render();const n=$('#transcriptSearch');if(n){n.focus();n.setSelectionRange(pos,pos)}};
 const tform=$('#transcriptForm');if(tform)tform.onsubmit=e=>{e.preventDefault();const d=new FormData(tform);
  const turns=parseTranscript(String(d.get('transcript')||''));
  if(!turns.length){const m=$('#transcriptMsg');m.textContent='Paste a transcript with at least one speaker turn.';m.classList.remove('hidden');return}
  const attendees=String(d.get('attendees')||'').split(',').map(x=>x.trim()).filter(Boolean);
  const note=normalizeNote({id:'transcript-'+Date.now(),title:String(d.get('title')).trim(),date:d.get('date'),dept:d.get('dept'),
   attendees:attendees.length?attendees:[...new Set(turns.map(t=>t.speaker))],turns,decisions:[],actions:[],custom:true});
  note.decisions=extractDecisions(note);note.actions=extractActions(note);
  notes.unshift(note);selectedNoteId=note.id;transcriptSearch='';saveTest();render()};
 const ex=$('#exportBtn')||$('#exportBtn2');if(ex)ex.onclick=exportCsv;
 const addRow=$('#addPersonRow');if(addRow)addRow.onclick=()=>{$('#peopleRows').insertAdjacentHTML('beforeend',personRowHtml())};
 const setup=$('#trySetupForm');if(setup)setup.onsubmit=e=>{e.preventDefault();
  if(!confirm('Replace the sample church with your team? What you add clears when you close this window.'))return;
  const d=new FormData(setup);
  const depts=String(d.get('departments')).split(/\n+/).map(x=>x.trim()).filter(Boolean);
  const names=d.getAll('pname'),titles=d.getAll('ptitle'),pdepts=d.getAll('pdept'),roles=d.getAll('prole');
  const people=names.map((name,i)=>({name:String(name).trim(),title:String(titles[i]||'').trim(),dept:String(pdepts[i]||'').trim(),role:roles[i]})).filter(x=>x.name)
   .map((x,i)=>({id:i+1,name:x.name,title:x.title||x.role,dept:x.dept||depts[0]||'Administration',role:x.role,email:'',phone:''}));
  if(!people.length){const m=$('#tryMsg');m.textContent='Add at least one person to get started.';m.classList.remove('hidden');return}
  applyWorkspace({churchName:String(d.get('church')).trim(),departments:depts.length?depts:departments,users:people,tasks:[],projects:[],sermons:[],notes:[],meetings:[]},'test');
  currentView='Admin';currentPage='Your team and data';saveTest();render()};
 const expSetup=$('#exportSetupBtn');if(expSetup)expSetup.onclick=exportSetup;
 const imp=$('#importSetupInput');if(imp)imp.onchange=()=>{if(imp.files[0])importSetup(imp.files[0])};
 const copy=$('#copyWeekly');if(copy)copy.onclick=async()=>{const text=document.querySelector('main').innerText;try{await navigator.clipboard.writeText(text)}catch(e){}const m=$('#weeklyMsg');m.textContent='Weekly update copied for review.';m.classList.remove('hidden')};
}
function exportCsv(){
 const rows=[['Title','Owner','Department','Due','Status','Priority','Project'],...scopedTasks().map(t=>[t.title,user(t.owner).name,t.dept,t.due,t.status,t.priority,t.project])];
 const csv=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csvText(rows)],{type:'text/csv'}));a.download='grace-community-church-tasks.csv';a.click();URL.revokeObjectURL(a.href);
}
function openProfile(id){
 const u=user(id),mine=tasks.filter(t=>t.owner===u.id&&t.status!=='Complete');
 $('#modalRoot').innerHTML=`<div class="modal-back"><section class="modal" role="dialog" aria-modal="true">
 <div class="person"><span class="avatar large" tabindex="0" data-tip="${esc(u.name)}, ${esc(u.title)}">${initials(u.name)}</span><span><h2 style="font-family:Georgia,serif;color:var(--navy);margin:0">${esc(u.name)}</h2><span class="meta">${esc(u.title)} | ${esc(u.dept)} | ${esc(u.role)}</span></span></div>
 <p>Email: <a href="mailto:${esc(u.email)}">${esc(u.email)}</a><br>Phone: <a href="tel:${esc(u.phone.replace(/[^0-9]/g,''))}">${esc(u.phone)}</a></p>
 ${can('Edit people')?`<form id="personForm" class="formgrid"><div class="field"><label for="p-title">Title</label><input id="p-title" name="title" value="${esc(u.title)}" required></div><div class="field"><label for="p-dept">Department</label><select id="p-dept" name="dept">${[...new Set([...departments,u.dept])].map(d=>`<option ${d===u.dept?'selected':''}>${esc(d)}</option>`).join('')}</select></div><div class="field"><button class="btn">Save changes</button></div></form>`:''}
 <h3>Open tasks</h3>${mine.length?`<ul>${mine.map(t=>`<li>${esc(t.title)} <span class="meta">due ${esc(t.due)}, ${esc(t.status)}</span></li>`).join('')}</ul>`:'<p>No open tasks.</p>'}
 <h3>Book a meeting</h3><form id="meetingForm" class="formgrid"><div class="field"><label>Date and time</label><input type="datetime-local" name="when" required value="2027-01-12T10:00"></div>
 <div class="field"><label>Topic</label><input name="topic" required placeholder="Weekly check-in"></div>
 <div class="field"><button class="btn primary">Book meeting</button></div><div class="field"><button class="btn" type="button" data-action="closeModal">Close</button></div></form>
 <p id="meetingMsg" class="notice hidden"></p></section></div>`;
 const pform=$('#personForm');if(pform)pform.onsubmit=e=>{e.preventDefault();const d=new FormData(pform);u.title=String(d.get('title')).trim()||u.title;u.dept=d.get('dept');record('Updated '+u.name+': '+u.title+', '+u.dept);render();openProfile(u.id)};
 $('#meetingForm').onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);meetings.unshift({with:u.id,when:d.get('when').replace('T',' '),topic:d.get('topic')});const m=$('#meetingMsg');m.textContent='Meeting booked with '+u.name+'. It is on the calendar.';m.classList.remove('hidden')};
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return;const a=el.dataset.action;
 if(a==='exitDemo'){e.preventDefault();parent.postMessage('exit-demo','*');return}
 if(opsAction(a,el))return;
 if((a==='newTask'||a==='newProject')&&!can('Create tasks and projects'))return;
 if(a==='page'||a==='view'||a==='stat'){taskFormOpen=projectFormOpen=false;financeForm='';showPublicForm=false;assignRequest=null}
 if(a==='view'){currentView=el.dataset.view;if(!pageAllowed(currentPage))currentPage='Dashboard';financeForm='';showPublicForm=false;assignRequest=null;render()}
 if(a==='newTask'||a==='newProject'){taskFormOpen=a==='newTask';projectFormOpen=a==='newProject';currentPage=taskFormOpen?'Tasks':'Projects';render();if(innerWidth<=900)$('#app').scrollIntoView();else window.scrollTo(0,0);const f=document.querySelector('#app form select, #app form input');if(f)f.focus({preventScroll:true});return}
 if(a==='closeForms'){taskFormOpen=projectFormOpen=false;render();return}
 if(a==='page'){currentPage=el.dataset.page;render();window.scrollTo(0,0)}
 if(a==='stat'){taskFilter=el.dataset.filter;currentPage='Tasks';render()}
 if(a==='profile')openProfile(el.dataset.id);
 if(a==='taskDetail')openTaskDetail(el.dataset.id);
 if(a==='closeModal')$('#modalRoot').innerHTML='';
 if(a==='openSermon'){selectedSermonId=el.dataset.id;showSermonSummary=false;currentPage='Sermons';render()}
 if(a==='sermonSummary'){selectedSermonId=el.dataset.id;showSermonSummary=true;currentPage='Sermons';render()}
 if(a==='backSermons'){selectedSermonId=null;showSermonSummary=false;render()}
 if(a==='openNote'){selectedNoteId=el.dataset.id;transcriptSearch='';render()}
 if(a==='backNotes'){selectedNoteId=null;transcriptSearch='';render()}
 if(a==='uploadFromTranscript'){const n=notes.find(x=>x.id===el.dataset.id);if(n){lastUpload=n;showSummary=false;showTaskReview=false;
  suggestions=extractActions(n).map(a=>{const parsed=parseNotes(a.text)[0]||{};return {...parsed,source:a.speaker+(a.time?' at '+a.time:'')+': '+a.text}});
  currentPage='Upload meeting notes';render()}}
 if(a==='addSuggestion'){const s=suggestions.splice(Number(el.dataset.index),1)[0];tasks.unshift({id:Date.now(),...s});onTaskCreated(tasks[0]);render()}
 if(a==='dismissSuggestion'){suggestions.splice(Number(el.dataset.index),1);render()}
 if(a==='addAllSuggestions'){suggestions.forEach(s=>{tasks.unshift({id:Date.now()+Math.random(),...s});onTaskCreated(tasks[0])});suggestions=[];currentPage='Tasks';taskFilter='All';render()}
 if(a==='automation'){const i=Number(el.dataset.index);automations[i].on=!automations[i].on;record('Turned '+(automations[i].on?'on ':'off ')+automations[i].name);render()}
 if(a==='backToSample'||a==='resetTest'){if(confirm(a==='resetTest'?'Start over? This clears your team, tasks, and notes.':'Go back to Grace Community Church? This clears your team, tasks, and notes.')){applyWorkspace(JSON.parse(JSON.stringify(sampleSnapshot)),'sample');currentPage=a==='resetTest'?'Your team and data':'Dashboard';render();window.scrollTo(0,0)}}
 if(a==='permission'){const cap=el.dataset.cap,role=el.dataset.role;if(cap==='Manage roles and permissions'&&role==='Admin'){flash='Admin always keeps this one, so no one gets locked out.';render();window.scrollTo(0,0);return}permissions[cap][role]=permissions[cap][role]?0:1;record((permissions[cap][role]?'Allowed ':'Blocked ')+role+': '+cap);render()}
});
try{[TEST_KEY,NOTES_KEY,SERMONS_KEY,TASKS_KEY].forEach(k=>localStorage.removeItem(k))}catch(e){}
render();
if(window.parent!==window)$('#exitDemo').hidden=false;
