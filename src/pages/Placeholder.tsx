import { Link } from 'react-router-dom';
import Seo from '@/components/ui/Seo';
import Reveal from '@/components/ui/Reveal';

/** Temporary page shell for routes that are scheduled for later phases.
 *  Keeps navigation working and the site browsable end-to-end. */
export default function Placeholder({ title, note }: { title: string; note: string }) {
  return (
    <>
      <Seo title={title} />
      <section className="container-luxe flex min-h-[70vh] flex-col items-center justify-center py-32 text-center">
        <Reveal>
          <span className="eyebrow">Coming in the next phase</span>
          <h1 className="mt-5 font-display text-5xl text-walnut sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-md text-walnut/65">{note}</p>
          <Link to="/" className="btn btn-ghost mt-8" data-cursor="hover">
            ← Back home
          </Link>
        </Reveal>
      </section>
    </>
  );
}
