// Adik dan tapak kolam dari sudut pemain: langganan, kerja adik, membina kolam di tepi rumah, panel dan kata-kata adik.
import {$L} from './bahasa.js';import {ik,svg} from './ikon.js';
import * as T from 'three';
import {PAKEJ,KERJA,beli,undiKerja} from './pakej.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const MB=9e3,ISI_=120e3,NB=24,NG=24; // masa sebiji batu bila kau tiada, masa air penuh, bilangan batu dan cangkulan
export const masa=ms=>{const s=Math.max(1,Math.ceil(ms/1000));return s>=60?$L`${Math.ceil(s/60)} minit`:$L`${s} saat`};
export class UrusAdik{
  // S, save, $, el, notis, rumah, snd, vib, env, lo, segar, gam(k), lab, tinSusu, terbuka, ke(view)
  constructor(o){Object.assign(this,o);this.lm=null;this.ad=null;this.ot=null;this.di='';this.thn=0;this.kT=0;this.pr={j:'L',n:''};this.adT=0;this.$('adx').onclick=()=>this.tutup();this.kejar()}
  get ada(){return!!this.S.adik}
  get siap(){return this.S.kolam?.s===3}
  nama(){return this.S.adik?.n||$L('Adik')}
  tugas(){const k=this.S.adik?.k;return k?{...k,siap:Date.now()>=k.t0+k.d,baki:k.t0+k.d-Date.now()}:null}
  // apa yang berlaku masa pemain tiada: batu bertambah, air naik
  kejar(){const K=this.S.kolam;if(!K)return;const t=Date.now();if(K.s===1){const L=this.di==='luar'?0:Math.floor((t-K.t)/MB);if(L>0){K.m=Math.min(NB-K.n,K.m+L);K.t=t}if(K.n+K.m>=NB){K.s=2;K.t=t;this.save()}}if(K.s===2&&t-K.t>=ISI_){K.s=3;this.save();this.siapKolam()}}
  siapKolam(){this.snd.win();this.notis($L('Kolam dah siap. Ikan besar dah ada rumah.'));this.segar();if(this.di==='luar'){this.lm.set(this.S.kolam);this.lm.kerja('x');this.lm.ot.suruh({gaya:'sorak',tunggu:2.6});this.lm.krj=null;this.kata($L('Dah siap! Cepat letak ikan!'))}}
  // ---- muat model bila perlu sahaja
  async kelas(){return this.M||(this.M=await import('./adik.js'))}
  async buatAdik(j,env=.45){const M=await this.kelas();if(this.ad&&this.ad.jan!==j){this.lepas();this.ad.buang();this.ad=null}if(!this.ad)this.ad=new M.Adik(j,{});this.ad.g.traverse(o=>{const m=o.material;if(m&&'envMapIntensity'in m){m.userData.e0??=m.envMapIntensity;m.envMapIntensity=m.userData.e0*env/.45}});return this.ad}
  lepas(){if(this.lm?.adik)this.lm.keluar();if(this.ad?.g.parent)this.ad.g.parent.remove(this.ad.g)}
  // ---- hutan: tapak kolam di tepi rumah. o: scene, RL, KH, cam, pl, lihatKe(yaw,pitch,dt), segarK
  hutan(o){this.oh=o}
  mulaHutan(){this.dh=1;this.lepas();this.di=this.ada?'tiada':'';this.kejar()}
  tamatHutan(){this.dh=0;this.thn=0;if(this.di==='luar'&&this.S.kolam?.s===1)this.S.kolam.t=Date.now();this.lepas();this.di='';this.ak='';this.save()}
  // jarak pemain ke tebing dan ke adik
  get tepi(){const p=this.oh.pl.pos;return this.oh.KH.tepi(p.x,p.z)}
  async bukaLm(){if(this.sbL)return;this.sbL=1;try{if(!this.lm){const m=await import('./laman.js');this.lm=new m.Laman({scene:this.oh.scene,RL:this.oh.RL,lo:this.lo,cbGali:n=>this.sudahGali(n),cbBatu:a=>this.sudahBatu(a)})}const a=await this.buatAdik(this.S.adik.j,.62);if(!this.dh)return;this.lm.G.visible=true;this.lm.set(this.S.kolam);a.rupa('senyum');this.lm.masuk(a);this.di='luar';if(this.S.kolam?.s===1)this.S.kolam.t=Date.now();this.aturKerja()}catch(e){console.error(e)}finally{this.sbL=0}}
  aturKerja(){if(this.di!=='luar'||!this.lm.adik)return;const t=this.tugas(),s=this.S.kolam?.s;this.lm.kerja(t?t.siap?'siap':t.j:s===1?'batu':s===0?'baldi':null)}
  segarKolam(){const K=this.S.kolam;this.oh.segarK();this.lm?.set(K)}
  sudahGali(n){const K=this.S.kolam;this.snd.gali?.();this.vib(14);if(n>=NG){K.s=1;K.t=Date.now();this.thn=0;this.vib([20,40,20]);this.snd.win();setTimeout(()=>{if(this.di!=='luar')return;this.kata($L('Dalamnya! Saya susun batu pula.'));this.aturKerja()},900)}this.segarKolam();this.save()}
  sudahBatu(adik){const K=this.S.kolam;K.t=Date.now();if(!adik||this.tepi<9){this.snd.batu?.();if(!adik)this.vib(10)}if(K.s===1&&K.n+K.m>=NB){K.s=2;K.t=Date.now();this.snd.win();this.kata($L('Buka air!'));this.aturKerja()}this.segarKolam();this.save()}
  // apa yang boleh dibuat di sini: 'gali' | 'batu' | 'umpan' | 'air' | ''
  aksi(){if(this.di!=='luar')return'';const a=this.lm.adik,p=this.lm.pm,t=this.tugas();if(t?.siap&&a&&p&&Math.hypot(p.x-a.pos.x,p.z-a.pos.z)<1.7)return'umpan';const s=this.S.kolam?.s,d=this.tepi;return d>1.5?'':s===0?'gali':s===1?'batu':s===2?'air':''}
  tekan(sekali){const k=this.aksi();if(k==='gali'){this.oh.halau();this.thn=sekali?0:1;this.lm.ayun(this.lm.pm)}else if(k==='batu'){if(this.lm.letak())this.vib(8)}else if(k==='umpan')this.ambil()}
  tikHutan(dt){if(!this.dh||!this.ada)return;const K=this.S.kolam,o=this.oh,d=this.tepi;if(performance.now()>this.kT){this.kT=performance.now()+1000;this.kejar();const t=this.tugas(),s=(t?t.j+!!t.siap:'')+K?.s;if(s!==this.s0){this.s0=s;this.aturKerja()}if(K?.s>1&&K.s!==this.k0){this.k0=K.s;this.segarKolam()}}
    if(this.di!=='luar'){if(d<20)this.bukaLm();return}if(d>27){this.lepas();this.lm.G.visible=false;this.di='tiada';if(K?.s===1)K.t=Date.now();return}
    if(K?.s===2&&(this.aT=(this.aT||0)-dt)<0){this.aT=.2;o.RL.set(K)}
    const F=o.KH.k?.ikanL;let ik=null;if(F?.length){const f=F[Math.floor(this.lm.t/7)%F.length];ik=V(f.st[0][0],f.st[0][1]-1.25,f.st[0][2])}
    const g=this.lm.gl||this.thn;if(this.thn&&this.aksi()==='gali')this.lm.ayun(this.lm.pm);this.lm.tik(dt,o.cam.position,d<2.4,ik);const T_=this.lm.tumpu;if(g&&T_)o.lihatKe(T_,dt);
    if(!this.spL&&d<4&&this.lm.adik){this.spL=1;this.lm.sapa=2.6;const t=this.tugas();this.kata(t?.siap?$L('Saya dah dapat umpan!'):K?.s===0?$L('Jom gali kolam!'):K?.s===1?$L('Tolong saya susun batu!'):$L('Nak bagi ikan makan?'))}else if(d>12)this.spL=0}
  // ---- langganan: adik, Koko dan Oyen berdiri di atas tikar, dalam rumah yang sama
  async masukPakej(){this.lepas();this.di='pakej';await this.kenal();this.panel()}
  keluarPakej(){if(this.di!=='pakej')return;this.di='';if(!this.ada){this.lepas();this.ad?.buang();this.ad=null}else{this.lepas()}this.$('ckp').classList.remove('on');this.panel()}
  async kenal(){const a=await this.buatAdik(this.pr.j),M=await this.kelas();if(this.di!=='pakej')return;this.lepas();this.rumah.S.add(a.g);a.pos.set(-.30,.022,1.62);a.h=.20;a.v=0;a.rupa('sengih');this.ot=new M.Otak(a,{y:()=>.022,lorong:null});this.ot.suruh({gaya:'lambai',tunggu:2.4},{gaya:'diri',tunggu:9e9});this.lh=9e9;this.bilik()}
  async bukaPakej(){if(this.sbk)return;this.sbk=1;const ok=await beli();this.sbk=0;if(!ok)return this.notis($L('Langganan belum dibuka dalam versi ini.'));const n=(this.$('pkn')?.value||'').trim().slice(0,12)||$L('Adik');this.S.adik={j:this.pr.j,n,k:null,b:{cacing:0,belalang:0}};this.S.kolam=this.S.kolam||{s:0,g:0,n:0,m:0,t:Date.now()};this.save();this.snd.win();this.vib([20,40,20]);document.activeElement?.blur?.();this.ad.gaya('sorak',.3);this.ot.kosong();this.ot.suruh({gaya:'sorak',tunggu:2.2},{gaya:'diri',tunggu:9e9});this.kata($L('Tapak kolam di tepi rumah. Jom gali!'),4);this.segar();this.panel();this.langgan_?.();setTimeout(()=>{if(this.di==='pakej')this.ke('utama')},3200)}
  // ---- kerja adik
  suruh(j){const A=this.S.adik;if(!A||A.k)return;A.k={j,t0:Date.now(),d:KERJA[j].d,n:undiKerja(j)};this.save();this.vib(14);this.kata(j==='cacing'?$L('Okey, saya cari cacing.'):$L('Okey, saya kejar belalang.'));if(this.ad&&this.di==='rumah'){this.di='keluar';const p=this.pintu();this.ot.kosong();this.ot.suruh({gaya:'diri',tunggu:1.1},...p.map(ke=>({ke})),{buat:()=>{this.lepas();this.di='tiada';this.label()}})}this.tutup();this.label()}
  ambil(){const t=this.tugas();if(!t?.siap)return;const S=this.S;S.bg[t.j]=Math.min(99,S.bg[t.j]+t.n);S.adik.b[t.j]=(S.adik.b[t.j]||0)+t.n;S.adik.k=null;this.save();this.snd.duit?.();this.vib([14,30,14]);this.notis(t.j==='cacing'?$L`Dapat ${t.n} ekor cacing.`:$L`Dapat ${t.n} ekor belalang.`);if(this.ad){const L=this.di==='luar',o=L?this.lm.ot:this.ot;if(L)this.lm.kerja('x');this.ad.pegang=null;this.ad.genggam(0);this.tn&&(this.tn.visible=false);o?.kosong();o?.suruh({gaya:'sorak',tunggu:1.4,d:.25},{gaya:'diri',tunggu:.4});if(L){this.s0='';this.lm.krj=null}}this.panel();this.label();this.segar()}
  // ---- di dalam rumah
  tempat_(){const L=this.S.tanks;return L.includes(2)?V(-1.14,.012,1.36):L.length>1?V(-1.0,.012,.78):V(-.90,.012,.66)}
  pintu(){return[V(-1.25,0,1.30),V(-2.05,0,1.05),V(-2.17,0,-.55)]}
  async masukRumah(){if(!this.ada||this.dh||this.di==='pakej'||this.sdm)return;const t=this.tugas(),K=this.S.kolam;if(t&&!t.siap||K?.s===1){this.di='tiada';return}if(this.di==='rumah'||this.di==='keluar')return;this.sdm=1;const a=await this.buatAdik(this.S.adik.j),M=await this.kelas();this.sdm=0;if(this.dh||this.di==='pakej')return;this.lepas();this.rumah.S.add(a.g);const p=this.tempat_();const dr=this.di==='tiada';this.di='rumah';a.rupa('senyum');a.v=0;this.ot=new M.Otak(a,{y:()=>0,lorong:null});if(dr){a.pos.set(-2.17,0,-.45);a.h=.1;this.ot.suruh(...this.pintu().reverse().slice(1).map(ke=>({ke})),{ke:p},{hadap:.7})}else{a.pos.copy(p);a.h=.75}this.bilik();this.label()}
  bilik(){if(!this.kunci)this.rumah.S.traverse(o=>{if(o.isDirectionalLight&&o.castShadow)this.kunci=o})}
  sapaBalik(){if(!this.ada)return;const t=this.tugas(),L=[$L('Dah balik! Dapat ikan apa?'),$L('Jauh ke pergi tadi?'),$L('Lain kali saya nak ikut!')];const mula=async()=>{if(this.terbuka?.())return setTimeout(mula,400);await this.masukRumah();if(this.di!=='rumah'||!this.ad||this.rumah.v!=='utama')return;this.lh=3.4;if(!t?.siap){this.ot.suruh({gaya:'lambai',tunggu:2.2,d:.3},{gaya:'diri',tunggu:.3});this.kata(L[Math.floor(Math.random()*3)])}};setTimeout(mula,700)}
  // label adik hanya bila dia dah berdiri di tempatnya
  get duduk(){if(this.di!=='rumah'||!this.ad)return false;const p=this.tempat_(),a=this.ad.pos;return Math.hypot(a.x-p.x,a.z-p.z)<.3}
  tikRumah(dt){const dd=this.duduk;if(dd!==this.dd){this.dd=dd;this.label()}if(performance.now()>this.kT){this.kT=performance.now()+1000;this.kejar();const t=this.tugas();if(this.di==='tiada'&&!(t&&!t.siap)&&this.S.kolam?.s!==1)this.masukRumah();if(this.di===''&&this.ada)this.masukRumah();this.label();if(this.adp)this.panel()}
    if(!this.ad||!['rumah','keluar','pakej'].includes(this.di)||!this.ot)return;const a=this.ad,o=this.ot,t=this.tugas();this.lh=Math.max(0,(this.lh||0)-dt);const dg=this.di==='rumah'&&!!t?.siap;
    if(o.rehat&&this.di==='rumah'){const p=this.tempat_();if(Math.hypot(a.pos.x-p.x,a.pos.z-p.z)>.15)o.suruh({ke:p},{hadap:.7});else if(dg)o.suruh({hadap:.35},{gaya:'tin',pegang:'tin',tunggu:3});else if(a.pose==='diri'&&Math.random()<.14)o.suruh({hadap:.35+Math.random()*.9});else o.suruh({gaya:'diri',pegang:null,tunggu:3+Math.random()*4})}
    const F=this.rumah.semuaIkan();if(a.v>.02)a.lihat=null;else if(dg||this.lh>0)a.lihat=this.rumah.C.position;else if(F.length){const f=F[Math.floor(this.rumah.t/6)%F.length],q=Object.values(this.rumah.aqs).find(q=>q.ikanL.includes(f));a.lihat=V(q.pos.x+f.p.x,q.pos.y+f.p.y,q.pos.z+f.p.z)}else a.lihat=null;
    if(dg&&!this.tn)this.buatTin();if(this.tn){this.tn.visible=dg&&a.pose==='tin';if(this.tn.visible){const p=a.genggamP('L').add(a.genggamP('R')).multiplyScalar(.5);this.tn.position.copy(p).y-=.055;this.tn.rotation.y=a.h}}
    o.tik(dt);this.byT=(this.byT||0)+1;if(this.kunci&&(a.v>.02||a.pose!=='diri'||a.t-a.t0<.8?this.byT%2===0:this.byT%24===0))this.kunci.shadow.needsUpdate=true}
  buatTin(){const std=o=>{const m=new T.MeshStandardMaterial(o);m.envMapIntensity=.4;return m};this.tn=this.tinSusu(std,std({color:0x4a2c18,roughness:.95}));this.tn.visible=false;this.rumah.S.add(this.tn)}
  // ---- kata-kata
  kata(t,s=3.4){const e=this.$('ckp');e.textContent=t;e.classList.add('on');this.ckT=performance.now()+s*1000}
  tikKata(W,H){const e=this.$('ckp'),a=this.ad,L=this.di==='luar',on=performance.now()<(this.ckT||0)&&a?.g.parent&&(L||(this.rumah.v==='utama'&&this.rumah.ruang==='akuarium'||this.rumah.v==='pakej')&&!this.dh);if(!on){e.classList.remove('on');return}const C=L?this.oh.cam:this.rumah.C,p=V(a.pos.x,a.pos.y+(a.hy||1.05)+.20,a.pos.z);if(L)this.lm.G.localToWorld(p);p.project(C);e.classList.toggle('on',p.z<1&&(!L||Math.abs(p.x)<1.02));const w=e.offsetWidth/2+10,x=Math.min(W-w-(L?108:0),Math.max(w,(p.x*.5+.5)*W)),y=Math.min(H-20,Math.max(64+e.offsetHeight,(.5-p.y*.5)*H));e.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;e.style.setProperty('--ex',Math.max(-w+24,Math.min(w-24,(p.x*.5+.5)*W-x))+'px')}
  // ---- panel
  bukaAdik(){if(!this.ada)return;this.adp=1;this.lh=6;this.panel()}
  tutup(){this.adp=0;this.panel()}
  // teks dan kemajuan kolam untuk paparan di hutan
  maju(){const K=this.S.kolam;if(!K||K.s>2||this.di!=='luar'||this.tepi>2.2)return null;return K.s===0?[$L('Gali tapak kolam'),K.g/NG]:K.s===1?[$L`Susun batu tebing, ${K.n+K.m}/${NB}`,(K.n+K.m)/NB]:[$L`Air tengah masuk, siap dalam ${masa(ISI_-(Date.now()-K.t))}`,Math.min(1,(Date.now()-K.t)/ISI_)]}
  panel(){const{$,el,S}=this,K=S.kolam;$('pkj').hidden=this.di!=='pakej'||this.ada;if(!$('pkj').hidden)this.lukisPakej();
    const P=$('adp'),ok=this.adp&&this.ada&&this.rumah.v==='utama'&&!this.dh;P.hidden=!ok;if(!ok){this.sg_='';return}const t=this.tugas(),st=t?t.siap?'siap':'jalan':K?.s===1?'batu':'rehat',sg=st+(t?.j||'')+S.bg.cacing+S.bg.belalang;$('adn').textContent=this.nama();
    if(st==='jalan')$('adt').textContent=t.j==='cacing'?$L`Tengah cari cacing di halaman. Siap dalam ${masa(t.baki)}.`:$L`Tengah kejar belalang di halaman. Siap dalam ${masa(t.baki)}.`;else $('adt').textContent=st==='siap'?(t.j==='cacing'?$L`Dapat ${t.n} ekor cacing.`:$L`Dapat ${t.n} ekor belalang.`):st==='batu'?$L('Tengah susun batu kolam. Lepas siap baru boleh buat kerja lain.'):$L`Kau ada ${S.bg.cacing} cacing dan ${S.bg.belalang} belalang.`;
    if(sg!==this.sg_){this.sg_=sg;const z=$('adb');z.replaceChildren();const bt=(k,c,f)=>{const e=el('button',c);e.append(...k);e.onclick=f;z.append(e)},kr=(j,n)=>{const i=el('img');i.src=this.gam('u'+j);i.alt='';const q=el('span');q.append(el('b','',n),el('i','',$L`${KERJA[j].d/6e4} minit, dapat ${KERJA[j].n[0]} atau ${KERJA[j].n[1]} ekor`));bt([i,q],'kj',()=>this.suruh(j))};if(st==='rehat'){kr('cacing',$L('Cari cacing'));kr('belalang',$L('Tangkap belalang'))}else if(st==='siap'){bt([''],'ut',()=>this.ambil());ik(z.lastChild,'ambil',$L('Ambil'))}}}
  lukisPakej(){const{$,el}=this,P=$('pkj');if(P.dataset.s)return;P.dataset.s=1;const sg=el('div','seg');for(const[j,n]of[['L',$L('Lelaki')],['P',$L('Perempuan')]]){const b=ik(el('button'),j==='L'?'lelaki':'perempuan',n);b.setAttribute('aria-pressed',this.pr.j===j);b.onclick=async()=>{if(this.pr.j===j)return;this.pr.j=j;for(const q of sg.children)q.setAttribute('aria-pressed',q===b);await this.kenal()};sg.append(b)}
    const i=el('input');i.id='pkn';i.maxLength=12;i.placeholder=$L('Nama adik');i.autocomplete='off';i.setAttribute('aria-label',$L('Nama adik'));i.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')i.blur()};const b=el('button','ut',$L('Langgan'));b.id='pkb';b.onclick=()=>this.bukaPakej();const u=el('ul');for(const t of[$L('Koko si anjing ikut kau masuk hutan. Dia gali cacing, tangkap belalang dan kejar bola.'),$L('Oyen si kucing tunggu di rumah.'),$L('Adik cari umpan, lepas tu gali kolam dengan kau. Muat 24 ekor ikan, sampai 230 cm.')])u.append(el('li','',t));const n=el('div','nm');n.append(sg,i);const bd=el('div','bd');bd.append(el('h3','',$L('Langganan Teroka')),u,n);P.replaceChildren(bd,b,el('small','',PAKEJ.uji?$L('Percuma dalam versi ujian.'):$L('Langganan belum dibuka dalam versi ini.')))}
  label(){this.lab?.()}
}
