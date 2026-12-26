// Dunia FRAME ONE: tebing sungai hutan Borneo waktu pagi
import {$L} from './bahasa.js';
import * as T from 'three';
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)};
// hulu (x > 46): selekoh melurus semula supaya sungai bersambung ke jeram, lubuk dan pokok engkabang. Arus mengalir ke arah -x
export const riverZ=x=>{const u=x-46,v=Math.min(u,26);return -17+3.2*Math.sin(x*.055+.4)+1.2*Math.sin(x*.13)-(u>0?14.52+1.32*(v-v*v/52)+.06*Math.max(0,x-119)**2:.03*Math.max(0,Math.abs(x)-24)**2)};
export const pool=x=>Math.exp(-(((x-96)/13)**2)),rapid=x=>Math.exp(-(((x-57)/8.5)**2)),wide=x=>1+.55*pool(x)-.10*rapid(x);
// jeti kayu: x, z darat, z hujung, tinggi lantai
export const JT=[22.5,96,-43].map(x=>({x,z0:riverZ(x)+11.6*wide(x),z1:riverZ(x)+(x>50?8.2:5.4),y:.66,w:.72}));
export const onJetty=(x,z)=>JT.find(j=>Math.abs(x-j.x)<j.w-.08&&z<j.z0+.25&&z>j.z1+.12);
export const ROCK=[];{const h=(i,k)=>{const s=Math.sin(i*91.7+k*47.3)*9583.1;return s-Math.floor(s)};for(let i=0;i<26;i++){const x=45.5+h(i,1)*23,o=(h(i,2)-.5)*17,r=.35+h(i,3)**2*1.15;ROCK.push({x,z:riverZ(x)+o,r,y:(Math.abs(o)>7?.12:-.18)-.1*h(i,4)})}}
const gs=(x,z,cx,cz,a,b)=>Math.exp(-((x-cx)**2/a+(z-cz)**2/b));
export const BR={x:31,z0:-4.2,z1:-29.4}; // jambatan gantung
export const ZONE=[{id:'tebing',n:$L('Tebing Ara'),x:0,z:3,r:8},{id:'bukit',n:$L('Bukit Pandang'),x:-17,z:3,r:6},{id:'beting',n:$L('Beting Biawak'),x:-37,z:-9,r:9},{id:'jambatan',n:$L('Jambatan Gantung'),x:31,z:-17,r:8},{id:'lopak',n:$L('Lopak Rama-rama'),x:8,z:-40,r:7.5},{id:'tapang',n:$L('Pokok Tapang'),x:-15,z:-46,r:7.5},{id:'rimba',n:$L('Rimba Dalam'),x:-1,z:30,r:7},{id:'buaya',n:$L('Lubuk Buaya'),x:40,z:-39,r:6.5},{id:'tedung',n:$L('Laluan Tedung'),x:17.5,z:10,r:5.5},{id:'orang',n:$L('Dahan Orang Utan'),x:12,z:20,r:5.5},{id:'seberang',n:$L('Tebing Seberang'),x:-27,z:-35.5,r:7},{id:'jeti',n:$L('Jeti Lama'),x:22.5,z:-4,r:5},{id:'jeram',n:$L('Jeram Hulu'),x:57,z:-32,r:7},{id:'lubuk',n:$L('Lubuk Tapah'),x:96,z:-38,r:8},{id:'engkabang',n:$L('Pokok Engkabang'),x:120,z:riverZ(120)+11.5,r:7}];
const B=(x,o)=>[x,riverZ(x)+o*wide(x)];
// ---- rumah: rangka setempat u kanan, v ke dalam rumah. Muka rumah (-v) menghadap sungai, sepadan dengan bilik di rumah.js
export const RM={x:-44.2,z:-1.2,yw:-.42,F:1.7,y0:.95};RM.y=RM.y0+RM.F;const cR=Math.cos(RM.yw),sR=Math.sin(RM.yw);
export const keL=(x,z)=>{const a=x-RM.x,b=z-RM.z;return[a*cR-b*sR,a*sR+b*cR]},keD=(u,v)=>[RM.x+u*cR+v*sR,RM.z-u*sR+v*cR];
// kolam di kiri halaman: +z kolam menghadap rumah, sama macam kamera di halaman.js
export const PK={u:-10.4,v:-4.2,yw:Math.atan2(cR,-sR)};{const[a,b]=keD(PK.u,PK.v);PK.x=a;PK.z=b}
export const TG={u:-2.17,v0:-2.2,n:8,t:.27,w:.46};TG.v1=TG.v0-(TG.n-1)*TG.t; // tangga: anak tangga, tapak, separuh lebar
export const rataR=(x,z)=>{if(x>-26||x<-74||z<-26||z>22)return 0;const[u,v]=keL(x,z);return Math.max(sm(1.5,1,Math.hypot(u/6.8,(v-3.4)/8.6)),sm(1.55,1,Math.hypot((u-PK.u)/6.2,(v-PK.v-.6)/8.2)))};
// 1 di serambi atau tangga, -1 di dalam jisim rumah, 0 di luar
export const ruangR=(x,z,p=0)=>{if(Math.abs(x-RM.x)>16||Math.abs(z-RM.z)>16)return 0;const[u,v]=keL(x,z),d=Math.abs(u-TG.u);if(d<TG.w-.10&&v>TG.v1-.42&&v<TG.v0+.3||Math.abs(u)<4.12&&v>TG.v0+.1&&v<-.12||d<.42&&v<.3&&v>-.3)return 1;return Math.abs(u)<4.45+p&&v>TG.v0-.22-p&&v<10.2+p||d<TG.w+.20+p&&v>TG.v1-.05-p&&v<0?-1:0};
export const arasR=(x,z)=>{if(Math.abs(x-RM.x)>16||Math.abs(z-RM.z)>16)return null;const[u,v]=keL(x,z);if(Math.abs(u)<4.3&&v<.4&&v>TG.v0-.02)return RM.y;if(Math.abs(u-TG.u)<TG.w+.05&&v<=TG.v0-.02&&v>TG.v1-.42)return Math.max(RM.y0,RM.y-(TG.v0+.10-v)/TG.t*RM.F/TG.n);return null};
export const TRAIL=[[[22,3.5],[22.5,-1.6]],[[31,-3],B(41,15),B(50,14.5),B(57,12.2),B(70,13),B(84,13),B(96,12.6),B(108,13),B(120,12.2)],[[12,6],[17.5,9]],[[3,18],[12,19.5]],[[1,7],[-8,8.5],[-17,4],[-27,2],[-36,-5]],[[1,7],[12,6],[22,3.5],[31,-3]],[[1,7],[3,18],[-1,30]],[[31,-30],[35,-37],[41,-40.5]],[[31,-30],[22,-35],[8,-40],[-4,-45],[-15,-41],[-27,-35.5]]];const TR0=TRAIL.length;{const k=keD(TG.u,TG.v1-.7);TRAIL.push([k,[-41.2,-6.9],[-36,-5]],[k,[-44.6,-12.5],[-43,-18.6]],[k,keD(-5.4,-4.3)])}
export const trailD=(x,z,K=TRAIL.length)=>{let m=99;for(const L of K<TRAIL.length?TRAIL.slice(0,K):TRAIL)for(let i=1;i<L.length;i++){const[a,b]=L[i-1],[c,d]=L[i],vx=c-a,vz=d-b,t=clamp(((x-a)*vx+(z-b)*vz)/(vx*vx+vz*vz));m=Math.min(m,Math.hypot(x-a-vx*t,z-b-vz*t))}return m};
export const height=(x,z)=>{const rz=riverZ(x),d=Math.abs(z-rz)/wide(x),far=z<rz;
  let h=-1.5-2.2*pool(x)*sm(9,3,d)+.55*rapid(x)*sm(9,2,d)+1.95*sm(6.5,11.5,d);h+=sm(9,16,d)*(noise(x*.16,z*.16)*.9+noise(x*.55,z*.55)*.22-.3);
  h+=6.4*gs(x,z,-18,4,95,80)+2.2*gs(x,z,24,6,60,60)+2.1*gs(x,z,1,9,70,48);
  const be=far?0:gs(x,z,-37,-9,75,60);if(be>.01)h=lerp(h,-1.5+1.62*sm(5.5,9.5,d)+.045*Math.max(0,d-9.5),sm(.12,.6,be));
  const b2=far?gs(x,z,40,-33.6,34,16):0;if(b2>.01)h=lerp(h,-1.5+1.62*sm(5.3,9.2,d)+.06*Math.max(0,d-9.2),sm(.1,.55,b2));
  const ba=gs(x,z,8,-40,26,26);if(ba>.01)h=lerp(h,.72+.05*noise(x*2,z*2),sm(.2,.75,ba));
  for(const z0 of[BR.z0+1.2,BR.z1-1.2])h=lerp(h,1.42,sm(.25,.8,gs(x,z,BR.x,z0,9,9)));
  if(far)h+=sm(24,80,d)*7; else h+=sm(30,64,d)*5;const r=far?0:rataR(x,z);if(r>0)h=lerp(h,RM.y0,r*sm(10.8,13.5,d));return h};
