/* Expanded MyFitness catalog. Source: user-provided Indian food + hypertrophy exercise reference.
   Only catalogue metadata is updated; saved workout and food log entries are not rewritten. */
(function(){
const foodReference={"Sabzis · Dry & Semi-Dry":[["Aloo Sabzi (Jeera / Dry Potato)","1 katori",135,2.2,21,4.8],["Aloo Gobi (Potato & Cauliflower)","1 katori",120,2.6,15.5,5.2],["Aloo Matar (Potato & Green Peas)","1 katori",130,3.5,18,4.8],["Aloo Methi (Potato & Fenugreek Leaves)","1 katori",125,3,16.5,5],["Aloo Baingan (Potato & Brinjal)","1 katori",115,2.2,14,5.5],["Aloo Shimla Mirch (Potato & Capsicum)","1 katori",115,2,15,5],["Baingan Bharta (Roasted Brinjal Mash)","1 katori",105,2.2,9.5,6.5],["Bharwa Baingan / Masala Brinjal","1 katori",130,2.8,11,8],["Bhindi Masala / Fry (Okra / Ladyfinger)","1 katori",110,2.5,9.5,6.8],["Gobi Masala (Cauliflower)","1 katori",95,2.5,8.5,5.5],["Patta Gobi / Cabbage Matar Sabzi","1 katori",85,2.2,9,4.5],["Lauki / Dudhi Sabzi (Bottle Gourd)","1 katori",70,1.5,6.5,4],["Tinda Sabzi (Apple Gourd)","1 katori",75,1.5,7,4.2],["Turai / Tori Sabzi (Ridge Gourd)","1 katori",70,1.4,6.5,4],["Karela Sabzi (Bitter Gourd)","1 katori",95,2,8,6],["Parwal Sabzi (Pointed Gourd)","1 katori",85,1.8,7.5,5],["Pumpkin / Kaddu Sabzi (Bhopla)","1 katori",90,1.5,12,4],["Gajar Matar (Carrot & Green Peas)","1 katori",105,2.8,13.5,4.2],["French Beans / Gawar (Cluster Beans)","1 katori",90,2.5,9.5,4.5],["Mix Veg Sabzi (Dry)","1 katori",115,3,12,6],["Kala Chana Dry Sabzi (Black Chickpeas)","1 katori",165,8.5,23,4.2],["Moong Sprouts Sabzi (Usal / Dry)","1 katori",130,8,17.5,3],["Soya Chunk Sabzi / Bhurji","1 katori",160,18,11,4.8],["Paneer Bhurji","1 katori",265,14.5,5.5,20.5],["Besan Pitla / Zunka","1 katori",165,6.5,18,7.5]],"Sabzis · Gravy & Curries":[["Tamatar Sev Sabzi / Tomato Curry","1 katori",115,2.5,12,6.2],["Dahi Aloo / Rasedar Aloo Tamatar","1 katori",130,2.5,17.5,5.5],["Matar Paneer","1 katori",240,11.5,11,16.5],["Palak Paneer","1 katori",225,12,8.5,16],["Paneer Butter Masala / Kadhai Paneer","1 katori",290,12,10.5,22],["Chole / Kabuli Chana Masala","1 katori",185,8.5,25,5.5],["Rajma Masala (Kidney Beans)","1 katori",180,8.5,24.5,5],["Kala Chana Curry (Rasedar)","1 katori",160,8,22,4.2],["Lobia / Chawli Curry (Black-Eyed Peas)","1 katori",165,8.5,23,4],["Mushroom Matar Masala","1 katori",135,4.5,11,8],["Malai Kofta / Veg Kofta Curry","1 katori",280,6.5,20,19.5],["Egg Curry (2 Eggs in Gravy)","1 katori",250,14,8,18],["Home-Style Chicken Curry","1 katori",230,22,6,13]],"Dals, Kadhi & Legumes":[["Toor / Arhar Dal (Plain Tadka)","1 katori",140,7,20,3.5],["Dal Fry / Dal Tadka (Restaurant/Rich)","1 katori",175,7.5,21,6.8],["Yellow Moong Dal","1 katori",130,7.5,18.5,2.8],["Green Moong Dal (Whole)","1 katori",145,8.5,20.5,3],["Masoor Dal (Red Lentil)","1 katori",135,7.5,19.5,3],["Chana Dal","1 katori",160,8.5,22,4.2],["Urad Dal / Dal Makhani (Home-Style)","1 katori",195,8,21,8.5],["Mix Dal (Panchratna Dal)","1 katori",145,7.5,20,3.8],["Gujarati / Maharashtrian Kadhi","1 katori",105,3.5,11,5.2],["Pakoda Kadhi (2 Pakodas)","1 katori",165,5,16.5,8.8],["Sambar (Mixed Veg & Toor Dal)","1 katori",115,4.5,16.5,3.2],["Rasam","1 katori",45,1.2,6.5,1.5]],"Breads, Rice & Grains":[["Whole Wheat Roti / Chapati (Plain)","1 medium roti (~35g)",105,3.2,20,1.2],["Roti with Ghee (1/2 tsp ghee)","1 medium roti",125,3.2,20,3.5],["Jowar Bhakri","1 medium bhakri (~50g)",120,3.5,24,0.8],["Bajra Bhakri","1 medium bhakri (~50g)",130,4,23.5,1.8],["Ragi / Nachni Bhakri","1 medium bhakri (~50g)",115,2.8,24,0.6],["Missi Roti (Besan + Wheat)","1 medium roti",145,5.5,21,4.2],["Plain Paratha (Triangle/Square)","1 piece (~60g)",195,4.5,28,7.2],["Aloo Paratha","1 piece (~100g)",260,5.5,38,9.5],["Gobi / Mooli Paratha","1 piece (~100g)",235,5.5,33,8.8],["Paneer Paratha","1 piece (~110g)",310,11.5,32,14.8],["Methi Thepla","1 medium piece",135,3.8,19.5,4.6],["Puri (Fried)","1 medium puri",110,2,13,5.5],["Steamed White Rice (Cooked)","1 katori (~150g)",195,4,43,0.4],["Steamed Brown Rice (Cooked)","1 katori (~150g)",185,4.2,38.5,1.4],["Jeera Rice","1 katori (~150g)",225,4.2,43,4],["Dal Khichdi (Toor / Moong)","1 katori (~150g)",185,6.5,30,4.2],["Veg Pulao","1 katori (~150g)",230,4.8,39,6],["Curd Rice (Dahi Bhaat)","1 katori (~150g)",205,6,34,4.8],["Chicken Biryani","1 plate (~250g)",440,24,48,16.5],["Veg Biryani","1 plate (~250g)",360,7.5,54,12.5]],"Breakfast & Tiffin":[["Kanda / Batata Poha","1 medium plate (~150g)",230,4,38,7],["Rava Upma (Suji)","1 katori (~150g)",210,4.8,32,6.8],["Idli (Steamed)","1 medium piece",65,2,13,0.4],["Medu Vada","1 piece",145,3.5,15,8],["Plain Dosa","1 medium dosa",140,3.2,23,3.8],["Masala Dosa","1 medium dosa",285,5.8,42,10.2],["Moong Dal Chilla (Plain)","1 medium chilla",125,6.8,17.5,3],["Besan Chilla (Veg)","1 medium chilla",135,6.2,16.5,4.8],["Sabudana Khichdi","1 katori (~150g)",290,3.5,46,10.5],["Rolled Oats (Cooked in Water)","1 katori (50g dry oats)",190,6.5,33,3.5],["Oats Smoothie (75g Oats, Milk, Dry Fruits)","1 large glass (400 ml)",680,22,108,19],["Brown / Whole Wheat Bread","1 slice",70,2.8,13,0.8],["White Bread","1 slice",75,2.2,14.5,0.9],["Peanut Butter","1 tbsp (15 g)",95,4,3.2,7.8]],"Protein Foods":[["Whole Egg (Boiled / Poached)","1 large egg",78,6.3,0.6,5.3],["Egg White (Boiled)","1 egg white",17,3.6,0.2,0.1],["Egg Omelette / Bhurji (2 Eggs, 1 tsp Oil)","2 eggs",195,12.6,1.5,15],["Soya Chunks (Dry Weight Before Boiling)","30 g (~1 small katori)",104,15.6,10,0.3],["Soya Granules (Dry Weight)","30 g",104,15.6,10,0.3],["Paneer (Fresh Cow/Buffalo Milk)","100 g",265,18,3.5,20],["Low-Fat Paneer","100 g",185,20,4,9.5],["Tofu (Soy Paneer)","100 g",120,13,2.5,6.5],["Curd / Dahi (Homemade Full Cream)","1 katori (100 g)",65,3.5,4.5,3.8],["Greek Yogurt / Hung Curd","1 katori (100 g)",95,8.5,4.5,4.5],["Chaas / Buttermilk (Homemade)","1 glass (250 ml)",55,2.5,3.5,2.5],["Amul Lassi (Packaged)","1 pack (250 ml)",200,5,32,5],["Milk (Toned / 3% Fat)","1 glass (250 ml)",150,8,12,8],["Milk (Skimmed / Double Toned)","1 glass (250 ml)",95,8.5,12.5,1.5],["Amul Cheese Slice / Cube","1 slice / cube (20 g)",68,4,0.8,5.4],["Chicken Breast (Boneless, Cooked)","100 g",165,31,0,3.6],["Chicken Thigh / Leg (Boneless, Cooked)","100 g",205,25,0,11],["Fish Fillet (Rohu / Pomfret / Surmai)","100 g",140,22,0,5.5],["Whey Protein Concentrate / Isolate","1 scoop (~30–33 g)",120,24,2.5,1.5],["Roasted Chana (Bhuna Chana)","1 katori (30 g)",110,6,18.5,1.5],["Roasted Peanuts (Singdana)","1 handful (25 g)",145,6.5,4.5,12]],"Dry Fruits, Seeds & Beverages":[["Morning Soaked Dry Fruit Mix","8 raisins, 4 cashews, 3 almonds, 2 figs",116,2.7,18.3,4.7],["Almonds (Badam, Soaked)","5 pieces (~6 g)",35,1.3,1.3,3],["Cashews (Kaju)","5 pieces (~8 g)",45,1.5,2.4,3.5],["Walnuts (Akhrot)","2 halves (~5 g)",33,0.8,0.7,3.2],["Raisins (Kishmish / Manuka)","10 pieces (~10 g)",30,0.3,7.8,0],["Dried Fig (Anjeer)","1 ring (~10 g)",28,0.4,6.5,0.1],["Dates (Khajoor)","2 medium pieces (~16 g)",45,0.4,12,0],["Chia / Flax / Pumpkin Seeds","1 tbsp (10 g)",52,2.2,3.5,3.5],["Pure Desi Ghee","1 tsp (5 g)",45,0,0,5],["Cooking Oil (Mustard/Sunflower/Olive)","1 tsp (5 ml)",45,0,0,5],["Chai (Milk + 1 tsp Sugar)","1 cup (150 ml)",70,2.2,9.5,2.5],["Black Coffee / Green Tea (Unsweetened)","1 cup (150 ml)",5,0.2,0.5,0],["Fresh Sugarcane Juice","1 glass (250 ml)",180,0.4,42,0.1],["Coconut Water (Nariyal Pani)","1 glass (250 ml)",48,0.5,10.5,0.2]],"Fruits & Snacks":[["Banana (Elaichi / Medium)","1 medium (~100 g)",105,1.3,27,0.4],["Apple","1 medium (~150 g)",80,0.4,21,0.2],["Papaya / Watermelon","1 katori (150 g)",55,0.8,13.5,0.2],["Mango (Alphonso / Kesar)","1 medium (~150 g)",110,1.2,26,0.5],["Guava (Peru)","1 medium (~100 g)",68,2.5,14,0.9],["Orange / Mosambi","1 medium (~130 g)",62,1.2,15,0.2],["Pomegranate (Anar)","1 katori seeds (100 g)",83,1.7,18.7,1.2],["Vada Pav","1 piece",260,5,38,10.5],["Samosa (Potato)","1 medium piece",270,4.5,29,15.5],["Pani Puri / Golgappa","1 plate (6 pieces)",180,3.5,28,6],["Bhel Puri","1 plate (~120 g)",220,5,36,6.5],["Maggi Noodles (Cooked, Plain)","1 packet (70 g dry)",295,6,44.5,10.5],["Roti Roll (Veg / Cheese & Sauces)","1 medium roll",240,7,28,11],["Egg Roll (1 Egg in Roti)","1 roll",265,10.5,26,13]]};
const exerciseReference={"Chest":[["Smith Machine Incline Chest Press",["Chest","Shoulders","Triceps"]],["Incline Dumbbell Press (Per Hand)",["Chest","Shoulders","Triceps"]],["Barbell / Smith Machine Flat Press",["Chest","Shoulders","Triceps"]],["Flat Dumbbell Press (Per Hand)",["Chest","Shoulders","Triceps"]],["Sitting Chest Press (Horizontal Grip)",["Chest","Triceps","Shoulders"]],["Sitting Chest Press (Vertical / Neutral Grip)",["Chest","Triceps","Shoulders"]],["Push-Ups (Standard / Weighted / Deficit)",["Chest","Triceps","Shoulders","Core"]],["Weighted Dips (Chest Lean)",["Chest","Triceps","Shoulders"]],["Pec Fly Machine (Pec Deck)",["Chest","Shoulders"]],["Cable Fly (Low-to-High / Mid)",["Chest"]]],"Back":[["Assisted Chin-Up / Pull-Up Machine",["Back","Lats","Biceps","Core"]],["Pull-Ups / Chin-Ups (Bodyweight / Weighted)",["Back","Lats","Biceps","Core"]],["Lat Pulldown (Neutral / V-Bar Grip)",["Back","Lats","Biceps"]],["Lat Pulldown (Wide Overhand Grip)",["Back","Lats"]],["Seated Rowing Machine (Chest-Supported)",["Back","Lats","Shoulders"]],["Seated Cable Row",["Back","Lats","Biceps"]],["Smith Machine Bent-Over Row",["Back","Lats","Core"]],["Single-Arm Dumbbell Row (Per Hand)",["Back","Lats","Biceps"]],["Straight-Arm Cable Lat Pullover",["Lats","Core"]],["Smith Machine / Dumbbell Shrugs",["Back"]]],"Shoulders":[["Machine Shoulder Press",["Shoulders","Triceps"]],["Smith Machine Seated Overhead Press",["Shoulders","Triceps","Core"]],["Seated Dumbbell Overhead Press (Per Hand)",["Shoulders","Triceps"]],["Cable Lateral Raise (Wrist-Height)",["Shoulders"]],["Dumbbell Lateral Raise (Per Hand)",["Shoulders"]],["Rear Delt Fly (Reverse Pec Deck)",["Shoulders","Back"]],["Rope Face Pulls",["Shoulders","Back"]]],"Quads":[["Smith Machine Squat",["Quads","Glutes","Core"]],["45° Leg Press",["Quads","Glutes","Adductors"]],["Barbell High-Bar Back Squat",["Quads","Glutes","Core"]],["Smith Machine / Dumbbell Bulgarian Split Squat",["Quads","Glutes"]],["Leg Extension Machine",["Quads"]]],"Hams & Glutes":[["Smith Machine / DB / Barbell Romanian Deadlift (RDL)",["Hams & Glutes","Glutes","Back"]],["Seated Leg Curl",["Hams & Glutes"]],["Smith Machine / Barbell Hip Thrust",["Glutes","Hams & Glutes"]],["Glute Bridge (Floor / Bench)",["Glutes","Core"]],["45° Back Extension (Glute/Ham Focus)",["Glutes","Hams & Glutes","Back"]],["Hip Abductor Machine",["Glutes"]],["Hip Adductor Machine",["Adductors"]]],"Biceps":[["Incline Dumbbell Curl (Per Hand)",["Biceps"]],["Bayesian Cable Curl",["Biceps"]],["Preacher Curl Machine",["Biceps"]],["Cable Straight-Bar / EZ-Bar Curl",["Biceps"]],["Dumbbell / Cable Rope Hammer Curl (Per Hand)",["Biceps","Forearms"]]],"Triceps":[["Smith Machine Close-Grip Bench Press",["Triceps","Chest","Shoulders"]],["Overhead Cable Triceps Extension",["Triceps"]],["Cable Triceps Pushdown (Rope or V-Bar)",["Triceps"]],["Single-Arm Cable Extension (Cross-Body)",["Triceps"]]],"Calves":[["45° Leg Press Calf Raise",["Calves"]],["Smith Machine Standing Calf Raise",["Calves"]],["Seated Calf Raise",["Calves"]]],"Core":[["Cable Rope Crunch",["Core"]],["Hanging Leg Raise / Assisted Machine Knee Raise",["Core"]],["Plank / RKC Plank",["Core"]]]};
const norm=s=>String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const copy=x=>JSON.parse(JSON.stringify(x));

// Merge all reference exercises into the existing library, keeping custom entries.
const lib=copy(LIB);
for(const [group,rows] of Object.entries(exerciseReference)){
  lib[group]=Array.isArray(lib[group])?lib[group]:[];
  for(const [name,tags] of rows){
    if(!lib[group].some(old=>norm(old)===norm(name)))lib[group].push(name);
    D.tags[name]=tags.slice();
  }
}
const corrected={
'Pec Fly (Machine)':['Chest','Shoulders'],'Incline DB Curl':['Biceps'],'DB Hammer Curl':['Biceps','Forearms'],'Hip Abduction':['Glutes'],'Hip Abduction Machine':['Glutes'],'Hip Adduction':['Adductors'],'Hip Adductor Machine':['Adductors'],'Smith Hip Thrust':['Glutes','Hams & Glutes'],'Plank':['Core'],'One-Arm DB Row':['Back','Lats','Biceps'],'Straight-Arm Pulldown':['Back','Lats'],'DB Bulgarian Split Squat':['Quads','Glutes'],'Incline DB Press':['Chest','Shoulders','Triceps'],'DB Bench Press':['Chest','Shoulders','Triceps'],
'Smith Incline Press':['Chest','Shoulders','Triceps'],'Vertical Chest Press':['Chest','Triceps','Shoulders'],
'Pec Fly (Machine)':['Chest','Shoulders'],'Cable Fly':['Chest'],
'Lat Pulldown':['Back','Lats','Biceps'],'Assisted Pull-Up':['Back','Lats','Biceps','Core'],
'Pull up':['Back','Lats','Biceps','Core'],'Seated Cable Row':['Back','Lats','Biceps'],
'One-Arm DB Row':['Back','Lats','Biceps'],'Straight-Arm Pulldown':['Lats','Core'],
'Shoulder Press Machine':['Shoulders','Triceps'],'Seated DB Shoulder Press':['Shoulders','Triceps'],
'DB Lateral Raise':['Shoulders'],'Cable Lateral Raise':['Shoulders'],
'Rear Delt Fly (Machine)':['Shoulders','Back'],'Face Pull':['Shoulders','Back'],
'Leg Press':['Quads','Glutes','Adductors'],'Smith Squat':['Quads','Glutes','Core'],
'Leg Extension':['Quads'],'DB Bulgarian Split Squat':['Quads','Glutes'],
'DB Romanian Deadlift':['Hams & Glutes','Glutes','Back'],'Seated Leg Curl':['Hams & Glutes'],
'Smith Hip Thrust':['Glutes','Hams & Glutes'],'Smith Calf Raise':['Calves'],
'Cable Crunch':['Core'],'Hanging Knee Raise':['Core','Hip flexors'],'Plank':['Core'],
'Incline DB Curl':['Biceps'],'DB Hammer Curl':['Biceps','Forearms'],'Cable Curl':['Biceps'],
'Cable Rope Pushdown':['Triceps'],'Overhead Triceps Extension':['Triceps'],
'Preacher Curl':['Biceps'],'Preacher Curl Machine':['Biceps']
};
Object.assign(D.tags,corrected);
for(const [name,tags] of Object.entries(D.tags))if(Array.isArray(tags))D.tags[name]=[...new Set(tags)];
setObj(LIB,lib);rebuild();D.lib=copy(LIB);

// Rebuild the visible catalogue into the reference categories, retaining unique legacy foods.
const previousFoodGroups=copy(FD),nextFD=copy(foodReference);
const canonicalAliases=new Set([
  'sabzi','rajma or chole','aloo sabzi','baingan bharta','tamatar sabzi',
  'bhindi masala','lauki sabzi','tinda sabzi','aloo gobi',
  'palak paneer palak sabzi','mix veg'
].map(norm));
const aliasTargets=new Set([
  'aloo sabzi jeera dry potato','baingan bharta roasted brinjal mash',
  'tamatar sev sabzi tomato curry','bhindi masala fry okra ladyfinger',
  'lauki dudhi sabzi bottle gourd','tinda sabzi apple gourd',
  'aloo gobi potato cauliflower','palak paneer','mix veg sabzi dry'
].map(norm));
const foodGroupMap={
  'Staples':'Breads, Rice & Grains','Protein':'Protein Foods',
  'Meals':'Sabzis · Dry & Semi-Dry','Dairy and drinks':'Protein Foods',
  'Fruit and dry fruit':'Fruits & Snacks','Snacks':'Fruits & Snacks'
};
const present=new Set(Object.values(nextFD).flat().map(row=>norm(row[0])));
for(const [oldGroup,rows] of Object.entries(previousFoodGroups)){
  const target=foodGroupMap[oldGroup]||'Other foods';
  nextFD[target]=Array.isArray(nextFD[target])?nextFD[target]:[];
  for(const row of rows){
    const key=norm(row[0]);
    if(!key||present.has(key)||canonicalAliases.has(key)||aliasTargets.has(key))continue;
    nextFD[target].push(row.slice());
    present.add(key);
  }
}
setObj(FD,nextFD);
Object.assign(MC,{Lats:'#38bdf8',Glutes:'#f87171',Forearms:'#c084fc',Adductors:'#fb923c','Hip flexors':'#f472b6'});
save();

// Searchable food selector on the Today page.
const oldToday=ftoday;
ftoday=function(){
 let html=oldToday();
 return html.replace("<select id='fsel' style='width:100%;margin-top:.5rem'","<input id='foodSearch' type='search' placeholder='Search foods: poha, dal, paneer…' style='width:100%;margin-top:.5rem'><select id='fsel' style='width:100%;margin-top:.35rem'");
};
document.addEventListener('input',e=>{
 if(e.target?.id==='foodSearch'){
  const select=$('#fsel');if(!select)return;const term=norm(e.target.value),all=ALL(),groups={};
  all.forEach((x,i)=>{if(!term||norm(x[1]+' '+x[0]).includes(term))(groups[x[0]]||=[]).push([i,x]);});
  const prev=select.value;
  select.innerHTML=Object.entries(groups).map(([g,items])=>`<optgroup label="${q(g)}">${items.map(([i,x])=>`<option value="${i}">${q(x[1])} (${q(x[2])})</option>`).join('')}</optgroup>`).join('');
  if([...select.options].some(o=>o.value===prev))select.value=prev;
  if(typeof fprev==='function')fprev();
 }
 if(e.target?.id==='foodCatalogSearch'||e.target?.id==='mfSearch'){
  const term=norm(e.target.value),cls=e.target.id==='mfSearch'?'.multi-food-item':'.food-catalog-item';
  document.querySelectorAll(cls).forEach(el=>el.style.display=!term||norm(el.dataset.search).includes(term)?'':'none');
  if(e.target.id==='foodCatalogSearch')document.querySelectorAll('.food-catalog-group').forEach(el=>{
   const visible=[...el.querySelectorAll('.food-catalog-item')].some(x=>x.style.display!=='none');
   el.style.display=visible?'':'none';if(term&&visible)el.open=true;
  });
 }
});

// Searchable, collapsible food catalogue.
foods=function(){
 const own=`<div class='card'><h2>Add your own food</h2><input id='nn' placeholder='Name' style='width:100%'><input id='nu' placeholder='Portion, e.g. 1 bowl' style='width:100%;margin-top:.5rem'><div class='g2'><input type='number' id='nk' placeholder='kcal'><input type='number' id='np' placeholder='Protein g'><input type='number' id='nc' placeholder='Carbs g'><input type='number' id='nf' placeholder='Fat g'></div><button class='p' data-a='addCf'>Save food</button></div>`;
 const cats=Object.entries(FD).map(([g,rows])=>`<details class='card food-catalog-group'><summary><b>${q(g)}</b> <span class='m'>${rows.length} foods</span></summary>${rows.map(x=>`<div class='row sb food-catalog-item' data-search="${q(g+' '+x[0])}" style='margin-top:.45rem;flex-wrap:nowrap'><div style='flex:1'><b>${q(x[0])}</b><div class='m'>${q(x[1])}</div></div><div class='m' style='text-align:right;flex:0 0 auto'>${x[2]} kcal<br>P ${x[3]} · C ${x[4]} · F ${x[5]}</div></div>`).join('')}</details>`).join('');
 const custom=D.cf.length?`<div class='card'><h2>My foods</h2>${D.cf.map((x,i)=>`<div class='row sb' style='margin-top:.4rem;flex-wrap:nowrap'><div style='flex:1'><b>${q(x[0])}</b><div class='m'>${q(x[1])}, ${x[2]} kcal, P ${x[3]} C ${x[4]} F ${x[5]}</div></div><button class='g' aria-label='Delete food' data-a='delCf,${i}'>✕</button></div>`).join('')}</div>`:'';
 return own+supMgr()+custom+`<div class='card'><h2>Food database</h2><input id='foodCatalogSearch' type='search' placeholder='Search all foods' style='width:100%'><p class='m'>${Object.values(FD).reduce((n,a)=>n+a.length,0)} reference foods in ${Object.keys(FD).length} categories. Values are approximate per listed portion.</p></div>`+cats+`<div class='m'>Nutrition varies with portion size, recipe, oil, and preparation.</div>`;
};

// Add search to multi-food logging.
multiFoodCard=function(){
 const all=ALL(),groups={};all.forEach((x,i)=>(groups[x[0]]||=[]).push([i,x]));
 return `<div class='card'><h2>Quick add multiple foods</h2><p class='m'>Select several foods; each starts at one portion.</p><div class='row' style='flex-wrap:nowrap'><select id='mfMeal' style='flex:1'>${['Breakfast','Lunch','Snack','Dinner'].map(m=>`<option ${m===am?'selected':''}>${m}</option>`).join('')}</select><input id='mfTime' type='time' value='${now()}' style='width:7rem;flex:0 0 auto'></div><input id='mfSearch' type='search' placeholder='Search foods' style='width:100%;margin-top:.5rem'><details style='margin-top:.5rem'><summary>Choose foods (${mfSelected.size} selected)</summary>${Object.entries(groups).map(([g,items])=>`<div style='margin-top:.5rem'><b>${q(g)}</b>${items.map(([i,x])=>`<label class='row multi-food-item' data-search="${q(g+' '+x[1])}" style='justify-content:flex-start;gap:.5rem;margin:.3rem 0'><input type='checkbox' ${mfSelected.has(i)?'checked':''} data-a='mfToggle,${i}'><span>${q(x[1])} <span class='m'>(${q(x[2])})</span></span></label>`).join('')}</div>`).join('')}</details><button class='p' data-a='addMultiFoods'>Add ${mfSelected.size} selected foods</button></div>`;
};

// Render scaled, coloured weekly bars. Tags affect attribution only, not saved log records.
weeklySummary=function(){
 const start=weekMonday(today()),sessions=D.s.filter(s=>s.date>=start&&s.date<=today()),cardio=D.c.filter(x=>x.date>=start&&x.date<=today());
 const gym=sessions.reduce((n,s)=>n+minutesBetween(s.in,s.out),0),cardioMinutes=cardio.reduce((n,x)=>n+(+x.m||0),0),counts={};let total=0;
 for(const s of sessions)for(const e of (s.ex||[]))for(const set of (e.s||[])){
  if(set.w===''&&set.r==='')continue;total++;
  for(const tag of muscleTags(e.n))counts[tag]=(counts[tag]||0)+1;
 }
 const prs=new Set();
 for(const s of sessions)for(const e of (s.ex||[])){
  const top=Math.max(0,...(e.s||[]).map(x=>+x.w||0));
  const prev=Math.max(0,...D.s.filter(old=>old.date<start).flatMap(old=>(old.ex||[]).filter(x=>x.n===e.n).flatMap(x=>(x.s||[]).map(y=>+y.w||0))));
  if(top>prev&&top>0&&prev>0)prs.add(e.n);
 }
 const rows=Object.entries(counts).sort((a,b)=>b[1]-a[1]),max=Math.max(1,...rows.map(x=>x[1]));
 const graph=rows.length?rows.map(([tag,n])=>{const color=MC[tag]||'#94a3b8',width=Math.max(2,Math.round(n/max*100));return `<div class='muscleBar'><div class='muscleBarHead'><span>${q(tag)}</span><b>${n} sets</b></div><div class='muscleTrack'><div class='muscleFill' style='width:${width}%;background:${color};box-shadow:0 0 10px ${color}55'></div></div></div>`;}).join(''):`<div class='m'>No workout sets logged this week yet.</div>`;
 return `<div class='card'><h2>This week · ${start} to ${today()}</h2><div class='g2'><div><div class='m'>Workouts</div><div class='big'>${sessions.length}</div></div><div><div class='m'>Gym time</div><div class='big'>${Math.floor(gym/60)}h ${gym%60}m</div></div><div><div class='m'>Cardio</div><div class='big'>${cardioMinutes} min</div></div><div><div class='m'>Logged sets</div><div class='big'>${total}</div></div><div><div class='m'>New exercise PRs</div><div class='big'>${prs.size}</div></div></div><div style='margin-top:.8rem'><b>Sets by muscle involvement</b><p class='m'>Bar length is relative to the highest muscle-group count this week.</p>${graph}</div><p class='m'>Compound exercises count toward each tagged muscle. These are logged sets, not verified hard sets; RIR is not tracked.</p></div>`;
};

// Include Adductors in the exercise editor's multi-muscle selector.
const oldEditor=exEd;
exEd=function(){let html=oldEditor();if(!html.includes("value='Adductors'"))html=html.replace("</select><span class='m'>Hold Ctrl","<option value='Adductors'>Adductors</option></select><span class='m'>Hold Ctrl");return html;};

document.head.insertAdjacentHTML('beforeend',`<style>
.muscleBar{margin:.65rem 0}.muscleBarHead{display:flex;justify-content:space-between;gap:.5rem;font-size:.9rem;margin-bottom:.25rem}
.muscleTrack{height:.85rem;border-radius:99px;background:var(--s2);overflow:hidden;border:1px solid var(--b)}
.muscleFill{height:100%;min-width:2px;border-radius:99px;transition:width .45s ease}
.food-catalog-group summary{cursor:pointer;padding:.2rem 0}.food-catalog-item{border-bottom:1px solid #ffffff12;padding:.3rem 0}
#foodSearch,#foodCatalogSearch,#mfSearch{background:var(--s);border-color:var(--r)}
</style>`);
save();render();
})();