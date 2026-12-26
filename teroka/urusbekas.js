// Tengok kumbang dari dekat: bagi makan, tengok kekuatan, pilih wakil.
// Kumbang dewasa tak membesar lagi. Makanan hanya menambah tenaga dan stamina, jadi tambahannya kecil dan ada had.
import {$L,BI} from './bahasa.js';
import {ik} from './ikon.js';
import {tempatK} from './deko.js';
import {SER} from './serangga.js';
import {MAKAN,HADK} from './bekas.js';
export const MKN={pisang:{n:$L('Pisang'),d:$L('Mengenyangkan.')},ara:{n:$L('Buah ara'),d:$L('Petik di batang pokok dalam hutan. Tambah cengkaman.')},apong:{n:$L('Gula apong'),d:$L('Gula nipah Sarawak, pekat dan manis. Tambah kuasa tolak. Tiga hidangan.'),rm:6,q:3},jeli:{n:$L('Jeli protein'),d:$L('Jeli khas untuk kumbang. Tambah kuasa angkat. Tiga cawan.'),rm:9,q:3}};
const ST={mt:['tolak',BI?'Push':'Tolak'],mc:['kepit',$L('Cengkam')],ma:['angkat',$L('Angkat')]},LAMA=8*36e5,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const kenyang=b=>cl((b.ky||0)-(Date.now()-(b.mk||0))/(LAMA*(b.dk?.ky?1.4:1)));
// lepas bertanding dia lebih lapar
export const penat=b=>{if(b.id){b.ky=cl(kenyang(b)-.12);b.mk=Date.now()}};
export class UrusBekas{
  // S, save, $, el, snd, vib, notis, rumah, US, gam(k), lukisLuar()
  constructor(o){Object.assign(this,o);const m=this.S.mlm;m.mkn={ara:1,apong:1,jeli:1,...m.mkn};const{$,rumah}=this;this.i=0;this.bk=false;this.w=9;$('kba').onclick=()=>this.pergi(-1);$('kbz').onclick=()=>this.pergi(1);$('kbm').onclick=()=>{this.bk=!this.bk;if(this.bk)this.dkk?.(1);this.lukis()};
    rumah.cbMula=q=>{if(rumah.v==='bekas')this.snd.usap?.(.2)};rumah.cbHabis=(i,k)=>this.habis(i,k)}
  get b(){return tempatK(this.S.mlm)[this.i]}
  buka(i){this.i=i;this.w=9;this.bk=false;this.rumah.pandang('bekas',i);this.lukis()}
  pergi(d){const P=tempatK(this.S.mlm);if(P.filter(Boolean).length<2)return;do this.i=(this.i+d+4)%4;while(!P[this.i]);this.w=9;this.bk=false;this.rumah.pandang('bekas',this.i);this.snd.burst(.04,520,1,.05,0);this.lukis();this.dkk?.()}
  lukis(){const{$,el,US}=this,b=this.b,m=this.S.mlm;if(!b)return;const n=m.kb.length;$('kba').hidden=$('kbz').hidden=n<2;const J=US.juara(),k=kenyang(b),I=$('kbi');
    const nm=el('input');nm.value=b.n;nm.maxLength=12;nm.spellcheck=false;nm.setAttribute('aria-label',$L('Nama kumbang'));nm.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')nm.blur()};nm.onkeyup=e=>e.stopPropagation();nm.onblur=()=>{const v=nm.value.trim().slice(0,12);if(v&&v!==b.n){b.n=v;this.save();US.lab()}nm.value=b.n};
    const kn=el('div','kbs'),u=el('i'),w=el('u');w.style.width=Math.round(k*100)+'%';u.append(w);kn.className='kbs'+(k<.4?' lpr':'');const ic=ik(el('span'),'makan');kn.append(ic,u);kn.setAttribute('aria-label',k>.66?$L('Kenyang'):k>.4?$L('Separuh kenyang'):$L('Lapar'));
    const z=el('div','bs'),s=ik(el('button',b===J?'wkl':''),'bintang',b===J?$L('Wakil kau'):$L('Jadikan wakil')),t=ik(el('button'),'tanding',$L('Tanding')),l=ik(el('button','lps'),'lepas',$L('Lepaskan ke hutan'));s.setAttribute('aria-pressed',b===J);s.onclick=()=>{m.pl=b.id;this.save();US.lab();this.lukis();this.snd.tone(660,.10,.05)};t.onclick=()=>{m.pl=b.id;this.save();US.lab();this.keluar();US.buka()};
    // lepaskan duduk di sudut, dan bertanya dulu sebab tak boleh diundur
    l.onclick=()=>{const y=el('button','ya',$L`Lepaskan ${b.n}`),n=ik(el('button'),'tutup',$L('Batal'));n.onclick=()=>this.lukis();y.onclick=()=>{m.kb=m.kb.filter(q=>q!==b);if(m.pl===b.id)m.pl=m.kb[0]?.id??null;this.save();US.babakLepas(b,0,()=>{this.keluar();US.lab()})};z.replaceChildren(y,n)};z.append(s,t);
    const c=US.kadW(b);c.querySelector('.kdg').remove();c.querySelector('.kdh b').remove();const h=el('div','kbh');h.append(nm,l);c.prepend(h);c.append(kn,z);I.replaceChildren(c);
    // dulang makanan: gambar, baki, dan kekuatan yang ditambah
    const U=$('kbu');U.hidden=!this.bk;$('kbm').setAttribute('aria-expanded',this.bk);if(this.bk)U.replaceChildren(...Object.entries(MAKAN).map(([k2,o])=>{const c=el('button'),g=el('img'),bw=el('span'),q=o.s?m.mkn[k2]||0:'';g.src=this.gam('m'+k2);g.alt='';if(q!=='')bw.append(el('b','',q));if(o.s)bw.append(ik(el('i',k<.4&&(b[o.s]||0)<HADK?'':'tk'),ST[o.s][0]));c.append(g,bw);c.classList.toggle('kosong',q===0);c.setAttribute('aria-label',MKN[k2].n);if(matchMedia('(pointer:fine)').matches)c.title=MKN[k2].n+'. '+MKN[k2].d;c.onclick=()=>this.beri(k2);return c}))}
  beri(k){const b=this.b,m=this.S.mlm,o=MAKAN[k];if(!b)return;if(this.rumah.kk[this.i]?.mk)return;if(o.s&&!(m.mkn[k]>0))return this.notis(k==='ara'?$L('Buah ara habis. Cari pokok ara di tepi denai, buahnya tumbuh pada batang.'):$L`${MKN[k].n} habis. Ada dijual di {kedai}.`,k==='ara'?null:()=>this.kedai?.());if(kenyang(b)>.85)return this.notis($L`${b.n} dah kenyang.`);if(!this.rumah.letakMakan(this.i,k))return;this.bk=false;this.lukis();this.snd.burst(.06,700,1,.10,0);this.vib(10)}
  habis(i,k){const m=this.S.mlm,b=tempatK(m)[i],o=MAKAN[k];if(!b)return;if(o.s){if(!(m.mkn[k]>0))return;m.mkn[k]--}const l=kenyang(b)<.4;b.ky=cl(kenyang(b)+.5);b.mk=Date.now();let t='';if(o.s&&l&&(b[o.s]||0)<HADK){b[o.s]=(b[o.s]||0)+1;t=`+1% ${ST[o.s][1]}`}else if(o.s&&l)t=$L('Kekuatan dah penuh');else if(o.s)t=$L('Belum cukup lapar');else t=$L('Kenyang');this.save();if(this.rumah.v==='bekas'&&i===this.i){const e=this.$('kbw');e.textContent=t;e.className=t[0]==='+'?'lgf tepat':'lgf';this.w=0;if(t[0]==='+'){this.snd.tone(880,.16,.06);this.vib([12,30,12])}this.lukis()}}
  // tulisan kecil naik dari kumbang, dan bunyi mengunyah perlahan
  tik(dt,W,H){const e=this.$('kbw'),q=this.rumah.kk?.[this.i];if(!q?.w)return;if(this.w<2.2){this.w+=dt;const p=q.w.getWorldPosition(q.w.position.clone()).project(this.rumah.C),u=this.w/2.2;e.style.opacity=cl((1-u)*3);e.style.transform=`translate(${((p.x*.5+.5)*W).toFixed(0)}px,${((.5-p.y*.5)*H-56-34*u).toFixed(0)}px) translate(-50%,-50%)`}else e.style.opacity=0;if(q.am>.6&&(this.kT=(this.kT||0)-dt)<0){this.kT=.30+Math.random()*.14;this.snd.burst(.03,2700+Math.random()*900,2.4,.022,0)}}
}
