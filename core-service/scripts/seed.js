const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const db = require('../src/db');
const { syncPlayerModules } = require('../src/lib/modules');
const { applySchema } = require('../src/db/apply-schema');

applySchema(db);

const modules = [
  ['mengenal-kelompok-makanan','Mengenal Kelompok Makanan','jajanan',1,2,1,'Kenali lima kelompok makanan untuk tubuh sehat.', "# Mengenal Kelompok Makanan\n\n## Bab 1: Piring Jeru yang Kosong\n\nPagi itu perut Jeru berbunyi. Jeru mengambil piring, lalu bingung. \"Apa saja yang harus ada di piringku?\" tanyanya. Kak Gizi tersenyum, \"Ayo kita kenalan dulu dengan kelompok makanan.\"\n\n## Makanan pokok\n\nMakanan pokok memberi tenaga untuk belajar dan bermain. Contohnya nasi, jagung, ubi, kentang, dan roti.\n\n## Lauk pauk\n\nLauk pauk membantu tubuh tumbuh. Ada lauk hewani seperti ikan, telur, dan ayam. Ada juga lauk nabati seperti tahu, tempe, dan kacang.\n\n## Sayur dan buah\n\nSayur dan buah memberi vitamin, mineral, dan serat. Tubuh jadi tidak mudah sakit dan buang air besar lancar.\n\n## Isi Piringku\n\nKementerian Kesehatan punya panduan bernama Isi Piringku. Setengah piring diisi sayur dan buah, dengan sayur lebih banyak daripada buah. Setengah lainnya diisi makanan pokok dan lauk pauk, dengan makanan pokok lebih banyak daripada lauk.\n\nTidak ada satu makanan yang punya semua zat gizi. Karena itu kita makan beraneka ragam makanan setiap hari.\n\n## Ingat ya\n\nSebelum makan, cuci tangan pakai sabun. Setelah makan, minum air putih dan ajak tubuhmu bergerak aktif."],
  ['sayur-buah-setiap-hari','Sayur dan Buah Setiap Hari','sayur-buah',1,6,2,'Sayur dan buah memberi vitamin untuk tumbuh sehat.', "# Sayur dan Buah Setiap Hari\n\n## Bab 2: Kebun Warna-warni\n\nJeru diajak Nenek ke kebun. Ada bayam hijau, wortel oranye, tomat merah, dan pepaya kuning. \"Kenapa warnanya macam-macam, Nek?\" tanya Jeru. \"Karena tiap warna membawa zat gizi yang berbeda,\" jawab Nenek.\n\n## Kenapa sayur dan buah penting\n\nSayur dan buah kaya vitamin, mineral, dan serat. Serat membantu pencernaan, jadi buang air besar lancar. Kalau jarang makan sayur dan buah, perut bisa susah buang air besar.\n\n## Berapa banyak\n\nMenurut Isi Piringku, setengah piring setiap makan diisi sayur dan buah. Porsi sayur lebih banyak daripada buah. Organisasi Kesehatan Dunia (WHO) juga menganjurkan makan sayur dan buah setiap hari.\n\n## Buah utuh lebih baik\n\nBuah utuh masih punya serat. Jus yang diberi gula tambahan punya lebih banyak gula dan lebih sedikit serat. Jadi kalau mau camilan, pilih potongan buah.\n\n## Ingat ya\n\nCuci sayur dan buah dengan air bersih sebelum dimakan atau dimasak. Coba satu warna baru setiap minggu!"],
  ['protein-hebat','Sumber Protein Hebat','protein',2,6,3,'Protein membantu membangun otot dan memperbaiki tubuh.', "# Sumber Protein Hebat\n\n## Bab 3: Jeru Ingin Kuat\n\nJeru ingin bisa memanjat pohon jambu seperti kakaknya. \"Kalau mau kuat, tubuhmu butuh protein,\" kata Kakak. Jeru pun mencari makanan sumber protein.\n\n## Apa itu protein\n\nProtein adalah bahan pembangun tubuh. Protein membantu membentuk otot dan memperbaiki bagian tubuh yang rusak. Anak sekolah sedang dalam masa tumbuh, jadi butuh protein setiap hari.\n\n## Hewani dan nabati\n\nProtein hewani berasal dari hewan, contohnya ikan, telur, ayam, daging, dan susu. Protein nabati berasal dari tumbuhan, contohnya tahu, tempe, dan kacang-kacangan. Makan keduanya bergantian supaya gizinya lengkap.\n\n## Di piring makan\n\nMenurut Isi Piringku, lauk pauk mengisi sepertiga dari setengah piring. Porsinya lebih kecil daripada makanan pokok, tetapi harus selalu ada.\n\n## Cara memasak\n\nLauk yang dikukus, direbus, atau dipanggang memakai lebih sedikit minyak daripada yang digoreng. Makanan olahan seperti sosis dan nugget sering mengandung banyak garam dan lemak, jadi jangan terlalu sering."],
  ['air-putih-sahabatku','Air Putih Sahabatku','air-putih',1,6,4,'Air putih menjaga tubuh tetap segar dan sehat.', "# Air Putih Sahabatku\n\n## Bab 1: Botol Minum Jeru\n\nSelesai bermain bola, Jeru merasa pusing dan haus sekali. Ibu guru memberinya segelas air putih. \"Tubuhmu kekurangan air,\" kata Ibu guru. Sejak hari itu, Jeru selalu membawa botol minum sendiri.\n\n## Kenapa tubuh butuh air\n\nSebagian besar tubuh kita terdiri dari air. Air membantu mengatur suhu tubuh lewat keringat dan membantu tubuh memakai zat gizi dari makanan.\n\n## Tanda kurang minum\n\nKalau kurang minum, kita bisa merasa haus, pusing, lemas, dan pipis berwarna gelap. Saat cuaca panas atau setelah olahraga, tubuh kehilangan lebih banyak air, jadi kita perlu minum lebih banyak.\n\n## Pilih air putih\n\nPedoman Gizi Seimbang mengajak kita membiasakan minum air putih yang cukup dan aman. Air putih menghilangkan haus tanpa menambah gula.\n\n## Ingat ya\n\nBawa botol minum sendiri ke sekolah. Minum saat haus, setelah bermain, dan saat cuaca panas."],
  ['awas-minuman-manis','Awas Minuman Manis','minuman-manis',3,6,5,'Pahami gula pada minuman agar pilihanmu sehat.', "# Awas Minuman Manis\n\n## Bab 2: Minuman Warna-warni di Kantin\n\nDi kantin, Jeru melihat minuman berwarna cerah dalam botol lucu. \"Pasti enak,\" pikirnya. Kak Gizi mengajak Jeru memperhatikan dulu, apakah minuman itu banyak gulanya.\n\n## Gula yang tersembunyi\n\nBanyak minuman kemasan mengandung banyak gula. Satu sendok teh gula kira-kira 4 gram. Jadi minuman dengan 20 gram gula sama dengan sekitar 5 sendok teh gula. Tidak perlu hafal angkanya. Yang penting, angka gula yang besar berarti minumannya sangat manis.\n\n## Batas gula\n\nKementerian Kesehatan menganjurkan gula tidak lebih dari 50 gram atau 4 sendok makan per orang per hari. Batas garam 5 gram atau 1 sendok teh, dan batas lemak 67 gram atau 5 sendok makan. WHO juga menganjurkan agar gula tambahan dibatasi, dan lebih baik lagi kalau dikurangi sebanyak mungkin.\n\n## Kenapa perlu dibatasi\n\nKuman di mulut memakan gula lalu membuat gigi berlubang. Terlalu banyak gula juga bisa membuat berat badan berlebih.\n\n## Pilihan yang lebih baik\n\nPilih air putih untuk minum sehari-hari. Tulisan \"tanpa gula tambahan\" artinya pabrik tidak menambahkan gula, tetapi gula alami dari buah atau susu masih bisa ada."],
  ['membaca-label-gizi','Membaca Label Gizi','label-gizi',5,6,6,'Label gizi membantu memilih makanan yang tepat.', "# Membaca Label Gizi\n\n## Bab 3: Jeru Jadi Detektif Label\n\nJeru menemukan dua bungkus keripik di meja. Keduanya terlihat enak. \"Mana yang lebih baik?\" tanya Jeru. Kak Gizi memberinya kaca pembesar. \"Ayo jadi detektif, kita baca labelnya!\"\n\n## Informasi Nilai Gizi\n\nDi kemasan ada tabel bernama Informasi Nilai Gizi. Di situ tertulis kandungan energi, lemak, gula, garam (natrium), dan zat gizi lainnya.\n\n## Takaran saji\n\nAngka di tabel itu dihitung per takaran saji, bukan per bungkus. Lihat juga jumlah sajian per kemasan. Kalau satu bungkus berisi 3 sajian dan kita menghabiskan semuanya, angka gizinya dikali 3.\n\n## Komposisi\n\nDaftar komposisi ditulis dari bahan yang paling banyak. Kalau gula ditulis paling depan, berarti gula adalah bahan terbanyak.\n\n## Tips detektif\n\nBandingkan dua produk dengan takaran saji yang sama. Pilih yang gula, garam, dan lemaknya lebih sedikit. Jangan lupa periksa tanggal kedaluwarsa."]
];

