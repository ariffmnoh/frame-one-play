// Ikan peliharaan membesar bila kenyang. Kadarnya ikut bentuk von Bertalanffy: laju masa kecil, makin perlahan bila hampir saiz penuh spesiesnya.
// Dipercepatkan berbanding ikan ternak sebenar supaya perubahan nampak dalam beberapa hari. Ikan dalam peti ais tak membesar.
import {IKAN} from './ikan.js';
const JAM=36e5,KY=6,R0=.0105; // jam kenyang selepas makan penuh, pertambahan sejam kenyang bagi ikan yang masih sangat kecil
export const bulatKg=w=>+w.toFixed(w<10?2:1);
// had: panjang paling besar yang muat dalam tempat dia sekarang (cm). Pulangkan true bila berat yang ditunjuk berubah
export function tumbuh(f,had,kini=Date.now()){if(f.kg0==null){f.kg0=f.kg;f.cm0=f.cm}if(!f.w)f.w=f.kg;const tb=f.tb||f.mk||kini;f.tb=kini;f.sm=had>0&&f.cm>=had-.5?1:0;if(f.loc!=='aq'||!f.mk||!f.kn)return false;const a=Math.max(tb,f.mk),b=Math.min(kini,f.mk+f.kn*KY*JAM),j=(b-a)/JAM;if(!(j>0))return false;const mx=IKAN[f.k].w[1],hw=had>0?f.kg0*Math.pow(had/f.cm0,3):1e9,kg=f.kg;f.w=Math.max(f.w,Math.min(f.w*(1+R0*Math.max(0,1-Math.cbrt(f.w/mx))*Math.min(j,KY)),hw));f.kg=bulatKg(Math.max(f.w,f.kg0));f.cm=Math.max(f.cm,Math.round(f.cm0*Math.cbrt(f.w/f.kg0)));return f.kg!==kg}
