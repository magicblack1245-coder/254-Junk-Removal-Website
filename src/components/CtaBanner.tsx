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
    <section className="section-pad bg-brand-charcoal">
      <RevealGroup className="container-x text-center">
        <div data-reveal className="mx-auto max-w-3xl">
          <span className="accent-bar" />
          <h2 className="heading-lg mt-5">{heading}</h2>
          <p className="mt-4 text-base text-white/70 sm:text-lg">{text}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={BUSINESS.phoneHref} className="btn-primary w-full sm:w-auto">
              <Phone className="h-4 w-4" />
              Call {BUSINESS.phone}
            </a>
            <Link to="/contact" className="btn-secondary w-full sm:w-auto">
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </RevealGroup>
    </section>
  );
}
