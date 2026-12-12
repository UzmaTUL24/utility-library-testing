import { defineConfig } from 'vitest/config';

// Configure unit testing and code coverage.
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',

      // Measure coverage across the entire utility library.
      include: ['src/**/*.js'],

      // Generate terminal, HTML and Coveralls-compatible reports.
      reporter: ['text', 'html', 'lcov'],

      // Store generated reports in the coverage folder.
      reportsDirectory: './coverage',
    },
  },
});