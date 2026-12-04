# Daftar Aset Lengkap (Latar, Karakter, CG & Audio) — After Bell: Heartbreak Parry

Dokumen ini memetakan seluruh aset yang **sudah terpasang (`[x]`)** maupun **rekomendasi tambahan (`[ ]`)** agar 100% selaras dengan naskah linear **Chapter 1: Tujuh Hari di SMA Nusantara Jaya**.

---

## 1. Latar Belakang Visual Novel Chapter 1 (`public/assets/`)

### Sudah Terpasang ✓
- [x] `public/assets/bg-title-screen.jpg` — Artwork HD layar judul (*Title Screen*).
- [x] `public/assets/bg-classroom.jpg` — Ruang kelas 11-A SMA Nusantara Jaya pagi/siang (kipas angin langit-langit, bangku pojok dekat jendela).
- [x] `public/assets/bg-library.jpg` — Perpustakaan & Ruang Mading sekolah (rak buku, meja kliping & berkas).
- [x] `public/assets/bg-canteen.jpg` — Kantin Sehat SMA Nusantara Jaya (Warung Bu Sri, tempat es teh & bangku pojok).
- [x] `public/assets/bg-hallway.jpg` — Koridor sekolah sore hari (transisi bel pulang pukul 15.30 WIB & koridor Hari 4).
- [x] `public/assets/bg-front-gate-day.jpg` — Gerbang Utama SMA Nusantara Jaya siang hari (Hari 4 — kedatangan Raka & 4 anak buahnya).
- [x] `public/assets/bg-sunset-gate.jpg` — Lorong Gerbang Belakang & lapangan senja jingga (duel *After Bell* Hari 1–7).
- [x] `public/assets/bg-festival-yard.jpg` — Halaman Festival Akhir Tahun & Puncak Pensi SMA Nusantara Jaya (Hari 6 gladi bersih & Hari 7 festival).

### Latar Tambahan Rekomendasi Naskah Linear (Opsional Polish)
- [ ] `public/assets/bg-back-gate-cloudy.jpg` — **Hari 5 (Jumat):** Gerbang belakang dengan **awan mendung kelabu rendah** sebelum duel melawan Algojo (*"Tembok Besar di Bawah Mendung"*).
- [ ] `public/assets/bg-back-yard-stage.jpg` — **Hari 6 (Sabtu):** Lapangan belakang dengan **rangka besi panggung gladi bersih** yang jatuh berantakan (*"BRAKK! Suara besi panggung jatuh"* vs Duo Algojo).
- [ ] `public/assets/bg-rooftop-sunset.jpg` — **Hari 6 (Sabtu):** Atap SMA Nusantara Jaya berpagar besi dengan angin senja (momen obrolan bersama Salsa).
- [ ] `public/assets/bg-bedroom-night.jpg` *(Opsional)* — **Hari 1–6 Malam:** Kamar Brian malam hari redup untuk latar belakang *Chat Malam*.

---

## 2. Rincian Aset per Karakter — Chapter 1 (VN Portrait & Combat Sprite)

> **Catatan Gaya:** Semua potret VN (`char-*.png`) memakai *transparent PNG* setengah badan; semua sprite combat (`combat/*.png`) memakai *transparent PNG* badan penuh bergaya anime aksi 2D.

### A. Brian (Protagonis — Siswa Pindahan Kelas 11-A)
*Ciri khas naskah: Seragam putih abu-abu rapi/agak santai, muka tenang datar, buku jari sedikit kapalan, balutan hand wrap putih saat duel.*
- **Potret Visual Novel (`public/assets/`):**
  - [x] `char-brian.png` — Ekspresi normal / datar santai.
  - [x] `char-brian-happy.png` — Ekspresi senyum tipis / lega.
  - [x] `char-brian-serious.png` — Ekspresi serius / tatapan tajam siap duel.
  - [x] `char-brian-smirk.png` — Ekspresi menyeringai tipis / santai saat membalas ejekan Brawler, Striker, & Algojo.
  - [x] `char-brian-injured.png` — Ekspresi lecet / seragam berdebu (adegan pasca-duel puncak Hari 7).
- **Sprite Combat 2D (`public/assets/combat/`):**
  - [x] `brian-idle.png` — Kuda-kuda silat dasar (hand wrap putih).
  - [x] `brian-parry.png` — Pose tangkisan *Block / Perfect Parry*.
  - [x] `brian-dodge.png` — Pose langkah geser *Dodge*.
  - [x] `brian-strike.png` — Pose pukulan balik *Counter Strike*.
  - [x] `brian-jurus.png` — Pose *Jurus Pamungkas* (saat *Posture Break*).
  - [x] `brian-finisher.png` — Pose *Cinematic KO: Pamungkas Gerbang Senja*.
  - [x] `brian-hurt.png` — Pose terkena serangan.

---

