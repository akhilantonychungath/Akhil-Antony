import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  createLead,
  extractFriendlyFirestoreError,
  LEAD_CONSTRAINTS,
} from '../services/leadsService';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  prefilledSubject: string;
  focusTrigger: number;
}

interface CountryPhoneFormat {
  code: string;
  name: string;
  flag: string;
  dialCode: string;
  minDigits: number;
  maxDigits: number;
  placeholder: string;
  patternLabel: string;
  format: (digits: string) => string;
}

const COUNTRY_PHONE_FORMATS: CountryPhoneFormat[] = [
  {
    code: 'IN',
    name: 'India',
    flag: '🇮🇳',
    dialCode: '+91',
    minDigits: 10,
    maxDigits: 10,
    placeholder: '83040 50083',
    patternLabel: 'XXXXX XXXXX',
    format: (d) => (d.length <= 5 ? d : `${d.slice(0, 5)} ${d.slice(5, 10)}`),
  },
  {
    code: 'US',
    name: 'United States',
    flag: '🇺🇸',
    dialCode: '+1',
    minDigits: 10,
    maxDigits: 10,
    placeholder: '(555) 234-5678',
    patternLabel: '(XXX) XXX-XXXX',
    format: (d) => {
      if (d.length <= 3) return d.length ? `(${d}` : '';
      if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
      return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 10)}`;
    },
  },
  {
    code: 'CA',
    name: 'Canada',
    flag: '🇨🇦',
    dialCode: '+1',
    minDigits: 10,
    maxDigits: 10,
    placeholder: '(416) 555-0192',
    patternLabel: '(XXX) XXX-XXXX',
    format: (d) => {
      if (d.length <= 3) return d.length ? `(${d}` : '';
      if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
      return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6, 10)}`;
    },
  },
  {
    code: 'GB',
    name: 'United Kingdom',
    flag: '🇬🇧',
    dialCode: '+44',
    minDigits: 10,
    maxDigits: 10,
    placeholder: '7700 900123',
    patternLabel: 'XXXX XXXXXX',
    format: (d) => (d.length <= 4 ? d : `${d.slice(0, 4)} ${d.slice(4, 10)}`),
  },
  {
    code: 'AE',
    name: 'United Arab Emirates',
    flag: '🇦🇪',
    dialCode: '+971',
    minDigits: 9,
    maxDigits: 9,
    placeholder: '50 123 4567',
    patternLabel: 'XX XXX XXXX',
    format: (d) => {
      if (d.length <= 2) return d;
      if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`;
      return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 9)}`;
    },
  },
  {
    code: 'SA',
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    dialCode: '+966',
    minDigits: 9,
    maxDigits: 9,
    placeholder: '50 123 4567',
    patternLabel: 'XX XXX XXXX',
    format: (d) => {
      if (d.length <= 2) return d;
      if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`;
      return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 9)}`;
    },
  },
  {
    code: 'QA',
    name: 'Qatar',
    flag: '🇶🇦',
    dialCode: '+974',
    minDigits: 8,
    maxDigits: 8,
    placeholder: '5512 3456',
    patternLabel: 'XXXX XXXX',
    format: (d) => (d.length <= 4 ? d : `${d.slice(0, 4)} ${d.slice(4, 8)}`),
  },
  {
    code: 'AU',
    name: 'Australia',
    flag: '🇦🇺',
    dialCode: '+61',
    minDigits: 9,
    maxDigits: 9,
    placeholder: '412 345 678',
    patternLabel: 'XXX XXX XXX',
    format: (d) => {
      if (d.length <= 3) return d;
      if (d.length <= 6) return `${d.slice(0, 3)} ${d.slice(3)}`;
      return `${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 9)}`;
    },
  },
  {
    code: 'SG',
    name: 'Singapore',
    flag: '🇸🇬',
    dialCode: '+65',
    minDigits: 8,
    maxDigits: 8,
    placeholder: '8123 4567',
    patternLabel: 'XXXX XXXX',
    format: (d) => (d.length <= 4 ? d : `${d.slice(0, 4)} ${d.slice(4, 8)}`),
  },
  {
    code: 'DE',
    name: 'Germany',
    flag: '🇩🇪',
    dialCode: '+49',
    minDigits: 10,
    maxDigits: 11,
    placeholder: '151 23456789',
    patternLabel: 'XXX XXXXXXXX',
    format: (d) => (d.length <= 3 ? d : `${d.slice(0, 3)} ${d.slice(3, 11)}`),
  },
  {
    code: 'CH',
    name: 'Switzerland',
    flag: '🇨🇭',
    dialCode: '+41',
    minDigits: 9,
    maxDigits: 9,
    placeholder: '79 123 45 67',
    patternLabel: 'XX XXX XX XX',
    format: (d) => {
      if (d.length <= 2) return d;
      if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`;
      if (d.length <= 7) return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
      return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`;
    },
  },
  {
    code: 'NL',
    name: 'Netherlands',
    flag: '🇳🇱',
    dialCode: '+31',
    minDigits: 9,
    maxDigits: 9,
    placeholder: '6 1234 5678',
    patternLabel: 'X XXXX XXXX',
    format: (d) => {
      if (d.length <= 1) return d;
      if (d.length <= 5) return `${d.slice(0, 1)} ${d.slice(1)}`;
      return `${d.slice(0, 1)} ${d.slice(1, 5)} ${d.slice(5, 9)}`;
    },
  },
  {
    code: 'FR',
    name: 'France',
    flag: '🇫🇷',
    dialCode: '+33',
    minDigits: 9,
    maxDigits: 9,
    placeholder: '6 12 34 56 78',
    patternLabel: 'X XX XX XX XX',
    format: (d) => {
      const parts: string[] = [];
      if (d.length > 0) parts.push(d.slice(0, 1));
      if (d.length > 1) parts.push(d.slice(1, 3));
      if (d.length > 3) parts.push(d.slice(3, 5));
      if (d.length > 5) parts.push(d.slice(5, 7));
      if (d.length > 7) parts.push(d.slice(7, 9));
      return parts.join(' ');
    },
  },
  {
    code: 'JP',
    name: 'Japan',
    flag: '🇯🇵',
    dialCode: '+81',
    minDigits: 10,
    maxDigits: 10,
    placeholder: '90-1234-5678',
    patternLabel: 'XX-XXXX-XXXX',
    format: (d) => {
      if (d.length <= 2) return d;
      if (d.length <= 6) return `${d.slice(0, 2)}-${d.slice(2)}`;
      return `${d.slice(0, 2)}-${d.slice(2, 6)}-${d.slice(6, 10)}`;
    },
  },
];

