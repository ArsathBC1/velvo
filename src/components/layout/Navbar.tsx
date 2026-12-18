import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useContent } from '@/content/ContentContext';

const links = [
  { to: '/collections', label: 'Collections' },
  { to: '/customize', label: 'Design Your Sofa' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const { settings } = useContent();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      {settings.announcement && (
        <div className="relative z-40 bg-walnut text-center text-xs tracking-wide text-ivory/90">
          <p className="container-luxe py-2">{settings.announcement}</p>
        </div>
      )}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ease-luxe ${
          scrolled ? 'bg-ivory/85 backdrop-blur-md shadow-[0_1px_0_rgba(59,47,39,0.08)]' : 'bg-transparent'
        }`}
      >
        <nav className="container-luxe flex items-center justify-between py-4">
          <Link to="/" className="font-display text-2xl tracking-[0.35em] text-walnut" data-cursor="hover">
            {settings.brandName}
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `link-draw font-sans text-sm font-medium ${isActive ? 'text-gold' : 'text-walnut/80 hover:text-walnut'}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <Link to="/contact" className="btn btn-primary hidden sm:inline-flex" data-cursor="hover">
              Enquire
            </Link>
            <button
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-walnut/20"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 top-0 h-px w-5 bg-walnut transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
                <span className={`absolute left-0 bottom-0 h-px w-5 bg-walnut transition-transform ${open ? '-translate-y-1 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ivory lg:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-luxe flex flex-col gap-2 pt-28">
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * i }}
                >
                  <Link to={l.to} className="block border-b border-walnut/10 py-4 font-display text-3xl text-walnut">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
