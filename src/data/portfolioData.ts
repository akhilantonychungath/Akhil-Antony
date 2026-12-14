export type PortfolioCategory = 'All' | 'Web App' | 'UI/UX' | 'Mobile App' | 'Web Design';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  icon: 'graduationCap' | 'briefcase' | 'layout' | 'palette' | 'layers' | 'shoppingBag';
  relatedPage?: 'students' | 'contact';
  relatedLabel?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  shortDescription: string;
  image?: string;
  isDesignSystemSpecimen?: boolean;
  initialLikes: number;
  client: string;
  year: string;
  duration: string;
  role: string;
  deliverables: string[];
  summary: string;
  challenge: string;
  solution: string;
  impactMetric: string;
  liveUrl: string;
}

export type StudentProjectCategory =
  | 'All'
  | 'Web Applications'
  | 'UI/UX Designs'
  | 'Full-Stack';

export interface StudentProject {
  id: string;
  title: string;
  category: Exclude<StudentProjectCategory, 'All'>;
  level: string;
  techStack: string[];
  shortDescription: string;
  image?: string;
  specimenVariant?: 'exam-analytics' | 'hostel-erp' | 'career-portal' | 'campus-wellness';
  modules: string[];
  overview: string;
  designHighlight: string;
}

export interface TimelineEntry {
  id: string;
  title: string;
  organization: string;
  period: string;
  highlight: string;
  description: string;
  bullets?: string[];
}

export interface SkillMetric {
  name: string;
  level: number;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE = {
  name: 'Akhil Antony',
  resumeName: 'Akhil C A',
  roleTitle: 'React Frontend Developer & UI/UX Designer',
  firstName: 'Akhil',
  monogram: 'AA',
  greeting: 'Welcome to my world',
  roles: ['Web Developer.', 'Product Manager.', 'UI/UX Designer.'],
  bio: 'Experienced React Frontend Developer with a strong background in designing, developing, and maintaining dynamic, responsive web applications using React.js, Next.js, TypeScript, Angular, and modern UI/UX principles. Bringing over three years of freelance web development experience alongside full-time software engineering.',
  location: 'Thrissur, Kerala, India · Working Worldwide',
  fullAddress: 'Chungath (H), Kakkad, Kunnamkulam (PO), Thrissur, Kerala — 680503',
  shortLocation: 'based in Thrissur, Kerala',
  availability:
    'Available for React frontend engineering, UI/UX design, and freelance web application projects.',
  email: 'akhilantonychungath@gmail.com',
  phone: '+91 8304050083',
  instagramHandle: '@akhilantonychungath',
  resumePdfUrl: '/assets/aistudio/Akhil_Resume_cbe855e0.pdf',
  heroImage: '/assets/aistudio/akhil-antony_336e0389.png',
  heroCutoutImage: '/assets/aistudio/akhil-antony_336e0389.png',
  socials: {
    instagram: 'https://www.instagram.com/akhilantonychungath/',
    linkedin: 'https://www.linkedin.com/in/akhil-antony-525444204',
    whatsapp: 'https://wa.me/918304050083',
  },
};

export interface AboutPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  objectPosition: string;
}

export const ABOUT_PHOTOS: AboutPhoto[] = [
  {
    id: 'about-cafe-focus',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.37.18_PM_6a84a203.jpeg',
    alt: 'Akhil Antony reviewing React UI architecture on his laptop at a café',
    caption: 'Deep focus — refining React component flows & UI typography',
    objectPosition: 'object-top',
  },
  {
    id: 'about-street-style',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.31.06_PM_90be18f5.jpeg',
    alt: 'Akhil Antony outdoors in casual street-style jacket and hoodie',
    caption: 'Off-screen moments · @akhilantonychungath',
    objectPosition: 'object-[center_12%]',
  },
  {
    id: 'about-cafe-build',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_12.37.20_PM_22eb1058.jpeg',
    alt: 'Akhil Antony coding on a MacBook at a wooden café table',
    caption: 'Coffee-shop sprints — shipping responsive Next.js builds',
    objectPosition: 'object-top',
  },
];

