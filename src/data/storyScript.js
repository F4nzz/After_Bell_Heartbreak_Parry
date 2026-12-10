/**
 * Naskah Cerita & Dialog Resmi — Chapter 1: Gerbang Senja (Trilogi 2024 v2.0)
 * - Latar Waktu: Januari – Februari 2024 (Semester Genap 2023/2024, Panen Karya P5 & Pentas Seni)
 * - Tanpa sistem Affinity: Percabangan langsung lewat pilihan aktivitas harian & keputusan kunci.
 * - Skill Aktif Brian (Kuda-Kuda Baja di Hari 1, Sabetan Kilat di Hari 3) & Event ⚡ TAG-TEAM! pada momen cerita tertentu.
 * - Termasuk Easter Egg Fahri Akbar Indratama & Diva Rahma Novitasari.
 */

export const DAY_COMBAT_ENCOUNTERS = {
  1: {
    enemyName: 'Brawler Taruna Hitam',
    enemyStyle: 'brawler',
    difficulty: 1,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo • Skill Aktif: Kuda-Kuda Baja',
  },
  2: {
    enemyName: 'Duo Brawler Taruna Hitam',
    enemyStyle: 'brawler',
    difficulty: 1,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo (2-Wave) • Skill Aktif Brian',
  },
  3: {
    enemyName: 'Striker Taruna Hitam',
    enemyStyle: 'striker',
    difficulty: 2,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo • Skill Baru: Sabetan Kilat',
  },
  4: {
    enemyName: 'Gilang "Kapak" — Letnan Taruna Hitam',
    enemyStyle: 'miniboss',
    difficulty: 2,
    tagTeamMode: 'nadia',
    supportNote: '⚡ TAG-TEAM! Nadia (Shutter Flash) • 2 Fase',
  },
  5: {
    enemyName: 'Guntur — Kepala Algojo Taruna Hitam',
    enemyStyle: 'bruiser',
    difficulty: 2,
    tagTeamMode: 'none',
    supportNote: 'Duel Solo • Skill Aktif Brian',
  },
  6: {
    enemyName: 'Duo Algojo Taruna Hitam',
    enemyStyle: 'bruiser',
    difficulty: 3,
    tagTeamMode: 'salsa',
    supportNote: '⚡ TAG-TEAM! Salsa (Twin Jurus) • 2-Wave',
  },
  7: {
    enemyName: 'Raka Mahendra — Ketua Taruna Hitam',
    enemyStyle: 'boss',
    difficulty: 3,
    tagTeamMode: 'dynamic', // 'both' jika Maju Bersama Tim, 'none' jika Hadapi Sendirian
    supportNote: 'Final Boss (3 Fase) • Pilihan Tim / Solo',
  },
};