function formatPhoneDigits(raw: string, country: CountryPhoneFormat): string {
  const digits = raw.replace(/\D/g, '').slice(0, country.maxDigits);
  return country.format(digits);
}

interface FormState {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function formatFullPhone(data: FormState): string {
  if (!data.phone.trim()) return '';
  const country =
    COUNTRY_PHONE_FORMATS.find((c) => c.code === data.countryCode) ??
    COUNTRY_PHONE_FORMATS[0];
  return `${country.dialCode} ${data.phone.trim()}`;
}

function buildMailtoHref(data: FormState): string {
  const fullPhone = formatFullPhone(data);
  const lines = [
    `Name: ${data.name.trim() || 'Not provided'}`,
    `Email: ${data.email.trim() || 'Not provided'}`,
    fullPhone ? `Phone: ${fullPhone}` : null,
    '',
    data.message.trim(),
  ].filter((line): line is string => line !== null);

  return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    data.subject.trim() || 'Portfolio Inquiry',
  )}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export function ContactSection({ prefilledSubject, focusTrigger }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    countryCode: 'IN',
    phone: '',
    email: '',
    subject: prefilledSubject,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [needsActivation, setNeedsActivation] = useState(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<FormState | null>(null);
  const [savedStorage, setSavedStorage] = useState<'firebase' | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const selectedCountry =
    COUNTRY_PHONE_FORMATS.find((c) => c.code === form.countryCode) ??
    COUNTRY_PHONE_FORMATS[0];

  useEffect(() => {
    if (prefilledSubject) {
      setSubmittedInquiry(null);
      setForm((prev) => ({ ...prev, subject: prefilledSubject }));
    }
  }, [prefilledSubject]);

  useEffect(() => {
    if (focusTrigger > 0) {
      window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  }, [focusTrigger]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    const country =
      COUNTRY_PHONE_FORMATS.find((c) => c.code === data.countryCode) ??
      COUNTRY_PHONE_FORMATS[0];
    const phoneDigits = data.phone.replace(/\D/g, '');

    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (data.name.trim().length > LEAD_CONSTRAINTS.nameMax) {
      nextErrors.name = `Name must be ${LEAD_CONSTRAINTS.nameMax} characters or fewer.`;
    }
    if (
      phoneDigits.length > 0 &&
      (phoneDigits.length < country.minDigits || phoneDigits.length > country.maxDigits)
    ) {
      const rangeLabel =
        country.minDigits === country.maxDigits
          ? `${country.maxDigits} digits`
          : `${country.minDigits}–${country.maxDigits} digits`;
      nextErrors.phone = `Enter a valid ${country.name} number (${rangeLabel}, e.g. ${country.placeholder}).`;
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (
      data.email.trim().length > LEAD_CONSTRAINTS.emailMax ||
      !LEAD_CONSTRAINTS.emailPattern.test(data.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    } else if (data.subject.trim().length > LEAD_CONSTRAINTS.subjectMax) {
      nextErrors.subject = `Subject must be ${LEAD_CONSTRAINTS.subjectMax} characters or fewer.`;
    }
    if (data.message.trim().length < 12) {
      nextErrors.message = 'Please include a brief overview (at least 12 characters).';
    } else if (data.message.trim().length > LEAD_CONSTRAINTS.messageMax) {
      nextErrors.message = `Message must be ${LEAD_CONSTRAINTS.messageMax} characters or fewer.`;
    }
    return nextErrors;
  };

  const handleCountryChange = (nextCode: string) => {
    const nextCountry =
      COUNTRY_PHONE_FORMATS.find((c) => c.code === nextCode) ??
      COUNTRY_PHONE_FORMATS[0];
    setForm((prev) => ({
      ...prev,
      countryCode: nextCountry.code,
      phone: formatPhoneDigits(prev.phone, nextCountry),
    }));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handlePhoneChange = (rawValue: string) => {
    const formatted = formatPhoneDigits(rawValue, selectedCountry);
    setForm((prev) => ({ ...prev, phone: formatted }));
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setNeedsActivation(false);
    setIsSubmitting(true);

    const fullPhone = formatFullPhone(form);
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

    try {
      const leadResult = await createLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: fullPhone,
        subject: form.subject.trim(),
        message: form.message.trim(),
        source: 'contact_form',
      });

      if (web3FormsKey) {
        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              access_key: web3FormsKey,
              from_name: form.name.trim(),
              name: form.name.trim(),
              email: form.email.trim(),
              replyto: form.email.trim(),
              phone: fullPhone || 'Not provided',
              subject: `[Portfolio Inquiry] ${form.subject.trim()}`,
              message: form.message.trim(),
            }),
          });
        } catch {
          // Email forwarding is secondary; lead is already stored in database
        }
      }

      setSavedStorage(leadResult.storage);
      setSubmittedInquiry({ ...form });
    } catch (err) {
      setSubmitError(
        extractFriendlyFirestoreError(
          err,
          'Could not save your message right now. You can send immediately via your email app below.',
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedInquiry(null);
    setSavedStorage(null);
    setSubmitError('');
    setNeedsActivation(false);
    setForm({
      name: '',
      countryCode: selectedCountry.code,
      phone: '',
      email: '',
      subject: '',
      message: '',
    });
    setErrors({});
  };

  const submittedFullPhone = submittedInquiry ? formatFullPhone(submittedInquiry) : '';

  return (
    <section id="contact" className="section-divider py-20 lg:py-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[14px] font-semibold text-[#FF014F] mb-2">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.02em] text-[#1E2125] dark:text-[#F8FAFC]">
            Contact With Me
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Designer Contact Card */}
          <div className="lg:col-span-5 surface-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Architectural Studio Banner */}
              <div className="w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#DCE3EA] via-[#E9EEF3] to-[#F4F7FA] dark:from-[#171722] dark:via-[#111119] dark:to-[#0A0A0F] dark:border dark:border-[#FF014F]/20 p-6 flex flex-col justify-between relative">
                {/* <svg
                  aria-hidden="true"
                  viewBox="0 0 360 200"
                  className="absolute inset-0 w-full h-full opacity-45"
                  fill="none"
                >
                  <circle cx="305" cy="45" r="78" stroke="#94A3B8" strokeWidth="0.9" />
                  <circle cx="305" cy="45" r="46" stroke="#FF014F" strokeOpacity="0.45" strokeWidth="1" />
                  <line x1="0" y1="145" x2="360" y2="145" stroke="#94A3B8" strokeWidth="0.75" />
                  <line x1="210" y1="0" x2="210" y2="200" stroke="#94A3B8" strokeWidth="0.75" />
                </svg> */}

                <div className="relative z-10 flex items-center gap-2 text-[12px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8]">
                  <MapPin className="w-3.5 h-3.5 text-[#FF014F]" />
                  <span>{PROFILE.location}</span>
                </div>

                <div className="relative z-10">
                  <p className="text-[13px] font-medium text-[#64707D] dark:text-[#A1A1AA]">
                    Typical response time
                  </p>
                  <p className="text-[20px] font-extrabold text-[#1E2125] dark:text-[#F8FAFC] font-[var(--font-display)]">
                    Within 24 Hours
                  </p>
                </div>
              </div>

              <h3 className="mt-7 text-[26px] font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                {PROFILE.name}
              </h3>
              <p className="mt-1 text-[14px] font-medium text-[#64707D] dark:text-[#A1A1AA]">
                {PROFILE.roleTitle}
              </p>

              <p className="mt-5 text-[15px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8]">
                {PROFILE.availability}
              </p>

              <p className="mt-3 text-[13px] leading-relaxed text-[#64707D] dark:text-[#A1A1AA]">
                {PROFILE.fullAddress}
              </p>

              {/* Direct Contact Lines */}
              <div className="mt-6 space-y-3 pt-5 border-t border-[#DCE1E7] dark:border-[#FF014F]/20 text-[14px]">
                <div className="flex items-center gap-3 text-[#3C3E41] dark:text-[#D4D4D8]">
                  <Phone className="w-4 h-4 text-[#FF014F] shrink-0" />
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#FF014F] transition-colors font-medium tabular-nums"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-[#3C3E41] dark:text-[#D4D4D8]">
                  <WhatsAppIcon className="w-4 h-4 text-[#16A34A] dark:text-[#22C55E] shrink-0" />
                  <a
                    href={PROFILE.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#16A34A] dark:hover:text-[#22C55E] transition-colors font-medium tabular-nums"
                  >
                    WhatsApp · {PROFILE.phone}
                  </a>
                </div>
                <div className="flex items-center justify-between gap-2 text-[#3C3E41] dark:text-[#D4D4D8]">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-[#FF014F] shrink-0" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="hover:text-[#FF014F] transition-colors font-medium truncate"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-[12px] font-semibold text-[#64707D] dark:text-[#A1A1AA] hover:text-[#FF014F] transition-colors cursor-pointer shrink-0 min-h-[36px]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15803D]" />
                        <span className="text-[#15803D]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Social & Direct Action Row */}
            <div className="mt-8 pt-6 border-t border-[#DCE1E7] dark:border-[#FF014F]/20">
              <p className="text-[13px] font-semibold text-[#64707D] dark:text-[#A1A1AA] mb-4">
                Find with me
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href={PROFILE.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Chat on WhatsApp ${PROFILE.phone}`}
                  title={`WhatsApp (${PROFILE.phone})`}
                  className="surface-btn w-12 h-12 rounded-lg flex items-center justify-center text-[#16A34A] dark:text-[#22C55E] hover:text-white"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                </a>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  aria-label={`Call ${PROFILE.phone}`}
                  title={`Call ${PROFILE.phone}`}
                  className="surface-btn w-12 h-12 rounded-lg flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC]"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${PROFILE.instagramHandle}`}
                  title={`Instagram ${PROFILE.instagramHandle}`}
                  className="surface-btn w-12 h-12 rounded-lg flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC]"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="surface-btn w-12 h-12 rounded-lg flex items-center justify-center text-[#1E2125] dark:text-[#F8FAFC]"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7 surface-card rounded-2xl p-7 sm:p-9">
            {submittedInquiry ? (
              <div className="h-full flex flex-col justify-center items-start py-8">
                <div className="w-14 h-14 rounded-xl bg-white dark:bg-[#191924] dark:border dark:border-[#FF014F]/25 shadow-sm flex items-center justify-center text-[#15803D] dark:text-[#22C55E]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="mt-6 text-2xl font-extrabold text-[#1E2125] dark:text-[#F8FAFC]">
                  Message Sent &amp; Saved
                </h3>
                {savedStorage && (
                  <span className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-semibold bg-[#15803D]/10 text-[#15803D] dark:bg-[#22C55E]/15 dark:text-[#4ADE80]">
                    <Check className="w-3.5 h-3.5" />
                    Saved to Leads
                  </span>
                )}
                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#3C3E41] dark:text-[#D4D4D8] max-w-lg">
                  Thank you, <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">{submittedInquiry.name}</span>. Your message regarding{' '}
                  <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">&ldquo;{submittedInquiry.subject}&rdquo;</span> has been sent to{' '}
                  <span className="font-semibold text-[#FF014F]">{PROFILE.email}</span>. I will reply to{' '}
                  <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC]">{submittedInquiry.email}</span>
                  {submittedFullPhone && (
                    <>
                      {' '}or reach out at{' '}
                      <span className="font-semibold text-[#1E2125] dark:text-[#F8FAFC] tabular-nums">
                        {submittedFullPhone}
                      </span>
                    </>
                  )}{' '}
                  within one business day.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="surface-btn px-6 py-3 rounded-lg text-[14px] font-semibold text-[#1E2125] dark:text-[#F8FAFC] cursor-pointer min-h-[44px]"
                  >
                    Send Another Message
                  </button>
                  <a
                    href={buildMailtoHref(submittedInquiry)}
                    className="text-[14px] font-semibold text-[#FF014F] hover:underline py-2"
                  >
                    Open in Email App
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      type="text"
                      maxLength={LEAD_CONSTRAINTS.nameMax}
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Alex Rivera"
                      className="surface-input w-full rounded-lg px-4 py-3 text-[15px] text-[#1E2125] dark:text-[#F4F4F5] placeholder:text-[#9AA5B1] dark:placeholder:text-[#71717A]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#C81E3A] dark:text-[#FB7185]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[13px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-2"
                    >
                      Phone Number <span className="text-[#64707D] dark:text-[#A1A1AA] font-normal">(Optional)</span>
                    </label>
                    <div className="flex items-stretch gap-2">
                      <div className="relative surface-input rounded-lg shrink-0 focus-within:border-[#ff014f] focus-within:shadow-[0_0_0_3px_rgba(255,1,79,0.1)]">
                        <div
                          aria-hidden="true"
                          className="h-full pl-3 pr-8 py-3 text-[14px] font-semibold text-[#1E2125] dark:text-[#F4F4F5] tabular-nums flex items-center gap-1.5 whitespace-nowrap pointer-events-none"
                        >
                          <span>{selectedCountry.flag}</span>
                          <span>{selectedCountry.dialCode}</span>
                        </div>
                        <ChevronDown
                          aria-hidden="true"
                          className="w-4 h-4 text-[#64707D] dark:text-[#A1A1AA] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        />
                        <select
                          id="contact-country"
                          aria-label="Country dialing code"
                          value={form.countryCode}
                          onChange={(e) => handleCountryChange(e.target.value)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer dark:bg-[#101016] dark:text-[#F4F4F5]"
                        >
                          {COUNTRY_PHONE_FORMATS.map((country) => (
                            <option key={country.code} value={country.code}>
                              {country.flag} {country.dialCode} ({country.code}) — {country.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        value={form.phone}
                        onChange={(e) => handlePhoneChange(e.target.value)}
                        placeholder={selectedCountry.placeholder}
                        className="surface-input w-full min-w-0 rounded-lg px-4 py-3 text-[15px] text-[#1E2125] dark:text-[#F4F4F5] placeholder:text-[#9AA5B1] dark:placeholder:text-[#71717A] tabular-nums"
                      />
                    </div>
                    {errors.phone ? (
                      <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#C81E3A] dark:text-[#FB7185]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    ) : (
                      <p className="mt-1.5 text-[12px] text-[#64707D] dark:text-[#A1A1AA] tabular-nums">
                        {selectedCountry.name} ({selectedCountry.dialCode}) · Format:{' '}
                        {selectedCountry.patternLabel}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    maxLength={LEAD_CONSTRAINTS.emailMax}
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    className="surface-input w-full rounded-lg px-4 py-3 text-[15px] text-[#1E2125] dark:text-[#F4F4F5] placeholder:text-[#9AA5B1] dark:placeholder:text-[#71717A]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#C81E3A] dark:text-[#FB7185]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-[13px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    maxLength={LEAD_CONSTRAINTS.subjectMax}
                    value={form.subject}
                    onChange={(e) => {
                      setForm({ ...form, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: undefined });
                    }}
                    placeholder="Product Redesign or Design System Inquiry"
                    className="surface-input w-full rounded-lg px-4 py-3 text-[15px] text-[#1E2125] dark:text-[#F4F4F5] placeholder:text-[#9AA5B1] dark:placeholder:text-[#71717A]"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#C81E3A] dark:text-[#FB7185]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-[#3C3E41] dark:text-[#D4D4D8] mb-2"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    maxLength={LEAD_CONSTRAINTS.messageMax}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell me about your product, goals, and target timeline..."
                    className="surface-input w-full rounded-lg px-4 py-3 text-[15px] text-[#1E2125] dark:text-[#F4F4F5] placeholder:text-[#9AA5B1] dark:placeholder:text-[#71717A] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium text-[#C81E3A] dark:text-[#FB7185]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-lg bg-[#FF014F] text-white text-[14px] font-semibold tracking-wide shadow-[0_8px_20px_rgba(255,1,79,0.22)] hover:bg-[#D90042] disabled:opacity-70 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {submitError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C81E3A]/30 bg-[#FFF1F2] dark:bg-[#230E16] px-4 py-3.5 text-[13px] text-[#9F1239] dark:text-[#FDA4AF] space-y-2.5"
                >
                  <p className="flex items-start gap-2 font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    {needsActivation && (
                      <form
                        action={`https://formsubmit.co/${PROFILE.email}`}
                        method="POST"
                        target="_blank"
                        className="inline"
                      >
                        <input type="hidden" name="name" value={form.name.trim()} />
                        <input type="hidden" name="email" value={form.email.trim()} />
                        <input
                          type="hidden"
                          name="phone"
                          value={formatFullPhone(form) || 'Not provided'}
                        />
                        <input
                          type="hidden"
                          name="_subject"
                          value={`[Portfolio Inquiry] ${form.subject.trim()}`}
                        />
                        <input type="hidden" name="message" value={form.message.trim()} />
                        <input type="hidden" name="_captcha" value="false" />
                        <button
                          type="submit"
                          className="inline-flex items-center gap-1.5 font-semibold text-[#FF014F] hover:underline cursor-pointer"
                        >
                          <span>Send &amp; Activate Form in New Tab</span>
                        </button>
                      </form>
                    )}
                    <a
                      href={buildMailtoHref(form)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#FF014F] hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send directly via Email App ({PROFILE.email})</span>
                    </a>
                  </div>
                </div>
              )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
