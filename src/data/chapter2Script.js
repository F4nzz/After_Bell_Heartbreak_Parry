/**
 * Naskah Cerita & Dialog Resmi — Chapter 2: Gema Gelanggang (Trilogi 2024)
 * - Latar Waktu: April – Mei 2024 (POPDA Kota Cabang Pencak Silat di GOR Kota)
 * - Pembuka dinamis mengikuti Carry-Over Flag dari Chapter 1 (True Ending vs Lone Wolf).
 * - Mekanik Baru: Skill Aktif Langkah Bayangan (Hari 2), Combo Parry (3x Perfect Parry),
 *   Enemy Counter-Parry (Hendri "Kobra" & Bara Kusuma), dan ⚡ TAG-TEAM! Raka (Iron Fist).
 * - 4 Ending Chapter 2 berdasarkan Pilihan Kunci Malam Pasar Malam Hari ke-6.
 */

export const CH2_DAY_TITLES = {
  1: 'Senin: Undangan POPDA & Teror di Stasiun',
  2: 'Selasa: Jejak Taruhan Gelap',
  3: 'Rabu: Pengkhianatan di Atap Sekolah',
  4: 'Kamis: Lensa Retak di Koridor',
  5: 'Jumat: Babak Penyisihan & Sabotase',
  6: 'Sabtu: Pasar Malam Alun-Alun Kota',
  7: 'Minggu: Final Gelanggang & Bayangan Gerhana',
};

export const CH2_COMBAT_ENCOUNTERS = {
  1: {
    enemyName: 'Street Boxer Rantai Malam',
    enemyStyle: 'brawler',
    difficulty: 2,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo • Gang Dekat Stasiun',
  },
  2: {
    enemyName: 'Duo Elite Street Boxer Rantai Malam',
    enemyStyle: 'striker',
    difficulty: 2,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo (2-Wave) • Skill Baru: Langkah Bayangan',
  },
  3: {
    enemyName: 'Grappler Rantai Malam',
    enemyStyle: 'bruiser',
    difficulty: 2,
    tagTeamMode: 'raka',
    supportNote: '⚡ TAG-TEAM! Raka Mahendra (Iron Fist)',
  },
  4: {
    enemyName: 'Hendri "Kobra" — Kapten Grappler Rantai Malam',
    enemyStyle: 'miniboss',
    difficulty: 3,
    tagTeamMode: 'both',
    hasCounterParry: true,
    supportNote: '★ Mini Boss (Counter-Parry) • ⚡ TAG-TEAM! Nadia & Salsa',
  },
  5: {
    enemyName: 'Vero — Atlet Bayaran Rantai Malam',
    enemyStyle: 'striker',
    difficulty: 3,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo • Parkiran GOR Kota (Combo Parry)',
  },
  6: {
    enemyName: 'Duo Elite Corrupt Fighter (Rantai Malam)',
    enemyStyle: 'bruiser',
    difficulty: 3,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo (2-Wave) • Jalan Pulang Pasar Malam',
  },
  7: {
    enemyName: 'Bara Kusuma — Ketua Sindikat Rantai Malam',
    enemyStyle: 'boss',
    difficulty: 3,
    tagTeamMode: 'dynamic_ch2', // Mengikuti pilihan Pasar Malam Hari 6 ('nadia' | 'salsa' | 'raka')
    hasCounterParry: true,
    supportNote: 'FINAL BOSS CH.2 (3 Fase • Counter-Parry) • ⚡ TAG-TEAM! Pilihan Hari 6',
  },
};

