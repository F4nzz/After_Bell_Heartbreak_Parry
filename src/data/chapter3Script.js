/**
 * Naskah Cerita & Dialog Resmi — Chapter 3: Bel Terakhir — Janji Nusantara (Trilogi 2024)
 * - Latar Waktu: Minggu Kedua Juni 2024 (Ujian SAT / Kenaikan Kelas & Kelulusan Kelas 12)
 * - Antagonis Utama: Damar Wijaya — Pendiri Aliansi Gerhana (Senior Kang Asep, Alumni SMA Nusantara Jaya 2019)
 * - Mekanik Puncak: Skill Aktif Tangkisan Nusantara (Parry Overdrive), Sub-Boss 3-Wave Trio Elit Gerhana,
 *   Event ⚡ TAG-TEAM! Raka & Salsa (Hari 4), Event ⚡ TRIPLE TAG-TEAM! (Nadia -> Salsa -> Raka) & Final Clash QTE (Hari 7).
 * - 5 Ending Final + Layar Special Dedication & Muse: Diva Rahma Novitasari oleh Fahri Akbar Indratama (F4nzz).
 */

export const CH3_DAY_TITLES = {
  1: 'Senin: Bayangan di Pekan Terakhir',
  2: 'Selasa: Gencatan Senjata & Rahasia Masa Lalu',
  3: 'Rabu: Jejak Sang Mentor di Arsip Lama',
  4: 'Kamis: Serangan ke Taruna Karya',
  5: 'Jumat: Aliansi Nusantara–Taruna',
  6: 'Sabtu: Malam Sebelum Bel Terakhir',
  7: 'Minggu: Bel Terakhir — Janji Nusantara',
};

export const CH3_COMBAT_ENCOUNTERS = {
  1: {
    enemyName: 'Vanguard Gerhana',
    enemyStyle: 'striker',
    difficulty: 2,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo • Gerbang Depan Sekolah',
  },
  2: {
    enemyName: 'Duo Vanguard Gerhana',
    enemyStyle: 'striker',
    difficulty: 3,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo (2-Wave) • Skill Puncak: Tangkisan Nusantara',
  },
  3: {
    enemyName: 'Renoir "Bayang" — Komandan Gerhana',
    enemyStyle: 'miniboss',
    difficulty: 3,
    tagTeamMode: 'none',
    hasCounterParry: true,
    supportNote: 'Duel Solo • Enemy Counter-Parry (Koridor Lantai 2)',
  },
  4: {
    enemyName: 'Arga — Panglima Lapangan Gerhana',
    enemyStyle: 'miniboss',
    difficulty: 3,
    tagTeamMode: 'raka_salsa',
    hasCounterParry: true,
    supportNote: '★ Mini Boss (2 Fase) • ⚡ TAG-TEAM! Raka & Salsa',
  },
  5: {
    enemyName: 'Pengawal Inti Gerhana',
    enemyStyle: 'bruiser',
    difficulty: 3,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo (2-Wave) • Jalan Layang Distrik',
  },
  6: {
    enemyName: 'Trio Elit Gerhana (Kael, Bima, Zaki)',
    enemyStyle: 'bruiser',
    difficulty: 3,
    tagTeamMode: 'none',
    isTrioSubBoss: true,
    supportNote: '★ Sub-Boss 3-Wave (Kael → Bima → Zaki) • Duel Solo',
  },
  7: {
    enemyName: 'Damar Wijaya — Pendiri Aliansi Gerhana',
    enemyStyle: 'boss',
    difficulty: 3,
    tagTeamMode: 'triple',
    hasCounterParry: true,
    hasFinalClash: true,
    supportNote: 'FINAL BOSS TRILOGI (3 Fase) • ⚡ TRIPLE TAG-TEAM! & Final Clash QTE',
  },
};

