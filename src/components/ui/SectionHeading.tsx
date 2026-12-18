import Reveal from './Reveal';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  className = '',
}: Props) {
  const center = align === 'center';
  return (
    <Reveal
      className={`${center ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <div className={`mb-4 flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
          <span className="gold-rule" />
          <span className="eyebrow">{eyebrow}</span>
          {center && <span className="gold-rule" />}
        </div>
      )}
      <h2 className="font-display text-4xl leading-[1.05] text-walnut sm:text-5xl">{title}</h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-walnut/70">{intro}</p>}
    </Reveal>
  );
}
