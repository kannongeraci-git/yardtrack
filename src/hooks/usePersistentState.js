import { useState, useEffect } from "react";

const PREFIX = "assettracker:";

function readStored(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

// Same API as useState, but the value is loaded from and saved to
// localStorage under the key "assettracker:<key>" so it survives refreshes.
export default function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => readStored(key, fallback));

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // storage unavailable (private browsing, quota, etc.) - fail silently
    }
  }, [key, value]);

  return [value, setValue];
}
