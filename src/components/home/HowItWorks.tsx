import SectionHeading from '@/components/ui/SectionHeading';
import Reveal from '@/components/ui/Reveal';
import { useContent } from '@/content/ContentContext';

export default function HowItWorks() {
  const { howSteps } = useContent();
  return (
    <section className="bg-walnut py-24 text-ivory md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="How made-to-order works"
          title="Four steps to your sofa"
          className="[&_h2]:text-ivory [&_.eyebrow]:text-gold"
        />

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {howSteps.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <div className="relative">
                <span className="font-display text-6xl text-gold/40">0{i + 1}</span>
                <div className="mt-4 h-px w-full bg-ivory/15" />
                <h3 className="mt-5 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/65">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
