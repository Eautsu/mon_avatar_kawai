/* Langues apprises dans la suite « Mon avatar kawaï » (Eautsu).
   Tout ce que la voix dit aux élèves est ici : mots, questions, réponses modèles, phrases des jeux.
   Langue choisie : ?langue=de dans l'adresse, sinon le choix de l'espace enseignant (gardé sur l'ordinateur), sinon l'anglais.
   Ajouter une langue : copier un bloc, traduire, faire relire par une personne qui parle la langue. */

// Les mots de la suite, par catégorie (clés internes, identiques dans toutes les langues)
const CLES={
  age:[6,7,8,9,10], brothers:[1,2,3], sisters:[1,2,3],
  favColor:['rouge','bleu','vert','jaune','rose','violet','orange','noir','blanc'],
  pet:['chien','chat','lapin','poisson','oiseau'],
  hobbies:['foot','danse','dessin','lecture','natation','equitation','musique','jeux'],
  subject:['francais','maths','anglais','sciences','sport','histgeo','arts','musique'],
  weather:['sunny','cloudy','rainy','windy','snowy','stormy','foggy','hot','cold'],
  top:['tshirt','pull','robe','sweat'], hand:['livre','crayon','ballon','chat','baguette'],
  face:['grand','petit','surpris','cool'], hair:['blonds','bruns','noirs','roux'], eyes:['bleus','verts','marron','gris']
};
const cap1=s=>s?s[0].toUpperCase()+s.slice(1):s;

// Fabrique les entrées d'une langue à article : n = mot avec article, pl = pluriel.
// w : mot dit seul (Shuffle), o : forme après « j'ai / qui a », m : « … manque ! »
function entreesArticle(T,{miss,obj=x=>x,seul}){
  const V={};
  for(const cat in T) for(const k in T[cat]){
    const [n,pl,extra]=T[cat][k], e={n,pl:!!pl,w:n,o:obj(n),m:miss(n,!!pl),...(extra||{})};
    if(seul&&seul[cat+':'+k]) e.w=seul[cat+':'+k];
    V[cat+':'+k]=e;
  }
  return V;
}

