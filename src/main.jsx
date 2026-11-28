import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import AppRoutes from './AppRoutes.jsx'
import { preloadRoute } from './routes.js'
import ScrollToTop from './componenets/ScrollToTop.js'
import ConsentBanner from './componenets/ConsentBanner.jsx'
import { loadArticle } from './data/articles'
import './index.css'

const rootElement = document.getElementById('root');

const app = (
  <HelmetProvider>
    <React.StrictMode>
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
        <ConsentBanner />
      </BrowserRouter>
    </React.StrictMode>
  </HelmetProvider>
);

function start() {
  if (rootElement.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
}

// The first render must match the prerendered HTML, so load what this page needs first: its code chunk and,
// for an article, its body. Later navigations load these on demand.
const articleMatch = window.location.pathname.match(/^\/(?:study-material|blogs)\/([^/]+)\/?$/);
Promise.all([
  preloadRoute(window.location.pathname),
  articleMatch ? loadArticle(decodeURIComponent(articleMatch[1])) : null,
]).catch(() => null).then(start);
