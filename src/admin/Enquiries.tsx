import { useEffect, useMemo, useState } from 'react';
import { listDocs, saveDoc, deleteDoc, type DocData } from '@/lib/store';

const STATUSES = ['New', 'Contacted', 'Quoted', 'Confirmed', 'Closed'];
const STATUS_CLS: Record<string, string> = {
  New: 'bg-blue-100 text-blue-800',
  Contacted: 'bg-amber-100 text-amber-800',
  Quoted: 'bg-purple-100 text-purple-800',
  Confirmed: 'bg-green-100 text-green-800',
  Closed: 'bg-walnut/10 text-walnut/60',
};

export default function Enquiries() {
  const [rows, setRows] = useState<DocData[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('all');
  const [open, setOpen] = useState<DocData | null>(null);

  const load = async () => {
    setLoading(true);
    const data = await listDocs('enquiries');
    data.sort((a, b) => String(b.createdAt ?? '').localeCompare(String(a.createdAt ?? '')));
    setRows(data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => rows.filter((r) => {
    const hay = `${r.name} ${r.phone} ${r.city} ${r.designReference} ${r.sofaType}`.toLowerCase();
    return (status === 'all' || r.status === status) && hay.includes(q.toLowerCase());
  }), [rows, q, status]);

  const update = async (row: DocData, patch: Partial<DocData>) => {
    const next = { ...row, ...patch };
    await saveDoc('enquiries', next);
    setRows((rs) => rs.map((r) => (r.id === row.id ? next : r)));
    if (open?.id === row.id) setOpen(next);
  };

  const remove = async (row: DocData) => {
    if (!confirm(`Delete enquiry from ${row.name}?`)) return;
    await deleteDoc('enquiries', row.id);
    setRows((rs) => rs.filter((r) => r.id !== row.id));
    setOpen(null);
  };

  const exportCsv = () => {
    const cols = ['createdAt', 'name', 'phone', 'email', 'city', 'sofaType', 'designReference', 'budget', 'status', 'message', 'notes', 'source'];
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const csv = [cols.join(','), ...filtered.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url; a.download = `velvo-enquiries-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl text-walnut">Enquiries</h1>
          <p className="text-sm text-walnut/55">{filtered.length} of {rows.length}</p>
        </div>
        <button className="btn btn-ghost" onClick={exportCsv}>Export CSV</button>
      </header>

      <div className="mb-4 flex flex-wrap gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, city, design…" className="flex-1 rounded-xl2 border border-walnut/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-gold" />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-xl2 border border-walnut/15 bg-white px-4 py-2.5 text-sm outline-none focus:border-gold">
          <option value="all">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading ? <p className="text-walnut/50">Loading…</p> : (
        <div className="overflow-x-auto rounded-xl2 border border-walnut/10 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-walnut/10 text-left text-xs uppercase tracking-wider text-walnut/45">
                <th className="px-4 py-3">Date</th><th className="px-4 py-3">Name</th><th className="px-4 py-3">Design</th><th className="px-4 py-3">City</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r.id} className="border-b border-walnut/5 hover:bg-sand/20">
                  <td className="whitespace-nowrap px-4 py-3 text-walnut/60">{String(r.createdAt ?? '').slice(0, 10)}</td>
                  <td className="px-4 py-3">
                    <button className="font-medium text-walnut hover:text-gold" onClick={() => setOpen(r)}>{String(r.name)}</button>
                    <div className="text-xs text-walnut/45">{String(r.phone)}</div>
                  </td>
                  <td className="max-w-[16rem] truncate px-4 py-3 text-walnut/70">{String(r.designReference || r.sofaType || '—')}</td>
                  <td className="px-4 py-3 text-walnut/60">{String(r.city || '—')}</td>
                  <td className="px-4 py-3">
                    <select value={String(r.status || 'New')} onChange={(e) => update(r, { status: e.target.value })} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_CLS[String(r.status || 'New')]}`}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3">
                    <a href={`tel:${r.phone}`} className="mr-3 text-walnut/60 hover:text-gold" title="Call">📞</a>
                    <a href={`https://wa.me/${r.phone}?text=${encodeURIComponent(`Hi ${r.name}, thank you for your enquiry with VELVO.`)}`} target="_blank" rel="noreferrer" className="text-[#25D366]" title="WhatsApp">💬</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && <p className="py-10 text-center text-walnut/50">No enquiries match.</p>}
        </div>
      )}

      {/* Detail drawer */}
      {open && (
        <>
          <div className="fixed inset-0 z-[88] bg-charcoal/40" onClick={() => setOpen(null)} />
          <div className="fixed inset-y-0 right-0 z-[89] w-full max-w-md overflow-y-auto bg-ivory p-6 shadow-soft">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <h2 className="font-display text-2xl text-walnut">{String(open.name)}</h2>
                <p className="text-sm text-walnut/55">{String(open.city || '')} · {String(open.createdAt ?? '').slice(0, 10)}</p>
              </div>
              <button onClick={() => setOpen(null)} className="flex h-9 w-9 items-center justify-center rounded-full border border-walnut/15">✕</button>
            </div>
            <div className="space-y-3 text-sm">
              <Row label="Phone" value={<a className="text-gold" href={`tel:${open.phone}`}>{String(open.phone)}</a>} />
              {open.email ? <Row label="Email" value={String(open.email)} /> : null}
              <Row label="Design" value={String(open.designReference || open.sofaType || '—')} />
              {open.budget ? <Row label="Budget" value={String(open.budget)} /> : null}
              {open.sizeDetails ? <Row label="Size" value={String(open.sizeDetails)} /> : null}
              {open.fabricPreference ? <Row label="Fabric" value={String(open.fabricPreference)} /> : null}
              {open.message ? <Row label="Message" value={String(open.message)} /> : null}
              {open.source ? <Row label="Source" value={String(open.source)} /> : null}
              {open.imageUrl ? <img src={String(open.imageUrl)} alt="Reference" className="mt-2 w-full rounded-xl2" /> : null}
            </div>
            <div className="mt-5">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Status</span>
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((s) => (
                  <button key={s} onClick={() => update(open, { status: s })} className={`rounded-full px-3 py-1 text-xs font-semibold ${open.status === s ? STATUS_CLS[s] : 'bg-walnut/5 text-walnut/50'}`}>{s}</button>
                ))}
              </div>
            </div>
            <label className="mt-5 block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Internal notes</span>
              <textarea defaultValue={String(open.notes || '')} rows={3} onBlur={(e) => update(open, { notes: e.target.value })} className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold" />
            </label>
            <button onClick={() => remove(open)} className="mt-6 text-sm text-red-700">Delete enquiry</button>
          </div>
        </>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="w-20 shrink-0 text-xs font-semibold uppercase tracking-wider text-walnut/45">{label}</span>
      <span className="text-walnut/80">{value}</span>
    </div>
  );
}
