import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import Preloader from '@/components/ui/Preloader';
import CustomCursor from '@/components/ui/CustomCursor';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import ScrollProgress from '@/components/ui/ScrollProgress';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';

/** Beige curtain wipe between route changes. */
function PageTransition({ pathname }: { pathname: string }) {
  return (
    <motion.div
      key={pathname}
      className="pointer-events-none fixed inset-0 z-[70] bg-sand"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      exit={{ scaleY: 0 }}
      style={{ transformOrigin: 'top' }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    />
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  useSmoothScroll();
  const { pathname } = useLocation();
  const [key, setKey] = useState(pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
    setKey(pathname);
  }, [pathname]);

  return (
    <div className="grain relative min-h-screen">
      <Preloader />
      <ScrollProgress />
      <CustomCursor />
      <AnimatePresence mode="wait">
        <PageTransition key={key} pathname={key} />
      </AnimatePresence>
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
