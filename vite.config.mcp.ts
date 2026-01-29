/**
 * MCP Apps用 Vite設定
 *
 * UIを単一HTMLファイルにバンドルしてMCPサーバーから配信できるようにする
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import { viteSingleFile } from 'vite-plugin-singlefile';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      jsxImportSource: '@emotion/react',
    }),
    viteSingleFile(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, 'src/components/shared'),
    },
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: process.env.INPUT || 'mcp-app.html',
      external: ['canvas'],
    },
    // 単一ファイルにインライン化
    assetsInlineLimit: 100000000,
    cssCodeSplit: false,
  },
  optimizeDeps: {
    exclude: ['canvas'],
  },
});
