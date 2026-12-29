import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

function offlineServiceWorkerPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'offline-service-worker',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const swPath = resolve(outDir, 'sw.js');
      if (!existsSync(swPath)) return;

      const precacheUrls: string[] = [];
      for (const staticFile of ['app.html', 'favicon.svg', 'manifest.webmanifest']) {
        if (existsSync(resolve(outDir, staticFile))) {
          precacheUrls.push(`./${staticFile}`);
        }
      }

      const imagesDir = resolve(outDir, 'images');
      if (existsSync(imagesDir)) {
        // Recursive so subdirectories are precached as files, not as a bare
        // directory entry. images/diseases/ is excluded on purpose: those
        // medical images are opt-in, so they must not download before the
        // user chooses to see them. The service worker runtime-caches each
        // one after its first reveal, so offline viewing still works then.
        const walk = (dir: string, prefix: string) => {
          for (const entry of readdirSync(dir, { withFileTypes: true }).sort(
            (a, b) => a.name.localeCompare(b.name),
          )) {
            if (entry.isDirectory()) {
              if (prefix === '' && entry.name === 'diseases') continue;
              walk(resolve(dir, entry.name), `${prefix}${entry.name}/`);
            } else {
              precacheUrls.push(`./images/${prefix}${entry.name}`);
            }
          }
        };
        walk(imagesDir, '');
      }

      const assetsDir = resolve(outDir, 'assets');
      if (existsSync(assetsDir)) {
        const assetFiles = readdirSync(assetsDir)
          .filter((name) => /\.(?:js|css|svg|png|woff2?)$/i.test(name))
          .sort();
        for (const name of assetFiles) {
          precacheUrls.push(`./assets/${name}`);
        }
      }

      const swTemplate = readFileSync(swPath, 'utf8');
      const hash = createHash('sha256')
        .update(swTemplate)
        .update(JSON.stringify(precacheUrls))
        .update(existsSync(resolve(outDir, 'app.html')) ? readFileSync(resolve(outDir, 'app.html')) : '')
        .digest('hex')
        .slice(0, 12);

      const swOutput = swTemplate
        .replaceAll('__CACHE_VERSION__', hash)
        .replaceAll('__PRECACHE_URLS__', JSON.stringify(precacheUrls, null, 2));

      writeFileSync(swPath, swOutput, 'utf8');
    },
  };
}

// index.html is the static GitHub Pages guide and must stay untouched, so the
// React app is built from its own entry (app.html) and served as index.html on
// hosts that build it (e.g. Vercel via `npm run build:app`).
export default defineConfig({
  base: './',
  plugins: [react(), offlineServiceWorkerPlugin()],
  build: {
    rollupOptions: {
      input: resolve(__dirname, 'app.html'),
    },
  },
});
