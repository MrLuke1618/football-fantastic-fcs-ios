import { hapticMenuTap } from './nativeHaptics';

export interface GamepadStatusDetail {
  connected: boolean;
  name: string;
}

let currentGamepadStatus: GamepadStatusDetail = {
  connected: false,
  name: '',
};

export function getConnectedGamepadInfo(): GamepadStatusDetail {
  return currentGamepadStatus;
}

function emitGamepadStatus(connected: boolean, name: string): void {
  if (
    currentGamepadStatus.connected === connected &&
    currentGamepadStatus.name === name
  ) {
    return;
  }
  currentGamepadStatus = { connected, name };
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent<GamepadStatusDetail>('fffc-gamepad-status', {
        detail: currentGamepadStatus,
      }),
    );
  }
}

function dispatchSyntheticKey(key: string): void {
  const code =
    key === ' '
      ? 'Space'
      : key.length === 1
        ? `Key${key.toUpperCase()}`
        : key;
  const eventInit: KeyboardEventInit = {
    key,
    code,
    bubbles: true,
    cancelable: true,
  };
  window.dispatchEvent(new KeyboardEvent('keydown', eventInit));
  window.dispatchEvent(new KeyboardEvent('keyup', eventInit));
}

/**
 * Bridges MFi / Xbox / PlayStation Bluetooth controllers (via Gamepad API)
 * to the game's keyboard & TV spatial navigation listeners.
 */
export function initGamepadBridge(): () => void {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return () => {};
  }

  let rafId = 0;
  let running = true;
  const prevButtons = new Map<number, boolean>();
  let lastDir = '';
  let lastDirTime = 0;

  const syncFromEvents = () => {
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads ? Array.from(pads).find((p) => p && p.connected) : null;
    emitGamepadStatus(Boolean(pad), pad?.id ?? '');
  };

  window.addEventListener('gamepadconnected', syncFromEvents);
  window.addEventListener('gamepaddisconnected', syncFromEvents);

  const poll = (now: number) => {
    if (!running) return;
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads ? Array.from(pads).find((p) => p && p.connected) : null;

    emitGamepadStatus(Boolean(pad), pad?.id ?? '');

    if (pad) {
      const btnPressed = (idx: number) => Boolean(pad.buttons[idx]?.pressed);
      const triggerEdge = (idx: number, key: string, withHaptic = false) => {
        const pressed = btnPressed(idx);
        const was = prevButtons.get(idx) ?? false;
        if (pressed && !was) {
          dispatchSyntheticKey(key);
          if (withHaptic) hapticMenuTap();
        }
        prevButtons.set(idx, pressed);
      };

      // Standard Gamepad mapping: A=0, B=1, X=2, Y=3, LB=4, RB=5, Start=9
      triggerEdge(0, 'Enter', true);
      triggerEdge(1, 'Escape', true);
      triggerEdge(2, 'q', true);
      triggerEdge(3, 'w', true);
      triggerEdge(4, 'e', true);
      triggerEdge(5, 'c', true);
      triggerEdge(9, 'Escape', true);

      // D-Pad (12..15) or Left Stick (axes 0, 1)
      const axX = pad.axes[0] ?? 0;
      const axY = pad.axes[1] ?? 0;
      let dir = '';
      if (btnPressed(12) || axY < -0.55) dir = 'ArrowUp';
      else if (btnPressed(13) || axY > 0.55) dir = 'ArrowDown';
      else if (btnPressed(14) || axX < -0.55) dir = 'ArrowLeft';
      else if (btnPressed(15) || axX > 0.55) dir = 'ArrowRight';

      if (dir) {
        if (dir !== lastDir || now - lastDirTime > 180) {
          dispatchSyntheticKey(dir);
          lastDir = dir;
          lastDirTime = now;
        }
      } else {
        lastDir = '';
      }
    }

    rafId = window.requestAnimationFrame(poll);
  };

  rafId = window.requestAnimationFrame(poll);
  return () => {
    running = false;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('gamepadconnected', syncFromEvents);
    window.removeEventListener('gamepaddisconnected', syncFromEvents);
  };
}
