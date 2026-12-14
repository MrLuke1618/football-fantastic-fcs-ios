import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/chakra-petch/700-italic.css';
import './index.css';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { initGamepadBridge } from './utils/gamepadBridge';
import { TouchGuideBridge } from './utils/touchGuide';

const StageTouchOverlay: React.FC = () => {
  const [guideMode, setGuideMode] = useState(false);
  const guideModeRef = useRef(guideMode);
  guideModeRef.current = guideMode;

  useEffect(() => {
    const applyButtonStyle = (btn: HTMLButtonElement, active: boolean) => {
      const pressed = active ? 'true' : 'false';
      const nextClass = `h-9 w-9 min-w-[36px] rounded-lg border text-sm font-black flex items-center justify-center transition-colors shrink-0 leading-none ${
        active
          ? 'bg-amber-400 border-amber-200 text-slate-950 shadow'
          : 'bg-slate-900 hover:bg-slate-800 border-amber-400/60 text-amber-300'
      }`;
      if (btn.textContent !== '?') btn.textContent = '?';
      if (btn.getAttribute('aria-pressed') !== pressed) btn.setAttribute('aria-pressed', pressed);
      if (btn.className !== nextClass) btn.className = nextClass;
    };

    let isUpdating = false;
    const ensureHeaderButton = () => {
      if (isUpdating) return;
      isUpdating = true;
      try {
        const existing = document.getElementById('ios-header-guide-btn') as HTMLButtonElement | null;
        const menuBtn = document.querySelector(
          '[data-guide="nav_open_drawer"], [data-guide="drawer_close"]',
        ) as HTMLElement | null;

        let targetContainer: HTMLElement | null = null;
        let insertBeforeEl: HTMLElement | null = null;

        if (menuBtn && menuBtn.parentElement && menuBtn.parentElement.parentElement) {
          insertBeforeEl = menuBtn.parentElement;
          targetContainer = insertBeforeEl.parentElement;
        } else {
          const closeBtn = Array.from(document.querySelectorAll('button')).find((b) => {
            if (b.id === 'ios-header-guide-btn') return false;
            const txt = (b.innerText || '').trim();
            const isClose = /^(✕|×)(\s*Close)?$|^Close$/i.test(txt) || /close/i.test(b.getAttribute('aria-label') || '');
            if (!isClose) return false;
            const rect = b.getBoundingClientRect();
            return rect.width > 0 && rect.top >= 0 && rect.top <= 140;
          }) as HTMLElement | undefined;

          if (closeBtn && closeBtn.parentElement) {
            targetContainer = closeBtn.parentElement;
            insertBeforeEl = closeBtn;
          }
        }

        if (targetContainer && insertBeforeEl) {
          if (existing && existing.parentElement === targetContainer) {
            applyButtonStyle(existing, guideModeRef.current);
            return;
          }
          const btn = existing || document.createElement('button');
          btn.id = 'ios-header-guide-btn';
          btn.type = 'button';
          btn.setAttribute('data-guide-ignore', 'true');
          btn.setAttribute('data-guide-tag', 'GUIDE');
          btn.setAttribute('data-guide-text', 'GUIDE INSPECT ACTIVE — Tap any button to preview its effect');
          btn.setAttribute('aria-label', 'Toggle Guide Inspect Mode');
          btn.title = 'Toggle Guide Inspect Mode — Tap any button to preview its GUIDE bar description';
          btn.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            setGuideMode((v) => !v);
          };
          applyButtonStyle(btn, guideModeRef.current);
          targetContainer.insertBefore(btn, insertBeforeEl);
        }
      } finally {
        isUpdating = false;
      }
    };

    ensureHeaderButton();
    const rootEl = document.getElementById('root');
    const observer = new MutationObserver(ensureHeaderButton);
    if (rootEl) {
      observer.observe(rootEl, { childList: true, subtree: true });
    }
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const existing = document.getElementById('ios-header-guide-btn') as HTMLButtonElement | null;
    if (existing) {
      existing.textContent = '?';
      existing.setAttribute('aria-pressed', guideMode ? 'true' : 'false');
      existing.className = `h-9 w-9 min-w-[36px] rounded-lg border text-sm font-black flex items-center justify-center transition-colors shrink-0 leading-none ${
        guideMode
          ? 'bg-amber-400 border-amber-200 text-slate-950 shadow'
          : 'bg-slate-900 hover:bg-slate-800 border-amber-400/60 text-amber-300'
      }`;
    }
  }, [guideMode]);

  return (
    <TouchGuideBridge
      guideMode={guideMode}
      onToggleGuideMode={() => setGuideMode((v) => !v)}
    />
  );
};

initGamepadBridge();

const touchHost = document.getElementById('stage-touch-root');
if (touchHost) {
  createRoot(touchHost).render(<StageTouchOverlay />);
}

void import('./browserGame.js');
