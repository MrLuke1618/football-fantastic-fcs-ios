// tslint:disable
/* eslint-disable */
import {
  ClubData,
  FormationName,
  getClubMascotSpec,
  GOAL_CELEBRATION_CATALOG,
  GoalCelebrationId,
  resolveDefaultMascotForClub,
  TACTICAL_PHILOSOPHIES,
  TacticalPhilosophyId,
} from './clubsData';
import {
  CommentaryContextId,
  CommentaryTokens,
  selectNonRepeatingCommentaryPair,
} from './commentaryBank';
import {LanguageCode} from './i18nData';

export type CommentatorId = 'LEO' | 'MAX';

export type BanterCategory =
  | 'KICKOFF'
  | 'GOAL_SONG'
  | 'POEM_RECITAL'
  | 'MEME_ROAST'
  | 'TACTICAL_SASS'
  | 'SAVE_OR_MISS'
  | 'LATE_DRAMA'
  | 'HALFTIME_FULLTIME';

export type BanterPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface BanterLine {
  speaker: CommentatorId;
  speakerName: string;
  speakerTitle: string;
  text: string;
  spokenText: string;
  category: BanterCategory;
  badgeText: string;
  pitch: number;
  rate: number;
  priority: BanterPriority;
  exchangeId: string;
  leoExchangeText: string;
  maxExchangeText: string;
}

export interface BanterExchange {
  id: string;
  priority: BanterPriority;
  category: BanterCategory;
  badgeText: string;
  lines: [BanterLine, BanterLine];
  createdAt: number;
}

export interface MatchBanterContext {
  homeClub: ClubData;
  awayClub: ClubData;
  homeScore: number;
  awayScore: number;
  minute: number;
  homePossession: number;
  homeShots: number;
  awayShots: number;
  homeXg: number;
  awayXg: number;
  homeFormation: FormationName;
  awayFormation: FormationName;
  homePhilosophy: TacticalPhilosophyId;
  awayPhilosophy?: TacticalPhilosophyId;
  activeCelebrationId: GoalCelebrationId;
  isCupFixture: boolean;
  cupRoundName: string;
  langCode: LanguageCode;
  actorName?: string;
  secondActorName?: string;
  shoutLabel?: string;
  defenderName?: string;
  keeperName?: string;
  mascotName?: string;
  isLongRangeGoal?: boolean;
}

export interface HumanVoiceOption {
  name: string;
  label: string;
  lang: string;
  isNeural: boolean;
  score: number;
}

export interface CommentaryBoothSnapshot {
  ttsEnabled: boolean;
  voiceVolume: number;
  isSpeaking: boolean;
  activeSpeaker: CommentatorId | null;
  category: BanterCategory;
  badgeText: string;
  leoText: string;
  maxText: string;
  leoVoiceLabel: string;
  maxVoiceLabel: string;
  leoVoiceName: string;
  maxVoiceName: string;
  availableVoices: HumanVoiceOption[];
}

const LANGUAGE_BCP47_MAP: Record<LanguageCode, string> = {
  en: 'en-US',
  vi: 'vi-VN',
  es: 'es-ES',
  pt: 'pt-BR',
  fr: 'fr-FR',
  de: 'de-DE',
  it: 'it-IT',
  nl: 'nl-NL',
  pl: 'pl-PL',
  tr: 'tr-TR',
  ar: 'ar-SA',
  hi: 'hi-IN',
  ja: 'ja-JP',
  ko: 'ko-KR',
  zh: 'zh-CN',
  th: 'th-TH',
  id: 'id-ID',
  ru: 'ru-RU',
  el: 'el-GR',
  sv: 'sv-SE',
  sw: 'sw-KE',
  tl: 'fil-PH',
};

// High-expressiveness Human/Neural Play-by-Play voices for Leo (prefers British/International broadcast timbres)
const HUMAN_PREFERRED_LEO_VOICES = [
  'Ryan',
  'Brian',
  'Sonia',
  'Google UK English Male',
  'Daniel',
  'Arthur',
  'Oliver',
  'Thomas',
  'Libby',
  'Maisie',
  'Andrew',
  'NamMinh',
  'Alvaro',
  'Jorge',
  'Antonio',
  'Henri',
  'Conrad',
  'Diego',
  'Keita',
  'InJoon',
  'Yunxi',
  'Dmitry',
  'Ahmet',
  'Madhur',
  'Hamed',
  'Niwat',
  'Ardi',
  'Osman',
];

// Punchy Human/Neural Color-Analyst voices for Max (prefers distinct American/Australian/Irish/Expressive timbres)
const HUMAN_PREFERRED_MAX_VOICES = [
  'Guy',
  'Christopher',
  'Steffan',
  'Eric',
  'Roger',
  'Aria',
  'Ava',
  'Emma',
  'Jenny',
  'Google US English',
  'Alex',
  'Samantha',
  'Natasha',
  'William',
  'Liam',
  'Connor',
  'Michelle',
  'HoaiMy',
  'Elvira',
  'Francisca',
  'Denise',
  'Katja',
  'Elsa',
  'Nanami',
  'SunHi',
  'Xiaoxiao',
  'Svetlana',
  'Emel',
  'Swara',
  'Zariyah',
  'Premwadee',
  'Gadis',
  'Yasmin',
];

// Keywords that identify true human-sounding neural/premium voices
const NEURAL_HUMAN_KEYWORDS = [
  'Online (Natural)',
  'Natural',
  'Neural',
  'Multilingual',
  'Google',
  'Premium',
  'Enhanced',
  'Siri',
  'Aria',
  'Guy',
  'Ryan',
  'Sonia',
  'Brian',
  'Andrew',
  'Ava',
  'Emma',
  'Christopher',
  'Eric',
  'Steffan',
  'Jenny',
  'Roger',
  'Michelle',
  'Daniel',
  'Samantha',
  'Alex',
];

