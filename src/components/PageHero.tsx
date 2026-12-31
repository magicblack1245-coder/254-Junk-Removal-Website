import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/lib/site';

export default function PageHero({
  heading,
  subheading,
  image,
  alt,
}: {
  heading: string;
  subheading?: string;
  image: string;
  alt: string;
}) {
  return (
    <section className="relative flex min-h-[42vh] items-center overflow-hidden pt-28 pb-14 sm:min-h-[48vh] sm:pt-36 sm:pb-20">
      <img
        src={image}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/80 to-brand-black/50" />
      <div className="container-x relative">
        <span className="accent-bar" />
        <h1 className="heading-xl mt-5 max-w-3xl">{heading}</h1>
        {subheading && <p className="mt-5 max-w-2xl text-base text-white/75 sm:text-lg">{subheading}</p>}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a href={BUSINESS.phoneHref} className="btn-primary">
            <Phone className="h-4 w-4" />
            Call {BUSINESS.phone}
          </a>
          <Link
            to="/contact"
            className="btn-secondary"
          >
            Request a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
