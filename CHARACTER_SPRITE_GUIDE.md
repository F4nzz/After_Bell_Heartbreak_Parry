# Panduan Kebutuhan Sprite Karakter Pertarungan — After Bell: Heartbreak Parry

Dokumen ini menjadi acuan standar **gaya visual, tata letak (*layout*), daftar pose wajib, dan contoh prompt** agar seluruh karakter pertarungan 2D (*Combat Canvas*) memiliki gaya yang 100% seragam dengan 4 *sprite sheet* **Taruna Hitam** yang sudah selesai.

---

## 1. Standar Gaya Visual (*Art Style*)

Agar tidak belang saat tampil berhadapan di arena **60 FPS HTML5 Canvas**, semua *sprite sheet* harus mengikuti aturan berikut:

- **Gaya Gambar:** 2D Anime Action / Manhwa (*clean dark lineart*, *cel-shading* tegas, proporsi tubuh remaja SMA Indonesia).
- **Latar Belakang:** **Putih polos murni (`#FFFFFF`)**, **tanpa bayangan lantai**, **tanpa teks judul**, dan **tanpa efek cahaya/asap di luar tubuh** agar proses pemotongan PNG transparan 100% bersih.
- **Jarak Antar Pose:** Setiap pose berdiri terpisah dengan celah putih yang jelas (kaki, tangan, atau jaket **tidak boleh menyentuh** pose di sebelahnya).
- **Ukuran & Rasio Sheet:** Landscape **16:9** (minimal `1024×571` atau `1920×1080`), kualitas tajam.
- **Seragam & Detail:** Konsisten dengan potret Visual Novel yang sudah ada di game (`SMA Nusantara Jaya` putih-abu-abu + aksen silat/jaket masing-masing).

---

## 2. Daftar Pose Wajib per Karakter

### A. Brian — Protagonis (Prioritas Utama)
> **Penampilan:** Seragam SMA putih-abu rapi (lengan digulung sedikit, dalaman kaos hitam/putih, perban tangan *hand wrap* silat tipis), rambut hitam pendek sedikit acak, ekspresi tenang & fokus.

| No | Nama Pose | Kegunaan di Combat | Deskripsi Gerakan |
| :---: | :--- | :--- | :--- |
| **1** | `idle` | Kuda-kuda diam | Posisi *pasang* Pencak Silat seimbang, lutut sedikit ditekuk, kedua tangan siap di depan dada. |
| **2** | `parry` | Block / Perfect Parry (`S`) | Kedua lengan menyilang/menangkis ke depan dengan kuda-kuda kokoh menahan benturan. |
| **3** | `dodge` | Menghindar (`D`) | Tubuh condong mundur / langkah geser cepat (*elakan silat*) menghindari serangan berat. |
| **4** | `strike` | Strike & Counter (`A`) | Pukulan lurus bertenaga atau tendangan sabit silat ke depan. |
| **5** | `hurt` | Terkena hit / Kalah | Tubuh sedikit terhuyung ke belakang dengan ekspresi meringis/memar. |
| **6** | `finisher` *(Opsional)* | Jurus Pamungkas / Cinematic KO | Tendangan/sapuan rendah dinamis (*Sapuan Naga*) penuh tenaga. |

---

### B. Raka Mahendra — Final Boss Chapter 1 (Prioritas Utama)
> **Penampilan:** Ketua Geng Taruna Hitam — jaket hitam gelap berkerah tinggi/emas khas Ketua **TARUNA HITAM** disampirkan atau dipakai terbuka di atas kemeja seragam SMA, perban tangan hitam/merah, ekspresi angkuh & agresif.

| No | Nama Pose | Kegunaan di Combat | Deskripsi Gerakan |
| :---: | :--- | :--- | :--- |
| **1** | `idle` | Kuda-kuda siap tarung | Pose bertarung agresif dengan tatapan tajam dan bahu sedikit miring. |
| **2** | `windup` | Ancang-ancang (*Telegraph*) | Menarik kepalan tangan ke belakang atau mengangkat lutut sebelum melancarkan kombo. |
| **3** | `strike` | Serangan / Tendangan Sabit | Pukulan berat lurus ke depan atau tendangan tinggi agresif. |
| **4** | `hurt` | Terkena Counter / Stunned | Pose terhuyung/memar menahan rasa sakit saat kuda-kudanya pecah. |
| **5** | `enrage` *(Opsional)* | Fase 3 Enrage Mode | Berteriak penuh amarah dengan kedua kepalan terkepal kuat dan jaket berkibar. |

