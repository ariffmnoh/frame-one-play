// Tempahan gambar: orang minta gambar tertentu, pemain cari di hutan, hantar, dan nampak ke mana gambar itu pergi.
import {$L,BI} from './bahasa.js';
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x,pilih=a=>a[Math.floor(Math.random()*a.length)];
// ---- syarat biasa
const J=n=>[$L`Skor ${n} ke atas`,p=>p.score>=n],TJ=n=>[$L('Tajam'),p=>p.sharp>n],JL=n=>[$L('Nampak jelas'),p=>p.sharp>n],A=(t,r)=>[t,p=>r.test(p.act)];
// ---- orang. mula: bilangan tempahan siap sebelum dia muncul. r: rupa avatar. b: bentuk hasil kerja
export const ORANG={
 tini:{n:'Cikgu Tini',k:$L('Guru Sains di pekan'),mula:0,x:1,b:'poster',r:{bg:'#7fa08a',ku:'#c98f63',td:'#2f5d6b',bj:'#e6d7b5',cm:1}},
 ngelai:{n:'Apai Ngelai',k:$L('Rumah panjang di hulu'),mula:0,x:1.05,b:'ruai',r:{bg:'#b98a4a',ku:'#9a6238',rb:'#e9e6dc',ms:'#e9e6dc',bj:'#7c2f22',tua:1}},
 mei:{n:'Mei Ling',k:$L('Buka kafe baru di pekan'),mula:0,x:1.1,b:'kafe',r:{bg:'#d8a08c',ku:'#efc39d',rb:'#241c1a',pj:1,bj:'#2f3b2f',ap:'#c9b48a'}},
 aiman:{n:'Aiman',k:$L('Lapan tahun, guna telefon Mak'),mula:1,x:.8,b:'skrap',r:{bg:'#6fa3c0',ku:'#c08254',rb:'#1f1714',kc:1,bj:'#d9573a'}},
 bujang:{n:'Bujang',k:$L('Pemandu bot'),mula:2,x:1,b:'papan',r:{bg:'#5f7f86',ku:'#8c5732',rb:'#17120f',tp:'#c9402c',jg:'#17120f',bj:'#d8a53a'}},
 siti:{n:'Siti',k:$L('Pereka batik'),mula:3,x:1.1,b:'batik',r:{bg:'#a7785f',ku:'#b87a4d',td:'#b14a5c',bj:'#23344f'}},
 jeti:{n:'Kak Jeti',k:$L('Inap desa di tepi sungai'),mula:4,x:1.05,b:'poskad',r:{bg:'#8b9a5b',ku:'#a96c42',rb:'#2a1d18',sg:1,bj:'#e08a4a'}},
 hana:{n:'Dr Hana',k:$L('Pengkaji primat'),mula:5,x:1.2,b:'kajian',r:{bg:'#9aa3a8',ku:'#d6a077',td:'#4b5663',bj:'#f2efe6',cm:2}},
 wong:{n:'Encik Wong',k:$L('Pengumpul setem'),mula:7,x:1.1,b:'setem',r:{bg:'#c2b28f',ku:'#e6b58c',rb:'#8f8c86',bt:1,cm:1,bj:'#4a5a78',tua:1}},
 lim:{n:'Uncle Lim',k:$L('Editor majalah Rimba'),mula:9,x:1.35,b:'majalah',r:{bg:'#4d5d4a',ku:'#dfae84',rb:'#5c5751',ms:'#5c5751',cm:2,bj:'#8a3b2c'}}};
