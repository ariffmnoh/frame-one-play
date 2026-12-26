// Anjing dan kucing dari sudut pemain: tempat diorang, paparan belai dan main, sentuhan jari, dan bunyi.
import {$L} from './bahasa.js';
import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
export class UrusHaiwan{
  // S, save, $, notis, rumah, snd, vib, env, lo, UA, buka(view), lab, W()
  constructor(o){Object.assign(this,o);const S=this.S;S.hw=S.hw||{};for(const[k,n]of[['K','Oyen'],['A','Koko']])S.hw[k]={n,b:0,m:0,...S.hw[k]};this.v=null;this.ray=new T.Raycaster();this.pos=V();this.look=V();this.fv=34;this.jari=null;const{$}=this;
    $('hwa').onclick=()=>this.tukar('belai');$('hwm').onclick=()=>this.tukar('main');const i=$('hwn');i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')i.blur()};i.onkeyup=e=>e.stopPropagation();i.onfocus=()=>i.select();i.onblur=()=>{const h=S.hw[this.v||'K'],n=i.value.trim().slice(0,12);if(n)h.n=n;i.value=h.n;this.save();this.lab()}}
  nama(k){return this.S.hw[k].n}
  // ---- muat model selepas skrin rumah sedia
  async siap(){if(this.M)return this.M;return this.jm||(this.jm=import('./tingkah.js').then(M=>{this.M=M;const S=this.S,R=this.rumah,o={env:.45,lo:this.lo,snd:this.snd,kam:()=>this.kamera().position,bunyi:(q,s,m)=>this.bunyiBelai(q,s,m)};
    this.K=new M.Kucing({...o,tMeja:.5185,diMeja:()=>S.tanks.includes(2),lantai:(x,z)=>this.K?.atas?.5185:Math.abs(x+.15)<1.55&&Math.abs(z-1.45)<.95?.022:0,batas:p=>{p.x=clamp(p.x,-1.55,1.6);p.z=clamp(p.z,.45,3.0);if(p.z<1.16&&p.x<.60&&p.x>-1.2)p.z=1.16},tmp:()=>V(.02,0,1.72),tmpM:()=>V(-.15,0,1.62),rumahnya:()=>this.tempatK(),dapat:n=>{this.vib(12);this.snd.usap?.(.8)}});
    this.A=new M.Anjing({...o,lantai:()=>this.A?.diRumah?-.02:.022,batas:()=>{},tmp:()=>V(-.8,0,1.7),tmpM:()=>V(-.8,0,1.6),rawak:()=>V(-.8,0,1.7),balik:()=>{}});
    this.bilik();return M}))}
  // kucing duduk di sebelah akuarium; kalau kolam kaca besar dah ada, dia duduk di atas meja
  tempatK(){return this.S.tanks.includes(2)?V(1.33,0,.80):V(.80,0,.34)}
  // skrin langganan: Koko dan Oyen duduk di sebelah adik, atas tikar
  async pamer(on){if(!on){if(this.pm){this.pm=0;this.bilik()}return}await this.siap();if(this.UA.di!=='pakej')return;this.pm=1;const S=this.rumah.S,A=this.A,K=this.K;A.diRumah=0;K.atas=0;K.lompatan=null;S.add(A.a.g,K.a.g);A.letak(-1.02,1.55,.35);K.letak(.22,1.78,.05);const duduk=(q,p)=>function*(){q.a.pose='duduk';q.a.u=1;while(1){q.a.lihat=q.kam();q.ekK=.55;yield*q.gaya('duduk',.6,5);if(p)yield*q.gaya('jilat',.6,3)}}();A.jalankan(duduk(A),'pamer');K.jalankan(duduk(K,1),'pamer')}
  bilik(){if(this.v==='A')return;const K=this.K,A=this.A;if(!K)return;const p=this.tempatK();this.t3=this.S.tanks.includes(2);K.lompatan=null;K.a.terbang=0;K.a.lt=0;K.atas=this.t3?1:0;K.rumahH=-.45;K.letak(p.x,p.z,-.45);K.a.pose='duduk';K.a.u=1;K.jalankan(null,'bebas');this.rumah.S.add(K.a.g);this.keRumah();if(!this.kunci)this.rumah.S.traverse(o=>{if(o.isDirectionalLight&&o.castShadow)this.kunci=o})}
  keRumah(){const A=this.A;A.diRumah=1;A.bola&&(A.bola.m.visible=false);this.rumah.S.add(A.a.g);A.letak(-2.46,-.38,.55);A.a.pose='duduk';A.a.u=1;A.jalankan(A.pintu(),'pintu')}
  // baru balik dari hutan: anjing kibas ekor, kucing angkat kepala
  sambut(){this.siap().then(()=>{if(this.v)return;const A=this.A,K=this.K;const g=A.sambut(6),p=A.pintu();A.jalankan((function*(){yield*g;yield*p})(),'pintu');K.a.lihat=K.kam()})}
  kamera(){if(this.H)return this.cam;return this.rumah.C}
  get dog(){return this.H?this.koko:this.A}
  get kawan(){return this.v==='K'?this.K:this.dog}
  // ---- masuk paparan
  async masukK(){await this.siap();this.v='K';this.pan=0;this.mod='belai';this.K.anak=undefined;this.pos.copy(this.rumah.pos);this.look.copy(this.rumah.look);this.fv=this.rumah.fv||32;this.K.jalankan(this.K.belai(),'belai');this.panel()}
  keluar(){if(!this.v)return;const v=this.v;this.lepasJari();this.v=null;this.snd.dengkur?.(0);this.snd.mengah?.(0);if(this.$('hwn')===document.activeElement)this.$('hwn').blur();if(v==='K'){const K=this.K;this.buangKayu();K.kayu=null;K.gigit=0;K.a.ek.gol=0;if(!K.lompatan){K.a.terbang=0;K.a.lt=0}K.a.tj=null;K.anak=undefined;K.ekK=K.ekF=undefined;K.jalankan(K.balik(),'balik')}this.panel()}
  buangKayu(){const k=this.K?.kayu;if(k){this.rumah.S.remove(k.g);k.g.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}}
  tukar(m){if(!this.v||this.mod===m)return;if(this.H&&m==='main'){this.vib(8);this.keluarKoko();this.oh.mainBola?.();return}this.mod=m;this.lepasJari();this.vib(8);const q=this.kawan;q.tk=null;if(this.v==='K'){if(m==='main'){this.buangKayu();q.kayu=new this.M.Kayu(this.rumah.S,(x,z)=>q.lantai(x,z));this.sas=V(.25,.42,2.1);q.kayu.mula(this.sas);q.jalankan(q.main(),'main')}else{this.buangKayu();q.kayu=null;q.anak=undefined;q.ekK=q.ekF=undefined;q.gigit=0;q.a.ek.gol=0;if(!q.lompatan){q.a.terbang=0;q.a.lt=0}q.a.tj=null;q.jalankan(q.belai(),'belai')}}
    else if(m==='main')q.jalankan(q.main(),'main');else{const b=q.bola;if(b.dipegang||b.diTangan){b.dipegang=b.diTangan=0;b.diam=false;b.v.set(0,0,0)}q.gigit=0;q.mengah=.3;q.a.tunduk=1;q.jalankan(q.belai(),'belai')}this.panel()}
  // ---- kamera: rapat masa membelai, lebih luas masa bermain
  kmr(dt,asp){const q=this.kawan,a=q.a,K=this.v==='K',k=q.k,m=this.mod==='main';let P,L,fv;const lb=clamp(asp/2.19,.72,1.2);if(K){if(m){P=V(.0,1.10,4.15);L=V(-.02,.20,1.72);fv=29/lb}else{const dk=a.pos.z>1.3,ty=this.rumah.kcA||0;L=V(a.pos.x*.9+.02,.176+ty,a.pos.z);P=V(a.pos.x*.9+.06,.40+ty*.85,a.pos.z+(dk?1.04:1.9));if(P.z>4.1)P.z=4.1;fv=30/lb}}
    else return;
    const kc=1-Math.exp(-(this.baru?99:3+9*Math.abs(this.look.y-L.y)*(K?1:0))*dt);this.baru=0;this.pos.lerp(P,kc);this.look.lerp(L,kc);this.fv=lerp(this.fv,fv,kc);const C=this.rumah.C;C.position.copy(this.pos);C.lookAt(this.look);C.fov=this.fv;C.aspect=asp;C.updateProjectionMatrix();C.updateMatrixWorld();C.matrixWorldInverse.copy(C.matrixWorld).invert()}
  // ---- satu bingkai. di: 'rumah' atau 'laman'
  tik(dt,di){if(!this.M)return;this.dt=dt;this.fr=(this.fr||0)+1;const C=this.kamera(),A=this.A,K=this.K;
    if(di==='rumah'){const mk=K.mod==='balik';if(mk!==this.mk_){this.mk_=mk;this.lab()}if(!this.v&&this.t3!==this.S.tanks.includes(2))this.bilik();this.rumah.kcA=K.a.terbang?K.a.lt:K.atas?.5185:0;this.main_(dt);K.tik(dt);if(this.v!=='A')A.tik(dt);if(this.kunci){const g=K.a.v>.02||K.a.u<1||K.a.terbang||this.v==='K'||A.a.v>.02||A.a.u<1;if(this.fr%(g?2:16)===0)this.kunci.shadow.needsUpdate=true}}
    
    this.lapis()}
  lapis(){for(const q of[this.K,this.A]){const a=q.a,C=this.kamera(),d=C.position.distanceTo(V(a.pos.x,.3*a.k+.05,a.pos.z))*Math.tan(C.fov*Math.PI/360)*2,px=(this.W()[1]*this.dpr())*.0021/d,on=px>1.95;a.ml.visible=on;a.U.uDk.value=on?.12:1}}
  // ---- jari
  sinar(p){const[W,H]=this.W();this.ray.setFromCamera({x:p.x/W*2-1,y:1-p.y/H*2},this.kamera());return this.ray.ray}
  tekan(p,id){if(!this.v||this.jari)return false;const q=this.kawan;this.jari={id,p:{...p},o:{...p},t:performance.now(),L:[[performance.now(),p.x,p.y]]};if(this.mod==='belai'){this.jari.k=q.sentuh(this.sinar(p));if(this.jari.k)this.vib(6)}else if(this.v==='A'){const b=q.bola;if(!b.dipegang&&q.mod==='main'&&(b.diam||b.v.length()<.6)&&!q.dibaling){b.diTangan=1;b.diam=true}}else this.sasar(p);return true}
  gerak(p,id){const j=this.jari;if(this.v==='K'&&this.mod==='main'&&!j&&id==='mouse'){this.sasar(p);return}if(!j||j.id!==id)return;j.p={...p};const t=performance.now();j.L.push([t,p.x,p.y]);while(j.L.length>2&&t-j.L[0][0]>110)j.L.shift();if(this.mod==='belai')this.kawan.sentuh(this.sinar(p));else if(this.v==='K')this.sasar(p)}
  lepas(p,id){const j=this.jari;if(!j||j.id!==id)return;if(this.mod==='main'&&this.v==='A'){const b=this.dog.bola;if(b.diTangan)this.baling(j)}else if(this.mod==='belai'&&this.kawan.lama>1.2){const h=this.S.hw[this.v];h.b++;this.save();this.petunjuk()}this.lepasJari()}
  lepasJari(){this.jari=null;const q=this.v&&this.kawan;if(q)q.sentuh(null);const b=this.dog?.bola;if(b?.diTangan){b.diTangan=0;b.diam=false;b.v.set(0,0,0)}}
  // laju leretan jadi laju balingan. Leret pendek: balingan lembut
  baling(j){const b=this.dog.bola,[W,H]=this.W(),a=j.L[0],z=j.L.at(-1),dt=Math.max(.016,(z[0]-a[0])/1000),vx=(z[1]-a[1])/H/dt,vy=(a[2]-z[2])/H/dt,naik=(j.o.y-z[2])/H;b.diTangan=0;b.diam=false;if(naik<.05&&vy<.4){b.v.set(0,0,0);return}const s=clamp(3.6+Math.hypot(vx,vy)*1.55,4.2,8.3),ar=clamp(Math.atan2(vx,Math.max(.25,vy))*.72,-.62,.62),el=clamp(.42+.10*(vy-1.5),.34,.60),c=s*Math.cos(el);{const F=this.H?this.koko.F:{f:V(0,0,-1),r:V(1,0,0)};b.v.copy(F.f).multiplyScalar(Math.cos(ar)*c).addScaledVector(F.r,Math.sin(ar)*c);b.v.y=s*Math.sin(el);b.w.copy(F.r).multiplyScalar(-9)}if(this.H){for(let i=0;i<9;i++){if(!b.ramal(4).some(([,p])=>this.koko.basah(p.x,p.z)))break;b.v.multiplyScalar(.86)}}this.dog.dibaling=1;this.snd.baling?.();this.vib(10);this.save()}
  sasar(p){const r=this.sinar(p),q=this.K;let t=r.direction.y<-.02?-r.origin.y/r.direction.y:99;const f=r.at(Math.min(t,9),V()),jauh=clamp((1.12-f.z)/3+(t>9?1:0),0,1);const x=clamp(f.x,-1.35,1.40),z=clamp(f.z,1.22,3.0);const[W,H]=this.W(),naik=clamp((.46-p.y/H)/.34);this.sas=V(x,.42+naik*.52,z)}
  main_(dt){if(!this.v||this.mod!=='main')return;const C=this.kamera(),kn=V(1,0,0).applyQuaternion(C.quaternion),at=V(0,1,0).applyQuaternion(C.quaternion),dp=V(0,0,-1).applyQuaternion(C.quaternion);if(this.v==='K'){const k=this.K.kayu;if(k){const pk=C.position.clone().addScaledVector(kn,.46).addScaledVector(at,-.36).addScaledVector(dp,.35);k.tik(dt,this.sas,pk);if(k.v.length()>1.2&&(this.sT=(this.sT||0)-dt)<0){this.sT=.22;this.snd.usap?.(.25)}if(this.K.bk!==this.bk0){this.bk0=this.K.bk;if(this.K.bk){this.S.hw.K.m++;this.save();this.petunjuk()}}}}
    else{const b=this.dog.bola;if(b.diTangan){const j=this.jari,[W,H]=this.W();const p=j?j.p:{x:W/2,y:H*.8};const r=this.sinar({x:p.x,y:Math.max(p.y,H*.25)}),t=r.at(1.15,V());b.p.lerp(t,1-Math.exp(-dt*16));b.v.set(0,0,0);b.w.set(0,0,0)}}}
  // ---- bunyi belaian
  bunyiBelai(q,s,m){const K=q.K,ak=(this.v===q.j);if(!ak)return;if(K)this.snd.dengkur?.(clamp(q.suka*1.3-.05)*(q.mod==='belai'?1:.0));else this.snd.mengah?.(q.mg>.15?q.mg:0,q.a.bp);if(s&&q.laju>.05&&(this.uT=(this.uT||0)-this.dt)<0){this.uT=.16-.06*Math.min(1,q.laju);this.snd.usap?.(clamp(.25+q.laju*.6))}}
  // ---- panel
  petunjuk(){const e=this.$('hwh'),v=this.v;if(!v){e.hidden=true;return}const h=this.S.hw[v],m=this.mod;const t=m==='belai'?(h.b<2?$L('Usap dengan jari.'):''):v==='A'?(h.m<2?$L('Tekan bola, leret ke atas, lepas.'):''):(h.m<2?$L('Gerakkan umpan dengan jari. Perlahan, kemudian berhenti.'):'');e.textContent=t;e.hidden=!t}
  panel(){const{$}=this,v=this.v,on=!!v;$('hwp').hidden=!on;if(on){$('hwn').value=this.nama(v);$('hwn').setAttribute('aria-label',v==='K'?$L('Nama kucing'):$L('Nama anjing'));$('hwa').setAttribute('aria-pressed',this.mod==='belai');$('hwm').setAttribute('aria-pressed',this.mod==='main');$('hws').hidden=v==='A'}this.petunjuk();this.sambungan?.()}
  // ---- hutan: Koko ikut sekali. Satu lagi salinan model, sebab cahaya dan kabusnya lain
  hutan(o){this.oh=o;this.cam=o.cam}
  async siapHutan(){if(this.koko)return this.koko;await this.siap();return this.jh||(this.jh=import('./koko.js').then(M=>{const S=this.S;this.koko=new M.Koko({...this.oh,lo:this.lo,snd:this.snd,bunyi:(q,s,m)=>this.bunyiBelai(q,s,m),balik:()=>{S.hw.A.m++;this.save();this.petunjuk()}});return this.koko}))}
  mulaHutan(){this.dh=1;if(!this.langgan())return;if(this.koko){this.koko.mula();return}this.siapHutan().then(k=>{if(this.dh)k.mula()}).catch(e=>console.error(e))}
  tamatHutan(){this.dh=0;if(this.H)this.keluarKoko();this.uH=0;this.koko?.tamat()}
  get adaKoko(){return!!(this.dh&&this.koko?.ada)}
  // sentuhan pada badan Koko, dari jarak yang tangan boleh capai dalam dua tiga langkah
  kena(p,had){const k=this.koko;if(!this.adaKoko||this.H||!(k.dP<had)||!k.a?.g?.visible)return false;const[W,H]=this.W(),a=k.a,h=a.g.rotation.y,q=V();for(const s of[-.20,.02,.26]){const Y=k.lantai(a.pos.x,a.pos.z)+.30;q.set(a.pos.x+Math.sin(h)*s,Y,a.pos.z+Math.cos(h)*s).project(this.cam);if(q.z>1)continue;const d=this.cam.position.distanceTo(V(a.pos.x,Y,a.pos.z)),r=Math.max(26,.27/d/Math.tan(this.cam.fov*Math.PI/360)*H/2);if(Math.hypot((q.x*.5+.5)*W-p.x,(.5-q.y*.5)*H-p.y)<r)return true}return false}
  masukKoko(){const k=this.koko;if(!this.adaKoko||this.H)return false;const B=k.lapang();if(B.l<5.2){this.notis($L`Tempat ni sempit. Cari kawasan lapang untuk main dengan ${this.nama('A')}.`);return false}this.v='A';this.H=1;this.mod='belai';k.panggil(B);k.jalankan(k.belai(),'belai');k.suka=0;this.yH=B.y;this.panel();return true}
  keluarKoko(){if(!this.H)return;this.lepasJari();this.snd.mengah?.(0);if(this.$('hwn')===document.activeElement)this.$('hwn').blur();this.v=null;this.H=0;this.koko.mengah=0;this.koko.lepaskan();this.panel()}
  tikHutan(dt){const k=this.koko;if(!this.adaKoko)return;this.dt=dt;if(this.H)this.main_(dt);const dc=k.tikH(dt),C=this.cam,px=this.W()[1]*this.dpr()*.0021/(Math.max(.4,dc)*Math.tan(C.fov*Math.PI/360)*2),on=this.H?px>1.5:dc<(this.lo?1.3:2.0);k.a.ml.visible=on;k.a.U.uDk.value=on?.12:1}
  // kamera turun ke paras Koko, kemudian balik ke mata pemain
  kmrH(dt,cam,asp){this.uH=clamp((this.uH||0)+(this.H?dt/.55:-dt/.45));const k=this.koko;if(!this.uH||!k)return false;const F=k.F,a=k.a,lb=clamp(asp/2.19,.72,1.2),gy=(x,z)=>k.lantai(x,z);if(this.H){let P,L,fv;const g=gy(a.pos.x,a.pos.z);if(this.mod==='main'){const g0=gy(F.o.x,F.o.z),j0=clamp((F.o.distanceTo(V(a.pos.x,F.o.y,a.pos.z))-1.2)/8),j=j0*j0*(3-2*j0);P=F.o.clone();P.y=g0+1.28;const m=F.o.clone().addScaledVector(F.f,3.5);L=V(lerp(m.x,a.pos.x,.25+.6*j),lerp(g0+.15,g+.35,.3+.5*j),lerp(m.z,a.pos.z,.25+.6*j));fv=lerp(41,20,j)/lb}else{const n=Math.hypot(a.pos.x-F.o.x,a.pos.z-F.o.z),u=F.f;P=V(a.pos.x,g,a.pos.z).addScaledVector(u,-1.86).addScaledVector(F.r,.10);P.y=Math.max(g,gy(P.x,P.z)-.05)+.74;L=V(a.pos.x,g+.335,a.pos.z);if(n>3.6){P=F.o.clone().addScaledVector(u,.1);P.y=gy(P.x,P.z)+.95}fv=(n>3.6?38:30)/lb}
      const kc=this.pH?1-Math.exp(-3.4*dt):1;this.pH=(this.pH||P.clone()).lerp(P,kc);this.lH=(this.lH||L.clone()).lerp(L,kc);this.fH=lerp(this.fH||fv,fv,kc)}
    const u=this.uH*this.uH*(3-2*this.uH),q0=cam.quaternion.clone(),p0=cam.position.clone();cam.position.copy(this.pH);cam.lookAt(this.lH);const q1=cam.quaternion.clone();cam.position.lerpVectors(p0,this.pH,u);cam.quaternion.copy(q0).slerp(q1,u);cam.fov=lerp(cam.fov,this.fH,u);
    // daun di antara kamera dan Koko tak dilukis
    const U=k.UW;if(this.uH<=0){this.pH=this.lH=null;U.uPr.value=0}else{const q=a.pos,y=gy(q.x,q.z)+.26;U.uPa.value.copy(cam.position);U.uPb.value.set(q.x,y,q.z).sub(cam.position).multiplyScalar(1.12).add(cam.position);U.uPr.value=-(this.mod==='main'?.34:.62)*u}return true}
}