const MODULE_SOURCES = {
  "mengenal-kelompok-makanan": "Kemenkes RI, Pedoman Gizi Seimbang (Permenkes No. 41 Tahun 2014) dan panduan Isi Piringku",
  "sayur-buah-setiap-hari": "Kemenkes RI, Pedoman Gizi Seimbang (Permenkes No. 41 Tahun 2014) dan panduan Isi Piringku; WHO, Healthy diet",
  "protein-hebat": "Kemenkes RI, Pedoman Gizi Seimbang (Permenkes No. 41 Tahun 2014) dan panduan Isi Piringku",
  "air-putih-sahabatku": "Kemenkes RI, Pedoman Gizi Seimbang (Permenkes No. 41 Tahun 2014)",
  "awas-minuman-manis": "Kemenkes RI, Pedoman Gizi Seimbang (Permenkes No. 41 Tahun 2014) dan Permenkes No. 30 Tahun 2013 jo. No. 63 Tahun 2015 tentang informasi gula, garam, dan lemak; WHO, Guideline: Sugars intake for adults and children (2015)",
  "membaca-label-gizi": "Kemenkes RI, Pedoman Gizi Seimbang (Permenkes No. 41 Tahun 2014) dan Permenkes No. 30 Tahun 2013 jo. No. 63 Tahun 2015 tentang informasi gula, garam, dan lemak"
};

