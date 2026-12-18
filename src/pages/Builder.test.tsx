import { render, screen, fireEvent, within } from '@testing-library/react';
import { IconSettings } from '@salesforce/design-system-react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import Builder from './Builder';

function renderBuilder(onExit = vi.fn()) {
  return render(
    <IconSettings iconPath="/assets/icons">
      <Builder onExit={onExit} />
    </IconSettings>
  );
}

beforeEach(() => {
  localStorage.clear();
});
afterEach(() => {
  localStorage.clear();
});

test('saving a page name restores it after reopening Builder', () => {
  const builder = renderBuilder();
  fireEvent.click(screen.getByRole('link', { name: /settings/i }));
  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByText('Page Settings')).toBeInTheDocument();
  const input = within(dialog).getByLabelText('Page Name') as HTMLInputElement;
  fireEvent.change(input, { target: { value: 'Marketing Home' } });
  fireEvent.click(within(dialog).getByRole('button', { name: /^save$/i }));
  expect(localStorage.getItem('builder-page-name')).toBe('Marketing Home');
  expect(screen.getByText('Marketing Home')).toBeInTheDocument();

  builder.unmount();
  renderBuilder();
  expect(screen.getByText('Marketing Home')).toBeInTheDocument();
});
