import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { buildStructuredDataGraph } from './seo/structuredData';
import './index.css';

// In dev mode (before SSG prerender), inject JSON-LD dynamically if absent
if (!document.getElementById('sangao-jsonld')) {
  const script = document.createElement('script');
  script.id = 'sangao-jsonld';
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(buildStructuredDataGraph());
  document.head.appendChild(script);
}

const container = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if (container.hasChildNodes() && container.innerHTML.trim() !== '<!--app-html-->') {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
