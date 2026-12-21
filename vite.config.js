import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  base: '/travel/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      input: {
        inicio: path.resolve(__dirname, 'index.html'),
        chile: path.resolve(__dirname, 'chile/index.html'),
        europa: path.resolve(__dirname, 'europa/index.html'),
      },
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          store: ['zustand'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
})