---

### C. Salsa — Support Cut-In Arena *(Opsional)*
> **Penampilan:** Kapten Ekskul Pencak Silat — seragam SMA putih-abu dengan *hand wrap* oranye/putih, rambut dikuncir kuda (*ponytail*), ekspresi penuh semangat.

| No | Nama Pose | Kegunaan di Combat | Deskripsi Gerakan |
| :---: | :--- | :--- | :--- |
| **1** | `strike` | Support *Twin Jurus: Sapuan Senja* | Pose melompat / tendangan sapuan silat dinamis (muncul melesat masuk ke arena saat Support aktif). |

---

### D. Status Aset Karakter Lainnya

| Karakter | Status Combat Full-Body | Keterangan |
| :--- | :---: | :--- |
| **Brawler Taruna Hitam** | **SIAP ✓** | Sudah lengkap di sheet yang di-upload (`idle`, `strike`, `hurt`). |
| **Striker Taruna Hitam** | **SIAP ✓** | Sudah lengkap di sheet yang di-upload (`idle`, `strike`, `hurt`). |
| **Elite Striker (Mini Boss)** | **SIAP ✓** | Sudah lengkap di sheet yang di-upload (`idle`, `strike`, `hurt`). |
| **Algojo / Bruiser Taruna Hitam** | **SIAP ✓** | Sudah lengkap di sheet yang di-upload (`idle`, `strike`, `hurt`). |
| **Damar Prakoso (Ch.2)** | *Menyusul di Ch.2* | Mengikuti format sheet 4–5 pose yang sama seperti Raka. |

---

## 3. Contoh Prompt Siap Pakai (Konsisten dengan Sheet Taruna Hitam)

Kamu bisa langsung memakai atau menyesuaikan prompt di bawah ini untuk membuat *sprite sheet* **Brian** dan **Raka** agar hasilnya seragam dengan 4 karakter Taruna Hitam:

### Prompt — Brian (Protagonis Silat)
> `2D anime fighting game character sprite sheet of Brian, an Indonesian high school boy (17 years old), short slightly messy black hair, calm sharp eyes, wearing an Indonesian SMA white short-sleeve school shirt unbuttoned at collar over a dark undershirt, grey school trousers, black sneakers, and thin dark martial arts hand wraps on both hands. Clean dark lineart, crisp cel-shading, manhwa action anime style. Pure solid white background (#FFFFFF), no ground shadows, no text, wide spacing between each full-body pose so limbs never overlap. Include 5 distinct full-body combat poses in a horizontal row facing right: (1) balanced Pencak Silat ready stance, (2) defensive crossed-arm parry guard pose, (3) agile backward dodge leaning back, (4) dynamic straight silat punch strike pose, (5) staggered hurt recoil pose with bruised cheek.`

### Prompt — Raka Mahendra (Final Boss — Ketua Taruna Hitam)
> `2D anime fighting game character sprite sheet of Raka Mahendra, a charismatic Indonesian high school gang leader (18 years old), sharp intense eyes, messy dark hair, wearing an open black varsity gang jacket with gold trim and "TARUNA HITAM" patch over a white Indonesian SMA school shirt, black undershirt, grey trousers, black boots, and dark hand wraps. Clean dark lineart, crisp cel-shading, manhwa action anime style. Pure solid white background (#FFFFFF), no ground shadows, no text, wide spacing between each full-body pose so limbs never overlap. Include 5 distinct full-body combat poses in a horizontal row facing left: (1) aggressive arrogant fighting stance, (2) heavy punch windup pulling fist back, (3) fierce forward punch or high crescent kick attack, (4) angry shouting power-up pose, (5) bruised staggered hurt pose.`

### Prompt — Salsa (Support Twin Jurus — Opsional)
> `2D anime fighting game full-body action sprite of Salsa, an energetic Indonesian high school girl Pencak Silat captain, brown hair in a sporty ponytail, wearing a white Indonesian SMA school shirt with rolled sleeves, grey skirt with dark athletic shorts underneath, white sneakers, and orange hand wraps. Dynamic mid-air Pencak Silat flying kick pose facing right. Clean dark lineart, crisp cel-shading, manhwa action anime style. Pure solid white background (#FFFFFF), no ground shadows, no text.`

