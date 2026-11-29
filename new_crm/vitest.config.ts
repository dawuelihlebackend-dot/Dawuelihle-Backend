import { defineConfig } from 'vitest/config';
import path from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'happy-dom',
    include: ['tests/**/*.test.{js,ts}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      reportsDirectory: 'coverage',
      exclude: [
        'node_modules/**',
        'tests/**',
        '**/*.d.ts',
        'electron/**',
        'vendor/**',
        'build.js',
        'vite.config.ts'
      ],
      thresholds: {
        statements: 50,
        branches: 40,
        functions: 40,
        lines: 50
      }
    },
    setupFiles: ['./tests/setup.ts'],
    testTimeout: 10000,
    hookTimeout: 10000,
    deps: {
      inline: ['firebase-functions-test']
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'js'),
      '@utils': path.resolve(__dirname, 'js/utils.js'),
      '@api': path.resolve(__dirname, 'js/api.js'),
      '@auth': path.resolve(__dirname, 'js/auth.js'),
      '@onboarding': path.resolve(__dirname, 'js/onboarding.js')
    }
  }
});