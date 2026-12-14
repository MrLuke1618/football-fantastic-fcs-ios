// tslint:disable
/* eslint-disable */
import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type MutableRefObject,
  type RefObject,
} from 'react';
import {
  hapticError,
  hapticGoal,
  hapticMenuTap,
  hapticShot,
  hapticTackle,
  hapticVictory,
} from './nativeHaptics';
import { shouldRenderFrame } from './batteryMode';

/**  --- Overlay component ---
 * A full-screen UI overlay component used to display game states
 * such as Start Menus, Pause Screens, Game Over, and Victory screens.
 * It renders a semi-transparent background with a title, optional description,
 * and a primary action button.
 */

export type OverlayTone = 'neutral' | 'danger' | 'victory';

export interface OverlayProps {
  title: string;
  description?: string;
  actionLabel: string;
  onAction: () => void;
  icon?: React.ReactNode;
  tone?: OverlayTone;
  autoFocus?: boolean;
  children?: React.ReactNode;
}

const TONE_CLASS: Record<OverlayTone, string> = {
  neutral: 'bg-slate-950',
  danger: 'bg-slate-950',
  victory: 'bg-slate-950',
};

const BUTTON_CLASS: Record<OverlayTone, string> = {
  neutral: 'hover:bg-yellow-400',
  danger: 'hover:bg-red-400',
  victory: 'hover:bg-emerald-400',
};

/**
 * @param title - The main, large heading text to display (e.g., "GAME OVER").
 * @param description - Optional subtitle text to display below the title (e.g., "Final Score: 42").
 * @param actionLabel - The text to display inside the primary action button (e.g., "PLAY AGAIN").
 * @param onAction - Callback function executed when the user clicks the primary action button.
 * @param icon - Optional React node (like a Lucide icon) rendered inside the action button next to the label.
 * @param tone - The visual theme of the overlay which dictates background and hover colors. Defaults to 'neutral'. ('neutral' | 'danger' | 'victory')
 */
/** Focuses the referenced element on mount to ensure Enter works. */
export function useAutoFocus<T extends HTMLElement>(enabled = true) {
  const ref = useRef<T>(null);
  useEffect(() => {
    // Only focus if enabled is true
    if (enabled && ref.current) {
      ref.current.focus();
    }
  }, [enabled]);
  return ref;
}

function isVisible(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return false;
  const style = window.getComputedStyle(el);
  return (
    style.visibility !== 'hidden' &&
    style.display !== 'none' &&
    !el.closest('[inert]')
  );
}

function getActiveTvScope(): HTMLElement | null {
  const scopes = Array.from(
    document.querySelectorAll<HTMLElement>('[data-tv-scope]'),
  ).filter(isVisible);
  return scopes.length ? scopes[scopes.length - 1] : null;
}

/**
 * Auto-focuses the primary action button inside an overlay on mount and enables
 * D-pad arrow key focus navigation across focusable controls while cooperating
 * with `tv.tsx` (`useTvFocusRover`, `useTvModalStack`, and `TvScrollArea`).
 */
export function useOverlayFocusNavigation(
  containerRef: RefObject<HTMLElement>,
  autoFocus = true,
): void {
  useEffect(() => {
    const container = containerRef.current;
    if (autoFocus && container) {
      const activeScope = getActiveTvScope();
      const isBlockedByExternalScope =
        activeScope != null &&
        !container.contains(activeScope) &&
        !activeScope.contains(container);
      const active = document.activeElement;
      const alreadyFocusedInside =
        active instanceof HTMLElement &&
        active !== document.body &&
        container.contains(active);
      if (!isBlockedByExternalScope && !alreadyFocusedInside) {
        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [data-tv-focusable]',
          ),
        );
        const target =
          container.querySelector<HTMLElement>(
            '[data-testid="start-button"]',
          ) ??
          focusables.find(isVisible) ??
          focusables[0];
        target?.focus();
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT'
      ) {
        return;
      }
      const currentContainer = containerRef.current;
      if (!currentContainer) return;
      const isNext =
        e.key === 'ArrowDown' ||
        e.key === 'ArrowRight' ||
        e.code === 'ArrowDown' ||
        e.code === 'ArrowRight';
      const isPrev =
        e.key === 'ArrowUp' ||
        e.key === 'ArrowLeft' ||
        e.code === 'ArrowUp' ||
        e.code === 'ArrowLeft';
      if (!isNext && !isPrev) return;

      const activeScope = getActiveTvScope();
      if (
        activeScope != null &&
        !currentContainer.contains(activeScope) &&
        !activeScope.contains(currentContainer)
      ) {
        return;
      }
      const active = document.activeElement;
      if (
        active &&
        active !== document.body &&
        !(active instanceof HTMLCanvasElement) &&
        !currentContainer.contains(active)
      ) {
        return;
      }

      const scopeRoot =
        activeScope != null && currentContainer.contains(activeScope)
          ? activeScope
          : currentContainer;
      const items = Array.from(
        scopeRoot.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [data-tv-focusable]',
        ),
      ).filter(isVisible);
      if (!items.length) return;

      const index = active instanceof HTMLElement ? items.indexOf(active) : -1;
      const step = isNext ? 1 : -1;
      const next =
        index < 0
          ? items[0]
          : items[(index + step + items.length) % items.length];
      e.preventDefault();
      next.focus();
      next.scrollIntoView({block: 'nearest'});
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [containerRef, autoFocus]);
}

/**
 * Opens the referenced `<dialog>` element as a top-layer modal (`showModal()`)
 * and keeps it open while mounted.
 *
 * Sets `closedby="none"` (Chrome 134+, including Android TV WebView) so the
 * browser's `CloseWatcher` does not consume `Escape` / Android TV Back keys or
 * close the dialog on `START` screens, while keeping `cancel` / `close`
 * fallback listeners for engines without `closedby`.
 */
export function useModalDialog(dialogRef: RefObject<HTMLDialogElement>): void {
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let mounted = true;
    dialog.setAttribute('closedby', 'none');
    const openModal = () => {
      if (!mounted || !dialog.isConnected) return;
      if (typeof dialog.showModal === 'function') {
        const isNativeModal =
          typeof dialog.matches === 'function' && dialog.matches(':modal');
        if (dialog.open && !isNativeModal) {
          dialog.removeAttribute('open');
        }
        if (!dialog.open) {
          try {
            dialog.showModal();
          } catch {
            dialog.setAttribute('open', '');
          }
        }
      } else if (!dialog.open) {
        dialog.setAttribute('open', '');
      }
    };
    const handleCancel = (e: Event) => {
      e.preventDefault();
    };
    const handleClose = () => {
      if (mounted && dialog.isConnected && !dialog.open) {
        openModal();
      }
    };
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);
    openModal();
    return () => {
      mounted = false;
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      if (dialog.open) {
        if (typeof dialog.close === 'function') {
          dialog.close();
        } else {
          dialog.removeAttribute('open');
        }
      }
    };
  }, [dialogRef]);
}

/**
 * Full-screen terminal state modal (Start Menu, Pause Screen, Game Over, Victory).
 *
 * Renders a native `<dialog>` opened via `showModal()` in the browser top layer
 * so background canvas and HUD elements are automatically marked `inert`.
 * Because `showModal()` places `<dialog>` in the top layer above all CSS
 * `z-index` stacking contexts, pass any secondary buttons or panels (such as a
 * "Quit to Menu" or "How to Play" button) as `children` inside `<Overlay>`—or
 * use `MenuOverlay`—rather than rendering sibling `z-index` elements outside it.
 */
export function Overlay({
  title,
  description,
  actionLabel,
  onAction,
  icon,
  tone = 'neutral',
  autoFocus = true,
  children,
}: OverlayProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useModalDialog(dialogRef);
  useOverlayFocusNavigation(dialogRef, autoFocus);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      data-overlay-container=""
      data-playground-modal="true"
      className={`fixed inset-0 z-50 m-0 p-0 max-w-none max-h-none w-full h-full border-0 text-inherit backdrop:bg-transparent ${TONE_CLASS[tone]} overflow-y-auto touch-auto`}>
      <div className="min-h-full flex flex-col items-center py-2 pl-[max(16px,env(safe-area-inset-left))] pr-[max(16px,env(safe-area-inset-right))]">
        <div className="m-auto flex flex-col items-center justify-between w-[min(94vw,860px)] md:w-[min(94vw,1120px)] max-h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-16px)] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-4 sm:p-6 shadow-2xl overflow-y-auto [-webkit-overflow-scrolling:touch]">
          <div className="w-full flex items-center justify-between border-b border-slate-800 pb-2 text-xs font-bold uppercase tracking-widest text-emerald-400">
            <span>Football: Fantastic FCs • 16:9 Broadcast</span>
            <span>Official Match Feed</span>
          </div>
          <div className="flex flex-col items-center justify-center my-auto py-2">
            <h1
              id={titleId}
              className="text-2xl sm:text-4xl md:text-5xl font-black mb-3 text-yellow-400 text-center">
              {title}
            </h1>
            {description && (
              <p className="text-sm sm:text-lg md:text-xl mb-5 text-slate-200 text-center max-w-2xl">
                {description}
              </p>
            )}
            <button
              autoFocus={autoFocus}
              onClick={onAction}
              data-testid="start-button"
              className={`min-w-[48px] min-h-[48px] bg-emerald-500 text-slate-950 px-6 md:px-8 py-2.5 md:py-3 rounded-xl font-black text-base md:text-lg transition-colors flex items-center gap-2 shadow-lg ${BUTTON_CLASS[tone]}`}>
              {icon}
              {actionLabel}
            </button>
            {children}
          </div>
          <div className="w-full text-center text-[11px] text-slate-400 border-t border-slate-800 pt-2">
            @2026. Developed by MrLuke1618.
          </div>
        </div>
      </div>
    </dialog>
  );
}

export interface MenuOverlayProps {
  children: React.ReactNode;
  tone?: OverlayTone;
  zIndex?: number;
  autoFocus?: boolean;
}

/**
 * A highly resilient menu wrapper that statically decouples scrolling from flexbox alignment.
 * It strictly avoids the clipping bug on mobile by preventing flex justify-center from being assigned
 * to the overflow-y-auto boundary. Plugs seamlessly into the AI's generation workflows.
 * The inner children should provide their own box styling (e.g., w-full max-w-md bg-slate-900 rounded).
 *
 * Kept as a `zIndex`-positioned `<div role="dialog" aria-modal="true" data-playground-modal="true">`
 * (backed by the host modal containment runtime) rather than a top-layer `showModal()` `<dialog>`,
 * so custom settings panels, confirmation `div`s, or toasts with a higher `zIndex` can still stack
 * above `MenuOverlay` without being trapped underneath the browser top layer.
 */
