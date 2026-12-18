import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Seo from '@/components/ui/Seo';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import SmartImage from '@/components/ui/SmartImage';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import { useContent } from '@/content/ContentContext';

export default function About() {
  const { about, counters } = useContent();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const [playing, setPlaying] = useState(false);

  return (
    <>
      <Seo title="About VELVO" description={about.hero.lede} />

      {/* Hero */}
      <section ref={heroRef} className="relative h-[72vh] min-h-[480px] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-0 -z-10 h-[125%] will-change-transform">
          <SmartImage src={about.hero.image} alt="VELVO atelier" width={1600} priority className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-charcoal/40" />
        <div className="container-luxe flex h-full flex-col justify-end pb-16 text-ivory">
          <Reveal>
            <span className="eyebrow text-gold">{about.hero.eyebrow}</span>
            <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.03] sm:text-7xl">{about.hero.title}</h1>
            <p className="mt-6 max-w-xl text-lg text-ivory/80">{about.hero.lede}</p>
          </Reveal>
        </div>
      </section>

      {/* Story + counters */}
      <section className="container-luxe grid gap-12 py-24 md:grid-cols-2 md:py-32">
        <Reveal direction="right">
          <span className="eyebrow">Crafted by manufacturers</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-walnut sm:text-5xl">
            The workshop behind the showrooms.
          </h2>
        </Reveal>
        <Reveal direction="left">
          <div className="space-y-5 text-base leading-relaxed text-walnut/70">
            {about.story.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </Reveal>
      </section>

      {/* Milestones */}
      <section className="container-luxe pb-8">
        <div className="grid gap-px border-t border-walnut/10 sm:grid-cols-2 lg:grid-cols-4">
          {about.milestones.map((m, i) => (
            <Reveal key={m.year} delay={i * 0.08}>
              <div className="border-b border-walnut/10 py-7 pr-6">
                <p className="font-display text-4xl text-gold">{m.year}</p>
                <p className="mt-3 text-sm leading-relaxed text-walnut/65">{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Counters band */}
      <section className="bg-sand/40 py-16">
        <div className="container-luxe grid grid-cols-2 gap-8 lg:grid-cols-4">
          {counters.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.08} className="text-center">
              <p className="font-display text-5xl text-walnut sm:text-6xl">
                <AnimatedCounter value={c.value} suffix={c.suffix} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-wider text-walnut/55">{c.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Factory film */}
      <section className="container-luxe py-24 md:py-28">
        <SectionHeading eyebrow="Inside the atelier" title="Watch how it's made" />
        <Reveal className="mt-12">
          <div className="relative aspect-video overflow-hidden rounded-xl3 shadow-soft">
            {playing && about.video.url ? (
              <video src={about.video.url} poster={about.video.poster} controls autoPlay className="h-full w-full object-cover" />
            ) : (
              <>
                <SmartImage src={about.video.poster} alt="VELVO workshop" width={1400} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-charcoal/35" />
                <button
                  onClick={() => setPlaying(true)}
                  data-cursor="hover"
                  aria-label="Play workshop film"
                  className="group absolute inset-0 flex flex-col items-center justify-center text-ivory"
                >
                  <motion.span
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-ivory/90 text-walnut"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </motion.span>
                  <span className="mt-4 text-sm tracking-wide">
                    {about.video.url ? about.video.caption : 'Workshop film — coming soon'}
                  </span>
                </button>
              </>
            )}
          </div>
        </Reveal>
      </section>

      {/* Workshop gallery */}
      <section className="container-luxe pb-24">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {about.gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 3) * 0.06}>
              <div className={`overflow-hidden rounded-xl2 ${i % 5 === 0 ? 'col-span-2 aspect-[2/1] md:col-span-1 md:aspect-[4/5]' : 'aspect-[4/5]'}`}>
                <SmartImage src={src} alt="VELVO workshop detail" width={800} className="h-full w-full object-cover transition-transform duration-[1200ms] ease-luxe hover:scale-105" />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-walnut py-24 text-ivory md:py-32">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our process" title="How your sofa comes together" className="[&_h2]:text-ivory [&_.eyebrow]:text-gold" />
          <div className="mt-16 space-y-px">
            {about.process.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <div className="grid items-start gap-4 border-t border-ivory/12 py-6 md:grid-cols-[auto_1fr_2fr] md:gap-10">
                  <span className="font-display text-4xl text-gold/50">0{i + 1}</span>
                  <h3 className="font-display text-2xl">{s.title}</h3>
                  <p className="text-ivory/65">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="container-luxe py-24 md:py-32">
        <SectionHeading eyebrow="Why VELVO" title="What you can count on" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full rounded-xl3 border border-walnut/10 bg-sand/20 p-6">
                <span className="gold-rule block" />
                <h3 className="mt-5 font-display text-xl text-walnut">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-walnut/65">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sand/40 py-20 text-center">
        <div className="container-luxe">
          <h2 className="font-display text-4xl text-walnut sm:text-5xl">Let's build yours.</h2>
          <p className="mx-auto mt-4 max-w-md text-walnut/65">Start from a design, or bring us your own. We'll craft it to order.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/customize" className="btn btn-primary" data-cursor="hover">Design your sofa</Link>
            <Link to="/contact" className="btn btn-ghost" data-cursor="hover">Talk to us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
