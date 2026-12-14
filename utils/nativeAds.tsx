import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  AdMob,
  MaxAdContentRating,
  RewardAdPluginEvents,
} from '@capacitor-community/admob';

/**
 * Google official iOS test Ad Unit IDs (safe for development & TestFlight).
 * Replace via Vite env vars or constants before App Store production release.
 */
export const ADMOB_IOS_CONFIG = {
  appId:
    import.meta.env.VITE_ADMOB_IOS_APP_ID ||
    'ca-app-pub-3940256099942544~1458002511',
  rewardedAdId:
    import.meta.env.VITE_ADMOB_IOS_REWARDED_ID ||
    'ca-app-pub-3940256099942544/1712485313',
  interstitialAdId:
    import.meta.env.VITE_ADMOB_IOS_INTERSTITIAL_ID ||
    'ca-app-pub-3940256099942544/4411468910',
  isTesting: import.meta.env.VITE_ADMOB_TESTING !== 'false',
};

export type AdSimKind = 'ATT' | 'REWARDED' | 'INTERSTITIAL';

export interface ActiveAdSimulation {
  kind: AdSimKind;
  rewardLabel?: string;
  onComplete: (granted: boolean) => void;
}

type SimListener = (sim: ActiveAdSimulation | null) => void;

const simListeners = new Set<SimListener>();
let adsInitialized = false;
let completedMatchesSinceAd = 0;

function emitSimulation(sim: ActiveAdSimulation | null) {
  simListeners.forEach((fn) => fn(sim));
}

export function subscribeAdSimulation(listener: SimListener): () => void {
  simListeners.add(listener);
  return () => {
    simListeners.delete(listener);
  };
}

/**
 * Initialize AdMob & request Apple App Tracking Transparency (ATT) once on iOS.
 * EU UMP consent is intentionally omitted since this app excludes EU/UK regions.
 */
export async function initializeNativeAds(): Promise<void> {
  if (adsInitialized) return;
  adsInitialized = true;

  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    await AdMob.initialize({
      initializeForTesting: ADMOB_IOS_CONFIG.isTesting,
      maxAdContentRating: MaxAdContentRating.General,
    });
    const status = await AdMob.trackingAuthorizationStatus();
    if (status.status === 'notDetermined') {
      await AdMob.requestTrackingAuthorization();
    }
  } catch {
    // Never block app boot if ad SDK initialization fails offline
  }
}

/**
 * Interactive preview of the iOS ATT dialog on web/desktop (or status check on iOS).
 */
export function triggerAttSimulation(): Promise<'authorized' | 'denied'> {
  if (Capacitor.isNativePlatform()) {
    return AdMob.requestTrackingAuthorization()
      .then(() => AdMob.trackingAuthorizationStatus())
      .then((s) => (s.status === 'authorized' ? 'authorized' : 'denied'))
      .catch(() => 'denied');
  }

  return new Promise((resolve) => {
    emitSimulation({
      kind: 'ATT',
      onComplete: (allowed) => {
        emitSimulation(null);
        resolve(allowed ? 'authorized' : 'denied');
      },
    });
  });
}

/**
 * Show an opt-in Rewarded Video Ad.
 * Returns true ONLY if the user watched to completion and earned the reward.
 */
export async function showRewardedAd(
  rewardLabel: string,
  onAudioPause?: (paused: boolean) => void,
): Promise<boolean> {
  onAudioPause?.(true);

  if (Capacitor.isNativePlatform()) {
    try {
      let rewarded = false;
      const rewardHandle = await AdMob.addListener(
        RewardAdPluginEvents.Rewarded,
        () => {
          rewarded = true;
        },
      );
      await AdMob.prepareRewardVideoAd({
        adId: ADMOB_IOS_CONFIG.rewardedAdId,
        isTesting: ADMOB_IOS_CONFIG.isTesting,
      });
      await AdMob.showRewardVideoAd();
      await rewardHandle.remove();
      onAudioPause?.(false);
      return rewarded;
    } catch {
      onAudioPause?.(false);
      return false;
    }
  }

  return new Promise((resolve) => {
    emitSimulation({
      kind: 'REWARDED',
      rewardLabel,
      onComplete: (granted) => {
        emitSimulation(null);
        onAudioPause?.(false);
        resolve(granted);
      },
    });
  });
}

/**
 * Frequency-capped post-match Interstitial Ad (never on first match; once every 2 matches).
 */
export async function maybeShowPostMatchInterstitial(
  forceDemo = false,
  onAudioPause?: (paused: boolean) => void,
): Promise<boolean> {
  if (!forceDemo) { return false; completedMatchesSinceAd += 1;
    // Skip Match #1 so new players aren't hit with an ad immediately, then show every 2nd match
    if (completedMatchesSinceAd < 2) {
      return false;
    }
    completedMatchesSinceAd = 0;
  }

  onAudioPause?.(true);

  if (Capacitor.isNativePlatform()) {
    try {
      await AdMob.prepareInterstitial({
        adId: ADMOB_IOS_CONFIG.interstitialAdId,
        isTesting: ADMOB_IOS_CONFIG.isTesting,
      });
      await AdMob.showInterstitial();
      onAudioPause?.(false);
      return true;
    } catch {
      onAudioPause?.(false);
      return false;
    }
  }

  return new Promise((resolve) => {
    emitSimulation({
      kind: 'INTERSTITIAL',
      onComplete: () => {
        emitSimulation(null);
        onAudioPause?.(false);
        resolve(true);
      },
    });
  });
}