export const CH2_NIGHT_CHATS = {
  1: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'GILA!! Ekskul silat kita beneran masuk POPDA Kota 2024! Menyala Wakil Kapten Brian!' },
      { sender: 'Bagas', text: 'Kelas 11-A udah patungan bikin spanduk dukungan buat hari Jumat di GOR Kota!' },
    ],
    dm: {
      senderId: 'salsa',
      senderName: 'Salsa Kirana Putri (Kapten Silat)',
      avatar: '/assets/char-salsa.png',
      message: 'Yan, denger dari Mang Ujang tadi lo berantem sama geng jaket rantai merah di dekat stasiun? Itu siapa lagi?!',
      replies: [
        {
          label: 'Mereka ngaku "Rantai Malam", malakin anak SMK Taruna Karya.',
          reaction: 'Rantai Malam? Besok kita tanyain ke Kang Asep dan Nadia ya, feeling gue ini ada hubungannya sama POPDA!',
        },
        {
          label: 'Aman kok, udah gue beresin. Besok kita fokus latihan dulu.',
          reaction: 'Siap, Wakil Kapten! Besok Kang Asep mau ngajarin jurus baru di Dojo!',
        },
      ],
    },
  },
  2: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'Info dari anak-anak mading, ada selebaran taruhan ilegal POPDA beredar di luar sekolah?! Parah banget!' },
      { sender: 'Bagas', text: 'Nadia sama Citra lagi telusuri dalangnya. Hati-hati pas pulang, Yan.' },
    ],
    dm: {
      senderId: 'nadia',
      senderName: 'Nadia Larasati (Pemred Mading)',
      avatar: '/assets/char-nadia.png',
      message: 'Nama Salsa masuk daftar target unggulan di selebaran taruhan ilegal itu. Nama bandarnya disebut "Dion Belut".',
      replies: [
        {
          label: 'Langkah Bayangan dari Kang Asep tadi kepake banget buat ngelawan mereka.',
          reaction: 'Baguslah! Besok aku bakal cari tahu siapa pemimpin Rantai Malam sebenarnya.',
        },
        {
          label: 'Jangan gerak sendirian, Nad. Kalau ada apa-apa langsung kabarin gue.',
          reaction: 'Iya, aku janji bakal hati-hati. Makasih ya, Brian.',
        },
      ],
    },
  },
  3: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'WOI SERIUSAN?! Tadi siang Raka Mahendra naik ke atap sekolah kita buat ketemu Brian?!' },
      { sender: 'Bagas', text: 'Ternyata mantan wakilnya Raka yang bikin geng Rantai Malam... situasi makin panas nih.' },
    ],
    dm: {
      senderId: 'raka',
      senderName: 'Raka Mahendra (SMK Taruna Karya)',
      avatar: '/assets/char-raka.png',
      message: 'Kerja sama tadi di pelataran GOR lumayan juga, Brian. Iron Fist gue masih pas kan buat mecahin guard mereka?',
      replies: [
        {
          label: 'Cukup berguna. Selama lo serius mau beresin Bara, kita di pihak yang sama.',
          reaction: 'Heh, tenang aja. Urusan pengkhianat kayak Bara bakal gue selesain sampai tuntas bareng kalian.',
        },
        {
          label: 'Lo sama Reza istirahat dulu. Besok Nadia ada rapat teknis di GOR.',
          reaction: 'Oke. Reza bakal pantau gerak-gerik Dion Belut di sekitar GOR besok.',
        },
      ],
    },
  },
  4: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Bagas', text: 'Gila, oknum panitia GOR ternyata disuap sama bandar taruhan?! Nadia hebat banget bisa motret buktinya!' },
      { sender: 'Dimas', text: 'Besok Jumat babak penyisihan POPDA dimulai! Semangat Brian, Salsa, Fajar!' },
    ],
    dm: {
      senderId: 'nadia',
      senderName: 'Nadia Larasati (Pemred Mading)',
      avatar: '/assets/char-nadia.png',
      message: 'Untung cuma filter pelindung lensaku yang retak tipis, fotonya Pak Gunawan & Dion tetap tajam 100%! Makasih tadi udah nyelamatin aku bareng Salsa.',
      replies: [
        {
          label: 'Tag-Team kalian berdua tadi bikin Hendri Kobra nggak berkutik.',
          reaction: 'Hehe, kan sudah kubilang fokusku nggak bakal goyah! Besok aku standby di pinggir matras GOR!',
        },
        {
          label: 'Simpan baik-baik foto bukti itu buat diserahkan pas final hari Minggu.',
          reaction: 'Sudah kubackup di cloud dan kartu memori cadangan. Tenang saja, Brian!',
        },
      ],
    },
  },
  5: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'SALSA & FAJAR LOLOS KE FINAL POPDA KOTA!! Teriakannya Bang Jek di GOR tadi pecah banget!! 🔥🏆' },
      { sender: 'Bu Ambar', text: 'Selamat untuk tim Pencak Silat SMA Nusantara Jaya! Jaga kondisi untuk pertandingan puncak hari Minggu ya.' },
    ],
    dm: {
      senderId: 'salsa',
      senderName: 'Salsa Kirana Putri (Kapten Silat)',
      avatar: '/assets/char-salsa.png',
      message: 'YESSS!! KITA MASUK FINAL POPDA!! Makasih ya Yan udah beresin penyusup di parkiran GOR tadi. Besok malam jalan ke Pasar Malam Alun-Alun yuk buat refreshing!',
      replies: [
        {
          label: 'Gas! Sekalian nenangin pikiran sebelum final hari Minggu.',
          reaction: 'Mantap! Nadia, Raka, sama Reza juga kabarnya bakal mampir ke alun-alun besok malam!',
        },
        {
          label: 'Oke, tapi tetap waspada. Bara pasti nggak bakal tinggal diam.',
          reaction: 'Siap, Wakil Kapten! Besok kita atur siapa yang dampingin lo jaga lorong GOR hari Minggu!',
        },
      ],
    },
  },
  6: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'BESOK FINAL POPDA KOTA 2024!! Satu sekolah siap merah-putihkan tribun GOR!' },
      { sender: 'Bagas', text: 'Semoga Salsa bawa pulang emas dan semua rencana kotor Rantai Malam terbongkar besok!' },
    ],
    dm: {
      senderId: 'raka',
      senderName: 'Raka Mahendra',
      avatar: '/assets/char-raka.png',
      message: 'Besok Bara Kusuma bakal turun sendiri di lorong belakang GOR. Jangan sampai kalah dari dia, Brian.',
      replies: [
        {
          label: 'Rantai Malam berhenti di lorong GOR besok. Gue pastiin itu.',
          reaction: 'Bagus. Bukti suapnya juga udah siap diserahkan Nadia & Reza ke panitia pusat. Sampai ketemu besok!',
        },
        {
          label: 'Pastiin aja kalian jaga panggung utama dan panitia pusat.',
          reaction: 'Serahin ke kami. Fokus lo cuma satu: tumbangkan Bara Kusuma!',
        },
      ],
    },
  },
};