export const NIGHT_CHATS = {
  1: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'POV: Hari pertama masuk sekolah langsung nge-carry adik kelas di gerbang belakang. 🔥' },
      { sender: 'Bagas', text: 'Serius, Yan? Besok cerita ke aku ya, Vina dari OSIS juga lagi ngecek keamanan area sekolah.' },
      { sender: 'Bu Ambar', text: 'Selamat malam anak-anak. Jangan lupa bawa perlengkapan kelompok P5, dan jaga keselamatan saat pulang sekolah.' },
    ],
    dm: {
      senderId: 'nadia',
      senderName: 'Nadia Larasati (Ketua Mading)',
      avatar: '/assets/char-nadia.png',
      message: 'Brian, aku dengar kabar dari Reno soal kejadian di gerbang belakang tadi sore. Kamu nggak luka, kan?',
      replies: [
        {
          label: 'Aman kok, Nad. Cuma pemanasan kecil.',
          reaction: 'Jangan anggap enteng mereka. Taruna Hitam nggak pernah terima kalau ada yang melawan. Besok istirahat mampir ke ruang mading ya.',
        },
        {
          label: 'Gue baik-baik aja. Tapi kayaknya mereka bakal balik lagi.',
          reaction: 'Aku juga mikir begitu. Makanya besok istirahat mampir ke ruang mading ya, kita bahas situasinya.',
        },
      ],
    },
  },
  2: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'Weh gila, dua anak Taruna Hitam disapu bersih di gerbang belakang?! Kantin Mang Ujang langsung rame bahas lo, Yan!' },
      { sender: 'Bagas', text: 'Yang penting tetap hati-hati. Besok kita masih harus beresin poster kelompok P5.' },
    ],
    dm: {
      senderId: 'salsa',
      senderName: 'Salsa Kirana Putri (Kapten Silat)',
      avatar: '/assets/char-salsa.png',
      message: 'WEH! Denger-denger sore tadi lo ngalahin dua anak Taruna Hitam sendirian?! Kuda-kuda lo emang nggak kaleng-kaleng!',
      replies: [
        {
          label: 'Cuma kebetulan timing-nya pas aja, Sal.',
          reaction: 'Merendah terus! Besok datang ke lapangan belakang ya, Kang Asep mau lihat langsung tangkisan lo!',
        },
        {
          label: 'Mereka mulai nekat. Kita harus siap-siap jaga persiapan P5.',
          reaction: 'Setuju banget! Besok kita kumpul di lapangan belakang bareng Kang Asep buat atur strategi!',
        },
      ],
    },
  },
  3: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'Parah banget sih yang nyelipin kayu di bawah matras silat. Untung Tari cepat nanganin kakinya Salsa.' },
      { sender: 'Bagas', text: 'Vina dan OSIS sudah lapor ke Pak Hendra soal sabotase itu. Besok gerbang belakang bakal makin diawasi.' },
    ],
    dm: {
      senderId: 'salsa',
      senderName: 'Salsa Kirana Putri (Kapten Silat)',
      avatar: '/assets/char-salsa.png',
      message: 'Yan, makasih ya tadi udah jagain gerbang pas kaki gue terkilir. Sabetan Kilat yang diajarin Kang Asep kepake banget kan?',
      replies: [
        {
          label: 'Kepake banget buat patahkan tipuan Striker mereka. Lo fokus istirahat dulu.',
          reaction: 'Siap, Partner! Kompres dari Tari manjur kok, lusa gue pasti udah bisa turun penuh lagi!',
        },
        {
          label: 'Biar gue yang jaga sekolah sampai kaki lo sembuh total.',
          reaction: 'Hehe, bisa diandalkan banget sih anak baru 11-A. Makasih ya, Brian!',
        },
      ],
    },
  },
  4: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Dimas', text: 'GILA!! Katanya letnan Taruna Hitam yang jaket emas tumbang sama Brian & Nadia?!' },
      { sender: 'Bagas', text: 'Info dari Citra, ketua mereka namanya Raka Mahendra dari SMK Taruna Karya. Hati-hati, Yan.' },
    ],
    dm: {
      senderId: 'nadia',
      senderName: 'Nadia Larasati (Ketua Mading)',
      avatar: '/assets/char-nadia.png',
      message: 'Tadi kerja sama kita pas lawan Gilang keren banget, Brian! Tapi aku kepikiran omongan dia soal "Bara" dan Raka...',
      replies: [
        {
          label: 'Shutter Flash kamera lo beneran ngebantu banget tadi, Nad.',
          reaction: 'H-heh, tentu saja! Lensa kameraku nggak pernah meleset. Besok jaga dirimu ya, aku dengar Algojo mereka bakal turun.',
        },
        {
          label: 'Fokus kita sekarang selamatin Panen Karya P5 hari Minggu dulu.',
          reaction: 'Benar juga. Satu per satu kita selesaikan. Istirahat yang cukup ya, Brian.',
        },
      ],
    },
  },
  5: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Bagas', text: 'Alhamdulillah Guntur berhasil dipukul mundur! Besok Sabtu gladi bersih Panen Karya P5.' },
      { sender: 'Dimas', text: 'Jangan lupa cek papan mading besok, katanya Citra & Nadia naruh rubrik spesial Pojok Nusantara 2024!' },
    ],
    dm: {
      senderId: 'salsa',
      senderName: 'Salsa Kirana Putri (Kapten Silat)',
      avatar: '/assets/char-salsa.png',
      message: 'Kaki gue udah 100% sembuh! Besok gladi bersih di panggung, kalau Taruna Hitam berani nongol lagi, biar kita berdua yang sambut!',
      replies: [
        {
          label: 'Sip, akhirnya Kapten Silat balik lagi ke lapangan.',
          reaction: 'Gaspol! Besok kita tunjukin Twin Jurus ke mereka kalau masih nekat datang!',
        },
        {
          label: 'Jangan sampai lengah, besok pasti mereka kirim pasukan lagi.',
          reaction: 'Aman! Gue udah nggak sabar turun bareng lo di arena!',
        },
      ],
    },
  },
  6: {
    groupTitle: '11-A ANTI REMEDIAL',
    groupMessages: [
      { sender: 'Bu Ambar', text: 'Terima kasih kerja kerasnya hari ini, 11-A! Besok hari H Panen Karya P5 & Pentas Seni, datang tepat waktu ya.' },
      { sender: 'Dimas', text: 'BESOK FESTIVAL!! Semangat buat tim silat & panitia mading!' },
    ],
    dm: {
      senderId: 'nadia',
      senderName: 'Nadia Larasati (Ketua Mading)',
      avatar: '/assets/char-nadia.png',
      message: 'Besok akhirnya Panen Karya P5 dimulai. Aku yakin Raka Mahendra bakal muncul langsung sore nanti. Kamu siap, Brian?',
      replies: [
        {
          label: 'Gue siap. Kita selesaikan semuanya di Gerbang Senja besok.',
          reaction: 'Aku dan Salsa bakal selalu dukung keputusanmu besok. Tidur yang nyenyak, Brian.',
        },
        {
          label: 'Apa pun yang terjadi besok, festival sekolah ini harus aman.',
          reaction: 'Janji ya, jangan sampai terluka parah. Sampai ketemu di panggung besok!',
        },
      ],
    },
  },
};

