import { Input, InputIcon, Icon, Button, ButtonGroup, Dropdown } from '@salesforce/design-system-react';

const PLACEHOLDER_MENU = [{ label: 'Menu Item One', value: 'item1' }];
import ProfileMenu from './ProfileMenu';
import type { ColorMode, SldsVersion } from '../events';

export default function GlobalHeader({
  colorMode, onColorModeChange, verticalNav, onVerticalNavChange,
  sldsVersion, onSldsVersionChange, selectedPanel, onPanelToggle,
}: {
  colorMode: ColorMode;
  onColorModeChange: (m: ColorMode) => void;
  verticalNav: boolean;
  onVerticalNavChange: (next: boolean) => void;
  sldsVersion: SldsVersion;
  onSldsVersionChange: (next: SldsVersion) => void;
  selectedPanel?: string | null;
  onPanelToggle: (name: string) => void;
}) {
  // The fixed SLDS header container hides the nav beneath it. Leave the header in flow to match LWC.
  return (
    <header>
      <div className="slds-global-header slds-grid slds-grid_align-spread slds-grid_vertical-align-center">
        <div className="slds-global-header__item">
          <Icon assistiveText={{ label: 'Salesforce' }} category="utility" name="salesforce1" size="large" />
        </div>
        <div className="slds-global-header__item slds-global-header__item_search">
          <Input
            className="slds-container_small slds-container_center"
            assistiveText={{ label: 'Search' }}
            placeholder="Search..."
            aria-label="Search"
            iconLeft={<InputIcon name="search" category="utility" assistiveText={{ icon: 'Search' }} />}
          />
        </div>
        <div className="slds-global-header__item">
          <div className="slds-grid slds-grid_vertical-align-center global-header__actions">
            <Button
              className={`slds-m-right_small${selectedPanel === 'Agentforce' ? ' global-header__action_active' : ''}`}
              variant="icon"
              iconCategory="utility"
              iconName="agent_astro"
              iconSize="large"
              assistiveText={{ icon: 'Agentforce' }}
              title="Agentforce"
              aria-pressed={selectedPanel === 'Agentforce'}
              onClick={() => onPanelToggle('Agentforce')}
            />
            <ButtonGroup className="slds-m-right_xx-small">
              <Button
                variant="icon"
                iconVariant="border"
                iconSize="small"
                iconCategory="utility"
                iconName="favorite"
                assistiveText={{ icon: 'Toggle Favorites' }}
                title="Toggle Favorites"
              />
              <Dropdown
                align="left"
                width="xx-small"
                iconCategory="utility"
                iconName="chevrondown"
                iconVariant="border"
                iconSize="small"
                assistiveText={{ icon: 'View Favorites' }}
                options={PLACEHOLDER_MENU}
              />
            </ButtonGroup>
            {/* DSR defaults to a wide, right-aligned menu. Set the width and nubbin to match LWC. */}
            <div className="slds-m-right_xx-small">
              <Dropdown
                nubbinPosition="top left"
                width="xx-small"
                iconCategory="utility"
                iconName="new"
                iconVariant="container"
                iconSize="large"
                assistiveText={{ icon: 'Global Actions' }}
                options={PLACEHOLDER_MENU}
              />
            </div>
            <Button
              className={`slds-m-right_xx-small${selectedPanel === 'Guidance Center' ? ' global-header__action_active' : ''}`}
              variant="icon"
              iconCategory="utility"
              iconName="trailhead_alt"
              iconSize="large"
              assistiveText={{ icon: 'Guidance Center' }}
              title="Guidance Center"
              aria-pressed={selectedPanel === 'Guidance Center'}
              onClick={() => onPanelToggle('Guidance Center')}
            />
            <div className="slds-m-right_xx-small">
              <Dropdown
                nubbinPosition="top left"
                width="xx-small"
                iconCategory="utility"
                iconName="help"
                iconVariant="container"
                iconSize="large"
                assistiveText={{ icon: 'Salesforce Help' }}
                options={PLACEHOLDER_MENU}
              />
            </div>
            <Button
              className={`slds-m-right_small${selectedPanel === 'Setup' ? ' global-header__action_active' : ''}`}
              variant="icon"
              iconCategory="utility"
              iconName="settings"
              iconSize="large"
              assistiveText={{ icon: 'Setup' }}
              title="Setup"
              aria-pressed={selectedPanel === 'Setup'}
              onClick={() => onPanelToggle('Setup')}
            />
            <Button
              className={`slds-m-right_xx-small${selectedPanel === 'Notifications' ? ' global-header__action_active' : ''}`}
              variant="icon"
              iconCategory="utility"
              iconName="notification"
              iconSize="large"
              assistiveText={{ icon: 'Notifications' }}
              title="Notifications"
              aria-pressed={selectedPanel === 'Notifications'}
              onClick={() => onPanelToggle('Notifications')}
            />
            <div className="slds-p-left_small">
              <ProfileMenu
                colorMode={colorMode}
                onColorModeChange={onColorModeChange}
                verticalNav={verticalNav}
                onVerticalNavChange={onVerticalNavChange}
                sldsVersion={sldsVersion}
                onSldsVersionChange={onSldsVersionChange}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