export function MenuOverlay({
  children,
  tone = 'neutral',
  zIndex = 40,
  autoFocus = true,
}: MenuOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fallbackTitleId = useId();
  const [titleId, setTitleId] = useState<string | undefined>(undefined);
  useOverlayFocusNavigation(containerRef, autoFocus);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const heading = container.querySelector<HTMLElement>(
      'h1, h2, h3, [role="heading"]',
    );
    if (heading && heading.textContent?.trim()) {
      if (!heading.id) {
        heading.id = fallbackTitleId;
      }
      setTitleId(heading.id);
    } else {
      setTitleId(undefined);
    }
  }, [children, fallbackTitleId]);

  useLayoutEffect(() => {
    const previousActive =
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
        ? document.activeElement
        : null;
    return () => {
      if (previousActive && previousActive.isConnected) {
        previousActive.focus();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-label={titleId ? undefined : 'Game menu'}
      data-overlay-container=""
      data-playground-modal="true"
      className={`absolute inset-0 ${TONE_CLASS[tone]} overflow-y-auto touch-auto`}
      style={{zIndex}}>
      <div className="min-h-full flex flex-col items-center p-0 sm:p-1.5">
        <div className="m-auto w-full max-w-[1840px] flex flex-col items-center">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Actions that can be triggered by the user. */
export type InputAction =
  | 'left'
  | 'right'
  | 'up'
  | 'down'
  | 'confirm'
  | 'cancel'
  | 'tap';

/** Represents the state of the pointer (mouse or touch). */
export interface PointerState {
  /** The X coordinate of the pointer. */
  x: number;
  /** The Y coordinate of the pointer. */
  y: number;
  /** Whether the pointer is currently pressed down. */
  down: boolean;
}

/** A snapshot of the input state at a specific frame. */
export interface InputSnapshot {
  /** Map of actions to their active state. */
  actions: Record<InputAction, boolean>;
  /** The current state of the pointer. */
  pointer: PointerState;
}

interface LogicalSize {
  width: number;
  height: number;
}

interface AndroidTvWindow extends Window {
  /** Injected by Android TV WebView when the host handles the Back key. */
  canHandleBackKey?: boolean;
}

const ACTION_KEYS: Record<string, InputAction> = {
  ArrowLeft: 'left',
  ArrowRight: 'right',
  ArrowUp: 'up',
  ArrowDown: 'down',
  a: 'left',
  d: 'right',
  w: 'up',
  s: 'down',
  Enter: 'confirm',
  ' ': 'confirm',
  Space: 'confirm',
  Escape: 'cancel',
};

/**
 * Initializes all input actions to a default 'false' state.
 */
const createEmptyActions = (): Record<InputAction, boolean> => ({
  left: false,
  right: false,
  up: false,
  down: false,
  confirm: false,
  cancel: false,
  tap: false,
});

/**
 * Calculates the pointer's logical X/Y coordinates on the canvas.
 */
const getPointerPosition = (
  event: PointerEvent,
  canvas: HTMLCanvasElement,
  logicalSize?: LogicalSize,
): {x: number; y: number} => {
  const rect = canvas.getBoundingClientRect();
  const width = logicalSize?.width ?? rect.width;
  const height = logicalSize?.height ?? rect.height;
  const x = (event.clientX - rect.left) * (width / rect.width);
  const y = (event.clientY - rect.top) * (height / rect.height);
  return {x, y};
};

/**
 * Hook to capture and manage user input (keyboard and pointer).
 * @param canvasRef Reference to the game canvas element.
 * @param enabled Whether input capture is enabled.
 * @param logicalSize Optional logical size of the canvas for coordinate scaling.
 * @returns A mutable ref containing the current input snapshot.
 */
export const useInput = (
  canvasRef: RefObject<HTMLCanvasElement>,
  enabled = true,
  logicalSize?: LogicalSize,
): MutableRefObject<InputSnapshot> => {
  const inputRef = useRef<InputSnapshot>({
    actions: createEmptyActions(),
    pointer: {x: 0, y: 0, down: false},
  });

  useEffect(() => {
    if (!enabled) {
      inputRef.current.actions = createEmptyActions();
      inputRef.current.pointer = {x: 0, y: 0, down: false};
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.isComposing || event.keyCode === 229) return;
      const targetTag = (event.target as HTMLElement | null)?.tagName;
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      if (
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT' ||
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT'
      ) {
        return;
      }
      const action = ACTION_KEYS[event.key] ?? ACTION_KEYS[event.code];
      if (!action) return;
      const isArrowOrSpace =
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(
          event.key,
        ) ||
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(
          event.code,
        );
      const isEscapeWithHandshake =
        (event.key === 'Escape' || event.code === 'Escape') &&
        Boolean((window as AndroidTvWindow).canHandleBackKey);
      if (isEscapeWithHandshake) {
        event.preventDefault();
      } else if (isArrowOrSpace) {
        const active = document.activeElement;
        const isUiControlFocused =
          active instanceof HTMLElement &&
          active.matches(
            'button:not([disabled]), [data-tv-focusable], input, select, textarea',
          );
        const hasVisibleOverlayOrModal = Array.from(
          document.querySelectorAll<HTMLElement>(
            '[data-overlay-container], [data-tv-scope]',
          ),
        ).some(isVisible);
        if (!isUiControlFocused && !hasVisibleOverlayOrModal) {
          event.preventDefault();
        }
      }
      inputRef.current.actions[action] = true;
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.isComposing || event.keyCode === 229) return;
      const action = ACTION_KEYS[event.key] ?? ACTION_KEYS[event.code];
      if (!action) return;
      inputRef.current.actions[action] = false;
    };

    const canvas = canvasRef.current;
    const handlePointerDown = (event: PointerEvent) => {
      if (!canvas) return;
      if (typeof canvas.setPointerCapture === 'function') {
        canvas.setPointerCapture(event.pointerId);
      }
      inputRef.current.pointer = {
        ...getPointerPosition(event, canvas, logicalSize),
        down: true,
      };
      inputRef.current.actions.tap = true;
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!canvas) return;
      inputRef.current.pointer = {
        ...getPointerPosition(event, canvas, logicalSize),
        down: inputRef.current.pointer.down,
      };
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!canvas) return;
      if (
        typeof canvas.releasePointerCapture === 'function' &&
        canvas.hasPointerCapture(event.pointerId)
      ) {
        canvas.releasePointerCapture(event.pointerId);
      }
      inputRef.current.pointer = {
        ...getPointerPosition(event, canvas, logicalSize),
        down: false,
      };
      inputRef.current.actions.tap = false;
    };

    const handleBlur = () => {
      inputRef.current.actions = createEmptyActions();
      if (inputRef.current.pointer) {
        inputRef.current.pointer.down = false;
      }
      inputRef.current.actions.tap = false;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        handleBlur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (canvas) {
      canvas.addEventListener('pointerdown', handlePointerDown);
      canvas.addEventListener('pointermove', handlePointerMove);
      canvas.addEventListener('pointerup', handlePointerUp);
      canvas.addEventListener('pointercancel', handlePointerUp);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);

      if (canvas) {
        canvas.removeEventListener('pointerdown', handlePointerDown);
        canvas.removeEventListener('pointermove', handlePointerMove);
        canvas.removeEventListener('pointerup', handlePointerUp);
        canvas.removeEventListener('pointercancel', handlePointerUp);
      }
    };
  }, [canvasRef, enabled]);

  return inputRef;
};

/**
 * audio.ts — procedural sound effects via the Web Audio API.
 *
 * No asset files, no network: every sound is synthesized on the fly. Import the
 * shared `gameAudio` singleton, insert required SFX methods, and call them:
 *
 *   import { gameAudio } from './utils/helper';
 *
 *   // After inserting playArcadeLaser:
 *   gameAudio.playArcadeLaser();         // on shoot
 *
 * Autoplay: browsers block audio until the first user gesture. This module
 * unlocks itself on the first pointer/key/touch event, and every play call also
 * resumes the context — so it is safe to call any method at any time; calls made
 * before the first interaction simply no-op instead of throwing.
 *
 * Volume & mute are global (master): gameAudio.setVolume(0.4),
 * gameAudio.toggleMute().
 */

interface Beat {
  ctx: AudioContext;
  out: GainNode;
  now: number;
}

export interface FullTrackBounds {
  readonly rawDurationSec: number;
  readonly effectiveEndSec: number;
  readonly trailingSilenceTrimmedSec: number;
  readonly bridgeSec: number;
}

interface CachedFullTrack {
  readonly url: string;
  readonly buffer: AudioBuffer;
  readonly bounds: FullTrackBounds;
  lastUsedMs: number;
}

interface ScheduledBgmPass {
  readonly id: number;
  readonly source: AudioBufferSourceNode;
  readonly envGain: GainNode;
  readonly cutGain: GainNode;
  readonly startCtx: number;
  readonly offsetSec: number;
  readonly effectiveEndSec: number;
  readonly bridgeSec: number;
  readonly bridgeStartCtx: number;
  readonly endCtx: number;
  nextScheduled: boolean;
  outroScheduled: boolean;
}

const STUDIO_CURVE_SAMPLES = 512;
const STUDIO_FADE_IN_CURVE = new Float32Array(STUDIO_CURVE_SAMPLES);
const STUDIO_FADE_OUT_CURVE = new Float32Array(STUDIO_CURVE_SAMPLES);
for (let i = 0; i < STUDIO_CURVE_SAMPLES; i++) {
  const p = i / (STUDIO_CURVE_SAMPLES - 1);
  // Smoothstep-warped equal-power sine/cosine S-curve:
  // sin^2(theta) + cos^2(theta) === 1.0 everywhere AND zero slope at p=0 & p=1!
  const smooth = p * p * (3 - 2 * p);
  const theta = smooth * Math.PI * 0.5;
  STUDIO_FADE_IN_CURVE[i] = Math.sin(theta);
  STUDIO_FADE_OUT_CURVE[i] = Math.cos(theta);
}

/**
 * Measures the full playable duration of a decoded AudioBuffer from `0.00s`
 * through the true end of the song.
 *
 * - NEVER chops or skips the intro, body, or outro of any track (`start = 0.00s`).
 * - Trims ONLY pure digital encoder silence (`< 0.002 RMS`) in the final milliseconds
 *   (up to at most 0.5s of trailing MP3 padding frames) so 98%–100% of the full track plays.
 * - Computes a smooth ~1.8s (`1.6s–2.2s`) natural outro-tail-to-`0.00s` bridge duration.
 */
export function measureFullTrackBounds(buffer: AudioBuffer): FullTrackBounds {
  const sr = Math.max(1, buffer.sampleRate);
  const totalSamples = buffer.length;
  const rawDurationSec = totalSamples / sr;
  const numChannels = Math.max(1, buffer.numberOfChannels);

  if (totalSamples === 0 || rawDurationSec <= 0.5) {
    return {
      rawDurationSec,
      effectiveEndSec: rawDurationSec,
      trailingSilenceTrimmedSec: 0,
      bridgeSec: Math.max(0.05, rawDurationSec * 0.15),
    };
  }

  const channels: Float32Array[] = [];
  for (let c = 0; c < numChannels; c++) {
    channels.push(buffer.getChannelData(c));
  }

  // Scan backwards in 20ms windows across ONLY the final 0.5s for pure digital silence (< 0.002 RMS)
  const winSamples = Math.max(64, Math.floor(sr * 0.02));
  const maxTailScanSamples = Math.min(
    Math.floor(totalSamples * 0.08),
    Math.floor(sr * 0.5),
  );
  const minSampleFloor = Math.max(0, totalSamples - maxTailScanSamples);
  const PURE_SILENCE_RMS = 0.002;

  let trimmedEndSample = totalSamples;
  for (
    let winEnd = totalSamples;
    winEnd - winSamples >= minSampleFloor;
    winEnd -= winSamples
  ) {
    const winStart = winEnd - winSamples;
    let sumSq = 0;
    for (let c = 0; c < numChannels; c++) {
      const ch = channels[c];
      for (let i = winStart; i < winEnd; i++) {
        const s = ch[i];
        sumSq += s * s;
      }
    }
    const rms = Math.sqrt(sumSq / (winSamples * numChannels));
    if (rms >= PURE_SILENCE_RMS) {
      trimmedEndSample = Math.min(
        totalSamples,
        winEnd + Math.floor(sr * 0.005),
      );
      break;
    }
    trimmedEndSample = winStart;
  }

  const effectiveEndSec = Math.max(0.5, trimmedEndSample / sr);
  const trailingSilenceTrimmedSec = Math.max(
    0,
    rawDurationSec - effectiveEndSec,
  );
  const bridgeSec =
    effectiveEndSec >= 12
      ? Math.min(2.2, Math.max(1.6, effectiveEndSec * 0.06))
      : Math.min(1.6, Math.max(0.2, effectiveEndSec * 0.18));

  return {
    rawDurationSec,
    effectiveEndSec,
    trailingSilenceTrimmedSec,
    bridgeSec,
  };
}

class GameAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfxMaster: GainNode | null = null;
  private bgmMasterGain: GainNode | null = null;
  private bgmEqLow: BiquadFilterNode | null = null;
  private bgmEqMid: BiquadFilterNode | null = null;
  private bgmEqHigh: BiquadFilterNode | null = null;
  private bgmLimiter: DynamicsCompressorNode | null = null;
  private muted = false; // SFX muted
  private volume = 0.75; // SFX master volume, 0..1
  private bgmUserVolume = 0.55; // User BGM slider 0..1
  private bgmDuckFactor = 1.0; // Proportional ducking multiplier 0..1.15
  private voiceUserVolume = 0.9; // Commentator TTS volume 0..1

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('playground-mute', (e: Event) => {
        const customEvent = e as CustomEvent<{muted: boolean}>;
        this.setMuted(customEvent.detail.muted);
      });
      this.attachUnlock();
    }
  }

  // --- Context lifecycle -----------------------------------------------------

  /**
   * Lazily create the AudioContext + separated SFX & BGM 3-band mastering chains.
   * Returns null when Web Audio is unavailable (e.g. during SSR).
   */
  private ensure(): AudioContext | null {
    if (this.ctx) return this.ctx;
    if (typeof window === 'undefined') return null;

    const Ctor =
      window.AudioContext ||
      (window as unknown as {webkitAudioContext?: typeof AudioContext})
        .webkitAudioContext;
    if (!Ctor) {
      console.warn('[audio] Web Audio API not supported');
      return null;
    }

    this.ctx = new Ctor();
    const now = this.ctx.currentTime;

    // 1. Dedicated SFX Bus
    this.master = this.ctx.createGain();
    this.sfxMaster = this.ctx.createGain();
    this.master.gain.setValueAtTime(this.volume, now);
    this.sfxMaster.gain.setValueAtTime(this.muted ? 0 : 1, now);
    this.sfxMaster.connect(this.master);
    this.master.connect(this.ctx.destination);

    // 2. Dedicated BGM 3-Band Studio Mastering & Limiter Bus
    this.bgmEqLow = this.ctx.createBiquadFilter();
    this.bgmEqLow.type = 'lowshelf';
    this.bgmEqLow.frequency.setValueAtTime(95, now);

    this.bgmEqMid = this.ctx.createBiquadFilter();
    this.bgmEqMid.type = 'peaking';
    this.bgmEqMid.frequency.setValueAtTime(2400, now);
    this.bgmEqMid.Q.setValueAtTime(0.9, now);

    this.bgmEqHigh = this.ctx.createBiquadFilter();
    this.bgmEqHigh.type = 'highshelf';
    this.bgmEqHigh.frequency.setValueAtTime(8500, now);

    this.bgmLimiter = this.ctx.createDynamicsCompressor();
    this.bgmLimiter.threshold.setValueAtTime(-3.0, now);
    this.bgmLimiter.knee.setValueAtTime(6.0, now);
    this.bgmLimiter.ratio.setValueAtTime(8.0, now);
    this.bgmLimiter.attack.setValueAtTime(0.003, now);
    this.bgmLimiter.release.setValueAtTime(0.12, now);

    this.bgmMasterGain = this.ctx.createGain();
    const initialBgmGain =
      this.bgmMuted || !this.bgmShouldPlay ? 0 : this.bgmTargetVolume;
    this.bgmMasterGain.gain.setValueAtTime(initialBgmGain, now);

    this.bgmEqLow.connect(this.bgmEqMid);
    this.bgmEqMid.connect(this.bgmEqHigh);
    this.bgmEqHigh.connect(this.bgmLimiter);
    this.bgmLimiter.connect(this.bgmMasterGain);
    this.bgmMasterGain.connect(this.ctx.destination);

    this.applyBgmMasteringEq();
    this.attachUnlock();
    return this.ctx;
  }

  private bgmShouldPlay = true;
  private bgmTargetVolume = 0.55;
  private bgmMuted = false;
  private bgmCurrentUrl = '';
  private bgmCurrentBpm = 128;
  private bgmEnhancerEnabled = true;
  private bgmMasteringPreset:
    | 'STADIUM_PUNCH'
    | 'FESTIVAL_HYPE'
    | 'BROADCAST_CLEAN' = 'STADIUM_PUNCH';

  // Full-Duration Dual-Source Web Audio Studio Loop Engine state
  private bgmUsingWebAudio = false;
  private bgmActivePasses: ScheduledBgmPass[] = [];
  private bgmNextPassId = 1;
  private bgmWebIsPlaying = false;
  private bgmWebPausedOffsetSec = 0;
  private bgmSessionToken = 0;
  private readonly MAX_CACHED_BGM_BUFFERS = 8;
  private bgmDecodedCache: Map<string, CachedFullTrack> = new Map();
  private bgmInFlightLoads: Map<string, Promise<CachedFullTrack | null>> =
    new Map();

  // Clean Full-Duration HTML5 <audio> Startup Fallback state (before AudioContext unlocks)
  private bgmSchedulerTimerId: number | null = null;
  private bgmAutoCycleEnabled = false;
  private bgmAutoCycleTriggeredForRun = false;
  private bgmOnTrackCycleEnd: (() => void) | null = null;

  private applyBgmMasteringEq() {
    if (
      !this.ctx ||
      !this.bgmEqLow ||
      !this.bgmEqMid ||
      !this.bgmEqHigh
    ) {
      return;
    }
    const now = this.ctx.currentTime;
    let lowDb = 0;
    let midDb = 0;
    let highDb = 0;
    if (this.bgmEnhancerEnabled) {
      if (this.bgmMasteringPreset === 'STADIUM_PUNCH') {
        lowDb = 4.2;
        midDb = 2.6;
        highDb = 2.4;
      } else if (this.bgmMasteringPreset === 'FESTIVAL_HYPE') {
        lowDb = 5.5;
        midDb = 1.8;
        highDb = 3.8;
      }
    }
    this.bgmEqLow.gain.setTargetAtTime(lowDb, now, 0.03);
    this.bgmEqMid.gain.setTargetAtTime(midDb, now, 0.03);
    this.bgmEqHigh.gain.setTargetAtTime(highDb, now, 0.03);
  }

  private updateWebAudioMasterGain() {
    if (!this.ctx || !this.bgmMasterGain) return;
    const effectiveGain =
      this.bgmMuted || !this.bgmShouldPlay || this.bgmTargetVolume <= 0
        ? 0
        : Math.max(0, Math.min(1, this.bgmTargetVolume));
    this.bgmMasterGain.gain.setTargetAtTime(
      effectiveGain,
      this.ctx.currentTime,
      0.018,
    );
  }

  private computeWebAudioCurrentTime(): number {
    if (!this.bgmUsingWebAudio) return 0;
    const cached = this.bgmDecodedCache.get(this.bgmCurrentUrl);
    if (
      !this.bgmWebIsPlaying ||
      !this.ctx ||
      !cached ||
      this.bgmActivePasses.length === 0
    ) {
      return this.bgmWebPausedOffsetSec;
    }
    const now = this.ctx.currentTime;
    // Display the primary playing pass all the way until its full effectiveEndSec
    // so the player sees the scrub bar play 0:00 -> 100% end before wrapping to Pass N+1!
    let displayPass = this.bgmActivePasses[0];
    for (const p of this.bgmActivePasses) {
      if (now >= p.startCtx && now <= p.endCtx - 0.08) {
        displayPass = p;
        break;
      }
      if (now >= p.startCtx) {
        displayPass = p;
      }
    }
    const elapsed = Math.max(0, now - displayPass.startCtx);
    return Math.min(
      cached.bounds.rawDurationSec,
      Math.max(0, displayPass.offsetSec + elapsed),
    );
  }

  private stopSinglePass(pass: ScheduledBgmPass, fadeSec = 0.018) {
    if (this.ctx && this.ctx.state === 'running' && fadeSec > 0) {
      try {
        const now = this.ctx.currentTime;
        pass.cutGain.gain.cancelScheduledValues(now);
        pass.cutGain.gain.setValueAtTime(
          Math.max(0.0001, pass.cutGain.gain.value),
          now,
        );
        pass.cutGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        pass.source.stop(now + fadeSec + 0.006);
        window.setTimeout(
          () => {
            try {
              pass.source.disconnect();
              pass.envGain.disconnect();
              pass.cutGain.disconnect();
            } catch {
              // Ignore
            }
          },
          Math.ceil((fadeSec + 0.035) * 1000),
        );
        return;
      } catch {
        // Fallback to immediate stop
      }
    }
    try {
      pass.source.stop();
    } catch {
      // Ignore
    }
    try {
      pass.source.disconnect();
      pass.envGain.disconnect();
      pass.cutGain.disconnect();
    } catch {
      // Ignore
    }
  }

  private stopWebAudioBgmSources(fadeSec = 0.018) {
    const passes = this.bgmActivePasses;
    this.bgmActivePasses = [];
    this.bgmWebIsPlaying = false;
    for (const p of passes) {
      this.stopSinglePass(p, fadeSec);
    }
  }

  /**
   * Schedules one full-duration pass of `cached.buffer` starting at hardware time
   * `whenCtx` from `offsetSec` (`0.00s` on normal & repeat passes) all the way
   * through `cached.bounds.effectiveEndSec` (100% of the song!).
   */
  private createScheduledFullTrackPass(
    cached: CachedFullTrack,
    whenCtx: number,
    offsetSec: number,
    introFadeSec: number,
    useSCurveIntro: boolean,
  ): ScheduledBgmPass | null {
    const ctx = this.ensure();
    if (!ctx || !this.bgmEqLow) return null;

    const effEnd = cached.bounds.effectiveEndSec;
    const clampedOffset = Math.max(
      0,
      Math.min(Math.max(0, effEnd - 0.35), Number.isFinite(offsetSec) ? offsetSec : 0),
    );
    const remSec = Math.max(0.35, effEnd - clampedOffset);
    const passBridgeSec = Math.min(
      cached.bounds.bridgeSec,
      Math.max(0.18, remSec * 0.45),
    );

    const startCtx = Math.max(ctx.currentTime + 0.004, whenCtx);
    const endCtx = startCtx + remSec;
    const bridgeStartCtx = endCtx - passBridgeSec;

    const source = ctx.createBufferSource();
    source.buffer = cached.buffer;
    source.loop = false;

    const envGain = ctx.createGain();
    const cutGain = ctx.createGain();
    cutGain.gain.setValueAtTime(1.0, ctx.currentTime);

    if (useSCurveIntro && introFadeSec >= 0.08) {
      envGain.gain.setValueAtTime(0, ctx.currentTime);
      envGain.gain.setValueCurveAtTime(
        STUDIO_FADE_IN_CURVE,
        startCtx,
        introFadeSec,
      );
    } else if (introFadeSec > 0.002) {
      envGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      envGain.gain.setValueAtTime(0.0001, startCtx);
      envGain.gain.linearRampToValueAtTime(1.0, startCtx + introFadeSec);
    } else {
      envGain.gain.setValueAtTime(1.0, ctx.currentTime);
    }

    source.connect(envGain);
    envGain.connect(cutGain);
    cutGain.connect(this.bgmEqLow);

    const passId = this.bgmNextPassId++;
    const tokenAtStart = this.bgmSessionToken;

    const passObj: ScheduledBgmPass = {
      id: passId,
      source,
      envGain,
      cutGain,
      startCtx,
      offsetSec: clampedOffset,
      effectiveEndSec: effEnd,
      bridgeSec: passBridgeSec,
      bridgeStartCtx,
      endCtx,
      nextScheduled: false,
      outroScheduled: false,
    };

    source.onended = () => {
      this.bgmActivePasses = this.bgmActivePasses.filter((p) => p.id !== passId);
      try {
        source.disconnect();
        envGain.disconnect();
        cutGain.disconnect();
      } catch {
        // Ignore
      }
      if (
        tokenAtStart === this.bgmSessionToken &&
        this.bgmActivePasses.length === 0
      ) {
        this.bgmWebIsPlaying = false;
        if (
          this.bgmAutoCycleEnabled &&
          this.bgmOnTrackCycleEnd &&
          !this.bgmAutoCycleTriggeredForRun
        ) {
          this.bgmAutoCycleTriggeredForRun = true;
          this.bgmOnTrackCycleEnd();
        }
      }
    };

    source.start(startCtx, clampedOffset);
    if (!this.bgmAutoCycleEnabled) {
      // Hardware-level seamless loop so Loop Current Song NEVER cuts off at the end!
      source.loop = true;
      source.loopStart = 0;
      source.loopEnd = effEnd;
    } else {
      source.stop(endCtx + 0.025);
    }
    return passObj;
  }

  private startWebAudioBgmAt(
    cached: CachedFullTrack,
    offsetSec: number,
    fadeInSec = 0.022,
  ): boolean {
    const ctx = this.ensure();
    if (!ctx || !this.bgmEqLow || ctx.state !== 'running') {
      return false;
    }

    this.stopWebAudioBgmSources(0.016);
    cached.lastUsedMs = Date.now();
    this.updateWebAudioMasterGain();

    const firstPass = this.createScheduledFullTrackPass(
      cached,
      ctx.currentTime + 0.005,
      offsetSec,
      fadeInSec,
      false,
    );
    if (!firstPass) return false;

    this.bgmActivePasses.push(firstPass);
    this.bgmWebPausedOffsetSec = firstPass.offsetSec;
    this.bgmWebIsPlaying = true;
    this.bgmUsingWebAudio = true;

    // Immediately evaluate lookahead in case user sought right near the end of the track
    this.scheduleUpcomingFullTrackBridge(cached);
    return true;
  }

  /**
   * Sample-Accurate Dual-Source Full-Track Studio Tail-to-Intro Bridge Scheduler:
   * - Plays 100% of the song from `0.00s` through `effectiveEndSec`.
   * - In `Loop Current Song` mode (`!bgmAutoCycleEnabled`), right at the final `~1.8s`
   *   natural outro tail (`bridgeStartCtx`), applies a smooth equal-power S-curve outro fade
   *   while starting the next full-duration pass at `0.00s` with a matching S-curve intro rise!
   * - In `Continuous 20-Song Radio Mix` mode (`bgmAutoCycleEnabled`), plays 100% through
   *   `effectiveEndSec` and cleanly advances to the next track.
   */
  private scheduleUpcomingFullTrackBridge(cached: CachedFullTrack) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (this.bgmActivePasses.length === 0) return;

    const now = this.ctx.currentTime;
    // Prune any completed pass
    this.bgmActivePasses = this.bgmActivePasses.filter(
      (p) => now <= p.endCtx + 0.08,
    );
    const tailPass = this.bgmActivePasses[this.bgmActivePasses.length - 1];
    if (!tailPass) return;

    if (!this.bgmAutoCycleEnabled) {
      // Hardware source.loop = true handles seamless looping with zero cutoffs or overlaps.
      return;
    } else {
      // Radio Mix mode: let full track play to 100% end with a gentle 0.30s final tail polish
      const declickLead = 0.3;
      const fadeAt = Math.max(now + 0.02, tailPass.endCtx - declickLead);
      if (!tailPass.outroScheduled && now >= fadeAt - 1.2) {
        const dur = Math.max(0.08, tailPass.endCtx - fadeAt);
        try {
          tailPass.envGain.gain.setValueCurveAtTime(
            STUDIO_FADE_OUT_CURVE,
            fadeAt,
            dur,
          );
          tailPass.outroScheduled = true;
        } catch {
          // Ignore
        }
      }
      if (
        this.bgmOnTrackCycleEnd &&
        !this.bgmAutoCycleTriggeredForRun &&
        now >= tailPass.endCtx - 0.08
      ) {
        this.bgmAutoCycleTriggeredForRun = true;
        this.bgmOnTrackCycleEnd();
      }
    }
  }

  private evictBgmCacheIfNeeded(preserveUrl: string) {
    if (this.bgmDecodedCache.size <= this.MAX_CACHED_BGM_BUFFERS) return;
    let oldestKey = '';
    let oldestTime = Infinity;
    this.bgmDecodedCache.forEach((entry, key) => {
      if (key === preserveUrl || key === this.bgmCurrentUrl) return;
      if (entry.lastUsedMs < oldestTime) {
        oldestTime = entry.lastUsedMs;
        oldestKey = key;
      }
    });
    if (oldestKey) {
      this.bgmDecodedCache.delete(oldestKey);
    }
  }

  private preloadAndAnalyzeBgm(url: string): Promise<CachedFullTrack | null> {
    if (!url || typeof window === 'undefined' || typeof fetch !== 'function') {
      return Promise.resolve(null);
    }
    const existing = this.bgmDecodedCache.get(url);
    if (existing) {
      existing.lastUsedMs = Date.now();
      return Promise.resolve(existing);
    }
    const inflight = this.bgmInFlightLoads.get(url);
    if (inflight) return inflight;

    const task = fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then(async (arrayBuf) => {
        const ctx = this.ensure();
        if (!ctx) return null;
        const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
        const bounds = measureFullTrackBounds(decoded);
        const entry: CachedFullTrack = {
          url,
          buffer: decoded,
          bounds,
          lastUsedMs: Date.now(),
        };
        this.bgmDecodedCache.set(url, entry);
        this.evictBgmCacheIfNeeded(url);

        // Seamlessly take over at the exact matching currentTime if AudioContext is running!
        this.tryUpgradeHtmlDeckToWebAudio();
        return entry;
      })
      .catch(() => null)
      .finally(() => {
        this.bgmInFlightLoads.delete(url);
      });

    this.bgmInFlightLoads.set(url, task);
    return task;
  }

  /**
   * Seamlessly hands over playback from the initial HTML5 `<audio>` element to
   * the full-duration Web Audio dual-source loop scheduler at the exact matching
   * `currentTime` without resetting, chopping, or hiccupping.
   */
  private tryUpgradeHtmlDeckToWebAudio(): boolean {
    if (this.bgmUsingWebAudio) return true;
    if (typeof document !== 'undefined' && document.hidden) {
      return false;
    }
    if (
      !this.bgmCurrentUrl ||
      !this.bgmShouldPlay ||
      this.bgmMuted ||
      this.bgmTargetVolume <= 0
    ) {
      return false;
    }
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return false;

    const cached = this.bgmDecodedCache.get(this.bgmCurrentUrl);
    if (!cached) return false;

    const {deckA, deckB} = this.getBgmDecks();
    const htmlCurrentTime =
      deckA && Number.isFinite(deckA.currentTime) ? deckA.currentTime : 0;
    const htmlWasPlaying = Boolean(deckA && !deckA.paused);
    // Never hijack an already-playing HTML5 <audio> element mid-song (prevents audible freeze/stutter)!
    if (htmlWasPlaying && htmlCurrentTime > 0.25) {
      return false;
    }

    const tokenAtHandover = this.bgmSessionToken;
    const started = this.startWebAudioBgmAt(
      cached,
      htmlCurrentTime,
      htmlWasPlaying ? 0.025 : 0.018,
    );
    if (!started) return false;

    const silenceHtmlDecks = () => {
      if (tokenAtHandover !== this.bgmSessionToken || !this.bgmUsingWebAudio) {
        return;
      }
      try {
        if (deckA) {
          deckA.pause();
          deckA.volume = 0;
        }
        if (deckB) {
          deckB.pause();
          deckB.volume = 0;
        }
      } catch {
        // Ignore
      }
    };

    if (htmlWasPlaying && typeof window !== 'undefined') {
      window.setTimeout(silenceHtmlDecks, 22);
    } else {
      silenceHtmlDecks();
    }
    return true;
  }

  /**
   * Resolves the HTML5 `<audio>` element (`deckA`) for instant zero-click page-load playback.
   * Plays 100% of the full track duration (`deckA.loop = !bgmAutoCycleEnabled`) — NEVER chopping
   * `currentTime` early or jumping to the middle of the song!
   */
  private getBgmDecks(): {
    deckA: HTMLAudioElement | null;
    deckB: HTMLAudioElement | null;
  } {
    if (typeof document === 'undefined') {
      return {deckA: null, deckB: null};
    }
    const deckA =
      document.querySelector<HTMLAudioElement>('audio[data-bgm-deck="A"]') ||
      document.querySelector<HTMLAudioElement>('audio[data-bgm-player="true"]');
    const deckB = document.querySelector<HTMLAudioElement>(
      'audio[data-bgm-deck="B"]',
    );

    if (deckA && deckA.dataset.fullTrackBound !== '1') {
      deckA.dataset.fullTrackBound = '1';
      deckA.loop = !this.bgmAutoCycleEnabled;

      deckA.addEventListener('ended', () => {
        if (this.bgmUsingWebAudio) return;
        const effectiveMute =
          this.bgmMuted ||
          this.bgmTargetVolume <= 0 ||
          !this.bgmShouldPlay ||
          !this.bgmCurrentUrl;
        if (effectiveMute) return;

        if (this.bgmAutoCycleEnabled && this.bgmOnTrackCycleEnd) {
          if (!this.bgmAutoCycleTriggeredForRun) {
            this.bgmAutoCycleTriggeredForRun = true;
            this.bgmOnTrackCycleEnd();
          }
          return;
        }

        try {
          deckA.currentTime = 0;
          deckA.loop = true;
          deckA.muted = false;
          deckA.volume = this.bgmTargetVolume;
          void deckA.play().catch(() => {});
        } catch {
          // Ignore
        }
      });

      deckA.addEventListener('stalled', () => {
        if (
          !this.bgmUsingWebAudio &&
          this.bgmShouldPlay &&
          !this.bgmMuted &&
          this.bgmTargetVolume > 0 &&
          deckA.paused &&
          this.bgmCurrentUrl
        ) {
          void deckA.play().catch(() => {});
        }
      });
    }

    if (deckA) {
      deckA.loop = !this.bgmAutoCycleEnabled;
    }

    return {deckA, deckB};
  }

  private ensureBgmSchedulerWatcher() {
    if (this.bgmSchedulerTimerId !== null || typeof window === 'undefined') {
      return;
    }
    this.bgmSchedulerTimerId = window.setInterval(() => {
      this.tickBgmScheduler();
    }, 60);
  }

  private tickBgmScheduler() {
    if (typeof document === 'undefined' || document.hidden) return;

    const effectiveMute =
      this.bgmMuted ||
      this.bgmTargetVolume <= 0 ||
      !this.bgmShouldPlay ||
      !this.bgmCurrentUrl;

    if (effectiveMute) return;

    // 1. Seamlessly upgrade from HTML5 <audio> to Web Audio once unlocked & decoded
    if (!this.bgmUsingWebAudio) {
      this.tryUpgradeHtmlDeckToWebAudio();
    }

    // 2. Web Audio Full-Duration Dual-Source Studio Bridge Scheduler
    if (this.bgmUsingWebAudio) {
      const cached = this.bgmDecodedCache.get(this.bgmCurrentUrl);
      if (!cached) {
        this.bgmUsingWebAudio = false;
        return;
      }
      if (!this.bgmWebIsPlaying && this.ctx?.state === 'running') {
        this.startWebAudioBgmAt(cached, this.bgmWebPausedOffsetSec, 0.022);
        return;
      }
      this.scheduleUpcomingFullTrackBridge(cached);
      return;
    }

    // 3. Clean Full-Duration <audio> Fallback (0.00s -> 100% full duration, zero mid-song cuts!)
    const {deckA, deckB} = this.getBgmDecks();
    if (!deckA) return;
    deckA.loop = !this.bgmAutoCycleEnabled;
    deckA.muted = false;
    if (Math.abs(deckA.volume - this.bgmTargetVolume) > 0.01) {
      deckA.volume = this.bgmTargetVolume;
    }
    if (deckB && !deckB.paused) {
      deckB.pause();
      deckB.volume = 0;
    }
    if (deckA.paused && deckA.readyState >= 2) {
      void deckA.play().catch(() => {});
    }
  }

  /**
   * Returns live full-duration playback telemetry from Web Audio or HTML5 `<audio>`.
   */
  getBgmPlaybackState(): {
    isPlaying: boolean;
    currentTime: number;
    duration: number;
    isSeamlessWebAudio?: boolean;
  } {
    const cached = this.bgmDecodedCache.get(this.bgmCurrentUrl);
    if (this.bgmUsingWebAudio && cached) {
      return {
        isPlaying: Boolean(
          this.bgmWebIsPlaying &&
            this.bgmShouldPlay &&
            !this.bgmMuted &&
            this.bgmTargetVolume > 0,
        ),
        currentTime: this.computeWebAudioCurrentTime(),
        duration: cached.bounds.rawDurationSec,
        isSeamlessWebAudio: true,
      };
    }

    const {deckA} = this.getBgmDecks();
    const isPlaying = Boolean(deckA && !deckA.paused);
    const currentTime =
      deckA && Number.isFinite(deckA.currentTime) ? deckA.currentTime : 0;
    const duration =
      cached?.bounds.rawDurationSec ||
      (deckA && Number.isFinite(deckA.duration) && deckA.duration > 0
        ? deckA.duration
        : 0);
    return {
      isPlaying,
      currentTime,
      duration,
      isSeamlessWebAudio: false,
    };
  }

  /**
   * Sets continuous Background Music (BGM) volume (0.00 to 1.00) in real time,
   * controlling BOTH the Web Audio BGM master `GainNode` and `<audio>` fallback deck.
   */
  setBgmVolume(vol: number) {
    if (!Number.isFinite(vol)) return;
    this.bgmUserVolume = Math.max(0, Math.min(1, vol));
    this.bgmTargetVolume = Math.max(
      0,
      Math.min(1, this.bgmUserVolume * this.bgmDuckFactor),
    );
    this.updateWebAudioMasterGain();

    if (this.bgmUsingWebAudio) {
      if (this.bgmUserVolume > 0 && !this.bgmMuted && this.bgmShouldPlay) {
        const cached = this.bgmDecodedCache.get(this.bgmCurrentUrl);
        if (cached && !this.bgmWebIsPlaying && this.ctx?.state === 'running') {
          this.startWebAudioBgmAt(cached, this.bgmWebPausedOffsetSec, 0.022);
        }
      }
      return;
    }

    const {deckA, deckB} = this.getBgmDecks();
    const shouldMute = this.bgmMuted || this.bgmUserVolume <= 0;
    try {
      if (shouldMute) {
        if (deckA) {
          deckA.muted = true;
          deckA.volume = 0;
        }
        if (deckB) {
          deckB.muted = true;
          deckB.volume = 0;
        }
      } else if (deckA) {
        deckA.muted = false;
        deckA.volume = this.bgmTargetVolume;
      }
    } catch {
      // Ignore DOM errors
    }
  }

  getBgmVolume(): number {
    return this.bgmUserVolume;
  }

  /**
   * Sets continuous Match & Stadium SFX volume (0.00 to 1.00) in real time.
   */
  setSfxVolume(vol: number) {
    if (!Number.isFinite(vol)) return;
    this.setVolume(vol);
  }

  getSfxVolume(): number {
    return this.volume;
  }

  /**
   * Sets continuous Commentator Voice-Over (TTS) volume (0.00 to 1.00) in real time.
   */
  setVoiceVolume(vol: number) {
    if (!Number.isFinite(vol)) return;
    this.voiceUserVolume = Math.max(0, Math.min(1, vol));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('fffc-voice-volume', {
          detail: {volume: this.voiceUserVolume},
        }),
      );
    }
  }

  getVoiceVolume(): number {
    return this.voiceUserVolume;
  }

  /**
   * Immediately starts or resumes full-duration BGM playback WITHOUT resetting
   * `currentTime` if the active track is already playing.
   */
  startBGM(volume?: number, muted?: boolean) {
    if (typeof volume === 'number' && Number.isFinite(volume)) {
      this.bgmTargetVolume = Math.max(0, Math.min(1, volume));
    } else {
      this.bgmTargetVolume = Math.max(
        0,
        Math.min(1, this.bgmUserVolume * this.bgmDuckFactor),
      );
    }
    if (typeof muted === 'boolean') {
      this.bgmMuted = muted;
    }
    this.bgmShouldPlay = !this.bgmMuted;
    this.ensureBgmSchedulerWatcher();
    this.updateWebAudioMasterGain();

    if (this.bgmUsingWebAudio) {
      const cached = this.bgmDecodedCache.get(this.bgmCurrentUrl);
      if (
        cached &&
        !this.bgmWebIsPlaying &&
        !this.bgmMuted &&
        this.bgmTargetVolume > 0 &&
        this.ctx?.state === 'running'
      ) {
        this.startWebAudioBgmAt(cached, this.bgmWebPausedOffsetSec, 0.022);
      }
      return;
    }

    if (this.tryUpgradeHtmlDeckToWebAudio()) {
      return;
    }

    const {deckA, deckB} = this.getBgmDecks();
    try {
      if (deckA) {
        const effectiveMute = this.bgmMuted || this.bgmTargetVolume <= 0;
        if (effectiveMute) {
          deckA.muted = true;
          deckA.volume = 0;
          if (deckB) {
            deckB.muted = true;
            deckB.volume = 0;
          }
          return;
        }
        deckA.loop = !this.bgmAutoCycleEnabled;
        deckA.muted = false;
        deckA.volume = this.bgmTargetVolume;
        const activeSrc = deckA.getAttribute('src') || this.bgmCurrentUrl;
        if (activeSrc && !this.bgmCurrentUrl) {
          this.bgmCurrentUrl = activeSrc;
        }
        if (activeSrc) {
          void this.preloadAndAnalyzeBgm(activeSrc);
        }
        if (this.bgmShouldPlay && deckA.paused && activeSrc) {
          void deckA.play().catch(() => {});
        }
      }
    } catch {
      // Ignore DOM query errors
    }
  }

  /**
   * Synchronizes Full-Duration `<audio>` Startup + Sample-Accurate Dual-Source Web Audio Loop Engine.
   * Preserves continuous playback across UI/mode transitions (`url === bgmCurrentUrl` never reloads).
   */
  syncBGM(opts: {
    url?: string;
    bpm?: number;
    shouldPlay: boolean;
    volume: number;
    muted: boolean;
    duckFactor?: number;
    autoCycle?: boolean;
    enhancerEnabled?: boolean;
    masteringPreset?: 'STADIUM_PUNCH' | 'FESTIVAL_HYPE' | 'BROADCAST_CLEAN';
    onTrackCycleEnd?: () => void;
  }) {
    this.bgmShouldPlay = opts.shouldPlay;
    if (typeof opts.bpm === 'number' && Number.isFinite(opts.bpm)) {
      this.bgmCurrentBpm = opts.bpm;
    }
    if (typeof opts.duckFactor === 'number' && Number.isFinite(opts.duckFactor)) {
      this.bgmDuckFactor = Math.max(0, Math.min(1.2, opts.duckFactor));
    }
    if (typeof opts.enhancerEnabled === 'boolean') {
      this.bgmEnhancerEnabled = opts.enhancerEnabled;
    }
    if (opts.masteringPreset) {
      this.bgmMasteringPreset = opts.masteringPreset;
    }
    const prevAutoCycle = this.bgmAutoCycleEnabled;
    if (typeof opts.autoCycle === 'boolean') {
      this.bgmAutoCycleEnabled = opts.autoCycle;
    }
    if (opts.onTrackCycleEnd !== undefined) {
      this.bgmOnTrackCycleEnd = opts.onTrackCycleEnd || null;
    }
    this.bgmTargetVolume = Math.max(0, Math.min(1, opts.volume));
    this.bgmMuted = opts.muted;

    this.applyBgmMasteringEq();
    this.updateWebAudioMasterGain();
    this.ensureBgmSchedulerWatcher();

    // If user toggled from Loop Song -> Radio Mix before a pre-scheduled repeat pass began, cancel the queued repeat pass
    if (
      !prevAutoCycle &&
      this.bgmAutoCycleEnabled &&
      this.bgmUsingWebAudio &&
      this.ctx &&
      this.bgmActivePasses.length > 1
    ) {
      const queuedNext = this.bgmActivePasses[this.bgmActivePasses.length - 1];
      if (this.ctx.currentTime < queuedNext.startCtx - 0.02) {
        this.bgmActivePasses.pop();
        this.stopSinglePass(queuedNext, 0);
        const cur = this.bgmActivePasses[this.bgmActivePasses.length - 1];
        if (cur) cur.nextScheduled = false;
      }
    }

    const {deckA, deckB} = this.getBgmDecks();
    const nextUrl =
      opts.url !== undefined
        ? opts.url
        : this.bgmCurrentUrl || deckA?.getAttribute('src') || '';

    try {
      // --- Track Changed ---
      if (opts.url !== undefined && nextUrl !== this.bgmCurrentUrl) {
        this.bgmSessionToken += 1;
        this.bgmCurrentUrl = nextUrl;
        this.bgmAutoCycleTriggeredForRun = false;
        this.bgmWebPausedOffsetSec = 0;

        this.stopWebAudioBgmSources(0.018);
        this.bgmUsingWebAudio = false;

        if (deckB) {
          deckB.pause();
          deckB.volume = 0;
          deckB.removeAttribute('src');
        }
        if (deckA) {
          deckA.pause();
          deckA.volume = 0;
        }

        if (!nextUrl) {
          if (deckA) deckA.removeAttribute('src');
          return;
        }

        const effectiveMute =
          this.bgmMuted || this.bgmTargetVolume <= 0 || !this.bgmShouldPlay;

        // Fast-path: if AudioContext is running and this track is already decoded in cache,
        // play 100% full duration from 0.00s directly on Web Audio!
        const cached = this.bgmDecodedCache.get(nextUrl);
        if (cached && this.ctx?.state === 'running') {
          if (!effectiveMute) {
            this.startWebAudioBgmAt(cached, 0, 0.02);
          } else {
            this.bgmUsingWebAudio = true;
          }
          return;
        }

        // Instant zero-click startup on <audio> at 0.00s with full-duration loop while decoding!
        if (deckA) {
          deckA.src = nextUrl;
          deckA.loop = !this.bgmAutoCycleEnabled;
          deckA.load();
          deckA.muted = effectiveMute;
          deckA.volume = effectiveMute ? 0 : this.bgmTargetVolume;
          if (!effectiveMute) {
            void deckA.play().catch(() => {});
          }
        }
        void this.preloadAndAnalyzeBgm(nextUrl);
        return;
      }

      // --- Same Track URL: Preserve Playback Position ---
      if (nextUrl) {
        void this.preloadAndAnalyzeBgm(nextUrl);
      }

      const effectiveMute =
        this.bgmMuted || this.bgmTargetVolume <= 0 || !nextUrl;

      if (this.bgmUsingWebAudio) {
        if (!this.bgmShouldPlay || effectiveMute) {
          if (this.bgmWebIsPlaying) {
            this.bgmWebPausedOffsetSec = this.computeWebAudioCurrentTime();
            this.stopWebAudioBgmSources(0.018);
          }
        } else if (!this.bgmWebIsPlaying) {
          const cached = this.bgmDecodedCache.get(nextUrl);
          if (cached && this.ctx?.state === 'running') {
            this.startWebAudioBgmAt(cached, this.bgmWebPausedOffsetSec, 0.022);
          }
        } else {
          const cached = this.bgmDecodedCache.get(nextUrl);
          if (cached) {
            this.scheduleUpcomingFullTrackBridge(cached);
          }
        }
        return;
      }

      if (
        !effectiveMute &&
        this.bgmShouldPlay &&
        this.tryUpgradeHtmlDeckToWebAudio()
      ) {
        return;
      }

      if (!deckA) return;
      deckA.loop = !this.bgmAutoCycleEnabled;
      if (!this.bgmShouldPlay || effectiveMute) {
        if (!deckA.paused) deckA.pause();
        if (deckB && !deckB.paused) deckB.pause();
        deckA.muted = effectiveMute;
        if (deckB) deckB.muted = effectiveMute;
      } else {
        deckA.muted = false;
        deckA.volume = this.bgmTargetVolume;
        if (deckB && !deckB.paused) {
          deckB.pause();
          deckB.volume = 0;
        }
        if (deckA.paused) {
          void deckA.play().catch(() => {});
        }
      }
    } catch {
      // Ignore DOM errors
    }
  }

  /**
   * Seeks the active Web Audio or HTML5 BGM track anywhere across `0.00s..duration` smoothly.
   */
  seekBGM(seconds: number) {
    if (!Number.isFinite(seconds)) return;
    if (this.bgmUsingWebAudio) {
      const cached = this.bgmDecodedCache.get(this.bgmCurrentUrl);
      if (cached) {
        const clampedSec = Math.max(
          0,
          Math.min(Math.max(0, cached.bounds.effectiveEndSec - 0.35), seconds),
        );
        this.bgmWebPausedOffsetSec = clampedSec;
        if (
          this.bgmShouldPlay &&
          !this.bgmMuted &&
          this.bgmTargetVolume > 0 &&
          this.ctx?.state === 'running'
        ) {
          this.startWebAudioBgmAt(cached, clampedSec, 0.02);
        }
        return;
      }
    }

    if (typeof document === 'undefined') return;
    try {
      const {deckA, deckB} = this.getBgmDecks();
      if (deckB && !deckB.paused) {
        deckB.pause();
        deckB.volume = 0;
      }
      if (deckA && deckA.readyState >= 1) {
        const maxSeek =
          Number.isFinite(deckA.duration) && deckA.duration > 0.5
            ? Math.max(0, deckA.duration - 0.35)
            : seconds;
        deckA.currentTime = Math.max(0, Math.min(maxSeek, seconds));
        deckA.volume =
          this.bgmMuted || this.bgmTargetVolume <= 0 ? 0 : this.bgmTargetVolume;
      }
    } catch {
      // Ignore seek errors before metadata is ready
    }
  }

  /** Resume context on user gestures and upgrade active <audio> BGM to Web Audio. */
  private attachUnlock() {
    if (typeof window === 'undefined') return;
    const retryBgmOnly = () => {
      if (typeof document === 'undefined') return;
      if (document.hidden) {
        if (this.bgmUsingWebAudio && this.bgmWebIsPlaying) {
          this.bgmWebPausedOffsetSec = this.computeWebAudioCurrentTime();
          this.stopWebAudioBgmSources(0.015);
        }
        const {deckA, deckB} = this.getBgmDecks();
        if (deckA && !deckA.paused) deckA.pause();
        if (deckB && !deckB.paused) deckB.pause();
        return;
      }
      if (this.bgmShouldPlay && !this.bgmMuted) {
        this.startBGM(this.bgmTargetVolume, this.bgmMuted);
      }
    };
    const unlock = () => {
      if (!this.bgmUsingWebAudio && this.bgmShouldPlay && !this.bgmMuted) {
        this.startBGM(this.bgmTargetVolume, this.bgmMuted);
      }
      const ctx = this.ensure();
      if (ctx && ctx.state === 'suspended') {
        void ctx
          .resume()
          .then(() => {
            this.tryUpgradeHtmlDeckToWebAudio();
          })
          .catch(() => {});
      } else if (ctx && ctx.state === 'running') {
        this.tryUpgradeHtmlDeckToWebAudio();
      }
    };
    window.addEventListener('pointermove', retryBgmOnly, {passive: true});
    window.addEventListener('focus', retryBgmOnly, {passive: true});
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', retryBgmOnly);
    }
    window.addEventListener('pointerdown', unlock, {passive: true});
    window.addEventListener('pointerup', unlock, {passive: true});
    window.addEventListener('click', unlock, {passive: true});
    window.addEventListener('keydown', unlock, {passive: true});
    window.addEventListener('touchstart', unlock, {passive: true});
    window.addEventListener('touchend', unlock, {passive: true});
  }

  /** Manually resume the context — call from a click handler if needed. */
  resume() {
    const ctx = this.ensure();
    if (ctx && ctx.state === 'suspended') {
      void ctx
        .resume()
        .then(() => {
          this.tryUpgradeHtmlDeckToWebAudio();
        })
        .catch(() => {});
    } else {
      this.tryUpgradeHtmlDeckToWebAudio();
    }
    if (this.bgmShouldPlay && !this.bgmMuted && this.bgmTargetVolume > 0) {
      this.startBGM(this.bgmTargetVolume, this.bgmMuted);
    }
  }

  /** Prepare to play a one-shot. Returns null when muted or unavailable. */
  private begin(): Beat | null {
    const ctx = this.ensure();
    const out = this.sfxMaster;
    if (this.bgmShouldPlay && !this.bgmMuted && this.bgmTargetVolume > 0) {
      this.startBGM(this.bgmTargetVolume, this.bgmMuted);
    }
    if (!ctx || !out || this.muted) return null;
    if (ctx.state === 'suspended') void ctx.resume().catch(() => {});
    return {ctx, out, now: ctx.currentTime};
  }

  // --- Master controls -------------------------------------------------------

  /** Set master volume (0..1). Affects SFX smoothly with zero zipper noise. */
  setVolume(v: number) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(
        this.volume,
        this.ctx.currentTime,
        0.015,
      );
    }
  }

  /** Toggle global SFX mute. Returns the new muted state. */
  toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.sfxMaster && this.ctx) {
      this.sfxMaster.gain.setValueAtTime(muted ? 0 : 1, this.ctx.currentTime);
    }
  }

  getMuteState(): boolean {
    return this.muted;
  }

  // --- Synthesis helpers -----------------------------------------------------

  /** Schedule one enveloped oscillator. */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private blip(
    b: Beat,
    at: number,
    o: {
      freq: number;
      freqTo?: number;
      dur: number;
      type?: OscillatorType;
      gain?: number;
      glide?: 'exp' | 'lin';
    },
  ) {
    const {ctx, out} = b;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = o.type ?? 'square';
    osc.frequency.setValueAtTime(o.freq, at);
    if (o.freqTo !== undefined) {
      if ((o.glide ?? 'exp') === 'lin') {
        osc.frequency.linearRampToValueAtTime(o.freqTo, at + o.dur);
      } else {
        // Exponential ramps cannot target 0.
        osc.frequency.exponentialRampToValueAtTime(
          Math.max(1, o.freqTo),
          at + o.dur,
        );
      }
    }

    const peak = o.gain ?? 0.15;
    g.gain.setValueAtTime(peak, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + o.dur);

    osc.connect(g);
    g.connect(out);
    osc.start(at);
    osc.stop(at + o.dur + 0.02);
  }

  /** Schedule a filtered white-noise burst (impacts, explosions). */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private noiseBurst(
    b: Beat,
    at: number,
    o: {dur: number; gain?: number; from?: number; to?: number},
  ) {
    const {ctx, out} = b;
    const len = Math.max(1, Math.floor(ctx.sampleRate * o.dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(o.from ?? 1000, at);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(1, o.to ?? 80),
      at + o.dur,
    );

    const g = ctx.createGain();
    g.gain.setValueAtTime(o.gain ?? 0.18, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + o.dur);

    src.connect(filter);
    filter.connect(g);
    g.connect(out);
    src.start(at);
    src.stop(at + o.dur);
  }

  /** Small random multiplier so rapid-fire sounds don't feel robotic. */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  private vary(amount = 0.05): number {
    return 1 + (Math.random() * 2 - 1) * amount;
  }

  // --- Sound effects ---------------------------------------------------------

  /** Generic one-shot tone — escape hatch for custom blips. */
  playTone(o: {
    type?: OscillatorType;
    freq: number;
    freqTo?: number;
    dur?: number;
    gain?: number;
  }) {
    const b = this.begin();
    if (!b) return;
    this.blip(b, b.now, {
      type: o.type,
      freq: o.freq,
      freqTo: o.freqTo,
      dur: o.dur ?? 0.15,
      gain: o.gain,
    });
  }

  playGunshotBlast() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'sine', freq: 120 * v, freqTo: 40 * v, dur: 0.15, gain: 0.2 });
    this.noiseBurst(b, b.now, { dur: 0.08, gain: 0.15, from: 4000 * v, to: 1000 * v });
  }

  playFootstepWood() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'triangle', freq: 180 * v, freqTo: 60 * v, dur: 0.09, gain: 0.1 });
    this.noiseBurst(b, b.now, { dur: 0.04, gain: 0.05, from: 800, to: 300 });
  }

  playHoverMicroTone() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary(0.02);
    this.blip(b, b.now, { type: 'sine', freq: 880 * v, dur: 0.03, gain: 0.05 });
  }

  /** Crisp, punchy leather football pass pop & turf thud */
  playBallKickPass() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary(0.06);
    this.blip(b, b.now, { type: 'sine', freq: 175 * v, freqTo: 48 * v, dur: 0.14, gain: 0.28 });
    this.blip(b, b.now, { type: 'triangle', freq: 260 * v, freqTo: 70 * v, dur: 0.08, gain: 0.16 });
    this.noiseBurst(b, b.now, { dur: 0.075, gain: 0.14, from: 950, to: 120 });
  }

  /** Powerful concussive shot strike with leather snap and bass punch */
  playBallShotStrike() {
    hapticShot();
    const b = this.begin();
    if (!b) return;
    const v = this.vary(0.05);
    this.blip(b, b.now, { type: 'sine', freq: 210 * v, freqTo: 36 * v, dur: 0.21, gain: 0.36 });
    this.blip(b, b.now, { type: 'triangle', freq: 340 * v, freqTo: 55 * v, dur: 0.13, gain: 0.24 });
    this.noiseBurst(b, b.now, { dur: 0.13, gain: 0.24, from: 2600 * v, to: 160 * v });
  }

  /** Dynamic stadium audience cheering wave during attacks or chants */
  playCrowdCheerWave() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary(0.08);
    this.noiseBurst(b, b.now, { dur: 0.65, gain: 0.16, from: 1500 * v, to: 520 * v });
    this.blip(b, b.now + 0.04, { type: 'triangle', freq: 392 * v, freqTo: 440 * v, dur: 0.42, gain: 0.06 });
    this.blip(b, b.now + 0.12, { type: 'sine', freq: 523.25 * v, freqTo: 587.33 * v, dur: 0.38, gain: 0.05 });
  }

  /** Stadium crowd collective gasp & groan on woodwork clangs, big saves, or near-misses */
  playCrowdNearMissGasp() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary(0.05);
    this.noiseBurst(b, b.now, { dur: 0.55, gain: 0.2, from: 2200 * v, to: 360 * v });
    this.blip(b, b.now, { type: 'sawtooth', freq: 320 * v, freqTo: 185 * v, dur: 0.45, gain: 0.08 });
    this.blip(b, b.now + 0.04, { type: 'triangle', freq: 440 * v, freqTo: 240 * v, dur: 0.45, gain: 0.07 });
  }

  /** Massive stadium crowd roar + player celebration cheers & brass horns when a goal is scored! */
  playCrowdGoalRoarAndCelebration() {
    hapticGoal();
    const b = this.begin();
    if (!b) return;
    const v = this.vary(0.04);
    // Multi-layered stadium crowd roar swells
    this.noiseBurst(b, b.now, { dur: 1.25, gain: 0.28, from: 2800, to: 650 });
    this.noiseBurst(b, b.now + 0.22, { dur: 1.15, gain: 0.24, from: 2100, to: 480 });
    // Triumphant terrace celebration brass & player cheer harmonics
    const fanfare = [523.25, 659.25, 783.99, 1046.5];
    fanfare.forEach((freq, idx) => {
      this.blip(b, b.now + idx * 0.09, {
        type: 'sawtooth',
        freq: freq * v,
        dur: 0.45,
        gain: 0.09,
      });
      this.blip(b, b.now + idx * 0.09, {
        type: 'triangle',
        freq: freq * 0.5 * v,
        dur: 0.48,
        gain: 0.08,
      });
    });
  }
  playRetroJump() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'square', freq: 150 * v, freqTo: 600 * v, dur: 0.15, gain: 0.1 });
  }

  playFootstepStone() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.noiseBurst(b, b.now, { dur: 0.05, gain: 0.08, from: 1000 * v, to: 600 * v });
    this.blip(b, b.now, { type: 'triangle', freq: 300 * v, dur: 0.03, gain: 0.04 });
  }

  playChiptuneExplosion() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.noiseBurst(b, b.now, { dur: 0.4, gain: 0.2, from: 1000, to: 100 });
    this.blip(b, b.now, { type: 'triangle', freq: 160 * v, freqTo: 30 * v, dur: 0.35, gain: 0.25 });
  }

  playSwordClash() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'sine', freq: 2800 * v, dur: 0.25, gain: 0.05 });
    this.blip(b, b.now, { type: 'sine', freq: 3420 * v, dur: 0.2, gain: 0.04 });
    this.blip(b, b.now, { type: 'sine', freq: 4150 * v, dur: 0.15, gain: 0.03 });
    this.blip(b, b.now, { type: 'sine', freq: 4980 * v, dur: 0.1, gain: 0.02 });
    this.noiseBurst(b, b.now, { dur: 0.08, gain: 0.08, from: 3000, to: 800 });
  }
  playCrispClick() {
    hapticMenuTap();
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'sine', freq: 1200 * v, dur: 0.015, gain: 0.1 });
  }

  playConfirmSelect() {
    hapticMenuTap();
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'sine', freq: 523.25 * v, dur: 0.1, gain: 0.08 });
    this.blip(b, b.now + 0.08, { type: 'sine', freq: 783.99 * v, dur: 0.15, gain: 0.1 });
  }

  playErrorBuzz() {
    hapticError();
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'sawtooth', freq: 150 * v, dur: 0.2, gain: 0.08 });
    this.blip(b, b.now, { type: 'sawtooth', freq: 159 * v, dur: 0.2, gain: 0.08 });
  }

  playJumpLandingThud() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'sine', freq: 140 * v, freqTo: 35 * v, dur: 0.16, gain: 0.15 });
    this.noiseBurst(b, b.now, { dur: 0.12, gain: 0.08, from: 300, to: 60 });
  }

  playMeleePunch() {
    hapticTackle();
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'triangle', freq: 140 * v, freqTo: 30 * v, dur: 0.15, gain: 0.18 });
    this.noiseBurst(b, b.now, { dur: 0.08, gain: 0.1, from: 600, to: 80 });
  }

  playShieldBlock() {
    hapticTackle();
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'sine', freq: 100 * v, freqTo: 30 * v, dur: 0.2, gain: 0.2 });
    this.noiseBurst(b, b.now, { dur: 0.15, gain: 0.12, from: 500, to: 100 });
  }

  playCoinPickup() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    this.blip(b, b.now, { type: 'square', freq: 987.77 * v, dur: 0.1, gain: 0.08 });
    this.blip(b, b.now + 0.08, { type: 'square', freq: 1318.51 * v, dur: 0.2, gain: 0.08 });
  }

  playPowerupChime() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    notes.forEach((freq, i) => {
      this.blip(b, b.now + i * 0.06, { type: 'sine', freq: freq * v, dur: 0.15, gain: 0.06 });
    });
  }

  playVictoryFanfare() {
    hapticVictory();
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    const notes = [261.63, 329.63, 392.00, 523.25];
    notes.forEach((freq, i) => {
      this.blip(b, b.now + i * 0.1, { type: 'sawtooth', freq: freq * v, dur: 0.4, gain: 0.06 });
      this.blip(b, b.now + i * 0.1, { type: 'sine', freq: freq * v, dur: 0.4, gain: 0.04 });
    });
    const chordTime = notes.length * 0.1;
    notes.forEach((freq) => {
      this.blip(b, b.now + chordTime, { type: 'triangle', freq: freq * v, dur: 0.8, gain: 0.06 });
    });
  }

  playDefeatMotif() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    const notes = [311.13, 261.63, 246.94, 196.00];
    notes.forEach((freq, i) => {
      this.blip(b, b.now + i * 0.15, { type: 'sawtooth', freq: freq * v, dur: 0.3, gain: 0.08 });
      this.blip(b, b.now + i * 0.15, { type: 'sine', freq: freq * 0.5 * v, dur: 0.35, gain: 0.06 });
    });
  }

  playLevelUpStinger() {
    const b = this.begin();
    if (!b) return;
    const v = this.vary();
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, i) => {
      this.blip(b, b.now + i * 0.07, { type: 'sine', freq: freq * v, dur: 0.25, gain: 0.06 });
    });
    const tailTime = notes.length * 0.07;
    this.noiseBurst(b, b.now + tailTime, { dur: 0.8, gain: 0.05, from: 3000, to: 6000 });
    for (let i = 0; i < 5; i++) {
      this.blip(b, b.now + tailTime + i * 0.1, {
        type: 'sine',
        freq: (2000 + i * 500) * this.vary(0.1),
        dur: 0.2,
        gain: 0.03
      });
    }
  }

  /**
   * Procedural Web Audio Multi-Instrument Genre Synthesizer (Tracks #11–#20):
   * Synthesizes distinct chord progressions, basslines, percussion grooves, and lead instrument timbres
   * (Brit-Rock Synth, Afro-Beats Marimba & Log Drum, Flamenco Guitar & Cajón, Reggae Dub Organ,
   * Salsa Piano Montuno & Timbales, French Touch Nu-Disco Filter Bass, Celtic Tin-Whistle & Bodhrán,
   * Middle-Eastern Oud & Darbuka, Argentine Cumbia Accordion & Güiro, and Grand Championship Symphony).
   */
  playOriginalThemeStep(
    stepIndex: number,
    musicVolume = 0.45,
    trackId = 'synth_classic_floodlights',
  ) {
    const ctx = this.ensure();
    if (!ctx || musicVolume <= 0) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
      return;
    }

    const now = ctx.currentTime;
    const step = Math.abs(Math.trunc(stepIndex)) % 32;
    const barIdx = Math.floor(step / 8) % 4;
    const stepInBar = step % 8;
    const vol = Math.max(0, Math.min(1, musicVolume));

    // Select genre-specific harmony, bass, and lead timbre based on trackId
    type GenreProfile = {
      chords: number[][];
      bassRoots: number[];
      leadMelody: number[];
      arpNotes: number[];
      leadWave: OscillatorType;
      leadDetune: number;
      filterCutoff: number;
      filterDecay: number;
      bassPattern: number[];
      percStyle:
        | 'STADIUM_ROCK'
        | 'AFRO_LOGDRUM'
        | 'FLAMENCO_CAJON'
        | 'REGGAE_ONEDROP'
        | 'SALSA_CLAVE'
        | 'DISCO_FILTER'
        | 'CELTIC_BODHRAN'
        | 'OUD_DARBUKA'
        | 'CUMBIA_GUIRO'
        | 'SYMPHONY_TIMPANI';
    };

    const profiles: Record<string, GenreProfile> = {
      synth_afrobeats_marimba: {
        chords: [
          [174.61, 220.0, 261.63, 329.63], // Fmaj7
          [196.0, 246.94, 293.66, 349.23], // G7
          [164.81, 196.0, 246.94, 293.66], // Em7
          [220.0, 261.63, 329.63, 392.0], // Am7
        ],
        bassRoots: [87.31, 98.0, 82.41, 110.0],
        leadMelody: [
          523.25, 659.25, 0, 587.33, 523.25, 0, 440.0, 523.25,
          587.33, 659.25, 0, 783.99, 659.25, 0, 587.33, 523.25,
          659.25, 0, 783.99, 880.0, 783.99, 659.25, 587.33, 0,
          523.25, 440.0, 523.25, 659.25, 587.33, 0, 440.0, 0,
        ],
        arpNotes: [
          349.23, 440.0, 523.25, 659.25, 523.25, 440.0, 523.25, 659.25,
          392.0, 493.88, 587.33, 783.99, 587.33, 493.88, 587.33, 659.25,
          329.63, 392.0, 493.88, 659.25, 493.88, 392.0, 493.88, 587.33,
          440.0, 523.25, 659.25, 880.0, 659.25, 523.25, 440.0, 523.25,
        ],
        leadWave: 'sine',
        leadDetune: 1.001,
        filterCutoff: 1600,
        filterDecay: 0.16,
        bassPattern: [1, 0, 0, 1, 0, 1, 1, 0],
        percStyle: 'AFRO_LOGDRUM',
      },
      synth_flamenco_cajon: {
        // Andalusian Cadence: Am -> G -> F -> E7
        chords: [
          [220.0, 261.63, 329.63, 440.0], // Am
          [196.0, 246.94, 293.66, 392.0], // G
          [174.61, 220.0, 261.63, 349.23], // F
          [164.81, 207.65, 246.94, 329.63], // E7 (Phrygian Dominant)
        ],
        bassRoots: [110.0, 98.0, 87.31, 82.41],
        leadMelody: [
          440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 493.88, 440.0,
          392.0, 440.0, 493.88, 587.33, 523.25, 493.88, 440.0, 392.0,
          349.23, 440.0, 523.25, 587.33, 523.25, 440.0, 392.0, 349.23,
          329.63, 349.23, 415.3, 493.88, 659.25, 493.88, 415.3, 329.63,
        ],
        arpNotes: [
          440.0, 329.63, 261.63, 329.63, 440.0, 523.25, 440.0, 329.63,
          392.0, 293.66, 246.94, 293.66, 392.0, 493.88, 392.0, 293.66,
          349.23, 261.63, 220.0, 261.63, 349.23, 440.0, 349.23, 261.63,
          329.63, 246.94, 207.65, 246.94, 329.63, 415.3, 329.63, 246.94,
        ],
        leadWave: 'triangle',
        leadDetune: 1.002,
        filterCutoff: 2400,
        filterDecay: 0.22,
        bassPattern: [1, 0, 1, 0, 1, 1, 0, 1],
        percStyle: 'FLAMENCO_CAJON',
      },
      synth_reggae_dub_organ: {
        chords: [
          [220.0, 261.63, 329.63, 392.0], // Am7
          [146.83, 174.61, 220.0, 261.63], // Dm7
          [196.0, 246.94, 293.66, 392.0], // G
          [164.81, 207.65, 246.94, 329.63], // E7
        ],
        bassRoots: [55.0, 73.42, 98.0, 82.41],
        leadMelody: [
          0, 440.0, 0, 523.25, 587.33, 0, 523.25, 440.0,
          0, 587.33, 0, 659.25, 587.33, 0, 440.0, 0,
          0, 392.0, 0, 493.88, 587.33, 0, 493.88, 392.0,
          0, 415.3, 493.88, 659.25, 587.33, 523.25, 440.0, 0,
        ],
        arpNotes: [
          0, 0, 440.0, 0, 0, 0, 523.25, 0,
          0, 0, 587.33, 0, 0, 0, 440.0, 0,
          0, 0, 392.0, 0, 0, 0, 493.88, 0,
          0, 0, 415.3, 0, 0, 0, 659.25, 0,
        ],
        leadWave: 'sine',
        leadDetune: 1.004,
        filterCutoff: 1100,
        filterDecay: 0.3,
        bassPattern: [1, 0, 0, 1, 1, 0, 1, 0],
        percStyle: 'REGGAE_ONEDROP',
      },
      synth_salsa_piano_montuno: {
        chords: [
          [196.0, 233.08, 293.66, 392.0], // Gm
          [130.81, 155.56, 196.0, 261.63], // Cm
          [146.83, 185.0, 220.0, 293.66], // D7
          [196.0, 233.08, 293.66, 370.0], // Gm6
        ],
        bassRoots: [98.0, 65.41, 73.42, 98.0],
        leadMelody: [
          392.0, 466.16, 587.33, 0, 698.46, 587.33, 466.16, 392.0,
          523.25, 587.33, 622.25, 0, 587.33, 523.25, 466.16, 392.0,
          587.33, 0, 739.99, 698.46, 587.33, 0, 466.16, 587.33,
          783.99, 698.46, 587.33, 466.16, 392.0, 0, 587.33, 0,
        ],
        arpNotes: [
          392.0, 466.16, 587.33, 466.16, 392.0, 466.16, 587.33, 783.99,
          261.63, 311.13, 392.0, 311.13, 261.63, 311.13, 392.0, 523.25,
          293.66, 369.99, 440.0, 369.99, 293.66, 369.99, 440.0, 587.33,
          392.0, 466.16, 587.33, 466.16, 392.0, 587.33, 466.16, 392.0,
        ],
        leadWave: 'sawtooth',
        leadDetune: 1.003,
        filterCutoff: 2300,
        filterDecay: 0.25,
        bassPattern: [1, 0, 0, 1, 0, 0, 1, 0],
        percStyle: 'SALSA_CLAVE',
      },
      synth_french_touch_disco: {
        chords: [
          [146.83, 174.61, 220.0, 261.63], // Dm7
          [196.0, 246.94, 293.66, 349.23], // G7
          [130.81, 164.81, 196.0, 246.94], // Cmaj7
          [220.0, 261.63, 329.63, 392.0], // Am7
        ],
        bassRoots: [73.42, 98.0, 65.41, 110.0],
        leadMelody: [
          587.33, 0, 523.25, 440.0, 587.33, 659.25, 0, 523.25,
          587.33, 0, 659.25, 783.99, 659.25, 587.33, 523.25, 0,
          523.25, 0, 659.25, 783.99, 880.0, 0, 783.99, 659.25,
          587.33, 523.25, 440.0, 523.25, 440.0, 0, 392.0, 0,
        ],
        arpNotes: [
          293.66, 587.33, 293.66, 587.33, 349.23, 698.46, 349.23, 698.46,
          196.0, 392.0, 196.0, 392.0, 246.94, 493.88, 246.94, 493.88,
          261.63, 523.25, 261.63, 523.25, 329.63, 659.25, 329.63, 659.25,
          220.0, 440.0, 220.0, 440.0, 261.63, 523.25, 261.63, 523.25,
        ],
        leadWave: 'sawtooth',
        leadDetune: 1.005,
        filterCutoff: 1450 + Math.sin(stepIndex * 0.25) * 900,
        filterDecay: 0.35,
        bassPattern: [1, 1, 1, 1, 1, 1, 1, 1],
        percStyle: 'DISCO_FILTER',
      },
      synth_celtic_tin_whistle: {
        // D Mixolydian Highland Reel: D -> C -> G -> D
        chords: [
          [146.83, 220.0, 293.66, 369.99], // D
          [130.81, 196.0, 261.63, 329.63], // C
          [196.0, 246.94, 293.66, 392.0], // G
          [146.83, 220.0, 293.66, 369.99], // D
        ],
        bassRoots: [73.42, 65.41, 98.0, 73.42],
        leadMelody: [
          587.33, 659.25, 739.99, 880.0, 739.99, 659.25, 587.33, 440.0,
          523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 392.0,
          587.33, 739.99, 880.0, 987.77, 880.0, 739.99, 659.25, 587.33,
          739.99, 659.25, 587.33, 440.0, 587.33, 0, 587.33, 0,
        ],
        arpNotes: [
          293.66, 440.0, 587.33, 440.0, 293.66, 440.0, 587.33, 739.99,
          261.63, 392.0, 523.25, 392.0, 261.63, 392.0, 523.25, 659.25,
          392.0, 493.88, 587.33, 493.88, 392.0, 493.88, 587.33, 783.99,
          293.66, 440.0, 587.33, 440.0, 293.66, 369.99, 440.0, 587.33,
        ],
        leadWave: 'sine',
        leadDetune: 1.001,
        filterCutoff: 2800,
        filterDecay: 0.2,
        bassPattern: [1, 0, 1, 1, 1, 0, 1, 1],
        percStyle: 'CELTIC_BODHRAN',
      },
      synth_oud_darbuka_groove: {
        // D Hijaz Maqam: D - Eb - F# - G - A - Bb - C
        chords: [
          [146.83, 185.0, 220.0, 293.66], // D Hijaz
          [155.56, 196.0, 233.08, 311.13], // Eb
          [130.81, 196.0, 246.94, 293.66], // Cm/G
          [146.83, 185.0, 220.0, 293.66], // D Hijaz
        ],
        bassRoots: [73.42, 77.78, 65.41, 73.42],
        leadMelody: [
          293.66, 311.13, 369.99, 392.0, 440.0, 392.0, 369.99, 311.13,
          311.13, 369.99, 392.0, 466.16, 440.0, 392.0, 369.99, 293.66,
          440.0, 466.16, 523.25, 466.16, 440.0, 392.0, 369.99, 311.13,
          369.99, 392.0, 369.99, 311.13, 293.66, 0, 293.66, 0,
        ],
        arpNotes: [
          293.66, 440.0, 369.99, 311.13, 293.66, 369.99, 440.0, 587.33,
          311.13, 466.16, 392.0, 311.13, 311.13, 392.0, 466.16, 622.25,
          261.63, 392.0, 311.13, 261.63, 293.66, 392.0, 466.16, 523.25,
          293.66, 369.99, 440.0, 369.99, 311.13, 293.66, 220.0, 293.66,
        ],
        leadWave: 'triangle',
        leadDetune: 1.003,
        filterCutoff: 2100,
        filterDecay: 0.19,
        bassPattern: [1, 0, 0, 1, 1, 0, 1, 0],
        percStyle: 'OUD_DARBUKA',
      },
      synth_cumbia_accordion: {
        // Argentine Cumbia Villera: Cm -> Bb -> Ab -> G7
        chords: [
          [130.81, 155.56, 196.0, 261.63], // Cm
          [116.54, 146.83, 174.61, 233.08], // Bb
          [103.83, 130.81, 155.56, 207.65], // Ab
          [98.0, 123.47, 146.83, 196.0], // G7
        ],
        bassRoots: [65.41, 58.27, 51.91, 49.0],
        leadMelody: [
          523.25, 0, 622.25, 587.33, 523.25, 392.0, 523.25, 0,
          466.16, 0, 587.33, 523.25, 466.16, 349.23, 466.16, 0,
          415.3, 0, 523.25, 466.16, 415.3, 311.13, 415.3, 0,
          392.0, 440.0, 493.88, 587.33, 523.25, 0, 392.0, 0,
        ],
        arpNotes: [
          0, 0, 523.25, 622.25, 0, 0, 523.25, 622.25,
          0, 0, 466.16, 587.33, 0, 0, 466.16, 587.33,
          0, 0, 415.3, 523.25, 0, 0, 415.3, 523.25,
          0, 0, 392.0, 493.88, 0, 0, 392.0, 493.88,
        ],
        leadWave: 'sawtooth',
        leadDetune: 1.006,
        filterCutoff: 1750,
        filterDecay: 0.28,
        bassPattern: [1, 0, 0, 1, 0, 1, 0, 0],
        percStyle: 'CUMBIA_GUIRO',
      },
      synth_championship_symphony: {
        // Grand Championship Finale: C -> G -> Am -> F -> G
        chords: [
          [130.81, 164.81, 196.0, 261.63], // C
          [196.0, 246.94, 293.66, 392.0], // G
          [220.0, 261.63, 329.63, 440.0], // Am
          [174.61, 220.0, 261.63, 349.23], // F
        ],
        bassRoots: [65.41, 98.0, 110.0, 87.31],
        leadMelody: [
          523.25, 0, 659.25, 783.99, 1046.5, 0, 783.99, 659.25,
          783.99, 0, 880.0, 783.99, 587.33, 0, 659.25, 783.99,
          880.0, 0, 783.99, 659.25, 523.25, 0, 659.25, 880.0,
          698.46, 783.99, 880.0, 987.77, 1046.5, 0, 783.99, 0,
        ],
        arpNotes: [
          261.63, 329.63, 392.0, 523.25, 659.25, 523.25, 392.0, 329.63,
          196.0, 246.94, 293.66, 392.0, 493.88, 392.0, 293.66, 246.94,
          220.0, 261.63, 329.63, 440.0, 523.25, 440.0, 329.63, 261.63,
          174.61, 220.0, 261.63, 349.23, 440.0, 523.25, 587.33, 783.99,
        ],
        leadWave: 'sawtooth',
        leadDetune: 1.004,
        filterCutoff: 2600,
        filterDecay: 0.44,
        bassPattern: [1, 1, 0, 1, 1, 0, 1, 1],
        percStyle: 'SYMPHONY_TIMPANI',
      },
    };

    const defaultProfile: GenreProfile = {
      chords: [
        [164.81, 196.0, 246.94, 293.66], // Em7
        [130.81, 164.81, 196.0, 246.94], // Cmaj7
        [196.0, 246.94, 293.66, 369.99], // Gmaj7
        [146.83, 185.0, 220.0, 246.94], // D6
      ],
      bassRoots: [82.41, 65.41, 98.0, 73.42],
      leadMelody: [
        329.63, 0, 392.0, 440.0, 493.88, 0, 587.33, 493.88,
        523.25, 0, 493.88, 440.0, 392.0, 0, 329.63, 392.0,
        440.0, 0, 493.88, 587.33, 659.25, 0, 587.33, 493.88,
        587.33, 523.25, 493.88, 440.0, 392.0, 0, 369.99, 0,
      ],
      arpNotes: [
        329.63, 392.0, 493.88, 659.25, 493.88, 392.0, 440.0, 493.88,
        261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 392.0, 493.88,
        392.0, 493.88, 587.33, 783.99, 587.33, 493.88, 587.33, 659.25,
        293.66, 369.99, 440.0, 587.33, 440.0, 369.99, 440.0, 493.88,
      ],
      leadWave: 'triangle',
      leadDetune: 1.003,
      filterCutoff: 1950,
      filterDecay: 0.36,
      bassPattern: [1, 0, 1, 1, 0, 1, 1, 0],
      percStyle: 'STADIUM_ROCK',
    };

    const prof = profiles[trackId] || defaultProfile;

    // 1. Harmony Chords (Pad, Off-Beat Reggae Skank, or Sweeping Nu-Disco Chords)
    if (prof.percStyle === 'REGGAE_ONEDROP') {
      if (stepInBar === 2 || stepInBar === 6) {
        const chord = prof.chords[barIdx];
        chord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq * 2, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(0.05 * vol, now + 0.01);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.15);
        });
      }
    } else if (stepInBar === 0) {
      const chord = prof.chords[barIdx];
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = prof.percStyle === 'SYMPHONY_TIMPANI' ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(prof.filterCutoff * 0.7, now);

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.055 * vol, now + 0.16);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

        osc.connect(filter);
        filter.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.9);
      });
    }

    // 2. Genre-Specific Bassline (Log Drum, Slap Octave, Baby Bass, or Sub)
    if (prof.bassPattern[stepInBar]) {
      const root = prof.bassRoots[barIdx];
      const freq =
        prof.percStyle === 'DISCO_FILTER' && stepInBar % 2 === 1
          ? root * 2
          : stepInBar === 5 || stepInBar === 6
            ? root * 1.5
            : root;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = prof.percStyle === 'AFRO_LOGDRUM' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(
        prof.percStyle === 'AFRO_LOGDRUM' ? freq * 1.8 : freq,
        now,
      );
      if (prof.percStyle === 'AFRO_LOGDRUM') {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq), now + 0.12);
      }
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.15 * vol, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

      osc.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    }

    // 3. Genre Counter-Rhythm / Arpeggio (Marimba, Salsa Piano Montuno, Oud Pluck, or Trance Arp)
    const arpFreq = prof.arpNotes[step];
    if (arpFreq > 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type =
        prof.percStyle === 'FLAMENCO_CAJON' || prof.percStyle === 'OUD_DARBUKA'
          ? 'triangle'
          : 'sine';
      osc.frequency.setValueAtTime(arpFreq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.048 * vol, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.18);
    }

    // 4. Lead Instrument Melody
    const leadFreq = prof.leadMelody[step];
    if (leadFreq > 0) {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc1.type = prof.leadWave;
      osc2.type = prof.leadWave === 'sine' ? 'triangle' : 'sawtooth';
      osc1.frequency.setValueAtTime(leadFreq, now);
      osc2.frequency.setValueAtTime(leadFreq * prof.leadDetune, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.max(400, prof.filterCutoff), now);
      filter.frequency.exponentialRampToValueAtTime(
        650,
        now + prof.filterDecay,
      );

      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.095 * vol, now + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, now + prof.filterDecay + 0.06);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + prof.filterDecay + 0.08);
      osc2.stop(now + prof.filterDecay + 0.08);
    }

    // 5. Genre-Specific Percussion Groove
    if (
      stepInBar === 0 ||
      (prof.percStyle !== 'REGGAE_ONEDROP' && stepInBar === 4) ||
      (prof.percStyle === 'REGGAE_ONEDROP' && stepInBar === 4)
    ) {
      const kOsc = ctx.createOscillator();
      const kGain = ctx.createGain();
      kOsc.type = 'sine';
      kOsc.frequency.setValueAtTime(
        prof.percStyle === 'SYMPHONY_TIMPANI' ? 98 : 122,
        now,
      );
      kOsc.frequency.exponentialRampToValueAtTime(36, now + 0.13);
      kGain.gain.setValueAtTime(0.13 * vol, now);
      kGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      kOsc.connect(kGain);
      kGain.connect(ctx.destination);
      kOsc.start(now);
      kOsc.stop(now + 0.16);
    }

    // Rimshot / Timbale Bell / Güiro / Darbuka Tek / Palmas Accent
    if (stepInBar % 2 === 1 || stepInBar === 6) {
      const hOsc = ctx.createOscillator();
      const hGain = ctx.createGain();
      hOsc.type =
        prof.percStyle === 'SALSA_CLAVE' || prof.percStyle === 'AFRO_LOGDRUM'
          ? 'triangle'
          : 'square';
      const pFreq =
        prof.percStyle === 'SALSA_CLAVE'
          ? 820
          : prof.percStyle === 'OUD_DARBUKA'
            ? 1450
            : prof.percStyle === 'CUMBIA_GUIRO'
              ? 4200
              : 3200;
      hOsc.frequency.setValueAtTime(pFreq, now);
      hGain.gain.setValueAtTime(0.022 * vol, now);
      hGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
      hOsc.connect(hGain);
      hGain.connect(ctx.destination);
      hOsc.start(now);
      hOsc.stop(now + 0.05);
    }
  }

  /**
   * Web Audio API "Stadium Mastering & Hype Backing Layer"
   * Accompanies any active Jukebox track with BPM-synced (128–142 BPM) four-on-the-floor
   * stadium kick punch, synchronized terrace crowd claps, and subtle sub-bass energy
   * when "🔥 Stadium Bass & Crowd Clap Enhancer" is toggled ON.
   */
  playStadiumHypeBackingStep(
    stepIndex: number,
    bpm = 132,
    preset: 'STADIUM_PUNCH' | 'FESTIVAL_HYPE' | 'BROADCAST_CLEAN' = 'STADIUM_PUNCH',
    musicVolume = 0.42,
    rootFreq = 164.81,
  ) {
    const ctx = this.ensure();
    if (!ctx || musicVolume <= 0) return;
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
      return;
    }

    const now = ctx.currentTime;
    const step = Math.abs(Math.trunc(stepIndex)) % 16;
    const stepInBar = step % 8;
    const presetScale =
      preset === 'FESTIVAL_HYPE'
        ? 1.15
        : preset === 'STADIUM_PUNCH'
          ? 1.0
          : 0.55;
    const vol = Math.max(0, Math.min(1, musicVolume * presetScale));

    // 1. Driving Four-on-the-Floor Stadium Kick Punch (Beats 1, 2, 3, 4 -> steps 0, 2, 4, 6)
    if (stepInBar % 2 === 0) {
      const kOsc = ctx.createOscillator();
      const kGain = ctx.createGain();
      kOsc.type = 'sine';
      const startFreq = bpm >= 138 ? 132 : 122;
      kOsc.frequency.setValueAtTime(startFreq, now);
      kOsc.frequency.exponentialRampToValueAtTime(38, now + 0.11);
      kGain.gain.setValueAtTime(0.085 * vol, now);
      kGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);
      kOsc.connect(kGain);
      kGain.connect(ctx.destination);
      kOsc.start(now);
      kOsc.stop(now + 0.14);
    }

    // 2. Synchronized Stadium Crowd Clap & Snare Snap on Backbeats (Beats 2 & 4 -> steps 2, 6 + festival fill on 15)
    if (stepInBar === 2 || stepInBar === 6 || (preset === 'FESTIVAL_HYPE' && step === 15)) {
      const dur = 0.085;
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.38));
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1650, now);
      bandpass.Q.setValueAtTime(1.4, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.055 * vol, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      src.connect(bandpass);
      bandpass.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      src.stop(now + dur);
    }

    // 3. Off-beat Sub-Bass & Brass Harmonic Boost (Steps 0, 1, 3, 4, 5, 7)
    if (preset !== 'BROADCAST_CLEAN') {
      if (stepInBar % 2 === 1) {
        const subOsc = ctx.createOscillator();
        const subFilter = ctx.createBiquadFilter();
        const subGain = ctx.createGain();
        const baseSub = Math.max(55, Math.min(110, rootFreq * 0.5));
        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(baseSub, now);
        subFilter.type = 'lowpass';
        subFilter.frequency.setValueAtTime(280, now);
        subGain.gain.setValueAtTime(0.0001, now);
        subGain.gain.linearRampToValueAtTime(0.052 * vol, now + 0.015);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
        subOsc.connect(subFilter);
        subFilter.connect(subGain);
        subGain.connect(ctx.destination);
        subOsc.start(now);
        subOsc.stop(now + 0.15);
      }

      // Stadium Brass Presence Chord Accent on Bar Downbeats (Step 0 and Step 6 syncopation)
      if (step === 0 || (preset === 'STADIUM_PUNCH' && step === 6) || (preset === 'FESTIVAL_HYPE' && (step === 6 || step === 12))) {
        const brassNotes = [rootFreq, rootFreq * 1.25, rootFreq * 1.5];
        brassNotes.forEach((bf) => {
          const bOsc = ctx.createOscillator();
          const bFilter = ctx.createBiquadFilter();
          const bGain = ctx.createGain();
          bOsc.type = 'sawtooth';
          bOsc.frequency.setValueAtTime(bf, now);
          bFilter.type = 'lowpass';
          bFilter.frequency.setValueAtTime(1850, now);
          bFilter.frequency.exponentialRampToValueAtTime(620, now + 0.22);
          bGain.gain.setValueAtTime(0.0001, now);
          bGain.gain.linearRampToValueAtTime(0.026 * vol, now + 0.018);
          bGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
          bOsc.connect(bFilter);
          bFilter.connect(bGain);
          bGain.connect(ctx.destination);
          bOsc.start(now);
          bOsc.stop(now + 0.25);
        });
      }
    }
  }
}

