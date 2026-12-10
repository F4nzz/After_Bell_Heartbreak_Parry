# After Bell: Heartbreak Parry — Master Daftar Aset Lengkap (Trilogi 2024)

Dokumen ini adalah panduan produksi dan pelacakan progres aset visual lengkap untuk seluruh **Trilogi 2024** (*Chapter 1: Gerbang Senja*, *Chapter 2: Gema Gelanggang*, dan *Chapter 3: Bel Terakhir — Janji Nusantara*).  
Semua kategori dipisahkan secara tegas antara **Latar (Background)**, **Karakter & Ekspresi Visual Novel (VN)**, **Siluet & Figuran**, **Sprite Pertarungan Arena (Combat)**, dan **CG Event / Ending**.

> **Penanda Status (Disinkronkan dengan `public/assets/` — 128 File Aktif):**
> - `[x]` = Sudah terpasang, bersih, & aktif di `public/assets/`
> - `[ ]` = Belum dibuat / siap diproduksi

---

## Standar Gaya Visual & Teknis (*Art Bible*)

| Kategori Aset | Rasio & Resolusi | Format | Aturan Gaya & Latar |
| :--- | :---: | :---: | :--- |
| **Background & CG Ending** | `16:9` (`1280×720` / `1920×1080`) | `.jpg` | Anime Indonesia 2024 modern, detail lingkungan otentik (plang sekolah, panggung P5, QRIS kantin, GOR POPDA), pencahayaan atmosferik. **Tanpa karakter** (khusus Background). |
| **Karakter Visual Novel (VN)** | `3:4` / Full-Body (`±540px` tinggi) | `.png` (Transparan) | Gaya seragam dengan *character sheet* terbaru: garis outline tegas, *cel-shading* bersih, latar putih polos `#FFFFFF` agar bersih saat dipotong transparan. |
| **Siluet & Figuran** | `3:4` (`±540px` tinggi) | `.png` (Transparan) | Siluet gelap dengan *rim light* tipis (merah/amber/ungu) dan sorot mata opsional. |
| **Sprite Pertarungan (Combat)** | Tinggi `440px` (*2x Retina*) | `.png` (Transparan) | Pose aksi dinamis **tampak samping 3/4**: **Brian & Partner menghadap KANAN (`→`)**, **Seluruh Lawan menghadap KIRI (`←`)**. |

---

# BAGIAN A — Latar Belakang (*Backgrounds* & Variasi Waktu/Cuaca)

Folder tujuan: `public/assets/`

### A.1 — Key Art & Banner Utama (`3/3 Selesai ✅`)
| Status | Nama File | Lokasi / Kegunaan | Deskripsi Visual Lengkap |
| :---: | :--- | :--- | :--- |
| `[x]` | `bg-title-screen.jpg` | Menu Utama (Title Screen) | Gerbang belakang SMA Nusantara Jaya saat senja jingga-merah, sisi kiri lega untuk logo & menu, Brian, Nadia, Salsa, dan Raka di sisi kanan. |
| `[x]` | `bg-ch2-banner.jpg` | Banner Chapter 2 (*Gema Gelanggang*) | Pintu masuk GOR Kota saat senja menjelang malam dengan spanduk POPDA 2024 berkibar dan kilatan lampu neon merah-biru. |
| `[x]` | `bg-ch3-banner.jpg` | Banner Chapter 3 (*Bel Terakhir*) | Lapangan perbatasan dua sekolah di bawah langit gerhana senja merah tua dengan cahaya emas menembus mendung. |

