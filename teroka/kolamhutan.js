// Kolam di halaman, dilihat dan dipancing dari dalam peta. Ikan, makanan dan renangnya sama dengan skrin kolam di rumah.
// Pancing.js menganggap permukaan air di y=0, jadi semua benda memancing di sini diletak dalam kumpulan yang dinaikkan ke paras air kolam.
import * as T from 'three';
import {Kolam} from './kolamair.js';
import {DP,PENUH,RX,RZ,rr,tanah} from './kolam.js';
import {RM,PK,height} from './world.js';
import {Splash} from './animals.js';
import {berat,panjang} from './ikan.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,R=Math.random;
export const PARAS=RM.y0+PENUH,MAKS=14,JEDA=8*6e4; // paras air di dunia; ikan paling banyak yang dilukis; selang puyu liar masuk
export class KolamHutan{
  // scene, RL, S, lo, snd, save, FP
  constructor(o){Object.assign(this,o);this.gk=[];this.G=new T.Group();this.G.position.set(PK.x,RM.y0,PK.z);this.G.rotation.y=PK.yw;this.G.userData.noMask=1;this.G.visible=false;o.scene.add(this.G);this.A=new T.Group();this.A.position.y=PARAS;this.A.userData.noMask=1;o.scene.add(this.A);this.tg=[];this.tw={}}
  get siap(){return this.S.kolam?.s===3}
  // jarak kasar ke tebing kolam: negatif = di dalam
  tepi(x,z){const[a,b]=this.RL.keK(x,z),q=rr(a,b);return Math.hypot(a,b)*(1-1/Math.max(q,.01))}
  dekat(p,j=1.75){return this.siap&&Math.abs(p.x-PK.x)<9&&Math.abs(p.z-PK.z)<9&&this.tepi(p.x,p.z)<j}
  // ikan sendiri dalam kolam, ditambah puyu liar kalau kolam kosong
  senarai(){const S=this.S,L=S.ikan.filter(f=>f.loc==='aq'&&f.tg===3).sort((a,b)=>b.kg-a.kg);if(L.length>MAKS)L.length=MAKS;if(!L.length){const K=S.kolam,n=clamp(Math.floor((Date.now()-(K.lr||0))/JEDA),0,2);this.lr=this.lr||[];while(this.lr.length<n)this.lr.push({id:'l'+R(),k:'puyu',kg:+berat('puyu',.45+R()*.35).toFixed(2),liar:1});L.push(...this.lr)}else this.lr=null;return L}
  bina(){const g0=this.RL.kg,g=new T.BufferGeometry();for(const k of['position','normal','uv'])g.setAttribute(k,g0.attributes[k]);g.setAttribute('color',new T.BufferAttribute(new Float32Array(g0.attributes.position.count*3).fill(1),3));g.setIndex(g0.index);const k=this.k=new Kolam(this.G,{dasar:g},this.lo),U=k.U;k.lantai.position.y=.012;U.uS.value=PARAS;U.uK.value.set(1.15,.82,1.75);U.uW.value=1.5;U.uWr.value.set(.030,.046,.014);this.RL.am.color.set(0x2c3a22);this.RL.am.envMapIntensity=1.25;this.RL.am.normalScale.set(.16,.16);U.uB0.value.set(PK.x-4,RM.y0-DP,PK.z-4);U.uB1.value.set(PK.x+4,PARAS,PK.z+4);k.cbSuap=q=>{if(!q.liar)this.cbSuap?.(q)};k.cbMakan=(f,j)=>{this.snd.burst(j?.10:.05,(j?300:520)+R()*260,j?2:3,j?.20:.08,0);if(!this.sv)this.sv=setTimeout(()=>{this.sv=0;this.save()},1500)};this.sp=new Splash(this.A);this.RL.uJr.value=1;this.segar()}
  // selaraskan dengan simpanan. Ikan yang sedang di mata kail (this.di) tidak dilukis dua kali
  segar(){if(!this.k)return;const L=this.siap?this.senarai():[];this.tg=L.filter(q=>q.id!==this.di);const k=this.k;k.isi(this.tg.filter(q=>k.ikanL.some(f=>f.id===q.id)))}
  jaga(p){const d=Math.hypot(p.x-PK.x,p.z-PK.z),on=this.siap&&d<24;if(on&&!this.k)this.bina();this.G.visible=on;this.A.visible=on;return on&&d<17}
  tik(dt,p){this.t=(this.t||0)+dt;if(!this.jaga(p)||!this.k)return;const k=this.k,U=k.U;if(!this.S.ikan.some(f=>f.loc==='aq'&&f.tg===3)&&(this.lt=(this.lt||0)-dt)<0){this.lt=5;this.segar()}
    // ikan ditambah seekor demi seekor supaya permainan tak tersentak
    if(k.ikanL.length<this.tg.length&&(this.nt=(this.nt||0)-dt)<0){this.nt=.25;const h=k.ikanL.map(f=>f.id),n=this.tg.find(q=>!h.includes(q.id));if(n&&!((this.tw[n.id]=(this.tw[n.id]||0)-.25)>0)){delete this.tw[n.id];k.isi([...this.tg.filter(q=>h.includes(q.id)),n])}}
    k.tik(Math.min(.05,dt),1);for(let i=0;i<U.uN.value;i++)for(const v of[U.uF.value[i],U.uG.value[i]]){const[x,z]=this.RL.dK(v.x,v.z);v.x=x;v.z=z;v.y+=RM.y0}
    for(const b of k.pel)if(b.st===1&&b.t<dt*1.5)this.sp.ring(this.lokal(b.p));for(const f of k.ikanL)if(f.mode!=='diam'&&f.st[0][1]>k.hw-.10-f.L*.05&&(f.rw=(f.rw||0)-dt)<0){f.rw=.9+R()*1.2;this.sp.ring(this.lokal({x:f.st[0][0],z:f.st[0][2]}))}
    this.sp.update(dt)}
  lokal(p){const[x,z]=this.RL.dK(p.x,p.z);return V(x,0,z)}
  makan(){const k=this.k;if(!k)return'';if(!k.ikanL.length)return'kosong';if(k.ikanL.every(f=>k.lapar(f)<.08))return'kenyang';k.beri(null);this.snd.burst(.12,2400,1.2,.10,0);return'ok'}
  // ---- medan untuk Pancing: semua y diukur dari permukaan kolam
  height=(x,z)=>{const[a,b]=this.RL.keK(x,z);return rr(a,b)<1.02?tanah(a,b,1)-PENUH:Math.max(.05,height(x,z)-PARAS)};
  // tarik titik balik ke dalam kolam bila melebihi q
  kurung(p,v,q=.80){const[a,b]=this.RL.keK(p.x,p.z),r=rr(a,b);if(r<=q)return false;const k=q/r,[x,z]=this.RL.dK(a*k,b*k),nx=p.x-x,nz=p.z-z,l=Math.hypot(nx,nz)||1,vn=(v.x*nx+v.z*nz)/l;p.x=x;p.z=z;if(vn>0){v.x-=1.15*vn*nx/l;v.z-=1.15*vn*nz/l}return true}
  get tengah(){return PK}
  // ikan sebagai kawanan bagi Pancing. Rekod dikekalkan supaya rasa ingin tahu dan takutnya tak hilang
  kawan(){const k=this.k;if(!k)return[];const D=this,yw=PK.yw;this.kw=this.kw||new Map();const L=[];for(const f of k.ikanL){let a=this.kw.get(f.id);if(!a||a.sf!==f){a={sf:f,rec:f.q,k:f.k,kg:f.q.kg,len:f.L,mood:'leka',t:0,life:1e9,a:1,nr:1e9,g:0,ph:0,home:V(),get p(){const s=f.st[0],[x,z]=D.RL.dK(s[0],s[2]);return V(x,s[1]-k.hw,z)},get h(){return f.h+yw},set h(_){}};this.kw.set(f.id,a)}L.push(a)}for(const id of this.kw.keys())if(!k.ikanL.some(f=>f.id===id))this.kw.delete(id);return L}
  // ikan mengejar umpan melalui perancang laluan akuarium: pulangkan jarak muncung ke umpan
  kejar(f,x,z,y,laju){const k=this.k,[a,b]=this.RL.keK(x,z),K=f.sf.kail||(f.sf.kail={p:V(),st:2,dn:9});K.p.set(a,k.hw+y,b);K.kail=laju;const s=f.sf.st[0];return Math.hypot(s[0]-a,s[2]-b)}
  lapar(f){return this.k.lapar(f.sf)>.08}
  // ikan disentap keluar dari kawanan, dan pulang bila terlepas atau diletak balik
  ambil(f){this.di=f.rec.id;this.rec=f.rec;this.segar()}
  pulang(lama=4){const q=this.rec;this.di=null;this.rec=null;if(q)this.tw[q.id]=lama;this.segar();return q}
  tangkap(){const q=this.rec;this.di=null;this.rec=null;if(q?.liar){this.S.kolam.lr=Date.now()-(this.lr.length>1?JEDA:0);this.lr=this.lr.filter(o=>o!==q)}this.segar();return q}
}
