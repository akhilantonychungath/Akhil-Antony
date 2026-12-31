import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Instagram,
  Mail,
  X,
} from 'lucide-react';
import { ABOUT_PHOTOS, PROFILE } from '../data/portfolioData';

interface ConnectChannel {
  id: string;
  label: string;
  value: string;
  description: string;
  actionLabel: string;
  href: string;
  external: boolean;
  icon: 'instagram' | 'linkedin' | 'mail';
}

const CONNECT_CHANNELS: ConnectChannel[] = [
  {
    id: 'instagram',
    label: 'Instagram Profile',
    value: PROFILE.instagramHandle,
    description: 'Lifestyle moments, workspace snapshots, and visual craft.',
    actionLabel: 'Follow on Instagram',
    href: PROFILE.socials.instagram,
    external: true,
    icon: 'instagram',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    value: PROFILE.name,
    description: 'React & Next.js experience, career milestones, and updates.',
    actionLabel: 'Connect on LinkedIn',
    href: PROFILE.socials.linkedin,
    external: true,
    icon: 'linkedin',
  },
  {
    id: 'email',
    label: 'Direct Email',
    value: PROFILE.email,
    description: 'Project inquiries, freelance collaborations, and direct messages.',
    actionLabel: 'Send an Email',
    href: `mailto:${PROFILE.email}`,
    external: false,
    icon: 'mail',
  },
];

function ChannelIcon({ icon }: { icon: ConnectChannel['icon'] }) {
  switch (icon) {
    case 'instagram':
      return <Instagram className="w-6 h-6" />;
    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'mail':
      return <Mail className="w-6 h-6" />;
  }
}

