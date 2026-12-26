// Rahang toman: mulut menganga dari engsel di belakang mata, rongga, bibir dan gigi. Rujukan: Channa micropeltes, mulut besar sampai belakang mata, gigi taring pada rahang bawah
import * as T from 'three';import {BT,curve} from './ikan.js';import {patch} from './world.js';
const TAU=Math.PI*2,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},L=(a,b,t)=>a+(b-a)*t;
export function rahang(F){
  const B=BT.toman,bl=.86,q=bl/.8,TJ=.120,NR=100,H=24,N1=13,Z=t=>.5-t*bl,at=t=>curve(B.at,t)*q,bw=t=>curve(B.bw,t)*q,lb=t=>curve(B.lb,t)*q;
  const ym=t=>L(-.001,-.0135,cl(t/TJ))*q,sud=(t,y)=>Math.PI-Math.acos(cl(Math.pow(cl(-y/bw(t),0,.98),1/.92))); // sudut garis mulut
  const pos=(t,A)=>{const c=Math.cos(A),s=Math.sin(A),y=c>0?at(t)*Math.pow(c,.92):-bw(t)*Math.pow(-c,.92);return[Math.sign(s)*lb(t)*Math.pow(Math.abs(s),.86),y,Z(t)]};
  const AU=Math.PI*N1/H,AM=t=>L(sud(t,ym(t)),AU,sm(TJ,TJ*1.9,t));
  const V=[],ii=Math.max(1,Math.round(NR*Math.pow(TJ,1/1.35))),P=[],Q=[],C=[],W=[],I=[];const HY=ym(TJ)+.001,HZ=Z(TJ*1.02);
  // k: 0 rahang atas dan kepala, 1 rahang bawah
  const add=(p,uv,w,k)=>{P.push(...p);Q.push(...uv);W.push(w,k);return P.length/3-1},w=t=>sm(TJ,TJ*.42,t);
  const uvA=A=>{const f=A/TAU;return 1-(f<.5?f*2:2-f*2)},wt=t=>sm(TJ*1.9,TJ*.42,t);
  const R=[];for(let i=0;i<=NR;i++){const t=Math.pow(i/NR,1.35),a=AM(t),r={t,u:[],l:[]};
    for(let j=-N1;j<=N1;j++){const A=Math.abs(j)/N1*a,s=j<0?-1:1,p=pos(t,A);p[0]*=s;r.u.push(add(p,[t,uvA(A)],i<ii?w(t):0,0))}
    for(let j=0;j<=2*(H-N1);j++){const g=j/(H-N1),A=g<=1?L(a,Math.PI,g):L(Math.PI,a,g-1),s=g<=1?1:-1,p=pos(t,A);p[0]*=s;const d=Math.sin(cl(g<=1?g:2-g)*Math.PI/2);r.l.push(i>=ii&&(j===0||j===2*(H-N1))?r.u[j===0?2*N1:0]:add(p,[t,uvA(A)],i<ii?L(w(t),wt(t),d):wt(t)*d,1))}R.push(r)}
  for(let i=0;i<NR;i++)for(const k of['u','l']){const a=R[i][k],b=R[i+1][k];for(let j=0;j<a.length-1;j++)I.push(a[j],a[j+1],b[j],b[j],a[j+1],b[j+1])}
  const kulit=[P,Q,W,I];
  // rongga mulut dan bibir
  const P2=[],C2=[],W2=[],I2=[],add2=(p,c,w,k)=>{P2.push(...p);C2.push(...c);W2.push(w,k);return P2.length/3-1},TT=[];for(let i=0;i<=26;i++)TT.push(i/26*.175);
  const warna=(t,e)=>{const d=sm(-.01,.10,t),a=e?[.44,.34,.29]:[.44,.17,.145];return a.map((v,i)=>L(v,[.045,.010,.010][i],Math.pow(d,.8)))};
  for(const k of[0,1]){let lama=null;TT.forEach((t,n)=>{const tt=Math.max(t,.0015),a=AM(Math.min(tt,TJ)),ks=1-sm(TJ*.8,.175,t),row=[],y0=ym(Math.min(tt,TJ)),m=12,ww=t<TJ?w(t):0;
      for(let j=0;j<=m;j++){const g=j/m*2-1,A=k?L(a,Math.PI,1-Math.abs(g)):Math.abs(g)*a,p=pos(tt,A),e=Math.abs(g)>.99;const tb=k?.40:.62;row.push(add2([Math.sign(g)*Math.abs(p[0])*(e?.985:.86)*ks,y0+(p[1]-y0)*tb*ks+(e?0:(k?-.0012:.0012)),p[2]],warna(t,e&&t<TJ*.9),ww,k))}
      if(lama)for(let j=0;j<m;j++){const o=[lama[j],row[j],lama[j+1],lama[j+1],row[j],row[j+1]];I2.push(...o)}
      if(!n){const u=k?R[0].l:R[0].u,M=u.length-1,cw=k?[.34,.37,.31]:[.020,.034,.040],ed=u.map(v=>add2([P[v*3],P[v*3+1],P[v*3+2]],cw,1,k)),cc=add2([0,ym(.0015)+(k?-.35*bw(0):.35*at(0)),Z(0)+.0035],cw,1,k),l0=add2([0,ym(.0015),Z(0)+.0015],cw,1,k);for(let j=0;j<M;j++)I2.push(ed[j],ed[j+1],cc);I2.push(ed[M],l0,cc,l0,ed[0],cc);
        const rw=row.map(v=>add2([P2[v*3],P2[v*3+1],P2[v*3+2]],cw,1,k));for(let j=0;j<m;j++)I2.push(rw[j],rw[j+1],l0)}lama=row})}
  // gigi: taring kecil melengkung ke belakang, lebih besar di rahang bawah
  let sd=5;const rd=()=>(sd=sd*16807%2147483647)/2147483647;
  for(const k of[0,1])for(const s of[1,-1])for(let i=0;i<(k?11:13);i++){const t=L(.004,.098,Math.pow((i+rd()*.4)/(k?11:13),1.1)),p=pos(t,AM(t)),h=(k?L(.0062,.0098,rd())*sm(.105,.03,t):L(.0036,.0060,rd()))*(.6+.4*sm(.0,.02,t)),x=s*Math.abs(p[0])*.93,y=ym(t),z=p[2]-.001,r=h*.20,b=[],d=k?1:-1;
    for(let j=0;j<6;j++){const a=j/6*TAU;b.push(add2([x+Math.cos(a)*r,y-d*.001,z+Math.sin(a)*r],[.72,.68,.55],w(t),k))}const c=add2([x*.97,y+d*h,z-h*.32],[.92,.90,.82],w(t),k);for(let j=0;j<6;j++)I2.push(b[j],b[(j+1)%6],c)}
  const geo=(P,I,x)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));if(x.uv)g.setAttribute('uv',new T.Float32BufferAttribute(x.uv,2));if(x.c)g.setAttribute('color',new T.Float32BufferAttribute(x.c,3));g.setIndex(I);g.computeVertexNormals();return g};
  const g1=geo(P,I,{uv:Q}),n=g1.attributes.normal;for(const r of R){const a=r.u[0],b=r.u[2*N1];}
  const M0=F.ms[0].material;M0.side=T.FrontSide;const old=F.ms[0];F.g.remove(old);const m1=new T.Mesh(g1,M0),m2=new T.Mesh(geo(P2,I2,{c:C2}),patch(new T.MeshStandardMaterial({vertexColors:true,roughness:.28,side:T.DoubleSide,envMapIntensity:.6}),{k:'rahang'}));
  for(const m of[m1,m2]){m.castShadow=true;m.frustumCulled=false;F.g.add(m)}F.ms=[m1,F.ms[1],m2];
  const S=[[m1,Float32Array.from(P),W],[m2,Float32Array.from(P2),W2],[F.ms[1],F.ms[1].userData.p0.slice(),null]];
  {const e=S[2][1],R=B.eye[2]*1.0;for(let i=0;i<e.length;i+=3){const t=(.5-e[i+2])/bl;if(t<.085&&t>.05&&e[i+1]>.010&&Math.abs(e[i])>.02)e[i]-=Math.sign(e[i])*R*.34}}
  const mata=(x,y,z)=>{const t=(.5-z)/bl;return t<.085&&t>.05&&y>.010&&Math.abs(x)>.02?w(t):0};
  F.mulut=v=>{const a=.66*v,b=.20*v;for(const[m,p,w]of S){const o=m.userData.p0=p.slice();for(let i=0,k=0;i<p.length;i+=3,k+=2){const e=w?w[k]:mata(p[i],p[i+1],p[i+2]);if(!e)continue;const d=w&&w[k+1],r=(d?-a:b)*e,c=Math.cos(r),s=Math.sin(r),y=p[i+1]-HY,z=p[i+2]-HZ;o[i+1]=HY+y*c+z*s;o[i+2]=HZ+z*c-y*s;if(d)o[i]*=1+.05*v*e}}F.bk=v};
  F.lebar=t=>lb(t);F.mulut(0);return F}
