import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.spec.js'],
    setupFiles: ['./tests/setup.js'],
    clearMocks: true,
    coverage: {
      enabled: true,
      provider: 'v8',
      reportsDirectory: 'coverage',
      include: ['src/**/*.js'],
    },
  },
});
