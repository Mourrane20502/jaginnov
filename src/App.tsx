import { AnimatePresence, MotionConfig } from 'framer-motion';
import { lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import CustomCursor from '@/components/layout/CustomCursor';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import PageTransition from '@/components/layout/PageTransition';
import Preloader from '@/components/layout/Preloader';
import ScrollProgress from '@/components/layout/ScrollProgress';
import WhatsAppButton from '@/components/layout/WhatsAppButton';
import { fr } from '@/content/fr';
import Home from '@/pages/Home';

const Products = lazy(() => import('@/pages/Products'));
const ProductDetail = lazy(() => import('@/pages/ProductDetail'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/produits" element={<PageTransition><Products /></PageTransition>} />
        <Route path="/produits/:slug" element={<PageTransition><ProductDetail /></PageTransition>} />
        <Route path="/a-propos" element={<PageTransition><About /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <a
            href="#contenu"
            className="sr-only z-[80] rounded-full bg-sun-500 px-5 py-3 font-semibold text-ink-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            {fr.a11y.skipLink}
          </a>
          <Preloader />
          <ScrollProgress />
          <CustomCursor />
          <Header />
          <WhatsAppButton />
          <main id="contenu" tabIndex={-1} className="outline-none">
            <AnimatedRoutes />
          </main>
          <Footer />
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