/** Shared singleton — import and use anywhere. */
export const gameAudio = new GameAudio();

// ============================================================================
// GENERAL UTILITIES & MATH HELPERS
// ============================================================================

export const clamp = (value: number, min: number, max: number): number => {
  return Math.max(min, Math.min(max, value));
};

export const shuffle = <T,>(items: T[]): T[] => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

export const formatTime = (seconds: number): string => {
  const clamped = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(clamped / 60);
  const remaining = clamped % 60;
  return `${minutes}:${remaining.toString().padStart(2, '0')}`;
};

export const prepareCanvas = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
): void => {
  const scale = window.devicePixelRatio || 1;
  const displayWidth = Math.floor(width * scale);
  const displayHeight = Math.floor(height * scale);

  if (
    ctx.canvas.width !== displayWidth ||
    ctx.canvas.height !== displayHeight
  ) {
    ctx.canvas.width = displayWidth;
    ctx.canvas.height = displayHeight;
  }

  ctx.setTransform(scale, 0, 0, scale, 0, 0);
};

export const createFixedStepper = (stepMs: number, maxSubSteps = 5) => {
  let lastTime = 0;
  let accumulator = 0;

  return (time: number, onStep: (deltaSeconds: number) => void): void => {
    if (!shouldRenderFrame(time)) {
      return;
    }
    if (lastTime === 0) {
      lastTime = time;
      return;
    }

    const frameMs = Math.min(time - lastTime, stepMs * maxSubSteps);
    lastTime = time;
    accumulator += frameMs;

    let steps = 0;
    while (accumulator >= stepMs && steps < maxSubSteps) {
      onStep(stepMs / 1000);
      accumulator -= stepMs;
      steps += 1;
    }
  };
};

