/* Outils communs aux pages de la suite : images personnelles, dossier images/, phrases anglaises, voix, classe. Nécessite avatar-svg.js et stockage.js. */
// ---------- Commun à la suite : images personnelles, dossier images/, mots anglais ----------
function escapeHtml(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
let CUSTOM={};   // images personnelles du générateur de cartes (chargées par chargerSuite())
let FOLDER={};
const imgOf=k=>CUSTOM[k]||FOLDER[k]||(typeof EMBED_IMG!=='undefined'&&EMBED_IMG[k])||null;
const IMGBOX=(href)=>`<image href="${href}" x="-46" y="-46" width="92" height="92" preserveAspectRatio="xMidYMid meet"/>`;
const HOBBY_KEYS=['foot','danse','dessin','lecture','natation','equitation','musique','jeux'];
const SUBJECT_KEYS=['francais','maths','anglais','sciences','sport','histgeo','arts','musique'];
const PET_KEYS=['chien','chat','lapin','poisson','oiseau'];
function pic(key,v,bw){
  const c=imgOf(key+':'+v);
  if(c) return IMGBOX(c);
  if(key==='age') return cakeIcon(v);
  if(key==='brothers') return siblingsIcon(v,0);
  if(key==='sisters') return siblingsIcon(0,v);
  if(key==='favColor') return colorIcon(v,bw);
  if(key==='pet') return petIcon(v);
  if(key==='hobbies') return `<g transform="scale(2.3)">${HOBBY[v]||''}</g>`;
  if(key==='subject') return SUBJECTS[v]||UNKNOWN;
  return UNKNOWN;
}
function petIcon(p){
  if(PETS[p]) return `<g transform="translate(0,8) scale(.82)">${PETS[p]()}</g>`;
  return `<g transform="scale(2.2)" opacity=".35">${CAT.pet}</g><path d="M-30,-30 L30,30" stroke="#3B2A2A" stroke-width="5" stroke-linecap="round"/>`;
}
function siblingsPic(b,s){
  if(b==null && s==null) return UNKNOWN;
  b=b||0; s=s||0;
  const cb=imgOf('brothers:'+b), cs=imgOf('sisters:'+s);
  if(b>0 && s===0) return cb?IMGBOX(cb):siblingsIcon(b,0);
  if(s>0 && b===0) return cs?IMGBOX(cs):siblingsIcon(0,s);
  if(b===0 && s===0){ const c0=cb||cs; return c0?IMGBOX(c0):siblingsIcon(0,0); }
  if(cb||cs){ const half=(h,d,x)=>`<g transform="translate(${x},0) scale(.55)">${h?IMGBOX(h):d}</g>`; return half(cb,siblingsIcon(b,0),-26)+half(cs,siblingsIcon(0,s),26); }
  return siblingsIcon(b,s);
}
function hobbiesPic(h){
  h=(h||[]).slice(0,2);
  if(!h.length) return `<g transform="scale(2.2)" opacity=".35">${CAT.hobby}</g><path d="M-30,-30 L30,30" stroke="#3B2A2A" stroke-width="5" stroke-linecap="round"/>`;
  if(h.length===1) return pic('hobbies',h[0]);
  return `<g transform="translate(-25,0) scale(.58)">${pic('hobbies',h[0])}</g><g transform="translate(25,0) scale(.58)">${pic('hobbies',h[1])}</g>`;
}
// Un dessin -> image (data:) utilisable dans une balise <img>
function svgData(inner,vb='-55 -55 110 110'){
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`);
}
// Dossier images/ à côté de la page (sur GitHub) : même nommage que le générateur de cartes
function tryImg(src){
  return new Promise(res=>{ const im=new Image(); im.onload=()=>{ try{ const k=Math.min(1,500/Math.max(im.width,im.height)); const cv=document.createElement('canvas');
    cv.width=Math.max(1,Math.round(im.width*k)); cv.height=Math.max(1,Math.round(im.height*k)); cv.getContext('2d').drawImage(im,0,0,cv.width,cv.height); res(cv.toDataURL('image/png')); }catch(e){ res(null); } };
    im.onerror=()=>res(null); im.src=src; });
}
async function loadImagesFolder(keys){
  if(!/^https?:$/.test(location.protocol)) return 0;
  let n=0;
  for(const k of keys){ const stem=k.replace(':','-');
    for(const ext of ['png','jpg','jpeg','webp','svg']){ const url=await tryImg(`images/${stem}.${ext}`); if(url){ FOLDER[k]=url; n++; break; } } }
  return n;
}
const ALL_ANSWER_KEYS=[...[6,7,8,9,10].map(v=>'age:'+v),...[0,1,2,3].map(v=>'brothers:'+v),...[0,1,2,3].map(v=>'sisters:'+v),
  ...Object.keys(COLORS).map(v=>'favColor:'+v),...PET_KEYS.concat(['aucun']).map(v=>'pet:'+v),...HOBBY_KEYS.map(v=>'hobbies:'+v),...SUBJECT_KEYS.map(v=>'subject:'+v)];

// Mots, questions et réponses de la langue choisie (commun/langues.js) — dits à l'oral, jamais écrits pour les élèves
const QUESTION=LANG.q;
const reponse=(key,c)=>LANG.answer(key,c);
// ---------- Voix de la langue choisie (même choix de voix que What's missing?, mémorisé dans 'wm-voix' ou 'wm-voix-de'…) ----------
const VOIX=(()=>{
  const tts=window.speechSynthesis; let voices=[];
  const VKEY=LANG.code==='en'?'wm-voix':'wm-voix-'+LANG.code, RE=new RegExp('^'+LANG.code+'(-|_|$)','i');
  let S={accent:LANG.accents[0][0],gender:'F',voice:'',rate:0.85};
  try{ Object.assign(S,JSON.parse(localStorage.getItem(VKEY)||'{}')); }catch(e){}
  if(!LANG.accents.some(a=>a[0]===S.accent)) S.accent=LANG.accents[0][0];
  const FEM=/female|google us english|sonia|libby|maisie|hazel|susan|mia|abbi|bella|hollie|olivia|aria|jenny|michelle|zira|emma|ava|ashley|cora|elizabeth|jane|nancy|sara|amber|natasha|clara|emily|molly|samantha|karen|moira|tessa|fiona|kate|serena|victoria|allison|martha|stephanie|catherine|heather|linda|joanna|kimberly|salli|ivy|kendra|amy|nicole|zoe|evie|isla|leah|grace|freya|ruby/i;
  const MASC=/\bmale|ryan|george|thomas|alfie|elliot|ethan|noah|oliver|guy\b|davis|tony|jason|christopher|eric|roger|steffan|andrew|brian|mark\b|david|james|daniel|alex\b|fred\b|arthur|rishi|william|liam|connor|matthew|joey|justin|kevin|russell|brandon|ralph|aaron|tom\b|lee\b/i;
  const genderOf=v=>/female/i.test(v.name)?'F':MASC.test(v.name)?'M':FEM.test(v.name)?'F':'';
  const acc=v=>{ const r=(v.lang.split(/[-_]/)[1]||'').toUpperCase(); return LANG.accents.some(a=>a[0]===r)?r:'XX'; };
  function load(){ if(!tts) return; voices=tts.getVoices().filter(v=>RE.test(v.lang));
    const rank=v=>(acc(v)===S.accent?0:acc(v)==='XX'?80:40)+(genderOf(v)===S.gender?0:genderOf(v)?20:10)+(/natural/i.test(v.name)?0:/google/i.test(v.name)?1:2);
    voices.sort((a,b)=>rank(a)-rank(b)); }
  if(tts){ load(); tts.onvoiceschanged=load; }
  function say(text,done){
    if(!tts||!text){ if(done) done(); return; }
    if(!voices.length) load();
    if(!voices.length&&!say.warned){ say.warned=true; const n=document.createElement('div');
      n.textContent=`🔈 Aucune voix ${LANG.adj} n’est installée sur cet ordinateur : la prononciation sera fausse. (Ajoutez l’${LANG.nom==='français'?'e français':LANG.nom} dans les langues de l’ordinateur.)`;
      n.style.cssText='position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:99;background:#FFF3CD;color:#5A4500;border:2px solid #F0D27A;border-radius:12px;padding:10px 14px;font:600 .95rem system-ui,sans-serif;max-width:90vw;box-shadow:0 4px 14px rgba(0,0,0,.15);cursor:pointer';
      n.onclick=()=>n.remove(); document.body.appendChild(n); setTimeout(()=>n.remove(),9000); }
    tts.cancel(); const u=new SpeechSynthesisUtterance(text);
    const v=voices.find(x=>x.name===S.voice)||voices[0]; if(v) u.voice=v; u.lang=v?v.lang:LANG.code+'-'+S.accent; u.rate=+S.rate||0.85;
    if(done){ u.onend=done; u.onerror=done; } tts.speak(u);
  }
  return {say, ok:!!tts, disponible:()=>{ load(); return voices.length>0; }};
})();

// ---------- Les élèves de la classe (sur cet ordinateur) ----------
const EXEMPLE_CLASSE=[{"id": "ex01", "name": "Léa", "cfg": {"skin": 4, "eyes": "marron", "face": "grand", "hairColor": "noirs", "hairType": "boucles", "hairLen": "couettes", "top": "sweat", "topColor": "vert", "glasses": "non", "earrings": "non", "hand": "chat", "pet": "poisson", "hobbies": ["jeux", "lecture"], "bg": "nuages", "age": 9, "brothers": 1, "sisters": 1, "favColor": "blanc", "subject": "francais", "headband": "non"}}, {"id": "ex02", "name": "Noah", "cfg": {"skin": 7, "eyes": "bleus", "face": "surpris", "hairColor": "bruns", "hairType": "raides", "hairLen": "courts", "top": "pull", "topColor": "jaune", "glasses": "non", "earrings": "non", "hand": "livre", "pet": "lapin", "hobbies": ["musique", "equitation"], "bg": "jaune", "age": 9, "brothers": 0, "sisters": 0, "favColor": "vert", "subject": "maths", "headband": "non"}}, {"id": "ex03", "name": "Inès", "cfg": {"skin": 6, "eyes": "marron", "face": "cool", "hairColor": "noirs", "hairType": "raides", "hairLen": "queue", "top": "tshirt", "topColor": "violet", "glasses": "non", "earrings": "oui", "hand": "rien", "pet": "aucun", "hobbies": ["equitation", "dessin"], "bg": "vert", "age": 6, "brothers": 1, "sisters": 0, "favColor": "orange", "subject": "maths", "headband": "non"}}, {"id": "ex04", "name": "Adam", "cfg": {"skin": 2, "eyes": "verts", "face": "petit", "hairColor": "blonds", "hairType": "boucles", "hairLen": "courts", "top": "tshirt", "topColor": "noir", "glasses": "oui", "earrings": "non", "hand": "crayon", "pet": "chien", "hobbies": ["foot"], "bg": "bleu", "age": 8, "brothers": 0, "sisters": 0, "favColor": "jaune", "subject": "arts", "headband": "non"}}, {"id": "ex05", "name": "Jade", "cfg": {"skin": 0, "eyes": "noirs", "face": "cool", "hairColor": "roux", "hairType": "raides", "hairLen": "carre", "top": "robe", "topColor": "rose", "glasses": "non", "earrings": "oui", "hand": "ballon", "pet": "chat", "hobbies": ["natation", "foot"], "bg": "arcenciel", "age": 9, "brothers": 0, "sisters": 1, "favColor": "vert", "subject": "maths", "headband": "non"}}, {"id": "ex06", "name": "Sacha", "cfg": {"skin": 3, "eyes": "marron", "face": "petit", "hairColor": "bruns", "hairType": "raides", "hairLen": "carre", "top": "pull", "topColor": "blanc", "glasses": "oui", "earrings": "non", "hand": "baguette", "pet": "oiseau", "hobbies": ["equitation", "natation"], "bg": "rose", "age": 10, "brothers": 2, "sisters": 2, "favColor": "noir", "subject": "anglais", "headband": "non"}}, {"id": "ex07", "name": "Lina", "cfg": {"skin": 1, "eyes": "gris", "face": "surpris", "hairColor": "chatains", "hairType": "boucles", "hairLen": "chignon", "top": "tshirt", "topColor": "rouge", "glasses": "non", "earrings": "non", "hand": "chat", "pet": "poisson", "hobbies": ["lecture"], "bg": "lilas", "age": 8, "brothers": 0, "sisters": 0, "favColor": "jaune", "subject": "sciences", "headband": "non"}}, {"id": "ex08", "name": "Yanis", "cfg": {"skin": 5, "eyes": "verts", "face": "grand", "hairColor": "noirs", "hairType": "raides", "hairLen": "courts", "top": "sweat", "topColor": "bleu", "glasses": "non", "earrings": "non", "hand": "ballon", "pet": "chat", "hobbies": ["equitation"], "bg": "etoiles", "age": 10, "brothers": 0, "sisters": 1, "favColor": "violet", "subject": "sciences", "headband": "non"}}, {"id": "ex09", "name": "Chloé", "cfg": {"skin": 4, "eyes": "noirs", "face": "cool", "hairColor": "blonds", "hairType": "raides", "hairLen": "chignon", "top": "sweat", "topColor": "orange", "glasses": "non", "earrings": "non", "hand": "livre", "pet": "aucun", "hobbies": ["natation"], "bg": "nuages", "age": 10, "brothers": 3, "sisters": 0, "favColor": "vert", "subject": "sciences", "headband": "non"}}, {"id": "ex10", "name": "Malo", "cfg": {"skin": 6, "eyes": "gris", "face": "petit", "hairColor": "chatains", "hairType": "raides", "hairLen": "courts", "top": "tshirt", "topColor": "rouge", "glasses": "non", "earrings": "non", "hand": "crayon", "pet": "chien", "hobbies": ["jeux", "foot"], "bg": "etoiles", "age": 9, "brothers": 1, "sisters": 0, "favColor": "violet", "subject": "arts", "headband": "non"}}, {"id": "ex11", "name": "Aya", "cfg": {"skin": 1, "eyes": "bleus", "face": "grand", "hairColor": "bruns", "hairType": "boucles", "hairLen": "tresses", "top": "sweat", "topColor": "blanc", "glasses": "non", "earrings": "non", "hand": "baguette", "pet": "oiseau", "hobbies": ["musique", "natation"], "bg": "vert", "age": 9, "brothers": 0, "sisters": 1, "favColor": "bleu", "subject": "histgeo", "headband": "non"}}, {"id": "ex12", "name": "Gabriel", "cfg": {"skin": 2, "eyes": "marron", "face": "surpris", "hairColor": "bruns", "hairType": "raides", "hairLen": "courts", "top": "pull", "topColor": "orange", "glasses": "oui", "earrings": "non", "hand": "rien", "pet": "lapin", "hobbies": ["equitation"], "bg": "jaune", "age": 7, "brothers": 2, "sisters": 2, "favColor": "rouge", "subject": "histgeo", "headband": "non"}}, {"id": "ex13", "name": "Zoé", "cfg": {"skin": 3, "eyes": "marron", "face": "surpris", "hairColor": "noirs", "hairType": "boucles", "hairLen": "queue", "top": "robe", "topColor": "jaune", "glasses": "non", "earrings": "non", "hand": "rien", "pet": "chat", "hobbies": ["musique"], "bg": "bleu", "age": 6, "brothers": 1, "sisters": 1, "favColor": "rose", "subject": "musique", "headband": "non"}}, {"id": "ex14", "name": "Rayan", "cfg": {"skin": 0, "eyes": "marron", "face": "grand", "hairColor": "roux", "hairType": "raides", "hairLen": "courts", "top": "tshirt", "topColor": "noir", "glasses": "oui", "earrings": "non", "hand": "ballon", "pet": "poisson", "hobbies": ["equitation", "dessin"], "bg": "arcenciel", "age": 6, "brothers": 1, "sisters": 0, "favColor": "noir", "subject": "musique", "headband": "non"}}, {"id": "ex15", "name": "Louise", "cfg": {"skin": 5, "eyes": "bleus", "face": "cool", "hairColor": "blonds", "hairType": "raides", "hairLen": "longs", "top": "sweat", "topColor": "bleu", "glasses": "non", "earrings": "oui", "hand": "baguette", "pet": "lapin", "hobbies": ["jeux", "lecture"], "bg": "lilas", "age": 6, "brothers": 0, "sisters": 0, "favColor": "rose", "subject": "francais", "headband": "non"}}, {"id": "ex16", "name": "Nathan", "cfg": {"skin": 7, "eyes": "marron", "face": "petit", "hairColor": "bruns", "hairType": "boucles", "hairLen": "courts", "top": "tshirt", "topColor": "rose", "glasses": "non", "earrings": "non", "hand": "livre", "pet": "chien", "hobbies": ["lecture", "dessin"], "bg": "rose", "age": 6, "brothers": 1, "sisters": 1, "favColor": "rouge", "subject": "arts", "headband": "non"}}, {"id": "ex17", "name": "Maïssa", "cfg": {"skin": 7, "eyes": "marron", "face": "grand", "hairColor": "noirs", "hairType": "raides", "hairLen": "longs", "top": "pull", "topColor": "violet", "glasses": "non", "earrings": "non", "hand": "chat", "pet": "oiseau", "hobbies": ["lecture", "jeux"], "bg": "arcenciel", "age": 10, "brothers": 1, "sisters": 2, "favColor": "rouge", "subject": "musique", "headband": "non"}}, {"id": "ex18", "name": "Hugo", "cfg": {"skin": 2, "eyes": "gris", "face": "petit", "hairColor": "chatains", "hairType": "raides", "hairLen": "carre", "top": "sweat", "topColor": "vert", "glasses": "oui", "earrings": "non", "hand": "crayon", "pet": "aucun", "hobbies": ["danse"], "bg": "bleu", "age": 7, "brothers": 3, "sisters": 0, "favColor": "jaune", "subject": "maths", "headband": "non"}}, {"id": "ex19", "name": "Camille", "cfg": {"skin": 3, "eyes": "verts", "face": "surpris", "hairColor": "bruns", "hairType": "raides", "hairLen": "tresses", "top": "sweat", "topColor": "noir", "glasses": "non", "earrings": "oui", "hand": "livre", "pet": "chat", "hobbies": ["equitation", "danse"], "bg": "vert", "age": 8, "brothers": 1, "sisters": 1, "favColor": "blanc", "subject": "histgeo", "headband": "non"}}, {"id": "ex20", "name": "Ibrahim", "cfg": {"skin": 6, "eyes": "marron", "face": "cool", "hairColor": "noirs", "hairType": "boucles", "hairLen": "courts", "top": "pull", "topColor": "jaune", "glasses": "non", "earrings": "non", "hand": "rien", "pet": "aucun", "hobbies": ["foot", "musique"], "bg": "jaune", "age": 7, "brothers": 1, "sisters": 1, "favColor": "bleu", "subject": "histgeo", "headband": "non"}}, {"id": "ex21", "name": "Emma", "cfg": {"skin": 0, "eyes": "noirs", "face": "grand", "hairColor": "roux", "hairType": "raides", "hairLen": "chignon", "top": "robe", "topColor": "rouge", "glasses": "non", "earrings": "non", "hand": "crayon", "pet": "poisson", "hobbies": ["dessin", "danse"], "bg": "etoiles", "age": 7, "brothers": 0, "sisters": 1, "favColor": "bleu", "subject": "sciences", "headband": "non"}}, {"id": "ex22", "name": "Tom", "cfg": {"skin": 5, "eyes": "gris", "face": "surpris", "hairColor": "bruns", "hairType": "raides", "hairLen": "courts", "top": "pull", "topColor": "blanc", "glasses": "non", "earrings": "non", "hand": "baguette", "pet": "oiseau", "hobbies": ["foot"], "bg": "nuages", "age": 10, "brothers": 2, "sisters": 2, "favColor": "violet", "subject": "anglais", "headband": "non"}}];
function depuisAvatar(it){ const c=it.cfg||{}; return {id:it.id,name:it.name,cfg:c,photo:null,age:c.age??null,brothers:c.brothers??null,sisters:c.sisters??null,favColor:c.favColor??null,pet:c.pet??null,hobbies:(c.hobbies||[]).slice(0,2),subject:c.subject??null}; }
// Renvoie {eleves, source} : cartes d'identité, sinon classe d'avatars, sinon classe d'exemple
async function chargerSuite(){
  CUSTOM=await KV.get('cartesId_images',{}); CUSTOM_IMG=CUSTOM;
  let a=await KV.get('cartesId_cartes',[]);
  if(a.length) return {eleves:a, source:'cartes'};
  let b=[]; try{ b=JSON.parse(localStorage.getItem('avatarKawaiClasse')||'[]'); }catch(e){}
  if(b.length) return {eleves:b.map(depuisAvatar), source:'avatars'};
  return {eleves:EXEMPLE_CLASSE.map(depuisAvatar), source:'exemple'};
}
// Lien « accueil » selon le mode (?mode=eleve ou ?mode=prof)
const MODE_SUITE=new URLSearchParams(location.search).get('mode')||'eleve';

// ---------- Les jeux What's missing? comme familles d'images (Shuffle, I have… Who has…?) ----------
// Jeux du dossier whats-missing/ (jeux.json, en ligne) et jeux importés (📥) sur cet ordinateur.
function wmDataOf(html){ const m=(html||'').match(/<script type="application\/json" id="wm-data">([\s\S]*?)<\/script>/); if(!m) return null; try{ return JSON.parse(m[1]); }catch(e){ return null; } }
async function chargerJeuxWM(){
  const out=[], seen=new Set();
  const add=(titre,icone,html,cle)=>{
    const d=wmDataOf(html); if(!d||!Array.isArray(d.cards)) return;
    if((d.lang||'en')!==LANGUE_CODE) return;   // un jeu dans une autre langue n'est pas proposé
    const items=d.cards.filter(c=>c.src&&/^(data:|https?:)/.test(c.src)).map((c,i)=>({id:'wm:'+cle+':'+i, src:c.src, np:(c.label||'').trim(), say:(c.label||'').trim()}));
    const nom=(titre||d.title||'jeu').trim(); if(!items.length||seen.has(nom.toLowerCase())) return; seen.add(nom.toLowerCase());
    out.push({id:'wm:'+cle, nom:(icone||'🙈')+' '+nom, wm:true, items});
  };
  try{ const r=await fetch('whats-missing/jeux.json',{cache:'no-store'});
    if(r.ok) for(const j of (await r.json())){ try{ add(j.titre,j.icone,await (await fetch('whats-missing/'+encodeURI(j.fichier))).text(),j.fichier); }catch(e){} } }catch(e){}
  for(const j of await KV.get('wm_importes',[])) add(j.titre,j.icone,j.html,j.id);
  return out;
}

// Même image dans deux familles (ex. « a dog » et « dog », « seven » et « 7 years old ») : une seule fois dans un jeu
function cleMot(s){
  const N={one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
  let k=String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
  k=k.replace(/^(a|an|the|playing|i like) /,'').replace(/ years? old$/,'').replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/g,m=>N[m]);
  const A={'mathematics':'maths','math':'maths','physical education':'pe','p e':'pe','visual art':'art','history and geography':'history','arts':'art','1 brother':'brother','1 sister':'sister','an instrument':'music','instrument':'music','video games':'video games','board games':'board game'};
  return A[k]||k;
}
