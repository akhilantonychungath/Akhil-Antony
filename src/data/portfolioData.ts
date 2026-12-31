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
  roleTitle: 'Product-Focused Software Engineer | React Frontend Developer',
  firstName: 'Akhil',
  monogram: 'AA',
  greeting: 'Welcome to my world',
  roles: ['Product Manager.', 'Web Developer.', 'Software Engineer.'],
  bio: 'Software Engineer and React Frontend Developer with experience building responsive web applications and working across UI/UX design and software delivery. Combines hands-on technical knowledge with a product-focused approach to understanding user needs, translating requirements into features, and supporting the journey from planning and design through development, testing, deployment, and improvement. Interested in Product Management opportunities where technical understanding, user experience, cross-functional collaboration, and structured execution can contribute to successful digital products.',
  location: 'Thrissur, Kerala, India · Working Worldwide',
  fullAddress: 'Chungath (H), Kakkad, Kunnamkulam (PO), Thrissur, Kerala — 680503',
  shortLocation: 'based in Thrissur, Kerala',
  availability:
    'Available for React frontend engineering, UI/UX design, and freelance web application projects.',
  email: 'akhilantonychungath@gmail.com',
  phone: '+91 8304050083',
  instagramHandle: '@akhilantonychungath',
  resumePdfUrl: '/assets/aistudio/Akhil_Antony_Product_Focused_Resume_0573b87e.pdf',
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

