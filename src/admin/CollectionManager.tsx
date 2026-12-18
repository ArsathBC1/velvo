import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Field } from './fields';
import type { CollectionConfig } from './schemas';
import { listDocs, saveDoc, deleteDoc, reorderDocs, seedFirestore, usingDemoStore, type DocData } from '@/lib/store';
import { cldUrl } from '@/lib/cloudinary';

export default function CollectionManager({ config }: { config: CollectionConfig }) {
  const [rows, setRows] = useState<DocData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<DocData | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    const data = await listDocs(config.name);
    setRows(data);
    setLoading(false);
    if (config.singleton) setEditing(data[0] ?? config.defaults());
  };

  useEffect(() => {
    load();
    setEditing(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.name]);

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 3000); };

  const importStarter = async () => {
    try {
      setImporting(true);
      setImportMsg('Importing…');
      await seedFirestore();
      await load();
      const after = await listDocs(config.name);
      setImportMsg(after.length ? `Imported ✓ (${after.length} items). If nothing shows, reload.` : 'Write succeeded but nothing was read back — tell me this.');
    } catch (err) {
      const msg = (err as { code?: string; message?: string })?.code || (err as Error)?.message || String(err);
      setImportMsg(`Import failed: ${msg}`);
      // eslint-disable-next-line no-console
      console.error('[VELVO] Seed error', err);
    } finally {
      setImporting(false);
    }
  };

  const save = async () => {
    if (!editing) return;
    setSaving(true);
    const saved = await saveDoc(config.name, editing);
    setSaving(false);
    flash('Saved');
    await load();
    if (!config.singleton) setEditing(null);
    else setEditing(saved);
  };

  const remove = async (row: DocData) => {
    if (!confirm(`Delete “${String(row[config.titleKey] || 'this item')}”? This cannot be undone.`)) return;
    await deleteDoc(config.name, row.id);
    flash('Deleted');
    load();
  };

  const move = async (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    setRows(next);
    await reorderDocs(config.name, next.map((r) => r.id));
  };

  const thumbOf = (row: DocData): string => {
    if (!config.imageKey) return '';
    const v = row[config.imageKey];
    return Array.isArray(v) ? (v[0] as string) : (v as string) || '';
  };

  return (
    <div className="relative">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl text-walnut">{config.label}</h1>
          {!config.singleton && <p className="text-sm text-walnut/55">{rows.length} item{rows.length === 1 ? '' : 's'}</p>}
        </div>
        {!config.singleton && (
          <button className="btn btn-primary" onClick={() => setEditing(config.defaults())}>+ New</button>
        )}
      </header>

      {loading ? (
        <p className="text-walnut/50">Loading…</p>
      ) : config.singleton ? (
        editing && <Editor config={config} value={editing} onChange={setEditing} onSave={save} saving={saving} />
      ) : (
        <div className="space-y-2">
          {rows.map((row, i) => (
            <div key={row.id} className="flex items-center gap-4 rounded-xl2 border border-walnut/10 bg-white px-4 py-3">
              {config.imageKey && (
                <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-sand/40">
                  {thumbOf(row) && <img src={cldUrl(thumbOf(row), { width: 160 })} alt="" className="h-full w-full object-cover" />}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-walnut">{String(row[config.titleKey] || '—')}</p>
                {config.subtitleKey && <p className="truncate text-xs text-walnut/50">{String(row[config.subtitleKey] || '')}</p>}
              </div>
              {'visible' in row && <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${row.visible ? 'bg-green-100 text-green-800' : 'bg-walnut/10 text-walnut/50'}`}>{row.visible ? 'Live' : 'Hidden'}</span>}
              {config.reorderable && (
                <div className="flex flex-col text-walnut/40">
                  <button onClick={() => move(i, -1)} aria-label="Up">▲</button>
                  <button onClick={() => move(i, 1)} aria-label="Down">▼</button>
                </div>
              )}
              <button className="btn btn-ghost !px-4 !py-2 text-sm" onClick={() => setEditing(row)}>Edit</button>
              <button className="text-sm text-red-700" onClick={() => remove(row)}>Delete</button>
            </div>
          ))}
          {rows.length === 0 && (
            <div className="rounded-xl2 border border-dashed border-walnut/20 py-10 text-center">
              <p className="text-walnut/50">No items yet.</p>
              <div className="mt-4 flex items-center justify-center gap-3">
                <button className="btn btn-ghost !px-5 !py-2.5" onClick={() => setEditing(config.defaults())}>+ Add one</button>
                {!usingDemoStore && (
                  <button className="btn btn-primary !px-5 !py-2.5 disabled:opacity-60" onClick={importStarter} disabled={importing}>
                    {importing ? 'Importing…' : 'Import starter content'}
                  </button>
                )}
              </div>
              {!usingDemoStore && <p className="mt-3 text-xs text-walnut/45">“Import starter content” fills every section with the sample designs, categories, portfolio, etc.</p>}
              {importMsg && <p className={`mt-3 text-sm ${importMsg.startsWith('Import failed') ? 'text-red-700' : 'text-walnut/70'}`}>{importMsg}</p>}
            </div>
          )}
        </div>
      )}

      {/* Editor drawer for list collections */}
      <AnimatePresence>
        {!config.singleton && editing && (
          <>
            <motion.div className="fixed inset-0 z-[88] bg-charcoal/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditing(null)} />
            <motion.div
              className="fixed inset-y-0 right-0 z-[89] flex w-full max-w-lg flex-col bg-ivory shadow-soft"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            >
              <div className="flex items-center justify-between border-b border-walnut/10 px-6 py-4">
                <h2 className="font-display text-2xl text-walnut">{editing.id && rows.some((r) => r.id === editing.id) ? 'Edit' : 'New'} {config.label.replace(/s$/, '')}</h2>
                <button onClick={() => setEditing(null)} className="flex h-9 w-9 items-center justify-center rounded-full border border-walnut/15">✕</button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-5">
                <Editor config={config} value={editing} onChange={setEditing} onSave={save} saving={saving} inline />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-full bg-walnut px-5 py-2.5 text-sm text-ivory shadow-card">
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Editor({ config, value, onChange, onSave, saving, inline }: {
  config: CollectionConfig; value: DocData; onChange: (v: DocData) => void; onSave: () => void; saving: boolean; inline?: boolean;
}) {
  const set = (key: string, v: unknown) => onChange({ ...value, [key]: v });
  return (
    <div className={inline ? '' : 'max-w-xl rounded-xl3 border border-walnut/10 bg-white p-6'}>
      <div className="space-y-4">
        {config.fields.map((f) => (
          <Field key={f.key} def={f} value={value[f.key]} onChange={(v) => set(f.key, v)} />
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <button className="btn btn-primary disabled:opacity-60" onClick={onSave} disabled={saving}>{saving ? 'Saving…' : 'Save changes'}</button>
      </div>
    </div>
  );
}
