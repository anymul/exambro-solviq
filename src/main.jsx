import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import AppRoutes from './AppRoutes.jsx'
import ScrollToTop from './componenets/ScrollToTop.js'
import { loadArticle } from './data/articles'
import './index.css'
import 'katex/dist/katex.min.css'

const rootElement = document.getElementById('root');

const app = (
  <HelmetProvider>
    <React.StrictMode>
      <BrowserRouter>
        <ScrollToTop />
        <AppRoutes />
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

// An article page needs its body in memory before the first render, or hydration would not match
// the prerendered HTML. Other pages start straight away.
const articleMatch = window.location.pathname.match(/^\/(?:study-material|blogs)\/([^/]+)\/?$/);
if (articleMatch) {
  loadArticle(decodeURIComponent(articleMatch[1])).catch(() => null).then(start);
} else {
  start();
}
