import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { shouldHandleLink } from './location';

const pathMode = { name: 'path', env: '', href: (path: string) => '/kit' + path };
const hashMode = { name: 'hash', env: 'hash', href: (path: string) => '/kit/#' + path };

async function openRouter(mode: typeof pathMode, path: string, savedApp?: string) {
  vi.stubEnv('VITE_ROUTER_MODE', mode.env);
  vi.stubEnv('BASE_URL', '/kit/');
  vi.resetModules();
  history.pushState({}, '', mode.href(path));
  localStorage.clear();
  if (savedApp) localStorage.setItem('shell-current-app', savedApp);
  const { useRouter, linkHref } = await import('./useRouter');
  const initialLength = history.length;
  return { ...renderHook(useRouter), linkHref, initialLength };
}

const address = () => location.pathname + location.search + location.hash;

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe.each([pathMode, hashMode])('$name routing', (mode) => {
  test('keeps queries and app prefixes and avoids redundant Back entries', async () => {
    const { result, linkHref, initialLength } = await openRouter(mode, '/console');
    const contacts = '/contacts?search=A';
    const expected = mode.href('/console/contacts?search=A');
    localStorage.setItem('shell-current-app', 'standard');

    expect(new URL(linkHref(contacts), location.href).href).toBe(new URL(expected, location.origin).href);
    expect(new URL(linkHref('/builder'), location.href).href).toBe(new URL(mode.href('/builder'), location.origin).href);
    act(() => result.current.navigate(contacts));
    expect(address()).toBe(expected);
    expect(result.current.route?.component).toBe('page-contacts');

    act(() => result.current.navigate(contacts));
    expect(history.length).toBe(initialLength + 1);

    act(() => result.current.navigate('/icons', { replace: true }));
    expect(address()).toBe(mode.href('/console/icons'));
    expect(history.length).toBe(initialLength + 1);
  });

  test('restores the saved app at the root without losing the query', async () => {
    const { result, initialLength } = await openRouter(mode, '/?campaign=x', 'console');
    expect(address()).toBe(mode.href('/console?campaign=x'));
    expect(history.length).toBe(initialLength);
    expect(result.current.app?.id).toBe('console');
  });

  test('leaves an unknown deep link in the address bar', async () => {
    const { result } = await openRouter(mode, '/typo', 'console');
    expect(address()).toBe(mode.href('/typo'));
    expect(result.current).toMatchObject({ notFound: true, app: null });
  });

  test('keeps the app on a missing page and restores the route and title on Back', async () => {
    const { result } = await openRouter(mode, '/console/missing');
    expect(result.current).toMatchObject({ notFound: true, app: { id: 'console' } });
    expect(document.title).toBe('Page Not Found');

    act(() => result.current.navigate('/contacts/42'));
    expect(result.current.params).toEqual({ id: '42' });
    expect(document.title).toBe('Contact 42');

    vi.useFakeTimers();
    await act(async () => {
      history.back();
      await vi.runAllTimersAsync();
    });
    expect(address()).toBe(mode.href('/console/missing'));
    expect(result.current).toMatchObject({ notFound: true, app: { id: 'console' } });
    expect(document.title).toBe('Page Not Found');
  });
});

test('leaves modified clicks and downloads to the browser', () => {
  const anchor = document.createElement('a');
  const click = { currentTarget: anchor, button: 0, defaultPrevented: false,
    metaKey: false, ctrlKey: false, shiftKey: false, altKey: false };
  expect(shouldHandleLink(click)).toBe(true);
  expect(shouldHandleLink({ ...click, metaKey: true })).toBe(false);
  expect(shouldHandleLink({ ...click, ctrlKey: true })).toBe(false);
  anchor.target = '_blank';
  expect(shouldHandleLink(click)).toBe(false);
  anchor.target = '';
  anchor.download = 'contacts.csv';
  expect(shouldHandleLink(click)).toBe(false);
});

test('rejects external navigation and leaves the current URL in place', async () => {
  const { result } = await openRouter(pathMode, '/console');
  for (const path of ['https://example.test', '//example.test', '/\\example.test']) {
    expect(() => result.current.navigate(path)).toThrow('Expected an internal route path');
  }
  expect(address()).toBe(pathMode.href('/console'));
});

test('shows Not Found when a malformed hash is entered', async () => {
  const { result } = await openRouter(hashMode, '/console');
  vi.useFakeTimers();
  await act(async () => {
    location.hash = '//console/contacts';
    await vi.runAllTimersAsync();
  });
  expect(result.current).toMatchObject({ notFound: true, app: null });
});
