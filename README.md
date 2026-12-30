# 🎯 Arrow Key Reaction Test (Game Tebak Arah Panah Keyboard)

Permainan ketangkasan refleks tombol panah (*Arrow Key Reaction Test*) berbasis JavaScript murni yang menguji kecepatan respons pemain dalam menekan tombol arah (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`) sesuai instruksi layar dalam batas waktu 20 detik.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Keyboard Event Handling (`keydown` & `e.preventDefault()`):**
   Menangkap penekanan tombol panah fisik pada papan ketik sekaligus mencegah perilaku bawaan peramban seperti menggulir layar halaman.
2. **Countdown Interval Timer (`setInterval` & `clearInterval`):**
   Mengelola siklus waktu permainan secara mundur detik demi detik hingga batas waktu habis dan memicu layar hasil akhir.
3. **High Score Persistence (`LocalStorage`):**
   Menyimpan rekor skor tertinggi pemain secara lokal di peramban sehingga pencapaian tetap tersimpan setelah halaman dimuat ulang.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Papan skor/timer, arena tampilan panah, tombol D-Pad, & tombol mulai
├── style.css        # Desain Neobrutalism biru-pop, animasi getar salah, & efek flash benar
└── script.js        # Logika acak arah panah, deteksi keyboard/klik, timer, & LocalStorage
