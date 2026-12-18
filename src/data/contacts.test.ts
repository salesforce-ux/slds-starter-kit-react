import { getContactById } from './contacts';

test('returns null when a contact ID is unknown', () => {
  expect(getContactById('unknown')).toBeNull();
});
