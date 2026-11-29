import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'new_crm/js'),
      '@/tests': resolve(__dirname, 'tests'),
      '@/utils': resolve(__dirname, 'new_crm/js/utils.js'),
      '@/api': resolve(__dirname, 'new_crm/js/api.js'),
      '@/auth': resolve(__dirname, 'new_crm/js/auth.js'),
      '@/config': resolve(__dirname, 'new_crm/js/config.js')
    }
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          'vue-vendor': ['@phosphor-icons/core'],
          'firebase': ['firebase-app-compat', 'firebase-auth-compat', 'firebase-firestore-compat'],
          'vendor': ['@phosphor-icons/react', '@phosphor-icons/web']
        },
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'style.css') {
            return 'style.css';
          }
          return 'assets/[name]-[hash][extname]';
        }
      }
    },
    chunkSizeWarningLimit: 1000
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    },
    watch: {
      usePolling: true,
      interval: 1000
    }
  }
});