function CompanyLink({ domain }: { domain: string }) {
  return (
    <a
      href={`https://${domain}`}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[#FF014F] dark:text-[#FF4D88] hover:text-[#D90042] dark:hover:text-[#FF85B3] transition-colors"
    >
      {domain}
    </a>
  );
}

interface AboutSectionProps {
  onContactClick: () => void;
}

export function AboutSection({ onContactClick }: AboutSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % ABOUT_PHOTOS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ABOUT_PHOTOS.length) % ABOUT_PHOTOS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const primaryPhoto = ABOUT_PHOTOS[0];
  const secondaryPhotos = ABOUT_PHOTOS.slice(1);
  const activePhoto = lightboxIndex !== null ? ABOUT_PHOTOS[lightboxIndex] : null;

  return (
    <section id="about" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-stretch">
          {/* Left Column: Curated 3-Photo Editorial Gallery */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Primary Large Portrait */}
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              aria-label={`View larger photo: ${primaryPhoto.caption}`}
              className="group surface-card rounded-2xl p-3.5 text-left cursor-pointer w-full"
            >
              <div className="aspect-[4/4.3] w-full rounded-xl overflow-hidden bg-[#DFE5EB] dark:bg-[#16161F]">
                {!failedImages[primaryPhoto.id] ? (
                  <img
                    src={primaryPhoto.src}
                    alt={primaryPhoto.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [primaryPhoto.id]: true }))
                    }
                    className={`w-full h-full object-cover ${primaryPhoto.objectPosition} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-sm font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                    {PROFILE.name}
                  </div>
                )}
              </div>
            </button>

            {/* Secondary 2-Up Photo Strip */}
            <div className="grid grid-cols-2 gap-5">
              {secondaryPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx + 1)}
                  aria-label={`View larger photo: ${photo.caption}`}
                  className="group surface-card rounded-2xl p-3 text-left cursor-pointer w-full"
                >
                  <div className="aspect-[4/4.6] w-full rounded-xl overflow-hidden bg-[#DFE5EB] dark:bg-[#16161F]">
                    {!failedImages[photo.id] ? (
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                        }
                        className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-300 ease-out group-hover:scale-[1.04]`}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-4 text-xs font-semibold text-[#64707D] dark:text-[#A1A1AA]">
                        {PROFILE.name}
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Personal Story, Facts & Instagram Feature */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
                About Me
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#1E2125] dark:text-[#F8FAFC]">
                Crafting fast React web apps with a designer&apos;s eye
              </h2>

              <div className="mt-6 space-y-4 text-[16px] leading-[1.78] text-[#3C3E41] dark:text-[#D4D4D8] max-w-[66ch]">
                <p>
                  I&apos;m <strong className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">{PROFILE.name}</strong>, a React Frontend Developer and Product Manager based in Thrissur, Kerala. My path started in user research and interface design at <CompanyLink domain="up2branding.com" />, evolved through responsive web building and digital strategy at <CompanyLink domain="nexuseventsindia.com" />, and grew into full-time React &amp; Next.js software engineering at <CompanyLink domain="io-market.com" />.
                </p>
                <p>
                  Alongside my engineering role, I&apos;ve spent over three years partnering with freelance clients to design and ship five major web applications—from e-commerce storefronts to business platforms. Holding an MCA and BCA from Bharathiar University, I care deeply about clean component architecture, subtle motion, Lighthouse speed, and practical AI-assisted workflows that move ideas from sketch to production.
                </p>
              </div>

              {/* Clean Unboxed Personal Facts Grid */}
              <dl className="mt-8 pt-7 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                <div>
                  <dt className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">Full Name</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                    {PROFILE.name} ({PROFILE.resumeName})
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">Current Role</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                    Software Engineer · <CompanyLink domain="io-market.com" />
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">Education</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                    MCA &amp; BCA · Bharathiar University
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">Based In</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                    Kunnamkulam, Thrissur, Kerala
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">Email</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#1E2125] dark:text-[#F8FAFC]">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-[#FF014F] dark:text-[#FF4D88] hover:text-[#D90042] dark:hover:text-[#FF85B3] transition-colors break-all"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA]">Instagram</dt>
                  <dd className="mt-1 text-[15px] font-semibold text-[#FF014F]">
                    <a
                      href={PROFILE.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <span>{PROFILE.instagramHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Social & Direct Contact Feature Strips + Primary Actions */}
            <div className="mt-9 space-y-6">
              <div className="space-y-4">
                {CONNECT_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={channel.external ? '_blank' : undefined}
                    rel={channel.external ? 'noopener noreferrer' : undefined}
                    className="group surface-card-hover rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 cursor-pointer"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#191924] dark:border dark:border-[#FF014F]/25 shadow-sm flex items-center justify-center text-[#FF014F] shrink-0">
                        <ChannelIcon icon={channel.icon} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold text-[#FF014F]">
                          {channel.label}
                        </p>
                        <p className="text-[17px] font-bold text-[#1E2125] dark:text-[#F8FAFC] group-hover:text-[#FF014F] transition-colors truncate">
                          {channel.value}
                        </p>
                        <p className="text-[13px] text-[#64707D] dark:text-[#A1A1AA]">
                          {channel.description}
                        </p>
                      </div>
                    </div>
                    <span className="surface-btn inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-[13px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 min-h-[44px]">
                      <span>{channel.actionLabel}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center gap-4 w-full lg:w-auto">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="w-full lg:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-[#FF014F] text-white text-[14px] font-semibold shadow-[0_8px_20px_rgba(255,1,79,0.22)] hover:bg-[#D90042] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  Get In Touch
                </button>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full lg:w-auto surface-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>LinkedIn Profile</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.resumePdfUrl}
                  download="Akhil_Antony_Resume.pdf"
                  className="w-full lg:w-auto surface-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Photo Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Photo gallery viewer"
        >
          <div
            className="fixed inset-0 bg-[#1E2125]/75 dark:bg-black/85 backdrop-blur-sm"
            onClick={() => setLightboxIndex(null)}
          />

          <div className="relative z-10 w-full max-w-3xl bg-[#ECF0F3] dark:bg-[#0D0D12] rounded-2xl p-4 sm:p-6 shadow-2xl border border-white/80 dark:border-[#FF014F]/25">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="surface-btn absolute top-4 right-4 z-20 w-11 h-11 rounded-full flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative aspect-[4/4.5] max-h-[72vh] w-full rounded-xl overflow-hidden bg-[#DFE5EB] dark:bg-[#16161F] mx-auto">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${activePhoto.objectPosition}`}
              />
            </div>

            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="text-[14px] font-medium text-[#3C3E41] dark:text-[#D4D4D8]">
                {activePhoto.caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + ABOUT_PHOTOS.length) % ABOUT_PHOTOS.length,
                    )
                  }
                  aria-label="Previous photo"
                  className="surface-btn w-10 h-10 rounded-lg flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA] tabular-nums px-1">
                  {lightboxIndex + 1} / {ABOUT_PHOTOS.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % ABOUT_PHOTOS.length)
                  }
                  aria-label="Next photo"
                  className="surface-btn w-10 h-10 rounded-lg flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
