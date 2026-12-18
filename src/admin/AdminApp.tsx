import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { AuthProvider, useAuth } from './auth';
import AdminLayout from './AdminLayout';
import Dashboard from './Dashboard';
import Enquiries from './Enquiries';
import Login from './Login';
import CollectionManager from './CollectionManager';
import { byName } from './schemas';

function CollectionRoute() {
  const { collection } = useParams();
  const config = collection ? byName(collection) : undefined;
  if (!config) return <Navigate to="/admin" replace />;
  return <CollectionManager config={config} />;
}

function Gate() {
  const { ready, isAdmin } = useAuth();
  if (!ready) {
    return <div className="grain flex min-h-screen items-center justify-center bg-ivory text-walnut/50">Loading…</div>;
  }
  if (!isAdmin) return <Login />;

  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="enquiries" element={<Enquiries />} />
        <Route path=":collection" element={<CollectionRoute />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}

export default function AdminApp() {
  return (
    <AuthProvider>
      <Helmet>
        <title>VELVO — Admin</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Gate />
    </AuthProvider>
  );
}