for (const [slug,title,topic,gradeMin,gradeMax,position,summary,contentMd] of modules) {
  const id = `mod_${slug}`;
  db.prepare(`INSERT INTO modules (id,slug,title,topic,grade_min,grade_max,position,summary,content_md,source_ref,is_active)
    VALUES (?,?,?,?,?,?,?,?,?,?,1)
    ON CONFLICT(slug) DO UPDATE SET title=excluded.title,topic=excluded.topic,grade_min=excluded.grade_min,
    grade_max=excluded.grade_max,position=excluded.position,summary=excluded.summary,content_md=excluded.content_md,
    source_ref=excluded.source_ref`).run(id,slug,title,topic,gradeMin,gradeMax,position,summary,contentMd,
      MODULE_SOURCES[slug]);
}

const questionTemplates = {
  'mengenal-kelompok-makanan': [
    ['Nasi termasuk kelompok makanan apa?', ['Makanan pokok','Buah','Minuman manis'],0,1,'Nasi memberi energi sebagai makanan pokok.'],
    ['Mana yang termasuk lauk?', ['Ikan','Apel','Air'],0,2,'Ikan adalah lauk yang kaya protein.'],
    ['Kelompok mana yang membantu melancarkan pencernaan?', ['Sayur dan buah','Permen','Minuman soda'],0,1,'Sayur dan buah mengandung serat.'],
    ['Apa makanan yang sebaiknya bervariasi tiap hari?', ['Satu jenis saja','Beragam kelompok','Hanya camilan'],1,2,'Tubuh membutuhkan beragam nutrisi.'],
    ['Mana pilihan bekal paling seimbang?', ['Nasi, telur, sayur, buah','Permen dan soda','Keripik saja'],0,3,'Bekal seimbang punya makanan pokok, lauk, sayur, dan buah.'],
    ['Minuman sehat untuk makan adalah?', ['Air putih','Minuman bersoda','Minuman sangat manis'],0,1,'Air putih menjaga tubuh tanpa tambahan gula.']
  ],
  'sayur-buah-setiap-hari': [
    ['Apa manfaat sayur dan buah?', ['Memberi vitamin','Menghilangkan tidur','Membuat rumah'],0,1,'Sayur dan buah memberi vitamin dan serat.'],
    ['Berapa warna sayur yang bagus dicoba?', ['Beragam warna','Satu warna saja','Tidak perlu warna'],0,2,'Beragam warna memberi beragam nutrisi.'],
    ['Mana buah yang bisa dipilih?', ['Jeruk','Soda','Permen'],0,1,'Jeruk adalah buah yang segar.'],
    ['Kapan buah boleh dimakan?', ['Sebagai bagian makan atau camilan','Tidak pernah','Hanya malam'],0,2,'Buah bisa menjadi camilan atau bagian makan.'],
    ['Setengah piring ideal berisi?', ['Sayur dan buah','Kue','Minuman manis'],0,2,'Separuh piring sayur dan buah membantu makan beragam.'],
    ['Pilihan sayur hijau adalah?', ['Bayam','Permen','Kerupuk'],0,3,'Bayam adalah sayur hijau kaya nutrisi.']
  ],
  'protein-hebat': [
    ['Apa manfaat protein?', ['Membantu membangun tubuh','Menghapus rasa haus','Mengubah warna rambut'],0,1,'Protein membantu tubuh tumbuh dan memperbaiki sel.'],
    ['Mana sumber protein nabati?', ['Tempe','Apel','Air putih'],0,1,'Tempe dibuat dari kacang kedelai.'],
    ['Mana sumber protein hewani?', ['Ikan','Roti putih','Lettuce'],0,2,'Ikan mengandung protein untuk tubuh.'],
    ['Telur cocok sebagai?', ['Lauk','Minuman manis','Permen'],0,1,'Telur bisa menjadi lauk bergizi.'],
    ['Mengkonsumsi protein sebaiknya?', ['Beragam sumber','Satu sumber saja','Tidak pernah'],0,3,'Beragam sumber protein memberi nutrisi lebih lengkap.'],
    ['Mana pilihan rendah pemanis untuk bekal?', ['Ayam panggang','Permen','Soda'],0,2,'Ayam panggang dapat menjadi lauk tanpa pemanis berlebih.']
  ],
  'air-putih-sahabatku': [
    ['Minuman paling baik saat haus?', ['Air putih','Soda','Sirup manis'],0,1,'Air putih memenuhi kebutuhan cairan tanpa gula tambahan.'],
    ['Apa yang dibawa ke sekolah?', ['Botol air putih','Botol soda','Jus sangat manis'],0,1,'Bawa botol air agar mudah minum saat haus.'],
    ['Air putih membantu?', ['Menjaga tubuh segar','Membuat energi hilang','Mengurangi tidur'],0,2,'Tubuh membutuhkan air untuk bekerja baik.'],
    ['Saat berolahraga sebaiknya minum?', ['Air putih','Minuman bersoda','Sirup pekat'],0,2,'Air putih cocok untuk mengganti cairan saat berolahraga.'],
    ['Mana yang tidak ada gula tambahan?', ['Air putih','Teh sangat manis','Minuman ringan'],0,3,'Air putih tidak memiliki gula tambahan.'],
    ['Berapa botol air yang aman dibawa?', ['Sesuai kebutuhan','Sepuluh tanpa minum','Tidak perlu'],0,1,'Bawa cukup air sesuai kebutuhan harimu.']
  ],
  'awas-minuman-manis': [
    ['Mana minuman yang paling sedikit gula?', ['Air putih','Soda','Minuman sirup'],0,1,'Air putih tidak mengandung gula tambahan.'],
    ['Minuman manis berlebih dapat?', ['Menambah gula pada tubuh','Menambah air putih','Menguatkan tulang'],0,2,'Gula berlebih tidak baik jika sering diminum.'],
    ['Label gula tinggi sebaiknya?', ['Hati-hati memilih','Diminum tanpa batas','Tidak dibaca'],0,2,'Baca label untuk mengetahui kadar gula.'],
    ['Pilihan minuman sehat saat makan?', ['Air putih','Soda','Minuman gula pekat'],0,1,'Air putih adalah pilihan paling sederhana.'],
    ['Teh tanpa gula termasuk?', ['Lebih sedikit gula','Lebih banyak gula','Tanpa air'],0,3,'Teh tanpa gula menghindari gula tambahan.'],
    ['Sebaiknya minuman manis?', ['Jarang diminum','Setiap jam','Tidak terbatas'],0,2,'Minuman manis sebaiknya jarang dan dalam jumlah wajar.']
  ],
  'membaca-label-gizi': [
    ['Apa yang dilihat pertama pada label?', ['Takaran saji','Nama guru','Hari lahir'],0,1,'Takaran saji menunjukkan jumlah untuk satu kali makan.'],
    ['Untuk membandingkan gula, gunakan?', ['Ukuran takaran sama','Gambar kemasan','Harga saja'],0,2,'Bandingkan dengan takaran yang sama agar adil.'],
    ['Informasi gizi terdapat pada?', ['Label kemasan','Bendera','Peta'],0,1,'Informasi gizi dicantumkan pada kemasan.'],
    ['Gula yang terlalu banyak sebaiknya?', ['Dibatasi','Diminum banyak','Diabaikan'],0,2,'Batasi makanan dan minuman tinggi gula.'],
    ['Apa arti keterangan rendah gula?', ['Gula tidak terlalu banyak','Tidak ada kemasan','Label palsu'],0,3,'Keterangan rendah gula membantu memilih yang lebih sedikit.'],
    ['Sebelum membeli camilan, kita perlu?', ['Membaca label','Membuka semua bungkus','Menebak rasa'],0,2,'Membaca label membantu membuat pilihan yang bijak.']
  ]
};


