import { shouldHandleLink } from '../router/location';
import { Icon } from '@salesforce/design-system-react';
import type { AppConfig, NavApp } from '../contracts';

export default function VerticalNav({
  apps, onAppSwitch,
}: { apps: (NavApp & Pick<AppConfig, 'icon'>)[]; onAppSwitch: (id: string) => void }) {
  return (
    <div className="app-root__vertical-nav slds-color-scheme_light">
      <nav className="vertical-nav" role="navigation" aria-label="App navigation">
        <ul className="vertical-nav__list">
          {apps.map((app) => {
            const [category, name] = (app.icon || 'utility:apps').split(':') as [
              'standard' | 'utility' | 'doctype' | 'custom' | 'action',
              string,
            ];
            return (
              <li key={app.id} className="vertical-nav__item">
                <a
                  href={app.href}
                  className={`vertical-nav__link${app.isCurrent ? ' vertical-nav__link_selected' : ''}`}
                  aria-current={app.isCurrent ? 'true' : undefined}
                  aria-label={app.label}
                  onClick={(e) => { if (!shouldHandleLink(e)) return; e.preventDefault(); onAppSwitch(app.id); }}
                >
                  <span className="vertical-nav__tile">
                    <Icon category={category} name={name} size="small" inverse />
                  </span>
                  <span className="vertical-nav__label">{app.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
