import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/my-devops-portfolio/',
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [react()],
  build: {
    // three.js is big by nature; split it so the page shell and text never wait on it, and each part caches separately
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // tiny shared helpers must live with React, or the page would import the 3D chunk just to get them
          if (id.includes('commonjsHelpers') || id.includes('preload-helper')) return 'react';
          if (!id.includes('node_modules')) return;
          if (/[\\/]three[\\/]/.test(id)) return 'three';
          if (id.includes('@react-three') || id.includes('three-stdlib') || id.includes('troika') || id.includes('maath')) return 'r3f';
          if (/[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react';
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    }
  }
});
