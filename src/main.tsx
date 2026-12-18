import ReactDOM from 'react-dom/client';
import { IconSettings, Settings } from '@salesforce/design-system-react';
import { initSldsFromStorage } from './theme/sldsLoader';
import './styles/global.css';
import App from './App';

initSldsFromStorage();

// Set the app root so DSR can hide background content from screen readers while a modal is open.
Settings.setAppElement('#root');

// StrictMode remounts clear DSR Dropdown trigger readiness, so menus fail to open in dev.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <IconSettings iconPath={`${import.meta.env.BASE_URL}assets/node_modules/@salesforce-ux/design-system/assets/icons`}>
    <App />
  </IconSettings>
);
