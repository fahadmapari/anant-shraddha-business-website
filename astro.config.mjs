import { defineConfig } from 'astro/config';

// Set `site` to the live domain before launch (used for canonical and share links).
export default defineConfig({
  // site: 'https://www.example.com',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  vite: {
    // The 3D viewer is loaded on demand; pre-bundling it keeps `npm run dev` reliable.
    optimizeDeps: { include: ['@google/model-viewer'] },
  },
});
