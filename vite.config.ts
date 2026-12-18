import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {ARTICLE_MAP} from './src/data/articles.ts';
import {
  DEFAULT_SITE_URL,
  RouteSeoData,
  escapeHtml,
  getAllIndexableRouteSeo,
  getNotFoundRouteSeo,
} from './src/data/seoMeta.ts';

function resolveSiteUrl(): string {
  const raw = process.env.VITE_SITE_URL || DEFAULT_SITE_URL;
  return raw.trim().replace(/\/+$/, '');
}

function buildRobotsTxt(siteUrl: string): string {
  const lines = ['User-agent: *', 'Allow: /'];
  if (siteUrl) {
    lines.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
  }
  return `${lines.join('\n')}\n`;
}

function buildSitemapXml(siteUrl: string, routes: RouteSeoData[]): string {
  const base = siteUrl || 'https://localhost';
  const urls = routes
    .filter((r) => r.canonicalPath !== null)
    .map((r) => {
      const loc = escapeHtml(`${base}${r.canonicalPath}`);
      return `  <url>\n    <loc>${loc}</loc>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function applySeoToHtml(
  templateHtml: string,
  route: RouteSeoData,
  siteUrl: string
): string {
  const titleEsc = escapeHtml(route.title);
  const descEsc = escapeHtml(route.description);
  const robotsEsc = escapeHtml(route.robots);
  const ogTypeEsc = escapeHtml(route.ogType);
  const absImage = siteUrl ? `${siteUrl}${route.imagePath}` : route.imagePath;
  const absImageEsc = escapeHtml(absImage);
  const canonicalUrl =
    route.canonicalPath && siteUrl ? `${siteUrl}${route.canonicalPath}` : null;

  let html = templateHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${descEsc}" />`
    )
    .replace(
      /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
      `<meta name="robots" content="${robotsEsc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${titleEsc}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${descEsc}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${ogTypeEsc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${absImageEsc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${titleEsc}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${descEsc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${absImageEsc}" />`
    );

  const headAdditions: string[] = [];
  if (canonicalUrl) {
    const canEsc = escapeHtml(canonicalUrl);
    headAdditions.push(`    <link rel="canonical" href="${canEsc}" />`);
    headAdditions.push(`    <meta property="og:url" content="${canEsc}" />`);
  }
  if (route.jsonLd.length > 0) {
    const payload = JSON.stringify(
      route.jsonLd.length === 1 ? route.jsonLd[0] : route.jsonLd
    ).replace(/<\/script/gi, '<\\/script');
    headAdditions.push(
      `    <script id="seo-json-ld" type="application/ld+json">${payload}</script>`
    );
  }

  if (headAdditions.length > 0) {
    html = html.replace('</head>', `${headAdditions.join('\n')}\n  </head>`);
  }

  if (route.initialHtml) {
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${route.initialHtml}</div>`
    );
  }

  return html;
}

function isKnownHtmlRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (
    normalized === '/' ||
    normalized === '/index.html' ||
    normalized === '/products' ||
    normalized === '/products.html' ||
    normalized === '/principles' ||
    normalized === '/principles.html' ||
    normalized === '/sources' ||
    normalized === '/sources.html'
  ) {
    return true;
  }
  if (normalized.startsWith('/articles/')) {
    const slug = normalized.slice('/articles/'.length);
    return Boolean(ARTICLE_MAP[slug]);
  }
  if (normalized.endsWith('.html')) {
    const slug = normalized.slice(1, -5);
    return Boolean(ARTICLE_MAP[slug]);
  }
  return false;
}

function resolveRouteSeoForRequest(
  reqUrl: URL,
  siteUrl: string
): RouteSeoData | null {
  let pathname = reqUrl.pathname.replace(/\/+$/, '') || '/';
  if (pathname === '/index.html') pathname = '/';
  else if (pathname === '/products.html') pathname = '/products';
  else if (pathname === '/principles.html') pathname = '/principles';
  else if (pathname === '/sources.html') pathname = '/sources';
  else if (pathname.endsWith('.html') && !pathname.startsWith('/articles/')) {
    const slug = pathname.slice(1, -5);
    if (ARTICLE_MAP[slug]) pathname = `/articles/${slug}`;
  }

  const allRoutes = getAllIndexableRouteSeo(siteUrl);
  const matched = allRoutes.find((r) => r.path === pathname);
  if (!matched) return null;

  if (pathname === '/products' && (reqUrl.searchParams.get('q') || '').trim()) {
    return {
      ...matched,
      robots: 'noindex, follow',
    };
  }

  return matched;
}

export default defineConfig(() => {
  const siteUrl = resolveSiteUrl();

  return {
    define: {
      'import.meta.env.VITE_RESOLVED_SITE_URL': JSON.stringify(siteUrl),
    },
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'seo-dev-and-static-build',
        configureServer(server) {
          server.middlewares.use(async (req, res, next) => {
            if (!req.url || req.method !== 'GET') {
              return next();
            }

            const reqUrl = new URL(req.url, 'http://localhost:3000');
            const pathname = reqUrl.pathname;

            if (pathname === '/robots.txt') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
              res.end(buildRobotsTxt(siteUrl));
              return;
            }

            if (pathname === '/sitemap.xml') {
              const routes = getAllIndexableRouteSeo(siteUrl);
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              res.end(buildSitemapXml(siteUrl, routes));
              return;
            }

            const accept = req.headers.accept || '';
            const isInternal =
              pathname.startsWith('/@') ||
              pathname.startsWith('/src/') ||
              pathname.startsWith('/node_modules/') ||
              pathname.startsWith('/assets/') ||
              pathname.startsWith('/images/') ||
              pathname === '/favicon.svg';

            if (!isInternal && accept.includes('text/html')) {
              const baseTemplate = fs.readFileSync(
                path.resolve(__dirname, 'index.html'),
                'utf-8'
              );
              if (!isKnownHtmlRoute(pathname)) {
                const notFoundRoute = getNotFoundRouteSeo();
                const html404 = applySeoToHtml(baseTemplate, notFoundRoute, siteUrl);
                const transformed = await server.transformIndexHtml(req.url, html404);
                res.statusCode = 404;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(transformed);
                return;
              }
              const routeSeo = resolveRouteSeoForRequest(reqUrl, siteUrl);
              if (routeSeo) {
                const routeHtml = applySeoToHtml(baseTemplate, routeSeo, siteUrl);
                const transformed = await server.transformIndexHtml(req.url, routeHtml);
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.end(transformed);
                return;
              }
            }

            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndexPath = path.resolve(distDir, 'index.html');
          if (!fs.existsSync(distIndexPath)) {
            return;
          }

          const builtTemplate = fs.readFileSync(distIndexPath, 'utf-8');
          const routes = getAllIndexableRouteSeo(siteUrl);

          for (const route of routes) {
            const html = applySeoToHtml(builtTemplate, route, siteUrl);
            if (route.path === '/') {
              fs.writeFileSync(distIndexPath, html, 'utf-8');
            } else {
              const relDir = route.path.replace(/^\/+/, '');
              const targetDir = path.resolve(distDir, relDir);
              fs.mkdirSync(targetDir, {recursive: true});
              fs.writeFileSync(path.resolve(targetDir, 'index.html'), html, 'utf-8');
            }
          }

          const notFoundRoute = getNotFoundRouteSeo();
          const html404 = applySeoToHtml(builtTemplate, notFoundRoute, siteUrl);
          fs.writeFileSync(path.resolve(distDir, '404.html'), html404, 'utf-8');

          fs.writeFileSync(
            path.resolve(distDir, 'robots.txt'),
            buildRobotsTxt(siteUrl),
            'utf-8'
          );
          fs.writeFileSync(
            path.resolve(distDir, 'sitemap.xml'),
            buildSitemapXml(siteUrl, routes),
            'utf-8'
          );
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