/**
 * A 2D coordinate representing a position in the game world.
 */
export interface Position {
  x: number;
  y: number;
}

/**
 * An entity within the game.
 */
export interface Entity extends Position {
  id: string;
  type: string;
  width: number;
  height: number;
  vx: number;
  vy: number;
  [key: string]: any; // Allow flexible properties
}

/**
 * The current phase of the game.
 */
export type GamePhase =
  | 'START'
  | 'PLAYING'
  | 'PAUSED'
  | 'GAME_OVER'
  | 'VICTORY'
  | 'LEVEL_COMPLETE';

/**
 * The overall state of the game.
 */
export interface GameState {
  status: GamePhase;
  score: number;
  level: number;
  timer?: number;
  moves?: number;
  lives?: number;
  [key: string]: any; // Allow flexible properties
}

/**
 * The music track to be used in the game.
 */
export interface MusicTrack {
  name: string;
  url: string;
  description: string;
}

declare global {
  interface Window {
    PlaygroundSDK: any;
  }
}

/**
 * Configuration for a sprite sheet.
 */
export interface SpriteConfig {
  url: string;
  frameWidth?: number;
  frameHeight?: number;
  frameCount?: number;
}

/**
 * Preloads all assets defined in the manifest.
 * Returns a dictionary of loaded images (keyed by manifest ID) and a loading state.
 *
 * WARNING: Generated sprites already have transparent backgrounds removed server-side.
 * Do not run client-side `ctx.getImageData()` loops to strip backgrounds. If you ever
 * call `ctx.getImageData()`, wrap it in `try / catch` and fall back to raw `ctx.drawImage()`
 * in case an external asset fell back to `no-cors` loading.
 */
