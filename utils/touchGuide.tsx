import React, { useEffect, useRef, useState } from 'react';

export interface ActiveTouchGuide {
  title: string;
  description: string;
}

interface TouchGuideBridgeProps {
  guideMode: boolean;
  onToggleGuideMode: () => void;
}

function dispatchGuideHover(targetEl: HTMLElement): void {
  const guideHost =
    (targetEl.closest('[data-guide], [data-guide-text]') as HTMLElement | null) ||
    targetEl;
  try {
    guideHost.dispatchEvent(new MouseEvent('mouseover', { bubbles: true, cancelable: true }));
    guideHost.dispatchEvent(new PointerEvent('pointerover', { bubbles: true, cancelable: true }));
    guideHost.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
  } catch {
    // Ignore environments where synthetic PointerEvent/FocusEvent constructors are restricted
  }
}

function hasNativeGuideAttr(btn: HTMLElement): boolean {
  return Boolean(
    btn.closest('[data-guide], [data-guide-text]'),
  );
}

function extractButtonGuide(btn: HTMLElement): ActiveTouchGuide {
  const explicitGuide =
    btn.getAttribute('data-guide-text')?.trim() ||
    btn.getAttribute('data-guide')?.trim();
  const titleAttr = btn.getAttribute('title')?.trim();
  const ariaLabel = btn.getAttribute('aria-label')?.trim();
  const rawText = (btn.innerText || btn.textContent || '')
    .replace(/\s+/g, ' ')
    .trim();

  const shortTitle =
    rawText && rawText.length <= 48
      ? rawText
      : ariaLabel || titleAttr || 'Control Info';

  let description = explicitGuide || titleAttr || ariaLabel || '';
  if (!description || description === shortTitle) {
    description = rawText
      ? `Activates "${rawText}". Tap normally (with Guide Mode off) to use this control.`
      : 'Tap normally (with Guide Mode off) to activate this control.';
  }

  return {
    title: shortTitle,
    description,
  };
}

/**
 * iPhone Touch Guide Bridge:
 * 1) Long-press (~300ms hold) on any button updates the native bottom golden GUIDE bar
 *    (via synthetic mouseover/pointerover/focusin) and suppresses the release click.
 * 2) When `?` Guide Inspect Mode is active, tapping any button updates the native bottom
 *    golden GUIDE bar without triggering the button's action.
 * 3) Falls back to a compact floating card only if the button has no `data-guide` attribute.
 */
export const TouchGuideBridge: React.FC<TouchGuideBridgeProps> = ({
  guideMode,
  onToggleGuideMode,
}) => {
  const [fallbackGuide, setFallbackGuide] = useState<ActiveTouchGuide | null>(null);
  const guideModeRef = useRef(guideMode);
  guideModeRef.current = guideMode;

  const holdTimerRef = useRef<number | null>(null);
  const startPosRef = useRef<{ x: number; y: number } | null>(null);
  const suppressNextClickRef = useRef(false);

  useEffect(() => {
    const clearHold = () => {
      if (holdTimerRef.current !== null) {
        window.clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
      startPosRef.current = null;
    };

    const inspectElement = (btn: HTMLElement) => {
      dispatchGuideHover(btn);
      if (!hasNativeGuideAttr(btn)) {
        setFallbackGuide(extractButtonGuide(btn));
      } else {
        setFallbackGuide(null);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      const target = e.target as HTMLElement | null;
      const btn = target?.closest('button, [role="button"], select') as HTMLElement | null;
      if (!btn || btn.hasAttribute('data-guide-ignore')) return;

      // Immediately preview in the bottom GUIDE bar on touch-start
      dispatchGuideHover(btn);

      clearHold();
      startPosRef.current = { x: e.clientX, y: e.clientY };
      holdTimerRef.current = window.setTimeout(() => {
        suppressNextClickRef.current = true;
        inspectElement(btn);
        holdTimerRef.current = null;
      }, 300);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!startPosRef.current || holdTimerRef.current === null) return;
      const dx = e.clientX - startPosRef.current.x;
      const dy = e.clientY - startPosRef.current.y;
      if (Math.hypot(dx, dy) > 10) {
        clearHold();
      }
    };

    const handlePointerEnd = () => {
      clearHold();
    };

    const handleCaptureClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-guide-ignore="true"]')) {
        return;
      }

      if (suppressNextClickRef.current) {
        suppressNextClickRef.current = false;
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      if (guideModeRef.current) {
        const btn = target?.closest('button, [role="button"], select') as HTMLElement | null;
        if (btn) {
          e.preventDefault();
          e.stopPropagation();
          inspectElement(btn);
        }
      }
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
    document.addEventListener('pointermove', handlePointerMove, { passive: true, capture: true });
    document.addEventListener('pointerup', handlePointerEnd, { passive: true, capture: true });
    document.addEventListener('pointercancel', handlePointerEnd, { passive: true, capture: true });
    document.addEventListener('click', handleCaptureClick, { capture: true });

    return () => {
      clearHold();
      document.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      document.removeEventListener('pointermove', handlePointerMove, { capture: true });
      document.removeEventListener('pointerup', handlePointerEnd, { capture: true });
      document.removeEventListener('pointercancel', handlePointerEnd, { capture: true });
      document.removeEventListener('click', handleCaptureClick, { capture: true });
    };
  }, []);

  if (!guideMode && !fallbackGuide) return null;

  return (
    <>
      {guideMode && (
        <div
          data-guide-ignore="true"
          style={{
            top: 'max(8px, env(safe-area-inset-top))',
            right: 'calc(max(8px, env(safe-area-inset-right)) + 64px)',
          }}
          className="fixed z-[125] bg-slate-900/95 border border-amber-400/80 rounded-xl px-3 py-1.5 shadow-xl flex items-center gap-2">
          <span className="text-[11px] font-black text-amber-300 whitespace-nowrap">
            GUIDE INSPECT: Tap any button
          </span>
          <button
            type="button"
            data-guide-ignore="true"
            onClick={onToggleGuideMode}
            className="min-h-[32px] px-2 rounded-lg bg-amber-400 text-slate-950 font-black text-[11px]">
            Done
          </button>
        </div>
      )}

      {fallbackGuide && (
        <div
          data-guide-ignore="true"
          onClick={() => setFallbackGuide(null)}
          style={{
            width: 'min(92vw, 440px)',
            bottom: 'max(16px, env(safe-area-inset-bottom))',
          }}
          className="fixed left-1/2 -translate-x-1/2 z-[125] bg-slate-900/95 border-2 border-emerald-400/80 rounded-2xl p-3 shadow-2xl flex items-start justify-between gap-3 cursor-pointer">
          <div className="min-w-0 flex flex-col gap-0.5">
            <span className="text-[11px] font-black uppercase text-emerald-300">
              ℹ️ {fallbackGuide.title}
            </span>
            <p className="text-xs text-slate-100 font-semibold leading-snug">
              {fallbackGuide.description}
            </p>
          </div>
          <button
            type="button"
            data-guide-ignore="true"
            onClick={(e) => {
              e.stopPropagation();
              setFallbackGuide(null);
            }}
            aria-label="Dismiss Guide"
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl bg-slate-800 text-white font-black text-xs shrink-0">
            ✕
          </button>
        </div>
      )}
    </>
  );
};