// Soal tambahan supaya setiap modul punya 15 soal: 5 mudah, 5 sedang, 5 sulit.
// Dengan bank sebesar ini, kuis 6 soal benar-benar adaptif: soal yang keluar
// mengikuti jawaban anak. Rujukan: Pedoman Gizi Seimbang (Permenkes 41/2014) dan
// anjuran batas gula, garam, lemak (Permenkes 30/2013 jo. 63/2015).
const extraQuestions = {
  'mengenal-kelompok-makanan': [
    ['Mana yang termasuk makanan pokok?', ['Ubi','Permen','Sirup'],0,1,'Ubi, nasi, jagung, dan roti adalah makanan pokok sumber tenaga.'],
    ['Telur termasuk kelompok apa?', ['Buah','Lauk pauk','Minuman'],1,1,'Telur adalah lauk pauk sumber protein.'],
    ['Makanan pokok memberi tubuh kita apa?', ['Tenaga untuk bergerak','Rasa manis saja','Warna kulit'],0,2,'Makanan pokok kaya karbohidrat, sumber tenaga utama.'],
    ['Mana yang BUKAN makanan pokok?', ['Jagung','Kentang','Tempe'],2,2,'Tempe adalah lauk pauk, bukan makanan pokok.'],
    ['Pedoman Gizi Seimbang mengajak kita makan...', ['Satu jenis makanan saja','Beraneka ragam makanan','Camilan sebanyak mungkin'],1,2,'Pesan Gizi Seimbang: makan beraneka ragam makanan.'],
    ['Di piring makan, bagian apa yang paling banyak?', ['Lauk pauk','Sayur dan buah, setengah piring','Camilan'],1,3,'Menurut Gizi Seimbang, setengah piring diisi sayur dan buah.'],
    ['Kenapa kita perlu makan dari semua kelompok makanan?', ['Tiap kelompok punya zat gizi berbeda','Supaya kenyang lebih lama saja','Supaya tidak perlu minum'],0,3,'Tidak ada satu makanan yang mengandung semua zat gizi.'],
    ['Bekal mana yang belum punya lauk pauk?', ['Nasi, ayam, sayur','Nasi, sayur, buah','Roti, telur, pisang'],1,3,'Nasi, sayur, dan buah belum punya sumber protein.'],
    ['Selain makan bergizi, kebiasaan apa yang termasuk Gizi Seimbang?', ['Cuci tangan pakai sabun','Tidur larut malam','Main gim seharian'],0,3,'Gizi Seimbang juga mengajak hidup bersih dan aktif bergerak.']
  ],
  'sayur-buah-setiap-hari': [
    ['Mana yang termasuk sayur?', ['Bayam','Kerupuk','Cokelat'],0,1,'Bayam adalah sayuran hijau.'],
    ['Sebelum dimakan, buah sebaiknya...', ['Dicuci bersih','Dicelup sirup','Dibiarkan kotor'],0,1,'Mencuci buah membuang kotoran dan kuman.'],
    ['Mana yang termasuk buah?', ['Wortel','Pepaya','Tahu'],1,1,'Pepaya adalah buah. Wortel adalah sayur.'],
    ['Serat dari sayur dan buah membantu...', ['Pencernaan lancar','Gigi berlubang','Badan cepat lelah'],0,2,'Serat membantu buang air besar lancar.'],
    ['Mana camilan yang lebih baik?', ['Permen','Potongan buah','Keripik asin'],1,2,'Buah memberi vitamin dan serat tanpa tambahan gula.'],
    ['Di setengah piring sayur dan buah, mana yang porsinya lebih banyak?', ['Buah','Sayur','Tidak perlu keduanya'],1,3,'Gizi Seimbang menganjurkan porsi sayur lebih banyak daripada buah.'],
    ['Jus buah dengan tambahan gula dibanding buah utuh...', ['Lebih banyak gula dan lebih sedikit serat','Lebih banyak serat','Sama persis'],0,3,'Buah utuh masih punya serat dan tidak ada tambahan gula.'],
    ['Kenapa sebaiknya makan sayur warna-warni?', ['Warna tidak berpengaruh','Supaya foto bagus','Tiap warna membawa zat gizi berbeda'],2,3,'Sayur hijau, oranye, dan merah membawa vitamin yang berbeda-beda.'],
    ['Andi tidak pernah makan sayur. Apa yang mungkin terjadi?', ['Susah buang air besar','Jadi lebih tinggi','Tidak ada apa-apa'],0,3,'Kurang serat bisa membuat sembelit.']
  ],
  'protein-hebat': [
    ['Mana yang termasuk lauk pauk?', ['Semangka','Tahu','Teh manis'],1,1,'Tahu adalah lauk pauk dari kedelai.'],
    ['Telur, ikan, dan ayam adalah sumber...', ['Protein','Gula','Serat'],0,1,'Ketiganya sumber protein hewani.'],
    ['Protein dibutuhkan tubuh untuk...', ['Membuat haus','Tumbuh dan memperbaiki sel','Menambah gula darah'],1,2,'Protein adalah bahan pembangun tubuh.'],
    ['Mana pasangan protein nabati?', ['Tahu dan tempe','Ikan dan telur','Ayam dan daging'],0,2,'Tahu dan tempe berasal dari tumbuhan, yaitu kedelai.'],
    ['Cara memasak lauk yang lebih sehat adalah...', ['Digoreng berkali-kali','Diberi banyak garam','Dikukus atau direbus'],2,2,'Mengukus dan merebus hanya memakai sedikit minyak.'],
    ['Kenapa anak sekolah butuh protein?', ['Tubuh sedang membangun otot dan tulang','Supaya tidak perlu tidur','Protein membuat manis'],0,3,'Masa sekolah adalah masa tumbuh yang butuh bahan pembangun.'],
    ['Bekal mana yang punya protein nabati dan hewani?', ['Nasi, sayur, buah','Nasi, tempe, telur','Roti dan selai'],1,3,'Tempe protein nabati, telur protein hewani.'],
    ['Sosis goreng dibanding ikan kukus biasanya...', ['Lebih banyak garam dan lemak','Lebih sedikit garam','Sama sehatnya'],0,3,'Daging olahan yang digoreng cenderung tinggi garam dan lemak.'],
    ['Kalau tidak suka ikan, pengganti protein yang baik adalah...', ['Kerupuk','Minuman soda','Telur atau tempe'],2,3,'Telur dan tempe sama-sama sumber protein.']
  ],
  'air-putih-sahabatku': [
    ['Minuman terbaik saat haus adalah...', ['Sirup','Air putih','Minuman bersoda'],1,1,'Air putih menghilangkan haus tanpa gula.'],
    ['Kapan kita perlu minum?', ['Saat haus dan setelah bergerak','Hanya saat makan permen','Tidak perlu minum'],0,1,'Tubuh kehilangan air saat bermain dan berkeringat.'],
    ['Tanda tubuh kurang minum adalah...', ['Pipis bening','Haus, pusing, dan pipis berwarna gelap','Badan segar'],1,2,'Pipis gelap dan pusing tanda tubuh kurang cairan.'],
    ['Setelah olahraga, sebaiknya minum...', ['Air putih','Minuman berenergi','Kopi'],0,2,'Air putih mengganti cairan yang keluar lewat keringat.'],
    ['Kenapa membawa botol minum sendiri itu baik?', ['Supaya bisa beli soda','Botol untuk hiasan','Bisa minum air putih kapan saja'],2,2,'Botol sendiri memudahkan minum air putih.'],
    ['Air dalam tubuh membantu...', ['Mengatur suhu tubuh','Membuat gigi berlubang','Menambah gula'],0,3,'Air membantu mengatur suhu tubuh lewat keringat.'],
    ['Rina minum tiga gelas sirup sehari dan jarang air putih. Saran terbaik?', ['Tambah satu gelas sirup','Ganti sebagian sirup dengan air putih','Berhenti minum sama sekali'],1,3,'Air putih memenuhi kebutuhan cairan tanpa menambah gula.'],
    ['Saat cuaca panas, kebutuhan minum kita...', ['Bertambah','Berkurang','Tidak berubah sama sekali'],0,3,'Cuaca panas membuat kita lebih banyak berkeringat.'],
    ['Mana yang paling sedikit gulanya?', ['Teh manis','Jus kemasan','Air putih'],2,3,'Air putih tidak mengandung gula sama sekali.']
  ],
  'awas-minuman-manis': [
    ['Minuman mana yang tinggi gula?', ['Minuman bersoda','Air putih','Air mineral'],0,1,'Minuman bersoda biasanya mengandung banyak gula.'],
    ['Terlalu banyak gula bisa membuat...', ['Gigi makin kuat','Gigi berlubang','Mata lebih tajam'],1,1,'Kuman di mulut memakan gula lalu merusak gigi.'],
    ['Pengganti minuman manis yang baik adalah...', ['Sirup','Minuman berenergi','Air putih'],2,1,'Air putih tidak punya gula.'],
    ['Satu sendok teh gula kira-kira berapa gram?', ['4 gram','40 gram','400 gram'],0,2,'Satu sendok teh gula kira-kira 4 gram.'],
    ['Anjuran batas gula per orang per hari dari Kemenkes adalah...', ['500 gram','50 gram atau 4 sendok makan','Tidak ada batas'],1,2,'Kemenkes menganjurkan gula tidak lebih dari 50 gram per orang per hari.'],
    ['Satu botol berisi 2 sajian, tiap sajian 15 gram gula. Total gulanya?', ['15 gram','30 gram','2 gram'],1,3,'Gula per sajian dikali jumlah sajian: 15 x 2 = 30 gram.'],
    ['Minuman berisi 20 gram gula kira-kira sama dengan...', ['5 sendok teh gula','1 sendok teh gula','20 sendok teh gula'],0,3,'20 gram dibagi 4 gram per sendok teh, kira-kira 5 sendok teh.',4],
    ['Teh kemasan berisi 25 gram gula. Itu berapa bagian dari batas 50 gram sehari?', ['Seperempatnya','Seluruhnya','Setengahnya'],2,3,'25 gram adalah setengah dari 50 gram.',4],
    ['Tulisan "tanpa gula tambahan" artinya...', ['Pasti tidak ada gula sama sekali','Pabrik tidak menambah gula, tapi bisa ada gula alami','Gulanya dua kali lipat'],1,3,'Gula alami dari buah atau susu masih bisa ada.'],
    ['Dua botol jus terlihat sama, tapi botol A berlabel "tanpa gula tambahan". Pilih yang mana?', ['Botol B','Botol A','Tidak bisa dipilih'],1,3,'Botol A lebih baik karena pabrik tidak menambahkan gula ke dalamnya.'],
    ['Andi haus setelah main bola. Minuman mana yang paling baik?', ['Air putih dingin','Minuman bersoda','Teh botol manis'],0,3,'Air putih menghilangkan haus tanpa tambahan gula.'],
    ['Minuman berwarna sangat cerah dan rasanya sangat manis. Sebaiknya...', ['Diminum setiap hari','Diminum sesekali saja','Dijadikan pengganti air putih'],1,3,'Minuman yang sangat manis biasanya banyak gula, jadi cukup sesekali.']
  ],
  'membaca-label-gizi': [
    ['Tabel kandungan gizi di kemasan disebut...', ['Informasi Nilai Gizi','Daftar harga','Nama pabrik'],0,1,'Informasi Nilai Gizi berisi kandungan gizi produk.'],
    ['Tanggal kedaluwarsa memberi tahu...', ['Tanggal pabrik libur','Batas aman makanan dimakan','Harga makanan'],1,1,'Jangan makan makanan yang sudah lewat tanggal kedaluwarsa.'],
    ['Di mana kita melihat jumlah gula suatu produk?', ['Warna kemasan','Gambar maskot','Informasi Nilai Gizi'],2,1,'Jumlah gula tertulis di Informasi Nilai Gizi.'],
    ['Takaran saji artinya...', ['Jumlah makanan untuk sekali makan menurut label','Berat seluruh pabrik','Harga per bungkus'],0,2,'Angka gizi di label dihitung per takaran saji.'],
    ['Daftar komposisi di kemasan diurutkan dari...', ['Bahan paling murah','Bahan paling banyak ke paling sedikit','Abjad A sampai Z'],1,2,'Bahan yang ditulis pertama adalah yang paling banyak.'],
    ['Gula ditulis paling depan di komposisi. Artinya...', ['Gula adalah bahan terbanyak','Gulanya sedikit sekali','Tidak ada gula'],0,3,'Komposisi ditulis dari bahan yang paling banyak.'],
    ['Satu bungkus berisi 3 sajian, natrium 200 mg per sajian. Kalau habis satu bungkus, natriumnya?', ['200 mg','3 mg','600 mg'],2,3,'200 mg x 3 sajian = 600 mg.'],
    ['Membandingkan dua camilan sebaiknya memakai...', ['Warna bungkus','Takaran saji yang sama','Hadiah di dalamnya'],1,3,'Bandingkan dengan ukuran yang sama supaya adil.'],
    ['Keripik A natrium 300 mg, keripik B natrium 120 mg, takaran sajinya sama. Mana yang lebih sedikit garamnya?', ['Keripik B','Keripik A','Sama saja'],0,3,'Natrium lebih rendah berarti garamnya lebih sedikit.']
  ]
};
for (const [slug, list] of Object.entries(extraQuestions)) questionTemplates[slug].push(...list);

