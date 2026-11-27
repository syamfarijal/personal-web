export type Locale = 'en' | 'id';

export interface EducationItem {
  school: string;
  period: string;
  major?: string;
  statusNote?: string;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  desc: string;
}

export interface ProjectItem {
  slug: string;
  featured?: boolean;
  hasCaseStudy?: boolean;
  caseStudyRoute?: 'roomio' | 'moneta' | 'expense-tracker';
  externalUrl?: string;
  externalLabel?: string;
  mediaType?: 'desktop' | 'mobile';
  secondaryImage?: string;
  title: string;
  shortTitle: string;
  category: string;
  filterKey: 'app' | 'operations' | 'design';
  filterKeys?: ('app' | 'operations' | 'design')[];
  year: string;
  role: string;
  summary: string;
  impact: string;
  coverImage: string;
  coverAlt: string;
  highlights: string[];
  tags: string[];
}

export interface CaseStudyContent {
  backLabel: string;
  badge: string;
  overviewKicker: string;
  overviewHeading: string;
  challengeTitle: string;
  challengeBody: string;
  solutionTitle: string;
  solutionBody: string;
  demoCaption: string;
  highlightsTitle: string;
  stackTitle: string;
  galleryTitle: string;
  galleryHint: string;
  meta: {
    platformLabel: string;
    platformValue: string;
    databaseLabel: string;
    databaseValue: string;
    roleLabel: string;
    roleValue: string;
    domainLabel: string;
    domainValue: string;
  };
  gallery: ProjectScreenshot[];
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
  pages: {
    work: { title: string; description: string };
    roomio: { title: string; description: string };
    moneta: { title: string; description: string };
    expenseTracker: { title: string; description: string };
    about: { title: string; description: string };
    contact: { title: string; description: string };
  };
  nav: {
    home: string;
    work: string;
    about: string;
    contact: string;
    resume: string;
    menuAria: string;
    langSwitchAria: string;
    skipToContent: string;
  };
  hero: {
    availabilityBadge: string;
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    intro: string;
    ctaWork: string;
    ctaAbout: string;
    ctaResume: string;
    stats: {
      value: string;
      label: string;
    }[];
    photoAlt: string;
    captionLeft: string;
    captionRight: string;
  };
  homeSections: {
    bentoKicker: string;
    bentoHeading: string;
    spotlightKicker: string;
    spotlightHeading: string;
    spotlightCta: string;
    spotlightAllWork: string;
    capabilitiesKicker: string;
    capabilitiesHeading: string;
    capabilitiesCta: string;
    ctaBannerKicker: string;
    ctaBannerHeading: string;
    ctaBannerDesc: string;
    ctaBannerPrimary: string;
    ctaBannerSecondary: string;
  };
  about: {
    kicker: string;
    heading: string;
    lead: string;
    storyKicker: string;
    paragraphs: string[];
    locationCard: {
      kicker: string;
      currentLabel: string;
      currentValue: string;
      preferredLabel: string;
      preferredAreas: string[];
      openNote: string;
    };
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
      currentStatus?: {
        label: string;
        source: string;
        progress: number;
        statusText: string;
        date: string;
      };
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
    filterAll: string;
    filters: { key: 'app' | 'operations' | 'design'; label: string }[];
    readCaseStudy: string;
    items: ProjectItem[];
    roomioCaseStudy: CaseStudyContent;
    monetaCaseStudy: CaseStudyContent;
    expenseTrackerCaseStudy: CaseStudyContent;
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
    responseTime: string;
    footerNote: string;
    backToTop: string;
    form: {
      kicker: string;
      heading: string;
      nameLabel: string;
      namePlaceholder: string;
      topicLabel: string;
      topics: string[];
      messageLabel: string;
      messagePlaceholder: string;
      sendEmail: string;
      sendWhatsapp: string;
    };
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
  resumeUrl: '/documents/resume-syam.pdf',
  resumeUrls: {
    en: '/documents/resume-syam.pdf',
    id: '/documents/resume-syam-id.pdf',
  },
  cvUrls: {
    en: '/documents/cv-syam-complete.pdf',
    id: '/documents/cv-syam-complete-id.pdf',
  },
  locationShort: 'Bogor, West Java, Indonesia',
  locationFull: 'Gunung Putri, Bogor, West Java 16966, Indonesia',
  preferredLocations: ['Greater Jakarta (Jabodetabek)', 'Surabaya', 'Sidoarjo', 'Remote'],
  ogImage: '/images/hospitality-hero.jpg',
};

export const profiles: Record<Locale, ProfileContent> = {
  en: {
    metaTitle: `${identity.shortName} — Hospitality, Design & Digital Systems Portfolio`,
    metaDescription:
      'Portfolio of Ahmad Syam Farijal Hammi (Syam) — bridging boutique hospitality operations, graphic design, administration, and practical desktop/web software. Working toward a career in Japan.',
    pages: {
      work: {
        title: `Selected Work — ${identity.shortName}`,
        description:
          'Explore projects by Ahmad Syam Farijal Hammi including Roomio (Tauri v2 + SQLite Hotel Front-Desk System) and Moneta (Expo + SQLite Mobile POS App).',
      },
      roomio: {
        title: `Roomio Case Study — Hotel Front-Desk System | ${identity.shortName}`,
        description:
          'Deep-dive case study of Roomio, a minimalist boutique hotel front-desk desktop application built with Tauri v2, React 19, TypeScript, Tailwind CSS v4, and local SQLite.',
      },
      moneta: {
        title: `Moneta Case Study — Offline-First Mobile POS App | ${identity.shortName}`,
        description:
          'Deep-dive case study of Moneta, an offline-first retail Point of Sales mobile application built with Expo SDK 58, React Native, TypeScript, Expo Router, Expo Camera GTIN scanning, and local SQLite.',
      },
      expenseTracker: {
        title: `Daily Expense Tracker — Google Sheets Template | ${identity.shortName}`,
        description:
          'Explore the minimalist dual-currency daily expense tracker template crafted in Google Sheets by Ahmad Syam Farijal Hammi. Built with category rollups, live budget burn-rate indicators, and audit-ready receipt reconciliation.',
      },
      about: {
        title: `About & Experience — ${identity.shortName}`,
        description:
          'Learn about Ahmad Syam Farijal Hammi (Syam): experience across solo store management, freelance web development & graphic design, JLPT N4 / JFT-Basic A2 Japan readiness, education, and skills.',
      },
      contact: {
        title: `Contact — ${identity.shortName}`,
        description:
          'Get in touch with Ahmad Syam Farijal Hammi (Syam) for hospitality operations, administration, graphic design, or practical digital application opportunities.',
      },
    },
    nav: {
      home: 'Home',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      resume: 'CV (ATS)',
      menuAria: 'Toggle navigation menu',
      langSwitchAria: 'Language switcher',
      skipToContent: 'Skip to main content',
    },
    hero: {
      availabilityBadge: 'Open to opportunities · Aiming for Japan',
      eyebrow: `${identity.fullName} (${identity.nickname})`,
      headline: 'Crafting calm systems for',
      headlineAccent: 'hospitality, design & order.',
      intro:
        "I'm Ahmad Syam Farijal Hammi—most people call me Syam. I build practical digital tools, design clean visuals, and run structured daily operations, steadily preparing for my long-term career in Japan.",
      ctaWork: 'Explore Selected Work',
      ctaAbout: 'About & Experience',
      ctaResume: 'Download CV (ATS)',
      stats: [
        { value: '3 yrs', label: 'Freelance Graphic Design' },
        { value: '2 yrs', label: 'Freelance Web Development' },
        { value: '6 mos', label: 'Solo Store Management' },
        { value: 'N4 / A2', label: 'JLPT N4 / JFT-Basic A2 Target' },
      ],
      photoAlt:
        'Calm sunlit boutique hotel interior with warm ivory walls, oak bench, and a forest green botanical accent',
      captionLeft: 'Calm spaces, attentive work',
      captionRight: 'Hospitality-inspired craft',
    },
    homeSections: {
      bentoKicker: 'At a Glance',
      bentoHeading: 'Order, provenance, and practical craft',
      spotlightKicker: 'Flagship Case Studies',
      spotlightHeading: 'Roomio & Moneta — Practical Systems',
      spotlightCta: 'View Full Case Study & Demo',
      spotlightAllWork: 'All Projects',
      capabilitiesKicker: 'Core Disciplines',
      capabilitiesHeading: 'Where I contribute most comfortably',
      capabilitiesCta: 'See full skills & background',
      ctaBannerKicker: 'Next Step',
      ctaBannerHeading: 'Looking for someone dependable and detail-oriented?',
      ctaBannerDesc:
        'Available for hospitality support, structured administration, visual design, or practical digital tool development.',
      ctaBannerPrimary: 'Start a Conversation',
      ctaBannerSecondary: 'Download CV (ATS)',
    },
    about: {
      kicker: 'Perspective & Story',
      heading: 'A quiet, dependable approach to every detail',
      lead: 'Blending independent creative work, practical software engineering, and solo operational ownership.',
      storyKicker: 'How I Work',
      paragraphs: [
        "Whether I am organizing daily spreadsheets, formatting documents, designing social media visuals, or building a small application from scratch, I care deeply about order and reliability. Running my family's store on my own taught me to take full ownership of a space and keep every detail accounted for.",
        'I bring the same calm, attentive mindset to both digital and everyday work—from sanitizing data and optimizing computer hardware to keeping a physical environment spotless and welcoming.',
      ],
      locationCard: {
        kicker: 'Base & Mobility',
        currentLabel: 'Current Base',
        currentValue: 'Gunung Putri, Bogor, Indonesia',
        preferredLabel: 'Preferred Work Locations',
        preferredAreas: ['Jabodetabek (Jakarta/Bogor)', 'Surabaya', 'Sidoarjo', 'Remote'],
        openNote: 'Open to on-site, hybrid, or relocation opportunities across Indonesia and abroad.',
      },
      goals: [
        {
          label: 'Current Focus',
          title: 'Hospitality, Creative Work & Administration',
          description:
            'Deepening my experience in welcoming people, supporting smooth daily operations, and producing thoughtful visual work.',
        },
        {
          label: 'Long-Term Ambition',
          title: 'Working in Japan',
          jpNote: '日本で働くこと',
          description:
            'Steadily studying the Japanese language and refining my craft with the long-term ambition of living and working in Japan.',
        },
      ],
      japanFocus: {
        kicker: 'Japan Readiness & Language Study',
        title: 'Step-by-step preparation for working in Japan',
        targetBadge: 'Target: JLPT N4 / JFT-Basic A2',
        currentStatus: {
          label: 'Currently Learning',
          source: 'Irodori: Japanese for Life in Japan (Starter A1)',
          progress: 0,
          statusText: 'Just started learning today (0%)',
          date: 'Nov 2026',
        },
        items: [
          {
            label: 'Daily Practice & Curriculum',
            desc: 'Consistent daily study using Irodori A1 materials and language apps to develop practical conversational listening and everyday vocabulary.',
          },
          {
            label: 'Reading & Writing',
            desc: 'Comfortable with Hiragana and Katakana reading. Solidifying daily sentence structures and functional expressions before progressing to Kanji.',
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
        quote:
          '“Trust without credibility or responsibility will be in faint; provenance makes work dependable.”',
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
      heading: 'Practical systems & visual craft',
      lead: 'Projects built around genuine operational workflows—combining hospitality discipline, structured data, and calm interface design.',
      filterAll: 'All Work',
      filters: [
        { key: 'app', label: 'Applications' },
        { key: 'operations', label: 'Operations & POS' },
      ],
      readCaseStudy: 'Read Case Study',
      items: [
        {
          slug: 'roomio',
          featured: true,
          hasCaseStudy: true,
          caseStudyRoute: 'roomio',
          mediaType: 'desktop',
          title: 'Roomio — Hotel Front-Desk Management System',
          shortTitle: 'Roomio Front-Desk System',
          category: 'Hospitality Desktop & Web App',
          filterKey: 'app',
          year: '2025–2026',
          role: 'Design & Full-Stack Desktop Development',
          summary:
            'A minimalist front-desk management system crafted for boutique hotels, built as a native desktop application with Tauri v2, React 19, TypeScript, Tailwind CSS v4, and local SQLite persistence.',
          impact: 'Offline-first native desktop operations with real-time room, RFID keycard, and guest folio workflows.',
          coverImage: '/images/roomio-overview.png',
          coverAlt: 'Roomio boutique hotel front-desk management dashboard showing occupancy pulse and active guests',
          highlights: [
            'Dedicated guest arrival flow with hourly or daily stay modes, suite selection, and amenity passes (Pool, Gym, Cafeteria)',
            'Full room inventory management with real-time housekeeping, maintenance, and occupancy tracking',
            'RFID keycard registry with sculpted physical card previews, zone encoding, issuance, and revocation',
            'Guest stay ledger with itemized room service billing, payment settlement modals, and folio history',
            'Local SQLite persistence with seamless browser fallback for flexible offline desktop operations',
          ],
          tags: ['Tauri v2', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'SQLite', 'Desktop App', 'Hospitality'],
        },
        {
          slug: 'moneta',
          featured: true,
          hasCaseStudy: true,
          caseStudyRoute: 'moneta',
          mediaType: 'mobile',
          secondaryImage: '/images/moneta-pos.jpg',
          title: 'Moneta — Offline-First Mobile POS & Inventory App',
          shortTitle: 'Moneta Mobile POS',
          category: 'Retail Point of Sales Mobile App',
          filterKey: 'app',
          filterKeys: ['app', 'operations'],
          year: '2026',
          role: 'UI Design & Full-Stack Mobile Development',
          summary:
            'An offline-first retail Point of Sales mobile application designed for everyday warung and small-store operations, built with Expo SDK 58, React Native, TypeScript, Expo Router, Expo Camera GTIN scanning, and local SQLite (WAL mode).',
          impact: 'Fast barcode-assisted checkout, live net-profit visibility, and zero-dependency offline SQLite ledger on Android & iOS.',
          coverImage: '/images/moneta-dashboard.jpg',
          coverAlt: 'Moneta mobile POS dashboard showing daily revenue, net profit, low-stock alerts, and 7-day sales trend',
          highlights: [
            'Camera-based EAN-13 / GTIN barcode scanner via Expo Camera for instant cashier cart addition and quick SKU lookup or registration',
            'Fast POS cashier grid with category pills, search, Tunai (cash with change calculator) & QRIS checkout, and structured digital receipts',
            'Real-time inventory control with per-item profit margin badges, low-stock / out-of-stock filters, and one-tap stock adjustments',
            'Local SQLite analytics dashboard with 7-day interactive revenue bar chart, top-selling products, and daily grouped transaction history',
            'Tactile mobile experience featuring a floating tab bar, haptic feedback, Reanimated transitions, and 6 live accent color themes',
          ],
          tags: ['Expo SDK 58', 'React Native', 'TypeScript', 'Expo Router', 'SQLite', 'Expo Camera', 'Mobile POS'],
        },
        {
          slug: 'expense-tracker',
          featured: true,
          hasCaseStudy: true,
          caseStudyRoute: 'expense-tracker',
          externalUrl: 'https://docs.google.com/spreadsheets/d/1wMoOPFRGkk-XgVknXUC5ANwDRZaRiyTy7wHNZyKyCvQ/copy',
          externalLabel: 'Make a Copy (Google Sheets)',
          mediaType: 'desktop',
          title: 'Daily Expense Tracker — Dual-Currency Template',
          shortTitle: 'Daily Expense Tracker',
          category: 'Spreadsheet System & Financial Architecture',
          filterKey: 'operations',
          filterKeys: ['operations'],
          year: '2026',
          role: 'Spreadsheet UX Design & Financial Modeling',
          summary:
            'A minimalist, calm dual-currency daily expense tracker crafted in Google Sheets (USD & IDR editions). Built with category aggregation, live budget burn-rate indicators, automated spending breakdown charts, and audit-ready receipt reconciliation.',
          impact: 'Zero-clutter daily expense tracking with instant Google Sheets duplication, retaining formulas, pill tags, and visual formatting.',
          coverImage: '/images/expense-tracker-en.png',
          coverAlt: 'Daily Expense Tracker spreadsheet dashboard showing monthly budget, remaining budget, and category spending breakdown',
          highlights: [
            'Dual-tab currency architecture: dedicated sheets for USD ($) and Indonesian Rupiah (Rp) with localized data formatting',
            'Live budget intelligence: real-time cards for Total Spent, Monthly Budget, Remaining Budget, and Daily Average Spend',
            'Automatic category roll-ups: dynamic formula aggregation showing spending totals, transaction counts, and percentage share',
            'Integrated audit trail: reimbursable expense checklists, receipt verification tags, and zero formula degradation on direct copy',
          ],
          tags: ['Google Sheets', 'Spreadsheet Architecture', 'Budgeting & P&L', 'Data Sanitization', 'Operations'],
        },
      ],
      roomioCaseStudy: {
        backLabel: 'Back to Selected Work',
        badge: 'Native Desktop App (Tauri v2 + SQLite)',
        overviewKicker: 'Case Study',
        overviewHeading: 'Designing a calm, tactile front-desk workspace for boutique hotels',
        challengeTitle: 'The Operational Challenge',
        challengeBody:
          'Many hotel front-desk tools are cluttered, slow, and dependent on constant cloud connectivity. Front-desk staff need a calm, legible interface where guest check-ins, room status, RFID keycards, and itemized charges can be handled accurately in seconds—even offline.',
        solutionTitle: 'The Architectural Approach',
        solutionBody:
          'Roomio combines a quiet hospitality-inspired UI with native desktop reliability via Tauri v2 and local SQLite storage (with automatic browser fallback). Every module—from hourly/daily arrival registration to staff shift rosters—follows clear visual hierarchy and verifiable folio logging.',
        demoCaption:
          'Live interaction recording of the Roomio native desktop application (Tauri v2 + SQLite).',
        highlightsTitle: 'Key Workflow Highlights',
        stackTitle: 'Technologies & Architecture',
        galleryTitle: 'Interface & Module Walkthrough',
        galleryHint: 'Click any screenshot to inspect full-screen',
        meta: {
          platformLabel: 'Platform',
          platformValue: 'Desktop (Tauri v2) & Web',
          databaseLabel: 'Persistence',
          databaseValue: 'Local SQLite + Fallback',
          roleLabel: 'Role',
          roleValue: 'UI Design & Engineering',
          domainLabel: 'Domain',
          domainValue: 'Boutique Hospitality',
        },
        gallery: [
          {
            src: '/images/roomio-overview.png',
            title: 'Operations Pulse & Front Desk',
            desc: 'Occupancy rate, active RFID keycards, and in-house guest ledger.',
          },
          {
            src: '/images/roomio-rooms-suites.png',
            title: 'Rooms & Suites Gallery',
            desc: 'Floor and status filtering (Available, Occupied, Housekeeping, Maintenance).',
          },
          {
            src: '/images/roomio-checkin-flow.png',
            title: 'Guest Arrival & Check-In Flow',
            desc: 'Hourly/daily stay modes, facility access passes, and live folio calculation.',
          },
          {
            src: '/images/roomio-charges-drawer.png',
            title: 'Services & Extra Charges Drawer',
            desc: 'Quick order logging for room service, dining, minibar, and cafeteria.',
          },
          {
            src: '/images/roomio-staff-shifts.png',
            title: 'Staff Rosters & Shift Management',
            desc: 'Live attendance tracking across concierge, front desk, housekeeping, and management.',
          },
        ],
      },
      monetaCaseStudy: {
        backLabel: 'Back to Selected Work',
        badge: 'Native Mobile App (Expo + SQLite)',
        overviewKicker: 'Case Study',
        overviewHeading: 'Designing a fast, offline-first mobile cashier for everyday retail stores',
        challengeTitle: 'The Operational Challenge',
        challengeBody:
          'Small retail stores and family-run shops need a Point of Sales tool that works reliably without unstable mobile data, calculates exact daily profit margins, and handles rapid barcode scanning—without bloated subscription dashboards or slow cloud syncs.',
        solutionTitle: 'The Architectural Approach',
        solutionBody:
          'Moneta runs 100% locally on-device using Expo SQLite in WAL mode with transactional stock deduction. Built with React Native 0.88, Expo Router, and Expo Camera, it pairs instant GTIN barcode scanning with a calm, high-contrast interface, haptic feedback, and 6 customizable accent themes.',
        demoCaption:
          'Live screen recording of the Moneta mobile POS application running natively on Android (Expo + SQLite).',
        highlightsTitle: 'Key Workflow Highlights',
        stackTitle: 'Technologies & Architecture',
        galleryTitle: 'Mobile Interface & Module Walkthrough',
        galleryHint: 'Click any screenshot to inspect full-screen',
        meta: {
          platformLabel: 'Platform',
          platformValue: 'Android & iOS (Expo SDK 58)',
          databaseLabel: 'Persistence',
          databaseValue: 'Local SQLite (WAL Mode)',
          roleLabel: 'Role',
          roleValue: 'UI Design & Mobile Engineering',
          domainLabel: 'Domain',
          domainValue: 'Retail Point of Sales',
        },
        gallery: [
          {
            src: '/images/moneta-dashboard.jpg',
            title: 'Daily Revenue & 7-Day Sales Trend',
            desc: 'Live turnover, net profit, restock alerts, and interactive 7-day bar chart powered by local SQLite queries.',
          },
          {
            src: '/images/moneta-analytics.jpg',
            title: 'Top Products & Recent Receipts',
            desc: 'Best-selling SKU leaderboard ranked by volume alongside quick-access recent transaction logs.',
          },
          {
            src: '/images/moneta-pos.jpg',
            title: 'POS Cashier & Product Grid',
            desc: 'Instant search, category pills, live stock indicators, and one-tap cart addition for fast checkout.',
          },
          {
            src: '/images/moneta-inventory.jpg',
            title: 'Inventory & Profit Margin Control',
            desc: 'Filter by low-stock or out-of-stock items, inspect unit margin badges, and adjust stock with a single tap.',
          },
          {
            src: '/images/moneta-history.jpg',
            title: 'Grouped Transaction History',
            desc: 'Filterable Tunai & QRIS receipts grouped by day with per-transaction net profit and receipt numbers.',
          },
          {
            src: '/images/moneta-scanner.jpg',
            title: 'GTIN / EAN-13 Barcode Scanner',
            desc: 'Expo Camera viewfinder with flashlight toggle to scan products directly into the cart or register new SKUs.',
          },
        ],
      },
      expenseTrackerCaseStudy: {
        backLabel: 'Back to Selected Work',
        badge: 'Spreadsheet Template (Google Sheets)',
        overviewKicker: 'Financial Template Showcase',
        overviewHeading: 'Designing a calm, tactile personal expense ledger with zero formula clutter',
        challengeTitle: 'The Spreadsheet Problem',
        challengeBody:
          'Most personal budgeting spreadsheets fail because they are overly intricate, visually chaotic with neon alerts, or break immediately when customized. Users need a clean, dependable tool where logging a transaction takes five seconds, budget headroom is visible at a glance, and formatting stays crisp across any screen.',
        solutionTitle: 'The Architecture & UX Approach',
        solutionBody:
          'This template applies tactile UI principles to Google Sheets. Using custom pill chips for dropdown validation, structured formula roll-ups for category totals, and a dedicated provenance checkbox for reimbursable items, it balances functional rigor with an uncluttered, distraction-free aesthetic.',
        demoCaption:
          'Full-screen preview of the Daily Expense Tracker Google Sheets template (available in USD and IDR editions).',
        highlightsTitle: 'Key Architecture & Spreadsheet Features',
        stackTitle: 'Spreadsheet Stack & Mechanics',
        galleryTitle: 'Template Sheets & Module Showcase',
        galleryHint: 'Click any screenshot to inspect full-screen without cropping',
        meta: {
          platformLabel: 'Platform',
          platformValue: 'Google Sheets & Excel',
          databaseLabel: 'Formula Engine',
          databaseValue: 'Dynamic Array Rollups',
          roleLabel: 'Role',
          roleValue: 'UX & Financial Modeling',
          domainLabel: 'Domain',
          domainValue: 'Expense & Budgeting',
        },
        gallery: [
          {
            src: '/images/expense-tracker-en.png',
            title: 'Daily Expenses — USD ($) Edition',
            desc: 'Clean dashboard with KPI cards for total spend, monthly target, remaining balance, daily average, and category bar chart.',
          },
          {
            src: '/images/expense-tracker-id.png',
            title: 'Pengeluaran Harian — IDR (Rp) Edition',
            desc: 'Localized Indonesian Rupiah edition with category pill chips, reimbursement checkboxes, and instant budget headroom calculation.',
          },
        ],
      },
    },
    education: {
      kicker: 'Education',
      heading: 'Academic background & learning journey',
      lead: 'A foundation spanning multimedia design, computer science, and lifelong curiosity.',
      items: [
        {
          school: 'S1 Institut Teknologi Insan Cendekia Mandiri Sidoarjo',
          period: '2025 – 2026',
          major: 'Informatics Engineering (Teknik Informatika)',
          statusNote: 'Currently on Academic Leave (Cuti Kuliah)',
        },
        {
          school: 'SMK Pawiyatan Surabaya',
          period: '2017 – 2020',
          major: 'Multimedia',
        },
        {
          school: 'SMP Praja Mukti Surabaya',
          period: '2014 – 2017',
        },
        {
          school: 'SD Serbaguna',
          period: '2007 – 2014',
        },
      ],
    },
    experience: {
      kicker: 'Experience',
      heading: 'Hands-on work I have carried myself',
      lead: 'Combining independent creative freelancing with running every part of a family business solo—building both visual craft and day-to-day operational discipline.',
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
      location: 'Based in Bogor · Open to Jabodetabek, Surabaya, Sidoarjo, Remote & Relocation',
      responseTime: 'Usually responds within 24 hours',
      footerNote: 'All rights reserved. Designed with calm intent and provenance.',
      backToTop: 'Back to top',
      form: {
        kicker: 'Quick Message',
        heading: 'Compose a direct note',
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Alex / Hiring Manager',
        topicLabel: 'Topic',
        topics: [
          'Hospitality & Operations Role',
          'Administration & Data Support',
          'Graphic Design / Creative Work',
          'Web or Desktop App Project',
          'General Inquiry',
        ],
        messageLabel: 'Message',
        messagePlaceholder: 'Share a brief note about the role, project, or opportunity...',
        sendEmail: 'Open in Email',
        sendWhatsapp: 'Send via WhatsApp',
      },
    },
  },

  id: {
    metaTitle: `${identity.shortName} — Portofolio Hospitality, Desain & Sistem Digital`,
    metaDescription:
      'Portofolio Ahmad Syam Farijal Hammi (Syam) — memadukan operasional hospitality, desain grafis, administrasi, dan pengembangan aplikasi desktop/web praktis. Menuju karier di Jepang.',
    pages: {
      work: {
        title: `Karya Pilihan — ${identity.shortName}`,
        description:
          'Jelajahi proyek Ahmad Syam Farijal Hammi termasuk Roomio (Sistem Front-Desk Hotel Tauri v2 + SQLite) dan Moneta (Aplikasi Kasir POS Mobile Expo + SQLite).',
      },
      roomio: {
        title: `Studi Kasus Roomio — Sistem Front-Desk Hotel | ${identity.shortName}`,
        description:
          'Studi kasus mendalam Roomio, aplikasi desktop front-desk hotel butik yang dibangun dengan Tauri v2, React 19, TypeScript, Tailwind CSS v4, dan SQLite lokal.',
      },
      moneta: {
        title: `Studi Kasus Moneta — Aplikasi Kasir POS Mobile | ${identity.shortName}`,
        description:
          'Studi kasus mendalam Moneta, aplikasi Point of Sales mobile offline-first yang dibangun dengan Expo SDK 58, React Native, TypeScript, Expo Router, pemindai barcode GTIN, dan SQLite lokal.',
      },
      expenseTracker: {
        title: `Pelacak Pengeluaran Harian — Template Google Sheets | ${identity.shortName}`,
        description:
          'Eksplorasi template pelacak pengeluaran harian dua mata uang minimalis rancangan Ahmad Syam Farijal Hammi di Google Sheets. Dilengkapi ringkasan kategori otomatis, indikator sisa anggaran, dan verifikasi nota.',
      },
      about: {
        title: `Tentang & Pengalaman — ${identity.shortName}`,
        description:
          'Kenali Ahmad Syam Farijal Hammi (Syam): pengalaman mengelola toko mandiri, web development & desain grafis lepas, persiapan JLPT N4 / JFT-Basic A2 Jepang, pendidikan, dan keahlian.',
      },
      contact: {
        title: `Kontak — ${identity.shortName}`,
        description:
          'Hubungi Ahmad Syam Farijal Hammi (Syam) untuk peluang di bidang hospitality, administrasi, desain grafis, atau pengembangan aplikasi digital praktis.',
      },
    },
    nav: {
      home: 'Beranda',
      work: 'Karya',
      about: 'Tentang',
      contact: 'Kontak',
      resume: 'CV (ATS)',
      menuAria: 'Buka atau tutup menu navigasi',
      langSwitchAria: 'Pilihan bahasa',
      skipToContent: 'Langsung ke konten utama',
    },
    hero: {
      availabilityBadge: 'Terbuka untuk peluang kerja · Menuju Jepang',
      eyebrow: `${identity.fullName} (${identity.nickname})`,
      headline: 'Merancang sistem tenang untuk',
      headlineAccent: 'hospitality, desain & ketertiban.',
      intro:
        'Saya Ahmad Syam Farijal Hammi—biasa dipanggil Syam. Saya membangun aplikasi praktis, merancang visual yang bersih, dan menjaga operasional harian tetap tertib sembari mempersiapkan karier jangka panjang di Jepang.',
      ctaWork: 'Lihat Karya Pilihan',
      ctaAbout: 'Tentang & Pengalaman',
      ctaResume: 'Unduh CV (ATS)',
      stats: [
        { value: '3 thn', label: 'Desain Grafis Lepas' },
        { value: '2 thn', label: 'Pengembangan Web Lepas' },
        { value: '6 bln', label: 'Pengelola Toko Mandiri' },
        { value: 'N4 / A2', label: 'Target JLPT N4 / JFT-Basic A2' },
      ],
      photoAlt:
        'Interior lobi hotel butik bernuansa gading hangat dengan bangku kayu ek, vas keramik hijau tua, dan cahaya pagi yang tenang',
      captionLeft: 'Ruang yang tenang, kerja yang teliti',
      captionRight: 'Terinspirasi ketertiban hospitality',
    },
    homeSections: {
      bentoKicker: 'Ringkasan',
      bentoHeading: 'Ketertiban, provenance, dan karya praktis',
      spotlightKicker: 'Studi Kasus Utama',
      spotlightHeading: 'Roomio & Moneta — Sistem Praktis',
      spotlightCta: 'Lihat Studi Kasus & Demo Lengkap',
      spotlightAllWork: 'Semua Karya',
      capabilitiesKicker: 'Bidang Utama',
      capabilitiesHeading: 'Area tempat saya berkontribusi paling optimal',
      capabilitiesCta: 'Lihat keahlian & latar belakang lengkap',
      ctaBannerKicker: 'Langkah Berikutnya',
      ctaBannerHeading: 'Mencari rekan kerja yang teliti dan dapat diandalkan?',
      ctaBannerDesc:
        'Terbuka untuk dukungan hospitality, administrasi terstruktur, desain visual, maupun pengembangan alat digital praktis.',
      ctaBannerPrimary: 'Mulai Percakapan',
      ctaBannerSecondary: 'Unduh CV (ATS)',
    },
    about: {
      kicker: 'Sudut Pandang & Cerita',
      heading: 'Pendekatan yang tenang dan teliti pada setiap detail',
      lead: 'Memadukan pekerjaan kreatif mandiri, pengembangan perangkat lunak praktis, dan tanggung jawab operasional penuh.',
      storyKicker: 'Cara Saya Bekerja',
      paragraphs: [
        'Baik saat merapikan laporan spreadsheet harian, menata format dokumen, mendesain kebutuhan media sosial, maupun membangun aplikasi kecil dari awal, saya selalu mengutamakan kerapian dan konsistensi. Mengelola toko keluarga seorang diri melatih saya untuk bertanggung jawab penuh terhadap operasional dan memastikan setiap detail tidak terlewat.',
        'Saya membawa ketenangan dan ketelitian yang sama untuk pekerjaan digital maupun pekerjaan sehari-hari—mulai dari sanitasi data dan optimasi perangkat keras komputer hingga menjaga kebersihan dan kenyamanan lingkungan kerja.',
      ],
      locationCard: {
        kicker: 'Domisili & Mobilitas Kerja',
        currentLabel: 'Domisili Saat Ini',
        currentValue: 'Gunung Putri, Bogor, Jawa Barat',
        preferredLabel: 'Wilayah Penempatan Pilihan',
        preferredAreas: ['Jabodetabek (Jakarta/Bogor)', 'Surabaya', 'Sidoarjo', 'Remote'],
        openNote: 'Siap bekerja on-site, hybrid, remote, maupun relokasi kerja sesuai kebutuhan posisi.',
      },
      goals: [
        {
          label: 'Fokus Saat Ini',
          title: 'Hospitality, Pekerjaan Kreatif & Administrasi',
          description:
            'Terus mendalami pelayanan yang hangat, kelancaran administrasi harian, serta menghasilkan karya visual yang rapi.',
        },
        {
          label: 'Cita-Cita Jangka Panjang',
          title: 'Bekerja di Jepang',
          jpNote: '日本で働くこと',
          description:
            'Tekun mempelajari bahasa Jepang dan mengasah keterampilan kerja dengan tujuan jangka panjang untuk tinggal dan berkarier di Jepang.',
        },
      ],
      japanFocus: {
        kicker: 'Kesiapan & Pembelajaran Bahasa Jepang',
        title: 'Langkah bertahap menuju impian bekerja di Jepang',
        targetBadge: 'Target: JLPT N4 / JFT-Basic A2',
        currentStatus: {
          label: 'Sedang Dipelajari',
          source: 'Irodori: Bahasa Jepang untuk Kehidupan di Jepang (Starter A1)',
          progress: 0,
          statusText: 'Baru mulai belajar di Irodori A1 hari ini (0%)',
          date: 'Nov 2026',
        },
        items: [
          {
            label: 'Latihan Harian & Kurikulum',
            desc: 'Belajar rutin setiap hari menggunakan materi Irodori A1 dan aplikasi bahasa untuk memperkuat percakapan praktis dan kosakata harian.',
          },
          {
            label: 'Membaca & Menulis',
            desc: 'Sudah menguasai pembacaan Hiragana dan Katakana. Saat ini memperkuat pemahaman pola kalimat dan ekspresi praktis sebelum lanjut ke Kanji.',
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
        quote:
          '“Kepercayaan tanpa kredibilitas atau rasa tanggung jawab akan mudah sirna; pembuktian dan catatan yang rapi membuat kerja dapat diandalkan.”',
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
      heading: 'Sistem praktis & karya visual',
      lead: 'Proyek yang dibangun berdasar alur kerja nyata—memadukan disiplin perhotelan, ketertiban data, dan desain antarmuka yang tenang.',
      filterAll: 'Semua Karya',
      filters: [
        { key: 'app', label: 'Aplikasi' },
        { key: 'operations', label: 'Operasional & POS' },
      ],
      readCaseStudy: 'Baca Studi Kasus',
      items: [
        {
          slug: 'roomio',
          featured: true,
          hasCaseStudy: true,
          caseStudyRoute: 'roomio',
          mediaType: 'desktop',
          title: 'Roomio — Hotel Front-Desk Management System',
          shortTitle: 'Roomio Front-Desk System',
          category: 'Hospitality Desktop & Web App',
          filterKey: 'app',
          year: '2025–2026',
          role: 'Desain UI & Pengembangan Desktop Full-Stack',
          summary:
            'Sistem operasional meja depan (front-desk) hotel butik yang dirancang minimalis dan dibangun sebagai aplikasi desktop native menggunakan Tauri v2, React 19, TypeScript, Tailwind CSS v4, dan basis data lokal SQLite.',
          impact: 'Operasional desktop offline-first dengan manajemen kamar, kartu RFID, dan buku tamu real-time.',
          coverImage: '/images/roomio-overview.png',
          coverAlt: 'Dasbor manajemen front-desk hotel butik Roomio yang menampilkan okupansi dan daftar tamu aktif',
          highlights: [
            'Alur check-in tamu lengkap dengan pilihan durasi harian atau per jam, pemilihan kamar, dan akses fasilitas (Kolam Renang, Gym, Kafetaria)',
            'Manajemen inventaris kamar dengan pemantauan status okupansi, housekeeping, dan pemeliharaan secara real-time',
            'Registri kartu kunci RFID dengan visualisasi kartu fisik, pengaturan izin zona, penerbitan, dan pencabutan akses',
            'Buku tamu dan tagihan terperinci untuk pesanan room service, pencatatan pembayaran, dan riwayat folio',
            'Penyimpanan data lokal berbasis SQLite dengan fallback browser untuk operasional desktop yang mandiri dan cepat',
          ],
          tags: ['Tauri v2', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'SQLite', 'Desktop App', 'Hospitality'],
        },
        {
          slug: 'moneta',
          featured: true,
          hasCaseStudy: true,
          caseStudyRoute: 'moneta',
          mediaType: 'mobile',
          secondaryImage: '/images/moneta-pos.jpg',
          title: 'Moneta — Aplikasi Kasir POS & Inventaris Mobile',
          shortTitle: 'Moneta Mobile POS',
          category: 'Aplikasi Mobile Point of Sales',
          filterKey: 'app',
          filterKeys: ['app', 'operations'],
          year: '2026',
          role: 'Desain UI & Pengembangan Mobile Full-Stack',
          summary:
            'Aplikasi kasir Point of Sales mobile offline-first untuk operasional warung dan toko retail harian, dibangun dengan Expo SDK 58, React Native, TypeScript, Expo Router, pemindai barcode GTIN via Expo Camera, dan SQLite lokal (mode WAL).',
          impact: 'Transaksi cepat dengan scan barcode, pantauan laba bersih harian, dan pembukuan SQLite lokal tanpa internet di Android & iOS.',
          coverImage: '/images/moneta-dashboard.jpg',
          coverAlt: 'Dasbor aplikasi POS mobile Moneta menampilkan omzet harian, laba, peringatan restok, dan grafik tren 7 hari',
          highlights: [
            'Pemindai barcode EAN-13 / GTIN berbasis kamera via Expo Camera untuk input keranjang kasir dan pencarian atau registrasi SKU instan',
            'Layar kasir POS cepat dengan filter kategori, pencarian, pembayaran Tunai (dengan kalkulator kembalian) & QRIS, serta struk digital terstruktur',
            'Kontrol inventaris real-time dengan lencana margin laba per produk, filter stok menipis/habis, dan penyesuaian stok satu ketukan',
            'Dasbor analitik SQLite lokal lengkap dengan grafik omzet 7 hari interaktif, produk terlaris, dan riwayat transaksi terkelompok per hari',
            'Pengalaman mobile responsif dengan floating tab bar, umpan balik haptik, animasi Reanimated, dan 6 pilihan tema warna aksen',
          ],
          tags: ['Expo SDK 58', 'React Native', 'TypeScript', 'Expo Router', 'SQLite', 'Expo Camera', 'Mobile POS'],
        },
        {
          slug: 'expense-tracker',
          featured: true,
          hasCaseStudy: true,
          caseStudyRoute: 'expense-tracker',
          externalUrl: 'https://docs.google.com/spreadsheets/d/1wMoOPFRGkk-XgVknXUC5ANwDRZaRiyTy7wHNZyKyCvQ/copy',
          externalLabel: 'Salin Template (Google Sheets)',
          mediaType: 'desktop',
          title: 'Pelacak Pengeluaran Harian — Template Dua Mata Uang',
          shortTitle: 'Pelacak Pengeluaran Harian',
          category: 'Sistem Spreadsheet & Arsitektur Keuangan',
          filterKey: 'operations',
          filterKeys: ['operations'],
          year: '2026',
          role: 'Desain UX Spreadsheet & Pemodelan Finansial',
          summary:
            'Template pelacak pengeluaran harian minimalis dan tenang di Google Sheets (tersedia edisi Rupiah Rp dan USD $). Dilengkapi agregasi kategori otomatis, indikator sisa anggaran real-time, grafik komposisi pengeluaran, serta audit jejak pengeluaran.',
          impact: 'Pencatatan pengeluaran harian rapi dan bebas repot dengan fitur duplikasi instan Google Sheets tanpa merusak formula, font, atau format visual.',
          coverImage: '/images/expense-tracker-id.png',
          coverAlt: 'Dasbor pelacak pengeluaran harian Google Sheets menampilkan anggaran bulanan, sisa anggaran, dan grafik pengeluaran per kategori',
          highlights: [
            'Arsitektur tab ganda: lembar khusus Rupiah (Rp) dan Dolar AS ($) dengan format data lokal yang rapi',
            'Indikator anggaran real-time: kartu ringkasan Total Pengeluaran, Target Anggaran, Sisa Anggaran, dan Rata-rata Harian',
            'Agregasi kategori otomatis: formula dinamis untuk menghitung total belanja, jumlah transaksi, dan persentase per pos pengeluaran',
            'Jejak audit terintegrasi: checklist pengeluaran dapat diklaim, label verifikasi struk/nota, dan tata letak tetap utuh saat disalin',
          ],
          tags: ['Google Sheets', 'Spreadsheet Architecture', 'Budgeting & P&L', 'Data Sanitization', 'Operasional Toko'],
        },
      ],
      roomioCaseStudy: {
        backLabel: 'Kembali ke Karya Pilihan',
        badge: 'Aplikasi Desktop Native (Tauri v2 + SQLite)',
        overviewKicker: 'Studi Kasus',
        overviewHeading: 'Merancang ruang kerja front-desk yang tenang dan taktil untuk hotel butik',
        challengeTitle: 'Tantangan Operasional',
        challengeBody:
          'Banyak sistem front-desk hotel terasa padat, lambat, dan bergantung penuh pada koneksi internet. Staf resepsionis membutuhkan antarmuka yang tenang dan mudah dibaca agar check-in tamu, status kamar, kartu RFID, dan tagihan dapat ditangani akurat dalam hitungan detik—bahkan saat offline.',
        solutionTitle: 'Pendekatan Arsitektur',
        solutionBody:
          'Roomio memadukan antarmuka bernuansa hospitality yang tenang dengan keandalan desktop native melalui Tauri v2 dan penyimpanan SQLite lokal (dengan fallback browser otomatis). Setiap modul—dari registrasi harian/per jam hingga jadwal shift staf—mengikuti hierarki visual yang jelas dan pencatatan folio yang dapat diverifikasi.',
        demoCaption:
          'Rekaman interaksi langsung pada antarmuka desktop native Roomio (Tauri v2 + SQLite).',
        highlightsTitle: 'Sorotan Fitur & Alur Kerja',
        stackTitle: 'Teknologi & Arsitektur',
        galleryTitle: 'Tangkapan Layar Antarmuka & Modul',
        galleryHint: 'Klik tangkapan layar untuk memperbesar',
        meta: {
          platformLabel: 'Platform',
          platformValue: 'Desktop (Tauri v2) & Web',
          databaseLabel: 'Penyimpanan',
          databaseValue: 'SQLite Lokal + Fallback',
          roleLabel: 'Peran',
          roleValue: 'Desain UI & Rekayasa',
          domainLabel: 'Bidang',
          domainValue: 'Hospitality Butik',
        },
        gallery: [
          {
            src: '/images/roomio-overview.png',
            title: 'Ringkasan Okupansi & Meja Depan',
            desc: 'Tingkat hunian, kartu RFID aktif, dan daftar tamu menginap.',
          },
          {
            src: '/images/roomio-rooms-suites.png',
            title: 'Katalog Kamar & Suite',
            desc: 'Filter status kamar (Tersedia, Terisi, Pembersihan, Perbaikan).',
          },
          {
            src: '/images/roomio-checkin-flow.png',
            title: 'Alur Registrasi Tamu (Check-In)',
            desc: 'Pilihan durasi harian atau jam, pass fasilitas, dan kalkulasi folio.',
          },
          {
            src: '/images/roomio-charges-drawer.png',
            title: 'Pencatatan Biaya & Layanan',
            desc: 'Menu cepat room service, restoran, minibar, dan kafetaria.',
          },
          {
            src: '/images/roomio-staff-shifts.png',
            title: 'Manajemen Staf & Jadwal Tugas',
            desc: 'Pelacakan kehadiran concierge, front desk, housekeeping, dan manajer.',
          },
        ],
      },
      monetaCaseStudy: {
        backLabel: 'Kembali ke Karya Pilihan',
        badge: 'Aplikasi Mobile Native (Expo + SQLite)',
        overviewKicker: 'Studi Kasus',
        overviewHeading: 'Merancang aplikasi kasir mobile offline-first yang cepat untuk operasional toko harian',
        challengeTitle: 'Tantangan Operasional',
        challengeBody:
          'Toko retail skala kecil dan usaha keluarga membutuhkan aplikasi kasir yang tetap andal tanpa koneksi internet stabil, mampu menghitung margin laba harian secara akurat, dan mendukung pemindaian barcode cepat—tanpa biaya langganan cloud yang rumit.',
        solutionTitle: 'Pendekatan Arsitektur',
        solutionBody:
          'Moneta berjalan 100% lokal di perangkat menggunakan Expo SQLite mode WAL dengan pemotongan stok transaksional. Dibangun dengan React Native 0.88, Expo Router, dan Expo Camera, aplikasi ini memadukan pemindaian GTIN instan dengan antarmuka bersih berkontras tinggi, umpan balik haptik, dan 6 tema warna aksen.',
        demoCaption:
          'Rekaman layar langsung aplikasi POS mobile Moneta yang berjalan native di Android (Expo + SQLite).',
        highlightsTitle: 'Sorotan Fitur & Alur Kerja',
        stackTitle: 'Teknologi & Arsitektur',
        galleryTitle: 'Tangkapan Layar Antarmuka & Modul',
        galleryHint: 'Klik tangkapan layar untuk memperbesar',
        meta: {
          platformLabel: 'Platform',
          platformValue: 'Android & iOS (Expo SDK 58)',
          databaseLabel: 'Penyimpanan',
          databaseValue: 'SQLite Lokal (Mode WAL)',
          roleLabel: 'Peran',
          roleValue: 'Desain UI & Rekayasa Mobile',
          domainLabel: 'Bidang',
          domainValue: 'Point of Sales Retail',
        },
        gallery: [
          {
            src: '/images/moneta-dashboard.jpg',
            title: 'Omzet Harian & Tren Penjualan 7 Hari',
            desc: 'Ringkasan omzet, laba bersih, peringatan restok, dan grafik batang 7 hari interaktif dari SQLite lokal.',
          },
          {
            src: '/images/moneta-analytics.jpg',
            title: 'Produk Terlaris & Transaksi Terbaru',
            desc: 'Peringkat SKU terlaris berdasarkan volume penjualan beserta daftar struk transaksi terakhir.',
          },
          {
            src: '/images/moneta-pos.jpg',
            title: 'Kasir POS & Katalog Produk',
            desc: 'Pencarian cepat, filter kategori, indikator stok langsung, dan tombol tambah keranjang satu ketukan.',
          },
          {
            src: '/images/moneta-inventory.jpg',
            title: 'Kontrol Inventaris & Margin Laba',
            desc: 'Filter stok menipis atau habis, lencana margin keuntungan per unit, dan penyesuaian stok cepat.',
          },
          {
            src: '/images/moneta-history.jpg',
            title: 'Riwayat Transaksi Terkelompok',
            desc: 'Filter struk Tunai & QRIS terkelompok per hari lengkap dengan nomor struk dan laba bersih transaksi.',
          },
          {
            src: '/images/moneta-scanner.jpg',
            title: 'Pemindai Barcode GTIN / EAN-13',
            desc: 'Jendela bidik Expo Camera dengan tombol senter untuk memindai produk langsung ke kasir atau mendaftarkan SKU baru.',
          },
        ],
      },
      expenseTrackerCaseStudy: {
        backLabel: 'Kembali ke Karya Pilihan',
        badge: 'Template Spreadsheet (Google Sheets)',
        overviewKicker: 'Showcase Template Finansial',
        overviewHeading: 'Merancang pelacak pengeluaran yang tenang dan taktil dengan formula rapi tanpa kekacauan visual',
        challengeTitle: 'Tantangan Spreadsheet Pengeluaran',
        challengeBody:
          'Banyak template anggaran pribadi gagal digunakan jangka panjang karena terlalu rumit, penuh warna neon yang mengganggu, atau langsung rusak formulanya saat diedit. Pengguna membutuhkan alat yang tenang dan andal: mencatat transaksi hanya butuh 5 detik, sisa anggaran terlihat jelas sekilas, dan tata letak tetap rapi di layar apa pun.',
        solutionTitle: 'Pendekatan Arsitektur & Desain UX',
        solutionBody:
          'Template ini menerapkan prinsip antarmuka taktil ke dalam Google Sheets. Memanfaatkan pill chips khusus untuk validasi dropdown, formula roll-up dinamis untuk total per kategori, serta checkbox verifikasi untuk pengeluaran yang dapat diklaim (reimburse), template ini menyeimbangkan ketelitian akuntansi dengan estetika yang bersih.',
        demoCaption:
          'Tampilan layar penuh template Pelacak Pengeluaran Harian di Google Sheets (tersedia edisi Rupiah dan USD).',
        highlightsTitle: 'Sorotan Arsitektur & Fitur Spreadsheet',
        stackTitle: 'Teknologi & Mekanisme Spreadsheet',
        galleryTitle: 'Tangkapan Layar & Pratinjau Lembar Kerja',
        galleryHint: 'Klik tangkapan layar untuk melihat ukuran penuh tanpa terpotong',
        meta: {
          platformLabel: 'Platform',
          platformValue: 'Google Sheets & Excel',
          databaseLabel: 'Mesin Formula',
          databaseValue: 'Dynamic Array Rollups',
          roleLabel: 'Peran',
          roleValue: 'Desain UX & Pemodelan Finansial',
          domainLabel: 'Bidang',
          domainValue: 'Anggaran & Pelacak Pengeluaran',
        },
        gallery: [
          {
            src: '/images/expense-tracker-id.png',
            title: 'Pengeluaran Harian — Edisi Rupiah (Rp)',
            desc: 'Dasbor bersih dengan kartu KPI total pengeluaran, target bulanan, sisa anggaran, rata-rata harian, serta grafik batang pengeluaran per kategori.',
          },
          {
            src: '/images/expense-tracker-en.png',
            title: 'Daily Expenses — Edisi USD ($)',
            desc: 'Edisi mata uang Dolar AS dengan pill chip kategori, checkbox reimburse, dan kalkulasi otomatis kapasitas anggaran.',
          },
        ],
      },
    },
    education: {
      kicker: 'Pendidikan',
      heading: 'Riwayat pendidikan & proses belajar',
      lead: 'Perjalanan belajar yang memadukan latar belakang multimedia, ilmu komputer, dan ketertarikan teknologi.',
      items: [
        {
          school: 'S1 Institut Teknologi Insan Cendekia Mandiri Sidoarjo',
          period: '2025 – 2026',
          major: 'Jurusan Teknik Informatika',
          statusNote: 'Sedang Cuti Kuliah',
        },
        {
          school: 'SMK Pawiyatan Surabaya',
          period: '2017 – 2020',
          major: 'Jurusan Multimedia',
        },
        {
          school: 'SMP Praja Mukti Surabaya',
          period: '2014 – 2017',
        },
        {
          school: 'SD Serbaguna',
          period: '2007 – 2014',
        },
      ],
    },
    experience: {
      kicker: 'Pengalaman',
      heading: 'Pekerjaan yang saya jalani secara langsung',
      lead: 'Memadukan pekerjaan desain grafis secara mandiri dan pengelolaan seluruh operasional toko keluarga seorang diri—membentuk sisi kreatif sekaligus kedisiplinan kerja harian.',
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
      location: 'Domisili Bogor · Siap penempatan Jabodetabek, Surabaya, Sidoarjo, Remote & Relokasi',
      responseTime: 'Biasanya merespons dalam 24 jam',
      footerNote: 'Hak cipta dilindungi. Dirancang dengan ketelitian dan integritas.',
      backToTop: 'Kembali ke atas',
      form: {
        kicker: 'Pesan Singkat',
        heading: 'Kirim catatan langsung',
        nameLabel: 'Nama Anda',
        namePlaceholder: 'mis. Budi / Tim Rekrutmen',
        topicLabel: 'Topik',
        topics: [
          'Peluang Hospitality & Operasional',
          'Dukungan Administrasi & Data',
          'Desain Grafis / Pekerjaan Kreatif',
          'Proyek Aplikasi Web atau Desktop',
          'Pertanyaan Umum',
        ],
        messageLabel: 'Pesan',
        messagePlaceholder: 'Ceritakan singkat mengenai peran, proyek, atau peluang yang ditawarkan...',
        sendEmail: 'Buka di Email',
        sendWhatsapp: 'Kirim via WhatsApp',
      },
    },
  },
};

export function getProfile(locale: Locale): ProfileContent {
  return profiles[locale];
}

export function getResumeUrl(locale: Locale): string {
  return identity.resumeUrls[locale] ?? identity.resumeUrl;
}

export function getCvUrl(locale: Locale): string {
  return identity.cvUrls[locale] ?? identity.cvUrls.en;
}
