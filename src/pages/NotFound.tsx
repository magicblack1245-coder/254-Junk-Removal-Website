import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/lib/site';

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-brand-black px-4 pt-24 text-center">
      <span className="font-display text-7xl text-brand-orange sm:text-8xl">404</span>
      <h1 className="heading-md mt-6">This Page Got Hauled Away</h1>
      <p className="mt-4 max-w-md text-white/65">
        The page you're looking for doesn't exist or may have moved. Let's get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
        <a href={BUSINESS.phoneHref} className="btn-secondary">
          <Phone className="h-4 w-4" />
          Call {BUSINESS.phone}
        </a>
      </div>
    </section>
  );
}
