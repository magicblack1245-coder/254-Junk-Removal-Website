import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import PageLoader from '@/components/PageLoader';
import Home from '@/pages/Home';
import About from '@/pages/About';
import Services from '@/pages/Services';
import Gallery from '@/pages/Gallery';
import Contact from '@/pages/Contact';
import PrivacyPolicy from '@/pages/PrivacyPolicy';
import NotFound from '@/pages/NotFound';
import ScrollToTop from '@/components/ScrollToTop';

const PAGE_TITLES: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Junk Removal Central Florida | 254 Junk Removal',
    description:
      'Reliable junk removal, hauling, cleanouts and debris removal across North-Central and West-Central Florida. Call (352) 874-6528 for a free quote.',
  },
  '/about': {
    title: 'About Us | 254 Junk Removal — Central Florida Hauling',
    description:
      'Learn about 254 Junk Removal, serving North-Central and West-Central Florida with junk removal, cleanouts, furniture delivery and debris hauling.',
  },
  '/services': {
    title: 'Junk Removal & Hauling Services | 254 Junk Removal',
    description:
      'Explore junk removal, trash hauling, cleanouts, furniture delivery, appliance removal and debris removal services in Central Florida.',
  },
  '/gallery': {
    title: 'Project Gallery | 254 Junk Removal — Before & After Cleanups',
    description:
      'See the difference a clean space makes. Browse junk removal, cleanout, and debris hauling project photos from 254 Junk Removal.',
  },
  '/contact': {
    title: 'Contact & Free Quotes | 254 Junk Removal',
    description:
      'Request a free quote from 254 Junk Removal. Call (352) 874-6528 or submit the quote request form for junk removal in Central Florida.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | 254 Junk Removal',
    description: 'How 254 Junk Removal collects, uses, and protects your information.',
  },
};

function MetaUpdater() {
  const { pathname } = useLocation();

  useEffect(() => {
    const entry = PAGE_TITLES[pathname] ?? {
      title: 'Page Not Found | 254 Junk Removal',
      description: 'The page you are looking for does not exist.',
    };
    document.title = entry.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', entry.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', `https://254junkremoval.com${pathname}`);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <PageLoader />
      <MetaUpdater />
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </>
  );
}
