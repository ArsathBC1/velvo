import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import SmartImage from '@/components/ui/SmartImage';
import { craftImages } from '@/data/mock';

const items = [
  { key: 'frame' as const, title: 'The Frame', text: 'Kiln-dried hardwood, corner-blocked and glued — built to hold its shape for decades.' },
  { key: 'foam' as const, title: 'The Comfort', text: 'High-resilience foam layered with feather and fibre for a seat that stays supportive.' },
  { key: 'fabric' as const, title: 'The Fabric', text: 'Hand-selected velvets, linens, bouclé and leather, cut to run true with the grain.' },
  { key: 'stitching' as const, title: 'The Stitching', text: 'Every seam, pleat and button finished by hand and inspected before it leaves us.' },
];

export default function Craftsmanship() {
  return (
    <section className="container-luxe py-24 md:py-32">
      <SectionHeading eyebrow="Craftsmanship" title="Built the slow way, on purpose" />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal key={it.key} delay={i * 0.08}>
            <div className="group overflow-hidden rounded-xl2 bg-sand/30">
              <div className="overflow-hidden">
                <SmartImage
                  src={craftImages[it.key]}
                  alt={it.title}
                  width={600}
                  className="aspect-square w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl text-walnut">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-walnut/65">{it.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
