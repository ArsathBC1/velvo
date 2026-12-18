import { Link } from 'react-router-dom';
import { useContent } from '@/content/ContentContext';

export default function Footer() {
  const { settings } = useContent();
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 bg-charcoal text-ivory">
      <div className="container-luxe grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl tracking-[0.35em]">{settings.brandName}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/70">{settings.footerText}</p>
          <div className="mt-6 flex gap-4 text-sm text-ivory/70">
            {settings.socials.instagram && <a className="link-draw" href={settings.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>}
            {settings.socials.facebook && <a className="link-draw" href={settings.socials.facebook} target="_blank" rel="noreferrer">Facebook</a>}
            {settings.socials.youtube && <a className="link-draw" href={settings.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider2 text-gold">Explore</h4>
          <ul className="space-y-2 text-sm text-ivory/70">
            {[['Collections', '/collections'], ['Design Your Sofa', '/customize'], ['Portfolio', '/portfolio'], ['Catalogue', '/catalogue'], ['About', '/about']].map(([l, h]) => (
              <li key={h}><Link to={h} className="link-draw hover:text-ivory">{l}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider2 text-gold">Visit & Enquire</h4>
          <ul className="space-y-2 text-sm text-ivory/70">
            <li>{settings.address}</li>
            <li><a className="link-draw hover:text-ivory" href={`tel:${settings.phone}`}>{settings.phone}</a></li>
            <li><a className="link-draw hover:text-ivory" href={`mailto:${settings.email}`}>{settings.email}</a></li>
            <li>{settings.workingHours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-luxe flex flex-col items-center justify-between gap-2 py-5 text-xs text-ivory/50 sm:flex-row">
          <p>© {year} {settings.brandName}. All rights reserved.</p>
          <p>Your design. Our craftsmanship.</p>
        </div>
      </div>
    </footer>
  );
}
