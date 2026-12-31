import type { PageId } from '../App';

interface PageSeoConfig {
  title: string;
  description: string;
  robots: string;
  path: string;
}

const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const PAGE_SEO: Record<PageId, PageSeoConfig> = {
  home: {
    title: 'Akhil Antony — Product Manager & Web Developer Portfolio',
    description:
      'Akhil Antony (Akhil C A) — Product Manager, Web Developer, and Software Engineer in Thrissur, Kerala. Building high-performance web applications, websites, portfolios, and Shopify stores with React, Next.js & UI/UX design.',
    robots: DEFAULT_ROBOTS,
    path: '/',
  },
  about: {
    title: 'About Akhil Antony — Software Engineer & Product Manager',
    description:
      'Learn about Akhil Antony (Akhil C A), React & Next.js Software Engineer at io-market.com with 6+ years across UI/UX design, web engineering, and freelance web development in Thrissur, Kerala.',
    robots: DEFAULT_ROBOTS,
    path: '/about',
  },
  services: {
    title: 'Services — Web Apps, Websites, Portfolios & Shopify | Akhil Antony',
    description:
      'Explore web development and UI/UX services by Akhil Antony: commercial web applications, custom web page designing, portfolio websites, React & Next.js apps, and Shopify e-commerce stores.',
    robots: DEFAULT_ROBOTS,
    path: '/services',
  },
  apps: {
    title: 'My Apps — My Projects, Portfolio, Commercial & ERP Projects | Akhil Antony',
    description:
      'Explore My Apps by Akhil Antony across My Projects (including Veg Farm), Portfolio, Commercial Project, and ERP Projects.',
    robots: DEFAULT_ROBOTS,
    path: '/apps',
  },
  students: {
    title: 'Student Projects — BCA, MCA & B.Tech Web Apps | Akhil Antony',
    description:
      'Academic and final-year web application builds and UI/UX prototypes for BCA, MCA, B.Sc CS, and B.Tech students using React, Next.js, Angular, and full-stack databases.',
    robots: DEFAULT_ROBOTS,
    path: '/students',
  },
  resume: {
    title: 'Career Path & Resume — Akhil Antony (Akhil C A)',
    description:
      'Career timeline, MCA & BCA education, software engineering experience at io-market.com, React/Next.js stack, and AI-powered development workflows of Akhil Antony.',
    robots: DEFAULT_ROBOTS,
    path: '/career-path',
  },
  contact: {
    title: 'Contact Akhil Antony — Web Development & Product Inquiries',
    description:
      'Get in touch with Akhil Antony via email, phone, WhatsApp, or project inquiry form for React web applications, websites, portfolios, and UI/UX collaborations.',
    robots: DEFAULT_ROBOTS,
    path: '/contact',
  },
  admin: {
    title: 'Admin Leads Portal | Akhil Antony',
    description: 'Admin dashboard for managing portfolio and chatbot leads.',
    robots: 'noindex, nofollow',
    path: '/admin',
  },
  'not-found': {
    title: '404 — Page Not Found | Akhil Antony',
    description:
      'The requested page could not be found on Akhil Antony’s portfolio.',
    robots: 'noindex, nofollow',
    path: '/404',
  },
};

function setMetaContent(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string,
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/** Synchronizes document title, meta description, robots directive, Open Graph, and canonical link. */
export function applyPageSeo(page: PageId) {
  const seo = PAGE_SEO[page];
  document.title = seo.title;

  setMetaContent('meta[name="description"]', 'name', 'description', seo.description);
  setMetaContent('meta[name="robots"]', 'name', 'robots', seo.robots);
  setMetaContent('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMetaContent(
    'meta[property="og:description"]',
    'property',
    'og:description',
    seo.description,
  );
  setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMetaContent(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    seo.description,
  );

  const canonicalHref = `${window.location.origin}${seo.path}`;
  setMetaContent('meta[property="og:url"]', 'property', 'og:url', canonicalHref);

  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalHref);
}
