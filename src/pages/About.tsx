import { Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS, SERVICES } from '@/lib/site';
import PageHero from '@/components/PageHero';
import CtaBanner from '@/components/CtaBanner';
import FaqAccordion from '@/components/FaqAccordion';
import FaqSchema from '@/components/FaqSchema';
import { RevealGroup, ParallaxBg } from '@/components/ScrollFx';
import { FAQS } from '@/lib/site';

export default function About() {
  return (
    <>
      <PageHero
        heading="About 254 Junk Removal"
        subheading={`Junk removal and hauling service serving ${BUSINESS.serviceArea}.`}
        image="/images/about-crew.jpg"
        alt="Crew collecting unwanted items and trash during a property cleanup"
      />

      <section className="section-pad bg-brand-black">
        <RevealGroup className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div data-reveal>
            <span className="accent-bar" />
            <h2 className="heading-lg mt-5">Who We Are</h2>
            <div className="mt-6 space-y-4 text-white/70">
              <p>
                254 Junk Removal is a junk removal and hauling service serving {BUSINESS.serviceArea}.
                We help property owners remove unwanted items, clear clutter, haul debris, and manage
                property cleanouts of all sizes.
              </p>
              <p>
                From single-item pickups to full property clear-outs, our range of services covers the
                everyday hauling needs of homeowners and property owners across the region — with
                convenient phone contact and straightforward scheduling.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((s) => (
                <li key={s.slug} className="flex items-center gap-3 text-sm font-medium text-white/85">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-orange" />
                  {s.title}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <img
              src="/images/about-mattresses.jpg"
              alt="Truck loaded with unwanted mattresses and household items for hauling"
              loading="lazy"
              className="w-full rounded-2xl border border-white/10 object-cover shadow-2xl shadow-black/50"
            />
          </div>
        </RevealGroup>
      </section>

      <ParallaxBg image="/images/work-dump-truck.jpg" className="section-pad">
        <RevealGroup className="container-x">
          <div data-reveal className="mx-auto max-w-3xl text-center">
            <span className="accent-bar" />
            <h2 className="heading-lg mt-5">Making Space for What Matters</h2>
            <p className="mt-5 text-white/75 sm:text-lg">
              Whether you're clearing out unwanted belongings, removing old furniture, or cleaning up a
              property, 254 Junk Removal helps make the process of reclaiming your space easier.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href={BUSINESS.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" />
                Contact Our Team
              </a>
              <Link to="/services" className="btn-secondary">
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </RevealGroup>
      </ParallaxBg>

      <section className="section-pad bg-brand-black">
        <RevealGroup className="container-x grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <span className="accent-bar" />
            <h2 className="heading-lg mt-5">Our Service Area</h2>
            <p className="mt-4 text-white/70">
              We proudly serve customers throughout {BUSINESS.serviceArea}. From residential homes to
              rental properties and job sites, our team brings reliable hauling to communities across
              the region.
            </p>
            <p className="mt-4 text-white/70">
              Not sure if you're in our coverage area? Give us a call at{' '}
              <a href={BUSINESS.phoneHref} className="font-bold text-brand-orange hover:underline">
                {BUSINESS.phone}
              </a>{' '}
              and we'll let you know how we can help.
            </p>
          </div>
          <div data-reveal>
            <img
              src="/images/residential-florida.jpg"
              alt="Residential neighborhood in Central Florida served by 254 Junk Removal"
              loading="lazy"
              className="w-full rounded-2xl border border-white/10 object-cover shadow-2xl shadow-black/50"
            />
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

      <CtaBanner />
    </>
  );
}
