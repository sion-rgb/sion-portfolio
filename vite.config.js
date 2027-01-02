import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';
import { portfolioMarkup } from './src/portfolio-content.js';
import { pages, pageAnchors } from './src/routes.js';

const base = '/sion-portfolio/';

export default defineConfig({
  base,
  plugins: [{
    name: 'portfolio-content',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const page = html.match(/data-page="(\w+)"/)?.[1] ?? 'home';
        const values = portfolioMarkup(base,page);
        if (page !== 'home') {
          const destination = base + pageAnchors[page];
          return '<!doctype html><html lang="zh-Hant-HK"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://sion-rgb.github.io/sion-portfolio/"><title>Sion Ng｜作品集</title></head><body data-page="' + page + '"><p>作品集已整合至單頁。<a href="' + destination + '">繼續瀏覽作品集</a></p><script type="module" src="/src/pages.js"></script></body></html>';
        }
        return html.replace(/<!-- portfolio:(\w+) -->/g, (_, key) => {
          if (typeof values[key] !== 'string') throw new Error('Unknown portfolio content: ' + key);
          // Vite prefixes public image and SVG URLs during its HTML pass.
          // Keep ordinary anchors (including CV downloads) on the configured base.
          return values[key].replaceAll(base + 'assets/', '/assets/');
        });
      }
    }
  }],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 600,
    rolldownOptions: {
      input: Object.fromEntries(Object.entries(pages).map(([name,path]) => [
        name,fileURLToPath(new URL('./' + path + 'index.html',import.meta.url))
      ]))
    }
  }
});
