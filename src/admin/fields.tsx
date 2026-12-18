import { useState } from 'react';
import { uploadToCloudinary, cloudinaryEnabled, cldUrl } from '@/lib/cloudinary';

export type FieldType =
  | 'text' | 'textarea' | 'number' | 'boolean'
  | 'select' | 'color' | 'tags' | 'colors'
  | 'image' | 'images' | 'list' | 'variants';

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  help?: string;
  placeholder?: string;
}

const inputCls =
  'w-full rounded-xl2 border border-walnut/15 bg-white px-3.5 py-2.5 text-sm text-walnut outline-none transition-colors focus:border-gold';
const labelCls = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60';

type Val = unknown;
export function Field({ def, value, onChange }: { def: FieldDef; value: Val; onChange: (v: Val) => void }) {
  switch (def.type) {
    case 'textarea':
      return (
        <Wrap def={def}>
          <textarea rows={3} className={inputCls} value={String(value ?? '')} placeholder={def.placeholder} onChange={(e) => onChange(e.target.value)} />
        </Wrap>
      );
    case 'number':
      return (
        <Wrap def={def}>
          <input type="number" className={inputCls} value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} />
        </Wrap>
      );
    case 'boolean':
      return (
        <label className="flex items-center gap-3 py-2">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-[#B8925A]" />
          <span className="text-sm text-walnut">{def.label}</span>
        </label>
      );
    case 'select':
      return (
        <Wrap def={def}>
          <select className={inputCls} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)}>
            <option value="">Select…</option>
            {def.options?.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Wrap>
      );
    case 'color':
      return (
        <Wrap def={def}>
          <div className="flex items-center gap-2">
            <input type="color" value={String(value || '#B8925A')} onChange={(e) => onChange(e.target.value)} className="h-10 w-12 rounded-lg border border-walnut/15" />
            <input className={inputCls} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} />
          </div>
        </Wrap>
      );
    case 'tags':
    case 'list':
      return <ListField def={def} value={(value as string[]) || []} onChange={onChange} />;
    case 'colors':
      return <ColorsField def={def} value={(value as string[]) || []} onChange={onChange} />;
    case 'image':
      return <ImageField def={def} value={String(value ?? '')} onChange={onChange} />;
    case 'images':
      return <ImagesField def={def} value={(value as string[]) || []} onChange={onChange} />;
    case 'variants':
      return <VariantsField def={def} value={(value as Variant[]) || []} onChange={onChange} />;
    default:
      return (
        <Wrap def={def}>
          <input className={inputCls} value={String(value ?? '')} placeholder={def.placeholder} onChange={(e) => onChange(e.target.value)} />
        </Wrap>
      );
  }
}

function Wrap({ def, children }: { def: FieldDef; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className={labelCls}>{def.label}</span>
      {children}
      {def.help && <span className="mt-1 block text-xs text-walnut/45">{def.help}</span>}
    </label>
  );
}

// ─── Upload helper ───
function useUpload(onDone: (url: string) => void) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const upload = async (file: File) => {
    try {
      setBusy(true);
      setErr(null);
      if (cloudinaryEnabled) {
        const { url } = await uploadToCloudinary(file);
        onDone(url);
      } else {
        onDone(URL.createObjectURL(file)); // session-only preview in demo mode
      }
    } catch {
      setErr('Upload failed');
    } finally {
      setBusy(false);
    }
  };
  return { busy, err, upload };
}

function ImageField({ def, value, onChange }: { def: FieldDef; value: string; onChange: (v: string) => void }) {
  const { busy, err, upload } = useUpload(onChange);
  return (
    <Wrap def={def}>
      <div className="flex items-start gap-3">
        <label className="flex h-24 w-32 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl2 border border-dashed border-walnut/25 bg-sand/30 text-xs text-walnut/50 hover:border-gold">
          {value ? <img src={cldUrl(value, { width: 300 })} alt="" className="h-full w-full object-cover" /> : busy ? 'Uploading…' : 'Upload'}
          <input type="file" accept="image/*,video/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </label>
        <div className="flex-1">
          <input className={inputCls} placeholder="…or paste an image URL" value={value} onChange={(e) => onChange(e.target.value)} />
          {value && <button type="button" onClick={() => onChange('')} className="mt-2 text-xs text-red-700">Remove</button>}
          {err && <p className="mt-1 text-xs text-red-700">{err}</p>}
        </div>
      </div>
    </Wrap>
  );
}