export const deckY=z=>{const t=clamp((z-BR.z1)/(BR.z0-BR.z1)),u=t*2-1;return 1.12+.42*u*u};
export const onBridge=(x,z)=>Math.abs(x-BR.x)<.62&&z<BR.z0+.3&&z>BR.z1-.3;
// tinggi tanah yang betul-betul dilukis (jejaring segi tiga), boleh beza beberapa sentimeter daripada height()
const GR={f:null};export const tanahY=(x,z)=>{const j=onJetty(x,z);if(j||onBridge(x,z)||!GR.f||arasR(x,z)!==null)return groundY(x,z);return GR.f(x,z)};
export const groundY=(x,z)=>{const j=onJetty(x,z);return j?Math.max(height(x,z),j.y):gY0(x,z)};
const gY0=(x,z)=>arasR(x,z)??(onBridge(x,z)?Math.max(height(x,z),deckY(z)):height(x,z));

// ---- cahaya & kabus dikongsi semua bahan
export const U={uT:{value:0},uSun:{value:new T.Vector3()},uSunC:{value:new T.Color()},uFogC:{value:new T.Color()},uFog:{value:new T.Vector4()},uMask:{value:0},uWet:{value:0},uClip:{value:0},uKt:{value:.4},uPa:{value:new T.Vector3()},uPb:{value:new T.Vector3()},uPr:{value:0}};
export const MIST=`uniform float uT,uMask,uWet,uClip;uniform vec3 uSun,uSunC,uFogC;uniform vec4 uFog;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1)),f.x),f.y),f.z);}
vec3 mist(vec3 c,vec3 wp,vec3 cam){vec3 r=wp-cam;float d=length(r);vec3 v=r/max(d,.001);
 float k=uFog.y,dy=r.y*k;float hI=exp(-max(cam.y,0.)*k)*(abs(dy)>.001?(1.-exp(-dy))/dy:1.);
 float wisp=.55+.9*n3(vec3(wp.x*.09+uT*.06,wp.y*.22-uT*.02,wp.z*.09));
 float a=1.-exp(-(uFog.x*hI*wisp+uFog.z)*max(d-9.,0.));
 float m=max(dot(v,uSun),0.);vec3 f=uFogC+uSunC*(.055*pow(m,3.)+.17*pow(m,12.));return mix(c,f,a);}`;