### B. Nadia (Ketua Tim Mading — Kelas 11)
*Ciri khas visual & naskah: Rambut dikuncir kuda, berkacamata, name tag OSIS/Mading, sering membawa kamera DSLR/mirrorless, buku catatan, atau tumpukan berkas.*
- **Potret Visual Novel (`public/assets/`):**
  - [x] `char-nadia.png` — Ekspresi normal / rapi perfeksionis.
  - [x] `char-nadia-happy.png` — Ekspresi tersenyum hangat.
  - [x] `char-nadia-serious.png` — Ekspresi serius / tegas saat memberi info & analisis.
  - [x] `char-nadia-blush.png` — Ekspresi pipi memerah / salah tingkah membetulkan kacamata (upgraded ✓).
  - [x] `char-nadia-worried.png` — Ekspresi pucat / cemas / gelisah (Hari 3 jadwal *sound system* bocor & Hari 4 setelah kedatangan Raka).
  - [x] `char-nadia-camera.png` — Pose membidik kamera DSLR & memegang buku catatan (Hari 5 analisis & Hari 7 Stand Mading Festival).

---

### C. Salsa (Kapten Ekskul Pencak Silat)
*Ciri khas visual & naskah: Rambut bob pendek, seragam putih abu-abu / tas olahraga, ceria blak-blakan, balutan hand wrap putih di pergelangan tangan.*
- **Potret Visual Novel (`public/assets/`):**
  - [x] `char-salsa.png` — Ekspresi normal / santai penuh energi.
  - [x] `char-salsa-happy.png` — Ekspresi nyengir lebar / tertawa renyah.
  - [x] `char-salsa-serious.png` — Ekspresi serius / berapi-api menantang Taruna Hitam.
  - [x] `char-salsa-blush.png` — Ekspresi tersipu / ekspresi melunak (Hari 3 saat dibantu Brian & saat diberi hadiah *Hand Wrap*).
  - [x] `char-salsa-injured.png` — **Hari 3 (Kantin):** Ekspresi meringis/kesal sambil duduk mengompres pergelangan kaki yang terkilir kena pecahan kaca.
- **Sprite Combat 2D (`public/assets/combat/`):**
  - [x] `salsa-kick.png` — Pose tendangan terbang *Twin Jurus: Sapuan Senja* (hand wrap putih).

---

### D. Raka Mahendra (Antagonis Utama — Ketua Geng Taruna Hitam, SMK Taruna Karya)
*Ciri khas naskah: Jaket hitam Taruna Hitam, aura mengintimidasi, tatapan tajam, temperamental; melepas jaket saat serius penuh di Fase 3.*
- **Potret Visual Novel (`public/assets/`):**
  - [x] `char-raka.png` — Ekspresi normal / dingin angkuh.
  - [x] `char-raka-serious.png` — Ekspresi serius / menyeringai tajam.
  - [x] `char-raka-tense.png` — Ekspresi marah / membentak penuh emosi (Hari 4 gerbang utama & Hari 7 duel puncak).
  - [x] `char-raka-defeated.png` — **Hari 7 Pasca-Duel:** Raka berlutut/lelah dengan memar sambil menyeringai tipis mengakui kekalahan (*"Mulai hari ini, sekolah lo aman."*).
- **Sprite Combat 2D (`public/assets/combat/`):**
  - [x] `raka-idle.png` — Stance awal berjaket (Fase 1 & 2).
  - [x] `raka-windup.png` — Pose ancang-ancang serangan (Fase 3).
  - [x] `raka-strike.png` — Pose pukulan/tendangan agresif.
  - [x] `raka-enrage.png` — Pose Fase 3 *Enrage Mode* (melempar jaket).
  - [x] `raka-hurt.png` — Pose terkena *Counter / Posture Break*.

---

### E. Wali Kelas 11-A (Guru SMA Nusantara Jaya)
*Ciri khas naskah: Seragam batik KORPRI biru, ramah, membawa buku absen & spidol.*
- **Potret Visual Novel (`public/assets/`):**
  - [x] `char-teacher.png` — Pose ramah memperkenalkan Brian di Hari 1 pagi.

---

### F. Anggota Geng Taruna Hitam (SMK Taruna Karya — Musuh Harian)
1. **Brawler Taruna Hitam (Hari 1 & Hari 2 — Seragam abu-abu acak-acakan, perban hitam di pergelangan tangan):**
   - VN: [x] `char-brawler.png`, [x] `char-brawler-tense.png`
   - Combat: [x] `brawler-idle.png`, [x] `brawler-windup.png`, [x] `brawler-strike.png`, [x] `brawler-hurt.png`
2. **Striker Taruna Hitam (Hari 3 — Jaket hoodie hitam, lincah & penuh tipuan Feint):**
   - VN: [x] `char-striker.png`, [x] `char-striker-tense.png`
   - Combat: [x] `striker-idle.png`, [x] `striker-windup.png`, [x] `striker-strike.png`, [x] `striker-hurt.png`
3. **Elite Striker Taruna Hitam / Mini Boss (Hari 4 — Jaket varsity hitam bergaris emas, Garda Depan Elite):**
   - VN: [x] `char-elite-striker.png`, [x] `char-elite-striker-tense.png`
   - Combat: [x] `miniboss-idle.png`, [x] `miniboss-windup.png`, [x] `miniboss-strike.png`, [x] `miniboss-hurt.png`