// ---- tempahan: s spesies, l tahap, t tajuk pendek, m mesej, k syarat, z balasan, c kapsyen pada hasil, q teka-teki
const T_={
 tini:[
  {s:'p',l:1,t:$L('Pekaka yang jelas'),m:$L('Murid saya tak pernah tengok pekaka betul. Boleh dapatkan satu gambar untuk papan kenyataan kelas?'),k:[J(45)],z:$L('Dah ditampal! Masa rehat tadi semua berkerumun depan papan.'),c:[$L('PEKAKA BUAYA'),$L('Pemburu ikan di tepi sungai')]},
  {s:'u',l:1,t:$L('Kura-kura yang bergerak'),m:$L('Minggu depan topik haiwan bercangkerang. Kura-kura, tapi yang tengah bergerak. Kalau dia sembunyi, murid saya ingat batu.'),k:[A($L('Merangkak, makan atau julur leher'),/jalan|makan|jenguk/),J(45)],z:$L('Ada murid tanya, dia boleh keluar dari cangkerang tak? Tak boleh, cangkerang tu sebahagian tulang dia.'),c:[$L('KURA-KURA'),$L('Rumah yang tak boleh ditinggalkan')]},
  {s:'f',l:2,t:$L('Katak tengah memanggil'),m:$L('Kami belajar macam mana katak memanggil pasangan. Saya perlukan saat tekak dia kembung.'),k:[A($L('Tekak kembung, sedang memanggil'),/laung/),TJ(.5)],z:$L('Satu kelas kembungkan pipi. Riuh.'),c:[$L('SUARA KATAK'),$L('Kenapa tekak dia kembung?')]},
  {s:'f',l:3,t:$L('Katak yang boleh terbang'),m:$L('Ada murid kata katak mana boleh terbang. Saya kata ada yang meluncur dari pokok ke pokok. Sekarang dia nak bukti.'),k:[A($L('Sedang meluncur di udara'),/luncur/),JL(.3)],z:$L('Dia diam lama. Lepas tu dia kata, cikgu, saya nak jadi orang yang ambil gambar ni.'),c:[$L('KATAK TERBANG'),$L('Kaki yang jadi payung terjun')]}],
 ngelai:[
  {s:'k',l:1,t:$L('Seekor kenyalang'),m:$L('Cucu aku kerja di Miri. Dah lama dia tak dengar bunyi kenyalang. Ambilkan satu gambar, aku nak kirim.'),k:[J(45)],z:$L('Dia terus telefon. Katanya gambar tu dah jadi latar telefon dia.'),c:[$L('Untuk cucu di Miri')]},
  {s:'k',l:2,t:$L('Sama paras dengan mata dia'),m:$L('Orang selalu tengok kenyalang dari bawah. Aku nak tengok dari paras mata dia, macam dari atas bukit.'),k:[[$L('Kamera hampir sama paras dengan dia'),p=>Math.abs(p.elev)<8],J(50)],z:$L('Dulu aku panjat pokok nak tengok macam ni. Sekarang lutut dah tak bagi.'),c:[$L('Dari atas bukit')]},
  {s:'k',l:3,t:$L('Kenyalang buka sayap'),m:$L('Kalau dia buka sayap atas dahan, tunggu. Jangan kelam-kabut. Masa tu la paling elok.'),k:[A($L('Regang sayap, kibas atau kepak'),/regang|kibas|kepak/),J(60)],z:$L('Elok. Aku dah gantung di ruai.'),c:[$L('Di ruai, rumah kami')]},
  {s:'k',l:3,t:$L('Kenyalang tengah terbang'),m:$L('Satu lagi. Dia tengah terbang. Bunyi sayap dia sampai ke sini, tapi gambarnya aku belum pernah ada.'),k:[A($L('Sedang terbang'),/terbang|berlepas|mendarat/),TJ(.5)],z:$L('Bila aku tengok gambar ni, aku macam boleh dengar bunyi dia.'),c:[$L('Bunyi sayap dia sampai ke sini')]}],
 mei:[
  {s:'r',l:1,t:$L('Rama-rama untuk dinding kafe'),m:$L('Dinding kafe saya kosong lagi, minggu depan nak buka. Rajah Brooke tu cantik, kan? Seekor pun jadi.'),k:[J(45)],z:$L('Meja bawah gambar ni yang paling laku.')},
  {s:'k',l:2,t:$L('Kenyalang lawan cahaya pagi'),m:$L('Saya nak suasana pagi. Kenyalang, tapi cahaya datang dari belakang dia.'),k:[[$L('Cahaya dari belakang dia'),p=>p.back>.55],J(55)],z:$L('Pelanggan tanya, ini lukisan ke gambar?')},
  {s:'r',l:2,t:$L('Ramai rama-rama sekali gus'),m:$L('Seekor dah cantik. Kalau berkumpul? Saya nak gambar yang buat orang berhenti minum.'),k:[A($L('Empat ekor atau lebih dalam satu gambar'),/ramai/),TJ(.5)],z:$L('Betul-betul ada orang berhenti minum. Saya nampak sendiri.')},
  {s:'p',l:3,t:$L('Saat pekaka terjun'),m:$L('Dinding paling besar saya simpan untuk satu gambar. Saat burung tu masuk atau keluar dari air.'),k:[A($L('Menjunam atau keluar dari air'),/selam|naik/),JL(.3)],z:$L('Saya pasang lampu khas untuk gambar ni.')}],
 aiman:[
  {s:'b',l:1,t:$L('Naga kecil'),m:$L('Hai! Ini Aiman. Ayah kata biawak tu naga kecil. Betul ke? Nak tengok!'),k:[J(45)],z:$L('Tak ada api pun. Tapi ekor dia panjang sangat! Terima kasih!!'),c:[$L('NAGA KECIL!!')]},
  {s:'b',l:2,t:$L('Lidah macam garpu'),m:$L('Cikgu kata naga kecil tu menghidu guna lidah. Lidah dia ada dua hujung macam garpu. Boleh tunjuk?'),k:[[$L('Lidah terjelir'),p=>p.mouth>.45],TJ(.45)],z:$L('Betul la macam garpu! Saya jelir lidah depan cermin, saya punya satu je.'),c:[$L('LIDAH GARPU')]},
  {s:'d',l:2,q:1,t:$L('Teka-teki Aiman'),m:$L('Teka! Kecil, warna merah, boleh berhenti kat udara macam helikopter. Apa dia? Ambil gambar masa dia tengah buat macam tu!'),k:[[$L('Terapung di udara'),p=>p.act!=='hinggap'],JL(.45)],z:$L('YA! Pepatung! Kawan saya semua teka helang.'),c:[$L('HELIKOPTER MERAH')]},
  {s:'t',l:2,q:1,t:$L('Raja yang tak ada kaki'),m:$L('Teka lagi! Dia raja, tapi tak ada kaki. Kalau marah, leher dia jadi lebar. Mak kata jangan dekat sangat tau.'),k:[A($L('Tudung mengembang'),/tudung/),[$L('Lebih 3 meter dari dia'),p=>p.dist>3],TJ(.5)],z:$L('Fuh. Saya letak kat pintu bilik. Kakak saya dah tak berani masuk.'),c:[$L('RAJA ULAR')]}],
 bujang:[
  {s:'c',l:1,t:$L('Buaya untuk papan tanda'),m:$L('Papan tanda lama dah pudar. Budak-budak mandi dekat lubuk tu. Aku perlukan gambar buaya yang betul.'),k:[J(45)],z:$L('Dah pacak. Tadi ada yang baca, terus panggil anak dia naik.'),c:[$L('AWAS BUAYA'),$L('Jangan mandi di sini')]},
  {s:'c',l:2,t:$L('Buaya yang hampir tak nampak'),m:$L('Orang ingat buaya mesti ternganga. Yang bahaya yang diam dalam air, nampak mata dengan hidung je.'),k:[A($L('Terapung, nampak mata dan hidung'),/apung/),TJ(.5)],z:$L('Ini baru orang faham. Sekarang semua tengok air dulu sebelum turun.'),c:[$L('NAMPAK TAK?'),$L('Dia dah nampak kau')]},
  {s:'c',l:2,t:$L('Buaya menganga'),m:$L('Untuk papan di jeti. Dia menganga tu nak sejukkan badan, tapi orang tengok gigi, orang takut. Bagus la.'),k:[[$L('Mulut ternganga'),p=>p.act==='jelir'&&p.mouth>.5],TJ(.45)],z:$L('Berkesan. Aku sendiri terkejut bila lalu.'),c:[$L('AWAS BUAYA'),$L('Tunggu bot di atas jeti')]},
  {s:'c',l:3,t:$L('Buaya masuk ke air'),m:$L('Yang terakhir. Masa dia turun dari tebing. Orang tak percaya badan besar boleh laju macam tu.'),k:[A($L('Menggelongsor ke air'),/lari/),JL(.35)],z:$L('Aku letak di bot. Semua penumpang baru aku suruh tengok dulu.'),c:[$L('LAJU'),$L('Jangan dekati tebing')]}],
 siti:[
  {s:'d',l:1,t:$L('Pepatung merah bertenggek'),m:$L('Saya tengah cari corak baru. Sayap pepatung merah tu macam renda. Masa dia diam.'),k:[A($L('Sedang bertenggek'),/hinggap/),J(45)],z:$L('Dah jadi motif kain. Cuba tengok.')},
  {s:'r',l:2,t:$L('Corak sayap dari dekat'),m:$L('Saya nak salin corak sayap Rajah Brooke tu. Jadi mesti dekat sangat-sangat.'),k:[[$L('Dari bawah 3.5 meter'),p=>p.dist<3.5],TJ(.6)],z:$L('Susah nak dapat corak ni. Tiga kali celup baru jadi.')},
  {s:'u',l:2,t:$L('Garis cangkerang'),m:$L('Kali ni daripada cangkerang. Kura-kura, dekat, sampai nampak garis dia.'),k:[[$L('Dari bawah 3 meter'),p=>p.dist<3],TJ(.55)],z:$L('Garis tu rupanya memang dah sedia jadi corak.')},
  {s:'r',l:3,hd:'baju',t:$L('Rama-rama tengah terbang'),m:$L('Kain terakhir untuk koleksi ni. Saya nak dia tengah melayang, bukan hinggap.'),k:[[$L('Sedang terbang'),p=>p.air||p.act==='terbang'],TJ(.5)],z:$L('Koleksi dah siap. Satu helai saya jahitkan jadi baju untuk kau. Pakai masa ke hutan!')}],
 jeti:[
  {s:'o',l:1,t:$L('Orang utan untuk poskad'),m:$L('Tetamu selalu tanya, betul ke ada orang utan di sini. Saya nak buat poskad, biar gambar yang jawab.'),k:[A($L('Sedang duduk atau makan'),/duduk|makan/),J(45)],z:$L('Tetamu dari Kuching beli lima keping.'),c:[$L('Betul, dia ada di sini')]},
  {s:'b',l:2,t:$L('Biawak berenang'),m:$L('Tetamu terperanjat nampak benda panjang berenang depan chalet. Boleh buat poskad supaya mereka kenal?'),k:[A($L('Sedang berenang'),/renang|naik/),J(50)],z:$L('Sekarang mereka pula yang tercari-cari dia.'),c:[$L('Jiran kami setiap petang')]},
  {s:'p',l:2,t:$L('Pekaka dapat ikan'),m:$L('Setiap pagi ada pekaka depan serambi saya. Saya nak masa dia dapat ikan.'),k:[[$L('Ada ikan di paruh'),p=>!!p.fish],JL(.4)],z:$L('Saya tulis di belakang poskad: di sini, semua orang dapat sarapan.'),c:[$L('Sarapan di tepi sungai')]},
  {s:'o',l:3,t:$L('Bunyi dari dalam hutan'),m:$L('Tetamu tanya bunyi apa yang kuat sangat pagi tadi. Saya tahu, tapi saya nak tunjuk. Masa dia tengah melaung.'),k:[A($L('Sedang melaung'),/laung/),TJ(.5)],z:$L('Poskad ni habis dulu. Semua orang nak bawa balik cerita dia.'),c:[$L('Suara yang bangunkan kami')]}],
 hana:[
  {s:'m',l:1,t:$L('Monyet belanda'),m:$L('Saya perlu kenal setiap individu dalam kumpulan ini. Satu gambar yang jelas sudah cukup untuk mula.'),k:[J(45)],z:$L('Jelas. Yang ini saya namakan J1.'),c:[$L('Rajah 1. Individu J1 di Tebing Seberang.')]},
  {s:'m',l:2,t:$L('Apa yang monyet belanda makan'),m:$L('Pemakanan mereka penting untuk kajian saya. Ambil masa dia sedang makan.'),k:[A($L('Sedang makan'),/makan/),J(55)],z:$L('Daun muda. Rekod yang bagus, saya masukkan sebagai Rajah 2.'),c:[$L('Rajah 2. J1 memakan daun muda.')]},
  {s:'o',l:2,t:$L('Muka orang utan'),m:$L('Bentuk muka membantu saya mengenal setiap orang utan. Dekat, muka ke arah kamera, tapi jangan sampai dia terganggu.'),k:[[$L('Memenuhi bingkai, 8% ke atas'),p=>p.area>=.08],[$L('Muka ke arah kau'),p=>p.face>.3],TJ(.6)],z:$L('Pipi selebar ini tanda jantan dewasa. Terima kasih kerana jaga jarak.'),c:[$L('Rajah 3. Jantan dewasa dengan pipi lebar.')]},
  {s:'m',l:3,t:$L('Taring yang jarang nampak'),m:$L('Taring monyet belanda besar, tapi susah dirakam. Biasanya nampak bila dia menguap.'),k:[A($L('Sedang menguap'),/nguap/),[$L('Nampak taring'),p=>p.mouth>.45]],z:$L('Dua musim saya tunggu gambar macam ini.'),c:[$L('Rajah 4. Taring kelihatan semasa menguap.')]},
  {s:'o',l:3,t:$L('Cara orang utan bergerak'),m:$L('Bab terakhir, tentang pergerakan. Saya perlukan dia sedang bergayut pada akar.'),k:[A($L('Bergayut di akar'),/lompat/),JL(.4)],z:$L('Kertas kajian diterima. Nama kau ada dalam ruangan penghargaan.'),c:[$L('Rajah 5. Bergayut antara dua pokok.')]}],
 wong:[
  {s:'f',l:1,t:$L('Katak untuk setem'),m:$L('Saya buat setem kenangan untuk kelab kecil kami. Keping pertama, katak terbang. Kecil pun tak apa, asal terang.'),k:[J(45)],z:$L('Tiga puluh keping, tiga puluh orang berebut.'),c:['1/4']},
  {s:'u',l:2,t:$L('Leher kura-kura'),m:$L('Keping kedua, kura-kura. Masa dia julurkan leher, macam tengah mengintai.'),k:[A($L('Leher terjulur'),/jenguk/),TJ(.5)],z:$L('Ahli kelab paling tua kata, inilah muka dia setiap pagi.'),c:['2/4']},
  {s:'p',l:2,t:$L('Pekaka, penuh bingkai'),m:$L('Pekaka pula. Setem ni kecil, jadi dia mesti besar dalam gambar.'),k:[[$L('Memenuhi bingkai, 5% ke atas'),p=>p.area>=.05],TJ(.6)],z:$L('Biru sayap dia keluar betul-betul.'),c:['3/4']},
  {s:'t',l:3,t:$L('Raja untuk keping terakhir'),m:$L('Keping terakhir mesti raja. Tedung selar, tudung terbuka, cahaya cantik. Jangan ambil risiko.'),k:[A($L('Tudung mengembang'),/tudung/),[$L('Lebih 3 meter dari dia'),p=>p.dist>3],J(65)],z:$L('Siri lengkap. Album pertama saya simpan untuk kau.'),c:['4/4']}],
 lim:[
  {s:'k',l:2,t:$L('Potret untuk muka depan'),m:$L('Saya perlu muka depan bulan ni. Kenyalang, dekat, mata mesti tajam. Kalau mata tak tajam, saya tak boleh cetak.'),k:[[$L('Memenuhi bingkai, 10% ke atas'),p=>p.area>=.10],[$L('Muka nampak'),p=>p.face>.3],TJ(.62)],z:$L('Cetakan habis minggu pertama.'),c:[$L('Penjaga langit Borneo')]},
  {s:'k',l:3,t:$L('Buah di udara'),m:$L('Ada pembaca tulis surat. Dia kata kenyalang lambung buah sebelum telan. Betul ke? Tunjuk pada dia.'),k:[A($L('Buah di udara, sebelum ditangkap'),/lambung/),TJ(.45)],z:$L('Surat pembaca bulan ni semua pasal gambar kau.'),c:[$L('Lambung, tangkap, telan')]},
  {s:'m',l:3,t:$L('Di tengah lompatan'),m:$L('Edisi khas, haiwan yang melompat. Monyet belanda, tengah udara. Saya tahu susah, sebab tu saya cari kau.'),k:[[$L('Di tengah lompatan'),p=>!!p.air2||p.act==='lompat'],JL(.35)],z:$L('Orang ingat gambar ni dibuat dengan komputer. Saya kata, tanya dia berapa lama dia tunggu.'),c:[$L('Lompat dulu, fikir kemudian')]},
  {s:'*',l:3,t:$L('Muka depan, kau yang pilih'),m:$L('Edisi ulang tahun. Kali ni saya tak bagi arahan. Apa-apa haiwan, asal orang berhenti depan rak.'),k:[J(80)],z:$L('Inilah muka depan terbaik majalah ni.'),c:[$L('Edisi ulang tahun')]}]};
