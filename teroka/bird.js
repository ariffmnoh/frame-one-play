// Kenyalang badak jantan (Buceros rhinoceros borneoensis): badan, pelepah, terbang, tingkah laku
import * as T from 'three';
import {patch,merge,clamp,lerp,sm,height,riverZ,rng} from './world.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),D=Math.PI/180,TAU=Math.PI*2,G=9.81;
const angd=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
export const ACTS={
 k:{imbas:['memerhati',.32],bersolek:['bersolek',.62],makan:['makan buah ara',.78],lambung:['melambung buah ara',1],laung:['melaung',.82],kibas:['mengibas bulu',.9],regang:['meregang sayap',.85],kepak:['mengepak di dahan',.95],asah:['mengasah paruh',.6],lompat:['melompat di dahan',.7],jaga:['berjaga-jaga',.14],terbang:['terbang',.9],lari:['terbang lari',.3],mendarat:['mendarat',1],berlepas:['berlepas',.92]},
 p:{imbas:['mengintai air',.36],bersolek:['bersolek',.6],laung:['berkicau',.72],kibas:['mengibas bulu',.85],regang:['meregang sayap',.82],kepak:['mengepak di ranting',.88],selam:['menjunam',1],naik:['keluar dari air',1],ikan:['makan ikan',.95],jaga:['berjaga-jaga',.14],terbang:['terbang rendah',.9],lari:['terbang lari',.3],mendarat:['mendarat',.95],berlepas:['berlepas',.88]}};
const HB={id:1,n:'k',s:1,rad:[.022,.066,.1,.108,.1,.078,.056,.048,.045],white:(s,a)=>s<.20||(s<.40&&Math.sin(a)<-.12-(s-.2)*1.6),tl:1,wl:1,ext:.225,fk:1,vm:9.4,vf:10.8,clr:2.1,fear:1,fig:1,
  skin:(s,a)=>{const w=HB.white(s,a)||(s<.5&&Math.sin(a)<-.3);return w&&!(s<.2&&Math.sin(a)>.35)?[.74,.71,.64]:[.0105,.0125,.017]},feat:(f,v)=>f.wh?[.92*(.9+f.j*.1),.86*(.9+f.j*.1),.74*(.9+f.j*.1)]:[.0065*v,.009*v,.0145*v],wing:v=>[.0065*v,.0085*v,.0135*v]};
// pekaka paruh besar Borneo: kepala & dada krim-tan, belakang, sayap dan ekor biru, paruh & kaki merah
export const KF={id:2,n:'p',s:.345,rad:[.024,.066,.098,.113,.114,.102,.09,.08,.07],white:(s,a)=>!(Math.sin(a)>.12&&s<.66),tl:.62,wl:.86,ext:.165,fk:2.45,vm:10.5,vf:12,clr:.75,fear:.66,
  skin:(s,a)=>KF.white(s,a)?[.50,.31,.12]:[.012,.13,.27],feat:(f,v)=>{const k=.86+f.j*.24;if(f.wh)return f.s>.62?[.56*k,.40*k,.21*k]:[.60*k,.35*k,.115*k];const c=Math.abs(Math.cos(f.a))<.45&&f.s<.5;return c?[.02*k,.36*k,.56*k]:[.012*k,.15*k,.31*k]},wing:(v,f)=>f.cov&&f.w>.04?[.014*v,.17*v,.33*v]:[.010*v,.105*v,.235*v]};
// p: [y,z,setengah lebar,setengah tinggi,[r,g,b]]
export function loft(p,seg=24,ring=14){const n=p.length,at=t=>{const f=t*(n-1),i=Math.min(n-2,Math.floor(f)),u=f-i,g=k=>{const a=p[Math.max(0,i-1)][k],b=p[i][k],c=p[i+1][k],d=p[Math.min(n-1,i+2)][k];return .5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(3*b-a-3*c+d)*u*u*u)};return{y:g(0),z:g(1),w:Math.max(.0008,g(2)),h:Math.max(.0008,g(3)),c:p[i][4].map((v,k)=>lerp(v,p[i+1][4][k],u))}};
  const P=[],C=[],Q=[],I=[];for(let i=0;i<=seg;i++){const t=i/seg,a=at(t),b=at(Math.min(1,t+.01)),e=at(Math.max(0,t-.01));let ty=b.y-e.y,tz=b.z-e.z;const l=Math.hypot(ty,tz)||1;ty/=l;tz/=l;for(let j=0;j<=ring;j++){const q=j/ring*TAU,c=Math.cos(q)*a.w,s=Math.sin(q)*a.h;P.push(c,a.y+s*tz,a.z-s*ty);C.push(...a.c);Q.push(j/ring,t)}}
  for(let i=0;i<seg;i++)for(let j=0;j<ring;j++){const a=i*(ring+1)+j,b=a+ring+1;I.push(a,a+1,b,b,a+1,b+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setAttribute('uv',new T.Float32BufferAttribute(Q,2));g.setIndex(I);g.computeVertexNormals();return g}
function featherGeo(camber,droop,wseg=4,lseg=6){const g=new T.PlaneGeometry(1,1,wseg,lseg);g.translate(0,.5,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),t=p.getY(i);p.setXYZ(i,x,-camber*x*x*4-droop*t*t,t)}{const I=g.index.array;for(let i=0;i<I.length;i+=3){const t=I[i];I[i]=I[i+1];I[i+1]=t}g.computeVertexNormals()}return g}

