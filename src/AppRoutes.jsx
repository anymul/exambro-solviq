import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { loaders, ready, PAGE_ROUTES, REDIRECTS } from './routes.js';

// Every page is its own chunk, so a visitor downloads only the page they open.
//
// Prerender (entry-server.jsx) and the first browser render need the page synchronously, so both fill
// `ready` before rendering: the server with registerPages, the browser with preloadRoute (main.jsx).
// Later client-side navigations load the chunk through React.lazy. Server and client both render inside
// the same <Suspense> boundary, so the markup matches.
const lazyPages = {};

function page(name, props) {
  lazyPages[name] ||= lazy(loaders[name]);
  const Lazy = lazyPages[name];
  const Ready = ready[name];
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      {Ready ? <Ready {...props} /> : <Lazy {...props} />}
    </Suspense>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      {PAGE_ROUTES.map(([path, name, props]) => (
        <Route key={path} path={path} element={page(name, props)} />
      ))}
      {REDIRECTS.map(([from, to]) => (
        <Route key={from} path={from} element={<Navigate to={to} replace />} />
      ))}
      <Route path="*" element={page('NotFound')} />
    </Routes>
  );
}
