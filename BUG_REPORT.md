# Laporan Audit & Perbaikan Bug — After Bell: Heartbreak Parry (Chapter 1)

Dokumen ini mencatat seluruh hasil audit menyeluruh kode, UI/layout, audio, state management, dan logika pertarungan beserta status perbaikannya.

---

## Ringkasan Status

| Total Bug Ditemukan | Kritis / Tinggi | Sedang | Rendah | Status |
| :---: | :---: | :---: | :---: | :---: |
| **20 Bug** | **9** | **7** | **4** | **20/20 Diperbaiki ✓** |

---

## Daftar Bug & Akar Masalah

### 1. [CRITICAL] Overflow / Terpotongnya Denah Sekolah & Dialog di Layar Laptop
- **File:** [SchoolMapOverlay.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/SchoolMapOverlay.jsx), [VisualNovelStage.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/VisualNovelStage.jsx)
- **Gejala:** Pada layar beresolusi tinggi `768px` (laptop standar), denah isometrik sekolah (`aspect-[16/7.6]`) + kartu pilihan + kotak dialog melebihi tinggi viewport `h-dvh overflow-hidden`, sehingga potret karakter terdorong keluar atau bagian bawah terpotong.
- **Perbaikan:** Membatasi tinggi gambar denah (`max-h-[210px] md:max-h-[245px]`) serta memberi batas aman agar seluruh denah, pin karakter, kartu pilihan, dan kotak dialog muat 100% tanpa terpotong.

