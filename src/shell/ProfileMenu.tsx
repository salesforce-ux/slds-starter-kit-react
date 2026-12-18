import { useState } from 'react';
import { Dropdown, Button, Avatar } from '@salesforce/design-system-react';
import type { ColorMode, SldsVersion } from '../events';

type Props = {
  colorMode: ColorMode;
  onColorModeChange: (m: ColorMode) => void;
  verticalNav: boolean;
  onVerticalNavChange: (next: boolean) => void;
  sldsVersion: SldsVersion;
  onSldsVersionChange: (next: SldsVersion) => void;
};

export default function ProfileMenu({
  colorMode, onColorModeChange, verticalNav, onVerticalNavChange,
  sldsVersion, onSldsVersionChange,
}: Props) {
  // DSR requires multiple for per-option checkmarks. It also keeps the menu open after selection, matching LWC.
  const showColorMode = sldsVersion === 2;
  const options = [
    { type: 'header' as const, label: 'Design System' },
    { label: 'SLDS 1', value: 'sldsVersion:1' },
    { label: 'SLDS 2', value: 'sldsVersion:2' },
    ...(showColorMode
      ? [
          { type: 'divider' as const },
          { type: 'header' as const, label: 'Color Mode' },
          { label: 'Light', value: 'colorMode:light' },
          { label: 'Dark', value: 'colorMode:dark' },
          { label: 'System', value: 'colorMode:system' },
        ]
      : []),
    { type: 'divider' as const },
    { type: 'header' as const, label: 'Vertical Nav' },
    { label: 'Enabled', value: 'verticalNav:on' },
    { label: 'Disabled', value: 'verticalNav:off' },
  ];
  const value = [
    `sldsVersion:${sldsVersion}`,
    `colorMode:${colorMode}`,
    `verticalNav:${verticalNav ? 'on' : 'off'}`,
  ];
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dropdown
      align="right"
      checkmark
      multiple
      // Omit the LWC pointer. DSR routes nubbinPosition through its Dialog positioning logic.
      className="profile-menu__dropdown"
      isOpen={isOpen}
      onRequestOpen={() => setIsOpen(true)}
      onRequestClose={() => setIsOpen(false)}
      options={options}
      value={value}
      onSelect={(_event, { option }) => {
        const selected = 'value' in option ? option.value : undefined;
        const [group, raw] = String(selected ?? '').split(':');
        if (group === 'sldsVersion') onSldsVersionChange(Number(raw) as SldsVersion);
        else if (group === 'colorMode') onColorModeChange(raw as ColorMode);
        else if (group === 'verticalNav') onVerticalNavChange(raw === 'on');
      }}
      trigger={
        <Button variant="base" className="profile-menu__trigger">
          <Avatar variant="user" size="medium" initials="AG" label="Austin Guevara" />
          <span className="slds-assistive-text">Open profile menu</span>
        </Button>
      }
    />
  );
}
