import { useState, useEffect, useRef } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

// A useState-compatible hook that persists to Local Storage automatically.
// This is the single reusable primitive every domain hook (transactions,
// goals, budget, theme...) is built on top of.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue));
  const isFirstRun = useRef(true);

  useEffect(() => {
    // Skip the write on mount since the value was just read from storage.
    if (isFirstRun.current) {
      isFirstRun.current = false;
      return;
    }
    writeStorage(key, value);
  }, [key, value]);

  return [value, setValue];
}
