import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import Header from './Header';
import Footer from './Footer';
import BackToTop from './BackToTop';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const PANEL_COUNT = 7;

function RouteTransition({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const reduced = useReducedMotion();
  const panelsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = panelsRef.current;
    if (!container || reduced) return;
    const panels = container.querySelectorAll('.chevron-panel');
    const tl = gsap.timeline();
    tl.set(container, { display: 'block', pointerEvents: 'auto' })
      .set(panels, { xPercent: -220, opacity: 1 })
      .to(panels, { xPercent: 0, duration: 0.35, stagger: 0.045, ease: 'power3.in' })
      .to(panels, { xPercent: 220, duration: 0.4, stagger: 0.045, ease: 'power3.out' }, '+=0.05')
      .set(container, { display: 'none', pointerEvents: 'none' });
    return () => {
      tl.kill();
      gsap.set(container, { display: 'none', pointerEvents: 'none' });
    };
  }, [location.pathname, reduced]);

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduced ? 0 : 0.25, ease: 'easeOut' }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <div
        ref={panelsRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] hidden"
        style={{ justifyContent: 'center' }}
      >
        {Array.from({ length: PANEL_COUNT }).map((_, i) => (
          <div key={i} className="chevron-panel" style={{ left: `${i * 14 - 4}vw` }} />
        ))}
      </div>
    </>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-brand-black">
      <Header />
      <div className="flex-1">
        <RouteTransition>{children}</RouteTransition>
      </div>
      <Footer />
      <BackToTop />
    </div>
  );
}
