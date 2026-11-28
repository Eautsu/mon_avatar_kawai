/* Dessins de la météo (suite d'anglais – Eautsu) */

const WEATHER=(()=>{
  const S='stroke="#3B2A2A" stroke-linejoin="round" stroke-linecap="round"', O=S+' stroke-width="3"';
  const face=(x,y,k=1,mood='smile')=>`<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="-8" cy="-2" rx="2.6" ry="3.4" fill="#3B2A2A"/><ellipse cx="8" cy="-2" rx="2.6" ry="3.4" fill="#3B2A2A"/>`+
    `<circle cx="-13" cy="5" r="3.2" fill="#F7A1B5" opacity=".8"/><circle cx="13" cy="5" r="3.2" fill="#F7A1B5" opacity=".8"/>`+
    (mood==='smile'?`<path d="M-4,4 Q0,8 4,4" fill="none" ${S} stroke-width="2.2"/>`:mood==='o'?`<ellipse cx="0" cy="6" rx="2.6" ry="3" fill="#3B2A2A"/>`:`<path d="M-4,7 Q0,3 4,7" fill="none" ${S} stroke-width="2.2"/>`)+`</g>`;
  const CLOUD='M-36,16 A14,14 0 0 1 -28,-9 A21,21 0 0 1 8,-22 A16,16 0 0 1 32,-4 A12,12 0 0 1 36,16 Z';
  const cloud=(x,y,k,fill,mood)=>`<g transform="translate(${x},${y}) scale(${k})"><path d="${CLOUD}" fill="${fill}" ${O}/>${mood?face(0,2,1,mood):''}</g>`;
  const sun=(x,y,k)=>{ let r=''; for(let i=0;i<8;i++){ const a=i*Math.PI/4, c=Math.cos(a), s=Math.sin(a); r+=`<line x1="${(31*c).toFixed(1)}" y1="${(31*s).toFixed(1)}" x2="${(42*c).toFixed(1)}" y2="${(42*s).toFixed(1)}" stroke="#F5A623" stroke-width="6" stroke-linecap="round"/>`; }
    return `<g transform="translate(${x},${y}) scale(${k})">${r}<circle r="25" fill="#FFD43B" ${O}/></g>`; };
  const drop=(x,y)=>`<path transform="translate(${x},${y})" d="M0,-8 Q6,0 6,4 A6,6 0 0 1 -6,4 Q-6,0 0,-8 Z" fill="#4DA3FF" ${S} stroke-width="2.2"/>`;
  const flake=(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})" stroke="#7FB8E6" stroke-width="3" stroke-linecap="round"><line x1="0" y1="-8" x2="0" y2="8"/><line x1="-7" y1="-4" x2="7" y2="4"/><line x1="-7" y1="4" x2="7" y2="-4"/></g>`;
  const thermo=(fill,level)=>`<g transform="translate(-14,0)"><rect x="-9" y="-40" width="18" height="62" rx="9" fill="#fff" ${O}/><rect x="-4" y="${22-level}" width="8" height="${level}" fill="${fill}"/><circle cy="28" r="14" fill="${fill}" ${O}/>`+
    [-28,-16,-4,8].map(y=>`<line x1="9" y1="${y}" x2="14" y2="${y}" stroke="#3B2A2A" stroke-width="2.5" stroke-linecap="round"/>`).join('')+`</g>`;
  return {
    sunny: sun(0,0,1)+face(0,2),
    cloudy: cloud(12,-12,.8,'#C9D3DD')+cloud(-6,10,1,'#fff','smile'),
    rainy: cloud(0,-14,1,'#DCE6F0','sad')+drop(-22,24)+drop(0,34)+drop(22,24)+drop(-11,44)+drop(11,44),
    windy: `<g fill="none" stroke="#6FA8DC" stroke-width="6" stroke-linecap="round"><path d="M-44,-18 H14 A12,12 0 1 0 2,-30"/><path d="M-44,2 H30 A12,12 0 1 1 18,14"/><path d="M-36,22 H4 A10,10 0 1 1 -6,32"/></g>`+
      `<path d="M30,-38 Q46,-40 44,-24 Q30,-22 30,-38 Z" fill="#7CC36E" ${S} stroke-width="2.5"/>`,
    snowy: cloud(0,-14,1,'#fff','smile')+flake(-24,26)+flake(0,38)+flake(24,26)+flake(-12,48,.7)+flake(14,48,.7),
    stormy: cloud(0,-14,1,'#8E9AAE','o')+`<path d="M2,8 L-12,30 L0,30 L-8,50 L16,22 L4,22 L12,8 Z" fill="#FFD43B" ${O}/>`,
    foggy: cloud(0,-16,.95,'#E4E8EE','smile')+`<g stroke="#A9B4C2" stroke-width="6" stroke-linecap="round"><line x1="-40" y1="18" x2="26" y2="18"/><line x1="-26" y1="32" x2="40" y2="32"/><line x1="-38" y1="46" x2="20" y2="46"/></g>`,
    hot: sun(22,-26,.55)+thermo('#E74C3C',54),
    cold: flake(24,-26,1.6)+thermo('#4DA3FF',12)
  };
})();

const WEATHER_KEYS=['sunny','cloudy','rainy','windy','snowy','stormy','foggy','hot','cold'];
