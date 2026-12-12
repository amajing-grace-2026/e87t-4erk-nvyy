/* Data contoh (spec work) — SEMUA TOKO FIKTIF, dipakai untuk portofolio & uji Pabrik Konten.
   Nomor WA di sini nomor contoh, bukan nomor asli. */
window.ADS_CONTOH = [
  {
    id: 'arunika', niche: 'laptop',
    toko: { niche: 'laptop', nama: 'Arunika Komputer', tagline: 'Laptop & aksesoris · Malang', kota: 'Malang', alamat: 'Jl. Contoh Raya 12, Lowokwaru',
      wa: '081200000001', ig: 'arunika.komputer', warna1: '#0f3d91', warna2: '#ffc83d', rating: '4.8', ulasan: '320',
      usp: ['Garansi resmi 2 tahun', 'Install software gratis', 'Tukar tambah laptop lama', 'Antar gratis area Malang'] },
    produk: [
      { tpl: 'harga', kategori: 'laptop', nama: 'Laptop Slim 14" Core i5 untuk Kuliah', spek: ['Core i5 gen 13', 'RAM 16GB', 'SSD 512GB', 'Layar 14" FHD', 'Bobot 1,4 kg'],
        harga: 9499000, hargaPromo: 8799000, badge: 'PROMO DESEMBER', bonus: 'Tas + mouse wireless' },
      { tpl: 'trust', kategori: 'laptop', nama: '' },
      { tpl: 'spek', kategori: 'laptop', nama: 'Laptop Gaming 15,6" RTX 4050', spek: ['Core i7 gen 13', 'RTX 4050 6GB', 'RAM 16GB DDR5', 'SSD 1TB', 'Layar 144Hz', 'Windows 11 + Office'],
        harga: 15999000, cocok: 'gaming, editing video, render 3D', badge: 'Ready stok' }
    ]
  },
  {
    id: 'gawai', niche: 'hp',
    toko: { niche: 'hp', nama: 'Gawai Senja Cell', tagline: 'HP & tablet original · Malang', kota: 'Malang', alamat: 'Jl. Contoh Sari 7, Klojen',
      wa: '081200000002', ig: 'gawaisenja.cell', warna1: '#7a1f5c', warna2: '#ffb4d0', rating: '4.9', ulasan: '1.204',
      usp: ['100% original bergaransi', 'Bisa COD area Malang', 'Cicilan cukup KTP', 'Gratis tempered glass'] },
    produk: [
      { tpl: 'cicilan', kategori: 'hp', nama: 'HP 5G 8/256GB Kamera 108MP', spek: ['RAM 8GB', 'Memori 256GB', 'Kamera 108MP', 'Baterai 5000mAh'],
        harga: 4299000, hargaPromo: 3999000, tenor: 12, syarat: 'Cukup KTP', headline: 'Cicilan ringan, langsung bawa pulang' },
      { tpl: 'flash', kategori: 'hp', nama: 'HP Gaming 12/256GB Layar 120Hz', spek: ['RAM 12GB', '120Hz AMOLED', 'Fast charge 67W'],
        harga: 3799000, hargaPromo: 3349000, stok: 5, sampai: 'Minggu, 20 Des' },
      { tpl: 'harga', kategori: 'tablet', nama: 'Tablet 11" untuk Belajar & Kerja', spek: ['Layar 11" 2K', 'RAM 8GB', 'Stylus support', 'Baterai 8000mAh'],
        harga: 3499000, hargaPromo: 3199000, badge: 'PROMO', bonus: 'Sarung + stylus' }
    ]
  },
  {
    id: 'bromo', niche: 'elektronik',
    toko: { niche: 'elektronik', nama: 'Bromo Elektronik', tagline: 'TV, monitor & elektronik rumah', kota: 'Malang', alamat: 'Jl. Contoh Indah 45, Sukun',
      wa: '081200000003', ig: 'bromo.elektronik', warna1: '#0b5d4b', warna2: '#d6ff4a', rating: '4.7', ulasan: '586',
      usp: ['Garansi resmi', 'Gratis antar & pasang', 'Cicilan 0% kartu kredit', 'Bisa tukar tambah TV lama'] },
    produk: [
      { tpl: 'harga', kategori: 'tv', nama: 'Smart TV 50" 4K UHD Google TV', spek: ['50 inci 4K', 'HDR10+', 'Google TV', 'Dolby Audio'],
        harga: 5999000, hargaPromo: 5299000, badge: 'HARBOLNAS', bonus: 'Bracket dinding + pasang' },
      { tpl: 'flash', kategori: 'monitor', nama: 'Monitor 27" IPS 165Hz', spek: ['27" QHD', '165Hz', '1ms'],
        harga: 3299000, hargaPromo: 2799000, stok: 3, sampai: 'Sabtu, 19 Des', headline: '⚡ MALAM GAJIAN ⚡' },
      { tpl: 'cicilan', kategori: 'tv', nama: 'Smart TV 43" Full HD', spek: ['43 inci FHD', 'Android TV'],
        harga: 3199000, tenor: 6, syarat: 'Kartu kredit 0%', headline: 'Nonton bola makin seru' }
    ]
  }
];

