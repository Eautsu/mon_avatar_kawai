/* Dessins complémentaires (suite d'anglais – Eautsu) : réponses présentes dans les jeux What's missing?
   mais pas dans les cartes d'identité. Cadre : viewBox "-55 -55 110 110". */
const DESSINS_PLUS=(()=>{
  const S='stroke="#3B2A2A" stroke-linejoin="round" stroke-linecap="round"', O=S+' stroke-width="3"';
  const eyes=(x,y,g=8,r=2.6)=>`<ellipse cx="${x-g}" cy="${y}" rx="${r}" ry="${r*1.3}" fill="#3B2A2A"/><ellipse cx="${x+g}" cy="${y}" rx="${r}" ry="${r*1.3}" fill="#3B2A2A"/>`;
  const blush=(x,y,g=13)=>`<circle cx="${x-g}" cy="${y}" r="3.2" fill="#F7A1B5" opacity=".8"/><circle cx="${x+g}" cy="${y}" r="3.2" fill="#F7A1B5" opacity=".8"/>`;
  const smile=(x,y)=>`<path d="M${x-4},${y} Q${x},${y+4} ${x+4},${y}" fill="none" ${S} stroke-width="2.2"/>`;
  const note=(x,y,k=1)=>`<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="0" cy="0" rx="6" ry="4.5" fill="#3B2A2A" transform="rotate(-20)"/><path d="M5,-2 V-24 Q12,-20 14,-14" fill="none" ${S} stroke-width="3"/></g>`;
  return {
    mouse:
      `<path d="M30,22 Q48,20 46,4 Q44,-8 52,-12" fill="none" stroke="#E79BB0" stroke-width="4" stroke-linecap="round"/>`+
      `<circle cx="-22" cy="-22" r="15" fill="#B9BEC8" ${O}/><circle cx="-22" cy="-22" r="8" fill="#F7B6C8"/>`+
      `<circle cx="18" cy="-22" r="15" fill="#B9BEC8" ${O}/><circle cx="18" cy="-22" r="8" fill="#F7B6C8"/>`+
      `<ellipse cx="-2" cy="8" rx="34" ry="28" fill="#C9CED6" ${O}/>`+
      eyes(-2,2,11)+blush(-2,12,19)+`<ellipse cx="-2" cy="11" rx="4" ry="3" fill="#E96A8C"/>`+
      `<g stroke="#3B2A2A" stroke-width="1.6" stroke-linecap="round"><line x1="-12" y1="13" x2="-30" y2="10"/><line x1="-12" y1="16" x2="-30" y2="19"/><line x1="8" y1="13" x2="26" y2="10"/><line x1="8" y1="16" x2="26" y2="19"/></g>`,
    tortoise:
      `<ellipse cx="-24" cy="26" rx="8" ry="6" fill="#8BC97A" ${O}/><ellipse cx="18" cy="26" rx="8" ry="6" fill="#8BC97A" ${O}/>`+
      `<circle cx="34" cy="-2" r="15" fill="#9AD488" ${O}/>`+eyes(36,-5,6,2.3)+smile(37,3)+
      `<path d="M-44,20 Q-44,-30 -4,-30 Q36,-30 36,20 Z" fill="#6BAE5B" ${O}/>`+
      `<g fill="none" stroke="#3E7A33" stroke-width="2.5" stroke-linejoin="round"><path d="M-16,-18 L-4,-24 L8,-18 L8,-4 L-4,2 L-16,-4 Z"/><path d="M-16,-4 L-28,2 L-34,16"/><path d="M8,-4 L20,2 L26,16"/><path d="M-4,2 L-4,18"/><path d="M-16,-18 L-26,-12"/><path d="M8,-18 L18,-12"/></g>`+
      `<rect x="-48" y="16" width="88" height="8" rx="4" fill="#C9A66B" ${O}/>`,
    boardgame:
      `<g transform="rotate(-8)"><rect x="-44" y="-30" width="76" height="64" rx="8" fill="#FFF3D6" ${O}/>`+
      [0,1,2,3].map(r=>[0,1,2,3].map(c=>(r+c)%2?`<rect x="${-38+c*16}" y="${-24+r*13}" width="16" height="13" fill="#7C6CD8" opacity=".75"/>`:'').join('')).join('')+
      `</g><path d="M30,10 L48,4 L54,22 L36,28 Z" fill="#fff" ${O}/><circle cx="40" cy="13" r="2.3" fill="#3B2A2A"/><circle cx="45" cy="20" r="2.3" fill="#3B2A2A"/>`+
      `<path d="M-30,46 L-22,46 L-24,30 A8,8 0 1 0 -28,30 Z" fill="#E8638C" ${O}/>`,
    tennis:
      `<g transform="rotate(-35)"><rect x="-5" y="18" width="10" height="34" rx="5" fill="#F5A623" ${O}/>`+
      `<ellipse cx="0" cy="-12" rx="24" ry="30" fill="#fff" stroke="#E8638C" stroke-width="7"/>`+
      `<g stroke="#C9B8C6" stroke-width="1.6">${[-16,-8,0,8,16].map(x=>`<line x1="${x}" y1="${-12-Math.sqrt(1-(x/24)**2)*28}" x2="${x}" y2="${-12+Math.sqrt(1-(x/24)**2)*28}"/>`).join('')}${[-32,-22,-12,-2,8].map(y=>`<line x1="${-Math.sqrt(1-((y+12)/30)**2)*22}" y1="${y}" x2="${Math.sqrt(1-((y+12)/30)**2)*22}" y2="${y}"/>`).join('')}</g>`+
      `<ellipse cx="0" cy="-12" rx="24" ry="30" fill="none" ${O}/></g>`+
      `<circle cx="34" cy="26" r="13" fill="#D8F04A" ${O}/><path d="M24,18 Q34,26 26,36 M44,16 Q34,26 42,36" fill="none" stroke="#fff" stroke-width="2.5"/>`,
    singing:
      `<g transform="rotate(25)"><rect x="-7" y="2" width="14" height="44" rx="7" fill="#7A6A78" ${O}/><circle cx="0" cy="-12" r="18" fill="#C9CED6" ${O}/>`+
      `<g stroke="#8E9AAE" stroke-width="2"><line x1="-12" y1="-18" x2="12" y2="-18"/><line x1="-16" y1="-10" x2="16" y2="-10"/><line x1="-14" y1="-2" x2="14" y2="-2"/></g></g>`+
      note(-32,-6,1.1)+note(30,-22,.9)+note(-20,-34,.7),
    geography:
      `<path d="M-30,44 H30" ${O}/><path d="M0,30 V44" ${O}/><path d="M-36,0 A36,36 0 0 0 26,26" fill="none" stroke="#C9A66B" stroke-width="5" stroke-linecap="round"/>`+
      `<circle cx="0" cy="-6" r="30" fill="#6FB8F0" ${O}/>`+
      `<path d="M-20,-24 Q-8,-30 -4,-20 Q2,-12 -8,-8 Q-14,2 -22,-4 Q-30,-12 -20,-24 Z" fill="#7CC36E" ${S} stroke-width="2"/>`+
      `<path d="M8,-2 Q20,-8 24,4 Q22,16 12,18 Q4,12 8,-2 Z" fill="#7CC36E" ${S} stroke-width="2"/>`+
      `<path d="M6,-30 Q16,-30 18,-22 Q12,-18 6,-24 Z" fill="#7CC36E" ${S} stroke-width="2"/>`+
      `<ellipse cx="0" cy="-6" rx="12" ry="30" fill="none" stroke="#3B2A2A" stroke-width="1.4" opacity=".45"/><line x1="-30" y1="-6" x2="30" y2="-6" stroke="#3B2A2A" stroke-width="1.4" opacity=".45"/>`,
    history:
      `<rect x="-26" y="-14" width="52" height="54" fill="#D9CBB8" ${O}/>`+
      `<path d="M-46,40 V-26 H-42 V-32 H-36 V-26 H-32 V-32 H-26 V40 Z" fill="#CBBBA5" ${O}/>`+
      `<path d="M46,40 V-26 H42 V-32 H36 V-26 H32 V-32 H26 V40 Z" fill="#CBBBA5" ${O}/>`+
      `<path d="M-26,-14 V-22 H-18 V-14 H-10 V-22 H-2 V-14 H6 V-22 H14 V-14 H26 V-22" fill="none" ${O}/>`+
      `<path d="M-12,40 V18 A12,12 0 0 1 12,18 V40 Z" fill="#8B5A2B" ${O}/>`+
      `<rect x="-40" y="-12" width="6" height="10" rx="3" fill="#3B2A2A"/><rect x="34" y="-12" width="6" height="10" rx="3" fill="#3B2A2A"/>`+
      `<path d="M36,-32 V-50 L50,-45 L36,-40" fill="#E8638C" ${O}/>`
  };
})();
