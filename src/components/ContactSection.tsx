import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, User } from 'lucide-react';
import { CORE_SERVICES, FIRM_INFO } from '../data/siddhuDefaults';
import {
  submitPublicInquiry,
  validateInquiryInput,
} from '../lib/firestoreService';
import {
  SCHEMA_LIMITS,
  SERVICE_TYPE_OPTIONS,
  ServiceTypeOption,
} from '../types/models';

interface ContactSectionProps {
  prefillSubject?: string;
  onNavigateView: (view: 'public' | 'admin', hash?: string) => void;
}

export function ContactSection({
  prefillSubject,
  onNavigateView,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState<ServiceTypeOption>(
    SERVICE_TYPE_OPTIONS[0],
  );
  const [location, setLocation] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receiptId, setReceiptId] = useState<string | null>(null);

  useEffect(() => {
    if (prefillSubject) {
      setMessage(
        `Inquiry regarding work similar to: ${prefillSubject}. Please share tender availability and discussion schedule.`,
      );
      setReceiptId(null);
    }
  }, [prefillSubject]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const payload = {
      name,
      organization,
      phone,
      email,
      serviceType,
      location,
      message,
    };

    const validationError = validateInquiryInput(payload);
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitPublicInquiry(payload);
      setReceiptId(id);
      setName('');
      setOrganization('');
      setPhone('');
      setEmail('');
      setLocation('');
      setMessage('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? 'Could not submit inquiry right now. Please try again or call us directly.'
          : 'Submission failed.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section id="contact" className="bg-white py-20 lg:py-28">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Direct Office Contact */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#8E6A1E] tracking-wide mb-2.5">
                  Office &amp; Tender Desk · Gajraula, Amroha
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#14284A] tracking-tight mb-5">
                  Contact Siddhu Enterprises
                </h2>
                <p className="text-sm sm:text-base text-[#4E5E73] leading-relaxed mb-9">
                  For departmental tenders, civil engineering joint ventures, road works, or
                  irrigation contract inquiries across Uttar Pradesh, submit your requirements or
                  reach our office directly.
                </p>

                <dl className="divide-y divide-[#DCE3EC] border-t border-b border-[#DCE3EC]">
                  <div className="py-4 flex items-start gap-3.5">
                    <User className="w-4 h-4 text-[#8E6A1E] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#5B6B80]">Proprietor</dt>
                      <dd className="text-sm font-semibold text-[#14284A] mt-0.5">
                        {FIRM_INFO.proprietor}
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Phone className="w-4 h-4 text-[#8E6A1E] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#5B6B80]">Phone</dt>
                      <dd className="mt-0.5">
                        <a
                          href={FIRM_INFO.phoneHref}
                          className="text-sm font-semibold font-mono tabular-nums text-[#14284A] hover:text-[#8E6A1E] transition-colors"
                        >
                          +91 {FIRM_INFO.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <Mail className="w-4 h-4 text-[#8E6A1E] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#5B6B80]">Email</dt>
                      <dd className="mt-0.5">
                        <a
                          href={FIRM_INFO.emailHref}
                          className="text-sm font-semibold text-[#14284A] hover:text-[#8E6A1E] transition-colors break-all"
                        >
                          {FIRM_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5">
                    <MapPin className="w-4 h-4 text-[#8E6A1E] mt-1 shrink-0" />
                    <div>
                      <dt className="text-xs text-[#5B6B80]">Registered Office</dt>
                      <dd className="text-sm text-[#2B3A4F] leading-relaxed mt-0.5">
                        {FIRM_INFO.address}
                      </dd>
                      <a
                        href={FIRM_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E6A1E] hover:text-[#14284A] mt-2 transition-colors"
                      >
                        Get Directions on Google Maps
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Column: Live Firestore Tender / Project Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#F3F5F8] border border-[#DCE3EC] p-7 sm:p-10">
                <h3 className="text-xl font-bold text-[#14284A] mb-1.5">
                  Send a Project or Tender Inquiry
                </h3>
                <p className="text-sm text-[#5B6B80] mb-7">
                  Submissions are recorded directly in our backend desk for prompt review by
                  Shri Hemendra Singh&apos;s office.
                </p>

                {receiptId ? (
                  <div className="bg-white border border-[#DCE3EC] p-7">
                    <div className="flex items-start gap-3.5 mb-4">
                      <CheckCircle2 className="w-6 h-6 text-[#1F3A5F] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-lg font-bold text-[#14284A]">
                          Inquiry Received
                        </h4>
                        <p className="text-sm text-[#4E5E73] mt-1 leading-relaxed">
                          Thank you for contacting Siddhu Enterprises. Your message has been
                          saved to our office records and our team will respond shortly.
                        </p>
                      </div>
                    </div>
                    <p className="text-xs font-mono text-[#5B6B80] py-3 border-t border-b border-[#DCE3EC] mb-5">
                      Reference ID: <span className="text-[#14284A] font-semibold">{receiptId}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setReceiptId(null)}
                      className="px-5 py-2.5 text-sm font-medium text-white bg-[#14284A] hover:bg-[#1F3A5F] transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    {errorMsg && (
                      <div
                        role="alert"
                        className="p-3.5 bg-red-50 border border-red-200 text-sm text-red-800"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inq-name"
                          className="block text-xs font-semibold text-[#14284A] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          required
                          maxLength={SCHEMA_LIMITS.inquiry.nameMax}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g., Rajesh Kumar"
                          className="w-full bg-white border border-[#C9D3E0] px-3.5 py-2.5 text-sm text-[#14284A] placeholder:text-[#8E9CAD] focus:outline-none focus:border-[#14284A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-org"
                          className="block text-xs font-semibold text-[#14284A] mb-1.5"
                        >
                          Department / Organization
                        </label>
                        <input
                          id="inq-org"
                          type="text"
                          maxLength={SCHEMA_LIMITS.inquiry.organizationMax}
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="e.g., PWD Division / Private Agency"
                          className="w-full bg-white border border-[#C9D3E0] px-3.5 py-2.5 text-sm text-[#14284A] placeholder:text-[#8E9CAD] focus:outline-none focus:border-[#14284A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inq-phone"
                          className="block text-xs font-semibold text-[#14284A] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="inq-phone"
                          type="tel"
                          required
                          maxLength={SCHEMA_LIMITS.inquiry.phoneMax}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="e.g., 9876543210"
                          className="w-full bg-white border border-[#C9D3E0] px-3.5 py-2.5 text-sm font-mono text-[#14284A] placeholder:font-sans placeholder:text-[#8E9CAD] focus:outline-none focus:border-[#14284A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inq-email"
                          className="block text-xs font-semibold text-[#14284A] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="inq-email"
                          type="email"
                          maxLength={SCHEMA_LIMITS.inquiry.emailMax}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@department.gov.in"
                          className="w-full bg-white border border-[#C9D3E0] px-3.5 py-2.5 text-sm text-[#14284A] placeholder:text-[#8E9CAD] focus:outline-none focus:border-[#14284A]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="inq-service"
                          className="block text-xs font-semibold text-[#14284A] mb-1.5"
                        >
                          Work Category *
                        </label>
                        <select
                          id="inq-service"
                          value={serviceType}
                          onChange={(e) =>
                            setServiceType(e.target.value as ServiceTypeOption)
                          }
                          className="w-full bg-white border border-[#C9D3E0] px-3.5 py-2.5 text-sm text-[#14284A] focus:outline-none focus:border-[#14284A]"
                        >
                          {SERVICE_TYPE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="inq-location"
                          className="block text-xs font-semibold text-[#14284A] mb-1.5"
                        >
                          Site Location / District
                        </label>
                        <input
                          id="inq-location"
                          type="text"
                          maxLength={SCHEMA_LIMITS.inquiry.locationMax}
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g., Amroha / Moradabad / Meerut"
                          className="w-full bg-white border border-[#C9D3E0] px-3.5 py-2.5 text-sm text-[#14284A] placeholder:text-[#8E9CAD] focus:outline-none focus:border-[#14284A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inq-message"
                        className="block text-xs font-semibold text-[#14284A] mb-1.5"
                      >
                        Work Scope / Tender Details *
                      </label>
                      <textarea
                        id="inq-message"
                        rows={4}
                        required
                        maxLength={SCHEMA_LIMITS.inquiry.messageMax}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Describe project scope, tentative timeline, or tender reference..."
                        className="w-full bg-white border border-[#C9D3E0] px-3.5 py-2.5 text-sm text-[#14284A] placeholder:text-[#8E9CAD] focus:outline-none focus:border-[#14284A]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-[#5B6B80]">
                        Your contact details remain confidential with Siddhu Enterprises.
                      </p>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-6 py-3 text-sm font-semibold text-white bg-[#14284A] hover:bg-[#1F3A5F] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="bg-[#0E1D37] text-white border-t border-white/10">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            <div className="lg:col-span-4">
              <p
                className="text-xl font-bold tracking-tight text-white mb-1"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {FIRM_INFO.name}
              </p>
              <p className="text-xs font-medium text-[#D6A94A] mb-4">
                {FIRM_INFO.disciplineLine}
              </p>
              <p className="text-sm text-white/70 leading-relaxed max-w-xs">
                Class A government-registered civil, road, and irrigation works contractor based
                in Gajraula, Amroha, Uttar Pradesh.
              </p>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-xs font-semibold text-[#D6A94A] mb-4">Quick Links</h3>
              <ul className="space-y-2.5 text-sm text-white/78">
                {[
                  { label: 'Home', hash: '#top' },
                  { label: 'About', hash: '#about' },
                  { label: 'Services', hash: '#services' },
                  { label: 'Projects', hash: '#projects' },
                  { label: 'Registrations', hash: '#registrations' },
                  { label: 'Financials', hash: '#financials' },
                ].map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => onNavigateView('public', item.hash)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold text-[#D6A94A] mb-4">Core Works</h3>
              <ul className="space-y-2.5 text-sm text-white/78">
                {CORE_SERVICES.map((svc) => (
                  <li key={svc.index}>
                    <button
                      type="button"
                      onClick={() => onNavigateView('public', '#services')}
                      className="hover:text-white transition-colors text-left cursor-pointer"
                    >
                      {svc.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-xs font-semibold text-[#D6A94A] mb-4">Office Contact</h3>
              <div className="space-y-2.5 text-sm text-white/78">
                <p className="leading-relaxed">{FIRM_INFO.address}</p>
                <p>Proprietor: {FIRM_INFO.proprietor}</p>
                <p>
                  Phone:{' '}
                  <a href={FIRM_INFO.phoneHref} className="font-mono hover:text-white">
                    {FIRM_INFO.phone}
                  </a>
                </p>
                <p>
                  <a href={FIRM_INFO.emailHref} className="hover:text-white break-all">
                    {FIRM_INFO.email}
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/55">
            <p>© Siddhu Enterprises, Gajraula, Amroha (U.P.). All Rights Reserved.</p>
            <button
              type="button"
              onClick={() => onNavigateView('admin')}
              className="text-white/70 hover:text-[#D6A94A] transition-colors self-start sm:self-auto cursor-pointer"
            >
              Admin Backend Portal
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
