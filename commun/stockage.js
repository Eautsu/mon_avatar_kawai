/* Stockage de la suite : IndexedDB (plusieurs centaines de Mo possibles) au lieu de localStorage (≈ 5 Mo).
   KV.get(clé, défaut) et KV.set(clé, valeur) renvoient des promesses.
   À la première lecture, une ancienne donnée trouvée dans localStorage est recopiée dans IndexedDB puis effacée de localStorage. */
const KV=(()=>{
  let dbP=null;
  const open=()=>dbP||(dbP=new Promise((res,rej)=>{
    try{ const r=indexedDB.open('suiteKawai',1); r.onupgradeneeded=()=>r.result.createObjectStore('kv'); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); }
    catch(e){ rej(e); }
  }));
  const tx=async(mode,fn)=>{ const d=await open(); return new Promise((res,rej)=>{ const t=d.transaction('kv',mode); const r=fn(t.objectStore('kv')); t.oncomplete=()=>res(r&&r.result); t.onerror=()=>rej(t.error); }); };
  const mem={};
  async function get(key,dflt){
    try{
      let v=await tx('readonly',st=>st.get(key));
      if(v===undefined){
        let old=null; try{ old=localStorage.getItem(key); }catch(e){}
        if(old!=null){ try{ v=JSON.parse(old); await tx('readwrite',st=>st.put(v,key)); try{ localStorage.removeItem(key); }catch(e){} }catch(e){} }
      }
      return v===undefined?(key in mem?mem[key]:dflt):v;
    }catch(e){
      try{ const o=localStorage.getItem(key); if(o!=null) return JSON.parse(o); }catch(e2){}
      return key in mem?mem[key]:dflt;
    }
  }
  async function set(key,val){
    mem[key]=val;
    try{ await tx('readwrite',st=>st.put(val,key)); return true; }
    catch(e){ try{ localStorage.setItem(key,JSON.stringify(val)); return true; }catch(e2){ return false; } }
  }
  return {get,set};
})();
