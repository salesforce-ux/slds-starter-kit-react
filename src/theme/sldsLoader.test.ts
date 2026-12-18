import { activeSLDSVersion, initSldsFromStorage, setSldsVersion } from './sldsLoader';

function clearStylesheets() {
  document.head.querySelectorAll('link[data-slds]').forEach((link) => link.remove());
}

function enabledSheets() {
  return [...document.querySelectorAll<HTMLLinkElement>('link[data-slds]')]
    .filter((link) => link.media === 'all');
}

afterEach(() => {
  clearStylesheets();
  localStorage.clear();
});

test('switching stylesheets applies only the selected version and restores it on reload', () => {
  initSldsFromStorage();
  expect(activeSLDSVersion()).toBe(2);
  expect(enabledSheets()).toHaveLength(1);

  setSldsVersion(1);
  expect(activeSLDSVersion()).toBe(1);
  expect(enabledSheets()).toHaveLength(1);

  clearStylesheets();
  initSldsFromStorage();
  expect(activeSLDSVersion()).toBe(1);
  expect(enabledSheets()).toHaveLength(1);

  setSldsVersion(2);
  expect(activeSLDSVersion()).toBe(2);
  expect(enabledSheets()).toHaveLength(1);
});
