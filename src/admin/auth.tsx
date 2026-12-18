import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { auth, db, firebaseEnabled } from '@/lib/firebase';

interface AuthState {
  ready: boolean;
  user: { email: string | null; uid: string } | null;
  isAdmin: boolean;
  demo: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  enterDemo: () => void;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);
const DEMO_KEY = 'velvo:demoAdmin';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<AuthState['user']>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [demo, setDemo] = useState(false);

  useEffect(() => {
    if (!firebaseEnabled || !auth) {
      // Demo mode: restore a demo session if present.
      const d = sessionStorage.getItem(DEMO_KEY) === '1';
      setDemo(true);
      setUser(d ? { email: 'demo@velvo.local', uid: 'demo' } : null);
      setIsAdmin(d);
      setReady(true);
      return;
    }
    let active = true;
    import('firebase/auth').then(({ onAuthStateChanged }) => {
      onAuthStateChanged(auth!, async (u) => {
        if (!active) return;
        if (u) {
          setUser({ email: u.email, uid: u.uid });
          // Admin = a doc exists in /admins/{uid}
          try {
            const { doc, getDoc } = await import('firebase/firestore');
            const snap = await getDoc(doc(db!, 'admins', u.uid));
            setIsAdmin(snap.exists());
            if (!snap.exists()) {
              // eslint-disable-next-line no-console
              console.warn(`[VELVO] Signed in as ${u.email} (uid: ${u.uid}), but no admins/${u.uid} document exists. Create a Firestore document in the "admins" collection with this exact ID.`);
            }
          } catch (err) {
            // eslint-disable-next-line no-console
            console.error('[VELVO] Could not read admins doc — check Firestore is created and rules are deployed.', err);
            setIsAdmin(false);
          }
        } else {
          setUser(null);
          setIsAdmin(false);
        }
        setReady(true);
      });
    });
    return () => {
      active = false;
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!firebaseEnabled || !auth) throw new Error('demo');
    const { signInWithEmailAndPassword } = await import('firebase/auth');
    await signInWithEmailAndPassword(auth, email, password);
  };

  const enterDemo = () => {
    sessionStorage.setItem(DEMO_KEY, '1');
    setUser({ email: 'demo@velvo.local', uid: 'demo' });
    setIsAdmin(true);
  };

  const signOut = async () => {
    if (firebaseEnabled && auth) {
      const { signOut: so } = await import('firebase/auth');
      await so(auth);
    }
    sessionStorage.removeItem(DEMO_KEY);
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <Ctx.Provider value={{ ready, user, isAdmin, demo, signIn, enterDemo, signOut }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth(): AuthState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth must be used within AuthProvider');
  return v;
}
