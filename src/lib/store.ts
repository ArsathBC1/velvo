// Content store used by the admin panel (and, later, the public site).
//
// When Firebase is configured it reads/writes Firestore. Until then it uses a
// localStorage-backed demo store seeded from the mock content, so the entire
// admin panel is fully usable locally and switches to live data the moment
// Firebase keys are added — no code change.
import {
  settings as mockSettings,
  hero as mockHero,
  categories as mockCategories,
  products as mockProducts,
  fabrics as mockFabrics,
  portfolio as mockPortfolio,
  testimonials as mockTestimonials,
  howSteps as mockHowSteps,
} from '@/data/mock';

export type DocData = Record<string, unknown> & { id: string };

// Compute this locally (not via ./firebase) so Firebase is never pulled into
// the public bundle — it is dynamically imported only when actually needed.
const FB_ENABLED = Boolean(
  import.meta.env.VITE_FIREBASE_API_KEY &&
    import.meta.env.VITE_FIREBASE_PROJECT_ID &&
    !String(import.meta.env.VITE_FIREBASE_API_KEY).startsWith('your-'),
);

async function fbDb() {
  const m = await import('./firebase');
  return m.db;
}

// Singleton collections hold exactly one document (id "main").
export const SINGLETONS = ['settings', 'hero'] as const;

const SEED: Record<string, DocData[]> = {
  settings: [{ id: 'main', ...mockSettings }],
  hero: [{ id: 'main', ...mockHero }],
  categories: mockCategories as unknown as DocData[],
  products: mockProducts as unknown as DocData[],
  fabrics: mockFabrics as unknown as DocData[],
  portfolio: mockPortfolio as unknown as DocData[],
  testimonials: mockTestimonials as unknown as DocData[],
  howSteps: mockHowSteps as unknown as DocData[],
  catalogue: [{ id: 'main', title: 'VELVO Catalogue 2025', pdfUrl: '', pages: [] }],
  enquiries: sampleEnquiries(),
};

function sampleEnquiries(): DocData[] {
  const now = Date.now();
  const day = 86400000;
  return [
    { id: 'e1', name: 'Priya Nair', phone: '919812300011', email: 'priya@example.com', city: 'Bengaluru', sofaType: 'L-Shape', designReference: 'Velvet Luna', budget: '₹1,00,000 – ₹2,00,000', message: 'Need it for a 10ft wall by March.', status: 'New', source: 'Product: Velvet Luna', createdAt: new Date(now).toISOString(), notes: '' },
    { id: 'e2', name: 'Arjun Mehta', phone: '919812300022', email: 'arjun@example.com', city: 'Mumbai', sofaType: 'Curved', designReference: 'Aria Curve', budget: '₹2,00,000+', message: 'Bouclé in ivory, grand size.', status: 'Contacted', source: 'Product: Aria Curve', createdAt: new Date(now - day).toISOString(), notes: 'Called — sending quote.' },
    { id: 'e3', name: 'Sana Kapoor', phone: '919812300033', email: '', city: 'Delhi', sofaType: 'Fully custom', designReference: 'Custom build — Modular · Large · Performance Weave · Brushed Brass', budget: 'Not sure yet', message: '', status: 'Quoted', source: 'Configurator', createdAt: new Date(now - day).toISOString(), notes: 'Quote ₹1.8L sent.' },
    { id: 'e4', name: 'Rahul Verma', phone: '919812300044', email: 'rahul@example.com', city: 'Hyderabad', sofaType: 'Chesterfield', designReference: 'Marlow Chesterfield', budget: '₹1,00,000 – ₹2,00,000', message: 'Cognac leather.', status: 'Confirmed', source: 'Product: Marlow Chesterfield', createdAt: new Date(now - 3 * day).toISOString(), notes: 'Advance received.' },
    { id: 'e5', name: 'Fatima Sheikh', phone: '919812300055', email: 'fatima@example.com', city: 'Pune', sofaType: '2-Seater', designReference: 'Nordic Two', budget: 'Under ₹50,000', message: 'Oat linen please.', status: 'Closed', source: 'Contact page', createdAt: new Date(now - 7 * day).toISOString(), notes: 'Delivered & installed.' },
  ];
}

const LS_KEY = (c: string) => `velvo:demo:${c}`;

function notifyChange() {
  if (typeof window !== 'undefined') window.dispatchEvent(new Event('velvo:content-changed'));
}

