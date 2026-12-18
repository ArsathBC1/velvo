import SmartImage from '@/components/ui/SmartImage';
import { useContent } from '@/content/ContentContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export default function InstagramStrip() {
  const { instagramStrip, settings } = useContent();
  const reduced = useReducedMotion();
  const imgs = [...instagramStrip, ...instagramStrip]; // doubled for seamless marquee

  return (
    <section className="py-20">
      <div className="container-luxe mb-8 flex items-end justify-between">
        <div>
          <span className="eyebrow">In the wild</span>
          <h2 className="mt-3 font-display text-3xl text-walnut sm:text-4xl">@velvo.sofas</h2>
        </div>
        <a href={settings.socials.instagram} target="_blank" rel="noreferrer" className="link-draw text-sm text-walnut/70">
          Follow on Instagram →
        </a>
      </div>

      <div className="relative overflow-hidden">
        <div className={`flex w-max gap-3 ${reduced ? '' : 'animate-marquee'}`}>
          {imgs.map((src, i) => (
            <a
              key={i}
              href={settings.socials.instagram}
              target="_blank"
              rel="noreferrer"
              data-cursor="hover"
              className="group relative h-48 w-48 shrink-0 overflow-hidden rounded-xl2 sm:h-60 sm:w-60"
            >
              <SmartImage src={src} alt="VELVO on Instagram" width={500} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-walnut/0 transition-colors duration-500 group-hover:bg-walnut/20" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