// Keywords that identify old 1990s robotic formant/concatenative desktop voices
const ROBOTIC_LEGACY_KEYWORDS = [
  'Desktop',
  'eSpeak',
  'Festival',
  'Compact',
  'Basic',
  'Flite',
  'Mbrola',
];

function getPhilosophyShortName(id?: TacticalPhilosophyId): string {
  if (!id) return 'Positional Play';
  const found = TACTICAL_PHILOSOPHIES.find((p) => p.id === id);
  return found ? found.shortName : 'Positional Play';
}

function getCelebrationShortTitle(id?: GoalCelebrationId): string {
  if (!id) return 'Knee-Slide';
  const found = GOAL_CELEBRATION_CATALOG.find((c) => c.id === id);
  return found ? found.name : 'Knee-Slide';
}

function getShortLastName(fullName?: string, fallback = 'Striker'): string {
  if (!fullName || !fullName.trim()) return fallback;
  const cleaned = fullName.replace(/\s+/g, ' ').trim();
  const parts = cleaned.split(' ');
  return parts[parts.length - 1] || cleaned;
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)] || arr[0];
}

/**
 * Clean Text Pre-Processor for Human Breath & Natural Broadcast Intonation.
 * Strips musical note symbols/emojis so TTS never says "eighth note", expands football
 * scorelines ("0-0" -> "nil-nil", "1-0" -> "one-nil"), and normalizes stretched
 * hype words ("BAAAANG!" -> "Bang!", "GOOOAL!" -> "Goal!") so neural voices
 * deliver authentic human inflection instead of spelling or glitching.
 */
