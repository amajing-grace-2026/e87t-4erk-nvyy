/* Amajing Ads — Dasbor HP. Semua approval & kerja harian bisa dari HP.
   Data: Google Sheet lewat Apps Script (assets/config.js → api, atau diisi di menu Alat).
   Tanpa API → MODE DEMO (data contoh, tidak tersimpan). */
(function () {
  'use strict';
  var C = window.ADS_CONFIG || {};
  var LS = 'amajingAds.dasbor';
  var cfg = loadCfg();
  var D = null;              // data dari server
  var tab = 'hari', filter = 'Semua', q = '', nf = '', area = 'Kota Malang';
  var NN = window.ADS_NICHE;
  var AREA = ['Kota Malang', 'Lowokwaru', 'Klojen', 'Blimbing', 'Sukun', 'Kedungkandang', 'Kota Batu', 'Singosari', 'Lawang', 'Kepanjen'];
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var view = $('#view');

  /* ---------- pengaturan (hanya di perangkat ini) ---------- */
  function loadCfg() {
    var c = {};
    try { c = JSON.parse(localStorage.getItem(LS) || '{}'); } catch (e) {}
    if (!c.api && C.api) c.api = C.api;
    return c;
  }
  function saveCfg() { try { localStorage.setItem(LS, JSON.stringify(cfg)); } catch (e) { toast('Browser menolak penyimpanan'); } }
  function demo() { return !cfg.api || !cfg.pin; }
  function applyTheme() { if (cfg.tema) document.documentElement.setAttribute('data-theme', cfg.tema); else document.documentElement.removeAttribute('data-theme'); }
  applyTheme();

  /* ---------- util ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function toast(m, ms) { var t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, ms || 2200); }
  function waNum(s) { s = String(s || '').replace(/\D/g, ''); if (!s) return ''; if (s[0] === '0') s = '62' + s.slice(1); return /^628\d{7,12}$/.test(s) ? s : ''; }
  function waUrl(num, text) { return 'https://wa.me/' + num + '?text=' + encodeURIComponent(text || ''); }
  function days(a, b) { return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 864e5); }
  function today() { return (D && D.hariIni) || new Date().toISOString().slice(0, 10); }
  function siteBase() { return cfg.situs ? cfg.situs.replace(/\/+$/, '') + '/' : new URL('../', location.href).href; }
  function pitchUrl(slug) { return siteBase() + 'pitch/index.html?t=' + encodeURIComponent(slug); }
  function fill(text, o) {
    o = o || {};
    var s = String(text || '');
    if (!cfg.nama) s = s.replace(/saya \{nama\} dari /g, 'saya dari ');
    return s
      .replace(/\{link\}/g, o.slug ? pitchUrl(o.slug) : '(link pitch belum ada)')
      .replace(/\{nama\}/g, cfg.nama || 'Tim Amajing Ads')
      .replace(/\{toko\}/g, o.toko || 'toko Anda')
      .replace(/\{sapaan\}/g, o.sapaan || 'Kak');
  }
  function nicheOf(l) { return l['Niche'] || NN.tebak(l['Kategori']) || ''; }
  function nicheNama(id) { return id ? NN.get(id).nama : 'Belum diisi'; }
  function stars(n) { return '★'.repeat(n) + '☆'.repeat(5 - n); }
  function mapsUrl(n, a) { return 'https://www.google.com/maps/search/' + encodeURIComponent(n.cari[0] + ' ' + (/^Kota |^Kab/.test(a) ? a : a + ' Malang')); }
  function lead(no) { return (D.leads || []).filter(function (l) { return String(l['No']) === String(no); })[0]; }
  function sentCount(no) { return (D.antrian || []).filter(function (a) { return String(a['No Lead']) === String(no) && (a['Status'] === 'WA dibuka' || a['Status'] === 'Terkirim'); }).length; }
  function openExternal(url) { var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }

  /* ---------- template pesan (sama dengan outreach/TEMPLATE-PESAN.md) ---------- */
  var TPL = {
    pembuka: 'Halo {sapaan}, saya {nama} dari Amajing Ads, Malang 🙏\nKami iseng buatkan 3 contoh konten promo pakai warna & nomor WA {toko}, gratis dan boleh langsung dipakai:\n{link}\nKalau cocok, kami bisa bantu rutin mulai Rp100 ribu.\nKalau tidak berkenan, cukup balas STOP, kami tidak akan menghubungi lagi.',
    fu1: 'Halo {sapaan}, sekadar memastikan pesan kemarin sampai 🙏\n3 contoh konten untuk {toko} masih bisa dilihat & diunduh di sini: {link}\nKalau ada produk yang lagi mau dipromosikan minggu ini, kirim saja namanya, kami buatkan gratis.',
    fu2: 'Halo {sapaan}, minggu ini banyak toko yang siapkan promo akhir tahun.\nKalau {toko} mau, kami bisa buatkan 3 desain promo dalam 24 jam, cukup Rp100 ribu, bayar setelah {sapaan} setuju dengan hasilnya.',
    fu3: 'Halo {sapaan}, ini pesan terakhir dari kami supaya tidak mengganggu 🙏\nKalau suatu saat butuh konten promo untuk {toko}, kami ada di nomor ini. Sukses selalu untuk tokonya!'
  };
  var FU_HARI = [3, 7, 14];

  /* ---------- API ---------- */
  function api(aksi, data, opt) {
    if (demo()) return new Promise(function (res) { res(window.ADS_DEMO_API(aksi, data || {})); });
    return fetch(cfg.api, {
      method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ aksi: aksi, pin: cfg.pin, data: data || {} }), keepalive: !!(opt && opt.keepalive)
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok) throw new Error(j.error || 'Gagal');
      return j.data;
    });
  }
  function load(silent) {
    if (!silent) view.innerHTML = '<p class="muted">Memuat…</p>';
    $('#mode').textContent = demo() ? 'MODE DEMO · data contoh' : 'Tersambung ke Google Sheet';
    return api('semua').then(function (d) { D = d; render(); }).catch(function (e) {
      view.innerHTML = '<div class="empty">Gagal memuat data: ' + esc(e.message) + '<br><br>Cek URL API & PIN di menu <b>Alat</b>, atau sinyal internet.</div>';
    });
  }

  /* ---------- navigasi ---------- */
  document.querySelectorAll('.tabbar button').forEach(function (b) {
    b.onclick = function () { goTab(b.dataset.tab); };
  });
  $('#refresh').onclick = function () { load(); };

  function render() {
    if (!D) return;
    var menunggu = (D.antrian || []).filter(function (a) { return a['Status'] === 'Menunggu'; });
    var due = followups();
    $('#dot-hari').textContent = (menunggu.length + due.length) || '';
    ({ hari: vHari, leads: vLeads, cari: vCari, pitch: vPitch, alat: vAlat })[tab](menunggu, due);
  }

  /* ---------- HARI INI ---------- */
  function followups() {
    var t = today();
    return (D.leads || []).filter(function (l) { return l['Status'] === 'Dihubungi' && l['Tgl Dihubungi']; }).map(function (l) {
      var n = sentCount(l['No']); if (n < 1) n = 1;            // pesan pembuka dianggap sudah terkirim
      var ke = n;                                                // follow-up ke-n (1..3)
      if (ke > 3) return { lead: l, selesai: true, umur: days(l['Tgl Dihubungi'], t) };
      var umur = days(l['Tgl Dihubungi'], t);
      return umur >= FU_HARI[ke - 1] ? { lead: l, ke: ke, umur: umur } : null;
    }).filter(Boolean);
  }
  function vHari(menunggu, due) {
    var L = D.leads || [];
    var cnt = function (s) { return L.filter(function (l) { return l['Status'] === s; }).length; };
    var h = '<h1>Hari ini</h1><p class="muted">' + new Date(today() + 'T00:00:00').toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }) + '</p>' +
      '<div class="stats"><div class="stat"><b>' + menunggu.length + '</b><span>Perlu approval</span></div>' +
      '<div class="stat"><b>' + due.length + '</b><span>Follow-up</span></div>' +
      '<div class="stat"><b>' + cnt('Membalas') + '</b><span>Membalas</span></div></div>';

    var balas = L.filter(function (l) { return l['Status'] === 'Membalas'; });
    if (balas.length) {
      h += '<h3>Perlu dibalas</h3>' + balas.map(function (l) {
        return '<div class="card"><div class="top"><div><div class="name">' + esc(l['Nama Toko']) + '</div><div class="meta">' + esc(l['Catatan Riset'] || '') + '</div></div><span class="pill A">Membalas</span></div>' +
          '<div class="row" style="margin-top:10px"><button class="btn" data-lead="' + esc(l['No']) + '">Detail</button>' + (waNum(l['WA / Telepon']) ? '<a class="btn wa" target="_blank" rel="noopener" href="' + waUrl(waNum(l['WA / Telepon']), '') + '">Buka chat</a>' : '') + '</div></div>';
      }).join('');
    }

    h += '<h3>Menunggu approval Anda</h3>';
    h += menunggu.length ? menunggu.map(cardAntrian).join('') : '<div class="empty">Tidak ada pesan yang menunggu. 🎉</div>';

    h += '<h3>Follow-up jatuh tempo</h3>';
    h += due.length ? due.map(cardFollow).join('') : '<div class="empty">Belum ada follow-up hari ini.</div>';
    view.innerHTML = h;
    bindCommon();
    view.querySelectorAll('[data-setuju]').forEach(function (b) { b.onclick = function () { setuju(b.dataset.setuju); }; });
    view.querySelectorAll('[data-ubah]').forEach(function (b) { b.onclick = function () { ubahPesan(b.dataset.ubah); }; });
    view.querySelectorAll('[data-tolak]').forEach(function (b) { b.onclick = function () { tolak(b.dataset.tolak); }; });
    view.querySelectorAll('[data-fu]').forEach(function (b) { b.onclick = function () { kirimFollow(b.dataset.fu, b.dataset.ke); }; });
    view.querySelectorAll('[data-selesai]').forEach(function (b) { b.onclick = function () { setStatus(b.dataset.selesai, 'Tidak berminat'); }; });
  }
  function cardAntrian(a) {
    var l = lead(a['No Lead']) || {};
    var ctx = { slug: a['Slug Pitch'], toko: a['Nama Toko'], sapaan: 'Kak' };
    var isWa = a['Kanal'] !== 'Email';
    var num = isWa ? waNum(a['Tujuan'] || l['WA / Telepon']) : '';
    var warn = isWa && !num ? '<span class="pill warn">Nomor WA tidak valid</span>' : '';
    var relasi = /^ya/i.test(String(l['Relasi Kerja? (isi Ya/Tidak)'] || '')) ? '<span class="pill warn">Relasi kerja</span>' : '';
    return '<div class="card"><div class="top"><div><div class="name">' + esc(a['Nama Toko']) + '</div>' +
      '<div class="meta">' + (isWa ? 'WA ' + esc(a['Tujuan'] || l['WA / Telepon'] || '-') : esc(a['Tujuan'])) + (a['Slug Pitch'] ? ' · pitch: ' + esc(a['Slug Pitch']) : '') + '</div></div>' +
      '<span class="pill ' + (isWa ? 'wa' : 'em') + '">' + (isWa ? 'WhatsApp' : 'Email') + '</span></div>' +
      (warn || relasi ? '<div class="row" style="margin-top:8px">' + warn + relasi + '</div>' : '') +
      (a['Subjek'] ? '<div class="meta" style="margin-top:8px"><b>Subjek:</b> ' + esc(fill(a['Subjek'], ctx)) + '</div>' : '') +
      '<div class="msg">' + esc(fill(a['Pesan'], ctx)) + '</div>' +
      (a['Slug Pitch'] ? '<div class="row" style="margin-bottom:8px"><a class="btn" target="_blank" rel="noopener" href="' + esc(pitchUrl(a['Slug Pitch'])) + '">Lihat halaman pitch ↗</a></div>' : '') +
      '<div class="row"><button class="btn ' + (isWa ? 'wa' : 'pri') + '" data-setuju="' + esc(a['ID']) + '"' + (isWa && !num ? ' disabled' : '') + '>' + (isWa ? 'Setujui & buka WA' : 'Setujui & kirim') + '</button>' +
      '<button class="btn" data-ubah="' + esc(a['ID']) + '">Ubah</button><button class="btn bad" data-tolak="' + esc(a['ID']) + '">Tolak</button></div></div>';
  }
  function cardFollow(f) {
    var l = f.lead;
    if (f.selesai) return '<div class="card"><div class="name">' + esc(l['Nama Toko']) + '</div><div class="meta">3 follow-up sudah dikirim, ' + f.umur + ' hari tanpa balasan.</div>' +
      '<div class="row" style="margin-top:10px"><button class="btn" data-selesai="' + esc(l['No']) + '">Tandai tidak berminat</button><button class="btn" data-lead="' + esc(l['No']) + '">Detail</button></div></div>';
    var text = fill(TPL['fu' + f.ke], { slug: l['Slug Pitch'], toko: l['Nama Toko'] });
    return '<div class="card"><div class="top"><div><div class="name">' + esc(l['Nama Toko']) + '</div><div class="meta">Follow-up ke-' + f.ke + ' · ' + f.umur + ' hari sejak dihubungi</div></div><span class="pill wa">WhatsApp</span></div>' +
      '<div class="msg">' + esc(text) + '</div>' +
      '<div class="row"><button class="btn wa" data-fu="' + esc(l['No']) + '" data-ke="' + f.ke + '"' + (waNum(l['WA / Telepon']) ? '' : ' disabled') + '>Kirim via WA</button><button class="btn" data-lead="' + esc(l['No']) + '">Detail</button></div></div>';
  }

  function setuju(id) {
    var a = (D.antrian || []).filter(function (x) { return x['ID'] === id; })[0]; if (!a) return;
    var l = lead(a['No Lead']) || {};
    var ctx = { slug: a['Slug Pitch'], toko: a['Nama Toko'] };
    var pesan = fill(a['Pesan'], ctx), subjek = fill(a['Subjek'], ctx);
    if (a['Kanal'] === 'Email') {
      if (!confirm('Kirim email ke ' + a['Tujuan'] + ' sekarang?')) return;
      api('prosesAntrian', { id: id, keputusan: 'setuju', pesan: pesan, subjek: subjek }).then(function () { toast('Email terkirim'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
      return;
    }
    var num = waNum(a['Tujuan'] || l['WA / Telepon']); if (!num) return toast('Nomor WA tidak valid');
    // buka WA dulu (harus langsung dari ketukan), catat ke Sheet di latar belakang
    openExternal(waUrl(num, pesan));
    api('prosesAntrian', { id: id, keputusan: 'setuju', pesan: pesan, subjek: subjek }, { keepalive: true })
      .then(function () { toast('Tercatat. Tekan Kirim di WhatsApp.'); load(true); })
      .catch(function (e) { toast('WA terbuka, tapi gagal mencatat: ' + e.message, 5000); });
  }
  function tolak(id) {
    var c = prompt('Alasan menolak (opsional):', '');
    if (c === null) return;
    api('prosesAntrian', { id: id, keputusan: 'tolak', catatan: c }).then(function () { toast('Pesan ditolak'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
  }
  function ubahPesan(id) {
    var a = (D.antrian || []).filter(function (x) { return x['ID'] === id; })[0]; if (!a) return;
    openSheet('Ubah pesan · ' + a['Nama Toko'],
      (a['Kanal'] === 'Email' ? '<label for="e-sub">Subjek</label><input id="e-sub" value="' + esc(a['Subjek']) + '">' : '') +
      '<label for="e-msg">Pesan</label><textarea id="e-msg" style="min-height:240px">' + esc(a['Pesan']) + '</textarea>' +
      '<p class="muted">{link} = link halaman pitch, {nama} = nama Anda (menu Alat). Biarkan apa adanya agar terisi otomatis.</p>' +
      '<div class="row"><button class="btn pri" id="e-save">Simpan</button></div>');
    $('#e-save').onclick = function () {
      var d = { id: id, keputusan: 'ubah', pesan: $('#e-msg').value };
      if ($('#e-sub')) d.subjek = $('#e-sub').value;
      api('prosesAntrian', d).then(function () { closeSheet(); toast('Pesan disimpan'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
    };
  }
  function kirimFollow(no, ke) {
    var l = lead(no); if (!l) return;
    var num = waNum(l['WA / Telepon']); if (!num) return toast('Nomor WA tidak valid');
    var text = fill(TPL['fu' + ke], { slug: l['Slug Pitch'], toko: l['Nama Toko'] });
    openExternal(waUrl(num, text));
    api('catatKirim', { no: no, toko: l['Nama Toko'], kanal: 'WA', tujuan: l['WA / Telepon'], pesan: text, slug: l['Slug Pitch'], catatan: 'Follow-up ke-' + ke }, { keepalive: true })
      .then(function () { toast('Follow-up tercatat'); load(true); }).catch(function (e) { toast('Gagal mencatat: ' + e.message, 4000); });
  }
  function setStatus(no, s) {
    api('ubahLead', { no: no, ubah: { 'Status': s } }).then(function () { toast('Status: ' + s); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
  }

  /* ---------- LEADS ---------- */
  var STATUS = ['Baru', 'Siap dikirim', 'Dihubungi', 'Membalas', 'Meeting', 'Deal', 'Tidak berminat', 'Stop', 'Tahan'];
  function vLeads() {
    var chips = ['Semua', 'Baru', 'Dihubungi', 'Membalas', 'Meeting', 'Deal', 'Tahan', 'Stop'];
    var list = (D.leads || []).filter(function (l) {
      if (filter !== 'Semua' && l['Status'] !== filter) return false;
      if (nf && nicheOf(l) !== nf) return false;
      if (q && (l['Nama Toko'] + ' ' + l['Kategori'] + ' ' + l['Alamat / Area']).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(function (a, b) { return String(a['Prioritas']).localeCompare(String(b['Prioritas'])) || (Number(b['Skor Awal']) || 0) - (Number(a['Skor Awal']) || 0); });
    view.innerHTML = '<h1>Leads</h1><div class="search"><input type="search" id="q" placeholder="Cari toko…" value="' + esc(q) + '" aria-label="Cari toko"><button class="btn acc" id="add" style="flex:none">+ Tambah</button></div>' +
      '<select id="nf" aria-label="Filter niche" style="margin:0 0 10px">' + nicheFilterOpt() + '</select>' +
      '<div class="chips">' + chips.map(function (c) { return '<button aria-pressed="' + (c === filter) + '" data-f="' + c + '">' + c + '</button>'; }).join('') + '</div>' +
      (list.length ? list.map(function (l) {
        return '<div class="card lead" data-lead="' + esc(l['No']) + '" role="button" tabindex="0"><div class="sk">' + esc(l['Prioritas'] || '-') + '</div><div class="info"><div class="name">' + esc(l['Nama Toko']) + '</div><div class="meta">' + esc(nicheNama(nicheOf(l))) + ' · ' + esc(l['Alamat / Area'] || '') + '</div></div><span class="pill">' + esc(l['Status'] || '') + '</span></div>';
      }).join('') : '<div class="empty">Tidak ada lead.</div>');
    $('#q').oninput = function () { q = this.value.toLowerCase(); var pos = this.selectionStart; vLeads(); var i = $('#q'); i.focus(); i.setSelectionRange(pos, pos); };
    view.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { filter = b.dataset.f; vLeads(); }; });
    $('#add').onclick = function () { formLead(null, nf ? { 'Niche': nf } : null); };
    $('#nf').onchange = function () { nf = this.value; vLeads(); };
    bindCommon();
  }
  function nicheFilterOpt() {
    var ada = {}; (D.leads || []).forEach(function (l) { var n = nicheOf(l); ada[n] = (ada[n] || 0) + 1; });
    return '<option value="">Semua niche (' + (D.leads || []).length + ')</option>' + NN.list.filter(function (n) { return ada[n.id] || n.id === nf; }).map(function (n) {
      return '<option value="' + n.id + '"' + (n.id === nf ? ' selected' : '') + '>' + esc(n.nama) + ' (' + (ada[n.id] || 0) + ')</option>';
    }).join('');
  }
  function nicheSelect(id, val, extra) {
    var g = {}; NN.list.forEach(function (n) { (g[n.grup] = g[n.grup] || []).push(n); });
    return '<select id="' + id + '"' + (extra || '') + '><option value="">— pilih —</option>' + ['Toko', 'Kuliner', 'Jasa'].map(function (k) {
      return '<optgroup label="' + k + '">' + (g[k] || []).map(function (n) { return '<option value="' + n.id + '"' + (n.id === val ? ' selected' : '') + '>' + esc(n.nama) + '</option>'; }).join('') + '</optgroup>';
    }).join('') + '</select>';
  }

  /* ---------- CARI TARGET BARU ---------- */
  function vCari() {
    var bln = new Date(today() + 'T00:00:00').getMonth() + 1;
    var R = (D.riset || []).filter(function (r) { return r['Status'] !== 'Selesai' && r['Status'] !== 'Batal'; });
    var ada = {}; (D.leads || []).forEach(function (l) { var n = nicheOf(l); ada[n] = (ada[n] || 0) + 1; });
    var h = '<h1>Cari target</h1><p class="muted">Pilih jenis usaha & area. Urutan: yang <b>sedang musim</b> dulu, lalu potensi closing. Skor adalah perkiraan awal, akan disesuaikan dengan hasil nyata.</p>' +
      '<label for="c-area">Area</label><select id="c-area">' + AREA.map(function (a) { return '<option' + (a === area ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select>';
    if (R.length) {
      h += '<h3>Permintaan riset berjalan</h3>' + R.map(function (r) {
        return '<div class="card"><div class="top"><div><div class="name">' + esc(nicheNama(r['Niche'])) + '</div><div class="meta">' + esc(r['Area']) + ' · ' + esc(r['Jumlah'] || 10) + ' toko · ' + esc(r['Dibuat'] || '') + '</div></div><span class="pill">' + esc(r['Status']) + '</span></div>' +
          (r['Catatan'] ? '<div class="meta" style="margin-top:6px">' + esc(r['Catatan']) + '</div>' : '') + '</div>';
      }).join('');
    }
    h += '<h3>Jenis usaha</h3>' + NN.urut(bln).map(function (n) {
      var musim = NN.sedangMusim(n, bln);
      return '<div class="card niche"><div class="top"><div><div class="name">' + esc(n.nama) + '</div><div class="meta"><span class="stars" aria-label="Potensi ' + n.skor + ' dari 5">' + stars(n.skor) + '</span> · ' + esc(n.grup) + ' · ' + (ada[n.id] || 0) + ' lead</div></div>' +
        (musim ? '<span class="pill wa">Sedang musim</span>' : '') + '</div>' +
        '<p class="meta" style="margin:8px 0 4px">' + esc(n.alasan) + '</p><p class="meta" style="margin:0 0 10px">Ramai: ' + esc(NN.musimTeks(n)) + ' · Paket awal: ' + esc(n.paket) + '</p>' +
        '<div class="row"><a class="btn" target="_blank" rel="noopener" data-maps="' + n.id + '" href="' + esc(mapsUrl(n, area)) + '">Cari di Maps ↗</a><button class="btn acc" data-riset="' + n.id + '">Minta riset</button></div>' +
        '<div class="row" style="margin-top:8px"><button class="btn" data-addn="' + n.id + '">+ Lead</button><a class="btn" href="../pabrik/index.html?niche=' + n.id + '">Contoh desain</a>' + (ada[n.id] ? '<button class="btn" data-lihat="' + n.id + '">Lihat lead</button>' : '') + '</div></div>';
    }).join('');
    view.innerHTML = h;
    $('#c-area').onchange = function () {
      area = this.value;
      view.querySelectorAll('[data-maps]').forEach(function (a) { a.href = mapsUrl(NN.get(a.dataset.maps), area); });
    };
    view.querySelectorAll('[data-addn]').forEach(function (b) { b.onclick = function () { formLead(null, { 'Niche': b.dataset.addn, 'Alamat / Area': area === 'Kota Malang' ? '' : area }); }; });
    view.querySelectorAll('[data-lihat]').forEach(function (b) { b.onclick = function () { nf = b.dataset.lihat; filter = 'Semua'; goTab('leads'); }; });
    view.querySelectorAll('[data-riset]').forEach(function (b) { b.onclick = function () { mintaRiset(b.dataset.riset); }; });
  }
  function mintaRiset(id) {
    var n = NN.get(id);
    openSheet('Minta riset · ' + esc(n.nama),
      '<p class="muted">Permintaan masuk ke tab <b>Riset</b> di Google Sheet. Claude akan mencari & memverifikasi toko di Google Maps (rating, ulasan, nomor WA bisnis, Instagram), memberi skor, lalu menambahkannya ke Leads dengan status <b>Baru</b>. Tidak ada pesan yang dikirim tanpa approval Anda.</p>' +
      '<label for="r-area">Area</label><select id="r-area">' + AREA.map(function (a) { return '<option' + (a === area ? ' selected' : '') + '>' + a + '</option>'; }).join('') + '</select>' +
      '<label for="r-jml">Jumlah toko</label><select id="r-jml">' + [5, 10, 20].map(function (x) { return '<option' + (x === 10 ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select>' +
      '<label for="r-cat">Catatan (opsional)</label><textarea id="r-cat" placeholder="mis. yang dekat kampus, rating di atas 4,5, belum punya IG rapi"></textarea>' +
      '<div class="row" style="margin-top:14px"><button class="btn pri" id="r-save">Kirim permintaan</button></div>');
    $('#r-save').onclick = function () {
      api('tambahRiset', { niche: id, area: $('#r-area').value, jumlah: Number($('#r-jml').value), catatan: $('#r-cat').value.trim() })
        .then(function () { closeSheet(); toast('Permintaan riset tersimpan'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
    };
  }
  function goTab(t) {
    tab = t;
    document.querySelectorAll('.tabbar button').forEach(function (x) { if (x.dataset.tab === t) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
    render(); window.scrollTo(0, 0);
  }
  function bindCommon() {
    view.querySelectorAll('[data-lead]').forEach(function (el) {
      var go = function () { formLead(el.dataset.lead); };
      el.onclick = go; el.onkeydown = function (e) { if (e.key === 'Enter') go(); };
    });
  }
  function formLead(no, preset) {
    var l = no ? lead(no) : (preset || {});
    var f = function (k, lbl, type) { return '<label for="f-' + k.replace(/\W/g, '') + '">' + lbl + '</label><input id="f-' + k.replace(/\W/g, '') + '" data-k="' + esc(k) + '" ' + (type ? 'type="' + type + '" ' : '') + 'value="' + esc(l[k] || '') + '">'; };
    var num = waNum(l['WA / Telepon']);
    var html = (no ? '<div class="row" style="margin-bottom:6px">' +
        (num ? '<a class="btn wa" target="_blank" rel="noopener" href="' + waUrl(num, '') + '">Chat WA</a>' : '') +
        (l['Slug Pitch'] ? '<a class="btn" target="_blank" rel="noopener" href="' + esc(pitchUrl(l['Slug Pitch'])) + '">Pitch ↗</a>' : '') +
        (l['Instagram'] && !/^\(/.test(l['Instagram']) ? '<a class="btn" target="_blank" rel="noopener" href="https://instagram.com/' + esc(String(l['Instagram']).replace(/^@/, '')) + '">IG ↗</a>' : '') + '</div>' : '') +
      '<label for="f-st">Status</label><select id="f-st" data-k="Status">' + STATUS.map(function (s) { return '<option' + (s === (l['Status'] || 'Baru') ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>' +
      f('Nama Toko', 'Nama toko') + '<div class="grid2"><div>' + f('WA / Telepon', 'WA / Telepon', 'tel') + '</div><div>' + f('Instagram', 'Instagram') + '</div></div>' +
      '<label for="f-niche">Niche (jenis usaha)</label>' + nicheSelect('f-niche', nicheOf(l), ' data-k="Niche"') +
      f('Alamat / Area', 'Alamat') + '<div class="grid2"><div>' + f('Kategori', 'Kategori') + '</div><div>' + f('Prioritas', 'Prioritas (A/B/C)') + '</div></div>' +
      '<label for="f-relasi">Relasi kerja?</label><select id="f-relasi" data-k="Relasi Kerja? (isi Ya/Tidak)">' + ['', 'Tidak', 'Ya', 'Ya?'].map(function (s) { return '<option' + (s === (l['Relasi Kerja? (isi Ya/Tidak)'] || '') ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>' +
      f('Slug Pitch', 'Slug pitch') + '<label for="f-cat">Catatan</label><textarea id="f-cat" data-k="Catatan Riset">' + esc(l['Catatan Riset'] || '') + '</textarea>' +
      '<div class="row" style="margin-top:14px"><button class="btn pri" id="f-save">Simpan</button></div>' +
      (no ? '<div class="row" style="margin-top:10px"><button class="btn" id="f-open">Buat pesan pembuka</button><button class="btn bad" id="f-stop">Jangan dihubungi</button></div>' : '');
    openSheet(no ? esc(l['Nama Toko']) : 'Tambah lead', html);
    $('#f-save').onclick = function () {
      var u = {}; $('#sheet-body').querySelectorAll('[data-k]').forEach(function (el) { u[el.dataset.k] = el.value.trim(); });
      if (!u['Nama Toko']) return toast('Nama toko wajib diisi');
      if (/^ya/i.test(u['Relasi Kerja? (isi Ya/Tidak)']) && u['Status'] !== 'Tahan' && u['Status'] !== 'Stop') { u['Status'] = 'Tahan'; toast('Relasi kerja → status otomatis Tahan', 3000); }
      var p = no ? api('ubahLead', { no: no, ubah: u }) : api('tambahLead', u);
      p.then(function () { closeSheet(); toast('Tersimpan'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
    };
    if (no) {
      $('#f-stop').onclick = function () {
        var al = prompt('Alasan (mis. relasi kerja, toko tutup, minta berhenti):', ''); if (al === null) return;
        api('stopLead', { no: no, alasan: al || 'Tidak berminat' }).then(function () { closeSheet(); toast('Dipindah ke Jangan Dihubungi'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
      };
      $('#f-open').onclick = function () {
        if (!l['Slug Pitch']) return toast('Isi slug pitch dulu & buat pitch-nya di tab Pitch', 3500);
        api('tambahAntrian', { no: no, toko: l['Nama Toko'], kanal: 'WA', tujuan: l['WA / Telepon'], pesan: TPL.pembuka, slug: l['Slug Pitch'] })
          .then(function () { closeSheet(); toast('Masuk antrian approval (tab Hari ini)'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
      };
    }
  }

  /* ---------- PITCH ---------- */
  function vPitch() {
    var P = D.pitch || [];
    view.innerHTML = '<h1>Pitch</h1><p class="muted">Halaman konsep personal per toko. Hanya pitch berstatus <b>Aktif</b> yang bisa dibuka calon klien.</p>' +
      '<div class="row" style="margin:12px 0"><button class="btn acc" id="p-new">+ Pitch baru</button><a class="btn" href="../pabrik/index.html">Pabrik Konten</a></div>' +
      (P.length ? P.map(function (p) {
        return '<div class="card"><div class="top"><div><div class="name">' + esc(p.toko || p.slug) + '</div><div class="meta">' + esc(p.slug) + (p.diperbarui ? ' · ' + esc(p.diperbarui) : '') + '</div></div><span class="pill ' + (p.status === 'Aktif' ? 'wa' : '') + '">' + esc(p.status) + '</span></div>' +
          '<div class="row" style="margin-top:10px"><button class="btn" data-edit="' + esc(p.slug) + '">Ubah</button><a class="btn" target="_blank" rel="noopener" href="' + esc(pitchUrl(p.slug)) + '">Buka ↗</a><button class="btn" data-copy="' + esc(p.slug) + '">Salin link</button></div></div>';
      }).join('') : '<div class="empty">Belum ada pitch.</div>');
    $('#p-new').onclick = function () { formPitch(null, {}); };
    view.querySelectorAll('[data-edit]').forEach(function (b) { b.onclick = function () { api('ambilPitch', { slug: b.dataset.edit }).then(function (r) { formPitch(r.slug, r.data, r.status); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); }); }; });
    view.querySelectorAll('[data-copy]').forEach(function (b) { b.onclick = function () { var u = pitchUrl(b.dataset.copy); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { toast('Link disalin'); }, function () { prompt('Salin link:', u); }); }; });
  }
  function formPitch(slug, d, status) {
    d = d || {}; var t = d.toko || {}, pr = d.produk || [], au = d.audit || [];
    var inp = function (id, lbl, v, type) { return '<label for="' + id + '">' + lbl + '</label><input id="' + id + '" ' + (type ? 'type="' + type + '" ' : '') + 'value="' + esc(v == null ? '' : v) + '">'; };
    var ta = function (id, lbl, v) { return '<label for="' + id + '">' + lbl + '</label><textarea id="' + id + '">' + esc(v || '') + '</textarea>'; };
    var niche = t.niche || (slug && nicheFromSlug(slug)) || 'elektronik', NI = NN.get(niche);
    var TP = window.ADS_TPL;
    var tplOpt = function (v) { return TP.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === v ? ' selected' : '') + '>' + x[1] + '</option>'; }).join(''); };
    var katOpt = function (v, n) { return (n || NI).kat.map(function (k) { return '<option value="' + k.id + '"' + (k.id === v ? ' selected' : '') + '>' + (k.e ? k.e + ' ' : '') + esc(k.l) + '</option>'; }).join(''); };
    var h = inp('p-slug', 'Slug (huruf kecil & tanda -)', slug || '', '') +
      '<label for="p-status">Status</label><select id="p-status">' + ['Draft', 'Aktif', 'Arsip'].map(function (s) { return '<option' + (s === (status || 'Draft') ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select>' +
      '<fieldset><legend>Pembuka</legend>' + inp('p-sapaan', 'Sapaan', d.sapaan || 'Kak') + inp('p-tgl', 'Tanggal', d.tanggal || new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })) + ta('p-pembuka', 'Kalimat pembuka', d.pembuka) + '</fieldset>' +
      '<fieldset><legend>Toko</legend><label for="t-niche">Niche (jenis usaha)</label>' + nicheSelect('t-niche', niche) + inp('t-nama', 'Nama toko', t.nama) + inp('t-tagline', 'Tagline', t.tagline) + inp('t-alamat', 'Alamat singkat', t.alamat) +
      '<div class="grid2"><div>' + inp('t-wa', 'WA toko', t.wa, 'tel') + '</div><div>' + inp('t-ig', 'Instagram', t.ig) + '</div></div>' +
      '<div class="grid2"><div>' + inp('t-w1', 'Warna utama', t.warna1 || '#0f3d91', 'color') + '</div><div>' + inp('t-w2', 'Warna aksen', t.warna2 || '#ffc83d', 'color') + '</div></div>' +
      '<div class="grid2"><div>' + inp('t-rating', 'Rating Google', t.rating) + '</div><div>' + inp('t-ulasan', 'Jumlah ulasan', t.ulasan) + '</div></div>' +
      ta('t-usp', 'Keunggulan toko (1 per baris)', (t.usp || []).join('\n')) + '</fieldset>';
    for (var i = 0; i < 3; i++) {
      var p = pr[i] || {};
      h += '<fieldset><legend>Konsep ' + (i + 1) + '</legend><div class="grid2"><div><label for="k' + i + '-tpl">Template</label><select id="k' + i + '-tpl">' + tplOpt(p.tpl || [NI.tpl[0], 'trust', NI.tpl[1] === 'trust' ? NI.tpl[2] : NI.tpl[1]][i]) + '</select></div><div><label for="k' + i + '-kat">Kategori</label><select id="k' + i + '-kat">' + katOpt(p.kategori) + '</select></div></div>' +
        inp('k' + i + '-nama', 'Nama produk', p.nama) + ta('k' + i + '-spek', 'Detail (1 per baris; untuk Menu/Daftar Harga: Nama - 25000)', (p.spek || []).join('\n')) +
        '<div class="grid2"><div>' + inp('k' + i + '-harga', 'Harga normal', p.harga, 'number') + '</div><div>' + inp('k' + i + '-promo', 'Harga promo', p.hargaPromo, 'number') + '</div></div>' +
        '<div class="grid2"><div>' + inp('k' + i + '-badge', 'Label', p.badge) + '</div><div>' + inp('k' + i + '-bonus', 'Bonus', p.bonus) + '</div></div></fieldset>';
    }
    for (var j = 0; j < 3; j++) {
      var a = au[j] || {};
      h += '<fieldset><legend>Catatan audit ' + (j + 1) + '</legend>' + inp('a' + j + '-judul', 'Judul', a.judul) + ta('a' + j + '-temuan', 'Temuan', a.temuan) + ta('a' + j + '-saran', 'Saran', a.saran) + '</fieldset>';
    }
    h += '<fieldset><legend>Paket</legend><label for="p-paket">Paket yang disarankan</label><select id="p-paket">' + (C.paket || []).map(function (k) { return '<option value="' + k.id + '"' + (k.id === (d.paketSaran || 'starter') ? ' selected' : '') + '>' + esc(k.nama) + '</option>'; }).join('') + '</select>' + ta('p-alasan', 'Alasan', d.alasanPaket) + '</fieldset>' +
      '<div class="row" style="position:sticky;bottom:0;background:var(--bg);padding:10px 0"><button class="btn" id="p-prev">Pratinjau</button><button class="btn pri" id="p-save">Simpan</button></div>';
    openSheet(slug ? 'Ubah pitch' : 'Pitch baru', h);
    $('#t-niche').onchange = function () {
      var n = NN.get(this.value || 'elektronik');
      for (var i = 0; i < 3; i++) { var s = $('#k' + i + '-kat'), cur = s.value; s.innerHTML = katOpt(cur, n); }
    };

    function collect() {
      var v = function (id) { var e = $('#' + id); return e ? e.value.trim() : ''; };
      var lines = function (id) { return v(id).split('\n').map(function (s) { return s.trim(); }).filter(Boolean); };
      var out = { tanggal: v('p-tgl'), sapaan: v('p-sapaan'), pembuka: v('p-pembuka'),
        toko: { niche: v('t-niche'), nama: v('t-nama'), tagline: v('t-tagline'), kota: 'Malang', alamat: v('t-alamat'), wa: v('t-wa'), ig: v('t-ig'), warna1: v('t-w1'), warna2: v('t-w2'), rating: v('t-rating'), ulasan: v('t-ulasan'), usp: lines('t-usp') },
        produk: [], audit: [], paketSaran: v('p-paket'), alasanPaket: v('p-alasan') };
      for (var i = 0; i < 3; i++) {
        var p = { tpl: v('k' + i + '-tpl'), kategori: v('k' + i + '-kat'), nama: v('k' + i + '-nama'), spek: lines('k' + i + '-spek'), harga: Number(v('k' + i + '-harga')) || '', hargaPromo: Number(v('k' + i + '-promo')) || '', badge: v('k' + i + '-badge'), bonus: v('k' + i + '-bonus') };
        if (p.nama || p.tpl === 'trust') out.produk.push(p);
      }
      for (var j = 0; j < 3; j++) { var a = { judul: v('a' + j + '-judul'), temuan: v('a' + j + '-temuan'), saran: v('a' + j + '-saran') }; if (a.judul) out.audit.push(a); }
      return out;
    }
    $('#p-prev').onclick = function () {
      try { localStorage.setItem('amajingAds.preview', JSON.stringify(collect())); } catch (e) { return toast('Browser menolak penyimpanan'); }
      openExternal('../pitch/index.html?preview=1');
    };
    $('#p-save').onclick = function () {
      var s = $('#p-slug').value.trim().toLowerCase();
      if (!/^[a-z0-9-]{2,60}$/.test(s)) return toast('Slug: huruf kecil, angka, tanda - saja', 3500);
      var data = collect(); if (!data.toko.nama) return toast('Nama toko wajib');
      api('simpanPitch', { slug: s, status: $('#p-status').value, data: data }).then(function () { closeSheet(); toast('Pitch disimpan'); load(true); }).catch(function (e) { toast('Gagal: ' + e.message, 4000); });
    };
  }

  /* ---------- ALAT ---------- */
  function vAlat() {
    var sheet = D && D.sheetUrl;
    view.innerHTML = '<h1>Alat</h1><div class="links">' +
      '<a href="../pabrik/index.html">Pabrik Konten<small>Buat desain promo + caption, unduh PNG</small><span>→</span></a>' +
      '<a href="../index.html" target="_blank" rel="noopener">Landing page Amajing Ads<small>Halaman untuk calon klien</small><span>↗</span></a>' +
      (sheet ? '<a href="' + esc(sheet) + '" target="_blank" rel="noopener">Google Sheet CRM<small>Data lengkap (buka di app Google Sheets)</small><span>↗</span></a>' : '') +
      '</div>' +
      '<h3>Pengaturan perangkat ini</h3><div class="card">' +
      '<label for="s-api">URL API (Apps Script /exec)</label><input id="s-api" inputmode="url" value="' + esc(cfg.api || '') + '" placeholder="https://script.google.com/macros/s/…/exec">' +
      '<label for="s-pin">PIN</label><input id="s-pin" type="password" autocomplete="current-password" value="' + esc(cfg.pin || '') + '">' +
      '<label for="s-nama">Nama Anda di pesan</label><input id="s-nama" value="' + esc(cfg.nama || '') + '" placeholder="mis. Andi">' +
      '<label for="s-situs">URL situs (opsional)</label><input id="s-situs" inputmode="url" value="' + esc(cfg.situs || '') + '" placeholder="otomatis dari alamat halaman ini">' +
      '<label for="s-tema">Tema</label><select id="s-tema">' + [['', 'Ikuti HP'], ['light', 'Terang'], ['dark', 'Gelap']].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === (cfg.tema || '') ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
      '<div class="row" style="margin-top:14px"><button class="btn pri" id="s-save">Simpan & sambungkan</button></div>' +
      '<p class="muted" style="margin-top:10px">PIN & URL hanya disimpan di HP ini. Kosongkan untuk kembali ke mode demo.</p></div>' +
      '<h3>Pasang di layar utama HP</h3><div class="card muted">Android (Chrome): menu ⋮ → <b>Tambahkan ke layar utama</b>.<br>iPhone (Safari): tombol Bagikan → <b>Tambah ke Layar Utama</b>.</div>';
    $('#s-save').onclick = function () {
      cfg.api = $('#s-api').value.trim(); cfg.pin = $('#s-pin').value.trim(); cfg.nama = $('#s-nama').value.trim();
      cfg.situs = $('#s-situs').value.trim(); cfg.tema = $('#s-tema').value;
      if (cfg.api && !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(cfg.api)) return toast('URL API harus berakhiran /exec dari script.google.com', 4000);
      saveCfg(); applyTheme(); toast(demo() ? 'Disimpan (mode demo)' : 'Menyambungkan…'); load();
    };
  }

  /* ---------- sheet (panel bawah) ---------- */
  var lastFocus = null;
  function openSheet(title, html) {
    lastFocus = document.activeElement;
    $('#sheet-title').innerHTML = title; $('#sheet-body').innerHTML = html; $('#sheet').hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { var f = $('#sheet-body input, #sheet-body select, #sheet-body textarea, #sheet-body button'); if (f) f.focus({ preventScroll: true }); }, 30);
  }
  function closeSheet() { $('#sheet').hidden = true; document.body.style.overflow = ''; if (lastFocus) try { lastFocus.focus(); } catch (e) {} }
  $('#sheet').addEventListener('click', function (e) { if (e.target.hasAttribute('data-close')) closeSheet(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });

  function nicheFromSlug(s) { var l = (D.leads || []).filter(function (x) { return x['Slug Pitch'] === s; })[0]; return l ? nicheOf(l) : ''; }
  window.ADS_TPL = [['harga', 'Harga Kilat'], ['cicilan', 'Cicilan Ringan'], ['spek', 'Detail Lengkap'], ['flash', 'Flash Sale'], ['trust', 'Kenapa Kami'], ['menu', 'Menu / Daftar Harga']];

  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('../sw.js').catch(function () {});
  load();
  window.DASBOR = { load: load, state: function () { return { D: D, cfg: cfg, demo: demo() }; } };
})();
