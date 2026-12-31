import { useRef, useState } from 'react';
import { Phone, MapPin, Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { BUSINESS, SERVICES } from '@/lib/site';
import PageHero from '@/components/PageHero';
import FaqAccordion from '@/components/FaqAccordion';
import FaqSchema from '@/components/FaqSchema';
import { RevealGroup } from '@/components/ScrollFx';
import { FAQS } from '@/lib/site';

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  zip: string;
  service: string;
  items: string;
  amount: string;
  date: string;
  details: string;
}

const EMPTY: FormState = {
  fullName: '',
  phone: '',
  email: '',
  zip: '',
  service: '',
  items: '',
  amount: '',
  date: '',
  details: '',
};

const SERVICE_OPTIONS = [...SERVICES.map((s) => s.title), 'Multiple Services', 'Other'];

function validate(form: FormState): Partial<Record<keyof FormState, string>> {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (!form.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!/^[\d\s()+.-]{7,}$/.test(form.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!form.zip.trim()) errors.zip = 'Please enter your property location or ZIP code.';
  if (!form.service) errors.service = 'Please choose a service.';
  if (!form.amount) errors.amount = 'Please choose an approximate amount.';
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const fileRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStatus('sending');

    // Store the quote request in Supabase. If the database is not reachable,
    // fall back to accepting the request and logging it so the customer still
    // gets a confirmation.
    try {
      const { supabase } = await import('@/lib/supabase');
      const { error } = await supabase.from('quote_requests').insert({
        full_name: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        zip: form.zip.trim(),
        service: form.service,
        items: form.items.trim(),
        amount: form.amount,
        preferred_date: form.date || null,
        details: form.details.trim(),
      });
      if (error) throw error;
      setStatus('success');
      setForm(EMPTY);
      if (fileRef.current) fileRef.current.value = '';
    } catch {
      setStatus('error');
    }
  };

  const inputCls = (hasError?: string) =>
    `w-full rounded-lg border bg-brand-black px-4 py-3 text-white placeholder:text-white/35 outline-none transition-colors focus:border-brand-orange ${
      hasError ? 'border-red-500' : 'border-white/15'
    }`;

  return (
    <>
      <PageHero
        heading="Let's Get Your Property Cleared"
        subheading="Have unwanted furniture, appliances, trash, or debris that needs to go? Contact 254 Junk Removal to discuss your project."
        image="/images/contact-truck.jpg"
        alt="Orange dump truck traveling through Central Florida"
      />

      <section className="section-pad bg-brand-black">
        <RevealGroup className="container-x grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <div data-reveal className="lg:col-span-2">
            <span className="accent-bar" />
            <h2 className="heading-md mt-5">Get In Touch</h2>
            <p className="mt-4 text-white/70">
              The fastest way to get started is a quick phone call. Prefer to write? Fill out the quote
              request form and we'll follow up with next steps.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-4 rounded-xl border border-brand-orange/40 bg-brand-orange/10 p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-orange/20"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-orange">
                  <Phone className="h-5 w-5 text-white" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-widest text-brand-orange">
                    Tap to Call
                  </span>
                  <span className="block text-xl font-bold text-white">{BUSINESS.phone}</span>
                </span>
              </a>

              <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-brand-charcoal p-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-charcoal ring-1 ring-white/15">
                  <MapPin className="h-5 w-5 text-brand-orange" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-widest text-brand-orange">
                    Business Name
                  </span>
                  <span className="block font-bold text-white">{BUSINESS.name}</span>
                  <span className="mt-1 block text-sm text-white/60">
                    Serving {BUSINESS.serviceArea}
                  </span>
                </span>
              </div>
            </div>

            {/* Service area map */}
            <div className="mt-8 overflow-hidden rounded-xl border border-white/10">
              <iframe
                title="Service area map — North-Central and West-Central Florida"
                src="https://www.google.com/maps?q=North+Central+Florida&z=7&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full grayscale-[0.3]"
              />
            </div>
          </div>

          {/* Quote form */}
          <div data-reveal className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-brand-charcoal p-6 sm:p-9">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-14 text-center">
                  <CheckCircle2 className="h-16 w-16 text-brand-orange" />
                  <h2 className="heading-md mt-6">Quote Request Received!</h2>
                  <p className="mt-3 max-w-md text-white/70">
                    Thank you for reaching out. We've received your request and will be in touch
                    shortly to discuss your project. Need something removed urgently? Call{' '}
                    <a href={BUSINESS.phoneHref} className="font-bold text-brand-orange">
                      {BUSINESS.phone}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="btn-secondary mt-8"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <h2 className="heading-md">Request a Free Quote</h2>
                  <p className="mt-2 text-sm text-white/60">
                    Fill out the form below and we'll connect with you about your project.
                  </p>

                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="mb-2 block text-sm font-semibold text-white/80">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={set('fullName')}
                        placeholder="John Smith"
                        className={inputCls(errors.fullName)}
                        autoComplete="name"
                      />
                      {errors.fullName && <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-white/80">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={set('phone')}
                        placeholder="(352) 000-0000"
                        className={inputCls(errors.phone)}
                        autoComplete="tel"
                      />
                      {errors.phone && <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-semibold text-white/80">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={set('email')}
                        placeholder="you@example.com"
                        className={inputCls(errors.email)}
                        autoComplete="email"
                      />
                      {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="zip" className="mb-2 block text-sm font-semibold text-white/80">
                        Property Location / ZIP Code *
                      </label>
                      <input
                        id="zip"
                        type="text"
                        value={form.zip}
                        onChange={set('zip')}
                        placeholder="Ocala, FL 34470"
                        className={inputCls(errors.zip)}
                      />
                      {errors.zip && <p className="mt-1.5 text-xs text-red-400">{errors.zip}</p>}
                    </div>

                    <div>
                      <label htmlFor="service" className="mb-2 block text-sm font-semibold text-white/80">
                        Service Needed *
                      </label>
                      <select
                        id="service"
                        value={form.service}
                        onChange={set('service')}
                        className={inputCls(errors.service)}
                      >
                        <option value="">Select a service...</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && <p className="mt-1.5 text-xs text-red-400">{errors.service}</p>}
                    </div>

                    <div>
                      <label htmlFor="amount" className="mb-2 block text-sm font-semibold text-white/80">
                        Approximate Amount of Junk *
                      </label>
                      <select
                        id="amount"
                        value={form.amount}
                        onChange={set('amount')}
                        className={inputCls(errors.amount)}
                      >
                        <option value="">Select amount...</option>
                        {['Small', 'Medium', 'Large', 'Not Sure'].map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                      {errors.amount && <p className="mt-1.5 text-xs text-red-400">{errors.amount}</p>}
                    </div>

                    <div>
                      <label htmlFor="items" className="mb-2 block text-sm font-semibold text-white/80">
                        Type of Items to Remove
                      </label>
                      <input
                        id="items"
                        type="text"
                        value={form.items}
                        onChange={set('items')}
                        placeholder="Furniture, appliances, yard debris..."
                        className={inputCls()}
                      />
                    </div>

                    <div>
                      <label htmlFor="date" className="mb-2 block text-sm font-semibold text-white/80">
                        Preferred Service Date
                      </label>
                      <input
                        id="date"
                        type="date"
                        value={form.date}
                        onChange={set('date')}
                        className={`${inputCls()} [color-scheme:dark]`}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="details" className="mb-2 block text-sm font-semibold text-white/80">
                        Additional Project Details
                      </label>
                      <textarea
                        id="details"
                        value={form.details}
                        onChange={set('details')}
                        rows={4}
                        placeholder="Tell us about access, stairs, location on the property, or anything else helpful..."
                        className={inputCls()}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="photos"
                        className="flex cursor-pointer items-center justify-center gap-3 rounded-lg border-2 border-dashed border-white/20 px-4 py-6 text-sm text-white/60 transition-colors hover:border-brand-orange hover:text-brand-orange"
                      >
                        <Upload className="h-5 w-5" />
                        Optional: Add photos of the items to remove
                      </label>
                      <input id="photos" ref={fileRef} type="file" accept="image/*" multiple className="sr-only" />
                    </div>
                  </div>

                  {status === 'error' && (
                    <div className="mt-6 flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      We couldn't submit your request right now. Please try again, or call us directly at{' '}
                      <a href={BUSINESS.phoneHref} className="font-bold underline">
                        {BUSINESS.phone}
                      </a>
                      .
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary mt-8 w-full text-base disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Request My Free Quote'
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </RevealGroup>
      </section>

      <section className="section-pad bg-brand-charcoal">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <span className="accent-bar" />
            <h2 className="heading-lg mt-5">Frequently Asked Questions</h2>
          </div>
          <div className="mx-auto mt-10 max-w-3xl">
            <FaqSchema items={FAQS} />
            <FaqAccordion items={FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
