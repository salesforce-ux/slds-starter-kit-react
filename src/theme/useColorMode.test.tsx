import { act, renderHook } from '@testing-library/react';
import { vi } from 'vitest';
import { useColorMode } from './useColorMode';

beforeEach(() => {
  localStorage.clear();
  document.body.className = '';
});

afterEach(() => vi.unstubAllGlobals());

function stubMatchMedia(initialMatches: boolean) {
  let matches = initialMatches;
  const listeners = new Set<() => void>();
  const mql = {
    get matches() {
      return matches;
    },
    media: '(prefers-color-scheme: dark)',
    addEventListener: (_type: string, cb: () => void) => {
      listeners.add(cb);
    },
    removeEventListener: (_type: string, cb: () => void) => {
      listeners.delete(cb);
    },
  };
  vi.stubGlobal('matchMedia', () => mql);
  return {
    set(next: boolean) {
      matches = next;
      listeners.forEach((cb) => cb());
    },
    listenerCount: () => listeners.size,
  };
}

test('system mode follows the OS preference and syncs on change', () => {
  const mm = stubMatchMedia(true);
  const { result, unmount } = renderHook(() => useColorMode());
  act(() => result.current.setColorMode('system'));
  expect(document.body.classList.contains('slds-color-scheme_dark')).toBe(true);

  act(() => mm.set(false));
  expect(document.body.classList.contains('slds-color-scheme_dark')).toBe(false);

  unmount();
  expect(mm.listenerCount()).toBe(0);
});

test('migrates the legacy dark preference', () => {
  localStorage.setItem('slds-ui-dark-mode', 'true');
  const { result } = renderHook(() => useColorMode());
  expect(result.current.colorMode).toBe('dark');
  expect(localStorage.getItem('slds-ui-color-mode')).toBe('dark');
  expect(localStorage.getItem('slds-ui-dark-mode')).toBeNull();
});