export const STORY_NODES = {
  // =========================================================================
  // HARI 1 (SENIN) — MURID BARU & GERBANG SENJA
  // =========================================================================
  d1_home_1: {
    id: 'd1_home_1',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Pagi Hari • Ruang Tamu Rumah Brian',
    scene: 'home_morning',
    speaker: 'Narator',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'mom', position: 'right', expression: 'normal', active: false },
    ],
    text: 'Rintik sisa hujan pagi terdengar di luar rumah. Di awal semester genap 2024 ini, Brian Pratama merapikan kerah seragam putih abu-abu barunya sebelum berangkat ke SMA Nusantara Jaya.',
    next: 'd1_home_2',
  },
  d1_home_2: {
    id: 'd1_home_2',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Pagi Hari • Ruang Tamu Rumah Brian',
    scene: 'home_morning',
    speaker: 'Ibu Brian',
    speakerId: 'mom',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'mom', position: 'right', expression: 'normal', active: true },
    ],
    text: '"Sarapannya dihabisin dulu, Yan. Hari pertama di SMA Nusantara Jaya, jangan sampai telat. Ibu cuma nitip satu hal—apa pun yang terjadi di sekolah baru nanti, tahan emosi kamu. Ibu nggak mau dipanggil ke ruang BK lagi kayak di sekolah lama."',
    next: 'd1_home_3',
  },
  d1_home_3: {
    id: 'd1_home_3',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Pagi Hari • Ruang Tamu Rumah Brian',
    scene: 'home_morning',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'happy', active: true },
      { id: 'mom', position: 'right', expression: 'normal', active: false },
    ],
    text: '"Iya, Bu. Bekalnya juga udah Brian masukin tas. Tenang aja, Bu—Brian ke sini cuma mau belajar sampai lulus, kok."',
    next: 'd1_class_1',
  },
  d1_class_1: {
    id: 'd1_class_1',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Pukul 07.15 WIB • Ruang Kelas 11-A',
    scene: 'classroom',
    speaker: 'Bu Ambar (Wali Kelas 11-A)',
    speakerId: 'teacher',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'teacher', position: 'right', expression: 'normal', active: true },
    ],
    text: '"Selamat pagi semuanya! Sebelum kita mulai materi dan pembagian kelompok Panen Karya P5 minggu ini, Ibu mau memperkenalkan teman baru kalian. Silakan masuk, Brian."',
    next: 'd1_class_2',
  },
  d1_class_2: {
    id: 'd1_class_2',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Pukul 07.18 WIB • Ruang Kelas 11-A',
    scene: 'classroom',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: true },
      { id: 'dimas', position: 'right', expression: 'normal', active: false },
    ],
    text: '(Melangkah ke depan kelas dengan tenang) "Pagi semuanya. Nama saya Brian Pratama, pindahan dari luar kota. Salam kenal."',
    next: 'd1_class_3',
  },
  d1_class_3: {
    id: 'd1_class_3',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Pukul 07.20 WIB • Ruang Kelas 11-A',
    scene: 'classroom',
    speaker: 'Dimas & Bagas (Teman Sekelas 11-A)',
    speakerId: 'dimas',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'dimas', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Dimas mengacungkan tangan sambil cengengesan: "Salam kenal, Bro! Duduk sebelah gue aja, kursi keramat deket jendela!" Bagas membetulkan kacamatanya: "Dimas, jangan bercanda. Brian, map panduan Panen Karya P5 kelompok kita nanti aku kirim ke grup kelas ya."',
    next: 'd1_class_4',
  },
  d1_class_4: {
    id: 'd1_class_4',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Jam Istirahat • Ruang Kelas 11-A',
    scene: 'classroom',
    speaker: 'Dimas',
    speakerId: 'dimas',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'dimas', position: 'right', expression: 'normal', active: true },
    ],
    text: '"Pembawaan lo kalem banget, Yan. Eh, gue kasih spill tipis ya—minggu depan kita ada Panen Karya P5 & Pentas Seni. Masalahnya, geng sebelah dari SMK Taruna Karya namanya Taruna Hitam lagi sering cari gara-gara di gerbang belakang. Kalau pulang sore, mending lewat gerbang depan aja."',
    next: 'd1_lib_1',
  },
  d1_lib_1: {
    id: 'd1_lib_1',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Istirahat • Perpustakaan & Lorong Mading',
    scene: 'library',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'nadia', position: 'right', expression: 'serious', active: true },
    ],
    text: '(Mengukur tata letak poster dengan penggaris, sementara Citra menyiapkan gimbal ponsel) "Kurang geser dua senti ke kiri... Kalau miring begini, pas difoto buat Reels Instagram sekolah kelihatan berantakan."',
    next: 'd1_lib_2',
  },
  d1_lib_2: {
    id: 'd1_lib_2',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Istirahat • Perpustakaan & Lorong Mading',
    scene: 'library',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'brian', position: 'left', expression: 'happy', active: false },
      { id: 'nadia', position: 'right', expression: 'happy', active: true },
    ],
    text: 'Brian ikut menahan ujung poster. Nadia membetulkan kacamatanya: "Eh—makasih. Kamu Brian, anak pindahan 11-A yang barusan diumumin, ya? Aku Nadia Larasati, Ketua Tim Mading. Ini Citra, wakil sekaligus editor konten."',
    choices: [
      {
        label: '"Salam kenal, Nadia, Citra. Kalian kelihatan sibuk banget ngurus P5."',
        next: 'd1_lib_react',
      },
      {
        label: '"Sama-sama. Posternya udah lurus kok, semoga acara Minggunya lancar."',
        next: 'd1_lib_react',
      },
    ],
  },
  d1_lib_react: {
    id: 'd1_lib_react',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Istirahat • Perpustakaan & Lorong Mading',
    scene: 'library',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'nadia', position: 'right', expression: 'worried', active: true },
    ],
    text: '"Makasih ya, Brian. Oh iya, pesan satu hal: nanti sepulang sekolah hati-hati kalau lewat gerbang belakang. Anak-anak Taruna Hitam sering nongkrong di sana."',
    next: 'd1_gate_1',
  },
  d1_gate_1: {
    id: 'd1_gate_1',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'After Bell • Gerbang Belakang (Sore Gerimis)',
    scene: 'sunset_gate_rain',
    speaker: 'Brawler Taruna Hitam',
    speakerId: 'brawler',
    characters: [
      { id: 'junior', position: 'left', expression: 'normal', active: false },
      { id: 'brawler', position: 'right', expression: 'tense', active: true },
    ],
    text: '(Langit mulai jingga tertutup mendung. Di lorong gerbang belakang, Reno dipalak) "Heh, bocah kelas 10! Uang jajan lo siniin buat pajak keamanan wilayah Taruna Hitam!"',
    next: 'd1_gate_2',
  },
  d1_gate_2: {
    id: 'd1_gate_2',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'After Bell • Gerbang Belakang (Sore Gerimis)',
    scene: 'sunset_gate_rain',
    speaker: 'Reno (Adik Kelas 10)',
    speakerId: 'junior',
    characters: [
      { id: 'junior', position: 'left', expression: 'normal', active: true },
      { id: 'brawler', position: 'right', expression: 'tense', active: false },
    ],
    text: '(Memeluk tasnya ketakutan) "Jangan, Bang... Ini ongkos angkot saya pulang ke rumah..."',
    next: 'd1_gate_3',
  },
  d1_gate_3: {
    id: 'd1_gate_3',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'After Bell • Gerbang Belakang (Sore Gerimis)',
    scene: 'sunset_gate_rain',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: true },
      { id: 'brawler', position: 'right', expression: 'tense', active: false },
    ],
    text: '(Melangkah maju berdiri di depan Reno, memasang Kuda-Kuda Baja) "Lepasin dia. Jam sekolah udah selesai." Brawler menyeringai: "Siapa lo?! Anak baru sok pahlawan! Maju sini kalau berani!"',
    triggerCombatDay: 1,
  },
  d1_post_combat: {
    id: 'd1_post_combat',
    day: 1,
    dayLabel: 'Hari 1 — Senin (Januari 2024)',
    phaseLabel: 'Pasca-Duel • Gerbang Belakang',
    scene: 'sunset_gate_rain',
    speaker: 'Pak Hendra (Satpam Sekolah)',
    speakerId: 'hendra',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'hendra', position: 'right', expression: 'normal', active: true },
    ],
    text: '(Berlari datang sambil meniup peluit dan memegangi topinya) "Heh! Berhenti kalian! Loh... udah kabur?" Reno berseru lega: "Makasih banyak, Kak Brian! Kalau nggak ada Kakak tadi, habis saya!" Pak Hendra: "Lain kali langsung panggil Bapak di pos depan ya, anak baru 11-A!"',
    triggerNightChat: 1,
  },

  // =========================================================================
  // HARI 2 (SELASA) — RUMOR DI PAPAN MADING
  // =========================================================================
  d2_class_1: {
    id: 'd2_class_1',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Pagi Hari • Depan Papan Mading',
    scene: 'hallway',
    speaker: 'Vina Maharani (Ketua OSIS)',
    speakerId: 'vina',
    characters: [
      { id: 'nadia', position: 'left', expression: 'normal', active: false },
      { id: 'vina', position: 'right', expression: 'normal', active: true },
    ],
    text: '(Memegang walkie-talkie dan papan jalan) "Nad, Cit, pastikan liputan Panen Karya P5 tetap fokus ke karya siswa. Kalau ada gangguan dari luar gerbang, langsung hubungi aku atau Pak Hendra." Nadia mengangguk mantap: "Siap, Kak Vina. Semuanya terdata."',
    next: 'd2_field_1',
  },
  d2_field_1: {
    id: 'd2_field_1',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Jam Istirahat • Lapangan Belakang',
    scene: 'silat_yard',
    speaker: 'Salsa Kirana Putri',
    speakerId: 'salsa',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'salsa', position: 'right', expression: 'happy', active: true },
    ],
    text: '(Menunjuk kuda-kuda kaki Brian) "Tahan! Gue kenal posisi kaki kayak gitu. Lo anak baru 11-A yang ngusir preman kemarin, kan? Gue Salsa Kirana Putri, Kapten Ekskul Pencak Silat!"',
    next: 'd2_field_2',
  },
  d2_field_2: {
    id: 'd2_field_2',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Jam Istirahat • Lapangan Belakang',
    scene: 'silat_yard',
    speaker: 'Kang Asep (Pelatih Silat)',
    speakerId: 'asep',
    characters: [
      { id: 'salsa', position: 'left', expression: 'happy', active: false },
      { id: 'asep', position: 'right', expression: 'normal', active: true },
    ],
    text: '(Mendekat dengan handuk di leher) "Bener kata Salsa. Cara lo jaga titik tumpu badan kemarin rapi banget, Yan. Gue Asep, alumni sekaligus pelatih silat di sini." Salsa menambahkan: "Minggu depan pas Panen Karya P5, ekskul silat bakal tampil demo. Ikut latihan bareng kita, ya!"',
    next: 'd2_activity_choice',
  },
  d2_activity_choice: {
    id: 'd2_activity_choice',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Percabangan Aktivitas Harian • Pilih 1 Jalur',
    scene: 'hallway',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: true },
    ],
    text: 'Masih ada waktu sebelum jam pulang sekolah. Mau ke mana dulu hari ini?',
    choices: [
      {
        label: 'Jalur A — Investigasi di Ruang Mading bersama Nadia & Citra',
        dailyBuff: { bonusParryWindow: 0.15, label: 'Investigasi Mading (+15% Parry Window)' },
        next: 'd2_branch_a',
      },
      {
        label: 'Jalur B — Latihan Counter di Lapangan Silat bersama Salsa & Kang Asep',
        dailyBuff: { bonusCounterDmg: 0.15, label: 'Latihan Silat (+15% Counter DMG)' },
        next: 'd2_branch_b',
      },
      {
        label: 'Jalur C — Jajan & Gali Info di Kantin Mang Ujang bersama Dimas',
        dailyBuff: { bonusHp: 20, bonusCoins: 25, label: 'Kantin Mang Ujang (+20 Max HP & +25 Koin)' },
        next: 'd2_branch_c',
      },
    ],
  },
  d2_branch_a: {
    id: 'd2_branch_a',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Jalur A • Ruang Mading',
    scene: 'library',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'nadia', position: 'right', expression: 'camera', active: true },
    ],
    text: 'Nadia memperlihatkan foto dua orang berjaket Taruna Hitam yang memotret denah panggung P5, sementara Citra mengarsipkan rekaman bukti. Pengamatan gerak lawan dari foto itu mempertajam refleks Parry Brian (+15% Parry Window hari ini).',
    next: 'd2_gate_1',
  },
  d2_branch_b: {
    id: 'd2_branch_b',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Jalur B • Lapangan Silat',
    scene: 'silat_yard',
    speaker: 'Salsa Kirana Putri',
    speakerId: 'salsa',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'salsa', position: 'right', expression: 'happy', active: true },
    ],
    text: '"Bagus! Tangkis lalu langsung balas di celah rusuknya!" Latihan tangkisan beruntun bersama Salsa dan Kang Asep membuat serangan balik Brian jauh lebih bertenaga (+15% Counter Damage hari ini).',
    next: 'd2_gate_1',
  },
  d2_branch_c: {
    id: 'd2_branch_c',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Jalur C • Kantin Mang Ujang',
    scene: 'canteen',
    speaker: 'Mang Ujang & Dimas',
    speakerId: 'ujang',
    characters: [
      { id: 'brian', position: 'left', expression: 'happy', active: false },
      { id: 'ujang', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Mang Ujang menyodorkan Es Teh Jumbo & Risol Mayo: "Scan QRIS-nya pelan-pelan, Neng, A, sinyal kantin suka malu-malu!" Dimas membisikkan info bahwa dua Brawler Taruna Hitam menunggu di gerbang belakang (+20 Max HP & +25 Koin).',
    next: 'd2_gate_1',
  },
  d2_gate_1: {
    id: 'd2_gate_1',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'After Bell • Duel 2-Wave Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Duo Brawler Taruna Hitam',
    speakerId: 'brawler',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'brawler', position: 'right', expression: 'tense', active: true },
    ],
    text: '"Oh, jadi ini anak 11-A yang bikin malu temen gue kemarin? Hari ini kita berdua maju gantian! Nggak bakal lolos lagi lo!" Brian menarik napas tenang dan memasang kuda-kuda.',
    triggerCombatDay: 2,
  },
  d2_post_combat: {
    id: 'd2_post_combat',
    day: 2,
    dayLabel: 'Hari 2 — Selasa',
    phaseLabel: 'Pasca-Duel • Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Pak Hendra',
    speakerId: 'hendra',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: false },
      { id: 'hendra', position: 'right', expression: 'normal', active: true },
    ],
    text: '(Datang terengah-engah setelah kedua Brawler lari terbirit-birit) "Waduh, telat lagi Bapak! Kamu nggak apa-apa, Yan? Mulai besok Bapak tambah patroli sore di belakang sini!"',
    triggerNightChat: 2,
  },

  // =========================================================================
  // HARI 3 (RABU) — SERANGAN KILAT & JEJAK SABOTASE
  // =========================================================================
  d3_class_1: {
    id: 'd3_class_1',
    day: 3,
    dayLabel: 'Hari 3 — Rabu',
    phaseLabel: 'Pagi Hari • Lapangan Belakang (Sabotase Matras)',
    scene: 'silat_yard',
    speaker: 'Reno & Salsa',
    speakerId: 'salsa',
    characters: [
      { id: 'salsa', position: 'left', expression: 'injured', active: true },
      { id: 'tari', position: 'right', expression: 'normal', active: false },
    ],
    text: 'Reno berteriak panik: "Kak Salsa! Di bawah matrasnya ada potongan kayu tajam yang sengaja diselipin!" Salsa meringis memegangi pergelangan kakinya: "Sial... licik banget mereka mainnya! Kaki gue terkilir..."',
    next: 'd3_uks_1',
  },
  d3_uks_1: {
    id: 'd3_uks_1',
    day: 3,
    dayLabel: 'Hari 3 — Rabu',
    phaseLabel: 'Pagi Hari • UKS Sekolah',
    scene: 'uks',
    speaker: 'Tari (Anggota PMR / UKS)',
    speakerId: 'tari',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'tari', position: 'right', expression: 'normal', active: true },
    ],
    text: '(Berlari masuk membawa tas P3K merah-putih) "Minggir dulu ya, Kak Salsa, Kak Brian. Biar aku periksa pergelangan kakinya dulu—kompres dinginnya udah aku siapin di UKS." Brian mengangguk: "Makasih, Tari. Biar gue sama Kang Asep yang urus sisanya."',
    next: 'd3_dojo_unlock',
  },
  d3_dojo_unlock: {
    id: 'd3_dojo_unlock',
    day: 3,
    dayLabel: 'Hari 3 — Rabu',
    phaseLabel: 'Dojo Silat • Skill Aktif Baru Terbuka!',
    scene: 'dojo',
    speaker: 'Kang Asep (Pelatih Silat)',
    speakerId: 'asep',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'asep', position: 'right', expression: 'normal', active: true },
    ],
    text: '"Lawan lo sore ini bukan brawler biasa, Yan—Striker mereka main tipuan ritme (Feint). Gue ajarin jurus balasan instan: SABETAN KILAT! Begitu mereka goyah, langsung potong gerakannya!" [★ Skill Aktif Baru Terbuka: Sabetan Kilat]',
    unlockActiveSkill: 'sabetan_kilat',
    next: 'd3_activity_choice',
  },
  d3_activity_choice: {
    id: 'd3_activity_choice',
    day: 3,
    dayLabel: 'Hari 3 — Rabu',
    phaseLabel: 'Percabangan Aktivitas Harian • Pilih 1 Jalur',
    scene: 'hallway',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: true },
    ],
    text: 'Sebelum sore tiba, Brian memilih persiapan terakhir hari ini:',
    choices: [
      {
        label: 'Jalur A — Cek jejak sabotase gudang olahraga bersama Nadia & Citra',
        dailyBuff: { bonusParryWindow: 0.15, label: 'Jejak Gudang (+15% Parry Window)' },
        next: 'd3_branch_done',
      },
      {
        label: 'Jalur B — Susun strategi pengamanan panggung bersama Salsa & Tari di UKS',
        dailyBuff: { bonusCounterDmg: 0.15, label: 'Strategi UKS (+15% Counter DMG)' },
        next: 'd3_branch_done',
      },
      {
        label: 'Jalur C — Siapkan Kapur Silat & Cireng Isi di Kantin Mang Ujang',
        dailyBuff: { bonusHp: 20, bonusCoins: 25, label: 'Cireng & Kapur (+20 Max HP & +25 Koin)' },
        next: 'd3_branch_done',
      },
    ],
  },
  d3_branch_done: {
    id: 'd3_branch_done',
    day: 3,
    dayLabel: 'Hari 3 — Rabu',
    phaseLabel: 'After Bell • Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Striker Taruna Hitam',
    speakerId: 'striker',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'striker', position: 'right', expression: 'tense', active: true },
    ],
    text: '(Melompat ringan dengan senyum meremehkan) "Kabarnya kapten silat kalian lagi pincang ya? Bagus deh—coba tangkis gerak tipu gue kalau mata lo masih keburu!"',
    triggerCombatDay: 3,
  },
  d3_post_combat: {
    id: 'd3_post_combat',
    day: 3,
    dayLabel: 'Hari 3 — Rabu',
    phaseLabel: 'Pasca-Duel • Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'smirk', active: true },
    ],
    text: 'Striker Taruna Hitam terhuyung mundur dan kabur setelah terkena Sabetan Kilat. "Tipuan lo kebaca. Bilang ke ketua lo, berhenti ganggu sekolah ini."',
    triggerNightChat: 3,
  },

  // =========================================================================
  // HARI 4 (KAMIS) — PERINGATAN DARI SANG KETUA (★ MINI BOSS & TAG-TEAM NADIA)
  // =========================================================================
  d4_start: {
    id: 'd4_start',
    day: 4,
    dayLabel: 'Hari 4 — Kamis',
    phaseLabel: 'Sore Hari • Lorong Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Nadia Larasati',
    speakerId: 'nadia',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'nadia', position: 'right', expression: 'camera', active: true },
    ],
    text: '(Menggenggam kamera DSLR dengan tatapan tajam) "Dari arsip berita tahun lalu, ketua Taruna Hitam namanya Raka Mahendra, kelas 12 SMK Taruna Karya. Hati-hati, Brian—di depan itu letnan mereka!"',
    next: 'd4_gilang_1',
  },
  d4_gilang_1: {
    id: 'd4_gilang_1',
    day: 4,
    dayLabel: 'Hari 4 — Kamis',
    phaseLabel: 'After Bell • ★ Mini Boss & Event ⚡ TAG-TEAM! Nadia',
    scene: 'sunset_gate',
    speaker: 'Gilang "Kapak" (Letnan Taruna Hitam)',
    speakerId: 'elite_striker',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'elite_striker', position: 'right', expression: 'tense', active: true },
    ],
    text: '(Menyeringai dengan jaket varsity hitam-emas) "Gue Gilang. Raka nyuruh kita kasih pelajaran buat anak pindahan 11-A yang sok ngatur!" Nadia bersiap di sisi lapangan: "Aku pantau celahnya dari sini, Brian! Saat Gauge penuh, panggil Shutter Flash!"',
    triggerCombatDay: 4,
  },
  d4_post_combat: {
    id: 'd4_post_combat',
    day: 4,
    dayLabel: 'Hari 4 — Kamis',
    phaseLabel: 'Pasca-Duel • Peringatan Tentang Bara',
    scene: 'sunset_gate',
    speaker: 'Gilang "Kapak"',
    speakerId: 'elite_striker',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'elite_striker', position: 'right', expression: 'tense', active: true },
    ],
    text: '(Sambil mundur terpincang-pincang) "Sial... Kalian beruntung minggu ini cuma Raka yang turun tangan... Kalau wakilnya, Bara, yang pegang kendali, sekolah kalian udah rata dari kemarin!"',
    triggerNightChat: 4,
  },

  // =========================================================================
  // HARI 5 (JUMAT) — BADAI DI LAPANGAN BELAKANG
  // =========================================================================
  d5_class_1: {
    id: 'd5_class_1',
    day: 5,
    dayLabel: 'Hari 5 — Jumat',
    phaseLabel: 'Pagi Hari • Lapangan Sekolah',
    scene: 'front_gate_day',
    speaker: 'Salsa Kirana Putri',
    speakerId: 'salsa',
    characters: [
      { id: 'salsa', position: 'left', expression: 'happy', active: true },
      { id: 'tari', position: 'right', expression: 'normal', active: false },
    ],
    text: '"Kaki gue udah pulih 100%! Makasih ya, Tari, udah ngerawat kemarin!" Tari tersenyum ramah: "Sama-sama, Kak Salsa. Tetap hati-hati pas latihan ya!"',
    next: 'd5_activity_choice',
  },
  d5_activity_choice: {
    id: 'd5_activity_choice',
    day: 5,
    dayLabel: 'Hari 5 — Jumat',
    phaseLabel: 'Percabangan Aktivitas Harian • Pilih 1 Jalur',
    scene: 'hallway',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'normal', active: true },
    ],
    text: 'Rumor beredar Kepala Algojo Taruna Hitam akan datang sore ini. Pilih persiapanmu:',
    choices: [
      {
        label: 'Jalur A — Analisis rekaman gerakan Algojo bersama Nadia & Citra',
        dailyBuff: { bonusParryWindow: 0.15, label: 'Analisis Algojo (+15% Parry Window)' },
        next: 'd5_gate_1',
      },
      {
        label: 'Jalur B — Latihan tendangan balik bersama Salsa & Kang Asep',
        dailyBuff: { bonusCounterDmg: 0.15, label: 'Latihan Tendangan (+15% Counter DMG)' },
        next: 'd5_gate_1',
      },
      {
        label: 'Jalur C — Isi tenaga di Kantin Mang Ujang bareng Dimas & Bagas',
        dailyBuff: { bonusHp: 25, bonusCoins: 30, label: 'Bekal Kantin (+25 Max HP & +30 Koin)' },
        next: 'd5_gate_1',
      },
    ],
  },
  d5_gate_1: {
    id: 'd5_gate_1',
    day: 5,
    dayLabel: 'Hari 5 — Jumat',
    phaseLabel: 'After Bell • Kepala Algojo Taruna Hitam',
    scene: 'sunset_gate',
    speaker: 'Guntur (Kepala Algojo Taruna Hitam)',
    speakerId: 'bruiser',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'bruiser', position: 'right', expression: 'tense', active: true },
    ],
    text: '(Melangkah berat mengguncang paving gerbang belakang) "Gilang terlalu lembek. Hadapi pukulan penuh gue, anak 11-A—jangan harap tangkisan biasa bisa nahan serangan merah gue!"',
    triggerCombatDay: 5,
  },
  d5_post_combat: {
    id: 'd5_post_combat',
    day: 5,
    dayLabel: 'Hari 5 — Jumat',
    phaseLabel: 'Pasca-Duel • Gerbang Belakang',
    scene: 'sunset_gate',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'injured', active: true },
    ],
    text: 'Guntur roboh berlutut sebelum akhirnya mundur meninggalkan gerbang belakang. Brian mengatur napasnya—tinggal dua hari lagi menuju Panen Karya P5.',
    triggerNightChat: 5,
  },

  // =========================================================================
  // HARI 6 (SABTU) — TENANG SEBELUM PANGGUNG BERDIRI (+ EASTER EGG & TAG-TEAM SALSA)
  // =========================================================================
  d6_start: {
    id: 'd6_start',
    day: 6,
    dayLabel: 'Hari 6 — Sabtu',
    phaseLabel: 'Pagi Hari • Gladi Bersih Panen Karya P5',
    scene: 'festival_yard',
    speaker: 'Vina & Bagas',
    speakerId: 'vina',
    characters: [
      { id: 'brian', position: 'left', expression: 'happy', active: false },
      { id: 'vina', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Bu Ambar, Vina, Bagas, Dimas, dan Reno memantau persiapan akhir panggung. Vina: "Semua stan kelompok P5 sudah rapi. Besok tinggal pelaksanaan utama." Bagas menghela napas lega: "Akhirnya laporan persiapan kelar juga..."',
    next: 'd6_easter_egg_mading',
  },
  d6_easter_egg_mading: {
    id: 'd6_easter_egg_mading',
    day: 6,
    dayLabel: 'Hari 6 — Sabtu',
    phaseLabel: '★ Rubrik Rahasia • Papan Mading Pojok Nusantara 2024',
    scene: 'cg_mading_couple_fd',
    speaker: 'Rubrik Spesial Mading',
    characters: [],
    text: 'Di sudut kanan bawah papan mading tertempel foto polaroid kecil bertuliskan tangan rapi: "Pasangan Panutan & Paling Kompak SMA Nusantara Jaya 2024: Fahri Akbar Indratama & Diva Rahma Novitasari — Semoga langgeng terus sampai lulus dan selamanya!"',
    setEasterEgg: { madingSecret: true },
    next: 'd6_key_choice',
  },
  d6_key_choice: {
    id: 'd6_key_choice',
    day: 6,
    dayLabel: 'Hari 6 — Sabtu',
    phaseLabel: 'Siang Hari • Persiapan Jelang Hari Terakhir',
    scene: 'rooftop_sunset',
    speaker: 'Narator',
    characters: [],
    text: 'Menjelang sore, persiapan panggung hampir selesai. Brian sejenak berhenti sebelum bel pulang berbunyi.',
    choices: [
      {
        label: 'Kumpul bersama Nadia, Salsa, dan teman-teman di atap sekolah',
        setFlag: { day6Choice: 'team' },
        dailyBuff: { bonusParryWindow: 0.1, bonusCounterDmg: 0.1, label: 'Semangat Tim (+10% Parry & Counter)' },
        next: 'd6_gate_1',
      },
      {
        label: 'Menyendiri di pinggir lapangan untuk menenangkan fokus sendirian',
        setFlag: { day6Choice: 'solo' },
        dailyBuff: { bonusHp: 25, label: 'Fokus Mandiri (+25 Max HP)' },
        next: 'd6_gate_1',
      },
    ],
  },
  d6_gate_1: {
    id: 'd6_gate_1',
    day: 6,
    dayLabel: 'Hari 6 — Sabtu',
    phaseLabel: 'After Bell • Event ⚡ TAG-TEAM! Salsa (Twin Jurus)',
    scene: 'sunset_gate',
    speaker: 'Salsa Kirana Putri',
    speakerId: 'salsa',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'salsa', position: 'right', expression: 'serious', active: true },
    ],
    text: 'Duo Algojo Taruna Hitam mencoba menerobos ke arah panggung P5! Salsa langsung melompat masuk ke arena di sisi Brian: "Jangan harap kalian bisa sentuh panggung sekolah gue! Brian, ayo—Twin Jurus!"',
    triggerCombatDay: 6,
  },
  d6_post_combat: {
    id: 'd6_post_combat',
    day: 6,
    dayLabel: 'Hari 6 — Sabtu',
    phaseLabel: 'Pasca-Duel • Panggung Selamat',
    scene: 'sunset_gate',
    speaker: 'Salsa Kirana Putri',
    speakerId: 'salsa',
    characters: [
      { id: 'brian', position: 'left', expression: 'smirk', active: false },
      { id: 'salsa', position: 'right', expression: 'happy', active: true },
    ],
    text: '(Tos kepalan tangan dengan Brian) "Mantap! Panggung aman 100%! Besok tinggal satu langkah terakhir—Raka Mahendra."',
    triggerNightChat: 6,
  },

  // =========================================================================
  // HARI 7 (MINGGU) — LAMPION, BEL SORE, DAN GARIS TERAKHIR
  // =========================================================================
  d7_start: {
    id: 'd7_start',
    day: 7,
    dayLabel: 'Hari 7 — Minggu (Panen Karya P5 & Pentas Seni)',
    phaseLabel: 'Siang Hari • Festival SMA Nusantara Jaya',
    scene: 'festival_yard',
    speaker: 'Narator',
    characters: [
      { id: 'brian', position: 'left', expression: 'happy', active: false },
      { id: 'salsa', position: 'right', expression: 'happy', active: false },
    ],
    text: 'Lampion menyala di sepanjang halaman sekolah, bazar P5 ramai pengunjung, dan penampilan demo Pencak Silat SMA Nusantara Jaya disambut tepuk tangan meriah.',
    next: 'd7_cameo_fahri_diva',
  },
  d7_cameo_fahri_diva: {
    id: 'd7_cameo_fahri_diva',
    day: 7,
    dayLabel: 'Hari 7 — Minggu (Panen Karya P5 & Pentas Seni)',
    phaseLabel: '★ Cameo Spesial • Stan Dokumentasi Bazar P5',
    scene: 'festival_night',
    speaker: 'Fahri Akbar Indratama & Diva Rahma Novitasari',
    speakerId: 'fahri',
    characters: [
      { id: 'fahri', position: 'left', expression: 'normal', active: true },
      { id: 'diva', position: 'right', expression: 'normal', active: true },
    ],
    text: 'Fahri Akbar Indratama tersenyum bangga: "Keren penampilan silatnya barusan, Yan. Jaga baik-baik nama SMA Nusantara Jaya." Diva Rahma Novitasari menambahkan ramah: "Semangat terus ya, Brian! Jangan lupa jaga kesehatan juga—kami berdua dukung dari pinggir lapangan."',
    next: 'd7_raka_1',
  },
  d7_raka_1: {
    id: 'd7_raka_1',
    day: 7,
    dayLabel: 'Hari 7 — Minggu (Panen Karya P5 & Pentas Seni)',
    phaseLabel: 'After Bell • Gerbang Senja (FINAL BOSS)',
    scene: 'sunset_gate',
    speaker: 'Raka Mahendra',
    speakerId: 'raka',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: false },
      { id: 'raka', position: 'right', expression: 'serious', active: true },
    ],
    text: '(Berdiri tegak di bawah cahaya senja saat bel sore berbunyi) "Jadi lo Brian Pratama. Lumayan juga lo bisa bertahan sampai hari terakhir. Tapi reputasi SMK Taruna Karya nggak bakal gue biarin jatuh cuma gara-gara satu anak pindahan."',
    next: 'd7_final_choice',
  },
  d7_final_choice: {
    id: 'd7_final_choice',
    day: 7,
    dayLabel: 'Hari 7 — Minggu (Panen Karya P5 & Pentas Seni)',
    phaseLabel: 'Keputusan Kunci Chapter 1 • Gerbang Senja',
    scene: 'sunset_gate',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: true },
      { id: 'raka', position: 'right', expression: 'serious', active: false },
    ],
    text: '"Festival ini buat anak-anak yang udah kerja keras berminggu-minggu, Raka. Gue nggak bakal biarin lo rusak acara mereka." Di belakang Brian, Nadia dan Salsa siap melangkah maju.',
    choices: [
      {
        label: 'Maju Bersama Tim — Bertarung berdampingan dengan Nadia & Salsa (⚡ TAG-TEAM!)',
        setFlag: { day7TeamMode: 'team' },
        next: 'd7_fight_team',
      },
      {
        label: 'Hadapi Sendirian — Minta teman-teman mundur dan hadapi Raka 1 lawan 1',
        setFlag: { day7TeamMode: 'solo' },
        next: 'd7_fight_solo',
      },
    ],
  },
  d7_fight_team: {
    id: 'd7_fight_team',
    day: 7,
    dayLabel: 'Hari 7 — Minggu (Panen Karya P5 & Pentas Seni)',
    phaseLabel: 'After Bell • FINAL BOSS DUEL (⚡ TAG-TEAM! Nadia & Salsa)',
    scene: 'sunset_gate',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: true },
      { id: 'raka', position: 'right', expression: 'serious', active: false },
    ],
    text: '"Gue nggak sendirian di sekolah ini, Raka! Nadia, Salsa—ayo kita jaga Gerbang Senja sama-sama!"',
    triggerCombatDay: 7,
  },
  d7_fight_solo: {
    id: 'd7_fight_solo',
    day: 7,
    dayLabel: 'Hari 7 — Minggu (Panen Karya P5 & Pentas Seni)',
    phaseLabel: 'After Bell • FINAL BOSS DUEL (Solo Skill Brian)',
    scene: 'sunset_gate',
    speaker: 'Brian',
    speakerId: 'brian',
    characters: [
      { id: 'brian', position: 'left', expression: 'serious', active: true },
      { id: 'raka', position: 'right', expression: 'serious', active: false },
    ],
    text: '"Biar gue yang beresin ini satu lawan satu. Kalian jaga panggung festival di depan. Maju, Raka."',
    triggerCombatDay: 7,
  },
  d7_post_duel_raka: {
    id: 'd7_post_duel_raka',
    day: 7,
    dayLabel: 'Hari 7 — Minggu (Panen Karya P5 & Pentas Seni)',
    phaseLabel: 'Pasca-Duel • Gerbang Belakang Senja',
    scene: 'sunset_gate',
    speaker: 'Raka Mahendra',
    speakerId: 'raka',
    characters: [
      { id: 'brian', position: 'left', expression: 'injured', active: false },
      { id: 'raka', position: 'right', expression: 'defeated', active: true },
    ],
    text: '(Jatuh berlutut dengan napas memburu, lalu menyeringai tipis) "Sialan... telak banget pukulan lo, Brian. Oke, gue pegang omongan gue. Mulai hari ini, Taruna Hitam mundur—SMA Nusantara Jaya aman."',
    triggerEndingWin: true,
  },
};

