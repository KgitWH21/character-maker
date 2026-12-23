/* Fiction-writing death prompts. Lists are authoring choices, not medical or legal findings. */
(function(root){
'use strict';
const UNKNOWN='Unknown / not established',NONE='None',SKIP='Skip for now',GROUP='Cause of Death';
const whoOptions=['This character','Father','Mother','Spouse/Partner','Sibling','Child','Mentor/Friend','Other',UNKNOWN];
const manners=['Natural','Accident','Homicide','Suicide','Undetermined / Mysterious','Wacky / Wild',UNKNOWN];
const timings=['Sudden','Drawn-out',SKIP,UNKNOWN];
const aftermaths=[
 'Family refuses to talk about it',
 'Left unpaid debt',
 'Someone still blames themselves',
 'Became a dark family joke',
 'Nobody believes the official story',
 'Sparked an estate fight',
 'Pushed the character onto a new path',
 'A sealed letter turned up years later',
 'The house still has their unfinished work',
 'Someone kept a promise they never heard',
 'A holiday now feels like a warning',
 'The official notice used the wrong name',
 'Friends split over who was there at the end',
 'A rival used the death to take their place',
 'The character inherited a secret along with the grief',
 'People keep asking the character to tell the story',
 'A photograph from that day is missing',
 'The town renamed a street and then quietly changed it back',
 'Someone still sets a place at the table',
 SKIP,UNKNOWN
];
const groups={
 Natural:[
  ['Cardiac',[
   'Massive heart attack during an ordinary morning',
   'Sudden cardiac arrest with no earlier warning',
   'Heart failure after years of quiet decline',
   'Ruptured aortic aneurysm',
   'Fatal arrhythmia during sleep',
   'Cardiomyopathy that finally gave out',
   'Heart attack mistaken for indigestion until it was too late',
   'Complications after a bypass that never fully took'
  ]],
  ['Neurological / stroke',[
   'Massive stroke that ended speech and movement at once',
   'Brain aneurysm that burst without warning',
   'Fatal seizure after a long-managed epilepsy',
   'Rapidly progressing ALS',
   'Advanced dementia followed by a final infection',
   'Brain hemorrhage after a fall that first looked minor',
   'Locked-in decline after a second stroke',
   'Encephalitis that moved faster than treatment'
  ]],
  ['Respiratory',[
   'Respiratory failure from advanced COPD',
   'Asthma attack that did not respond in time',
   'Pneumonia after a long hospital stay',
   'Pulmonary embolism',
   'Choking on food when help arrived too late',
   'Sleep apnea complications during a night nobody checked',
   'Lung collapse after a chronic illness',
   'Smoke inhalation from a house fire they did not start'
  ]],
  ['Specific cancers',[
   'Pancreatic cancer found too late',
   'Lung cancer after a lifetime of exposure',
   'Breast cancer that returned after remission',
   'Colon cancer discovered during an unrelated exam',
   'Leukemia that stopped responding to treatment',
   'Brain tumor that changed their personality first',
   'Liver cancer after years of quiet damage',
   'Ovarian cancer diagnosed in a late stage',
   'Prostate cancer that spread before anyone named it',
   'Melanoma that looked like an ordinary mole'
  ]],
  ['Organ / metabolic',[
   'Kidney failure after years of dialysis',
   'Liver failure',
   'Diabetic crisis nobody recognized in time',
   'Complications of untreated hypertension',
   'Internal bleeding from a ruptured ulcer',
   'Pancreatitis that turned catastrophic',
   'Electrolyte collapse after a long illness',
   'Organ failure after a transplant that never settled'
  ]],
  ['Infectious',[
   'Sepsis from a wound that looked small',
   'Influenza that became pneumonia',
   'Tuberculosis in a place that thought it was gone',
   'Malaria contracted far from home',
   'Meningitis that moved overnight',
   'HIV-related illness after years of management',
   'Hospital infection after routine surgery',
   'Fever of unknown origin that never broke'
  ]],
  ['Rare / sudden',[
   'Sudden unexplained death in sleep',
   'Fatal allergic reaction to a familiar food',
   'Undiagnosed congenital heart defect',
   'Ruptured ectopic pregnancy',
   'Amniotic fluid embolism during childbirth',
   'Fatal heat stroke during ordinary work',
   'Sudden infant death in the family history they never discussed',
   'A rare clotting disorder that announced itself once'
  ]],
  ['Medical complications',[
   'Complications after routine surgery',
   'Anesthesia reaction during a planned procedure',
   'Blood clot after a long recovery in bed',
   'Medication interaction nobody caught',
   'Infection after a dental procedure',
   'Bleeding that would not stop after a minor operation',
   'Delayed diagnosis that turned a treatable illness fatal',
   'Hospice at the end of a named illness'
  ]]
 ],
 Accident:[
  ['Workplace / industrial',[
   'Crushed by machinery on a shift they almost skipped',
   'Fall from scaffolding at a job site',
   'Electrocution during a repair',
   'Trench collapse',
   'Chemical exposure at a plant',
   'Caught in farm equipment',
   'Warehouse rack collapse',
   'Explosion during routine maintenance',
   'Struck by a falling load',
   'Confined-space accident nobody radioed in time'
  ]],
  ['Home / domestic',[
   'Fall down the stairs at home',
   'House fire started by a forgotten stove',
   'Carbon monoxide from a faulty heater',
   'Drowned in a bathtub',
   'Electrocuted by a household appliance',
   'Fell from a ladder while changing a bulb',
   'Crushed by a falling television or cabinet',
   'Gas leak during the night',
   'Slipped in the shower and never got up',
   'Burned while cooking alone'
  ]],
  ['Weather / nature',[
   'Lightning strike in an open field',
   'Flash flood on a familiar road',
   'Hypothermia after getting lost',
   'Heatstroke during a hike',
   'Caught in a landslide',
   'Swept out by a rip current',
   'Tree fall during a storm',
   'Avalanche on a route they knew well',
   'Tornado that hit the one room they sheltered in',
   'Bitten by a venomous animal far from help'
  ]],
  ['Vehicle / transit',[
   'Single-car crash on a wet road',
   'Motorcycle crash without a helmet',
   'Pedestrian struck in a crosswalk',
   'Bicycle crash with a turning vehicle',
   'Train platform fall',
   'Boating accident on calm water',
   'Plane crash with few survivors',
   'Bus crash on a mountain road',
   'Farm tractor rollover',
   'Hit while changing a tire on the shoulder'
  ]],
  ['Recreational',[
   'Climbing fall after a hold gave way',
   'Ski collision on a crowded slope',
   'Diving accident in shallow water',
   'Skydiving gear failure',
   'Hunting accident in the woods',
   'Gym equipment failure',
   'Drowning during a holiday swim',
   'ATV rollover on a trail',
   'Horse-riding fall',
   'Amateur race crash'
  ]],
  ['Medical / medication mix-up',[
   'Wrong medication dispensed at the pharmacy',
   'Dose mix-up at home',
   'Allergic reaction to a newly prescribed drug',
   'Insulin mix-up',
   'Anesthesia error during a minor procedure',
   'Missed interaction between two ordinary prescriptions',
   'Over-the-counter medicine taken with a hidden condition',
   'Hospital chart mix-up that reached the wrong patient'
  ]]
 ],
 Homicide:[
  ['Robbery gone wrong',[
   'Killed during a street robbery',
   'Shot during a store hold-up',
   'Stabbed when a mugging turned violent',
   'Killed after refusing to hand over a bag',
   'Home invasion that turned fatal',
   'Carjacking that ended in a struggle',
   'Killed as a witness to someone else’s robbery',
   'Died protecting a coworker during a theft'
  ]],
  ['Personal / domestic dispute',[
   'Killed by a partner during a fight',
   'Killed by a former partner who would not leave',
   'Family argument that turned fatal',
   'Killed after years of threats the neighbors heard',
   'Murder-suicide in the household',
   'Killed while trying to leave',
   'Killed by a relative over an inheritance already promised',
   'Killed in a custody fight that should have stayed in court'
  ]],
  ['Workplace / organized crime',[
   'Killed for refusing a payoff',
   'Executed as a warning to others',
   'Killed after talking to investigators',
   'Caught in a gang dispute at work',
   'Killed over a stolen shipment',
   'Silenced after seeing the books',
   'Killed in a labor dispute that turned organized',
   'Died in a hit ordered from outside the workplace'
  ]],
  ['Mistaken identity',[
   'Killed in place of the intended target',
   'Shot because they matched a description',
   'Killed after being mistaken for a rival',
   'Died wearing someone else’s coat',
   'Killed at the wrong door',
   'Killed because a name was shared with someone else',
   'Caught in a revenge meant for a sibling',
   'Killed after answering a call meant for another person'
  ]],
  ['Hit-and-run',[
   'Struck by a driver who never stopped',
   'Hit while walking home and left in the road',
   'Killed on a bicycle by a fleeing car',
   'Struck in a parking lot after closing',
   'Hit at a crossing with no working light',
   'Killed by a vehicle that was later found abandoned',
   'Struck during a street race',
   'Hit while helping someone else out of the road'
  ]],
  ['Poisoning',[
   'Poisoned over a long period at home',
   'Poisoned at a shared meal',
   'Killed by a tainted drink',
   'Poisoned by someone who had access to the kitchen',
   'Died after a gift of food or medicine',
   'Poisoned in a workplace break room',
   'Killed by a substance slipped into daily medication',
   'Poisoned in a way that first looked like illness'
  ]],
  ['Unsolved cold case',[
   'Killed years ago; the file is still open',
   'Found after a disappearance nobody could explain',
   'Murder with no named suspect',
   'Killed; the only witness later recanted',
   'Died; evidence was lost or never logged',
   'Killed; the case was closed too quickly',
   'Murder the town still argues about',
   'Killed; a later confession did not match the scene'
  ]]
 ],
 Suicide:[
  ['Sudden / unexpected',[
   'Died by suicide with little warning to the people around them',
   'Died by suicide on an ordinary day that later felt staged by memory',
   'Died by suicide after a single conversation nobody understood at the time',
   'Died by suicide; the people closest to them learned from a stranger',
   'Died by suicide during a trip that was supposed to be a break',
   'Died by suicide; the last message was ordinary'
  ]],
  ['Long struggle',[
   'Died by suicide after a long private struggle',
   'Died by suicide after years of treatment that helped and then did not',
   'Died by suicide after a relapse the family thought had passed',
   'Died by suicide after chronic pain they rarely named',
   'Died by suicide after a loss they never finished grieving',
   'Died by suicide; friends later compared notes and saw a pattern'
  ]],
  ['Staged as accident',[
   'Died by suicide that was first recorded as an accident',
   'Died in a crash the family still questions',
   'Died in a fall that may have been chosen',
   'Died by drowning that officials called accidental',
   'Died by overdose the report left unresolved',
   'Died in a fire whose cause never settled'
  ]],
  ['Disputed or unspoken',[
   'Suspected suicide the family still will not name',
   'Confirmed suicide with a note that answered nothing',
   'Suspected suicide; the note was later called a forgery',
   'Died; some relatives say suicide and others refuse the word',
   'Died by suicide; the official wording stayed vague',
   'Died; a later letter changed how everyone read the last week'
  ]],
  ['After a public or private crisis',[
   'Died by suicide after a public disgrace',
   'Died by suicide after losing work they had built a life around',
   'Died by suicide after a relationship ended',
   'Died by suicide after a legal case closed against them',
   'Died by suicide after returning from a conflict',
   'Died by suicide after a diagnosis they kept to themselves'
  ]]
 ],
 'Undetermined / Mysterious':[
  ['Vanished / presumed dead',[
   'Vanished; later declared dead with no body',
   'Disappeared on a short trip and never arrived',
   'Walked out after an argument and was never seen again',
   'Lost at sea; only a life jacket washed ashore',
   'Missing after a disaster; remains never identified',
   'Declared dead after years of silence',
   'Vanished from a locked room story nobody agrees on',
   'Left a note that said goodbye without saying how'
  ]],
  ['Suspicious fall / drowning',[
   'Fell from a height; accident and foul play both fit',
   'Found drowned; the water and the injuries do not agree',
   'Fell down stairs; someone else was in the house',
   'Drowned in a pool they used every week',
   'Fell from a balcony with no clear witness',
   'Found in water far from where they were last seen',
   'Died in a fall; the railing had been recently repaired',
   'Drowned; personal items were found dry on the bank'
  ]],
  ['Inconclusive toxicology',[
   'Died; toxicology could not name a cause',
   'Overdose; intent could not be established',
   'Found with medication levels that did not match the prescription',
   'Died; samples were lost before a second test',
   'Poisoning suspected; results stayed inconclusive',
   'Died after a night out; the report lists mixed substances only',
   'Died; a rare compound was mentioned and then withdrawn',
   'Died; the lab and the clinician never agreed'
  ]],
  ['Disputed ruling',[
   'Official cause contradicts every eyewitness',
   'Ruled natural; the family hired a second examiner',
   'Ruled accident; investigators later reopened the file',
   'Ruled suicide; relatives insist it was not',
   'Ruled homicide; no one was charged',
   'Two agencies issued different manners of death',
   'The certificate was amended years later',
   'The inquest ended without a manner of death'
  ]],
  ['Unclear scene',[
   'Found dead at home with the door locked from inside',
   'Died in custody under unclear circumstances',
   'Died in a fire; the origin was never settled',
   'Found after a party; nobody agrees who saw them last',
   'Died; the scene had been cleaned before police arrived',
   'Died; a clock, a phone, and a neighbor’s account disagree',
   'Found in a vehicle with the engine still running',
   'Died; the only camera on the street was down that night'
  ]]
 ],
 'Wacky / Wild':[
  ['Freak everyday objects',[
   'Crushed by a vending machine they were rocking for a stuck snack',
   'Killed by a falling air conditioner while arguing with the landlord',
   'Died after a champagne cork struck at the wrong angle',
   'Impaled by a falling icicle outside their own door',
   'Killed when a self-closing gate slammed with them in it',
   'Died after a recliner collapsed in a way the manual never mentioned',
   'Struck by a runaway shopping cart on a hill',
   'Killed by a ceiling fan that came down during a heat wave',
   'Died after slipping on a banana peel in a story nobody believes',
   'Killed by a trophy they were lifting for a photo'
  ]],
  ['Absurd bets / dares',[
   'Died trying to win a bar bet about how long they could hold their breath',
   'Killed attempting a rooftop shortcut on a dare',
   'Died after swallowing something they were dared to swallow',
   'Killed racing a shopping cart down a parking garage',
   'Died trying to prove a ghost story by spending the night in the wrong place',
   'Killed attempting to jump a gap everyone else refused',
   'Died after a chili-pepper challenge went medically wrong',
   'Killed filming a stunt for an audience of three',
   'Died trying to lift something they had lifted as a teenager',
   'Killed on a dare to stand too close to a moving train for a photo'
  ]],
  ['Bizarre animal encounters',[
   'Killed by a startled cow in a field they cut through',
   'Died after a goose attack on a morning walk',
   'Killed by a falling fish dropped by a bird',
   'Died from a jellyfish sting in water everyone called safe',
   'Killed by a deer that came through the windshield',
   'Died after a pet snake escaped and the panic caused a fall',
   'Killed by a swarm after disturbing a nest by accident',
   'Died when a horse they were posing with bolted',
   'Killed by a raccoon they tried to shoo off a porch',
   'Died after a bird strike while cycling'
  ]],
  ['Ironic occupational deaths',[
   'Safety inspector killed by the hazard they had just cited',
   'Lifeguard drowned during an off-duty swim',
   'Driving instructor killed in a crash during a lesson',
   'Food critic died from an allergic reaction to a dish they praised',
   'Fire marshal died in a kitchen fire at home',
   'Locksmith locked out, then injured trying to get back in',
   'Weather presenter struck by lightning after the broadcast',
   'Dentist choked on a mint after clinic hours',
   'Crossing guard struck in the crossing they had worked for years',
   'Exterminator died from a chemical they stored at home'
  ]],
  ['Darwin-Award-style mishaps',[
   'Died looking down a barrel to see if it was loaded',
   'Killed trying to dry clothes in a microwave',
   'Died after using a metal pole to check a power line',
   'Killed lighting a barbecue with a fuel they should not have used',
   'Died after climbing into an industrial mixer “just to look”',
   'Killed trying to stop a rolling boulder with their body',
   'Died after tying a rope to a vehicle for a homemade thrill',
   'Killed while posing on a statue that was never meant to be climbed',
   'Died after mixing cleaning products in a closed bathroom',
   'Killed trying to retrieve a phone from a storm drain during a flood'
  ]],
  ['Ironic twists',[
   'Survived the war, then died slipping on the front step',
   'Died on the way to collect an award for long service',
   'Killed by the birthday gift they had asked for',
   'Died the day after telling everyone they had never felt better',
   'Killed by a falling sign that advertised safety',
   'Died in the waiting room after being told the tests were clear',
   'Killed by a champagne toast at their own retirement',
   'Died returning a library book that was already overdue',
   'Killed by a selfie stick on a scenic overlook',
   'Died because the shortcut they always took was closed, and the detour was not'
  ]]
 ]
};
const causeIndex=[];
for(const [manner,sections] of Object.entries(groups))for(const [group,names] of sections)for(const name of names)causeIndex.push({manner,group,name});
const allCauses=causeIndex.map(c=>c.name);
function parentDeathOptions(original){return Array.isArray(original?.parent_status_deceased)?[...original.parent_status_deceased]:[];}
function definitions(){
 const add=(key,label,pool)=> ({id:'death.'+key,label,group:GROUP,kind:'death',quick:false,pool});
 return [
  add('who','Who died?',whoOptions),
  add('whoOther','Who else died?',null),
  add('manner','Manner of death',manners),
  add('cause','Cause of death',[UNKNOWN,...allCauses]),
  add('timing','Timing',[...timings]),
  add('aftermath','Aftermath',[...aftermaths])
 ];
}
const read=(s,id)=>s.values[id]?.value||'';
const slot=(s,id)=>s.values[id]||(s.values[id]={value:'',focused:true,locked:false,kept:false,keptValue:''});
const choose=(pool,random=Math.random)=>pool[Math.min(pool.length-1,Math.floor(random()*pool.length))];
function causesFor(manner){return manner&&groups[manner]?causeIndex.filter(c=>c.manner===manner):causeIndex;}
function filterCauses(manner,query=''){
 const q=String(query||'').trim().toLowerCase();
 const list=causesFor(manner).filter(c=>!q||c.name.toLowerCase().includes(q)||c.group.toLowerCase().includes(q)||c.manner.toLowerCase().includes(q));
 const out=[];
 for(const item of list){let bucket=out.find(g=>g.group===item.group&&g.manner===item.manner);if(!bucket){bucket={manner:item.manner,group:item.group,causes:[]};out.push(bucket);}bucket.causes.push(item.name);}
 return out;
}
function causeMeta(name){return causeIndex.find(c=>c.name===name)||null;}
function poolFor(f,s){
 if(f.id==='death.cause'){const manner=read(s,'death.manner');return [UNKNOWN,...causesFor(manner).map(c=>c.name)];}
 return f.pool;
}
function generate(f,s,random=Math.random){
 if(f.id==='death.who')return choose(whoOptions.filter(v=>v!==UNKNOWN),random);
 if(f.id==='death.whoOther')return read(s,'death.who')==='Other'?choose(['A neighbor','A landlord','A former teacher','Someone they worked beside','A person they only knew by nickname'],random):NONE;
 if(f.id==='death.manner')return choose(manners.filter(v=>v!==UNKNOWN),random);
 if(f.id==='death.cause'){const manner=read(s,'death.manner');const pool=causesFor(manner===UNKNOWN||!manner?choose(manners.filter(v=>v!==UNKNOWN),random):manner);return choose(pool,random).name;}
 if(f.id==='death.timing')return choose(['Sudden','Drawn-out'],random);
 if(f.id==='death.aftermath')return choose(aftermaths.filter(v=>v!==SKIP&&v!==UNKNOWN),random);
 return UNKNOWN;
}
function roll(f,s,random=Math.random){if(!slot(s,f.id).locked)slot(s,f.id).value=generate(f,s,random);}
function reconcile(s,changed){
 if(!String(changed||'').startsWith('death.')&&changed!=='all')return;
 if(changed==='death.manner'||changed==='all'){
  const manner=read(s,'death.manner'),cause=read(s,'death.cause'),meta=causeMeta(cause);
  if(!slot(s,'death.cause').locked&&cause&&cause!==UNKNOWN&&meta&&manner&&manner!==UNKNOWN&&meta.manner!==manner)roll(definitions().find(f=>f.id==='death.cause'),s);
 }
 if(changed==='death.who'||changed==='all'){
  if(read(s,'death.who')!=='Other'&&!slot(s,'death.whoOther').locked)slot(s,'death.whoOther').value=NONE;
  if(read(s,'death.who')==='Other'&&[NONE,'',UNKNOWN].includes(read(s,'death.whoOther'))&&!slot(s,'death.whoOther').locked)slot(s,'death.whoOther').value=UNKNOWN;
 }
}
function edit(f,s,value){
 const text=String(value??'').slice(0,20000);
 if(f.id==='death.who'&&text&&!whoOptions.includes(text)&&text!==UNKNOWN){slot(s,f.id).value=text;return;}
 slot(s,f.id).value=text;
 reconcile(s,f.id);
}
function migrate(s){
 for(const f of definitions())if(!s.values[f.id])slot(s,f.id).value=f.id==='death.whoOther'?NONE:UNKNOWN;
 if(!s.values['death.whoOther'].value)s.values['death.whoOther'].value=read(s,'death.who')==='Other'?UNKNOWN:NONE;
 return s;
}
function warnings(s){
 const out=[],manner=read(s,'death.manner'),cause=read(s,'death.cause'),meta=causeMeta(cause);
 if(meta&&manner&&manner!==UNKNOWN&&meta.manner!==manner)out.push('Cause of death belongs to a different manner. Review the locked or custom details.');
 if(read(s,'death.who')==='Other'&&[NONE,'',UNKNOWN].includes(read(s,'death.whoOther')))out.push('Who died is Other. Name the person, or leave it unknown on purpose.');
 if(read(s,'death.who')==='This character')out.push('This character is marked as the person who died. Keep that only if it belongs in the story.');
 return out;
}
function whoLabel(draft){return draft.who==='Other'?(draft.whoOther&&![NONE,UNKNOWN].includes(draft.whoOther)?draft.whoOther:'Someone else'):(draft.who||UNKNOWN);}
function summaryText(draft){
 const lines=['Cause of Death','Who died: '+whoLabel(draft),'Manner of death: '+(draft.manner||UNKNOWN),'Cause of death: '+(draft.cause||UNKNOWN)];
 if(draft.timing&&draft.timing!==SKIP)lines.push('Timing: '+draft.timing);
 if(draft.aftermath&&draft.aftermath!==SKIP)lines.push('Aftermath: '+draft.aftermath);
 return lines.join('\n');
}
function draftFromState(s){return {who:read(s,'death.who')||UNKNOWN,whoOther:read(s,'death.whoOther')||NONE,manner:read(s,'death.manner')||UNKNOWN,cause:read(s,'death.cause')||UNKNOWN,timing:read(s,'death.timing')||SKIP,aftermath:read(s,'death.aftermath')||SKIP};}
function applyDraft(s,draft){
 migrate(s);
 const map={who:draft.who,whoOther:draft.who==='Other'?(draft.whoOther||UNKNOWN):NONE,manner:draft.manner,cause:draft.cause,timing:draft.timing||SKIP,aftermath:draft.aftermath||SKIP};
 for(const [key,value] of Object.entries(map))if(!slot(s,'death.'+key).locked)slot(s,'death.'+key).value=String(value??'').slice(0,20000);
 reconcile(s,'all');
 return s;
}
function emptyDraft(){return {who:'This character',whoOther:NONE,manner:'Natural',cause:'',timing:SKIP,aftermath:SKIP,query:'',ripple:false,browseOpen:false,rippleOpen:false,openGroups:[]};}
function cleanDraft(raw){
 const d=emptyDraft(),src=raw&&typeof raw==='object'?raw:{};
 d.who=whoOptions.includes(src.who)?src.who:'This character';
 d.whoOther=String(src.whoOther??NONE).slice(0,200);
 d.manner=manners.includes(src.manner)?src.manner:'Natural';
 d.cause=String(src.cause??'').slice(0,20000);
 d.timing=timings.includes(src.timing)?src.timing:SKIP;
 d.aftermath=aftermaths.includes(src.aftermath)||src.aftermath===SKIP?src.aftermath:SKIP;
 if(typeof src.aftermath==='string'&&src.aftermath&&!aftermaths.includes(src.aftermath))d.aftermath=String(src.aftermath).slice(0,20000);
 d.query=String(src.query??'').slice(0,200);
 d.ripple=src.ripple===true;
 d.browseOpen=src.browseOpen===true;
 d.rippleOpen=src.rippleOpen===true;
 d.openGroups=Array.isArray(src.openGroups)?[...new Set(src.openGroups.filter(g=>typeof g==='string'&&g).map(g=>g.slice(0,80)))].slice(0,40):[];
 return d;
}
function rollDraft(draft,random=Math.random,parts={who:true,manner:true,cause:true,ripple:false}){
 const d=cleanDraft(draft);
 if(parts.who){d.who=choose(whoOptions.filter(v=>v!==UNKNOWN),random);d.whoOther=d.who==='Other'?choose(['A neighbor','A landlord','A former teacher','Someone they worked beside'],random):NONE;}
 if(parts.manner)d.manner=choose(manners.filter(v=>v!==UNKNOWN),random);
 if(parts.cause){const pool=causesFor(d.manner);d.cause=choose(pool,random).name;}
 if(parts.ripple){d.ripple=true;d.timing=choose(['Sudden','Drawn-out'],random);d.aftermath=choose(aftermaths.filter(v=>v!==SKIP&&v!==UNKNOWN),random);}
 return d;
}
root.CauseOfDeath={UNKNOWN,NONE,SKIP,GROUP,whoOptions,manners,timings,aftermaths,groups,causeIndex,allCauses,parentDeathOptions,definitions,causesFor,filterCauses,causeMeta,poolFor,generate,roll,reconcile,edit,migrate,warnings,whoLabel,summaryText,draftFromState,applyDraft,emptyDraft,cleanDraft,rollDraft};
})(typeof window==='undefined'?globalThis:window);
