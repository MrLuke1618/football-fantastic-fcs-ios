import React, { useEffect, useRef, useState } from 'react';

export interface ActiveTouchGuide {
  title: string;
  description: string;
}

interface TouchGuideBridgeProps {
  guideMode: boolean;
  onToggleGuideMode: () => void;
}

function extractButtonGuide(btn: HTMLElement): ActiveTouchGuide {
  const explicitGuide = btn.getAttribute('data-guide')?.trim();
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
 * Universal iOS / Touchscreen Button Guide Bridge:
 * 1) Long-press (~350ms hold) on any button shows its guide tooltip and suppresses the synthetic release click.
 * 2) When `?` Guide Mode is toggled ON, tapping any button shows its guide tooltip instead of firing its action.
 * Desktop mouse hover (`title` / `onMouseEnter`) remains completely intact.
 */
export const TouchGuideBridge: React.FC<TouchGuideBridgeProps> = ({
  guideMode,
  onToggleGuideMode,
}) => {
  const [activeGuide, setActiveGuide] = useState<ActiveTouchGuide | null>(null);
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

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      const target = e.target as HTMLElement | null;
      const btn = target?.closest('button, [role="button"]') as HTMLElement | null;
      if (!btn || btn.hasAttribute('data-guide-ignore')) return;

      clearHold();
      startPosRef.current = { x: e.clientX, y: e.clientY };
      holdTimerRef.current = window.setTimeout(() => {
        suppressNextClickRef.current = true;
        setActiveGuide(extractButtonGuide(btn));
        holdTimerRef.current = null;
      }, 350);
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
        const btn = target?.closest('button, [role="button"]') as HTMLElement | null;
        if (btn) {
          e.preventDefault();
          e.stopPropagation();
          setActiveGuide(extractButtonGuide(btn));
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

  return (
    <>
      {guideMode && !activeGuide && (
        <div
          data-guide-ignore="true"
          style={{
            width: 'min(92vw, 440px)',
            bottom: 'max(16px, env(safe-area-inset-bottom))',
          }}
          className="fixed left-1/2 -translate-x-1/2 z-[110] bg-slate-900/95 border-2 border-amber-400/75 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center justify-between gap-3 backdrop-blur-md">
          <div className="min-w-0">
            <div className="text-xs font-black text-amber-300 uppercase">
              ? Guide Mode Active
            </div>
            <div className="text-[12px] text-slate-200 leading-snug">
              Tap any button to read its guide without triggering it (or long-press ~350ms anytime).
            </div>
          </div>
          <button
            type="button"
            data-guide-ignore="true"
            onClick={onToggleGuideMode}
            className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shrink-0">
            Done
          </button>
        </div>
      )}

      {activeGuide && (
        <div
          data-guide-ignore="true"
          onClick={() => setActiveGuide(null)}
          style={{
            width: 'min(92vw, 440px)',
            bottom: 'max(16px, env(safe-area-inset-bottom))',
          }}
          className="fixed left-1/2 -translate-x-1/2 z-[115] bg-slate-900/95 border-2 border-emerald-400/80 rounded-2xl p-3.5 shadow-2xl flex items-start justify-between gap-3 backdrop-blur-md cursor-pointer">
          <div className="min-w-0 flex flex-col gap-1">
            <span className="text-[11px] font-black uppercase tracking-wide text-emerald-300">
              ℹ️ {activeGuide.title}
            </span>
            <p
              style={{ fontSize: 'clamp(0.85rem, 2.2vw, 0.98rem)' }}
              className="text-slate-100 font-semibold leading-snug break-words">
              {activeGuide.description}
            </p>
          </div>
          <button
            type="button"
            data-guide-ignore="true"
            onClick={(e) => {
              e.stopPropagation();
              setActiveGuide(null);
            }}
            aria-label="Dismiss Button Guide"
            className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-slate-800 hover:bg-emerald-500 text-white hover:text-slate-950 font-black text-xs shrink-0 flex items-center justify-center">
            ✕
          </button>
        </div>
      )}
    </>
  );
};
