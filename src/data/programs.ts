import type { ProgramItem } from '../types';

export const programsData: ProgramItem[] = [
  // ==========================================
  // --- PERIODE 2024/2025 ---
  // 1. Goes To Class
  // 2. Study Banding
  // 3. Speak Up Day
  // ==========================================
  {
    id: 'goes-to-class-2024',
    number: '01',
    title: 'Goes To Class 2024',
    period: '2024/2025',
    category: 'Sosialisasi & Edukasi',
    tagline: 'Mengenal PIK-R Lebih Dekat di Ruang Kelas',
    description:
      'Kegiatan Goes To Class merupakan kegiatan pengenalan PIK-R kepada siswa di kelas. Kegiatan ini bertujuan untuk memperkenalkan PIK-R, fungsi, manfaat, serta berbagai kegiatan yang dapat diikuti oleh remaja.',
    fullDescription:
      'Melalui format interaktif dan santai, tim PIK-R mengunjungi kelas-kelas untuk memberikan wawasan seputar pentingnya kesehatan mental remaja, kesehatan reproduksi, serta peran konselor sebaya. Siswa diajak berdialog terbuka mengenai tantangan keseharian remaja di era digital dan bagaimana PIK-R hadir sebagai safe space terpercaya.',
    coverImage: '/images/goes-to-class/goes-to-class-1.jpg',
    galleryImages: [
      '/images/goes-to-class/goes-to-class-2.jpg',
      '/images/goes-to-class/goes-to-class-3.jpg',
    ],
    objectives: [
      'Mengenalkan profil, visi-misi, dan program kerja unggulan PIK-R kepada seluruh siswa.',
      'Membangun kesadaran pentingnya peer-counseling (konseling sebaya) di lingkungan sekolah.',
      'Menyaring minat dan bakat siswa yang ingin bergabung menjadi konselor dan pengurus aktif.',
    ],
    highlights: [
      'Sesi Ice Breaking interaktif & kuis mitos vs fakta seputar remaja.',
      'Sesi curhat anonim (Q&A box) dengan respons empatik dari konselor sebaya.',
      'Pembagian merchandise edukatif & booklet panduan self-care.',
    ],
    insights: [
      'Antusiasme siswa sangat tinggi saat materi dikemas dengan bahasa santai dan tidak menggurui.',
      'Banyak siswa yang merasa lebih nyaman berbicara dengan teman sebaya dibandingkan figur otoritas.',
    ],
    date: 'Oktober 2024',
    themeColor: 'indigo',
    stats: [
      { label: 'Kelas Dikunjungi', value: '12 Kelas' },
      { label: 'Total Siswa Terjangkau', value: '400+ Siswa' },
      { label: 'Indeks Kepuasan', value: '98%' },
    ],
  },
  {
    id: 'study-banding-2024',
    number: '02',
    title: 'Study Banding PIK-R',
    period: '2024/2025',
    category: 'Pengembangan & Kolaborasi',
    tagline: 'Sharing Ideas, Growing Together!',
    description:
      'Kegiatan Study Banding antara PIK-R SMA Negeri 99 Jakarta dan PIK-R SMK Jakarta Pusat 1 sebagai sarana bertukar pengalaman, wawasan, serta inovasi dalam pengelolaan program konseling remaja.',
    fullDescription:
      'Study Banding resmi mempertemukan pengurus PIK-R SMA Negeri 99 Jakarta (G-FORT) dan PIK-R SMK Jakarta Pusat 1. Agenda kegiatan mencakup Focus Group Discussion (FGD), benchmarking struktur organisasi, workshop konseling sebaya ramah remaja, serta pertukaran best practices dalam menciptakan program kerja yang kreatif dan berdampak nyata di lingkungan sekolah.',
    coverImage: '/images/study-banding/study-banding-1.jpg',
    galleryImages: [
      '/images/study-banding/study-banding-2.jpg',
      '/images/study-banding/study-banding-4.jpg',
    ],
    objectives: [
      'Membangun sinergi dan kolaborasi antara PIK-R SMA Negeri 99 Jakarta dan PIK-R SMK Jakarta Pusat 1.',
      'Bertukar ide dan best practices terkait inovasi program kerja konseling sebaya.',
      'Meningkatkan kapasitas kepemimpinan, wawasan, dan keakraban antar-pengurus PIK-R lintas sekolah.',
    ],
    highlights: [
      'Sesi Sharing Session "Sharing Ideas, Growing Together!" antar-pengurus.',
      'Diskusi manajemen program kerja, media sosial edukatif, dan ruang konseling inklusif.',
      'Foto bersama delegasi dan pembina di lingkungan SMA Negeri 99 Jakarta.',
    ],
    insights: [
      'Kolaborasi lintas sekolah membuka perspektif baru dalam mendekati permasalahan remaja secara kreatif.',
      'Pertukaran metode konseling sebaya memperkaya referensi layanan konseling di masing-masing sekolah.',
    ],
    date: 'Desember 2024',
    isFeatured: true,
    themeColor: 'cyan',
    stats: [
      { label: 'Lokasi', value: 'SMAN 99 Jkt' },
      { label: 'Waktu Kegiatan', value: '08.00–13.00' },
      { label: 'Kolaborasi', value: 'SMAN 99 × SMK JP 1' },
    ],
  },
  {
    id: 'speak-up-day-2025',
    number: '03',
    title: 'Speak Up Day 2025',
    period: '2024/2025',
    category: 'Program Kerja Lintas Sekolah',
    tagline: 'Speak Up. Share Ideas. Inspire Others.',
    description:
      'Speak Up Day 2025 merupakan program kerja lintas sekolah yang menjadi ruang bagi remaja untuk menyampaikan ide, pendapat, pengalaman, dan aspirasi melalui kegiatan yang interaktif dan inspiratif.',
    fullDescription:
      'Sebagai flagship event periode 2024/2025, Speak Up Day mengundang ratusan remaja lintas sekolah untuk berani bersuara mengenai isu-isu krusial seperti anti-bullying, literasi digital, resiliensi mental, dan pengembangan diri. Menghadirkan talkshow inspiratif, panggung ekspresi orasi remaja, serta workshop pembuatan kampanye positif.',
    coverImage: '/images/speak-up-day/speak-up-day-1.jpg',
    galleryImages: [],
    objectives: [
      'Memberikan panggung inklusif bagi remaja untuk mengekspresikan gagasan dan solusi kreatif.',
      'Membangun jejaring solidaritas generasi muda anti-perundungan di lintas instansi sekolah.',
      'Meningkatkan keterampilan public speaking dan advokasi sosial di kalangan siswa.',
    ],
    highlights: [
      'Talkshow Utama: "Remaja Berdaya di Tengah Arus Digital" bersama narasumber inspiratif.',
      'Youth Voice Showcase: Orasi & sharing session 10 perwakilan siswa dari berbagai sekolah.',
      'Ikrar Bersama & Wall of Commitment: Ratusan tanda tangan janji anti-bullying.',
    ],
    insights: [
      'Ketika remaja diberikan rasa aman untuk bersuara, ide-ide transformatif luar biasa bermunculan.',
      'Kolaborasi lintas sekolah memperkuat gaung gerakan ramah remaja di skala yang jauh lebih luas.',
    ],
    date: 'Februari 2025',
    isFeatured: true,
    themeColor: 'purple',
  },

  // ==========================================
  // --- PERIODE 2025/2026 ---
  // 1. Goes To Class 2025
  // 2. Sekolah Bersinar
  // 3. Kolaborasi PIK-R × OSIS
  // ==========================================
  {
    id: 'goes-to-class-2025',
    number: '01',
    title: 'Goes To Class 2025',
    period: '2025/2026',
    category: 'Edukasi & Sosialisasi',
    tagline: 'Generasi Baru, Spirit Baru: Terhubung Lebih Dalam',
    description:
      'Kegiatan Goes To Class kembali dilaksanakan sebagai bentuk pengenalan dan edukasi PIK-R kepada siswa. Kegiatan ini menjadi salah satu langkah untuk memperluas pemahaman siswa mengenai PIK-R serta mengajak lebih banyak remaja untuk berpartisipasi.',
    fullDescription:
      'Pada periode kepengurusan 2025/2026, Goes To Class diperbarui dengan modul interaktif berbasis gamifikasi dan simulasi studi kasus nyata. Mengangkat tema kesehatan mental, manajemen stres akademik, dan cara mengenali sinyal butuh bantuan pada sahabat terdekat.',
    coverImage: '/images/goes-to-class/goes-to-class-2025-1.jpg',
    galleryImages: [
      '/images/goes-to-class/goes-to-class-2025-2.jpg',
      '/images/goes-to-class/goes-to-class-2025-3.jpg',
    ],
    objectives: [
      'Menyosialisasikan layanan PIK-R kepada seluruh peserta didik angkatan baru dan lama.',
      'Mengedukasi teknik manajemen stres belajar dan pertolongan pertama psikologis (P3P) sederhana.',
      'Merekrut relawan konselor sebaya generasi penerus 2025/2026.',
    ],
    highlights: [
      'Interactive Workshop: "Coping Mechanism Sehat Menghadapi Ujian & Tugas".',
      'Mini Quiz Live & Kahoot interaktif berhadiah piagam ramah remaja.',
      'Peluncuran booklet digital "Panduan Cerdas Remaja Berkarakter".',
    ],
    insights: [
      'Format gamifikasi membuat pemahaman siswa meningkat lebih cepat dan suasana kelas sangat aktif.',
      'Kehadiran alumni konselor memberikan role-model inspiratif yang nyata bagi adik kelas.',
    ],
    date: 'September 2025',
    themeColor: 'indigo',
    stats: [
      { label: 'Kelas Terjangkau', value: '15 Kelas' },
      { label: 'Pendaftar Baru', value: '65 Calon Anggota' },
      { label: 'Feedback Positif', value: '99%' },
    ],
  },
  {
    id: 'sekolah-bersinar-2025',
    number: '02',
    title: 'Sekolah Bersinar',
    period: '2025/2026',
    category: 'Edukasi & Lingkungan Sekolah',
    tagline: 'Sekolah Bersih, Sehat, Inklusif, dan Ramah Remaja',
    description:
      'Sekolah Bersinar merupakan kegiatan yang bertujuan untuk menciptakan lingkungan sekolah yang lebih positif melalui edukasi, kampanye, dan kegiatan yang melibatkan siswa secara aktif.',
    fullDescription:
      'Program Sekolah Bersinar menggabungkan aksi nyata kebersihan lingkungan, kampanye gaya hidup sehat, zona pojok baca edukasi PIK-R, serta penanaman budaya saling mengapresiasi antar-siswa. Dirancang untuk mewujudkan ekosistem sekolah yang bersahabat, bebas diskriminasi, dan penuh energi positif.',
    coverImage: '/images/sekolah-bersinar/sekolah-bersinar-1.jpg',
    galleryImages: [
      '/images/sekolah-bersinar/sekolah-bersinar-2.jpg',
    ],
    objectives: [
      'Menciptakan ruang belajar yang ramah anak, bersih, dan mendukung kesehatan fisik serta mental.',
      'Menggelar kampanye aksi peduli sesama melalui "Pojok Kebaikan" di area sekolah.',
      'Mendorong kolaborasi lintas kelas dalam menjaga harmoni dan keindahan lingkungan sekolah.',
    ],
    highlights: [
      'Aksi Mural Kebaikan: Dinding inspirasi penuh kalimat motivasi karya siswa.',
      'Pojok Edukasi & Baca: Penyediaan pojok santai berisi buku edukasi remaja dan flyer kesehatan.',
      'Gerakan "Senyum, Sapa, Sahabat": Kampanye keramahan harian di gerbang sekolah.',
    ],
    insights: [
      'Lingkungan fisik yang nyaman dan estetik berdampak langsung pada penurunan tingkat stres siswa.',
      'Keterlibatan aktif siswa dalam mendekorasi ruang sekolah menumbuhkan rasa kepemilikan yang kuat.',
    ],
    date: 'November 2025',
    themeColor: 'emerald',
    stats: [
      { label: 'Area Sekolah Direvitalisasi', value: '4 Zona' },
      { label: 'Karya Poster & Mural', value: '30+ Karya' },
      { label: 'Siswa Berpartisipasi', value: '500+ Siswa' },
    ],
  },
  {
    id: 'kolaborasi-pikr-osis-2026',
    number: '03',
    title: 'Kolaborasi PIK-R × OSIS',
    period: '2025/2026',
    category: 'Kolaborasi Organisasi',
    tagline: 'PIK-R × OSIS: Sinergi Kuat untuk Siswa Hebat',
    description:
      'Kegiatan kolaborasi antara PIK-R dan OSIS sebagai bentuk sinergi antarorganisasi siswa dalam menciptakan program dan kegiatan yang positif, kreatif, dan bermanfaat bagi seluruh siswa.',
    fullDescription:
      'Menyatukan kekuatan representatif OSIS dan keahlian edukasi-empati PIK-R, program kolaborasi ini melahirkan inisiatif terintegrasi: Pekan Integritas Siswa, posko konseling di setiap festival sekolah, serta podcast bersama yang mengulas topik-topik hangat di kalangan remaja sekolah.',
    coverImage: '/images/kolaborasi-osis/kolaborasi-1.jpg',
    galleryImages: [
      '/images/kolaborasi-osis/kolaborasi-2.jpg',
      '/images/kolaborasi-osis/kolaborasi-3.jpg',
    ],
    objectives: [
      'Memperkuat sinergi dan koordinasi antarorganisasi siswa intra-sekolah.',
      'Mengintegrasikan layanan konseling dan edukasi karakter ke dalam setiap event akbar sekolah.',
      'Membuat program kolaboratif berkelanjutan yang menjangkau seluruh ekstrakurikuler.',
    ],
    highlights: [
      'Peluncuran Podcast Kolaborasi: "Obrolan Remaja Bermakna".',
      'Booth Konseling & Chill Zone terpadu pada Pentas Seni dan Classmeeting.',
      'Deklarasi Kampanye Anti-Bullying Bersama Pengurus OSIS & MPK.',
    ],
    insights: [
      'Sinergi organisasi menghilangkan sekat sektoral dan melipatgandakan dampak positif ke siswa.',
      'Dukungan OSIS mempercepat sosialisasi program PIK-R ke seluruh lapisan kelas.',
    ],
    date: 'Januari 2026',
    themeColor: 'purple',
    coOrg: {
      name: 'OSIS (Organisasi Siswa Intra Sekolah)',
      description: 'Badan eksekutif kesiswaan tertinggi sekolah pelopor kegiatan kesiswaan positif.',
      collaborationTitle: 'Sinergi PIK-R × OSIS',
    },
    stats: [
      { label: 'Program Bersama', value: '4 Agenda' },
      { label: 'Episode Podcast', value: '6 Tayangan' },
      { label: 'Jangkauan Siswa', value: '100% Sekolah' },
    ],
  },
];