for (const [slug, questions] of Object.entries(questionTemplates)) {
  const module = db.prepare('SELECT id FROM modules WHERE slug=?').get(slug);
  // Elemen keenam (opsional) adalah kelas minimum. Hitungan yang lebih sulit diberi 4,
  // jadi anak kelas 3 hanya mendapat satu soal hitungan sederhana (15 x 2).
  // Tanpa elemen itu, soal berlaku untuk semua kelas.
  questions.forEach(([text, baseOptions, baseCorrect, difficulty, explanation, minGrade = 1], index) => {
    const id = `q_${slug}_${index + 1}`;
    // Geser urutan pilihan supaya jawaban benar tidak selalu di posisi pertama.
    const shift = index % baseOptions.length;
    const options = baseOptions.slice(shift).concat(baseOptions.slice(0, shift));
    const correctIndex = (baseCorrect - shift + baseOptions.length) % baseOptions.length;
    db.prepare(`INSERT INTO questions (id,module_id,topic,text,options_json,correct_index,difficulty,explanation,image_url,source,min_grade)
      VALUES (?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET text=excluded.text,options_json=excluded.options_json,
      correct_index=excluded.correct_index,difficulty=excluded.difficulty,explanation=excluded.explanation,min_grade=excluded.min_grade`)
      .run(id,module.id,db.prepare('SELECT topic FROM modules WHERE id=?').get(module.id).topic,text,
        JSON.stringify(options),correctIndex,difficulty,explanation,null,'bank',minGrade);
  });
}

