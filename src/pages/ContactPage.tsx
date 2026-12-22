import { FormEvent, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import { CATEGORIES, LOCAL_IMAGES } from '../data/catalogue';
import { STATIC_PAGE_SEO } from '../data/seo';
import { usePageSeo } from '../utils/seo';

interface EnquiryRecord {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  category: string;
  furnitureName: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'casaora_submitted_enquiries';

export function ContactPage() {
  const [searchParams] = useSearchParams();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('');
  const [furnitureName, setFurnitureName] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<EnquiryRecord | null>(null);
  const [savedEnquiries, setSavedEnquiries] = useState<EnquiryRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as EnquiryRecord[]) : [];
    } catch {
      return [];
    }
  });

  usePageSeo({
    path: STATIC_PAGE_SEO.contact.url,
    title: STATIC_PAGE_SEO.contact.title,
    description: STATIC_PAGE_SEO.contact.description,
    ogType: STATIC_PAGE_SEO.contact.ogType,
    image: LOCAL_IMAGES.heroLiving,
  });

  useEffect(() => {
    const furn = searchParams.get('furniture');
    const cat = searchParams.get('category');
    const colour = searchParams.get('colour');
    if (furn) setFurnitureName(furn);
    if (cat) setCategory(cat);
    if (colour && !message) {
      setMessage(`Preferred finish / colourway: ${colour}. `);
    }
  }, [searchParams]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!category.trim()) {
      nextErrors.category = 'Please select a furniture category.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please describe your furniture requirements.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const record: EnquiryRecord = {
      id: `ENQ-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category: category.trim(),
      furnitureName: furnitureName.trim(),
      message: message.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const nextList = [record, ...savedEnquiries].slice(0, 5);
    setSavedEnquiries(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }
    setSubmittedEnquiry(record);
  };

  const handleClearHistory = () => {
    setSavedEnquiries([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const buildMailtoHref = (rec: EnquiryRecord) => {
    const subject = encodeURIComponent(
      `CASAORA Furniture Enquiry: ${rec.furnitureName || rec.category}`
    );
    const body = encodeURIComponent(
      `Reference: ${rec.id}\nName: ${rec.fullName}\nPhone: ${rec.phone}\nCategory: ${
        rec.category
      }\nFurniture: ${rec.furnitureName || 'General'}\n\nRequirements:\n${rec.message}`
    );
    return `mailto:hello@casaora.in?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (rec: EnquiryRecord) => {
    const text = encodeURIComponent(
      `Hello CASAORA (${rec.id}), I am ${rec.fullName}. Enquiring about ${
        rec.furnitureName || rec.category
      }: ${rec.message}`
    );
    return `https://wa.me/919876543210?text=${text}`;
  };

  return (
    <>
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-section-md">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase tracking-widest text-light-secondary">
            Design Consultation
          </span>
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface">
            Contact CASAORA for Custom Furniture Enquiries
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl">
            Request custom dimensions,{' '}
            <Link
              to="/blogs/solid-wood-vs-engineered-wood"
              className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
            >
              timber finish samples
            </Link>
            , or a bespoke quotation from our{' '}
            <Link
              to="/about"
              className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
            >
              Nashik atelier
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-gutter-lg py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left: Enquiry Form */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl">
            <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-xs">
              How do you request a custom furniture quote?
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg">
              Our design specialists respond within one business day with material options from our{' '}
              <Link
                to="/collections"
                className="underline decoration-light-outline-variant underline-offset-4 hover:text-light-primary hover:decoration-light-primary transition-colors"
              >
                furniture collections
              </Link>{' '}
              and lead times.
            </p>

            {!submittedEnquiry ? (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">
                      Full Name *
                    </span>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Ananya Deshmukh"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                    {errors.fullName && (
                      <span role="alert" className="font-body text-body-sm text-light-error">
                        {errors.fullName}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">
                      Email Address *
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                    {errors.email && (
                      <span role="alert" className="font-body text-body-sm text-light-error">
                        {errors.email}
                      </span>
                    )}
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">
                      Phone Number *
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    />
                    {errors.phone && (
                      <span role="alert" className="font-body text-body-sm text-light-error">
                        {errors.phone}
                      </span>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-md text-light-on-surface">
                      Furniture Category *
                    </span>
                    <select
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      aria-invalid={Boolean(errors.category)}
                      className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                    >
                      <option value="">Select a category</option>
                      {CATEGORIES.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                    {errors.category && (
                      <span role="alert" className="font-body text-body-sm text-light-error">
                        {errors.category}
                      </span>
                    )}
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Furniture Name (Optional)
                  </span>
                  <input
                    type="text"
                    value={furnitureName}
                    onChange={(e) => setFurnitureName(e.target.value)}
                    placeholder="e.g. Aarav Lounge Sofa, Sahyadri Dining Table"
                    className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    Message / Requirements *
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your room dimensions, preferred timber or fabric finish, and delivery city..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full bg-light-surface border border-light-outline-variant rounded-sm px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
                  />
                  {errors.message && (
                    <span role="alert" className="font-body text-body-sm text-light-error">
                      {errors.message}
                    </span>
                  )}
                </label>

                <div className="pt-gutter-xs flex flex-col gap-gutter-sm">
                  <button
                    type="submit"
                    className="w-full sm:w-auto self-start inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-xl py-3.5 rounded-sm uppercase tracking-widest hover:bg-light-primary-container transition-colors duration-150 ease-state-change cursor-pointer"
                  >
                    <span className="font-body text-label-lg">Submit Enquiry</span>
                  </button>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Your enquiry is saved locally for quick reference and can be dispatched directly
                    to our atelier via email or WhatsApp.
                  </p>
                </div>
              </form>
            ) : (
              <div className="bg-light-surface-variant border border-light-primary rounded-sm p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center gap-gutter-sm text-light-primary">
                  <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-headline-sm">
                    Enquiry Saved &amp; Prepared ({submittedEnquiry.id})
                  </h3>
                </div>
                <p className="font-body text-body-md text-light-on-surface">
                  Thank you, {submittedEnquiry.fullName}. Your enquiry for{' '}
                  {submittedEnquiry.furnitureName
                    ? `${submittedEnquiry.furnitureName} (${submittedEnquiry.category})`
                    : submittedEnquiry.category}{' '}
                  is ready to dispatch to our Nashik design desk.
                </p>
                <div className="flex flex-wrap gap-gutter-sm pt-2">
                  <a
                    href={buildMailtoHref(submittedEnquiry)}
                    className="inline-flex items-center gap-1.5 bg-light-primary text-light-on-primary px-gutter-md py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                  <a
                    href={buildWhatsAppHref(submittedEnquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-light-secondary text-light-on-secondary px-gutter-md py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedEnquiry(null)}
                    className="border border-light-primary text-light-primary px-gutter-md py-2.5 rounded-sm font-body text-label-lg uppercase tracking-wider hover:bg-light-surface-container transition-colors cursor-pointer"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>

          {savedEnquiries.length > 0 && (
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-md">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  Recent Saved Enquiries
                </h3>
                <button
                  type="button"
                  onClick={handleClearHistory}
                  className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-error cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                {savedEnquiries.map((rec) => (
                  <div
                    key={rec.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-label text-label-md text-light-secondary tabular-nums">
                        {rec.id} · {rec.submittedAt}
                      </p>
                      <p className="font-body text-body-md font-bold text-light-on-surface">
                        {rec.furnitureName || rec.category}
                      </p>
                      <p className="font-body text-body-sm text-light-on-surface-variant line-clamp-1">
                        {rec.message}
                      </p>
                    </div>
                    <a
                      href={buildMailtoHref(rec)}
                      aria-label={`Open email enquiry draft for ${rec.furnitureName || rec.category}`}
                      className="font-label text-label-md text-light-primary hover:underline whitespace-nowrap shrink-0"
                    >
                      Email Draft →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Direct Contact, Atelier Location Map & Socials */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Where can you reach our Nashik atelier?
            </h2>

            <div className="flex flex-col gap-gutter-md pt-1">
              <a href="mailto:hello@casaora.in" className="flex items-start gap-gutter-md group">
                <Mail className="w-5 h-5 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block font-label text-label-md text-light-on-surface-variant">
                    EMAIL
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface group-hover:text-light-primary">
                    hello@casaora.in
                  </span>
                </div>
              </a>

              <a href="tel:+919876543210" className="flex items-start gap-gutter-md group">
                <Phone className="w-5 h-5 text-light-secondary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <span className="block font-label text-label-md text-light-on-surface-variant">
                    PHONE
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface group-hover:text-light-primary tabular-nums">
                    +91 98765 43210
                  </span>
                </div>
              </a>

              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with a CASAORA design specialist on WhatsApp"
                className="flex items-start gap-gutter-md group"
              >
                <MessageCircle
                  className="w-5 h-5 text-light-secondary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-label text-label-md text-light-on-surface-variant">
                    WHATSAPP
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface group-hover:text-light-primary inline-flex items-center gap-1">
                    <span>Chat with a Design Specialist</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-gutter-md">
                <MapPin
                  className="w-5 h-5 text-light-secondary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-label text-label-md text-light-on-surface-variant">
                    ATELIER &amp; SHOWROOM
                  </span>
                  <span className="font-body text-body-lg text-light-on-surface">
                    Nashik, Maharashtra, India
                  </span>
                  <span className="block font-body text-body-sm text-light-on-surface-variant">
                    Open Mon–Sat · 10:00 AM – 7:00 PM IST
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Atelier Location Map Card */}
          <div className="bg-light-surface-container border border-light-outline-variant rounded-sm overflow-hidden flex flex-col">
            <div className="group/img relative h-44 bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden">
              <svg
                viewBox="0 0 420 180"
                className="w-full h-full"
                role="img"
                aria-label="Architectural street map of CASAORA Atelier on Gangapur Road, Nashik"
              >
                <rect width="420" height="180" fill="#EFEEEA" />
                {/* Architectural grid lines */}
                <path
                  d="M0 45 H420 M0 95 H420 M0 140 H420 M70 0 V180 M170 0 V180 M280 0 V180 M360 0 V180"
                  stroke="#C0C8C3"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                {/* Godavari River bend */}
                <path
                  d="M0 155 Q120 132 230 148 T420 128"
                  fill="none"
                  stroke="#8EBEA8"
                  strokeWidth="12"
                  opacity="0.55"
                />
                {/* Gangapur Road */}
                <path
                  d="M15 76 Q140 82 220 74 T405 64"
                  fill="none"
                  stroke="#023727"
                  strokeWidth="3.5"
                />
                <path
                  d="M170 15 L176 165"
                  fill="none"
                  stroke="#717974"
                  strokeWidth="2"
                />
                {/* Atelier Pin */}
                <circle cx="215" cy="74" r="14" fill="#023727" opacity="0.16" />
                <circle cx="215" cy="74" r="6" fill="#914C18" stroke="#FAF9F5" strokeWidth="2" />
                <text
                  x="228"
                  y="70"
                  fill="#1B1C1A"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="Lato, sans-serif"
                >
                  CASAORA Atelier
                </text>
                <text
                  x="228"
                  y="84"
                  fill="#414944"
                  fontSize="9"
                  fontFamily="Red Hat Mono, monospace"
                >
                  GANGAPUR RD · NASHIK
                </text>
                <text
                  x="24"
                  y="148"
                  fill="#1F4E3D"
                  fontSize="9"
                  fontFamily="Red Hat Mono, monospace"
                >
                  GODAVARI RIVERFRONT
                </text>
              </svg>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-black/75 backdrop-blur-[2px] px-3 py-2 text-white font-body text-xs leading-snug opacity-0 translate-y-1 transition-all duration-300 ease-out group-hover/img:opacity-100 group-hover/img:translate-y-0"
              >
                Architectural street map of CASAORA Atelier on Gangapur Road, Nashik
              </div>
            </div>
            <div className="p-gutter-lg flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  CASAORA Nashik Atelier
                </h3>
                <span className="font-label text-label-sm text-light-secondary tabular-nums">
                  19.9975° N, 73.7580° E
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Gangapur Road Design District, Nashik, Maharashtra 422013, India
              </p>
            </div>
          </div>

          {/* Social Media Links */}
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-sm p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant">
              Follow CASAORA
            </span>
            <div className="flex items-center gap-gutter-md font-body text-body-md">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow CASAORA on Instagram"
                className="text-light-primary hover:underline"
              >
                Instagram
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow CASAORA on Pinterest"
                className="text-light-primary hover:underline"
              >
                Pinterest
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow CASAORA on LinkedIn"
                className="text-light-primary hover:underline"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