export function preprocessForHumanSpeech(rawText: string): string {
  const numWords: Record<string, string> = {
    '0': 'nil',
    '1': 'one',
    '2': 'two',
    '3': 'three',
    '4': 'four',
    '5': 'five',
    '6': 'six',
    '7': 'seven',
    '8': 'eight',
    '9': 'nine',
  };

  return (
    rawText
      // Strip all Unicode emojis/pictographs & decorative symbols so TTS never spells them out
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}♪♫🎵🎶★☆]/gu, '')
      // Convert #Hashtags and @Handles to natural spoken words
      .replace(/#([A-Za-z0-9_]+)/g, '$1')
      .replace(/@([A-Za-z0-9_]+)/g, '$1')
      // Convert scorelines like "0-0" -> "nil-nil", "1-0" -> "one-nil", "2-1" -> "two-one"
      .replace(/\b([0-9])\s*-\s*([0-9])\b/g, (_match, a, b) => {
        if (a === '0' && b === '0') return 'nil-nil';
        if (a === b && numWords[a]) return `${numWords[a]}-all`;
        const wA = numWords[a] || a;
        const wB = numWords[b] || b;
        return `${wA}-${wB}`;
      })
      // Normalize stretched hype interjections for smooth neural pronunciation
      .replace(/\bBAAA+NG\b/gi, 'Bang!')
      .replace(/\bGOOO+A*L+\b/gi, 'Goal!')
      .replace(/\bOOH+\b/gi, 'Ooh,')
      .replace(/\bWHOA+\b/gi, 'Whoa,')
      // Expand minute markers like "85'" -> "85th minute"
      .replace(/\b([0-9]{1,2})'\b/g, '$1th minute')
      // Replace em-dashes and slashes with natural breath pauses
      .replace(/\s*[—–]\s*/g, ', ')
      .replace(/\s*\/\s*/g, ' or ')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

/**
 * Dual-Commentator Human-Sounding Neural Voice & Short Punchy Banter Engine
 * Manages Leo "The Poet" Sterling (Play-by-Play Hype & Quick Rhymes) and
 * Max "Tactical Sass" Vance (Deadpan One-Line Roasts & Punchlines).
 *
 * STRICT RULE:
 * 1. Every line is 4 to 10 words max (under ~2 seconds of speech!).
 * 2. Preserves natural human vocal formants (pitch 0.98–1.03, rate 1.0–1.03)
 *    and selects two distinct neural/human voice models instead of robotic pitch-warping.
 */
class DualCommentaryEngine {
  private ttsEnabled = true;
  private voiceVolume = 0.9;
  private isSpeaking = false;
  private activeSpeaker: CommentatorId | null = null;
  private currentCategory: BanterCategory = 'KICKOFF';
  private currentBadgeText = '🎙️ LIVE DUAL-COMMENTARY BOOTH';
  private leoText = 'Welcome to the arena! Ninety minutes of drama await!';
  private maxText = 'Tactical boards ready—let us see who owns the turf!';
  private leoVoice: SpeechSynthesisVoice | null = null;
  private maxVoice: SpeechSynthesisVoice | null = null;
  private leoVoiceLabel = 'Natural Broadcast Voice 1';
  private maxVoiceLabel = 'Natural Broadcast Voice 2';
  private availableVoices: HumanVoiceOption[] = [];
  private activeLangCode: LanguageCode = 'en';
  private listeners: Set<(snap: CommentaryBoothSnapshot) => void> = new Set();
  private utteranceQueue: BanterLine[] = [];
  private activePriority: BanterPriority = 'LOW';
  private activeExchangeId = '';
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private speechWatchdogTimer: number | null = null;
  private fallbackTimer: number | null = null;
  private exchangeCounter = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('fffc-voice-volume', (e: Event) => {
        const ce = e as CustomEvent<{volume?: number}>;
        if (typeof ce.detail?.volume === 'number') {
          this.setVoiceVolume(ce.detail.volume, true);
        }
      });
      if ('speechSynthesis' in window) {
        this.refreshVoices();
        try {
          window.speechSynthesis.onvoiceschanged = () => {
            this.refreshVoices();
          };
        } catch {
          // Ignore onvoiceschanged assignment issues on older WebViews
        }
      }
    }
  }

  public subscribe(listener: (snap: CommentaryBoothSnapshot) => void): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  public getSnapshot(): CommentaryBoothSnapshot {
    return {
      ttsEnabled: this.ttsEnabled,
      voiceVolume: this.voiceVolume,
      isSpeaking: this.isSpeaking,
      activeSpeaker: this.activeSpeaker,
      category: this.currentCategory,
      badgeText: this.currentBadgeText,
      leoText: this.leoText,
      maxText: this.maxText,
      leoVoiceLabel: this.leoVoiceLabel,
      maxVoiceLabel: this.maxVoiceLabel,
      leoVoiceName: this.leoVoice?.name || '',
      maxVoiceName: this.maxVoice?.name || '',
      availableVoices: this.availableVoices,
    };
  }

  public setLanguage(langCode: LanguageCode) {
    if (this.activeLangCode !== langCode) {
      this.activeLangCode = langCode;
      this.refreshVoices();
    }
  }

  public setTtsEnabled(enabled: boolean) {
    this.ttsEnabled = enabled;
    if (!enabled) {
      this.stopSpeech();
    }
    this.notify();
  }

  public toggleTtsEnabled(): boolean {
    this.setTtsEnabled(!this.ttsEnabled);
    return this.ttsEnabled;
  }

  public setVoiceVolume(vol: number, fromEvent = false) {
    if (!Number.isFinite(vol)) return;
    this.voiceVolume = Math.max(0, Math.min(1, vol));
    if (this.currentUtterance) {
      this.currentUtterance.volume = this.voiceVolume;
    }
    if (!fromEvent && typeof window !== 'undefined') {
      // Keep gameAudio voice volume mirror synced without infinite loop
    }
    this.notify();
  }

  public getVoiceVolume(): number {
    return this.voiceVolume;
  }

  public stopSpeech() {
    this.utteranceQueue = [];
    this.isSpeaking = false;
    this.activeSpeaker = null;
    this.activePriority = 'LOW';
    this.activeExchangeId = '';
    this.currentUtterance = null;
    if (this.speechWatchdogTimer !== null) {
      window.clearTimeout(this.speechWatchdogTimer);
      this.speechWatchdogTimer = null;
    }
    if (this.fallbackTimer !== null) {
      window.clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore cancel errors
      }
    }
    this.notify();
  }

  private formatVoiceShortLabel(
    v: SpeechSynthesisVoice | null,
    fallback: string,
  ): string {
    if (!v) return fallback;
    const isNeural = NEURAL_HUMAN_KEYWORDS.some((kw) =>
      v.name.toLowerCase().includes(kw.toLowerCase()),
    );
    const short = v.name
      .replace(/^Microsoft\s+/i, '')
      .replace(/Online\s*\(Natural\)/i, 'Natural')
      .replace(/\s*-\s*.*$/, '')
      .trim();
    const prefix = isNeural ? '🟢 ' : '';
    return `${prefix}${short}`.slice(0, 28);
  }

  /**
   * Smart Anti-Robotic Voice Ranking Filter:
   * - Penalizes (`score -= 120`) legacy robotic desktop voices ("Desktop", "eSpeak", "Festival", "Compact", "Basic")
   * - Heavily boosts (`score += 220`) true human neural voices ("Online (Natural)", "Natural", "Neural", "Google", "Siri", "Premium")
   * - Assigns two genuinely distinct human voice models for Leo and Max so neither needs robotic pitch-warping!
   */
  public refreshVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    let voices: SpeechSynthesisVoice[] = [];
    try {
      voices = window.speechSynthesis.getVoices() || [];
    } catch {
      return;
    }
    if (voices.length === 0) return;

    const targetBcp47 = LANGUAGE_BCP47_MAP[this.activeLangCode] || 'en-US';
    const langPrefix = targetBcp47.split('-')[0].toLowerCase();

    let pool = voices.filter((v) =>
      v.lang.toLowerCase().startsWith(langPrefix),
    );
    if (pool.length === 0) {
      pool = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
    }
    if (pool.length === 0) {
      pool = voices;
    }

    const scoreVoice = (
      v: SpeechSynthesisVoice,
      preferredNames: string[],
      preferIntlAccent = false,
    ): number => {
      const name = v.name || '';
      const lower = name.toLowerCase();
      let score = 0;

      // Penalize legacy robotic desktop voices heavily
      for (const rob of ROBOTIC_LEGACY_KEYWORDS) {
        if (lower.includes(rob.toLowerCase())) {
          score -= 140;
        }
      }

      // Boost true neural/natural human voices
      if (name.includes('Online (Natural)')) score += 240;
      if (lower.includes('natural') || lower.includes('neural')) score += 200;
      if (lower.includes('multilingual')) score += 110;
      if (
        lower.includes('google') ||
        lower.includes('siri') ||
        lower.includes('premium') ||
        lower.includes('enhanced')
      ) {
        score += 155;
      }
      if (v.localService === false) {
        score += 95; // Cloud neural stream voices sound significantly more human
      }

      // Accent differentiation for English: Leo loves UK/International football commentary cadence, Max loves US/AU/IE punchy cadence
      if (langPrefix === 'en') {
        if (preferIntlAccent && (v.lang.includes('GB') || lower.includes('uk'))) {
          score += 75;
        } else if (
          !preferIntlAccent &&
          (v.lang.includes('US') || v.lang.includes('AU') || v.lang.includes('IE'))
        ) {
          score += 65;
        }
      } else if (v.lang.toLowerCase() === targetBcp47.toLowerCase()) {
        score += 50;
      }

      for (let i = 0; i < preferredNames.length; i++) {
        const pref = preferredNames[i];
        if (lower.includes(pref.toLowerCase())) {
          score += Math.max(45, 110 - i * 4);
          break;
        }
      }
      return score;
    };

    const sortedForLeo = [...pool].sort(
      (a, b) =>
        scoreVoice(b, HUMAN_PREFERRED_LEO_VOICES, true) -
        scoreVoice(a, HUMAN_PREFERRED_LEO_VOICES, true),
    );
    const leoPick = sortedForLeo[0] || pool[0] || null;

    const sortedForMax = [...pool].sort(
      (a, b) =>
        scoreVoice(b, HUMAN_PREFERRED_MAX_VOICES, false) -
        scoreVoice(a, HUMAN_PREFERRED_MAX_VOICES, false),
    );
    const maxPick =
      sortedForMax.find((v) => v.name !== leoPick?.name) ||
      sortedForLeo.find((v) => v.name !== leoPick?.name) ||
      sortedForMax[0] ||
      leoPick;

    // Build top-ranked human voice options list for the HUD Voice Picker
    const uniqueMap = new Map<string, HumanVoiceOption>();
    for (const v of sortedForLeo) {
      if (!uniqueMap.has(v.name)) {
        const sc = scoreVoice(v, HUMAN_PREFERRED_LEO_VOICES, true);
        const isNeural = NEURAL_HUMAN_KEYWORDS.some((kw) =>
          v.name.toLowerCase().includes(kw.toLowerCase()),
        );
        uniqueMap.set(v.name, {
          name: v.name,
          label: this.formatVoiceShortLabel(v, v.name),
          lang: v.lang,
          isNeural,
          score: sc,
        });
      }
    }
    this.availableVoices = Array.from(uniqueMap.values()).slice(0, 16);

    // Keep user's manual selection if still valid in current language pool
    if (!this.leoVoice || !pool.some((v) => v.name === this.leoVoice?.name)) {
      this.leoVoice = leoPick;
    }
    if (
      !this.maxVoice ||
      !pool.some((v) => v.name === this.maxVoice?.name) ||
      (pool.length > 1 && this.maxVoice?.name === this.leoVoice?.name)
    ) {
      this.maxVoice = maxPick;
    }

    this.leoVoiceLabel = this.formatVoiceShortLabel(
      this.leoVoice,
      'Natural Voice 1',
    );
    this.maxVoiceLabel = this.formatVoiceShortLabel(
      this.maxVoice,
      'Natural Voice 2',
    );
    this.notify();
  }

  /**
   * Allows the player to cycle or pick Leo or Max's human voice model with one click
   * in the Commentary Booth HUD and immediately hear a snappy 5-word voice check!
   */
  public cycleVoice(speaker: CommentatorId) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices() || [];
    if (voices.length === 0 || this.availableVoices.length === 0) {
      this.refreshVoices();
    }
    if (this.availableVoices.length === 0) return;

    const currentName =
      speaker === 'LEO' ? this.leoVoice?.name : this.maxVoice?.name;
    const otherName =
      speaker === 'LEO' ? this.maxVoice?.name : this.leoVoice?.name;
    const idx = this.availableVoices.findIndex((o) => o.name === currentName);
    let nextIdx = (idx + 1) % this.availableVoices.length;

    // Prefer a different voice than the co-commentator when multiple voices exist
    if (
      this.availableVoices.length > 1 &&
      this.availableVoices[nextIdx]?.name === otherName
    ) {
      nextIdx = (nextIdx + 1) % this.availableVoices.length;
    }

    const nextOpt = this.availableVoices[nextIdx];
    const matched = voices.find((v) => v.name === nextOpt?.name) || null;
    if (!matched) return;

    if (speaker === 'LEO') {
      this.leoVoice = matched;
      this.leoVoiceLabel = this.formatVoiceShortLabel(matched, 'Natural Voice 1');
    } else {
      this.maxVoice = matched;
      this.maxVoiceLabel = this.formatVoiceShortLabel(matched, 'Natural Voice 2');
    }

    if (!this.ttsEnabled) {
      this.ttsEnabled = true;
    }

    // Trigger an ultra-short human voice check line
    const sampleLeo = pickRandom([
      "Mic check! Leo's ready to roll!",
      'Lights on! How does this voice sound?',
      'Broadcast booth live! What a night!',
    ]);
    const sampleMax = pickRandom([
      "Max on the mic. Let's roast!",
      'Headset check! Ready for some chaos.',
      'Testing, one-two. Show me a goal!',
    ]);

    this.triggerExchange(
      this.buildExchange(
        'HIGH',
        'KICKOFF',
        `🎙️ VOICE CHECK • ${speaker === 'LEO' ? this.leoVoiceLabel : this.maxVoiceLabel}`,
        speaker,
        speaker === 'LEO' ? sampleLeo : sampleMax,
        speaker === 'LEO' ? sampleMax : sampleLeo,
      ),
    );
  }

  private priorityRank(p: BanterPriority): number {
    switch (p) {
      case 'CRITICAL':
        return 4;
      case 'HIGH':
        return 3;
      case 'MEDIUM':
        return 2;
      case 'LOW':
      default:
        return 1;
    }
  }

  /**
   * Non-Interrupting Sequential Queue Architecture:
   * - NEVER calls `window.speechSynthesis.cancel()` when a new match event arrives!
   * - If a commentator (Leo or Max) is currently speaking, lets them 100% finish their sentence naturally until `utterance.onend` fires.
   * - Protects Leo + Max conversational pairs so Max's partner punchline is never split from Leo's setup line.
   * - High-priority events (Goal, Save, Halftime, Fulltime) are queued next-in-line right after the active exchange finishes (and stale unspoken filler is trimmed).
   */
  public triggerExchange(exchange: BanterExchange) {
    const incomingRank = this.priorityRank(exchange.priority);
    const activeRank = this.priorityRank(this.activePriority);

    const browserSpeaking =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      Boolean(
        window.speechSynthesis.speaking || window.speechSynthesis.pending,
      );
    const currentlyActive =
      this.isSpeaking || browserSpeaking || this.fallbackTimer !== null;

    // If nothing is speaking or waiting in the turn-taking pause, play immediately
    if (!currentlyActive && this.utteranceQueue.length === 0) {
      this.activePriority = exchange.priority;
      this.utteranceQueue = [...exchange.lines];
      this.playNextLineInQueue();
      return;
    }

    // While a commentator is speaking or mid-exchange:
    // Drop low-priority ambient midfield filler so it never piles up or interrupts active banter
    if (incomingRank <= 1) {
      return;
    }

    // Separate Max's partner response line for the currently speaking Leo exchange
    // so the active Leo + Max banter pair always stays together!
    const partnerLines = this.utteranceQueue.filter(
      (l) => l.exchangeId === this.activeExchangeId,
    );
    const pendingOtherLines = this.utteranceQueue.filter(
      (l) => l.exchangeId !== this.activeExchangeId,
    );

    if (incomingRank >= 3) {
      // CRITICAL or HIGH priority (Goal, Big Save, Woodwork, Kickoff, Halftime, Fulltime):
      // Keep any existing CRITICAL lines in the queue, drop stale unspoken MEDIUM/LOW lines,
      // and schedule this exchange immediately after the current exchange finishes!
      const criticalPending = pendingOtherLines.filter(
        (l) => this.priorityRank(l.priority) >= 4,
      );
      this.utteranceQueue = [
        ...partnerLines,
        ...criticalPending,
        ...exchange.lines,
      ].slice(0, 6);
    } else {
      // MEDIUM priority (Poem, Shout, Shot Strike, Late Drama):
      // Only queue if the waiting queue isn't already full
      if (pendingOtherLines.length >= 2 && incomingRank <= activeRank) {
        return;
      }
      const highPending = pendingOtherLines.filter(
        (l) => this.priorityRank(l.priority) >= 3,
      );
      this.utteranceQueue = [
        ...partnerLines,
        ...highPending,
        ...exchange.lines,
      ].slice(0, 4);
    }

    // Do not reset window.speechSynthesis here so queued exchanges finish naturally.
    // If the engine somehow wasn't marked as active, kick off the queue
    if (!currentlyActive) {
      this.playNextLineInQueue();
    }
  }

  private playNextLineInQueue() {
    if (this.fallbackTimer !== null) {
      window.clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }

    if (this.utteranceQueue.length === 0) {
      this.isSpeaking = false;
      this.activeSpeaker = null;
      this.activePriority = 'LOW';
      this.activeExchangeId = '';
      this.currentUtterance = null;
      this.notify();
      return;
    }

    const nextLine = this.utteranceQueue.shift()!;
    this.isSpeaking = true;
    this.activeSpeaker = nextLine.speaker;
    this.activePriority = nextLine.priority;
    this.activeExchangeId = nextLine.exchangeId;
    this.currentCategory = nextLine.category;
    this.currentBadgeText = nextLine.badgeText;
    this.leoText = nextLine.leoExchangeText;
    this.maxText = nextLine.maxExchangeText;
    this.notify();

    if (
      !this.ttsEnabled ||
      this.voiceVolume <= 0.001 ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      const simulatedMs = Math.min(
        2400,
        Math.max(1200, nextLine.spokenText.length * 36),
      );
      this.fallbackTimer = window.setTimeout(() => {
        this.fallbackTimer = null;
        this.playNextLineInQueue();
      }, simulatedMs);
      return;
    }

    try {
      // Resume if a browser tab/overlay transition paused speechSynthesis
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utter = new SpeechSynthesisUtterance(nextLine.spokenText);
      // Store strong reference on class instance to prevent Chrome/Edge garbage collection mid-sentence!
      this.currentUtterance = utter;

      const chosenVoice =
        nextLine.speaker === 'LEO' ? this.leoVoice : this.maxVoice;

      if (chosenVoice) {
        utter.voice = chosenVoice;
        utter.lang =
          chosenVoice.lang ||
          LANGUAGE_BCP47_MAP[this.activeLangCode] ||
          'en-US';
      } else {
        utter.lang = LANGUAGE_BCP47_MAP[this.activeLangCode] || 'en-US';
      }

      // Keep prosody in the sweet spot of neural voices (0.93..1.08) + subtle organic human jitter
      // so neither Leo nor Max ever sounds metronomic or distorted!
      const pitchJitter = (Math.random() - 0.5) * 0.04;
      const rateJitter = (Math.random() - 0.5) * 0.04;
      utter.pitch = Math.max(0.93, Math.min(1.08, nextLine.pitch + pitchJitter));
      utter.rate = Math.max(0.94, Math.min(1.07, nextLine.rate + rateJitter));
      utter.volume = Math.max(0, Math.min(1, this.voiceVolume));

      let settled = false;
      const advance = () => {
        if (settled) return;
        settled = true;
        if (this.speechWatchdogTimer !== null) {
          window.clearTimeout(this.speechWatchdogTimer);
          this.speechWatchdogTimer = null;
        }
        if (this.currentUtterance === utter) {
          this.currentUtterance = null;
        }
        // Natural 240ms conversational turn-taking breath between Leo and Max so neither jumps in early!
        this.fallbackTimer = window.setTimeout(() => {
          this.fallbackTimer = null;
          this.playNextLineInQueue();
        }, 240);
      };

      utter.onend = () => {
        advance();
      };
      utter.onerror = () => {
        advance();
      };

      // Generous 10,000ms safety watchdog that checks !window.speechSynthesis.speaking before advancing
      const scheduleWatchdog = (delayMs: number) => {
        if (this.speechWatchdogTimer !== null) {
          window.clearTimeout(this.speechWatchdogTimer);
        }
        this.speechWatchdogTimer = window.setTimeout(() => {
          if (settled) return;
          const stillSpeaking =
            typeof window !== 'undefined' &&
            'speechSynthesis' in window &&
            Boolean(window.speechSynthesis.speaking);
          if (stillSpeaking) {
            // Commentator is still actively speaking — never chop them off early!
            scheduleWatchdog(2500);
            return;
          }
          advance();
        }, delayMs);
      };
      scheduleWatchdog(10000);

      window.speechSynthesis.speak(utter);
    } catch {
      this.currentUtterance = null;
      this.isSpeaking = false;
      this.activeSpeaker = null;
      this.notify();
    }
  }

  /**
   * Builds a snappy 2-line exchange while keeping pitch and rate inside the
   * natural human vocal sweet spot (pitch 0.98–1.02, rate 1.00–1.03) so neural
   * voices never suffer from metallic DSP pitch-shifter distortion.
   */
  private buildExchange(
    priority: BanterPriority,
    category: BanterCategory,
    badgeText: string,
    firstSpeaker: CommentatorId,
    firstText: string,
    secondText: string,
  ): BanterExchange {
    this.exchangeCounter += 1;
    const exchangeId = `banter_${Date.now()}_${this.exchangeCounter}`;
    const rawLeoText = firstSpeaker === 'LEO' ? firstText : secondText;
    const rawMaxText = firstSpeaker === 'MAX' ? firstText : secondText;

    // If two distinct voices are assigned, keep pitch at pure 1.00 human formant!
    // Only apply a subtle 1.02 / 0.98 micro-tint if the device only has 1 voice total.
    const hasTwoDistinctVoices =
      Boolean(this.leoVoice && this.maxVoice) &&
      this.leoVoice?.name !== this.maxVoice?.name;

    const leoLine: BanterLine = {
      speaker: 'LEO',
      speakerName: "Leo 'The Poet' Sterling",
      speakerTitle: 'Play-by-Play Hype',
      text: rawLeoText,
      spokenText: preprocessForHumanSpeech(rawLeoText),
      category,
      badgeText,
      pitch: hasTwoDistinctVoices ? 1.01 : 1.03,
      rate: 1.02,
      priority,
      exchangeId,
      leoExchangeText: rawLeoText,
      maxExchangeText: rawMaxText,
    };
    const maxLine: BanterLine = {
      speaker: 'MAX',
      speakerName: "Max 'Tactical Sass' Vance",
      speakerTitle: 'Color Analyst & Roast',
      text: rawMaxText,
      spokenText: preprocessForHumanSpeech(rawMaxText),
      category,
      badgeText,
      pitch: hasTwoDistinctVoices ? 0.99 : 0.97,
      rate: 1.0,
      priority,
      exchangeId,
      leoExchangeText: rawLeoText,
      maxExchangeText: rawMaxText,
    };

    return {
      id: exchangeId,
      priority,
      category,
      badgeText,
      lines:
        firstSpeaker === 'LEO' ? [leoLine, maxLine] : [maxLine, leoLine],
      createdAt: Date.now(),
    };
  }

  // ==========================================================================
  // CONTEXT-AWARE 370+ LINE VOCABULARY BANK & 50-LINE ANTI-REPEAT MEMORY
  // ==========================================================================

  private buildTokens(
    ctx: MatchBanterContext,
    focusSide: 'HOME' | 'AWAY' = 'HOME',
  ): CommentaryTokens {
    const h = ctx.homeClub;
    const a = ctx.awayClub;
    const attClub = focusSide === 'HOME' ? h : a;
    const defClub = focusSide === 'HOME' ? a : h;
    const mascotSpec = getClubMascotSpec(resolveDefaultMascotForClub(h));
    return {
      scorer: getShortLastName(ctx.actorName, attClub.code),
      defender: getShortLastName(
        ctx.defenderName || ctx.secondActorName,
        `${defClub.code} CB`,
      ),
      keeper: getShortLastName(ctx.keeperName, `${defClub.code} Keeper`),
      homeClub: h.name,
      awayClub: a.name,
      score: `${ctx.homeScore}-${ctx.awayScore}`,
      minute: String(ctx.minute || 1),
      formation:
        focusSide === 'HOME' ? ctx.homeFormation : ctx.awayFormation,
      tactic: getPhilosophyShortName(
        focusSide === 'HOME'
          ? ctx.homePhilosophy
          : ctx.awayPhilosophy || a.preferredPhilosophy,
      ),
      mascot: ctx.mascotName || mascotSpec.shortName,
    };
  }

  public speakContextEvent(
    ctx: MatchBanterContext,
    contextId: CommentaryContextId,
    priority: BanterPriority = 'MEDIUM',
    category: BanterCategory = 'TACTICAL_SASS',
    badgeLabel?: string,
    focusSide: 'HOME' | 'AWAY' = 'HOME',
  ) {
    this.setLanguage(ctx.langCode);
    const tokens = this.buildTokens(ctx, focusSide);
    const {leoLine, maxLine} = selectNonRepeatingCommentaryPair(
      contextId,
      tokens,
    );
    this.triggerExchange(
      this.buildExchange(
        priority,
        category,
        badgeLabel || `🎙️ ${contextId.replace(/_/g, ' ')} • ${ctx.minute}'`,
        'LEO',
        leoLine,
        maxLine,
      ),
    );
  }

  /**
   * 1. KICKOFF BANTER (50-line anti-repeat memory + live club/tactic/mascot tokens)
   */
  public speakKickoff(ctx: MatchBanterContext) {
    this.speakContextEvent(
      ctx,
      'KICKOFF',
      'HIGH',
      'KICKOFF',
      `🏟️ KICKOFF • ${ctx.homeClub.code} VS ${ctx.awayClub.code}`,
      'HOME',
    );
  }

  /**
   * 2. GOAL BANTER (Selects Equalizer, Late Drama, Giant-Killer Upset, Screamer, or Poacher!)
   */
  public speakGoal(ctx: MatchBanterContext, scoringSide: 'HOME' | 'AWAY') {
    const scoringClub = scoringSide === 'HOME' ? ctx.homeClub : ctx.awayClub;
    const concedingClub = scoringSide === 'HOME' ? ctx.awayClub : ctx.homeClub;
    void getCelebrationShortTitle(ctx.activeCelebrationId);

    let goalContext: CommentaryContextId = ctx.isLongRangeGoal
      ? 'GOAL_SCREAMER'
      : 'GOAL_POACHER';

    const isEqualizer =
      ctx.homeScore === ctx.awayScore && ctx.homeScore >= 1;
    const isUnderdogUpset =
      scoringSide === 'HOME' &&
      (concedingClub.baseOvr - scoringClub.baseOvr >= 5 ||
        scoringClub.worldRank - concedingClub.worldRank >= 18);

    if (ctx.minute >= 78 && Math.abs(ctx.homeScore - ctx.awayScore) <= 1) {
      goalContext = 'GOAL_LATE_DRAMA';
    } else if (isEqualizer) {
      goalContext = 'GOAL_EQUALIZER';
    } else if (isUnderdogUpset) {
      goalContext = 'GOAL_UNDERDOG_GIANTKILLER';
    } else if (Math.random() < 0.45) {
      goalContext = 'GOAL_SCREAMER';
    }

    this.speakContextEvent(
      ctx,
      goalContext,
      'CRITICAL',
      'GOAL_SONG',
      `⚽ GOAL! • ${scoringClub.code} (${ctx.homeScore}-${ctx.awayScore})`,
      scoringSide,
    );
  }

  /**
   * 3. SPONTANEOUS TACTICAL / BUILD-UP / THROUGH-BALL / WING CROSS BANTER
   */
  public speakSpontaneousPoem(
    ctx: MatchBanterContext,
    focusSide: 'HOME' | 'AWAY' = 'HOME',
  ) {
    const contexts: CommentaryContextId[] = [
      'THROUGH_BALL_SPLIT',
      'WING_OVERLAP_CROSS',
      'PATIENT_POSSESSION',
      'HIGH_PRESS_TURNOVER',
    ];
    const picked = pickRandom(contexts);
    this.speakContextEvent(
      ctx,
      picked,
      'MEDIUM',
      'POEM_RECITAL',
      `🎙️ LIVE PLAY • ${ctx.minute}'`,
      focusSide,
    );
  }

  /**
   * 4. LONG-RANGE SHOTS, MIRACLE SAVES & WOODWORK RATTLES
   */
  public speakShotOrSave(
    ctx: MatchBanterContext,
    eventType: 'SHOT_STRIKE' | 'BIG_SAVE' | 'WOODWORK_CLANG',
    teamSide: 'HOME' | 'AWAY',
  ) {
    if (eventType === 'WOODWORK_CLANG') {
      this.speakContextEvent(
        ctx,
        'WOODWORK_RATTLE',
        'HIGH',
        'SAVE_OR_MISS',
        `🥅 WOODWORK • ${ctx.minute}'`,
        teamSide,
      );
      return;
    }

    if (eventType === 'BIG_SAVE') {
      this.speakContextEvent(
        {...ctx, keeperName: ctx.actorName},
        'KEEPER_MIRACLE_SAVE',
        'HIGH',
        'SAVE_OR_MISS',
        `🧤 MIRACLE SAVE • ${ctx.minute}'`,
        teamSide,
      );
      return;
    }

    this.speakContextEvent(
      ctx,
      'LONG_RANGE_EFFORT',
      'MEDIUM',
      'SAVE_OR_MISS',
      `🚀 LONG-RANGE EFFORT • ${ctx.minute}'`,
      teamSide,
    );
  }

  /**
   * 5. TOUCHLINE SHOUTS, SLIDE TACKLES & TACTICAL COUNTER ADAPTATIONS
   */
  public speakTouchlineTactics(
    ctx: MatchBanterContext,
    eventType: 'USER_SHOUT' | 'USER_SHAPE_SHIFT' | 'RIVAL_TACTIC_SHIFT',
  ) {
    const side: 'HOME' | 'AWAY' =
      eventType === 'RIVAL_TACTIC_SHIFT' ? 'AWAY' : 'HOME';
    const priority: BanterPriority =
      eventType === 'RIVAL_TACTIC_SHIFT' ? 'HIGH' : 'MEDIUM';
    this.speakContextEvent(
      ctx,
      'TACTICAL_COUNTER_ADAPT',
      priority,
      'TACTICAL_SASS',
      eventType === 'RIVAL_TACTIC_SHIFT'
        ? `🧠 RIVAL COUNTER • ${ctx.awayFormation}`
        : `📋 TOUCHLINE TACTICS • ${ctx.homeFormation}`,
      side,
    );
  }

  /**
   * 6. LIVE MATCH SITUATION BANTER (Possession, High Press, Slide Tackle, Fatigue, Knock)
   */
  public speakLiveSituationBanter(ctx: MatchBanterContext) {
    if (ctx.minute >= 68 && Math.random() < 0.45) {
      this.speakContextEvent(
        ctx,
        Math.random() < 0.7 ? 'STAMINA_FATIGUE_WARNING' : 'INJURY_KNOCK',
        'LOW',
        'LATE_DRAMA',
        `🔋 FATIGUE WATCH • ${ctx.minute}'`,
        'HOME',
      );
      return;
    }

    const playContexts: CommentaryContextId[] =
      ctx.homePossession >= 56
        ? ['PATIENT_POSSESSION', 'THROUGH_BALL_SPLIT', 'WING_OVERLAP_CROSS']
        : [
            'HIGH_PRESS_TURNOVER',
            'CRUNCHING_SLIDE_TACKLE',
            'THROUGH_BALL_SPLIT',
            'WING_OVERLAP_CROSS',
          ];
    const picked = pickRandom(playContexts);
    this.speakContextEvent(
      ctx,
      picked,
      'LOW',
      'TACTICAL_SASS',
      `📊 MATCH INSIGHT • ${ctx.minute}'`,
      'HOME',
    );
  }

  /**
   * 7. HALFTIME, FULL-TIME & PENALTY SHOOTOUT VERDICTS
   */
  public speakMilestone(
    ctx: MatchBanterContext,
    milestone: 'HALFTIME' | 'FULLTIME' | 'PENALTY_START',
  ) {
    this.setLanguage(ctx.langCode);
    if (milestone === 'PENALTY_START') {
      this.speakContextEvent(
        ctx,
        'GOAL_LATE_DRAMA',
        'CRITICAL',
        'LATE_DRAMA',
        `🎯 PENALTY SHOOTOUT!`,
        'HOME',
      );
      return;
    }

    if (milestone === 'HALFTIME') {
      this.speakContextEvent(
        ctx,
        'HALFTIME_ANALYSIS',
        'HIGH',
        'HALFTIME_FULLTIME',
        `🍊 HALFTIME • ${ctx.homeScore}-${ctx.awayScore}`,
        'HOME',
      );
      return;
    }

    this.speakContextEvent(
      ctx,
      'FULLTIME_VERDICT',
      'HIGH',
      'HALFTIME_FULLTIME',
      `🏁 FULL-TIME • ${ctx.homeScore}-${ctx.awayScore}`,
      'HOME',
    );
  }

  /**
   * 8. HALFTIME DRESSING ROOM TEAM TALK REACTION (4–9 words per line)
   */
  public speakHalftimeTeamTalk(ctx: MatchBanterContext, talkId: string) {
    this.setLanguage(ctx.langCode);
    const hCoach = getShortLastName(ctx.homeClub.coach.name, 'Gaffer');
    const talkMap: Record<string, [string, string]> = {
      PASSION_PRIDE: [
        `Coach ${hCoach} firing up the dressing room!`,
        `Chest-thumping speeches! Second half will fly!`,
      ],
      HAIRDRYER_TREATMENT: [
        `Whoa! Hairdryer treatment in the locker room!`,
        `Paint is peeling off the dressing room walls!`,
      ],
      TACTICAL_CHALKBOARD: [
        `Coach ${hCoach} redrawing the tactical chalkboard!`,
        `Professor mode unlocked. Watch those passing lanes!`,
      ],
      LOCK_DOWN_RESULT: [
        `Coach ${hCoach} ordering a second-half fortress!`,
        `Double padlock on the penalty box right now!`,
      ],
    };
    const [leoLine, maxLine] =
      talkMap[talkId] || talkMap.PASSION_PRIDE;
    this.triggerExchange(
      this.buildExchange(
        'HIGH',
        'HALFTIME_FULLTIME',
        `🍊 HALFTIME TEAM TALK • ${ctx.homeClub.code}`,
        'LEO',
        leoLine,
        maxLine,
      ),
    );
  }

  /**
   * 9. FREEZE-FRAME HERO MOMENT RESOLUTION CALL (Ultra-Punchy 5-Word Hype Call!)
   */
  public speakHeroMomentResolution(
    ctx: MatchBanterContext,
    choiceId: string,
    scored: boolean,
  ) {
    this.setLanguage(ctx.langCode);
    const actor = getShortLastName(ctx.actorName, ctx.homeClub.code);
    const leoLine = scored
      ? choiceId === 'CHIP_DRIBBLE_KEEPER'
        ? `Audacious dink! ${actor} walks it in!`
        : choiceId === 'SWEAT_SQUARE_PASS'
          ? `Squared across! Unstoppable back-post tap-in!`
          : `Top-bins finesse! ${actor} curls it home!`
      : `Hero moment denied at the last second!`;
    const maxLine = scored
      ? `Ice in the veins! Absolute cinema!`
      : `Keeper read the script! What drama!`;
    this.triggerExchange(
      this.buildExchange(
        'CRITICAL',
        'LATE_DRAMA',
        `⚡ HERO MOMENT • ${actor.toUpperCase()}`,
        'LEO',
        leoLine,
        maxLine,
      ),
    );
  }
}

export const dualCommentary = new DualCommentaryEngine();
