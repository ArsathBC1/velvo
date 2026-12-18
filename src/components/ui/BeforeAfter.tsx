import { useRef, useState } from 'react';
import SmartImage from './SmartImage';

interface Props {
  before: string;
  after: string;
  alt: string;
}

/** Draggable before/after reveal slider. */
export default function BeforeAfter({ before, after, alt }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  const setFromClientX = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-xl3 bg-sand shadow-card"
      onMouseDown={(e) => {
        dragging.current = true;
        setFromClientX(e.clientX);
      }}
      onMouseMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => setFromClientX(e.touches[0].clientX)}
    >
      <SmartImage src={after} alt={`${alt} — after`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <SmartImage src={before} alt={`${alt} — before`} className="h-full w-full object-cover" draggable={false} />
        <span className="absolute left-3 top-3 rounded-full bg-walnut/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ivory">
          Before
        </span>
      </div>
      <span className="absolute right-3 top-3 rounded-full bg-gold/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-ivory">
        After
      </span>
      <div
        className="absolute top-0 h-full w-0.5 bg-ivory"
        style={{ left: `${pos}%` }}
        role="slider"
        aria-label="Reveal before and after"
        aria-valuenow={Math.round(pos)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory text-walnut shadow-card">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
