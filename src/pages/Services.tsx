import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS, SERVICES } from '@/lib/site';
import FaqSection from '@/components/FaqSection';
import Accent from '@/components/Accent';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import { RevealGroup } from '@/components/ScrollFx';

export default function Services() {
  return (
    <>
      <PageHero
        heading="Junk Removal & Hauling Services"
        subheading="Explore our removal, hauling, and cleanout services for residential and property cleanup needs."
        image="/images/work-truck-sunset.jpg"
        alt="Dump truck hauling materials at sunset"
      />

      <section className="bg-brand-black">
        {SERVICES.map((service, i) => (
          <article
            key={service.slug}
            id={service.slug}
            className={`section-pad scroll-mt-24 ${i % 2 === 0 ? 'bg-brand-black' : 'bg-brand-charcoal'}`}
          >
            <RevealGroup
              className={`container-x grid items-center gap-10 lg:grid-cols-2 ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <div data-reveal>
                <span className="accent-bar" />
                <h2 className="heading-lg mt-5"><Accent>{service.title}</Accent></h2>
                <p className="mt-5 text-white/70">{service.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {service.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" />
                      {ex}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link to="/contact" className="btn-primary">
                    Request a Free Quote
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a href={BUSINESS.phoneHref} className="btn-secondary">
                    <Phone className="h-4 w-4" />
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>
              <div data-reveal>
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[1.75rem] border border-white/10 object-cover shadow-2xl shadow-black/50"
                />
              </div>
            </RevealGroup>
          </article>
        ))}
      </section>

      <FaqSection />

      <CtaBanner />
    </>
  );
}