export class Bird{
  constructor(scene,tex,perches,cb,seed=5,K=HB){this.block=new Set();this.K=K;this.id=K.n;this.acts=ACTS[K.n];this.fwd=V();this.perches=perches;this.cb=cb;this.R=rng(seed);this.g=new T.Group();this.piv=new T.Group();this.g.add(this.piv);scene.add(this.g);this.g.scale.setScalar(K.s);this.objs=[this.g];const ID=(K.id/8).toFixed(3);
    this.mats=[];const M=(o,c,extra)=>{const m=patch(new (o.specularIntensity?T.MeshPhysicalMaterial:T.MeshStandardMaterial)(o),{bird:c,...extra});this.mats.push(m);return m};
    const body=`vec3(1.,0.,${ID})`,head=`vec3(1.,1.,${ID})`;
    const fm=M({map:tex.bulu,alphaMap:tex.bulu_a,alphaTest:.45,side:T.DoubleSide,roughness:.52,specularIntensity:.42,envMapIntensity:.8},body);
    // ---- badan (loft dikira semula setiap frame ikut tulang belakang)
    this.NR=30;this.NS=18;const NR=this.NR,NS=this.NS,I=[];for(let i=0;i<NR;i++)for(let j=0;j<NS;j++){const a=i*(NS+1)+j,b=a+NS+1;I.push(a,b,a+1,b,b+1,a+1)}
    const bg=this.bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(new Float32Array((NR+1)*(NS+1)*3),3));bg.setAttribute('normal',new T.BufferAttribute(new Float32Array((NR+1)*(NS+1)*3),3));bg.setAttribute('color',new T.BufferAttribute(new Float32Array((NR+1)*(NS+1)*3),3));bg.setIndex(I);
    const white=K.white;
    for(let i=0;i<=NR;i++)for(let j=0;j<=NS;j++)bg.attributes.color.setXYZ(i*(NS+1)+j,...K.skin(i/NR,j/NS*TAU));
    this.bm=new T.Mesh(bg,M({vertexColors:true,roughness:.8,specularIntensity:.3},body));this.bm.frustumCulled=false;this.piv.add(this.bm);
    // bulu badan
    this.F=[];const c=new T.Color(),R=this.R;const rows=30;for(let i=0;i<rows;i++){const s=.03+i/rows*.965,rad=this.rad(s),n=Math.max(9,Math.round(rad*TAU/(s<.42?.017:.021)));for(let j=0;j<n;j++){const a=(j+(i%2)*.5+R()*.3)/n*TAU;this.F.push({s,a,l:lerp(.088,.036,sm(.35,1,s))*(.9+R()*.25)*(white(s,a)?.85:1),w:lerp(white(s,a)?.034:.046,.021,sm(.35,1,s)),j:R(),wh:white(s,a)&&(K.n!=='k'||!(s<.2&&Math.sin(a)>.35))});const q=this.F[this.F.length-1];if(K.n==='k'&&!q.wh&&s>.40&&s<.43&&Math.sin(a)<-.12)q.l*=.60}}
    this.fi=new T.InstancedMesh(featherGeo(.05,.10,2,3),fm,this.F.length);this.F.forEach((f,i)=>{c.setRGB(...K.feat(f,.8+f.j*.5));this.fi.setColorAt(i,c)});this.fi.frustumCulled=false;this.piv.add(this.fi);
    // ---- sayap
    this.W=[];for(const sd of[1,-1]){for(let i=0;i<10;i++){const t=i/9;this.W.push({sd,b:2,t:.05+t*.95,l:[.30,.31,.325,.34,.355,.37,.375,.365,.335,.29][i],w:.062-.012*t,as:lerp(-78,-14,Math.pow(t,1.15)),af:-90+t*3,y:-.0016*i,in:.10+.05*t})}
      for(let i=0;i<12;i++){const t=i/11;this.W.push({sd,b:1,t,l:lerp(.27,.295,t),w:.07,as:lerp(-97,-80,t),af:lerp(-97,-90,t),y:.004+.0016*(11-i),in:.05})}
      for(let i=0;i<4;i++)this.W.push({sd,b:0,t:.35+i*.2,l:.25,w:.075,as:-98,af:-93,y:.026+i*-.001,in:.03});
      for(const[k,n,l,w,y,of]of[[0,18,.145,.056,.011,.004],[1,17,.095,.046,.017,.012],[2,16,.062,.036,.021,.024],[3,15,.045,.030,.022,.034]])for(let i=0;i<n;i++){const t=i/(n-1);this.W.push({sd,cov:1,u:t,l:l*(1-.25*t),w,as:lerp(-96,-34,t*t),af:-91,y:y+R()*.002,in:.04,of})}
      for(let i=0;i<16;i++){const t=i/15;this.W.push({sd,cov:1,u:t,l:.13*(1-.2*t),w:.055,as:lerp(-96,-34,t*t),af:-91,y:-.012,in:.04,of:.006})}}
    this.wi=new T.InstancedMesh(featherGeo(.05,.05,4,7),fm,this.W.length);this.W.forEach((f,i)=>{const v=.75+R()*.55;c.setRGB(...K.wing(v,f));this.wi.setColorAt(i,c)});this.wi.frustumCulled=false;this.piv.add(this.wi);
    // ---- ekor putih berjalur hitam
    const cv=document.createElement('canvas');cv.width=128;cv.height=512;const x=cv.getContext('2d');x.drawImage(tex.bulu.image,0,0,128,512);x.globalCompositeOperation='multiply';if(K.n==='p'){x.fillStyle='#1f8fc4';x.fillRect(0,0,128,512)}else{x.fillStyle='#fbf4e6';x.fillRect(0,0,128,512);const gr=x.createLinearGradient(0,0,0,512);gr.addColorStop(.135,'#fff');gr.addColorStop(.155,'#0b0c10');gr.addColorStop(.40,'#0b0c10');gr.addColorStop(.42,'#fff');x.fillStyle=gr;x.fillRect(0,0,128,512)}const tt=new T.CanvasTexture(cv);tt.colorSpace=T.SRGBColorSpace;tt.anisotropy=8;
    this.ti=new T.InstancedMesh(featherGeo(.035,.03,4,8),M({map:tt,alphaMap:tex.bulu_a,alphaTest:.45,side:T.DoubleSide,roughness:.6},body,{t:1}),10);this.ti.frustumCulled=false;this.piv.add(this.ti);
    // ---- kepala, paruh, tanduk
    const H=this.head=new T.Group();this.piv.add(H);const O=[.50,.105,.018],OR=[.47,.045,.014],Y=[.56,.31,.07],IV=[.56,.46,.27],KK=[.012,.011,.011];
    const horn=M({vertexColors:true,roughness:.33,envMapIntensity:1.1},head),dark=M({color:0x0b0b0c,roughness:.6},head,{d:1}),m4=new T.Matrix4();
    if(K.n==='p')this.kfHead(H,M,horn,dark,head,tex,c);else{
    H.add(new T.Mesh(merge([loft([[.004,.018,.036,.034,KK],[.004,.034,.0315,.0325,O],[.003,.07,.027,.030,Y],[-.002,.125,.0215,.0255,IV],[-.016,.19,.0145,.019,IV],[-.040,.245,.0075,.011,IV],[-.066,.278,.002,.003,IV]],30,16),
      loft([[.030,-.026,.018,.010,KK],[.050,-.020,.029,.024,KK],[.058,-.004,.0335,.030,OR],[.066,.035,.034,.031,OR],[.078,.078,.033,.030,OR],[.096,.112,.031,.028,O],[.120,.131,.026,.024,O],[.145,.127,.0195,.0175,O],[.157,.110,.012,.0115,Y],[.151,.096,.004,.004,Y]],40,16)]),horn));
    // garis hitam di sisi tanduk
    for(const s of[1,-1])H.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(s*.0285,.036,-.012),V(s*.0325,.044,.03),V(s*.0300,.058,.078),V(s*.0262,.083,.115)]),16,.0032,6),dark));
    this.jaw=new T.Group();this.jaw.position.set(0,-.0125,.018);this.jaw.add(new T.Mesh(loft([[.0,.0,.032,.014,KK],[-.002,.020,.029,.0145,O],[-.004,.06,.0225,.0135,Y],[-.009,.12,.0165,.0125,IV],[-.024,.18,.0105,.0095,IV],[-.046,.228,.0055,.006,IV],[-.063,.252,.0015,.002,IV]],24,14),horn));H.add(this.jaw);
    const mouth=new T.Mesh(new T.SphereGeometry(1,10,8),M({color:0x3a1210,roughness:.5},head,{m:1}));mouth.scale.set(.02,.007,.05);mouth.position.set(0,-.012,.05);H.add(mouth);
    const sk=new T.Mesh(new T.SphereGeometry(1,20,14),M({color:0x101216,roughness:.75},head,{s:1}));sk.scale.set(.040,.043,.054);sk.position.set(0,.006,-.012);H.add(sk);
    const iris=M({color:0xb01a08,roughness:.12,emissive:0x5a0a02},head,{i:1}),pup=M({color:0x020202,roughness:.05},head,{p:1});
    for(const s of[1,-1]){const o=new T.Mesh(new T.SphereGeometry(1,16,12),dark);o.scale.set(.0065,.0195,.021);o.position.set(s*.0372,.015,.008);H.add(o);const e=new T.Mesh(new T.SphereGeometry(.0118,18,14),iris);e.position.set(s*.0375,.0155,.009);H.add(e);const p=new T.Mesh(new T.SphereGeometry(.0058,14,10),pup);p.position.set(s*.0447,.0157,.0096);H.add(p);
      for(let i=0;i<7;i++){const l=new T.Mesh(new T.ConeGeometry(.0009,.017,4),dark);const a=(i-3)*.33;l.position.set(s*.047,.0265-Math.abs(a)*.005,.009+a*.013);l.rotation.set(a*.8,0,-s*.95);H.add(l)}}
    // bulu kepala + jambul tengkuk
    const hf=[];for(let i=0;i<190;i++){const u=R(),th=R()*TAU,z=lerp(.032,-.062,u);if(Math.abs(Math.sin(th))<.42&&z>-.013)continue;if(Math.sin(th)>.45&&z>-.03&&Math.abs(Math.cos(th))<.75)continue;const r=Math.sqrt(Math.max(.02,1-((z+.012)/.054)**2));hf.push([Math.cos(th)*.040*r,.006+Math.sin(th)*.043*r,z,th])}
    this.hf=new T.InstancedMesh(featherGeo(.05,.12,2,3),patch(new T.MeshPhysicalMaterial({map:tex.bulu,alphaMap:tex.bulu_a,alphaTest:.45,side:T.DoubleSide,roughness:.6,specularIntensity:.25,envMapIntensity:.5}),{bird:head,h:1}),hf.length);const n=V(),z=V(),xx=V();hf.forEach((h,i)=>{n.set(Math.cos(h[3]),Math.sin(h[3]),clamp((h[2]+.012)*8,-.6,.6)).normalize();z.set(0,-.12,-1).addScaledVector(n,.42).normalize();xx.crossVectors(n,z).normalize();n.crossVectors(z,xx);const l=.042+R()*.02;m4.makeBasis(xx.multiplyScalar(.018),n.multiplyScalar(l),z.multiplyScalar(l));m4.setPosition(h[0],h[1],h[2]);this.hf.setMatrixAt(i,m4);const v=.8+R()*.5;this.hf.setColorAt(i,c.setRGB(.006*v,.008*v,.012*v))});this.hf.frustumCulled=false;H.add(this.hf);
    }
    // ---- kaki
    const skin=M({color:K.n==='p'?0xc02a14:0x55604a,roughness:.7},body,{k:1}),wfl=M({color:K.n==='p'?0xc98f45:0xd9d2c2,roughness:.95},body,{w:1});this.legs=[1,-1].map(s=>{const th=new T.Mesh(new T.SphereGeometry(1,12,10),wfl),ta=new T.Mesh(new T.CylinderGeometry(.0085,.0105,1,8),skin),ft=new T.Group();
      for(const[a,l]of[[-.42,.062],[0,.072],[.42,.06],[Math.PI,.05]]){const q=V(Math.sin(a),0,Math.cos(a));ft.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(0,.012,0),q.clone().multiplyScalar(l*.5).setY(.011),q.clone().multiplyScalar(l*.92).setY(-.008),q.clone().multiplyScalar(l).setY(-.034)]),10,.0082,7),skin));const cl=new T.Mesh(new T.ConeGeometry(.0048,.02,6),dark);cl.position.copy(q).multiplyScalar(l*.985).setY(-.042);cl.rotation.x=Math.PI;ft.add(cl)}
      this.piv.add(th,ta,ft);return{s,th,ta,ft}});
    this.fig=new T.Mesh(new T.SphereGeometry(.0135,12,10),patch(new T.MeshStandardMaterial({color:0xc04a16,roughness:.45}),{f:1}));this.fig.visible=false;scene.add(this.fig);
    // buah ara di dahan
    if(K.fig){const fg=[];for(const p of perches)if(p.kind==='ara')for(let i=0;i<46;i++){const cl=Math.floor(i/6)*2.399,u=Math.sin(cl*3.1)*1.15+(R()-.5)*.13,a=cl+(R()-.5)*1.1;if(Math.abs(u)<.11&&Math.sin(a)>-.2)continue;fg.push(p.p.clone().addScaledVector(p.dir,u).add(V(-p.dir.z*Math.cos(a)*.064,-.086+Math.sin(a)*.064,p.dir.x*Math.cos(a)*.064)))}
    const fm2=patch(new T.MeshStandardMaterial({roughness:.5}),{f:2}),fs=new T.InstancedMesh(new T.SphereGeometry(.0135,10,8),fm2,fg.length);fg.forEach((p,i)=>{const s=.55+R()*.4;m4.makeScale(s,s,s);m4.setPosition(p);fs.setMatrixAt(i,m4);const r=R();fs.setColorAt(i,r<.65?c.setRGB(.36,.07,.02):r<.85?c.setRGB(.42,.2,.04):c.setRGB(.2,.28,.06))});fs.frustumCulled=false;scene.add(fs)}
    // keadaan
    this.P={pitch:45*D,cr:0,hx:0,hy:.42,hz:.16,yaw:0,hp:0,hr:0,mouth:0,fl:1,fr:1,ph:0,amp:0,el:0,tail:0,tp:0,ruf:0,leg:0,ext:0,roll:0,fwd:0};this.Tg={...this.P};this.gz={y:0,p:0,t:0};
    this.at=0;this.heading=0;this.stress=0;this.t=0;this.flapPh=0;this.vel=V();this.pos=perches[0].p.clone();this.slide=0;this.heading=this.face(0,V(0,0,1));this.state='perch';this.begin('imbas',2);this.stay=3;this.v3=Array.from({length:24},()=>V());this.m=new T.Matrix4();this.hw=V();this.bw=V();this.pose(0)}
  rad(s){const k=this.K.rad,f=clamp(s)*(k.length-1),i=Math.min(k.length-2,Math.floor(f));return lerp(k[i],k[i+1],f-i)}
  face(i,to){const d=this.perches[i].dir,a=Math.atan2(-d.z,d.x),f=V(Math.sin(a),0,Math.cos(a));return f.dot(to)>=0?a:a+Math.PI}
  // laluan terbang: jatuh dulu selepas lompat, lengkung, naik ke dahan dari bawah
  path(i,j){const a=this.perches[i].p,b=this.perches[j].p,dir=b.clone().sub(a).setY(0),L=dir.length();dir.normalize();const ha=this.face(i,dir),hb=this.face(j,dir),fa=V(Math.sin(ha),0,Math.cos(ha)),fb=V(Math.sin(hb),0,Math.cos(hb)),k=Math.min(7,L*.38);
    const p1=a.clone().addScaledVector(fa,k).add(V(0,-Math.min(1.7,a.y*.25),0)),p2=b.clone().addScaledVector(fb,-k*1.05).add(V(0,-Math.min(2.1,b.y*.32),0)),c=new T.CubicBezierCurve3(a.clone(),p1,p2,b.clone()),pts=[];
    for(let q=0;q<=80;q++){const t=q/80,p=c.getPoint(t),e=Math.sin(Math.PI*t);const lo=Math.max(0,height(p.x,p.z))+this.K.clr;if(p.y<lo&&t>.05&&t<.95)p.y=lerp(p.y,lo,Math.min(1,e*2.5));pts.push(p)}
    for(let r=0;r<6;r++)for(let q=1;q<80;q++)pts[q].y=(pts[q-1].y+pts[q].y*2+pts[q+1].y)/4;return{pts,ha,hb}}
  allPaths(){const o=[];for(let i=0;i<this.perches.length;i++){const p=this.perches[i].p;o.push(p.clone().add(V(0,.4,0)));for(let j=0;j<this.perches.length;j++)if(i!==j)o.push(...this.path(i,j).pts.filter((_,k)=>k%3===0))}return o}
  begin(n,d){this.nos=0;this.act=n;this.a=0;this.dur=d;this.side=this.R()<.5?1:-1;this.ev=0;this.fig.visible=false;this.hx0=this.slide}
  next(){const k=this.perches[this.at].kind,R=this.R();if(this.fish){this.begin('ikan',4.2);this.last='ikan';return}if(this.stay--<=0){this.go();return}
    const w={kf:[['selam',.42],['laung',.17],['bersolek',.14],['kibas',.09],['regang',.09],['kepak',.09]],ara:[['makan',.46],['bersolek',.14],['laung',.1],['kibas',.07],['asah',.08],['regang',.06],['lompat',.05],['kepak',.04]],dahan:[['bersolek',.28],['laung',.2],['kibas',.14],['regang',.15],['asah',.09],['kepak',.09],['lompat',.05]],tunggul:[['bersolek',.22],['kibas',.22],['kepak',.2],['regang',.2],['laung',.16]]}[k];
    if(this.last!=='imbas'){this.last='imbas';this.begin('imbas',1.2+this.R()*2.4);return}
    if(!this.turned&&this.stay>0){this.turned=1;const z=Math.cos(this.heading);if(this.R()<(z<0?.7:.12)){this.turn=this.heading;this.last='lompat';this.begin('lompat',.9);return}}
    let r=R*w.reduce((s,x)=>s+x[1],0),n=w[0][0];for(const x of w){r-=x[1];if(r<=0){n=x[0];break}}this.last=n;if(n==='selam'){this.dive();return}this.begin(n,{makan:3.3,bersolek:6.5,laung:4.6,kibas:1.5,regang:3.6,asah:2.6,lompat:.9,kepak:2.1}[n])}
  go(flee,from){const c=this.perches.map((p,i)=>{if(i===this.at||this.block.has(this.at*32+i))return 0;const d=p.p.distanceTo(this.perches[this.at].p);let w=i===this.fav?3.4:p.w;if(flee)w=p.p.distanceTo(from)>17?d:.01;return w*(d<4?.1:1)});let r=this.R()*c.reduce((a,b)=>a+b,0),j=0;for(;j<c.length-1;j++){r-=c[j];if(r<=0&&c[j]>0)break}
    this.to=j;this.flee=flee;this.pa=this.path(this.at,j);const p=this.pa.pts;this.cum=[0];for(let i=1;i<p.length;i++)this.cum.push(this.cum[i-1]+p[i].distanceTo(p[i-1]));this.begin('berlepas',flee?.22:.5);this.h0=this.heading;this.state='ready'}
  // junam: jatuh dipercepat graviti + kepak, badan selari halaju, sayap terlipat sebelum cecah air
  dive(){const p=this.perches[this.at],rz=riverZ(p.p.x),sd=Math.sign(rz-p.p.z)||-1,R=this.R,t=V(p.p.x+(R()-.5)*4,-.16,p.p.z+sd*(2.6+R()*2.4)),pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push(V(lerp(p.p.x,t.x,u),lerp(p.p.y,t.y,Math.pow(u,1.75)),lerp(p.p.z,t.z,u)))}
    const f=V(t.x-p.p.x,0,t.z-p.p.z).normalize(),hb=this.face(this.at,V(p.p.x-t.x,0,p.p.z-t.z).normalize()),fb=V(Math.sin(hb),0,Math.cos(hb)),c=new T.CubicBezierCurve3(t.clone(),t.clone().addScaledVector(f,1.5).add(V(this.R()<.5?1.2:-1.2,1.0,0)),p.p.clone().addScaledVector(fb,-1.9).add(V(0,-.35,0)),p.p.clone());for(let i=1;i<=40;i++)pts.push(c.getPoint(i/40));
    this.to=this.at;this.flee=false;this.pa={pts,ha:Math.atan2(f.x,f.z),hb};this.cum=[0];for(let i=1;i<pts.length;i++)this.cum.push(this.cum[i-1]+pts[i].distanceTo(pts[i-1]));this.dv={s0:this.cum[39.5|0],hit:0};this.begin('berlepas',.4);this.h0=this.heading;this.state='ready'}
  update(dt,pl){this.t+=dt;this.a+=dt;const g=this.Tg,R=this.R;
    // ---- rasa takut: jarak, kelajuan, tinggi badan, bunyi
    if(pl){const d=this.hw.distanceTo(pl.pos);this.dist=d;const fk=this.K.fear,n=sm(40*fk,9*fk,d),vis=pl.crouch?.5:1,flush=(pl.crouch?6.5:10.5)*fk;const cv=pl.cover||0;let ds=n*vis*(1-.85*cv)*(.10+pl.speed*.10)+pl.noise*n*.25-.085-.04*cv;if(d<flush)ds+=(flush-d)*.35*(1-.7*cv);if(this.state!=='perch')ds=-.25;const was=this.stress;this.stress=clamp(this.stress+ds*dt,0,1.2);
      if(this.state==='perch'){if(was<.45&&this.stress>=.45){this.begin('jaga',99);this.cb('jaga')}if(this.act==='jaga'&&this.stress<.33){this.last='jaga';this.begin('imbas',1.5)}if(this.stress>=1){this.cb('lari');this.go(true,pl.pos)}}}
    this.fwd.set(0,0,1).transformDirection(this.head.matrixWorld);
    if(this.state==='perch'){this.perched(dt,pl)}
    else if(this.state==='ready'){const k=clamp(this.a/this.dur),dh=angd(this.h0,this.pa.ha);this.heading=this.h0+dh*sm(0,.8,k);this.lift=Math.abs(dh)>1?Math.sin(Math.PI*clamp(k/.8))*.05:0;this.base(g);g.cr=.055*sm(.3,.9,k);g.pitch=26*D;g.hy=.32;g.hz=.24;g.hp=.1;g.yaw=0;g.fl=g.fr=lerp(1,.45,sm(.5,1,k));g.ruf=0;
      if(this.a>=this.dur){this.state='fly';this.s=0;this.lift=0;this.from=this.at;this.cb('berlepas');this.begin(this.dv?'selam':this.flee?'lari':'berlepas',this.dv?9:.9);this.flapPh=Math.PI*.5;this.gl=2.2}}
    else this.fly(dt);
    const r=(k,v)=>{this.P[k]+=(g[k]-this.P[k])*(1-Math.exp(-v*dt))};const air=this.state==='fly';
    for(const k of['pitch','cr','hx','hy','hz','tail','tp','ruf','ext','fwd'])r(k,this.act==='bersolek'?7:9);r('leg',air?6:22);r('fl',air?11:9);r('fr',air?11:9);r('amp',10);r('el',10);r('mouth',26);
    this.P.yaw+=angd(this.P.yaw,g.yaw)*(1-Math.exp(-(this.act==='bersolek'?7:17)*dt));r('hp',14);r('hr',12);
    this.P.roll+=((g.roll||0)-this.P.roll)*(1-Math.exp(-6*dt));this.pose(dt)}
  base(g){Object.assign(g,{pitch:44*D,cr:0,hx:0,hy:.44,hz:.15,hr:0,mouth:0,fl:1,fr:1,amp:0,el:0,tail:0,tp:0,ruf:.25,leg:0,ext:0,roll:0,fwd:0})}
  gaze(dt,g,sp=1){const z=this.gz;z.t-=dt*sp;if(z.t<0){z.t=.35+this.R()*1.5;z.y=(this.R()-.5)*2.1;z.p=(this.R()-.45)*.7;z.r=(this.R()-.5)*.35}g.yaw=z.y;g.hp=z.p;g.hr=z.r||0;g.hx=Math.sin(z.y)*.03}
  kfHead(H,M,horn,dark,head,tex,c){const R=this.R,RD=[.56,.028,.012],DK=[.30,.016,.010];
    H.add(new T.Mesh(loft([[.006,.03,.034,.026,RD],[.007,.07,.031,.027,RD],[.006,.13,.022,.0215,RD],[.002,.20,.0125,.0135,RD],[-.003,.265,.0055,.0065,DK],[-.006,.30,.0012,.0015,DK]],28,14),horn));
    this.jaw=new T.Group();this.jaw.position.set(0,-.018,.02);this.jaw.add(new T.Mesh(loft([[-.004,.0,.032,.022,RD],[-.006,.05,.028,.0245,RD],[-.002,.12,.0185,.0205,RD],[.006,.19,.0095,.0115,RD],[.010,.25,.004,.005,DK],[.011,.275,.001,.0012,DK]],24,14),horn));H.add(this.jaw);
    const sk=new T.Mesh(new T.SphereGeometry(1,22,16),M({color:0xa67c48,roughness:.85,specularIntensity:.3},head,{s:2}));sk.scale.set(.064,.064,.080);sk.position.set(0,.004,-.022);H.add(sk);
    const iris=M({color:0x1c0d06,roughness:.06},head,{i:2}),rim=M({color:0xa3240f,roughness:.6},head,{r:2});for(const s of[1,-1]){const o=new T.Mesh(new T.SphereGeometry(1,14,10),rim);o.scale.set(.007,.0165,.018);o.position.set(s*.0585,.019,.010);H.add(o);const e=new T.Mesh(new T.SphereGeometry(.0148,18,14),iris);e.position.set(s*.0565,.0195,.0115);H.add(e)}
    const m4=new T.Matrix4(),n=V(),z=V(),xx=V(),hf=[];for(let i=0;i<330;i++){const u=R(),th=R()*TAU,zz=lerp(.045,-.10,u),r=Math.sqrt(Math.max(.02,1-((zz+.022)/.080)**2)),x=Math.cos(th)*.064*r,y=.004+Math.sin(th)*.064*r;if(zz>-.018&&Math.abs(y-.019)<.021&&Math.abs(x)>.03)continue;if(zz>.02&&Math.abs(y)<.028)continue;hf.push([x,y,zz,th])}
    this.hf=new T.InstancedMesh(featherGeo(.05,.12,2,3),M({map:tex.bulu,alphaMap:tex.bulu_a,alphaTest:.45,side:T.DoubleSide,roughness:.75,specularIntensity:.25},head,{h:2}),hf.length);hf.forEach((h,i)=>{n.set(Math.cos(h[3]),Math.sin(h[3]),clamp((h[2]+.022)*7,-.7,.7)).normalize();z.set(0,-.1,-1).addScaledVector(n,.10).normalize();xx.crossVectors(n,z).normalize();n.crossVectors(z,xx);const l=(h[1]>.02?.027:.036)+R()*.010;m4.makeBasis(xx.multiplyScalar(.021),n.multiplyScalar(l),z.multiplyScalar(l));m4.setPosition(h[0],h[1],h[2]);this.hf.setMatrixAt(i,m4);const v=.85+R()*.25,cap=h[1]>.03;this.hf.setColorAt(i,cap?c.setRGB(.36*v,.27*v,.165*v):c.setRGB(.56*v,.41*v,.22*v))});this.hf.frustumCulled=false;H.add(this.hf);
    // ikan kecil di paruh
    const SV=[.42,.45,.44],DG=[.08,.10,.08];this.fishM=new T.Mesh(merge([loft([[0,-.10,.002,.004,DG],[0,-.075,.012,.020,SV],[0,-.02,.018,.032,SV],[0,.04,.012,.020,SV],[0,.075,.004,.007,SV],[0,.10,.003,.028,DG],[0,.115,.001,.032,DG]],20,10)]),M({vertexColors:true,roughness:.2,metalness:.45},`vec3(1.,1.,${(this.K.id/8).toFixed(3)})`,{f:2}));this.fishM.rotation.y=Math.PI/2;this.fishM.position.set(0,-.012,.215);this.fishM.visible=false;H.add(this.fishM)}
  actName(){if(this.state==='fly')return this.act==='mendarat'?'mendarat':this.flee?'lari':this.act;if(this.state==='ready')return this.flee?'lari':'berlepas';if(this.act==='makan')return this.ev===2?'lambung':this.a<2.8?'makan':'imbas';return this.act}
  perched(dt,pl){const g=this.Tg,a=this.a,k=a/this.dur,s=this.side;this.base(g);const br=Math.sin(this.t*1.9)*.004;g.hy+=br;
    switch(this.act){
    case'imbas':this.gaze(dt,g);if(this.K.n==='p'){g.hp=g.hp*.4-.5;g.hy+=.03*Math.max(0,Math.sin(a*5.2))**6}break;
    case'jaga':{const y=pl?Math.atan2(pl.pos.x-this.pos.x,pl.pos.z-this.pos.z):0;g.yaw=clamp(angd(this.heading,y),-2.3,2.3)-.75*Math.sign(angd(this.heading,y)||1);g.hp=-.1;g.hy=.49;g.pitch=54*D;g.ruf=-.12;if(this.stress>.75){g.pitch=34*D;g.cr=.02;g.fl=g.fr=.93}break}
    case'bersolek':{const n=Math.sin(a*36)*.006*(Math.sin(a*3.1)>-.2?1:0),ph=Math.floor(a/2.1)%3;if(k>.94){this.gaze(dt,g);break}
      if(ph===0){g.hx=s*.115;g.hy=.27+n;g.hz=-.075;g.yaw=s*2.75;g.hp=-.75}else if(ph===1){g.hx=s*.13;g.hy=.30+n;g.hz=.11;g.yaw=s*2.0;g.hp=-1.0}else{g.hx=s*.03;g.hy=.33+n;g.hz=.235;g.yaw=s*.25;g.hp=-1.75}
      g.mouth=.05+.05*Math.max(0,Math.sin(a*36));g.ruf=.75;if(s>0)g.fl=.95;else g.fr=.95;break}
    case'makan':{ // petik, angkat, lambung, tangkap, telan
      if(a<1){g.pitch=20*D;g.hx=s*.13;g.hy=.13;g.hz=.24;g.yaw=s*.3;g.hp=-.95;g.cr=.015;g.mouth=a>.5&&a<.85?.22:.02}
      else if(a<1.75){g.hy=.45;g.hz=.17;g.hp=a>1.6?-.02:.12;g.yaw=s*.1;g.mouth=.055}
      else if(a<2.35){g.hy=.47;g.hz=.15;g.hp=.62;g.yaw=0;g.mouth=.36}
      else if(a<2.75){g.hy=.45;g.hp=.75;g.hz=.13;g.mouth=.02;g.hy+=Math.sin(a*22)*.006}else this.gaze(dt,g);
      const tip=()=>this.head.localToWorld(V(0,-.072,.262));if(a>.86&&this.ev===0){this.ev=1;this.fig.visible=true}
      if(this.ev===1){this.fig.position.copy(tip());if(a>1.78){this.ev=2;this.f0=tip();this.ft=0}}
      if(this.ev===2){this.ft+=dt;const Tt=.42,p1=this.head.localToWorld(V(0,-.012,.075)),v=p1.sub(this.f0).divideScalar(Tt);v.y+=G*Tt/2;const t=Math.min(this.ft,Tt);this.fig.position.copy(this.f0).addScaledVector(v,t);this.fig.position.y-=G*t*t/2;if(this.ft>=Tt){this.ev=3;this.fig.visible=false;this.cb('telan')}}break}
    case'laung':{const n=[.35,1.0,1.6,2.15,2.65,3.1,3.5,3.85];let o=0;n.forEach((t,i)=>{const u=a-t;if(u>=0&&u<.26)o=Math.sin(u/.26*Math.PI);if(u>=0&&this.ev<=i){this.ev=i+1;this.cb('laung',i)}});g.hy=.49+o*.02;g.hz=.17+o*.03;g.hp=.12+o*.22;g.yaw=s*.15;g.mouth=o*.46;g.pitch=(48-o*7)*D;g.tp=-o*.15;g.ruf=.3;break}
    case'ikan':{const w=Math.sin(a*TAU*2.1);if(a<2.5){g.hy=.36+.05*Math.cos(a*TAU*2.1);g.hz=.17;g.yaw=w*1.15;g.hp=-.35-.3*Math.abs(w);g.pitch=36*D;g.mouth=.13;const h=Math.floor(a*4.2);if(h!==this.ev){this.ev=h;this.cb('hentak')}}else if(a<3.3){g.hy=.45;g.hp=.75;g.mouth=.34}else{g.hy=.42;g.hp=.4;g.mouth=.02;if(this.fish){this.fish=false;if(this.fishM)this.fishM.visible=false;this.cb('telan')}}break}
    case'kibas':{const e=Math.sin(Math.PI*k),w=Math.sin(a*TAU*8.5);g.ruf=1.5*e;g.hx=w*.03*e;g.hr=w*.5*e;g.hy=.42;this.shake=w*.13*e;g.fl=g.fr=1-.13*e;g.tail=.35*e+w*.1*e;g.yaw=0;break}
    case'regang':{const e=sm(0,.3,k)*sm(1,.78,k);if(s>0)g.fl=1-.93*e;else g.fr=1-.93*e;this.stl=-.62*e;g.tail=.8*e;g.pitch=(44-16*e)*D;g.hy=.44-.07*e;g.hz=.15+.07*e;g.yaw=-s*.3*e;break}
    case'kepak':{const e=sm(0,.18,k)*sm(1,.82,k);g.fl=g.fr=1-e;g.amp=52*D*e;g.pitch=(44+20*e)*D;g.hy=.44+.05*e;g.tail=.7*e;g.leg=0;this.flap(dt,4.4,e>.3);break}
    case'asah':{const w=Math.sin(a*TAU*1.6);g.pitch=16*D;g.hy=.115;g.hz=.13;g.hx=w*.10;g.yaw=w*.75;g.hr=-w*.9;g.hp=-.75;g.cr=.02;if(k>.85)this.gaze(dt,g);break}
    case'lompat':{if(this.turn!=null){const u=sm(.25,.6,a);this.heading=this.turn+Math.PI*u*s;if(a>=.6)this.turn=null;this.nos=1}const L=this.nos?this.hx0:clamp(this.hx0+s*.34,-.45,.45);this.slide=lerp(this.hx0,L,clamp((a-.25)/.3));this.lift=a>.25&&a<.55?4*.045*((a-.25)/.3)*(1-(a-.25)/.3):0;g.cr=a<.25?.03:0;g.fl=g.fr=a>.2&&a<.6?.82:1;break}}
    if(this.act!=='kibas')this.shake=0;if(this.act!=='regang')this.stl=0;if(this.act!=='lompat')this.lift=0;
    const p=this.perches[this.at];this.pos.copy(p.p).addScaledVector(p.dir,this.slide);this.vel.set(0,0,0);if(this.a>=this.dur)this.next()}
  flap(dt,f,snd){const o=this.flapPh;this.flapPh+=TAU*f*dt;if(snd&&Math.floor(o/TAU)!==Math.floor(this.flapPh/TAU))this.cb('kepak')}
  pick(){}
  fly(dt){const p=this.pa.pts,L=this.cum[p.length-1],g=this.Tg,left=L-this.s,vm=this.flee?this.K.vf:this.K.vm;
    const D_=this.dv,v=D_?(this.s<D_.s0?Math.min(9.5,Math.sqrt(3+2*13*this.s)):Math.min(7,Math.sqrt(1.6+2*7*(this.s-D_.s0)),Math.sqrt(1+2*4.3*left))):Math.min(vm,Math.sqrt(9+2*4.6*this.s),Math.sqrt(1.3+2*4.3*left));this.s=Math.min(L,this.s+v*dt);const at=s=>{s=clamp(s,0,L);let i=1;while(i<p.length-1&&this.cum[i]<s)i++;const u=(s-this.cum[i-1])/(this.cum[i]-this.cum[i-1]||1);return p[i-1].clone().lerp(p[i],u)};
    const q=at(this.s),e=.7,f=at(this.s+e).sub(q),b=q.clone().sub(at(this.s-e)),land=sm(this.K.n==='p'?2.6:6,this.K.n==='p'?.3:.6,left),off=sm(5,0,this.s);if(f.lengthSq()<.02)f.copy(b);const d=at(this.s+.3).sub(at(this.s-.3)).normalize();this.vel.copy(d).multiplyScalar(v);
    const pr=this.perches[this.to];this.pos.copy(q).addScaledVector(this.perches[this.from].dir,this.slide*sm(3,0,this.s));const ho=this.heading,hv=Math.atan2(d.x,d.z),want=left<1.2?this.pa.hb:hv;this.heading+=angd(this.heading,want)*(1-Math.exp(-9*dt));
    let kap=0;if(b.lengthSq()>.02&&f.lengthSq()>.02)kap=angd(Math.atan2(b.x,b.z),Math.atan2(f.x,f.z))/e;const bank=clamp(Math.atan(v*v*kap/G),-.95,.95)*(1-land); // tan φ = v²κ/g
    const climb=Math.atan2(d.y,Math.hypot(d.x,d.z));this.base(g);g.roll=-bank;g.fl=g.fr=0;g.leg=land>.25?2:left>L-1.2?0:1;g.pitch=lerp(climb*.7+5*D+off*18*D,58*D,land);g.ext=1-land;g.hy=.45;g.hz=.2;g.ruf=-.1;g.yaw=clamp(-kap*.8,-.4,.4)*0+(land?0:0);g.hp=lerp(climb*.5,-.12,land);g.tail=lerp(.18,1,Math.max(land,off*.7));g.tp=-land*.55;g.fwd=1;
    this.gl-=dt;const gliding=this.gl<0&&land<.05&&off<.05&&climb<.06;if(this.gl<-.95)this.gl=1.5+this.R()*.9; // kepak berselang luncur
    const F=lerp(lerp(3.9,5,off),5.2,land)*this.K.fk;g.amp=gliding?0:lerp(lerp(40,62,off),56,land)*D;g.el=gliding?9*D:lerp(5,16,land)*D;if(!gliding)this.flap(dt,F,true);else{const w=((this.flapPh%TAU)+TAU)%TAU;this.flapPh+=(Math.PI/2-w)*Math.min(1,dt*6)}
    if(D_&&this.s<D_.s0+1.2){}else if(land>.12&&this.act!=='mendarat')this.begin('mendarat',2);else if(this.act!=='mendarat'&&this.a>.9&&!this.flee&&this.act!=='terbang'&&this.act!=='naik')this.begin('terbang',99);
    if(D_){const u=this.s/D_.s0;if(u<1){g.roll=0;g.pitch=climb;g.hp=climb;g.ext=1;g.tail=.05;g.leg=1;g.fl=g.fr=u>.42?.86:.1;if(u>.42)g.amp=0}else{if(!D_.hit){D_.hit=1;this.fish=this.R()<.72;this.cb('cebur',this.pos.clone());this.begin('naik',99);if(this.fishM)this.fishM.visible=this.fish}g.roll*=.4;const e=this.s-D_.s0;if(e<.5){g.fl=g.fr=.55}}}
    if(left<.02){this.dv=null;this.state='perch';this.turned=0;this.turn=null;this.at=this.to;this.slide=0;this.heading=this.pa.hb;this.pos.copy(pr.p);this.begin('mendarat',.55);this.last='imbas';this.stay=3+Math.floor(this.R()*4);this.flee=false;this.cb('hinggap')}}
  // ---- tulang ke mesh
  pose(){const P=this.P,v=this.v3,NR=this.NR,NS=this.NS,air=this.state==='fly';this.g.position.copy(this.pos);this.g.position.y+=(this.lift||0)*this.K.s;this.g.rotation.y=this.heading;const hy=.142-P.cr;this.piv.rotation.z=P.roll+(this.shake||0);
    this.piv.position.set(Math.sin(this.piv.rotation.z)*hy,hy-Math.cos(this.piv.rotation.z)*hy,0);
    const heave=air?-Math.sin(this.flapPh)*.022*(P.amp/.8):0,hip=v[0].set(0,hy+heave,0),ax=v[1].set(0,Math.sin(P.pitch),Math.cos(P.pitch)),up=v[2].set(0,Math.cos(P.pitch),-Math.sin(P.pitch)),ch=v[3].copy(hip).addScaledVector(ax,.17);
    const Hd=v[4].set(P.hx,P.hy-P.cr*.6,P.hz);if(P.ext>.001)Hd.lerp(v[5].copy(ch).addScaledVector(ax,this.K.ext).add(v[6].set(0,.045*(this.dv?0:1),0)),P.ext);else if(air)0;if(air&&P.ext<1){v[5].copy(ch).addScaledVector(ax,.1).add(v[6].set(0,.11,.10));Hd.lerp(v[5],P.fwd*(1-P.ext))}
    const lim=v[5].copy(Hd).sub(ch),ll=lim.length();if(ll>.31)Hd.copy(ch).addScaledVector(lim,.31/ll);
    const nb=v[6].copy(ch).addScaledVector(ax,.075).addScaledVector(up,.012),mid=v[7].copy(nb).lerp(Hd,.55);const sl=.27-nb.distanceTo(Hd);mid.addScaledVector(up,clamp(sl*.35,0,.05));
    this.head.position.copy(Hd);this.head.rotation.set(-P.hp,P.yaw,P.hr,'YXZ');this.jaw.rotation.x=P.mouth;
    const back=v[8].set(0,-.014,-.03).applyEuler(this.head.rotation).add(Hd);
    const cv=this.cv||(this.cv=new T.CatmullRomCurve3(Array.from({length:7},()=>V())));cv.points[0].copy(hip).addScaledVector(ax,-.17);cv.points[1].copy(hip).addScaledVector(ax,-.07).addScaledVector(up,-.008);cv.points[2].copy(hip).addScaledVector(ax,.06).addScaledVector(up,-.012);cv.points[3].copy(ch);cv.points[4].copy(nb);cv.points[5].copy(mid);cv.points[6].copy(back);
    const pp=this.bg.attributes.position.array,nn=this.bg.attributes.normal.array;if(!this.fr)this.fr=Array.from({length:NR+1},()=>({p:V(),x:V(),y:V(),d:V()}));let px=v[9].set(1,0,0);
    for(let i=0;i<=NR;i++){const t=i/NR,f=this.fr[i];cv.getPoint(t,f.p);cv.getTangent(t,f.d);f.x.copy(px).addScaledVector(f.d,-px.dot(f.d)).normalize();f.y.crossVectors(f.d,f.x).normalize();px.copy(f.x);const r=this.rad(t)*(1+P.ruf*.10),b=i===0?0:1;
      for(let j=0;j<=NS;j++){const a=j/NS*TAU,c=Math.cos(a),s=Math.sin(a),o=(i*(NS+1)+j)*3,rx=r*.95*b,ry=r*1.04*b,nx=f.x.x*c+f.y.x*s,ny=f.x.y*c+f.y.y*s,nz=f.x.z*c+f.y.z*s;pp[o]=f.p.x+f.x.x*c*rx+f.y.x*s*ry;pp[o+1]=f.p.y+f.x.y*c*rx+f.y.y*s*ry;pp[o+2]=f.p.z+f.x.z*c*rx+f.y.z*s*ry;nn[o]=nx;nn[o+1]=ny;nn[o+2]=nz}}
    this.bg.attributes.position.needsUpdate=this.bg.attributes.normal.needsUpdate=true;
    // bulu badan
    const M=this.m,X=v[10],Y=v[11],Z=v[12],O=v[13],W=v[14];
    for(let i=0;i<this.F.length;i++){const f=this.F[i],fr=this.fr[Math.min(NR,Math.round(f.s*NR))],r=this.rad(f.s)*(1+P.ruf*.10),c=Math.cos(f.a),s=Math.sin(f.a);Y.copy(fr.x).multiplyScalar(c).addScaledVector(fr.y,s);O.copy(fr.p).addScaledVector(Y,r*.985);const tilt=.10+.10*f.j+Math.max(-.08,P.ruf*.30)+(f.wh?.06:0);Z.copy(fr.d).multiplyScalar(-1).addScaledVector(Y,tilt).normalize();X.crossVectors(Y,Z).normalize();Y.crossVectors(Z,X);M.makeBasis(X.multiplyScalar(f.w),Y.multiplyScalar(f.l),Z.multiplyScalar(f.l));M.setPosition(O);this.fi.setMatrixAt(i,M)}this.fi.instanceMatrix.needsUpdate=true;
    // sayap: humerus, lengan, tangan
    const ph=this.flapPh,arm={};for(const sd of[1,-1]){const fold=sd>0?P.fl:P.fr,sp=1-fold,st=this.stl&&fold<.98?this.stl:0;const down=Math.sin(ph),upst=Math.max(0,-Math.cos(ph))*Math.min(1,P.amp/.5); // naik: siku lipat sedikit
      const fx=fold+(1-fold)*upst*.30,fa=-66*D*fold;const p1=fa+(P.el+P.amp*.75*down+st)*sp,p2=p1+(P.amp*.35*Math.sin(ph-.45)-.05)*sp-6*D*fold,p3=p2+(P.amp*.42*Math.sin(ph-1.0)+(P.amp<.05&&air?.10:0))*sp-3*D*fold;
      const A=[lerp(-22,-78,fx),lerp(24,74,fx),lerp(-6,-86,fx)],Ls=[.12*this.K.wl,.165*this.K.wl,.095*this.K.wl],pts=[V().copy(ch).addScaledVector(ax,.035-fold*.005).addScaledVector(up,.052).add(V(sd*.068,0,0))],ds=[],ns=[],ls=[],phs=[p1,p2,p3];
      const tw=(P.amp>.02?Math.cos(ph)*.32*Math.min(1,P.amp/.6):0)*sp; // pusingan sayap: hujung tunduk semasa kepak turun
      for(let k=0;k<3;k++){const lat=V(sd*Math.cos(phs[k]),0,0).addScaledVector(up,Math.sin(phs[k])),nr=V(-sd*Math.sin(phs[k]),0,0).addScaledVector(up,Math.cos(phs[k])),tk=tw*(.3+.5*k),fw=ax.clone().multiplyScalar(Math.cos(tk)).addScaledVector(nr,-Math.sin(tk));nr.crossVectors(fw,lat).multiplyScalar(sd).normalize();const a=A[k]*D;ds.push(lat.clone().multiplyScalar(Math.cos(a)).addScaledVector(fw,Math.sin(a)));ns.push(nr);ls.push([lat,fw]);pts.push(pts[k].clone().addScaledVector(ds[k],Ls[k]))}
      arm[sd]={pts,ds,ns,ls,fold:fx,f0:fold}}
    for(let i=0;i<this.W.length;i++){const f=this.W[i],a=arm[f.sd];let k=f.b,t=f.t;if(f.cov){const u=f.u*2.86+.14;k=Math.min(2,Math.floor(u));t=u-k}
      O.copy(a.pts[k]).lerp(a.pts[k+1],t);Y.copy(a.ns[k]);let lt=a.ls[k][0],fw=a.ls[k][1];if(k<2&&t>.5){W.copy(a.ns[k+1]);Y.lerp(W,(t-.5)).normalize()}
      const an=lerp(f.as,f.af,a.fold)*D;Z.copy(lt).multiplyScalar(Math.cos(an)).addScaledVector(fw,Math.sin(an));Z.addScaledVector(Y,-f.in*a.f0*.9);if(f.cov&&f.of)O.addScaledVector(fw,f.of*(.4+.6*(1-a.f0)));O.addScaledVector(Y,f.y+a.f0*.004);Z.normalize();X.crossVectors(Y,Z).normalize();Y.crossVectors(Z,X);const bend=.5+ (P.amp>.1?-Math.cos(ph)*.9:0)*(1-a.f0)*(k===2?1:.35);M.makeBasis(X.multiplyScalar(f.w),Y.multiplyScalar(f.l*bend||.001),Z.multiplyScalar(f.l));M.setPosition(O);this.wi.setMatrixAt(i,M)}this.wi.instanceMatrix.needsUpdate=true;
    // ekor
    const tb=cv.points[0],ta=lerp(-P.pitch*.06,0,P.fwd)+P.tp;for(let i=0;i<10;i++){const u=(i-4.5)/4.5,an=u*lerp(5,40,P.tail)*D;Z.copy(ax).multiplyScalar(-Math.cos(ta)).addScaledVector(up,Math.sin(ta));Y.copy(up).multiplyScalar(Math.cos(ta)).addScaledVector(ax,Math.sin(ta));W.set(1,0,0);Z.multiplyScalar(Math.cos(an)).addScaledVector(W,Math.sin(an)).normalize();X.crossVectors(Y,Z).normalize();const l=(.405-.045*u*u)*this.K.tl;M.makeBasis(X.multiplyScalar(.068*(.4+.6*this.K.tl)),W.copy(Y).multiplyScalar(l),Z.multiplyScalar(l));O.copy(tb).addScaledVector(ax,.055).addScaledVector(Y,.012-.0022*Math.abs(i-4.5));O.x+=u*.018;M.setPosition(O);this.ti.setMatrixAt(i,M)}this.ti.instanceMatrix.needsUpdate=true;
    // kaki
    for(const l of this.legs){l.ta.visible=l.ft.visible=!(air&&this.K.n==='k'&&P.leg>.9&&P.leg<1.12);const s=l.s,a=v[15].copy(hip).addScaledVector(ax,-.02).addScaledVector(up,-.045);a.x+=s*.048;const f=v[16].set(s*.043,.012,0),lg=P.leg;const tuck=v[17].copy(hip).addScaledVector(ax,-.17).addScaledVector(up,-.075);tuck.x+=s*.04;const reach=v[18].set(s*.05,-.035,.085);if(lg<=1)f.lerp(tuck,lg);else f.copy(tuck).lerp(reach,lg-1);const k=v[19].copy(a).lerp(f,.48);k.addScaledVector(ax,lg<.5?-.03:.0);
      const L1=a.distanceTo(k);l.th.position.copy(a).lerp(k,.45);l.th.quaternion.setFromUnitVectors(v[20].set(0,1,0),v[21].copy(k).sub(a).normalize());l.th.scale.set(.032,L1*.85+.012,.040);const L2=k.distanceTo(f);l.ta.position.copy(k).lerp(f,.5);l.ta.quaternion.setFromUnitVectors(v[20].set(0,1,0),v[21].copy(k).sub(f).normalize());l.ta.scale.set(1,L2,1);l.ft.position.copy(f);l.ft.position.y-=.012;l.ft.rotation.x=lg<=1?lg*1.3:lerp(1.3,-.75,lg-1);if(!air&&lg<.05)l.ft.rotation.x=0}
    this.g.updateMatrixWorld(true);this.head.localToWorld(this.hw.set(0,.02,.02));this.piv.localToWorld(this.bw.copy(hip).addScaledVector(ax,.06))}
}
