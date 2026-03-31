# Dashboard Matriks Beban Kerja

Aplikasi web ini digunakan untuk memvisualisasikan dan memantau distribusi beban kerja pegawai per bulan.
Data dashboard diambil dari Google Sheets melalui Google Apps Script (format JSON), lalu ditampilkan dalam bentuk kartu profil, indikator bobot, dan kalender pekerjaan.

## Fitur Utama

- Navigasi antar tampilan: Beranda, Dashboard Bulanan, dan Tentang.
- Pemilihan bulan kerja dari sidebar dan grid bulan.
- Integrasi data per bulan dari endpoint Google Apps Script.
- Kartu profil pegawai dengan:
  - foto profil,
  - nilai bobot kerja,
  - status peringatan visual (warning/caution).
- Pencarian cepat pegawai berdasarkan nama.
- Pengurutan data:
  - bobot tertinggi,
  - bobot terendah,
  - nama A-Z.
- Detail rincian pekerjaan per pegawai (modal accordion).
- Ringkasan rata-rata bobot kerja.
- Tautan langsung ke spreadsheet sumber per bulan.
- Kalender pekerjaan per bulan (FullCalendar).
- Auto-refresh data dashboard berkala untuk bulan yang sedang aktif.

## Teknologi yang Digunakan

- HTML5
- CSS3
- JavaScript (jQuery)
- Bootstrap 5
- Bootstrap Icons
- FullCalendar
- Shuffle.js

## Struktur Proyek

- `index.html`: Struktur halaman utama dan komponen UI.
- `styles.css`: Seluruh gaya/tampilan dashboard.
- `app.js`: Logika aplikasi, fetch data API, render dashboard, filter/sort, modal, kalender.
- File gambar (`*.png`, `*.jpg`): ikon/logo/foto pegawai.

## Cara Menjalankan

Karena ini aplikasi statis, Anda bisa menjalankannya dengan dua cara:

1. Cara paling sederhana
- Buka file `index.html` langsung di browser.

2. Disarankan (agar stabil saat development)
- Jalankan server lokal sederhana (misalnya Live Server di VS Code).
- Buka URL lokal yang diberikan (contoh: http://127.0.0.1:5500).

## Panduan Penggunaan

1. Buka aplikasi.
2. Pilih bulan dari menu "Bulan Kerja" atau tombol bulan pada Beranda.
3. Lihat daftar pegawai pada dashboard bulan terpilih.
4. Gunakan kolom pencarian untuk memfilter nama pegawai.
5. Gunakan dropdown urutan untuk mengatur tampilan data.
6. Klik kartu pegawai untuk melihat rincian pekerjaan pada modal.
7. Klik tombol "Kalender" untuk melihat jadwal pekerjaan bulan terpilih.
8. Klik "Link Spreadsheet" untuk membuka sumber data bulan tersebut.

## Konfigurasi Data Bulanan

Konfigurasi endpoint API dan link spreadsheet ada di file `app.js`, pada objek:

- `apiUrls`

Contoh struktur konfigurasi:

```js
'Januari': {
  combined: 'URL_GOOGLE_APPS_SCRIPT',
  spreadsheetUrl: 'URL_SPREADSHEET'
}
```

Catatan:
- Jika sebuah bulan belum tersedia, isi dengan `null`.
- Tombol kalender dan spreadsheet akan menyesuaikan ketersediaan data bulan tersebut.

## Konfigurasi Foto Pegawai

Pemetaan nama pegawai ke file foto ada di `app.js`, pada objek:

- `personPhotoUrls`

Contoh:

```js
"Nama Pegawai": "foto-pegawai.png"
```

Jika nama pegawai tidak ditemukan di mapping, aplikasi akan menampilkan gambar placeholder otomatis.

## Format Data yang Diharapkan dari API

Aplikasi membaca beberapa kunci utama dari respons JSON:

- `Dashboard rincian`
- `Dashboard_angka bobot`
- `Dashboard_warning`
- `Dashboard kalender`

Pastikan struktur JSON konsisten agar seluruh fitur berjalan normal.

## Catatan Operasional

- Data dashboard di-refresh berkala saat bulan aktif dibuka.
- Kalender akan dibuka sesuai bulan yang sedang dilihat di dashboard.
- Jika endpoint gagal diakses, aplikasi menampilkan informasi gagal memuat data.

## Rekomendasi Pengembangan Lanjutan

- Tambahkan fallback/reties dan backoff untuk request API.
- Tambahkan Content Security Policy (CSP) dan Subresource Integrity (SRI) untuk hardening keamanan.
- Pisahkan konfigurasi endpoint ke file terpisah agar lebih mudah dikelola.
- Tambahkan halaman changelog untuk pelacakan pembaruan data/fitur.

## Lisensi

Sesuaikan dengan kebijakan internal organisasi Anda (misalnya BPS Kabupaten Sumba Barat).