const badges = [
  ['first_quiz','Langkah Pertama','Selesaikan kuis pertama','{"quizCompleted":true}'],
  ['perfect_score','Skor Sempurna','Raih skor 100','{"score":100}'],
  ['streak_3','Tiga Hari Hebat','Selesaikan kuis tiga hari berturut-turut','{"days":3}'],
  ['water_hero','Pahlawan Air','Lulus modul Air Putih','{"topic":"air-putih"}'],
  ['sugar_detective','Detektif Gula','Lulus modul Minuman Manis','{"topic":"minuman-manis"}'],
  ['veggie_star','Bintang Sayur','Lulus modul Sayur dan Buah','{"topic":"sayur-buah"}'],
  ['level_3','Petualang Level 3','Capai level 3','{"level":3}'],
  ['all_modules','Juara Literasi Gizi','Selesaikan semua modul','{"allModules":true}']
];
// Lencana level 5 diganti level 3: dengan 6 modul, level 3 tercapai dengan menyelesaikan
// semua modul sekali. Anak yang sudah punya lencana lama dipindahkan ke lencana baru.
db.prepare(`INSERT INTO badges (id,code,name,description,rule_json) VALUES ('badge_level_3','level_3','Petualang Level 3','Capai level 3','{"level":3}')
  ON CONFLICT(code) DO NOTHING`).run();
