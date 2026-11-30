// Prerenderiza las páginas del sitio después de `vite build`.
// Genera HTML completo (con <h1>, textos, canonical, etc.) para que los buscadores
// que no ejecutan JavaScript (ej. Bing) vean el contenido.
// Uso: node tools/prerender.mjs <carpeta-dist>   (requiere playwright instalado)
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const dist = path.resolve(process.argv[2] || 'dist');
const routes = [
  ['/', 'index.html'],
  ['/contact', 'contact.html'],
  ['/privacy-policy', 'privacy-policy.html'],
  ['/terms-of-service', 'terms-of-service.html'],
  ['/servicios/brand-strategy', 'servicios/brand-strategy.html'],
  ['/servicios/digital-marketing', 'servicios/digital-marketing.html'],
  ['/servicios/content-production', 'servicios/content-production.html'],
  ['/servicios/paid-media', 'servicios/paid-media.html'],
  ['/servicios/influencer-ugc', 'servicios/influencer-ugc.html'],
  ['/servicios/brand-experiences', 'servicios/brand-experiences.html'],
  ['/servicios/web-ecommerce', 'servicios/web-ecommerce.html'],
  ['/pagina-inexistente-404', '404.html'],
];

const shell = await fs.readFile(path.join(dist, 'index.html'), 'utf8');
const types = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.woff2': 'font/woff2',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.json': 'application/json' };

// Servidor estático mínimo: archivos de dist, y el index.html original para cualquier ruta
const server = http.createServer(async (req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(dist, url);
  try {
    if (url !== '/' && file.startsWith(dist) && (await fs.stat(file)).isFile()) {
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
      return res.end(await fs.readFile(file));
    }
  } catch {}
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(shell);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
const out = [];
try {
  for (const [route, fileName] of routes) {
    const page = await browser.newPage();
    // No hace falta descargar imágenes externas para generar el HTML
    // Tampoco se carga nada externo (ej. Google Tag Manager): así el HTML generado no incluye
    // scripts que inyecta GTM y no se registran visitas falsas durante el build.
    await page.route('**/*', r => {
      const req = r.request();
      if (['image', 'media'].includes(req.resourceType()) || !req.url().startsWith(base)) return r.abort();
      return r.continue();
    });
    // Guarda el HTML del primer render de React (antes de que arranquen las animaciones),
    // así el HTML estático coincide con lo que React dibuja al cargar y no hay parpadeo.
    await page.addInitScript(() => {
      new MutationObserver((_, obs) => {
        const root = document.getElementById('root');
        if (root && root.children.length && !window.__firstRender) {
          window.__firstRender = root.innerHTML;
          obs.disconnect();
        }
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto(base + route, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__firstRender && document.querySelector('[data-react-helmet]'));
    const html = await page.evaluate(() => {
      document.getElementById('root').innerHTML = window.__firstRender;
      document.querySelectorAll('script[src*="googletagmanager.com"]').forEach((s) => s.remove());
      // Evita meta tags duplicadas: si la página define una con Helmet, se borra la genérica de index.html
      document.querySelectorAll('meta[data-react-helmet]').forEach((m) => {
        const attr = m.hasAttribute('property') ? 'property' : 'name';
        const key = m.getAttribute(attr);
        if (!key) return;
        document.querySelectorAll(`meta[${attr}="${key}"]:not([data-react-helmet])`).forEach((d) => d.remove());
      });
      // Vista previa al compartir (WhatsApp, Facebook, LinkedIn): cada página usa su URL, título y descripción
      const setMeta = (attr, key, value) => {
        if (!value) return;
        let m = document.querySelector(`meta[${attr}="${key}"]`);
        if (!m) { m = document.createElement('meta'); m.setAttribute(attr, key); document.head.appendChild(m); }
        m.setAttribute('content', value);
      };
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
      const isHome = canonical === 'https://limenagencia.com/';
      if (canonical && !isHome) {
        const title = document.title;
        const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
        setMeta('property', 'og:url', canonical);
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
        setMeta('name', 'twitter:title', title);
        setMeta('name', 'twitter:description', description);
      }
      return '<!doctype html>\n' + document.documentElement.outerHTML;
    });
    if (!/<h1[\s>]/.test(html)) throw new Error(`La ruta ${route} quedó sin <h1>`);
    out.push([fileName, html]);
    console.log(`✓ ${route} -> ${fileName}`);
    await page.close();
  }
} finally {
  await browser.close();
  server.close();
}
for (const [fileName, html] of out) {
  await fs.mkdir(path.dirname(path.join(dist, fileName)), { recursive: true });
  await fs.writeFile(path.join(dist, fileName), html);
}
