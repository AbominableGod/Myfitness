const LIB0=JSON.parse(JSON.stringify(LIB)),REC=JSON.parse(JSON.stringify(PL));REC[2]=[['Full Body A','Leg Press|Incline DB Press|Lat Pulldown|Seated DB Shoulder Press|Seated Cable Row|Seated Leg Curl|DB Lateral Raise|Incline DB Curl|Cable Rope Pushdown|Cable Crunch'],['Full Body B','DB Romanian Deadlift|Vertical Chest Press|Assisted Pull-Up|Leg Extension|Pec Fly (Machine)|Cable Lateral Raise|Rear Delt Fly (Machine)|DB Hammer Curl|Overhead Triceps Extension|Smith Calf Raise']];const PRE=[];for(const c in REC)REC[c].forEach(d=>PRE.push({g:c+'-day plan',n:d[0],e:d[1]}));PRE.push({g:'Other',n:'Full Body C',e:'Smith Squat|DB Bench Press|One-Arm DB Row|Seated DB Shoulder Press|Seated Leg Curl|Cable Curl|Cable Rope Pushdown|Plank'},{g:'Other',n:'Upper B',e:'DB Bench Press|Assisted Pull-Up|Seated DB Shoulder Press|One-Arm DB Row|Cable Lateral Raise|Face Pull|DB Hammer Curl|Overhead Triceps Extension'},{g:'Other',n:'Lower B',e:'Smith Squat|Smith Hip Thrust|Leg Extension|Seated Leg Curl|Smith Calf Raise|Hanging Knee Raise'});let xe=-1,pc=5;function clone(o){return JSON.parse(JSON.stringify(o))}function setObj(o,s){for(const k in o)delete o[k];for(const k in s)o[k]=clone(s[k])}function rebuild(){for(const k in MU)delete MU[k];for(const g in LIB)LIB[g].forEach(e=>MU[e]=g)}function applyData(){setObj(LIB,D.lib||LIB0);setObj(PL,D.pl||REC);rebuild()}function persist(){D.lib=clone(LIB);D.pl=clone(PL);save()}function XL(){return Object.entries(LIB).flatMap(([g,a])=>a.map(n=>[g,n]))}function plRep(a,b){for(const c in PL)PL[c].forEach(d=>{d[1]=(d[1]?d[1].split('|'):[]).map(x=>x==a?b:x).filter(Boolean).join('|')})}function prune(){for(const c in PL)PL[c].forEach(d=>{d[1]=(d[1]?d[1].split('|'):[]).filter(x=>MU[x]).join('|')})}function refreshCur(){const c=D.cur;if(c&&!D.editing&&!c.in&&!c.ex.some(e=>e.a||e.b||e.s.some(s=>s.d)))D.cur=tpl()}tpl=function(){const p=PL[D.plan][D.day];return{id:uid(),date:today(),plan:D.plan,day:p[0],in:'',out:'',notes:'',ex:(p[1]?p[1].split('|'):[]).map(mk)}};const _opts=opts;opts=function(sel){return _opts(sel)+(sel&&!MU[sel]?`<optgroup label='Other'><option selected>${q(sel)}</option></optgroup>`:'')};swap=function(p,d){const c=D.cur;if(c&&(D.editing||c.in||c.ex.some(e=>e.a||e.b||e.s.some(s=>s.d)))&&!confirm('Discard the session in progress?'))return;D.plan=+p;D.day=+d;D.cur=tpl();D.editing=0;an=1;render()};restore=function(t){try{const j=JSON.parse(t);if(!(Array.isArray(j.s)||j.f))throw 0;if(!confirm('Replace current data with this backup?'))return;['s','c','w','f','cf','sup','g','lib','pl','rs','wl'].forEach(k=>{if(j[k]!==undefined)D[k]=j[k]});for(const d in D.f){const F=D.f[d];if('cr' in F||'vd' in F){F.su=F.su||{};if(F.cr)F.su.creatine=1;if(F.vd)F.su.vitd=1;delete F.cr;delete F.vd}}applyData();D.cur=null;save();render();toast('Backup restored')}catch(e){alert('That is not a valid backup.')}};function setupCard(){return`<div class='card'><h2>Iron Log setup</h2><div class='m'>Customize your exercises and the workout for each day of your plan.</div><div class='row' style='margin-top:.5rem;flex-wrap:nowrap'><button style='flex:1' data-a='openEx'>Edit exercises</button><button style='flex:1' data-a='openPe'>Edit workout plans</button></div></div><div class='card'><h2>Help</h2><div class='row' style='flex-wrap:nowrap'><button style='flex:1' data-a='go,hg'>Iron Log help</button><button style='flex:1' data-a='go,hf'>Food Log help</button></div></div>`}const _sett=sett;sett=function(){return setupCard()+_sett()};function openEx(){if(confirm('Open the exercise editor? Changes here affect every workout plan.')){xe=-1;go('ex')}}function openPe(){if(confirm('Open the workout plan editor? Changes here change what your Train tab loads.')){pc=+D.plan;go('pe')}}const BK=`<button class='g' style='color:var(--r2)' data-a='go,st'>‹ Back to settings</button>`;function exEd(){const x=XL(),ed=xe>=0?x[xe]:null,gs=Object.keys(LIB);return BK+`<div class='card'><h2>${ed?'Edit exercise':'Add exercise'}</h2><input id='exn' placeholder='Exercise name' value='${ed?q(ed[1]):''}' style='width:100%'><label class='m' style='margin-top:.5rem'>Main muscle worked<select id='exm' style='width:100%'>${gs.map(g=>`<option ${ed&&ed[0]==g?'selected':''}>${g}</option>`).join('')}</select></label><button class='p' data-a='exSave'>${ed?'Save changes':'Add exercise'}</button>${ed?`<button class='g' style='width:100%;margin-top:.4rem' data-a='exCancel'>Cancel edit</button>`:''}</div>${gs.map(g=>{const l=x.map((v,i)=>[v,i]).filter(([v])=>v[0]==g);return l.length?`<div class='card' style='border-left:.3rem solid ${MC[g]||'#94a3b8'}'><h2>${g}</h2>${l.map(([v,i])=>`<div class='row sb' style='flex-wrap:nowrap;margin-top:.3rem'><span style='flex:1'>${q(v[1])}</span><button class='g' data-a='exEdit,${i}'>Edit</button><button class='g' aria-label='Delete exercise' data-a='exDel,${i}'>✕</button></div>`).join('')}</div>`:''}).join('')}<button style='width:100%' data-a='exReset'>Reset exercise list to defaults</button>`}function exSave(){const n=$('#exn').value.replace(/[|]/g,' ').trim(),g=$('#exm').value,x=XL(),ed=xe>=0?x[xe]:null;if(!n)return alert('Enter an exercise name.');if(x.some(v=>v[1].toLowerCase()==n.toLowerCase()&&(!ed||v[1]!=ed[1])))return alert('That exercise already exists.');if(ed){LIB[ed[0]]=LIB[ed[0]].filter(v=>v!=ed[1]);if(n!=ed[1])plRep(ed[1],n)}LIB[g].push(n);xe=-1;rebuild();persist();refreshCur();render();toast(ed?'Exercise updated':'Exercise added')}function exEdit(i){xe=+i;render();scrollTo(0,0)}function exCancel(){xe=-1;render()}function exDel(i){const v=XL()[+i];if(!v||!confirm('Delete '+v[1]+'? It will also be removed from all workout plans. Past logs are kept.'))return;LIB[v[0]]=LIB[v[0]].filter(x=>x!=v[1]);plRep(v[1],'');xe=-1;rebuild();persist();refreshCur();render()}function exReset(){if(!confirm('Reset the exercise list to the defaults? Exercises you added will be removed from your plans too.'))return;setObj(LIB,LIB0);rebuild();prune();xe=-1;persist();refreshCur();render();toast('Exercise list reset')}function peEd(){const d=PL[pc],gs=[...new Set(PRE.map(p=>p.g))];return BK+`<div class='g4'>${[2,3,4,5].map(n=>`<button class='${pc==n?'on':''}' data-a='pcSel,${n}'>${n}<small>day</small></button>`).join('')}</div><div class='card'><h2>${pc}-day course</h2><div class='m'>Pick a premade workout for each day, then add, remove or reorder exercises. Only this course changes.</div><button class='p' data-a='pcRec'>Load recommended ${pc}-day plan</button></div>${d.map((day,i)=>{const l=day[1]?day[1].split('|'):[];return`<div class='card'><h2>Day ${i+1}</h2><select style='width:100%' data-c='pcPre,${i}'><option value=''>Load a premade workout...</option>${gs.map(g=>`<optgroup label='${g}'>${PRE.map((p,k)=>p.g==g?`<option value='${k}'>${p.n}</option>`:'').join('')}</optgroup>`).join('')}</select><input value='${q(day[0])}' placeholder='Workout name' style='width:100%;margin-top:.5rem' data-c='pcName,${i}'>${l.map((n,j)=>`<div class='row sb' style='flex-wrap:nowrap;margin-top:.3rem'><span style='flex:1'>${q(n)} <span class='m'>${MU[n]||''}</span></span><button class='g' aria-label='Move up' data-a='pcMv,${i},${j},-1'>↑</button><button class='g' aria-label='Move down' data-a='pcMv,${i},${j},1'>↓</button><button class='g' aria-label='Remove' data-a='pcDel,${i},${j}'>✕</button></div>`).join('')}<div class='row' style='flex-wrap:nowrap;margin-top:.5rem'><select id='pa${i}' style='flex:1'>${opts('')}</select><button data-a='pcAdd,${i}'>Add</button></div></div>`}).join('')}`}function pcSel(n){pc=+n;render()}function pcLs(i){const s=PL[pc][+i][1];return s?s.split('|'):[]}function pcSv(i,l){PL[pc][+i][1]=l.join('|');persist();refreshCur();render()}function pcPre(i,v){if(v==='')return;const p=PRE[+v];if(!confirm('Replace Day '+(+i+1)+' with '+p.n+'? Its current exercises will be overwritten.')){render();return}PL[pc][+i]=[p.n,p.e.split('|').filter(x=>MU[x]).join('|')];persist();refreshCur();render();toast('Day updated')}function pcName(i,v){PL[pc][+i][0]=v.trim()||PL[pc][+i][0];persist();refreshCur();render()}function pcAdd(i){const n=$('#pa'+i).value,l=pcLs(i);if(l.includes(n))return toast('Already in this day');l.push(n);pcSv(i,l)}function pcDel(i,j){const l=pcLs(i);l.splice(+j,1);pcSv(i,l)}function pcMv(i,j,d){const l=pcLs(i),a=+j,b=a+ +d;if(b<0||b>=l.length)return;[l[a],l[b]]=[l[b],l[a]];pcSv(i,l)}function pcRec(){if(!confirm('Load the recommended '+pc+'-day plan? This replaces your custom days for this course only.'))return;PL[pc]=clone(REC[pc]).map(d=>[d[0],d[1].split('|').filter(x=>MU[x]).join('|')]);persist();refreshCur();render();toast('Recommended plan loaded')}function hp(t,a){return`<div class='card'><h2>${t}</h2>${a.map(([x,y])=>`<div style='margin-top:.5rem'><b>${x}</b><div class='m'>${y}</div></div>`).join('')}</div>`}function helpG(){return BK+hp('Log a workout',[[`Pick your course and day`,`Iron Log > Train. Tap 2, 3, 4 or 5 day at the top, then tap the day. Exercises come from your workout plan, with last time's numbers prefilled.`],[`Gym in and out`,`Tap the clock button next to Gym in when you arrive and Gym out when you leave. You can also type the time.`],[`Log sets`,`Enter kg per hand and reps for each set. Every set can have its own weight. Tap Add set for more.`],[`Tick a set`,`Tap the round number after finishing a set. It starts the rest timer. Change the timer length in Settings.`],[`Exercise times`,`Use the clock buttons under Started and Finished on each exercise.`],[`Change today only`,`Use the dropdown on an exercise card to swap it, the cross to remove it, or Add exercise at the bottom. This does not change your plan.`],[`Finish`,`Tap Finish and save session. It appears in History.`]])+hp('Other tabs',[[`Cardio`,`Log a daily walk, cycle, treadmill or stair climber with minutes and km. Edit or delete entries there.`],[`Progress`,`Pick an exercise to see its top weight per session. Also shows sets per muscle for 7 days and your bodyweight log.`],[`History`,`All saved sessions. Tap Edit to fix numbers or Delete to remove one.`]])+hp('Customize (gear button)',[[`Edit exercises`,`Settings > Edit exercises. Add an exercise with its main muscle, rename it, change the muscle, or delete it.`],[`Edit workout plans`,`Settings > Edit workout plans. Pick a course, choose a premade workout for each day, then add, remove or reorder exercises.`],[`Recommended plan`,`In the plan editor tap Load recommended plan. It resets only that course to the defaults.`],[`Also in Settings`,`Daily goals, rest timer length, keep screen on, and backup.`]])+hp('Good to know',[[`Hints`,`Try +2.5 kg shows when every set last time reached 12 reps or more. A new PR message shows when you beat your best weight.`],[`Old logs`,`Renaming or deleting an exercise never changes saved sessions.`],[`Backup`,`Settings > Download backup. It includes sessions, your exercise list and your workout plans.`]])}function helpF(){return BK+hp('Log food',[[`Today tab`,`Food Log > Today. Use the arrows or the date box to change the day.`],[`Add food`,`Choose the meal and time, pick a food, set the quantity (1 equals one portion as shown), then tap Add to log. Change the quantity or remove it from the meal card later.`],[`The circle`,`Shows calories plus the split of protein, carbs and fat. The bar shows protein against your goal.`],[`Water`,`Tap +250 ml for each glass, or the minus button to undo.`],[`Supplements`,`Tick them on Today. They are added and edited in the Foods tab only.`]])+hp('Foods tab',[[`Add your own food`,`Enter a name, a portion and the values per portion. It then appears in the food dropdown under My foods.`],[`My supplements`,`Add a name and quantity, edit them, or delete them. This is the only place to change them.`],[`Food list`,`All preloaded foods with values per portion. These are standard approximations, so adjust with your own foods if needed.`]])+hp('Trends and goals',[[`Trends`,`Food Log > Trends shows calories and protein for the last 7 days with your goal line.`],[`Goals`,`Settings (gear button) > Daily goals for calories, protein and water.`]])+hp('Good to know',[[`Old logs`,`Deleting a custom food or supplement never changes days you already logged.`],[`Backup`,`Settings > Download backup. It includes food logs, custom foods, supplements and goals.`]])}render=function(){if(!D.cur)D.cur=tpl();save();document.documentElement.dataset.r=D.root;const V={t:train,c:cardio,p:prog,h:hist,ft:ftoday,ff:foods,fs:trend,st:sett,ex:exEd,pe:peEd,hg:helpG,hf:helpF};$('#v').innerHTML=(['st','ex','pe','hg','hf'].includes(view)?'':bn())+V[view]();$('#v').className=an?'a':'';an=0;$('nav').innerHTML=TABS[D.root].map(([k,i,n])=>`<button class='${view==k?'on':''}' data-a='go,${k}'><span>${i}</span>${n}</button>`).join('');document.querySelectorAll('.seg button').forEach(b=>b.classList.toggle('on',b.dataset.r==D.root));tick();if(view=='ft')fprev()};applyData();refreshCur();render();

/* MyFitness safety and feature extensions (v2) */
D.tags = D.tags || {};
D.g = Object.assign({k:2300,p:90,w:2500}, D.g || {});
if (D.g.w === 2400) D.g.w = 2500;
D.waterReminder = Object.assign({enabled:false, interval:60, wake:'08:00', lastAt:Date.now()}, D.waterReminder || {});

const DEFAULT_MUSCLE_TAGS = {
  'Incline DB Press':['Chest','Shoulders','Triceps'], 'DB Bench Press':['Chest','Shoulders','Triceps'],
  'Smith Incline Press':['Chest','Shoulders','Triceps'], 'Vertical Chest Press':['Chest','Shoulders','Triceps'],
  'Pec Fly (Machine)':['Chest'], 'Cable Fly':['Chest'],
  'Lat Pulldown':['Back','Lats','Biceps'], 'Assisted Pull-Up':['Back','Lats','Biceps','Core'],
  'Pull up':['Back','Lats','Biceps','Core'], 'Seated Cable Row':['Back','Lats','Biceps'],
  'One-Arm DB Row':['Back','Lats','Biceps','Core'], 'Straight-Arm Pulldown':['Back','Lats'],
  'Shoulder Press Machine':['Shoulders','Triceps'], 'Seated DB Shoulder Press':['Shoulders','Triceps'],
  'DB Lateral Raise':['Shoulders'], 'Cable Lateral Raise':['Shoulders'],
  'Rear Delt Fly (Machine)':['Shoulders','Back'], 'Face Pull':['Shoulders','Back'],
  'Leg Press':['Quads','Glutes'], 'Smith Squat':['Quads','Glutes','Core'],
  'Leg Extension':['Quads'], 'DB Bulgarian Split Squat':['Quads','Glutes','Core'],
  'DB Romanian Deadlift':['Hams & Glutes','Glutes','Back'], 'Seated Leg Curl':['Hams & Glutes'],
  'Smith Hip Thrust':['Hams & Glutes','Glutes'], 'Hip Abduction':['Glutes'], 'Hip Adduction':['Glutes'],
  'Smith Calf Raise':['Calves'], 'Cable Crunch':['Core'], 'Hanging Knee Raise':['Core'], 'Plank':['Core','Shoulders'],
  'Incline DB Curl':['Biceps','Forearms'], 'DB Hammer Curl':['Biceps','Forearms'],
  'Cable Curl':['Biceps'], 'Preacher Curl':['Biceps'], 'Cable Rope Pushdown':['Triceps'],
  'Overhead Triceps Extension':['Triceps']
};
function muscleTags(name){
  const tags = D.tags && D.tags[name];
  return Array.isArray(tags) && tags.length ? tags : (DEFAULT_MUSCLE_TAGS[name] || [MU[name] || 'Custom']);
}
function persistTags(){ D.tags = D.tags || {}; save(); }
function hasMeaningfulCurrent(c){
  if(!c) return false;
  if(c.in || c.out || c.notes || c.ex.some(e=>e.a||e.b||e.s.some(x=>x.d))) return true;
  return c.ex.some(e=>{
    const prev=lastS(e.n)||[];
    return e.s.some((x,i)=>String(x.w??'')!==String(prev[i]?.w??'') || String(x.r??'')!==String(prev[i]?.r??''));
  });
}
// Never discard typed-but-unticked sets when refreshing a workout template.
refreshCur=function(){
  const c=D.cur;
  if(c && !D.editing && !hasMeaningfulCurrent(c)) D.cur=tpl();
};
const _safeSwap=swap;
swap=function(p,d){
  const c=D.cur;
  if(c && (D.editing || hasMeaningfulCurrent(c)) && !confirm('Discard the current workout and its unsaved changes?')) return;
  D.plan=+p; D.day=+d; D.cur=tpl(); D.editing=0; an=1; render();
};

// Safe import: merge by stable IDs, retain local conflicts, and snapshot before merging.
function mergeUniqueById(local,incoming,kind){
  let added=0,duplicates=0,conflicts=0;
  const arr=Array.isArray(local)?local:[];
  const byId=new Map(arr.filter(x=>x&&x.id!=null).map(x=>[String(x.id),x]));
  const fingerprints=new Set(arr.map(x=>JSON.stringify(x)));
  for(const item of (Array.isArray(incoming)?incoming:[])){
    if(!item || typeof item!=='object'){continue;}
    const id=item.id==null?null:String(item.id);
    if(id && byId.has(id)){
      if(JSON.stringify(byId.get(id))===JSON.stringify(item)) duplicates++;
      else conflicts++;
      continue;
    }
    const fp=JSON.stringify(item);
    if(fingerprints.has(fp)){duplicates++;continue;}
    const copy=clone(item); arr.push(copy); if(id)byId.set(id,copy); fingerprints.add(fp); added++;
  }
  return {arr,added,duplicates,conflicts};
}
function mergeFoodDays(local,incoming){
  let added=0,duplicates=0,conflicts=0;
  const out=local&&typeof local==='object'?local:{};
  for(const [date,source] of Object.entries(incoming||{})){
    if(!source||typeof source!=='object') continue;
    if(!out[date]){out[date]=clone(source);added+=(source.it||[]).length;continue;}
    const target=out[date];
    const m=mergeUniqueById(target.it||[],source.it||[],'food');
    target.it=m.arr; added+=m.added;duplicates+=m.duplicates;conflicts+=m.conflicts;
    // Water is a cumulative daily total. Preserve the device value on conflict.
    if(target.w==null && source.w!=null) target.w=source.w;
    else if(source.w!=null && target.w!=null && +source.w!==+target.w) conflicts++;
    target.su=Object.assign({},source.su||{},target.su||{});
  }
  return {out,added,duplicates,conflicts};
}
function mergeBackupData(j){
  const localCurActive=hasMeaningfulCurrent(D.cur);
  const defaultSup=[{id:'creatine',n:'Creatine',q:'5 g'},{id:'vitd',n:'Vitamin D',q:''}];
  const customizedSettings=!!(D.g&&(D.g.k!==2500||D.g.p!==100||D.g.w!==2500))||D.rs!==90||D.wl!==1||D.plan!==5||D.day!==0||JSON.stringify(D.sup||[])!==JSON.stringify(defaultSup);
  const localHasUserData=!!(D.s?.length||D.c?.length||D.w?.length||Object.keys(D.f||{}).length||D.cf?.length||D.bk||D.lib||D.pl||customizedSettings);
  const hadLocalLibrary=!!D.lib, hadLocalPlans=!!D.pl;
  const report={added:0,duplicates:0,conflicts:0};
  for(const key of ['s','c']){
    const m=mergeUniqueById(D[key]||[],j[key]||[],key); D[key]=m.arr;
    report.added+=m.added;report.duplicates+=m.duplicates;report.conflicts+=m.conflicts;
  }
  // Bodyweight has no ID; date is its natural key. Keep existing values on conflicts.
  D.w=Array.isArray(D.w)?D.w:[];
  const weightDates=new Set(D.w.map(x=>x.date));
  for(const x of (Array.isArray(j.w)?j.w:[])){
    if(!weightDates.has(x.date)){D.w.push(clone(x));weightDates.add(x.date);report.added++;}
    else if(JSON.stringify(D.w.find(y=>y.date===x.date))!==JSON.stringify(x))report.conflicts++;
  }
  const fm=mergeFoodDays(D.f||{},j.f||{});D.f=fm.out;
  report.added+=fm.added;report.duplicates+=fm.duplicates;report.conflicts+=fm.conflicts;
  // Catalogue records have no IDs; use case-insensitive food names as keys.
  D.cf=Array.isArray(D.cf)?D.cf:[];
  const foods=new Set(D.cf.map(x=>String(x[0]).toLowerCase()));
  for(const x of (Array.isArray(j.cf)?j.cf:[])){
    const key=String(x[0]||'').toLowerCase();
    if(key&&!foods.has(key)){D.cf.push(clone(x));foods.add(key);report.added++;}else if(key)report.duplicates++;
  }
  D.sup=Array.isArray(D.sup)?D.sup:[];
  if(!localHasUserData && Array.isArray(j.sup)) D.sup=clone(j.sup);
  const sups=new Set(D.sup.map(x=>String(x.id||x.n).toLowerCase()));
  for(const x of (Array.isArray(j.sup)?j.sup:[])){
    if(!localHasUserData) break;
    const key=String(x.id||x.n||'').toLowerCase();
    if(key&&!sups.has(key)){D.sup.push(clone(x));sups.add(key);report.added++;}else if(key)report.duplicates++;
  }
  // Preserve local custom plans/exercises; add only missing groups or exercises.
  if(!hadLocalLibrary && j.lib && typeof j.lib==='object') D.lib=clone(j.lib);
  else D.lib=D.lib||clone(LIB0);
  for(const [group,names] of Object.entries(hadLocalLibrary?(j.lib||{}):{})){
    D.lib[group]=Array.isArray(D.lib[group])?D.lib[group]:[];
    for(const name of (Array.isArray(names)?names:[])){
      if(!D.lib[group].includes(name)){D.lib[group].push(name);report.added++;}else report.duplicates++;
    }
  }
  if(!hadLocalPlans && j.pl && typeof j.pl==='object') D.pl=clone(j.pl);
  else D.pl=D.pl||clone(REC);
  for(const [course,days] of Object.entries(hadLocalPlans?(j.pl||{}):{})){
    if(!D.pl[course]){D.pl[course]=clone(days);report.added+=Array.isArray(days)?days.length:0;}
  }
  D.tags=D.tags||{};
  for(const [name,tags] of Object.entries(j.tags||{})) if(!D.tags[name])D.tags[name]=clone(tags);
  D.g=localHasUserData?Object.assign({},j.g||{},D.g||{}):Object.assign({},D.g||{},j.g||{});
  // Never replace a meaningful active session with an imported snapshot.
  if(!localCurActive && j.cur && typeof j.cur==='object') D.cur=clone(j.cur);
  if(j.rs!=null&&!localHasUserData)D.rs=j.rs;
  if(j.wl!=null&&!localHasUserData)D.wl=j.wl;
  if(j.waterReminder&&(!localHasUserData||!D.waterReminder))D.waterReminder=clone(j.waterReminder);
  if(!localHasUserData){if(j.plan!=null)D.plan=j.plan;if(j.day!=null)D.day=j.day;}
  return report;
}
restore=function(text){
  try{
    const j=JSON.parse(text);
    if(!j||typeof j!=='object'||Array.isArray(j)||!(Array.isArray(j.s)||Array.isArray(j.c)||Array.isArray(j.w)||j.f&&typeof j.f==='object')) throw new Error('Invalid backup structure');
    if(!confirm('Safely merge this backup with the data on this device? Existing records will not be replaced. Conflicts keep the device version.')) return;
    try{localStorage.setItem(K+'.pre-merge-'+today(),JSON.stringify(D));}catch(e){alert('Could not create the rollback snapshot. Free some browser storage and try again.');return;}
    const report=mergeBackupData(j);
    if(D.g&&D.g.w===2400)D.g.w=2500;
    for(const date of Object.keys(D.f||{})){
      const F=D.f[date];if('cr' in F||'vd' in F){F.su=F.su||{};if(F.cr)F.su.creatine=1;if(F.vd)F.su.vitd=1;delete F.cr;delete F.vd;}
    }
    applyData();rebuild();persist();save();render();
    toast(`Backup merged: ${report.added} added, ${report.duplicates} duplicates skipped, ${report.conflicts} conflicts kept local.`);
  }catch(e){alert('Backup could not be merged: '+(e.message||'invalid backup'));}
};

// Pre-session selection: choosing a plan/day and confirming is required before Gym in is recorded.
let preStartOpen=false, pendingGymTime='', preCourse=String(D.plan||5), preDay=String(D.day||0);
const _cf=cf;
cf=function(k,v,r){
  if(k==='in'&&!D.editing&&!D.cur.in&&!preStartOpen){pendingGymTime=v||now();preCourse=String(D.plan);preDay=String(D.day);preStartOpen=true;render();return;}
  _cf(k,v,r);
};
function weekMonday(date){const d=new Date(date+'T12:00:00');const day=(d.getDay()+6)%7;d.setDate(d.getDate()-day);return iso(d);}
function recommendWorkout(course){
  const days=PL[course]||[];if(!days.length)return 0;
  const start=weekMonday(today()),week=D.s.filter(s=>s.date>=start&&s.date<=today());
  const counts={};
  for(const s of week)for(const e of (s.ex||[]))for(const tag of muscleTags(e.n))counts[tag]=(counts[tag]||0)+((e.s||[]).length);
  const used=new Set(week.filter(s=>+s.plan===+course).map(s=>s.day));
  let best=0,bestScore=Infinity;
  days.forEach((d,i)=>{
    const tags=new Set(d[1]?d[1].split('|').flatMap(muscleTags):[]);
    let score=0;for(const tag of tags)score+=(counts[tag]||0);
    if(used.has(d[0]))score+=10000;
    // Prefer a day that has not already been logged; tie-break by original course order.
    if(score<bestScore){bestScore=score;best=i;}
  });
  return best;
}
function preStartHTML(){
  const course=+preCourse||D.plan,days=PL[course]||[];
  const rec=recommendWorkout(course);
  const day=days[+preDay]||days[0];
  const wk=weekMonday(today());
  const done=D.s.filter(s=>s.date>=wk&&s.date<=today()).length;
  return `<div class='modalShade'><div class='card preStart'><div class='row sb'><h2>Choose today's workout</h2><button class='g' data-a='closePre'>✕</button></div><p class='m'>Select a saved workout or use the weekly recommender. Gym entry time will be recorded only after confirmation.</p><label class='m'>Workout course<select id='preCourse' style='width:100%'>${[2,3,4,5].map(n=>`<option value='${n}' ${course===n?'selected':''}>${n}-day plan</option>`).join('')}</select></label><label class='m'>Workout day<select id='preDay' style='width:100%'>${days.map((d,i)=>`<option value='${i}' ${+preDay===i?'selected':''}>${i+1}. ${q(d[0])}</option>`).join('')}</select></label><div class='card' style='margin:.6rem 0;background:var(--s2)'><b>Smart suggestion: ${q(days[rec][0])}</b><div class='m'>Based on ${done} workout(s) logged this Monday–Sunday week and muscle-group exposure.</div><button class='g' style='width:100%;margin-top:.4rem' data-a='chooseRecommended,${course},${rec}'>Use recommendation</button></div><div class='m'>Selected: ${q(day?day[0]:'')}</div><button class='p' data-a='confirmPre'>Start this workout and record gym entry</button></div></div>`;
}
function closePre(){preStartOpen=false;pendingGymTime='';render();}
function chooseRecommended(course,day){preCourse=String(course);preDay=String(day);render();}
function confirmPre(){
  const course=+($('#preCourse')?.value||preCourse),day=+($('#preDay')?.value||preDay);
  if(!PL[course]||!PL[course][day])return alert('Choose a valid workout day.');
  if(D.cur&&hasMeaningfulCurrent(D.cur)&&!D.editing){
    const same=+D.cur.plan===course && D.cur.day===PL[course][day][0];
    if(!same&&!confirm('Replace the current unstarted workout and its unsaved entries?'))return;
    if(same){D.cur.in=pendingGymTime||now();preStartOpen=false;pendingGymTime='';save();render();toast('Gym entry recorded.');return;}
  }
  D.plan=course;D.day=day;D.cur=tpl();D.editing=0;D.cur.in=pendingGymTime||now();
  preStartOpen=false;pendingGymTime='';save();render();toast('Workout loaded. Gym entry recorded.');
}
const _renderWithPre=render;
render=function(){_renderWithPre();if(preStartOpen){const host=$('#v');if(host)host.insertAdjacentHTML('afterbegin',preStartHTML());}};

// Per-set progression cues based on the corresponding set from the last session.
hint=function(name){
  const previous=lastS(name);if(!previous||!previous.length)return '';
  const cues=previous.map((s,i)=>{
    const w=+s.w||0,r=+s.r||0;if(!w||!r)return `S${i+1}: log baseline`;
    return r>=12?`S${i+1}: try +2.5 kg`:`S${i+1}: target ${r+1} reps at ${w} kg`;
  });
  return ' Next: '+cues.join(' · ');
};

// Multi-muscle tags in the exercise editor and bulk exercise selection in plan editor.
const _exEdWithTags=exEd;
exEd=function(){
  let html=_exEdWithTags();
  const current=xe>=0?XL()[xe]?.[1]:'';
  const selected=new Set(muscleTags(current));
  const tagOptions=['Chest','Back','Lats','Shoulders','Biceps','Triceps','Quads','Hams & Glutes','Glutes','Calves','Core','Forearms','Hip flexors'];
  const control=`<label class='m' style='margin-top:.5rem'>All muscles involved (select multiple)<select id='extags' multiple size='5' style='width:100%'>${tagOptions.map(t=>`<option value='${q(t)}' ${selected.has(t)?'selected':''}>${q(t)}</option>`).join('')}</select><span class='m'>Hold Ctrl (desktop) or use multi-select on your device.</span></label>`;
  return html.replace("</label><button class='p' data-a='exSave'>",`</label>${control}<button class='p' data-a='exSave'>`);
};
const _exSaveWithTags=exSave;
exSave=function(){
  const oldName=xe>=0?XL()[xe]?.[1]:'';
  const newName=$('#exn')?.value.replace(/[|]/g,' ').trim()||oldName;
  const selected=$('#extags')?[...$('#extags').selectedOptions].map(o=>o.value):[];
  _exSaveWithTags();
  if(newName&&selected.length){if(oldName&&oldName!==newName)delete D.tags[oldName];D.tags[newName]=selected;persistTags();}
};
const _peEdWithBulk=peEd;
peEd=function(){return _peEdWithBulk().replace(/<select id='pa(\d+)' style='flex:1'>/g,"<select id='pa$1' multiple size='4' style='flex:1'>");};
pcAdd=function(i){
  const select=$('#pa'+i),names=select?[...select.selectedOptions].map(o=>o.value):[];
  if(!names.length)return toast('Select one or more exercises first.');
  const list=pcLs(i);let added=0;
  for(const name of names)if(!list.includes(name)){list.push(name);added++;}
  if(!added)return toast('Those exercises are already in this day.');
  pcSv(i,list);
};

// Multi-select meal logging: check several foods and add them in one action.
let mfSelected=new Set();
function multiFoodCard(){
  const all=ALL();
  const groups={};all.forEach((x,i)=>(groups[x[0]]=groups[x[0]]||[]).push([i,x]));
  return `<div class='card'><h2>Quick add multiple foods</h2><p class='m'>Select several items and log them together as one meal. Each starts at one portion.</p><div class='row' style='flex-wrap:nowrap'><select id='mfMeal' style='flex:1'>${['Breakfast','Lunch','Snack','Dinner'].map(m=>`<option ${m===am?'selected':''}>${m}</option>`).join('')}</select><input id='mfTime' type='time' value='${now()}' style='width:7rem;flex:0 0 auto'></div><details style='margin-top:.5rem'><summary>Choose foods (${mfSelected.size} selected)</summary>${Object.entries(groups).map(([g,items])=>`<div style='margin-top:.5rem'><b>${q(g)}</b>${items.map(([i,x])=>`<label class='row' style='justify-content:flex-start;gap:.5rem;margin:.3rem 0'><input type='checkbox' ${mfSelected.has(i)?'checked':''} data-a='mfToggle,${i}'><span>${q(x[1])} <span class='m'>(${q(x[2])})</span></span></label>`).join('')}</div>`).join('')}</details><button class='p' data-a='addMultiFoods'>Add ${mfSelected.size} selected foods</button></div>`;
}
function mfToggle(i){i=+i;if(mfSelected.has(i))mfSelected.delete(i);else mfSelected.add(i);render();}
function addMultiFoods(){
  const meal=$('#mfMeal')?.value||am,time=$('#mfTime')?.value||now(),all=ALL();
  if(!mfSelected.size)return toast('Select at least one food.');
  const F=FW();let count=0;
  for(const i of mfSelected){const x=all[i];if(!x)continue;F.it.push({id:uid(),m:meal,t:time,n:x[1],u:x[2],k:x[3],p:x[4],c:x[5],f:x[6],q:1});count++;}
  mfSelected.clear();am=meal;render();toast(`${count} foods added to ${meal}.`);
}
const _ftodayWithMulti=ftoday;
ftoday=function(){let html=_ftodayWithMulti();html=html.replace("<button class='p' style='flex:1;margin:0' data-a='wt,250'>+250 ml glass</button>","<button class='p' style='flex:1;margin:0' data-a='wt,250'>+250 ml</button><button style='flex:1' data-a='wt,500'>+500 ml</button>");return html+multiFoodCard()+waterReminderCard();};

function waterReminderCard(){
  const F=D.f[fday]||{w:0},remaining=Math.max(0,(D.g.w||2500)-(F.w||0));
  const end=new Date();end.setHours(22,0,0,0);const mins=Math.max(0,Math.round((end-Date.now())/60000));
  const wake=D.waterReminder.wake||'08:00',wakeParts=wake.split(':').map(Number),wakeAt=new Date();wakeAt.setHours(wakeParts[0]||8,wakeParts[1]||0,0,0);const interval=remaining?Math.max(1,Math.round(mins/(remaining/250))):0;
  return `<div class='card'><div class='row sb'><h2>Water reminders</h2><span class='m'>${remaining} ml remaining</span></div><label class='m'>Wake-up time<input type='time' value='${wake}' data-c='setWake' style='width:100%'></label><p class='m'>Suggested pace from your current time to 10 pm: about 250 ml every ${interval?interval+' min':'—'}. Wake-up setting: ${wake}. This is a planning estimate, not a medical target.</p><div class='row' style='flex-wrap:nowrap'><button class='${D.waterReminder.enabled?'on':''}' style='flex:1' data-a='toggleWaterReminder'>${D.waterReminder.enabled?'Reminders on':'Enable reminders'}</button><button class='g' data-a='setWaterInterval,60'>60 min</button><button class='g' data-a='setWaterInterval,90'>90 min</button></div><div class='m' style='margin-top:.4rem'>Browser reminders require notification permission and the app to remain open in a browser tab. Background delivery is not guaranteed.</div></div>`;
}
const _wt=wt;
wt=function(n){_wt(n);if(D.waterReminder)D.waterReminder.lastAt=Date.now();save();};
async function toggleWaterReminder(){
  if(D.waterReminder.enabled){D.waterReminder.enabled=false;save();render();return;}
  if(!('Notification' in window)){toast('Browser notifications are not supported here.');return;}
  let permission=Notification.permission;
  if(permission==='default')permission=await Notification.requestPermission();
  if(permission!=='granted'){toast('Notification permission was not granted.');return;}
  D.waterReminder.enabled=true;D.waterReminder.lastAt=Date.now();save();render();toast('Water reminders enabled.');
}
function setWaterInterval(v){D.waterReminder.interval=+v||60;D.waterReminder.lastAt=Date.now();save();render();}
function setWake(v){if(/^([01]\d|2[0-3]):[0-5]\d$/.test(v))D.waterReminder.wake=v;save();render();}
function waterReminderTick(){
  const r=D.waterReminder;if(!r||!r.enabled||!('Notification' in window)||Notification.permission!=='granted')return;
  const current=new Date(),minsNow=current.getHours()*60+current.getMinutes(),wake=(r.wake||'08:00').split(':').map(Number),wakeM=(wake[0]||8)*60+(wake[1]||0);
  if(minsNow<wakeM||minsNow>=22*60)return;
  if(Date.now()-(r.lastAt||Date.now())<(r.interval||60)*60000)return;
  const F=D.f[today()]||{w:0},remaining=Math.max(0,(D.g.w||2500)-(F.w||0));
  if(!remaining){r.lastAt=Date.now();save();return;}
  const message=`${remaining} ml left to reach today's ${D.g.w||2500} ml goal. Consider a glass of water.`;
  try{if(navigator.serviceWorker&&navigator.serviceWorker.ready){navigator.serviceWorker.ready.then(reg=>reg.showNotification('MyFitness water reminder',{body:message,tag:'myfitness-water'})).catch(()=>new Notification('MyFitness water reminder',{body:message}));}else new Notification('MyFitness water reminder',{body:message});}catch(e){}
  r.lastAt=Date.now();save();
}
setInterval(waterReminderTick,60000);

// Weekly training summary uses multi-muscle tags; logged sets are shown, not inferred RIR-based hard sets.
function minutesBetween(a,b){if(!a||!b)return 0;let m=(+b.slice(0,2)*60+ +b.slice(3))-(+a.slice(0,2)*60+ +a.slice(3));if(m<0)m+=1440;return m;}
function weeklySummary(){
  const start=weekMonday(today()),sessions=D.s.filter(s=>s.date>=start&&s.date<=today());
  const cardio=D.c.filter(x=>x.date>=start&&x.date<=today());
  const gymMinutes=sessions.reduce((n,s)=>n+minutesBetween(s.in,s.out),0);
  const cardioMinutes=cardio.reduce((n,x)=>n+(+x.m||0),0);
  const counts={};let totalSets=0;
  for(const s of sessions)for(const e of (s.ex||[]))for(const set of (e.s||[])){
    if(set.w===''&&set.r==='')continue;totalSets++;
    for(const tag of muscleTags(e.n))counts[tag]=(counts[tag]||0)+1;
  }
  const weekStart=start;
  const prs=new Set();
  for(const s of sessions)for(const e of (s.ex||[])){
    const top=Math.max(0,...(e.s||[]).map(x=>+x.w||0));
    const previous=Math.max(0,...D.s.filter(old=>old.date<weekStart).flatMap(old=>(old.ex||[]).filter(x=>x.n===e.n).flatMap(x=>(x.s||[]).map(y=>+y.w||0))));
    if(top>previous&&top>0&&previous>0)prs.add(e.n);
  }
  const muscleRows=['Chest','Back','Lats','Shoulders','Biceps','Triceps','Quads','Hams & Glutes','Glutes','Calves','Core','Forearms','Hip flexors'].filter(x=>counts[x]);
  return `<div class='card'><h2>This week · ${start} to ${today()}</h2><div class='g2'><div><div class='m'>Workouts</div><div class='big'>${sessions.length}</div></div><div><div class='m'>Gym time</div><div class='big'>${Math.floor(gymMinutes/60)}h ${gymMinutes%60}m</div></div><div><div class='m'>Cardio</div><div class='big'>${cardioMinutes} min</div></div><div><div class='m'>Logged sets</div><div class='big'>${totalSets}</div></div><div><div class='m'>New exercise PRs</div><div class='big'>${prs.size}</div></div></div>${muscleRows.length?`<div style='margin-top:.7rem'><b>Sets by muscle involvement</b>${muscleRows.map(tag=>`<div class='bar'><span>${q(tag)}</span><div class='tr'><i style='width:${Math.min(100,counts[tag]*5)}%;background:var(--a)'></i></div><b>${counts[tag]}</b></div>`).join('')}</div>`:''}<p class='m'>Set counts include logged sets, not a verified count of hard sets: the app does not record reps in reserve (RIR). PRs compare top logged weight with earlier history.</p></div>`;
}
const _progWithWeekly=prog;
prog=function(){return weeklySummary()+_progWithWeekly().replace('Sets per muscle, last 7 days','Primary-category sets, last 7 days');};

// Refresh the service worker's offline shell and keep the app's existing layout.


function rollbackMerge(){
  const key=K+'.pre-merge-'+today(),raw=localStorage.getItem(key);
  if(!raw)return toast('No rollback snapshot is available for today.');
  if(!confirm('Restore the data snapshot from immediately before the last backup merge? Current data will be replaced by that snapshot.'))return;
  try{D=JSON.parse(raw);applyData();rebuild();refreshCur();save();render();toast('Pre-merge snapshot restored.');}
  catch(e){alert('Rollback snapshot could not be restored.');}
}
const _settWithRollback=sett;
sett=function(){const html=_settWithRollback();const key=K+'.pre-merge-'+today();return html+(localStorage.getItem(key)?`<div class='card'><h2>Restore point</h2><p class='m'>A local snapshot was saved before the last backup merge.</p><button class='g' style='width:100%' data-a='rollbackMerge'>Undo last merge</button></div>`:'');};
document.addEventListener('change',e=>{
  if(e.target&&e.target.id==='preCourse'){preCourse=e.target.value;preDay='0';render();}
  else if(e.target&&e.target.id==='preDay'){preDay=e.target.value;}
});

const _applyDataWithDefaults=applyData;
applyData=function(){
  const lib=Object.assign(clone(LIB0),D.lib||{});
  const plans=Object.assign(clone(REC),D.pl||{});
  setObj(LIB,lib);setObj(PL,plans);rebuild();
};
applyData();
refreshCur();
save();
render();
