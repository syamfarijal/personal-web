export type Locale = 'en' | 'id';

export interface EducationItem {
  school: string;
  period: string;
  major?: string;
  statusNote?: string;
}

export interface ProjectItem {
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  tabLabel: string;
  subtitle: string;
  icon: 'spreadsheet' | 'pen' | 'laptop' | 'home';
  items: string[];
}

export interface ExperienceItem {
  role: string;
  context: string;
  duration: string;
  summary: string;
  highlights: string[];
}

export interface InterestItem {
  title: string;
  note: string;
  icon: 'tv' | 'gamepad' | 'code' | 'book';
}

export interface ProfileContent {
  metaTitle: string;
  metaDescription: string;
  nav: {
    about: string;
    works: string;
    education: string;
    experience: string;
    skills: string;
    personal: string;
    contact: string;
    menuAria: string;
    langSwitchAria: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    intro: string;
    ctaExperience: string;
    ctaSkills: string;
    ctaResume: string;
    factBackgroundLabel: string;
    factBackgroundValue: string;
    factDirectionLabel: string;
    factDirectionValue: string;
    photoAlt: string;
    captionLeft: string;
    captionRight: string;
  };
  about: {
    kicker: string;
    heading: string;
    paragraphs: string[];
    goals: {
      label: string;
      title: string;
      jpNote?: string;
      description: string;
    }[];
    japanFocus: {
      kicker: string;
      title: string;
      targetBadge: string;
      items: {
        label: string;
        desc: string;
      }[];
    };
    provenance: {
      kicker: string;
      title: string;
      lead: string;
      quote: string;
      practices: string[];
    };
  };
  works: {
    kicker: string;
    heading: string;
    lead: string;
    items: ProjectItem[];
  };
  education: {
    kicker: string;
    heading: string;
    lead: string;
    items: EducationItem[];
  };
  experience: {
    kicker: string;
    heading: string;
    lead: string;
    items: ExperienceItem[];
  };
  skills: {
    kicker: string;
    heading: string;
    lead: string;
    allTab: string;
    filterAria: string;
    categories: SkillCategory[];
  };
  personal: {
    kicker: string;
    heading: string;
    intro: string;
    photoAlt: string;
    photoCaption: string;
    interests: InterestItem[];
    honestNote: {
      eyebrow: string;
      title: string;
      body: string;
    };
  };
  contact: {
    kicker: string;
    heading: string;
    description: string;
    copyLabel: string;
    copiedLabel: string;
    copyAria: string;
    whatsappLabel: string;
    resumeLabel: string;
    location: string;
    footerNote: string;
    backToTop: string;
  };
}

export const identity = {
  fullName: 'Ahmad Syam Farijal Hammi',
  shortName: 'Syam Farijal',
  nickname: 'Syam',
  email: 'syamfarijal@gmail.com',
  phoneDisplay: '+62 878-1695-8896',
  phoneRaw: '+6287816958896',
  whatsappUrl: 'https://wa.me/6287816958896',
  resumeUrl: '/resume-syam.pdf',
};