### 2. [HIGH] Tempo BGM Enrage (`1.15x`) Nyangkut Saat Ulangi Duel / Retry
- **File:** [soundSynth.js](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/utils/soundSynth.js), [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** Ketika Raka (Fase 3) atau Mini Boss (Fase 2) menaikkan tempo BGM menjadi `1.1x–1.15x`, lalu pemain kalah dan menekan *Coba Lagi*, guard `if (currentBgmTrack === trackName && bgmTimer && tempoMultiplier === 1) return;` mencegah tempo kembali ke `1.0x`.
- **Perbaikan:** Menyimpan variabel `currentBgmTempo` di `soundSynth.js` sehingga pemanggilan `startBgm('combat', 1)` selalu mereset tempo normal saat duel baru/retry dimulai.

### 3. [HIGH] Afterimage *Twin Jurus* Salsa Menampilkan Siluet Brian
- **File:** [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** Saat Salsa melompat masuk dengan *Twin Jurus: Sapuan Senja*, jejak bayangan (*afterimage*) yang muncul justru memakai sprite `brian-strike` karena `drawArena` hanya memilih sprite Brian.
- **Perbaikan:** Menambahkan parameter `spriteKey` pada `spawnAfterimages()` agar Salsa memakai `salsa-kick`, dan Brian memakai sprite aksinya masing-masing (`brian-dodge`, `brian-strike`, `brian-jurus`, `brian-finisher`).

### 4. [HIGH] Event Listener Keyboard Combat Re-bind 10x per Detik
- **File:** [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** `useEffect` untuk `window.addEventListener('keydown')` tidak memiliki dependency array `[]`, sehingga setiap kali HUD di-sync (misal saat regenerasi *Posture*), listener dicopot dan dipasang ulang terus-menerus.
- **Perbaikan:** Menyimpan seluruh aksi ke `actionsRef` dan mendaftarkan listener `keydown` cukup **1 kali** (`[]`) saat komponen mount.

### 5. [HIGH] Whiff Parry Terlalu Cepat Masih Bisa Memicu Perfect Parry Otomatis
- **File:** [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** Saat pemain menekan `S` (Parry) terlalu cepat di luar zona hijau sehingga terkena penalti *Whiff*, `sim.parryWindowTimer` tetap bernilai `0.16s`. Jika jarum segera masuk ke zona Emas dalam 0.16 detik tersebut, game loop tetap memicu **Perfect Parry** padahal sudah Whiff.
- **Perbaikan:** Mereset `sim.parryWindowTimer = 0` seketika saat pemain terkena penalti *Whiff*.

### 6. [MEDIUM] `pendingNodeId` Tidak Di-reset Saat Mulai Ulang / New Game+
- **File:** [App.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/App.jsx)
- **Gejala:** `startFreshRun()` belum memanggil `setPendingNodeId(null)`, sehingga jika pemain sebelumnya keluar di tengah adegan perkenalan lalu memulai *New Game*, state lama masih bisa tersisa.
- **Perbaikan:** Menambahkan `setPendingNodeId(null)` di dalam `startFreshRun()`.

### 7. [MEDIUM] Toast Pembelian Toko Tetap Muncul Jika Koin Tidak Cukup (Edge Case)
- **File:** [App.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/App.jsx)
- **Gejala:** `handleBuyItem` dan `handleBuySkill` memanggil `pushToast()` di luar pengecekan kecukupan koin.
- **Perbaikan:** Menambahkan guard `if ((gameState.coins || 0) < item.cost) return;` sebelum `setGameState` dan `pushToast`.

### 8. [MEDIUM] Label Indikator Dialog Menuju Duel Masih Memakai Properti Lama
- **File:** [VisualNovelStage.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/VisualNovelStage.jsx)
- **Gejala:** Kotak dialog masih memeriksa properti usang `node.isEndOfTahap1` alih-alih `node.triggerCombatDay`.
- **Perbaikan:** Mengubah menjadi `node.triggerCombatDay ? '⚔ Mulai Duel After Bell!' : 'Ketuk untuk lanjut'`.

### 9. [LOW] Tombol `Esc` di Galeri Ending Hanya Menutup Pop-up Gambar
- **File:** [EndingGallery.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/EndingGallery.jsx)
- **Gejala:** Menekan `Esc` saat modal Galeri terbuka (tanpa lightbox aktif) tidak menutup modal Galeri.
- **Perbaikan:** Memperluas handler `Escape` agar menutup Lightbox terlebih dahulu jika sedang terbuka, atau menutup Galeri jika Lightbox tertutup.

### 10. [LOW] Transisi Wave 2 pada Multi-Wave Terkadang Masih Menyimpan Sisa `hitStopTimer`
- **File:** [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** Jika Wave 1 tumbang oleh *Jurus Pamungkas* (`hitStopTimer = 0.48s`), transisi masuk Wave 2 sedikit tertahan oleh *hit-stop* Wave 1.
- **Perbaikan:** Menyelaraskan timer `hitStopTimer` saat transisi Wave 2 agar animasi masuk musuh ke-2 langsung responsif.

---

## Audit Tahap 2 — Fitur & Scene yang Tidak Muncul / Terlewat

### 11. [CRITICAL] Fitur *Persiapan Harian (1x)* & *Kantin/Dojo* Tidak Muncul di Hari 4 (`d4_choice`) & Hari 7 (`d7_start`)
- **File:** [VisualNovelStage.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/VisualNovelStage.jsx), [SchoolMapOverlay.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/SchoolMapOverlay.jsx)
- **Gejala:** `LOCATION_CHOICE_NODES` hanya mendaftarkan `d1_intro_1`, `d2_start`, `d3_start`, `d5_start`, dan `d6_start` — **Hari 4 (`d4_choice`) terlewat**, sehingga kartu lokasi, tombol **Persiapan Harian (1x)**, dan **Kantin & Dojo** tidak muncul tepat sebelum melawan Mini Boss Hari 4. Selain itu, **Hari 7** bersifat linear tanpa node pilihan lokasi, sehingga `DAILY_INTEL[7]` dan Kantin/Dojo tidak pernah bisa diakses sebelum melawan Final Boss Raka.
- **Perbaikan:** Menambahkan `'d4_choice'` ke `LOCATION_CHOICE_NODES`, menyelaraskan label lokasi Hari 4 di `SchoolMapOverlay.jsx` (*Ruang Mading*, *Koridor Kantin*, *Koridor (Solo)*), serta menambahkan tombol akses cepat **Persiapan Harian (1x)** dan **Kantin & Dojo** langsung di Top HUD `VisualNovelStage.jsx` agar bisa dibuka di seluruh Hari 1–7.

### 12. [HIGH] Rute Pilihan Harian (`dayRoute` / `preferredRoute`) Tidak Pernah Diteruskan ke `CombatCanvas`
- **File:** [App.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/App.jsx), [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** State `dayRoute` disimpan saat pemain memilih rute Nadia/Salsa setiap hari, namun tidak pernah dikirim sebagai prop ke `CombatCanvas`. Akibatnya `CombatCanvas` hanya memakai `affinity.nadia > affinity.salsa ? 'nadia' : 'salsa'` — jika skor Affinity seri (misal 15 vs 15 di Hari 1) atau Salsa lebih tinggi dari hadiah toko, memilih rute Nadia tetap memunculkan Salsa saat duel, bukan Nadia.
- **Perbaikan:** Mengirim prop `preferredPartner={isSideMode ? practiceConfig.partner : dayRoute}` ke `CombatCanvas` dan memprioritaskannya sebelum fallback ke Affinity tertinggi.

### 13. [HIGH] Fallback Node Cerita Melewatkan Adegan Pagi / Kelas 11-A (`d1_class_1`)
- **File:** [App.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/App.jsx)
- **Gejala:** Fallback node cerita masih menunjuk ke `STORY_NODES.d1_intro_1` (Jam Istirahat), bukan `DAY_START_NODE[gameState.day]` / `d1_class_1`. Jika `nodeId` dari save lama tidak cocok, seluruh adegan pagi di Kelas 11-A bersama Wali Kelas (`char-teacher.png`) langsung terlewati.
- **Perbaikan:** Mengubah fallback menjadi `STORY_NODES[gameState.nodeId] || STORY_NODES[DAY_START_NODE[gameState.day]] || STORY_NODES.d1_class_1`.

### 14. [HIGH] Mode *Boss Rush* Menimpa Papan Rekor Rank Story (`bestRanks['d_X']`)
- **File:** [App.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/App.jsx)
- **Gejala:** Pada `handleCombatVictory()`, penentuan kunci `bestRanks` tidak mengecualikan `bossRush.active`, sehingga menang di Ronde 1 Boss Rush (Brawler) menimpa rekor `d_${gameState.day}` milik Story Mode dan dapat memicu medali `All Rank S` secara tidak sah.
- **Perbaikan:** Menambahkan guard `if (!bossRush.active)` sebelum memperbarui `nextBestRanks`.

### 15. [MEDIUM] Early Return Adegan Perkenalan Pertama (`isNadiaNode` / `isSalsaNode`) Mengabaikan `affinityDelta`
- **File:** [App.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/App.jsx)
- **Gejala:** Saat menyisipkan adegan perkenalan pertama (`intro_meet_nadia_1` / `intro_meet_salsa_1`), `handleSelectChoice()` langsung `return` sebelum menerapkan `choice.affinityDelta` ke `gameState.affinity`.
- **Perbaikan:** Menerapkan `choice.affinityDelta` (jika ada) di dalam cabang `isNadiaNode` dan `isSalsaNode`.

### 16. [MEDIUM] Indikator *Focus Mode* (Item Kapur Silat) Tidak Pernah Muncul di HUD Combat
- **File:** [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** State `hud.focusActive` sudah disiapkan, namun tidak pernah diperbarui di `syncHud()` maupun dirender di HUD, sehingga pemain tidak melihat status aktif *Focus Mode (+50% Counter DMG)* setelah memakai Kapur Silat.
- **Perbaikan:** Menyinkronkan `focusActive: sim.focusBuffTimer > 0` di `syncHud()` (serta memanggil `syncHud()` saat durasinya habis) dan menampilkan lencana `★ FOCUS MODE (+50% CRIT)` di banner HUD.

### 17. [MEDIUM] Listener Keyboard Mini-Game Refleks (`PrepActivityModal`) Re-bind 60x per Detik
- **File:** [PrepActivityModal.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/PrepActivityModal.jsx)
- **Gejala:** `useEffect` untuk `keydown` tidak memiliki dependency array, padahal `cursor` di-update 60 FPS via `requestAnimationFrame`. Event listener dicopot dan dipasang ulang 60 kali per detik sehingga penekanan Spasi/Enter rawan terlewat.
- **Perbaikan:** Menggunakan `tapRef` dan menambahkan dependency `[mode]` pada `useEffect` `keydown`.

### 18. [LOW] Afterimage *Cinematic KO* Memakai Pose `brian-strike` & Transisi Layar Terlalu Cepat
- **File:** [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** `triggerCinematicKo()` memanggil `spawnAfterimages()` tanpa `'brian-finisher'`, dan `finishVictory()` langsung pindah layar dalam `800ms` (padahal micro-freeze `Super Flash` berlangsung `480ms`), sehingga pose finisher hanya terlihat sekejap.
- **Perbaikan:** Mengirim `'brian-finisher'` ke `spawnAfterimages()` dan memperpanjang jeda keluar khusus `sim.cinematicKo` menjadi `1300ms`.

### 19. [LOW] Transisi Fase 2 Mini Boss (*Elite Overdrive*) Tidak Menampilkan Pita `Super Flash`
- **File:** [CombatCanvas.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/CombatCanvas.jsx)
- **Gejala:** Saat Mini Boss Hari 4 memasuki Fase 2 (HP ≤ 50%), hanya teks feedback kecil yang muncul tanpa pita `Super Flash` in-canvas seperti Raka Fase 3, sehingga pergantian fase sering terlewat oleh pemain.
- **Perbaikan:** Menambahkan `triggerSuperFlash('★ ELITE OVERDRIVE! ★', 'Fase 2 • 2-Hit Combo Feint → Merah!', '#F59E0B')` pada transisi Fase 2 Mini Boss.

### 20. [MEDIUM] Double-Advance Dialog Saat Menekan `Spasi`/`Enter` Setelah Mengklik Kotak Dialog VN
- **File:** [VisualNovelStage.jsx](file:///c:/laragon/www/After_Bell_Heartbreak_Parry/src/components/VisualNovelStage.jsx)
- **Gejala:** Setelah menambahkan listener global `window.addEventListener('keydown')` untuk `Spasi`/`Enter`, handler lama `onKeyDown` pada `div` kotak dialog (`tabIndex={0}`) ikut terpicu ketika kotak dialog sedang fokus, menyebabkan 1 tekanan tombol memanggil `handleDialogTap()` dua kali (langsung melewatkan 1 baris dialog).
- **Perbaikan:** Menghapus handler duplikat `onKeyDown` pada `div` kotak dialog sehingga navigasi keyboard VN ditangani tunggal secara konsisten oleh listener global.

