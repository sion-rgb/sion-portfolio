import { defineConfig } from 'vite';
import { portfolioMarkup } from './src/portfolio-content.js';

const base = '/sion-portfolio/';

export default defineConfig({
  base,
  plugins: [{
    name: 'portfolio-content',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const values = portfolioMarkup(base);
        return html.replace(/<!-- portfolio:(\w+) -->/g, (_, key) => {
          if (typeof values[key] !== 'string') throw new Error('Unknown portfolio content: ' + key);
          return values[key];
        });
      }
    }
  }],
  build: { target: 'es2022', chunkSizeWarningLimit: 600 }
});