export const profiles: Record<Locale, ProfileContent> = {
  en: {
    metaTitle: `${identity.shortName} — Personal Portfolio`,
    metaDescription:
      'Personal portfolio of Ahmad Syam Farijal Hammi (Syam) — hospitality-minded, creative, and organized, with experience in freelance graphic design, web development, and solo store management.',
    nav: {
      about: 'About',
      works: 'Selected Work',
      education: 'Education',
      experience: 'Experience',
      skills: 'Skills',
      personal: 'Personal',
      contact: 'Contact',
      menuAria: 'Toggle navigation menu',
      langSwitchAria: 'Language switcher',
    },
    hero: {
      eyebrow: `${identity.fullName} (${identity.nickname})`,
      headline: 'Learning the craft of hospitality, design, and quiet organization.',
      intro:
        "Hi, I'm Ahmad Syam Farijal Hammi—most people simply call me Syam. I enjoy building practical tools, keeping work structured, and designing clean visuals. Right now I am focused on growing in hospitality, creative work, and administration—working steadily toward my long-term dream of building a career in Japan.",
      ctaExperience: 'View Experience',
      ctaSkills: 'Explore Skills',
      ctaResume: 'Download CV (ATS)',
      factBackgroundLabel: 'Background',
      factBackgroundValue: '2 yrs Web Dev, 3 yrs Freelance Design, 6 mos Store Manager',
      factDirectionLabel: 'Direction',
      factDirectionValue: 'Hospitality, Creative & Administration',
      photoAlt:
        'Calm sunlit boutique hotel interior with warm ivory walls, oak bench, and a forest green botanical accent',
      captionLeft: 'Calm spaces, attentive work',
      captionRight: 'Hospitality-inspired craft',
    },
    about: {
      kicker: 'Perspective & Goals',
      heading: 'A little about how I work',
      paragraphs: [
        "Whether I am organizing daily spreadsheets, formatting documents, designing social media visuals, or building a small application from scratch, I care deeply about order and reliability. Running my family's store on my own taught me to take full ownership of a space and keep every detail accounted for.",
        'I bring the same calm, attentive mindset to both digital and everyday work—from sanitizing data and optimizing computer hardware to keeping a physical environment spotless and welcoming.',
      ],
      goals: [
        {
          label: 'Current Focus',
          title: 'Hospitality, Creative Work & Administration',
          description:
            'I want to deepen my experience in welcoming people, supporting smooth daily operations, and producing thoughtful visual work.',
        },
        {
          label: 'Long-Term Ambition',
          title: 'Working in Japan',
          jpNote: '日本で働くこと',
          description:
            'I am steadily studying the Japanese language and refining my craft with the long-term ambition of living and working in Japan.',
        },
      ],
      japanFocus: {
        kicker: 'Japan Readiness & Language Study',
        title: 'Step-by-step preparation for working in Japan',
        targetBadge: 'Target: JLPT N4',
        items: [
          {
            label: 'Daily Practice',
            desc: 'Consistent daily study using dedicated language apps to build listening and vocabulary fundamentals.',
          },
          {
            label: 'Reading & Writing',
            desc: 'Comfortable with Hiragana and Katakana reading. Solidifying daily sentence structures before progressing to Kanji.',
          },
          {
            label: 'Cultural Discipline',
            desc: 'Understanding Japanese workplace etiquette, punctuality, and respect for physical and administrative order.',
          },
        ],
      },
      provenance: {
        kicker: 'Core Philosophy: Provenance & Trust',
        title: 'Provenance is as essential as the job itself',
        lead: 'Trust without credibility or responsibility quickly fades. That is why I treat provenance—thorough documentation and verifiable proof—as standard practice in everything I carry out.',
        quote: '“Trust without credibility or responsibility will be in faint; provenance makes work dependable.”',
        practices: [
          'Detailed invoicing, itemized receipts, and structured expense records',
          'Before-and-after photographic documentation for physical organization and cleaning',
          'Clear daily operation logs, handovers, and Google Sheets transaction trails',
          'Traceable versioning and change notes across software code and design assets',
        ],
      },
    },
    works: {
      kicker: 'Selected Work',
      heading: 'Curated projects & digital tools',
      lead: 'Practical systems designed with genuine hospitality workflows, order, and quiet architectural aesthetics.',
      items: [
        {
          title: 'Roomio — Hotel Front-Desk Management System',
          category: 'Hospitality Desktop & Web App',
          summary:
            'A minimalist front-desk management system crafted for boutique hotels, built as a native desktop application with Tauri v2, React, TypeScript, Tailwind CSS, and local SQLite persistence.',
          highlights: [
            'Dedicated guest arrival flow with hourly or daily stay modes, suite selection, and amenity passes (Pool, Gym, Cafeteria)',
            'Full room inventory management with real-time housekeeping, maintenance, and occupancy tracking',
            'RFID keycard registry with sculpted physical card previews, zone encoding, issuance, and revocation',
            'Guest stay ledger with itemized room service billing, payment settlement modals, and folio history',
            'Local SQLite persistence with seamless browser fallback for flexible offline desktop operations',
          ],
          tags: ['Tauri v2', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'SQLite', 'Desktop App', 'Hospitality'],
        },
      ],
    },
    education: {
      kicker: 'Education',
      heading: 'Academic background & learning journey',
      lead: 'A foundation spanning multimedia design, computer science, and lifelong curiosity.',
      items: [
        {
          school: 'S1 Institut Teknologi Insan Cendekia Mandiri Sidoarjo',
          period: '2025 - 2026',
          major: 'Informatics Engineering (Teknik Informatika)',
          statusNote: 'Currently on Academic Leave (Cuti Kuliah)',
        },
        {
          school: 'SMK Pawiyatan Surabaya',
          period: '2017 - 2020',
          major: 'Multimedia',
        },
        {
          school: 'SMP Praja Mukti Surabaya',
          period: '2014 - 2017',
        },
        {
          school: 'SD Serbaguna',
          period: '2007 - 2014',
        },
      ],
    },
    experience: {
      kicker: 'Experience',
      heading: 'Hands-on work I have carried myself',
      lead: 'My background combines independent creative freelancing with running every part of a family business solo—teaching me both visual craft and day-to-day operational discipline.',
      items: [
        {
          role: 'Store Manager',
          context: 'Family Business (Solo Operations)',
          duration: '6 Months',
          summary:
            'I managed the entire store by myself as the only staff member. Because every part of the operation rested on my shoulders, I learned to stay organized, dependable, and resourceful.',
          highlights: [
            'Built my own custom Point of Sales (POS) applications tailored to daily store needs',
            'Handled cashiering, purchasing, stock inventory, and daily reporting',
            'Maintained structured financial and operational records in Google Sheets',
          ],
        },
        {
          role: 'Freelance Web Developer',
          context: 'Custom Web Apps & Practical Tools',
          duration: '2 Years',
          summary:
            'I worked independently to build responsive web applications, landing pages, and lightweight digital tools tailored to clients and personal business workflows.',
          highlights: [
            'Built custom web tools, interactive interfaces, and internal operational utilities',
            'Implemented clean frontend layouts, responsive designs, and seamless user experiences',
            'Managed end-to-end development directly from requirements to deployment and maintenance',
          ],
        },
        {
          role: 'Freelance Graphic Designer',
          context: 'E-Commerce & Social Media',
          duration: '3 Years',
          summary:
            'For three years, I worked independently with clients to create visual assets and support their online storefronts—balancing clean aesthetics with practical, everyday communication.',
          highlights: [
            'Designed social media content, promotional graphics, and storefront visuals',
            'Handled e-commerce style chatting and responsive client communication',
            'Delivered consistent layouts across Photoshop, Illustrator, Canva, and CapCut',
          ],
        },
      ],
    },
    skills: {
      kicker: 'Capabilities',
      heading: 'Skills by category',
      lead: 'Organized into the four areas where I contribute most comfortably—from structured office administration and design tools to practical apps and attentive everyday care.',
      allTab: 'All',
      filterAria: 'Filter skill categories',
      categories: [
        {
          id: 'administration',
          title: 'Administration & Office',
          tabLabel: 'Administration',
          subtitle: 'Structured records, clean formatting, and reliable daily operations.',
          icon: 'spreadsheet',
          items: [
            'Administration',
            'Microsoft Excel',
            'Microsoft Word & Word Formatting',
            'Google Sheets',
            'Google Docs',
            'Data Entry',
            'Data Sanitization',
            'Emailing',
            'Point of Sales (POS)',
          ],
        },
        {
          id: 'creative',
          title: 'Creative & Visual Design',
          tabLabel: 'Creative',
          subtitle: 'Clean layouts, social visuals, and short-form video editing.',
          icon: 'pen',
          items: [
            'Graphic Design',
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Canva',
            'CapCut',
          ],
        },
        {
          id: 'technology',
          title: 'Software & Technical',
          tabLabel: 'Technical',
          subtitle: 'Building practical apps and keeping systems running smoothly.',
          icon: 'laptop',
          items: [
            'Web App',
            'Mobile App',
            'Desktop App',
            'General Computer',
            'Hardware Optimization',
            'AI Usage',
          ],
        },
        {
          id: 'care',
          title: 'Hospitality & Practical Care',
          tabLabel: 'Hospitality',
          subtitle: 'Attention to physical spaces, order, and everyday readiness.',
          icon: 'home',
          items: [
            'Home Cleaning',
            'Inventory & Purchasing',
            'Cashier & Daily Reporting',
            'Solo Store Operations',
          ],
        },
      ],
    },
    personal: {
      kicker: 'Personal Side',
      heading: 'Beyond the desk',
      intro:
        'Outside of work, I spend my time learning, creating small tools, and enjoying stories that first inspired my interest in Japanese culture.',
      photoAlt:
        'Quiet desk still life with an open cream notebook, fountain pen, and matte forest green ceramic cup in soft morning light',
      photoCaption: 'Daily study notes, side projects, and quiet routines.',
      interests: [
        {
          title: 'Watching Anime',
          note: 'Relaxing with well-crafted storytelling and visual art.',
          icon: 'tv',
        },
        {
          title: 'Anime Games',
          note: 'Exploring worlds, art direction, and interactive design.',
          icon: 'gamepad',
        },
        {
          title: 'Making Apps',
          note: 'Building practical web, mobile, and desktop tools in my spare time.',
          icon: 'code',
        },
        {
          title: 'Learning Japanese',
          note: 'Practicing the language step by step toward working in Japan.',
          icon: 'book',
        },
      ],
      honestNote: {
        eyebrow: 'A note on how I communicate',
        title: 'Quiet with strangers, steady with teammates.',
        body: 'To be candid, speaking in public or starting conversations with strangers is still a personal weakness I am actively working on. Once I am working alongside peers and co-workers, though, I feel genuinely comfortable—open, collaborative, and easy to rely on.',
      },
    },
    contact: {
      kicker: 'Contact',
      heading: 'Let us stay in touch',
      description:
        'If you are looking for someone dependable for hospitality support, administration, creative work, or practical digital tasks, I would be glad to hear from you.',
      copyLabel: 'Copy email',
      copiedLabel: 'Copied',
      copyAria: 'Copy email address',
      whatsappLabel: 'WhatsApp',
      resumeLabel: 'Download CV (ATS)',
      location: 'Open to opportunities, aiming for Japan',
      footerNote: 'Built calmly with Astro.',
      backToTop: 'Back to top',
    },
  },

  id: {
    metaTitle: `${identity.shortName} — Portofolio Pribadi`,
    metaDescription:
      'Portofolio pribadi Ahmad Syam Farijal Hammi (Syam) — berfokus pada hospitality, pekerjaan kreatif, dan administrasi dengan pengalaman desain grafis lepas, pengembangan web, dan pengelolaan toko mandiri.',
    nav: {
      about: 'Tentang',
      works: 'Karya Pilihan',
      education: 'Pendidikan',
      experience: 'Pengalaman',
      skills: 'Keahlian',
      personal: 'Personal',
      contact: 'Kontak',
      menuAria: 'Buka atau tutup menu navigasi',
      langSwitchAria: 'Pilihan bahasa',
    },
    hero: {
      eyebrow: `${identity.fullName} (${identity.nickname})`,
      headline: 'Menekuni dunia hospitality, desain, dan ketertiban kerja.',
      intro:
        'Halo, saya Ahmad Syam Farijal Hammi—biasa dipanggil Syam. Saya senang membuat aplikasi yang praktis, menjaga alur kerja tetap teratur, dan merancang visual yang bersih. Saat ini saya berfokus mendalami hospitality, pekerjaan kreatif, dan administrasi, sembari mempersiapkan tujuan jangka panjang saya untuk bekerja di Jepang.',
      ctaExperience: 'Lihat Pengalaman',
      ctaSkills: 'Lihat Keahlian',
      ctaResume: 'Unduh CV (ATS)',
      factBackgroundLabel: 'Pengalaman',
      factBackgroundValue: '2 thn Web Dev Lepas, 3 thn Desain Grafis Lepas, 6 bln Pengelola Toko',
      factDirectionLabel: 'Fokus Saat Ini',
      factDirectionValue: 'Hospitality, Kreatif & Administrasi',
      photoAlt:
        'Interior lobi hotel butik bernuansa gading hangat dengan bangku kayu ek, vas keramik hijau tua, dan cahaya pagi yang tenang',
      captionLeft: 'Ruang yang tenang, kerja yang teliti',
      captionRight: 'Terinspirasi ketertiban hospitality',
    },
    about: {
      kicker: 'Sudut Pandang & Tujuan',
      heading: 'Sedikit tentang cara saya bekerja',
      paragraphs: [
        'Baik saat merapikan laporan spreadsheet harian, menata format dokumen, mendesain kebutuhan media sosial, maupun membangun aplikasi kecil dari awal, saya selalu mengutamakan kerapian dan konsistensi. Mengelola toko keluarga seorang diri melatih saya untuk bertanggung jawab penuh terhadap operasional dan memastikan setiap detail tidak terlewat.',
        'Saya membawa ketenangan dan ketelitian yang sama untuk pekerjaan digital maupun pekerjaan sehari-hari—mulai dari sanitasi data dan optimasi perangkat keras komputer hingga menjaga kebersihan dan kenyamanan lingkungan kerja.',
      ],
      goals: [
        {
          label: 'Fokus Saat Ini',
          title: 'Hospitality, Pekerjaan Kreatif & Administrasi',
          description:
            'Saya ingin terus belajar dalam melayani orang dengan hangat, mendukung kelancaran administrasi harian, serta menghasilkan karya visual yang rapi.',
        },
        {
          label: 'Cita-Cita Jangka Panjang',
          title: 'Bekerja di Jepang',
          jpNote: '日本で働くこと',
          description:
            'Saya sedang tekun mempelajari bahasa Jepang dan mengasah keterampilan kerja dengan tujuan jangka panjang untuk tinggal dan berkarier di Jepang.',
        },
      ],
      japanFocus: {
        kicker: 'Kesiapan & Pembelajaran Bahasa Jepang',
        title: 'Langkah bertahap menuju impian bekerja di Jepang',
        targetBadge: 'Target: JLPT N4',
        items: [
          {
            label: 'Latihan Harian',
            desc: 'Belajar rutin setiap hari menggunakan aplikasi khusus bahasa untuk memperkuat kosakata dan pemahaman mendengar.',
          },
          {
            label: 'Membaca & Menulis',
            desc: 'Sudah menguasai pembacaan Hiragana dan Katakana. Saat ini memperkuat pemahaman pola kalimat sebelum lanjut ke Kanji.',
          },
          {
            label: 'Kedisiplinan & Etika',
            desc: 'Memahami budaya kerja Jepang yang mengutamakan ketepatan waktu, kerapian fisik, dan ketertiban administrasi.',
          },
        ],
      },
      provenance: {
        kicker: 'Prinsip Kerja: Provenance & Kepercayaan',
        title: 'Provenance sama pentingnya dengan pekerjaan itu sendiri',
        lead: 'Kepercayaan tanpa kredibilitas dan rasa tanggung jawab akan cepat pudar. Karena itu, saya membiasakan provenance—dokumentasi dan bukti yang dapat diverifikasi—sebagai standar kerja di setiap hal yang saya kerjakan.',
        quote: '“Kepercayaan tanpa kredibilitas atau rasa tanggung jawab akan mudah sirna; pembuktian dan catatan yang rapi membuat kerja dapat diandalkan.”',
        practices: [
          'Pembuatan invoice yang terperinci, struk tercatat, dan pencatatan pengeluaran rapi',
          'Dokumentasi foto sebelum dan sesudah untuk kebersihan maupun penataan ruangan fisik',
          'Catatan operasional harian, serah terima tugas, dan rekam jejak transaksi di Google Sheets',
          'Riwayat versi dan catatan perubahan yang jelas pada kode program maupun aset desain grafis',
        ],
      },
    },
    works: {
      kicker: 'Karya Pilihan',
      heading: 'Aplikasi dan solusi digital',
      lead: 'Sistem praktis yang dirancang berdasar alur kerja nyata perhotelan, ketertiban data, dan estetika arsitektur yang tenang.',
      items: [
        {
          title: 'Roomio — Hotel Front-Desk Management System',
          category: 'Hospitality Desktop & Web App',
          summary:
            'Sistem operasional meja depan (front-desk) hotel butik yang dirancang minimalis dan dibangun sebagai aplikasi desktop native menggunakan Tauri v2, React, TypeScript, Tailwind CSS, dan basis data lokal SQLite.',
          highlights: [
            'Alur check-in tamu lengkap dengan pilihan durasi harian atau per jam, pemilihan kamar, dan akses fasilitas (Kolam Renang, Gym, Kafetaria)',
            'Manajemen inventaris kamar dengan pemantauan status okupansi, housekeeping, dan pemeliharaan secara real-time',
            'Registri kartu kunci RFID dengan visualisasi kartu fisik, pengaturan izin zona, penerbitan, dan pencabutan akses',
            'Buku tamu dan tagihan terperinci untuk pesanan room service, pencatatan pembayaran, dan riwayat folio',
            'Penyimpanan data lokal berbasis SQLite dengan fallback browser untuk operasional desktop yang mandiri dan cepat',
          ],
          tags: ['Tauri v2', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'SQLite', 'Desktop App', 'Hospitality'],
        },
      ],
    },
    education: {
      kicker: 'Pendidikan',
      heading: 'Riwayat pendidikan & proses belajar',
      lead: 'Perjalanan belajar yang memadukan latar belakang multimedia, ilmu komputer, dan ketertarikan teknologi.',
      items: [
        {
          school: 'S1 Institut Teknologi Insan Cendekia Mandiri Sidoarjo',
          period: '2025 - 2026',
          major: 'Jurusan Teknik Informatika',
          statusNote: 'Sedang Cuti Kuliah',
        },
        {
          school: 'SMK Pawiyatan Surabaya',
          period: '2017 - 2020',
          major: 'Jurusan Multimedia',
        },
        {
          school: 'SMP Praja Mukti Surabaya',
          period: '2014 - 2017',
        },
        {
          school: 'SD Serbaguna',
          period: '2007 - 2014',
        },
      ],
    },
    experience: {
      kicker: 'Pengalaman',
      heading: 'Pekerjaan yang saya jalani secara langsung',
      lead: 'Pengalaman saya memadukan pekerjaan desain grafis secara mandiri dan pengelolaan seluruh operasional toko keluarga seorang diri—membentuk sisi kreatif sekaligus kedisiplinan kerja harian.',
      items: [
        {
          role: 'Pengelola Toko (Store Manager)',
          context: 'Usaha Keluarga (Operasional Mandiri)',
          duration: '6 Bulan',
          summary:
            'Saya menjalankan seluruh operasional toko seorang diri sebagai satu-satunya staf. Karena semua bagian ada di tangan saya, saya terbiasa bekerja terstruktur, sigap, dan mandiri.',
          highlights: [
            'Membuat sendiri aplikasi Point of Sales (POS) sesuai kebutuhan operasional toko harian',
            'Menangani kasir, pembelian barang (purchasing), pengecekan stok inventaris, dan laporan harian',
            'Menyusun dan menjaga dokumentasi operasional serta pencatatan di Google Sheets',
          ],
        },
        {
          role: 'Pengembang Web Lepas (Freelance Web Developer)',
          context: 'Aplikasi Web & Solusi Digital Praktis',
          duration: '2 Tahun',
          summary:
            'Saya mengerjakan pengembangan web secara mandiri, mulai dari situs web responsif, aplikasi web fungsional, hingga integrasi alat digital sesuai kebutuhan klien dan alur kerja bisnis.',
          highlights: [
            'Mengembangkan aplikasi web praktis, antarmuka responsif, dan sistem pendukung operasional',
            'Menjaga kerapian kode, performa loading, dan kemudahan penggunaan antarmuka',
            'Menangani proses perancangan hingga implementasi secara langsung dan mandiri',
          ],
        },
        {
          role: 'Desainer Grafis Lepas (Freelance)',
          context: 'E-Commerce & Media Sosial',
          duration: '3 Tahun',
          summary:
            'Selama tiga tahun bekerja secara lepas, saya membantu berbagai kebutuhan visual klien serta komunikasi toko daring—memadukan tampilan yang bersih dengan pelayanan pesan yang responsif.',
          highlights: [
            'Merancang konten media sosial, materi promosi, dan tampilan visual toko',
            'Menangani komunikasi pelanggan bergaya e-commerce (chatting) secara ramah dan jelas',
            'Mengerjakan desain menggunakan Photoshop, Illustrator, Canva, dan CapCut',
          ],
        },
      ],
    },
    skills: {
      kicker: 'Kemampuan',
      heading: 'Keahlian berdasarkan kategori',
      lead: 'Dikelompokkan ke dalam empat bidang yang paling sering saya tangani—mulai dari administrasi perkantoran dan desain visual hingga pengembangan aplikasi serta perawatan lingkungan.',
      allTab: 'Semua',
      filterAria: 'Filter kategori keahlian',
      categories: [
        {
          id: 'administration',
          title: 'Administrasi & Perkantoran',
          tabLabel: 'Administrasi',
          subtitle: 'Pencatatan rapi, pemformatan dokumen, dan operasional harian yang tertib.',
          icon: 'spreadsheet',
          items: [
            'Administrasi',
            'Microsoft Excel',
            'Microsoft Word & Pemformatan Word',
            'Google Sheets',
            'Google Docs',
            'Data Entry',
            'Sanitasi Data (Data Sanitization)',
            'Emailing',
            'Point of Sales (POS)',
          ],
        },
        {
          id: 'creative',
          title: 'Kreatif & Desain Visual',
          tabLabel: 'Kreatif',
          subtitle: 'Tata letak bersih, visual media sosial, dan penyuntingan video singkat.',
          icon: 'pen',
          items: [
            'Desain Grafis',
            'Adobe Photoshop',
            'Adobe Illustrator',
            'Canva',
            'CapCut',
          ],
        },
        {
          id: 'technology',
          title: 'Perangkat Lunak & Teknis',
          tabLabel: 'Teknis',
          subtitle: 'Membangun aplikasi praktis dan menjaga performa komputer tetap optimal.',
          icon: 'laptop',
          items: [
            'Web App',
            'Mobile App',
            'Desktop App',
            'Komputer Umum',
            'Optimasi Perangkat Keras',
            'Pemanfaatan AI',
          ],
        },
        {
          id: 'care',
          title: 'Hospitality & Perawatan Harian',
          tabLabel: 'Hospitality',
          subtitle: 'Perhatian terhadap kebersihan ruang, ketertiban, dan kesiapan operasional.',
          icon: 'home',
          items: [
            'Kebersihan Rumah (Home Cleaning)',
            'Inventaris & Pembelian (Purchasing)',
            'Kasir & Laporan Harian',
            'Operasional Toko Mandiri',
          ],
        },
      ],
    },
    personal: {
      kicker: 'Sisi Personal',
      heading: 'Di luar meja kerja',
      intro:
        'Di waktu luang, saya banyak belajar hal baru, membuat aplikasi kecil, dan menikmati karya-karya yang menumbuhkan ketertarikan saya pada budaya Jepang.',
      photoAlt:
        'Meja tenang dengan buku catatan kertas krem terbuka, pulpen, dan cangkir keramik hijau tua di bawah cahaya pagi yang lembut',
      photoCaption: 'Catatan belajar harian, proyek kecil, dan rutinitas yang tenang.',
      interests: [
        {
          title: 'Menonton Anime',
          note: 'Menikmati cerita yang kuat dan arahan visual yang rapi.',
          icon: 'tv',
        },
        {
          title: 'Game Anime',
          note: 'Menjelajahi dunia cerita, desain seni, dan pengalaman interaktif.',
          icon: 'gamepad',
        },
        {
          title: 'Membuat Aplikasi',
          note: 'Merancang aplikasi web, mobile, dan desktop yang bermanfaat di waktu luang.',
          icon: 'code',
        },
        {
          title: 'Belajar Bahasa Jepang',
          note: 'Berlatih bahasa Jepang secara bertahap menuju impian bekerja di Jepang.',
          icon: 'book',
        },
      ],
      honestNote: {
        eyebrow: 'Catatan jujur tentang cara saya berkomunikasi',
        title: 'Masih pemalu di depan umum, namun nyaman bersama rekan kerja.',
        body: 'Secara jujur, berbicara di depan umum atau memulai percakapan dengan orang asing masih menjadi kekurangan yang terus saya latih. Namun, ketika sudah bekerja bersama rekan sejawat atau tim, saya merasa sangat nyaman—terbuka, kooperatif, dan dapat diandalkan.',
      },
    },
    contact: {
      kicker: 'Kontak',
      heading: 'Mari terhubung',
      description:
        'Apabila Anda mencari seseorang yang teliti dan dapat diandalkan untuk bidang hospitality, administrasi, pekerjaan kreatif, atau kebutuhan digital praktis, saya akan sangat senang mendengar kabar dari Anda.',
      copyLabel: 'Salin email',
      copiedLabel: 'Tersalin',
      copyAria: 'Salin alamat email',
      whatsappLabel: 'WhatsApp',
      resumeLabel: 'Unduh CV (ATS)',
      location: 'Terbuka untuk peluang kerja, menuju Jepang',
      footerNote: 'Dibangun dengan tenang menggunakan Astro.',
      backToTop: 'Kembali ke atas',
    },
  },
};

export function getProfile(locale: Locale): ProfileContent {
  return profiles[locale];
}
