/* Amajing Ads — mesin template konten (canvas). Dipakai Pabrik Konten, landing page, dan halaman pitch.
   AdsEngine.render(canvas, templateId, format, toko, produk, gambar?) lalu canvas.toDataURL() untuk PNG. */
(function () {
  'use strict';

  var SIZES = { feed: [1080, 1350], story: [1080, 1920], square: [1080, 1080] };
  var F_HEAD = '"AdsSora", "Sora", system-ui, sans-serif';
  var F_BODY = '"AdsJakarta", "Plus Jakarta Sans", system-ui, sans-serif';
  var F_EMO = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';

  /* istilah per niche (assets/niche.js). Tanpa niche.js → istilah toko elektronik. */
  var N_DEF = { id: 'elektronik', grup: 'Toko', tagline: 'Toko elektronik', cta: 'Chat / tanya stok', detail: 'SPEK LENGKAP', kenapa: 'belanja',
    usp: ['Garansi resmi', 'Bisa cek barang dulu', 'Tukar tambah', 'Antar area {kota}'], tags: ['#elektronik{kota}', '#{kota}info'],
    penutup: 'Tanya stok dulu boleh, mampir langsung juga boleh 🙌', kat: [] };
  function NI(t) { return window.ADS_NICHE ? window.ADS_NICHE.get(t && t.niche) : N_DEF; }
  function sub(s, t) { return String(s || '').replace(/\{kota\}/g, (t && t.kota) || 'Malang'); }
  function grup(t) { return NI(t).grup || 'Toko'; }
  function satuan(t) { return { Kuliner: 'porsi', Jasa: 'slot' }[grup(t)] || 'unit'; }
  function defUsp(t) { return (t.usp && t.usp.length ? t.usp : NI(t).usp.map(function (u) { return sub(u, t); })); }

  /* ---------- util warna ---------- */
  function hexToRgb(h) {
    h = String(h || '#000').replace('#', '');
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    var n = parseInt(h, 16) || 0;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(r) {
    return '#' + r.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join('');
  }
  function mix(a, b, t) { var x = hexToRgb(a), y = hexToRgb(b); return rgbToHex([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }
  function lum(h) { var c = hexToRgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function onColor(h) { return lum(h) > 0.45 ? '#10131f' : '#ffffff'; }
  function alpha(h, a) { var c = hexToRgb(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; }

  function fmtRp(n) {
    n = Number(String(n == null ? '' : n).replace(/[^\d]/g, ''));
    if (!n) return '';
    return 'Rp' + n.toLocaleString('id-ID');
  }
  function fmtWa(w) {
    w = String(w || '').replace(/[^\d]/g, '');
    if (!w) return '';
    if (w.indexOf('62') === 0) w = '0' + w.slice(2);
    return w.replace(/^(\d{4})(\d{4})(\d+)$/, '$1-$2-$3');
  }

  /* ---------- util gambar ---------- */
  function rr(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function font(ctx, w, px, fam) { ctx.font = w + ' ' + Math.round(px) + 'px ' + (fam || F_BODY); }
  /* Kecilkan ukuran huruf sampai teks muat di maxW. Kembalikan ukuran akhir. */
  function fit(ctx, text, w, px, fam, maxW, minPx) {
    minPx = minPx || 18;
    font(ctx, w, px, fam);
    while (ctx.measureText(text).width > maxW && px > minPx) { px -= 2; font(ctx, w, px, fam); }
    return px;
  }
  function wrap(ctx, text, maxW) {
    var words = String(text || '').split(/\s+/), lines = [], cur = '';
    words.forEach(function (wd) {
      var t = cur ? cur + ' ' + wd : wd;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = wd; } else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }
  /* Tulis teks multi-baris; kecilkan agar <= maxLines. Kembalikan y bawah. */
  function block(ctx, text, x, y, maxW, px, opt) {
    opt = opt || {};
    var w = opt.weight || 800, fam = opt.fam || F_HEAD, maxLines = opt.lines || 2, lh = opt.lh || 1.08, min = opt.min || 26;
    var lines;
    for (;;) {
      font(ctx, w, px, fam);
      lines = wrap(ctx, text, maxW);
      if (lines.length <= maxLines || px <= min) break;
      px -= 3;
    }
    if (lines.length > maxLines) { lines = lines.slice(0, maxLines); lines[maxLines - 1] += '…'; }
    ctx.textBaseline = 'top';
    lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * px * lh); });
    return y + lines.length * px * lh;
  }

  /* ---------- ilustrasi perangkat (dipakai jika belum ada foto produk) ---------- */
  function screen(ctx, x, y, w, h, acc, r) {
    var g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, mix(acc, '#0a0d1a', 0.25));
    g.addColorStop(1, mix(acc, '#0a0d1a', 0.85));
    ctx.fillStyle = g; rr(ctx, x, y, w, h, r || 0); ctx.fill();
    ctx.save(); rr(ctx, x, y, w, h, r || 0); ctx.clip();
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(x, y + h * (0.55 + i * 0.12));
      ctx.bezierCurveTo(x + w * 0.3, y + h * (0.25 + i * 0.1), x + w * 0.65, y + h * (0.95 - i * 0.05), x + w, y + h * (0.45 + i * 0.1));
      ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath();
      ctx.fillStyle = alpha(i === 1 ? '#ffffff' : acc, 0.13 + i * 0.05); ctx.fill();
    }
    var sh = ctx.createLinearGradient(x, y, x + w * 0.6, y + h * 0.6);
    sh.addColorStop(0, 'rgba(255,255,255,0.18)'); sh.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sh; ctx.fillRect(x, y, w, h);
    ctx.restore();
  }
  function shadow(ctx, cx, cy, w, h) {
    var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, w / 2);
    g.addColorStop(0, 'rgba(0,0,0,0.35)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1, h / w); ctx.translate(-cx, -cy);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, w / 2, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  function drawDevice(ctx, kind, x, y, w, h, acc) {
    var cx = x + w / 2, body = '#1c2030', edge = '#2c3246';
    ctx.save();
    if (kind === 'hp' || kind === 'tablet') {
      var ratio = kind === 'hp' ? 0.49 : 0.74;
      var dh = h * 0.94, dw = dh * ratio;
      if (dw > w * 0.9) { dw = w * 0.9; dh = dw / ratio; }
      var dx = cx - dw / 2, dy = y + (h - dh) / 2 - h * 0.02;
      shadow(ctx, cx, dy + dh + h * 0.02, dw * 1.3, h * 0.06);
      ctx.fillStyle = edge; rr(ctx, dx, dy, dw, dh, dw * 0.13); ctx.fill();
      ctx.fillStyle = body; rr(ctx, dx + dw * 0.02, dy + dw * 0.02, dw * 0.96, dh - dw * 0.04, dw * 0.12); ctx.fill();
      var p = dw * 0.045;
      screen(ctx, dx + p, dy + p, dw - p * 2, dh - p * 2, acc, dw * 0.09);
      if (kind === 'hp') { ctx.fillStyle = '#05060a'; ctx.beginPath(); ctx.arc(cx, dy + p + dw * 0.07, dw * 0.03, 0, Math.PI * 2); ctx.fill(); }
    } else if (kind === 'tv' || kind === 'monitor') {
      var sw = w * 0.96, shh = sw * 0.58;
      if (shh > h * 0.8) { shh = h * 0.8; sw = shh / 0.58; }
      var sx = cx - sw / 2, sy = y + (h - shh) / 2 - h * 0.08;
      var standH = h * 0.12;
      shadow(ctx, cx, sy + shh + standH, sw * 0.8, h * 0.05);
      ctx.fillStyle = edge;
      if (kind === 'tv') {
        ctx.fillRect(sx + sw * 0.18, sy + shh, sw * 0.02, standH); ctx.fillRect(sx + sw * 0.8, sy + shh, sw * 0.02, standH);
      } else {
        ctx.fillRect(cx - sw * 0.03, sy + shh, sw * 0.06, standH); rr(ctx, cx - sw * 0.16, sy + shh + standH - 10, sw * 0.32, 14, 7); ctx.fill();
      }
      ctx.fillStyle = body; rr(ctx, sx, sy, sw, shh, 10); ctx.fill();
      screen(ctx, sx + sw * 0.012, sy + sw * 0.012, sw * 0.976, shh - sw * 0.03, acc, 4);
    } else { /* laptop (default) */
      var lw = w * 0.86, lh = lw * 0.6;
      if (lh > h * 0.82) { lh = h * 0.82; lw = lh / 0.6; }
      var lx = cx - lw / 2, ly = y + (h - lh) / 2 - h * 0.05;
      var baseH = lh * 0.07, baseW = lw * 1.16;
      shadow(ctx, cx, ly + lh + baseH, baseW, h * 0.06);
      ctx.fillStyle = body; rr(ctx, lx, ly, lw, lh, lw * 0.025); ctx.fill();
      screen(ctx, lx + lw * 0.025, ly + lw * 0.025, lw * 0.95, lh - lw * 0.05, acc, 6);
      ctx.fillStyle = '#05060a'; ctx.beginPath(); ctx.arc(cx, ly + lw * 0.012, 3, 0, Math.PI * 2); ctx.fill();
      var g = ctx.createLinearGradient(0, ly + lh, 0, ly + lh + baseH);
      g.addColorStop(0, '#c9ceda'); g.addColorStop(1, '#8a91a6');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx - lw / 2 - lw * 0.01, ly + lh);
      ctx.lineTo(cx + lw / 2 + lw * 0.01, ly + lh);
      ctx.lineTo(cx + baseW / 2, ly + lh + baseH * 0.75);
      ctx.quadraticCurveTo(cx + baseW / 2, ly + lh + baseH, cx + baseW / 2 - 12, ly + lh + baseH);
      ctx.lineTo(cx - baseW / 2 + 12, ly + lh + baseH);
      ctx.quadraticCurveTo(cx - baseW / 2, ly + lh + baseH, cx - baseW / 2, ly + lh + baseH * 0.75);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#7a8196'; rr(ctx, cx - lw * 0.08, ly + lh, lw * 0.16, baseH * 0.28, 4); ctx.fill();
    }
    ctx.restore();
  }
  /* ilustrasi non-perangkat (kuliner, bangunan, jasa): emoji besar di atas "panggung" bulat */
  function emojiOf(t, kind) {
    var k = window.ADS_NICHE ? window.ADS_NICHE.kat(t && t.niche, kind) : null;
    return (k && k.e) || '';
  }
  function drawEmoji(ctx, e, x, y, w, h, acc) {
    var cx = x + w / 2, cy = y + h / 2, r = Math.min(w, h) * 0.46;
    ctx.save();
    var g = ctx.createRadialGradient(cx, cy - r * 0.2, r * 0.1, cx, cy, r);
    g.addColorStop(0, alpha('#ffffff', 0.32)); g.addColorStop(1, alpha(acc, 0.22));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = alpha(acc, 0.55); ctx.lineWidth = 6; ctx.setLineDash([2, 16]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, r + 18, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    shadow(ctx, cx, cy + r * 0.62, r * 1.3, r * 0.16);
    var px = r * 1.15;
    ctx.font = Math.round(px) + 'px ' + F_EMO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(e, cx, cy + px * 0.04);
    ctx.restore(); ctx.textAlign = 'left';
  }
  function drawProduct(ctx, img, kind, x, y, w, h, acc, t) {
    if (img && img.width) {
      var s = Math.min(w / img.width, h / img.height);
      var iw = img.width * s, ih = img.height * s;
      shadow(ctx, x + w / 2, y + (h + ih) / 2, iw * 0.9, h * 0.06);
      ctx.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
      return;
    }
    var e = emojiOf(t, kind);
    if (e) drawEmoji(ctx, e, x, y, w, h, acc); else drawDevice(ctx, kind, x, y, w, h, acc);
  }

  /* ---------- elemen bersama ---------- */
  function storeMark(ctx, t, x, y, size, col, bg) {
    var ini = String(t.nama || 'T').trim().split(/\s+/).slice(0, 2).map(function (s) { return s[0]; }).join('').toUpperCase();
    ctx.fillStyle = bg; rr(ctx, x, y, size, size, size * 0.28); ctx.fill();
    ctx.fillStyle = col; font(ctx, 800, size * 0.42, F_HEAD); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ini, x + size / 2, y + size / 2 + 2); ctx.textAlign = 'left';
  }
  function header(ctx, t, W, pad, y, ink, mark, markInk, right) {
    var s = 72;
    storeMark(ctx, t, pad, y, s, markInk, mark);
    ctx.fillStyle = ink; ctx.textBaseline = 'middle';
    var nm = String(t.nama || 'Nama Toko');
    fit(ctx, nm, 800, 40, F_HEAD, W - pad * 2 - s - 24 - (right ? 260 : 0), 24);
    ctx.fillText(nm, pad + s + 22, y + s / 2 - 13);
    font(ctx, 600, 24); ctx.globalAlpha = 0.72;
    ctx.fillText(t.tagline || (sub(NI(t).tagline, t) + ' · ' + (t.kota || 'Malang')), pad + s + 22, y + s / 2 + 22);
    ctx.globalAlpha = 1;
    if (right) {
      font(ctx, 800, 26, F_HEAD);
      var rw = ctx.measureText(right).width + 44;
      ctx.fillStyle = right.bg; rr(ctx, W - pad - rw, y + 12, rw, 50, 25); ctx.fill();
      ctx.fillStyle = right.fg; ctx.textAlign = 'center'; ctx.fillText(String(right), W - pad - rw / 2, y + 38); ctx.textAlign = 'left';
    }
  }
  function footer(ctx, t, W, H, pad, bg, fg, acc) {
    var fh = 128, y = H - fh;
    ctx.fillStyle = bg; ctx.fillRect(0, y, W, fh);
    ctx.fillStyle = acc; ctx.fillRect(0, y, W, 6);
    var wa = fmtWa(t.wa);
    ctx.textBaseline = 'middle';
    // ikon WA sederhana
    ctx.fillStyle = '#25D366'; ctx.beginPath(); ctx.arc(pad + 28, y + fh / 2 + 3, 28, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(pad + 28, y + fh / 2 + 3, 15, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = fg;
    fit(ctx, wa || 'Chat WhatsApp', 800, 40, F_HEAD, W * 0.46, 26);
    ctx.fillText(wa || 'Chat WhatsApp', pad + 72, y + fh / 2 - 12);
    font(ctx, 600, 22); ctx.globalAlpha = 0.75; ctx.fillText(NI(t).cta, pad + 72, y + fh / 2 + 24); ctx.globalAlpha = 1;
    var addr = t.alamat || (t.kota || 'Malang');
    ctx.textAlign = 'right';
    var aw = W * 0.4;
    font(ctx, 700, 24);
    var lines = wrap(ctx, addr, aw).slice(0, 2);
    lines.forEach(function (l, i) { ctx.fillText(l, W - pad, y + fh / 2 + (i - (lines.length - 1) / 2) * 30 + 3); });
    if (t.ig) { font(ctx, 600, 20); ctx.globalAlpha = 0.7; ctx.fillText('@' + String(t.ig).replace(/^@/, ''), W - pad, y + 22); ctx.globalAlpha = 1; }
    ctx.textAlign = 'left';
    return y;
  }
  function priceBlock(ctx, p, x, y, maxW, colMain, colStrike, big) {
    var promo = fmtRp(p.hargaPromo) || fmtRp(p.harga), normal = p.hargaPromo ? fmtRp(p.harga) : '';
    ctx.textBaseline = 'top';
    if (normal) {
      ctx.fillStyle = colStrike; font(ctx, 700, big * 0.36);
      ctx.fillText(normal, x, y);
      var nw = ctx.measureText(normal).width;
      ctx.strokeStyle = colStrike; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 4, y + big * 0.2); ctx.lineTo(x + nw + 4, y + big * 0.2); ctx.stroke();
      y += big * 0.46;
    }
    ctx.fillStyle = colMain;
    var px = fit(ctx, promo || 'Tanya harga', 800, big, F_HEAD, maxW, 40);
    ctx.fillText(promo || 'Tanya harga', x, y);
    return y + px * 1.02;
  }
  function chips(ctx, list, x, y, maxW, bg, fg, px) {
    px = px || 26; font(ctx, 700, px);
    var cx = x, cy = y, h = px * 1.9, gap = 12;
    (list || []).slice(0, 5).forEach(function (s) {
      s = String(s); var w = ctx.measureText(s).width + px * 1.3;
      if (cx + w > x + maxW) { cx = x; cy += h + gap; }
      ctx.fillStyle = bg; rr(ctx, cx, cy, w, h, h / 2); ctx.fill();
      ctx.fillStyle = fg; ctx.textBaseline = 'middle'; ctx.fillText(s, cx + px * 0.65, cy + h / 2 + 1);
      cx += w + gap;
    });
    return cy + h;
  }
  function badge(ctx, text, x, y, bg, fg, px, rot) {
    font(ctx, 800, px, F_HEAD);
    var w = ctx.measureText(text).width + px * 1.2, h = px * 1.7;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
    ctx.fillStyle = bg; rr(ctx, -w / 2, -h / 2, w, h, 12); ctx.fill();
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 2);
    ctx.restore(); ctx.textAlign = 'left';
  }
  function specs(p) { return (p.spek || []).filter(Boolean); }
  function diskonPct(p) {
    var a = Number(String(p.harga || '').replace(/\D/g, '')), b = Number(String(p.hargaPromo || '').replace(/\D/g, ''));
    return a && b && b < a ? Math.round((1 - b / a) * 100) : 0;
  }

  /* ---------- template ---------- */
  var T = {};

  T.harga = function (ctx, W, H, t, p, img) {
    var c1 = t.warna1 || '#13306b', c2 = t.warna2 || '#ffd23f', pad = 64;
    var g = ctx.createLinearGradient(0, 0, W * 0.4, H);
    g.addColorStop(0, mix(c1, '#ffffff', 0.08)); g.addColorStop(1, mix(c1, '#000000', 0.55));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = alpha(c2, 0.14); ctx.beginPath(); ctx.arc(W * 0.85, H * 0.36, W * 0.48, 0, Math.PI * 2); ctx.fill();
    var ink = onColor(mix(c1, '#000', 0.3));
    var right = new String(p.badge || 'PROMO'); right.bg = c2; right.fg = onColor(c2);
    header(ctx, t, W, pad, pad, ink, c2, onColor(c2), right);
    var story = H / W > 1.4;
    var imgY = pad + 120, imgH = story ? H * 0.36 : H * 0.34;
    drawProduct(ctx, img, p.kategori, pad, imgY, W - pad * 2, imgH, c2, t);
    var d = diskonPct(p);
    if (d) badge(ctx, 'HEMAT ' + d + '%', W - pad - 110, imgY + 40, '#ff4d3d', '#fff', 34, 0.12);
    var y = imgY + imgH + (story ? 60 : 30);
    ctx.fillStyle = ink;
    y = block(ctx, p.nama || 'Nama Produk', pad, y, W - pad * 2, story ? 76 : 64, { lines: 2 });
    y = chips(ctx, specs(p), pad, y + 20, W - pad * 2, alpha('#ffffff', 0.14), ink, 25);
    y = priceBlock(ctx, p, pad, y + (story ? 50 : 24), W - pad * 2, c2, alpha(ink, 0.7), story ? 120 : 100);
    if (p.bonus && y < H - 230) { ctx.fillStyle = ink; font(ctx, 700, 28); ctx.textBaseline = 'top'; ctx.fillText('🎁 ' + p.bonus, pad, y + 14); }
    footer(ctx, t, W, H, pad, mix(c1, '#000', 0.7), '#fff', c2);
  };

  T.cicilan = function (ctx, W, H, t, p, img) {
    var c1 = t.warna1 || '#13306b', c2 = t.warna2 || '#ffd23f', pad = 64, bg = '#f6f4ee';
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = c1; rr(ctx, -40, -40, W + 80, H * 0.5, 80); ctx.fill();
    var ink = onColor(c1);
    header(ctx, t, W, pad, pad, ink, c2, onColor(c2));
    var story = H / W > 1.4;
    ctx.fillStyle = c2; font(ctx, 800, story ? 44 : 38, F_HEAD); ctx.textBaseline = 'top';
    ctx.fillText(p.headline || 'Bisa dicicil, ringan!', pad, pad + 120);
    ctx.fillStyle = ink;
    var n = Number(String(p.hargaPromo || p.harga || '').replace(/\D/g, '')), ten = Number(p.tenor) || 12;
    var per = p.cicilan ? fmtRp(p.cicilan) : (n ? fmtRp(Math.ceil(n / ten / 1000) * 1000) : 'Rp —');
    font(ctx, 700, 34); ctx.fillText('mulai', pad, pad + 186);
    var px = fit(ctx, per, 800, story ? 150 : 128, F_HEAD, W - pad * 2, 60);
    ctx.fillText(per, pad, pad + 226);
    font(ctx, 700, 34); ctx.fillText('/bulan  ·  ' + ten + 'x', pad, pad + 236 + px);
    var imgY = H * 0.5 - (story ? 120 : 150), imgH = story ? H * 0.32 : H * 0.36;
    drawProduct(ctx, img, p.kategori, pad, imgY, W - pad * 2, imgH, c2, t);
    var y = imgY + imgH + 30;
    ctx.fillStyle = '#10131f';
    y = block(ctx, p.nama || 'Nama Produk', pad, y, W - pad * 2, 56, { lines: 2 });
    ctx.fillStyle = '#4a5068'; font(ctx, 600, 28);
    var harga = fmtRp(p.hargaPromo || p.harga);
    ctx.fillText((harga ? 'Harga cash ' + harga : '') + (p.syarat ? '  ·  ' + p.syarat : ''), pad, y + 16);
    if (!p.cicilan) { font(ctx, 500, 21); ctx.fillStyle = '#6b7089'; ctx.fillText('*Simulasi. Angsuran final mengikuti ketentuan leasing / bank.', pad, y + 60); }
    footer(ctx, t, W, H, pad, c1, ink, c2);
  };

  T.spek = function (ctx, W, H, t, p, img) {
    var c1 = t.warna1 || '#13306b', c2 = t.warna2 || '#ffd23f', pad = 64;
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = mix(c1, '#ffffff', 0.9); ctx.fillRect(0, 0, W, H * 0.46);
    header(ctx, t, W, pad, pad, '#10131f', c1, onColor(c1));
    var story = H / W > 1.4;
    var imgY = pad + 110, imgH = story ? H * 0.3 : H * 0.3;
    drawProduct(ctx, img, p.kategori, pad + 40, imgY, W - pad * 2 - 80, imgH, c1, t);
    var y = imgY + imgH + 40;
    ctx.fillStyle = c1; font(ctx, 800, 26, F_HEAD); ctx.textBaseline = 'top';
    ctx.fillText(p.label || NI(t).detail, pad, y);
    ctx.fillStyle = '#10131f';
    y = block(ctx, p.nama || 'Nama Produk', pad, y + 40, W - pad * 2, 54, { lines: 2 });
    y += 18;
    var list = specs(p).slice(0, story ? 6 : 5);
    var rowH = story ? 74 : 62;
    list.forEach(function (s, i) {
      ctx.fillStyle = i % 2 ? '#ffffff' : '#f4f5f9'; rr(ctx, pad, y, W - pad * 2, rowH - 8, 14); ctx.fill();
      ctx.fillStyle = c1; rr(ctx, pad + 16, y + (rowH - 8) / 2 - 18, 36, 36, 10); ctx.fill();
      ctx.fillStyle = onColor(c1); font(ctx, 800, 20, F_HEAD); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(i + 1), pad + 34, y + (rowH - 8) / 2 + 1); ctx.textAlign = 'left';
      ctx.fillStyle = '#10131f'; fit(ctx, String(s), 700, 28, F_BODY, W - pad * 2 - 90, 18);
      ctx.fillText(String(s), pad + 70, y + (rowH - 8) / 2 + 1);
      y += rowH;
    });
    if (p.cocok) { ctx.fillStyle = '#4a5068'; font(ctx, 600, 26); ctx.textBaseline = 'top'; ctx.fillText('Cocok untuk: ' + p.cocok, pad, y + 6); y += 46; }
    var harga = fmtRp(p.hargaPromo || p.harga);
    if (harga && y < H - 230) {
      ctx.fillStyle = c2; rr(ctx, pad, y + 12, W - pad * 2, 84, 20); ctx.fill();
      ctx.fillStyle = onColor(c2); font(ctx, 800, 44, F_HEAD); ctx.textBaseline = 'middle';
      ctx.fillText(harga, pad + 28, y + 56);
      font(ctx, 700, 24); ctx.textAlign = 'right'; ctx.fillText(p.badge || (grup(t) === 'Toko' ? 'Ready stok' : 'Tersedia'), W - pad - 28, y + 56); ctx.textAlign = 'left';
    }
    footer(ctx, t, W, H, pad, '#10131f', '#fff', c2);
  };

  T.flash = function (ctx, W, H, t, p, img) {
    var c1 = t.warna1 || '#13306b', c2 = t.warna2 || '#ffd23f', pad = 64, red = '#ff3b30';
    ctx.fillStyle = '#0f0f14'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.globalAlpha = 0.08; ctx.fillStyle = c2;
    for (var i = -H; i < W; i += 90) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 45, 0); ctx.lineTo(i + 45 + H, H); ctx.lineTo(i + H, H); ctx.fill(); }
    ctx.restore();
    header(ctx, t, W, pad, pad, '#ffffff', c2, onColor(c2));
    var story = H / W > 1.4;
    ctx.save(); ctx.translate(W / 2, pad + 210); ctx.rotate(-0.05);
    ctx.fillStyle = red; ctx.fillRect(-W, -62, W * 2, 124);
    ctx.fillStyle = '#fff'; font(ctx, 800, 86, F_HEAD); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(p.headline || '⚡ FLASH SALE ⚡', 0, 4);
    ctx.restore(); ctx.textAlign = 'left';
    var imgY = pad + 300, imgH = story ? H * 0.32 : H * 0.28;
    drawProduct(ctx, img, p.kategori, pad, imgY, W - pad * 2, imgH, c2, t);
    var y = imgY + imgH + 30;
    ctx.fillStyle = '#fff';
    y = block(ctx, p.nama || 'Nama Produk', pad, y, W - pad * 2, 58, { lines: 2 });
    var py = y + 20;
    y = priceBlock(ctx, p, pad, py, W - pad * 2 - 330, c2, 'rgba(255,255,255,0.6)', story ? 110 : 92);
    var info = [p.sampai ? 'Sampai ' + p.sampai : 'Waktu terbatas', p.stok ? 'Sisa ' + p.stok + ' ' + satuan(t) : (grup(t) === 'Jasa' ? 'Kuota terbatas' : 'Stok terbatas')];
    var bx = W - pad - 300, bh = Math.max(140, y - py), by = py;
    ctx.fillStyle = alpha('#ffffff', 0.08); rr(ctx, bx, by, 300, bh, 22); ctx.fill();
    ctx.strokeStyle = c2; ctx.lineWidth = 3; rr(ctx, bx, by, 300, bh, 22); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle';
    info.forEach(function (s, k) { fit(ctx, s, 700, 30, F_BODY, 260, 18); ctx.fillText(s, bx + 22, by + bh / 2 + (k - 0.5) * 52); });
    footer(ctx, t, W, H, pad, red, '#fff', c2);
  };

  T.trust = function (ctx, W, H, t, p, img) {
    var c1 = t.warna1 || '#13306b', c2 = t.warna2 || '#ffd23f', pad = 64;
    var g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, c1); g.addColorStop(1, mix(c1, '#000', 0.5));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    var ink = onColor(c1);
    header(ctx, t, W, pad, pad, ink, c2, onColor(c2));
    var story = H / W > 1.4;
    ctx.fillStyle = ink; ctx.textBaseline = 'top';
    var y = block(ctx, 'Kenapa ' + NI(t).kenapa + ' di ' + (t.nama || 'toko kami') + '?', pad, pad + 140, W - pad * 2, story ? 78 : 66, { lines: 3 });
    var usp = defUsp(t).slice(0, 4);
    y += 40;
    var ratingH = t.rating ? 170 : 40;
    var colW = (W - pad * 2 - 24) / 2, cardH = Math.max(170, Math.min(story ? 340 : 280, (H - 128 - y - ratingH - 48) / 2));
    usp.forEach(function (u, i) {
      var cx = pad + (i % 2) * (colW + 24), cy = y + Math.floor(i / 2) * (cardH + 24);
      ctx.fillStyle = alpha('#ffffff', 0.1); rr(ctx, cx, cy, colW, cardH, 26); ctx.fill();
      ctx.fillStyle = c2; ctx.beginPath(); ctx.arc(cx + 58, cy + 60, 32, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = onColor(c2); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(cx + 44, cy + 61); ctx.lineTo(cx + 54, cy + 72); ctx.lineTo(cx + 73, cy + 48); ctx.stroke();
      ctx.fillStyle = ink; block(ctx, u, cx + 28, cy + cardH - 130, colW - 56, 44, { lines: 2, weight: 800, min: 24 });
    });
    y += 2 * (cardH + 24) + 20;
    if (t.rating) {
      ctx.fillStyle = alpha('#000000', 0.18); rr(ctx, pad, y, W - pad * 2, 140, 26); ctx.fill();
      ctx.fillStyle = ink; font(ctx, 800, 84, F_HEAD); ctx.textBaseline = 'middle';
      ctx.fillText(String(t.rating), pad + 32, y + 72);
      var rw = ctx.measureText(String(t.rating)).width;
      ctx.fillStyle = c2; font(ctx, 800, 50, F_HEAD); ctx.fillText('★★★★★', pad + 64 + rw, y + 50);
      ctx.fillStyle = ink; font(ctx, 600, 26); ctx.globalAlpha = 0.85;
      ctx.fillText((t.ulasan ? t.ulasan + ' ulasan ' : 'Ulasan ') + 'di Google Maps', pad + 64 + rw, y + 100); ctx.globalAlpha = 1;
    }
    footer(ctx, t, W, H, pad, mix(c1, '#000', 0.75), '#fff', c2);
  };

  /* "Nama item - 25000" / "Kiloan: 7rb/kg" / "Semen 50kg | Rp65.000" → {nama, harga} */
  function menuItems(p) {
    return specs(p).map(function (s) {
      s = String(s);
      var m = s.match(/^(.+?)\s*(?:[-–—:|=]|\.{2,})\s*(?:rp\.?\s*)?(\d[\d.,]*)\s*(rb|ribu|k|jt|juta)?\s*(\/\s*\S+)?\s*$/i);
      if (!m) return { nama: s, harga: '' };
      var h = m[3] ? 'Rp' + m[2] + (/^j/i.test(m[3]) ? 'jt' : 'rb') : fmtRp(m[2]);
      return { nama: m[1].trim(), harga: h + (m[4] ? m[4].replace(/\s+/g, '') : '') };
    });
  }

  T.menu = function (ctx, W, H, t, p, img) {
    var c1 = t.warna1 || '#13306b', c2 = t.warna2 || '#ffd23f', pad = 64, ink = '#10131f';
    ctx.fillStyle = mix(c1, '#ffffff', 0.92); ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = alpha(c2, 0.35); ctx.beginPath(); ctx.arc(W * 0.92, H * 0.2, W * 0.36, 0, Math.PI * 2); ctx.fill();
    header(ctx, t, W, pad, pad, ink, c1, onColor(c1));
    var story = H / W > 1.4, sq = H / W < 1.1;
    var top = pad + 124, ill = sq ? 210 : 270;
    drawProduct(ctx, img, p.kategori, W - pad - ill, top - 6, ill, ill, c2, t);
    var label = p.label || (grup(t) === 'Kuliner' ? 'MENU' : 'DAFTAR HARGA');
    ctx.fillStyle = c1; font(ctx, 800, 26, F_HEAD); ctx.textBaseline = 'top'; ctx.fillText(label, pad, top + 8);
    ctx.fillStyle = ink;
    var y = block(ctx, p.nama || (grup(t) === 'Kuliner' ? 'Menu andalan kami' : 'Harga terbaru'), pad, top + 48, W - pad * 2 - ill - 24, sq ? 54 : 66, { lines: 3 });
    y = Math.max(y, top + ill - 10) + 26;
    var items = menuItems(p), bonusH = p.bonus ? 64 : 0;
    var maxY = H - 128 - 30 - bonusH;
    var rowH = story ? 96 : (sq ? 64 : 82);
    var n = Math.max(0, Math.min(items.length, 8, Math.floor((maxY - y - 24) / rowH)));
    if (n) rowH = Math.max(rowH, Math.min(story ? 124 : (sq ? 72 : 104), Math.floor((maxY - y - 24) / n)));
    if (!n) {
      ctx.fillStyle = '#6b7089'; font(ctx, 600, 26); ctx.fillText('Tulis isi di kolom detail: "Nama item - 25000"', pad, y + 10);
      y += 60;
    } else {
      ctx.fillStyle = '#ffffff'; rr(ctx, pad, y, W - pad * 2, n * rowH + 24, 26); ctx.fill();
      var yy = y + 12;
      items.slice(0, n).forEach(function (it, i) {
        if (i) { ctx.fillStyle = '#eceef4'; ctx.fillRect(pad + 28, yy, W - pad * 2 - 56, 2); }
        var mid = yy + rowH / 2;
        ctx.textBaseline = 'middle';
        var pw = 0;
        if (it.harga) {
          ctx.fillStyle = c1; fit(ctx, it.harga, 800, sq ? 32 : 38, F_HEAD, 330, 22);
          pw = ctx.measureText(it.harga).width;
          ctx.textAlign = 'right'; ctx.fillText(it.harga, W - pad - 28, mid + 1); ctx.textAlign = 'left';
        }
        ctx.fillStyle = ink;
        var nmMax = W - pad * 2 - 56 - (pw ? pw + 40 : 0);
        fit(ctx, it.nama, 700, sq ? 28 : 32, F_BODY, nmMax, 18);
        ctx.fillText(it.nama, pad + 28, mid + 1);
        if (pw) {
          var nx = pad + 28 + ctx.measureText(it.nama).width + 16, ex = W - pad - 28 - pw - 16;
          ctx.fillStyle = '#c3c7d4';
          for (var d = nx; d < ex; d += 14) { ctx.beginPath(); ctx.arc(d, mid + 8, 2.2, 0, Math.PI * 2); ctx.fill(); }
        }
        yy += rowH;
      });
      y += n * rowH + 24;
    }
    if (p.bonus) { ctx.fillStyle = ink; font(ctx, 700, 30); ctx.textBaseline = 'top'; fit(ctx, '🎁 ' + p.bonus, 700, 30, F_BODY, W - pad * 2, 20); ctx.fillText('🎁 ' + p.bonus, pad, y + 20); }
    footer(ctx, t, W, H, pad, c1, onColor(c1), c2);
  };

  var TEMPLATES = [
    { id: 'harga', nama: 'Harga Kilat', ket: 'Produk + harga promo besar' },
    { id: 'cicilan', nama: 'Cicilan Ringan', ket: 'Fokus cicilan per bulan' },
    { id: 'spek', nama: 'Detail Lengkap', ket: 'Spek / isi paket / fasilitas' },
    { id: 'flash', nama: 'Flash Sale', ket: 'Mendesak, stok & waktu terbatas' },
    { id: 'trust', nama: 'Kenapa Kami', ket: 'Bangun kepercayaan, rating' },
    { id: 'menu', nama: 'Menu / Daftar Harga', ket: 'Banyak item + harga sekaligus' }
  ];

  function render(canvas, id, format, toko, produk, img) {
    var s = SIZES[format] || SIZES.feed;
    canvas.width = s[0]; canvas.height = s[1];
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, s[0], s[1]);
    ctx.textAlign = 'left';
    if (format === 'story') {
      /* Story: area aman 160px atas & bawah (tertutup UI Instagram/WA). Desain dibuat 1080x1600,
         lalu tepi atas/bawah diisi warna baris tepi agar menyatu. */
      var off = 160, h = s[1] - off * 2;
      ctx.save(); ctx.translate(0, off);
      ctx.beginPath(); ctx.rect(0, 0, s[0], h); ctx.clip();
      (T[id] || T.harga)(ctx, s[0], h, toko || {}, produk || {}, img || null);
      ctx.restore();
      ctx.drawImage(canvas, 0, off, s[0], 1, 0, 0, s[0], off);
      ctx.drawImage(canvas, 0, off + h - 1, s[0], 1, 0, off + h, s[0], off);
    } else {
      (T[id] || T.harga)(ctx, s[0], s[1], toko || {}, produk || {}, img || null);
    }
    return canvas;
  }

  /* ---------- caption ---------- */
  function slugTag(s) { return '#' + String(s || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function caption(id, t, p) {
    var N = NI(t), kota = t.kota || 'Malang';
    var harga = fmtRp(p.hargaPromo || p.harga), normal = p.hargaPromo ? fmtRp(p.harga) : '';
    var sp = specs(p).slice(0, 5).map(function (s) { return '✅ ' + s; }).join('\n');
    var wa = fmtWa(t.wa);
    var det = String(p.label || N.detail).toLowerCase(); det = det.charAt(0).toUpperCase() + det.slice(1);
    var head = {
      harga: '🔥 ' + (p.badge || 'PROMO') + ' ' + (p.nama || '') + '!',
      cicilan: '💳 ' + (p.nama || '') + ' bisa dicicil, ringan banget!',
      spek: '📋 ' + det + ' ' + (p.nama || '') + ', cek dulu 👇',
      flash: '⚡ FLASH SALE ' + (p.nama || '') + ', ' + (p.stok ? 'cuma ' + p.stok + ' ' + satuan(t) + '!' : (grup(t) === 'Jasa' ? 'kuota terbatas!' : 'stok terbatas!')),
      trust: '🤝 Cari tempat ' + N.kenapa + ' di ' + kota + '? Ini alasan pelanggan balik lagi ke ' + (t.nama || 'kami') + '.',
      menu: '📋 ' + (p.nama || (grup(t) === 'Kuliner' ? 'Menu andalan' : 'Daftar harga terbaru')) + ' di ' + (t.nama || 'tempat kami') + ' 👇'
    }[id] || '';
    var body = [];
    if (id === 'trust') {
      defUsp(t).forEach(function (u) { body.push('✅ ' + u); });
      if (t.rating) body.push('\n⭐ ' + t.rating + ' di Google Maps' + (t.ulasan ? ' (' + t.ulasan + ' ulasan)' : ''));
    } else if (id === 'menu') {
      menuItems(p).slice(0, 10).forEach(function (it) { body.push('• ' + it.nama + (it.harga ? ': ' + it.harga : '')); });
      if (p.bonus) body.push('\n🎁 ' + p.bonus);
    } else {
      if (sp) body.push(sp);
      if (id === 'cicilan') {
        var n = Number(String(p.hargaPromo || p.harga || '').replace(/\D/g, '')), ten = Number(p.tenor) || 12;
        var per = p.cicilan ? fmtRp(p.cicilan) : (n ? fmtRp(Math.ceil(n / ten / 1000) * 1000) : '');
        if (per) body.push('\n💳 Mulai ' + per + '/bulan, ' + ten + 'x' + (p.syarat ? ' (' + p.syarat + ')' : '') + (p.cicilan ? '' : '\n*simulasi, angsuran final mengikuti ketentuan leasing/bank'));
      }
      if (harga) body.push('\n💰 ' + (normal ? 'Dari ' + normal + ' jadi ' : 'Harga ') + harga);
      if (p.bonus) body.push('🎁 Bonus: ' + p.bonus);
      if (id === 'flash' && p.sampai) body.push('⏰ Berlaku sampai ' + p.sampai);
    }
    var cta = '\n📲 Chat WA: ' + (wa || '-') + '\n📍 ' + (t.alamat || kota) + '\n\n' + sub(N.penutup, t);
    var kt = kota.toLowerCase().replace(/[^a-z0-9]/g, '');
    var tags = [];
    N.tags.concat([slugTag(t.nama)]).forEach(function (g) { g = String(g).replace(/\{kota\}/g, kt); if (g.length > 1 && tags.indexOf(g) < 0) tags.push(g); });
    return head + '\n\n' + body.join('\n') + cta + '\n\n' + tags.join(' ');
  }

  /* ---------- muat font untuk canvas ---------- */
  var fontsReady = null;
  function loadFonts(base) {
    if (fontsReady) return fontsReady;
    base = base || '';
    if (!window.FontFace) return (fontsReady = Promise.resolve());
    var list = [new FontFace('AdsSora', 'url(' + base + 'fonts/Sora.ttf)', { weight: '100 900' }),
      new FontFace('AdsJakarta', 'url(' + base + 'fonts/Jakarta.ttf)', { weight: '100 900' })];
    fontsReady = Promise.all(list.map(function (f) { return f.load().then(function (ff) { document.fonts.add(ff); }).catch(function () {}); }));
    return fontsReady;
  }

  /* template yang cocok untuk niche toko ini (urutan = rekomendasi) */
  function templatesFor(t) {
    var ids = (NI(t).tpl || TEMPLATES.map(function (x) { return x.id; }));
    return ids.map(function (id) { return TEMPLATES.filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
  }

  window.AdsEngine = { SIZES: SIZES, TEMPLATES: TEMPLATES, templatesFor: templatesFor, render: render, caption: caption, menuItems: menuItems, loadFonts: loadFonts, fmtRp: fmtRp, fmtWa: fmtWa, drawDevice: drawDevice };
})();