export const CH3_NIGHT_CHATS = {
  1: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'Gila, video editan hoaks itu hampir bikin anak-anak kepancing emosi! Untung Pak Suryo & Bu Ratna cepat klarifikasi.' },
      { sender: 'Bagas', text: 'Fokus ujian SAT dulu besok, tapi pulang sekolah jangan jalan sendirian ya!' },
    ],
    dm: {
      senderId: 'nadia',
      senderName: 'Nadia Larasati (Pemred Mading)',
      avatar: '/assets/char-nadia.png',
      message: 'Logo gerhana matahari di selebaran itu sama persis dengan kode jaringan yang disebut Bara kemarin. Besok Raka & Reza minta ketemu di jembatan perbatasan.',
      replies: [
        {
          label: 'Gue ikut ke jembatan besok. Kita harus tahu siapa di balik Gerhana.',
          reaction: 'Oke, aku juga bakal ajak Citra bantu dokumentasi. Jaga diri malam ini ya, Brian.',
        },
        {
          label: 'Yang penting ujian SAT besok aman dulu, baru kita beresin mereka.',
          reaction: 'Setuju! Istirahat yang cukup ya, Wakil Kapten.',
        },
      ],
    },
  },
  2: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'Weh, denger-denger Kang Asep baru aja ngajarin jurus pamungkas Tangkisan Nusantara ke Brian?!' },
      { sender: 'Bagas', text: 'Besok Nadia mau cek arsip lama bareng Sekretaris OSIS SMK Taruna Karya.' },
    ],
    dm: {
      senderId: 'raka',
      senderName: 'Raka Mahendra (Kelas 12 SMK Taruna Karya)',
      avatar: '/assets/char-raka.png',
      message: 'Gue jujur lega akhirnya cerita soal Damar Wijaya ke kalian. Tinggal beberapa hari lagi kelulusan gue—gue nggak mau sekolah kita hancur karena dendam lama dia.',
      replies: [
        {
          label: 'Tangkisan Nusantara udah di tangan gue. Kita bakal hentikan Damar bareng-bareng.',
          reaction: 'Mantap, Brian. Besok Siska dari OSIS sekolah gue bakal bantu Nadia buka arsip 2019.',
        },
        {
          label: 'Lo bakal lulus dengan kepala tegak, Rak. Itu janji kita.',
          reaction: 'Makasih, Bro. Gue pegang omongan lo.',
        },
      ],
    },
  },
  3: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Bagas', text: 'Arsip 2019 sudah dirilis Nadia & Siska ke jaringan OSIS kota! Video hoaks Gerhana langsung terbongkar!' },
      { sender: 'Dimas', text: 'Keren banget! Tapi hati-hati, kabarnya Gerhana marah besar dan mau ngepung SMK Taruna Karya besok!' },
    ],
    dm: {
      senderId: 'salsa',
      senderName: 'Salsa Kirana Putri (Kapten Silat)',
      avatar: '/assets/char-salsa.png',
      message: 'Yan, Reza barusan nelepon—anak buah Gerhana dipimpin Arga mau ngepung lapangan Taruna Karya besok sore! Kita nggak boleh biarin Raka sendirian!',
      replies: [
        {
          label: 'Besok kita turun ke Taruna Karya bantu Raka & Reza!',
          reaction: 'Gaspol! Udah lama nggak lihat reaksi musuh kena gabungan Twin Jurus & Iron Fist!',
        },
        {
          label: 'Siapkan fisik lo, Sal. Arga pasti jauh lebih keras dari Renoir.',
          reaction: 'Tenang aja! Kapten Silat Nusantara Jaya selalu siap 100%!',
        },
      ],
    },
  },
  4: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'EPIC!! Nusantara Jaya & Taruna Karya bersatu ngalahin Arga di lapangan Taruna Karya!!' },
      { sender: 'Bagas', text: 'Kevin Wijaya dari SMK Bhakti Utama juga kabarnya mulai sadar kalau video kemarin cuma adu domba!' },
    ],
    dm: {
      senderId: 'raka',
      senderName: 'Raka Mahendra',
      avatar: '/assets/char-raka.png',
      message: 'Makasih udah datang ke lapangan sekolah gue hari ini, Brian, Salsa. Tag-Team kita tadi beneran bikin Arga minggat.',
      replies: [
        {
          label: 'Kita aliansi, bukan musuh lagi. Besok kita kunci perdamaian distrik.',
          reaction: 'Heh, nggak nyangka dulu kita duel di Gerbang Senja, sekarang malah saling jaga punggung.',
        },
        {
          label: 'Satu langkah lagi menuju akhir pekan. Jangan lengah, Rak.',
          reaction: 'Siap! Damar pasti bakal turun sendiri hari Minggu nanti.',
        },
      ],
    },
  },
  5: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Bu Ambar', text: 'Alhamdulillah, kabar baik dari Pak Suryo & Bu Ratna—aliansi pelajar distrik sepakat menolak tawuran!' },
      { sender: 'Dimas', text: 'Besok hari terakhir SAT! Habis itu kita siap menghadapi malam sebelum bel terakhir!' },
    ],
    dm: {
      senderId: 'nadia',
      senderName: 'Nadia Larasati (Pemred Mading)',
      avatar: '/assets/char-nadia.png',
      message: 'Bu Ratna tadi memuji kamu di ruang guru lho, Brian—katanya kamu justru jadi alasan konflik antar-sekolah mereda. Besok jangan lupa lihat papan mading perpisahan semester ya!',
      replies: [
        {
          label: 'Wah, akhirnya janji gue ke Ibu nggak masuk ruang BK terpenuhi juga.',
          reaction: 'Haha, benar juga! Besok sore habis Trio Gerhana beres, kita ketemu di atap sekolah ya.',
        },
        {
          label: 'Makasih selalu ada di barisan depan lewat tulisan & lensamu, Nad.',
          reaction: 'H-heh... sama-sama, Brian. Sampai ketemu besok!',
        },
      ],
    },
  },
  6: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'Trio Elit Gerhana disapu bersih sendirian?! Besok tinggal Damar Wijaya!' },
      { sender: 'Bagas', text: 'Besok hari penentuan terakhir sebelum kelulusan kelas 12. Doa seluruh sekolah buat Brian, Nadia, Salsa, Raka, & Kang Asep!' },
    ],
    dm: {
      senderId: 'salsa',
      senderName: 'Salsa Kirana Putri (Kapten Silat)',
      avatar: '/assets/char-salsa.png',
      message: 'Besok bel terakhir bakal berbunyi di lapangan perbatasan. Apa pun yang terjadi besok, makasih udah jadi partner terbaik selama setengah tahun ini, Brian.',
      replies: [
        {
          label: 'Ayo kita akhiri semuanya dengan indah besok, Sal.',
          reaction: 'Gas!! Nadia, Raka, dan gue bakal berdiri di belakang lo besok—TRIPLE TAG-TEAM siap!',
        },
        {
          label: 'Kita jaga Janji Nusantara sampai titik terakhir!',
          reaction: 'JANJI NUSANTARA! Tidur yang nyenyak, Brian!',
        },
      ],
    },
  },
};

