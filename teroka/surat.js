// Surat misi: siapa yang menulis, di atas kertas apa, dan apa yang dia minta. Kunci sama dengan id misi dalam main.js
import {$L} from './bahasa.js';
// sp: sampul (udara = jalur merah biru, coklat = kertas pembungkus, krim), kt: kertas, st: gambar setem
export const PENULIS={
  ros:{n:'Kak Ros',k:$L('Warung Selera Sungai'),sp:'coklat',kt:'resit',st:'cili'},
  usop:{n:'Pak Usop',k:$L('Kedai makan tepi jeti'),sp:'coklat',kt:'polos',st:'perahu'},
  tini:{n:'Cikgu Tini',k:$L('Kelab Alam sekolah'),sp:'udara',kt:'garis',st:'daun'},
  lim:{n:'Uncle Lim',k:$L('Kedai alat pancing'),sp:'krim',kt:'resit',st:'kail'},
  apai:{n:'Apai Ngelai',k:$L('Rumah panjang di hulu'),sp:'krim',kt:'lama',st:'kenyalang'},
  bujang:{n:'Bujang',k:$L('Tukang perahu'),sp:'udara',kt:'lama',st:'perahu'},
  senah:{n:'Makcik Senah',k:$L('Jiran sebelah hilir'),sp:'krim',kt:'bunga',st:'bunga'},
  din:{n:'Abang Din',k:$L('Pemandu bot'),sp:'udara',kt:'polos',st:'ikan'},
  siti:{n:'Siti',k:$L('Darjah enam'),sp:'udara',kt:'garis',st:'ikan'},
  jeti:{n:'Kak Jeti',k:$L('Gerai ikan di pasar'),sp:'coklat',kt:'resit',st:'ikan'}};
export const SURAT={
  Fp0:['siti',$L('Cikgu suruh kami bawa seekor ikan yang boleh bernafas di udara. Kata ayah, puyu memang boleh. Saya dah cuba sendiri, tapi asyik dapat lumpur. Boleh tolong carikan?')],
  Fg0:['ros',$L('Esok ada orang tempah tengadak masak tempoyak, tapi peti ais akak kosong. Seekor pun jadilah. Dia suka air di tepi yang ada pokok rendah.')],
  Fk0:['usop',$L('Budak-budak minta keli berlada. Ikan tu duduk di dasar, jadi biar umpan kau turun sampai bawah. Jangan gopoh.')],
  Fh1:['senah',$L('Menantu makcik baru bersalin. Orang tua-tua di sini masak sup haruan untuk dia. Cari di air yang tenang dekat rumpai. Dia tahu menunggu, kau pun kena sabar.')],
  Fl0:['tini',$L('Kelab kami sedang mengira ikan muda di sungai. Kalau kau naikkan yang belum matang, lepaskan dia semula. Dia sempat bertelur, dan tahun depan kita semua yang untung.')],
  Fg2:['ros',$L('Ada rombongan sepuluh orang nak datang makan. Tengadak kecil tak cukup sepinggan. Akak perlukan seekor yang sekilo ke atas.')],
  Fs1:['din',$L('Kawan aku tak percaya sebarau masih ada di sungai ni. Aku dah penat bercerita. Kau naikkan seekor, biar dia diam.')],
  Fb1:['usop',$L('Baung asam pedas paling laku bila hujan. Langit dah gelap sejak pagi. Kau pancing dekat dasar, seekor pun cukup untuk satu periuk.')],
  Fc1:['lim',$L('Pelanggan aku semua cari umpan mahal. Aku kata, cacing yang digali sendiri pun boleh dapat ikan. Tolong buktikan aku betul.')],
  Fk1:['siti',$L('Saya kena timbang ikan untuk projek sains. Penimbang sekolah cuma tepat kalau ikan tu sekilo ke atas. Ikan apa pun boleh, janji berat.')],
  Fm1:['tini',$L('Minggu lepas murid saya jumpa botol tersangkut pada akar. Kalau kail kau terkena sampah, jangan campak balik. Bawa naik, satu pun dah membantu.')],
  Fx1:['siti',$L('Kami buat cabaran di sekolah: lima sampah seorang. Saya dah cukup lima. Cikgu kata orang dewasa pun boleh masuk. Giliran kau pula!')],
  Fx2:['apai',$L('Denai ke rumah kami makin kotor. Cucu aku main di situ setiap petang. Kutip sepuluh sampah sepanjang jalan kau, itu dah besar maknanya bagi kami.')],
  Fd1:['senah',$L('Makcik nak buat keropok untuk kenduri. Isi belida paling sedap, tapi tangan makcik dah tak kuat menarik. Dia suka keluar bila cahaya redup.')],
  Fw1:['jeti',$L('Pelanggan tetap aku tanya jelawat hampir setiap hari. Ikan tu suka buah yang jatuh ke air, jadi cuba di bawah pokok yang tengah berbuah.')],
  Ft1:['din',$L('Ada toman mengejar anak ikan dekat jeti. Setiap kali aku lalu, air berderau. Naikkan dia seekor. Hati-hati dengan gigi dia.')],
  Fs2:['lim',$L('Gambar sebarau di dinding kedai aku dah pudar. Aku nak gantung yang baru, dua kilo ke atas. Kau yang tangkap, aku yang bingkaikan.')],
  Fb2:['usop',$L('Semalam ada orang bercerita baung dia empat kilo. Semua orang angguk, aku seorang tak percaya. Kau bawa yang dua kilo pun aku dah puas hati.')],
  Fj1:['bujang',$L('Aku dah jarang naik ke Jeram Hulu sejak lutut aku sakit. Pergi naikkan seekor ikan di sana. Lepas tu cerita pada aku macam mana airnya sekarang.')],
  Fl1:['siti',$L('Saya tengah belajar melukis ikan yang melompat, tapi lukisan saya nampak macam pisang. Lawan seekor sampai dia melompat, kemudian naikkan. Saya nak dengar rupa dia.')],
  Fu1:['jeti',$L('Ketutu mahal sebab susah dapat. Siang hari dia menyorok dan hampir tak bergerak. Kalau kau berjaya naikkan seekor, aku bayar lebih.')],
  Fa1:['ros',$L('Patin tempoyak ada dalam menu akak sejak dulu. Patinnya sahaja yang tiada. Cari di air yang dalam, dan jangan guna tali yang halus.')],
  Fh3:['apai',$L('Masa aku muda, semah berenang di air yang jernih sampai ke batu. Aku nak tahu dia masih ada atau tak. Naikkan seekor, kemudian beritahu aku.')],
  Fp1:['bujang',$L('Malam tadi ada sesuatu yang besar lalu di bawah perahu aku. Air berkocak, perahu bergoyang, lepas tu senyap. Aku rasa tapah. Kau berani?')],
  Fe1:['lim',$L('Empat puluh tahun aku jual joran, baru dua kali aku nampak empurau. Kalau kau dapat seekor, singgah kedai aku dulu sebelum balik.')],
  Fk3:['din',$L('Di kedai kopi, semua orang mengaku pernah dapat ikan lapan kilo. Tak seorang pun ada bukti. Kau naikkan seekor yang betul-betul lapan kilo, baru mereka senyap.')],
  Ft3:['bujang',$L('Toman tu dah dua kali putuskan tali aku. Aku anggar empat kilo, mungkin lebih. Kali ni aku serahkan pada kau.')]};