### A.2 — Latar Chapter 1: *Gerbang Senja* (`14/16 Selesai`)
| Status | Nama File | Lokasi & Variasi Waktu | Deskripsi Visual Lengkap |
| :---: | :--- | :--- | :--- |
| `[x]` | `bg-home-morning.jpg` | Ruang Tamu Rumah Brian *(Pagi Rintik Hujan)* | Ruang tamu rumah Indonesia hangat, meja makan sarapan & bekal, jendela kaca basah rintik hujan pagi Januari. |
| `[x]` | `bg-classroom.jpg` | Ruang Kelas 11-A *(Pagi Cerah)* | Kelas SMA Indonesia modern, papan tulis putih, meja kayu, poster Panen Karya P5, cahaya matahari pagi. |
| `[ ]` | `bg-classroom-sunset.jpg` | Ruang Kelas 11-A *(Sore Sepi — Opsional)* | Variasi sore hari sepi bermandikan cahaya oranye senja. |
| `[x]` | `bg-hallway.jpg` | Lorong Sekolah & Papan Mading *(Siang)* | Koridor sekolah terang dengan papan mading kaca berisi poster Panen Karya P5 & jadwal panitia OSIS. |
| `[ ]` | `bg-library.jpg` | Perpustakaan SMA Nusantara Jaya *(Siang)* | Rak buku kayu tinggi & meja baca dengan berkas poster mading *(sementara menggunakan `bg-hallway.jpg`)*. |
| `[x]` | `bg-canteen.jpg` | Kantin Mang Ujang *(Istirahat Ramai)* | Kantin terbuka dengan etalase risol mayo, es teh jumbo, stand kode **QRIS** di meja kasir, dan bangku panjang siswa. |
| `[x]` | `bg-front-gate-day.jpg` | Gerbang Depan SMA Nusantara Jaya *(Pagi/Siang)* | Halaman depan SMA Nusantara Jaya, plang sekolah, dan area gerbang masuk. |
| `[x]` | `bg-silat-yard.jpg` | Lapangan Belakang & Matras Silat *(Pagi/Siang)* | Lapangan dalam sekolah dengan tiang bendera Merah Putih, matras Pencak Silat biru-merah, dan samsak latihan. |
| `[x]` | `bg-uks.jpg` | Ruang UKS Sekolah *(Siang)* | Ranjang putih bertirai hijau muda, kotak P3K merah-putih, bagan mata, dan poster PMR. |
| `[x]` | `bg-dojo.jpg` | Dojo / Ruang Ekskul Pencak Silat *(Sore)* | Ruangan latihan beralas matras silat, lemari piala lama SMA Nusantara Jaya, samsak gantung, dan cahaya sore. |
| `[x]` | `bg-sunset-gate.jpg` | Gerbang Belakang — *Gerbang Senja* *(Sore Jingga)* | Lorong gerbang belakang berpaving tua, pagar besi tinggi, langit jingga-ungu dramatis saat bel pulang. |
| `[x]` | `bg-sunset-gate-rain.jpg` | Gerbang Belakang *(Sore Gerimis Mendung)* | Variasi Hari 1 saat aspal basah memantulkan langit mendung dan rintik gerimis sore. |
| `[x]` | `bg-rooftop-sunset.jpg` | Atap SMA Nusantara Jaya *(Senja Keemasan)* | Atap sekolah berpagar kawat tinggi dengan panorama kota sore keemasan (Ch. 1 Hari 6 & Ch. 2 Hari 3). |
| `[x]` | `bg-rooftop-night.jpg` | Atap SMA Nusantara Jaya *(Malam Berbintang)* | Variasi malam berbintang & gemerlap kota untuk Pilihan Kunci Ending Trilogi Hari 6 Ch. 3. |
| `[x]` | `bg-festival-yard.jpg` | Halaman Panen Karya P5 & Pentas Seni *(Siang)* | Halaman sekolah penuh tenda bazar P5 warna-warni, panggung pentas seni, untaian lampion, dan spanduk P5 2024. |
| `[x]` | `bg-festival-night.jpg` | Halaman Festival *(Malam Lampion & Kembang Api)* | Variasi malam puncak lampion menyala & kembang api untuk perayaan Panen Karya P5. |

