import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react-swc';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
    }),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, 'src/components/shared'),
    },
  },
  build: {
    rollupOptions: {
      external: ['canvas'],
    },
  },
  optimizeDeps: {
    exclude: ['canvas'],
  },
  server: {
    host: true,
    port: 3001,
  },
});
