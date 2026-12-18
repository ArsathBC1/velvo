import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import MotionPath from './MotionPath';
import { submitEnquiry } from '@/lib/enquiries';
import { uploadToCloudinary, cloudinaryEnabled } from '@/lib/cloudinary';
import { useContent } from '@/content/ContentContext';

interface Props {
  open: boolean;
  onClose: () => void;
  /** Pre-fills the design reference + WhatsApp message. */
  designReference?: string;
  sofaType?: string;
}

const BUDGETS = ['Under ₹50,000', '₹50,000 – ₹1,00,000', '₹1,00,000 – ₹2,00,000', '₹2,00,000+', 'Not sure yet'];

export default function EnquiryDrawer({ open, onClose, designReference, sofaType }: Props) {
  const { settings } = useContent();
  const [state, setState] = useState<'form' | 'sending' | 'done'>('form');
  const [uploading, setUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | undefined>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setState('form');
      setImageUrl(undefined);
      setError(null);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!cloudinaryEnabled) {
      setImageUrl(URL.createObjectURL(file)); // local preview until Cloudinary is set up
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
        sofaType: sofaType || String(fd.get('sofaType') || ''),
        designReference,
        sizeDetails: String(fd.get('size') || ''),
        fabricPreference: String(fd.get('fabric') || ''),
        budget: String(fd.get('budget') || ''),
        message: String(fd.get('message') || ''),
        imageUrl,
        source: designReference ? `Product: ${designReference}` : 'Enquiry drawer',
      });
      setState('done');
    } catch {
      setError('Something went wrong. Please try WhatsApp instead.');
      setState('form');
    }
  };

  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    designReference
      ? `Hi ${settings.brandName}, I'd like to enquire about "${designReference}".`
      : `Hi ${settings.brandName}, I'd like to enquire about a made-to-order sofa.`,
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[85] bg-charcoal/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-[86] flex w-full max-w-md flex-col bg-ivory shadow-soft"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            role="dialog"
            aria-modal="true"
            aria-label="Send an enquiry"
          >
            <div className="flex items-center justify-between border-b border-walnut/10 px-6 py-5">
              <div>
                <p className="eyebrow">Made-to-order</p>
                <h3 className="font-display text-2xl text-walnut">Send an enquiry</h3>
              </div>
              <button onClick={onClose} aria-label="Close" data-cursor="hover" className="flex h-10 w-10 items-center justify-center rounded-full border border-walnut/15 hover:bg-walnut/5">✕</button>
            </div>

            <div className="relative flex-1 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                {state === 'done' ? (
                  <motion.div
                    key="done"
                    className="flex h-full flex-col items-center justify-center text-center"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <motion.div
                      className="flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 text-gold"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 16 }}
                    >
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <MotionPath d="M4 12l5 5L20 6" delay={0.2} duration={0.5} />
                      </svg>
                    </motion.div>
                    <h4 className="mt-6 font-display text-3xl text-walnut">Thank you</h4>
                    <p className="mt-3 max-w-xs text-sm text-walnut/65">
                      Your enquiry is in. Our team will reach out within one business day
                      {designReference ? ` about the ${designReference}` : ''}.
                    </p>
                    <button onClick={onClose} className="btn btn-ghost mt-8" data-cursor="hover">Close</button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    className="space-y-4"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {designReference && (
                      <div className="rounded-xl2 bg-sand/50 px-4 py-3 text-sm text-walnut">
                        Enquiring about <span className="font-semibold">{designReference}</span>
                      </div>
                    )}
                    <Field name="name" label="Name" required />
                    <Field name="phone" label="Phone" required type="tel" />
                    <div className="grid grid-cols-2 gap-3">
                      <Field name="email" label="Email" type="email" />
                      <Field name="city" label="City" />
                    </div>
                    {!sofaType && <Field name="sofaType" label="Sofa type" placeholder="L-Shape, 3-Seater…" />}
                    <Field name="size" label="Size / space details" placeholder="e.g. 9ft wall, L-shape" />
                    <Field name="fabric" label="Fabric preference" placeholder="Velvet, linen, leather…" />
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Budget range</span>
                      <select name="budget" className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none focus:border-gold">
                        <option value="">Select…</option>
                        {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Message</span>
                      <textarea name="message" rows={3} className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none focus:border-gold" placeholder="Tell us about your room, theme or a reference design…" />
                    </label>

                    <label className="block cursor-pointer rounded-xl2 border border-dashed border-walnut/25 px-4 py-4 text-center text-sm text-walnut/60 hover:border-gold" data-cursor="hover">
                      {uploading ? 'Uploading…' : imageUrl ? 'Image attached ✓ — tap to replace' : '📎 Attach a room photo or reference design'}
                      <input type="file" accept="image/*" className="hidden" onChange={onFile} />
                    </label>
                    {imageUrl && <img src={imageUrl} alt="Reference" className="h-28 w-full rounded-xl2 object-cover" />}

                    {error && <p className="text-sm text-red-700">{error}</p>}

                    <button type="submit" disabled={state === 'sending'} className="btn btn-primary w-full disabled:opacity-60" data-cursor="hover">
                      {state === 'sending' ? 'Sending…' : 'Send enquiry'}
                    </button>
                    <a href={wa} target="_blank" rel="noreferrer" className="btn btn-ghost w-full" data-cursor="hover">
                      Or enquire on WhatsApp
                    </a>
                    <p className="pt-1 text-center text-xs text-walnut/45">Prices shared on request. No spam, ever.</p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  name,
  label,
  type = 'text',
  required,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">
        {label}{required && <span className="text-gold"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none transition-colors focus:border-gold"
      />
    </label>
  );
}
