/* Moteur de dessin commun à la suite « Mon avatar kawaï » : avatars, pictogrammes des cartes, animaux, loisirs, matières. */
// ---------- Palettes ----------
const SKINS = ['#FCE3D3','#F6D0B1','#EDBB94','#D9A07A','#C1855E','#A2683F','#7E4D2C','#5C3720'];
const HAIR  = {blonds:'#F2CF6B', chatains:'#9A6332', bruns:'#5E3B22', noirs:'#2A2321', roux:'#D7652A'};
const EYES  = {bleus:'#3E8EDB', verts:'#3FA65A', marron:'#7A4A28', noirs:'#2A2321', gris:'#8C9BA6'};
const COLORS= {rouge:'#E74C3C', bleu:'#3B7DD8', vert:'#3DAA5C', jaune:'#F5C842', rose:'#F48FB1',
               violet:'#9B6BD3', orange:'#F39237', noir:'#3A3A3A', blanc:'#F7F7F7'};
const INK = '#3B2A2A';

const DEFAULT = {skin:1, eyes:'marron', face:'grand', hairColor:'bruns', hairType:'raides', hairLen:'courts',
  top:'tshirt', topColor:'bleu', glasses:'non', earrings:'non', headband:'non', age:null, brothers:null, sisters:null, favColor:null, subject:null, hand:'rien', pet:'aucun', hobbies:[], bg:'rose'};

// ---------- Outils couleur ----------
function shade(hex, f){
  const n = parseInt(hex.slice(1),16);
  let r=(n>>16)&255, g=(n>>8)&255, b=n&255;
  r=Math.max(0,Math.min(255,Math.round(r*f))); g=Math.max(0,Math.min(255,Math.round(g*f))); b=Math.max(0,Math.min(255,Math.round(b*f)));
  return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);
}
function starPath(cx,cy,R,r,n=5,rot=-90){
  let d='';
  for(let i=0;i<n*2;i++){
    const a=(rot+i*180/n)*Math.PI/180, rad=i%2?r:R;
    d+=(i?'L':'M')+(cx+rad*Math.cos(a)).toFixed(1)+','+(cy+rad*Math.sin(a)).toFixed(1);
  }
  return d+'Z';
}
function sparkle(cx,cy,s,col){
  return `<path d="M${cx},${cy-s} Q${cx+s*.18},${cy-s*.18} ${cx+s},${cy} Q${cx+s*.18},${cy+s*.18} ${cx},${cy+s} Q${cx-s*.18},${cy+s*.18} ${cx-s},${cy} Q${cx-s*.18},${cy-s*.18} ${cx},${cy-s}Z" fill="${col}"/>`;
}

// ---------- Fonds ----------
const DOTS=[[30,40],[90,20],[150,60],[260,30],[340,70],[380,150],[20,140],[60,230],[350,250],[380,330],[25,320],[120,395],[300,400],[220,12]];
function background(bg){
  const plain={rose:'#FDE2EA', bleu:'#DCEEFB', vert:'#DFF5E3', jaune:'#FFF2C6', lilas:'#ECE2FA'};
  if(plain[bg]){
    return `<rect width="400" height="420" fill="${plain[bg]}"/>`+
      DOTS.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?6:10}" fill="#fff" opacity=".55"/>`).join('');
  }
  if(bg==='arcenciel'){
    const cols=['#F28B82','#F7B267','#F7DC6F','#8FD694','#7FB8F0','#B39DDB'];
    let s=`<rect width="400" height="420" fill="#EAF6FF"/>`;
    cols.forEach((c,i)=>{ const R=230-i*20; s+=`<path d="M${200-R},330 A${R},${R} 0 0 1 ${200+R},330" fill="none" stroke="${c}" stroke-width="20" opacity=".8"/>`; });
    s+=`<g fill="#fff"><circle cx="-10" cy="330" r="34"/><circle cx="34" cy="338" r="28"/><circle cx="410" cy="330" r="34"/><circle cx="366" cy="338" r="28"/></g>`;
    return s;
  }
  if(bg==='etoiles'){
    let s=`<rect width="400" height="420" fill="#2E3F74"/>`;
    const P=[[40,50,12],[110,25,7],[300,40,10],[360,95,14],[30,160,8],[370,200,7],[60,290,11],[345,300,9],[160,18,5],[250,20,6],[20,390,7],[380,400,8]];
    P.forEach(([x,y,r])=>{ s+=`<path d="${starPath(x,y,r,r*.45)}" fill="#FFE27A"/>`; });
    [[80,110],[230,60],[330,160],[15,240],[390,260],[100,360]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".8"/>`);
    return s;
  }
  if(bg==='nuages'){
    const cloud=(x,y,k)=>`<g fill="#fff" transform="translate(${x},${y}) scale(${k})"><circle cx="0" cy="0" r="22"/><circle cx="24" cy="-10" r="26"/><circle cx="50" cy="0" r="20"/><rect x="0" y="0" width="50" height="20"/></g>`;
    return `<rect width="400" height="420" fill="#BDE3FA"/>`+cloud(20,70,1)+cloud(300,50,.9)+cloud(330,240,.8)+cloud(10,250,.7)+cloud(150,22,.6);
  }
  return `<rect width="400" height="420" fill="#fff"/>`;
}

// ---------- Styles de dessin (contours et dégradés) ----------
let UID=0;
const OL=(f,w=3)=>`fill="${f}" stroke="${shade(f,.6)}" stroke-width="${w}" stroke-linejoin="round"`;
const OLG=(id,base,w=3)=>`fill="url(#${id})" stroke="${shade(base,.6)}" stroke-width="${w}" stroke-linejoin="round"`;
function defs(cfg,u){
  const sk=SKINS[cfg.skin], h=HAIR[cfg.hairColor], c=COLORS[cfg.topColor], e=EYES[cfg.eyes];
  return `<defs>
  <radialGradient id="${u}skin" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="${shade(sk,1.05)}"/><stop offset=".72" stop-color="${sk}"/><stop offset="1" stop-color="${shade(sk,.88)}"/></radialGradient>
  <linearGradient id="${u}hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(h,1.2)}"/><stop offset=".45" stop-color="${h}"/><stop offset="1" stop-color="${shade(h,.8)}"/></linearGradient>
  <linearGradient id="${u}cloth" x1="0" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="${shade(c,1.1)}"/><stop offset="1" stop-color="${shade(c,.86)}"/></linearGradient>
  <linearGradient id="${u}iris" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(e,.5)}"/><stop offset=".55" stop-color="${e}"/><stop offset="1" stop-color="${shade(e,1.35)}"/></linearGradient>
  </defs>`;
}
function armLine(d,col,w=20){
  return `<path d="${d}" fill="none" stroke="${shade(col,.6)}" stroke-width="${w+6}" stroke-linecap="round"/>`+
         `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
}

// ---------- Cheveux ----------
const CAP = 'M101,194 C93,108 140,66 200,66 C260,66 307,108 299,194 L284,194 C283,154 271,134 257,127 C241,142 216,142 200,130 C184,143 151,143 136,129 C125,141 118,162 116,194 Z';
function curls(points,r,u,c){
  return points.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" ${OLG(u+'hair',c,2.5)}/>`).join('');
}
function strands(list,c){
  return `<g fill="none" stroke="${shade(c,.72)}" stroke-width="2.5" stroke-linecap="round">`+list.map(d=>`<path d="${d}"/>`).join('')+`</g>`;
}

