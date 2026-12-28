import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Defaults to "/" for custom domain hosting (https://dpkwedsmhn18-02-27.online).
 * To build for the GitHub Pages subpath instead, pass VITE_BASE_PATH="/dpkmhn2027/".
 */
const base = process.env.VITE_BASE_PATH || '/';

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