export const DAY_START_NODE = {
  1: 'd1_home_1',
  2: 'd2_class_1',
  3: 'd3_class_1',
  4: 'd4_start',
  5: 'd5_class_1',
  6: 'd6_start',
  7: 'd7_start',
};

export const ENDINGS = {
  gerbang_senja_utuh: {
    id: 'gerbang_senja_utuh',
    tag: '★ True Ending Chapter 1 • Canon',
    isCanon: true,
    title: 'Gerbang Senja yang Utuh',
    cgImage: '/assets/bg-festival-night.jpg',
    description:
      'Raka Mahendra mengakui kekalahannya dan menarik mundur seluruh anggota Taruna Hitam. Panen Karya P5 & Pentas Seni berjalan sukses hingga malam puncak. Brian berdiri di depan gerbang senja bersama Nadia, Salsa, Dimas, dan Reno—resmi diangkat sebagai Wakil Kapten Ekskul Pencak Silat menuju Chapter 2: Gema Gelanggang.',
    hint: 'Pilih "Maju Bersama Tim" pada Hari 7 dan menangkan duel melawan Raka Mahendra.',
  },
  langkah_sendiri: {
    id: 'langkah_sendiri',
    tag: 'Alternate Ending • Lone Wolf',
    title: 'Langkah Sendiri (Lone Wolf)',
    cgImage: '/assets/bg-sunset-gate.jpg',
    description:
      'Brian menumbangkan Raka Mahendra seorang diri di bawah langit jingga. Sebelum sorak siswa berdatangan dari halaman festival, ia merapikan kerah seragamnya dan berjalan pulang sendirian—meninggalkan legenda murid pindahan kelas 11-A yang tak terkalahkan.',
    hint: 'Pilih "Hadapi Sendirian" pada Hari 7 dan menangkan duel melawan Raka Mahendra.',
  },
  detention_bad: {
    id: 'detention_bad',
    tag: 'Bad Ending',
    title: 'Detention After Bell',
    cgImage: '/assets/bg-sunset-gate-rain.jpg',
    description:
      'Serangan beruntun Raka menembus pertahanan Brian sebelum guru piket membubarkan kerumunan. Festival terpaksa dihentikan lebih awal dan Senin paginya Brian dipanggil ke ruang BK sambil bertekad melatih kembali refleksnya.',
    hint: 'Kalah melawan Raka Mahendra pada duel penentu di Hari ke-7.',
  },
};

export function evaluateEnding(storyFlags, wonFinal) {
  if (!wonFinal) {
    return ENDINGS.detention_bad;
  }
  if (storyFlags?.day7TeamMode === 'solo') {
    return ENDINGS.langkah_sendiri;
  }
  return ENDINGS.gerbang_senja_utuh;
}
