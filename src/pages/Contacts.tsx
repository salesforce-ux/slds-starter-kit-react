import type { SortDirection } from '../events';
import { useMemo, useState } from 'react';
import {
  SimpleDataTable,
  SimpleDataTableColumn,
  SimpleDataTableCell,
  SimpleDataTableRowActions,
  PageHeader,
  PageHeaderControl,
  Button,
  ButtonGroup,
  Dropdown,
  Icon,
  Input,
  InputIcon,
} from '@salesforce/design-system-react';
import { getAllContacts, type Contact } from '../data/contacts';

const SEARCH_FIELDS: (keyof Contact)[] = ['name', 'company', 'title', 'email'];

const ROW_ACTIONS = [
  { id: 'view', label: 'View', value: 'view' },
  { id: 'edit', label: 'Edit', value: 'edit' },
  { id: 'delete', label: 'Delete', value: 'delete' },
];

const TOOLBAR_ICONS: { name: string; label: string }[] = [
  { name: 'settings', label: 'List View Controls' },
  { name: 'table', label: 'Change view' },
  { name: 'edit', label: 'Edit List' },
  { name: 'refresh', label: 'Refresh List' },
];

type ContactsProps = {
  navigate: (path: string) => void;
};

export default function Contacts({ navigate }: ContactsProps) {
  const [rows, setRows] = useState<Contact[]>(() => getAllContacts());
  const [sortColumn, setSortColumn] = useState<keyof Contact>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selection, setSelection] = useState<Contact[]>([]);

  const filtered = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((contact) =>
      SEARCH_FIELDS.some((field) => String(contact[field] ?? '').toLowerCase().includes(term))
    );
  }, [rows, searchTerm]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    copy.sort((a, b) => {
      const av = String(a[sortColumn] ?? '').toLowerCase();
      const bv = String(b[sortColumn] ?? '').toLowerCase();
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortDirection === 'asc' ? cmp : -cmp;
    });
    return copy;
  }, [filtered, sortColumn, sortDirection]);

  // DSR exposes rowIndex through an internal context. Derive it from the displayed order to use public exports.
  const RowNumberCell = ({ item, ...props }: { item?: Contact }) => {
    const contact = item as Contact;
    const index = sorted.findIndex((c) => c.id === contact.id);
    return (
      <SimpleDataTableCell {...props} className="contacts-list__row-number">
        {index + 1}
      </SimpleDataTableCell>
    );
  };

  // DSR clones this cell and injects item at render time.
  const NameCell = ({ item, ...props }: { item?: Contact }) => {
    const contact = item as Contact;
    return (
      <SimpleDataTableCell title={contact.name} {...props}>
        <button
          type="button"
          className="slds-button slds-button_reset contacts-list__name-link"
          onClick={() => navigate(`/contacts/${contact.id}`)}
        >
          {contact.name}
        </button>
      </SimpleDataTableCell>
    );
  };

  const PhoneCell = ({ item, ...props }: { item?: Contact }) => {
    const contact = item as Contact;
    return (
      <SimpleDataTableCell title={contact.phone} {...props}>
        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
      </SimpleDataTableCell>
    );
  };

  const EmailCell = ({ item, ...props }: { item?: Contact }) => {
    const contact = item as Contact;
    return (
      <SimpleDataTableCell title={contact.email} {...props}>
        <a href={`mailto:${contact.email}`} className="contacts-list__email-link">
          <Icon
            category="utility"
            name="email"
            size="x-small"
            containerClassName="contacts-list__email-icon"
            assistiveText={{ label: 'Email' }}
          />
          {contact.email}
        </a>
      </SimpleDataTableCell>
    );
  };

  const handleSort = (
    _event: unknown,
    { property, sortDirection: direction }: { property: string; sortDirection: SortDirection }
  ) => {
    setSortColumn(property as keyof Contact);
    setSortDirection(direction);
  };

  const handleRowChange = (_event: unknown, data: { selection: Record<string, unknown>[] }) => {
    setSelection(data.selection as Contact[]);
  };

  const handleRowAction = (_event: unknown, data: { item: Record<string, unknown>; option: unknown }) => {
    const contact = data.item as Contact;
    const action = data.option as { value?: string };
    if (action.value === 'view') {
      navigate(`/contacts/${contact.id}`);
    } else if (action.value === 'delete') {
      setRows((cur) => cur.filter((c) => c.id !== contact.id));
    }
  };

  const columnLabels: Record<keyof Contact, string> = {
    id: 'Id',
    name: 'Name',
    title: 'Title',
    company: 'Account Name',
    email: 'Email',
    phone: 'Phone',
    mobile: 'Mobile',
    department: 'Department',
    mailingStreet: 'Mailing Street',
    mailingCity: 'Mailing City',
    mailingState: 'Mailing State',
    mailingZip: 'Mailing Zip',
    description: 'Description',
  };

  const meta = `${sorted.length} item${sorted.length !== 1 ? 's' : ''} • Sorted by ${columnLabels[sortColumn]} • Updated a few seconds ago`;

  const actions = () => (
    <>
      <PageHeaderControl>
        <ButtonGroup variant="list">
          <Button label="New" />
          <Button label="Import" />
          <Button label="Add to Campaign" />
          <Button label="Send Email" />
        </ButtonGroup>
      </PageHeaderControl>
      <PageHeaderControl>
        {/* Override DSR’s 320px menu default to match the content-fit LWC menu. */}
        <Dropdown
          align="right"
          width="xx-small"
          iconCategory="utility"
          iconName="down"
          iconVariant="border-filled"
          assistiveText={{ icon: 'More Actions' }}
          options={[{ label: 'Printable View', value: 'printable' }]}
        />
      </PageHeaderControl>
    </>
  );

  const controls = () => (
    <>
      <PageHeaderControl>
        <Input
          type="search"
          placeholder="Search this list..."
          assistiveText={{ label: 'Search Contacts' }}
          value={searchTerm}
          onChange={(_event, data) => setSearchTerm(data.value)}
          iconLeft={<InputIcon name="search" category="utility" assistiveText={{ icon: 'Search' }} />}
          iconRight={
            searchTerm ? (
              <InputIcon
                name="clear"
                category="utility"
                assistiveText={{ icon: 'Clear' }}
                onClick={() => setSearchTerm('')}
              />
            ) : undefined
          }
        />
      </PageHeaderControl>
      {TOOLBAR_ICONS.map((icon) => (
        <PageHeaderControl key={icon.name}>
          <Button
            variant="icon"
            iconCategory="utility"
            iconName={icon.name}
            iconVariant="border-filled"
            assistiveText={{ icon: icon.label }}
            title={icon.label}
          />
        </PageHeaderControl>
      ))}
      <PageHeaderControl>
        <ButtonGroup>
          <Button
            variant="icon"
            iconCategory="utility"
            iconName="chart"
            iconVariant="border-filled"
            assistiveText={{ icon: 'Charts' }}
            title="Charts"
          />
          <Button
            variant="icon"
            iconCategory="utility"
            iconName="filterList"
            iconVariant="border-filled"
            assistiveText={{ icon: 'Filters' }}
            title="Filters"
          />
        </ButtonGroup>
      </PageHeaderControl>
    </>
  );

  // DSR expects isSorted and sortDirection to be set together.
  const sortProps = (field: keyof Contact) => {
    const isSorted = sortColumn === field;
    return { sortable: true, isSorted, sortDirection: isSorted ? sortDirection : undefined };
  };

  return (
    <div className="slds-p-horizontal_medium">
      <PageHeader
        icon={<Icon category="standard" name="contact" />}
        label="Contacts"
        title="All Contacts"
        info={meta}
        nameSwitcherDropdown={
          <Button
            variant="icon"
            iconCategory="utility"
            iconName="down"
            iconVariant="bare"
            iconSize="small"
            assistiveText={{ icon: 'Switch list view' }}
            title="Switch list view"
          />
        }
        actions={actions()}
        controls={controls()}
        variant="object-home"
      />
      <SimpleDataTable
        items={sorted}
        id="contacts-table"
        fixedLayout
        selectRows="checkbox"
        selection={selection}
        onRowChange={handleRowChange}
        onSort={handleSort}
      >
        <SimpleDataTableColumn label="" property="rowNumber" width="3.25rem">
          <RowNumberCell />
        </SimpleDataTableColumn>
        <SimpleDataTableColumn
          label="Name"
          property="name"
          primaryColumn
          {...sortProps('name')}
        >
          <NameCell />
        </SimpleDataTableColumn>
        <SimpleDataTableColumn
          label="Account Name"
          property="company"
          {...sortProps('company')}
        />
        <SimpleDataTableColumn
          label="Title"
          property="title"
          {...sortProps('title')}
        />
        <SimpleDataTableColumn label="Phone" property="phone">
          <PhoneCell />
        </SimpleDataTableColumn>
        <SimpleDataTableColumn label="Email" property="email">
          <EmailCell />
        </SimpleDataTableColumn>
        {/* A custom Dropdown overrides the row action menu’s 320px default to match LWC. */}
        <SimpleDataTableRowActions
          options={ROW_ACTIONS}
          onAction={handleRowAction}
          dropdown={<Dropdown width="xx-small" />}
        />
      </SimpleDataTable>
    </div>
  );
}
