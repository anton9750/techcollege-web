import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

declare const process: { env: Record<string, string | undefined> };

// GITHUB_PAGES_BASE is set by .github/workflows/deploy.yml to "/<repo-name>/"
// so built asset paths resolve correctly on a GitHub Pages project site.
const base = process.env.GITHUB_PAGES_BASE ?? '/';

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 5173,
  },
});