if (db.prepare("SELECT 1 FROM badges WHERE code='level_5'").get()) {
  db.prepare("INSERT OR IGNORE INTO player_badges (player_id,badge_id,earned_at) SELECT player_id,'badge_level_3',earned_at FROM player_badges WHERE badge_id='badge_level_5'").run();
  db.prepare("DELETE FROM player_badges WHERE badge_id='badge_level_5'").run();
  db.prepare("DELETE FROM badges WHERE code='level_5'").run();
}

for (const [code,name,description,rule] of badges) {
  db.prepare(`INSERT INTO badges (id,code,name,description,rule_json) VALUES (?,?,?,?,?)
    ON CONFLICT(code) DO UPDATE SET name=excluded.name,description=excluded.description,rule_json=excluded.rule_json`)
    .run(`badge_${code}`,code,name,description,rule);
}

const demoEmail = 'demo.parent@aiko.test';
let demoParent = db.prepare('SELECT * FROM users WHERE email=?').get(demoEmail);
if (!demoParent) {
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  db.prepare('INSERT INTO users (id,email,password_hash,role,consent_given,consent_at,created_at) VALUES (?,?,?,?,?,?,?)')
    .run(id,demoEmail,bcrypt.hashSync('Demo12345!',10),'parent',1,now,now);
  demoParent = db.prepare('SELECT * FROM users WHERE email=?').get(demoEmail);
}

