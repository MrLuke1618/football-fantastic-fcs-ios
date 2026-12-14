import React, { useEffect, useState } from 'react';
import {
  getConnectedGamepadInfo,
  type GamepadStatusDetail,
} from './gamepadBridge';
import { hapticMenuTap } from './nativeHaptics';

export function ControllerHudOverlay(): React.ReactElement | null {
  const [status, setStatus] = useState<GamepadStatusDetail>(
    getConnectedGamepadInfo,
  );
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onStatus = (ev: Event) => {
      const detail = (ev as CustomEvent<GamepadStatusDetail>).detail;
      if (detail) {
        setStatus(detail);
        if (!detail.connected) setExpanded(false);
      }
    };
    window.addEventListener('fffc-gamepad-status', onStatus);
    return () => {
      window.removeEventListener('fffc-gamepad-status', onStatus);
    };
  }, []);

  if (!status.connected) return null;

  return (
    <div className="fixed bottom-3 right-3 z-[9990] flex flex-col items-end gap-1.5 pointer-events-none">
      {expanded && (
        <div className="pointer-events-auto bg-slate-950 border-2 border-emerald-500/60 rounded-2xl p-3 shadow-2xl w-64 text-slate-100">
          <div className="flex items-center justify-between gap-2 pb-1.5 mb-1.5 border-b border-slate-800">
            <span className="text-[11px] font-black text-emerald-400 uppercase tracking-wide truncate">
              🎮 {status.name || 'Bluetooth Controller'}
            </span>
            <button
              type="button"
              onClick={() => {
                hapticMenuTap();
                setExpanded(false);
              }}
              className="text-[11px] font-black text-slate-400 hover:text-white px-1.5">
              ✕
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[10px] font-bold">
            <span className="text-amber-300">D-Pad / Stick</span>
            <span className="text-slate-300 text-right">Navigate</span>
            <span className="text-amber-300">A / Cross</span>
            <span className="text-slate-300 text-right">Confirm</span>
            <span className="text-amber-300">B / Circle</span>
            <span className="text-slate-300 text-right">Back / Close</span>
            <span className="text-amber-300">X / Square</span>
            <span className="text-slate-300 text-right">Encourage [Q]</span>
            <span className="text-amber-300">Y / Triangle</span>
            <span className="text-slate-300 text-right">Demand [W]</span>
            <span className="text-amber-300">LB</span>
            <span className="text-slate-300 text-right">Tighten [E]</span>
            <span className="text-amber-300">RB</span>
            <span className="text-slate-300 text-right">Call Pass [C]</span>
            <span className="text-amber-300">Start</span>
            <span className="text-slate-300 text-right">Pause</span>
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={() => {
          hapticMenuTap();
          setExpanded((v) => !v);
        }}
        className="pointer-events-auto min-h-[32px] px-3 py-1 rounded-full bg-slate-950/95 border border-emerald-500/60 text-emerald-400 text-[11px] font-black shadow-lg hover:bg-slate-900">
        🎮 Controller Ready {expanded ? '▾' : '▸ Map'}
      </button>
    </div>
  );
}
