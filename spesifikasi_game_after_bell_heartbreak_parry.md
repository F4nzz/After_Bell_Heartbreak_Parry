# Game Design & Technical Specification: After Bell: Heartbreak Parry

## 1. Ringkasan Game & Identitas Produk
* **Judul Game:** After Bell: Heartbreak Parry
* **Genre:** 2D School Action-Romance (Dating Sim + Visual Novel + Timing/Parry Combat)
* **Latar Tempat & Budaya:** SMA Negeri di Indonesia (Seragam Putih Abu-Abu, Kantin Sekolah, Atap Gedung, Gang Belakang Sekolah, Ekskul Pencak Silat).
* **Platform:** Progressive Web App (PWA) — Dapat dijalankan 100% lokal (*offline-first*) di browser HP (Android/iOS) maupun Desktop, serta mendukung *Add to Home Screen*.
* **Target Pengalaman:** Perpaduan hangatnya cerita romansa masa SMA khas Indonesia (70%) dengan ketegangan pertarungan bela diri berbasis refleks cepat (30%).

---

## 2. Alur Cerita & Karakter Utama

### Premis Cerita
Kamu adalah siswa pindahan di **SMA Nusantara Jaya** yang tampak tenang di jam pelajaran, namun rawan konflik dengan geng sekolah tetangga setelah bel pulang berbunyi. Bergabung dengan ekskul **Pencak Silat**, kamu terseret dalam penyelidikan teror pemalakan siswa—sekaligus membangun kedekatan emosional dengan rekan satu sekolahmu.

### Karakter Utama (Love Interests)
1. **Nadia (Ketua Tim Mading & Jurnalis Kampus):**
   * *Kepribadian:* Cerdas, perfeksionis, sedikit *tsundere*, namun sangat peduli pada keselamatan teman-temannya.
   * *Peran di Pertarungan (Support):* Menganalisis pola serangan lawan (memperlambat indikator *Parry* musuh) dan memberi semangat (*Affinity Buff*).
2. **Salsa (Kapten Ekskul Pencak Silat):**
   * *Kepribadian:* Tomboy, blak-blakan, ceria, dan selalu siap membela yang lemah.
   * *Peran di Pertarungan (Support):* Melancarkan serangan kombinasi (*Tag-Team Strike*) dan melemparkan minuman isotonik untuk memulihkan HP pemain.

---

## 3. Core Gameplay Loop (Siklus Permainan Harian)

Permainan berlangsung selama **7 Hari (Senin – Minggu / Festival Sekolah)** dengan 3 fase waktu setiap harinya:

1. **Fase 1 — Jam Istirahat (Kantin / Perpustakaan):**
   * Mode **Visual Novel / Dating Sim**.
   * Pemain memilih lokasi untuk menemui Nadia atau Salsa, mengobrol (memilih 1 dari 3 opsi dialog), dan meningkatkan poin **Affinity (0–100)**.
2. **Fase 2 — Bel Pulang Sekolah (After Bell):**
   * Pemicu kejadian cerita (*Story Event*) atau kemunculan anggota geng lawan yang mengganggu siswa.
   * Beralih ke **Mode Aksi (2D Timing & Parry Combat)**.
3. **Fase 3 — Sore / Malam (Chat & Simpan Progres):**
   * Interaksi pesan singkat (*in-game chat*) sebelum tidur untuk menutup hari.
   * **Auto-Save Lokal** otomatis menyimpan hari, status *Affinity*, dan *Ending* yang terbuka ke penyimpanan browser.

---

## 4. Mekanik Sistem Aksi (2D Timing & Parry Combat)

Dirancang agar ringan dijalankan di HTML5 Canvas (60 FPS) dan nyaman dimainkan menggunakan **3 tombol sentuh besar di layar HP** maupun **keyboard (`A`, `S`, `D` / Panah)** di laptop:

* **Tampilan Layar:** Dua karakter 2D bergaya siluet/vektor anime berdiri berhadapan di latar sore hari (warna jingga senja `#F97316` & siluet gelap `#0F172A`).
* **3 Aksi Utama Pemain:**
  1. **Strike (Serang):** Melancarkan pukulan/tendangan silat saat celah pertahanan musuh terbuka.
  2. **Parry (Tangkis):** Menekan tombol tepat saat lingkaran/garis indikator serangan musuh masuk ke zona hijau. Jika berhasil (*Perfect Parry*), serangan musuh terpental dan membuka peluang serangan balik kritis (*Counter*).
  3. **Dodge (Hindar):** Menghindari serangan berat musuh yang tidak bisa ditangkis (ditandai kilatan merah).
* **Affinity Support Skill:**
  * Jika bar *Affinity* mencapai level tertentu, tombol **Support** menyala di layar—memanggil Nadia atau Salsa untuk membantu memulihkan HP atau memberi *stun* pada lawan.

