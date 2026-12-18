import { Link } from 'react-router-dom';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import BeforeAfter from '@/components/ui/BeforeAfter';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { useContent } from '@/content/ContentContext';

export default function PortfolioHighlights() {
  const { portfolio, counters } = useContent();
  const picks = portfolio.slice(0, 2);
  return (
    <section className="bg-sand/40 py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Portfolio"
          title="Empty rooms, transformed"
          intro="Drag the handle to see the difference a VELVO sofa makes in a real home."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {picks.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1}>
              <BeforeAfter before={p.before} after={p.after} alt={p.title} />
              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <h3 className="font-display text-xl text-walnut">{p.title}</h3>
                  <p className="text-sm text-walnut/60">{p.city} · {p.theme}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Counters */}
        <div className="mt-20 grid grid-cols-2 gap-8 border-t border-walnut/10 pt-12 lg:grid-cols-4">
          {counters.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-5xl text-walnut sm:text-6xl">
                <AnimatedCounter value={c.value} suffix={c.suffix} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-walnut/55">{c.label}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/portfolio" className="btn btn-ghost" data-cursor="hover">
            Explore the full portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