export const CH3_STORY_NODES = {
  // =========================================================================
  // HARI 1 (SENIN) — BAYANGAN DI PEKAN TERAKHIR
  // =========================================================================
  c3_d1_start: {
    id: 'c3_d1_start',
    day: 1,
    dayLabel: 'Chapter 3 • Hari 1 — Senin (Juni 2024)',
    phaseLabel: 'Pagi Hari • Ruang Kelas 11-A (Pekan Ujian SAT)',
    scene: 'classroom',
    speaker: 'Bu Ambar & Pak Suryo',
    speakerId: 'suryo',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'suryo', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Minggu kedua Juni 2024 dimulai dengan Sumatif Akhir Tahun (SAT). Bu Ambar membagikan kartu ujian, sementara Pak Suryo (Kepala Sekolah) dan Bu Ratna (Guru BK) menenangkan siswa agar tidak terpancing isu provokasi luar dan langsung pulang selepas bel.',
    next: 'c3_d1_hoax',
  },
  c3_d1_hoax: {
    id: 'c3_d1_hoax',
    day: 1,
    dayLabel: 'Chapter 3 • Hari 1 — Senin (Juni 2024)',
    phaseLabel: 'Istirahat • Lorong Sekolah',
    scene: 'hallway',
    speaker: 'Dimas & Nadia',
    speakerId: 'nadia',
    characters: [
      { id: 'dimas', position: 'left', expression: 'normal', active: false },
      { id: 'nadia', position: 'right', expression: 'serious', active: true },
    ],
    text: 'Dimas menunjukkan ponselnya: "Yan, lihat broadcast pelajar kota! Ada video editan yang nuduh anak Nusantara Jaya ngehadang anak SMK kemarin malam!" Nadia menambahkan: "Di gerbang depan juga ditempel selebaran hitam berlogo GERHANA. Mereka mau bikin dua sekolah bentrok sebelum kelulusan!"',
    next: 'c3_d1_gate',
  },
  c3_d1_gate: {
    id: 'c3_d1_gate',
    day: 1,
    dayLabel: 'Chapter 3 • Hari 1 — Senin (Juni 2024)',
    phaseLabel: 'After Bell • Gerbang Depan Sekolah (Duel Solo)',
    scene: 'sunset_gate',
    speaker: 'Vanguard Gerhana',
    speakerId: 'striker',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'striker', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Salam dari Gerhana. Sekolah kalian nggak bakal lewat pekan ujian dengan tenang!" Brian melangkah maju menjaga gerbang depan.',
    triggerCombatDay: 1,
  },
  c3_d1_post_combat: {
    id: 'c3_d1_post_combat',
    day: 1,
    dayLabel: 'Chapter 3 • Hari 1 — Senin (Juni 2024)',
    phaseLabel: 'Pasca-Duel • Gerbang Depan',
    scene: 'sunset_gate',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [{ id: 'brian', position: 'left', expression: 'serious', active: true }],
    text: 'Vanguard Gerhana mundur cepat ke balik tikungan. Gerakan mereka jauh lebih terlatih—bukan sekadar geng jalanan biasa.',
    triggerNightChat: 1,
  },

  // =========================================================================
  // HARI 2 (SELASA) — GENCATAN SENJATA & RAHASIA MASA LALU (UNLOCK TANGKISAN NUSANTARA)
  // =========================================================================
  c3_d2_bridge: {
    id: 'c3_d2_bridge',
    day: 2,
    dayLabel: 'Chapter 3 • Hari 2 — Selasa',
    phaseLabel: 'Siang Hari • Jembatan Perbatasan',
    scene: 'border_bridge',
    speaker: 'Raka Mahendra & Kevin Wijaya',
    speakerId: 'raka',
    characters: [
      { id: 'raka', position: 'left', expression: 'serious', active: true },
      { id: 'kevin', position: 'right', expression: 'normal', active: false },
    ],
    text: 'Di jembatan perbatasan, Raka mengungkap rahasia besar: "Damar Wijaya—alumni Nusantara Jaya senior Kang Asep—dulu ngelatih gue bikin Taruna Hitam. Namanya dihapus permanen dari perguruan 5 tahun lalu, dan sekarang dia mau ngadu domba sekolah kita!" Kevin Wijaya (SMK Bhakti Utama) yang sempat terhasut mulai meragukan video hoaks tersebut.',
    next: 'c3_d2_dojo',
  },
  c3_d2_dojo: {
    id: 'c3_d2_dojo',
    day: 2,
    dayLabel: 'Chapter 3 • Hari 2 — Selasa',
    phaseLabel: 'Dojo Silat • Skill Aktif Puncak Terbuka!',
    scene: 'dojo',
    speaker: 'Kang Asep (Pelatih Silat)',
    speakerId: 'asep',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'asep', position: 'right', expression: 'normal', active: true },
    ],
    text: '"Damar dulu murid paling berbakat, tapi ia melukai lawan dengan teknik terlarang. Untuk menandingi ilmunya, gue wariskan jurus puncak perguruan kita: TANGKISAN NUSANTARA (Parry Overdrive)!" [★ Skill Aktif Puncak Terbuka: Tangkisan Nusantara]',
    unlockActiveSkill: 'tangkisan_nusantara',
    next: 'c3_d2_gate',
  },
  c3_d2_gate: {
    id: 'c3_d2_gate',
    day: 2,
    dayLabel: 'Chapter 3 • Hari 2 — Selasa',
    phaseLabel: 'After Bell • Duo Vanguard Gerhana (2-Wave)',
    scene: 'border_bridge',
    speaker: 'Duo Vanguard Gerhana',
    speakerId: 'striker',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'striker', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Jangan kira gencatan senjata kalian bisa menghentikan Kak Damar!" Brian mengaktifkan aura merah-emas Tangkisan Nusantara.',
    triggerCombatDay: 2,
  },
  c3_d2_post_combat: {
    id: 'c3_d2_post_combat',
    day: 2,
    dayLabel: 'Chapter 3 • Hari 2 — Selasa',
    phaseLabel: 'Pasca-Duel • Jembatan Perbatasan',
    scene: 'border_bridge',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [{ id: 'brian', position: 'left', expression: 'smirk', active: true }],
    text: 'Duo Vanguard tumbang dihantam balasan beruntun Tangkisan Nusantara. Besok Nadia akan membongkar arsip lama tahun 2019.',
    triggerNightChat: 2,
  },

  // =========================================================================
  // HARI 3 (RABU) — JEJAK SANG MENTOR DI ARSIP LAMA
  // =========================================================================
  c3_d3_archive: {
    id: 'c3_d3_archive',
    day: 3,
    dayLabel: 'Chapter 3 • Hari 3 — Rabu',
    phaseLabel: 'Siang Hari • Ruang Arsip & Mading',
    scene: 'archive_room',
    speaker: 'Siska Amelia & Nadia Larasati',
    speakerId: 'siska',
    characters: [
      { id: 'nadia', position: 'left', expression: 'camera', active: false },
      { id: 'siska', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Siska Amelia (Sekretaris OSIS SMK Taruna Karya) menyerahkan map arsip 2019: "Ini catatan resmi diskualifikasi permanen Damar Wijaya lima tahun lalu." Nadia: "Begitu bukti ini kita rilis ke media pelajar kota, kebohongan provokasi Gerhana langsung runtuh!"',
    next: 'c3_d3_renoir',
  },
  c3_d3_renoir: {
    id: 'c3_d3_renoir',
    day: 3,
    dayLabel: 'Chapter 3 • Hari 3 — Rabu',
    phaseLabel: 'After Bell • Koridor Lantai Dua (Enemy Counter-Parry!)',
    scene: 'hallway',
    speaker: 'Renoir "Bayang" (Komandan Gerhana)',
    speakerId: 'renoir',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'renoir', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Arsip itu nggak boleh keluar dari gedung ini." Renoir "Bayang" melangkah keluar dari bayangan koridor dengan kuda-kuda Counter-Parry yang sunyi dan mematikan!',
    triggerCombatDay: 3,
  },
  c3_d3_post_combat: {
    id: 'c3_d3_post_combat',
    day: 3,
    dayLabel: 'Chapter 3 • Hari 3 — Rabu',
    phaseLabel: 'Pasca-Duel • Bukti Arsip Terpublikasi',
    scene: 'hallway',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'nadia', position: 'right', expression: 'happy', active: true },
    ],
    text: 'Renoir mundur, dan artikel investigasi Nadia & Siska resmi tayang ke seluruh jaringan OSIS kota!',
    triggerNightChat: 3,
  },

  // =========================================================================
  // HARI 4 (KAMIS) — SERANGAN KE TARUNA KARYA (⚡ TAG-TEAM! RAKA & SALSA)
  // =========================================================================
  c3_d4_siege: {
    id: 'c3_d4_siege',
    day: 4,
    dayLabel: 'Chapter 3 • Hari 4 — Kamis',
    phaseLabel: 'Sore Hari • Lapangan SMK Taruna Karya',
    scene: 'taruna_yard',
    speaker: 'Arga & Raka Mahendra',
    speakerId: 'arga',
    characters: [
      { id: 'raka', position: 'left', expression: 'serious', active: false },
      { id: 'arga', position: 'right', expression: 'tense', active: true },
    ],
    text: 'Pasukan Gerhana dipimpin Arga mengepung SMK Taruna Karya! Arga: "Kak Damar sudah memberimu kesempatan memimpin distrik, Raka!" Raka: "Gue lebih milih lulus dengan kepala tegak daripada jadi suruhan Damar selamanya!"',
    next: 'c3_d4_arrive',
  },
  c3_d4_arrive: {
    id: 'c3_d4_arrive',
    day: 4,
    dayLabel: 'Chapter 3 • Hari 4 — Kamis',
    phaseLabel: 'After Bell • ★ Mini Boss Arga (⚡ TAG-TEAM! Raka & Salsa)',
    scene: 'taruna_yard',
    speaker: 'Brian & Salsa',
    speakerId: 'salsa',
    characters: [
      { id: 'brian', position: 'left', expression: 'smirk', active: false },
      { id: 'salsa', position: 'right', expression: 'serious', active: true },
    ],
    text: 'Brian dan Salsa melompat masuk ke sisi Raka dan Reza! Brian: "Telat dikit nggak masalah kan, Rak?" Salsa: "Ayo beresin ini bareng-bareng!" [⚡ TAG-TEAM! Raka & Salsa Aktif!]',
    triggerCombatDay: 4,
  },
  c3_d4_post_combat: {
    id: 'c3_d4_post_combat',
    day: 4,
    dayLabel: 'Chapter 3 • Hari 4 — Kamis',
    phaseLabel: 'Pasca-Duel • Pengepungan Patah',
    scene: 'taruna_yard',
    speaker: 'Raka Mahendra',
    speakerId: 'raka',
    characters: [
      { id: 'salsa', position: 'left', expression: 'happy', active: false },
      { id: 'raka', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Arga dan pasukan Gerhana mundur dari Taruna Karya. Sorak sorai siswa SMK Taruna Karya menyambut aliansi baru dua sekolah!',
    triggerNightChat: 4,
  },

  // =========================================================================
  // HARI 5 (JUMAT) — ALIANSI NUSANTARA–TARUNA
  // =========================================================================
  c3_d5_peace: {
    id: 'c3_d5_peace',
    day: 5,
    dayLabel: 'Chapter 3 • Hari 5 — Jumat',
    phaseLabel: 'Siang Hari • Deklarasi Damai Pelajar Distrik',
    scene: 'festival_yard',
    speaker: 'Kevin Wijaya & Bu Ratna (Guru BK)',
    speakerId: 'kevin',
    characters: [
      { id: 'kevin', position: 'left', expression: 'normal', active: true },
      { id: 'ratna', position: 'right', expression: 'normal', active: false },
    ],
    text: 'Kevin Wijaya mengajak anak-anak SMK Bhakti Utama menolak tawuran dan bergabung menjaga perdamaian distrik. Bu Ratna tersenyum pada Brian: "Ibu salah menilai sebelumnya, Brian. Kamu justru menjadi jembatan perdamaian di sekolah ini."',
    next: 'c3_d5_gate',
  },
  c3_d5_gate: {
    id: 'c3_d5_gate',
    day: 5,
    dayLabel: 'Chapter 3 • Hari 5 — Jumat',
    phaseLabel: 'After Bell • Jalan Layang Distrik (2-Wave Solo)',
    scene: 'flyover_dusk',
    speaker: 'Pengawal Inti Gerhana',
    speakerId: 'bruiser',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'bruiser', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Aliansi kalian nggak akan bertahan sampai hari Minggu!" Dua Pengawal Inti Gerhana menghadang Brian di jalan layang distrik.',
    triggerCombatDay: 5,
  },
  c3_d5_post_combat: {
    id: 'c3_d5_post_combat',
    day: 5,
    dayLabel: 'Chapter 3 • Hari 5 — Jumat',
    phaseLabel: 'Pasca-Duel • Jalan Layang Aman',
    scene: 'flyover_dusk',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [{ id: 'brian', position: 'left', expression: 'serious', active: true }],
    text: 'Pengawal Inti Gerhana tumbang. Besok hari terakhir ujian SAT—dan malam penentuan sebelum bel terakhir.',
    triggerNightChat: 5,
  },

  // =========================================================================
  // HARI 6 (SABTU) — MALAM SEBELUM BEL TERAKHIR (EASTER EGG + SUB-BOSS 3-WAVE + PILIHAN ENDING)
  // =========================================================================
  c3_d6_sat_end: {
    id: 'c3_d6_sat_end',
    day: 6,
    dayLabel: 'Chapter 3 • Hari 6 — Sabtu',
    phaseLabel: 'Siang Hari • Penutupan SAT & Rubrik Perpisahan Mading',
    scene: 'cg_mading_couple_fd',
    speaker: '★ Pojok Nusantara 2024',
    characters: [],
    text: 'Ujian SAT selesai dengan tertib! Di papan mading perpisahan semester tertempel foto polaroid spesial: "Inspirasi & Pasangan Terkompak SMA Nusantara Jaya 2024: Fahri Akbar Indratama & Diva Rahma Novitasari — Terima kasih sudah menjadi bukti bahwa kebersamaan yang tulus selalu menang melawan waktu."',
    setEasterEgg: { madingSecret: true },
    next: 'c3_d6_trio',
  },
  c3_d6_trio: {
    id: 'c3_d6_trio',
    day: 6,
    dayLabel: 'Chapter 3 • Hari 6 — Sabtu Malam',
    phaseLabel: 'After Bell Malam • ★ Sub-Boss 3-Wave: Trio Elit Gerhana!',
    scene: 'sunset_gate',
    speaker: 'Trio Elit Gerhana (Kael, Bima, Zaki)',
    speakerId: 'trio_gerhana',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'trio_gerhana', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Kalau ingin bertemu Kak Damar besok, lewati kami bertiga malam ini—Kael, Bima, dan Zaki!" Brian mengatur napas menghadapi 3 gelombang beruntun seorang diri!',
    triggerCombatDay: 6,
  },
  c3_d6_post_combat: {
    id: 'c3_d6_post_combat',
    day: 6,
    dayLabel: 'Chapter 3 • Hari 6 — Sabtu Malam',
    phaseLabel: 'Malam di Atap Sekolah • Pilihan Kunci Ending Trilogi',
    scene: 'rooftop_night',
    speaker: 'Narator',
    characters: [],
    text: 'Trio Elit Gerhana tumbang! Di bawah langit malam Juni di atap SMA Nusantara Jaya, Brian merenungkan janji yang ingin ia pegang sebelum duel terakhir besok melawan Damar Wijaya:',
    choices: [
      {
        label: 'Ikrar Kebersamaan Tim — Berjuang bersama seluruh sahabat menuju hari kelulusan (★ True Ending)',
        setFlag: { ch3EndingChoice: 'team' },
        dailyBuff: { bonusHp: 30, bonusParryWindow: 0.15, label: 'Ikrar Nusantara (+30 HP & +15% Parry)' },
        next: 'c3_d6_choice_done',
      },
      {
        label: 'Janji Masa Depan bersama Nadia — Menatap cakrawala di balik lensa bersama Nadia',
        setFlag: { ch3EndingChoice: 'nadia' },
        dailyBuff: { bonusParryWindow: 0.25, label: 'Janji Nadia (+25% Parry Window)' },
        next: 'c3_d6_choice_done',
      },
      {
        label: 'Janji Seirama bersama Salsa — Melangkah bersama sebagai duo pelindung silat Nusantara Jaya',
        setFlag: { ch3EndingChoice: 'salsa' },
        dailyBuff: { bonusCounterDmg: 0.25, label: 'Janji Salsa (+25% Counter DMG)' },
        next: 'c3_d6_choice_done',
      },
      {
        label: 'Menyendiri di Atap Sekolah — Memilih jalan sunyi sang petarung bayangan (Lone Wolf)',
        setFlag: { ch3EndingChoice: 'solo' },
        dailyBuff: { bonusHp: 40, label: 'Jalan Sunyi (+40 Max HP)' },
        next: 'c3_d6_choice_done',
      },
    ],
  },
  c3_d6_choice_done: {
    id: 'c3_d6_choice_done',
    day: 6,
    dayLabel: 'Chapter 3 • Hari 6 — Sabtu Malam',
    phaseLabel: 'Atap Sekolah • Tekad Terkunci',
    scene: 'cg_salsa_bonding',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [{ id: 'brian', position: 'left', expression: 'serious', active: true }],
    text: 'Tekad sudah bulat. Besok sore di lapangan perbatasan, kisah Trilogi After Bell akan mencapai puncaknya.',
    triggerNightChat: 6,
  },

  // =========================================================================
  // HARI 7 (MINGGU) — BEL TERAKHIR: JANJI NUSANTARA (FINAL BOSS DAMAR WIJAYA)
  // =========================================================================
  c3_d7_start: {
    id: 'c3_d7_start',
    day: 7,
    dayLabel: 'Chapter 3 • Hari 7 — Minggu (Juni 2024)',
    phaseLabel: 'Senja • Lapangan Perbatasan Dua Sekolah',
    scene: 'final_clash_field',
    speaker: 'Damar Wijaya (Pendiri Aliansi Gerhana)',
    speakerId: 'damar',
    characters: [
      { id: 'asep', position: 'left', expression: 'normal', active: false },
      { id: 'damar', position: 'right', expression: 'serious', active: true },
    ],
    text: '"Jadi kalian generasi baru Nusantara Jaya? Menyedihkan. Kalian menggadaikan taring perguruan demi berdamai dengan musuh lama." Kang Asep membalas tegas: "Silat Nusantara Jaya diciptakan untuk melindungi, Bang Damar, bukan mematahkan masa depan orang lain demi ego!"',
    next: 'c3_d7_brian',
  },
  c3_d7_brian: {
    id: 'c3_d7_brian',
    day: 7,
    dayLabel: 'Chapter 3 • Hari 7 — Minggu (Juni 2024)',
    phaseLabel: 'FINAL BOSS TRILOGI • ⚡ TRIPLE TAG-TEAM! & Final Clash QTE',
    scene: 'final_clash_field',
    speaker: 'Brian Pratama',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: true },
      { id: 'damar', position: 'right', expression: 'serious', active: false },
    ],
    text: '"Langkah lo berhenti di sini, Damar. Sebelum bel terakhir berbunyi, aliansi Gerhana bakal bubar hari ini juga! Nadia, Salsa, Raka—ayo kita akhiri ini!"',
    triggerCombatDay: 7,
  },
  c3_d7_post_duel_damar: {
    id: 'c3_d7_post_duel_damar',
    day: 7,
    dayLabel: 'Chapter 3 • Hari 7 — Minggu (Juni 2024)',
    phaseLabel: 'Pasca-Duel • Runtuhnya Aliansi Gerhana',
    scene: 'final_clash_field',
    speaker: 'Damar Wijaya',
    speakerId: 'damar',
    characters: [
      { id: 'brian', position: 'left', expression: 'injured', active: false },
      { id: 'damar', position: 'right', expression: 'tense', active: true },
    ],
    text: '(Tumbang setelah Final Clash Tangkisan Nusantara, menatap langit senja dengan senyum getir) "Heh... Asep benar. Kuda-kuda yang melindungi orang lain ternyata jauh lebih kokoh dari amarah. Gerhana... selesai di sini."',
    triggerEndingWin: true,
  },
};

