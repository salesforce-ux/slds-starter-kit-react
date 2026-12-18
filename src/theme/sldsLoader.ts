// Use Vite asset URLs so stylesheets can be toggled instead of injected globally.
import slds2Url from '@salesforce-ux/design-system-2/dist/css/bundled/slds2.cosmos.css?url';
import slds1Url from '@salesforce-ux/design-system/assets/styles/salesforce-lightning-design-system.min.css?url';

import type { SldsVersion } from '../events';

export const STORAGE_KEY_SLDS_VERSION = 'slds-ui-slds-version';

const SLDS2_KEY = 'slds-plus';
const SLDS1_KEY = 'salesforce-lightning-design-system';

function getLink(key: string): HTMLLinkElement | null {
  return document.querySelector(`link[data-slds="${key}"]`);
}

function ensureLink(key: string, href: string, media = 'not all'): HTMLLinkElement {
  let link = getLink(key);
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.media = media;
    link.setAttribute('data-slds', key);
    link.href = href;
    // Load SLDS before bundled app CSS so app styles win specificity ties.
    document.head.insertBefore(link, document.head.firstChild);
  } else if (href && link.getAttribute('href') !== href) {
    link.href = href;
  }
  return link;
}

function ensureSlds1(): HTMLLinkElement {
  return ensureLink(SLDS1_KEY, slds1Url);
}

export function initSldsFromStorage(): void {
  const saved = localStorage.getItem(STORAGE_KEY_SLDS_VERSION);
  if (saved === '1') {
    const slds2 = ensureLink(SLDS2_KEY, slds2Url);
    const slds1 = ensureSlds1();
    slds1.media = 'all';
    slds2.media = 'not all';
  } else {
    ensureLink(SLDS2_KEY, slds2Url, 'all');
  }
}

export function activateSLDS2(): void {
  const slds2 = getLink(SLDS2_KEY);
  const slds1 = getLink(SLDS1_KEY);
  if (slds2) slds2.media = 'all';
  if (slds1) slds1.media = 'not all';
}

export function activateSLDS1(): void {
  const slds1 = ensureSlds1();
  const slds2 = getLink(SLDS2_KEY);
  if (slds2) slds2.media = 'not all';
  slds1.media = 'all';
}

export function activeSLDSVersion(): SldsVersion {
  const slds1 = getLink(SLDS1_KEY);
  const slds2 = getLink(SLDS2_KEY);
  const slds1Applied = !!slds1 && slds1.media !== 'not all';
  const slds2Applied = !slds2 || slds2.media !== 'not all';
  return slds1Applied && !slds2Applied ? 1 : 2;
}

export function setSldsVersion(version: SldsVersion): void {
  if (version === 1) activateSLDS1();
  else activateSLDS2();
  localStorage.setItem(STORAGE_KEY_SLDS_VERSION, String(version));
}
