import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { viteStaticCopy } from 'vite-plugin-static-copy';

declare const process: { env: Record<string, string | undefined> };
const PAGES_BASE = process.env.DEPLOY_BASE || './';

export default defineConfig(({ mode }) => ({
  base: mode === 'gh-pages' ? PAGES_BASE : '/',
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        {
          // Static copy v4 preserves the source path. Keep it aligned with IconSettings in main.tsx.
          src: 'node_modules/@salesforce-ux/design-system/assets/icons',
          dest: 'assets',
        },
      ],
    }),
  ],
  server: { port: 3000 },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.ts',
    include: ['src/**/*.test.{ts,tsx}'],
    // DSR’s Floating UI menu positioning is slow in jsdom. Restore the default timeout when the workaround in tests/setup.ts is removed.
    testTimeout: 60000,
  },
}));