export function useAssets(manifest: Record<string, string>) {
  const [assets, setAssets] = useState<Record<string, HTMLImageElement | null>>(
    {},
  );
  const [isReady, setIsReady] = useState(false);

  // Stringify the manifest to prevent infinite re-renders if an inline object is passed
  const manifestStr = JSON.stringify(manifest);

  useEffect(() => {
    const currentManifest = JSON.parse(manifestStr) as Record<string, string>;
    const urls = Object.entries(currentManifest);
    if (urls.length === 0) {
      setIsReady(true);
      return;
    }

    let loadedCount = 0;
    const loadedAssets: Record<string, HTMLImageElement | null> = {};

    urls.forEach(([id, url]) => {
      const img = new Image();
      let retriedWithoutCors = false;
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        loadedAssets[id] = img; // Keyed by manifest ID for easy lookup
        loadedCount++;
        if (loadedCount === urls.length) {
          setAssets(loadedAssets);
          setIsReady(true);
        }
      };
      img.onerror = () => {
        if (!retriedWithoutCors) {
          retriedWithoutCors = true;
          img.removeAttribute('crossorigin');
          img.src = url;
          return;
        }
        console.warn(`[AssetPreloader] Failed to load asset: ${id} at ${url}`);
        loadedAssets[id] = null;
        loadedCount++;
        if (loadedCount === urls.length) {
          setAssets(loadedAssets);
          setIsReady(true);
        }
      };
      img.src = url;
    });
  }, [manifestStr]);

  return {assets, isReady};
}

