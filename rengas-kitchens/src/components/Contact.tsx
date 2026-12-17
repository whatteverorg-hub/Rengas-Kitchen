import { type FormEvent, useState } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, getWhatsAppUrl } from '../data/siteData';
import { Reveal, SectionHeader } from './MotionPrimitives';

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  email: '',
  service: 'Modular Kitchens',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedData, setValidatedData] = useState<FormState | null>(null);

  const validate = (data: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const digitsOnly = data.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (data.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave it blank.';
      }
    }

    if (!data.service.trim()) {
      nextErrors.service = 'Please select a service.';
    }

    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your space (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedData(form);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setValidatedData(null);
  };

  const preparedWhatsAppMessage = validatedData
    ? [
        `Hello Rengas Kitchens! I'd like to enquire about ${validatedData.service}.`,
        `Name: ${validatedData.name.trim()}`,
        `Phone: ${validatedData.phone.trim()}`,
        validatedData.email.trim() ? `Email: ${validatedData.email.trim()}` : null,
        `Requirements: ${validatedData.message.trim()}`,
      ]
        .filter(Boolean)
        .join('\n')
    : undefined;

  return (
    <section id="contact" className="bg-[#F8F6F2] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Details & Direct Actions */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Get in Touch"
              title="Let's Create a Space You'll Love."
              subtitle="Planning your dream kitchen or upgrading your interiors? Let's discuss your ideas."
            />

            <Reveal delay={0.12} className="mt-10 space-y-6 border-t border-[#141413]/12 pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#A5864F]" strokeWidth={1.6} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]">
                    Showroom &amp; Studio
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[#6E685F]">
                    {BUSINESS_INFO.name}
                    <br />
                    {BUSINESS_INFO.shortAddress}
                  </p>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#A5864F] transition-colors hover:text-[#141413]"
                  >
                    Get Directions on Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#A5864F]" strokeWidth={1.6} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]">
                    Phone
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-1 inline-block font-serif text-2xl text-[#141413] transition-colors hover:text-[#A5864F]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#A5864F]" strokeWidth={1.6} />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]">
                    Hours
                  </p>
                  <p className="mt-1 text-sm text-[#6E685F]">
                    Closes at 8:30 PM (call ahead to confirm opening hours)
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  aria-label={`Call Now ${BUSINESS_INFO.phoneDisplay}`}
                  className="group inline-flex w-full items-center justify-center gap-2.5 border border-[#141413] bg-[#C6A76E] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-all duration-300 hover:bg-[#141413] hover:text-[#F8F6F2] sm:w-auto"
                >
                  <Phone className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  <span>Call Now · {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-3 bg-[#141413] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F6F2] transition-colors duration-300 hover:bg-[#C6A76E] hover:text-[#141413] sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Validated Consultation Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <div className="border border-[#141413]/12 bg-[#EAE4DA]/45 p-7 sm:p-10 lg:p-12">
                {validatedData ? (
                  <div className="space-y-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A5864F]">
                      Enquiry Ready to Send
                    </p>
                    <h3 className="font-serif text-3xl text-[#141413]">
                      Send Your Details Directly to Rengas Kitchens
                    </h3>
                    <p className="text-sm leading-relaxed text-[#6E685F]">
                      Your enquiry details have been validated. Because this website does not
                      use a backend mail server, please click below to send your pre-filled
                      enquiry directly via WhatsApp or call us at{' '}
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="font-semibold text-[#141413] underline"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>

                    <div className="border border-[#141413]/10 bg-[#F8F6F2] p-5 text-sm text-[#1C1B19]">
                      <p>
                        <span className="font-semibold">Name:</span> {validatedData.name}
                      </p>
                      <p className="mt-1">
                        <span className="font-semibold">Phone:</span> {validatedData.phone}
                      </p>
                      {validatedData.email && (
                        <p className="mt-1">
                          <span className="font-semibold">Email:</span> {validatedData.email}
                        </p>
                      )}
                      <p className="mt-1">
                        <span className="font-semibold">Service:</span> {validatedData.service}
                      </p>
                      <p className="mt-1">
                        <span className="font-semibold">Message:</span> {validatedData.message}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                      <a
                        href={getWhatsAppUrl(preparedWhatsAppMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 bg-[#141413] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F6F2] transition-colors hover:bg-[#C6A76E] hover:text-[#141413]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#25D366]" />
                        Send via WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#141413]/30 px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#141413] transition-colors hover:border-[#141413]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Edit Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <h3 className="font-serif text-3xl font-normal text-[#141413]">
                        Book a Free Consultation
                      </h3>
                      <p className="mt-1.5 text-sm text-[#6E685F]">
                        Share your requirements and our team will help you plan your space.
                      </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]"
                        >
                          Name <span className="text-[#A5864F]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => {
                            setForm({ ...form, name: e.target.value });
                            if (errors.name) setErrors({ ...errors, name: undefined });
                          }}
                          placeholder="Your full name"
                          className="mt-2 w-full border border-[#141413]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#141413] placeholder:text-[#6E685F]/60 focus:border-[#A5864F] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]"
                        >
                          Phone Number <span className="text-[#A5864F]">*</span>
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => {
                            setForm({ ...form, phone: e.target.value });
                            if (errors.phone) setErrors({ ...errors, phone: undefined });
                          }}
                          placeholder="+91 98765 43210"
                          className="mt-2 w-full border border-[#141413]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#141413] placeholder:text-[#6E685F]/60 focus:border-[#A5864F] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]"
                        >
                          Email <span className="font-normal text-[#6E685F]">(Optional)</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => {
                            setForm({ ...form, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="you@example.com"
                          className="mt-2 w-full border border-[#141413]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#141413] placeholder:text-[#6E685F]/60 focus:border-[#A5864F] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-service"
                          className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]"
                        >
                          Service Interested In <span className="text-[#A5864F]">*</span>
                        </label>
                        <select
                          id="contact-service"
                          value={form.service}
                          onChange={(e) => {
                            setForm({ ...form, service: e.target.value });
                            if (errors.service) setErrors({ ...errors, service: undefined });
                          }}
                          className="mt-2 w-full border border-[#141413]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#141413] focus:border-[#A5864F] focus:outline-none"
                        >
                          {SERVICES.map((svc) => (
                            <option key={svc.id} value={svc.title}>
                              {svc.title}
                            </option>
                          ))}
                        </select>
                        {errors.service && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.service}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#141413]"
                      >
                        Message <span className="text-[#A5864F]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Tell us about your kitchen layout, home location in Madurai, or interior goals..."
                        className="mt-2 w-full border border-[#141413]/20 bg-[#F8F6F2] px-4 py-3 text-sm text-[#141413] placeholder:text-[#6E685F]/60 focus:border-[#A5864F] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full cursor-pointer bg-[#141413] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F6F2] transition-colors duration-300 hover:bg-[#C6A76E] hover:text-[#141413]"
                    >
                      Prepare Consultation Enquiry
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
