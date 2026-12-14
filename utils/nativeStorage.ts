import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';

const NATIVE_MIRROR_PREFIX = 'fffc_';

function shouldMirrorKey(key: string): boolean {
  return (
    key.startsWith(NATIVE_MIRROR_PREFIX) ||
    key === 'language' ||
    key === 'audio_prefs'
  );
}

/**
 * Hydrates localStorage from durable native UserDefaults (@capacitor/preferences)
 * on startup and mirrors subsequent localStorage writes back to Preferences.
 */
export async function initNativeStorage(): Promise<void> {
  if (typeof window === 'undefined' || !window.localStorage) return;

  if (Capacitor.isNativePlatform()) {
    try {
      const { keys } = await Preferences.keys();
      for (const key of keys) {
        if (!shouldMirrorKey(key)) continue;
        const { value } = await Preferences.get({ key });
        if (value !== null) {
          try {
            window.localStorage.setItem(key, value);
          } catch {
            // Ignore localStorage quota errors; Preferences remains authoritative.
          }
        }
      }
    } catch (err) {
      console.warn('[NativeStorage] Failed to hydrate from Preferences:', err);
    }
  }

  const origSetItem = Storage.prototype.setItem;
  const origRemoveItem = Storage.prototype.removeItem;
  const origClear = Storage.prototype.clear;

  Storage.prototype.setItem = function (key: string, value: string): void {
    origSetItem.call(this, key, value);
    if (this === window.localStorage && shouldMirrorKey(key)) {
      void Preferences.set({ key, value }).catch(() => {});
    }
  };

  Storage.prototype.removeItem = function (key: string): void {
    origRemoveItem.call(this, key);
    if (this === window.localStorage && shouldMirrorKey(key)) {
      void Preferences.remove({ key }).catch(() => {});
    }
  };

  Storage.prototype.clear = function (): void {
    origClear.call(this);
    if (this === window.localStorage) {
      void Preferences.clear().catch(() => {});
    }
  };
}

export async function clearLocalStorage(): Promise<void> {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.clear();
  }
  if (Capacitor.isNativePlatform()) {
    await Preferences.clear().catch(() => {});
  }
}

export function exportCareerBackupJson(): string {
  const keys: Record<string, string> = {};
  if (typeof window !== 'undefined' && window.localStorage) {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (!k || !shouldMirrorKey(k)) continue;
      const val = window.localStorage.getItem(k);
      if (val !== null) keys[k] = val;
    }
  }
  return JSON.stringify(
    {
      app: 'Football Fantastic FCs',
      version: 1,
      exportedAt: new Date().toISOString(),
      keys,
    },
    null,
    2,
  );
}

export async function importCareerBackupJson(
  rawJson: string,
): Promise<{ importedCount: number }> {
  const parsed = JSON.parse(rawJson) as {
    app?: string;
    version?: number;
    keys?: Record<string, unknown>;
  };
  if (
    !parsed ||
    typeof parsed !== 'object' ||
    !parsed.keys ||
    typeof parsed.keys !== 'object'
  ) {
    throw new Error('Invalid Football Fantastic FCs backup file.');
  }

  let importedCount = 0;
  for (const [k, v] of Object.entries(parsed.keys)) {
    if (!shouldMirrorKey(k) || typeof v !== 'string') continue;
    window.localStorage.setItem(k, v);
    if (Capacitor.isNativePlatform()) {
      await Preferences.set({ key: k, value: v }).catch(() => {});
    }
    importedCount++;
  }
  return { importedCount };
}