### A.3 — Latar Chapter 2: *Gema Gelanggang* (`7/7 Selesai ✅`)
| Status | Nama File | Lokasi & Variasi Waktu | Deskripsi Visual Lengkap |
| :---: | :--- | :--- | :--- |
| `[x]` | `bg-station-alley.jpg` | Gang Dekat Stasiun *(Sore Gelap)* | Gang sempit dekat stasiun pinggiran kota, kabel listrik melintang, lampu jalan mulai menyala. |
| `[x]` | `bg-gor-plaza.jpg` | Pelataran Markas Taruhan Dekat GOR *(Sore)* | Area ruko & pelataran parkir belakang gedung olahraga, bayangan panjang nuansa tegang. |
| `[x]` | `bg-gor-arena.jpg` | Arena Utama GOR Kota — POPDA 2024 *(Siang)* | Gedung olahraga indoor megah, matras silat resmi, spanduk "POPDA KOTA 2024", tribun penonton. |
| `[x]` | `bg-gor-parking.jpg` | Parkiran Atlet GOR Kota *(Sore/Malam)* | Parkiran beton beratap separuh dengan motor & bus sekolah di bawah lampu neon redup. |
| `[x]` | `bg-gor-corridor.jpg` | Lorong Belakang GOR Kota *(Final Boss Ch. 2)* | Lorong beton panjang menuju pintu keluar atlet dengan cahaya senja di ujung pintu. |
| `[x]` | `bg-pasar-malam.jpg` | Pasar Malam Alun-Alun Kota *(Malam Meriah)* | Alun-alun penuh lampu pijar hangat, stan jajanan, dan **bianglala bercahaya warna-warni**. |
| `[x]` | `bg-gor-balcony-night.jpg` | Balkon GOR Kota *(Malam)* | Balkon luar GOR menghadap gemerlap lampu kota malam hari untuk True Ending Chapter 2. |

### A.4 — Latar Chapter 3: *Bel Terakhir — Janji Nusantara* (`6/6 Selesai ✅`)
| Status | Nama File | Lokasi & Variasi Waktu | Deskripsi Visual Lengkap |
| :---: | :--- | :--- | :--- |
| `[x]` | `bg-border-bridge.jpg` | Jembatan Perbatasan Dua Sekolah *(Siang/Senja)* | Jembatan yang memisahkan wilayah SMA Nusantara Jaya dan SMK Taruna Karya. |
| `[x]` | `bg-archive-room.jpg` | Ruang Arsip Lama Sekolah *(Siang)* | Ruangan berisi lemari arsip besi, map tahun 2019, piala lama, dan berkas cahaya matahari. |
| `[x]` | `bg-taruna-yard.jpg` | Lapangan SMK Taruna Karya *(Sore Pengepungan)* | Halaman sekolah kejuruan berdinding bengkel praktik di bawah langit merah jingga. |
| `[x]` | `bg-flyover-dusk.jpg` | Jalan Layang Distrik *(Senja/Malam)* | Sisi jalan layang kota dengan pilar beton besar dan lampu kendaraan malam. |
| `[x]` | `bg-final-clash-field.jpg` | Lapangan Perbatasan — *Arena Bel Terakhir* *(Senja Gerhana)* | Lapangan tanah luas di bawah langit gerhana matahari merah-emas epik. |
| `[x]` | `bg-graduation-gate.jpg` | Gerbang Senja Hari Kelulusan *(Pagi Cerah Juni 2024)* | Gerbang SMA Nusantara Jaya cerah dengan spanduk kelulusan 2024 & konfeti. |

---

# BAGIAN B — Karakter Visual Novel (VN): Base Sprite & Ekspresi (Terpisah dari Combat!)

Folder tujuan: `public/assets/`

### B.1 — 4 Karakter Utama (`29/29 Selesai ✅` — Termasuk Brian Pakai Tas & Tanpa Tas!)

#### 1. Brian Pratama *(Protagonis • Kelas 11-A — Otomatis ganti Pakai Tas / Tanpa Tas sesuai lokasi!)*
- **Mode Luar Ruangan (Pakai Tas Ransel):**
  - `[x]` `char-brian.png` *(Normal)* • `[x]` `char-brian-happy.png` *(Senang)* • `[x]` `char-brian-serious.png` *(Serius)* • `[x]` `char-brian-smirk.png` *(Smirk)* • `[x]` `char-brian-injured.png` *(Luka)* • `[x]` `char-brian-shocked.png` *(Terkejut)*
- **Mode Dalam Ruangan (Tanpa Tas):**
  - `[x]` `char-brian-nobag.png` *(Normal)* • `[x]` `char-brian-nobag-happy.png` *(Senang)* • `[x]` `char-brian-nobag-serious.png` *(Serius)* • `[x]` `char-brian-nobag-smirk.png` *(Smirk)* • `[x]` `char-brian-nobag-injured.png` *(Luka)* • `[x]` `char-brian-nobag-shocked.png` *(Terkejut)*