// --- Cheveux crépus, ras, nattes, dreadlocks, afro ---
const CLOSE='M106,186 C100,110 146,76 200,76 C254,76 300,110 294,186 L284,184 C282,152 272,134 256,126 Q200,116 144,126 C128,134 118,152 116,184 Z';
const SHORTCOILY='M100,194 C92,98 140,56 200,56 C260,56 308,98 300,194 L286,194 C284,160 274,136 258,127 Q200,115 142,127 C126,136 116,160 114,194 Z';
function arcPts(cx,cy,rx,ry,t0,t1,step){ const p=[]; for(let t=t0;t>=t1;t-=step){ const a=t*Math.PI/180; p.push([cx+rx*Math.cos(a),cy-ry*Math.sin(a)]); } return p; }
function coilsFront(u,c){
  let s=curls(arcPts(200,168,97,96,196,-16,9),13,u,c);
  s+=curls(arcPts(200,166,80,78,150,30,12),12,u,c);
  const f=[]; for(let x=142;x<=258;x+=13) f.push([x,129+Math.abs(x-200)*0.03]);
  s+=curls(f,10,u,c);
  return s+`<path d="M150,96 Q200,72 252,96" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".28"/>`;
}
function shortCoilyFront(u,c){
  let s=`<path d="${SHORTCOILY}" ${OLG(u+'hair',c)}/>`;
  s+=curls(arcPts(200,166,100,110,196,-16,8),12,u,c);
  const g=[]; for(let y=74;y<=112;y+=15) for(let x=128+((y-74)/15%2)*8;x<=272;x+=16){ if(((x-200)/96)**2+((y-150)/92)**2<0.95) g.push([x,y]); }
  s+=curls(g,11,u,c);
  const f=[]; for(let x=146;x<=254;x+=12) f.push([x,127]);
  s+=curls(f,9,u,c);
  return s+`<path d="M152,90 Q200,64 250,90" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".28"/>`;
}
function rasFront(u,c){
  let s=`<path d="${CLOSE}" ${OLG(u+'hair',c)}/>`;
  let d='';
  for(let y=88;y<=180;y+=11) for(let x=112+((y/11)%2)*5;x<=288;x+=11){
    const inHead=((x-200)/92)**2+((y-168)/90)**2<0.92;
    const above= y<120 || ((x<124||x>276) && y<180);
    if(inHead&&above) d+=`M${x},${y}h0.1 `;
  }
  s+=`<path d="${d}" stroke="${shade(c,.68)}" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>`;
  return s+`<path d="M150,96 Q200,80 250,96" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".25"/>`;
}
function nattesFront(cfg,u,c){
  const scalp=shade(SKINS[cfg.skin],.84);
  let s=`<path d="${CLOSE}" fill="${scalp}" stroke="${shade(c,.6)}" stroke-width="3" stroke-linejoin="round"/>`;
  const rows=['M122,176 Q108,124 132,94','M146,127 Q134,102 154,84','M173,121 Q166,98 178,80','M200,118 L200,78','M227,121 Q234,98 222,80','M254,127 Q266,102 246,84','M278,176 Q292,124 268,94'];
  rows.forEach(d=>{
    s+=`<path d="${d}" fill="none" stroke="${shade(c,.55)}" stroke-width="16" stroke-linecap="round"/>`+
       `<path d="${d}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/>`+
       `<path d="${d}" fill="none" stroke="${shade(c,.7)}" stroke-width="11" stroke-dasharray="2.5 5"/>`+
       `<path d="${d}" fill="none" stroke="#fff" stroke-width="2" opacity=".25" stroke-dasharray="3 5"/>`;
  });
  return s;
}
function loc(d,c,w=13){
  return `<path d="${d}" fill="none" stroke="${shade(c,.55)}" stroke-width="${w+5}" stroke-linecap="round"/>`+
         `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`+
         `<path d="${d}" fill="none" stroke="${shade(c,.72)}" stroke-width="${w}" stroke-dasharray="2 6"/>`;
}
function dreadsBack(c){
  let s='';
  for(let x=96;x<=304;x+=17){ const k=(x-200)/104; s+=loc(`M${x},140 Q${x+8*k+4},220 ${x+14*k},${292+Math.abs(k)*6}`,c,14); }
  return s;
}
function dreadsFront(u,c){
  let s=`<path d="${SHORTCOILY}" ${OLG(u+'hair',c)}/>`;
  ['M124,168 Q110,120 134,90','M148,124 Q134,98 156,74','M174,120 Q166,92 180,66','M200,118 L200,62','M226,120 Q234,92 220,66','M252,124 Q266,98 244,74','M276,168 Q290,120 266,90'].forEach(d=>s+=loc(d,c,13));
  [[104,150,98,282],[118,150,114,292],[296,150,302,282],[282,150,286,292]].forEach(([x1,y1,x2,y2])=>s+=loc(`M${x1},${y1} Q${(x1+x2)/2+(x1<200?-4:4)},${(y1+y2)/2} ${x2},${y2}`,c,13));
  s+=loc('M158,104 Q150,122 146,142',c,12)+loc('M242,104 Q250,122 254,142',c,12);
  return s;
}
function afroBack(u,c){
  let s=`<ellipse cx="200" cy="132" rx="126" ry="104" ${OLG(u+'hair',c)}/>`;
  s+=curls(arcPts(200,132,126,104,360,0,11),20,u,c);
  return s;
}
function puffs(u,c){
  let s='';
  [[78,150],[322,150]].forEach(([x,y])=>{
    s+=`<circle cx="${x}" cy="${y}" r="34" ${OLG(u+'hair',c)}/>`;
    s+=curls(arcPts(x,y,32,32,360,0,30),10,u,c);
  });
  return s;
}
function headband(cfg){
  if(!cfg.headband || cfg.headband==='non') return '';
  const col=COLORS[cfg.headband]||'#F48FB1', y = ['ras','nattes'].includes(cfg.hairLen)?84:74;
  const d=`M108,170 Q108,${y+6} 200,${y} Q292,${y+6} 292,170`;
  return `<path d="${d}" fill="none" stroke="${shade(col,.6)}" stroke-width="15" stroke-linecap="round"/>`+
         `<path d="${d}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round"/>`+
         `<path d="M140,${y+22} Q200,${y-2} 260,${y+22}" fill="none" stroke="#fff" stroke-width="2.5" opacity=".5"/>`;
}
function hairBack(cfg,u){
  const c=HAIR[cfg.hairColor], hs=OLG(u+'hair',c), curly=cfg.hairType!=='raides', kinky=cfg.hairType==='crepus', L=cfg.hairLen;
  let s='';
  if(L==='afro') return afroBack(u,c);
  if(L==='dreads') return dreadsBack(c);
  if(L==='couettes' && kinky) return puffs(u,c);
  if(L==='longs'){
    s+=`<path d="M97,175 C90,94 140,62 200,62 C260,62 310,94 303,175 L312,300 Q302,316 284,310 Q270,318 256,308 L144,308 Q130,318 116,310 Q98,316 88,300 Z" ${hs}/>`;
    if(curly){
      const pts=[]; for(let y=182;y<=300;y+=21){ pts.push([92,y],[308,y]); }
      for(let x=112;x<=288;x+=29) pts.push([x,308]);
      s+=curls(pts,20,u,c);
    } else s+=strands(['M112,200 Q104,250 108,300','M290,200 Q298,250 292,300'],c);
  }
  if(L==='carre'){
    s+=`<path d="M98,175 C91,96 140,63 200,63 C260,63 309,96 302,175 L308,248 Q302,264 284,260 L116,260 Q98,264 92,248 Z" ${hs}/>`;
    if(curly){
      const pts=[]; for(let y=182;y<=250;y+=22){ pts.push([94,y],[306,y]); }
      s+=curls(pts,19,u,c);
    }
  }
  if(L==='queue'){
    s+=`<path d="M262,96 Q354,76 344,194 Q338,242 304,232 Q328,172 282,128 Z" ${hs}/>`;
    if(curly) s+=curls([[300,104],[324,124],[340,152],[340,182],[328,210],[310,228]],19,u,c);
    else s+=strands(['M300,110 Q330,150 316,214','M286,118 Q312,160 304,220'],c);
  }
  if(L==='couettes'){
    if(curly){
      s+=curls([[86,160],[72,188],[74,218],[86,246],[100,266]],19,u,c);
      s+=curls([[314,160],[328,188],[326,218],[314,246],[300,266]],19,u,c);
    }else{
      s+=`<path d="M110,138 Q54,150 62,234 Q68,276 96,272 Q84,214 114,170 Z" ${hs}/>`;
      s+=`<path d="M290,138 Q346,150 338,234 Q332,276 304,272 Q316,214 286,170 Z" ${hs}/>`;
      s+=strands(['M98,160 Q76,200 84,256','M302,160 Q324,200 316,256'],c);
    }
  }
  if(L==='chignon'){
    if(curly) s+=curls([[180,46],[200,34],[220,46],[188,62],[212,62],[200,52]],19,u,c);
    else{
      s+=`<circle cx="200" cy="50" r="32" ${hs}/>`;
      s+=strands(['M180,50 Q200,36 220,52','M178,64 Q200,52 222,66'],c);
    }
  }
  if(L==='courts' && curly && !kinky) s+=curls([[100,198],[300,198]],16,u,c);
  return s;
}
function braid(x,u,c,dir){
  let s='';
  for(let i=0;i<6;i++){
    const y=212+i*19, ox=(i%2?3:-3)*dir;
    s+=`<ellipse cx="${x+ox}" cy="${y}" rx="14" ry="12" transform="rotate(${(i%2?28:-28)} ${x+ox} ${y})" ${OLG(u+'hair',c,2.5)}/>`;
  }
  s+=`<path d="M${x-8},322 L${x},346 L${x+8},322 Z" ${OLG(u+'hair',c,2.5)}/>`;
  s+=`<rect x="${x-10}" y="314" width="20" height="9" rx="4" ${OL('#F06292',2)}/>`;
  return s;
}
function hairFront(cfg,u){
  const c=HAIR[cfg.hairColor], hs=OLG(u+'hair',c), curly=cfg.hairType!=='raides', kinky=cfg.hairType==='crepus', L=cfg.hairLen;
  let s='';
  if(L==='ras') return rasFront(u,c);
  if(L==='nattes') return nattesFront(cfg,u,c);
  if(L==='dreads') return dreadsFront(u,c);
  if(L==='afro' || (kinky && L==='courts')) return shortCoilyFront(u,c);
  if(L==='courts' && !curly) s+=`<path d="M194,70 Q200,40 226,50 Q212,56 210,70 Z" ${hs}/>`;
  s+=`<path d="${CAP}" ${hs}/>`;
  if(kinky){
    s+=coilsFront(u,c);
    if(L==='longs') s+=curls([[104,214],[101,240],[104,266],[296,214],[299,240],[296,266]],14,u,c);
    if(L==='carre') s+=curls([[104,214],[102,240],[298,214],[298,240]],14,u,c);
  }else if(curly){
    const pts=[];
    for(let t=194;t>=-14;t-=16){ const a=t*Math.PI/180; pts.push([200+97*Math.cos(a),168-95*Math.sin(a)]); }
    s+=curls(pts,22,u,c);
    s+=curls([[148,126],[176,120],[204,118],[232,121],[256,128]],18,u,c);
    if(L==='longs') s+=curls([[104,214],[101,240],[104,266],[296,214],[299,240],[296,266]],16,u,c);
    if(L==='carre') s+=curls([[104,214],[102,240],[298,214],[298,240]],16,u,c);
    s+=`<path d="M150,100 Q200,74 252,100" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".3"/>`;
  }else{
    s+=strands(['M168,76 Q156,104 150,128','M204,70 Q206,100 200,127','M238,78 Q250,104 255,124','M128,112 Q120,150 118,188','M272,112 Q280,150 282,188'],c);
    s+=`<path d="M138,104 Q200,68 264,104 Q200,84 138,104 Z" fill="#fff" opacity=".38"/>`;
    if(L==='longs'){
      s+=`<path d="M104,170 C100,220 102,262 96,304 Q110,312 124,302 C120,262 118,222 120,182 Z" ${hs}/>`;
      s+=`<path d="M296,170 C300,220 298,262 304,304 Q290,312 276,302 C280,262 282,222 280,182 Z" ${hs}/>`;
      s+=strands(['M110,200 Q108,250 106,296','M290,200 Q292,250 294,296'],c);
    }
    if(L==='carre'){
      s+=`<path d="M103,170 C99,205 97,234 94,252 Q110,264 130,254 C123,228 120,204 120,184 Z" ${hs}/>`;
      s+=`<path d="M297,170 C301,205 303,234 306,252 Q290,264 270,254 C277,228 280,204 280,184 Z" ${hs}/>`;
      s+=strands(['M110,196 Q106,226 104,250','M290,196 Q294,226 296,250'],c);
    }
  }
  if(L==='tresses'){ s+=braid(104,u,c,-1)+braid(296,u,c,1); }
  if(L==='queue') s+=`<circle cx="272" cy="104" r="10" ${OL('#F06292',2.5)}/>`;
  if(L==='couettes' && !kinky) s+=`<circle cx="106" cy="150" r="10" ${OL('#F06292',2.5)}/><circle cx="294" cy="150" r="10" ${OL('#F06292',2.5)}/>`;
  if(L==='chignon') s+=`<path d="M176,82 Q200,72 224,82" fill="none" stroke="#F06292" stroke-width="8" stroke-linecap="round"/>`;
  return s;
}

