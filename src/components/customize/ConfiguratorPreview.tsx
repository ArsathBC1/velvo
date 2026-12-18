import { AnimatePresence, motion } from 'framer-motion';
import { cldUrl } from '@/lib/cloudinary';
import type { ShapeOption, SizeOption, LegOption, ThemeOption } from '@/data/configurator';
import type { Fabric } from '@/data/types';

export interface Build {
  shape?: ShapeOption;
  size?: SizeOption;
  fabric?: Fabric;
  colour?: string;
  leg?: LegOption;
  theme?: ThemeOption;
  referenceUrl?: string;
}

/** The live visual preview: the chosen shape, washed with the chosen fabric
 *  colour + theme tint, with a running summary of every selection. */
export default function ConfiguratorPreview({ build }: { build: Build }) {
  const { shape, size, fabric, colour, leg, theme, referenceUrl } = build;

  return (
    <div className="lg:sticky lg:top-24">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl3 bg-sand/50 shadow-soft">
        <AnimatePresence mode="popLayout">
          {shape ? (
            <motion.img
              key={shape.id}
              src={cldUrl(shape.image, { width: 1000 })}
              alt={shape.name}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center text-walnut/40"
            >
              <svg width="90" height="60" viewBox="0 0 160 100" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M28 52c0-10 5-15 15-15h74c10 0 15 5 15 15" />
                <path d="M22 56c7 0 10 4 10 12v18h96V68c0-8 3-12 10-12" />
                <path d="M40 86v8M120 86v8" />
              </svg>
              <p className="mt-4 text-sm">Your sofa takes shape here</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* fabric colour wash */}
        <AnimatePresence>
          {colour && (
            <motion.div
              key={colour}
              className="absolute inset-0 mix-blend-multiply"
              style={{ backgroundColor: colour }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </AnimatePresence>

        {/* theme tint */}
        {theme && <div className="absolute inset-0" style={{ backgroundColor: theme.tint }} />}

        {/* reference image chip */}
        {referenceUrl && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-3 right-3 h-16 w-20 overflow-hidden rounded-xl2 ring-2 ring-ivory shadow-card"
          >
            <img src={referenceUrl} alt="Your reference" className="h-full w-full object-cover" />
          </motion.div>
        )}
      </div>

      {/* Selection summary */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        <Badge label="Shape" value={shape?.name} />
        <Badge label="Size" value={size?.name} />
        <Badge label="Fabric" value={fabric?.name} />
        <Badge label="Colour" value={colour} swatch={colour} />
        <Badge label="Legs" value={leg?.name} swatch={leg?.colour} />
        <Badge label="Theme" value={theme?.name} />
      </div>
    </div>
  );
}

function Badge({ label, value, swatch }: { label: string; value?: string; swatch?: string }) {
  return (
    <div className={`rounded-xl2 border px-3 py-2 transition-colors ${value ? 'border-gold/40 bg-gold/5' : 'border-walnut/10 bg-ivory'}`}>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-walnut/45">{label}</p>
      <div className="mt-0.5 flex items-center gap-1.5">
        {swatch && value && <span className="h-3 w-3 rounded-full ring-1 ring-walnut/15" style={{ backgroundColor: swatch }} />}
        <p className="truncate text-sm text-walnut/80">{value || '—'}</p>
      </div>
    </div>
  );
}
