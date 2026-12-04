# After Bell: Heartbreak Parry — Chapter 1: Gerbang Senja

> **Romansa masa SMA penuh teka-teki di siang hari, pertarungan Pencak Silat berbasis refleks *Parry* setelah bel pulang berbunyi.**

**After Bell: Heartbreak Parry** adalah game **2D School Action-Romance** (perpaduan *Visual Novel / Dating Sim* dan *2D Timing & Parry Combat*) berlatar SMA Negeri di Indonesia. Game ini dibangun sebagai **Progressive Web App (PWA)** sehingga ringan dijalankan di browser HP maupun desktop dan dapat dimainkan secara *offline*.

---

## Sinopsis Cerita

Kamu berperan sebagai **Brian**, siswa pindahan baru di kelas 11-A **SMA Nusantara Jaya**. Dari luar, Brian tampak tenang di jam pelajaran. Namun di balik itu, ia memiliki kemampuan bela diri **Pencak Silat** yang tajam.

Ketika geng sekolah rival mulai meneror dan memalak siswa di gerbang belakang setiap kali bel pulang berbunyi, Brian terseret ke dalam pusaran konflik selama **7 hari (Senin hingga Festival Sekolah di hari Minggu)**. Di tengah ketegangan menghadapi anak buah hingga ketua geng rival, **Raka**, Brian harus menjaga sekolahnya sekaligus membangun kedekatan (*Affinity*) dengan dua siswi berpengaruh di sekolah: **Nadia** dan **Salsa**.

---

## Karakter Utama

| Karakter | Peran | Kepribadian & Peran di Pertarungan |
| :--- | :--- | :--- |
| **Brian** | Protagonis (Siswa Pindahan 11-A) | Tenang, protektif, dan mengandalkan refleks *Parry* serta *Counter Strike* Pencak Silat. |
| **Nadia** | Ketua Tim Mading & Jurnalis Kampus | Cerdas, perfeksionis, sedikit *tsundere*, dan peduli. Membantu lewat **analisis taktik** (+*Support Charge* awal) dan **memperlambat indikator serangan lawan** saat duel. |
| **Salsa** | Kapten Ekskul Pencak Silat | Tomboy, blak-blakan, ceria, dan selalu membela yang lemah. Membantu lewat **latihan stamina** (+*Max HP* duel) serta **Tag-Team Strike & pemulihan HP** saat duel. |
| **Raka** | Antagonis (Ketua Geng Sekolah Rival) | Karismatik dan keras kepala. Mengintai sejak pertengahan minggu dan menjadi lawan puncak di Festival Sekolah Hari ke-7. |

---

## Siklus Permainan (7 Hari)

Setiap hari dari **Senin hingga Minggu** terbagi menjadi 3 fase utama:

1. **Fase 1 — Jam Istirahat (Mode Visual Novel)**
   * Kamu memilih menemui **Nadia** di Perpustakaan, **Salsa** di Kantin, atau menyendiri.
   * Pilihan dialog menentukan poin **Affinity (0–100)** serta memberikan **bonus taktik harian** (*Max HP* atau *Support Charge*) untuk pertarungan sore harinya.
2. **Fase 2 — Bel Pulang / *After Bell* (Mode Aksi 2D)**
   * Pertarungan siluet bela diri 60 FPS di gerbang senja melawan tipe musuh yang berbeda tiap hari:
     * **Brawler** (Hari 1–2): Petarung jarak dekat seimbang.
     * **Striker** (Hari 3–4): *Footwork* lincah dengan serangan cepat dan *feint*.
     * **Bruiser** (Hari 5–6): Postur besar dengan dominasi serangan berat (*Unblockable*).
     * **Boss — Raka** (Hari 7): Menggabungkan kecepatan, tipuan ritme (*feint*), dan mode *Enrage*.
3. **Fase 3 — Malam Hari (*Phone Chat* & *Auto-Save*)**
   * Obrolan pesan singkat 2 putaran bersama Nadia atau Salsa sebelum tidur untuk menambah *Affinity*.
   * Progres hari, skor *Affinity*, dan koleksi *Ending* otomatis tersimpan di penyimpanan lokal browser (`localStorage`).

---

## Kontrol Pertarungan (*2D Timing & Parry Combat*)

Dapat dimainkan dengan **tombol sentuh di layar HP** maupun **keyboard**:

* **Strike (`A` / Panah Kiri):** Melancarkan pukulan dan tendangan silat. Musuh memiliki *guard* saat tidak *stun*—lakukan *Parry* atau *Dodge* terlebih dahulu untuk membuka celah **Counter Critical**.
* **Parry (`S` / Panah Bawah / Spasi):** Menangkis serangan biasa tepat saat jarum indikator masuk ke **zona hijau**. Menghasilkan *Perfect Parry* dan membuat musuh *stun*.
* **Dodge (`D` / Panah Kanan):** Menghindari serangan berat musuh yang ditandai **zona merah** (tidak dapat di-*Parry*).
* **Support (`W` / Panah Atas):** Aktif saat bar *Affinity Support* mencapai 100%, memanggil Nadia atau Salsa ke arena.

---

## Daftar Ending (*Ending Gallery*)

Pilihan dialog selama 7 hari dan hasil duel penentu di Hari ke-7 menentukan 5 akhir cerita:

1. **Best Sparring Partner (Sahabat Seperjuangan)** *(True Ending Chapter 1 • Canon)* — Affinity tertinggi $50–79$ dan menang duel final; jalur resmi menuju Chapter 2.
2. **Headline Hati di Ruang Mading** *(Romance Route • Nadia)* — Affinity Nadia $\ge 80$ dan menang duel final.
3. **Pasangan Tak Terkalahkan** *(Romance Route • Salsa)* — Affinity Salsa $\ge 80$ dan menang duel final.
4. **Lone Wolf of Nusantara Jaya** *(Neutral Ending)* — Menang duel final dengan Affinity $< 50$.
5. **Detention After Bell** *(Bad Ending)* — Kalah pada duel penentu di Hari ke-7.

---

## Teknologi & Cara Menjalankan

* **Frontend:** React, Vite, Tailwind CSS
* **Game Engine 2D:** HTML5 Canvas API (60 FPS)
* **Audio:** Web Audio API (`src/utils/soundSynth.js`, tanpa file audio eksternal)
* **Offline PWA:** `vite-plugin-pwa` + `localStorage`

### Menjalankan di Lokal
```powershell
# Instal dependensi
npm.cmd install

# Mode development
npm.cmd run dev

# Build produksi & PWA
npm.cmd run build

# Pratinjau mode produksi / offline PWA
npm.cmd run preview
```

