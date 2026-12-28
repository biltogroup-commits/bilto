import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { execFileSync } from 'node:child_process';

// Echte lastmod voor de sitemap: datum van de laatste commit die de inhoud
// van die pagina raakte (niet de builddatum). Zonder git-geschiedenis
// (bv. een ondiepe clone) blijft lastmod gewoon weg.
function lastCommitDate(paths) {
  try {
    const date = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...paths], { encoding: 'utf8' }).trim();
    return date || undefined;
  } catch {
    return undefined;
  }
}

function contentSources(pathname) {
  if (pathname === '/') {
    return ['src/pages/index.astro', 'src/data', 'src/components/sections', 'src/content/services'];
  }
  if (pathname === '/advies') return ['src/content/artikels', 'src/pages/advies/index.astro'];
  const artikel = pathname.match(/^\/advies\/([^/]+)$/);
  if (artikel) return [`src/content/artikels/${artikel[1]}.md`, 'src/pages/advies/[slug].astro'];
  const project = pathname.match(/^\/realisaties\/([^/]+)$/);
  if (project) return [`src/content/projecten/${project[1]}.md`, 'src/pages/realisaties/[slug].astro'];
  const dienst = pathname.match(/^\/([^/]+)$/);
  if (dienst) return [`src/content/services/${dienst[1]}.md`, 'src/pages/[slug].astro'];
  return [];
}

export default defineConfig({
  site: 'https://www.bilto-group.be',
  output: 'static',
  // Eén vorm per URL: /dakwerken (zonder slash); /dakwerken/ krijgt een 308.
  trailingSlash: 'never',
  // Oude URL van de privacypagina (stond in de footer tot 2026-10-28).
  redirects: {
    '/privacybeleid': '/privacy',
  },
  adapter: vercel(),
  integrations: [
    sitemap({
      // Enkel inhoudspagina's in de sitemap: geen bedankpagina, geen oude
      // privacy-URL (redirect) en geen juridische pagina.
      filter: (page) =>
        !['/offerte-bedankt', '/privacybeleid', '/privacy', '/404'].includes(new URL(page).pathname.replace(/\/$/, '')),
      serialize: (item) => {
        const sources = contentSources(new URL(item.url).pathname);
        const lastmod = sources.length ? lastCommitDate(sources) : undefined;
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
