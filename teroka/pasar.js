// Pasar & kedai. Harga sebenar disimpan di sini sahaja: pemain mesti belajar sendiri dengan cuba dan gagal
import {$L} from './bahasa.js';
import {IKAN,UMPAN,HIDUP,suka,panjang,AIR} from './ikan.js';
import {SAMPAH,RESIPI,KITAR} from './sampah.js';
import {BEG,KECIL,ruang} from './beg.js';
import {JORAN} from './pancing.js';
import {TANGKI,KAMERA,semuaT} from './rumah.js';
import {clamp,lerp,sm,rng} from './world.js';
// umpan yang dijual: [harga RM, bilangan]
export const HU={cacing:[5,10],ikan:[8,8],gewang:[28,1]};
export const JARING_RM=59;
const hari=()=>{const n=new Date();return Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5)};
const goyang=(k,a)=>1+a*(rng(hari()*31+k.length*7+k.charCodeAt(0)*13)()*2-1); // harga naik turun setiap hari
// RM sekilo, berpandukan harga pasaran sebenar mengikut spesies dan saiz
const KG={puyu:m=>14,keli:m=>lerp(10,16,sm(.2,.8,m)),haruan:m=>lerp(15,27,sm(.4,1.4,m)),belida:m=>lerp(24,40,sm(.8,3,m)),jelawat:m=>lerp(38,82,sm(1,4.5,m)),patin:m=>lerp(55,105,sm(1.5,8,m)),ketutu:m=>lerp(75,165,sm(.6,2.6,m)),semah:m=>lerp(165,350,sm(1.2,4,m)),tengadak:m=>lerp(24,150,sm(.6,1.45,m)),baung:m=>lerp(22,32,sm(.5,3,m)),sebarau:m=>lerp(36,72,sm(.4,2.2,m)),toman:m=>lerp(16,24,sm(1,6,m)),tapah:m=>lerp(30,44,sm(3,20,m)),empurau:m=>lerp(460,860,sm(1.5,6,m))};
export const matang=f=>f.cm>=IKAN[f.k].mat;
// peti ais: ikan mati makin lama makin turun harga. Rujukan FAO: ikan dalam ais lalui beberapa peringkat, mula-mula hampir tak berubah, kemudian hilang rasa dan bau segar
const jam=f=>(Date.now()-f.ic)/36e5/(f.pk?2:1),hargaSegar=f=>f.ic?lerp(.88,.48,sm(2,48,jam(f))):1;
export const segar=f=>!f.ic?0:jam(f)<9?1:jam(f)<26?2:3; // 0 hidup, 1 segar, 2 kurang segar, 3 dah lama
export const SEGAR=['',$L('Masih segar'),$L('Kurang segar'),$L('Dah lama')];
const nilaiIkan=f=>Math.max(1,KG[f.k](f.kg)*f.kg*(matang(f)?1:.36)*goyang(f.k,.20)*hargaSegar(f));
const NJ={k:1,p:1.1,b:.8,r:1,c:1.3,m:1.4,d:.8,o:1.8,t:1.7,f:1.5,u:.8};
const nilaiFoto=(p,S)=>{const s=clamp(p.score/100),n=(S.jual||[]).filter(j=>j.a===p.sp+':'+p.act).length;return Math.max(1,(1.5+92*Math.pow(s,3.1))*(NJ[p.sp]||1)*Math.pow(.78,n)*goyang(p.sp,.15))};
const ORANG=['Kak Ros','Abang Din','Uncle Lim','Cikgu Tini','Pak Usop','Mei Ling','Bujang','Makcik Senah','Apai Ngelai','Siti','Encik Wong','Kak Jeti'],KEDAI_I=[$L('Warung Selera Sungai'),$L('Kedai Makan Pak Usop')],KEDAI_F=[$L('Galeri Pekan'),$L('Cikgu Tini, Kelab Alam')];
const pilih=a=>a[Math.floor(Math.random()*a.length)],gauss=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(6.283*Math.random()),RM=n=>'RM '+(n>=1000?n.toLocaleString('en-MY'):n);
const Cap_=s=>s[0].toUpperCase()+s.slice(1);
export {RM};
export class Pasar{
  constructor(o){Object.assign(this,o);const S=this.S;for(const[k,v]of[['ikan',[]],['iklan',[]],['jual',[]],['um',{}],['al',{}],['gn',{}]])S[k]=S[k]||v;for(const[k,v]of[['rm',0],['joran',0],['kam',0],['tank',0],['stok',.72],['nid',1]])S[k]=S[k]??v;const h=hari();if(S.stokH!==h){const n=S.stokH?Math.min(4,Math.max(1,h-S.stokH)):0;S.stok=clamp(S.stok+(n?.04:0),.1,1);S.stokH=h}/* sampah baru hanyut dari hulu */if(S.airH!==h){if(S.airH)S.air=Math.max(Math.min(S.air,45),S.air-2.5*Math.min(4,Math.max(1,h-S.airH)));S.airH=h}AIR.v=S.air;this.tab='jual';this.kat={};this.item=null;this.harga=10;this.gam={}}
  // ---- ikan
  // akuarium paling kecil yang muat dan masih ada ruang. -1 = tiada
  ruang(t){return TANGKI[t].muat-this.S.ikan.filter(q=>q.loc==='aq'&&q.tg===t).length}
  tangki(f){for(const t of[...semuaT(this.S)].sort((a,b)=>a-b))if(f.cm<=TANGKI[t].cm&&this.ruang(t)>0)return t;return-1}
  muat(f){return this.tangki(f)>=0}
  masuk(f){const t=f.ic?-1:this.tangki(f);if(t>=0){f.loc='aq';f.tg=t}else this.ais(f);return f}
  // peti ais: mula kira kesegaran. pk = ada pek ais masa balik
  ais(f){f.loc='ais';delete f.tg;f.ic=f.ic||Date.now();if(this.S.beg.isi.includes('aisgel'))f.pk=1;return f}
  hidup(f){delete f.ic;delete f.pk;return this.masuk(f)}
  tong(){return this.S.ikan.filter(f=>f.loc==='tong')}
  // tong yang dibawa: ruang ikut panjang ikan
  guna(){return this.tong().reduce((a,f)=>a+ruang(f.cm),0)}
  get muatTong(){return this.S.al.kotak?10:6}
  kosong(){return this.muatTong-this.guna()}
  boleh(f){return ruang(f.cm)<=this.kosong()}
  // sampai rumah: yang muat masuk akuarium, yang terlalu besar atau tiada tempat masuk peti ais
  turunIkan(){const L=this.tong().sort((a,b)=>b.kg-a.kg);for(const f of L)this.masuk(f);return L}
  lepasTong(f){this.S.ikan=this.S.ikan.filter(q=>q!==f);return this.lepas(f)}
  beliK(o){const S=this.S;if(S.beg.ada[o.id]||S.rm<o.rm)return false;S.rm-=o.rm;S.beg.ada[o.id]=1;if(S.beg.isi.length<BEG[S.beg.lv].slot)S.beg.isi.push(o.id);this.dibeli?.(o);this.save();this.tukar?.('beg');return true}
  // kitar semula untuk duit
  kitar(k,n){const S=this.S;n=Math.min(n,S.gn[k]||0);if(!n)return;const rm=n*KITAR[k];S.gn[k]-=n;S.rm+=rm;S.st.kr=(S.st.kr||0)+n;this.save();this.dikitar?.(k,n,rm);this.lukis()}
  // buat barang daripada sampah
  cukup(r){return Object.entries(r.p).every(([k,n])=>(this.S.gn[k]||0)>=n)}
  bina(r){const S=this.S;if(!this.cukup(r)||!r.ulang&&S.al[r.id])return;for(const k in r.p)S.gn[k]-=r.p[k];if(r.ulang)S.bg[r.id]=(S.bg[r.id]||0)+1;else S.al[r.id]=1;S.st.bina=(S.st.bina||0)+1;this.save();this.siap?.(r);this.tukar?.('al');this.lukis()}
  simpan(f){const S=this.S,q={id:S.nid++,k:f.k,kg:f.kg,cm:f.cm,t:Date.now(),loc:'tong'};S.ikan.push(q);S.stok=clamp(S.stok-(matang(q)?.007:.045),.1,1);this.save();return q}
  lepas(f){const S=this.S;S.stok=clamp(S.stok+(matang(f)?.012:.022),.1,1);const r=matang(f)?4:12;S.pts+=r;S.st.lp=(S.st.lp||0)+1;this.save();return r}
  // ---- iklan
  letak(){const S=this.S,i=this.item;if(!i||S.iklan.length>=4)return;const F=i.jenis==='ikan'?nilaiIkan(i.o):nilaiFoto(i.o,S);S.iklan.push({id:S.nid++,jenis:i.jenis,ref:i.o.id,n:i.n,th:i.th,a:i.jenis==='ikan'?i.o.k:i.o.sp+':'+i.o.act,kg:i.o.kg,P:this.harga,F,nx:2.5+Math.random()*2.5,lihat:0,chat:null,tawar:null,um:0});if(i.jenis==='ikan')S.ikan.find(f=>f.id===i.o.id).loc='iklan';else this.tanda(i.o.id,{iklan:1});this.item=null;this.tab='iklan';this.save();this.lukis()}
  tik(dt,laju){const S=this.S;let ub=0;for(const a of[...S.iklan]){a.um+=dt;a.nx-=dt*laju*(1+clamp(S.pts/2500,0,.6));if(a.tawar&&(a.tawar.t-=dt)<0){a.tawar=null;a.chat=[a.chat?.[0]||pilih(ORANG),$L('Tak apalah, saya dah beli di tempat lain.')];ub=1}if(a.nx>0)continue;if(a.jenis==='ikan'){const f=S.ikan.find(f=>f.id===a.ref);if(f?.ic)a.F=nilaiIkan(f)}a.nx=(4+Math.random()*6)*(1+Math.min(2,a.F/900));if(a.tawar)continue;ub=1;a.lihat+=1+Math.floor(Math.random()*3);if(Math.random()>lerp(1,.24,clamp((a.P/a.F-.65)/.55)))continue;const W=a.F*Math.exp(gauss()*.16),o=Math.random()<.2?pilih(a.jenis==='ikan'?KEDAI_I:KEDAI_F):pilih(ORANG),r=a.P/W;
      if(r<=1){this.laku(a,a.P,o,a.P<a.F*.72?pilih([$L('Eh, murahnya. Saya ambil terus!'),$L('Betul ke harga ni? Saya nak!'),$L('Jangan bagi orang lain. Saya datang sekarang.')]):a.P<a.F*.97?pilih([$L('Ok, harga cantik. Jadi.'),$L('Saya ambil.')]):pilih([$L('Mahal sikit, tapi saya nak juga.'),$L('Hmm, boleh la. Jadi.')]))}
      else if(r<1.38){const t=Math.max(1,Math.round(W*(.90+Math.random()*.08)));if(t>=a.P)this.laku(a,a.P,o,$L('Ok, jadi.'));else{a.tawar={rm:t,t:55};a.chat=[o,pilih([$L('Boleh kurang? RM ')+t+$L(' saya ambil.'),'RM '+t+' boleh?',$L('Last RM ')+t+$L(', saya datang ambil sekarang.')])];this.ada?.(a)}}
      else if(Math.random()<.45)a.chat=[o,r>2.4?pilih([$L('Harga ni betul ke?'),$L('Amboi, harga kayangan.')]):pilih([$L('Mahal sangat ni.'),$L('Tempat lain lagi murah.'),$L('Cantik, tapi tak mampu.')])]}
    if(ub){this.save();if(this.buka&&this.tab==='iklan')this.lukis()}return ub}
  laku(a,rm,o,m){const S=this.S;S.rm+=rm;S.iklan=S.iklan.filter(q=>q!==a);if(a.jenis==='ikan')S.ikan=S.ikan.filter(f=>f.id!==a.ref);else this.tanda(a.ref,{iklan:0,sold:rm});S.jual.push({a:a.a,jenis:a.jenis,rm,kg:a.kg,s:Math.round(a.um),t:Date.now(),n:a.n});if(S.jual.length>160)S.jual.shift();S.st.jl=(S.st.jl||0)+1;this.save();this.terjual?.({n:a.n,rm,o,m,s:Math.round(a.um),th:a.th})}
  terima(a){this.laku(a,a.tawar.rm,a.chat[0],$L('Jadi! Terima kasih.'));this.lukis()}
  turun(a){const S=this.S;S.iklan=S.iklan.filter(q=>q!==a);if(a.jenis==='ikan'){const f=S.ikan.find(f=>f.id===a.ref);if(f)f.ic?this.ais(f):this.masuk(f)}else this.tanda(a.ref,{iklan:0});this.save();this.lukis()}
  tanda(id,o){this.tx('readonly',s=>s.get(id)).then(p=>p&&this.tx('readwrite',s=>s.put({...p,...o})))}
  // hanya jualan terakhir yang sama jenis
  rekod(i){const S=this.S,fk=i.jenis==='ikan',a=fk?i.o.k:i.o.sp,q=S.jual.filter(q=>q.jenis===i.jenis&&(fk?q.a:q.a.split(':')[0])===a).pop();return q?$L`Kali terakhir laku ${RM(q.rm)}${fk?$L` untuk ${q.kg} kg`:''}.`:''}
  // ---- paparan
  async lukis(){const J=this.badan,el=this.el,S=this.S;if(!J)return;for(const b of this.tabs.children)b.setAttribute('aria-pressed',b.dataset.p===this.tab);this.wang.textContent=RM(S.rm);const T0=this.tab,it=this.item;J.className='pb '+T0+(it&&T0==='jual'?' satu':'');
    if(T0==='jual'&&!it){const fi=S.ikan.filter(f=>f.loc!=='iklan').sort((a,b)=>b.kg-a.kg),R={k:'ikan',isi:el('div')};J.replaceChildren(R.isi);J.classList.remove('rel');const g=el('div','kd');if(!fi.length)g.append(el('p','',$L('Belum ada ikan. Simpan ikan yang matang masa memancing.')));for(const f of fi)g.append(this.kad(this.gikan(f.k),IKAN[f.k].n,`${f.kg} kg, ${f.cm} cm`,f.ic?SEGAR[segar(f)]:matang(f)?'':$L('Belum matang'),()=>this.pilihItem({jenis:'ikan',o:f,n:`${IKAN[f.k].n} ${f.kg} kg`,th:this.gikan(f.k)}),f.ic?'s'+segar(f):''));R.isi.append(g,el('p','nt',$L('Gambar tak dijual di sini lagi. Orang tempah terus dengan kau, buka Tempahan di papan.')));return}
    J.replaceChildren();
    if(T0==='jual'&&it){const L=el('div','ki'),R_=el('div','kn'),f=it.o,fk=it.jenis==='ikan',im=el('div','gb'+(fk?'':' ft_'));im.style.backgroundImage=`url(${it.th})`;L.append(im,el('h3','',it.n),el('p','',fk?`${f.cm} cm. ${matang(f)?$L('Matang.'):$L('Belum matang. Pembeli tak suka ikan kecil.')}${f.ic?' '+$L`Dari peti ais, ${SEGAR[segar(f)].toLowerCase()}. Makin lama, makin kurang orang bayar.`:''}`:$L`${$L(f.name)}, skor ${f.score}`));
      const h=el('div','hg'),t=el('div','hb'),kg=el('small'),sl=el('input');sl.type='range';sl.min=0;sl.max=1000;sl.setAttribute('aria-label',$L('Harga'));const mx=9000,to=p=>Math.round(Math.log(p)/Math.log(mx)*1000),fr=v=>{const p=Math.pow(mx,v/1000);return Math.max(1,p<60?Math.round(p):p<400?Math.round(p/2)*2:p<2000?Math.round(p/10)*10:Math.round(p/50)*50)};const upd=()=>{t.replaceChildren(RM(this.harga),...(fk?[kg]:[]));kg.textContent=fk?$L`RM ${(this.harga/f.kg).toFixed(this.harga/f.kg<10?1:0)} sekilo`:'';sl.value=to(this.harga)};sl.oninput=()=>{this.harga=fr(+sl.value);upd()};const st=d=>{const p=this.harga,s=p<60?1:p<400?2:p<2000?10:50;this.harga=clamp(p+d*s,1,mx);upd()},bt=(x,d,n)=>{const b=el('button','pm',x);b.setAttribute('aria-label',n);let q;const stop=()=>{clearInterval(q);q=0};b.onpointerdown=e=>{e.preventDefault();st(d);let n=0;q=setInterval(()=>{if(++n>4)st(d)},75)};b.onpointerup=b.onpointerleave=b.onpointercancel=stop;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();st(d)}};return b};
      const row=el('div','hr');row.append(bt('−',-1,$L('Turunkan harga')),t,bt('+',1,$L('Naikkan harga')));h.append(row,sl);R_.append(h);R_.append(el('p','rk',this.rekod(it)||$L('Kau belum pernah jual ni. Cuba satu harga, tengok apa jadi.')));const bs=el('div','bs'),a=el('button','ut',S.iklan.length>=4?$L('Iklan penuh'):$L('Letak iklan')),k=el('button','',$L('Batal'));a.disabled=S.iklan.length>=4;a.onclick=()=>this.letak();k.onclick=()=>{this.item=null;this.lukis()};bs.append(k,a);R_.append(bs);J.append(L,R_);upd();return}
    if(T0==='iklan'){if(!S.iklan.length)J.append(el('p','',$L('Tiada iklan. Letak ikan di tab Jual, pembeli akan datang sendiri, walaupun kau pergi memancing.')));for(const a of S.iklan){const c=el('div','ik'),im=el('img');im.src=a.th;im.alt='';const m=el('div','im');m.append(el('b','',a.n),el('span','',`${RM(a.P)}. ${a.lihat?a.lihat+$L(' orang tengok'):$L('Baru diletak')}`));if(a.chat){const q=el('div','cb');q.append(el('b','',a.chat[0]),el('span','',a.chat[1]));m.append(q)}const b=el('div','bs');if(a.tawar){const y=el('button','ut',$L('Terima ')+RM(a.tawar.rm)),n=el('button','',$L('Tolak'));y.onclick=()=>this.terima(a);n.onclick=()=>{a.tawar=null;a.chat=[a.chat[0],$L('Ok, tak apa.')];this.save();this.lukis()};b.append(y,n)}else{const n=el('button','',$L('Ubah harga')),x=el('button','',$L('Turunkan iklan'));n.onclick=()=>{const pr=a.P;const src=a.jenis==='ikan'?Promise.resolve(S.ikan.find(f=>f.id===a.ref)):this.tx('readonly',s=>s.get(a.ref));src.then(o=>{this.turun(a);this.harga=pr;this.item={jenis:a.jenis,o,n:a.n,th:a.th};this.tab='jual';this.lukis()})};x.onclick=()=>this.turun(a);b.append(n,x)}c.append(im,m,b);J.append(c)}
      if(S.jual.length){const j=S.jual[S.jual.length-1];J.append(el('p','jl1',$L`Jualan terakhir: ${j.n}, ${RM(j.rm)}`))}return}
    const seksi=(J,A)=>{const g=el('div','kd');for(const a of A){const c=el('div','kad br'+(a.s==='guna'?' guna':'')),p=el('div','p');p.style.backgroundImage=`url(${a.g})`;c.append(p,el('b','',a.n),el('span','',a.d));if(a.pk){const u=el('ul','pk');for(const[x,h,n]of a.pk)u.append(el('li',h>=n?'ok':'',`${x} ${h}/${n}`));c.append(u)}if(/guna|milik/.test(a.s)&&!a.b2){c.append(el('span','sts',a.s==='guna'?$L('Sedang guna'):$L('Dah ada')));g.append(c);continue}const b=el('button',/beli|bina/.test(a.s)?'ut':'',a.s==='guna'?$L('Sedang guna'):a.s==='ada'?$L('Guna'):RM(a.rm));if(a.s==='milik')b.textContent=$L('Ada');if(a.s==='bina')b.textContent=$L('Buat');if(a.s==='kunci')b.textContent=a.kl||$L('Belum jumpa');b.disabled=a.b2?false:/guna|milik|kunci/.test(a.s)||a.s==='beli'&&S.rm<a.rm;b.onclick=a.f;if(a.b2){const w=el('div','dua2'),b3=el('button','',a.b2[0]);b.className='';b.textContent=a.b1;b3.onclick=a.b2[1];w.append(b,b3);c.append(w)}else c.append(b);g.append(c)}J.append(g)};
    // tab Sampah: buat barang, atau kitar semula untuk duit
    if(T0==='sampah'){const n=Object.values(S.gn).reduce((a,b)=>a+b,0),R=this.rel([['bina',$L('Buat barang')],['kitar',$L('Kitar semula'),n]]);if(R.k==='bina')return seksi(R.isi,RESIPI.map(r=>{const ok=this.cukup(r),milik=!r.ulang&&S.al[r.id];return{n:r.n+(r.ulang&&S.bg[r.id]?` (${S.bg[r.id]})`:''),d:r.d,g:this.gam_(r.g),rm:0,s:milik?'milik':ok?'bina':'kunci',kl:$L('Belum cukup'),pk:milik?null:Object.entries(r.p).map(([k,n])=>[SAMPAH[k].n,Math.min(S.gn[k]||0,n),n]),f:()=>this.bina(r)}}));
      if(!n){R.isi.append(el('p','',$L('Tiada sampah lagi. Bawa beg sampah masa teroka, kutip yang kau jumpa, dan bawa balik ke sini.')));return}
      seksi(R.isi,Object.keys(SAMPAH).filter(k=>S.gn[k]).map(k=>({n:`${SAMPAH[k].n} (${S.gn[k]})`,d:$L`RM ${KITAR[k]} sekeping`,g:this.gam_('r'+k),rm:0,s:'x',b1:$L('Kitar 1'),f:()=>this.kitar(k,1),b2:[$L`Semua ${S.gn[k]}`,()=>this.kitar(k,S.gn[k])]})));return}
    if(T0==='kedai'){const R=this.rel([['joran',$L('Joran')],['kam',$L('Kamera')],['umpan',$L('Umpan')],['barang',$L('Barang')],['tangki',$L('Akuarium')],...(S.adik?[]:[['langgan',$L('Langganan')]])]);if(R.k==='langgan'){this.kat.kedai='joran';setTimeout(()=>this.langgan?.());return}
      const naik=(k,A,g)=>A.map((o,i)=>({n:o.n,d:o.d+(o.muat?$L` Kad muat ${o.muat} gambar.`:''),g:g(i),rm:o.rm,s:S[k]===i?'guna':S[k]>i||(S.pu?.[k]||0)>=i?'ada':'beli',f:()=>{const pu=S.pu=S.pu||{};if(!(S[k]>i||(pu[k]||0)>=i)){if(S.rm<o.rm)return;S.rm-=o.rm;pu[k]=Math.max(pu[k]||0,i);this.dibeli?.(o)}pu[k]=Math.max(pu[k]||0,S[k]);S[k]=i;this.save();this.tukar?.(k);this.lukis()}}));
      if(R.k==='joran')seksi(R.isi,naik('joran',JORAN,i=>this.gam_('j'+i)));if(R.k==='kam')seksi(R.isi,naik('kam',KAMERA,i=>this.gam_('c'+i)));if(R.k==='umpan'){seksi(R.isi,Object.entries(HU).map(([u,[rm,n]])=>({n:n>1?$L`${UMPAN[u][0]}, ${n} ekor`:UMPAN[u][0],d:$L('Disukai ')+suka(u).slice(0,3).map(k=>IKAN[k].n.toLowerCase()).join(', ')+'.'+$L` Ada ${S.bg[u]}.`,g:this.gam_('u'+u),rm,s:'beli',f:()=>{if(S.rm<rm)return;S.rm-=rm;S.bg[u]+=n;this.dibeli?.({n:u==='cacing'?$L('10 ekor cacing'):u==='ikan'?$L('8 ekor anak ikan'):UMPAN[u][0]});this.save();this.tukar?.('um');this.lukis()}})));R.isi.append(el('p','nt',$L('Cacing boleh digali percuma. Belalang, katak dan buah engkabang tak dijual, cari sendiri di hutan.')))}
      if(R.k==='barang')seksi(R.isi,[...BEG.slice(1).map((o,i)=>({n:o.n,d:o.d,g:this.gam_('b'+(i+1)),rm:o.rm,s:S.beg.lv>i?'milik':'beli',f:()=>{if(S.beg.lv>i||S.rm<o.rm)return;S.rm-=o.rm;S.beg.lv=i+1;this.dibeli?.(o);this.save();this.tukar?.('beg');this.lukis()}})),{n:$L('Jaring serangga'),d:$L('Lebih besar dan lebih panjang daripada tangguk lama kau. Tak perlu dekat sangat dengan belalang dan katak.'),g:this.gam_('xjaring'),rm:JARING_RM,s:S.al.jaring?'milik':'beli',f:()=>{if(S.al.jaring||S.rm<JARING_RM)return;S.rm-=JARING_RM;S.al.jaring=1;this.dibeli?.({n:$L('Jaring serangga')});this.save();this.tukar?.('al');this.lukis()}},...KECIL.filter(o=>o.rm).map(o=>({n:o.n,d:o.p+'.',g:this.gam_('k'+o.id),rm:o.rm,s:S.beg.ada[o.id]?'milik':'beli',f:()=>{this.beliK(o);this.lukis()}}))]);
      if(R.k==='tangki')seksi(R.isi,TANGKI.filter(o=>!o.luar).map((o,i)=>({n:o.n,d:o.d+(i?' '+$L('Akuarium lama kekal.'):''),g:this.gam_('t'+i),rm:o.rm,s:S.tanks.includes(i)?'milik':'beli',f:()=>{if(S.tanks.includes(i)||S.rm<o.rm)return;S.rm-=o.rm;S.tanks=[...S.tanks,i].sort();S.tank=Math.max(...S.tanks);this.dibeli?.(o);this.save();this.tukar?.('tank');this.lukis()}})));}}
  pilihItem(i){this.item=i;const r=this.S.jual.filter(q=>q.jenis===i.jenis&&(i.jenis==='ikan'?q.a===i.o.k:q.a.split(':')[0]===i.o.sp)).slice(-1)[0];this.harga=r?Math.max(1,Math.round(i.jenis==='ikan'?r.rm/r.kg*i.o.kg:r.rm)):10;this.lukis()}
  // lajur kiri: kategori dalam tab ini. Pulangkan bekas isi dan kategori yang dipilih
  rel(L){const el=this.el,J=this.badan,T=this.tab,k=L.some(q=>q[0]===this.kat[T])?this.kat[T]:L[0][0],r=el('div'),isi=el('div');r.id='prel';J.classList.add('rel');for(const[a,n,b]of L){const q=el('button','',n);if(b!=null)q.append(el('i','',b));q.setAttribute('aria-pressed',a===k);q.onclick=()=>{this.kat[T]=a;this.badan.parentElement.scrollTop=0;this.lukis()};r.append(q)}J.replaceChildren(r,isi);return{k,isi}}
  kad(g,n,d,t,f,ct='',cx='',sk){const el=this.el,c=el('button','kad '+cx),p=el('div','p');p.style.backgroundImage=`url(${g})`;if(sk!=null)p.append(el('b','',sk));c.append(p,el('b','',n),el('span','',d));if(t)c.append(el('em',ct,t));c.onclick=f;return c}
  gikan(k){return this.gam_('i'+k)}
  gam_(k){return this.gam[k]||(this.gam[k]=this.lukisGambar(k))}
}