#### 2. Nadia Larasati *(Ketua Tim Mading & Pemred • Kelas 11-B)*
- `[x]` `char-nadia.png` *(Normal)* • `[x]` `char-nadia-happy.png` *(Senang)* • `[x]` `char-nadia-serious.png` *(Serius)* • `[x]` `char-nadia-worried.png` *(Cemas)* • `[x]` `char-nadia-blush.png` *(Blush)* • `[x]` `char-nadia-camera.png` *(Membidik Kamera)*

#### 3. Salsa Kirana Putri *(Kapten Ekskul Pencak Silat • Kelas 11-C)*
- `[x]` `char-salsa.png` *(Normal)* • `[x]` `char-salsa-happy.png` *(Antusias)* • `[x]` `char-salsa-serious.png` *(Serius)* • `[x]` `char-salsa-blush.png` *(Blush)* • `[x]` `char-salsa-injured.png` *(Cedera)*

#### 4. Raka Mahendra *(Ketua Taruna Hitam → Sekutu • Kelas 12 SMK Taruna Karya)*
- `[x]` `char-raka.png` *(Normal)* • `[x]` `char-raka-serious.png` *(Serius)* • `[x]` `char-raka-tense.png` *(Marah/Tegang)* • `[x]` `char-raka-defeated.png` *(Babak Belur / Kalah)*

---

### B.2 — Antagonis Utama, Sekutu & Cameo Multi-Ekspresi Ch. 2–3 (`24/24 Selesai ✅`)
- **Bara Kusuma *(Final Boss Ch. 2)*:** `[x]` `char-bara.png`, `char-bara-serious.png`, `char-bara-tense.png`, `char-bara-defeated.png`
- **Damar Wijaya *(Final Boss Trilogi Ch. 3)*:** `[x]` `char-damar.png`, `char-damar-serious.png`, `char-damar-tense.png`, `char-damar-defeated.png`
- **Reza *(SMK Taruna Karya)*:** `[x]` `char-reza.png`, `char-reza-happy.png`, `char-reza-serious.png`, `char-reza-injured.png`
- **Arga *(Mini Boss Ch. 3)*:** `[x]` `char-arga.png`, `char-arga-serious.png`, `char-arga-tense.png`, `char-arga-defeated.png`
- **Fahri Akbar Indratama *(★ Cameo Spesial 2024)*:** `[x]` `char-fahri.png`, `char-fahri-happy.png`, `char-fahri-camera.png`, `char-fahri-serious.png`
- **Diva Rahma Novitasari *(★ Cameo Spesial & Muse 2024)*:** `[x]` `char-diva.png`, `char-diva-happy.png`, `char-diva-blush.png`, `char-diva-worried.png`

---

### B.3 — Karakter Pendukung (`25/25 Selesai ✅`) + Kroco Khusus (`2/2 Selesai ✅`)
- **Sudah Terpasang (`25/25 ✅`):**
  `char-teacher.png` *(Bu Ambar)*, `char-ujang.png` *(Mang Ujang)*, `char-asep.png` *(Kang Asep)*, `char-hendra.png` *(Pak Hendra)*, `char-dimas.png` *(Dimas)*, `char-bagas.png` *(Bagas)*, `char-junior.png` *(Reno)*, `char-mom.png` *(Ibu Brian)*, `char-vina.png` *(Vina)*, `char-tari.png` *(Tari)*, `char-citra.png` *(Citra)*, `char-elite-striker.png` *(Gilang "Kapak")*, `char-bruiser.png` *(Guntur)*, `char-fajar.png` *(Fajar)*, `char-clarissa.png` *(Clarissa)*, `char-bangjek.png` *(Bang Jek)*, `char-dion.png` *(Dion)*, `char-hendri.png` *(Hendri "Kobra")*, `char-vero.png` *(Vero)*, `char-suryo.png` *(Pak Suryo)*, `char-ratna.png` *(Bu Ratna)*, `char-kevin.png` *(Kevin)*, `char-siska.png` *(Siska)*, `char-renoir.png` *(Renoir "Bayang")*, `char-trio-gerhana.png` *(Trio Elit Gerhana)*.
- **Kroco Khusus Taruna Hitam (`2/2 ✅`):**
  - `[x]` `char-brawler.png` — **Brawler Taruna Hitam** *(Kroco Ch. 1)*
  - `[x]` `char-striker.png` — **Striker Taruna Hitam** *(Kroco Cepat Ch. 1)*

