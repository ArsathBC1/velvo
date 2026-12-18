import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from './auth';
import { COLLECTIONS } from './schemas';
import { usingDemoStore } from '@/lib/store';

export default function AdminLayout() {
  const { user, demo, signOut } = useAuth();
  const [open, setOpen] = useState(false);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `block rounded-xl2 px-3.5 py-2.5 text-sm transition-colors ${isActive ? 'bg-walnut text-ivory' : 'text-walnut/70 hover:bg-walnut/5'}`;

  const nav = (
    <nav className="space-y-1">
      <NavLink to="/admin" end className={linkCls}>Dashboard</NavLink>
      <NavLink to="/admin/enquiries" className={linkCls}>Enquiries</NavLink>
      <p className="px-3.5 pb-1 pt-4 text-[10px] font-semibold uppercase tracking-wider text-walnut/40">Content</p>
      {COLLECTIONS.map((c) => (
        <NavLink key={c.name} to={`/admin/${c.name}`} className={linkCls}>{c.label}</NavLink>
      ))}
    </nav>
  );

  return (
    <div className="grain flex min-h-screen bg-ivory">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-walnut/10 bg-sand/20 p-5 lg:flex">
        <Link to="/admin" className="font-display text-2xl tracking-[0.3em] text-walnut">VELVO</Link>
        <p className="mb-5 text-[10px] uppercase tracking-wider text-walnut/40">Admin</p>
        <div className="flex-1 overflow-y-auto">{nav}</div>
        <Footer user={user?.email} onSignOut={signOut} />
      </aside>

      {/* Mobile top bar */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-walnut/10 bg-ivory/90 px-5 py-3 backdrop-blur-md lg:hidden">
          <Link to="/admin" className="font-display text-xl tracking-[0.25em] text-walnut">VELVO</Link>
          <button onClick={() => setOpen((v) => !v)} className="rounded-lg border border-walnut/15 px-3 py-1.5 text-sm">Menu</button>
        </header>
        {open && (
          <div className="border-b border-walnut/10 bg-sand/20 p-4 lg:hidden" onClick={() => setOpen(false)}>
            {nav}
            <Footer user={user?.email} onSignOut={signOut} />
          </div>
        )}

        {(demo || usingDemoStore) && (
          <div className="bg-gold/15 px-5 py-2 text-center text-xs text-walnut/70">
            Demo mode — changes save to this browser only. Connect Firebase for live data & real login.
          </div>
        )}

        <main className="flex-1 px-5 py-8 lg:px-10">
          <div className="mx-auto max-w-5xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function Footer({ user, onSignOut }: { user?: string | null; onSignOut: () => void }) {
  return (
    <div className="mt-4 border-t border-walnut/10 pt-4">
      <p className="truncate px-1 text-xs text-walnut/50">{user}</p>
      <div className="mt-2 flex gap-2">
        <Link to="/" className="flex-1 rounded-lg border border-walnut/15 px-3 py-1.5 text-center text-xs text-walnut/70">View site</Link>
        <button onClick={onSignOut} className="flex-1 rounded-lg bg-walnut px-3 py-1.5 text-xs text-ivory">Sign out</button>
      </div>
    </div>
  );
}
