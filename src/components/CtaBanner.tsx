import { Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS } from '@/lib/site';
import { RevealGroup } from './ScrollFx';

export default function CtaBanner({
  heading = 'Ready to Get Rid of the Junk?',
  text = 'Make more room and clear unwanted items with 254 Junk Removal.',
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="bg-brand-black py-10 sm:py-16">
      <RevealGroup className="container-x">
        <div
          data-reveal
          className="grid overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-orange to-brand-orange-dark lg:grid-cols-[1.3fr_1fr]"
        >
          <div className="p-7 sm:p-12">
            <h2 className="heading-lg">{heading}</h2>
            <p className="mt-4 text-base text-white sm:text-lg">{text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BUSINESS.phoneHref} className="btn-primary bg-brand-black hover:bg-brand-charcoal">
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phone}
              </a>
              <Link to="/contact" className="btn-secondary border-white/70 hover:border-white hover:bg-white hover:text-brand-black">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <img
            src="/images/work-couch-carry.jpg"
            alt=""
            loading="lazy"
            className="h-56 w-full object-cover lg:h-full lg:min-h-[22rem]"
          />
        </div>
      </RevealGroup>
    </section>
  );
}
