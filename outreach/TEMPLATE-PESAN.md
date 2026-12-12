# Template Pesan — Amajing Ads

Aturan untuk setiap pesan:
1. **Personal.** Wajib menyebut minimal 1 hal spesifik tentang toko (rating, produk yang dijual, postingan terakhir).
2. **Hadiah dulu.** Link halaman pitch berisi 3 konsep gratis ada di pesan pertama.
3. **Pendek.** WA maksimal 6 baris. Email maksimal 120 kata.
4. **Ada jalan keluar.** Pesan pertama selalu menyertakan kalimat STOP.
5. **Hanya kontak bisnis yang dipublikasikan toko** (Google Maps, bio IG, website). Jangan nomor pribadi pemilik.
6. **Maksimal 3 follow-up.** Tidak ada balasan setelah follow-up ke-3 → status `Tidak berminat`, berhenti.
7. Kirim pada jam kerja toko: **10.00–11.30** atau **14.00–16.00**, Senin–Sabtu. Hindari jam ramai (sore/malam & Minggu).
8. Jika toko membalas STOP / tidak berminat → ucapkan terima kasih, tandai `Stop` di CRM, jangan hubungi lagi.

Variabel: `{sapaan}` (Kak / Pak / Bu), `{toko}`, `{hal_spesifik}`, `{link}` (halaman pitch), `{nama_pengirim}`.

---

## WhatsApp

### WA-1 · Pembuka (hari ke-0)
```
Halo {sapaan}, saya {nama_pengirim} dari Amajing Ads, Malang 🙏
Saya lihat {toko} {hal_spesifik}. Kami iseng buatkan 3 contoh konten promo pakai warna & nomor WA {toko}, gratis dan boleh langsung dipakai:
{link}
Kalau cocok, kami bisa bantu rutin mulai Rp100 ribu.
Kalau tidak berkenan, cukup balas STOP, kami tidak akan menghubungi lagi.
```
Contoh `{hal_spesifik}`:
- "punya rating 4,8 dari 300+ ulasan di Google Maps, tapi belum pernah dipakai buat promosi"
- "rutin posting laptop baru, sayang harganya jarang ditulis"
- "Instagram-nya terakhir posting 3 minggu lalu"

### WA-2 · Follow-up 1 (hari ke-3)
```
Halo {sapaan}, sekadar memastikan pesan kemarin sampai 🙏
3 contoh konten untuk {toko} masih bisa dilihat & diunduh di sini: {link}
Kalau ada produk yang lagi mau dipromosikan minggu ini, kirim saja namanya, kami buatkan gratis.
```

### WA-3 · Follow-up 2 (hari ke-7)
```
Halo {sapaan}, minggu ini banyak toko yang siapkan promo akhir tahun.
Kalau {toko} mau, kami bisa buatkan 3 desain promo dalam 24 jam, cukup Rp100 ribu, bayar setelah {sapaan} setuju dengan hasilnya.
```

### WA-4 · Follow-up terakhir (hari ke-14)
```
Halo {sapaan}, ini pesan terakhir dari kami supaya tidak mengganggu 🙏
Kalau suatu saat butuh konten promo untuk {toko}, kami ada di nomor ini. Sukses selalu untuk tokonya!
```

### Balasan cepat
| Situasi | Balasan |
|---|---|
| "Ini siapa?" / curiga | "Kami Amajing Ads, jasa konten promo khusus toko elektronik di Malang. Nomor {toko} kami dapat dari Google Maps. Contohnya bisa dilihat di {link}, tidak ada biaya apa pun." |
| "Berapa harganya?" | "Mulai Rp100 ribu untuk 3 desain (bayar setelah setuju). Bulanan mulai Rp250 ribu untuk 8 konten. Mau saya buatkan 1 produk dulu gratis?" |
| "Sudah ada admin sendiri" | "Siap, justru bisa bantu admin {sapaan}: kami siapkan desain, admin tinggal posting. Kalau mau coba 1 produk gratis, kirim saja namanya." |
| "Mahal" / "nanti dulu" | "Tidak apa-apa {sapaan}. Paket Coba Rp100 ribu bisa sekali saja tanpa langganan. Kapan pun siap, kabari kami ya." |
| "Pakai AI ya?" | "Betul, dibuat dengan bantuan AI supaya cepat & murah, lalu kami cek manual: harga, spek, nomor, ejaan." |
| STOP / tidak berminat | "Baik {sapaan}, terima kasih sudah membalas. Kami tidak akan menghubungi lagi. Sukses untuk {toko} 🙏" |

---

## Email

### E-1 · Pembuka
**Subjek:** 3 konsep promo untuk {toko} (gratis)

```
Halo {sapaan},

Saya {nama_pengirim} dari Amajing Ads, jasa konten promo khusus toko elektronik di Malang.

Saya melihat {toko} {hal_spesifik}. Karena itu kami buatkan 3 contoh konten promo dengan warna, nomor WA, dan alamat {toko}. Gratis dan boleh langsung dipakai:
{link}

Kalau cocok, kami bisa bantu rutin mulai Rp100 ribu, selesai dalam 24 jam.

Salam,
{nama_pengirim}
Amajing Ads · Malang

Kalau tidak berkenan menerima email dari kami, balas "STOP" dan kami tidak akan mengirim lagi.
```

### E-2 · Follow-up (hari ke-4)
**Subjek:** Re: 3 konsep promo untuk {toko} (gratis)
```
Halo {sapaan},

Sekadar mengingatkan, 3 konsep untuk {toko} masih bisa diunduh di {link}.
Kalau ada produk yang sedang dipromosikan, balas email ini dengan nama produk dan harganya, kami buatkan gratis.

Salam,
{nama_pengirim}
```

---

## Alur kerja harian (Anda tetap yang menekan kirim)
1. Saya siapkan batch: data toko → halaman pitch (`pitch/data/<slug>.json`) → draft pesan.
2. Email: masuk sebagai **draft di Gmail**. Anda buka, cek, klik Kirim.
3. WA: di CRM ada **link wa.me** dengan pesan terisi. Anda klik, cek, tekan kirim dari nomor WA Business Amajing Ads.
4. Setelah terkirim, ubah status di CRM → `Dihubungi` + tanggal. Jadwal follow-up terhitung otomatis.