const SEMUA={};for(const w in T_)T_[w].forEach((o,i)=>{o.id=w+(i+1);o.w=w;o.i=i;SEMUA[o.id]=o});export {SEMUA as TEMPAH};
const UPAH=[0,16,38,78],GRED=[$L('Boleh pakai'),$L('Cantik'),$L('Luar biasa')],GP=[1,1.35,1.9];
export const gred=s=>s>=78?2:s>=62?1:0;
const LAGI=[$L('Yang dulu dah cantik. Tapi saya rasa kau boleh dapat yang lagi baik.'),$L('Orang masih tanya pasal gambar kau yang dulu. Ada yang lebih baik tak?')];

export class Tempahan{
  // S, save, el, SP, tx, RM
  constructor(o){Object.assign(this,o);const S=this.S;const t=S.tp=S.tp||{};for(const[k,v]of[['n',0],['a',[]],['h',{}],['hs',[]],['r',0]])t[k]=t[k]??v;t.a=t.a.filter(a=>SEMUA[a.id]);this.pen()}
  get t(){return this.S.tp}
  def(a){return SEMUA[a.id]}
  // ---- penuhkan tiga slot. Setiap slot spesies berbeza, dan tahap naik ikut pengalaman
  pen(){const t=this.t,n=t.n,had=n<3?1:n<8?2:3;let baru=0;for(let q=0;q<9&&t.a.length<3;q++){const pakai=t.a.map(a=>SEMUA[a.id]),sp=pakai.map(o=>o.s),L=[];for(const w in T_){if(ORANG[w].mula>n||pakai.some(o=>o.w===w))continue;const h=t.h[w]||0,o=T_[w][h];if(o){if(o.l<=had&&!sp.includes(o.s))L.push([o,4+(w===t.akhir?-3:0)])}else for(const o of T_[w])if(!sp.includes(o.s)&&o.s!=='*')L.push([o,.35,1])}
      if(!L.length){for(const w in T_)if(!pakai.some(o=>o.w===w))for(const o of T_[w])if(!sp.includes(o.s)&&o.l<=had&&(t.h[w]||0)>o.i)L.push([o,1,1])}if(!L.length)break;let r=Math.random()*L.reduce((s,a)=>s+a[1],0),P=L[0];for(const a of L)if((r-=a[1])<=0){P=a;break}const[o,,lg]=P,a={id:o.id,t:Date.now(),rm:Math.round(UPAH[o.l]*ORANG[o.w].x*(.92+Math.random()*.2))};if(lg){a.lg=1;a.sk=Math.min(90,(t.sk?.[o.id]||50)+3)}
      if(n>=4&&!lg&&o.l<3&&!t.a.some(b=>b.cp)&&Math.random()<.22){a.cp=1;a.rm=Math.round(a.rm*1.6)}t.a.push(a);baru++}if(baru)this.save();return baru}
  syarat(a){const o=SEMUA[a.id];return a.lg?[...o.k,[$L`Lebih baik daripada dulu, skor ${a.sk} ke atas`,p=>p.score>=a.sk]]:o.k}
  // ---- semasa menangkap gambar: pulangkan yang cukup syarat, dan yang hampir
  nilai(p){const ok=[],dekat=[];if(p.hit)for(const a of this.t.a){const o=SEMUA[a.id];if(o.s!=='*'&&o.s!==p.sp)continue;if(o.q)a.bk=1;const x=this.syarat(a).filter(k=>!k[1](p));x.length?dekat.push([a,x.map(k=>k[0])]):ok.push(a)}return{ok,dekat}}
  spesies(){return this.t.a.map(a=>[a,SEMUA[a.id].s]).filter(q=>q[1]!=='*')}
  // senarai ringkas untuk panel dalam hutan
  senarai(){return this.t.a.map(a=>{const o=SEMUA[a.id];const tk=o.q&&!a.bk;return{tp:a,id:a.id,n:ORANG[o.w].n,t:this.tajuk(a),sp:tk||o.s==='*'?'':this.SP[o.s].n,p:tk?'':this.syarat(a).map((k,i)=>i?k[0][0].toLowerCase()+k[0].slice(1):k[0]).join(', ')}})}
  tajuk(a){const o=SEMUA[a.id];return o.t}
  // gambar dalam album yang cukup syarat untuk tempahan ini
  async calon(a,S_){const L=S_||await this.tx('readonly',s=>s.getAll())||[];return L.filter(p=>p.tp?.includes(a.id+':'+a.t)).sort((x,y)=>y.score-x.score)}
  // tempahan segera hanya tunggu satu kali keluar
  pulang(ada){const t=this.t,L=t.a.filter(a=>a.cp&&!ada.includes(a.id));if(L.length){t.a=t.a.filter(a=>!L.includes(a));this.pen();this.save()}return L}
  tukar(a){this.t.a=this.t.a.filter(b=>b!==a);const h=this.t.akhir;this.t.akhir=SEMUA[a.id].w;this.pen();this.t.akhir=h;this.save()}
  async hantar(a,p){const t=this.t,o=SEMUA[a.id],g=gred(p.score),rm=Math.round(a.rm*GP[g]);t.a=t.a.filter(b=>b!==a);t.n++;t.r++;t.akhir=o.w;if(!a.lg)t.h[o.w]=(t.h[o.w]||0)+1;t.sk=t.sk||{};t.sk[o.id]=Math.max(t.sk[o.id]||0,p.score);this.S.rm+=rm;this.S.pts+=o.l*18;const e={id:o.id,p:p.id,th:p.th,g,rm,s:p.score,t:Date.now(),sp:p.sp,fx:p.fx,fy:p.fy,ar:p.ar};t.hs.unshift(e);if(t.hs.length>36)t.hs.length=36;if(o.hd==='baju')t.baju=e.t;if(p.id)await this.tx('readwrite',s=>s.put({...p,hnt:1}));this.pen();this.save();return{o,g,rm,e,asas:a.rm}}
}
export {GRED,LAGI};

