export type YouthScoutingRegionId =
  | 'DOMESTIC_HOMETOWN'
  | 'SOUTH_AMERICAN_FLAIR'
  | 'EUROPEAN_TACTICAL'
  | 'AFRICAN_ATHLETIC'
  | 'ASIAN_TECHNICAL'
  | 'NORTH_AMERICA_OCEANIA';

export type TransferMarketTierId =
  | 'BARGAIN_GEM'
  | 'TACTICAL_PRO'
  | 'CONTINENTAL_ICON'
  | 'WORLD_SUPERSTAR';

export interface MatchGoalEvent {
  minute: number;
  team: 'HOME' | 'AWAY';
  scorerName: string;
  assistName?: string;
  isPenalty?: boolean;
}

/**
 * Comprehensive 12-Metric TV-Broadcast Match Telemetry Statistics
 * tracked live in PitchCanvas / App match engine and simulated realistically in Instant Sim.
 */
export interface MatchTelemetryStats {
  // 1. Ball Possession (%)
  homePossessionPct: number;
  awayPossessionPct: number;
  // 2. Expected Goals (xG)
  homeXg: number;
  awayXg: number;
  // 3. Total Shots
  homeShots: number;
  awayShots: number;
  // 4. Shots on Target
  homeShotsOnTarget: number;
  awayShotsOnTarget: number;
  // 5. Big Chances Created
  homeBigChances: number;
  awayBigChances: number;
  // 6. Total Passes Completed & Pass Accuracy (%)
  homePassesCompleted: number;
  homePassesAttempted: number;
  homePassAccuracyPct: number;
  awayPassesCompleted: number;
  awayPassesAttempted: number;
  awayPassAccuracyPct: number;
  // 7. Tackles Won & Interceptions
  homeTacklesInterceptions: number;
  awayTacklesInterceptions: number;
  // 8. Goalkeeper Saves
  homeGkSaves: number;
  awayGkSaves: number;
  // 9. Corners & Set Pieces
  homeCornersSetPieces: number;
  awayCornersSetPieces: number;
  // 10. Fouls & Offsides
  homeFoulsOffsides: number;
  awayFoulsOffsides: number;
  // 11. Distance Covered (km) & Avg Team Stamina Left (%)
  homeDistanceKm: number;
  awayDistanceKm: number;
  homeAvgStaminaPct: number;
  awayAvgStaminaPct: number;
  // 12. Goalscorers & Minute Timeline
  goalTimeline: MatchGoalEvent[];
}

export type HeatTalkResponseId =
  | 'GUARANTEE_WIN'
  | 'MIND_GAME_TRAP'
  | 'UNDERDOG_SIEGE'
  | 'ICE_COLD_MIC_DROP';

export interface ActiveHeatTalkBuffState {
  scenarioId: string;
  choiceId: HeatTalkResponseId;
  matchday: number;
  opponentClubId: string;
  label: string;
  shortBadge: string;
  shotPowerBonusPct: number;
  rivalDefenseDebuffPct: number;
  counterSpaceBonusPct: number;
  staminaGritBonusPct: number;
  moraleBonus: number;
  injuryRiskReducePct: number;
  winBonusCr: number;
  lossPressPenalty: number;
}

// ============================================================================
// AUTHENTIC MULTI-STAGE REAL-WORLD TOURNAMENT ENGINE TYPES (ALL 24 CUPS)
// ============================================================================

export type TournamentStructureType =
  | 'GROUP_AND_KNOCKOUT'
  | 'SWISS_LEAGUE_AND_KNOCKOUT'
  | 'PURE_LEAGUE'
  | 'PURE_KNOCKOUT';

export type TournamentStageId =
  | 'GROUP_STAGE'
  | 'ROUND_OF_32'
  | 'ROUND_OF_16'
  | 'QUARTER_FINAL'
  | 'SEMI_FINAL'
  | 'FINAL'
  | 'TOURNAMENT_COMPLETE';

export type TournamentUserStatus =
  | 'ACTIVE'
  | 'ELIMINATED'
  | 'CHAMPION';

export type TournamentQualificationZone =
  | 'QUALIFY_DIRECT'
  | 'QUALIFY_PLAYOFF_OR_BEST3'
  | 'CONTINENTAL_SPOT'
  | 'NEUTRAL'
  | 'ELIMINATED_OR_RELEGATED';

export interface TournamentStandingRow {
  clubId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  pts: number;
  groupId?: string;
}

export interface TournamentFixtureNode {
  id: string;
  matchday: number;
  groupId?: string;
  stageId: TournamentStageId;
  homeClubId: string;
  awayClubId: string;
  homeScore?: number;
  awayScore?: number;
  penaltiesText?: string;
  winnerId?: string;
  isPlayed: boolean;
}

export interface TournamentGroupState {
  id: string; // 'A' .. 'L' or 'LEAGUE'
  name: string; // e.g. 'Group A' or 'League Standings'
  shortName: string;
  clubIds: string[];
  rows: TournamentStandingRow[];
  fixtures: TournamentFixtureNode[];
}

export interface TournamentKnockoutRoundState {
  stageId: TournamentStageId;
  stageLabel: string;
  ties: TournamentFixtureNode[];
}

export interface TournamentRunState {
  tournamentId: string;
  season: number;
  structureType: TournamentStructureType;
  teamCount: number;
  phase: TournamentStageId;
  currentGroupMatchday: number;
  totalGroupMatchdays: number;
  playerMatchesPlayed: number;
  totalPlayerMaxMatches: number;
  userClubId: string;
  userGroupId: string;
  userStatus: TournamentUserStatus;
  bannerHeadline: string;
  bannerDetail: string;
  justQualifiedKnockout?: boolean;
  groups: TournamentGroupState[];
  knockoutRounds: TournamentKnockoutRoundState[];
  championClubId?: string;
  eliminatedStageLabel?: string;
}

// ============================================================================
// 50-PROFILE MULTI-USER DEVICE SAVE SYSTEM & REAL-TIME AUDIO MIXER TYPES
// ============================================================================

export const MAX_SAVE_PROFILES = 50;

export interface AudioMixerSettings {
  bgmVolume: number; // 0.00 .. 1.00 (default 0.55)
  sfxVolume: number; // 0.00 .. 1.00 (default 0.75)
  voiceVolume: number; // 0.00 .. 1.00 (default 0.90)
  isMusicMuted: boolean;
  isSfxMuted: boolean;
  ttsEnabled: boolean;
}

export interface ProfileSlotSummary {
  slotId: number; // 1 .. 50
  profileName: string;
  hasConfirmedInGameName?: boolean;
  clubId: string;
  clubName: string;
  countryCode: string;
  activeTournamentId: string;
  tournamentName?: string;
  tournamentStageLabel?: string;
  effectiveOvr: number;
  credits: number;
  dynastyScore: number;
  wins?: number;
  draws?: number;
  losses?: number;
  trophiesCount: number;
  distinctCupsCount?: number;
  mascotIcon?: string;
  mascotName?: string;
  mascotLevel?: number;
  stadiumTier?: number;
  stadiumName?: string;
  socialFollowers?: number;
  legendFullName: string;
  legendOvr: number;
  playMode: 'CASUAL' | 'COMPETITIVE';
  savedAt: number;
}

export interface SaveProfilesRegistry {
  version: number;
  activeSlotId: number; // 1 .. 50
  slots: Record<number, ProfileSlotSummary>;
}

