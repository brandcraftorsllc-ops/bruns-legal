import { Navigate, Route, Routes } from 'react-router-dom';
import SiteLayout from './layouts/SiteLayout';
import Home from './pages/Home';
import About from './pages/About';
import PageTemplate from './pages/PageTemplate';
import ComingSoonPage from './pages/ComingSoonPage';
import NotFound from './pages/NotFound';
import { contentPages, placeholderPages, redirects } from './data/pages';

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        {contentPages.map((page) => (
          <Route key={page.path} path={page.path} element={<PageTemplate page={page} />} />
        ))}
        {placeholderPages.map((page) => (
          <Route key={page.path} path={page.path} element={<ComingSoonPage page={page} />} />
        ))}
        {redirects.map((r) => (
          <Route key={r.from} path={r.from} element={<Navigate to={r.to} replace />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
