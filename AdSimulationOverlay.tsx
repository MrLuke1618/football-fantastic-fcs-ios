import React, { useEffect, useState } from 'react';
import {
  AdSimulationRequest,
  subscribeAdSimulation,
} from './utils/nativeAds';

/**
 * Web/Desktop iOS Ad & ATT Simulation Overlay.
 * Shows the exact user-facing flow (Apple ATT dialog, Rewarded Video countdown,
 * and Post-Match Interstitial) when running outside native iOS.
 */
export const AdSimulationOverlay: React.FC = () => {
  const [req, setReq] = useState<AdSimulationRequest | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(5);

  useEffect(() => {
    return subscribeAdSimulation((next) => {
      setReq(next);
      if (next?.kind === 'REWARDED') {
        setSecondsLeft(5);
      } else if (next?.kind === 'INTERSTITIAL') {
        setSecondsLeft(3);
      }
    });
  }, []);

  useEffect(() => {
    if (!req || req.kind === 'ATT') return;
    if (secondsLeft <= 0) return;
    const t = window.setTimeout(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [req, secondsLeft]);

  if (!req) return null;

  if (req.kind === 'ATT') {
    return (
      <div className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
        <div className="w-full max-w-[300px] rounded-2xl bg-slate-100 text-slate-950 shadow-2xl overflow-hidden border border-white/60">
          <div className="px-5 pt-5 pb-4 text-center flex flex-col gap-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
              iOS ATT Simulation Preview
            </div>
            <h3 className="text-base font-bold leading-snug text-slate-900">
              Allow &ldquo;Football Fantastic FCs&rdquo; to track your activity
              across other companies&rsquo; apps and websites?
            </h3>
            <p className="text-xs leading-relaxed text-slate-600">
              This identifier will be used to deliver personalized football
              sponsor ads and measure ad performance.
            </p>
          </div>
          <div className="border-t border-slate-300 flex flex-col divide-y divide-slate-300 text-sm font-semibold">
            <button
              type="button"
              onClick={() => req.resolve('denied')}
              className="py-3 text-sky-600 hover:bg-slate-200/70 transition-colors">
              Ask App Not to Track
            </button>
            <button
              type="button"
              onClick={() => req.resolve('authorized')}
              className="py-3 text-sky-600 font-bold hover:bg-slate-200/70 transition-colors">
              Allow
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (req.kind === 'REWARDED') {
    const canClaim = secondsLeft <= 0;
    return (
      <div className="fixed inset-0 z-[120] bg-slate-950/95 flex flex-col items-center justify-between p-4 sm:p-6">
        <div className="w-full max-w-2xl flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-[11px] font-black">
            📺 TEST REWARDED AD • GAME AUDIO MUTED
          </span>
          {canClaim ? (
            <button
              type="button"
              onClick={() => req.resolve(true)}
              className="px-4 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-lg">
              ✓ Claim {req.rewardText}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-slate-800 text-slate-200 text-xs font-bold">
                Reward in {secondsLeft}s
              </span>
              <button
                type="button"
                onClick={() => req.resolve(false)}
                className="px-2.5 py-1 rounded-full bg-rose-950/80 hover:bg-rose-800 border border-rose-500/40 text-rose-200 text-[11px] font-bold">
                Skip (No Reward)
              </button>
            </div>
          )}
        </div>

        <div className="w-full max-w-xl rounded-2xl border-2 border-emerald-500/50 bg-gradient-to-br from-slate-900 via-emerald-950/40 to-slate-900 p-6 text-center flex flex-col items-center gap-3 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-400/60 flex items-center justify-center text-3xl">
            ⚽
          </div>
          <div className="text-xs font-black uppercase tracking-widest text-emerald-400">
            AdMob iOS Rewarded Video Simulation
          </div>
          <h3 className="text-xl font-black text-white">{req.reasonLabel}</h3>
          <p className="text-sm text-slate-300 max-w-md">
            On iPhone/iPad, Google AdMob plays a full-screen sponsor video here.
            Closing early grants nothing; finishing grants{' '}
            <span className="text-amber-300 font-black">{req.rewardText}</span>.
          </p>
          <div className="w-full max-w-xs h-2 bg-slate-800 rounded-full overflow-hidden mt-1">
            <div
              className="h-full bg-emerald-400 transition-all duration-700"
              style={{ width: `${((5 - secondsLeft) / 5) * 100}%` }}
            />
          </div>
        </div>

        <div className="text-[11px] text-slate-400">
          App Store Standard: Opt-in only • Never forced mid-match
        </div>
      </div>
    );
  }

  const canDismiss = secondsLeft <= 0;
  return (
    <div className="fixed inset-0 z-[120] bg-slate-950/95 flex flex-col items-center justify-between p-4 sm:p-6">
      <div className="w-full max-w-2xl flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-full bg-sky-500/20 border border-sky-400/50 text-sky-300 text-[11px] font-black">
          📺 TEST INTERSTITIAL AD • GAME AUDIO MUTED
        </span>
        <button
          type="button"
          disabled={!canDismiss}
          onClick={() => req.resolve()}
          className={`px-4 py-1.5 rounded-full font-black text-xs transition-colors ${
            canDismiss
              ? 'bg-white hover:bg-slate-200 text-slate-950 cursor-pointer'
              : 'bg-slate-800 text-slate-400 cursor-not-allowed'
          }`}>
          {canDismiss ? '✕ Close Ad' : `Skip in ${secondsLeft}s`}
        </button>
      </div>

      <div className="w-full max-w-xl rounded-2xl border-2 border-sky-400/50 bg-gradient-to-br from-slate-900 via-sky-950/40 to-slate-900 p-6 text-center flex flex-col items-center gap-3 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/20 border border-sky-400/60 flex items-center justify-center text-3xl">
          🏟️
        </div>
        <div className="text-xs font-black uppercase tracking-widest text-sky-400">
          AdMob iOS Interstitial Simulation ({req.reasonLabel})
        </div>
        <h3 className="text-xl font-black text-white">
          Between-Match Sponsor Break
        </h3>
        <p className="text-sm text-slate-300 max-w-md">
          Shown only after full-time (every 2 matches, never on Matchday 1,
          never mid-match) to keep gameplay smooth and App Store compliant.
        </p>
      </div>

      <div className="text-[11px] text-slate-400">
        Frequency Cap: Max 1 per 2 matches / 90s cooldown
      </div>
    </div>
  );
};
