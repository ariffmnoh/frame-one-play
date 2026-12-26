// Notis: ketuk untuk buka tempat yang berkaitan, leret ke mana-mana arah atau tekan pangkah untuk buang. Bila dibuang, apa yang di belakangnya terus boleh ditekan.
import {$L} from './bahasa.js';
import {ik,teks} from './ikon.js';
export class Noti{
  // el, at(e) -> titik dalam skrin permainan (skrin mungkin diputar)
  constructor(el,at){this.el=el;this.at=at;this.b=document.createElement('span');this.b.className='ntx';this.p=document.createElement('button');ik(this.p,'kanan',$L('Buka'));this.p.className='nk';this.x=document.createElement('button');ik(this.x,'tutup',$L('Tutup'));this.x.className='nx';el.replaceChildren(this.b,this.p,this.x);let s=null;
    el.addEventListener('pointerdown',e=>{if(!this.on)return;e.stopPropagation();s={...at(e),dx:0,dy:0,x_:!!e.target.closest('.nx')};clearTimeout(this.t);el.classList.add('seret');try{el.setPointerCapture(e.pointerId)}catch{}});
    el.addEventListener('pointermove',e=>{if(!s)return;e.stopPropagation();const p=at(e);s.dx=p.x-s.x;s.dy=p.y-s.y;el.style.setProperty('--dx',s.dx+'px');el.style.setProperty('--dy',(this.bw?Math.max(-14,s.dy):Math.min(14,s.dy))+'px');el.style.opacity=Math.max(.2,1-Math.hypot(s.dx,s.dy)/220)});
    const up=(e,b)=>{if(!s)return;e.stopPropagation();const q=s;s=null;el.classList.remove('seret');const d=Math.hypot(q.dx,q.dy);if(b||d>30)return this.tutup(q);if(d>10){this.lurus();return this.kira(2600)}const ke=this.ke;this.tutup();if(!q.x_&&ke)ke()};
    el.addEventListener('pointerup',e=>up(e));el.addEventListener('pointercancel',e=>up(e,1));el.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});for(const b of[this.p,this.x])b.addEventListener('click',e=>{if(e.detail===0){const ke=b===this.p&&this.ke;this.tutup();ke&&ke()}})}
  lurus(){const s=this.el.style;s.removeProperty('--dx');s.removeProperty('--dy');s.opacity=''}
  kira(ms){clearTimeout(this.t);this.t=setTimeout(()=>this.tutup(),ms)}
  // ke: tempat yang dibuka bila diketuk. bawah: letak di bawah, supaya tab di atas skrin tak tertutup
  papar(t,ke,bawah){this.ke=ke||null;this.bw=!!bawah;teks(this.b,t);this.p.hidden=!ke;this.lurus();this.el.className='on'+(bawah?' bw':'')+(ke?' ke':'');this.on=1;this.kira(ke?5200:Math.min(5200,2400+String(t).length*34))}
  tutup(q){clearTimeout(this.t);this.on=0;this.ke=null;const e=this.el;if(q){e.style.setProperty('--dx',q.dx*3+'px');e.style.setProperty('--dy',q.dy*3+'px');e.style.opacity=0;e.classList.add('pg');setTimeout(()=>{if(!this.on){e.className='';this.lurus()}},180)}else{e.className=this.bw?'bw0':'';this.lurus()}}
}
