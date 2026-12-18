import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Seo from '@/components/ui/Seo';
import MotionPath from '@/components/ui/MotionPath';
import ConfiguratorPreview, { type Build } from '@/components/customize/ConfiguratorPreview';
import { shapeOptions, sizeOptions, legOptions, themeOptions, fabrics } from '@/data/configurator';
import { cldUrl, uploadToCloudinary, cloudinaryEnabled } from '@/lib/cloudinary';
import { submitEnquiry } from '@/lib/enquiries';
import { settings } from '@/data/mock';

const STEPS = [
  { key: 'shape', title: 'Choose a shape', eyebrow: 'Step 1', optional: false },
  { key: 'size', title: 'Pick a size', eyebrow: 'Step 2', optional: false },
  { key: 'fabric', title: 'Select a fabric', eyebrow: 'Step 3', optional: false },
  { key: 'colour', title: 'Choose a colour', eyebrow: 'Step 4', optional: false },
  { key: 'leg', title: 'Legs & finish', eyebrow: 'Step 5', optional: false },
  { key: 'theme', title: 'Room theme', eyebrow: 'Step 6', optional: true },
  { key: 'reference', title: 'Reference & space', eyebrow: 'Step 7', optional: true },
  { key: 'review', title: 'Review & enquire', eyebrow: 'Final step', optional: false },
] as const;

