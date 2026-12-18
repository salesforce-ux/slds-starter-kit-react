import type { AppConfig, NavApp, NavPage } from '../contracts';
import { shouldHandleLink } from '../router/location';
import { useEffect, useRef, useState } from 'react';
import { Dropdown } from '@salesforce/design-system-react';

export default function GlobalNavigation({
  pages, currentPage, appLabel, onNavigate, hideWaffle, apps, onAppSwitch, variant = 'standard',
}: {
  pages: NavPage[];
  currentPage?: string;
  appLabel: string;
  onNavigate: (page: string) => void;
  hideWaffle?: boolean;
  apps: NavApp[];
  onAppSwitch: (id: string) => void;
  variant?: AppConfig['variant'];
}) {
  const [launcherOpen, setLauncherOpen] = useState(false);
  const launcherRef = useRef<HTMLDivElement>(null);

  const isConsole = variant === 'console';
  const currentPageLabel = pages.find((p) => p.navPage === currentPage)?.navLabel ?? 'Page Not Found';
  const switcherOptions = pages.map((p) => ({ label: p.navLabel, value: p.navPage }));

  useEffect(() => {
    if (!launcherOpen) return undefined;
    const onDocClick = (e: MouseEvent) => {
      if (launcherRef.current && !launcherRef.current.contains(e.target as Node)) {
        setLauncherOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setLauncherOpen(false); };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [launcherOpen]);

  return (
    <div className={`slds-context-bar${isConsole ? ' slds-context-bar_tabs' : ''}`}>
      <div className="slds-context-bar__primary">
        {!hideWaffle && (
          <div className="slds-context-bar__icon-action app-launcher-trigger" ref={launcherRef}>
            <button
              type="button"
              className="slds-button slds-icon-waffle_container"
              title="App Launcher"
              aria-haspopup="true"
              aria-expanded={launcherOpen}
              aria-label="App Launcher"
              onClick={() => setLauncherOpen((open) => !open)}
            >
              <span className="slds-icon-waffle">
                <span className="slds-r1" />
                <span className="slds-r2" />
                <span className="slds-r3" />
                <span className="slds-r4" />
                <span className="slds-r5" />
                <span className="slds-r6" />
                <span className="slds-r7" />
                <span className="slds-r8" />
                <span className="slds-r9" />
              </span>
            </button>
            {launcherOpen && (
              <div className="slds-dropdown slds-dropdown_left" role="menu" aria-label="App Launcher">
                <ul className="slds-dropdown__list" role="group">
                  {apps.map((app) => (
                    <li key={app.id} className="slds-dropdown__item" role="presentation">
                      <a
                        href={app.href}
                        role="menuitem"
                        aria-current={app.isCurrent ? 'true' : undefined}
                        onClick={(e) => { if (!shouldHandleLink(e)) return; e.preventDefault(); onAppSwitch(app.id); setLauncherOpen(false); }}
                      >
                        <span className="slds-truncate" title={app.label}>{app.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
        <span className="slds-context-bar__label-action slds-context-bar__app-name">
          <span className="slds-truncate" title={appLabel}>
            {appLabel}
          </span>
        </span>

        {isConsole && (
          <>
            <div className="slds-context-bar__item slds-context-bar__object-switcher slds-is-active">
              <button
                type="button"
                className="slds-context-bar__label-action"
                role="tab"
                aria-selected="true"
                title={currentPageLabel}
              >
                <span className="slds-truncate" title={currentPageLabel}>{currentPageLabel}</span>
              </button>
            </div>
            <Dropdown
              align="left"
              iconCategory="utility"
              iconName="chevrondown"
              iconVariant="container"
              assistiveText={{ icon: 'Open object switcher menu' }}
              options={switcherOptions}
              onSelect={(_event, { value }) => {
                if (value != null) onNavigate(String(value));
              }}
            />
          </>
        )}
      </div>

      {isConsole ? (
        <div className="slds-context-bar__secondary" role="presentation">
          <div className="slds-context-bar__vertical-divider" />
        </div>
      ) : (
        <nav className="slds-context-bar__secondary" role="navigation" aria-label="App navigation">
          <ul className="slds-grid">
            {pages.map((p) => (
              <li
                key={p.navPage}
                className={`slds-context-bar__item${p.navPage === currentPage ? ' slds-is-active' : ''}`}
              >
                <a
                  href={p.href}
                  className="slds-context-bar__label-action"
                  aria-current={p.navPage === currentPage ? 'page' : undefined}
                  onClick={(e) => { if (!shouldHandleLink(e)) return; e.preventDefault(); onNavigate(p.navPage); }}
                >
                  <span className="slds-truncate">{p.navLabel}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