---

### B.4 — Siluet & Figuran (`5/5 Selesai ✅`)
- `[x]` `char-silhouette-mystery.png` *(Sosok Misterius)*
- `[x]` `char-silhouette-taruna.png` *(Anggota Taruna Hitam)*
- `[x]` `char-silhouette-rantai.png` *(Penagih Rantai Malam)*
- `[x]` `char-silhouette-gerhana.png` *(Pasukan Gerhana)*
- `[x]` `char-silhouette-crowd.png` *(Kerumunan Siswa SMA Nusantara Jaya)*

---

# BAGIAN C — Sprite Pertarungan 2D Arena (*Combat Sprites* — Terpisah dari VN!)

Folder tujuan: `public/assets/combat/` (`10/55 Selesai — Brian & Partner Tag-Team Lengkap ✅`)

### C.1 — Brian Pratama (Hadap KANAN `→`) (`7/7 Selesai ✅`)
- `[x]` `brian-idle.png` *(Kuda-kuda silat siaga)*
- `[x]` `brian-parry.png` *(Tangkisan lengan silang)*
- `[x]` `brian-dodge.png` *(Hindar / Langkah Bayangan)*
- `[x]` `brian-strike.png` *(Pukulan balasan cepat)*
- `[x]` `brian-jurus.png` *(Jurus Pamungkas / Naga Emas Nusantara)*
- `[x]` `brian-finisher.png` *(Cinematic KO / Final Clash — menggunakan pose Jurus Naga Emas)*
- `[x]` `brian-hurt.png` *(Terkena pukulan mundur)*

### C.2 — Partner `⚡ TAG-TEAM!` Arena Sprites (Hadap KANAN `→`) (`3/3 Selesai ✅`)
- `[x]` `nadia-shutter.png` *(Nadia — Shutter Flash)*
- `[x]` `salsa-kick.png` *(Salsa — Twin Jurus: Sapuan Senja)*
- `[x]` `raka-ironfist.png` *(Raka — Iron Fist)*

### C.3 — Lawan Arena Chapter 1: *Taruna Hitam* (Hadap KIRI `←`)
- **Brawler:** `[ ]` `brawler-idle.png`, `brawler-windup.png`, `brawler-strike.png`, `brawler-hurt.png`
- **Striker:** `[ ]` `striker-idle.png`, `striker-windup.png`, `striker-strike.png`, `striker-hurt.png`
- **Gilang "Kapak" *(Mini Boss)*:** `[ ]` `miniboss-idle.png`, `miniboss-windup.png`, `miniboss-strike.png`, `miniboss-hurt.png`
- **Guntur *(Algojo)*:** `[ ]` `bruiser-idle.png`, `bruiser-windup.png`, `bruiser-strike.png`, `bruiser-hurt.png`
- **Raka Mahendra *(Final Boss Ch. 1)*:** `[ ]` `raka-idle.png`, `raka-windup.png`, `raka-strike.png`, `raka-hurt.png`, `raka-enrage.png`

### C.4 — Lawan Arena Chapter 2: *Rantai Malam* (Hadap KIRI `←`)
- **Street Boxer / Vero:** `[ ]` `ch2-boxer-idle.png`, `ch2-boxer-windup.png`, `ch2-boxer-strike.png`, `ch2-boxer-hurt.png`
- **Hendri "Kobra" *(Mini Boss)*:** `[ ]` `ch2-hendri-idle.png`, `ch2-hendri-windup.png`, `ch2-hendri-strike.png`, `ch2-hendri-hurt.png`
- **Bara Kusuma *(Final Boss Ch. 2)*:** `[ ]` `ch2-bara-idle.png`, `ch2-bara-windup.png`, `ch2-bara-strike.png`, `ch2-bara-hurt.png`, `ch2-bara-enrage.png`

### C.5 — Lawan Arena Chapter 3: *Gerhana* (Hadap KIRI `←`)
- **Vanguard / Renoir:** `[ ]` `ch3-vanguard-idle.png`, `ch3-vanguard-windup.png`, `ch3-vanguard-strike.png`, `ch3-vanguard-hurt.png`
- **Arga *(Mini Boss)*:** `[ ]` `ch3-arga-idle.png`, `ch3-arga-windup.png`, `ch3-arga-strike.png`, `ch3-arga-hurt.png`
- **Damar Wijaya *(Final Boss Trilogi)*:** `[ ]` `ch3-damar-idle.png`, `ch3-damar-windup.png`, `ch3-damar-strike.png`, `ch3-damar-hurt.png`, `ch3-damar-enrage.png`

