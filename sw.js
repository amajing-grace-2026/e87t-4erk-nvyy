/* Amajing Ads — service worker: tampilan aplikasi tetap terbuka walau sinyal lemah.
   Data (Apps Script) tidak pernah di-cache. Naikkan VERSI setiap kali file berubah. */
var VERSI = 'amajing-ads-v2';
var FILES = ['dasbor/index.html', 'dasbor/dasbor.css', 'dasbor/dasbor.js', 'dasbor/demo-data.js', 'pabrik/index.html', 'pitch/index.html',
  'assets/brand.css', 'assets/config.js', 'assets/niche.js', 'assets/engine.js', 'assets/contoh.js', 'assets/fonts/Sora.ttf', 'assets/fonts/Jakarta.ttf',
  'assets/icon-192.png', 'manifest.webmanifest'];

self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) {
  // Cache Storage dipakai bersama semua aplikasi di origin ini: hapus hanya cache lama milik sendiri
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return /^amajing-ads-v\d+$/.test(k) && k !== VERSI; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;           // API Google: selalu jaringan
  // jaringan dulu, cache sebagai cadangan (agar perubahan langsung terlihat)
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var cp = r.clone(); caches.open(VERSI).then(function (c) { c.put(e.request, cp); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true, cacheName: VERSI }); }));
});
