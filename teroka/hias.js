// Gambar dinding: pilih sendiri gambar untuk setiap bingkai di rak. Bingkai yang tak dipilih diisi sendiri dengan gambar terbaik
import {$L} from './bahasa.js';
import {ik} from './ikon.js';
const ikan=p=>String(p.sp).startsWith('ik-');
export class UrusHias{
  // S, save, $, el, rumah, snd, vib, semua() -> gambar, segar()
  constructor(o){Object.assign(this,o);const S=this.S;S.hias=Array.from({length:8},(_,i)=>S.hias?.[i]||0);this.i=0;this.L=[];this.$('hsl').addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();e.stopPropagation();e.currentTarget.scrollLeft+=e.deltaY}},{passive:false})}
  // a: semua gambar tersimpan. Pulangkan lapan gambar ikut susunan bingkai
  susun(a){const H=this.S.hias,G=new Map(a.map(p=>[p.id,p])),w=a.filter(p=>(p.hit||p.fav)&&!ikan(p)),A=[...w.filter(p=>p.fav).sort((x,y)=>y.t-x.t),...w.filter(p=>!p.fav).sort((x,y)=>y.score-x.score),...a.filter(ikan).sort((x,y)=>y.t-x.t)],K=H.map(id=>id&&G.get(id)||null),d=new Set(K.filter(Boolean).map(p=>p.id));
    this.L=[...w,...a.filter(ikan)].sort((x,y)=>y.t-x.t).slice(0,120);
    const ambil=p=>{if(!p||d.has(p.id))return null;d.add(p.id);return p};
    // tempat asal dulu, supaya gambar lain tak beralih bila satu bingkai ditukar
    for(let i=0;i<8;i++)K[i]=K[i]||ambil(A[i]);for(let i=0;i<8;i++)K[i]=K[i]||ambil(A.find(p=>!d.has(p.id)));this.K=K;if(this.bk)this.lukis();return K}
  buka(i=0){this.bk=true;this.i=i;this.rumah.pandang('rak');this.rumah.bk=i;this.$('hsl').scrollLeft=0;this.lukis()}
  tutup(){if(!this.bk)return;this.bk=false;this.rumah.bk=-1}
  pilih(i){this.i=i;this.rumah.bk=i;this.snd.burst(.05,520,1,.05,0);this.lukis()}
  letak(id){const H=this.S.hias,i=this.i,j=id?H.indexOf(id):-1;if(H[i]===id)return;if(j>=0)H[j]=H[i];H[i]=id;this.save();this.snd.burst(.07,360,1,.10,0);this.vib(12);this.rumah.goyang(i);if(j>=0)this.rumah.goyang(j);this.segar()}
  lukis(){const{el}=this,L=this.L,H=this.S.hias,kini=this.K?.[this.i]?.id;this.$('hsp').textContent=L.length?$L('Pilih gambar untuk bingkai ni'):$L('Belum ada gambar. Ambil gambar dalam hutan dulu.');
    const a=el('button','au','Auto');a.setAttribute('aria-label',$L('Automatik, ikut gambar terbaik'));a.setAttribute('aria-pressed',!H[this.i]);a.onclick=()=>this.letak(0);
    this.$('hsl').replaceChildren(...(L.length?[a]:[]),...L.map(p=>{const b=el('button'),g=el('img');g.src=p.th;g.alt='';g.decoding='async';b.append(g);b.setAttribute('aria-label',p.name||$L('Gambar'));b.setAttribute('aria-pressed',p.id===kini);b.classList.toggle('dah',H.includes(p.id)&&p.id!==kini);b.onclick=()=>this.letak(p.id);return b}))}
}
