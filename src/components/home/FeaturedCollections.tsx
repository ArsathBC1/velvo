import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SmartImage from '@/components/ui/SmartImage';
import { useContent } from '@/content/ContentContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedCollections() {
  const { products } = useContent();
  const featured = products.filter((p) => p.featured && p.visible !== false);
  const reduced = useReducedMotion();
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced || !section.current || !track.current) return;
    const ctx = gsap.context(() => {
      const scrollLen = () => track.current!.scrollWidth - window.innerWidth;
      const tween = gsap.to(track.current, {
        x: () => -scrollLen(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${scrollLen()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      return () => {
        tween.kill();
      };
    }, section);
    return () => ctx.revert();
  }, [reduced, featured.length]);

  return (
    <section ref={section} className="relative overflow-hidden bg-sand/40 py-20">
      <div className="container-luxe mb-10 flex items-end justify-between">
        <div>
          <span className="eyebrow">Featured collections</span>
          <h2 className="mt-4 font-display text-4xl text-walnut sm:text-5xl">Signature designs</h2>
        </div>
        <Link to="/collections" className="link-draw hidden text-sm font-medium text-walnut/70 sm:block">
          View all collections →
        </Link>
      </div>

      <div
        ref={track}
        className={`flex gap-6 px-5 sm:px-8 lg:px-12 ${reduced ? 'flex-wrap' : 'w-max flex-nowrap'}`}
      >
        {featured.map((p) => (
          <Link
            key={p.id}
            to={`/collections/${p.categorySlug}/${p.slug}`}
            data-cursor="hover"
            className="group relative block h-[62vh] w-[82vw] shrink-0 overflow-hidden rounded-xl3 shadow-card sm:w-[46vw] lg:w-[34vw]"
          >
            <SmartImage
              src={p.images[0]}
              alt={p.title}
              width={900}
              className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7">
              <p className="text-xs uppercase tracking-wider2 text-ivory/70">{p.style} · {p.shape}</p>
              <h3 className="mt-1 font-display text-3xl text-ivory">{p.title}</h3>
              <span className="mt-3 inline-flex translate-y-2 items-center gap-2 text-sm text-gold opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                View Design →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