// ---- avatar: muka ringkas dilukis dengan SVG
const gelap=(h,k)=>{const n=parseInt(h.slice(1),16);return'#'+[16,8,0].map(s=>Math.round(clamp((n>>s&255)*k,0,255)).toString(16).padStart(2,'0')).join('')};
export function avatar(w){const r=ORANG[w].r,k=r.ku,g=gelap(k,.80),kc=r.kc?1:0,cy=kc?33:29,rw=kc?12.5:12,rh=kc?13:14.5,I=gelap(k,.32);let s=`<circle cx="32" cy="32" r="32" fill="${r.bg}"/>`;
  if(r.pj)s+=`<path d="M17 30c0-15 7-20 15-20s15 5 15 20v17H17Z" fill="${r.rb}"/>`;if(r.sg)s+=`<circle cx="32" cy="9.500" r="6" fill="${r.rb}"/>`;
  s+=`<path d="M8 66c0-13 9-18 24-18s24 5 24 18Z" fill="${r.bj}"/>`;if(r.ap)s+=`<path d="M23 50h18l2 16H21Z" fill="${r.ap}"/><path d="M23 50l2-4M41 50l-2-4" stroke="${r.ap}" stroke-width="2.200"/>`;
  if(r.td)s+=`<path d="M13 58c-1-6 3-8 4-15-2-19 4-31 15-31s17 12 15 31c1 7 5 9 4 15-6 5-32 5-38 0Z" fill="${r.td}"/><path d="M20 46c6 7 18 7 24 0 1 6-3 12-12 12s-13-6-12-12Z" fill="${gelap(r.td,.82)}"/>`;else s+=`<path d="M27 40h10v9c-2 4-8 4-10 0Z" fill="${g}"/><path d="M${32-rw} ${cy+1}a3 3.500 0 1 0 1 6M${32+rw} ${cy+1}a3 3.500 0 1 1-1 6" fill="${k}"/>`;
  s+=`<ellipse cx="32" cy="${cy+1}" rx="${rw}" ry="${rh}" fill="${k}"/><path d="M32 ${cy+1+rh}a${rw} ${rh} 0 0 0 ${rw} -${rh}c-2 7-6 11-12 ${rh-3}Z" fill="${g}" opacity=".38"/>`;
  if(r.jg)s+=`<path d="M${32-rw+.6} ${cy+4}c1 9 6 12.500 ${rw-.6} 12.500s${rw-1.600}-3.500 ${rw-.6}-12.500c-2 4-5 4.500-${rw-.6} 4.500s-9-.5-${rw-.6}-4.500Z" fill="${r.jg}" opacity=".9"/>`;
  if(r.rb&&!r.pj&&!r.tp)s+=r.bt?`<path d="M20 30c-2-7 0-11 3-13-1 5 0 8-1 13ZM44 30c2-7 0-11-3-13 1 5 0 8 1 13Z" fill="${r.rb}"/>`:`<path d="M${32-rw-.6} ${cy}c-1.500-12 4-17.500 ${rw+.6}-17.500s14 5.500 ${rw+.6} 17.500c-2-5-4-8-7-9.500-5 2.500-12 2.500-16 .5-2 2-3 5-3.800 9Z" fill="${r.rb}"/>`;
  if(r.pj)s+=`<path d="M19.500 30c0-10 5-15 12.500-15s12.500 5 12.500 15c-3-3-4-6-5-9-5 3-13 4-16 3-2 1.500-3 3-4 6Z" fill="${r.rb}"/>`;
  if(r.tp)s+=`<path d="M18.500 23c0-9 6-13 13.500-13s13.500 4 13.500 13c-9-2.500-18-2.500-27 0Z" fill="${r.tp}"/><path d="M18 23.500c9-3 19-3 28 0 4 1 6 2.500 6 4-9-3.500-25-4.500-34-1.500Z" fill="${gelap(r.tp,.72)}"/>`;
  const ey=cy+1.500;s+=`<path d="M${32-6.500} ${ey}q1.500-1.600 3 0M${32+3.500} ${ey}q1.500-1.600 3 0" stroke="${I}" stroke-width="1.900" fill="none" stroke-linecap="round"/><path d="M${32-7.500} ${ey-4.500}q2.500-1.800 4.500-.5M${32+3} ${ey-5}q2-1.300 4.500.5" stroke="${r.tua?'#d9d5ca':r.rb&&!r.td?r.rb:I}" stroke-width="1.500" fill="none" stroke-linecap="round"/><path d="M32 ${ey+2}q1.600 2.600-.6 3.200" stroke="${g}" stroke-width="1.300" fill="none" stroke-linecap="round"/><path d="M27.500 ${ey+8}q4.500 ${kc?5:3.600} 9 0" stroke="${I}" stroke-width="1.700" fill="${kc?'#fff8ec':'none'}" stroke-linecap="round"/>`;
  if(r.ms)s+=`<path d="M25.500 ${ey+7.500}c2-3 5-2.600 6.500-1.400 1.500-1.200 4.500-1.600 6.500 1.400-2 .4-4 .6-6.500-.2-2.500.8-4.500.6-6.500.2Z" fill="${r.ms}"/>`;
  if(r.cm)s+=`<g fill="none" stroke="${r.cm===2?'#1c1b14':'#6b4a2c'}" stroke-width="1.300">${r.cm===2?`<rect x="22.500" y="${ey-3.500}" width="8" height="6.500" rx="2"/><rect x="33.500" y="${ey-3.500}" width="8" height="6.500" rx="2"/>`:`<circle cx="26.700" cy="${ey-.4}" r="4.300"/><circle cx="37.300" cy="${ey-.4}" r="4.300"/>`}<path d="M30.700 ${ey-1}h2.600"/></g>`;
  return`<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="av-${w}"><circle cx="32" cy="32" r="32"/></clipPath></defs><g clip-path="url(#av-${w})">${s}</g></svg>`}

