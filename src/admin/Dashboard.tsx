import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listDocs, seedFirestore, usingDemoStore, type DocData } from '@/lib/store';

export default function Dashboard() {
  const [enq, setEnq] = useState<DocData[]>([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState<string | null>(null);

  useEffect(() => {
    listDocs('enquiries').then((d) => { setEnq(d); setLoading(false); });
  }, []);

  const seed = async () => {
    const existing = await listDocs('products');
    if (existing.length && !confirm(`There are already ${existing.length} products in the database. Re-seeding won't delete your own items, but it will overwrite the starter ones. Continue?`)) return;
    try {
      setSeeding(true);
      setSeedMsg(null);
      await seedFirestore();
      setSeedMsg('Starter content added. Open any section to edit it.');
    } catch (err) {
      setSeedMsg(`Seeding failed: ${(err as Error)?.message || 'check Firestore is enabled and your rules are published.'}`);
    } finally {
      setSeeding(false);
    }
  };

  const today = new Date().toISOString().slice(0, 10);
  const newToday = enq.filter((e) => String(e.createdAt ?? '').slice(0, 10) === today).length;
  const openCount = enq.filter((e) => ['New', 'Contacted', 'Quoted'].includes(String(e.status))).length;

  const topDesigns = Object.entries(
    enq.reduce<Record<string, number>>((acc, e) => {
      const k = String(e.designReference || e.sofaType || 'General');
      acc[k] = (acc[k] || 0) + 1;
      return acc;
    }, {}),
  ).sort((a, b) => b[1] - a[1]).slice(0, 5);

  return (
    <div>
      <h1 className="font-display text-3xl text-walnut">Dashboard</h1>
      <p className="text-sm text-walnut/55">Overview of enquiries and content.</p>

      {loading ? <p className="mt-8 text-walnut/50">Loading…</p> : (
        <>
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat label="Total enquiries" value={enq.length} />
            <Stat label="New today" value={newToday} accent />
            <Stat label="Open (to action)" value={openCount} />
            <Stat label="Confirmed" value={enq.filter((e) => e.status === 'Confirmed').length} />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl3 border border-walnut/10 bg-white p-6">
              <h2 className="font-display text-xl text-walnut">Top-enquired designs</h2>
              <ul className="mt-4 space-y-3">
                {topDesigns.map(([name, count]) => (
                  <li key={name} className="flex items-center justify-between gap-4">
                    <span className="truncate text-sm text-walnut/75">{name}</span>
                    <span className="shrink-0 rounded-full bg-gold/15 px-2.5 py-0.5 text-xs font-semibold text-gold">{count}</span>
                  </li>
                ))}
                {topDesigns.length === 0 && <li className="text-sm text-walnut/45">No enquiries yet.</li>}
              </ul>
            </div>
            <div className="rounded-xl3 border border-walnut/10 bg-white p-6">
              <h2 className="font-display text-xl text-walnut">Quick actions</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/admin/enquiries" className="btn btn-primary">View enquiries</Link>
                <Link to="/admin/products" className="btn btn-ghost">Edit products</Link>
                <Link to="/admin/hero" className="btn btn-ghost">Edit hero</Link>
                <Link to="/admin/settings" className="btn btn-ghost">Site settings</Link>
              </div>
            </div>
          </div>

          {!usingDemoStore && (
            <div className="mt-6 rounded-xl3 border border-gold/30 bg-gold/5 p-6">
              <h2 className="font-display text-xl text-walnut">Starter content</h2>
              <p className="mt-1.5 max-w-xl text-sm text-walnut/65">
                Copy the built-in starter content (hero, categories, products, fabrics, portfolio,
                testimonials, steps, settings, catalogue) into your database. Run this once on a fresh
                project. It won't delete anything you've added.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button onClick={seed} disabled={seeding} className="btn btn-primary disabled:opacity-60">
                  {seeding ? 'Seeding…' : 'Seed starter content'}
                </button>
                {seedMsg && <span className="text-sm text-walnut/70">{seedMsg}</span>}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`rounded-xl3 border p-5 ${accent ? 'border-gold/40 bg-gold/5' : 'border-walnut/10 bg-white'}`}>
      <p className="font-display text-4xl text-walnut">{value.toLocaleString('en-IN')}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-walnut/50">{label}</p>
    </div>
  );
}
