import { Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { BUSINESS, NAV_LINKS, SERVICES } from '@/lib/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-brand-charcoal">
      <div aria-hidden="true" className="relative flex h-56 items-end justify-center overflow-hidden sm:h-80 lg:h-96">
        <img
          src="/images/work-truck-sunset.jpg"
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-black" />
        <p
          className="relative whitespace-nowrap font-display text-[17vw] font-black leading-[0.8] tracking-tighter text-white xl:text-[14rem]"
          style={{ fontStretch: '75%' }}
        >
          254 JUNK
        </p>
      </div>
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div>
          <Logo className="h-12 w-auto" />
          <p className="mt-5 text-sm leading-relaxed text-white/65">
            Reliable junk removal, hauling, and property cleanout services helping you clear unwanted
            items and reclaim your space.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-orange">Company</h3>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-white/75 transition-colors hover:text-brand-orange"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/privacy-policy"
                className="text-sm text-white/75 transition-colors hover:text-brand-orange"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-orange">Services</h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services#${s.slug}`}
                  className="text-sm text-white/75 transition-colors hover:text-brand-orange"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest text-brand-orange">Contact</h3>
          <a
            href={BUSINESS.phoneHref}
            className="mt-4 inline-flex items-center gap-2 text-base font-bold text-white transition-colors hover:text-brand-orange"
          >
            <Phone className="h-4 w-4 text-brand-orange" />
            {BUSINESS.phone}
          </a>
          <p className="mt-4 flex items-start gap-2 text-sm text-white/65">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" />
            Serving {BUSINESS.serviceArea}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/50">© 2026 254 Junk Removal. All Rights Reserved.</p>
          <p className="text-xs text-white/40">
            Made By{' '}
            <a
              href="https://vizentrasolutions.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/60 underline-offset-4 transition-colors hover:text-brand-orange hover:underline"
            >
              Vizentra Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