const LANGUES={
// ======================= ANGLAIS =======================
en:{ code:'en', nom:'anglais', natif:'English', adj:'anglaise',
  accents:[['GB','britannique'],['US','américain']],
  num:['zero','one','two','three','four','five','six','seven','eight','nine','ten'],
  V:(()=>{
    const num=['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
    const color={rouge:'red',bleu:'blue',vert:'green',jaune:'yellow',rose:'pink',violet:'purple',orange:'orange',noir:'black',blanc:'white'};
    const pet={chien:'a dog',chat:'a cat',lapin:'a rabbit',poisson:'a fish',oiseau:'a bird'};
    const hobby={foot:'football',danse:'dancing',dessin:'drawing',lecture:'reading',natation:'swimming',equitation:'horse riding',musique:'music',jeux:'video games'};
    const subject={francais:'French',maths:'maths',anglais:'English',sciences:'science',sport:'P.E.',histgeo:'history and geography',arts:'art',musique:'music'};
    const weather={sunny:'sunny',cloudy:'cloudy',rainy:'rainy',windy:'windy',snowy:'snowy',stormy:'stormy',foggy:'foggy',hot:'hot',cold:'cold'};
    const top={tshirt:'a T-shirt',pull:'a jumper',robe:'a dress',sweat:'a hoodie'};
    const hand={livre:'a book',crayon:'a pencil',ballon:'a ball',chat:'a cat',baguette:'a magic wand'};
    const face={grand:'a big smile',petit:'a small smile',surpris:'surprised',cool:'cool'};
    const hair={blonds:'blond hair',bruns:'brown hair',noirs:'black hair',roux:'red hair'};
    const eyes={bleus:'blue eyes',verts:'green eyes',marron:'brown eyes',gris:'grey eyes'};
    const bare=s=>s.replace(/^an? /,''), V={};
    const put=(id,w,m,o,sw)=>V[id]={w,m,o:o??w,sw:sw??cap1(bare(o??w))};
    for(const a of CLES.age) put('age:'+a,num[a],`${cap1(num[a])} is missing!`);
    for(const k of [1,2,3]){
      put('brothers:'+k,k===1?'a brother':num[k]+' brothers',k===1?'The brother is missing!':`The ${num[k]} brothers are missing!`,k===1?'one brother':num[k]+' brothers');
      put('sisters:'+k,k===1?'a sister':num[k]+' sisters',k===1?'The sister is missing!':`The ${num[k]} sisters are missing!`,k===1?'one sister':num[k]+' sisters');
    }
    for(const [cat,T] of [['favColor',color],['hobbies',hobby],['subject',subject],['weather',weather]]) for(const k in T) put(cat+':'+k,T[k],`${cap1(T[k])} is missing!`);
    for(const [cat,T] of [['pet',pet],['top',top],['hand',hand]]) for(const k in T) put(cat+':'+k,T[k],`The ${bare(T[k])} is missing!`);
    for(const k in face) put('face:'+k,face[k],/^a /.test(face[k])?`The ${bare(face[k])} is missing!`:`${cap1(face[k])} is missing!`);
    for(const k in hair) put('hair:'+k,hair[k],`${cap1(hair[k])} is missing!`);
    for(const k in eyes) put('eyes:'+k,eyes[k],`${cap1(eyes[k])} are missing!`);
    return V;
  })(),
  q:{name:"What's your name?",age:'How old are you?',siblings:'How many brothers and sisters have you got?',
     favColor:"What's your favourite colour?",pet:'Have you got a pet?',hobbies:'What are your favourite hobbies?',subject:"What's your favourite subject at school?"},
  answer(key,c){
    const n=x=>this.num[x]||String(x), V=this.V;
    if(key==='name') return `My name is ${c.name}.`;
    if(key==='age') return `I'm ${n(c.age)}.`;
    if(key==='siblings'){ const b=c.brothers||0, s=c.sisters||0;
      if(!b&&!s) return "I haven't got any brothers or sisters.";
      const bb=b?`${n(b)} brother${b>1?'s':''}`:'', ss=s?`${n(s)} sister${s>1?'s':''}`:'';
      return `I've got ${[bb,ss].filter(Boolean).join(' and ')}.`; }
    if(key==='favColor') return `My favourite colour is ${V['favColor:'+c.favColor].w}.`;
    if(key==='pet') return (!c.pet||c.pet==='aucun')?"I haven't got a pet.":`I've got ${V['pet:'+c.pet].w}.`;
    if(key==='hobbies'){ const h=(c.hobbies||[]).map(x=>V['hobbies:'+x].w); return h.length?`I like ${h.join(' and ')}.`:"I haven't got a favourite hobby."; }
    if(key==='subject') return `My favourite subject is ${V['subject:'+c.subject].w}.`;
    return '';
  },
  aime(h){ return `I like ${this.V['hobbies:'+h].w}.`; },
  ph:{close:'Close your eyes!',open:'Open your eyes!',ask:"What's missing?",hello:'Hello!',bravo:'Well done!'},
  chaine:{titre:'I have… Who has…?',gauche:'I have…',droite:'Who has…?',
    phrase:(a,b,fin)=>`I have ${a}. Who has ${b}?`+(fin?' ... The end!':''), eleve:n=>n}
},

// ======================= ALLEMAND =======================
de:{ code:'de', nom:'allemand', natif:'Deutsch', adj:'allemande',
  accents:[['DE','d’Allemagne'],['AT','d’Autriche'],['CH','de Suisse']],
  num:['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn'],
  V:entreesArticle({
    age:{6:['die Sechs'],7:['die Sieben'],8:['die Acht'],9:['die Neun'],10:['die Zehn']},
    brothers:{1:['der Bruder',0,{o:'einen Bruder',w:'ein Bruder'}],2:['die zwei Brüder',1,{o:'zwei Brüder',w:'zwei Brüder'}],3:['die drei Brüder',1,{o:'drei Brüder',w:'drei Brüder'}]},
    sisters:{1:['die Schwester',0,{o:'eine Schwester',w:'eine Schwester'}],2:['die zwei Schwestern',1,{o:'zwei Schwestern',w:'zwei Schwestern'}],3:['die drei Schwestern',1,{o:'drei Schwestern',w:'drei Schwestern'}]},
    favColor:{rouge:['Rot'],bleu:['Blau'],vert:['Grün'],jaune:['Gelb'],rose:['Rosa'],violet:['Lila'],orange:['Orange'],noir:['Schwarz'],blanc:['Weiß']},
    pet:{chien:['der Hund',0,{ind:'einen Hund'}],chat:['die Katze',0,{ind:'eine Katze'}],lapin:['das Kaninchen',0,{ind:'ein Kaninchen'}],poisson:['der Fisch',0,{ind:'einen Fisch'}],oiseau:['der Vogel',0,{ind:'einen Vogel'}]},
    hobbies:{foot:['Fußball'],danse:['Tanzen'],dessin:['Malen'],lecture:['Lesen'],natation:['Schwimmen'],equitation:['Reiten'],musique:['Musik'],jeux:['Videospiele',1]},
    subject:{francais:['Französisch'],maths:['Mathe'],anglais:['Englisch'],sciences:['Sachunterricht'],sport:['Sport'],histgeo:['Geschichte und Erdkunde',1],arts:['Kunst'],musique:['Musik']},
    weather:{sunny:['die Sonne'],cloudy:['die Wolken',1],rainy:['der Regen'],windy:['der Wind'],snowy:['der Schnee'],stormy:['das Gewitter'],foggy:['der Nebel'],hot:['die Hitze'],cold:['die Kälte']},
    top:{tshirt:['das T-Shirt'],pull:['der Pullover'],robe:['das Kleid'],sweat:['der Kapuzenpulli']},
    hand:{livre:['das Buch'],crayon:['der Bleistift'],ballon:['der Ball'],chat:['die Katze'],baguette:['der Zauberstab']},
    face:{grand:['das große Lächeln'],petit:['das kleine Lächeln'],surpris:['das überraschte Gesicht'],cool:['das Zwinkern']},
    hair:{blonds:['die blonden Haare',1],bruns:['die braunen Haare',1],noirs:['die schwarzen Haare',1],roux:['die roten Haare',1]},
    eyes:{bleus:['die blauen Augen',1],verts:['die grünen Augen',1],marron:['die braunen Augen',1],gris:['die grauen Augen',1]}
  },{miss:(n,pl)=>`${cap1(n)} ${pl?'fehlen':'fehlt'}!`, obj:n=>n.replace(/^der /,'den '),
     seul:{'age:6':'sechs','age:7':'sieben','age:8':'acht','age:9':'neun','age:10':'zehn'}}),
  q:{name:'Wie heißt du?',age:'Wie alt bist du?',siblings:'Hast du Geschwister?',favColor:'Was ist deine Lieblingsfarbe?',
     pet:'Hast du ein Haustier?',hobbies:'Was machst du gern?',subject:'Was ist dein Lieblingsfach?'},
  answer(key,c){
    const n=x=>this.num[x]||String(x), V=this.V;
    if(key==='name') return `Ich heiße ${c.name}.`;
    if(key==='age') return `Ich bin ${n(c.age)} Jahre alt.`;
    if(key==='siblings'){ const b=c.brothers||0, s=c.sisters||0;
      if(!b&&!s) return 'Ich habe keine Geschwister.';
      const bb=b?(b===1?'einen Bruder':`${n(b)} Brüder`):'', ss=s?(s===1?'eine Schwester':`${n(s)} Schwestern`):'';
      return `Ich habe ${[bb,ss].filter(Boolean).join(' und ')}.`; }
    if(key==='favColor') return `Meine Lieblingsfarbe ist ${V['favColor:'+c.favColor].n}.`;
    if(key==='pet') return (!c.pet||c.pet==='aucun')?'Ich habe kein Haustier.':`Ich habe ${V['pet:'+c.pet].ind}.`;
    if(key==='hobbies'){ const h=(c.hobbies||[]).map(x=>V['hobbies:'+x].n); return h.length?`Ich mag ${h.join(' und ')}.`:'Ich habe kein Lieblingshobby.'; }
    if(key==='subject') return `Mein Lieblingsfach ist ${V['subject:'+c.subject].n}.`;
    return '';
  },
  aime(h){ return `Ich mag ${this.V['hobbies:'+h].n}.`; },
  ph:{close:'Augen zu!',open:'Augen auf!',ask:'Was fehlt?',hello:'Hallo!',bravo:'Super!'},
  chaine:{titre:'Ich habe… Wer hat…?',gauche:'Ich habe…',droite:'Wer hat…?',
    phrase:(a,b,fin)=>`Ich habe ${a}. Wer hat ${b}?`+(fin?' ... Ende!':''), eleve:n=>n}
},

// ======================= ESPAGNOL =======================
es:{ code:'es', nom:'espagnol', natif:'Español', adj:'espagnole',
  accents:[['ES','d’Espagne'],['MX','du Mexique'],['US','des États-Unis']],
  num:['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez'],
  V:entreesArticle({
    age:{6:['el seis'],7:['el siete'],8:['el ocho'],9:['el nueve'],10:['el diez']},
    brothers:{1:['el hermano',0,{o:'un hermano',w:'un hermano'}],2:['los dos hermanos',1,{o:'dos hermanos',w:'dos hermanos'}],3:['los tres hermanos',1,{o:'tres hermanos',w:'tres hermanos'}]},
    sisters:{1:['la hermana',0,{o:'una hermana',w:'una hermana'}],2:['las dos hermanas',1,{o:'dos hermanas',w:'dos hermanas'}],3:['las tres hermanas',1,{o:'tres hermanas',w:'tres hermanas'}]},
    favColor:{rouge:['el rojo'],bleu:['el azul'],vert:['el verde'],jaune:['el amarillo'],rose:['el rosa'],violet:['el morado'],orange:['el naranja'],noir:['el negro'],blanc:['el blanco']},
    pet:{chien:['el perro',0,{ind:'un perro'}],chat:['el gato',0,{ind:'un gato'}],lapin:['el conejo',0,{ind:'un conejo'}],poisson:['el pez',0,{ind:'un pez'}],oiseau:['el pájaro',0,{ind:'un pájaro'}]},
    hobbies:{foot:['el fútbol'],danse:['el baile'],dessin:['el dibujo'],lecture:['la lectura'],natation:['la natación'],equitation:['la equitación'],musique:['la música'],jeux:['los videojuegos',1]},
    subject:{francais:['el francés',0,{nu:'francés'}],maths:['las matemáticas',1,{nu:'matemáticas'}],anglais:['el inglés',0,{nu:'inglés'}],sciences:['las ciencias',1,{nu:'ciencias'}],sport:['la educación física',0,{nu:'educación física'}],histgeo:['la historia y la geografía',1,{nu:'historia y geografía'}],arts:['la plástica',0,{nu:'plástica'}],musique:['la música',0,{nu:'música'}]},
    weather:{sunny:['el sol'],cloudy:['las nubes',1],rainy:['la lluvia'],windy:['el viento'],snowy:['la nieve'],stormy:['la tormenta'],foggy:['la niebla'],hot:['el calor'],cold:['el frío']},
    top:{tshirt:['la camiseta'],pull:['el jersey'],robe:['el vestido'],sweat:['la sudadera']},
    hand:{livre:['el libro'],crayon:['el lápiz'],ballon:['la pelota'],chat:['el gato'],baguette:['la varita mágica']},
    face:{grand:['la sonrisa grande'],petit:['la sonrisa pequeña'],surpris:['la cara de sorpresa'],cool:['el guiño']},
    hair:{blonds:['el pelo rubio'],bruns:['el pelo castaño'],noirs:['el pelo negro'],roux:['el pelo pelirrojo']},
    eyes:{bleus:['los ojos azules',1],verts:['los ojos verdes',1],marron:['los ojos marrones',1],gris:['los ojos grises',1]}
  },{miss:(n,pl)=>`¡${pl?'Faltan':'Falta'} ${n}!`,
     seul:{'age:6':'seis','age:7':'siete','age:8':'ocho','age:9':'nueve','age:10':'diez'}}),
  q:{name:'¿Cómo te llamas?',age:'¿Cuántos años tienes?',siblings:'¿Tienes hermanos?',favColor:'¿Cuál es tu color favorito?',
     pet:'¿Tienes mascota?',hobbies:'¿Qué te gusta hacer?',subject:'¿Cuál es tu asignatura favorita?'},
  answer(key,c){
    const n=x=>this.num[x]||String(x), V=this.V;
    if(key==='name') return `Me llamo ${c.name}.`;
    if(key==='age') return `Tengo ${n(c.age)} años.`;
    if(key==='siblings'){ const b=c.brothers||0, s=c.sisters||0;
      if(!b&&!s) return 'No tengo hermanos.';
      const bb=b?(b===1?'un hermano':`${n(b)} hermanos`):'', ss=s?(s===1?'una hermana':`${n(s)} hermanas`):'';
      return `Tengo ${[bb,ss].filter(Boolean).join(' y ')}.`; }
    if(key==='favColor') return `Mi color favorito es ${V['favColor:'+c.favColor].n}.`;
    if(key==='pet') return (!c.pet||c.pet==='aucun')?'No tengo mascota.':`Tengo ${V['pet:'+c.pet].ind}.`;
    if(key==='hobbies'){ const h=(c.hobbies||[]).map(x=>V['hobbies:'+x]);
      if(!h.length) return 'No tengo un pasatiempo favorito.';
      return `Me ${h.length>1||h[0].pl?'gustan':'gusta'} ${h.map(x=>x.n).join(' y ')}.`; }
    if(key==='subject') return `Mi asignatura favorita es ${V['subject:'+c.subject].nu}.`;
    return '';
  },
  aime(h){ const x=this.V['hobbies:'+h]; return `Me ${x.pl?'gustan':'gusta'} ${x.n}.`; },
  ph:{close:'¡Cerrad los ojos!',open:'¡Abrid los ojos!',ask:'¿Qué falta?',hello:'¡Hola!',bravo:'¡Muy bien!'},
  chaine:{titre:'Yo tengo… ¿Quién tiene…?',gauche:'Yo tengo…',droite:'¿Quién tiene…?',
    phrase:(a,b,fin)=>`Yo tengo ${a}. ¿Quién tiene ${b}?`+(fin?' ... ¡Fin!':''), eleve:n=>'a '+n}
},

// ======================= ITALIEN =======================
it:{ code:'it', nom:'italien', natif:'Italiano', adj:'italienne',
  accents:[['IT','d’Italie'],['CH','de Suisse']],
  num:['zero','uno','due','tre','quattro','cinque','sei','sette','otto','nove','dieci'],
  V:entreesArticle({
    age:{6:['il sei'],7:['il sette'],8:["l'otto"],9:['il nove'],10:['il dieci']},
    brothers:{1:['il fratello',0,{o:'un fratello',w:'un fratello'}],2:['i due fratelli',1,{o:'due fratelli',w:'due fratelli'}],3:['i tre fratelli',1,{o:'tre fratelli',w:'tre fratelli'}]},
    sisters:{1:['la sorella',0,{o:'una sorella',w:'una sorella'}],2:['le due sorelle',1,{o:'due sorelle',w:'due sorelle'}],3:['le tre sorelle',1,{o:'tre sorelle',w:'tre sorelle'}]},
    favColor:{rouge:['il rosso'],bleu:['il blu'],vert:['il verde'],jaune:['il giallo'],rose:['il rosa'],violet:['il viola'],orange:["l'arancione"],noir:['il nero'],blanc:['il bianco']},
    pet:{chien:['il cane',0,{ind:'un cane'}],chat:['il gatto',0,{ind:'un gatto'}],lapin:['il coniglio',0,{ind:'un coniglio'}],poisson:['il pesce',0,{ind:'un pesce'}],oiseau:["l'uccellino",0,{ind:'un uccellino'}]},
    hobbies:{foot:['il calcio'],danse:['la danza'],dessin:['il disegno'],lecture:['la lettura'],natation:['il nuoto'],equitation:["l'equitazione"],musique:['la musica'],jeux:['i videogiochi',1]},
    subject:{francais:['il francese',0,{nu:'francese'}],maths:['la matematica',0,{nu:'matematica'}],anglais:["l'inglese",0,{nu:'inglese'}],sciences:['le scienze',1,{nu:'scienze'}],sport:["l'educazione fisica",0,{nu:'educazione fisica'}],histgeo:['la storia e la geografia',1,{nu:'storia e geografia'}],arts:["l'arte",0,{nu:'arte'}],musique:['la musica',0,{nu:'musica'}]},
    weather:{sunny:['il sole'],cloudy:['le nuvole',1],rainy:['la pioggia'],windy:['il vento'],snowy:['la neve'],stormy:['il temporale'],foggy:['la nebbia'],hot:['il caldo'],cold:['il freddo']},
    top:{tshirt:['la maglietta'],pull:['il maglione'],robe:['il vestito'],sweat:['la felpa']},
    hand:{livre:['il libro'],crayon:['la matita'],ballon:['la palla'],chat:['il gatto'],baguette:['la bacchetta magica']},
    face:{grand:['il sorriso grande'],petit:['il sorriso piccolo'],surpris:['la faccia sorpresa'],cool:["l'occhiolino"]},
    hair:{blonds:['i capelli biondi',1],bruns:['i capelli castani',1],noirs:['i capelli neri',1],roux:['i capelli rossi',1]},
    eyes:{bleus:['gli occhi azzurri',1],verts:['gli occhi verdi',1],marron:['gli occhi marroni',1],gris:['gli occhi grigi',1]}
  },{miss:(n,pl)=>`${pl?'Mancano':'Manca'} ${n}!`,
     seul:{'age:6':'sei','age:7':'sette','age:8':'otto','age:9':'nove','age:10':'dieci'}}),
  q:{name:'Come ti chiami?',age:'Quanti anni hai?',siblings:'Hai fratelli o sorelle?',favColor:'Qual è il tuo colore preferito?',
     pet:'Hai un animale?',hobbies:'Che cosa ti piace fare?',subject:'Qual è la tua materia preferita?'},
  answer(key,c){
    const n=x=>this.num[x]||String(x), V=this.V;
    if(key==='name') return `Mi chiamo ${c.name}.`;
    if(key==='age') return `Ho ${n(c.age)} anni.`;
    if(key==='siblings'){ const b=c.brothers||0, s=c.sisters||0;
      if(!b&&!s) return 'Non ho fratelli né sorelle.';
      const bb=b?(b===1?'un fratello':`${n(b)} fratelli`):'', ss=s?(s===1?'una sorella':`${n(s)} sorelle`):'';
      return `Ho ${[bb,ss].filter(Boolean).join(' e ')}.`; }
    if(key==='favColor') return `Il mio colore preferito è ${V['favColor:'+c.favColor].n}.`;
    if(key==='pet') return (!c.pet||c.pet==='aucun')?'Non ho animali.':`Ho ${V['pet:'+c.pet].ind}.`;
    if(key==='hobbies'){ const h=(c.hobbies||[]).map(x=>V['hobbies:'+x]);
      if(!h.length) return 'Non ho un passatempo preferito.';
      return `Mi ${h.length>1||h[0].pl?'piacciono':'piace'} ${h.map(x=>x.n).join(' e ')}.`; }
    if(key==='subject') return `La mia materia preferita è ${V['subject:'+c.subject].nu}.`;
    return '';
  },
  aime(h){ const x=this.V['hobbies:'+h]; return `Mi ${x.pl?'piacciono':'piace'} ${x.n}.`; },
  ph:{close:'Chiudete gli occhi!',open:'Aprite gli occhi!',ask:'Cosa manca?',hello:'Ciao!',bravo:'Bravi!'},
  chaine:{titre:'Io ho… Chi ha…?',gauche:'Io ho…',droite:'Chi ha…?',
    phrase:(a,b,fin)=>`Io ho ${a}. Chi ha ${b}?`+(fin?' ... Fine!':''), eleve:n=>n}
},

// ======================= FRANÇAIS (langue apprise, ex. classe correspondante) =======================
fr:{ code:'fr', nom:'français', natif:'Français', adj:'française',
  accents:[['FR','de France'],['CA','du Canada'],['BE','de Belgique'],['CH','de Suisse']],
  num:['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix'],
  V:entreesArticle({
    age:{6:['le six'],7:['le sept'],8:['le huit'],9:['le neuf'],10:['le dix']},
    brothers:{1:['le frère',0,{o:'un frère',w:'un frère'}],2:['les deux frères',1,{o:'deux frères',w:'deux frères'}],3:['les trois frères',1,{o:'trois frères',w:'trois frères'}]},
    sisters:{1:['la sœur',0,{o:'une sœur',w:'une sœur'}],2:['les deux sœurs',1,{o:'deux sœurs',w:'deux sœurs'}],3:['les trois sœurs',1,{o:'trois sœurs',w:'trois sœurs'}]},
    favColor:{rouge:['le rouge'],bleu:['le bleu'],vert:['le vert'],jaune:['le jaune'],rose:['le rose'],violet:['le violet'],orange:["l'orange"],noir:['le noir'],blanc:['le blanc']},
    pet:{chien:['le chien',0,{ind:'un chien'}],chat:['le chat',0,{ind:'un chat'}],lapin:['le lapin',0,{ind:'un lapin'}],poisson:['le poisson',0,{ind:'un poisson'}],oiseau:["l'oiseau",0,{ind:'un oiseau'}]},
    hobbies:{foot:['le football'],danse:['la danse'],dessin:['le dessin'],lecture:['la lecture'],natation:['la natation'],equitation:["l'équitation"],musique:['la musique'],jeux:['les jeux vidéo',1]},
    subject:{francais:['le français'],maths:['les maths',1],anglais:["l'anglais"],sciences:['les sciences',1],sport:['le sport'],histgeo:["l'histoire-géographie"],arts:['les arts plastiques',1],musique:['la musique']},
    weather:{sunny:['le soleil'],cloudy:['les nuages',1],rainy:['la pluie'],windy:['le vent'],snowy:['la neige'],stormy:["l'orage"],foggy:['le brouillard'],hot:['la chaleur'],cold:['le froid']},
    top:{tshirt:['le tee-shirt'],pull:['le pull'],robe:['la robe'],sweat:['le sweat']},
    hand:{livre:['le livre'],crayon:['le crayon'],ballon:['le ballon'],chat:['le chat'],baguette:['la baguette magique']},
    face:{grand:['le grand sourire'],petit:['le petit sourire'],surpris:["l'air surpris"],cool:["le clin d'œil"]},
    hair:{blonds:['les cheveux blonds',1],bruns:['les cheveux bruns',1],noirs:['les cheveux noirs',1],roux:['les cheveux roux',1]},
    eyes:{bleus:['les yeux bleus',1],verts:['les yeux verts',1],marron:['les yeux marron',1],gris:['les yeux gris',1]}
  },{miss:n=>`Il manque ${n} !`,
     seul:{'age:6':'six','age:7':'sept','age:8':'huit','age:9':'neuf','age:10':'dix'}}),
  q:{name:'Comment tu t’appelles ?',age:'Quel âge as-tu ?',siblings:'Est-ce que tu as des frères et sœurs ?',favColor:'Quelle est ta couleur préférée ?',
     pet:'Est-ce que tu as un animal ?',hobbies:'Qu’est-ce que tu aimes faire ?',subject:'Quelle est ta matière préférée ?'},
  answer(key,c){
    const n=x=>this.num[x]||String(x), V=this.V;
    if(key==='name') return `Je m’appelle ${c.name}.`;
    if(key==='age') return `J’ai ${n(c.age)} ans.`;
    if(key==='siblings'){ const b=c.brothers||0, s=c.sisters||0;
      if(!b&&!s) return 'Je n’ai pas de frère ni de sœur.';
      const bb=b?(b===1?'un frère':`${n(b)} frères`):'', ss=s?(s===1?'une sœur':`${n(s)} sœurs`):'';
      return `J’ai ${[bb,ss].filter(Boolean).join(' et ')}.`; }
    if(key==='favColor') return `Ma couleur préférée, c’est ${V['favColor:'+c.favColor].n}.`;
    if(key==='pet') return (!c.pet||c.pet==='aucun')?'Je n’ai pas d’animal.':`J’ai ${V['pet:'+c.pet].ind}.`;
    if(key==='hobbies'){ const h=(c.hobbies||[]).map(x=>V['hobbies:'+x].n); return h.length?`J’aime ${h.join(' et ')}.`:'Je n’ai pas de loisir préféré.'; }
    if(key==='subject') return `Ma matière préférée, c’est ${V['subject:'+c.subject].n}.`;
    return '';
  },
  aime(h){ return `J’aime ${this.V['hobbies:'+h].n}.`; },
  ph:{close:'Fermez les yeux !',open:'Ouvrez les yeux !',ask:'Qu’est-ce qui manque ?',hello:'Bonjour !',bravo:'Bravo !'},
  chaine:{titre:'J’ai… Qui a… ?',gauche:'J’ai…',droite:'Qui a… ?',
    phrase:(a,b,fin)=>`J’ai ${a}. Qui a ${b} ?`+(fin?' ... Fin !':''), eleve:n=>n}
}
};
// Mot dit seul (Shuffle) : pour l'anglais « Dog », pour les autres le mot avec son article
for(const L of Object.values(LANGUES)) for(const e of Object.values(L.V)) if(!e.sw) e.sw=cap1(e.w);

// ---------- Langue choisie ----------
const LANGUE_CODE=(()=>{
  let c=new URLSearchParams(location.search).get('langue');
  if(!c){ try{ c=localStorage.getItem('suite-langue'); }catch(e){} }
  return LANGUES[c]?c:'en';
})();
const LANG=LANGUES[LANGUE_CODE];
function choisirLangue(code){ try{ localStorage.setItem('suite-langue',code); }catch(e){} }
// Mot / phrase d'un élément : LANG.V['pet:chien'].w (mot), .m (« … manque ! »), .o (après « j'ai »), .sw (Shuffle)
const motDe=(cat,k)=>LANG.V[cat+':'+k];
