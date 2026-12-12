/* Pengaturan Amajing Ads — ubah di sini saja. */
window.ADS_CONFIG = {
  nama: 'Amajing Ads',
  tagline: 'Promo jelas, toko ramai.',
  // Nomor WA Business khusus Amajing Ads, format 62xxxxxxxxxx (tanpa +, tanpa spasi).
  // KOSONG = tombol WA disembunyikan / diganti pesan "segera hadir".
  wa: '',
  email: '',
  // URL Web App Apps Script (…/exec) setelah Code.gs di-deploy. Dipakai halaman pitch & dasbor.
  api: '',
  area: 'Malang',
  paket: [
    { id: 'coba', nama: 'Coba', harga: 100000, satuan: 'sekali', sorot: false,
      isi: ['3 desain promo produk', 'Caption siap posting', '1x revisi', 'Selesai 24 jam'] },
    { id: 'starter', nama: 'Starter', harga: 250000, satuan: '/bulan', sorot: false,
      isi: ['8 konten feed / story', 'Caption + hashtag lokal Malang', 'Warna & identitas toko', '2x revisi per konten'] },
    { id: 'growth', nama: 'Growth', harga: 500000, satuan: '/bulan', sorot: true,
      isi: ['12 konten feed / story', '4 video pendek Reels / TikTok', 'Template katalog WhatsApp', 'Jadwal posting mingguan'] },
    { id: 'pro', nama: 'Pro', harga: 1000000, satuan: '/bulan', sorot: false,
      isi: ['20 konten + 8 video', 'Kalender konten bulanan', 'Copy iklan Meta (FB/IG Ads)*', 'Laporan bulanan'] }
  ],
  catatanPaket: '*Budget iklan berbayar dibayar langsung oleh toko ke Meta, terpisah dari paket.'
};