export interface WorkflowStep {
  step: number;
  numberLabel: string;
  title: string;
  description: string;
  icon:
    | 'idea'
    | 'strategy'
    | 'design'
    | 'implementation'
    | 'testing'
    | 'security'
    | 'launch';
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    numberLabel: '01',
    title: 'Idea Discussion',
    description:
      "Understand the client's vision, discuss requirements, identify challenges, and explore possibilities.",
    icon: 'idea',
  },
  {
    step: 2,
    numberLabel: '02',
    title: 'Goal & Strategy',
    description:
      'Define project objectives, target audience, scope, timeline, and success criteria.',
    icon: 'strategy',
  },
  {
    step: 3,
    numberLabel: '03',
    title: 'UI/UX Design',
    description:
      'Create wireframes, user journeys, layouts, and visually engaging designs.',
    icon: 'design',
  },
  {
    step: 4,
    numberLabel: '04',
    title: 'Implementation',
    description:
      'Transform designs into functional, responsive, and scalable applications.',
    icon: 'implementation',
  },
  {
    step: 5,
    numberLabel: '05',
    title: 'Testing & Quality Assurance',
    description:
      'Test functionality, responsiveness, browser compatibility, and performance.',
    icon: 'testing',
  },
  {
    step: 6,
    numberLabel: '06',
    title: 'Security Check',
    description:
      'Review authentication, data protection, API security, and potential vulnerabilities.',
    icon: 'security',
  },
  {
    step: 7,
    numberLabel: '07',
    title: 'Publish & Launch',
    description:
      'Deploy the project, configure hosting and domain, perform final checks, and go live.',
    icon: 'launch',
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

export type MyAppCategoryId =
  | 'my-projects'
  | 'portfolio'
  | 'commercial'
  | 'erp';

export interface MyAppCategory {
  id: MyAppCategoryId;
  title: string;
  description: string;
  emptyMessage: string;
  ctaLabel: string;
  inquirySubject: string;
}

export const MY_APP_CATEGORIES: MyAppCategory[] = [
  {
    id: 'my-projects',
    title: 'My Projects',
    description:
      'Personal web applications and product builds created from idea to deployment.',
    emptyMessage: 'Personal projects will be added here soon.',
    ctaLabel: 'Request a Custom App',
    inquirySubject: 'Custom App Inquiry',
  },
  {
    id: 'portfolio',
    title: 'Portfolio',
    description:
      'Personal branding sites and responsive showcase websites built for individuals and creatives.',
    emptyMessage: 'Portfolio projects will be added here soon.',
    ctaLabel: 'Discuss a Portfolio Project',
    inquirySubject: 'Portfolio Project Inquiry',
  },
  {
    id: 'commercial',
    title: 'Commercial Project',
    description:
      'Business-focused web applications designed for real customers, reliability, and scale.',
    emptyMessage: 'Commercial projects will be added here soon.',
    ctaLabel: 'Discuss a Commercial Project',
    inquirySubject: 'Commercial Project Inquiry',
  },
  {
    id: 'erp',
    title: 'ERP Projects',
    description:
      'Structured business management, inventory, billing, and workflow systems for teams.',
    emptyMessage: 'ERP projects will be added here soon.',
    ctaLabel: 'Discuss an ERP Project',
    inquirySubject: 'ERP Project Inquiry',
  },
];

export interface MyAppItem {
  id: string;
  categoryId: MyAppCategoryId;
  name: string;
  subtitle: string;
  category: string;
  platform: string;
  role: string;
  image: string;
  shortDescription: string;
  overview: string;
  keyFeatures: string[];
  techStack: string[];
  inquirySubject: string;
}

export const MY_APPS: MyAppItem[] = [
  {
    id: 'veg-farm',
    categoryId: 'my-projects',
    name: 'Veg Farm',
    subtitle: 'Farm Management & Fresh Produce Web App',
    category: 'My Projects',
    platform: 'Web & Mobile Responsive',
    role: 'Product Design & Frontend Development',
    image: '/src/assets/images/my_app_veg_farm_1798713619172.jpg',
    shortDescription:
      'A simple, responsive web app built for managing vegetable farm plots, tracking daily harvests, and organizing fresh produce stock.',
    overview:
      'Veg Farm is a personal app designed to streamline everyday farm operations in one clear interface—from monitoring planted beds and watering schedules to keeping track of harvested vegetables and produce availability.',
    keyFeatures: [
      'Clean dashboard overview for active garden beds, crops, and daily tasks',
      'Harvest logging to record collected produce quantities and dates',
      'Watering, planting, and seasonal care reminders',
      'Simple produce inventory tracking for fresh stock readiness',
      'Mobile-friendly layout usable outdoors on phones and tablets',
    ],
    techStack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    inquirySubject: 'Inquiry about Veg Farm App',
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'exp-iomarket',
    title: 'Software Engineer',
    organization: 'io-market.com',
    period: 'November 2021 – Present',
    highlight: 'React & Next.js',
    description:
      'Developing and maintaining React-based web applications with a focus on usability, responsive interfaces, performance, and quality releases.',
    bullets: [
      'Developed and maintained React-based web applications, focusing on usability, responsive interfaces, and performance.',
      'Built single-page applications using React.js, Redux, and Next.js, and developed reusable components for maintainable products.',
      'Integrated third-party and RESTful APIs and worked with backend data using AJAX and JSON.',
      'Collaborated on UI implementation and application improvements, troubleshooting issues and supporting quality releases.',
      'Worked with React Hooks and Context API to build interactive user interfaces; supported SEO and performance improvements.',
    ],
  },
  {
    id: 'exp-nexus',
    title: 'Digital Media Coordinator',
    organization: 'nexuseventsindia.com',
    period: 'February 2021 – November 2021',
    highlight: 'Web & Digital',
    description:
      'Supported digital media strategy, responsive web development, and workflow automation using JavaScript.',
    bullets: [
      'Supported digital media strategy and audience engagement through social media, website content, and branding.',
      'Designed and developed a mobile-responsive company website and automated repetitive tasks using JavaScript.',
    ],
  },
  {
    id: 'exp-up2branding',
    title: 'UI/UX Designer',
    organization: 'up2branding.com',
    period: 'January 2020 – February 2021',
    highlight: 'UI/UX & Frontend',
    description:
      'Designed user-focused interfaces informed by user needs and research inputs while building responsive, interactive web pages.',
    bullets: [
      'Designed user-focused interfaces, using user needs and research inputs to inform design decisions.',
      'Created responsive web pages with HTML, CSS, and JavaScript, and implemented animations and transitions to improve usability.',
    ],
  },
];

export const DESIGN_SKILLS: SkillMetric[] = [
  { name: 'Requirement Understanding & Product Lifecycle', level: 92 },
  { name: 'Feature Planning, Prioritization & User Stories', level: 90 },
  { name: 'User-Centric Problem Solving & UX Collaboration', level: 94 },
  { name: 'Agile / Scrum, Backlog & Sprint Coordination', level: 88 },
  { name: 'Release Coordination, QA & Stakeholder Communication', level: 90 },
];

export const TECHNICAL_SKILLS: SkillMetric[] = [
  { name: 'React.js, Next.js, TypeScript & Tailwind CSS', level: 96 },
  { name: 'Redux, Context API, Zustand & Recoil', level: 92 },
  { name: 'REST APIs, JSON, AJAX, Node.js, Express.js & SQL', level: 88 },
  { name: 'Jira, GitHub, CI/CD Pipelines & Firebase Hosting', level: 90 },
  { name: 'Google Analytics, Lighthouse, Jest & RTL', level: 86 },
];

export const SKILL_CATEGORIES: SkillCategoryGroup[] = [
  {
    id: 'cat-product',
    title: 'Product & Delivery',
    subtitle: 'Strategy & Execution',
    items: [
      'Requirement understanding',
      'Product lifecycle awareness',
      'Feature planning and prioritization',
      'User stories and acceptance criteria',
      'User-centric problem solving',
      'UX collaboration',
      'Release coordination',
      'Product improvement',
    ],
  },
  {
    id: 'cat-ways-of-working',
    title: 'Ways of Working & Analytics',
    subtitle: 'Collaboration & Tracking',
    items: [
      'Agile/Scrum fundamentals',
      'Task and backlog tracking',
      'Cross-functional collaboration',
      'Stakeholder communication',
      'Sprint coordination',
      'Testing and quality checks',
      'Jira',
      'GitHub',
      'Google Analytics',
    ],
  },
  {
    id: 'cat-frontend',
    title: 'Frontend & Hosting',
    subtitle: 'UI Engineering & Deployment',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Angular',
      'Tailwind CSS',
      'Bootstrap',
      'Material-UI',
      'Web hosting',
      'Deployment workflows',
      'CI/CD pipelines',
      'Firebase Hosting',
    ],
  },
  {
    id: 'cat-backend',
    title: 'Backend, State & Platforms',
    subtitle: 'Data & CMS Ecosystems',
    items: [
      'C# (.NET)',
      'Node.js',
      'Express.js',
      'SQL',
      'PostgreSQL',
      'REST APIs',
      'JSON',
      'AJAX',
      'Redux',
      'Context API',
      'Zustand',
      'Recoil',
      'WordPress',
      'Firebase',
      'Strapi',
      'Sanity',
    ],
  },
  {
    id: 'cat-design',
    title: 'Design & Quality',
    subtitle: 'Visual Craft, Testing & Speed',
    items: [
      'Figma',
      'Adobe XD',
      'Canva',
      'Sketch',
      'Jest',
      'React Testing Library',
      'Postman',
      'Lighthouse',
      'Webpack',
      'Babel',
      'Code splitting',
      'Lazy loading',
    ],
  },
  {
    id: 'cat-ai-tools',
    title: 'AI-Powered Development',
    subtitle: 'Accelerated Workflows',
    items: [
      'Claude',
      'Google AI Studio',
      'OpenAI Codex',
      'Google Antigravity',
      'Coding support',
      'Debugging',
      'Refactoring',
      'Rapid prototyping',
    ],
  },
];
