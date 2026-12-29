import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  server: { allowedHosts: ['.us5.manus.computer'] },
  preview: { allowedHosts: ['.us5.manus.computer'] },
  build: {
    chunkSizeWarningLimit: 4000,
    rollupOptions: {
      input: { index: resolve(process.cwd(), 'index.html'), legacy: resolve(process.cwd(), 'legacy.html') },
    },
  },
});