export default function Customize() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [build, setBuild] = useState<Build>({});
  const [roomNotes, setRoomNotes] = useState('');
  const [uploading, setUploading] = useState(false);
  const [sent, setSent] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState<string | null>(null);

  const current = STEPS[step];
  const set = (patch: Partial<Build>) => setBuild((b) => ({ ...b, ...patch }));

  const canProceed = useMemo(() => {
    switch (current.key) {
      case 'shape': return !!build.shape;
      case 'size': return !!build.size;
      case 'fabric': return !!build.fabric;
      case 'colour': return !!build.colour;
      case 'leg': return !!build.leg;
      default: return true;
    }
  }, [current.key, build]);

  const go = (d: number) => {
    setDir(d);
    setStep((s) => Math.max(0, Math.min(STEPS.length - 1, s + d)));
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!cloudinaryEnabled) {
      set({ referenceUrl: URL.createObjectURL(file) });
      return;
    }
    try {
      setUploading(true);
      const { url } = await uploadToCloudinary(file);
      set({ referenceUrl: url });
    } catch {
      setError('Upload failed — you can still send without an image.');
    } finally {
      setUploading(false);
    }
  };

  const summaryLine = [build.shape?.name, build.size?.name, build.fabric?.name, build.leg?.name, build.theme?.name]
    .filter(Boolean)
    .join(' · ');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSent('sending');
    setError(null);
    try {
      await submitEnquiry({
        name: String(fd.get('name') || ''),
        phone: String(fd.get('phone') || ''),
        email: String(fd.get('email') || ''),
        city: String(fd.get('city') || ''),
        sofaType: build.shape?.name,
        designReference: `Custom build — ${summaryLine}`,
        sizeDetails: `${build.size?.name || ''} · ${roomNotes}`.trim(),
        fabricPreference: `${build.fabric?.name || ''} in ${build.colour || ''}`.trim(),
        message: String(fd.get('message') || ''),
        imageUrl: build.referenceUrl,
        source: 'Configurator',
      });
      setSent('done');
    } catch {
      setError('Something went wrong. Please try WhatsApp.');
      setSent('idle');
    }
  };

  const wa = `https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
    `Hi ${settings.brandName}, I designed a custom sofa: ${summaryLine}. I'd like a quote.`,
  )}`;

  if (sent === 'done') return <Done summary={summaryLine} />;

  return (
    <>
      <Seo title="Design Your Sofa" description="Build your dream sofa — choose the shape, size, fabric, colour, legs and theme, then send us an enquiry." />

      {/* Header + progress */}
      <section className="container-luxe pb-6 pt-20 md:pt-28">
        <span className="eyebrow">Build your dream sofa</span>
        <h1 className="mt-3 font-display text-4xl leading-tight text-walnut sm:text-5xl">
          Your design, step by step.
        </h1>
        <div className="mt-8">
          <div className="h-1 w-full overflow-hidden rounded-full bg-sand">
            <motion.div
              className="h-full rounded-full bg-gold"
              animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
              transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.5 }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
            {STEPS.map((s, i) => (
              <button
                key={s.key}
                onClick={() => { setDir(i > step ? 1 : -1); setStep(i); }}
                disabled={i > step && !canProceed}
                data-cursor="hover"
                className={`transition-colors disabled:opacity-40 ${i === step ? 'font-semibold text-gold' : 'text-walnut/45 hover:text-walnut'}`}
              >
                {i + 1}. {s.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Body: preview + options */}
      <section className="container-luxe grid gap-10 pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <ConfiguratorPreview build={build} />

        <div className="min-h-[24rem]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={current.key}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="eyebrow">{current.eyebrow}{current.optional && ' · optional'}</p>
              <h2 className="mt-2 font-display text-3xl text-walnut">{current.title}</h2>

              <div className="mt-6">
                {current.key === 'shape' && (
                  <Grid>
                    {shapeOptions.map((o) => (
                      <ImageCard key={o.id} image={o.image} title={o.name} subtitle={o.blurb} active={build.shape?.id === o.id} onClick={() => set({ shape: o })} />
                    ))}
                  </Grid>
                )}

                {current.key === 'size' && (
                  <div className="space-y-3">
                    {sizeOptions.map((o) => (
                      <RowCard key={o.id} title={o.name} subtitle={o.detail} active={build.size?.id === o.id} onClick={() => set({ size: o })} />
                    ))}
                  </div>
                )}

                {current.key === 'fabric' && (
                  <Grid>
                    {fabrics.map((f) => (
                      <SwatchCard
                        key={f.id}
                        title={f.name}
                        subtitle={f.type}
                        colours={f.colours}
                        active={build.fabric?.id === f.id}
                        onClick={() => set({ fabric: f, colour: undefined })}
                      />
                    ))}
                  </Grid>
                )}

                {current.key === 'colour' && (
                  build.fabric ? (
                    <div className="flex flex-wrap gap-4">
                      {build.fabric.colours.map((c) => (
                        <button
                          key={c}
                          onClick={() => set({ colour: c })}
                          data-cursor="hover"
                          aria-label={c}
                          className={`h-16 w-16 rounded-full ring-2 ring-offset-2 ring-offset-ivory transition-all ${build.colour === c ? 'scale-110 ring-gold' : 'ring-walnut/15 hover:ring-walnut/40'}`}
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-walnut/60">Pick a fabric first — its colours will appear here.</p>
                  )
                )}

                {current.key === 'leg' && (
                  <div className="flex flex-wrap gap-4">
                    {legOptions.map((l) => (
                      <button
                        key={l.id}
                        onClick={() => set({ leg: l })}
                        data-cursor="hover"
                        className={`flex flex-col items-center gap-2 rounded-xl2 border px-4 py-3 transition-all ${build.leg?.id === l.id ? 'border-gold bg-gold/5' : 'border-walnut/15 hover:border-walnut/35'}`}
                      >
                        <span className="h-9 w-9 rounded-full ring-1 ring-walnut/15" style={{ backgroundColor: l.colour }} />
                        <span className="text-xs text-walnut/80">{l.name}</span>
                      </button>
                    ))}
                  </div>
                )}

                {current.key === 'theme' && (
                  <Grid>
                    {themeOptions.map((t) => (
                      <RowCard key={t.id} title={t.name} subtitle={t.blurb} active={build.theme?.id === t.id} onClick={() => set({ theme: build.theme?.id === t.id ? undefined : t })} />
                    ))}
                  </Grid>
                )}

                {current.key === 'reference' && (
                  <div className="space-y-5">
                    <label className="block cursor-pointer rounded-xl3 border border-dashed border-walnut/25 px-6 py-8 text-center text-sm text-walnut/60 hover:border-gold" data-cursor="hover">
                      {uploading ? 'Uploading…' : build.referenceUrl ? 'Image attached ✓ — tap to replace' : '📎 Upload a room photo or a design you love'}
                      <input type="file" accept="image/*" className="hidden" onChange={onFile} />
                    </label>
                    {build.referenceUrl && <img src={cldUrl(build.referenceUrl, { width: 600 })} alt="Reference" className="h-40 w-full rounded-xl2 object-cover" />}
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Space / dimensions</span>
                      <textarea
                        value={roomNotes}
                        onChange={(e) => setRoomNotes(e.target.value)}
                        rows={3}
                        placeholder="e.g. 9ft wall, fits an L-shape facing the window"
                        className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none focus:border-gold"
                      />
                    </label>
                  </div>
                )}

                {current.key === 'review' && (
                  <form onSubmit={submit} className="space-y-4">
                    <div className="rounded-xl3 bg-sand/40 p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-walnut/50">Your custom sofa</p>
                      <p className="mt-1.5 font-display text-xl text-walnut">{summaryLine || 'Your selections'}</p>
                      {build.colour && <p className="mt-1 text-sm text-walnut/60">Colour: <span className="inline-block h-3 w-3 translate-y-0.5 rounded-full" style={{ backgroundColor: build.colour }} /> {build.colour}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Input name="name" label="Name" required />
                      <Input name="phone" label="Phone" type="tel" required />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Input name="email" label="Email" type="email" />
                      <Input name="city" label="City" />
                    </div>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Anything else?</span>
                      <textarea name="message" rows={3} className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none focus:border-gold" />
                    </label>
                    {error && <p className="text-sm text-red-700">{error}</p>}
                    <button type="submit" disabled={sent === 'sending'} className="btn btn-primary w-full disabled:opacity-60" data-cursor="hover">
                      {sent === 'sending' ? 'Sending…' : 'Send my design enquiry'}
                    </button>
                    <a href={wa} target="_blank" rel="noreferrer" className="btn btn-ghost w-full" data-cursor="hover">Or send it on WhatsApp</a>
                  </form>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav */}
          {current.key !== 'review' && (
            <div className="mt-10 flex items-center justify-between">
              <button onClick={() => go(-1)} disabled={step === 0} data-cursor="hover" className="text-sm font-medium text-walnut/60 disabled:opacity-0 link-draw">← Back</button>
              <motion.button
                onClick={() => go(1)}
                disabled={!canProceed}
                whileHover={canProceed ? { scale: 1.03 } : {}}
                whileTap={canProceed ? { scale: 0.97 } : {}}
                data-cursor="hover"
                className="btn btn-primary disabled:opacity-40"
              >
                {current.optional && !canProceedHas(build, current.key) ? 'Skip' : 'Continue'} →
              </motion.button>
            </div>
          )}
          {current.key === 'review' && (
            <div className="mt-6">
              <button onClick={() => go(-1)} data-cursor="hover" className="text-sm font-medium text-walnut/60 link-draw">← Back to edit</button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// "Skip" vs "Continue" label helper for optional steps
function canProceedHas(build: Build, key: string): boolean {
  if (key === 'theme') return !!build.theme;
  if (key === 'reference') return !!build.referenceUrl || false;
  return true;
}

function Done({ summary }: { summary: string }) {
  return (
    <section className="container-luxe flex min-h-[80vh] flex-col items-center justify-center py-28 text-center">
      <motion.div className="flex h-24 w-24 items-center justify-center rounded-full bg-gold/15 text-gold" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 16 }}>
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <MotionPath d="M4 12l5 5L20 6" delay={0.2} duration={0.5} />
        </svg>
      </motion.div>
      <motion.h1 className="mt-8 font-display text-5xl text-walnut" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        Your design is on its way
      </motion.h1>
      <p className="mt-4 max-w-md text-walnut/65">
        We've received your custom build{summary ? ` — ${summary}` : ''}. Our team will prepare a quote and reach out within one business day.
      </p>
      <div className="mt-8 flex gap-3">
        <Link to="/collections" className="btn btn-ghost" data-cursor="hover">Browse collections</Link>
        <Link to="/" className="btn btn-primary" data-cursor="hover">Back home</Link>
      </div>
    </section>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{children}</div>;
}

function ImageCard({ image, title, subtitle, active, onClick }: { image: string; title: string; subtitle?: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} data-cursor="hover" className={`group overflow-hidden rounded-xl2 text-left ring-2 transition-all ${active ? 'ring-gold' : 'ring-transparent hover:ring-walnut/20'}`}>
      <div className="aspect-[4/3] overflow-hidden bg-sand/40">
        <img src={cldUrl(image, { width: 400 })} alt={title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      </div>
      <div className="px-3 py-2.5">
        <p className="text-sm font-medium text-walnut">{title}</p>
        {subtitle && <p className="text-xs text-walnut/50">{subtitle}</p>}
      </div>
    </button>
  );
}

function RowCard({ title, subtitle, active, onClick }: { title: string; subtitle?: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} data-cursor="hover" className={`flex w-full items-center justify-between rounded-xl2 border px-4 py-3.5 text-left transition-all ${active ? 'border-gold bg-gold/5' : 'border-walnut/15 hover:border-walnut/35'}`}>
      <span>
        <span className="block text-sm font-medium text-walnut">{title}</span>
        {subtitle && <span className="block text-xs text-walnut/50">{subtitle}</span>}
      </span>
      <span className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${active ? 'border-gold bg-gold text-ivory' : 'border-walnut/25'}`}>{active && '✓'}</span>
    </button>
  );
}

function SwatchCard({ title, subtitle, colours, active, onClick }: { title: string; subtitle: string; colours: string[]; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} data-cursor="hover" className={`rounded-xl2 border p-4 text-left transition-all ${active ? 'border-gold bg-gold/5' : 'border-walnut/15 hover:border-walnut/35'}`}>
      <div className="flex gap-1">
        {colours.map((c) => <span key={c} className="h-6 w-6 rounded-full ring-1 ring-walnut/10" style={{ backgroundColor: c }} />)}
      </div>
      <p className="mt-3 text-sm font-medium text-walnut">{title}</p>
      <p className="text-xs text-walnut/50">{subtitle}</p>
    </button>
  );
}

function Input({ name, label, type = 'text', required }: { name: string; label: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">{label}{required && <span className="text-gold"> *</span>}</span>
      <input name={name} type={type} required={required} className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm text-walnut outline-none focus:border-gold" />
    </label>
  );
}
