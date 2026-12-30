import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { buildStructuredDataGraph } from './seo/structuredData';

export function render() {
  const html = renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  const jsonLd = JSON.stringify(buildStructuredDataGraph());
  return { html, jsonLd };
}
