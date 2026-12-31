import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '@/lib/site';
import Logo from './Logo';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-brand-black/95 shadow-lg shadow-black/40 backdrop-blur'
          : 'bg-gradient-to-b from-black/70 to-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-20 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <nav className="hidden items-center lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4 ${
                  isActive ? 'bg-white/10 text-brand-orange' : 'text-white/85 hover:text-brand-orange'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/" aria-label="254 Junk Removal — Home" className="shrink-0">
          <Logo className="h-10 w-auto sm:h-12" />
        </Link>

        <div className="hidden items-center justify-end gap-3 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phone}`}
            className="flex h-11 items-center gap-2 rounded-full border border-white/20 px-3.5 text-sm font-semibold transition-colors hover:border-brand-orange hover:text-brand-orange"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{BUSINESS.phone}</span>
          </a>
          <Link to="/contact" className="btn-primary h-11 px-5 py-0 text-sm">
            Get a Free Quote
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={BUSINESS.phoneHref}
            aria-label={`Call ${BUSINESS.phone}`}
            className="flex items-center gap-2 rounded-full bg-brand-orange px-3.5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-brand-orange-dark"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline">Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="rounded-full border border-white/20 p-2.5 text-white transition-colors hover:border-brand-orange hover:text-brand-orange"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="border-t border-white/10 bg-brand-black/100 lg:hidden"
        >
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-md px-4 py-3 text-base font-semibold uppercase tracking-wide transition-colors ${
                    isActive ? 'bg-brand-charcoal text-brand-orange' : 'text-white/90 hover:bg-brand-charcoal hover:text-brand-orange'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="mt-2 rounded-md bg-brand-orange px-4 py-3 text-center text-base font-bold uppercase tracking-wide text-white transition-colors hover:bg-brand-orange-dark"
            >
              Get a Free Quote
            </Link>
            <a
              href={BUSINESS.phoneHref}
              className="mt-2 rounded-md border-2 border-brand-orange px-4 py-3 text-center text-base font-bold text-brand-orange"
            >
              Call {BUSINESS.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
