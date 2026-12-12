# Panduan: menjalankan Amajing Ads dari HP

Setelah pemasangan sekali di laptop (±10 menit), semua pekerjaan harian bisa dari HP:
approval pesan, kirim WA, follow-up, ubah status lead, tambah lead, buat/ubah pitch, Pabrik Konten.

## A. Sekali saja, di laptop (backend)
1. Buka Google Sheet **"Amajing Ads — CRM Leads Malang"** → menu **Ekstensi → Apps Script**.
2. Hapus isi editor, tempel seluruh isi file `apps-script/Code.gs`.
3. Di baris `var PIN_AWAL = 'GANTI-PIN-INI';` ganti dengan PIN Anda (minimal 6 karakter, jangan PIN bank/HP).
4. Pilih fungsi **setup** di toolbar → **Run** → izinkan akses (Sheet + Gmail untuk kirim email).
5. **Deploy → New deployment** → ⚙ pilih **Web app** → *Execute as:* **Me** · *Who has access:* **Anyone** → **Deploy**.
6. Salin **URL Web app** (berakhiran `/exec`) dan kirim ke Claude. Claude akan memasukkannya ke `assets/config.js` lalu mempublikasikan ulang.

> "Anyone" artinya URL bisa dipanggil tanpa login Google, tetapi semua aksi tetap butuh PIN.
> Yang terbuka tanpa PIN hanya data halaman pitch berstatus **Aktif**, yang memang untuk dilihat calon klien.
> Setelah 10x salah PIN, API terkunci 10 menit.

## B. Di HP
1. Buka `https://<alamat-situs>/dasbor/index.html` di Chrome (Android) atau Safari (iPhone).
2. Tab **Alat** → isi **URL API**, **PIN**, dan **nama Anda** (dipakai di pesan) → **Simpan & sambungkan**.
3. Pasang di layar utama: Chrome ⋮ → *Tambahkan ke layar utama*, atau Safari Bagikan → *Tambah ke Layar Utama*.

## C. Kerja harian (semua dari HP)
| Tab | Yang bisa dilakukan |
|---|---|
| **Hari ini** | Approve pesan pembuka (tombol hijau membuka WhatsApp dengan pesan terisi, Anda tinggal tekan Kirim), ubah atau tolak pesan, kirim follow-up yang jatuh tempo (+3/+7/+14 hari), lihat toko yang membalas |
| **Leads** | Cari & filter (status + niche), ubah status, tambah lead baru, tandai "Relasi kerja" (otomatis Tahan), pindahkan ke **Jangan Dihubungi** |
| **Cari** | Pilih **jenis usaha (niche)** & area: lihat skor potensi closing & musim ramai, buka pencarian Google Maps, tambah lead dengan niche, lihat contoh desain per niche, atau **Minta riset** (masuk tab Riset di Sheet, dikerjakan Claude) |
| **Pitch** | Buat/ubah halaman pitch (warna, produk, harga, catatan audit, paket), pratinjau, salin link. Pitch otomatis **Aktif** saat pesannya Anda setujui |
| **Alat** | Pabrik Konten (desain + caption, unduh PNG ke galeri), landing page, buka Google Sheet, pengaturan |

Tanpa URL API/PIN, dasbor berjalan dalam **mode demo** (data contoh, tidak tersimpan).

## D. Memberi tugas ke Claude dari HP
Pekerjaan berat seperti riset lead baru dan audit toko tetap dikerjakan Claude di laptop. Dari HP Anda bisa:
- Membuka sesi ini lewat aplikasi Claude di HP (Remote Control), lalu mengetik perintah seperti biasa.
- Hasil kerja Claude (lead, pitch, pesan) otomatis masuk ke Sheet dan muncul di dasbor untuk Anda approve.
- Permintaan dari tombol **Minta riset** tersimpan di tab **Riset**. Saat sesi Claude berikutnya, cukup ketik "kerjakan riset yang menunggu": Claude mencari & memverifikasi toko di Google Maps, menambahkannya ke Leads (status Baru, kolom Niche terisi), lalu menandai permintaannya Selesai.

## E. Niche yang tersedia
19 jenis usaha di 3 kelompok (Toko, Kuliner, Jasa), diatur di `assets/niche.js`: istilah di desain, ilustrasi, keunggulan bawaan, hashtag, kalimat penutup caption, template yang cocok, skor potensi (1–5) dan bulan ramai. Skor adalah perkiraan awal; ubah angkanya setelah ada data closing nyata. Template baru **Menu / Daftar Harga** cocok untuk kuliner, toko bangunan, kos, laundry: tulis detail per baris `Nama item - 25000`.
