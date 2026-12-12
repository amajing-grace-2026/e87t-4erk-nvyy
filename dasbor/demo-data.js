/* MODE DEMO — data FIKTIF supaya dasbor bisa dicoba tanpa Google Sheet.
   Data asli (leads, pitch, antrian) hanya ada di Google Sheet, tidak pernah di file publik ini. */
(function () {
  var t = new Date(), iso = function (d) { return new Date(t.getTime() - d * 864e5).toISOString().slice(0, 10); };
  var DB = {
    hariIni: iso(0),
    leads: [
      { 'No': 101, 'Nama Toko': 'Arunika Komputer (contoh)', 'Kategori': 'Laptop', 'Niche': 'laptop', 'Alamat / Area': 'Lowokwaru', 'WA / Telepon': '0812-0000-0001', 'Instagram': '', 'Prioritas': 'A', 'Skor Awal': 80, 'Status': 'Baru', 'Slug Pitch': 'contoh-arunika', 'Catatan Riset': 'Data fiktif', 'Relasi Kerja? (isi Ya/Tidak)': 'Tidak' },
      { 'No': 102, 'Nama Toko': 'Gawai Senja Cell (contoh)', 'Kategori': 'HP', 'Niche': 'hp', 'Alamat / Area': 'Klojen', 'WA / Telepon': '0812-0000-0002', 'Prioritas': 'B', 'Skor Awal': 70, 'Status': 'Dihubungi', 'Tgl Dihubungi': iso(4), 'Slug Pitch': 'contoh-arunika', 'Catatan Riset': 'Data fiktif' },
      { 'No': 103, 'Nama Toko': 'Bromo Elektronik (contoh)', 'Kategori': 'TV', 'Niche': 'elektronik', 'Alamat / Area': 'Sukun', 'WA / Telepon': '0812-0000-0003', 'Prioritas': 'B', 'Skor Awal': 65, 'Status': 'Membalas', 'Tgl Dihubungi': iso(2), 'Catatan Riset': 'Minta harga paket Growth' }
    ],
    antrian: [
      { 'ID': 'D1', 'No Lead': 101, 'Nama Toko': 'Arunika Komputer (contoh)', 'Kanal': 'WA', 'Tujuan': '0812-0000-0001', 'Subjek': '', 'Pesan': 'Halo {sapaan}, saya {nama} dari Amajing Ads, Malang 🙏\nSaya lihat {toko} punya rating 4,8 di Google Maps. Kami buatkan 3 contoh konten promo, gratis:\n{link}\nKalau tidak berkenan, cukup balas STOP.', 'Slug Pitch': 'contoh-arunika', 'Status': 'Menunggu' },
      { 'ID': 'D0', 'No Lead': 102, 'Nama Toko': 'Gawai Senja Cell (contoh)', 'Kanal': 'WA', 'Status': 'WA dibuka', 'Pesan': '…' }
    ],
    pitch: [{ slug: 'contoh-arunika', toko: 'Arunika Komputer', status: 'Aktif', diperbarui: iso(1) }],
    stop: [],
    riset: [{ 'ID': 'R1', 'Dibuat': iso(1), 'Niche': 'kafe', 'Area': 'Lowokwaru', 'Jumlah': 10, 'Catatan': 'Contoh permintaan (fiktif)', 'Status': 'Menunggu' }]
  };
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  window.ADS_DEMO_API = function (aksi, d) {
    var L = DB.leads, A = DB.antrian;
    var find = function (no) { return L.filter(function (x) { return String(x['No']) === String(no); })[0]; };
    switch (aksi) {
      case 'semua': return clone(DB);
      case 'ubahLead': var l = find(d.no); Object.keys(d.ubah || {}).forEach(function (k) { l[k] = d.ubah[k]; }); return true;
      case 'tambahLead': var no = 200 + L.length; d['No'] = no; d['Status'] = d['Status'] || 'Baru'; L.push(d); return { no: no };
      case 'stopLead': find(d.no)['Status'] = 'Stop'; DB.stop.push({ 'Nama Toko': find(d.no)['Nama Toko'], 'Alasan': d.alasan }); return true;
      case 'prosesAntrian':
        var a = A.filter(function (x) { return x['ID'] === d.id; })[0];
        if (d.keputusan === 'ubah') { a['Pesan'] = d.pesan; if (d.subjek != null) a['Subjek'] = d.subjek; return true; }
        if (d.keputusan === 'tolak') { a['Status'] = 'Ditolak'; return true; }
        a['Status'] = a['Kanal'] === 'Email' ? 'Terkirim' : 'WA dibuka';
        var ld = find(a['No Lead']); if (ld && ld['Status'] === 'Baru') { ld['Status'] = 'Dihubungi'; ld['Tgl Dihubungi'] = DB.hariIni; }
        return { status: a['Status'] };
      case 'tambahAntrian': A.push({ 'ID': 'D' + Date.now(), 'No Lead': d.no, 'Nama Toko': d.toko, 'Kanal': d.kanal, 'Tujuan': d.tujuan, 'Pesan': d.pesan, 'Slug Pitch': d.slug, 'Status': 'Menunggu' }); return true;
      case 'tambahRiset': DB.riset.push({ 'ID': 'R' + Date.now(), 'Dibuat': DB.hariIni, 'Niche': d.niche, 'Area': d.area, 'Jumlah': d.jumlah, 'Catatan': d.catatan, 'Status': 'Menunggu' }); return true;
      case 'catatKirim': A.push({ 'ID': 'D' + Date.now(), 'No Lead': d.no, 'Nama Toko': d.toko, 'Kanal': 'WA', 'Pesan': d.pesan, 'Status': 'WA dibuka' }); return true;
      case 'ambilPitch': return fetch('../pitch/data/contoh-arunika.json').then(function (r) { return r.json(); }).then(function (j) { return { slug: d.slug, status: 'Aktif', data: j }; });
      case 'simpanPitch': var p = DB.pitch.filter(function (x) { return x.slug === d.slug; })[0]; if (!p) DB.pitch.push({ slug: d.slug, toko: d.data.toko.nama, status: d.status, diperbarui: DB.hariIni }); else p.status = d.status; return true;
      default: throw new Error('Aksi demo tidak dikenal: ' + aksi);
    }
  };
})();