// ---- potongan gambar mengikut kedudukan haiwan. a: nisbah lebar/tinggi bekas, z: berapa rapat
export function potong(e,url,q,a=1.5,z=3.4){const w=clamp(Math.sqrt(q.ar||.05)*z,.40,1),W=Math.min(w,1,a/1.5),H=W*1.5/a,k=H>1?1/H:1,cw=W*k,ch=H*k,x=clamp((q.fx??.5)-cw/2,0,1-cw),y=clamp((q.fy??.5)-ch*.48,0,1-ch);e.style.backgroundImage=`url(${url})`;e.style.backgroundSize=`${100/cw}% ${100/ch}%`;e.style.backgroundPosition=`${cw>=.999?50:x/(1-cw)*100}% ${ch>=.999?50:y/(1-ch)*100}%`;return e}
// ---- batik: corak dibuat daripada gambar sebenar pemain. Garis cerah meniru garis lilin canting
const muat=u=>new Promise((ok,x)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=x;i.src=u});
export async function kainBatik(url,q,N=512){const i=await muat(url),s=Math.max(.24,Math.min(.62,Math.sqrt(q.ar||.05)*1.9)),w=i.width,h=i.height,c=s*w,x=clamp((q.fx??.5)*w-c/2,0,w-c),y=clamp((q.fy??.5)*h-c/2,0,Math.max(0,h-c)),m=160,k=document.createElement('canvas');k.width=k.height=m;const g=k.getContext('2d',{willReadFrequently:true});g.filter='blur(.6px)';g.drawImage(i,x,y,c,Math.min(c,h),0,0,m,m);g.filter='none';const d=g.getImageData(0,0,m,m),L=new Float32Array(m*m),r=new Float32Array(m*m);for(let j=0;j<m*m;j++){const a=d.data;L[j]=(a[j*4]*.4+a[j*4+1]*.45+a[j*4+2]*.15)/255;r[j]=(a[j*4]-a[j*4+1])/255}const u=[...L].sort((a,b)=>a-b),t=[.30,.62,.86].map(f=>u[Math.floor(f*u.length)]),P=[[24,38,68],[122,52,30],[206,146,52],[240,226,196]];
  for(let Y=0;Y<m;Y++)for(let X=0;X<m;X++){const j=Y*m+X,l=L[j],e=Math.hypot(L[Math.min(m*m-1,j+1)]-L[Math.max(0,j-1)],L[Math.min(m*m-1,j+m)]-L[Math.max(0,j-m)]);let p=P[l<t[0]?0:l<t[1]?1:l<t[2]?2:3];const R=Math.hypot(X/m-.5,Y/m-.5)*2,v=R>.93;if(e>.17)p=P[3];if(v)p=R<1?P[3]:P[0];const n=.93+.12*Math.random();for(let z=0;z<3;z++)d.data[j*4+z]=Math.min(255,p[z]*n);d.data[j*4+3]=255}g.putImageData(d,0,0);
  const o=document.createElement('canvas');o.width=o.height=N;const O=o.getContext('2d');O.fillStyle='#182644';O.fillRect(0,0,N,N);const T=N/2,bulat=(cx,cy,r,f)=>{O.save();O.translate(cx,cy);O.scale(f,1);O.beginPath();O.arc(0,0,r,0,7);O.clip();O.drawImage(k,-r,-r,2*r,2*r);O.restore()};for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])bulat(a*T+T/2,b*T+T/2,T*.42,(a+b)%2?-1:1);
  // bunga kecil di celah, berulang tanpa sambungan
  O.lineWidth=N/256;for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){const X=a*T,Y=b*T;for(let p=0;p<8;p++){const an=p*Math.PI/4;O.fillStyle=p%2?'#ce9234':'#a8452a';O.beginPath();O.ellipse(X+Math.cos(an)*T*.085,Y+Math.sin(an)*T*.085,T*.06,T*.024,an,0,7);O.fill();O.strokeStyle='#f0e2c4';O.stroke()}O.fillStyle='#f0e2c4';O.beginPath();O.arc(X,Y,T*.022,0,7);O.fill()}O.fillStyle='#f0e2c4';for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let p=0;p<28;p++){const an=p/28*6.283;O.beginPath();O.arc(a*T+T/2+Math.cos(an)*T*.46,b*T+T/2+Math.sin(an)*T*.46,N/330,0,7);O.fill()}return o}