/* Contoh untuk niche lain — juga FIKTIF. */
window.ADS_CONTOH = window.ADS_CONTOH.concat([
  { id: 'lereng', niche: 'kafe',
    toko: { niche: 'kafe', nama: 'Kedai Kopi Lereng', tagline: 'Kopi & tempat nugas · Malang', kota: 'Malang', alamat: 'Jl. Contoh Kampus 3, Lowokwaru',
      wa: '081200000004', ig: 'kopilereng', warna1: '#3b2418', warna2: '#f2b84b', rating: '4.7', ulasan: '890',
      usp: ['Wifi kencang & colokan', 'Buka sampai jam 12 malam', 'Ruang meeting gratis', 'Diskon pelajar'] },
    produk: [
      { tpl: 'harga', kategori: 'kopi', nama: 'Es Kopi Susu Gula Aren', spek: ['Espresso blend lokal', 'Susu segar', 'Gula aren asli'], harga: 22000, hargaPromo: 15000, badge: 'PROMO NUGAS', bonus: 'Beli 2 gratis 1 roti bakar' },
      { tpl: 'menu', kategori: 'kopi', nama: 'Menu andalan minggu ini', spek: ['Es kopi susu aren - 18000', 'Americano - 15000', 'Matcha latte - 22000', 'Coklat panas - 18000', 'Roti bakar keju - 15000', 'Kentang goreng - 14000'], bonus: 'Free refill teh untuk pelajar' },
      { tpl: 'flash', kategori: 'nonkopi', nama: 'Semua minuman non-kopi', spek: ['Berlaku jam 14.00–17.00'], harga: 20000, hargaPromo: 12000, stok: 50, sampai: 'Jumat, 18 Des', headline: '☕ HAPPY HOUR ☕' }
    ] },
  { id: 'rantau', niche: 'padang',
    toko: { niche: 'padang', nama: 'RM Rantau Raso', tagline: 'Masakan Padang · Malang', kota: 'Malang', alamat: 'Jl. Contoh Pasar 21, Klojen',
      wa: '081200000005', ig: 'rantauraso.mlg', warna1: '#7a1212', warna2: '#ffc93c', rating: '4.6', ulasan: '1.530',
      usp: ['Bumbu asli Minang', 'Terima nasi kotak', 'Rendang dimasak 6 jam', 'Bisa pesan antar'] },
    produk: [
      { tpl: 'menu', kategori: 'nasikotak', nama: 'Paket nasi kotak untuk acara', spek: ['Nasi + rendang - 28000', 'Nasi + ayam pop - 25000', 'Nasi + ayam bakar - 25000', 'Nasi + gulai ikan - 27000', 'Nasi + dendeng balado - 30000'], bonus: 'Gratis antar min. 30 kotak' },
      { tpl: 'harga', kategori: 'rendang', nama: 'Nasi Rendang Spesial', spek: ['Rendang sapi', 'Sayur nangka', 'Sambal ijo', 'Kerupuk'], harga: 30000, hargaPromo: 25000, badge: 'MENU HEMAT' },
      { tpl: 'trust', kategori: 'nasi', nama: '' }
    ] },
  { id: 'selatan', niche: 'seafood',
    toko: { niche: 'seafood', nama: 'Seafood Ombak Selatan', tagline: 'Seafood segar · Malang', kota: 'Malang', alamat: 'Jl. Contoh Tepi 8, Blimbing',
      wa: '081200000006', ig: 'ombakselatan', warna1: '#0b3c5d', warna2: '#ff7a45', rating: '4.8', ulasan: '2.110',
      usp: ['Seafood segar tiap pagi', 'Ruang rombongan 60 orang', 'Parkir luas', 'Bisa reservasi'] },
    produk: [
      { tpl: 'harga', kategori: 'paket', nama: 'Paket Keluarga isi 4 orang', spek: ['Udang saus padang', 'Kepiting asam manis', 'Ikan bakar 1 kg', 'Cumi goreng tepung', 'Nasi + es teh'], harga: 420000, hargaPromo: 349000, badge: 'PAKET LIBURAN' },
      { tpl: 'menu', kategori: 'udang', nama: 'Harga per porsi', spek: ['Udang saus padang - 55000', 'Kepiting asam manis - 85000', 'Cumi goreng tepung - 45000', 'Kerang hijau - 35000', 'Ikan bakar per ons - 15000'] },
      { tpl: 'flash', kategori: 'kepiting', nama: 'Kepiting Saus Padang', spek: ['Kepiting jumbo'], harga: 120000, hargaPromo: 89000, stok: 20, sampai: 'Minggu, 20 Des' }
    ] },
  { id: 'kokoh', niche: 'bangunan',
    toko: { niche: 'bangunan', nama: 'TB Kokoh Jaya', tagline: 'Toko bangunan · Malang', kota: 'Malang', alamat: 'Jl. Contoh Industri 5, Kedungkandang',
      wa: '081200000007', ig: 'tbkokohjaya', warna1: '#1f3b2c', warna2: '#ffd23f', rating: '4.6', ulasan: '410',
      usp: ['Harga grosir', 'Gratis antar area Malang', 'Stok lengkap', 'Hitung RAB gratis'] },
    produk: [
      { tpl: 'menu', kategori: 'semen', nama: 'Harga material minggu ini', spek: ['Semen 50 kg - 65000', 'Pasir per pikap - 450000', 'Bata merah per 1000 - 750000', 'Besi 10 mm - 78000', 'Cat tembok 5 kg - 95000', 'Keramik 40x40 per dus - 62000'], bonus: 'Gratis antar min. belanja Rp1 juta' },
      { tpl: 'harga', kategori: 'cat', nama: 'Cat Tembok Interior 25 kg', spek: ['Anti jamur', 'Bisa dicampur warna', 'Daya tutup tinggi'], harga: 520000, hargaPromo: 465000, badge: 'PROMO RENOVASI' },
      { tpl: 'trust', kategori: 'semen', nama: '' }
    ] },
  { id: 'asri', niche: 'kos',
    toko: { niche: 'kos', nama: 'Kos Putri Griya Asri', tagline: 'Kos putri dekat kampus · Malang', kota: 'Malang', alamat: 'Jl. Contoh Kampus 19, Lowokwaru',
      wa: '081200000008', ig: 'kosgriyaasri', warna1: '#4b3b8f', warna2: '#ffb4d0', rating: '4.9', ulasan: '96',
      usp: ['5 menit ke kampus', 'Wifi & listrik termasuk', 'Kamar mandi dalam', 'CCTV & penjaga 24 jam'] },
    produk: [
      { tpl: 'harga', kategori: 'kamar', nama: 'Kamar AC + kamar mandi dalam', spek: ['3x4 meter', 'AC', 'Kasur & lemari', 'Wifi'], harga: 1300000, hargaPromo: 1150000, badge: 'SISA 3 KAMAR' },
      { tpl: 'menu', kategori: 'kamar', nama: 'Pilihan kamar', spek: ['Kamar standar - 850rb/bln', 'Kamar mandi dalam - 1jt/bln', 'Kamar AC - 1,3jt/bln'], bonus: 'Bayar 6 bulan gratis 1 bulan' },
      { tpl: 'spek', kategori: 'fasilitas', nama: 'Fasilitas lengkap', spek: ['Wifi 50 Mbps', 'Dapur bersama', 'Mesin cuci', 'Parkir motor', 'CCTV 24 jam', 'Akses kunci pintar'], harga: 1000000, badge: 'per bulan' }
    ] },
  { id: 'manis', niche: 'kue',
    toko: { niche: 'kue', nama: 'Dapur Manis Ayu', tagline: 'Kue & hampers · Malang', kota: 'Malang', alamat: 'Jl. Contoh Melati 2, Sukun',
      wa: '081200000009', ig: 'dapurmanisayu', warna1: '#8a3b5a', warna2: '#ffe08a', rating: '4.9', ulasan: '312',
      usp: ['Dibuat fresh', 'Tanpa pengawet', 'Bisa custom tulisan', 'Antar area Malang'] },
    produk: [
      { tpl: 'harga', kategori: 'hampers', nama: 'Hampers Natal & Tahun Baru', spek: ['3 toples kue kering', 'Kartu ucapan', 'Kemasan premium'], harga: 285000, hargaPromo: 245000, badge: 'OPEN ORDER' },
      { tpl: 'menu', kategori: 'kering', nama: 'Kue kering per toples', spek: ['Nastar - 95000', 'Kastengel - 105000', 'Putri salju - 85000', 'Lidah kucing - 80000'], bonus: 'Pesan 5 toples gratis 1' },
      { tpl: 'flash', kategori: 'kue', nama: 'Kue Ulang Tahun 20 cm', spek: ['Custom tulisan'], harga: 250000, hargaPromo: 199000, stok: 10, sampai: 'Kamis, 24 Des' }
    ] }
]);
