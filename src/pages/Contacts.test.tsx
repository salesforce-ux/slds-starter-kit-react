import { render, screen, fireEvent, within } from '@testing-library/react';
import { IconSettings } from '@salesforce/design-system-react';
import { expect, test, vi } from 'vitest';
import Contacts from './Contacts';

function renderContacts() {
  render(<IconSettings iconPath="/assets/icons"><Contacts navigate={vi.fn()} /></IconSettings>);
}

function firstDataRowName() {
  const rows = screen.getAllByRole('row');
  return within(rows[1]).getAllByRole('button')[0].textContent;
}

test('search filters visible contacts and clearing restores them', () => {
  renderContacts();
  const search = screen.getByRole('searchbox', { name: /search contacts/i });

  fireEvent.change(search, { target: { value: 'Lando' } });

  expect(screen.getByText('Lando Voss')).toBeInTheDocument();
  expect(screen.queryByText('Carlos Piquet')).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /clear/i }));

  expect(search).toHaveValue('');
  expect(screen.getByText('Carlos Piquet')).toBeInTheDocument();
});

test('sorting toggles row order', () => {
  renderContacts();
  expect(firstDataRowName()).toBe('Ayrton Prost');

  const nameHeader = screen.getByRole('button', { name: /^Sort by: Name /i });
  fireEvent.click(nameHeader);
  expect(firstDataRowName()).toBe('Oscar Lauda');

  fireEvent.click(nameHeader);
  expect(firstDataRowName()).toBe('Ayrton Prost');
});