export const CH2_STORY_NODES = {
  // =========================================================================
  // HARI 1 (SENIN) — UNDANGAN POPDA & TEROR DI STASIUN
  // =========================================================================
  c2_d1_intro_team: {
    id: 'c2_d1_intro_team',
    day: 1,
    dayLabel: 'Chapter 2 • Hari 1 — Senin (April 2024)',
    phaseLabel: 'Pembuka Dinamis (Carry-Over: Gerbang Senja yang Utuh)',
    scene: 'classroom',
    speaker: 'Narator',
    characters: [
      { id: 'brian', position: 'left', expression: 'happy', active: false },
      { id: 'salsa', position: 'right', expression: 'happy', active: false },
    ],
    text: 'Dua bulan berlalu sejak malam Panen Karya P5. Sebagai sahabat seperjuangan yang menjaga Gerbang Senja, Brian (kini Wakil Kapten Silat), Salsa, dan Nadia menyongsong bulan April 2024 dengan semangat baru.',
    next: 'c2_d1_class_1',
  },
  c2_d1_intro_solo: {
    id: 'c2_d1_intro_solo',
    day: 1,
    dayLabel: 'Chapter 2 • Hari 1 — Senin (April 2024)',
    phaseLabel: 'Pembuka Dinamis (Carry-Over: Langkah Sendiri)',
    scene: 'classroom',
    speaker: 'Salsa & Nadia',
    speakerId: 'salsa',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'salsa', position: 'right', expression: 'serious', active: true },
    ],
    text: 'Dua bulan setelah Brian menumbangkan Raka sendirian di Gerbang Senja, Salsa dan Nadia menegaskan: "Di turnamen resmi kota nanti, lo tetap Wakil Kapten kami, Brian. Kali ini kita butuh kerja sama tim!"',
    next: 'c2_d1_class_1',
  },
  c2_d1_class_1: {
    id: 'c2_d1_class_1',
    day: 1,
    dayLabel: 'Chapter 2 • Hari 1 — Senin (April 2024)',
    phaseLabel: 'Pagi Hari • Ruang Kelas 11-A',
    scene: 'classroom',
    speaker: 'Dimas & Bu Ambar',
    speakerId: 'dimas',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'dimas', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Dimas berseru heboh: "Gila, nobar Timnas semalam bikin jantung mau copot! Eh Yan, ekskul silat kita lolos seleksi POPDA Kota 2024 ya? Menyala Wakil Kapten!" Bu Ambar tersenyum: "Betul, Brian, Salsa, dan Fajar akan mewakili SMA Nusantara Jaya mulai Jumat di GOR Kota."',
    next: 'c2_d1_canteen_1',
  },
  c2_d1_canteen_1: {
    id: 'c2_d1_canteen_1',
    day: 1,
    dayLabel: 'Chapter 2 • Hari 1 — Senin (April 2024)',
    phaseLabel: 'Jam Istirahat • Lapangan & Kantin Mang Ujang',
    scene: 'canteen',
    speaker: 'Mang Ujang',
    speakerId: 'ujang',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'ujang', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Di lapangan belakang, Reno resmi menjadi anggota baru ekskul silat bersama Fajar. Saat mampir ke kantin, Mang Ujang berbisik: "Hati-hati kalau lewat stasiun sore ini, A. Ada geng baru namanya Rantai Malam, jaketnya hitam-merah bermotif rantai."',
    next: 'c2_d1_station_1',
  },
  c2_d1_station_1: {
    id: 'c2_d1_station_1',
    day: 1,
    dayLabel: 'Chapter 2 • Hari 1 — Senin (April 2024)',
    phaseLabel: 'After Bell • Gang Dekat Stasiun (Duel Solo)',
    scene: 'station_alley',
    speaker: 'Street Boxer Rantai Malam',
    speakerId: 'brawler',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'brawler', position: 'right', expression: 'tense', active: true },
    ],
    text: 'Di gang dekat stasiun, Brian melihat seorang siswa SMK Taruna Karya dipukuli petarung berjaket rantai merah. Brian langsung menghadang! "Minggir, anak Nusantara Jaya! Wilayah ini sekarang di bawah Rantai Malam!"',
    triggerCombatDay: 1,
  },
  c2_d1_post_combat: {
    id: 'c2_d1_post_combat',
    day: 1,
    dayLabel: 'Chapter 2 • Hari 1 — Senin (April 2024)',
    phaseLabel: 'Pasca-Duel • Gang Dekat Stasiun',
    scene: 'station_alley',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: true },
    ],
    text: 'Street Boxer Rantai Malam mundur melarikan diri. Siswa SMK Taruna Karya itu berterima kasih dengan wajah cemas: "Geng itu bukan Taruna Hitam... mereka anak buah mantan wakil Kak Raka yang memberontak."',
    triggerNightChat: 1,
  },

  // =========================================================================
  // HARI 2 (SELASA) — JEJAK TARUHAN GELAP (UNLOCK LANGKAH BAYANGAN + COMBO PARRY)
  // =========================================================================
  c2_d2_dojo_1: {
    id: 'c2_d2_dojo_1',
    day: 2,
    dayLabel: 'Chapter 2 • Hari 2 — Selasa',
    phaseLabel: 'Dojo Silat • Skill Baru & Latihan Combo Parry!',
    scene: 'dojo',
    speaker: 'Kang Asep (Pelatih Silat)',
    speakerId: 'asep',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'asep', position: 'right', expression: 'normal', active: true },
    ],
    text: '"Lawan di kota main keras dan suka mengunci gerak, Yan! Mulai hari ini kuasai COMBO PARRY (3x Perfect Parry beruntun langsung memicu Instant Counter) dan jurus baru: LANGKAH BAYANGAN!" [★ Skill Aktif Baru Terbuka: Langkah Bayangan]',
    unlockActiveSkill: 'langkah_bayangan',
    next: 'c2_d2_mading_1',
  },
  c2_d2_mading_1: {
    id: 'c2_d2_mading_1',
    day: 2,
    dayLabel: 'Chapter 2 • Hari 2 — Selasa',
    phaseLabel: 'Istirahat • Ruang Mading',
    scene: 'library',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'nadia', position: 'right', expression: 'serious', active: true },
    ],
    text: '(Menunjukkan selebaran taruhan ilegal POPDA) "Lihat ini, Brian. Rantai Malam menjalankan taruhan gelap pertandingan POPDA—dan nama Salsa ditulis sebagai target unggulan! Bandar di balik layar disebut Dion \'Belut\'."',
    next: 'c2_d2_activity',
  },
  c2_d2_activity: {
    id: 'c2_d2_activity',
    day: 2,
    dayLabel: 'Chapter 2 • Hari 2 — Selasa',
    phaseLabel: 'Percabangan Aktivitas Harian • Pilih 1 Jalur',
    scene: 'hallway',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [{ id: 'brian', position: 'left', expression: 'normal', active: true }],
    text: 'Pilih kegiatan persiapan sebelum pulang sore ini:',
    choices: [
      {
        label: 'Jalur A — Investigasi selebaran taruhan bersama Nadia & Citra',
        dailyBuff: { bonusParryWindow: 0.15, label: 'Investigasi POPDA (+15% Parry Window)' },
        next: 'c2_d2_gate_1',
      },
      {
        label: 'Jalur B — Latihan Combo Parry bersama Salsa & Fajar di lapangan',
        dailyBuff: { bonusCounterDmg: 0.15, label: 'Sparring POPDA (+15% Counter DMG)' },
        next: 'c2_d2_gate_1',
      },
      {
        label: 'Jalur C — Gali info pasar gelap di Kantin Mang Ujang bersama Dimas',
        dailyBuff: { bonusHp: 25, bonusCoins: 30, label: 'Bekal Kantin (+25 Max HP & +30 Koin)' },
        next: 'c2_d2_gate_1',
      },
    ],
  },
  c2_d2_gate_1: {
    id: 'c2_d2_gate_1',
    day: 2,
    dayLabel: 'Chapter 2 • Hari 2 — Selasa',
    phaseLabel: 'After Bell • Duel 2-Wave Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Duo Elite Street Boxer',
    speakerId: 'striker',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'striker', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Bos nyuruh kita ngasih peringatan buat tim silat Nusantara Jaya sebelum Jumat! Siap-siap babak belur!" Brian mengaktifkan fokus Langkah Bayangan.',
    triggerCombatDay: 2,
  },
  c2_d2_post_combat: {
    id: 'c2_d2_post_combat',
    day: 2,
    dayLabel: 'Chapter 2 • Hari 2 — Selasa',
    phaseLabel: 'Pasca-Duel • Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Pak Hendra',
    speakerId: 'hendra',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'hendra', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Pak Hendra datang meniup peluit saat kedua petarung Rantai Malam melarikan diri: "Wah, geng baru lagi ya, Yan? Bapak langsung koordinasi sama petugas keamanan GOR Kota!"',
    triggerNightChat: 2,
  },

  // =========================================================================
  // HARI 3 (RABU) — PENGKHIANATAN DI ATAP SEKOLAH (⚡ TAG-TEAM! RAKA)
  // =========================================================================
  c2_d3_roof_1: {
    id: 'c2_d3_roof_1',
    day: 3,
    dayLabel: 'Chapter 2 • Hari 3 — Rabu',
    phaseLabel: 'Siang Hari • Atap SMA Nusantara Jaya',
    scene: 'rooftop_sunset',
    speaker: 'Raka Mahendra',
    speakerId: 'raka',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'raka', position: 'right', expression: 'defeated', active: true },
    ],
    text: '(Muncul di atap sekolah bersama Reza dalam kondisi babak belur) "Mantan wakil gue, Bara Kusuma, nolak kesepakatan damai kita kemarin. Dia narik sisa petarung jalanan buat bikin sindikat Rantai Malam dan ngatur taruhan gelap POPDA."',
    next: 'c2_d3_roof_2',
  },
  c2_d3_roof_2: {
    id: 'c2_d3_roof_2',
    day: 3,
    dayLabel: 'Chapter 2 • Hari 3 — Rabu',
    phaseLabel: 'Siang Hari • Aliansi Tak Terduga',
    scene: 'rooftop_sunset',
    speaker: 'Reza & Raka',
    speakerId: 'reza',
    characters: [
      { id: 'raka', position: 'left', expression: 'serious', active: false },
      { id: 'reza', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Reza menyerahkan peta coretan: "Kemarin malam kita berdua dikeroyok anak buah Bara. Ini lokasi penagih taruhan mereka di dekat pelataran GOR." Raka menyeringai: "Sore ini kita datengin bareng-bareng, Brian."',
    next: 'c2_d3_gate_1',
  },
  c2_d3_gate_1: {
    id: 'c2_d3_gate_1',
    day: 3,
    dayLabel: 'Chapter 2 • Hari 3 — Rabu',
    phaseLabel: 'After Bell • Pelataran Markas Taruhan (⚡ TAG-TEAM! Raka)',
    scene: 'gor_plaza',
    speaker: 'Raka Mahendra',
    speakerId: 'raka',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'raka', position: 'right', expression: 'serious', active: true },
    ],
    text: 'Grappler Rantai Malam menghadang jalan masuk pelataran GOR! Raka mengepalkan tinjunya di samping Brian: "Kalau Gauge penuh, panggil gue—Iron Fist bakal langsung hancurin pertahanan mereka!"',
    triggerCombatDay: 3,
  },
  c2_d3_post_combat: {
    id: 'c2_d3_post_combat',
    day: 3,
    dayLabel: 'Chapter 2 • Hari 3 — Rabu',
    phaseLabel: 'Pasca-Duel • Pelataran GOR',
    scene: 'gor_plaza',
    speaker: 'Raka Mahendra',
    speakerId: 'raka',
    characters: [
      { id: 'brian', position: 'left', expression: 'smirk', active: false },
      { id: 'raka', position: 'right', expression: 'normal', active: true },
    ],
    text: '"Satu pos penagih beres. Sekarang kita cuma perlu bukti siapa orang dalam panitia POPDA yang dibayar Bara."',
    triggerNightChat: 3,
  },

  // =========================================================================
  // HARI 4 (KAMIS) — LENSA RETAK DI KORIDOR (★ MINI BOSS HENDRI "KOBRA")
  // =========================================================================
  c2_d4_start: {
    id: 'c2_d4_start',
    day: 4,
    dayLabel: 'Chapter 2 • Hari 4 — Kamis',
    phaseLabel: 'Sore Hari • Koridor SMA Nusantara Jaya',
    scene: 'hallway',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'nadia', position: 'left', expression: 'worried', active: true },
      { id: 'salsa', position: 'right', expression: 'serious', active: false },
    ],
    text: 'Saat meliput rapat teknis POPDA di GOR, Nadia memotret oknum panitia Pak Gunawan menerima amplop dari bandar Dion "Belut". Di koridor sekolah, penagih Rantai Malam mencegat Nadia hingga lensa pelindung kameranya retak tipis—tepat sebelum Brian dan Salsa datang!',
    next: 'c2_d4_hendri_1',
  },
  c2_d4_hendri_1: {
    id: 'c2_d4_hendri_1',
    day: 4,
    dayLabel: 'Chapter 2 • Hari 4 — Kamis',
    phaseLabel: 'After Bell • ★ Mini Boss Hendri "Kobra" (Enemy Counter-Parry!)',
    scene: 'sunset_gate',
    speaker: 'Hendri "Kobra" (Kapten Grappler)',
    speakerId: 'hendri',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'hendri', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Serahin kartu memori kamera itu atau kalian semua nggak bakal ikut POPDA besok!" Nadia menegakkan kameranya: "Fokusku nggak bakal goyah cuma gara-gara retak sedikit! Shutter Flash!" Salsa menyahut: "Giliranku, Brian! Twin Jurus!" [Hati-hati: Hendri bisa Counter-Parry jika kamu spam serangan!]',
    triggerCombatDay: 4,
  },
  c2_d4_post_combat: {
    id: 'c2_d4_post_combat',
    day: 4,
    dayLabel: 'Chapter 2 • Hari 4 — Kamis',
    phaseLabel: 'Pasca-Duel • Bukti Aman',
    scene: 'sunset_gate',
    speaker: 'Nadia & Salsa',
    speakerId: 'nadia',
    characters: [
      { id: 'nadia', position: 'left', expression: 'happy', active: true },
      { id: 'salsa', position: 'right', expression: 'happy', active: false },
    ],
    text: 'Hendri "Kobra" tersungkur dan kabur. Foto bukti suap Pak Gunawan & Dion berhasil diamankan! Besok hari pertama POPDA Kota di GOR dimulai.',
    triggerNightChat: 4,
  },

  // =========================================================================
  // HARI 5 (JUMAT) — BABAK PENYISIHAN & SABOTASE
  // =========================================================================
  c2_d5_gor_1: {
    id: 'c2_d5_gor_1',
    day: 5,
    dayLabel: 'Chapter 2 • Hari 5 — Jumat (POPDA Hari 1)',
    phaseLabel: 'Siang Hari • GOR Kota (Babak Penyisihan)',
    scene: 'gor_arena',
    speaker: 'Bang Jek (MC Arena POPDA)',
    speakerId: 'bangjek',
    characters: [
      { id: 'salsa', position: 'left', expression: 'happy', active: false },
      { id: 'bangjek', position: 'right', expression: 'normal', active: true },
    ],
    text: '"LUAR BIASA!! Pukulan telak dari kontingen SMA Nusantara Jaya menggetarkan GOR Kota hari ini! Salsa Kirana Putri dan Fajar melaju mulus ke babak berikutnya!"',
    next: 'c2_d5_clarissa',
  },
  c2_d5_clarissa: {
    id: 'c2_d5_clarissa',
    day: 5,
    dayLabel: 'Chapter 2 • Hari 5 — Jumat (POPDA Hari 1)',
    phaseLabel: 'Siang Hari • Pinggir Matras GOR Kota',
    scene: 'gor_arena',
    speaker: 'Clarissa Putri (SMA Harapan Bangsa)',
    speakerId: 'clarissa',
    characters: [
      { id: 'salsa', position: 'left', expression: 'normal', active: false },
      { id: 'clarissa', position: 'right', expression: 'normal', active: true },
    ],
    text: '(Menghampiri Salsa & Brian di pinggir matras) "Kalian main bagus, Sal. Tapi hati-hati sama oknum panitia di meja skor—aku lihat ada yang nggak beres." Tak lama, Reza memberi sinyal ada penyusup di parkiran atlet!',
    next: 'c2_d5_vero_1',
  },
  c2_d5_vero_1: {
    id: 'c2_d5_vero_1',
    day: 5,
    dayLabel: 'Chapter 2 • Hari 5 — Jumat (POPDA Hari 1)',
    phaseLabel: 'After Bell • Parkiran GOR Kota (Duel Solo)',
    scene: 'gor_parking',
    speaker: 'Vero (Atlet Bayaran Rantai Malam)',
    speakerId: 'vero',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'vero', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Bara bayar mahal supaya kontingen Nusantara Jaya gagal tanding besok. Coba tahan kecepatan gue!" Brian bersiap membalas dengan Combo Parry dan Langkah Bayangan.',
    triggerCombatDay: 5,
  },
  c2_d5_post_combat: {
    id: 'c2_d5_post_combat',
    day: 5,
    dayLabel: 'Chapter 2 • Hari 5 — Jumat (POPDA Hari 1)',
    phaseLabel: 'Pasca-Duel • Parkiran GOR Aman',
    scene: 'gor_parking',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [{ id: 'brian', position: 'left', expression: 'smirk', active: true }],
    text: 'Vero tumbang di parkiran GOR. Kontingen SMA Nusantara Jaya resmi melaju ke Final POPDA Kota hari Minggu!',
    triggerNightChat: 5,
  },

  // =========================================================================
  // HARI 6 (SABTU) — PASAR MALAM ALUN-ALUN KOTA (CAMEO FAHRI & DIVA + PILIHAN KUNCI)
  // =========================================================================
  c2_d6_cameo: {
    id: 'c2_d6_cameo',
    day: 6,
    dayLabel: 'Chapter 2 • Hari 6 — Sabtu Malam',
    phaseLabel: '★ Cameo Spesial • Pasar Malam Alun-Alun Kota',
    scene: 'pasar_malam',
    speaker: 'Fahri Akbar Indratama & Diva Rahma Novitasari',
    speakerId: 'fahri',
    characters: [
      { id: 'fahri', position: 'left', expression: 'normal', active: true },
      { id: 'diva', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Di dekat bianglala pasar malam, Fahri menyapa hangat: "Eh, Brian! Tim silat Nusantara Jaya masuk final POPDA besok ya? Mantap, lanjutin terus!" Diva tersenyum manis: "Semangat buat besok ya, Brian, Salsa, Nadia! Jaga kesehatan—kami berdua dukung kalian dari tribun!"',
    next: 'c2_d6_key_choice',
  },
  c2_d6_key_choice: {
    id: 'c2_d6_key_choice',
    day: 6,
    dayLabel: 'Chapter 2 • Hari 6 — Sabtu Malam',
    phaseLabel: 'Pilihan Kunci Chapter 2 • Tentukan Rekan ⚡ TAG-TEAM! Final Besok',
    scene: 'cg_nadia_bonding',
    speaker: 'Narator',
    characters: [],
    text: 'Di bawah gemerlap lampu pasar malam, Brian menentukan siapa yang akan mendampinginya menghadapi Bara Kusuma di lorong GOR besok—pilihan ini langsung menentukan rekan Tag-Team dan Ending Chapter 2:',
    choices: [
      {
        label: 'Dampingi Raka & Reza — Rencana Aliansi Langit Kota (+30 Max HP & Tag-Team Raka)',
        setFlag: { ch2PartnerChoice: 'raka' },
        dailyBuff: { bonusHp: 30, label: 'Aliansi Raka & Reza (+30 Max HP)' },
        next: 'c2_d6_gate_1',
      },
      {
        label: 'Dampingi Nadia — Bongkar Skandal Lensa di Balik Layar (+20% Parry Window & Tag-Team Nadia)',
        setFlag: { ch2PartnerChoice: 'nadia' },
        dailyBuff: { bonusParryWindow: 0.2, label: 'Analisis Nadia (+20% Parry Window)' },
        next: 'c2_d6_gate_1',
      },
      {
        label: 'Dampingi Salsa — Tekad Medali untuk Berdua (+25% Counter DMG & Tag-Team Salsa)',
        setFlag: { ch2PartnerChoice: 'salsa' },
        dailyBuff: { bonusCounterDmg: 0.25, label: 'Semangat Salsa (+25% Counter DMG)' },
        next: 'c2_d6_gate_1',
      },
    ],
  },
  c2_d6_gate_1: {
    id: 'c2_d6_gate_1',
    day: 6,
    dayLabel: 'Chapter 2 • Hari 6 — Sabtu Malam',
    phaseLabel: 'After Bell Malam • Jalan Pulang Pasar Malam (2-Wave)',
    scene: 'sunset_gate',
    speaker: 'Duo Elite Corrupt Fighter',
    speakerId: 'bruiser',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'bruiser', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Jangan harap kalian sampai ke GOR besok pagi!" Dua petarung bayaran Rantai Malam menghadang di jalan pulang alun-alun.',
    triggerCombatDay: 6,
  },
  c2_d6_post_combat: {
    id: 'c2_d6_post_combat',
    day: 6,
    dayLabel: 'Chapter 2 • Hari 6 — Sabtu Malam',
    phaseLabel: 'Pasca-Duel • Menuju Final POPDA',
    scene: 'sunset_gate',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [{ id: 'brian', position: 'left', expression: 'serious', active: true }],
    text: 'Jalan pulang kembali aman. Besok adalah hari penentuan di Final POPDA Kota melawan Bara Kusuma!',
    triggerNightChat: 6,
  },

  // =========================================================================
  // HARI 7 (MINGGU) — FINAL GELANGGANG & BAYANGAN GERHANA (FINAL BOSS BARA KUSUMA)
  // =========================================================================
  c2_d7_start: {
    id: 'c2_d7_start',
    day: 7,
    dayLabel: 'Chapter 2 • Hari 7 — Minggu (Final POPDA Kota)',
    phaseLabel: 'Siang Hari • Lorong Belakang GOR Kota',
    scene: 'gor_corridor',
    speaker: 'Bara Kusuma (Ketua Rantai Malam)',
    speakerId: 'bara',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'bara', position: 'right', expression: 'serious', active: true },
    ],
    text: 'Sementara Salsa bertanding di matras final dan bukti suap Pak Gunawan diserahkan ke panitia pusat, Bara Kusuma menghadang Brian: "Langkah lo berhenti di sini, anak Nusantara Jaya! Kalau kapten lo menang, bandar gue rugi besar!"',
    next: 'c2_d7_brian',
  },
  c2_d7_brian: {
    id: 'c2_d7_brian',
    day: 7,
    dayLabel: 'Chapter 2 • Hari 7 — Minggu (Final POPDA Kota)',
    phaseLabel: 'FINAL BOSS CH.2 • 3 Fase • Enemy Counter-Parry',
    scene: 'gor_corridor',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: true },
      { id: 'bara', position: 'right', expression: 'serious', active: false },
    ],
    text: '"Rantai Malam udah tamat, Bara. Bukti suap panitia lo udah terbongkar. Maju!"',
    triggerCombatDay: 7,
  },
  c2_d7_post_duel_bara: {
    id: 'c2_d7_post_duel_bara',
    day: 7,
    dayLabel: 'Chapter 2 • Hari 7 — Minggu (Final POPDA Kota)',
    phaseLabel: 'Pasca-Duel • Bayangan Aliansi Gerhana',
    scene: 'gor_corridor',
    speaker: 'Bara Kusuma',
    speakerId: 'bara',
    characters: [
      { id: 'brian', position: 'left', expression: 'injured', active: false },
      { id: 'bara', position: 'right', expression: 'tense', active: true },
    ],
    text: '(Tumbang berlutut sambil menyeringai dingin) "Heh... boleh juga lo... Tapi jangan gede kepala dulu, bocah. Rantai Malam cuma ujung tombak... Begitu aliansi GERHANA turun tangan bulan depan, SMA Nusantara Jaya sama SMK Taruna Karya bakal rata sama tanah..."',
    triggerEndingWin: true,
  },
};

