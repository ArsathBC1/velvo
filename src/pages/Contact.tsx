import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Seo from '@/components/ui/Seo';
import Reveal from '@/components/ui/Reveal';
import MotionPath from '@/components/ui/MotionPath';
import { submitEnquiry } from '@/lib/enquiries';
import { uploadToCloudinary, cloudinaryEnabled, cldUrl } from '@/lib/cloudinary';
import { useContent } from '@/content/ContentContext';

const BUDGETS = ['Under ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000 – ₹2,00,000', '₹2,00,000+', 'Not sure yet'];
const SOFA_TYPES = ['L-Shape', '3-Seater', '2-Seater', 'Recliner', 'Sofa Cum Bed', 'Chesterfield', 'Modular', 'Curved', 'Lounge Chair', 'Fully custom'];

export default function Contact() {
  const { settings } = useContent();
  const [params] = useSearchParams();
  const designReference = params.get('design') || undefined;
  const prefillType = params.get('type') || '';

  const [state, setState] = useState<'form' | 'sending' | 'done'>('form');
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);

  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    designReference
      ? `Hi ${settings.brandName}, I'd like to enquire about "${designReference}".`
      : `Hi ${settings.brandName}, I'd like to enquire about a made-to-order sofa.`,
  )}`;
  const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(settings.address)}&output=embed`;

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!cloudinaryEnabled) {
      setImageUrl(URL.createObjectURL(file));
      return;
    }
    try {
      setUploading(true);
      const { url } = await uploadToCloudinary(file);
      setImageUrl(url);
    } catch {
      setError('Image upload failed — you can still send the enquiry.');
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState('sending');
    setError(null);
    try {
      await submitEnquiry({
        name: String(fd.get('name') || ''),
        phone: String(fd.get('phone') || ''),
        email: String(fd.get('email') || ''),
        city: String(fd.get('city') || ''),
        sofaType: String(fd.get('sofaType') || ''),
        designReference,
        sizeDetails: String(fd.get('size') || ''),
        fabricPreference: String(fd.get('fabric') || ''),
        budget: String(fd.get('budget') || ''),
        message: String(fd.get('message') || ''),
        imageUrl,
        source: designReference ? `Contact page · ${designReference}` : 'Contact page',
      });
      setState('done');
    } catch {
      setError('Something went wrong. Please try WhatsApp or call us.');
      setState('form');
    }
  };

  return (
    <>
      <Seo title="Contact & Enquiry" description={`Enquire about a made-to-order VELVO sofa. Call, WhatsApp or visit our atelier. ${settings.workingHours}.`} />

      {/* Header */}
      <section className="container-luxe pb-8 pt-20 md:pt-28">
        <Reveal>
          <span className="eyebrow">Let's talk</span>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.03] text-walnut sm:text-6xl">
            Tell us what you're picturing.
          </h1>
          <p className="mt-5 max-w-xl text-walnut/65">
            Share your space, fabric and theme and we'll prepare a quote. Prices are shared on
            request — no obligation, ever.
          </p>
        </Reveal>
      </section>

      <section className="container-luxe grid gap-12 pb-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        {/* Left: contact details */}
        <Reveal direction="right" className="order-2 lg:order-1">
          <div className="space-y-8">
            <QuickActions wa={wa} />

            <Detail label="Atelier & showroom" value={settings.address} />
            <div className="grid grid-cols-2 gap-6">
              <Detail label="Phone" value={<a href={`tel:${settings.phone}`} className="link-draw">{settings.phone}</a>} />
              <Detail label="Email" value={<a href={`mailto:${settings.email}`} className="link-draw break-all">{settings.email}</a>} />
            </div>
            <Detail label="Working hours" value={settings.workingHours} />

            <div className="flex gap-4 text-sm text-walnut/70">
              {settings.socials.instagram && <a className="link-draw" href={settings.socials.instagram} target="_blank" rel="noreferrer">Instagram</a>}
              {settings.socials.facebook && <a className="link-draw" href={settings.socials.facebook} target="_blank" rel="noreferrer">Facebook</a>}
              {settings.socials.youtube && <a className="link-draw" href={settings.socials.youtube} target="_blank" rel="noreferrer">YouTube</a>}
            </div>

            <div className="overflow-hidden rounded-xl3 border border-walnut/10 shadow-card">
              <iframe
                title="VELVO location"
                src={mapEmbed}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>

        {/* Right: enquiry form */}
        <Reveal direction="left" className="order-1 lg:order-2">
          <div className="rounded-xl3 bg-sand/30 p-6 shadow-card sm:p-8">
            <AnimatePresence mode="wait">
              {state === 'done' ? (
                <motion.div key="done" className="flex min-h-[28rem] flex-col items-center justify-center text-center" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
                  <motion.div className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 text-gold" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 16 }}>
                    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <MotionPath d="M4 12l5 5L20 6" delay={0.2} duration={0.5} />
                    </svg>
                  </motion.div>
                  <h2 className="mt-6 font-display text-3xl text-walnut">Thank you</h2>
                  <p className="mt-3 max-w-xs text-sm text-walnut/65">
                    Your enquiry is in{designReference ? ` about the ${designReference}` : ''}. We'll be in touch within one business day.
                  </p>
                  <a href={wa} target="_blank" rel="noreferrer" className="btn btn-ghost mt-8" data-cursor="hover">Message us on WhatsApp</a>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-4">
                  {designReference && (
                    <div className="rounded-xl2 bg-ivory px-4 py-3 text-sm text-walnut">
                      Enquiring about <span className="font-semibold">{designReference}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field name="name" label="Name" required />
                    <Field name="phone" label="Phone" type="tel" required />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field name="email" label="Email" type="email" />
                    <Field name="city" label="City" />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Select name="sofaType" label="Sofa type" defaultValue={prefillType}>
                      <option value="">Select…</option>
                      {SOFA_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                    </Select>
                    <Select name="budget" label="Budget range">
                      <option value="">Select…</option>
                      {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                    </Select>
                  </div>
                  <Field name="size" label="Size / space details" placeholder="e.g. 9ft wall, L-shape facing the window" />
                  <Field name="fabric" label="Fabric preference" placeholder="Velvet, linen, leather, bouclé…" />
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Message</span>
                    <textarea name="message" rows={4} className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none focus:border-gold" placeholder="Tell us about your room, theme or a reference design…" />
                  </label>

                  <label className="block cursor-pointer rounded-xl2 border border-dashed border-walnut/25 bg-white/50 px-4 py-4 text-center text-sm text-walnut/60 hover:border-gold" data-cursor="hover">
                    {uploading ? 'Uploading…' : imageUrl ? 'Image attached ✓ — tap to replace' : '📎 Attach a room photo or reference design'}
                    <input type="file" accept="image/*" className="hidden" onChange={onFile} />
                  </label>
                  {imageUrl && <img src={cldUrl(imageUrl, { width: 600 })} alt="Reference" className="h-32 w-full rounded-xl2 object-cover" />}

                  {error && <p className="text-sm text-red-700">{error}</p>}

                  <button type="submit" disabled={state === 'sending'} className="btn btn-primary w-full disabled:opacity-60" data-cursor="hover">
                    {state === 'sending' ? 'Sending…' : 'Send enquiry'}
                  </button>
                  <p className="text-center text-xs text-walnut/45">Phone is required so we can share your quote. No spam, ever.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function QuickActions({ wa }: { wa: string }) {
  const { settings } = useContent();
  return (
    <div className="grid grid-cols-2 gap-3">
      <a href={wa} target="_blank" rel="noreferrer" data-cursor="hover" className="flex items-center gap-3 rounded-xl2 border border-walnut/12 bg-ivory px-4 py-3 transition-colors hover:border-gold">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.517 5.258l-.999 3.648 3.971-.613z"/></svg>
        </span>
        <span className="text-sm font-medium text-walnut">WhatsApp</span>
      </a>
      <a href={`tel:${settings.phone}`} data-cursor="hover" className="flex items-center gap-3 rounded-xl2 border border-walnut/12 bg-ivory px-4 py-3 transition-colors hover:border-gold">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-walnut text-ivory">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/></svg>
        </span>
        <span className="text-sm font-medium text-walnut">Call us</span>
      </a>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-walnut/45">{label}</p>
      <p className="text-walnut/80">{value}</p>
    </div>
  );
}

function Field({ name, label, type = 'text', required, placeholder }: { name: string; label: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">{label}{required && <span className="text-gold"> *</span>}</span>
      <input name={name} type={type} required={required} placeholder={placeholder} className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none transition-colors focus:border-gold" />
    </label>
  );
}

function Select({ name, label, children, defaultValue }: { name: string; label: string; children: React.ReactNode; defaultValue?: string }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">{label}</span>
      <select name={name} defaultValue={defaultValue} className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none focus:border-gold">
        {children}
      </select>
    </label>
  );
}
