import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js');
const indexHtmlPath = path.join(distDir, 'index.html');

async function prerender() {
  const { render } = await import(pathToFileURL(ssrEntry).href);
  const { html, jsonLd } = render();

  const template = await fs.readFile(indexHtmlPath, 'utf-8');
  const jsonLdScript = `<script id="sangao-jsonld" type="application/ld+json">${jsonLd}</script>`;

  const rendered = template
    .replace('<!--app-jsonld-->', jsonLdScript)
    .replace('<!--app-html-->', html);

  await fs.writeFile(indexHtmlPath, rendered, 'utf-8');
  await fs.rm(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });

  // Basic automated SEO sanity verification on the generated static HTML
  const checks = [
    ['H1 present in SSR HTML', rendered.includes('<h1')],
    ['JSON-LD @graph present', rendered.includes('"@graph"')],
    ['FAQPage schema present', rendered.includes('"FAQPage"')],
    ['Product schema present', rendered.includes('"Product"')],
    ['LocalBusiness schema present', rendered.includes('"LocalBusiness"')],
    ['Canonical link present', rendered.includes('rel="canonical"')],
    ['CNPJ present', rendered.includes('36.208.029/0001-00')],
  ];

  const failed = checks.filter(([, ok]) => !ok);
  if (failed.length > 0) {
    throw new Error(`SEO prerender checks failed: ${failed.map(([n]) => n).join(', ')}`);
  }

  console.log(
    `[prerender] Static HTML + JSON-LD generated (${(rendered.length / 1024).toFixed(1)} KB). All ${checks.length} SEO checks passed.`
  );
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