---

# BAGIAN D — Ilustrasi CG Event, Easter Egg & 12 Ending Trilogi (`16:9`)

Folder tujuan: `public/assets/`

### D.1 — CG Momen Kunci & Easter Egg Spesial (`4/5 Selesai`)
| Status | Nama File | Adegan | Catatan |
| :---: | :--- | :--- | :--- |
| `[x]` | `cg-mading-couple-fd.jpg` | **Easter Egg Mading (*Pojok Nusantara 2024*)** | Foto polaroid Fahri & Diva *(format 3:4, tampil rapi dengan ambient blur)*. |
| `[x]` | `cg-keychain-fd.png` | **Item Rahasia Kantin Mang Ujang** | Ikon PNG transparan Gantungan Kunci Couple F & D. |
| `[x]` | `cg-nadia-bonding.jpg` | **Momen Pasar Malam bersama Nadia** | Format 3:4 *(tampil rapi dengan ambient blur)*. |
| `[x]` | `cg-salsa-bonding.jpg` | **Momen Atap Sekolah Senja bersama Salsa** | Format 3:4 *(tampil rapi dengan ambient blur)*. |
| `[ ]` | `cg-final-clash.jpg` | **⚡ Final Clash QTE (Ch. 3 Hari 7)** | Benturan klimaks Brian Pratama vs Damar Wijaya di bawah langit gerhana. |

### D.2 — 12 CG Ending Trilogi (`0/12 — Belum Dibuat`)
| Chapter | Status | Nama File | Judul Ending |
| :---: | :---: | :--- | :--- |
| **Ch. 1** | `[ ]` | `cg-ending-sparring.jpg` | **★ Gerbang Senja yang Utuh** *(Canon)* |
| **Ch. 1** | `[ ]` | `cg-ending-lonewolf.jpg` | **Langkah Sendiri** |
| **Ch. 1** | `[ ]` | `cg-ending-bad.jpg` | **Detention After Bell** |
| **Ch. 2** | `[ ]` | `cg-ch2-true.jpg` | **★ Aliansi Langit Kota** *(Canon)* |
| **Ch. 2** | `[ ]` | `cg-ch2-nadia.jpg` | **Lensa di Balik Layar** |
| **Ch. 2** | `[ ]` | `cg-ch2-salsa.jpg` | **Medali untuk Berdua** |
| **Ch. 2** | `[ ]` | `cg-ch2-bad.jpg` | **Diskualifikasi** |
| **Ch. 3** | `[ ]` | `cg-ch3-true.jpg` | **★ Setelah Bel Berbunyi** *(True Ending Trilogi)* |
| **Ch. 3** | `[ ]` | `cg-ch3-nadia.jpg` | **Potret Masa Depan** |
| **Ch. 3** | `[ ]` | `cg-ch3-salsa.jpg` | **Langkah Seirama** |
| **Ch. 3** | `[ ]` | `cg-ch3-lonewolf.jpg` | **Jalan Sunyi Sang Petarung** |
| **Ch. 3** | `[ ]` | `cg-ch3-bad.jpg` | **Senja Tanpa Hari Esok** |

---

## Ringkasan Progres Aset Terbaru
- **Total File Terpasang di `public/assets/`:** **`128` file** (`3` Key Art Banner + `27` Background Lokasi + `85` Karakter/Ekspresi/Siluet VN PNG Transparan + `4` CG Event & Easter Egg + `10` Combat Arena Sprites di `public/assets/combat/`).
- **Sisa Prioritas Produksi:**
  1. **Sprite Lawan Arena (`public/assets/combat/`):** Lawan & Boss Ch. 1–3 hadap KIRI (`←`) — Brawler, Striker, Gilang, Guntur, Raka, Vero, Hendri, Bara, Vanguard, Arga, Damar.
  2. **12 CG Ending Trilogi + `cg-final-clash.jpg`** (serta *background* opsional `bg-library.jpg` & `bg-classroom-sunset.jpg`).
