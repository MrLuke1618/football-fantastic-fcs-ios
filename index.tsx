import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/chakra-petch/700-italic.css';
import './index.css';
import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { StatusBar } from '@capacitor/status-bar';
import { createRoot } from 'react-dom/client';
import { initNativeStorage } from './utils/nativeStorage';
import { ControllerHudOverlay } from './utils/ControllerHudOverlay';
import { AdSimulationOverlay, initializeNativeAds } from './utils/nativeAds';

const DESIGN_WIDTH = 1280;
const DESIGN_HEIGHT = 720;

function updateStageScale(): void {
  const viewport = document.getElementById('ios-stage-viewport');
  const stage = document.getElementById('ios-stage-frame-host');
  if (!viewport || !stage) return;

  const cs = window.getComputedStyle(viewport);
  const padX =
    (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
  const padY =
    (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);

  const availableWidth = Math.max(1, viewport.clientWidth - padX);
  const availableHeight = Math.max(1, viewport.clientHeight - padY);
  const scale = Math.min(
    availableWidth / DESIGN_WIDTH,
    availableHeight / DESIGN_HEIGHT,
  );
  stage.style.setProperty('--stage-scale', String(scale));
}

function syncGuideModeToFrame(active: boolean): void {
  const frame = document.getElementById('ios-game-frame') as HTMLIFrameElement | null;
  if (!frame || !frame.contentWindow) return;
  (frame.contentWindow as unknown as { __iosGuideMode?: boolean }).__iosGuideMode = active;
  frame.contentWindow.postMessage({ type: 'IOS_GUIDE_MODE', active }, '*');
}

const IosShellOverlay: React.FC = () => {
  const [guideMode, setGuideMode] = useState(false);

  useEffect(() => {
    syncGuideModeToFrame(guideMode);
  }, [guideMode]);

  useEffect(() => {
    const onMessage = (ev: MessageEvent) => {
      if (ev.data && ev.data.type === 'IOS_GUIDE_MODE_SYNC') {
        setGuideMode(Boolean(ev.data.active));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  return (
    <>
      <button
        type="button"
        data-guide-ignore="true"
        onClick={() => setGuideMode((v) => !v)}
        aria-label="Toggle Guide Inspect Mode"
        title="Toggle Guide Inspect Mode — Tap any button to update the bottom GUIDE bar without clicking it"
        style={{
          top: 'max(8px, env(safe-area-inset-top))',
          right: 'max(8px, env(safe-area-inset-right))',
        }}
        className={`fixed z-[130] min-w-[44px] min-h-[44px] px-2.5 rounded-xl border-2 font-black text-xs flex items-center justify-center shadow-lg transition-colors ${
          guideMode
            ? 'bg-amber-400 border-white text-slate-950'
            : 'bg-slate-900/90 hover:bg-slate-800 border-amber-400/60 text-amber-300'
        }`}>
        {guideMode ? '? ON' : '?'}
      </button>

      <ControllerHudOverlay />
      <AdSimulationOverlay />

      <div className="ios-portrait-guard" role="status" aria-live="polite">
        <div className="max-w-xs bg-slate-900 border-2 border-emerald-500/60 rounded-2xl p-5 shadow-2xl flex flex-col items-center gap-2">
          <span className="text-3xl">📱↔️</span>
          <h2 className="text-base font-black text-amber-300">
            Landscape Orientation Required
          </h2>
          <p className="text-xs text-slate-200 leading-relaxed">
            Rotate your device to Landscape to play Football Fantastic FCs.
          </p>
        </div>
      </div>
    </>
  );
};

async function bootstrap(): Promise<void> {
  updateStageScale();
  window.addEventListener('resize', updateStageScale);
  window.addEventListener('orientationchange', updateStageScale);
  if (typeof ResizeObserver !== 'undefined') {
    const vp = document.getElementById('ios-stage-viewport');
    if (vp) new ResizeObserver(updateStageScale).observe(vp);
  }

  await initNativeStorage();
  initializeNativeAds().catch(() => {});

  if (Capacitor.isNativePlatform()) {
    StatusBar.hide().catch(() => {});
  }

  const frameHost = document.getElementById('ios-stage-frame-host');
  if (frameHost) {
    const frame = document.createElement('iframe');
    frame.id = 'ios-game-frame';
    frame.title = 'Football Fantastic FCs';
    frame.src = './stage.html';
    frame.allow = 'autoplay; gamepad; fullscreen';
    frame.style.width = '1280px';
    frame.style.height = '720px';
    frame.style.border = '0';
    frame.style.display = 'block';
    frameHost.innerHTML = '';
    frameHost.appendChild(frame);
  }

  const shellHost = document.getElementById('ios-shell-root');
  if (shellHost) {
    createRoot(shellHost).render(<IosShellOverlay />);
  }
}

void bootstrap();
