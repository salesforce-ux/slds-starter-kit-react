import { vi } from 'vitest';
import '@testing-library/jest-dom';

// DSR's continuous menu positioning is slow in jsdom. Run the initial
// positioning update and skip the repeated layout observers.
vi.mock('@floating-ui/dom', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>;
  return {
    ...actual,
    autoUpdate: (_reference: unknown, _floating: unknown, update: () => void) => {
      update();
      return () => {};
    },
  };
});
