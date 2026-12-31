import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Logo from './Logo';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function PageLoader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const overlay = overlayRef.current;
    const logo = logoRef.current;
    const bar = barRef.current;
    if (!overlay || !logo || !bar) return;

    document.body.style.overflow = 'hidden';

    if (reduced) {
      setDone(true);
      document.body.style.overflow = '';
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        document.body.style.overflow = '';
      },
    });

    tl.fromTo(
      logo.querySelectorAll('[data-loader-part]'),
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.18, ease: 'power3.out' }
    )
      .fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' }, '-=0.4')
      .to(logo, { y: -14, opacity: 0, duration: 0.45, ease: 'power2.in' }, '+=0.15')
      .to(
        overlay,
        {
          yPercent: -100,
          duration: 0.7,
          ease: 'power4.inOut',
        },
        '-=0.15'
      );

    return () => {
      tl.kill();
      document.body.style.overflow = '';
    };
  }, [reduced]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-black"
      aria-hidden="true"
    >
      <div ref={logoRef} className="flex flex-col items-center px-4">
        <div data-loader-part>
          <Logo className="h-16 sm:h-24 w-auto" />
        </div>
        <p data-loader-part className="mt-6 text-xs font-semibold uppercase tracking-[0.35em] text-white/50">
          Junk Removal &amp; Hauling
        </p>
        <div
          data-loader-part
          className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10 sm:w-64"
        >
          <div ref={barRef} className="h-full w-full origin-left rounded-full bg-brand-orange" />
        </div>
      </div>
    </div>
  );
}
