import { defineConfig } from 'astro/config';

// Sito statico: ogni pagina del PDF diventa un file HTML reale (accesso diretto e refresh funzionano).
// `site` è il dominio di produzione previsto: serve per canonical, sitemap e Open Graph.
export default defineConfig({
  site: 'https://www.oneteam.it',
  trailingSlash: 'never',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
  vite: {
    server: {
      fs: { allow: ['.'] },
      // anteprima da GitHub Codespaces (lavoro da qualsiasi computer)
      allowedHosts: ['.app.github.dev', '.trycloudflare.com'],
      // non sorvegliare cartelle di lavoro pesanti (screenshot, build, ricerca): avvio rapido del server di sviluppo
      watch: { ignored: ['**/dist/**', '**/dist-prod/**', '**/research/**', '**/reports/**', '**/tools/**', '**/prototypes/**', '**/materials/**', '**/docs/**', '**/tests/**', '**/public/assets/**'] },
    },
  },
});
