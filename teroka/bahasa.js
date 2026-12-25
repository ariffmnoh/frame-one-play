// Dua bahasa: Melayu Malaysia (asal, terus dalam kod) dan Inggeris (bahasa_en.js). Tukar bahasa = simpan pilihan dan muat semula
import EN from './bahasa_en.js';
let b='ms';try{b=localStorage.getItem('rimba-bahasa')||b}catch{}if(location.hash==='#en'||location.hash==='#ms')b=location.hash.slice(1);
export const BI=b==='en',tiada=new Set();
const isi=(t,v)=>{let i=0;return t.replace(/¤/g,()=>v[i++])};
// $L('ayat') atau $L`ayat ${nilai}`
export const $L=(s,...v)=>{const p=Array.isArray(s),k=p?s.join('¤'):s;if(BI&&k){const t=EN[k];if(t!=null)return p?isi(t,v):t;tiada.add(k)}return p?isi(k,v):k};
// ayat yang dah siap diisi (contohnya komen pada gambar lama): cari corak yang sepadan
let PL=null;const kecil=g=>EN[g]??EN[g[0]?.toUpperCase()+g.slice(1)]?.toLowerCase()??g;
export const $P=s=>{if(!BI||!s)return s;if(EN[s]!=null)return EN[s];PL=PL||Object.keys(EN).filter(k=>k.includes('¤')&&k.replace(/¤/g,'').length>4).sort((a,b)=>b.length-a.length).map(k=>[new RegExp('^'+k.split('¤').map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('(.*?)')+'$'),EN[k]]);for(const[r,t]of PL){const m=s.match(r);if(m)return isi(t,m.slice(1).map(kecil))}return s};
export const tukarBahasa=k=>{try{localStorage.setItem('rimba-bahasa',k)}catch{}try{history.replaceState(null,'',location.pathname+location.search+(k==='en'?'#en':'#ms'))}catch{}location.reload()};
// teks tetap dalam index.html
if(BI){document.documentElement.lang='en';const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const t=n.data.trim();if(t&&EN[t]&&!/SCRIPT|STYLE/.test(n.parentNode.nodeName))n.data=n.data.replace(t,EN[t])}for(const e of document.querySelectorAll('[aria-label],[alt],[title]'))for(const a of['aria-label','alt','title']){const t=e.getAttribute(a);if(t&&EN[t])e.setAttribute(a,EN[t])}}
