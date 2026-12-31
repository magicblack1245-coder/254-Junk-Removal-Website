import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Phone, ArrowRight, MapPin, ShieldCheck, Handshake, Clock } from 'lucide-react';
import { BUSINESS, SERVICES } from '@/lib/site';
import { RevealGroup, ParallaxBg } from '@/components/ScrollFx';
import CtaBanner from '@/components/CtaBanner';
import Testimonials from '@/components/Testimonials';
import FaqSection from '@/components/FaqSection';
import Accent from '@/components/Accent';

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
    <section className="relative overflow-hidden bg-brand-black pt-24 sm:pt-28">
      <div ref={contentRef} className="container-x">
        <h1
          data-hero-item
          className="heading-xl mx-auto max-w-6xl text-center uppercase sm:text-6xl lg:text-7xl"
        >
          Reliable Junk Removal &amp; Hauling in{' '}
          <span className="text-brand-orange">Central Florida</span>
        </h1>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-[1fr_1.7fr_1fr]">
          <div data-hero-item className="order-2 lg:order-1">
            <p className="inline-flex items-center gap-2 rounded-3xl border border-brand-orange/40 bg-brand-orange/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand-orange">
              <MapPin className="h-4 w-4 shrink-0" />
              Serving {BUSINESS.serviceArea}
            </p>
            <p className="mt-5 text-base leading-relaxed text-white/75">
              From unwanted furniture and appliances to property cleanouts and debris removal, 254
              Junk Removal helps you clear unwanted items and reclaim your space.
            </p>
          </div>

          <div data-hero-item className="relative order-1 lg:order-2">
            <div className="absolute inset-x-0 -top-2 bottom-10 rounded-t-[14rem] bg-brand-orange" aria-hidden="true" />
            <img
              src="/images/hero-truck.jpg"
              alt="Orange junk removal dump truck loaded with debris at a residential cleanup site"
              className="relative mx-auto mt-6 h-72 w-[88%] rounded-b-[2rem] rounded-t-[10rem] object-cover sm:h-[26rem]"
              loading="eager"
              fetchPriority="high"
            />
          </div>

          <div data-hero-item className="order-3 flex flex-col gap-3">
            <a href={BUSINESS.phoneHref} className="btn-primary px-4">
              <Phone className="h-4 w-4" />
              Call Now – {BUSINESS.phone}
            </a>
            <Link to="/contact" className="btn-secondary px-4">
              Request a Free Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <ul className="container-x flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-8">
        {SERVICES.map((s) => (
          <li key={s.slug}>
            <Link
              to={`/services#${s.slug}`}
              className="flex items-center gap-2 font-display text-sm font-extrabold uppercase transition-colors hover:text-brand-orange sm:text-base"
            >
              <span className="h-2 w-2 rounded-full bg-brand-orange" aria-hidden="true" />
              {s.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section className="section-pad border-t border-white/10 bg-brand-black">
      <RevealGroup className="container-x">
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="accent-bar" />
            <h2 className="heading-lg mt-4">
              <Accent>Our Services</Accent>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/70">
            Six services, one crew. Whatever needs to go, we handle the lifting, loading, and hauling.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <article
              key={s.slug}
              data-reveal
              className="group relative flex min-h-[26rem] items-end overflow-hidden rounded-[1.75rem]"
            >
              <img
                src={s.image}
                alt={s.alt}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/60 to-transparent" />
              <div className="relative w-full p-6">
                <h3 className="heading-md">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{s.short}</p>
                <Link
                  to={`/services#${s.slug}`}
                  className="mt-4 flex items-center justify-between text-sm font-bold uppercase tracking-wide text-brand-orange"
                >
                  Learn More
                  <span className="round-arrow">
                    <ArrowRight className="h-4 w-4" />
                  </span>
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
    <>
      <section className="bg-brand-black py-6">
        <RevealGroup className="container-x">
          <div className="panel px-5 py-14 text-center sm:px-10">
            <div data-reveal className="mx-auto max-w-3xl">
              <Handshake className="mx-auto h-8 w-8 text-brand-orange" />
              <p className="mt-2 text-xs font-bold uppercase tracking-widest text-brand-orange">
                Customer-Focused Service
              </p>
              <h2 className="heading-lg mt-4">
                <Accent>Why Choose 254 Junk Removal?</Accent>
              </h2>
              <p className="mt-5 text-white/70">
                One call handles it all. We make it simple to clear out whatever is taking up your
                space, with straightforward service and honest, customer-focused work.
              </p>
            </div>
            <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2 lg:grid-cols-3">
              {WHY_POINTS.map((point) => (
                <li key={point} data-reveal className="rounded-2xl bg-brand-black p-5 text-sm font-semibold">
                  <ShieldCheck className="mb-4 h-5 w-5 text-brand-orange" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </RevealGroup>
      </section>

      <ParallaxBg image="/images/hero-bg.jpg" className="section-pad">
        <RevealGroup className="container-x flex justify-center">
          <img
            data-reveal
            src="/images/residential-florida.jpg"
            alt="Residential property in Central Florida with a well-kept yard"
            loading="lazy"
            className="aspect-[4/5] w-full max-w-sm rounded-[2.5rem] border-4 border-white/80 object-cover shadow-2xl shadow-black/60"
          />
        </RevealGroup>
      </ParallaxBg>
    </>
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
    <section className="section-pad bg-brand-black">
      <RevealGroup className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div data-reveal>
          <span className="accent-bar" />
          <h2
            className="mt-5 font-display text-6xl font-black uppercase leading-[0.95] sm:text-7xl lg:text-8xl"
            style={{ fontStretch: '65%' }}
          >
            <Accent>How It Works</Accent>
          </h2>
          <p className="mt-4 text-white/70">Three simple steps to a cleaner space.</p>
        </div>
        <ol className="space-y-4">
          {HOW_IT_WORKS.map((step) => {
            const Icon = step.icon;
            return (
              <li key={step.step} data-reveal className="panel flex items-center gap-5 p-6 sm:p-8">
                <span className="heading-lg text-brand-orange">{step.step}</span>
                <div className="flex-1">
                  <h3 className="heading-md">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{step.text}</p>
                </div>
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-orange sm:flex">
                  <Icon className="h-5 w-5" />
                </span>
              </li>
            );
          })}
        </ol>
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
        <div data-reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="accent-bar" />
            <h2 className="heading-lg mt-4">
              <Accent>Featured Work</Accent>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-white/70">
            A look at the kind of jobs we take on every day across Central Florida.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {FEATURED_WORK.map((item) => (
            <figure key={item.src} data-reveal className="panel group p-2">
              <div className="aspect-square overflow-hidden rounded-[1.4rem]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </figure>
          ))}
        </div>
        <div data-reveal className="mt-10 text-center">
          <Link to="/gallery" className="btn-primary">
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
      <FaqSection />
    </>
  );
}
