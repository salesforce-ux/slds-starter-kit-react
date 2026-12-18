import { render, screen, fireEvent } from '@testing-library/react';
import { IconSettings } from '@salesforce/design-system-react';
import Home from './Home';

const renderHome = () =>
  render(<IconSettings iconPath="/assets/icons"><Home /></IconSettings>);

test('the email field shows and clears its validation error', () => {
  renderHome();
  const email = screen.getByPlaceholderText('user@example.com');
  fireEvent.change(email, { target: { value: 'invalid' } });
  expect(
    screen.getByText('Enter a valid email address, such as name@email.com.')
  ).toBeInTheDocument();

  fireEvent.change(email, { target: { value: 'name@email.com' } });
  expect(screen.queryByText(/enter a valid email address/i)).not.toBeInTheDocument();
});
