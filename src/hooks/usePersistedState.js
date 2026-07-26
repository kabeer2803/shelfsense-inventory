import { useCallback, useEffect, useRef, useState } from "react";
import { loadStorage, saveStorage } from "../lib/storage";

export function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => loadStorage(key, initialValue));
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    saveStorage(key, state);
  }, [key, state]);

  const reset = useCallback(() => setState(initialValue), [initialValue]);

  return [state, setState, reset];
}