/**
 * Web/Desktop Simulation Overlay so developers can experience the exact iOS ATT,
 * Rewarded Video, and Interstitial Ad flows from the player's perspective.
 */
export const AdSimulationOverlay: React.FC = () => {
  const [sim, setSim] = useState<ActiveAdSimulation | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);

  useEffect(() => {
    return subscribeAdSimulation((next) => {
      setSim(next);
      if (next?.kind === 'REWARDED') {
        setSecondsLeft(5);
      } else if (next?.kind === 'INTERSTITIAL') {
        setSecondsLeft(3);
      } else {
        setSecondsLeft(0);
      }
    });
  }, []);

  useEffect(() => {
    if (!sim || secondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [sim, secondsLeft]);

  if (!sim) return null;

  if (sim.kind === 'ATT') {
    return (
      <div className="fixed inset-0 z-[120] bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="w-full max-w-[300px] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden text-center">
          <div className="p-4 flex flex-col gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-sky-400">
              iOS App Tracking Transparency Preview
            </span>
            <h3 className="text-sm font-black text-white leading-snug">
              Allow â€œFootball Fantastic FCsâ€ to track your activity across other
              companiesâ€™ apps and websites?
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              This identifier will be used to deliver personalized ads and
              measure ad performance.
            </p>
          </div>
          <div className="border-t border-slate-800 grid grid-cols-1 divide-y divide-slate-800">
            <button
              type="button"
              onClick={() => sim.onComplete(false)}
              className="py-2.5 text-xs font-bold text-sky-400 hover:bg-slate-800 transition-colors">
              Ask App Not to Track
            </button>
            <button
              type="button"
              onClick={() => sim.onComplete(true)}
              className="py-2.5 text-xs font-black text-sky-300 hover:bg-slate-800 transition-colors">
              Allow
            </button>
          </div>
        </div>
      </div>
    );
  }

  const isRewarded = sim.kind === 'REWARDED';
  const canClaim = secondsLeft <= 0;

  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/95 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border-2 border-amber-400/60 rounded-2xl p-5 shadow-2xl flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-[10px] font-black uppercase">
            {isRewarded
              ? 'ðŸ“º iOS Rewarded Ad Simulation'
              : 'ðŸ“º iOS Interstitial Ad Simulation'}
          </span>
          {isRewarded ? (
            canClaim ? (
              <button
                type="button"
                onClick={() => sim.onComplete(true)}
                className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs">
                âœ“ Claim &amp; Close
              </button>
            ) : (
              <button
                type="button"
                onClick={() => sim.onComplete(false)}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white font-bold text-[11px]">
                Skip ({secondsLeft}s â€” No Reward)
              </button>
            )
          ) : (
            <button
              type="button"
              disabled={!canClaim}
              onClick={() => sim.onComplete(true)}
              className={`px-3 py-1 rounded-lg font-black text-xs ${
                canClaim
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                  : 'bg-slate-800 text-slate-400 cursor-not-allowed'
              }`}>
              {canClaim ? 'âœ• Close Ad' : `Close in ${secondsLeft}s`}
            </button>
          )}
        </div>

        <div className="rounded-xl bg-gradient-to-br from-slate-950 via-emerald-950/50 to-slate-950 border border-emerald-500/40 p-5 text-center flex flex-col items-center gap-2">
          <div className="text-3xl">{isRewarded ? 'ðŸŽ' : 'âš½'}</div>
          <div className="text-sm font-black text-white">
            {isRewarded
              ? `Sponsor Video Ad â€” ${sim.rewardLabel || '+300 CR Bonus'}`
              : 'Post-Match Sponsor Spotlight'}
          </div>
          <p className="text-xs text-slate-300">
            {canClaim
              ? isRewarded
                ? 'Reward unlocked! Tap Claim & Close to collect your bonus.'
                : 'Ad finished. Tap Close Ad to return to the Club Hub.'
              : `Game audio is paused while ad playsâ€¦ ${secondsLeft}s remaining`}
          </p>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-1">
            <div
              className="h-full bg-emerald-400 transition-all duration-700"
              style={{
                width: `${
                  isRewarded
                    ? ((5 - secondsLeft) / 5) * 100
                    : ((3 - secondsLeft) / 3) * 100
                }%`,
              }}
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-400 text-center">
          On iPhone/iPad, this triggers native Google AdMob (Test IDs enabled in
          dev).
        </div>
      </div>
    </div>
  );
};