let demoKid = db.prepare('SELECT * FROM players WHERE username=?').get('demo_kid');
if (!demoKid) {
  const id = crypto.randomUUID();
  db.prepare(`INSERT INTO players (id,parent_id,display_name,username,pin_hash,grade,daily_limit_minutes,avatar,share_progress,created_at)
    VALUES (?,?,?,?,?,?,?,?,?,?)`).run(id,demoParent.id,'Demo Anak','demo_kid',bcrypt.hashSync('1234',10),3,15,null,1,new Date().toISOString());
  demoKid = db.prepare('SELECT * FROM players WHERE username=?').get('demo_kid');
}
// Lengkapi modul semua anak (termasuk profil lama yang dibuat saat modul masih per kelas).
for (const player of db.prepare('SELECT id FROM players').all()) syncPlayerModules(player.id);

const demoKeyName = 'Kelompok Demo';
let demoKey = db.prepare('SELECT * FROM api_keys WHERE group_name=?').get(demoKeyName);
if (!demoKey) {
  const raw = `aiko_demo_${crypto.randomBytes(12).toString('hex')}`;
  const id = crypto.randomUUID();
  db.prepare('INSERT INTO api_keys (id,group_name,key_hash,prefix,active,created_at,request_count) VALUES (?,?,?,?,?,?,0)')
    .run(id,demoKeyName,crypto.createHash('sha256').update(raw).digest('hex'),raw.slice(0,8),1,new Date().toISOString());
  process.stdout.write(`DEMO_API_KEY=${raw}\n`);
}

process.stdout.write('Seed LiterasiGizi selesai\n');
db.close();
