const KEY = "shally_os_crt";

/** CRT screen effect preference (default: on). */
export function readCrtPreference(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function applyCrt(on: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.crt = on ? "on" : "off";
  try {
    window.localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // ignore storage errors
  }
}
