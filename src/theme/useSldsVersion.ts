import { useCallback, useState } from 'react';
import type { SldsVersion } from '../events';
import {
  activeSLDSVersion,
  setSldsVersion as applySldsVersion,
} from './sldsLoader';

export function useSldsVersion() {
  const [sldsVersion, setState] = useState<SldsVersion>(() => activeSLDSVersion());

  const setSldsVersion = useCallback((next: SldsVersion) => {
    applySldsVersion(next);
    setState(next);
  }, []);

  return { sldsVersion, setSldsVersion };
}
