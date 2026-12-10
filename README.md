# Pomodoro & Habit Tracker

Aplikasi web sederhana untuk menjaga fokus dengan teknik Pomodoro sekaligus mencatat kebiasaan harian. Semua berjalan di browser, tanpa server dan tanpa akun.

## Fitur Utama

- Timer Pomodoro: fokus 25 menit, istirahat 5 menit, istirahat panjang 15 menit (otomatis setiap 4 sesi fokus)
- Cincin progres, bunyi notifikasi saat sesi selesai, dan sisa waktu di judul tab
- Pelacak kebiasaan: tambah, centang, hapus, dan lihat rentetan hari beruntun
- Data tersimpan otomatis di browser (`localStorage`)
- Responsif untuk HP maupun desktop, mendukung navigasi keyboard

## Tech Stack

- HTML5
- CSS3 (CSS Variables, Grid, Flexbox)
- Vanilla JavaScript (tanpa framework dan tanpa library)

## Struktur Proyek

```
pomodoro-habit-tracker/
├── index.html        # Halaman utama
├── css/style.css     # Tampilan
└── js/
    ├── storage.js    # Penyimpanan localStorage
    ├── timer.js      # Logika timer
    ├── habits.js     # Logika kebiasaan
    └── app.js        # Penghubung logika dengan tampilan
```

## Instalasi dan Menjalankan Secara Lokal

Tidak ada dependensi yang perlu dipasang.

1. Unduh atau clone repositori ini:
   ```bash
   git clone https://github.com/USERNAME/pomodoro-habit-tracker.git
   cd pomodoro-habit-tracker
   ```
2. Buka `index.html` di browser (klik dua kali), atau jalankan server lokal:
   ```bash
   python -m http.server 8000
   ```
   lalu buka http://localhost:8000

## Kustomisasi

Ubah durasi timer di objek `MODES` pada `js/timer.js`, dan warna di bagian `:root` pada `css/style.css`.

## Keamanan

Tidak ada API key, token, atau kredensial di dalam kode. Data hanya tersimpan di browser pengguna.

## Kredit

Created by : @Nathan

## Lisensi

Dirilis di bawah [MIT License](LICENSE).
