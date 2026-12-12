/* Amajing Ads — daftar niche (jenis usaha target).
   Dipakai mesin template (istilah, ilustrasi, hashtag), Pabrik Konten, Dasbor HP (cari & filter leads), dan halaman pitch.
   skor = perkiraan potensi closing paket Rp100rb–1jt di Malang (1–5), berdasarkan: seberapa sering usaha ini butuh
   konten promo, kemampuan bayar, dan seberapa jarang mereka sudah punya desain rapi. Ini perkiraan awal, bukan data. */
(function () {
  'use strict';
  var BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  /* kategori produk: id device (laptop/hp/tablet/tv/monitor) digambar vektor, lainnya pakai emoji */
  var L = [
    /* ---------------- TOKO ---------------- */
    { id: 'elektronik', nama: 'Toko elektronik', grup: 'Toko', skor: 5, musim: [6, 7, 8, 12],
      alasan: 'Harga sering berubah & banyak promo → butuh desain tiap minggu. Margin cukup untuk bayar paket bulanan.',
      cari: ['toko elektronik', 'toko TV kulkas AC'],
      kat: [{ id: 'tv', l: 'TV' }, { id: 'kulkas', l: 'Kulkas', e: '🧊' }, { id: 'ac', l: 'AC', e: '❄️' }, { id: 'mesincuci', l: 'Mesin cuci', e: '🫧' }, { id: 'monitor', l: 'Monitor' }, { id: 'laptop', l: 'Laptop' }, { id: 'hp', l: 'HP' }],
      tagline: 'Toko elektronik', cta: 'Chat / tanya stok', detail: 'SPEK LENGKAP', kenapa: 'belanja', tpl: ['harga', 'cicilan', 'spek', 'flash', 'trust'],
      usp: ['Garansi resmi', 'Gratis antar & pasang', 'Bisa cicilan', 'Tukar tambah barang lama'],
      tags: ['#elektronik{kota}', '#tokoelektronik{kota}', '#{kota}info', '#promoelektronik'],
      penutup: 'Tanya stok dulu boleh, mampir langsung juga boleh 🙌', paket: 'growth' },

    { id: 'laptop', nama: 'Toko komputer & laptop baru', grup: 'Toko', skor: 5, musim: [6, 7, 8, 1, 2],
      alasan: 'Malang kota pelajar: puncak beli laptop saat mahasiswa baru (Jul–Agu) & semester genap. Persaingan ketat, konten jadi pembeda.',
      cari: ['toko laptop', 'toko komputer'],
      kat: [{ id: 'laptop', l: 'Laptop' }, { id: 'monitor', l: 'Monitor' }, { id: 'pc', l: 'PC rakitan', e: '🖥️' }, { id: 'printer', l: 'Printer', e: '🖨️' }, { id: 'aksesori', l: 'Aksesori', e: '🖱️' }],
      tagline: 'Laptop & komputer', cta: 'Chat / tanya stok', detail: 'SPEK LENGKAP', kenapa: 'beli laptop', tpl: ['harga', 'cicilan', 'spek', 'flash', 'trust'],
      usp: ['Garansi resmi', 'Install software gratis', 'Tukar tambah laptop lama', 'Antar area {kota}'],
      tags: ['#laptop{kota}', '#tokolaptop{kota}', '#laptopkuliah', '#laptopmurah', '#{kota}info'],
      penutup: 'Tanya stok dulu boleh, mampir langsung juga boleh 🙌', paket: 'growth' },

    { id: 'laptop-bekas', nama: 'Laptop & HP bekas (second)', grup: 'Toko', skor: 5, musim: [6, 7, 8, 1, 2],
      alasan: 'Stok satu per satu & cepat berganti → tiap unit butuh foto + spek. Pembeli butuh rasa percaya (garansi toko, cek dulu).',
      cari: ['laptop bekas', 'jual beli laptop second'],
      kat: [{ id: 'laptop', l: 'Laptop' }, { id: 'hp', l: 'HP' }, { id: 'tablet', l: 'Tablet' }],
      tagline: 'Laptop second berkualitas', cta: 'Chat / tanya unit', detail: 'KONDISI & SPEK', kenapa: 'beli laptop second', tpl: ['harga', 'spek', 'flash', 'trust', 'menu'],
      usp: ['Garansi toko', 'Boleh cek & coba dulu', 'Bisa tukar tambah', 'Terima jual laptop'],
      tags: ['#laptopbekas{kota}', '#laptopsecond{kota}', '#jualbelilaptop{kota}', '#laptopmurah'],
      penutup: 'Unit terbatas, chat dulu sebelum datang biar unitnya kami siapkan 🙌', paket: 'growth' },

    { id: 'hp', nama: 'Konter HP & aksesoris', grup: 'Toko', skor: 4, musim: [3, 4, 12],
      alasan: 'Promo & HP rilis baru tiap bulan, pembeli muda aktif di IG/TikTok. Margin tipis → cocok paket Starter.',
      cari: ['konter hp', 'toko hp'],
      kat: [{ id: 'hp', l: 'HP' }, { id: 'tablet', l: 'Tablet' }, { id: 'aksesori', l: 'Aksesori', e: '🎧' }, { id: 'pulsa', l: 'Pulsa & paket data', e: '📶' }],
      tagline: 'HP & aksesoris', cta: 'Chat / tanya stok', detail: 'SPEK LENGKAP', kenapa: 'beli HP', tpl: ['harga', 'cicilan', 'spek', 'flash', 'trust'],
      usp: ['100% original', 'Bisa COD', 'Cicilan cukup KTP', 'Gratis tempered glass'],
      tags: ['#hp{kota}', '#konterhp{kota}', '#hpmurah', '#hpbaru', '#{kota}info'],
      penutup: 'Tanya stok dulu boleh, mampir langsung juga boleh 🙌', paket: 'starter' },

    { id: 'bangunan', nama: 'Toko bangunan & material', grup: 'Toko', skor: 4, musim: [5, 6, 7, 8, 9, 10],
      alasan: 'Hampir tidak ada yang promosi rapi di IG → mudah tampil beda. Nilai belanja besar (renovasi), musim kemarau ramai.',
      cari: ['toko bangunan', 'toko material bangunan'],
      kat: [{ id: 'semen', l: 'Semen & pasir', e: '🧱' }, { id: 'cat', l: 'Cat', e: '🎨' }, { id: 'keramik', l: 'Keramik', e: '🔲' }, { id: 'besi', l: 'Besi & baja ringan', e: '🏗️' }, { id: 'alat', l: 'Alat & perkakas', e: '🛠️' }, { id: 'pipa', l: 'Pipa & sanitasi', e: '🚰' }],
      tagline: 'Toko bangunan', cta: 'Chat / tanya harga', detail: 'DETAIL PRODUK', kenapa: 'belanja material', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Harga grosir', 'Gratis antar area {kota}', 'Stok lengkap', 'Bisa pesan lewat WA'],
      tags: ['#tokobangunan{kota}', '#material{kota}', '#renovasirumah', '#bangunrumah', '#{kota}info'],
      penutup: 'Kirim daftar belanjaan lewat WA, kami hitungkan totalnya 🙌', paket: 'starter' },

    { id: 'furnitur', nama: 'Toko mebel & furnitur', grup: 'Toko', skor: 4, musim: [3, 4, 6, 7, 12],
      alasan: 'Barang mahal & visual → konten bagus langsung terasa ke penjualan. Musim pindahan & menjelang Lebaran.',
      cari: ['toko mebel', 'toko furniture'],
      kat: [{ id: 'sofa', l: 'Sofa', e: '🛋️' }, { id: 'kasur', l: 'Kasur & ranjang', e: '🛏️' }, { id: 'lemari', l: 'Lemari', e: '🗄️' }, { id: 'meja', l: 'Meja & kursi', e: '🪑' }],
      tagline: 'Mebel & furnitur', cta: 'Chat / tanya stok', detail: 'UKURAN & BAHAN', kenapa: 'beli mebel', tpl: ['harga', 'cicilan', 'spek', 'flash', 'trust'],
      usp: ['Gratis antar & rakit', 'Bisa custom ukuran', 'Bisa cicilan', 'Kayu berkualitas'],
      tags: ['#mebel{kota}', '#furniture{kota}', '#sofa{kota}', '#interiorrumah'],
      penutup: 'Mau lihat barangnya? Mampir ke toko atau minta video lewat WA 🙌', paket: 'starter' },

    { id: 'motor', nama: 'Bengkel & sparepart motor', grup: 'Toko', skor: 3, musim: [3, 4, 12],
      alasan: 'Banyak dan bersaing ketat, promo servis paket mudah dibuat. Budget kecil → paket Coba / Starter.',
      cari: ['bengkel motor', 'toko sparepart motor'],
      kat: [{ id: 'servis', l: 'Paket servis', e: '🔧' }, { id: 'oli', l: 'Oli', e: '🛢️' }, { id: 'ban', l: 'Ban', e: '🛞' }, { id: 'motor', l: 'Motor', e: '🏍️' }],
      tagline: 'Bengkel & sparepart', cta: 'Chat / booking servis', detail: 'ISI PAKET', kenapa: 'servis motor', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Mekanik berpengalaman', 'Sparepart original', 'Bisa ditunggu', 'Harga jujur'],
      tags: ['#bengkel{kota}', '#servismotor{kota}', '#sparepartmotor', '#{kota}info'],
      penutup: 'Booking dulu lewat WA biar tidak antre 🙌', paket: 'coba' },

    { id: 'motor-bekas', nama: 'Showroom motor & mobil bekas', grup: 'Toko', skor: 4, musim: [3, 4, 6, 7, 12],
      alasan: 'Setiap unit perlu konten sendiri (volume tinggi) dan nilai jualnya besar → paket Growth/Pro masuk akal.',
      cari: ['showroom motor bekas', 'dealer mobil bekas'],
      kat: [{ id: 'motor', l: 'Motor', e: '🏍️' }, { id: 'mobil', l: 'Mobil', e: '🚗' }],
      tagline: 'Motor & mobil bekas', cta: 'Chat / tanya unit', detail: 'KONDISI UNIT', kenapa: 'beli kendaraan', tpl: ['harga', 'cicilan', 'spek', 'flash', 'trust'],
      usp: ['Surat lengkap', 'Bisa kredit', 'Boleh tes jalan', 'Terima tukar tambah'],
      tags: ['#motorbekas{kota}', '#mobilbekas{kota}', '#jualbelimotor{kota}', '#kreditmotor'],
      penutup: 'Unit cepat laku, chat dulu sebelum datang 🙌', paket: 'growth' },

    { id: 'oleh', nama: 'Oleh-oleh khas Malang', grup: 'Toko', skor: 4, musim: [6, 7, 12, 1, 3, 4],
      alasan: 'Ramai wisatawan Malang–Batu saat libur sekolah & akhir tahun. Produk fotogenik, cocok konten paket hampers.',
      cari: ['toko oleh oleh', 'pusat oleh oleh'],
      kat: [{ id: 'keripik', l: 'Keripik', e: '🥔' }, { id: 'apel', l: 'Olahan apel', e: '🍎' }, { id: 'kue', l: 'Kue & jajanan', e: '🍪' }, { id: 'hampers', l: 'Paket hampers', e: '🎁' }],
      tagline: 'Oleh-oleh khas {kota}', cta: 'Chat / pesan', detail: 'ISI PAKET', kenapa: 'beli oleh-oleh', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Produk lokal asli', 'Bisa kirim luar kota', 'Kemasan rapi untuk hadiah', 'Tester gratis'],
      tags: ['#oleholeh{kota}', '#oleholehkhas{kota}', '#wisata{kota}', '#hampers'],
      penutup: 'Pesan lewat WA, bisa kirim ke luar kota 🙌', paket: 'starter' },

    { id: 'fashion', nama: 'Butik, baju & hijab', grup: 'Toko', skor: 3, musim: [2, 3, 4, 12],
      alasan: 'Sangat bergantung IG, tapi banyak yang sudah bisa bikin konten sendiri. Peluang di menjelang Lebaran.',
      cari: ['butik', 'toko baju', 'toko hijab'],
      kat: [{ id: 'baju', l: 'Baju', e: '👗' }, { id: 'hijab', l: 'Hijab', e: '🧕' }, { id: 'kaos', l: 'Kaos', e: '👕' }, { id: 'sepatu', l: 'Sepatu & tas', e: '👜' }],
      tagline: 'Fashion & hijab', cta: 'Chat / tanya ukuran', detail: 'BAHAN & UKURAN', kenapa: 'belanja baju', tpl: ['harga', 'flash', 'spek', 'trust', 'menu'],
      usp: ['Bahan adem', 'Bisa COD', 'Tersedia banyak ukuran', 'Bisa tukar ukuran'],
      tags: ['#fashion{kota}', '#butik{kota}', '#hijab{kota}', '#ootd{kota}'],
      penutup: 'Tanya ukuran & warna lewat WA ya 🙌', paket: 'starter' },

    /* ---------------- KULINER ---------------- */
    { id: 'kafe', nama: 'Kafe & coffee shop', grup: 'Kuliner', skor: 5, musim: [1, 2, 3, 8, 9, 10, 11, 12],
      alasan: 'Ratusan kafe di Malang, hidup dari IG & mahasiswa. Butuh konten menu baru, promo, event terus-menerus.',
      cari: ['kafe', 'coffee shop'],
      kat: [{ id: 'kopi', l: 'Kopi', e: '☕' }, { id: 'nonkopi', l: 'Non-kopi', e: '🧋' }, { id: 'makanan', l: 'Makanan', e: '🍝' }, { id: 'snack', l: 'Snack', e: '🍟' }, { id: 'dessert', l: 'Dessert', e: '🍰' }],
      tagline: 'Kafe & tempat nongkrong', cta: 'Chat / reservasi', detail: 'ISI MENU', kenapa: 'nongkrong', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Wifi kencang', 'Colokan di tiap meja', 'Buka sampai malam', 'Bisa reservasi'],
      tags: ['#kafe{kota}', '#cafe{kota}', '#ngopi{kota}', '#kuliner{kota}', '#{kota}kuliner'],
      penutup: 'Mau reservasi untuk rame-rame? Chat WA aja 🙌', paket: 'growth' },

    { id: 'padang', nama: 'Rumah makan Padang', grup: 'Kuliner', skor: 3, musim: [3, 4, 12],
      alasan: 'Pelanggan setia tapi jarang promosi online. Masuk lewat menu nasi kotak / katering kantor yang nilainya besar.',
      cari: ['rumah makan padang', 'nasi padang'],
      kat: [{ id: 'nasi', l: 'Nasi & lauk', e: '🍛' }, { id: 'rendang', l: 'Rendang', e: '🥩' }, { id: 'nasikotak', l: 'Nasi kotak', e: '🍱' }, { id: 'minuman', l: 'Minuman', e: '🥤' }],
      tagline: 'Masakan Padang', cta: 'Chat / pesan antar', detail: 'ISI PAKET', kenapa: 'makan', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Bumbu asli Minang', 'Terima nasi kotak & katering', 'Porsi mengenyangkan', 'Bisa pesan antar'],
      tags: ['#nasipadang{kota}', '#masakanpadang', '#kuliner{kota}', '#nasikotak{kota}'],
      penutup: 'Pesan nasi kotak untuk acara? Chat WA, kami bantu hitungkan 🙌', paket: 'starter' },

    { id: 'seafood', nama: 'Restoran seafood', grup: 'Kuliner', skor: 4, musim: [1, 6, 7, 12],
      alasan: 'Makan keluarga & rombongan, nilai per meja besar. Foto menu & promo paket rombongan sangat berpengaruh.',
      cari: ['restoran seafood', 'seafood'],
      kat: [{ id: 'udang', l: 'Udang', e: '🦐' }, { id: 'kepiting', l: 'Kepiting', e: '🦀' }, { id: 'ikan', l: 'Ikan bakar', e: '🐟' }, { id: 'cumi', l: 'Cumi', e: '🦑' }, { id: 'paket', l: 'Paket rombongan', e: '🍽️' }],
      tagline: 'Seafood segar', cta: 'Chat / reservasi', detail: 'ISI PAKET', kenapa: 'makan seafood', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Seafood segar setiap hari', 'Ruang untuk rombongan', 'Parkir luas', 'Bisa reservasi'],
      tags: ['#seafood{kota}', '#kuliner{kota}', '#makan{kota}', '#{kota}kuliner'],
      penutup: 'Datang rombongan? Reservasi dulu lewat WA biar mejanya kami siapkan 🙌', paket: 'starter' },

    { id: 'bakso', nama: 'Bakso, mie & warung makan', grup: 'Kuliner', skor: 3, musim: [1, 6, 7, 12],
      alasan: 'Ikon kuliner Malang, banyak sekali. Budget kecil, tapi paket Coba Rp100rb mudah diterima.',
      cari: ['bakso', 'mie ayam', 'warung makan'],
      kat: [{ id: 'bakso', l: 'Bakso', e: '🍲' }, { id: 'mie', l: 'Mie', e: '🍜' }, { id: 'nasi', l: 'Nasi & lauk', e: '🍛' }, { id: 'minuman', l: 'Minuman', e: '🥤' }],
      tagline: 'Kuliner khas {kota}', cta: 'Chat / pesan antar', detail: 'ISI MENU', kenapa: 'makan', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Resep turun-temurun', 'Harga bersahabat', 'Porsi mengenyangkan', 'Bisa pesan antar'],
      tags: ['#bakso{kota}', '#kuliner{kota}', '#makan{kota}', '#{kota}kuliner'],
      penutup: 'Mampir ya, atau pesan antar lewat WA 🙌', paket: 'coba' },

    { id: 'kue', nama: 'Toko kue, bakery & katering', grup: 'Kuliner', skor: 4, musim: [3, 4, 11, 12],
      alasan: 'Pesanan musiman (Lebaran, Natal, ulang tahun, hampers) → butuh konten "open order" tepat waktu.',
      cari: ['toko kue', 'bakery', 'katering'],
      kat: [{ id: 'kue', l: 'Kue ulang tahun', e: '🎂' }, { id: 'roti', l: 'Roti', e: '🍞' }, { id: 'kering', l: 'Kue kering', e: '🍪' }, { id: 'hampers', l: 'Hampers', e: '🎁' }, { id: 'katering', l: 'Katering', e: '🍱' }],
      tagline: 'Kue & bakery', cta: 'Chat / pesan', detail: 'ISI & UKURAN', kenapa: 'pesan kue', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Dibuat fresh setiap hari', 'Bisa custom tulisan', 'Tanpa pengawet', 'Bisa antar'],
      tags: ['#kue{kota}', '#bakery{kota}', '#hampers{kota}', '#kueulangtahun{kota}'],
      penutup: 'Pesan H-2 ya biar kami siapkan yang terbaik 🙌', paket: 'starter' },

    /* ---------------- JASA ---------------- */
    { id: 'kos', nama: 'Kos-kosan & kontrakan', grup: 'Jasa', skor: 5, musim: [5, 6, 7, 8, 12, 1],
      alasan: 'Ribuan kos di Malang bersaing tiap tahun ajaran baru. Satu kamar terisi = Rp700rb–1,5jt/bulan → paket mudah balik modal.',
      cari: ['kos', 'kos putri', 'kontrakan'],
      kat: [{ id: 'kamar', l: 'Kamar', e: '🛏️' }, { id: 'rumah', l: 'Kontrakan', e: '🏠' }, { id: 'fasilitas', l: 'Fasilitas', e: '📶' }],
      tagline: 'Kos nyaman dekat kampus', cta: 'Chat / survei kamar', detail: 'FASILITAS', kenapa: 'ngekos', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Dekat kampus', 'Wifi & listrik termasuk', 'Kamar mandi dalam', 'Aman, CCTV 24 jam'],
      tags: ['#kos{kota}', '#kosputri{kota}', '#kosputra{kota}', '#infokos{kota}', '#mahasiswabaru'],
      penutup: 'Kamar terbatas, chat dulu untuk jadwal survei 🙌', paket: 'starter' },

    { id: 'laundry', nama: 'Laundry', grup: 'Jasa', skor: 3, musim: [1, 2, 8, 9, 10],
      alasan: 'Banyak di sekitar kampus, pelanggan anak kos. Promo member & antar-jemput mudah dijual. Budget kecil.',
      cari: ['laundry'],
      kat: [{ id: 'kiloan', l: 'Kiloan', e: '🧺' }, { id: 'satuan', l: 'Satuan', e: '👔' }, { id: 'sepatu', l: 'Cuci sepatu', e: '👟' }, { id: 'karpet', l: 'Bed cover & karpet', e: '🛏️' }],
      tagline: 'Laundry bersih & wangi', cta: 'Chat / jemput cucian', detail: 'LAYANAN', kenapa: 'laundry', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Antar-jemput gratis', 'Selesai 1 hari', 'Wangi tahan lama', 'Dicuci per pelanggan'],
      tags: ['#laundry{kota}', '#laundrykiloan{kota}', '#anakkos{kota}', '#{kota}info'],
      penutup: 'Chat WA, cucian kami jemput 🙌', paket: 'coba' },

    { id: 'salon', nama: 'Salon, barbershop & perawatan', grup: 'Jasa', skor: 4, musim: [3, 4, 6, 12],
      alasan: 'Sangat visual & promo-driven (paket, member, menjelang Lebaran/wisuda). Hindari klaim medis di konten.',
      cari: ['salon', 'barbershop'],
      kat: [{ id: 'potong', l: 'Potong rambut', e: '💇' }, { id: 'cukur', l: 'Barbershop', e: '💈' }, { id: 'kuku', l: 'Nail art', e: '💅' }, { id: 'perawatan', l: 'Perawatan', e: '🧖' }],
      tagline: 'Salon & perawatan', cta: 'Chat / booking', detail: 'ISI PERAWATAN', kenapa: 'perawatan', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Stylist berpengalaman', 'Bisa booking jam', 'Produk berkualitas', 'Tempat nyaman'],
      tags: ['#salon{kota}', '#barbershop{kota}', '#potongrambut{kota}', '#{kota}info'],
      penutup: 'Booking jam lewat WA biar tidak menunggu 🙌', paket: 'starter' },

    { id: 'bimbel', nama: 'Bimbel & kursus', grup: 'Jasa', skor: 4, musim: [5, 6, 7, 12, 1],
      alasan: 'Pendaftaran musiman (tahun ajaran baru, persiapan ujian). Orang tua butuh bukti & kejelasan → konten rapi sangat membantu.',
      cari: ['bimbel', 'tempat kursus'],
      kat: [{ id: 'kelas', l: 'Kelas', e: '📚' }, { id: 'privat', l: 'Privat', e: '✏️' }, { id: 'bahasa', l: 'Kursus bahasa', e: '🗣️' }, { id: 'komputer', l: 'Kursus komputer', e: '💻' }],
      tagline: 'Bimbel & kursus', cta: 'Chat / daftar', detail: 'MATERI & JADWAL', kenapa: 'belajar', tpl: ['harga', 'menu', 'flash', 'trust', 'spek'],
      usp: ['Pengajar berpengalaman', 'Kelas kecil', 'Jadwal fleksibel', 'Ada kelas coba'],
      tags: ['#bimbel{kota}', '#les{kota}', '#kursus{kota}', '#lesprivat{kota}'],
      penutup: 'Mau coba kelas dulu? Chat WA untuk jadwal 🙌', paket: 'starter' }
  ];

  /* emoji default untuk kategori di luar daftar */
  var DEVICE = { laptop: 1, hp: 1, tablet: 1, tv: 1, monitor: 1 };
  var byId = {};
  L.forEach(function (n) { byId[n.id] = n; });

  function get(id) { return byId[id] || byId.elektronik; }
  function kat(nid, kid) {
    var n = get(nid), k = n.kat.filter(function (x) { return x.id === kid; })[0];
    if (!k) L.some(function (m) { return (k = m.kat.filter(function (x) { return x.id === kid; })[0]); });
    return k || null;
  }
  function sub(s, kota) { return String(s || '').replace(/\{kota\}/g, kota || 'Malang'); }
  function sedangMusim(n, bulan) { return (n.musim || []).indexOf(bulan || (new Date().getMonth() + 1)) >= 0; }
  function musimTeks(n) { return (n.musim || []).slice().sort(function (a, b) { return a - b; }).map(function (m) { return BLN[m - 1]; }).join(', '); }
  /* urutan rekomendasi: yang sedang musim dulu, lalu skor */
  function urut(bulan) {
    return L.slice().sort(function (a, b) {
      return (sedangMusim(b, bulan) - sedangMusim(a, bulan)) || (b.skor - a.skor) || a.nama.localeCompare(b.nama);
    });
  }
  /* tebak niche dari teks kategori lama di Sheet (mis. "Laptop", "Laptop bekas", "HP") */
  function tebak(teks) {
    var s = String(teks || '').toLowerCase();
    if (!s) return '';
    if (byId[s]) return s;
    if (/bekas|second/.test(s) && /laptop|hp|komputer/.test(s)) return 'laptop-bekas';
    if (/laptop|komputer|notebook/.test(s)) return 'laptop';
    if (/\bhp\b|ponsel|handphone|konter|cell/.test(s)) return 'hp';
    if (/elektronik|tv|kulkas/.test(s)) return 'elektronik';
    if (/bangunan|material/.test(s)) return 'bangunan';
    if (/padang/.test(s)) return 'padang';
    if (/seafood/.test(s)) return 'seafood';
    if (/kafe|cafe|kopi|coffee/.test(s)) return 'kafe';
    if (/bakso|mie|warung/.test(s)) return 'bakso';
    if (/kue|bakery|roti|katering/.test(s)) return 'kue';
    if (/kos|kontrakan/.test(s)) return 'kos';
    if (/laundry/.test(s)) return 'laundry';
    if (/salon|barber/.test(s)) return 'salon';
    if (/bimbel|kursus|les\b/.test(s)) return 'bimbel';
    if (/mebel|furnit/.test(s)) return 'furnitur';
    if (/bengkel|sparepart/.test(s)) return 'motor';
    if (/showroom|mobil|motor/.test(s)) return 'motor-bekas';
    if (/oleh/.test(s)) return 'oleh';
    if (/butik|baju|hijab|fashion/.test(s)) return 'fashion';
    return '';
  }

  window.ADS_NICHE = { list: L, get: get, kat: kat, sub: sub, DEVICE: DEVICE, sedangMusim: sedangMusim, musimTeks: musimTeks, urut: urut, tebak: tebak, BLN: BLN };
})();
