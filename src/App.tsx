import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { ContentProvider } from '@/content/ContentContext';
import Home from '@/pages/Home';
import Placeholder from '@/pages/Placeholder';

// Heavier routes (and anything that pulls in Firebase/Cloudinary upload) are
// code-split so the initial load stays lean for Lighthouse.
const Collections = lazy(() => import('@/pages/Collections'));
const ProductDetail = lazy(() => import('@/pages/ProductDetail'));
const Customize = lazy(() => import('@/pages/Customize'));
const Portfolio = lazy(() => import('@/pages/Portfolio'));
const Contact = lazy(() => import('@/pages/Contact'));
const About = lazy(() => import('@/pages/About'));
const Catalogue = lazy(() => import('@/pages/Catalogue'));
const AdminApp = lazy(() => import('@/admin/AdminApp'));

/** The public site, with its full animated chrome. */
function SiteRoutes() {
  return (
    <ContentProvider>
    <Layout>
      <Suspense fallback={<div className="min-h-[70vh]" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/collections/:category/:slug" element={<ProductDetail />} />
          <Route path="/customize" element={<Customize />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/catalogue" element={<Catalogue />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Placeholder title="Page not found" note="The page you're looking for doesn't exist yet." />} />
        </Routes>
      </Suspense>
    </Layout>
    </ContentProvider>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Admin runs outside the public chrome (no preloader, navbar, cursor). */}
      <Route
        path="/admin/*"
        element={
          <Suspense fallback={<div className="min-h-screen bg-ivory" />}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route path="/*" element={<SiteRoutes />} />
    </Routes>
  );
}