4. **Algojo Taruna Hitam / Bruiser (Hari 5 & Hari 6 — Bertubuh tinggi kekar, lengan berotot dengan perban tebal):**
   - VN: [x] `char-bruiser.png`, [x] `char-bruiser-tense.png`
   - Combat: [x] `bruiser-idle.png`, [x] `bruiser-windup.png`, [x] `bruiser-strike.png`, [x] `bruiser-hurt.png`

---

### G. Karakter Pendukung Baru — LENGKAP ✓
- [x] `public/assets/char-junior.png` — **Adik Kelas 10 SMA Nusantara Jaya** (gemetaran ketakutan saat dipalak Brawler di Hari 1).
- [x] `public/assets/char-mom.png` — **Ibu Brian** (kilas balik hangat gerbang depan Hari 1 pagi: *"Janji ya, Ian. Jangan ada lagi panggilan ruang BK..."*).

---

## 3. Ilustrasi CG Spesial Chapter 1 (`public/assets/`) — LENGKAP ✓
- [x] `public/assets/cg-nadia-bonding.jpg` — Hari 6: Berbagi *earphone* musik akustik di Ruang Mading senja.
- [x] `public/assets/cg-salsa-bonding.jpg` — Hari 6: Bersandar di pagar atap sekolah senja bersama Salsa.
- [x] `public/assets/cg-ending-sparring.jpg` — **True Ending (Canon):** *Sahabat Seperjuangan* (balkon lantai dua & kembang api Festival).
- [x] `public/assets/cg-ending-nadia.jpg` — **Ending 1 (Romance Nadia):** *Headline Hati di Ruang Mading* (foto *candid* di pojok papan mading).
- [x] `public/assets/cg-ending-salsa.jpg` — **Ending 2 (Romance Salsa):** *Pasangan Tak Terkalahkan* (sorak ekskul & duo kapten silat).
- [x] `public/assets/cg-ending-lonewolf.jpg` — **Ending 4 (Neutral):** *Lone Wolf of Nusantara Jaya* (pulang sendirian di bawah langit jingga).
- [x] `public/assets/cg-ending-bad.jpg` — **Ending 5 (Bad Ending):** *Detention After Bell* (duduk sendirian di ruang BK).

---

## 4. Aset Chapter 2: Gema Gelanggang (`public/assets/`) — RENCANA
### Karakter Baru (Sprite PNG Transparan)
- [ ] `public/assets/char-damar.png` / `char-damar-serious.png` / `char-damar-tense.png` — Damar Prakoso.
- [ ] `public/assets/char-raka-bruised.png` *(Opsional)* — Raka babak belur saat pertemuan di atap Hari ke-3.
### Latar Belakang Baru
- [ ] `public/assets/bg-station-alley.jpg` — Gang dekat stasiun sore/senja (Hari 1–2).
- [ ] `public/assets/bg-rooftop.jpg` — Atap SMA Nusantara Jaya siang/sore (pertemuan Raka Hari 3).
- [ ] `public/assets/bg-gor-arena.jpg` — Arena & pelataran GOR Kota POPDA (Hari 3–5 & 7).
- [ ] `public/assets/bg-gor-corridor.jpg` — Lorong belakang GOR yang sepi & redup (Final Boss Damar Hari 7).
- [ ] `public/assets/bg-night-market.jpg` — Pasar Malam Alun-Alun Kota penuh lampu lampion (Hari 6).
### Ilustrasi CG Spesial Chapter 2
- [ ] `public/assets/cg-ch2-nadia-bonding.jpg` — Naik bianglala malam bersama Nadia (Hari 6).
- [ ] `public/assets/cg-ch2-salsa-bonding.jpg` — Lempar gelang & jagung bakar bersama Salsa (Hari 6).
- [ ] `public/assets/cg-ch2-raka-bonding.jpg` — Latih tanding ringan di tepi sungai bersama Raka (Hari 6).
- [ ] `public/assets/cg-ch2-ending-alliance.jpg` — **★ True Ending Canon:** *Aliansi Langit Kota*.
- [ ] `public/assets/cg-ch2-ending-nadia.jpg` — *Lensa di Balik Layar* (Early Romance Nadia).
- [ ] `public/assets/cg-ch2-ending-salsa.jpg` — *Medali untuk Berdua* (Early Romance Salsa).
- [ ] `public/assets/cg-ch2-ending-bad.jpg` — *Diskualifikasi* (Bad Ending).

---

## 5. Musik Latar / BGM Asli (`public/audio/`) *(Opsional)*
Saat ini game menggunakan *sequencer* Web Audio API dengan filter hangat. Jika ingin memakai musik `.mp3`/`.ogg`:
- [ ] `public/audio/bgm-story.mp3` — Musik akustik / *lo-fi* suasana SMA siang hari.
- [ ] `public/audio/bgm-combat.mp3` — Musik *action rock / synth* bertempo cepat untuk duel *After Bell*.
- [ ] `public/audio/bgm-chat.mp3` — Musik piano/akustik lembut untuk *Chat Malam*.