function ImagesField({ def, value, onChange }: { def: FieldDef; value: string[]; onChange: (v: string[]) => void }) {
  const { busy, upload } = useUpload((url) => onChange([...value, url]));
  const move = (i: number, d: number) => {
    const next = [...value];
    const j = i + d;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <Wrap def={def}>
      <div className="flex flex-wrap gap-3">
        {value.map((src, i) => (
          <div key={src + i} className="relative h-24 w-28 overflow-hidden rounded-xl2 border border-walnut/10">
            <img src={cldUrl(src, { width: 300 })} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex justify-between bg-charcoal/60 px-1 py-0.5 text-[11px] text-ivory">
              <button type="button" onClick={() => move(i, -1)}>←</button>
              <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))}>✕</button>
              <button type="button" onClick={() => move(i, 1)}>→</button>
            </div>
          </div>
        ))}
        <label className="flex h-24 w-28 cursor-pointer items-center justify-center rounded-xl2 border border-dashed border-walnut/25 text-xs text-walnut/50 hover:border-gold">
          {busy ? 'Uploading…' : '+ Add'}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        </label>
      </div>
    </Wrap>
  );
}

function ListField({ def, value, onChange }: { def: FieldDef; value: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState('');
  return (
    <Wrap def={def}>
      <div className="flex flex-wrap gap-2">
        {value.map((t, i) => (
          <span key={t + i} className="inline-flex items-center gap-1.5 rounded-full bg-sand/60 px-3 py-1 text-sm text-walnut">
            {t}<button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="text-walnut/50">✕</button>
          </span>
        ))}
      </div>
      <div className="mt-2 flex gap-2">
        <input className={inputCls} value={draft} placeholder={def.placeholder || 'Add an item and press Enter'} onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); if (draft.trim()) { onChange([...value, draft.trim()]); setDraft(''); } } }} />
        <button type="button" className="btn btn-ghost !px-4 !py-2" onClick={() => { if (draft.trim()) { onChange([...value, draft.trim()]); setDraft(''); } }}>Add</button>
      </div>
    </Wrap>
  );
}

function ColorsField({ def, value, onChange }: { def: FieldDef; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <Wrap def={def}>
      <div className="flex flex-wrap items-center gap-2">
        {value.map((c, i) => (
          <div key={c + i} className="flex items-center gap-1">
            <input type="color" value={c} onChange={(e) => onChange(value.map((x, k) => (k === i ? e.target.value : x)))} className="h-9 w-9 rounded-full border border-walnut/15" />
            <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="text-xs text-red-700">✕</button>
          </div>
        ))}
        <button type="button" className="btn btn-ghost !px-3 !py-1.5 text-xs" onClick={() => onChange([...value, '#C4B19A'])}>+ Colour</button>
      </div>
    </Wrap>
  );
}

interface Variant { id: string; name: string; swatch: string; image: string }
function VariantsField({ def, value, onChange }: { def: FieldDef; value: Variant[]; onChange: (v: Variant[]) => void }) {
  const upd = (i: number, patch: Partial<Variant>) => onChange(value.map((v, k) => (k === i ? { ...v, ...patch } : v)));
  return (
    <Wrap def={def}>
      <div className="space-y-3">
        {value.map((v, i) => (
          <div key={v.id || i} className="rounded-xl2 border border-walnut/12 bg-sand/20 p-3">
            <div className="flex items-center gap-2">
              <input className={inputCls} placeholder="Variant name" value={v.name} onChange={(e) => upd(i, { name: e.target.value })} />
              <button type="button" onClick={() => onChange(value.filter((_, k) => k !== i))} className="text-sm text-red-700">✕</button>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <input className={inputCls} placeholder="Swatch URL / colour" value={v.swatch} onChange={(e) => upd(i, { swatch: e.target.value })} />
              <div className="flex gap-1">
                <input className={inputCls} placeholder="Image URL" value={v.image} onChange={(e) => upd(i, { image: e.target.value })} />
                <label className="btn btn-ghost !px-3 !py-2 cursor-pointer text-xs">
                  ⬆
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    if (cloudinaryEnabled) { const { url } = await uploadToCloudinary(f); upd(i, { image: url }); }
                    else upd(i, { image: URL.createObjectURL(f) });
                  }} />
                </label>
              </div>
            </div>
          </div>
        ))}
        <button type="button" className="btn btn-ghost !px-4 !py-2 text-sm" onClick={() => onChange([...value, { id: crypto.randomUUID(), name: '', swatch: '#C4B19A', image: '' }])}>
          + Add fabric / colour variant
        </button>
      </div>
    </Wrap>
  );
}
