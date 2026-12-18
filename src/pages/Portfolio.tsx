import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Seo from '@/components/ui/Seo';
import Reveal from '@/components/ui/Reveal';
import SmartImage from '@/components/ui/SmartImage';
import BeforeAfter from '@/components/ui/BeforeAfter';
import EnquiryDrawer from '@/components/ui/EnquiryDrawer';
import { useContent } from '@/content/ContentContext';
import type { PortfolioProject } from '@/data/types';

const THEMES: PortfolioProject['theme'][] = ['Modern', 'Royal', 'Boho', 'Minimal', 'Scandinavian'];

// Varied heights give the masonry its editorial rhythm.
const RATIOS = ['aspect-[4/5]', 'aspect-[4/3]', 'aspect-square', 'aspect-[3/4]', 'aspect-[4/3]', 'aspect-[4/5]'];

export default function Portfolio() {
  const { portfolio } = useContent();
  const [theme, setTheme] = useState<string>('all');
  const [active, setActive] = useState<PortfolioProject | null>(null);
  const [enquire, setEnquire] = useState<PortfolioProject | null>(null);

  const list = portfolio.filter((p) => theme === 'all' || p.theme === theme);

  return (
    <>
      <Seo title="Portfolio" description="Real homes across India, transformed by made-to-order VELVO sofas. Browse by theme and slide between before and after." />

      {/* Header */}
      <section className="container-luxe pb-8 pt-20 md:pt-28">
        <Reveal>
          <span className="eyebrow">Portfolio</span>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.03] text-walnut sm:text-6xl">
            Homes we've had the privilege to finish.
          </h1>
          <p className="mt-5 max-w-xl text-walnut/65">
            Every project here began as an empty room. Drag any before/after to see the change,
            and open a project for the full story.
          </p>
        </Reveal>
      </section>

      {/* Theme filter */}
      <section className="container-luxe">
        <div className="flex flex-wrap items-center gap-2 border-y border-walnut/10 py-4">
          <span className="mr-2 text-xs font-semibold uppercase tracking-wider text-walnut/45">Theme</span>
          <Chip active={theme === 'all'} onClick={() => setTheme('all')}>All</Chip>
          {THEMES.map((t) => (
            <Chip key={t} active={theme === t} onClick={() => setTheme(t)}>{t}</Chip>
          ))}
        </div>
      </section>

      {/* Masonry */}
      <section className="container-luxe py-12 md:py-16">
        <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
          <AnimatePresence>
            {list.map((p, i) => (
              <motion.button
                key={p.id}
                onClick={() => setActive(p)}
                data-cursor="hover"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: (i % 6) * 0.05 }}
                className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-xl3 text-left shadow-card"
              >
                <div className={`relative ${RATIOS[i % RATIOS.length]} overflow-hidden bg-sand/40`}>
                  <SmartImage
                    src={p.after}
                    alt={p.title}
                    width={700}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="absolute left-3 top-3 rounded-full bg-ivory/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-walnut">
                    {p.theme}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="font-display text-2xl text-ivory">{p.title}</h3>
                    <p className="text-xs text-ivory/75">{p.city}</p>
                    <span className="mt-2 inline-flex translate-y-2 items-center gap-1.5 text-xs text-gold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      View before / after →
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {list.length === 0 && <p className="py-16 text-center font-display text-2xl text-walnut">No projects in this theme yet.</p>}
      </section>

      {/* CTA band */}
      <section className="bg-walnut py-20 text-center text-ivory">
        <div className="container-luxe">
          <h2 className="font-display text-4xl sm:text-5xl">Picture your room, transformed.</h2>
          <p className="mx-auto mt-4 max-w-md text-ivory/70">Send us a photo of your space — we'll show you what's possible.</p>
          <button onClick={() => setEnquire(portfolio[0])} className="btn btn-primary mt-8 !bg-gold !text-walnut hover:!bg-gold/90" data-cursor="hover">
            Start your project
          </button>
        </div>
      </section>

      {/* Project lightbox */}
      <AnimatePresence>
        {active && (
          <>
            <motion.div className="fixed inset-0 z-[85] bg-charcoal/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} />
            <motion.div
              className="fixed inset-0 z-[86] flex items-center justify-center p-4 sm:p-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
            >
              <motion.div
                className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl3 bg-ivory p-5 shadow-soft sm:p-7"
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 10 }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <span className="eyebrow">{active.theme} · {active.city}</span>
                    <h3 className="mt-1 font-display text-3xl text-walnut">{active.title}</h3>
                  </div>
                  <button onClick={() => setActive(null)} aria-label="Close" data-cursor="hover" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-walnut/15 hover:bg-walnut/5">✕</button>
                </div>
                <BeforeAfter before={active.before} after={active.after} alt={active.title} />
                <p className="mt-5 leading-relaxed text-walnut/70">{active.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => { setEnquire(active); setActive(null); }} className="btn btn-primary" data-cursor="hover">
                    Enquire about a project like this
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <EnquiryDrawer
        open={!!enquire}
        onClose={() => setEnquire(null)}
        designReference={enquire ? `${enquire.title} (${enquire.theme} project)` : undefined}
      />
    </>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      data-cursor="hover"
      className={`relative rounded-full px-4 py-1.5 text-sm transition-colors duration-300 ${active ? 'text-ivory' : 'text-walnut/70 hover:text-walnut'}`}
    >
      {active && (
        <motion.span layoutId="portfolio-chip" className="absolute inset-0 -z-10 rounded-full bg-walnut" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
      )}
      {children}
    </button>
  );
}
