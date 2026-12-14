import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

const HAPTICS_PREF_KEY = 'fffc_haptics_enabled';

export function isHapticsEnabled(): boolean {
  if (typeof window === 'undefined' || !window.localStorage) return true;
  try {
    const raw = window.localStorage.getItem(HAPTICS_PREF_KEY);
    return raw !== 'false';
  } catch {
    return true;
  }
}

export function setHapticsEnabled(enabled: boolean): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(HAPTICS_PREF_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage quota errors
  }
}

function canUseHaptics(): boolean {
  return (
    typeof window !== 'undefined' &&
    Capacitor.isNativePlatform() &&
    isHapticsEnabled()
  );
}

export function hapticMenuTap(): void {
  if (!canUseHaptics()) return;
  void Haptics.selectionChanged().catch(() => {});
}

export function hapticShot(): void {
  if (!canUseHaptics()) return;
  void Haptics.impact({ style: ImpactStyle.Medium }).catch(() => {});
}

export function hapticTackle(): void {
  if (!canUseHaptics()) return;
  void Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => {});
}

export function hapticWhistle(): void {
  if (!canUseHaptics()) return;
  void Haptics.notification({ type: NotificationType.Warning }).catch(() => {});
}

export function hapticGoal(): void {
  if (!canUseHaptics()) return;
  void Haptics.notification({ type: NotificationType.Success }).catch(() => {});
}

export function hapticVictory(): void {
  if (!canUseHaptics()) return;
  void Haptics.notification({ type: NotificationType.Success }).catch(() => {});
}

export function hapticError(): void {
  if (!canUseHaptics()) return;
  void Haptics.notification({ type: NotificationType.Error }).catch(() => {});
}
