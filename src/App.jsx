import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import PublicLayout from './components/layout/PublicLayout';
import RouteFallback from './components/RouteFallback';

const Home = lazy(() => import('./components/Home'));
const Products = lazy(() => import('./pages/Products'));
const ViewProduct = lazy(() => import('./components/ViewProduct'));
const Gallery = lazy(() => import('./pages/Gallery'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NoPage = lazy(() => import('./pages/NoPage'));
const AdminRoute = lazy(() => import('./admin/AdminRoute'));

const isLocalhost = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      {!isLocalhost && <Analytics />}
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="/planes" element={<Products />} />
          <Route path="/planes/:slug" element={<ViewProduct />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NoPage />} />
        </Route>
        <Route path="/admin/*" element={<AdminRoute />} />
      </Routes>
    </Suspense>
  );
}
