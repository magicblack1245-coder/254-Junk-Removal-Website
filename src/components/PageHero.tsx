import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/lib/site';
import Accent from './Accent';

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
    <section className="bg-brand-black pt-24 sm:pt-28">
      <div className="container-x">
        <h1 className="heading-xl mx-auto max-w-5xl text-center uppercase">
          <Accent>{heading}</Accent>
        </h1>
        <div className="relative mt-8 flex min-h-[26rem] items-end overflow-hidden rounded-[2rem]">
          <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black/95 via-brand-black/40 to-transparent" />
          <div className="relative flex w-full flex-col justify-between gap-5 p-6 sm:p-10 lg:flex-row lg:items-end">
            {subheading && <p className="max-w-md text-base text-white/85 sm:text-lg">{subheading}</p>}
            <div className="flex flex-col gap-3 sm:flex-row lg:ml-auto">
              <a href={BUSINESS.phoneHref} className="btn-primary">
                <Phone className="h-4 w-4" />
                Call {BUSINESS.phone}
              </a>
              <Link to="/contact" className="btn-secondary bg-brand-black/50">
                Request a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