export const HERO_METRICS = [
  { value: '6+', label: 'Years in Frontend & UI/UX' },
  { value: '3+', label: 'Years Freelance Web Dev' },
  { value: '5+', label: 'Major Shipped Web Apps' },
  { value: '20+', label: 'Frontend & Design Tools' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'student-projects',
    title: 'Student Projects',
    description:
      'Complete academic web applications and UI/UX prototypes tailored for BCA, MCA, B.Sc CS, and B.Tech mini and final-year projects—built with clean code and clear module structure.',
    highlights: [
      'React, Next.js, Angular & Full-Stack builds',
      'Clean architecture ready for demos & viva',
      'Responsive dashboards & database integration',
    ],
    icon: 'graduationCap',
    relatedPage: 'students',
    relatedLabel: 'Browse student projects',
  },
  {
    id: 'commercial-projects',
    title: 'Commercial Projects',
    description:
      'Production-ready business websites, client portals, booking systems, and scalable enterprise interfaces engineered for reliability, performance, and measurable business growth.',
    highlights: [
      'End-to-end architecture & deployment',
      'REST API, CMS & database connectivity',
      'Cross-browser QA & Lighthouse optimization',
    ],
    icon: 'briefcase',
  },
  {
    id: 'web-page-designing',
    title: 'Web Page Designing',
    description:
      'High-converting landing pages, corporate multi-page layouts, and responsive visual designs crafted in Figma and built with pixel-accurate HTML, CSS, Tailwind CSS, WordPress, or Webflow.',
    highlights: [
      'Figma wireframes to responsive code',
      'WordPress & Webflow visual builds',
      'Thoughtful typography & smooth animations',
    ],
    icon: 'layout',
  },
  {
    id: 'portfolio-websites',
    title: 'Portfolio Websites',
    description:
      'Distinctive personal and studio portfolio websites for developers, designers, founders, and creatives—crafted to showcase case studies, resumes, and brand personality effortlessly.',
    highlights: [
      'Editorial layout & personal branding',
      'Interactive project modals & resume views',
      'Fast loading & mobile-first responsiveness',
    ],
    icon: 'palette',
  },
  {
    id: 'web-apps',
    title: 'Web Apps',
    description:
      'Dynamic single-page and full-stack web applications using React.js, Next.js, TypeScript, Angular, and modern state management—from SaaS analytics suites to healthcare and mental wellness platforms.',
    highlights: [
      'Modular React, Next.js & TypeScript UIs',
      'Redux, Zustand & Context API workflows',
      'Accessible, fast, maintainable codebases',
    ],
    icon: 'layers',
  },
  {
    id: 'ecommerce-shopify',
    title: 'E-Commerce Websites & Shopify',
    description:
      'Conversion-focused online storefronts built on Shopify or custom Next.js/React commerce stacks—featuring custom theme styling, smooth product discovery, and streamlined checkout flows.',
    highlights: [
      'Custom Shopify store setup & theme polish',
      'Headless Next.js & React storefronts',
      'Product filtering, SEO & checkout optimization',
    ],
    icon: 'shoppingBag',
  },
];