// setem: lukisan kecil sendiri
const ST={ikan:'<path d="M6 21c6-8 15-8 21-1l6-5v12l-6-5c-6 7-15 7-21-1Z" fill="#e8a13a"/><circle cx="12" cy="20" r="1.4" fill="#20302a"/>',perahu:'<path d="M5 22h30c-3 6-7 7-15 7S8 28 5 22Z" fill="#8a4b2a"/><path d="M19 21V8l11 11H19Z" fill="#f5efdc"/><path d="M4 32c4-2 6 2 10 0s6 2 10 0 6 2 12 0" fill="none" stroke="#e8f1ee" stroke-width="1.6"/>',daun:'<path d="M8 31C8 15 20 8 33 8c0 14-8 24-25 23Z" fill="#7dbb4a"/><path d="M8 32C14 24 20 18 28 13" fill="none" stroke="#2f5a26" stroke-width="1.5"/>',kail:'<path d="M23 7v15a7 7 0 1 1-13 -1l4 3" fill="none" stroke="#f5efdc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="23" cy="7" r="2.6" fill="none" stroke="#f5efdc" stroke-width="2"/>',kenyalang:'<path d="M6 30c0-10 5-17 14-17l14 4c-5 3-8 4-12 4 1 6-4 10-16 9Z" fill="#1f2320"/><path d="M19 13c0-5 9-7 13-2-4-1-7 0-9 3Z" fill="#d9502e"/><path d="M22 15l13 3c-5 2-9 2-13 1Z" fill="#efc04a"/>',bunga:'<g fill="#e07a9a"><circle cx="20" cy="12" r="5.500"/><circle cx="28" cy="18" r="5.500"/><circle cx="25" cy="27" r="5.500"/><circle cx="15" cy="27" r="5.500"/><circle cx="12" cy="18" r="5.500"/></g><circle cx="20" cy="20" r="4.500" fill="#f2c94c"/>',cili:'<path d="M12 11c12 1 19 9 20 20-12 1-22-7-20-20Z" fill="#d23c26"/><path d="M13 12c-3-1-4-3-4-6 4 0 6 2 7 5Z" fill="#5d9a3b"/>'},WS={ikan:'#2f7d86',perahu:'#4a86a8',daun:'#23493a',kail:'#a8412c',kenyalang:'#d9b36a',bunga:'#f3e3c3',cili:'#f0dca8'};
export const setem=k=>`<svg viewBox="-3 -3 46 46" aria-hidden="true"><rect x="-3" y="-3" width="46" height="46" fill="#fbf7ea"/><rect width="40" height="40" fill="${WS[k]}"/>${ST[k]}</svg>`;