export const CH2_DAY_START_NODE = {
  1: 'c2_d1_intro_team',
  2: 'c2_d2_dojo_1',
  3: 'c2_d3_roof_1',
  4: 'c2_d4_start',
  5: 'c2_d5_gor_1',
  6: 'c2_d6_cameo',
  7: 'c2_d7_start',
};

export const CH2_ENDINGS = {
  aliansi_langit_kota: {
    id: 'aliansi_langit_kota',
    chapter: 2,
    tag: '★ True Ending Chapter 2 • Canon',
    isCanon: true,
    title: 'Aliansi Langit Kota',
    cgImage: '/assets/bg-gor-balcony-night.jpg',
    description:
      'Salsa Kirana Putri meraih Medali Emas POPDA Kota 2024, sementara skandal suap Pak Gunawan & Dion "Belut" terbongkar tuntas. Di balkon GOR Kota, Brian, Nadia, Salsa, dan Raka berdiri berdampingan menatap ancaman aliansi Gerhana menuju Chapter 3: Bel Terakhir.',
    hint: 'Dampingi Raka & Reza di Pasar Malam Hari ke-6 dan menangkan duel melawan Bara Kusuma.',
  },
  lensa_balik_layar: {
    id: 'lensa_balik_layar',
    chapter: 2,
    tag: 'Alternate Ending Ch. 2 • Jalur Nadia',
    title: 'Lensa di Balik Layar',
    cgImage: '/assets/cg-nadia-bonding.jpg',
    description:
      'Shutter Flash Nadia membantu Brian menumbangkan Bara Kusuma di lorong GOR. Liputan investigasi eksklusif Nadia tentang terbongkarnya mafia taruhan POPDA viral di media pelajar kota dan mengangkat nama SMA Nusantara Jaya.',
    hint: 'Dampingi Nadia di Pasar Malam Hari ke-6 dan menangkan duel melawan Bara Kusuma.',
  },
  medali_berdua: {
    id: 'medali_berdua',
    chapter: 2,
    tag: 'Alternate Ending Ch. 2 • Jalur Salsa',
    title: 'Medali untuk Berdua',
    cgImage: '/assets/bg-gor-arena.jpg',
    description:
      'Duet Twin Jurus menumbangkan Bara Kusuma tepat sebelum bel penutup POPDA berbunyi. Salsa mengalungkan medali emas POPDA di depan seluruh kontingen sambil merayakan kemenangan besar bersama Brian.',
    hint: 'Dampingi Salsa di Pasar Malam Hari ke-6 dan menangkan duel melawan Bara Kusuma.',
  },
  diskualifikasi_bad: {
    id: 'diskualifikasi_bad',
    chapter: 2,
    tag: 'Bad Ending Ch. 2',
    title: 'Diskualifikasi',
    cgImage: '/assets/bg-gor-corridor.jpg',
    description:
      'Kombo Rantai Pukul 4-Hit milik Bara Kusuma melumpuhkan pertahanan Brian di lorong belakang GOR, memicu kekacauan hingga tim terkena sanksi diskualifikasi. Latih kembali Combo Parry dan coba lagi!',
    hint: 'Kalah melawan Bara Kusuma pada duel puncak Chapter 2 Hari ke-7.',
  },
};

export function evaluateCh2Ending(storyFlags, wonFinal) {
  if (!wonFinal) return CH2_ENDINGS.diskualifikasi_bad;
  if (storyFlags?.ch2PartnerChoice === 'nadia') return CH2_ENDINGS.lensa_balik_layar;
  if (storyFlags?.ch2PartnerChoice === 'salsa') return CH2_ENDINGS.medali_berdua;
  return CH2_ENDINGS.aliansi_langit_kota;
}

