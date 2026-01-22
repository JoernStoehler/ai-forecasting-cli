import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/src/engine/test/**', // Exclude engine unit tests copied from webapp
    ],
    include: ['tests/**/*.test.ts'],
  },
});