export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  priceInr: string;
  priceUsd: string;
  timeline: string;
  description: string;
  features: string[];
  ctaLabel: string;
  isBestValue?: boolean;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'starter-student',
    name: 'Starter & Portfolio',
    tagline: 'Portfolios · Landing Pages · Student Projects',
    priceInr: '₹12,000',
    priceUsd: '$199',
    timeline: '1–2 Weeks',
    description:
      'A crisp, fast-loading website or academic web application built with clean code, responsive layouts, and clear documentation.',
    features: [
      'Custom responsive UI layout crafted in Figma',
      'React, Next.js, or Tailwind CSS implementation',
      'Mobile-first polish & foundational SEO setup',
      'Clean repository handover & live deployment',
    ],
    ctaLabel: 'Choose Starter',
  },
  {
    id: 'growth-best-value',
    name: 'Growth Web App & Store',
    tagline: 'Best Value · Most Chosen by Clients',
    priceInr: '₹28,000',
    priceUsd: '$499',
    timeline: '2–4 Weeks',
    description:
      'Complete design-to-code delivery for commercial websites, dynamic React/Next.js apps, or conversion-ready Shopify storefronts.',
    features: [
      'Full UI/UX system & interactive Figma prototype',
      'Custom React / Next.js web app or Shopify store',
      'Firebase / REST API & lead capture integration',
      'Performance, Core Web Vitals & SEO optimization',
      '30 days of post-launch support & refinements',
    ],
    ctaLabel: 'Choose Best Value',
    isBestValue: true,
  },
  {
    id: 'custom-product',
    name: 'Custom Product Suite',
    tagline: 'SaaS Dashboards · Multi-Role Portals',
    priceInr: '₹55,000',
    priceUsd: '$999',
    timeline: '4–8 Weeks',
    description:
      'End-to-end product management and frontend engineering for multi-role SaaS platforms, analytics portals, and complex workflows.',
    features: [
      'Product architecture, UX flows & design system',
      'Scalable TypeScript, React & Next.js frontend',
      'Admin dashboards, role-based auth & data views',
      'Cross-browser QA & production launch support',
      'Priority iteration sprints after release',
    ],
    ctaLabel: 'Request Custom Scope',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'serene-mental-health-system',
    title: 'Serene — Mental Health & Wellness System',
    category: 'Web App',
    shortDescription:
      'A calm, confidential mental health web and mobile application combining daily mood check-ins, therapist scheduling, guided CBT journaling, and care-plan tracking.',
    image: '/src/assets/images/portfolio_mental_health_1797240403268.jpg',
    initialLikes: 786,
    client: 'Serene Behavioral Care',
    year: '2026',
    duration: '16 Weeks',
    role: 'Lead UI/UX Designer & React Developer',
    deliverables: ['React & Next.js Web App', 'Mobile Companion UI', 'Mood Analytics', 'WCAG AA Design System'],
    summary:
      'A full-featured mental health and therapy support system designed to lower emotional friction through serene visual pacing, quick mood logging, and one-tap video counseling sessions.',
    challenge:
      'Patients experiencing anxiety or burnout frequently abandoned clinical intake forms and struggled to keep track of weekly therapy exercises across scattered portals.',
    solution:
      'Crafted a warm sage-and-alabaster interface in Figma and React with 15-second visual mood check-ins, automated appointment reminders, and secure clinician session summaries.',
    impactMetric: '+52% Weekly Patient Check-In Completion across 4 clinics',
    liveUrl: 'https://dribbble.com',
  },
  {
    id: 'carepulse-telehealth-portal',
    title: 'CarePulse — Telehealth & Clinic Scheduling Portal',
    category: 'Web App',
    shortDescription:
      'Multi-clinic healthcare dashboard for managing doctor availability, live patient consultation timelines, telehealth video rooms, and follow-up care notes.',
    image: '/src/assets/images/portfolio_telehealth_portal_1797240403257.jpg',
    initialLikes: 624,
    client: 'CarePulse Medical Group',
    year: '2026',
    duration: '14 Weeks',
    role: 'React Frontend & Product Designer',
    deliverables: ['Clinic Admin Dashboard', 'REST API Integration', 'Responsive Scheduling UI'],
    summary:
      'A unified clinical operations web application empowering receptionists and doctors to coordinate in-person and video consultations without scheduling overlaps.',
    challenge:
      'Clinicians juggled separate calendar tools, paper intake sheets, and video links, creating long patient wait times and double-booked appointment slots.',
    solution:
      'Built a modular React + TypeScript dashboard featuring a live chronological patient timeline, real-time doctor availability states, and structured consultation notes.',
    impactMetric: '47% reduction in front-desk scheduling errors and faster check-ins',
    liveUrl: 'https://dribbble.com',
  },
  {
    id: 'synergy-analytics-saas',
    title: 'Synergy Analytics — B2B Revenue Intelligence Suite',
    category: 'UI/UX',
    shortDescription:
      'Executive SaaS web application in React and TypeScript giving growth teams live MRR visibility, funnel conversion charts, and fast REST API reporting.',
    image: '/src/assets/images/portfolio_saas_dashboard_1797230272054.jpg',
    initialLikes: 548,
    client: 'io-market.com Ecosystem',
    year: '2025',
    duration: '16 Weeks',
    role: 'Software Engineer · React & Next.js',
    deliverables: ['React SPA Architecture', 'Redux & REST API Integration', 'Lighthouse Optimization'],
    summary:
      'An executive analytics workspace built in React.js and TypeScript enabling teams to inspect revenue velocity, funnel conversion, and live API feeds.',
    challenge:
      'Legacy reporting screens suffered from slow data rendering and forced operators to jump across multiple disconnected tabs.',
    solution:
      'Built modular reusable React components with code splitting, lazy loading, Context API state management, and clean tabular typography.',
    impactMetric: '62% faster weekly reporting and 95+ Lighthouse performance',
    liveUrl: 'https://dribbble.com',
  },
  {
    id: 'wealth-hub-fintech',
    title: 'Wealth Hub — Personal Portfolio & Advisory App',
    category: 'Mobile App',
    shortDescription:
      'Minimalist personal finance mobile application unifying stocks, bonds, and daily portfolio growth into a clear, glanceable investor dashboard.',
    image: '/src/assets/images/portfolio_fintech_app_1797230271294.jpg',
    initialLikes: 642,
    client: 'Northstar Financial',
    year: '2026',
    duration: '14 Weeks',
    role: 'Lead UI/UX & Frontend Developer',
    deliverables: ['Responsive Web & Mobile UI', 'React Component System', 'Interactive Prototype'],
    summary:
      'A calm, transparent wealth workspace unifying equities, fixed income, and cash allocation into one glanceable daily digest.',
    challenge:
      'First-time investors were overwhelmed by dense tables and dropped off during portfolio rebalancing flows on mobile devices.',
    solution:
      'Redesigned the allocation summary with progressive disclosure, clear performance deltas, and a two-step guided rebalance sheet.',
    impactMetric: '+38% Monthly Active Retention within 90 days of launch',
    liveUrl: 'https://dribbble.com',
  },
  {
    id: 'oak-and-clay-storefront',
    title: 'Oak & Clay — Curated Furniture & Ceramic Storefront',
    category: 'Web Design',
    shortDescription:
      'Direct-to-consumer e-commerce storefront built with Next.js, Tailwind CSS, and Sanity CMS for editorial product storytelling and smooth mobile checkout.',
    image: '/src/assets/images/portfolio_ecommerce_web_1797230273697.jpg',
    initialLikes: 714,
    client: 'Freelance E-Commerce Build',
    year: '2025',
    duration: '12 Weeks',
    role: 'Frontend Developer & UI Designer',
    deliverables: ['Next.js Storefront', 'Sanity CMS', 'SEO Optimization', 'Tailwind UI'],
    summary:
      'An editorial direct-to-consumer e-commerce platform built with Next.js, Tailwind CSS, and headless CMS integration for instant page loads.',
    challenge:
      'High mobile bounce rates due to heavy unoptimized assets, slow product filtering, and cluttered checkout screens.',
    solution:
      'Engineered an image-optimized storefront with lazy loading, instant finish switching, SEO metadata, and a streamlined checkout flow.',
    impactMetric: '+44% Mobile Checkout Conversion after launch',
    liveUrl: 'https://dribbble.com',
  },
  {
    id: 'prism-design-system',
    title: 'Prism UI — Reusable React & Figma Component System',
    category: 'UI/UX',
    shortDescription:
      'Tokenized multi-brand UI kit and React + TypeScript component library engineered for WCAG AA contrast, dark/light consistency, and rapid team shipping.',
    isDesignSystemSpecimen: true,
    initialLikes: 593,
    client: 'Multi-App Frontend Architecture',
    year: '2026',
    duration: '18 Weeks',
    role: 'React Frontend & UI Systems Lead',
    deliverables: ['Figma Token Library', 'React + TypeScript Kit', 'Jest & RTL Test Suite'],
    summary:
      'A strict component architecture combining Figma design tokens, Tailwind CSS, and tested React + TypeScript primitives for rapid shipping.',
    challenge:
      'Multiple web applications maintained inconsistent UI controls and duplicated form logic, slowing down feature releases.',
    solution:
      'Built a shared modular React component kit with semantic tokens, ARIA accessibility, and automated Jest / React Testing Library checks.',
    impactMetric: '40% reduction in UI regressions across shipped web apps',
    liveUrl: 'https://dribbble.com',
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'student-unisync-campus',
    title: 'UniSync — Smart Campus ERP & Attendance Portal',
    category: 'Web Applications',
    level: 'MCA / B.Tech Final Year',
    techStack: ['React.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    shortDescription:
      'All-in-one college portal uniting daily class schedules, live attendance rings, faculty check-ins, and semester subject analytics in a clean student dashboard.',
    image: '/src/assets/images/student_campus_hub_1797240404660.jpg',
    modules: [
      'Role-based Student, Faculty, and Admin dashboards with JWT authentication',
      'Subject-wise attendance tracker with low-attendance alerts and CSV export',
      'Weekly interactive timetable and instant internal mark publishing',
    ],
    overview:
      'Built as a modern academic ERP template that replaces clunky legacy college portals with a responsive React web application students actually enjoy opening every morning.',
    designHighlight:
      'Structured high-density timetable and attendance data into calm, scannable cards with tabular percentages and quick one-tap check-in actions.',
  },
  {
    id: 'student-learnsphere-lms',
    title: 'LearnSphere — Interactive E-Learning & Course LMS',
    category: 'Web Applications',
    level: 'BCA / MCA Capstone',
    techStack: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind CSS'],
    shortDescription:
      'Cross-device learning management web app featuring structured course modules, video lessons, live quiz scorecards, and real-time progress sync across laptop and tablet.',
    image: '/src/assets/images/student_lms_platform_1797240404239.jpg',
    modules: [
      'Modular video lesson player with chapter bookmarks and resume playback',
      'Auto-graded module quizzes with instant score breakdowns and grade badges',
      'Instructor course builder with assignment uploads and cohort progress tracking',
    ],
    overview:
      'A complete student LMS web application crafted for university departments and coding bootcamps seeking responsive multi-device study workflows.',
    designHighlight:
      'Designed side-by-side desktop and tablet layouts prioritizing distraction-free video playback alongside clear module completion cues.',
  },
  {
    id: 'student-calmcampus-wellness',
    title: 'CalmCampus — Student Mental Wellness & Counseling Desk',
    category: 'UI/UX Designs',
    level: 'MCA / Psychology & IT',
    techStack: ['Figma', 'React.js', 'TypeScript', 'REST API'],
    shortDescription:
      'Privacy-first campus mental health web app design offering anonymous stress check-ins, weekly mood trends, and confidential college counselor appointment booking.',
    specimenVariant: 'campus-wellness',
    modules: [
      'Anonymous daily mood & exam-stress check-in journal with weekly trend charts',
      'Private 1-on-1 campus counselor slot booking with email reminders',
      'Curated self-care, breathing, and exam anxiety coping guides',
    ],
    overview:
      'A dedicated student-focused mental health system designed to make campus counseling approachable, stigma-free, and effortless to schedule during exam seasons.',
    designHighlight:
      'Uses calming botanical sage neutrals, plain-language prompts, and zero intimidating clinical jargon to maximize student comfort and trust.',
  },
  {
    id: 'student-exampulse-portal',
    title: 'ExamPulse — Online Examination & Analytics Suite',
    category: 'Full-Stack',
    level: 'B.Tech / MCA Major Project',
    techStack: ['React.js', 'Express.js', 'PostgreSQL', 'Redux'],
    shortDescription:
      'Timed online test and placement prep web application with live countdown timers, question banks, automatic grading, and topic-wise accuracy charts.',
    specimenVariant: 'exam-analytics',
    modules: [
      'Timed MCQ & descriptive exam runner with auto-save and question palette',
      'Instant topic-wise accuracy breakdown and batch leaderboard analytics',
      'Faculty question bank manager with difficulty tags and randomized paper sets',
    ],
    overview:
      'A robust assessment web application engineered for college mock exams and technical placement screening with fast client-side state handling.',
    designHighlight:
      'Balanced exam-mode focus with post-test visual analytics using tabular numbers and clean progress bars so students immediately spot weak topics.',
  },
  {
    id: 'student-hostelsync-erp',
    title: 'HostelSync — Student Hostel & Mess Management System',
    category: 'Full-Stack',
    level: 'BCA / B.Sc CS Project',
    techStack: ['Angular', 'C# (.NET)', 'SQL', 'Bootstrap'],
    shortDescription:
      'Structured web application for wardens and residents to manage room bed occupancy, digital out-pass approvals, monthly mess bills, and maintenance tickets.',
    specimenVariant: 'hostel-erp',
    modules: [
      'Visual block-and-room occupancy grid with automated bed allotment',
      'Digital weekend gate-pass workflow with parent & warden approval status',
      'Automated monthly mess bill calculator and maintenance complaint tracker',
    ],
    overview:
      'Digitizes manual hostel registers into a reliable Angular and .NET full-stack application with clear role separation for students and hostel wardens.',
    designHighlight:
      'Translated complex room inventory tables into a color-and-label room grid so wardens can inspect occupancy and repair alerts at a glance.',
  },
  {
    id: 'student-careerbridge-placement',
    title: 'CareerBridge — Campus Placement & Resume Tracker',
    category: 'UI/UX Designs',
    level: 'MCA / Engineering Final Year',
    techStack: ['Next.js', 'Figma', 'Strapi CMS', 'Tailwind CSS'],
    shortDescription:
      'Campus placement web portal connecting final-year students with hiring drives, eligibility filters, resume versions, and live interview round tracking.',
    specimenVariant: 'career-portal',
    modules: [
      'Automated CGPA & branch eligibility filtering for upcoming company drives',
      'Student profile & resume vault with one-click drive application',
      'Placement officer dashboard tracking shortlists, interview rounds, and offer stats',
    ],
    overview:
      'A clean placement cell web application designed to keep graduating batches informed on recruiter schedules, shortlist updates, and interview preparation.',
    designHighlight:
      'Emphasizes clean typographic hierarchy and unambiguous application statuses without cluttered badge stacks.',
  },
];

