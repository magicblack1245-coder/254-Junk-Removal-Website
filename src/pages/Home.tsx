import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Phone, ArrowRight, MapPin, ShieldCheck, Handshake, Clock } from 'lucide-react';
import { BUSINESS, SERVICES } from '@/lib/site';
import { RevealGroup, ParallaxBg } from '@/components/ScrollFx';
import CtaBanner from '@/components/CtaBanner';
import Testimonials from '@/components/Testimonials';
import FaqAccordion from '@/components/FaqAccordion';
import FaqSchema from '@/components/FaqSchema';
import { FAQS } from '@/lib/site';

function HeroOrbit() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const tl = gsap.timeline({ repeat: -1, defaults: { ease: 'none' } });
    tl.to(el, { rotation: 360, duration: 45 });

    const ctx = gsap.context(() => {
      gsap.to('[data-orbit-ring]', { scale: 1.04, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('[data-orbit-dot]', { opacity: 0.4, duration: 1.6, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.3 });
    }, el);

    return () => {
      tl.kill();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div
        data-orbit-ring
        className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brand-orange/25 sm:h-[680px] sm:w-[680px]"
      />
      <div
        data-orbit-ring
        className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 sm:h-[460px] sm:w-[460px]"
      />
      {[0, 90, 180, 270].map((deg, i) => (
        <div
          key={deg}
          data-orbit-dot
          className="absolute left-1/2 top-1/2 h-[340px] w-[340px] sm:h-[460px] sm:w-[460px]"
          style={{ transform: `rotate(${deg}deg) translateX(50%)` }}
        >
          <span className="absolute left-full top-1/2 -ml-1.5 mt-[-6px] h-3 w-3 rounded-full bg-brand-orange" />
          <span className="sr-only">{i}</span>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-item]',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.14, delay: 0.3, ease: 'power3.out' }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-brand-black pt-28 pb-20">
      <img
        src="/images/hero-truck.jpg"
        alt="Orange junk removal dump truck loaded with debris at a residential cleanup site"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
        loading="eager"
        fetchPriority="high"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-black/85 via-brand-black/70 to-brand-black" />
      <HeroOrbit />
      <div ref={contentRef} className="container-x relative">
        <div className="max-w-2xl">
          <p data-hero-item className="inline-flex items-center gap-2 rounded-full border border-brand-orange/40 bg-brand-orange/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-orange">
            <MapPin className="h-3.5 w-3.5" />
            Serving {BUSINESS.serviceArea}
          </p>
          <h1 data-hero-item className="heading-xl mt-6">
            Reliable Junk Removal &amp; Hauling in{' '}
            <span className="text-brand-orange">Central Florida</span>
          </h1>
          <p data-hero-item className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
            From unwanted furniture and appliances to property cleanouts and debris removal, 254 Junk
            Removal helps you clear unwanted items and reclaim your space.
          </p>
          <div data-hero-item className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href={BUSINESS.phoneHref} className="btn-primary text-base">
              <Phone className="h-4 w-4" />
              Call Now – {BUSINESS.phone}
            </a>
            <Link to="/contact" className="btn-secondary text-base">
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section className="section-pad bg-brand-black">
      <RevealGroup className="container-x">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <span className="accent-bar" />
          <h2 className="heading-lg mt-5">Our Services</h2>
          <p className="mt-4 text-white/70">
            Six services, one crew. Whatever needs to go, we handle the lifting, loading, and hauling.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.slug}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-brand-charcoal transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/60 hover:shadow-2xl hover:shadow-brand-orange/10"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="heading-md">{s.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">{s.short}</p>
                <Link
                  to={`/services#${s.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-brand-orange transition-all hover:gap-3"
                >
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </RevealGroup>
    </section>
  );
}

const WHY_POINTS = [
  'Multiple junk removal and hauling services',
  'Residential property cleanouts',
  'Furniture and appliance removal',
  'General trash and debris hauling',
  'Convenient phone contact',
  `Service coverage across ${BUSINESS.serviceArea}`,
];

function WhyChooseUs() {
  return (
    <ParallaxBg image="/images/hero-bg.jpg" className="section-pad">
      <RevealGroup className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div data-reveal>
          <span className="accent-bar" />
          <h2 className="heading-lg mt-5">Why Choose 254 Junk Removal?</h2>
          <p className="mt-4 text-white/70">
            One call handles it all. We make it simple to clear out whatever is taking up your space,
            with straightforward service and honest, customer-focused work.
          </p>
          <ul className="mt-8 space-y-4">
            {WHY_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 text-white/85">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-orange" />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="relative">
          <img
            src="/images/residential-florida.jpg"
            alt="Residential property in Central Florida with a well-kept yard"
            loading="lazy"
            className="w-full rounded-2xl border border-white/10 object-cover shadow-2xl shadow-black/50"
          />
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-brand-orange p-6 shadow-xl sm:block">
            <Handshake className="h-7 w-7 text-white" />
            <p className="mt-2 font-display text-lg leading-tight">Customer-Focused Service</p>
          </div>
        </div>
      </RevealGroup>
    </ParallaxBg>
  );
}

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Contact Us',
    text: 'Call or submit a quote request.',
    icon: Phone,
  },
  {
    step: '02',
    title: 'Tell Us What You Need',
    text: 'Describe the items or property that needs cleaning.',
    icon: Clock,
  },
  {
    step: '03',
    title: 'Discuss Your Project',
    text: 'Connect with the team to discuss your hauling requirements and next steps.',
    icon: ArrowRight,
  },
];

function HowItWorks() {
  return (
    <section className="section-pad bg-brand-charcoal">
      <RevealGroup className="container-x">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <span className="accent-bar" />
          <h2 className="heading-lg mt-5">How It Works</h2>
          <p className="mt-4 text-white/70">Three simple steps to a cleaner space.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                data-reveal
                className="relative rounded-2xl border border-white/10 bg-brand-black p-8 transition-colors hover:border-brand-orange/50"
              >
                <span className="font-display text-5xl text-brand-orange/25">{step.step}</span>
                <Icon className="mt-4 h-8 w-8 text-brand-orange" />
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{step.text}</p>
                {i < HOW_IT_WORKS.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center md:flex">
                    <ArrowRight className="h-5 w-5 text-brand-orange" />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </RevealGroup>
    </section>
  );
}

const FEATURED_WORK = [
  { src: '/images/work-loaded-truck.jpg', alt: 'Crew loading a hauling truck full of junk and trash bags' },
  { src: '/images/work-furniture-removal.jpg', alt: 'Furniture removal in progress on a residential street' },
  { src: '/images/work-appliance-haul.jpg', alt: 'Old appliances collected for removal' },
  { src: '/images/work-garage-cleanout.jpg', alt: 'Garage cleanout with tools and clutter being cleared' },
  { src: '/images/work-household-junk.jpg', alt: 'Household junk and boxes ready for removal' },
  { src: '/images/work-debris-pile.jpg', alt: 'Debris pile from a property cleanup project' },
];

function FeaturedWork() {
  return (
    <section className="section-pad bg-brand-black">
      <RevealGroup className="container-x">
        <div data-reveal className="mx-auto max-w-2xl text-center">
          <span className="accent-bar" />
          <h2 className="heading-lg mt-5">Featured Work</h2>
          <p className="mt-4 text-white/70">
            A look at the kind of jobs we take on every day across Central Florida.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {FEATURED_WORK.map((item, i) => (
            <figure
              key={item.src}
              data-reveal
              className={`group relative overflow-hidden rounded-xl border border-white/10 ${
                i === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  i === 0 ? 'aspect-square lg:aspect-auto lg:h-full' : 'aspect-[4/3]'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </figure>
          ))}
        </div>
        <div data-reveal className="mt-8 text-center">
          <Link to="/gallery" className="btn-secondary">
            View Full Gallery
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </RevealGroup>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <WhyChooseUs />
      <FeaturedWork />
      <HowItWorks />
      <Testimonials />
      <CtaBanner />
      <section className="section-pad bg-brand-black">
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