/** Firestore rejects any document containing `undefined`. Strip those keys
 *  (recursively through plain objects/arrays) before writing. */
function clean<T>(value: T): T {
  if (Array.isArray(value)) return value.map((v) => clean(v)) as unknown as T;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) out[k] = clean(v);
    }
    return out as T;
  }
  return value;
}

function demoRead(c: string): DocData[] {
  try {
    const raw = localStorage.getItem(LS_KEY(c));
    if (raw) return JSON.parse(raw) as DocData[];
  } catch {
    /* ignore */
  }
  const seed = SEED[c] ?? [];
  localStorage.setItem(LS_KEY(c), JSON.stringify(seed));
  return seed;
}

function demoWrite(c: string, rows: DocData[]) {
  localStorage.setItem(LS_KEY(c), JSON.stringify(rows));
}

export const usingDemoStore = !FB_ENABLED;

export async function listDocs(c: string): Promise<DocData[]> {
  if (FB_ENABLED) {
    const db = await fbDb();
    if (db) {
      // Fetch all docs and sort by `order` in code. We deliberately do NOT use
      // a Firestore orderBy('order') query, because that silently excludes any
      // document missing the `order` field (most collections don't have one).
      const { collection, getDocs } = await import('firebase/firestore');
      const snap = await getDocs(collection(db, c));
      const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as DocData[];
      rows.sort((a, b) => Number(a.order ?? 1e9) - Number(b.order ?? 1e9));
      return rows;
    }
  }
  return demoRead(c);
}

export async function getDoc(c: string, id = 'main'): Promise<DocData | null> {
  if (FB_ENABLED) {
    const db = await fbDb();
    if (db) {
      const { doc, getDoc: gd } = await import('firebase/firestore');
      const snap = await gd(doc(db, c, id));
      return snap.exists() ? ({ id: snap.id, ...snap.data() } as DocData) : null;
    }
  }
  return demoRead(c).find((r) => r.id === id) ?? null;
}

export async function saveDoc(c: string, data: DocData): Promise<DocData> {
  const id = data.id || crypto.randomUUID();
  const row = { ...data, id };
  if (FB_ENABLED) {
    const db = await fbDb();
    if (db) {
      const { doc, setDoc } = await import('firebase/firestore');
      await setDoc(doc(db, c, id), clean(row), { merge: true });
      notifyChange();
      return row;
    }
  }
  const rows = demoRead(c);
  const i = rows.findIndex((r) => r.id === id);
  if (i >= 0) rows[i] = row;
  else rows.push(row);
  demoWrite(c, rows);
  notifyChange();
  return row;
}

export async function deleteDoc(c: string, id: string): Promise<void> {
  if (FB_ENABLED) {
    const db = await fbDb();
    if (db) {
      const { doc, deleteDoc: dd } = await import('firebase/firestore');
      await dd(doc(db, c, id));
      notifyChange();
      return;
    }
  }
  demoWrite(c, demoRead(c).filter((r) => r.id !== id));
  notifyChange();
}

/** Persist a new order (writes the `order` field on each row). */
export async function reorderDocs(c: string, ids: string[]): Promise<void> {
  if (FB_ENABLED) {
    const fdb = await fbDb();
    if (fdb) {
      const { doc, writeBatch } = await import('firebase/firestore');
      const batch = writeBatch(fdb);
      ids.forEach((id, order) => batch.update(doc(fdb, c, id), { order }));
      await batch.commit();
      notifyChange();
      return;
    }
  }
  const rows = demoRead(c);
  const byId = new Map(rows.map((r) => [r.id, r]));
  const next = ids.map((id, order) => ({ ...(byId.get(id) as DocData), order }));
  demoWrite(c, next);
  notifyChange();
}

/** One-time copy of the mock seed into Firestore (for first live setup). */
export async function seedFirestore(): Promise<void> {
  const fdb = FB_ENABLED ? await fbDb() : null;
  if (!fdb) throw new Error('Firebase not configured.');
  const { doc, setDoc } = await import('firebase/firestore');
  for (const [c, rows] of Object.entries(SEED)) {
    for (const row of rows) {
      try {
        await setDoc(doc(fdb, c, row.id), clean(row), { merge: true });
      } catch (err) {
        throw new Error(`Failed writing ${c}/${row.id}: ${(err as Error)?.message || err}`);
      }
    }
  }
  notifyChange();
}
