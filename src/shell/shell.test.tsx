import { render, screen, fireEvent, within } from '@testing-library/react';
import { IconSettings } from '@salesforce/design-system-react';
import App from '../App';

function renderApp(path = '/app') {
  history.replaceState({}, '', path);
  return render(
    <IconSettings iconPath="/assets/icons">
      <App />
    </IconSettings>
  );
}

test('the Console object switcher lists pages and navigates on selection', () => {
  renderApp('/console');
  expect(screen.getByRole('tab', { name: /home/i })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /icons/i })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /open object switcher menu/i }));
  const menu = screen.getByRole('menu');
  expect(within(menu).getByText('Home')).toBeInTheDocument();
  expect(within(menu).getByText('Icons')).toBeInTheDocument();
  expect(within(menu).getByText('Contacts')).toBeInTheDocument();

  fireEvent.click(within(menu).getByText('Icons'));
  expect(window.location.pathname).toBe('/console/icons');
});

test('enabling Vertical Nav hides the launcher and survives remounting', () => {
  localStorage.clear();
  const app = renderApp();
  expect(screen.getByRole('button', { name: /app launcher/i })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: /open profile menu/i }));
  fireEvent.click(screen.getByRole('menuitem', { name: 'Enabled' }));

  expect(screen.getByRole('link', { name: 'Console App' })).toHaveAttribute('href', '/console');
  expect(screen.queryByRole('button', { name: /app launcher/i })).not.toBeInTheDocument();
  app.unmount();
  renderApp();
  const consoleLink = screen.getByRole('link', { name: 'Console App' });
  expect(screen.queryByRole('button', { name: /app launcher/i })).not.toBeInTheDocument();
  fireEvent.click(consoleLink);
  expect(location.pathname).toBe('/console');
  expect(consoleLink).toHaveAttribute('aria-current', 'true');
});

test('switching SLDS versions updates the available color options', () => {
  localStorage.clear();
  document.head.querySelectorAll('link[data-slds]').forEach((l) => l.remove());
  renderApp();

  fireEvent.click(screen.getByRole('button', { name: /open profile menu/i }));
  fireEvent.click(within(screen.getByRole('menu')).getByText('SLDS 1'));

  const menu = screen.getByRole('menu');
  expect(within(menu).getByText('Design System')).toBeInTheDocument();
  expect(within(menu).queryByText('Color Mode')).not.toBeInTheDocument();
  expect(within(menu).queryByText('Dark')).not.toBeInTheDocument();

  fireEvent.click(within(menu).getByText('SLDS 2'));
  expect(within(menu).getByText('Color Mode')).toBeInTheDocument();
});
