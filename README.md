# NyundaYu 🌸

Aplikasi demo belajar Bahasa Sunda dengan gaya gamifikasi (mirip Duolingo), dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework, tanpa backend.

🔗 **Live demo:** _(isi link GitHub Pages kamu di sini setelah deploy)_

## Fitur

- Jalur belajar (lesson path) dengan progres terkunci/selesai
- 3 modul: Salam, Alam, Sunda Lemes & Loma
- 3 tipe soal: pilihan ganda, isian (type answer), dan susun kalimat (word bank)
- Sistem XP, streak harian, dan nyawa (hearts)
- Halaman kamus kosakata
- Tombol "Reset Demo" untuk mengulang progres tanpa reload (cocok untuk demo bergantian)

## Struktur proyek

```
nyundayu/
├── index.html        # markup halaman utama
├── css/
│   └── style.css     # semua styling
├── js/
│   └── app.js         # logika aplikasi (state, navigasi, validasi jawaban)
└── data/
    └── lessons.js     # dataset soal & kosakata, mudah ditambah
```

## Menambah soal baru

Edit `data/lessons.js`. Setiap modul punya array `questions`. Tipe soal yang didukung:

- `mc` — pilihan ganda (`choices`, `answer`)
- `type` — isian teks (`prompt`, `answer`, `hint`)
- `bank` — susun kalimat (`words`, `answer` sebagai array urutan benar)

Untuk menambah modul baru, tambahkan key baru di object `LESSONS` dengan format yang sama.

## Catatan

Ini proyek demo front-end murni. Semua progres (XP, nyawa, streak) hanya tersimpan di memori browser selama halaman terbuka, dan akan reset saat halaman di-reload — sesuai kebutuhan demo cepat tanpa server/database.

## Menjalankan secara lokal

Cukup buka `index.html` langsung di browser, atau jalankan local server sederhana:

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000` di browser.

## Deploy ke GitHub Pages

1. Push proyek ini ke repository GitHub.
2. Buka **Settings → Pages** di repo.
3. Pilih branch `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu beberapa menit, link live akan muncul di halaman Pages tersebut.
