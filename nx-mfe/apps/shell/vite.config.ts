import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import federation from '@originjs/vite-plugin-federation';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  root: path.resolve(__dirname),

  plugins: [
    react(),

    federation({
      name: 'shell',

      remotes: {
        shop: 'http://localhost:3001/assets/remoteEntry.js',
      },

      shared: ['react', 'react-dom'],
    }),
  ],

  server: {
    port: 3000,
    host: 'localhost',
  },

  preview: {
    port: 3000,
    host: 'localhost',
  },

  build: {
    target: 'esnext',
    modulePreload: false,
    cssCodeSplit: true,
  },

  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.ts',
  },
});
