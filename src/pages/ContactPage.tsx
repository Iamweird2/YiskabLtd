import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { useEnquiryList } from '../context/EnquiryListContext';
import { SITE_CONFIG } from '../data/siteConfig';

interface ContactPageProps {
  initialCategory?: string;
  onOpenSpecBuilder: () => void;
}

interface ChallengeState {
  mode: 'server' | 'static';
  question: string;
  token: string;
  expectedStaticAnswer?: number;
  issuedAt?: number;
  loading: boolean;
}

interface SubmitSuccess {
  delivery: 'emailed' | 'pending_smtp' | 'formspree' | 'static_ready' | 'accepted';
  referenceId?: string;
  mailtoHref: string;
  whatsappHref: string;
}

const ENQUIRY_CATEGORIES = [
  'General Enquiry',
  'Storage & Mixing Tanks',
  'Homogenizers',
  'Pipelines & Hoods',
  'Stainless Furniture',
  'On-Site Welding & Maintenance',
];

function getStaticFormspreeUrl(): string | null {
  const raw = import.meta.env.VITE_FORMSPREE_URL;
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed.startsWith('https://')) return null;
  return trimmed;
}

export function ContactPage({
  initialCategory,
  onOpenSpecBuilder,
}: ContactPageProps) {
  const { items, removeItem, clearItems } = useEnquiryList();
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState(
    initialCategory && ENQUIRY_CATEGORIES.includes(initialCategory)
      ? initialCategory
      : 'General Enquiry'
  );
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot field
  const [challengeAnswer, setChallengeAnswer] = useState('');
  const [copiedAddress, setCopiedAddress] = useState(false);

  const [challenge, setChallenge] = useState<ChallengeState>({
    mode: 'server',
    question: '',
    token: '',
    loading: true,
  });

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmitSuccess | null>(null);

  useEffect(() => {
    if (initialCategory && ENQUIRY_CATEGORIES.includes(initialCategory)) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const makeStaticChallenge = useCallback(() => {
    const a = Math.floor(Math.random() * 8) + 2;
    const b = Math.floor(Math.random() * 7) + 1;
    setChallenge({
      mode: 'static',
      question: `What is ${a} + ${b}?`,
      token: '',
      expectedStaticAnswer: a + b,
      issuedAt: Date.now(),
      loading: false,
    });
  }, []);

  const loadChallenge = useCallback(async () => {
    setChallenge((prev) => ({ ...prev, loading: true }));
    setChallengeAnswer('');
    try {
      const res = await fetch('/api/enquiry-challenge', { cache: 'no-store' });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        makeStaticChallenge();
        return;
      }
      const data = (await res.json()) as { question?: string; token?: string };
      if (!data.question || !data.token) {
        makeStaticChallenge();
        return;
      }
      setChallenge({
        mode: 'server',
        question: data.question,
        token: data.token,
        loading: false,
      });
    } catch {
      // Static hosts (e.g. GitHub Pages) have no Express API — switch seamlessly to client-side spam check
      makeStaticChallenge();
    }
  }, [makeStaticChallenge]);

  useEffect(() => {
    void loadChallenge();
  }, [loadChallenge]);

  const buildCombinedMessage = () => {
    const savedSection =
      items.length > 0
        ? [
            'Selected enquiry items:',
            ...items.map((item, idx) =>
              `${idx + 1}. ${item.label}${item.details ? ` — ${item.details}` : ''}`
            ),
            '',
          ].join('\n')
        : '';
    return `${savedSection}${message.trim()}`.trim();
  };

  const buildMailtoHref = (combinedText: string) => {
    const subject = encodeURIComponent(
      `Website Enquiry: ${category} – ${name.trim() || 'New Enquiry'}`
    );
    const bodyLines = [
      `Name: ${name.trim()}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Category: ${category}`,
      '',
      combinedText,
    ].filter((line): line is string => line !== null);
    return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;
  };

  const buildWhatsAppHref = (combinedText: string) => {
    const lines = [
      `Hello Yiskab Distinctive, I would like to make an enquiry (${category}).`,
      `Name: ${name.trim()}${company.trim() ? ` (${company.trim()})` : ''}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      '',
      combinedText,
    ].filter((line): line is string => line !== null);
    return `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);

    if (website.trim().length > 0) {
      // Quietly ignore bot honeypot submission
      return;
    }

    if (name.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }

    const combinedMessage = buildCombinedMessage();
    if (combinedMessage.length < 10) {
      setFormError(
        'Please describe your enquiry or add specifications using the Spec Builder (at least 10 characters).'
      );
      return;
    }

    if (challengeAnswer.trim() === '') {
      setFormError('Please complete the simple math check before sending.');
      return;
    }

    const mailtoHref = buildMailtoHref(combinedMessage);
    const whatsappHref = buildWhatsAppHref(combinedMessage);

    // Static hosting path (GitHub Pages)
    if (challenge.mode === 'static') {
      const elapsed = Date.now() - (challenge.issuedAt ?? 0);
      if (elapsed < 1500) {
        setFormError('Please take a moment to review your message before sending.');
        return;
      }
      if (Number(challengeAnswer.trim()) !== challenge.expectedStaticAnswer) {
        setFormError('Incorrect spam-check answer. Please try again.');
        makeStaticChallenge();
        setChallengeAnswer('');
        return;
      }

      const formspreeUrl = getStaticFormspreeUrl();
      if (formspreeUrl) {
        setSubmitting(true);
        try {
          const res = await fetch(formspreeUrl, {
            method: 'POST',
            headers: {
              Accept: 'application/json',
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              name: name.trim(),
              company: company.trim(),
              email: email.trim(),
              phone: phone.trim(),
              category,
              message: combinedMessage,
            }),
          });
          if (!res.ok) {
            throw new Error('Form endpoint returned error');
          }
          clearItems();
          setSuccess({ delivery: 'formspree', mailtoHref, whatsappHref });
          return;
        } catch {
          setFormError(
            'Automatic delivery failed. You can still send your enquiry below via Email App or WhatsApp.'
          );
          setSuccess({ delivery: 'static_ready', mailtoHref, whatsappHref });
          return;
        } finally {
          setSubmitting(false);
        }
      }

      setSuccess({ delivery: 'static_ready', mailtoHref, whatsappHref });
      return;
    }

    // Full-stack Express API path
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          category,
          message: combinedMessage,
          website,
          challengeToken: challenge.token,
          challengeAnswer: challengeAnswer.trim(),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        delivery?: 'emailed' | 'pending_smtp' | 'accepted';
        referenceId?: string;
      };

      if (!res.ok || !data.ok) {
        setFormError(
          data.error ||
            'Could not submit your enquiry right now. Please email us directly.'
        );
        void loadChallenge();
        return;
      }

      if (data.delivery === 'emailed') {
        clearItems();
      }
      setSuccess({
        delivery: data.delivery ?? 'emailed',
        referenceId: data.referenceId,
        mailtoHref,
        whatsappHref,
      });
    } catch {
      setFormError(
        'Network error while sending your enquiry. Please email yiskabltd@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setMessage('');
    setWebsite('');
    setSuccess(null);
    setFormError(null);
    void loadChallenge();
  };

  const showDirectHandoff =
    success &&
    success.delivery !== 'emailed' &&
    success.delivery !== 'formspree';

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-steel-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-18 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold text-brand-red">Contact</p>
            <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-extrabold tracking-tight text-navy-900">
              Get in touch with our Lagos workshop
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-steel-600 max-w-2xl">
              Call, WhatsApp, email, visit our facility on Meiran Road, or send
              your project enquiry through the form below.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSpecBuilder}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-semibold text-navy-900 bg-white border border-steel-300 rounded-md hover:bg-steel-50 transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Build Custom Spec</span>
          </button>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-14 sm:py-20 bg-steel-50/70">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact details + Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-lg border border-steel-200 p-6 sm:p-7 space-y-6">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-navy-800 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-navy-900">Email</h2>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-1 inline-block text-sm sm:text-base text-navy-800 hover:underline break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-steel-100 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-navy-800 mt-0.5 shrink-0" />
                  <div>
                    <h2 className="text-sm font-semibold text-navy-900">
                      Phone &amp; WhatsApp
                    </h2>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="text-sm sm:text-base text-navy-800 hover:underline tabular-nums"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                      <span aria-hidden="true" className="text-steel-300">
                        ·
                      </span>
                      <a
                        href={SITE_CONFIG.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-navy-800 hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-steel-100 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-navy-800 mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h2 className="text-sm font-semibold text-navy-900">
                      Address
                    </h2>
                    <p className="mt-1 text-sm sm:text-base leading-relaxed text-steel-700">
                      {SITE_CONFIG.fullAddress}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-steel-600 hover:text-navy-900 transition-colors"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-navy-800" />
                            <span>Address copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy address</span>
                          </>
                        )}
                      </button>
                      <span aria-hidden="true" className="text-steel-300">
                        ·
                      </span>
                      <a
                        href={SITE_CONFIG.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-navy-800 hover:text-navy-950 transition-colors"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Embedded map */}
              <div className="bg-white rounded-lg border border-steel-200 overflow-hidden">
                <div className="w-full h-[300px] sm:h-[340px] bg-steel-100">
                  <iframe
                    title="Map showing Meiran Road, Ijaiye Ojokoro, Lagos"
                    src={SITE_CONFIG.osmEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
                <div className="px-4 py-3 border-t border-steel-100 flex items-center justify-between gap-2 text-xs text-steel-500">
                  <span className="truncate">
                    Meiran Road, Ijaiye Ojokoro, Lagos
                  </span>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-navy-800 hover:underline whitespace-nowrap shrink-0"
                  >
                    Directions
                  </a>
                </div>
              </div>
            </div>

            {/* Spam-protected Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-lg border border-steel-200 p-6 sm:p-9">
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">
                  Send an enquiry
                </h2>
                <p className="mt-2 text-sm text-steel-600">
                  Tell us about the tanks, homogenizer, pipeline, or furniture
                  you need. Enquiries are directed to{' '}
                  <span className="font-medium text-navy-900">
                    {SITE_CONFIG.email}
                  </span>
                  .
                </p>

                {/* Attached items from Catalog / Calculator / Spec Builder */}
                {items.length > 0 && !success && (
                  <div className="mt-6 rounded-md border border-steel-200 bg-steel-50 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-navy-900 tabular-nums">
                        Attached enquiry items ({items.length})
                      </p>
                      <button
                        type="button"
                        onClick={clearItems}
                        className="text-xs text-steel-500 hover:text-navy-900 transition-colors"
                      >
                        Clear all
                      </button>
                    </div>
                    <ul className="divide-y divide-steel-200/80">
                      {items.map((item) => (
                        <li
                          key={item.id}
                          className="py-2 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-navy-900">
                              {item.label}
                            </p>
                            {item.details && (
                              <p className="mt-0.5 text-xs text-steel-600 break-words">
                                {item.details}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.label}`}
                            className="p-1.5 text-steel-400 hover:text-red-700 transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {success ? (
                  <div className="mt-8 p-6 rounded-lg border border-steel-200 bg-steel-50 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-navy-800 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="text-lg font-bold text-navy-900">
                          {success.delivery === 'emailed' ||
                          success.delivery === 'formspree'
                            ? 'Enquiry sent to our inbox'
                            : 'Enquiry verified and ready to send'}
                        </h3>
                        {success.referenceId && (
                          <p className="mt-1 text-xs font-mono text-steel-500">
                            Reference: {success.referenceId}
                          </p>
                        )}
                        <p className="mt-2.5 text-sm leading-relaxed text-steel-700">
                          {success.delivery === 'emailed' ||
                          success.delivery === 'formspree'
                            ? `Thank you for contacting ${SITE_CONFIG.companyName}. We have received your message and will reply via email or phone.`
                            : `Your enquiry passed validation and spam checks. Send your pre-filled message straight to ${SITE_CONFIG.email} via your email app or chat on WhatsApp below.`}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      {showDirectHandoff && (
                        <>
                          <a
                            href={success.mailtoHref}
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-navy-900 rounded-md hover:bg-navy-800 transition-colors"
                          >
                            <Mail className="w-4 h-4" />
                            <span>Send via Email App</span>
                          </a>
                          <a
                            href={success.whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] text-sm font-semibold text-navy-900 bg-white border border-steel-300 rounded-md hover:bg-steel-100 transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                            <span>Send on WhatsApp</span>
                          </a>
                        </>
                      )}
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex items-center justify-center px-4 py-2.5 min-h-[42px] text-sm font-medium text-steel-700 hover:text-navy-900 transition-colors"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="mt-7 space-y-5"
                    noValidate
                  >
                    {/* Honeypot field */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] w-px h-px overflow-hidden"
                    >
                      <label htmlFor="enquiry-website">Website</label>
                      <input
                        id="enquiry-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-sm font-medium text-navy-900 mb-1.5"
                        >
                          Full name <span className="text-red-700">*</span>
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md placeholder:text-steel-400 focus:border-navy-800 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-company"
                          className="block text-sm font-medium text-navy-900 mb-1.5"
                        >
                          Company (optional)
                        </label>
                        <input
                          id="enquiry-company"
                          type="text"
                          autoComplete="organization"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Organization name"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md placeholder:text-steel-400 focus:border-navy-800 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-sm font-medium text-navy-900 mb-1.5"
                        >
                          Email address <span className="text-red-700">*</span>
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md placeholder:text-steel-400 focus:border-navy-800 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-sm font-medium text-navy-900 mb-1.5"
                        >
                          Phone number (optional)
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          autoComplete="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g. 080..."
                          className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md placeholder:text-steel-400 focus:border-navy-800 focus:outline-none transition-colors tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-category"
                        className="block text-sm font-medium text-navy-900 mb-1.5"
                      >
                        Equipment category
                      </label>
                      <select
                        id="enquiry-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md focus:border-navy-800 focus:outline-none transition-colors"
                      >
                        {ENQUIRY_CATEGORIES.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="block text-sm font-medium text-navy-900 mb-1.5"
                      >
                        Project details{' '}
                        {items.length === 0 && (
                          <span className="text-red-700">*</span>
                        )}
                      </label>
                      <textarea
                        id="enquiry-message"
                        rows={4}
                        required={items.length === 0}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          items.length > 0
                            ? 'Add any extra delivery notes, preferred dates, or questions...'
                            : 'Describe the equipment type, approximate dimensions or capacity, and any site requirements.'
                        }
                        className="w-full px-3.5 py-2.5 text-sm leading-relaxed text-navy-900 bg-white border border-steel-300 rounded-md placeholder:text-steel-400 focus:border-navy-800 focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    {/* Spam check */}
                    <div className="p-4 rounded-md border border-steel-200 bg-steel-50">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <label
                          htmlFor="enquiry-spam-check"
                          className="text-sm font-medium text-navy-900"
                        >
                          Spam protection:{' '}
                          <span className="font-normal text-steel-700">
                            {challenge.loading
                              ? 'Loading question...'
                              : challenge.question}
                          </span>
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            id="enquiry-spam-check"
                            type="text"
                            inputMode="numeric"
                            required
                            disabled={challenge.loading}
                            value={challengeAnswer}
                            onChange={(e) => setChallengeAnswer(e.target.value)}
                            placeholder="Answer"
                            className="w-24 px-3 py-2 min-h-[40px] text-sm text-navy-900 bg-white border border-steel-300 rounded-md focus:border-navy-800 focus:outline-none tabular-nums disabled:opacity-60"
                          />
                          <button
                            type="button"
                            onClick={() => void loadChallenge()}
                            aria-label="Load a new math check"
                            title="New question"
                            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-steel-300 bg-white text-steel-600 hover:text-navy-900 hover:bg-steel-100 transition-colors"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded-md border border-red-200 bg-red-50 text-sm text-red-800"
                      >
                        {formError}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={submitting || challenge.loading}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-brand-red rounded-md hover:bg-brand-red-dark disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] transition-all whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4" />
                        <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                      </button>

                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-xs text-steel-600 hover:text-navy-900 underline underline-offset-4 transition-colors"
                      >
                        Or open your email app directly
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
