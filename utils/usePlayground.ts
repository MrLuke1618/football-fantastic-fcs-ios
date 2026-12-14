import { useCallback, useEffect, useRef, useState } from 'react';

const RTL_LANGUAGE_CODES = new Set([
  'ar', 'he', 'iw', 'fa', 'ur', 'ps', 'sd', 'ug', 'yi', 'ji', 'ckb', 'dv',
]);
const RTL_SCRIPTS = new Set(['arab', 'hebr', 'thaa', 'nkoo', 'adlm']);
const LTR_SCRIPTS = new Set([
  'latn', 'cyrl', 'deva', 'guru', 'beng', 'orya', 'taml', 'telu', 'knda', 'mlym', 'gujr', 'thai',
]);

export function syncDocumentLocaleDirection(): void {
  if (typeof document === 'undefined' || !document.documentElement) return;
  const root = document.documentElement;
  if (root.dir) return;
  const rawLang = (root.lang || '').trim();
  if (!rawLang) {
    root.dir = 'ltr';
    return;
  }
  const subtags = rawLang
    .replace(/_/g, '-')
    .split('-')
    .map((part) => part.toLowerCase())
    .filter(Boolean);
  const script = subtags
    .slice(1)
    .find((part) => part.length === 4 && /^[a-z]{4}$/.test(part));
  let isRtl = false;
  if (script && RTL_SCRIPTS.has(script)) {
    isRtl = true;
  } else if (script && LTR_SCRIPTS.has(script)) {
    isRtl = false;
  } else if (subtags.length > 0 && RTL_LANGUAGE_CODES.has(subtags[0])) {
    isRtl = true;
  }
  root.dir = isRtl ? 'rtl' : 'ltr';
}

const NOOP_SDK = {
  init: () => Promise.resolve(),
  createLobby: (cb?: (info: any) => void) => cb?.({}),
  getLobby: (arg1: any, arg2?: any) => {
    const cb = typeof arg1 === 'function' ? arg1 : arg2;
    if (typeof cb === 'function') cb({});
  },
  updatePlayerPresence: (arg1: any, arg2?: any, arg3?: any) => {
    const cb = typeof arg1 === 'function' ? arg1 : typeof arg2 === 'function' ? arg2 : arg3;
    if (typeof cb === 'function') cb(true);
  },
  startGame: () => {},
  sendGameEvent: () => {},
  scoreUpdated: () => {},
  levelComplete: () => {},
  gameOver: () => {},
  showLeaderboard: () => {},
  pauseStateChanged: () => {},
};

export function usePlayground(_options?: { enabled?: boolean }) {
  const onGameEventRef = useRef<((event: any) => void) | null>(null);
  const onPresenceEventRef = useRef<((presence: any) => void) | null>(null);
  const onLobbyStatusRef = useRef<((status: any) => void) | null>(null);

  useEffect(() => {
    syncDocumentLocaleDirection();
  }, []);

  return {
    sdk: NOOP_SDK,
    isReady: true,
    onGameEventRef,
    onPresenceEventRef,
    onLobbyStatusRef,
  };
}

export interface HostPlaygroundBootState {
  readonly unlockedLevel?: unknown;
  readonly score?: unknown;
  readonly autoStart?: unknown;
}

export interface PlaygroundBootState {
  readonly level: number;
  readonly score: number;
  readonly autoStart: boolean;
  readonly persistenceEnabled: boolean;
}

export function getPlaygroundBootState(): PlaygroundBootState {
  return {
    level: 1,
    score: 0,
    autoStart: false,
    persistenceEnabled: true,
  };
}

export interface UsePlaygroundResumeOptions {
  isReady?: boolean;
  assetsReady?: boolean;
  onAutoStart?: () => void;
  autoStartTimeoutMs?: number;
}

export interface PlaygroundResumeState {
  readonly initialLevel: number;
  readonly initialScore: number;
  readonly persistenceEnabled: boolean;
  readonly autoStartPending: boolean;
}

export function usePlaygroundResume(_options?: UsePlaygroundResumeOptions): PlaygroundResumeState {
  return {
    initialLevel: 1,
    initialScore: 0,
    persistenceEnabled: true,
    autoStartPending: false,
  };
}

export interface BaseGameState {
  status: string;
  score: number;
  level?: number | string;
}

export function usePlaygroundGameLifecycle(_gameState: BaseGameState, _sdk?: any) {
  // 100% offline iOS build: lifecycle telemetry is local only.
}

export function useRpc<RequestType, ResponseType>(_rpcName: string): [
  (payload: RequestType) => Promise<ResponseType>,
  boolean,
] {
  const [isLoading] = useState(false);
  const callRpc = useCallback((_payload: RequestType): Promise<ResponseType> => {
    return Promise.resolve(undefined as unknown as ResponseType);
  }, []);
  return [callRpc, isLoading];
}

export type NumberConfigEntry = {
  value: number;
  type: 'number';
  label: string;
  group: string;
  min?: number;
  max?: number;
  step?: number;
};

export type BooleanConfigEntry = {
  value: boolean;
  type: 'boolean';
  label: string;
  group: string;
};

export type ColorConfigEntry = {
  value: string;
  type: 'color';
  label: string;
  group: string;
};

export type SelectConfigEntry = {
  value: string;
  type: 'select';
  label: string;
  group: string;
  options: string[];
};

export type Vector2ConfigEntry = {
  value: { x: number; y: number };
  type: 'vector2';
  label: string;
  group: string;
};

export type ConfigEntry =
  | NumberConfigEntry
  | BooleanConfigEntry
  | ColorConfigEntry
  | SelectConfigEntry
  | Vector2ConfigEntry;

export type GameConfig = Record<string, ConfigEntry>;

export type ConfigValues<T extends GameConfig> = {
  [K in keyof T]: T[K]['value'];
};
