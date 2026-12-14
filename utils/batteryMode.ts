const BATTERY_SAVER_KEY = 'fffc_battery_saver';
let lastRenderedTimestamp = 0;

export function isBatterySaverEnabled(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return false;
  try {
    return window.localStorage.getItem(BATTERY_SAVER_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setBatterySaverEnabled(enabled: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(BATTERY_SAVER_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

/**
 * Throttles frame presentation to ~30 FPS when Battery Saver Mode is enabled
 * to keep iOS devices cool and extend battery life during long sessions.
 */
export function shouldRenderFrame(timestamp: number): boolean {
  if (!isBatterySaverEnabled()) return true;
  if (timestamp - lastRenderedTimestamp < 32) {
    return false;
  }
  lastRenderedTimestamp = timestamp;
  return true;
}