// uPa, uPb, uPr: ruang antara kamera dan benda yang dipamerkan. Tumbuhan di dalamnya memudar, tepinya berbintik supaya tiada garis bulat.
// uPr positif (ikan): batang dan kayu pun memudar. uPr negatif (Koko): daun sahaja, kayu dan pokok kekal utuh
export function patch(m,o={}){ // kabus + topeng skor + goyang angin + daun tembus cahaya
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;uniform float uT;'+(o.ground?'attribute vec4 aZ;varying vec4 vZ;':'')).replace('#include <project_vertex>',`
      vec4 wq=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      wq=instanceMatrix*wq;
      #endif
      wq=modelMatrix*wq;
      ${o.wind?`float wa=${o.wind.toFixed(3)}*smoothstep(0.,1.,length(position));wq.x+=wa*(sin(uT*1.1+wq.x*.35+wq.z*.2)+.35*sin(uT*3.1+wq.z*2.+wq.y));wq.y+=wa*.5*sin(uT*1.7+wq.x+wq.z*.7);`:''}
      ${o.ground?'vZ=aZ;':''}vWP=wq.xyz;vec4 mvPosition=viewMatrix*wq;gl_Position=projectionMatrix*mvPosition;`);
    let f=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;'+(o.ground?'varying vec4 vZ;':'')+MIST);
    if(o.leaf)f=f.replace('#include <lights_lambert_pars_fragment>',T.ShaderChunk.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',`
      float nl=dot(geometryNormal,directLight.direction);float dotNL=saturate(nl*.75+.25);reflectedLight.indirectDiffuse+=material.diffuseColor*vec3(.26,.30,.24);
      float back=pow(saturate(dot(-geometryViewDir,directLight.direction)),2.)*.9+.35;
      reflectedLight.directDiffuse+=directLight.color*material.diffuseColor*vec3(1.25,1.3,.35)*back*saturate(.55-nl*.45);
      vec3 hv=normalize(geometryViewDir+directLight.direction);reflectedLight.directDiffuse+=directLight.color*.035*pow(saturate(abs(dot(geometryNormal,hv))),24.)*(1.+uWet*2.);`));
    if(o.moss)f=f.replace('#include <color_fragment>','#include <color_fragment>\nfloat mo=smoothstep(.35,.7,n3(vWP*1.7))*smoothstep(3.5,0.,vWP.y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.085,.02),mo*.7);');
    if(o.ground)f=f.replace('#include <color_fragment>','#include <color_fragment>\nfloat mu=smoothstep(.75,.1,vWP.y+.35*n3(vWP*1.3));float mo=smoothstep(.55,.75,n3(vWP*.55));diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.6*n3(vWP*.3)),vec3(.05,.085,.02),mo*.55);float gr=n3(vWP*9.)*.5+n3(vWP*31.)*.5;diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.105,.125,.040),vec3(.125,.098,.055),smoothstep(.45,.75,n3(vWP*.8+4.)))*(.55+.75*gr),vZ.w*(.70+.25*n3(vWP*1.7)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.078,.048)*(.55+.8*gr),vZ.x*(.55+.35*n3(vWP*2.2)));float sa=vZ.y;vec3 sand=mix(vec3(.36,.255,.145),vec3(.165,.112,.062),smoothstep(.45,.08,vWP.y))*(.72+.5*gr);diffuseColor.rgb=mix(diffuseColor.rgb,sand,sa);float md=vZ.z*smoothstep(.2,.7,n3(vWP*.9)+vZ.z*.5);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.25,.175,.105),vec3(.12,.085,.055),smoothstep(.45,.7,n3(vWP*1.6)))*(.6+.6*gr),md);mu*=1.-sa*.9;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.042,.028),mu*.85);')
      .replace('#include <normal_fragment_maps>',T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;','mapN.xy *= normalScale*(1.-.88*max(max(sa,md),max(vZ.x*.55,vZ.w*.75)));'))
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.95-.35*uWet,.32,mu);roughnessFactor=mix(roughnessFactor,mix(.8,.24,smoothstep(.5,.72,n3(vWP*1.6))),md);roughnessFactor=mix(roughnessFactor,.28,sa*smoothstep(.3,.05,vWP.y));');
    if(o.leaf||o.moss)f=f.replace('#include <common>','#include <common>\nuniform vec3 uPa,uPb;uniform float uPr;').replace('void main() {','void main() {if('+(o.leaf?'uPr!=0.':'uPr>0.')+'){vec3 pa=uPb-uPa,pw=vWP-uPa;float pt=dot(pw,pa)/dot(pa,pa),pe=.04+.24*max(pt,0.),pd=.12+abs(uPr)*pt-length(pw-pa*pt);if(pt<'+(o.leaf?'(uPr>0.?.995:.90)':'.90')+'&&pd>0.&&pd/pe>fract(52.9829*fract(dot(floor(gl_FragCoord.xy),vec2(.06711,.00584)))))discard;}');
    f=f.replace('#include <tonemapping_fragment>',`if(uClip>.5&&vWP.y<-.03)discard;gl_FragColor.rgb=mist(gl_FragColor.rgb,vWP,cameraPosition);
      if(uMask>.5)gl_FragColor=vec4(${o.bird||'vec3(0.)'},1.);`);
    s.fragmentShader=f};
  m.customProgramCacheKey=()=>JSON.stringify(o);return m}

const V=(x,y,z)=>new T.Vector3(x,y,z);
export function merge(gs){ // gabung geometri (pos,normal,uv,color)
  let n=0,m=0;for(const g of gs){n+=g.attributes.position.count;m+=(g.index?g.index.count:g.attributes.position.count)}
  const P=new Float32Array(n*3),N=new Float32Array(n*3),UV=new Float32Array(n*2),C=new Float32Array(n*3).fill(1),I=new Uint32Array(m);let a=0,b=0;
  for(const g of gs){const c=g.attributes.position.count;P.set(g.attributes.position.array,a*3);N.set(g.attributes.normal.array,a*3);if(g.attributes.uv)UV.set(g.attributes.uv.array,a*2);if(g.attributes.color)C.set(g.attributes.color.array,a*3);
    const ix=g.index?g.index.array:null,k=ix?ix.length:c;for(let i=0;i<k;i++)I[b+i]=(ix?ix[i]:i)+a;a+=c;b+=k}
  const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(N,3));o.setAttribute('uv',new T.BufferAttribute(UV,2));o.setAttribute('color',new T.BufferAttribute(C,3));o.setIndex(new T.BufferAttribute(I,1));return o}
export function tube(pts,r,seg=10,ring=8,vs=.35,ang){ // batang/dahan meruncing
  const cv=new T.CatmullRomCurve3(pts),P=[],N=[],Q=[],I=[];let up=V(0,1,0);const L=cv.getLength();
  for(let i=0;i<=seg;i++){const t=i/seg,p=cv.getPoint(t),d=cv.getTangent(t);let x=V(0,0,0).crossVectors(d,Math.abs(d.y)>.8?V(1,0,0):up).normalize(),y=V(0,0,0).crossVectors(x,d).normalize();
    for(let j=0;j<=ring;j++){const a=j/ring*Math.PI*2,R=r(t)*(ang?ang(t,a):1),n=x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y,Math.sin(a));P.push(p.x+n.x*R,p.y+n.y*R,p.z+n.z*R);N.push(n.x,n.y,n.z);Q.push(j/ring*Math.max(1,Math.round(r(.3)*5)),t*L*vs)}}
  for(let i=0;i<seg;i++)for(let j=0;j<ring;j++){const a=i*(ring+1)+j,b=a+ring+1;I.push(a,b,a+1,b,b+1,a+1)}
  if(ring>=9&&!ang)for(const e of[0,seg]){const p=cv.getPoint(e/seg),d=cv.getTangent(e/seg).multiplyScalar(e?1:-1),n=P.length/3,o=e*(ring+1);P.push(p.x+d.x*r(e/seg)*.25,p.y+d.y*r(e/seg)*.25,p.z+d.z*r(e/seg)*.25);N.push(d.x,d.y,d.z);Q.push(.5,e/seg*L*vs+.1);for(let j=0;j<ring;j++)e?I.push(o+j,n,o+j+1):I.push(o+j,o+j+1,n)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(Q,2));g.setIndex(I);if(ang)g.computeVertexNormals();return g}

// kawasan yang dikosongkan: halaman, laluan ke pangkalan, dan bukaan supaya sungai nampak dari serambi. k=1 untuk pokok renek di lantai
export const buangR=(x,z,k=0)=>{if(x>-26||x<-76||z<-30||z>22)return 0;const[u,v]=keL(x,z);if(rataR(x,z)>(k?.80:.18))return 1;if(Math.abs(x+43)<(k?1.3:3)&&z>-27&&z<-9)return 1;if(trailD(x,z)<(k?.9:1.5))return 1;return!k&&v<-3&&v>-30&&Math.abs(u+1.2)<4.6+Math.max(0,-v-6)*.16?1:0};
const bawahR=(x,z)=>{if(Math.abs(x-RM.x)>16||Math.abs(z-RM.z)>16)return 0;const[u,v]=keL(x,z);return .8*sm(5.0,4.0,Math.abs(u))*sm(-2.6,-1.6,v)*sm(10.4,9.4,v)};
const rumahR=(x,y,z)=>{if(Math.abs(x-RM.x)>18||Math.abs(z-RM.z)>18||y>13)return false;const[u,v]=keL(x,z);return Math.abs(u)<6.6&&v>-5&&v<12.4||Math.hypot(u-PK.u,v-PK.v)<5.4&&y<7};
export function buildWorld(scene,tex,q){
  let Rk=rng(41);const R=()=>Rk(),lain=(s,f)=>{const a=Rk;Rk=rng(s);f();Rk=a},rr=(a,b)=>a+(b-a)*R(),trunks=[],perches=[],kf=[],mk=[],ok=[],vine=[],frog=[],bush=[],logs=[];
  const bark=patch(new T.MeshStandardMaterial({map:tex.kulit,normalMap:tex.kulit_n,normalScale:new T.Vector2(1.3,1.3),roughness:.9,color:0xd8d0c2}),{moss:1});
  const leafM=(t,a,w)=>patch(new T.MeshLambertMaterial({map:t,alphaMap:a,alphaTest:.42,side:T.DoubleSide,color:0xffffff}),{leaf:1,wind:w});
  const daun=leafM(tex.daun,tex.daun_a,.035),pakis=leafM(tex.pakis,tex.pakis_a,.04);
  // --- tanah
  const GW=q.lo?240:336,GH=q.lo?150:214,G=new T.PlaneGeometry(240,150,GW,GH);G.rotateX(-Math.PI/2);G.translate(25,0,-18);const p=G.attributes.position;
  for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i)));G.computeVertexNormals();{const Z=new Float32Array(p.count*4);for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),f=z<riverZ(x);Z[i*4]=Math.max(1-sm(.5,1.35,trailD(x,z)),bawahR(x,z));const rR=f?0:rataR(x,z);Z[i*4+3]=sm(.45,.95,rR);Z[i*4+1]=f?sm(.14,.5,gs(x,z,40,-33.6,34,16))*.85:sm(.18,.5,gs(x,z,-37,-9,75,60))*(1-.8*sm(.1,.8,rR));Z[i*4+2]=sm(.22,.6,gs(x,z,8,-40,26,26))}G.setAttribute('aZ',new T.BufferAttribute(Z,4))}const uv=G.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/2.6,p.getZ(i)/2.6);
  GR.f=(x,z)=>{const u=(x+95)/240*GW,v=(z+93)/150*GH,i=clamp(Math.floor(u),0,GW-1),j=clamp(Math.floor(v),0,GH-1),a=u-i,b=v-j,Y=(i,j)=>p.getY(j*(GW+1)+i),d=Y(i+1,j),e=Y(i,j+1);if(a+b<1){const o=Y(i,j);return o+(d-o)*a+(e-o)*b}const c=Y(i+1,j+1);return c+(e-c)*(1-a)+(d-c)*(1-b)};
  // korek jejaring tanah (kolam di halaman): f(x,z) memberi beza tinggi
  const lubang=f=>{for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);if(Math.hypot(x-PK.x,z-PK.z)<7)p.setY(i,height(x,z)+(f?f(x,z):0))}p.needsUpdate=true};
  const gmat=patch(new T.MeshStandardMaterial({map:tex.tanah,normalMap:tex.tanah_n,roughness:.95,normalScale:new T.Vector2(1.2,1.2)}),{ground:1});
  {const NX=6,NZ=3,I=G.index.array;for(let a=0;a<NX;a++)for(let b=0;b<NZ;b++){const x0=Math.round(a*GW/NX),x1=Math.round((a+1)*GW/NX),y0=Math.round(b*GH/NZ),y1=Math.round((b+1)*GH/NZ),L=[];for(let y=y0;y<y1;y++)for(let i=(y*GW+x0)*6;i<(y*GW+x1)*6;i++)L.push(I[i]);const g=new T.BufferGeometry();for(const k in G.attributes)g.setAttribute(k,G.attributes[k]);g.setIndex(L);const w=240/NX,h=150/NZ,cx=-95+w*(a+.5),cz=-93+h*(b+.5);g.boundingSphere=new T.Sphere(V(cx,3,cz),Math.hypot(w,h)/2+9);const gm=new T.Mesh(g,gmat);gm.receiveShadow=true;scene.add(gm)}}
  // --- pokok bertenggek (dibuat dengan tangan supaya angle jadi)
  const wood=[],sprays=[]; // spray: pos, arah, saiz, jenis, normal pusat
  const addSpray=(x,y,z,s,k,cx,cy,cz)=>sprays.push([x,y,z,s,k,cx,cy,cz]);
  const trunk=(x,z,r,h,lx=0,lz=0,butt=1)=>{const y=height(x,z)-.4,k=3+Math.floor(R()*3),ph=R()*6;trunks.push({x,z,r:r*1.15,h,lx,lz});
    const pt=[];for(let i=0;i<=4;i++){const t=i/4;pt.push(V(x+lx*t*t+(i?rr(-.12,.12):0),y+h*t,z+lz*t*t+(i?rr(-.12,.12):0)))}
    wood.push(tube(pt,t=>r*(1-.55*t)*(1+.35*Math.exp(-t*h*1.2)),22,18,.32,(t,a)=>1+butt*1.5*Math.exp(-t*h*.9)*Math.pow(Math.abs(Math.cos((a+ph)*k/2)),5)+.05*Math.sin(a*3+t*9)));return pt};
  const perch=(o)=>{ // o: x,y,z titik; az arah dahan; host jarak; r
    const d=V(Math.cos(o.az),0,Math.sin(o.az)),hx=o.x-d.x*o.host,hz=o.z-d.z*o.host,H=o.h||22;
    if(!o.share)trunk(hx,hz,o.tr||.38,H,0,0,o.butt??1);
    const P=[V(hx,o.y+(o.rise??-.9),hz),V(o.x-d.x*o.host*.5,o.y+(o.rise??-.9)*.3+.05,o.z-d.z*o.host*.5),V(o.x-d.x*.6,o.y-.035,o.z-d.z*.6),V(o.x+d.x*.6,o.y-.04,o.z+d.z*.6),V(o.x+d.x*1.9,o.y+.12,o.z+d.z*1.9),V(o.x+d.x*3.1,o.y+.6,o.z+d.z*3.1)];
    wood.push(tube(P,t=>lerp(o.r*1.75,o.r*.35,Math.pow(t,.8)),26,9,.9));
    const n=o.n||16;for(let i=0;i<n;i++){const t=.75+.25*R(),c=new T.CatmullRomCurve3(P).getPoint(t);const a=c.clone().add(V(rr(-1,1),rr(-.3,1),rr(-1,1)));if(a.distanceTo(V(o.x,o.y+.4,o.z))>1.7)addSpray(a.x,a.y,a.z,rr(.7,1.15),2,c.x,c.y-.5,c.z)}
    for(let i=0;i<3;i++){const t=rr(.12,.3),c=new T.CatmullRomCurve3(P).getPoint(t);if(c.distanceTo(V(o.x,o.y,o.z))>1.8)addSpray(c.x+rr(-.5,.5),c.y+rr(.3,.9),c.z+rr(-.5,.5),rr(.7,1),2,c.x,c.y,c.z)}
    perches.push({p:V(o.x,o.y+o.r*(o.kind==='mk'||o.kind==='ok'?.20:.72),o.z),dir:d,kind:o.kind,name:o.name,w:o.w||1})};
  perch({x:-3.5,y:5.6,z:-8.6,az:-2.75,host:4.2,r:.075,tr:.75,h:27,butt:1.5,kind:'ara',name:'pokok ara di tebing',n:26});
  perch({x:-13.5,y:7.4,z:-5.4,az:1.05,host:3.6,r:.07,tr:.42,kind:'ara',name:'dahan depan bukit',n:20});
  perch({x:9.5,y:6.4,z:-9.2,az:-2.3,host:3.4,r:.06,kind:'dahan',name:'dahan condong'});
  perch({x:3,y:7.8,z:-28.5,az:.35,host:3.8,r:.07,kind:'dahan',name:'seberang sungai'});
  perch({x:-20,y:9.5,z:-29,az:.8,host:4,r:.07,kind:'ara',name:'ara seberang'});
  perch({x:19,y:8.5,z:-27.5,az:2.4,host:3.8,r:.06,kind:'dahan',name:'pokok tinggi'});
  perch({x:17.5,y:4.9,z:-3.5,az:-2.7,host:3.2,r:.055,kind:'dahan',name:'dahan rendah'});
  perch({x:-25,y:9.8,z:-7.8,az:-.5,host:3.4,r:.065,kind:'dahan',name:'belakang bukit'});
  // dahan bekantan di tebing seberang, jarak dalam lompatan
  {const keep=perches.splice(0);const P=(x,y,z,az,name)=>perch({x,y,z,az,host:2.7,r:.062,tr:.3,h:19,butt:.5,kind:'mk',name,n:13,rise:-.35});
   P(-23.6,3.7,-32.6,2.5,'dahan bekantan');P(-28.3,4.4,-31.0,1.9,'dahan tinggi');P(-33.0,3.4,-34.2,.9,'dahan rendah');P(-28.6,5.0,-40.2,-1.2,'puncak');P(-21.6,4.7,-38.0,-2.3,'dahan dalam');mk.push(...perches.splice(0));
   const O=(x,y,z,az,name)=>perch({x,y,z,az,host:2.8,r:.085,tr:.36,h:21,butt:.8,kind:'ok',name,n:12,rise:-.3});O(9.6,3.7,24.6,2.9,'dahan orang utan');O(14.6,4.2,25.0,.4,'dahan buah');O(18.6,3.8,28.2,-.5,'dahan hujung');O(12.2,4.7,29.4,2.3,'dahan dalam');ok.push(...perches.splice(0));
   for(let i=0;i<ok.length;i++){const a=ok[i].p,b=ok[(i+1)%ok.length].p,d=b.clone().sub(a).normalize(),up=1.36,A=a.clone().add(V(0,up,0)),B=b.clone().add(V(0,up,0)),m=A.clone().lerp(B,.5).add(V(0,-.22,0)),c=new T.CatmullRomCurve3([A.clone().addScaledVector(d,-2.6).add(V(0,1.1,0)),A,m,B,B.clone().addScaledVector(d,2.6).add(V(0,1.1,0))]);wood.push(tube(c.points,()=>.026,40,7,2));vine.push({a:A,b:B,m})}
   perches.push(...keep)}
  // kayu mati di tengah sungai
  {const x=6,z=riverZ(6)+3.2;const P=[V(x-5.5,-1,z+2.2),V(x-2.5,.5,z+1),V(x,1.55,z),V(x+1.6,2.15,z-.7),V(x+3,3.1,z-1.1)];wood.push(tube(P,t=>lerp(.24,.05,t),26,10,.7));wood.push(tube([V(x-1.8,.8,z+.7),V(x-1.7,1.6,z+1.3),V(x-1.1,2.5,z+1.7)],t=>lerp(.09,.02,t),8,6,1));
   perches.push({p:V(x,1.55+.125,z),dir:V(1.6,.35,-.7).normalize(),kind:'tunggul',name:'kayu reput tengah sungai',w:.8})}
  kfPerches();
  return {R,rr,trunks,perches,kf,mk,ok,vine,frog,wood,sprays,addSpray,trunk,bark,daun,pakis,finish,gmat,lubang};

  function finish(paths){for(const[a,b]of[[V(-17,8.2,2.5),V(-3.5,6,-8.6)],[V(-17,8.2,2.5),V(-13.5,7.7,-5.4)],[V(-17,8.2,2.5),V(6,2,-14)],[V(1.2,4,7.2),V(-3.5,6,-8.6)],[V(1.2,4,7.2),V(6,2,-14)],[V(1.2,4,7.2),V(9.5,6.6,-9.2)],[V(-27,2.6,-35.5),V(-28.3,4.8,-31.0)],[V(-27,2.6,-35.5),V(-23.6,4.1,-32.6)],[V(-27,2.6,-35.5),V(-33,3.8,-34.2)],[V(-18,2.6,-42),V(-23.6,4.1,-32.6)],[V(-33,2,-10),V(-28.3,4.8,-31.0)],[V(12,2.6,19),V(9.6,4.2,24.6)],[V(12,2.6,19),V(14.6,4.8,25)],[V(12,2.6,19),V(18.6,4.4,28.2)],[V(12,2.6,19),V(12.2,5.2,29.4)],[V(9.6,4.6,24.6),V(14.6,5,25)],[V(14.6,5,25),V(18.6,4.6,28.2)],[V(18.6,4.6,28.2),V(12.2,5.4,29.4)],[V(12.2,5.4,29.4),V(9.6,4.6,24.6)],[V(1.2,6,36.2),V(-1,2.4,33)],[V(-1,2.2,29),V(1.2,5.5,36)]])for(let i=0;i<=14;i++)paths.push(a.clone().lerp(b,i/14)); // paths: titik laluan terbang yang mesti kosong
    const clear=(x,y,z,r)=>{for(const c of paths)if((c.x-x)**2+(c.y-y)**2+(c.z-z)**2<r*r)return false;return true};
    const clearT=(x,z,r)=>{for(const c of paths)if((c.x-x)**2+(c.z-z)**2<r*r)return false;return true};
    const okT=(x,z,g)=>trunks.every(t=>Math.hypot(t.x-x,t.z-z)>g);
    const open=(x,z,k=0)=>trailD(x,z,TR0)<1.5+k||Math.hypot(x-8,z+40)<6.2+k||Math.hypot(x+37,z+9)<9+k||Math.hypot(x-31,z+3)<3+k||Math.hypot(x-31,z+31)<3+k||Math.hypot(x+15,z+46)<3.4+k||Math.hypot((x-40)/1.5,z+34.5)<4.6+k||Math.hypot(x-41,z+40.5)<2.6+k||Math.hypot(x-17.8,z-10.6)<4.2+k||Math.hypot(x+31.5,z-.4)<4.2+k||Math.hypot(x-1,z-35)<2.4+k||Math.abs(z-30.2)<1.8+k&&Math.abs(x)<6.5||Math.hypot(x-12,z-20.5)<2.6+k||JT.slice(0,2).some(j=>Math.abs(x-j.x)<2.6+k&&z<j.z0+3.4+k&&z>j.z1-2)||Math.hypot(x-57,z-riverZ(57)-11.6)<3+k||Math.hypot(x-120,z-riverZ(120)-11.6)<3.2+k,vsight=(x,z)=>(x>-9&&x<9&&z>-10&&z<9)||open(x,z); // ruang lapang permulaan
    let c=0,tr=0;const want=q.lo?92:136;
    while(c<want&&tr++<6000){const x=rr(-62,62),far=R()<.56,z=far?riverZ(x)-rr(11.5,48):rr(riverZ(x)+11,38),near=!far;if(open(x,z,.4))continue;if(near&&(height(x,z)<.35||vsight(x,z)||Math.hypot(x+17,z-3)<9.5))continue;if(!okT(x,z,near?4.4:2.7)||!clearT(x,z,1.7))continue;
      const r=rr(.14,.42)*(R()<.12?1.7:1),h=rr(17,29);trunk(x,z,r,h,rr(-1.4,1.4),rr(-1.4,1.4),r>.4?1.3:.35);c++;
      const y0=height(x,z),n=q.lo?20:30,cr=rr(2.6,4.6),cy=y0+h*rr(.72,.95); // silara atas
      for(let i=0;i<n;i++){const a=R()*6.28,e=Math.acos(rr(-.4,1)),k=cr*Math.cbrt(R()),X=x+Math.cos(a)*Math.sin(e)*k*1.25,Y=cy+Math.cos(e)*k*.8,Z=z+Math.sin(a)*Math.sin(e)*k*1.25;if(clear(X,Y,Z,1.9))addSpray(X,Y,Z,rr(1.6,2.7),R()<.5?0:2,x,cy-1.5,z)}
      if(far||R()<.4){const m=far?(q.lo?9:15):5;for(let i=0;i<m;i++){const a=R()*6.28,k=rr(.5,2.6),X=x+Math.cos(a)*k,Y=y0+rr(1,h*.6),Z=z+Math.sin(a)*k;if(clear(X,Y,Z,2))addSpray(X,Y,Z,rr(1.0,1.8),Math.floor(R()*3),x,Y-1,z)}}}
    // dinding hutan jauh: ringkas tapi rapat, tenggelam dalam kabus
    for(let i=0;i<(q.lo?190:310);i++){const back=R()<.3,x=rr(-85,85),z=Math.abs(x)>25&&R()<.55?riverZ(x)+rr(10.5,78):back?rr(24,56):riverZ(x)-rr(Math.abs(x)>28?10.5:22,58),y0=height(x,z),h=rr(14,27),r=rr(.12,.34);if(!clearT(x,z,2)||open(x,z,.3)||!okT(x,z,1.3))continue;trunks.push({x,z,r:r*1.1,h});wood.push(tube([V(x,y0-.3,z),V(x+rr(-.4,.4),y0+h*.5,z),V(x+rr(-1,1),y0+h,z)],t=>r*(1-.5*t),5,7));
      const n=q.lo?11:16;for(let k=0;k<n;k++){const a=R()*6.28,Y=y0+(k<n*.55?rr(.5,9):rr(9,h+2)),d=rr(.4,3.2);addSpray(x+Math.cos(a)*d,Y,z+Math.sin(a)*d,rr(2.2,4),Math.floor(R()*3),x,Y-1,z)}}
    // renek & anak pokok
    for(let i=0;i<(q.lo?300:560);i++){const far=R()<.6,x=rr(-55,55),z=far?riverZ(x)-rr(9.6,44):rr(riverZ(x)+10,40),y=height(x,z);if(y<.3||vsight(x,z))continue;const h=rr(.8,far?6:3.4);if(!far&&Math.hypot(x+17,z-3)<8)continue;
      if(h>1)bush.push({x,y:y+h*.64,z,a:.3+h*.19,b:h*.44});
      if(h>1.6){wood.push(tube([V(x,y-.1,z),V(x+rr(-.2,.2),y+h*.5,z+rr(-.2,.2)),V(x+rr(-.4,.4),y+h,z+rr(-.4,.4))],t=>lerp(.03,.008,t)*(1+h*.12),4,5,1))}
      for(let k=0;k<4+h*1.6;k++){const a=R()*6.28,d=rr(.1,.35+h*.16),X=x+Math.cos(a)*d,Y=y+h*rr(.3,1),Z=z+Math.sin(a)*d;if(clear(X,Y,Z,1.7))addSpray(X,Y,Z,rr(.55,1.15),R()<.6?1:0,x,Y-.6,z)}}
    hulu();
    // liana
    for(let i=0;i<26;i++){const a=trunks[Math.floor(R()*trunks.length)],b=trunks.filter(t=>t!==a&&Math.hypot(t.x-a.x,t.z-a.z)<9)[0];if(!b||Math.hypot((a.x+b.x)/2+16,(a.z+b.z)/2-1)<11)continue;const ya=rr(6,13),yb=rr(5,13),m=V((a.x+b.x)/2,Math.min(ya,yb)-rr(1,3.5),(a.z+b.z)/2);if(!clear(m.x,m.y,m.z,2.2)||!clear((a.x+m.x)/2,(ya+m.y)/2,(a.z+m.z)/2,2)||!clear((b.x+m.x)/2,(yb+m.y)/2,(b.z+m.z)/2,2))continue;
      wood.push(tube([V(a.x,ya,a.z),m,V(b.x,yb,b.z)],()=>.022+.012*Math.sin(i),16,5,2))}
    // kayu tumbang tempat berselindung
    wood.push(tube([V(-7.4,height(-7.4,-4)+.22,-4),V(-4.5,height(-4.5,-3.2)+.3,-3.2),V(-1.6,height(-1.6,-3.6)+.2,-3.6)],t=>lerp(.36,.25,t),16,14,.5));
    for(let i=0;i<=6;i++)logs.push({x:-7.4+5.8*i/6,z:-4+.8*Math.sin(i/6*Math.PI),r:.34,top:.62});
    extras();
    // hutan di sebelah barat, sekeliling rumah: guna rawak sendiri supaya susunan asal tak berganjak
    const nS=sprays.length;lain(905,()=>{const kosong=(x,z,k)=>{for(let a=0;a<6.3;a+=.8)if(buangR(x+Math.cos(a)*k,z+Math.sin(a)*k))return false;return!buangR(x,z)},near=(x,z)=>z>riverZ(x)+11.5;
      let c=0,tr=0;while(c<(q.lo?13:20)&&tr++<900){const x=rr(-76,-31),z=rr(-34,30);if(!near(x,z)||!kosong(x,z,1.6)||!okT(x,z,3.6)||Math.hypot(x+17,z-3)<13||trailD(x,z)<2||Math.hypot(x+37,z+9)<9.5)continue;const r=rr(.15,.38),h=rr(17,27);trunk(x,z,r,h,rr(-1.2,1.2),rr(-1.2,1.2),r>.32?1.2:.35);c++;const y0=height(x,z),n=q.lo?18:26,cr=rr(2.6,4.2),cy=y0+h*rr(.74,.95);for(let i=0;i<n;i++){const a=R()*6.28,e=Math.acos(rr(-.4,1)),k=cr*Math.cbrt(R());addSpray(x+Math.cos(a)*Math.sin(e)*k*1.25,cy+Math.cos(e)*k*.8,z+Math.sin(a)*Math.sin(e)*k*1.25,rr(1.6,2.6),R()<.5?0:2,x,cy-1.5,z)}}
      for(let i=0,j=0;i<(q.lo?48:90)&&j++<900;){const x=rr(-76,-31),z=rr(-34,28),y=height(x,z);if(!near(x,z)||y<.35||buangR(x,z)||trailD(x,z)<1.6||Math.hypot(x+17,z-3)<10||Math.hypot(x+37,z+9)<9)continue;i++;const h=rr(.8,3.4);if(h>1)bush.push({x,y:y+h*.64,z,a:.3+h*.19,b:h*.44});if(h>1.6)wood.push(tube([V(x,y-.1,z),V(x+rr(-.2,.2),y+h*.5,z+rr(-.2,.2)),V(x+rr(-.4,.4),y+h,z+rr(-.4,.4))],t=>lerp(.03,.008,t)*(1+h*.12),4,5,1));for(let k=0;k<4+h*1.6;k++){const a=R()*6.28,d=rr(.1,.35+h*.16),Y=y+h*rr(.3,1);addSpray(x+Math.cos(a)*d,Y,z+Math.sin(a)*d,rr(.55,1.15),R()<.6?1:0,x,Y-.6,z)}}});
    // tapak rumah dikosongkan selepas semua ditanam, jadi hutan asal tak berganjak
    {const lk=(x,z)=>buangR(x,z)>0;for(const L of[trunks,bush])for(let i=L.length;i--;)if(lk(L[i].x,L[i].z))L.splice(i,1);
      for(let i=wood.length;i--;){const a=wood[i].attributes.position,n=a.count-1;if(lk(a.getX(0),a.getZ(0))||lk(a.getX(n),a.getZ(n)))wood.splice(i,1)}}
    jeti3();
    const lodW=[];{const B=new Map();for(const g of wood){const p=g.attributes.position,k=Math.floor(p.getX(0)/26)+','+Math.floor(p.getZ(0)/26);(B.get(k)||B.set(k,[]).get(k)).push(g)}for(const L of B.values()){const W=new T.Mesh(merge(L),bark);W.castShadow=W.receiveShadow=true;scene.add(W);W.geometry.computeBoundingSphere();const c=W.geometry.boundingSphere.center;lodW.push({m:W,x:c.x,z:c.z,d:q.lo?98:104})}}
    const veg=[];const lod=lodW,place=(g,mat,L,put,far,rj)=>{const B=new Map();for(const a of L){const k=Math.floor(a[0]/(far?15:26))+','+Math.floor(a[2]/(far?15:26));(B.get(k)||B.set(k,[]).get(k)).push(a)}for(const l of B.values()){const nk=l.map(a=>a.length>5?buangR(a[5],a[7])>0||rumahR(a[0],a[1],a[2]):buangR(a[0],a[2],1)>0),n_=nk.filter(b=>!b).length,m=new T.InstancedMesh(g,mat,Math.max(1,n_));let i=0;l.forEach((a,ix)=>{if(nk[ix]){put(m,a,Math.min(i,n_));return}const s=put(m,a,i),k=s*(rj?.52:.62);if(a[1]-k<9)veg.push({m,i,x:a[0],y:a[1]+s*(rj?.42:.30),z:a[2],r:k,s,b:!!rj});i++});m.count=n_;if(!n_)return;m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();scene.add(m);const hx=m.boundingSphere.center.x;if(!far)lod.push({m,x:hx,z:m.boundingSphere.center.z,d:q.lo?98:104});if(far)lod.push({m,x:m.boundingSphere.center.x,z:m.boundingSphere.center.z,d:far})}};
    // geometri dahan-daun: 3 kad bersilang, sedikit melengkung
    const card=(u0,v0,w,h,us,vs)=>{const g=new T.PlaneGeometry(1,1,2,2);g.translate(0,.42,0);const P=g.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,-.28*(P.getX(i)**2+.5*(P.getY(i)-.3)**2));const Q=g.attributes.uv;for(let i=0;i<Q.count;i++)Q.setXY(i,u0+Q.getX(i)*us,v0+Q.getY(i)*vs);return g};
    const by=[[],[],[]],by2=[[],[],[]],susul=[];sprays.forEach((s,i)=>(i<nS?by:by2)[s[4]].push(s));const M=new T.Matrix4(),Qt=new T.Quaternion(),E=new T.Euler(),S=V(0,0,0),Cc=new T.Color();
    by.forEach((L,k)=>{const gs=[];for(let i=0;i<3;i++){const g=card((k%2)*.5,k<2?.5:0,1,1,.5,.5);g.rotateX(i?.75:.1);g.rotateY(i*2.1);gs.push(g)}const g=merge(gs);g.deleteAttribute('color');
      // normal "bebola" supaya rimbunan nampak berisi
      const P=g.attributes.position,Nn=g.attributes.normal;for(let i=0;i<P.count;i++){S.set(P.getX(i)*1.1,P.getY(i)-.05,P.getZ(i)*1.1).normalize();Nn.setXYZ(i,lerp(Nn.getX(i),S.x,.6),lerp(Nn.getY(i),S.y,.6),lerp(Nn.getZ(i),S.z,.6))}
      const dj=L=>place(g,daun,L,(m,s,i)=>{const dx=s[0]-s[5],dy=s[1]-s[6],dz=s[2]-s[7];E.set(rr(-.5,.5)+clamp(dz*.25,-.8,.8),R()*6.28,rr(-.5,.5)-clamp(dx*.25,-.8,.8));Qt.setFromEuler(E);M.compose(S.set(s[0],s[1],s[2]),Qt,V(s[3],s[3],s[3]));m.setMatrixAt(i,M);const v=rr(.62,1.15);m.setColorAt(i,Cc.setRGB(v*rr(.85,1.2),v,v*rr(.7,1)));return s[3]});dj(L);susul.push(()=>dj(by2[k]))});
    // pakis, palma, halia di lantai
    const plant=(mat,cell,n,cnt,size,rad,pos,tilt)=>{const gs=[];for(let i=0;i<n;i++){const g=new T.PlaneGeometry(cell[4],1,2,7);g.translate(0,.5,0);const P=g.attributes.position;for(let j=0;j<P.count;j++){const t=P.getY(j),b=tilt*t;P.setXYZ(j,P.getX(j),Math.sin(1.25-b)*t*.95-.04*P.getX(j)**2,Math.cos(1.25-b)*t+Math.abs(P.getX(j))*-.12)}const Q=g.attributes.uv;for(let j=0;j<Q.count;j++)Q.setXY(j,cell[0]+Q.getX(j)*cell[2],cell[1]+Q.getY(j)*cell[3]);g.rotateY(i/n*6.283+.3*Math.sin(i*5));{const I=g.index.array;for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}g.computeVertexNormals()}gs.push(g)}
      const g=merge(gs);g.deleteAttribute('color');const Nn=g.attributes.normal;
      const L=[];let k=0;while(L.length<cnt&&k++<cnt*12){const a=pos();if(a)L.push(a)}place(g,mat,L,(m,a,i)=>{E.set(rr(-.12,.12),R()*6.28,rr(-.12,.12));Qt.setFromEuler(E);const s=rr(size[0],size[1])*(a[3]||1);M.compose(S.set(a[0],a[1],a[2]),Qt,V(s,s,s));m.setMatrixAt(i,M);const v=rr(.6,1.15);m.setColorAt(i,Cc.setRGB(v,v,v*.9));return s},size[1]>1.5?62:38,1)};
    const floor=(lo,hi,o)=>()=>{const x=rr(-52,132),far=R()<.45,z=far?riverZ(x)-rr(9.3,x>50?26:42):rr(riverZ(x)+8.5,x>50?riverZ(x)+30:38),y=height(x,z);if(y<lo||y>hi||open(x,z,o?.6:-.5))return;if(!o&&!far&&z<-3&&x>-5&&x<8&&R()<.6)return;if(o&&!far&&(vsight(x,z)||Math.hypot(x+17,z-3)<8))return;if(!o&&Math.hypot(x+1,z-1)<2.4)return;return[x,y-.03,z]};
    plant(pakis,[0,0,.5,1,.46],8,q.lo?760:1500,[.45,1.15],1,floor(.22,9,0),1.15);
    plant(pakis,[.5,0,.5,1,.34],9,q.lo?74:134,[1.8,3.4],1,floor(.5,9,1),1.5);
    plant(daun,[.5,0,.5,.5,1],3,q.lo?660:1200,[.35,.8],1,floor(.2,6,0),.5);
    lain(906,()=>{for(const f of susul)f();const lt=(a,b,tb)=>()=>{const x=rr(-78,-26),z=rr(-36,30),y=height(x,z),r=rataR(x,z);if(z<riverZ(x)+8.6||y<a||y>b||r>.78||trailD(x,z)<1||Math.hypot(x+37,z+9)<8.5||r<.02&&R()<tb)return;return[x,y-.03,z]};
      plant(pakis,[0,0,.5,1,.46],8,q.lo?230:430,[.45,1.2],1,lt(.22,9,.45),1.15);plant(pakis,[.5,0,.5,1,.34],9,q.lo?16:28,[1.6,3.0],1,lt(.5,9,0),1.5);plant(daun,[.5,0,.5,.5,1],3,q.lo?230:420,[.35,.85],1,lt(.2,8,.4),.5)});
    return {trunks,perches,kf,mk,lod,bush,logs,veg}}

  function hulu(){const okT=(x,z,g)=>trunks.every(t=>Math.hypot(t.x-x,t.z-z)>g),lapang=(x,z,k=0)=>trailD(x,z,TR0)<1.5+k||JT.slice(0,2).some(j=>Math.abs(x-j.x)<2.6+k&&z<j.z0+3.4+k&&z>j.z1-2)||Math.hypot(x-57,z-riverZ(57)-11.6)<3+k||Math.hypot(x-120,z-riverZ(120)-11.6)<3.4+k;
    let c=0,tr=0;const want=q.lo?44:66;while(c<want&&tr++<3000){const x=rr(60,138),far=R()<.52,z=riverZ(x)+(far?-1:1)*rr(11.8,far?36:30)*wide(x);if(lapang(x,z,.5)||!okT(x,z,far?2.8:4))continue;const r=rr(.15,.44)*(R()<.12?1.6:1),h=rr(17,28);trunk(x,z,r,h,rr(-1.4,1.4),rr(-1.4,1.4),r>.4?1.3:.35);c++;const y0=height(x,z),n=q.lo?18:28,cr=rr(2.6,4.6),cy=y0+h*rr(.72,.95);for(let i=0;i<n;i++){const a=R()*6.28,e=Math.acos(rr(-.4,1)),k=cr*Math.cbrt(R());addSpray(x+Math.cos(a)*Math.sin(e)*k*1.25,cy+Math.cos(e)*k*.8,z+Math.sin(a)*Math.sin(e)*k*1.25,rr(1.6,2.7),R()<.5?0:2,x,cy-1.5,z)}
      const m=far?(q.lo?9:15):4;for(let i=0;i<m;i++){const a=R()*6.28,k=rr(.5,2.6),Y=y0+rr(1,h*.6);addSpray(x+Math.cos(a)*k,Y,z+Math.sin(a)*k,rr(1,1.8),Math.floor(R()*3),x,Y-1,z)}}
    for(let i=0;i<(q.lo?105:175);i++){const x=rr(84,146),far=R()<.45,z=riverZ(x)+(far?-rr(16,42):rr(13,56))*wide(x),y0=height(x,z),h=rr(14,27),r=rr(.12,.34);if(lapang(x,z,.5)||!okT(x,z,1.3))continue;trunks.push({x,z,r:r*1.1,h});wood.push(tube([V(x,y0-.3,z),V(x+rr(-.4,.4),y0+h*.5,z),V(x+rr(-1,1),y0+h,z)],t=>r*(1-.5*t),5,7));const n=q.lo?10:15;for(let k=0;k<n;k++){const a=R()*6.28,Y=y0+(k<n*.55?rr(.5,9):rr(9,h+2)),d=rr(.4,3.2);addSpray(x+Math.cos(a)*d,Y,z+Math.sin(a)*d,rr(2.2,4),Math.floor(R()*3),x,Y-1,z)}}
    for(let i=0;i<(q.lo?130:250);i++){const x=rr(55,136),far=R()<.6,z=riverZ(x)+(far?-rr(10,34):rr(12.5,28))*wide(x),y=height(x,z);if(y<.3||lapang(x,z))continue;const h=rr(.8,far?6:3.2);if(h>1)bush.push({x,y:y+h*.64,z,a:.3+h*.19,b:h*.44});if(h>1.6)wood.push(tube([V(x,y-.1,z),V(x+rr(-.2,.2),y+h*.5,z+rr(-.2,.2)),V(x+rr(-.4,.4),y+h,z+rr(-.4,.4))],t=>lerp(.03,.008,t)*(1+h*.12),4,5,1));for(let k=0;k<4+h*1.6;k++){const a=R()*6.28,d=rr(.1,.35+h*.16),Y=y+h*rr(.3,1);addSpray(x+Math.cos(a)*d,Y,z+Math.sin(a)*d,rr(.55,1.15),R()<.6?1:0,x,Y-.6,z)}}}

  var jeti3;function extras(){
    // pokok engkabang condong di atas air: buah gugur, empurau menunggu
    {const x=125.5,z=riverZ(125.5)+11.2,y=height(x,z);const P=[V(x,y-.4,z),V(x-.8,y+5,z-1.6),V(x-2.4,y+10,z-5),V(x-4,y+13.5,z-9)];wood.push(tube(P,t=>.62*(1-.68*t)*(1+.4*Math.exp(-t*12)),26,16,.35));trunks.push({x,z,r:.75,h:20});for(let i=0;i<64;i++){const t=rr(.45,1),c=new T.CatmullRomCurve3(P).getPoint(t),a=R()*6.28,k=rr(.6,4.2);addSpray(c.x+Math.cos(a)*k,c.y+rr(-.3,3),c.z+Math.sin(a)*k,rr(1.5,2.5),R()<.6?0:2,c.x,c.y-1.5,c.z)}for(let i=0;i<5;i++){const c=new T.CatmullRomCurve3(P).getPoint(.5+i*.11),a=i*1.9;wood.push(tube([c,c.clone().add(V(Math.cos(a)*2,1.1,Math.sin(a)*2)),c.clone().add(V(Math.cos(a)*4,1.6,Math.sin(a)*4))],t=>lerp(.15,.03,t),8,7,.7))}}
    // reba: kayu tenggelam, tempat ikan bawa lari tali
    for(const[x,o,l,a]of[[27.5,1.5,4.2,2.6],[77,3.2,5,.7],[89,-4.5,4.6,1.2],[104,5.5,4.4,2.5],[110,-3.5,3.8,.4]]){const z=riverZ(x)+o,d=V(Math.cos(a),0,Math.sin(a)),P=[V(x-d.x*l*.5,-.9,z-d.z*l*.5),V(x,.05,z),V(x+d.x*l*.32,.55,z+d.z*l*.32),V(x+d.x*l*.55,1.15,z+d.z*l*.55)];wood.push(tube(P,t=>lerp(.2,.04,t),18,9,.8));wood.push(tube([V(x+d.x*.4,.18,z+d.z*.4),V(x+d.x*.5-d.z*.6,.75,z+d.z*.5+d.x*.6),V(x+d.x*.9-d.z*.9,1.3,z+d.z*.9+d.x*.9)],t=>lerp(.07,.015,t),8,6,1))}
    // dua jeti: tiang belian, gelegar, papan
    const jetiK=(j,rr)=>{const L=j.z0-j.z1,box=(w,h,d,x,y,z,ry=0,rz=0)=>{const g=new T.BoxGeometry(w,h,d);g.rotateY(ry);g.rotateZ(rz);g.translate(x,y,z);const u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,u.getY(k)*.25+x*.7+z*.37,u.getX(k)*.7);wood.push(g)};
      for(let k=0;k<=Math.ceil(L/1.7);k++)for(const s of[-1,1]){const z=Math.max(j.z1+.12,j.z0-.3-k*1.7),x=j.x+s*(j.w-.06),b=height(x,z)-.4;wood.push(tube([V(x+rr(-.04,.04),b,z+rr(-.04,.04)),V(x,j.y+(k%2||z<j.z1+.2?.34:.02),z)],()=>.065,3,8,.9))}
      for(const s of[-1,1])box(.07,.1,L+.2,j.x+s*(j.w-.17),j.y-.09,(j.z0+j.z1)/2);const n=Math.floor(L/.19);for(let i=0;i<=n;i++){if(i===Math.floor(n*.42)&&j.x<50)continue;box(j.w*2+rr(-.09,.09),.034,.162,j.x+rr(-.04,.04),j.y-.018,j.z0-i*.19,rr(-.025,.025),rr(-.012,.012))}};jetiK(JT[0],rr);jetiK(JT[1],rr);jeti3=()=>{const Q=rng(977);jetiK(JT[2],(a,b)=>a+(b-a)*Q())};
    // batu jeram
    {const L=[];for(const b of ROCK){const g=new T.IcosahedronGeometry(b.r,4),P=g.attributes.position,s=b.x*3.7;for(let i=0;i<P.count;i++){const x=P.getX(i)/b.r,y=P.getY(i)/b.r,z=P.getZ(i)/b.r,k=.74+.34*noise(x*1.5+s+9,z*1.5+y*1.2+s+9)+.10*noise(x*4+s+20,y*4+z*3+20);P.setXYZ(i,x*k*b.r*1.25,y*k*b.r*.72,z*k*b.r)}g.rotateY(s);g.computeVertexNormals();g.translate(b.x,b.y,b.z);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,P.getX(i)*.4,P.getZ(i)*.4+P.getY(i)*.4);L.push(g);if(b.y>0)trunks.push({x:b.x,z:b.z,r:b.r*.8,h:b.r,log:1})}
      const m=new T.Mesh(merge(L),patch(new T.MeshStandardMaterial({color:0x5d5b54,normalMap:tex.kulit_n,normalScale:new T.Vector2(.6,.6),roughness:.62}),{moss:1,k:'batu'}));m.castShadow=m.receiveShadow=true;m.material.envMapIntensity=.5;scene.add(m)}
    // tapang: pokok gergasi berbanir
    {const x=-15,z=-46;trunk(x,z,1.25,44,.5,0,1.9);const y=height(x,z);for(let i=0;i<60;i++){const a=R()*6.28,k=rr(1,7.5);addSpray(x+Math.cos(a)*k,y+rr(27,42),z+Math.sin(a)*k,rr(2.4,3.8),R()<.5?0:2,x,y+28,z)}for(let i=0;i<7;i++){const a=i*.9,Y=y+rr(24,33);wood.push(tube([V(x,Y,z),V(x+Math.cos(a)*3,Y+2,z+Math.sin(a)*3),V(x+Math.cos(a)*7,Y+4.5,z+Math.sin(a)*7)],t=>lerp(.32,.07,t),8,7,.5))}}
    // balak tumbang di rimba dalam
    {const y=(x,z)=>height(x,z)+.5;wood.push(tube([V(-7,y(-7,33.5),33.5),V(-1,y(-1,33),33),V(6,y(6,31.5),31.5)],t=>lerp(.72,.5,t),20,18,.4,(t,a)=>1+.06*Math.sin(a*5+t*6)));for(let i=0;i<=8;i++)trunks.push({x:-7+i*13/8,z:33.5-i*2/8,r:.65,h:1,log:1})}
    // pokok luncur katak + titik di atas balak
    {const x=1.2,z=36.6,y=height(x,z);wood.push(tube([V(x,y-.3,z),V(x,y+7,z),V(x+.3,y+15,z+.2)],t=>.25*(1-.35*t),16,14,.4));trunks.push({x,z,r:.27,h:15});for(let i=0;i<16;i++){const a=i*2.4;addSpray(x+Math.cos(a)*rr(.5,2.4),y+rr(8,15),z+rr(.2,2.4),rr(1.4,2.3),2,x,y+9,z)}
     for(const q of[-4.6,-2.7,-.9,1.1,3.0,4.6]){const t=(q+7)/13,zz=lerp(33.5,31.5,t)+.22*Math.sin(t*3.1),rd=lerp(.72,.5,t);frog.push(V(q,lerp(height(-7,33.5),height(6,31.5),t)*.0+(t<6/13?lerp(height(-7,33.5),height(-1,33),t*13/6):lerp(height(-1,33),height(6,31.5),(t-6/13)*13/7))+.5+rd*.90,zz-rd*.40))}frog.high=V(x,y+4.9,z-.235);frog.base=V(x,y+.55,z-.25)}
    // tunggul & batu kecil di beting
    for(const[x,z,l,a]of[[-41,-6.5,3.2,.5],[-32.5,-7.2,2.2,2.4]]){const y=height(x,z)+.12;wood.push(tube([V(x,y,z),V(x+Math.cos(a)*l*.5,y+.12,z+Math.sin(a)*l*.5),V(x+Math.cos(a)*l,y+.35,z+Math.sin(a)*l)],t=>lerp(.17,.05,t),10,9,.9))}
    // jambatan gantung: tiang, kabel, tali gantung, papan
    {const{x,z0,z1}=BR,n=19,top=2.55,cab=z=>{const u=((z-z1)/(z0-z1))*2-1;return 1.12+.95+.9*u*u+.0},E=[];
      for(const zz of[z0,z1])for(const s of[-1,1]){const h=height(x+s*.8,zz);wood.push(tube([V(x+s*.8,h-.3,zz),V(x+s*.8,h+3.1,zz)],()=>.09,3,8,.9));trunks.push({x:x+s*.8,z:zz,r:.1,h:3,log:1})}
      for(const zz of[z0,z1])wood.push(tube([V(x-1,height(x,zz)+2.75,zz),V(x+1,height(x,zz)+2.8,zz)],()=>.06,3,7,.9));
      for(const s of[-1,1]){const P=[],D=[];for(let i=0;i<=n;i++){const z=lerp(z1,z0,i/n);P.push(V(x+s*.72,cab(z),z));D.push(V(x+s*.56,deckY(z)-.05,z));if(i&&i<n)wood.push(tube([V(x+s*.56,deckY(z)-.05,z),V(x+s*.72,cab(z),z)],()=>.009,1,4,2))}wood.push(tube(P,()=>.024,34,6,2),tube(D,()=>.022,34,6,2))}
      const L=Math.floor((z0-z1)/.31);for(let i=0;i<=L;i++){const z=z1+i*.31,g=new T.BoxGeometry(1.16+rr(-.06,.06),.035,.235);g.rotateY(rr(-.03,.03));g.rotateZ(rr(-.015,.015));g.translate(x+rr(-.03,.03),deckY(z)-.02,z);const u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,u.getY(k)*.2+i*.37,u.getX(k)*.6);wood.push(g)}}
  }
  function kfPerches(){const add=(x,side,off,y,dx,name)=>{const z=riverZ(x)+side*off,bz=riverZ(x)+side*(off+3.4),bx=x-dx*1.2,P=[V(bx,height(bx,bz)-.25,bz),V(lerp(bx,x,.45),y*.62+.25,lerp(bz,z,.45)),V(x,y,z),V(x+dx*.5,y+.32,z-side*.75)];wood.push(tube(P,t=>lerp(.055,.012,t),18,7,1.6));const c=new T.CatmullRomCurve3(P),d=c.getTangent(.72);let b=0,m=9;for(let i=0;i<=60;i++){const q=c.getPoint(i/60),e=Math.hypot(q.x-x,q.z-z);if(e<m){m=e;b=i/60}}const q=c.getPoint(b);kf.push({p:q.clone().add(V(0,lerp(.055,.012,b)*.95,0)),dir:c.getTangent(b).setY(0).normalize(),kind:'kf',name})};
    add(10.5,1,6.6,1.55,1,'ranting tebing');add(-9,-1,6.4,1.9,-1,'ranting seberang');add(-27.5,1,6.2,1.45,-1,'ranting dekat beting');add(25,1,6.4,1.7,1,'ranting dekat jambatan');add(37,-1,6.3,1.8,-1,'selekoh sungai');add(1,-1,6.5,1.6,1,'tebing jauh')}
}

// ---- langit
export function buildSky(scene){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{...U,uTop:{value:new T.Color()},uHor:{value:new T.Color()}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:MIST+`uniform vec3 uTop,uHor;varying vec3 d;void main(){vec3 v=normalize(d);float h=max(v.y,0.);vec3 c=mix(uHor,uTop,pow(h,.55));float m=max(dot(v,uSun),0.);
  c+=uSunC*(.10*pow(m,5.)+.35*pow(m,60.)+7.*smoothstep(.9992,.9997,m));float cl=smoothstep(.45,.85,n3(vec3(v.xz/(v.y+.18)*2.2,1.))*.65+n3(vec3(v.xz/(v.y+.18)*5.,7.))*.35);c=mix(c,uHor*1.25+uSunC*.12*pow(m,4.),cl*.5*smoothstep(.02,.3,v.y));
  if(uMask>.5)c=vec3(0.);gl_FragColor=vec4(c,1.);}`});
  const s=new T.Mesh(new T.SphereGeometry(170,32,20),m);s.frustumCulled=false;s.onBeforeRender=(r,sc,c)=>{s.position.setFromMatrixPosition(c.matrixWorld);s.updateMatrixWorld()};scene.add(s);return m}

// ---- sungai: pantulan cermin + riak + Fresnel
export function buildWater(scene,tex,refl){const g=new T.PlaneGeometry(225,40,140,8);g.rotateX(-Math.PI/2);g.translate(37.5,0,0);const P=g.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,P.getZ(i)+riverZ(P.getX(i)));
  const m=new T.ShaderMaterial({uniforms:{...U,tR:{value:refl.texture},tN:{value:tex.air_n},uPV:{value:new T.Matrix4()}},vertexShader:'uniform mat4 uPV;varying vec4 q;varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;q=uPV*vec4(w,1.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
  fragmentShader:MIST+`uniform float uKt;uniform sampler2D tR,tN;varying vec4 q;varying vec3 w;void main(){vec2 p=w.xz;float dc=distance(w,cameraPosition);
   vec3 a=texture2D(tN,p*vec2(.11,.16)+vec2(uT*.030,0.)).xyz*2.-1.,b=texture2D(tN,p*vec2(.33,.41)+vec2(uT*.055,uT*.012)).xyz*2.-1.,c=texture2D(tN,p*.035-vec2(uT*.008,0.)).xyz*2.-1.;
   vec3 n=normalize(vec3((a.xy*.5+b.xy*.45+c.xy*.5)*.13*(.35+.8*smoothstep(-.3,.6,c.x+c.y)),1.)).xzy;vec3 v=normalize(cameraPosition-w);
   vec2 u=q.xy/q.w*.5+.5;vec3 r=texture2D(tR,clamp(u+n.xz*vec2(.55,.9)/(1.+dc*.012),.002,.998)).rgb;float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);f=clamp(f*1.25+.04,0.,1.);
   float kb=clamp(uKt*(.75+.5*n3(vec3(p*.21+vec2(uT*.05,0.),uT*.02))),0.,1.);vec3 deep=mix(vec3(.013,.036,.026),vec3(.118,.082,.036),kb)*(.6+uSunC*.12);f*=1.-.22*uKt;vec3 h=normalize(v+uSun);vec3 col=mix(deep,r,f)+uSunC*pow(max(dot(n,h),0.),420.)*1.6*f;
   float rp=exp(-pow((w.x-57.)/9.,2.)),fo=n3(vec3(p.x*1.1+uT*1.9,p.y*2.6,uT*.5))*.6+n3(vec3(p.x*3.6+uT*3.4,p.y*6.,uT))*.4;col=mix(col,vec3(.62,.68,.68)*(.5+uSunC*.18),rp*smoothstep(.56,.74,fo+.10*rp)*.85);
   col=mist(col,w,cameraPosition);if(uMask>.5)col=vec3(0.);gl_FragColor=vec4(col,1.);}`});
  const o=new T.Mesh(g,m);scene.add(o);return o}

// ---- keadaan cahaya (rotation harian)
export const WX=[
 {id:'kabus',nama:'Subuh berkabus',jam:'6:52',el:11,az:-28,sun:[7.2,4.5,2.3],hem:[.62,.72,.86],gnd:[.16,.15,.09],hi:1.7,fog:[.0135,.15,.0030],fc:[.27,.31,.31],top:[.24,.36,.55],hor:[.86,.72,.55],wet:.3},
 {id:'cerah',nama:'Pagi cerah',jam:'7:40',el:24,az:-42,sun:[8.8,7.0,4.6],hem:[.52,.70,.95],gnd:[.17,.17,.09],hi:1.8,fog:[.007,.11,.0018],fc:[.25,.32,.33],top:[.16,.33,.66],hor:[.66,.74,.80],wet:0},
 {id:'hujan',nama:'Lepas hujan',jam:'7:15',el:16,az:22,sun:[5.6,4.4,3.1],hem:[.66,.76,.86],gnd:[.15,.16,.10],hi:2.0,fog:[.015,.09,.0045],fc:[.29,.34,.35],top:[.36,.46,.58],hor:[.74,.75,.73],wet:1}];