/**
 * Safely draws an entire image asset on the canvas. If the asset failed to load,
 * falls back to rendering a primitive geometric shape to prevent crashing.
 *
 * Note: Draws from top-left (consistent with standard Canvas drawImage).
 *
 * WARNING: This draws the WHOLE source image (5-arg drawImage) and does not support
 * frame extraction. For animated spritesheets, use the `html-sprite-renderer` skill
 * (`SpriteRenderer` class) instead.
 */
export function drawAsset(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null | undefined,
  x: number,
  y: number,
  w: number,
  h: number,
  fallbackDraw: (ctx: CanvasRenderingContext2D) => void,
) {
  if (img && img.complete && img.naturalWidth > 0) {
    ctx.drawImage(img, x, y, w, h);
  } else {
    fallbackDraw(ctx);
  }
}

/**
 * Robust background drawing function.
 * If a background image is provided, it draws it covering the full canvas width and height.
 * If camera coordinates are provided, it can optionally do parallax scrolling.
 * If the image fails to load, it falls back to a solid color.
 */
export function drawBackground(
  ctx: CanvasRenderingContext2D,
  bgImg: HTMLImageElement | null | undefined,
  canvasWidth: number,
  canvasHeight: number,
  fallbackColor = '#222222',
  camX = 0,
  camY = 0,
) {
  if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
    // Parallax logic: scroll the background slightly slower than the camera
    const parallaxFactor = 0.5;
    const bgX = (camX * parallaxFactor) % canvasWidth;
    const bgY = (camY * parallaxFactor) % canvasHeight;

    // Draw a 2x2 grid of the background image to ensure the whole screen is covered during scrolling
    ctx.drawImage(bgImg, -bgX, -bgY, canvasWidth, canvasHeight);
    ctx.drawImage(bgImg, -bgX + canvasWidth, -bgY, canvasWidth, canvasHeight);
    ctx.drawImage(bgImg, -bgX, -bgY + canvasHeight, canvasWidth, canvasHeight);
    ctx.drawImage(
      bgImg,
      -bgX + canvasWidth,
      -bgY + canvasHeight,
      canvasWidth,
      canvasHeight,
    );
  } else {
    // Fallback to solid color
    ctx.fillStyle = fallbackColor;
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
  }
}

const MOBILE_MAX_WIDTH_PX = 768;

function computeIsMobile(): boolean {
  if (typeof window === 'undefined') return false;
  const ua =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );
  const isIpadOs =
    /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1;
  const coarsePointer =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;
  const small = window.innerWidth < MOBILE_MAX_WIDTH_PX;
  return ua || isIpadOs || coarsePointer || small;
}

/**
 * Detect mobile/touch devices.
 * Checks user agent (including iPadOS desktop-class UA), coarse pointer
 * capability, and viewport width, and reacts to both viewport resize and
 * DevTools touch-emulation media query changes.
 */
export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(computeIsMobile);

  useEffect(() => {
    const update = () => {
      setIsMobile(computeIsMobile());
    };
    window.addEventListener('resize', update);
    const mql =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(pointer: coarse)')
        : null;
    mql?.addEventListener?.('change', update);
    return () => {
      window.removeEventListener('resize', update);
      mql?.removeEventListener?.('change', update);
    };
  }, []);

  return isMobile;
}
