import { Link } from 'react-router-dom';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import SmartImage from '@/components/ui/SmartImage';
import { useContent } from '@/content/ContentContext';

export default function Categories() {
  const { categories } = useContent();
  return (
    <section className="container-luxe py-24 md:py-32">
      <SectionHeading
        eyebrow="Browse by type"
        title="A sofa for every space"
        intro="From sweeping L-shapes to compact two-seaters — and anything you can imagine in Custom."
      />

      <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((c, i) => (
          <Reveal key={c.id} delay={(i % 5) * 0.06}>
            <Link
              to={`/collections?category=${c.slug}`}
              data-cursor="hover"
              className="group relative block aspect-[4/5] overflow-hidden rounded-xl2 shadow-card"
            >
              <SmartImage
                src={c.image}
                alt={c.name}
                width={500}
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/75 via-charcoal/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="font-display text-xl text-ivory">{c.name}</h3>
                <p className="text-[11px] text-ivory/70">{c.blurb}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
