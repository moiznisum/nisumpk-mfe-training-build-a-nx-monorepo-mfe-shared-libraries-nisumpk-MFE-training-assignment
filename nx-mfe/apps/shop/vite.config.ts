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
      name: 'shop',
      filename: 'remoteEntry.js',

      exposes: {
        './ProductList': path.resolve(
          __dirname,
          'src/app/ProductList.tsx'
        ),
      },

      shared: ['react', 'react-dom'],
    }),
  ],

  resolve: {
    alias: {
      '@nx-mfe/types': path.resolve(
        __dirname,
        '../../libs/types/src/index.ts'
      ),
      '@nx-mfe/ui': path.resolve(
        __dirname,
        '../../libs/ui/src/index.ts'
      ),
    },
  },

  server: {
    port: 3001,
    host: 'localhost',
  },

  preview: {
    port: 3001,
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