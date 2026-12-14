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

let safeProbeEl: HTMLDivElement | null = null;
function getSafeAreaProbe(): HTMLDivElement {
  if (!safeProbeEl) {
    safeProbeEl = document.createElement('div');
    safeProbeEl.style.cssText =
      'position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;' +
      'padding:env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);';
    document.body.appendChild(safeProbeEl);
  }
  return safeProbeEl;
}

function updateStageScale(): void {
  const stage = document.getElementById('ios-stage-frame-host');
  if (!stage) return;

  const cs = window.getComputedStyle(getSafeAreaProbe());
  let insetTop = parseFloat(cs.paddingTop) || 0;
  let insetRight = parseFloat(cs.paddingRight) || 0;
  let insetBottom = parseFloat(cs.paddingBottom) || 0;
  let insetLeft = parseFloat(cs.paddingLeft) || 0;

  const qaSafeX = parseFloat(
    window.getComputedStyle(document.documentElement).getPropertyValue('--qa-safe-x'),
  );
  if (!Number.isNaN(qaSafeX) && qaSafeX > 0) {
    insetLeft = Math.max(insetLeft, qaSafeX);
  } else if (
    insetLeft === 0 &&
    insetRight === 0 &&
    window.screen.width > window.screen.height &&
    (window.devicePixelRatio || 1) >= 3
  ) {
    insetLeft = 59;
  }

  const safeX = Math.max(insetLeft, insetRight, 16);
  const safeY = Math.max(insetTop, insetBottom, 8);
  const scale = Math.min(
    (window.innerWidth - safeX * 2) / DESIGN_WIDTH,
    (window.innerHeight - safeY * 2) / DESIGN_HEIGHT,
  );
  stage.style.setProperty('--stage-scale', String(Math.max(0.1, scale)));
}

const IosShellOverlay: React.FC = () => {
  return (
    <>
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
