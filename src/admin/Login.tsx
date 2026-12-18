import { useState } from 'react';
import { useAuth } from './auth';

export default function Login() {
  const { signIn, enterDemo, demo, user, signOut } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await signIn(email, password);
    } catch {
      setError('Sign-in failed. Check your email and password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grain flex min-h-screen items-center justify-center bg-ivory px-5">
      <div className="w-full max-w-sm rounded-xl3 border border-walnut/10 bg-white p-8 shadow-soft">
        <p className="font-display text-3xl tracking-[0.3em] text-walnut">VELVO</p>
        <p className="mt-1 text-sm text-walnut/55">Admin panel</p>

        {user && !demo ? (
          <div className="mt-8">
            <div className="rounded-xl2 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">Signed in, but not an admin yet.</p>
              <p className="mt-1.5">You're logged in as <strong>{user.email}</strong>, but this account isn't authorised.</p>
              <p className="mt-3">To fix: in Firestore, create a document in the <strong>admins</strong> collection whose <strong>Document ID</strong> is exactly this UID:</p>
              <code className="mt-2 block break-all rounded-lg bg-white px-3 py-2 text-xs text-walnut">{user.uid}</code>
              <p className="mt-2 text-xs">Also make sure Firestore is created and the project's security rules are deployed, then reload.</p>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => window.location.reload()} className="btn btn-primary flex-1">Reload</button>
              <button onClick={signOut} className="btn btn-ghost flex-1">Sign out</button>
            </div>
          </div>
        ) : demo ? (
          <div className="mt-8">
            <div className="rounded-xl2 bg-sand/40 p-4 text-sm text-walnut/70">
              Firebase isn’t connected yet, so the panel runs in <strong>demo mode</strong>. Changes are
              saved to this browser only. Add your Firebase keys to enable real admin login and live data.
            </div>
            <button onClick={enterDemo} className="btn btn-primary mt-5 w-full">Enter demo admin</button>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold" />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-walnut/60">Password</span>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full rounded-xl2 border border-walnut/15 bg-white px-4 py-3 text-sm outline-none focus:border-gold" />
            </label>
            {error && <p className="text-sm text-red-700">{error}</p>}
            <button type="submit" disabled={busy} className="btn btn-primary w-full disabled:opacity-60">{busy ? 'Signing in…' : 'Sign in'}</button>
            <p className="text-center text-xs text-walnut/45">Admin access only. Your account must be listed in the admins collection.</p>
          </form>
        )}
      </div>
    </div>
  );
}