// ---- hasil kerja: di mana gambar itu dipakai. Dilukis pada saiz asas 360 x 240 dan dibesarkan ikut ruang
export function hasilKerja(el,e,url,SP){const o=SEMUA[e.id],w=o.w,b=ORANG[w].b,c=o.c||[],G=el('div','hk_ hk-'+b),f=(k,a,z)=>potong(el('div','q-'+k),url,e,a,z),q=(k,t)=>el('div',k&&'q-'+k,t),sp=e.sp||o.s,L=SP[sp]?.l||'';
  if(b==='poster'){const p=q('kt');p.append(q('jd',c[0]),f('ft',1.62),q('kp',c[1]),q('ti a'),q('ti b'));G.append(p)}
  else if(b==='ruai'){const p=q('bk');p.append(f('ft',1.5,3.8));G.append(q('tk'),p,q('nm',c[0]))}
  else if(b==='kafe'){const p=q('bk'),m=q('mt');m.append(f('ft',1.4,3.8));p.append(m);G.append(q('lp'),p,q('mj'),q('cw'))}
  else if(b==='skrap'){const p=q('po');p.append(f('ft',1.25));G.append(p,q('ts',c[0]),q('sl a'),q('sl b'),q('bt'))}
  else if(b==='papan'){const p=q('kt'),t=q('tk');t.append(q('jd',c[0]),q('kp',c[1]));p.append(f('ft',1),t);G.append(q('tg a'),q('tg b'),p)}
  else if(b==='poskad'){const p=q('kt');p.append(f('ft',1.55,4.2),q('jd',$L('Salam dari Sarawak')),q('kp',c[0]));G.append(q('bl'),p)}
  else if(b==='kajian'){const p=q('kt'),l=n=>{const d=q('ln');for(let i=0;i<n;i++)d.append(q(''));return d};const a=q('kl'),d=q('kl');a.append(q('jd',L),l(26));d.append(f('ft',1.35,3.6),q('kp',c[0]),l(12));p.append(a,d);G.append(p)}
  else if(b==='setem'){const p=q('kt'),d=q('dl');d.append(f('ft',1.32,2.7),q('jd',SP[sp]?.n||''),q('kp',L),q('hg',c[0]));p.append(d);G.append(p,q('cp'))}
  else if(b==='majalah'){const p=f('kt',.74,3.4);p.append(q('jd','RIMBA'),q('kp',c[0]),q('no',$L`Bil. ${14+o.i}`),q('br'));G.append(p)}
  else if(b==='batik'){const p=q('kn');G.append(p,q('bh'));kainBatik(url,e).then(k=>{const u=k.toDataURL('image/jpeg',.86);p.style.backgroundImage=`url(${u})`;p.classList.add('siap')}).catch(()=>{})}
  return G}
