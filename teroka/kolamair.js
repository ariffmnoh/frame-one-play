// Kolam berisi ikan: dipakai oleh halaman rumah dan oleh kolam di dalam peta hutan
import * as T from 'three';
import {Akuarium,air,pasirTx} from './akuarium.js';
import {DP,KM,PENUH,tanah} from './kolam.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
export const kulitBatu=()=>{const g=new T.IcosahedronGeometry(1,3),p=g.attributes.position,v=V();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=1+.13*Math.sin(v.x*3.1+1)*Math.sin(v.y*2.7+2)+.09*Math.sin(v.z*4.3+v.x*2)+.04*Math.sin(v.y*9+v.z*7),q=Math.pow(Math.abs(v.x)**2.6+Math.abs(v.y)**2.6+Math.abs(v.z)**2.6,-1/2.6);v.multiplyScalar(n*lerp(1,q,.5));p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g};
// ---- kolam: ikan, makanan dan fizik renang sama seperti akuarium, tapi lantainya tanah yang digali
export class Kolam extends Akuarium{
  constructor(S,geo,lo){Kolam.geo=geo;super(S,KM,[6.4,(DP+PENUH)/.935,4.3],V(0,-DP,0),{lo});this.U.uK.value.set(.36,.30,.62);this.U.uW.value=.9;this.U.uWr.value.set(.052,.060,.020)}
  susun(){this.sel=.06;this.k=2.4;this.batu=[[-1.35,-.75,.24,.15,.19,.4],[-1.02,-.98,.15,.10,.12,1.2],[1.55,-.70,.20,.13,.17,.9]].map(([x,z,a,b,c,yw])=>({t:'e',c:V(x,this.dasar(x,z)+b*.35,z),r:V(a,b,c),yw}));this.kayu=[];this.hal=[...this.batu];for(const o of this.batu){o.co=Math.cos(o.yw);o.si=Math.sin(o.yw)}}
  dasar(x,z){return DP+tanah(x,z,1)}
  rupa({std,add,U}){const[a,b]=pasirTx(),m=air(std({map:a,bumpMap:b,bumpScale:2,roughness:.92,color:0x9a8468,vertexColors:true}),U,'pasir'),o=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{o(s,r);s.fragmentShader=s.fragmentShader.replace('void main() {','void main() {if(wA.y>uS)discard;')};m.customProgramCacheKey=()=>'dasarkolam';this.lantai=new T.Mesh(Kolam.geo.dasar,m);this.S.add(this.lantai);
    const g=kulitBatu(),bt=air(std({color:0xffffff,roughness:.7,vertexColors:true}),U,'batu');g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.85),3));for(const q of this.batu){const e=new T.Mesh(g,bt);e.position.copy(q.c);e.scale.copy(q.r);e.rotation.y=q.yw;this.G.add(e)}
    this.ak={x:-1.9,z:-.6};this.zr=[];this.zg={attributes:{position:{array:[]}}};this.butir(add,std,U)}
  gelembung(p,n,r=.0016){super.gelembung(p,n,r*2.2)}
  beri(x=null,n){const a=this.pel.length;super.beri(x,Math.min(36,10+3*this.ikanL.length));for(const b of this.pel.slice(a)){b.r*=2.6;b.p.x+=(Math.random()-.5)*.55;b.p.z=clamp(b.p.z+.35+(Math.random()-.5)*.45,-1.3,1.3);b.p.y+=.35}}
  buang(){this.S.remove(this.lantai);super.buang()}
}
