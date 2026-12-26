// Semua bunyi disintesis: serangga, air, angin, tapak kaki, kepak, laungan
const TW=Math.PI*2;
export class Sound{
  constructor(){this.on=true}
  start(w){if(this.c)return;const C=this.c=new(window.AudioContext||window.webkitAudioContext)(),m=this.m=C.createGain();m.gain.value=.8;const cp=C.createDynamicsCompressor();m.connect(cp).connect(C.destination);const am=this.am=C.createGain();am.connect(m);
    const n=this.n=C.createBuffer(1,C.sampleRate*3,C.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const bed=(t,f,q,g,lf,ld)=>{const s=C.createBufferSource();s.buffer=n;s.loop=true;const b=C.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=q;const a=C.createGain();a.gain.value=g;s.connect(b).connect(a).connect(am);if(lf){const o=C.createOscillator(),k=C.createGain();o.frequency.value=lf;k.gain.value=ld;o.connect(k).connect(a.gain);o.start()}s.start(0,Math.random()*2)};
    bed('lowpass',420,.4,.05,.07,.015);bed('bandpass',900,.6,.028,.13,.008);bed('bandpass',5200,26,.05,17,.045);bed('bandpass',6900,34,.035,.21,.03);bed('bandpass',4100,30,.022,31,.02);if(w==='hujan')bed('highpass',3200,.3,.012,.5,.004);
    const chirp=()=>{if(this.on&&!document.hidden&&!this.dlm)this.call();setTimeout(chirp,1800+Math.random()*6500)};chirp();
    if(w==='hujan'){const drip=()=>{if(this.on)this.tone(900+Math.random()*900,.05,.02,-1+Math.random()*2,1.6);setTimeout(drip,200+Math.random()*900)};drip()}}
  toggle(){this.on=!this.on;if(this.c)this.m.gain.setTargetAtTime(this.on?.8:0,this.c.currentTime,.05);return this.on}
  out(p,g){const C=this.c,a=C.createGain(),s=C.createStereoPanner();a.gain.value=g;s.pan.value=Math.max(-1,Math.min(1,p));a.connect(s).connect(this.m);return a}
  tone(f,d,g,p=0,k=1){const C=this.c;if(!C)return;const t=C.currentTime,o=C.createOscillator(),a=C.createGain();o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*k,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(1,t+d*.15);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(this.out(p,g));o.start(t);o.stop(t+d)}
  call(){const f=1500+Math.random()*2200,p=Math.random()*2-1,n=2+Math.floor(Math.random()*4),k=.75+Math.random()*.6;for(let i=0;i<n;i++)setTimeout(()=>this.tone(f*(1+i*.06),.13+Math.random()*.1,.018,p,k),i*(150+Math.random()*30))}
  burst(d,f,q,g,p,type='bandpass',at=.2){const C=this.c;if(!C)return;const t=C.currentTime,s=C.createBufferSource();s.buffer=this.n;const b=C.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;const a=C.createGain();a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(1,t+d*at);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(a).connect(this.out(p,g));s.start(t,Math.random()*2,d+.02)}
  flap(g,p){this.burst(.17,330,.9,g*1.5,p);this.burst(.12,1100,.7,g*.35,p)}
  honk(g,p,i=0){const C=this.c;if(!C)return;const t=C.currentTime,o=C.createOscillator(),o2=C.createOscillator(),a=C.createGain(),b=C.createBiquadFilter(),b2=C.createBiquadFilter(),f=(205+i*5)*(i%2?1.16:1);o.type='sawtooth';o2.type='square';for(const x of[o,o2]){x.frequency.setValueAtTime(f*.82,t);x.frequency.linearRampToValueAtTime(f,t+.05);x.frequency.linearRampToValueAtTime(f*.84,t+.25)}o2.detune.value=9;b.type='bandpass';b.frequency.value=820;b.Q.value=2.2;b2.type='bandpass';b2.frequency.value=1650;b2.Q.value=3;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(1,t+.035);a.gain.setValueAtTime(.9,t+.16);a.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(b);o2.connect(b);o.connect(b2);const z=this.out(p,g*.55);b.connect(a);b2.connect(a);a.connect(z);for(const x of[o,o2]){x.start(t);x.stop(t+.3)}}
  cackle(g,p,i=0){if(!this.c)return;for(let k=0;k<3;k++)setTimeout(()=>{this.tone(2300-k*90,.07,g*.16,p,.72);this.burst(.05,2400,3,g*.25,p)},k*78)}
  splash(g,p){this.burst(.5,1100,.5,g*1.1,p,'bandpass',.04);setTimeout(()=>this.burst(.35,2600,.6,g*.4,p,'bandpass',.1),60)}
  plank(g){this.burst(.09,210,2.2,g*.7,0,'bandpass',.05);if(this.c&&Math.random()<.3)this.tone(260+Math.random()*120,.22,g*.02,Math.random()-.5,1.25)}
  nose(g,p){const C=this.c;if(!C)return;const t=C.currentTime,o=C.createOscillator(),a=C.createGain(),b=C.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(118,t);o.frequency.linearRampToValueAtTime(164,t+.09);o.frequency.linearRampToValueAtTime(104,t+.33);b.type='bandpass';b.frequency.value=430;b.Q.value=3.2;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(1,t+.05);a.gain.exponentialRampToValueAtTime(.001,t+.36);o.connect(b).connect(a).connect(this.out(p,g*1.2));o.start(t);o.stop(t+.4)}
  long(g,p){const C=this.c;if(!C)return;const t=C.currentTime,o=C.createOscillator(),a=C.createGain(),b=C.createBiquadFilter(),l=C.createOscillator(),k=C.createGain();o.type='sawtooth';o.frequency.setValueAtTime(74,t);o.frequency.linearRampToValueAtTime(96,t+.2);o.frequency.linearRampToValueAtTime(68,t+.5);l.frequency.value=23;k.gain.value=14;l.connect(k).connect(o.frequency);b.type='bandpass';b.frequency.value=270;b.Q.value=1.6;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(1,t+.08);a.gain.exponentialRampToValueAtTime(.001,t+.54);o.connect(b).connect(a).connect(this.out(p,g*1.9));o.start(t);l.start(t);o.stop(t+.6);l.stop(t+.6)}
  croak(g,p){for(let i=0;i<4;i++)setTimeout(()=>{this.burst(.05,1350,7,g*.9,p,'bandpass',.1);this.tone(620,.05,g*.10,p,.8)},i*150)}
  // belalang menggesel paha pada sayap: rentetan pendek berdesir
  riang(g,p){for(let i=0;i<9;i++)setTimeout(()=>this.burst(.035,6100+Math.random()*500,9,g*.42,p,'highpass',.25),i*62)}
  hiss(g,p){this.burst(1.5,3600,.45,g*.9,p,'highpass',.25)}
  rustle(g,p){for(let i=0;i<4;i++)setTimeout(()=>this.burst(.16,3200+i*400,.5,g*.5,p,'bandpass',.2),i*70)}
  step(g){this.burst(.13,520,.7,g*.22,0,'bandpass',.1);this.burst(.07,2600,.5,g*.09,0,'bandpass',.1)}
  shutter(){if(!this.c)return;this.burst(.03,3000,.8,.4,0,'bandpass',.02);setTimeout(()=>this.burst(.04,1800,.8,.32,0,'bandpass',.02),55)}
  // drag menjerit ikut laju tali keluar, klik kekili, tali berdengung bila tegang
  reel(slip,cr,T){const C=this.c;if(!C)return;if(!this.rl){const v=(type,f,q)=>{const o=C.createOscillator(),b=C.createBiquadFilter(),a=C.createGain();o.type=type;b.type='bandpass';b.frequency.value=f;b.Q.value=q;a.gain.value=0;o.connect(b).connect(a).connect(this.m);o.start();return{o,b,a}};this.rl=[v('sawtooth',2900,1.6),v('square',1900,3),v('triangle',420,2.5)]}const t=C.currentTime,[d,k,h]=this.rl;
    d.o.frequency.setTargetAtTime(38+Math.min(9,slip)*34,t,.04);d.a.gain.setTargetAtTime(slip>.05?.05+Math.min(.16,slip*.045):0,t,.03);k.o.frequency.setTargetAtTime(10+cr*24,t,.05);k.a.gain.setTargetAtTime(cr>.05?.035:0,t,.04);h.o.frequency.setTargetAtTime(150+T*2.1,t,.08);h.a.gain.setTargetAtTime(T>70?Math.min(.05,(T-70)*.0006):0,t,.08)}
  // raungan rendah tedung selar, kebanyakannya sekitar 600 Hz
  geram(g,p){this.burst(1.1,600,1.6,g*1.5,p,'bandpass',.18);this.burst(1.0,240,1.2,g*.7,p,'bandpass',.2)}
  jantung(g){if(!this.c)return;this.tone(62,.16,g*.5,0,.6);setTimeout(()=>this.tone(52,.18,g*.36,0,.6),150)}
  bip(){if(this.c)this.tone(980,.07,.022,-.35,1)}
  // siren didengar dari jauh, kemudian dari dalam kabin: ditapis dan perlahan
  siren(v){const C=this.c;if(!C)return;if(!this.sn){const o=C.createOscillator(),l=C.createOscillator(),k=C.createGain(),b=C.createBiquadFilter(),a=C.createGain(),e=C.createBufferSource(),eb=C.createBiquadFilter(),ea=C.createGain();o.type='sawtooth';o.frequency.value=900;l.type='triangle';l.frequency.value=.28;k.gain.value=420;l.connect(k).connect(o.frequency);b.type='lowpass';b.frequency.value=700;b.Q.value=.6;a.gain.value=0;o.connect(b).connect(a).connect(this.m);e.buffer=this.n;e.loop=true;eb.type='lowpass';eb.frequency.value=130;ea.gain.value=0;e.connect(eb).connect(ea).connect(this.m);o.start();l.start();e.start();this.sn={a,b,ea}}const t=C.currentTime;this.sn.a.gain.setTargetAtTime(v?.035:0,t,v?1.6:.25)}
  dalam(v){this.dlm=v;if(!this.c)return;const t=this.c.currentTime;this.am.gain.setTargetAtTime(v?.05:1,t,.2);if(this.sn){this.sn.ea.gain.setTargetAtTime(v?.5:0,t,.2);this.sn.b.frequency.setTargetAtTime(v?1000:700,t,.2)}}
  // dengkur kucing: denyut 23 kali sesaat masuk, 22 keluar, berselang mengikut nafas
  gelung(k,s,f){const C=this.c;if(!C)return null;this.gl_=this.gl_||{};if(this.gl_[k])return this.gl_[k];const n=Math.floor(C.sampleRate*s),b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0);f(d,C.sampleRate,n);let m=0;for(let i=0;i<n;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<n;i++)d[i]/=m||1;const o=C.createBufferSource();o.buffer=b;o.loop=true;const a=C.createGain();a.gain.value=0;o.connect(a).connect(this.m);o.start();return this.gl_[k]={o,a}}
  dengkur(v){if(!this.c||v<=0&&!this.gl_?.dengkur)return;const g=this.gelung('dengkur',2.6,(d,r,n)=>{let y=0,z=0,u=0;const T1=1.42,T2=1.10;for(let i=0;i<n;i++){const t=i/r,ex=t<T1,q=ex?t/T1:(t-T1-.04)/(T2),f=ex?22:23.2,e=q<0||q>1?0:Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,q))),.45)*(ex?1:.72);u+=f/r;const p=u%1,im=Math.exp(-p*9)*(Math.random()*2-1)*.9+Math.exp(-p*22)*1.1;y+=(im-y)*.055;z+=(y-z)*.09;d[i]=(z*1.5+(y-z)*.55)*e}});g?.a.gain.setTargetAtTime(v*.42,this.c.currentTime,.35)}
  // nafas anjing yang mengah
  mengah(v){if(!this.c||v<=0&&!this.gl_?.mengah)return;const g=this.gelung('mengah',2.0,(d,r,n)=>{let l=0,b=0;for(let i=0;i<n;i++){const t=i/r,p=(t*4)%1,ex=p<.52,q=ex?p/.52:(p-.52)/.48,e=Math.pow(Math.sin(Math.PI*q),1.3)*(ex?1:.5),x=Math.random()*2-1,k=ex?.26:.40;l+=(x-l)*k;b+=(l-b)*.05;d[i]=(l-b)*e*(1+.15*Math.sin(t*3.1))}});g?.a.gain.setTargetAtTime(v*.050,this.c.currentTime,.25)}
  // malam di serambi: desis mantel lampu, hujan atas zink, dan cengkerik
  malam(v,h){if(!this.c||!v&&!this.gl_?.desis)return;const c=this.c.currentTime,d=this.gelung('desis',2,(d,r,n)=>{let a=0,b=0;for(let i=0;i<n;i++){const x=Math.random()*2-1;a+=(x-a)*.55;b+=(a-b)*.22;d[i]=(a-b)*(1+.10*Math.sin(i/r*TW*9))}}),z=this.gelung('zink',3,(d,r,n)=>{let a=0,e=0;for(let i=0;i<n;i++){if(Math.random()<.012)e=.5+Math.random()*.8;e*=.9965;const x=Math.random()*2-1;a+=(x-a)*.34;d[i]=a*(.42+e)}}),k=this.gelung('cengkerik',2.4,(d,r,n)=>{for(let i=0;i<n;i++){const t=i/r,q=(t*1.25)%1,p=q<.42?Math.pow(Math.max(0,Math.sin(q*TW*17)),2)*Math.sin(Math.PI*q/.42):0;d[i]=p*Math.sin(t*TW*4400)+.35*Math.pow(Math.max(0,Math.sin(((t*2.5)%1)*TW*11)),3)*Math.sin(t*TW*5600)*(((t*1.25)%1)>.5?1:0)}});d?.a.gain.setTargetAtTime(v*.030,c,.5);z?.a.gain.setTargetAtTime(v*h*.16,c,.6);k?.a.gain.setTargetAtTime(v*(1-h*.8)*.030,c,.6);this.am.gain.setTargetAtTime(v?.25:1,c,.5)}
  usap(g){this.burst(.13,2100,.5,g*.030,0,'bandpass',.35)}
  hidu(){for(let i=0;i<4;i++)setTimeout(()=>this.burst(.06,2700,.8,.05,0,'bandpass',.3),i*115)}
  gigit(){this.burst(.05,900,1.4,.14,0,'bandpass',.05)}
  lantun(v){this.burst(.07,190+v*90,1.6,.30*v,0,'bandpass',.04);this.burst(.04,900,1,.10*v,0,'bandpass',.05)}
  baling(){this.burst(.22,900,.7,.07,0,'bandpass',.45)}
  cakar(){this.burst(.06,1700,.8,.07,0,'bandpass',.1)}
  mendarat(){this.burst(.07,170,1.4,.16,0,'bandpass',.05)}
  gali(){this.burst(.09,420,.9,.55,.05,'bandpass',.03);this.burst(.07,2300,.6,.16,.05)}
  batu(){this.burst(.11,240,1.3,.7,0,'bandpass',.02);this.burst(.05,1700,1.1,.22,0)}
  duit(){if(this.c)[1320,1760,2640].forEach((f,i)=>setTimeout(()=>this.tone(f,.22,.05),i*70))}
  snap(){this.burst(.09,3400,.7,.9,0,'bandpass',.02);this.burst(.22,700,.8,.4,0)}
  win(){if(this.c)[523,659,784].forEach((f,i)=>setTimeout(()=>this.tone(f,.35,.09),i*110))}
}
