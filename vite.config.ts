import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],

  resolve: {
    tsconfigPaths: true,
  },

  test: {
    environment: 'node',

    include: ['src/**/*.test.{ts,tsx,js,jsx}'],

    coverage: {
      provider: 'v8',
      // json-summary generates coverage-summary.json which the Jenkins
      // verify-project.sh script expects. text/html are for local dev.
      reporter: ['text', 'html', 'json-summary'],

      include: ['src/utils/**/*.{ts,tsx,js,jsx}'],

      exclude: ['src/**/*.test.{ts,tsx,js,jsx}', 'src/**/*.(d|spec)?.{ts,tsx}'],

      thresholds: {
        lines: 70,
        functions: 70,
        branches: 70,
        statements: 70,
      },
    },
  },
});