export const CH3_DAY_START_NODE = {
  1: 'c3_d1_start',
  2: 'c3_d2_bridge',
  3: 'c3_d3_archive',
  4: 'c3_d4_siege',
  5: 'c3_d5_peace',
  6: 'c3_d6_sat_end',
  7: 'c3_d7_start',
};

export const CH3_ENDINGS = {
  setelah_bel_berbunyi: {
    id: 'setelah_bel_berbunyi',
    chapter: 3,
    tag: '★ TRUE ENDING TRILOGI 2024 • CANON',
    isCanon: true,
    isTrilogyTrue: true,
    title: 'Setelah Bel Berbunyi',
    cgImage: '/assets/bg-graduation-gate.jpg',
    description:
      'Damar Wijaya tumbang dan aliansi Gerhana resmi bubar. Pada hari kelulusan kelas 12 Juni 2024, Raka Mahendra dan Reza berfoto bersama Brian, Nadia, Salsa, Dimas, Bagas, Kang Asep, dan seluruh sahabat di depan Gerbang Senja. Janji Nusantara telah ditepati—kisah Trilogi After Bell resmi berakhir dengan indah.',
    hint: 'Pilih "Ikrar Kebersamaan Tim" di atap sekolah Hari ke-6 dan menangkan duel puncak melawan Damar Wijaya.',
  },
  potret_masa_depan: {
    id: 'potret_masa_depan',
    chapter: 3,
    tag: 'Alternate Ending Ch. 3 • Jalur Nadia',
    title: 'Potret Masa Depan',
    cgImage: '/assets/bg-rooftop-sunset.jpg',
    description:
      'Liputan dokumenter Nadia Larasati tentang perdamaian pelajar kota meraih penghargaan jurnalistik tingkat provinsi. Di atap SMA Nusantara Jaya yang bermandikan cahaya senja, Nadia dan Brian menatap masa depan bersama lewat satu bingkai foto yang tak tergantikan.',
    hint: 'Pilih "Janji Masa Depan bersama Nadia" di Hari ke-6 dan menangkan duel melawan Damar Wijaya.',
  },
  langkah_seirama: {
    id: 'langkah_seirama',
    chapter: 3,
    tag: 'Alternate Ending Ch. 3 • Jalur Salsa',
    title: 'Langkah Seirama',
    cgImage: '/assets/bg-silat-yard.jpg',
    description:
      'Kehormatan Pencak Silat SMA Nusantara Jaya pulih sepenuhnya. Di lapangan belakang yang penuh kenangan, Salsa Kirana Putri menantang Brian untuk terus melangkah seirama—bukan hanya sebagai duo kapten seperguruan, tetapi juga sebagai pasangan yang saling menjaga.',
    hint: 'Pilih "Janji Seirama bersama Salsa" di Hari ke-6 dan menangkan duel melawan Damar Wijaya.',
  },
  jalan_sunyi: {
    id: 'jalan_sunyi',
    chapter: 3,
    tag: 'Alternate Ending Ch. 3 • Lone Wolf',
    title: 'Jalan Sunyi Sang Petarung',
    cgImage: '/assets/bg-rooftop-night.jpg',
    description:
      'Damar Wijaya tumbang di hadapan ketenangan mutlak Brian Pratama. Saat perayaan kelulusan menggema di kejauhan, Brian melangkah pulang sendirian di bawah langit jingga—menjadi pelindung bayangan yang selalu berdiri saat bel terakhir berbunyi.',
    hint: 'Pilih "Menyendiri di Atap Sekolah" di Hari ke-6 dan menangkan duel melawan Damar Wijaya.',
  },
  senja_tanpa_esok: {
    id: 'senja_tanpa_esok',
    chapter: 3,
    tag: 'Bad Ending Ch. 3',
    title: 'Senja Tanpa Hari Esok',
    cgImage: '/assets/bg-final-clash-field.jpg',
    description:
      'Kombo terlarang Damar Wijaya meruntuhkan pertahanan Brian di lapangan perbatasan, memicu bentrokan besar dan sanksi berat bagi sekolah. Bangkit kembali dan selesaikan Final Clash!',
    hint: 'Kalah melawan Damar Wijaya pada duel puncak Chapter 3 Hari ke-7.',
  },
};

export function evaluateCh3Ending(storyFlags, wonFinal) {
  if (!wonFinal) return CH3_ENDINGS.senja_tanpa_esok;
  const ch = storyFlags?.ch3EndingChoice;
  if (ch === 'nadia') return CH3_ENDINGS.potret_masa_depan;
  if (ch === 'salsa') return CH3_ENDINGS.langkah_seirama;
  if (ch === 'solo') return CH3_ENDINGS.jalan_sunyi;
  return CH3_ENDINGS.setelah_bel_berbunyi;
}

