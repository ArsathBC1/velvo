import { Link } from 'react-router-dom';
import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { useContent } from '@/content/ContentContext';

export default function FabricLibrary() {
  const { fabrics } = useContent();
  return (
    <section className="container-luxe py-24 md:py-32">
      <SectionHeading
        eyebrow="Fabrics & materials"
        title="Choose how it feels"
        intro="Velvet, linen, bouclé, leather and easy-clean performance weaves — in a palette made to live with."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {fabrics.map((f, i) => (
          <Reveal key={f.id} delay={i * 0.06}>
            <div className="rounded-xl2 border border-walnut/10 bg-ivory p-5">
              <div className="flex gap-1.5">
                {f.colours.map((c) => (
                  <span
                    key={c}
                    className="h-9 w-9 rounded-full ring-1 ring-walnut/10 transition-transform duration-300 hover:scale-110"
                    style={{ backgroundColor: c }}
                    title={c}
                  />
                ))}
              </div>
              <h3 className="mt-5 font-display text-xl text-walnut">{f.name}</h3>
              <p className="text-xs uppercase tracking-wider text-walnut/50">{f.type}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link to="/customize" className="link-draw text-sm font-medium text-walnut/70">
          See all materials & start a custom build →
        </Link>
      </div>
    </section>
  );
}