export const EDUCATION_TIMELINE: TimelineEntry[] = [
  {
    id: 'edu-mca',
    title: 'Master of Computer Application (MCA)',
    organization: 'CMS College of Science & Commerce, Coimbatore, Tamil Nadu',
    period: 'Bharathiar University, Coimbatore',
    highlight: 'Postgraduate',
    description:
      'Advanced postgraduate program in software architecture, web technologies, database management systems, and application engineering.',
  },
  {
    id: 'edu-bca',
    title: 'Bachelor of Computer Applications (BCA)',
    organization: 'Chinmaya Mission College, Thrissur',
    period: 'Bharathiar University, Coimbatore',
    highlight: 'Undergraduate',
    description:
      'Strong academic foundation in computer science fundamentals, programming languages, SQL databases, and web application development.',
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'exp-iomarket',
    title: 'Software Engineer',
    organization: 'io-market.com',
    period: 'Nov 2021 – Present',
    highlight: 'React & Next.js',
    description:
      'Developing and maintaining high-performance React-based single-page applications (SPAs) with React.js, Redux, Next.js, Hooks, and Context API.',
    bullets: [
      'Developed reusable React components for modular, maintainable frontend architecture.',
      'Integrated third-party APIs, RESTful services, AJAX, and JSON data exchange.',
      'Ensured cross-browser compatibility, responsive layouts, debugging, and SEO optimization.',
    ],
  },
  {
    id: 'exp-nexus',
    title: 'Digital Media Coordinator',
    organization: 'nexuseventsindia.com',
    period: 'Feb 2021 – Nov 2021',
    highlight: 'Web & Digital',
    description:
      'Designed and developed the responsive company website while executing digital media strategies and automating repetitive workflows with JavaScript.',
    bullets: [
      'Created and executed digital media campaigns that increased audience engagement.',
      'Managed website content, branding, and social media presence.',
      'Automated recurring operational tasks using JavaScript scripts.',
    ],
  },
  {
    id: 'exp-up2branding',
    title: 'UI/UX Designer',
    organization: 'up2branding.com',
    period: 'Jan 2020 – Feb 2021',
    highlight: 'UI/UX & Frontend',
    description:
      'Translated user research methodologies into intuitive, responsive web interfaces using HTML, CSS, JavaScript, and custom animations.',
    bullets: [
      'Conducted user research to align product interfaces with audience needs.',
      'Resolved complex responsive layout issues across mobile and desktop viewports.',
      'Crafted interactive pages with custom CSS/JS animations and transitions.',
    ],
  },
  {
    id: 'exp-freelance',
    title: 'Freelance Website Developer',
    organization: 'Independent · 5+ Major Web Applications',
    period: '3+ Years Experience',
    highlight: 'Full Lifecycle',
    description:
      'Designed, built, and deployed e-commerce platforms, business websites, and portfolio sites using React.js, Next.js, Angular, HTML, CSS, and JavaScript.',
  },
];