---

## 5. Sistem Multiple Endings (Nilai Replayability)

Pilihan dialog selama 7 hari dan hasil pertarungan menentukan 4 akhir cerita berbeda yang tercatat di menu **Ending Gallery**:
1. **True Romance Ending (Nadia / Salsa):** *Affinity* $\ge 80$ dan memenangkan seluruh duel krusial.
2. **Best Sparring Partner Ending:** *Affinity* $50–79$ dan memenangkan pertarungan akhir.
3. **Lone Wolf Ending:** Memenangkan seluruh pertarungan namun jarang berinteraksi dengan karakter lain (*Affinity* $< 50$).
4. **Detention / Bad Ending:** Kalah dalam pertarungan penentu di hari terakhir.

---

## 6. Desain Visual & Audio (Ramah Vibe Coding)

* **Palet Warna:**
  * **Nuansa Senja (After Bell):** Gradasi `#1E1B4B` (Biru Malam) ke `#EA580C` (Jingga Sore).
  * **UI Dialog:** Kotak transparan gelap `rgba(15, 23, 42, 0.85)` dengan garis tepi putih/abu-abu seragam (`#CBD5E1`).
  * **Indikator Aksi:** Hijau Emerald (`#10B981`) untuk *Parry*, Merah (`#EF4444`) untuk *Unblockable Attack*, Pink/Rose (`#F43F5E`) untuk bar *Affinity*.
* **Efek Suara (Web Audio API):**
  * Suara ketikan dialog (*typewriter blip*), suara bel sekolah berbunyi, dan efek benturan tangkisan (*parry clang*) dihasilkan langsung lewat kode JavaScript tanpa perlu file audio eksternal yang berat.

---

## 7. Tech Stack & Arsitektur Proyek

| Komponen | Teknologi | Fungsi |
| :--- | :--- | :--- |
| **Framework & Build** | **React + Vite** | Mengelola tampilan UI Visual Novel, layar *Chat*, dan menu utama secara responsif. |
| **Game Engine 2D** | **HTML5 Canvas API** | Menjalankan animasi karakter bertarung, efek partikel, dan bar *timing parry* di 60 FPS. |
| **Styling** | **Tailwind CSS** | Mempercepat pembuatan antarmuka dialog, tombol sentuh HP, dan kartu karakter. |
| **Offline PWA** | **vite-plugin-pwa** | Menyimpan seluruh aset dan kode secara lokal agar bisa di-install di HP dan dimainkan tanpa kuota. |
| **Save System** | **LocalStorage / IndexedDB** | Menyimpan data *Save Slot*, skor *Affinity*, dan koleksi *Endings Unlocked*. |

### Struktur Folder Proyek
```text
after-bell-game/
├── public/
│   ├── icons/                   # Ikon PWA (192x192, 512x512)
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── VisualNovelStage.jsx # Layar dialog, sprite karakter, & pilihan jawaban
│   │   ├── CombatCanvas.jsx     # Arena pertarungan 2D Timing & Parry (HTML5 Canvas)
│   │   ├── PhoneChatModal.jsx   # Simulasi chat malam hari antar karakter
│   │   └── EndingGallery.jsx    # Daftar ending yang sudah berhasil dibuka
│   ├── data/
│   │   └── storyScript.js       # Data skenario cerita Hari 1 - Hari 7 & percabangan dialog
│   ├── utils/
│   │   ├── soundSynth.js        # Generator efek suara bel sekolah & parry (Web Audio API)
│   │   └── saveManager.js       # Fungsi simpan/muat progres game di LocalStorage
│   ├── App.jsx                  # State machine utama (Menu -> Story -> Combat -> Chat)
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## 8. Tahapan Eksekusi di Antigravity Pro (Vibe Coding Roadmap)

1. **Tahap 1 — Fondasi & UI Visual Novel:**
   Inisialisasi proyek React + Vite + Tailwind, buat layar utama (*Main Menu*), komponen `VisualNovelStage.jsx` dengan efek teks mengetik, dan data cerita untuk **Hari 1**.
2. **Tahap 2 — Mesin Pertarungan 2D (`CombatCanvas.jsx`):**
   Bangun mini-game pertarungan 2D dengan mekanik *Strike*, *Parry*, dan *Dodge* lengkap dengan tombol sentuh HP dan efek partikel.
3. **Tahap 3 — Sistem Affinity, Chat & Konten Lengkap:**
   Tambahkan sistem poin kedekatan, fitur *Phone Chat* malam hari, dan lengkapi alur cerita hingga Hari ke-7 beserta 4 variasi *Ending*.
4. **Tahap 4 — Audio & PWA Offline Mode:**
   Pasang efek suara *Web Audio API* (bel sekolah & efek pukulan), aktifkan `vite-plugin-pwa`, uji coba di mode pesawat, lalu deploy ke Vercel/Netlify.