// ---------- Visage ----------
function eye(cx,cy,u,k=1,side=1){
  const lash=`M${cx-16*k},${cy-6*k} Q${cx},${cy-24*k} ${cx+16*k},${cy-6*k}`;
  const fx=cx+side*15*k, fy=cy-9*k;
  return `<ellipse cx="${cx}" cy="${cy}" rx="${14*k}" ry="${17*k}" fill="${INK}"/>`+
    `<ellipse cx="${cx}" cy="${cy+3*k}" rx="${10.5*k}" ry="${12.5*k}" fill="url(#${u}iris)"/>`+
    `<ellipse cx="${cx}" cy="${cy+4*k}" rx="${5*k}" ry="${6.5*k}" fill="#140F0F"/>`+
    `<ellipse cx="${cx-5*k}" cy="${cy-6*k}" rx="${5.5*k}" ry="${6.5*k}" fill="#fff"/>`+
    `<circle cx="${cx+5*k}" cy="${cy+8*k}" r="${2.4*k}" fill="#fff"/>`+
    `<path d="M${cx-7*k},${cy+12*k} Q${cx},${cy+15*k} ${cx+7*k},${cy+12*k}" fill="none" stroke="#fff" stroke-width="${1.6*k}" opacity=".55" stroke-linecap="round"/>`+
    `<path d="${lash}" fill="none" stroke="${INK}" stroke-width="${4.5*k}" stroke-linecap="round"/>`+
    `<path d="M${fx-side*3*k},${fy+2*k} L${fx+side*5*k},${fy-5*k}" stroke="${INK}" stroke-width="${3.2*k}" stroke-linecap="round"/>`;
}
function face(cfg,u){
  const sk=SKINS[cfg.skin], br=shade(HAIR[cfg.hairColor],.85);
  let s='';
  s+=`<ellipse cx="146" cy="214" rx="15" ry="9" fill="#F48FB1" opacity=".45"/><ellipse cx="254" cy="214" rx="15" ry="9" fill="#F48FB1" opacity=".45"/>`;
  s+=`<g stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M140,212 l4,-4 M148,212 l4,-4"/><path d="M248,212 l4,-4 M256,212 l4,-4"/></g>`;
  s+=`<path d="M197,204 Q200,207 203,204" fill="none" stroke="${shade(sk,.72)}" stroke-width="2.5" stroke-linecap="round"/>`;
  const browY = cfg.face==='surpris'?148:156;
  s+=`<path d="M151,${browY+2} Q165,${browY-6} 179,${browY}" fill="none" stroke="${br}" stroke-width="4" stroke-linecap="round"/>`;
  s+=`<path d="M221,${browY} Q235,${browY-6} 249,${browY+2}" fill="none" stroke="${br}" stroke-width="4" stroke-linecap="round"/>`;
  if(cfg.face==='surpris'){
    s+=eye(165,188,u,1.12,-1)+eye(235,188,u,1.12,1);
    s+=`<ellipse cx="200" cy="230" rx="8" ry="10" fill="#8B2E3A" stroke="#5E1F28" stroke-width="2"/>`;
  }else if(cfg.face==='cool'){
    s+=`<path d="M150,192 Q165,178 180,192" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M150,192 L144,188" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    s+=eye(235,188,u,1,1);
    s+=`<path d="M176,216 Q204,252 226,212 Z" fill="#8B2E3A" stroke="#5E1F28" stroke-width="2.5" stroke-linejoin="round"/><path d="M180,218 L222,215 L220,221 Q200,224 182,223 Z" fill="#fff"/><ellipse cx="206" cy="234" rx="8" ry="4" fill="#F28B9B"/>`;
    s+=sparkle(318,92,13,'#FFC93C')+sparkle(336,126,8,'#FFC93C');
  }else{
    s+=eye(165,188,u,1,-1)+eye(235,188,u,1,1);
    if(cfg.face==='petit'){
      s+=`<path d="M187,222 Q200,234 213,222" fill="none" stroke="#7A2E36" stroke-width="4" stroke-linecap="round"/>`;
    }else{
      s+=`<path d="M179,218 Q200,248 221,218 Z" fill="#8B2E3A" stroke="#5E1F28" stroke-width="2.5" stroke-linejoin="round"/><path d="M182,219 L218,219 L216,224 Q200,226 184,224 Z" fill="#fff"/><ellipse cx="200" cy="235" rx="8" ry="4" fill="#F28B9B"/>`;
    }
  }
  return s;
}
function head(cfg,u){
  const sk=SKINS[cfg.skin], dk=shade(sk,.84), ln=shade(sk,.62);
  return `<ellipse cx="110" cy="196" rx="14" ry="18" ${OL(sk)}/><path d="M112,186 Q104,196 112,206" fill="none" stroke="${dk}" stroke-width="3" stroke-linecap="round"/>`+
    `<ellipse cx="290" cy="196" rx="14" ry="18" ${OL(sk)}/><path d="M288,186 Q296,196 288,206" fill="none" stroke="${dk}" stroke-width="3" stroke-linecap="round"/>`+
    `<ellipse cx="200" cy="170" rx="92" ry="86" fill="url(#${u}skin)" stroke="${ln}" stroke-width="3"/>`;
}
function earrings(type){
  if(type==='une') return `<circle cx="292" cy="214" r="5" ${OL('#F5C842',2)}/><path d="${starPath(292,227,8,3.5)}" ${OL('#F5C842',1.5)}/>`;
  return `<circle cx="108" cy="214" r="5" ${OL('#F5C842',2)}/><path d="${starPath(108,227,8,3.5)}" ${OL('#F5C842',1.5)}/>`+
         `<circle cx="292" cy="214" r="5" ${OL('#F5C842',2)}/><path d="${starPath(292,227,8,3.5)}" ${OL('#F5C842',1.5)}/>`;
}
function glasses(){
  return `<g fill="none" stroke="#2F2F3D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">`+
    `<rect x="139" y="166" width="52" height="42" rx="16" fill="#fff" fill-opacity=".16"/><rect x="209" y="166" width="52" height="42" rx="16" fill="#fff" fill-opacity=".16"/>`+
    `<path d="M191,184 Q200,177 209,184"/><path d="M139,180 L112,176"/><path d="M261,180 L288,176"/></g>`+
    `<path d="M147,174 L156,170 M217,174 L226,170" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
}

// ---------- Corps et vêtements ----------
function cable(x,c){
  let a=`M${x-4},280`, b=`M${x+4},280`;
  for(let y=280;y<334;y+=9){ a+=` Q${x+8},${y+4.5} ${x+4*((y-280)/9%2?-1:1)},${y+9}`; b+=` Q${x-8},${y+4.5} ${x-4*((y-280)/9%2?-1:1)},${y+9}`; }
  return `<path d="${a}" fill="none" stroke="${shade(c,.74)}" stroke-width="3" stroke-linecap="round"/><path d="${b}" fill="none" stroke="${shade(c,.74)}" stroke-width="3" stroke-linecap="round"/>`;
}
function ribs(x1,x2,y1,y2,c){
  let s='';
  for(let x=x1+5;x<x2-2;x+=7) s+=`M${x},${y1+2} L${x},${y2-2} `;
  return `<path d="${s}" stroke="${shade(c,.7)}" stroke-width="2" stroke-linecap="round"/>`;
}
function body(cfg,u){
  const sk=SKINS[cfg.skin], c=COLORS[cfg.topColor], d=shade(c,cfg.topColor==='blanc'?.88:.8);
  const cl=OLG(u+'cloth',c), dress=cfg.top==='robe', shortSleeves=(cfg.top==='tshirt'||dress);
  let s=`<ellipse cx="200" cy="404" rx="82" ry="10" fill="#000" opacity=".09"/>`;
  // jambes
  if(dress){
    s+=`<rect x="177" y="366" width="18" height="30" rx="7" ${OL(sk)}/><rect x="205" y="366" width="18" height="30" rx="7" ${OL(sk)}/>`;
  }else{
    const j='#4A6FA5';
    s+=`<path d="M168,336 L198,336 L197,394 Q183,398 169,394 Z" ${OL(j)}/><path d="M202,336 L232,336 L231,394 Q217,398 203,394 Z" ${OL(j)}/>`;
    s+=`<path d="M183,352 L183,388 M217,352 L217,388" stroke="${shade(j,.8)}" stroke-width="2" stroke-dasharray="4 4"/>`;
  }
  s+=`<ellipse cx="181" cy="399" rx="19" ry="10" ${OL('#4B3B47')}/><ellipse cx="219" cy="399" rx="19" ry="10" ${OL('#4B3B47')}/>`;
  s+=`<ellipse cx="174" cy="395" rx="6" ry="2.5" fill="#fff" opacity=".45"/><ellipse cx="212" cy="395" rx="6" ry="2.5" fill="#fff" opacity=".45"/>`;
  // cou
  s+=`<rect x="186" y="236" width="28" height="30" rx="8" ${OL(sk)}/><ellipse cx="200" cy="250" rx="15" ry="7" fill="${shade(sk,.82)}"/>`;
  // bras
  const armCol=shortSleeves?sk:c;
  s+=armLine('M158,274 Q140,300 126,326',armCol);
  s+=armLine('M242,274 Q262,294 278,316',armCol);
  if(shortSleeves){
    s+=`<path d="M156,258 L134,290 Q144,306 160,300 L176,276 Z" ${cl}/><path d="M138,292 Q146,302 158,298" fill="none" stroke="${d}" stroke-width="3"/>`;
    s+=`<path d="M244,258 L266,290 Q256,306 240,300 L224,276 Z" ${cl}/><path d="M262,292 Q254,302 242,298" fill="none" stroke="${d}" stroke-width="3"/>`;
  }else{
    s+=`<ellipse cx="129" cy="318" rx="13" ry="8" transform="rotate(-30 129 318)" ${OL(d,2.5)}/>`;
    s+=`<ellipse cx="272" cy="308" rx="13" ry="8" transform="rotate(40 272 308)" ${OL(d,2.5)}/>`;
  }
  // buste
  if(dress){
    s+=`<path d="M158,300 L132,378 Q200,396 268,378 L242,300 Z" ${cl}/>`;
    s+=`<path d="M180,312 L170,384 M200,312 L200,388 M220,312 L230,384" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/>`;
    s+=`<path d="M158,262 Q200,250 242,262 L244,308 L156,308 Z" ${cl}/>`;
    s+=`<path d="M156,299 L244,299 L244,311 L156,311 Z" ${OL(d,2.5)}/>`;
    s+=`<path d="M200,305 l-12,-7 l0,14 Z M200,305 l12,-7 l0,14 Z" ${OL(shade(d,.9),2)}/><circle cx="200" cy="305" r="4" ${OL(d,2)}/>`;
    s+=`<path d="M200,258 Q186,256 180,262 Q182,274 198,270 Z" ${OL('#FFFFFF',2.5)}/><path d="M200,258 Q214,256 220,262 Q218,274 202,270 Z" ${OL('#FFFFFF',2.5)}/>`;
  }else{
    s+=`<path d="M156,262 Q200,248 244,262 L251,348 Q200,358 149,348 Z" ${cl}/>`;
    if(cfg.top==='tshirt'){
      s+=`<path d="M184,256 Q200,271 216,256" fill="none" stroke="${d}" stroke-width="6" stroke-linecap="round"/>`;
      s+=`<path d="${starPath(200,305,16,7)}" fill="#fff" stroke="${shade(c,.75)}" stroke-width="2" stroke-linejoin="round" opacity=".9"/>`;
      s+=`<path d="M152,338 Q200,346 248,338" fill="none" stroke="${d}" stroke-width="3"/>`;
    }
    if(cfg.top==='pull'){
      s+=`<path d="M150,336 Q200,344 250,336 L251,348 Q200,358 149,348 Z" ${OL(d,2.5)}/>`+ribs(150,250,338,352,c);
      s+=`<path d="M180,256 Q200,276 220,256" fill="none" stroke="${shade(c,.6)}" stroke-width="12" stroke-linecap="round"/><path d="M180,256 Q200,276 220,256" fill="none" stroke="${d}" stroke-width="8" stroke-linecap="round"/>`;
      s+=cable(180,c)+cable(220,c);
      s+=`<path d="M200,282 L200,334" stroke="${shade(c,.8)}" stroke-width="2" stroke-dasharray="3 5"/>`;
    }
    if(cfg.top==='sweat'){
      s+=`<path d="M158,262 Q200,228 242,262 Q222,284 200,276 Q178,284 158,262 Z" ${OL(d)}/><path d="M172,262 Q200,244 228,262" fill="none" stroke="${shade(d,.8)}" stroke-width="2.5"/>`;
      s+=`<path d="M192,274 Q188,288 190,300 M208,274 Q212,288 210,300" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="190" cy="302" r="3.5" fill="#fff"/><circle cx="210" cy="302" r="3.5" fill="#fff"/>`;
      s+=`<path d="M168,310 L232,310 L240,338 L160,338 Z" ${OL(d,2.5)}/><path d="M172,316 L228,316" stroke="${shade(d,.8)}" stroke-width="2" stroke-dasharray="3 3"/>`;
      s+=`<path d="M150,336 Q200,344 250,336 L251,348 Q200,358 149,348 Z" ${OL(d,2.5)}/>`+ribs(150,250,338,352,c);
    }
  }
  return s;
}
function handLeft(cfg){ return `<circle cx="124" cy="331" r="12" ${OL(SKINS[cfg.skin],2.5)}/>`; }
function handRight(cfg){ return `<circle cx="280" cy="320" r="12" ${OL(SKINS[cfg.skin],2.5)}/>`; }

// ---------- Animaux ----------
const PETS = {
  chat:(col='#F4B860')=>`
    <path d="M20,30 Q52,22 40,-6" fill="none" stroke="${shade(col,.6)}" stroke-width="11" stroke-linecap="round"/>
    <path d="M20,30 Q52,22 40,-6" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="0" cy="26" rx="26" ry="20" ${OL(col,2.5)}/>
    <ellipse cx="0" cy="30" rx="13" ry="11" fill="#FFF3E2" opacity=".8"/>
    <polygon points="-25,-14 -20,-44 -2,-28" ${OL(col,2.5)}/><polygon points="25,-14 20,-44 2,-28" ${OL(col,2.5)}/>
    <polygon points="-20,-20 -18,-36 -8,-27" fill="#F8B4C4"/><polygon points="20,-20 18,-36 8,-27" fill="#F8B4C4"/>
    <circle cx="0" cy="-8" r="25" ${OL(col,2.5)}/>
    <path d="M-6,-31 L-6,-24 M0,-33 L0,-25 M6,-31 L6,-24" stroke="${shade(col,.75)}" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="-9" cy="-8" rx="4.8" ry="5.5" fill="${INK}"/><ellipse cx="9" cy="-8" rx="4.8" ry="5.5" fill="${INK}"/>
    <circle cx="-10.5" cy="-10.5" r="1.8" fill="#fff"/><circle cx="7.5" cy="-10.5" r="1.8" fill="#fff"/>
    <polygon points="-3,0 3,0 0,3.5" fill="#E86A8A"/>
    <path d="M-5,5 Q-2.5,8.5 0,5 Q2.5,8.5 5,5" fill="none" stroke="${INK}" stroke-width="1.5"/>
    <path d="M-12,1 L-26,-2 M-12,4 L-26,6 M12,1 L26,-2 M12,4 L26,6" stroke="${INK}" stroke-width="1.2"/>
    <ellipse cx="-15" cy="2" rx="4" ry="2.5" fill="#F48FB1" opacity=".6"/><ellipse cx="15" cy="2" rx="4" ry="2.5" fill="#F48FB1" opacity=".6"/>`,
  chien:()=>`
    <path d="M22,26 Q44,14 36,-2" fill="none" stroke="${shade('#D9A06A',.6)}" stroke-width="10" stroke-linecap="round"/>
    <path d="M22,26 Q44,14 36,-2" fill="none" stroke="#D9A06A" stroke-width="6" stroke-linecap="round"/>
    <ellipse cx="0" cy="26" rx="26" ry="20" ${OL('#D9A06A',2.5)}/>
    <ellipse cx="0" cy="30" rx="13" ry="11" fill="#F3D9BC"/>
    <circle cx="0" cy="-6" r="25" ${OL('#D9A06A',2.5)}/>
    <ellipse cx="-24" cy="-4" rx="9" ry="19" transform="rotate(18 -24 -4)" ${OL('#8B5A33',2.5)}/>
    <ellipse cx="24" cy="-4" rx="9" ry="19" transform="rotate(-18 24 -4)" ${OL('#8B5A33',2.5)}/>
    <ellipse cx="0" cy="6" rx="13" ry="10" fill="#F3D9BC"/>
    <ellipse cx="0" cy="1" rx="5.5" ry="4" fill="${INK}"/><ellipse cx="-1.5" cy="0" rx="1.8" ry="1" fill="#fff" opacity=".7"/>
    <ellipse cx="0" cy="13" rx="4" ry="5" fill="#F28B9B"/>
    <ellipse cx="-10" cy="-11" rx="4.8" ry="5.5" fill="${INK}"/><ellipse cx="10" cy="-11" rx="4.8" ry="5.5" fill="${INK}"/>
    <circle cx="-11.5" cy="-13.5" r="1.8" fill="#fff"/><circle cx="8.5" cy="-13.5" r="1.8" fill="#fff"/>`,
  lapin:()=>`
    <ellipse cx="-11" cy="-38" rx="8" ry="22" fill="#FAFAFA" stroke="#C9C2CC" stroke-width="2.5"/><ellipse cx="11" cy="-38" rx="8" ry="22" fill="#FAFAFA" stroke="#C9C2CC" stroke-width="2.5"/>
    <ellipse cx="-11" cy="-37" rx="4" ry="15" fill="#F8B4C4"/><ellipse cx="11" cy="-37" rx="4" ry="15" fill="#F8B4C4"/>
    <circle cx="25" cy="32" r="8" fill="#fff" stroke="#C9C2CC" stroke-width="2.5"/>
    <ellipse cx="0" cy="26" rx="25" ry="20" fill="#FAFAFA" stroke="#C9C2CC" stroke-width="2.5"/>
    <circle cx="0" cy="-6" r="23" fill="#FAFAFA" stroke="#C9C2CC" stroke-width="2.5"/>
    <ellipse cx="-9" cy="-8" rx="4.5" ry="5.2" fill="${INK}"/><ellipse cx="9" cy="-8" rx="4.5" ry="5.2" fill="${INK}"/>
    <circle cx="-10.5" cy="-10.5" r="1.7" fill="#fff"/><circle cx="7.5" cy="-10.5" r="1.7" fill="#fff"/>
    <ellipse cx="0" cy="1" rx="3.5" ry="2.5" fill="#E86A8A"/>
    <path d="M-4,5 Q0,9 4,5" fill="none" stroke="${INK}" stroke-width="1.5"/>
    <ellipse cx="-14" cy="2" rx="4" ry="2.5" fill="#F48FB1" opacity=".6"/><ellipse cx="14" cy="2" rx="4" ry="2.5" fill="#F48FB1" opacity=".6"/>`,
  poisson:()=>`
    <circle cx="0" cy="8" r="36" fill="#D6EEF8" stroke="#7DB9D8" stroke-width="3"/>
    <path d="M-33,-6 Q0,-13 33,-6" fill="none" stroke="#7DB9D8" stroke-width="2.5"/>
    <ellipse cx="0" cy="-27" rx="19" ry="5" fill="#EAF6FC" stroke="#7DB9D8" stroke-width="3"/>
    <path d="M-22,-4 Q-28,10 -20,24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <circle cx="-14" cy="38" r="5" fill="#B6A7D9"/><circle cx="-3" cy="41" r="4" fill="#F7B267"/><circle cx="9" cy="39" r="5" fill="#8FD694"/>
    <path d="M18,40 Q16,26 22,18 M22,40 Q24,30 28,26" fill="none" stroke="#5DAE6B" stroke-width="3" stroke-linecap="round"/>
    <polygon points="12,12 28,1 28,23" ${OL('#E2762B',2)}/>
    <ellipse cx="-2" cy="12" rx="16" ry="11" ${OL('#F39237',2)}/>
    <path d="M-4,4 Q2,0 6,6" fill="none" stroke="#E2762B" stroke-width="2"/>
    <circle cx="-10" cy="10" r="3.2" fill="${INK}"/><circle cx="-11" cy="9" r="1.1" fill="#fff"/>
    <circle cx="-18" cy="-2" r="2.5" fill="none" stroke="#7DB9D8" stroke-width="1.5"/><circle cx="-21" cy="-12" r="1.8" fill="none" stroke="#7DB9D8" stroke-width="1.5"/>`,
  oiseau:()=>`
    <path d="M-2,-20 Q-2,-34 8,-30" fill="none" stroke="#C99A1E" stroke-width="4" stroke-linecap="round"/>
    <path d="M-8,32 L-8,40 M8,32 L8,40 M-12,40 L-4,40 M4,40 L12,40" stroke="#E2762B" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="22" cy="10" rx="9" ry="15" transform="rotate(-20 22 10)" ${OL('#E6B830',2.5)}/>
    <ellipse cx="-22" cy="10" rx="9" ry="15" transform="rotate(20 -22 10)" ${OL('#E6B830',2.5)}/>
    <circle cx="0" cy="6" r="27" ${OL('#F7D046',2.5)}/>
    <ellipse cx="0" cy="16" rx="15" ry="12" fill="#FBE79A"/>
    <ellipse cx="-9" cy="-2" rx="4.3" ry="5" fill="${INK}"/><ellipse cx="9" cy="-2" rx="4.3" ry="5" fill="${INK}"/>
    <circle cx="-10.5" cy="-4.5" r="1.6" fill="#fff"/><circle cx="7.5" cy="-4.5" r="1.6" fill="#fff"/>
    <polygon points="-5,4 5,4 0,11" ${OL('#F39237',2)}/>
    <ellipse cx="-15" cy="6" rx="4" ry="2.5" fill="#F48FB1" opacity=".6"/><ellipse cx="15" cy="6" rx="4" ry="2.5" fill="#F48FB1" opacity=".6"/>`
};
function pet(cfg){
  if(!PETS[cfg.pet]) return '';
  return `<g transform="translate(62,362)">${PETS[cfg.pet]()}</g>`;
}

// ---------- Objets dans la main ----------
function handObject(cfg){
  switch(cfg.hand){
    case 'livre': return `<g transform="translate(292,300) rotate(-8)">
        <rect x="-20" y="-28" width="42" height="52" rx="4" ${OL('#E05A47')}/>
        <rect x="16" y="-25" width="6" height="46" fill="#fff" stroke="#B5402F" stroke-width="1.5"/>
        <path d="M-14,-28 L-14,24" stroke="#B5402F" stroke-width="2"/>
        <path d="${starPath(2,-4,11,5)}" ${OL('#FFE27A',1.5)}/></g>`;
    case 'crayon': return `<g transform="translate(282,320) rotate(25)">
        <rect x="-6" y="-62" width="12" height="70" ${OL('#F5C842',2)}/>
        <path d="M-2,-60 L-2,6" stroke="#fff" stroke-width="2" opacity=".6"/>
        <polygon points="-6,-62 6,-62 0,-80" ${OL('#F2D6A2',2)}/><polygon points="-2.2,-73 2.2,-73 0,-80" fill="#3A3A3A"/>
        <rect x="-6" y="8" width="12" height="11" rx="3" ${OL('#F48FB1',2)}/></g>`;
    case 'ballon': return `<g transform="translate(298,296)">
        <circle r="24" fill="#fff" stroke="#3A3A3A" stroke-width="3"/>
        <path d="${starPath(0,0,9,9*0.81,5)}" fill="#3A3A3A"/>
        <path d="M0,-9 L0,-23 M8.6,-2.8 L21,-8 M5.3,7.3 L13,19 M-5.3,7.3 L-13,19 M-8.6,-2.8 L-21,-8" stroke="#3A3A3A" stroke-width="2"/>
        <path d="M-14,-12 Q-10,-18 -4,-19" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
    case 'chat': return `<g transform="translate(302,292) scale(.62)">${PETS.chat('#B9B2C4')}</g>`;
    case 'baguette': return `<path d="M280,322 L312,256" stroke="#4E2E18" stroke-width="9" stroke-linecap="round"/><path d="M280,322 L312,256" stroke="#7B4A2A" stroke-width="5" stroke-linecap="round"/>
        <path d="${starPath(314,250,20,8.5)}" ${OL('#FFD84A',2.5)}/>
        ${sparkle(342,236,7,'#FFC93C')}${sparkle(290,232,5,'#FFC93C')}`;
    default: return '';
  }
}
const STICKS=['crayon','baguette'];

// ---------- J'aime (passe-temps) ----------
const HOBBY = {
  foot:`<circle r="17" fill="#fff" stroke="#3A3A3A" stroke-width="2"/><path d="${starPath(0,0,7,5.7,5)}" fill="#3A3A3A"/><path d="M0,-7 L0,-16 M6.7,-2.2 L15,-5 M4.1,5.7 L9,13 M-4.1,5.7 L-9,13 M-6.7,-2.2 L-15,-5" stroke="#3A3A3A" stroke-width="1.6"/>`,
  danse:`<path d="M-6,-17 L6,-17 L7,-2 L-7,-2 Z" fill="#F06292"/><path d="M-19,6 Q0,-9 19,6 Q10,13 0,8 Q-10,13 -19,6 Z" fill="#F8BBD0" stroke="#F06292" stroke-width="1.5"/><path d="M-4,10 L-6,20 M4,10 L6,20" stroke="#F06292" stroke-width="3" stroke-linecap="round"/>`,
  dessin:`<path d="M0,-16 C14,-16 19,-6 17,2 C15,9 8,6 6,10 C4,16 -2,17 -8,15 C-16,12 -19,2 -16,-6 C-13,-13 -7,-16 0,-16 Z" fill="#E8C9A0" stroke="#C49A66" stroke-width="1.5"/><circle cx="-8" cy="-6" r="3.2" fill="#E74C3C"/><circle cx="1" cy="-10" r="3.2" fill="#3B7DD8"/><circle cx="9" cy="-6" r="3.2" fill="#F5C842"/><circle cx="-9" cy="4" r="3.2" fill="#3DAA5C"/><circle cx="3" cy="4" r="2.8" fill="#fff" stroke="#C49A66"/>`,
  lecture:`<path d="M0,-8 Q-9,-15 -19,-12 L-19,12 Q-9,9 0,15 Z" fill="#fff" stroke="#3B7DD8" stroke-width="2.2" stroke-linejoin="round"/><path d="M0,-8 Q9,-15 19,-12 L19,12 Q9,9 0,15 Z" fill="#fff" stroke="#3B7DD8" stroke-width="2.2" stroke-linejoin="round"/><path d="M-14,-4 L-5,-2 M-14,2 L-5,4 M5,-2 L14,-4 M5,4 L14,2" stroke="#9BBEEB" stroke-width="1.6"/>`,
  natation:`<g fill="none" stroke="#3E8EDB" stroke-width="3.2" stroke-linecap="round"><path d="M-17,-2 q4.25,-5 8.5,0 t8.5,0 t8.5,0 t8.5,0"/><path d="M-17,7 q4.25,-5 8.5,0 t8.5,0 t8.5,0 t8.5,0"/><path d="M-17,16 q4.25,-5 8.5,0 t8.5,0 t8.5,0 t8.5,0" opacity=".6"/></g><circle cx="-6" cy="-12" r="5" fill="#F48FB1"/><circle cx="6" cy="-12" r="5" fill="#F48FB1"/><path d="M-1,-12 L1,-12" stroke="#F48FB1" stroke-width="3"/>`,
  equitation:`<path d="M-11,-13 C-18,-3 -16,10 -8,15 M11,-13 C18,-3 16,10 8,15" fill="none" stroke="#8D6E63" stroke-width="7" stroke-linecap="round"/><path d="M-11,-13 Q0,-22 11,-13" fill="none" stroke="#8D6E63" stroke-width="7" stroke-linecap="round"/><g fill="#F5E6DA"><circle cx="-13" cy="-4" r="1.5"/><circle cx="-13" cy="5" r="1.5"/><circle cx="13" cy="-4" r="1.5"/><circle cx="13" cy="5" r="1.5"/></g>`,
  musique:`<path d="M-6,10 L-6,-12 L12,-16 L12,6" fill="none" stroke="#9B6BD3" stroke-width="3.2"/><path d="M-6,-12 L12,-16 L12,-11 L-6,-7 Z" fill="#9B6BD3"/><ellipse cx="-10" cy="11" rx="6" ry="4.5" fill="#9B6BD3" transform="rotate(-20 -10 11)"/><ellipse cx="8" cy="7" rx="6" ry="4.5" fill="#9B6BD3" transform="rotate(-20 8 7)"/>`,
  jeux:`<rect x="-19" y="-10" width="38" height="22" rx="11" fill="#5C5470"/><path d="M-11,1 L-5,1 M-8,-2 L-8,4" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><circle cx="7" cy="-1" r="2.6" fill="#F48FB1"/><circle cx="12" cy="3" r="2.6" fill="#7FD1AE"/>`
};
function badges(cfg){
  const list=(cfg.hobbies||[]).slice(0,2);
  return list.map((h,i)=>`<g transform="translate(356,${48+i*64})"><circle r="28" fill="#fff" opacity=".93" stroke="#00000018" stroke-width="2"/><g transform="scale(1.15)">${HOBBY[h]||''}</g></g>`).join('');
}

// ---------- Cartes d'identité : réponses en images ----------
const FONT='Nunito, "Trebuchet MS", Arial, sans-serif';
function kid(x,y,s,girl,body){
  const b=body||(girl?'#F48FB1':'#7FB8F0');
  return `<g transform="translate(${x},${y}) scale(${s})">`+
    `<rect x="-13" y="6" width="26" height="26" rx="10" fill="${b}" stroke="#3B2A2A" stroke-width="2.5"/>`+
    (girl?`<circle cx="-15" cy="-6" r="6.5" fill="#5E3B22" stroke="#3B2A2A" stroke-width="2"/><circle cx="15" cy="-6" r="6.5" fill="#5E3B22" stroke="#3B2A2A" stroke-width="2"/>`:'')+
    `<circle cx="0" cy="-8" r="14" fill="#F6D0B1" stroke="#3B2A2A" stroke-width="2.5"/>`+
    `<path d="M-14,-9 Q-15,-24 0,-24 Q15,-24 14,-9 Q8,-16 0,-15 Q-8,-16 -14,-9 Z" fill="#5E3B22" stroke="#3B2A2A" stroke-width="2"/>`+
    `<circle cx="-5" cy="-7" r="2" fill="#3B2A2A"/><circle cx="5" cy="-7" r="2" fill="#3B2A2A"/>`+
    `<path d="M-4,-1 Q0,3 4,-1" fill="none" stroke="#3B2A2A" stroke-width="1.8" stroke-linecap="round"/></g>`;
}
function siblingsIcon(b,s){
  b=+b||0; s=+s||0;
  if(b+s===0){
    return `<g opacity=".35">${kid(-16,0,1.3,false,'#ccc')}${kid(18,0,1.3,true,'#ccc')}</g>`+
      `<text x="0" y="22" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="56" fill="#3B2A2A">0</text>`;
  }
  const row=(n,girl,y,k)=>{ let r=''; const sp=30*k; for(let i=0;i<n;i++) r+=kid((i-(n-1)/2)*sp,y,k,girl); return r; };
  if(b && s){
    // garçons à gauche, « + », filles à droite (ou deux rangs s'ils sont nombreux)
    const plus=(x,y)=>`<path d="M${x-6},${y} h12 M${x},${y-6} v12" stroke="#3B2A2A" stroke-width="3.5" stroke-linecap="round"/>`;
    if(b+s<=3){ const k=1.05, sp=30*k; let r='', x=-((b+s-1)*sp+18)/2;
      for(let i=0;i<b;i++){ r+=kid(x,0,k,false); x+=sp; } r+=plus(x-sp/2+9,4); x+=18; for(let i=0;i<s;i++){ r+=kid(x,0,k,true); x+=sp; } return r; }
    return row(b,false,-21,.82)+plus(0,1)+row(s,true,23,.82);
  }
  return b?row(b,false,0,1.25):row(s,true,0,1.25);
}
function cakeIcon(n){
  n=+n; let c='';
  const candle=(x,y)=>`<rect x="${x-2.3}" y="${y-16}" width="4.6" height="16" rx="1.5" fill="#fff" stroke="#3B2A2A" stroke-width="1.4"/><path d="M${x},${y-28} Q${x+4.5},${y-22} ${x},${y-18} Q${x-4.5},${y-22} ${x},${y-28} Z" fill="#FFC93C" stroke="#C99A1E" stroke-width="1.1"/>`;
  if(n<=6){ for(let i=0;i<n;i++){ const x=n===1?0:-26+52*i/(n-1); c+=candle(x,-6); } }
  else{
    const back=Math.floor(n/2), front=n-back;
    for(let i=0;i<back;i++){ const x=back===1?0:-22+44*i/(back-1); c+=candle(x,-7); }
    for(let i=0;i<front;i++){ const x=front===1?0:-28+56*i/(front-1); c+=candle(x,0); }
  }
  return `<ellipse cx="0" cy="36" rx="44" ry="7" fill="#eee" stroke="#3B2A2A" stroke-width="2"/>`+c+
    `<rect x="-34" y="-6" width="68" height="40" rx="7" fill="#F4C27A" stroke="#3B2A2A" stroke-width="2.5"/>`+
    `<path d="M-34,4 Q-34,-8 -24,-8 L24,-8 Q34,-8 34,4 q-5.7,9 -11.3,0 q-5.7,9 -11.3,0 q-5.7,9 -11.3,0 q-5.7,9 -11.3,0 q-5.7,9 -11.3,0 q-5.7,9 -11.3,0 Z" fill="#F8BBD0" stroke="#3B2A2A" stroke-width="2"/>`+
    `<text x="0" y="30" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="22" fill="#3B2A2A">${n}</text>`;
}
const SPLASH='M0,-38 C18,-40 22,-24 34,-20 C46,-14 38,4 40,14 C42,30 22,30 12,38 C0,46 -12,34 -24,36 C-40,38 -42,20 -38,8 C-34,-4 -46,-16 -34,-26 C-24,-34 -14,-36 0,-38 Z';
function colorIcon(c,bw){
  if(bw) return `<path d="${SPLASH}" fill="#fff" stroke="#3B2A2A" stroke-width="3" stroke-dasharray="7 5"/>`;
  const col=COLORS[c]||'#ccc';
  return `<path d="${SPLASH}" fill="${col}" stroke="${shade(col,.6)}" stroke-width="3"/><circle cx="40" cy="-30" r="5" fill="${col}" stroke="${shade(col,.6)}" stroke-width="2"/><circle cx="-42" cy="32" r="4" fill="${col}" stroke="${shade(col,.6)}" stroke-width="2"/><path d="M-18,-20 Q-8,-28 4,-26" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
}
const SUBJECTS={
  francais:`<path d="M0,-22 Q-20,-32 -42,-26 L-42,28 Q-20,22 0,32 Z" fill="#fff" stroke="#3B2A2A" stroke-width="2.5" stroke-linejoin="round"/><path d="M0,-22 Q20,-32 42,-26 L42,28 Q20,22 0,32 Z" fill="#fff" stroke="#3B2A2A" stroke-width="2.5" stroke-linejoin="round"/>
    <text x="-21" y="10" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="24" fill="#E74C3C">A</text><text x="21" y="10" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="24" fill="#3B7DD8">b</text>`,
  maths:`<rect x="-38" y="-38" width="76" height="76" rx="12" fill="#FFF2C6" stroke="#3B2A2A" stroke-width="2.5"/>
    <text x="-16" y="-4" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="34" fill="#3B2A2A">+</text><text x="16" y="-4" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="34" fill="#3B2A2A">−</text>
    <text x="-16" y="30" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="34" fill="#3B2A2A">×</text><text x="16" y="30" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="34" fill="#3B2A2A">=</text>`,
  anglais:`<g><rect x="-42" y="-27" width="84" height="54" fill="#1F3C88"/>
    <path d="M-42,-27 L42,27 M42,-27 L-42,27" stroke="#fff" stroke-width="11"/><path d="M-42,-27 L42,27 M42,-27 L-42,27" stroke="#C8102E" stroke-width="4"/>
    <path d="M0,-27 L0,27 M-42,0 L42,0" stroke="#fff" stroke-width="16"/><path d="M0,-27 L0,27 M-42,0 L42,0" stroke="#C8102E" stroke-width="9"/>
    <rect x="-42" y="-27" width="84" height="54" fill="none" stroke="#3B2A2A" stroke-width="2.5"/></g>`,
  sciences:`<path d="M-10,-36 L10,-36 L10,-10 L32,28 Q34,36 26,36 L-26,36 Q-34,36 -32,28 L-10,-10 Z" fill="#fff" stroke="#3B2A2A" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M-21,10 L21,10 L32,28 Q34,36 26,36 L-26,36 Q-34,36 -32,28 Z" fill="#7FD1AE"/><path d="M-10,-36 L10,-36 L10,-10 L32,28 Q34,36 26,36 L-26,36 Q-34,36 -32,28 L-10,-10 Z" fill="none" stroke="#3B2A2A" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="-6" cy="22" r="4" fill="#fff"/><circle cx="8" cy="16" r="3" fill="#fff"/><circle cx="2" cy="-2" r="3" fill="none" stroke="#3B2A2A" stroke-width="1.5"/><rect x="-13" y="-40" width="26" height="6" rx="3" fill="#ddd" stroke="#3B2A2A" stroke-width="2"/>`,
  sport:`<path d="M-24,-34 L24,-34 L22,-6 Q18,14 0,16 Q-18,14 -22,-6 Z" fill="#F5C842" stroke="#3B2A2A" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M-24,-26 Q-42,-26 -38,-10 Q-34,2 -20,2 M24,-26 Q42,-26 38,-10 Q34,2 20,2" fill="none" stroke="#3B2A2A" stroke-width="3"/>
    <rect x="-5" y="16" width="10" height="12" fill="#F5C842" stroke="#3B2A2A" stroke-width="2"/><rect x="-22" y="28" width="44" height="10" rx="3" fill="#8D6E63" stroke="#3B2A2A" stroke-width="2.5"/>
    <path d="${starPath(0,-12,11,4.5)}" fill="#fff" stroke="#3B2A2A" stroke-width="1.5"/>`,
  histgeo:`<path d="M-26,40 L26,40 M0,40 L0,30" stroke="#3B2A2A" stroke-width="4" stroke-linecap="round"/><path d="M-38,4 A38,38 0 0 0 30,26" fill="none" stroke="#3B2A2A" stroke-width="3"/>
    <circle cx="0" cy="-4" r="32" fill="#8FC8F0" stroke="#3B2A2A" stroke-width="2.5"/>
    <path d="M-22,-22 Q-10,-28 -4,-18 Q2,-8 -8,-4 Q-16,2 -12,12 Q-20,10 -26,-2 Q-30,-14 -22,-22 Z" fill="#8FD694" stroke="#3B2A2A" stroke-width="1.5"/>
    <path d="M8,-30 Q22,-24 26,-10 Q20,-6 14,-12 Q6,-16 8,-30 Z M6,4 Q18,0 22,10 Q16,22 8,20 Q2,12 6,4 Z" fill="#8FD694" stroke="#3B2A2A" stroke-width="1.5"/>`,
  arts:`<path d="M-30,30 L16,-16" stroke="#8D6E63" stroke-width="9" stroke-linecap="round"/><path d="M-30,30 L16,-16" stroke="#3B2A2A" stroke-width="13" stroke-linecap="round" opacity=".25"/>
    <rect x="12" y="-26" width="12" height="16" transform="rotate(45 18 -18)" fill="#bbb" stroke="#3B2A2A" stroke-width="2"/>
    <path d="M24,-30 Q36,-44 40,-40 Q44,-34 30,-24 Z" fill="#9B6BD3" stroke="#3B2A2A" stroke-width="2"/>
    <circle cx="-26" cy="-22" r="8" fill="#E74C3C" stroke="#3B2A2A" stroke-width="1.5"/><circle cx="-6" cy="-32" r="7" fill="#F5C842" stroke="#3B2A2A" stroke-width="1.5"/><circle cx="26" cy="18" r="8" fill="#3B7DD8" stroke="#3B2A2A" stroke-width="1.5"/>`,
  musique:`<path d="M-14,-30 L-34,-44 M14,-30 L34,-44" stroke="#8D6E63" stroke-width="5" stroke-linecap="round"/><circle cx="-34" cy="-44" r="4" fill="#8D6E63"/><circle cx="34" cy="-44" r="4" fill="#8D6E63"/>
    <path d="M-36,-14 L-36,24 Q0,40 36,24 L36,-14" fill="#E74C3C" stroke="#3B2A2A" stroke-width="2.5"/>
    <path d="M-36,-10 L-20,24 L-4,-8 L12,28 L28,-6 L36,10" fill="none" stroke="#F5C842" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="0" cy="-14" rx="36" ry="12" fill="#f4f4f4" stroke="#3B2A2A" stroke-width="2.5"/>`
};
const SUBJECT_OPTS=[{v:'francais',t:'le français'},{v:'maths',t:'les maths'},{v:'anglais',t:"l'anglais"},{v:'sciences',t:'les sciences'},
  {v:'sport',t:'le sport'},{v:'histgeo',t:"l'histoire-géo"},{v:'arts',t:'les arts plastiques'},{v:'musique',t:'la musique'}];
const CAT={
  name:`<rect x="-15" y="-11" width="30" height="22" rx="4" fill="#fff" stroke="#444" stroke-width="2"/><circle cx="-6" cy="-2" r="4" fill="#444"/><path d="M-12,8 Q-6,1 0,8" fill="#444"/><path d="M3,-4 L11,-4 M3,2 L11,2" stroke="#444" stroke-width="2"/>`,
  age:`<rect x="-13" y="-3" width="26" height="14" rx="3" fill="#fff" stroke="#444" stroke-width="2"/><path d="M0,-4 L0,-11" stroke="#444" stroke-width="2.5"/><path d="M0,-17 Q3,-13 0,-11 Q-3,-13 0,-17" fill="#444"/>`,
  siblings:`<circle cx="-7" cy="-5" r="5" fill="#fff" stroke="#444" stroke-width="2"/><circle cx="7" cy="-5" r="5" fill="#fff" stroke="#444" stroke-width="2"/><path d="M-14,11 Q-7,0 0,11 Q7,0 14,11" fill="#fff" stroke="#444" stroke-width="2"/>`,
  color:`<path d="M0,-14 Q12,2 8,8 Q4,14 0,14 Q-4,14 -8,8 Q-12,2 0,-14 Z" fill="#fff" stroke="#444" stroke-width="2"/>`,
  pet:`<ellipse cx="0" cy="5" rx="7" ry="6" fill="#444"/><circle cx="-9" cy="-3" r="3.2" fill="#444"/><circle cx="-3" cy="-9" r="3.2" fill="#444"/><circle cx="4" cy="-9" r="3.2" fill="#444"/><circle cx="10" cy="-3" r="3.2" fill="#444"/>`,
  hobby:`<path d="M0,12 C-16,2 -14,-12 -6,-12 C-2,-12 0,-8 0,-6 C0,-8 2,-12 6,-12 C14,-12 16,2 0,12 Z" fill="#fff" stroke="#444" stroke-width="2"/>`,
  subject:`<rect x="-12" y="-8" width="24" height="20" rx="4" fill="#fff" stroke="#444" stroke-width="2"/><path d="M-6,-8 Q-6,-15 0,-15 Q6,-15 6,-8" fill="none" stroke="#444" stroke-width="2"/><path d="M-12,0 L12,0" stroke="#444" stroke-width="2"/>`
};
const UNKNOWN=`<text x="0" y="22" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="64" fill="#C9B8C6">?</text>`;
function cardIcon(key,v,bw){
  if(key==='age') return v==null?UNKNOWN:cakeIcon(v);
  if(key==='brothers') return v==null?UNKNOWN:siblingsIcon(v,0);
  if(key==='sisters') return v==null?UNKNOWN:siblingsIcon(0,v);
  if(key==='subject') return SUBJECTS[v]||UNKNOWN;
  return UNKNOWN;
}
function petIcon(p){
  if(PETS[p]) return `<g transform="translate(0,8) scale(.82)">${PETS[p]()}</g>`;
  return `<g transform="scale(2.2)" opacity=".35">${CAT.pet}</g><path d="M-30,-30 L30,30" stroke="#3B2A2A" stroke-width="5" stroke-linecap="round"/>`;
}
function hobbiesIcon(h){
  h=(h||[]).slice(0,2);
  if(!h.length) return `<g transform="scale(2.2)" opacity=".35">${CAT.hobby}</g><path d="M-30,-30 L30,30" stroke="#3B2A2A" stroke-width="5" stroke-linecap="round"/>`;
  if(h.length===1) return `<g transform="scale(2.3)">${HOBBY[h[0]]}</g>`;
  return `<g transform="translate(-26,0) scale(1.45)">${HOBBY[h[0]]}</g><g transform="translate(26,0) scale(1.45)">${HOBBY[h[1]]}</g>`;
}
function cardSVG(it,bw){
  const c=it.cfg, W=1123, H=794;
  const av={...c,hobbies:[],pet:'aucun'};
  const cell=(x,y,cat,inner)=>`<g transform="translate(${x},${y})">
      <rect width="296" height="222" rx="22" fill="#fff" stroke="#3B2A2A" stroke-width="3"/>
      <circle cx="34" cy="34" r="22" fill="#F1ECF2" stroke="#444" stroke-width="1.5"/><g transform="translate(34,34)">${CAT[cat]}</g>
      <g transform="translate(148,118) scale(1.9)">${inner}</g></g>`;
  const sib = (c.brothers==null && c.sisters==null) ? UNKNOWN : siblingsIcon(c.brothers||0,c.sisters||0);
  const x0=486, y0=44, dx=312, dy=238;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
    ${bw?`<defs>${BW_DEFS('bwc')}</defs><g filter="url(#bwc)">`:'<g>'}
    <rect x="4" y="4" width="${W-8}" height="${H-8}" rx="34" fill="#fff" stroke="#3B2A2A" stroke-width="4"/>
    <rect x="34" y="44" width="424" height="446" rx="26" fill="#fff" stroke="#3B2A2A" stroke-width="3"/>
    ${avatarSVG(av,'0 0 400 420','x="40" y="50" width="412" height="433"')}
    <rect x="34" y="44" width="424" height="446" rx="26" fill="none" stroke="#3B2A2A" stroke-width="3"/>
    <g transform="translate(34,516)"><rect width="424" height="226" rx="22" fill="#fff" stroke="#3B2A2A" stroke-width="3"/>
      <circle cx="34" cy="34" r="22" fill="#F1ECF2" stroke="#444" stroke-width="1.5"/><g transform="translate(34,34)">${CAT.name}</g>
      <text x="212" y="142" text-anchor="middle" font-family='${FONT}' font-weight="900" font-size="${it.name.length>9?62:80}" fill="#3B2A2A">${escapeHtml(it.name)}</text></g>
    ${cell(x0,y0,'age',c.age==null?UNKNOWN:cakeIcon(c.age))}
    ${cell(x0+dx,y0,'siblings',sib)}
    ${cell(x0,y0+dy,'color',c.favColor?colorIcon(c.favColor,bw):UNKNOWN)}
    ${cell(x0+dx,y0+dy,'pet',petIcon(c.pet))}
    ${cell(x0,y0+2*dy,'hobby',hobbiesIcon(c.hobbies))}
    ${cell(x0+dx,y0+2*dy,'subject',cardIcon('subject',c.subject))}
  </g></svg>`;
}

// ---------- Assemblage ----------
function avatarSVG(cfg, viewBox='0 0 400 420', extra=''){
  const u='a'+(UID++)+'_', stick=STICKS.includes(cfg.hand);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" ${extra}>`+
    defs(cfg,u)+
    background(cfg.bg)+
    hairBack(cfg,u)+
    body(cfg,u)+
    head(cfg,u)+face(cfg,u)+hairFront(cfg,u)+headband(cfg)+
    (cfg.earrings==='oui'||cfg.earrings==='une'?earrings(cfg.earrings):'')+
    (cfg.glasses==='oui'?glasses():'')+
    handLeft(cfg)+
    (stick? handObject(cfg)+handRight(cfg) : handRight(cfg)+handObject(cfg))+
    pet(cfg)+badges(cfg)+
    `</svg>`;
}


// Filtre « noir et blanc » contrasté (photocopie) : à placer dans <defs>, puis filter="url(#id)"
const BW_DEFS=id=>`<filter id="${id}" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.15" intercept="-0.05"/><feFuncG type="linear" slope="1.15" intercept="-0.05"/><feFuncB type="linear" slope="1.15" intercept="-0.05"/></feComponentTransfer></filter>`;


// ---------- Images de la suite, utilisées partout ----------
// Priorité : 🖼️ Mes images (CUSTOM_IMG, chargées par la page) > images intégrées (commun/images-suite.js, EMBED_IMG) > dessins.
let CUSTOM_IMG={};
function extImg(k){ return (CUSTOM_IMG&&CUSTOM_IMG[k])||(typeof EMBED_IMG!=='undefined'&&EMBED_IMG[k])||null; }
const XIMG=h=>`<image href="${h}" x="-46" y="-46" width="92" height="92" preserveAspectRatio="xMidYMid meet"/>`;
(()=>{
  const _cake=cakeIcon, _sib=siblingsIcon, _col=colorIcon, _pet=petIcon, _hob=hobbiesIcon, _card=cardIcon;
  cakeIcon=n=>{ const e=extImg('age:'+n); return e?XIMG(e):_cake(n); };
  siblingsIcon=(b,s)=>{
    b=b||0; s=s||0;
    const cb=extImg('brothers:'+b), cs=extImg('sisters:'+s);
    if(b>0&&s===0) return cb?XIMG(cb):_sib(b,0);
    if(s>0&&b===0) return cs?XIMG(cs):_sib(0,s);
    if(b===0&&s===0){ const c0=cb||cs; return c0?XIMG(c0):_sib(0,0); }
    if(!cb&&!cs) return _sib(b,s);
    const half=(h,d,x)=>`<g transform="translate(${x},0) scale(.55)">${h?XIMG(h):d}</g>`;
    return half(cb,_sib(b,0),-26)+half(cs,_sib(0,s),26);
  };
  colorIcon=(c,bw)=>{ const e=!bw&&extImg('favColor:'+c); return e?XIMG(e):_col(c,bw); };
  petIcon=p=>{ const e=p&&extImg('pet:'+p); return e?XIMG(e):_pet(p); };
  hobbiesIcon=h=>{
    h=(h||[]).slice(0,2); const im=h.map(v=>extImg('hobbies:'+v));
    if(!im.some(Boolean)) return _hob(h);
    const one=(i,s)=>im[i]?`<g transform="scale(${s})">${XIMG(im[i])}</g>`:`<g transform="scale(${2.3*s})">${HOBBY[h[i]]||''}</g>`;
    if(h.length===1) return one(0,1);
    return `<g transform="translate(-26,0)">${one(0,.55)}</g><g transform="translate(26,0)">${one(1,.55)}</g>`;
  };
  cardIcon=(key,v,bw)=>{ const e=v!=null&&extImg(key+':'+v); return e?XIMG(e):_card(key,v,bw); };
})();