export const DESIGN_SKILLS: SkillMetric[] = [
  { name: 'React.js, Next.js & TypeScript', level: 96 },
  { name: 'HTML, CSS, Tailwind CSS & Material-UI', level: 95 },
  { name: 'Redux, Context API, Zustand & Recoil', level: 92 },
  { name: 'Figma, Adobe XD, Sketch & Canva', level: 90 },
  { name: 'Angular, Bootstrap, XML & XSLT', level: 86 },
];

export const TECHNICAL_SKILLS: SkillMetric[] = [
  { name: 'RESTful APIs, JSON & AJAX Integration', level: 94 },
  { name: 'Code Splitting, Lazy Loading & Lighthouse Audits', level: 92 },
  { name: 'Git, GitHub, Bitbucket, GitLab, Docker & CI/CD', level: 89 },
  { name: 'WordPress, Firebase, Strapi & Sanity CMS', level: 88 },
  { name: 'Node.js, Express.js, C# (.NET), SQL & PostgreSQL', level: 84 },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: 'cat-frontend',
    title: 'Front-End Technologies',
    subtitle: 'Core UI Engineering',
    items: [
      'HTML',
      'CSS',
      'XML',
      'XSLT',
      'Bootstrap',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Angular',
      'Tailwind CSS',
      'Material-UI',
    ],
  },
  {
    id: 'cat-state-cms',
    title: 'State Management & CMS',
    subtitle: 'Data & Content Platforms',
    items: [
      'Redux',
      'Context API',
      'Zustand',
      'Recoil',
      'WordPress',
      'Webflow',
      'Firebase',
      'Strapi',
      'Sanity',
    ],
  },
  {
    id: 'cat-backend',
    title: 'Back-End & Databases',
    subtitle: 'Server & Persistence',
    items: ['C# (.NET)', 'SQL', 'PostgreSQL', 'Node.js', 'Express.js', 'RESTful APIs', 'JSON', 'AJAX'],
  },
  {
    id: 'cat-design',
    title: 'UI/UX & Design Tools',
    subtitle: 'Visual Craft & Prototyping',
    items: ['Figma', 'Adobe XD', 'Canva', 'Sketch', 'Responsive Design', 'Custom Animations'],
  },
  {
    id: 'cat-quality',
    title: 'Tools, Testing & Performance',
    subtitle: 'DevOps & Quality Assurance',
    items: [
      'Git',
      'GitHub',
      'Bitbucket',
      'GitLab',
      'CI/CD Pipelines',
      'Docker',
      'Jest',
      'React Testing Library',
      'Postman',
      'Code Splitting',
      'Lazy Loading',
      'Webpack',
      'Babel',
      'Lighthouse Audits',
    ],
  },
  {
    id: 'cat-ai-tools',
    title: 'AI-Powered Development Workflows',
    subtitle: 'Accelerated Engineering',
    items: [
      'Claude',
      'Google Antigravity',
      'Google AI Studio',
      'OpenAI Codex',
      'Cursor',
      'GitHub Copilot',
      'AI-Assisted Coding & Debugging',
      'Code Refactoring',
      'Rapid Prototyping',
    ],
  },
];
