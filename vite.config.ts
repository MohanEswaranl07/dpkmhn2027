import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Defaults to "/dpkmhn2027/" for GitHub Pages project URL hosting
 * (https://mohaneswaranl07.github.io/dpkmhn2027/).
 *
 * When the custom domain dpkmhn2027.in is active, set VITE_BASE_PATH="/"
 * in GitHub Actions (Settings -> Secrets and variables -> Actions -> Variables)
 * or pass VITE_BASE_PATH=/ locally to build for root-domain hosting.
 */
const base = process.env.VITE_BASE_PATH || '/dpkmhn2027/';

export default defineConfig({
  plugins: [react()],
  base,
  preview: {
    port: 5173,
    strictPort: true,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
});
