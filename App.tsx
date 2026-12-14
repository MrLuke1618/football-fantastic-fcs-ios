// tslint:disable
/* eslint-disable */
import {
  Activity,
  ArrowLeft,
  Clock,
  Gamepad,
  HelpCircle,
  Home,
  Info,
  Menu,
  Package,
  Pause,
  Play,
  RotateCw,
  Settings,
  Shield,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { hapticMenuTap, hapticWhistle } from './utils/nativeHaptics';
import { TouchGuideBridge } from './utils/touchGuide';
import {
  AdSimulationOverlay,
  initializeNativeAds,
  maybeShowPostMatchInterstitial,
  showRewardedAd,
  triggerAttSimulation,
} from './utils/nativeAds';
import {
  ActiveSetPieceEvent,
  ActiveVarReviewEvent,
  drawBehindShooterSetPieceCanvas,
  getVarFrequencySetting,
  InMatchSpecialSituationModal,
  InteractiveSetPieceModal,
  loadSetPieceSpecialists,
  resolveDefaultSetPieceSpecialists,
  saveSetPieceSpecialists,
  SetPieceOutcome,
  SetPieceSpecialists,
  VarReviewOverlayModal,
} from './setPieceAndVarEngine';
import {
  ALL_CLUBS,
  ALL_DOMESTIC_CLUBS,
  ALL_SELECTABLE_TEAMS,
  ALL_WORLD_NATION_SUPER_CLUBS,
  BuildUpWidthType,
  CANVAS_UNICODE_FONT_FAMILY,
  filterSelectableTeams,
  TEAM_PICKER_SCOPE_OPTIONS,
  TeamPickerScopeId,
  buildLegendSquadPlayer,
  BUYABLE_STADIUMS_CATALOG,
  BuyableStadiumId,
  BuyableStadiumSpec,
  calculateTeamSynergyBreakdown,
  computeFacilityMatchdayUpkeepCr,
  evaluateDressingRoomCliques,
  evaluateLegendRelationships,
  getPlayerPersonalityTraitSpec,
  CLUB_FACILITIES_CATALOG,
  CLUB_MASCOTS_CATALOG,
  ClubData,
  ClubFacilitiesState,
  ClubFacilityId,
  ClubMascotId,
  ClubMascotSpec,
  ClubMascotState,
  ClubThemeMotif,
  COACH_FASHION_STYLES,
  CoachAnimState,
  CoachArchetype,
  CoachFashionStyleId,
  getWorldNationCalibration,
  recordCareerWorldRankingMatchResult,
  resolveCoachFashionStyleSpec,
  syncDailyWorldRankings,
  CompetitiveMatchScoreBreakdown,
  computeAssistantAutoTacticAdvice,
  computeCommercialPerMatchPayout,
  computeCompetitiveMatchScoreBreakdown,
  computeLegendOverall,
  computePlayerGearBonuses,
  computePreMatchBattleReport,
  CupMatchNode,
  normalizeTournamentId,
  PlayModeType,
  PreMatchBattleModifiers,
  CustomLegendProfile,
  DEFAULT_OWNED_OUTFIT_IDS,
  getOutfitItemSpec,
  OUTFIT_CATALOG,
  OutfitItemId,
  OutfitItemSpec,
  DEFAULT_CLUB_FACILITIES,
  DEFAULT_CUSTOM_LEGEND,
  DEFAULT_STAKEHOLDER_RELATIONS,
  evaluateSignedSponsorPerformanceClauses,
  getSponsorContractSpec,
  resolveTacticalFamily,
  SPONSOR_CONTRACTS_CATALOG,
  SponsorContractSpec,
  StakeholderRelationsState,
  drawClubLogoCanvas,
  drawClubMascotCanvas,
  drawKitDisc,
  drawMatchBallCanvas,
  drawStadiumCrowdAndAtmosphere,
  drawStickmanCoachCanvas,
  evaluateTacticalCounterMatchup,
  FAN_MUSIC_LIBRARY,
  FanMusicTrackSpec,
  findClubById,
  FORMATION_DESCRIPTIONS,
  FORMATION_LIST,
  FormationName,
  FORMATIONS,
  FullBackRoleType,
  generateClubSquad,
  generateTransferMarketTargets,
  generateYouthAcademyWonderkids,
  getBuyableStadiumSpec,
  getClubActiveKit,
  getClubMascotSpec,
  getCoachStrategyProfile,
  getHardCounterTacticAndFormation,
  getMascotEvolutionStage,
  getPlayStyleTraitSpec,
  getPositionalPlayStyles,
  getTournamentClubs,
  getTournamentSpec,
  getTrainingDrill12Spec,
  GoalCelebrationId,
  HALFTIME_TEAM_TALKS_CATALOG,
  HalftimeTeamTalkId,
  HeroMomentChoiceId,
  isCleanNameToken,
  isKitClash,
  KitStyle,
  LeagueRow,
  MANAGER_ACHIEVEMENTS_CATALOG,
  MATCH_BALL_CATALOG,
  MatchBallSpec,
  MatchBallType,
  MentalityType,
  PassingStyleType,
  PHYSIO_REHAB_COST_PER_MD,
  PLAYSTYLE_TRAITS_CATALOG,
  PlayStyleTraitId,
  PositionRole,
  PressingLineType,
  resolveDefaultMascotForClub,
  rollForPlayerInjury,
  sanitizePlayer,
  sanitizeSquad,
  SquadPlayer,
  StadiumAmbienceId,
  TACTICAL_FAMILIES_CATALOG,
  TACTICAL_PHILOSOPHIES,
  TacticalPhilosophyId,
  TRAINING_DRILLS_12_CATALOG,
  TrainingDrill12Id,
  TrainingDrill12Spec,
  TRANSFER_MARKET,
  WORLD_TOURNAMENTS_CATALOG,
  WorldTournamentId,
  YOUTH_SCOUTING_REGIONS,
  YouthScoutingRegionId,
} from './clubsData';
import {
  ClubLogo,
  CountryFlag,
  drawCountryFlagOnCanvas,
  KitJersey,
} from './countryFlags';
import {
  computeLegendAttackingRunBoost,
  computeLiveMatchChallengeModifiers,
  drawMatchRefereeStickman,
  drawMatchStickmanPlayer,
  evaluateLegendPassPriorityWeight,
  finalizeLiveMatchTelemetry,
  generateSimulatedMatchTelemetry,
  isLegendSquadPlayer,
  MatchGoalEvent,
  MatchTelemetryStats,
} from './PitchCanvas';
import {
  DEFAULT_PROFILE_NAME,
  ECONOMY_PRIZE_RULES,
  GAME_GENRE_IDENTITY,
  getConfig,
  isLegacyDefaultProfileName,
  PITCH_BOUNDS,
  resolveDefaultProfileNameForSlot,
  StadiumMasteringPresetId,
  SYNERGY_BALANCE_CONFIG,
  THEME,
} from './constants';
import {
  DYNASTY_FLEX_CATALOG,
  getLanguageSpec,
  LanguageCode,
  MATCH_DURATION_OPTIONS,
} from './i18nData';
import {
  getUiStrings,
  InstantLanguageSelect,
  LanguageProvider,
  normalizeLanguageCode,
} from './i18nUiStrings';
import {
  BecomeALegendCareerPanel,
  BentoModePreviewCanvas,
  Celebration100BrowserSection,
  ClubFacilitiesUpgradePanel,
  ClubMascotSanctuaryPanel,
  CoachStickmanPortrait,
  CoachStrategySlidersStickmanStage,
  ConsoleSettingsModal,
  ConsoleSettingsTabId,
  DressingRoomAndLorePanel,
  GameLogoAnimationHeader,
  GoalReplayModal,
  HalftimeDressingRoomModal,
  HeroMomentFreezeOverlay,
  HowToPlayCarouselModal,
  LanguageSelectorModal,
  MatchBallStickmanCurveStage,
  PlayerPositionStickmanCanvas,
  PlayStyle50CatalogModal,
  PostMatchStickmanScene,
  PreMatchBattleReadinessModal,
  ReplayFrameSnapshot,
  SocialMediaModePanel,
  SponsorsAndStakeholdersPanel,
  StadiumMusicLibraryModal,
  StartingXiPlayerSpotlightCarousel,
  StickmanCoachVsSidePanel,
  StickmanGoalCelebrationStage,
  StickmanGoalLoadingSplashCanvas,
  StickmanTrainingGroundPanel,
  TacticalFormationStickmanCanvas,
  TacticalPhilosophyStickmanStage,
  triggerProceduralAmbienceSample,
  UnderdogSynergyAndSquadUpgradePanel,
  WorldAtlasModePanel,
  WorldNationsSelectorModal,
} from './uiComponents';
import {
  ActiveHeatTalkBuffState,
  BoardroomChoiceSpec,
  BoardroomScenarioSpec,
  computeCreatorMonetizePayout,
  DynastyLegacyScenarioSpec,
  formatCompactFollowers,
  HeatTalkResponseOptionSpec,
  IN_MATCH_SPECIAL_SITUATIONS,
  InMatchSpecialSituationChoiceSpec,
  InMatchSpecialSituationSpec,
  LiveFootyFeedPostSpec,
  PreMatchHeatScenarioSpec,
  SOCIAL_SCENARIOS,
  SocialDramaScenarioSpec,
  SocialScenarioChoiceSpec,
  SPONSOR_BOARDROOM_SCENARIOS,
} from './scenariosBank';
import {
  ALL_WORLD_NATIONS_RAW,
  CELEBRATION_CATEGORY_LABELS,
  CelebrationCategory,
  celebrationNumberToId,
  CONFEDERATION_LABELS,
  ConfederationId,
  generateJukebox50v50Partition,
  getCelebration100Spec,
  Jukebox50v50CelebrationPartition,
  resolveCelebrationNumber,
  STICKMAN_100_CELEBRATIONS,
} from './worldNationsData';
import {
  CommentaryBoothSnapshot,
  dualCommentary,
  MatchBanterContext,
} from './commentaryTTS';
import { sliceGraphemes } from './multilingualInput';
import {
  AdvisorActionButton,
  AdvisorLiveTelemetryContext,
} from './advisorChatbot';
import {
  AuthenticTournamentHubPanel,
  ClubAdvisorChatbotModal,
  PassportModePanel,
  TournamentCupBadge,
  TournamentCupEmblem,
  TransferScoutStageCanvas,
  TrophyVaultModePanel,
} from './UIWidgets';
import {
  createTournamentRun,
  getCurrentUserFixtureInfo,
  getStageDisplayLabel,
  isKnockoutStage,
  resolveUserTournamentMatch,
  simulateRemainderOfTournament,
} from './tournamentEngine';
import {
  MAX_SAVE_PROFILES,
  type ProfileSlotSummary,
  type SaveProfilesRegistry,
  type TournamentRunState,
} from './types';
import BackgroundMusic from './utils/BackgroundMusic';
import {
  clamp,
  createFixedStepper,
  drawAsset,
  gameAudio,
  GameState,
  MenuOverlay,
  Overlay,
  prepareCanvas,
  useAssets,
  useInput,
  useIsMobile,
} from './utils/helper';
import {
  usePlayground,
  usePlaygroundGameLifecycle,
  usePlaygroundResume,
  useRpc,
} from './utils/usePlayground';

// Track #1 Default & Official Theme Song of Football: Fantastic FCs: "United Under The Lights"
const DEFAULT_BGM_TRACK_ID = 'bgm_united_under_the_lights';
const CANONICAL_SAVE_KEY = 'football_fantastic_fcs_save_v1';
const PROFILES_REGISTRY_KEY = 'fffc_profiles_registry_v1';
const AUDIO_PREFS_KEY = 'fffc_audio_prefs_v1';
const MANAGER_NAME_CONFIRMED_KEY = 'fffc_manager_name_confirmed_v1';
const getProfileSlotKey = (slotId: number) => `fffc_profile_slot_${slotId}`;
const LEGACY_SAVE_KEYS = [
  'football_fantastic_fcs_save_v7',
  'touchline_dynasty_save_v6',
  'touchline_dynasty_save_v5',
  'touchline_dynasty_save_v4',
  'touchline_dynasty_save_v3',
  'touchline_dynasty_save_v2',
  'touchline_dynasty_save_v1',
];

interface SavedCareerState {
  version: number;
  savedAt: number;
  playerClubId: string;
  activeTournamentId: WorldTournamentId;
  credits: number;
  dynastyScore: number;
  season: number;
  matchday: number;
  userSquad: SquadPlayer[];
  squadsByClub: Record<string, SquadPlayer[]>;
  formation: FormationName;
  tacticalPhilosophy: TacticalPhilosophyId;
  mentality: MentalityType;
  passingStyle: PassingStyleType;
  pressingLine: PressingLineType;
  buildUpWidth: BuildUpWidthType;
  fullBackRole: FullBackRoleType;
  hardcoreSliders: {
    showHardcoreTactics: boolean;
    lineHeight: number;
    pressTrigger: number;
    passDirectness: number;
    tempo: number;
    creativeFreedom: number;
    offsideTrap: boolean;
    timeWasting: boolean;
  };
  leagueTable: LeagueRow[];
  cupMatches: CupMatchNode[];
  aliveCupClubIds: string[];
  currentCupRoundName: string;
  opponentClubId: string;
  isCupFixture: boolean;
  unlockedAchievements: string[];
  achievementProgress: Record<string, number>;
  unlockedFlexCards: string[];
  trophiesWon: string[];
  selectedBallId: 'AUTO' | MatchBallType;
  selectedTrackId: string;
  playedTrackIds: string[];
  language: LanguageCode;
  activeCelebrationId: GoalCelebrationId;
  clubCelebrations: Record<string, GoalCelebrationId>;
  activeAmbienceId: StadiumAmbienceId;
  isAmbienceEnabled: boolean;
  userKitChoice: 'HOME' | 'AWAY';
  opponentKitChoice: 'AUTO' | 'HOME' | 'AWAY';
  customMatchDuration: number;
  transferTargets: SquadPlayer[];
  clubFacilities?: ClubFacilitiesState;
  ownedStadiumIds?: BuyableStadiumId[];
  equippedStadiumId?: BuyableStadiumId;
  activeNextMatchDrillId?: TrainingDrill12Id | null;
  coachArchetypeOverride?: CoachArchetype;
  coachMasteryLevel?: number;
  consecutiveSameTacticCount?: number;
  lastTacticSignature?: string;
  mascotState?: ClubMascotState;
  customLegend?: CustomLegendProfile;
  stakeholderRelations?: StakeholderRelationsState;
  ownedOutfitIds?: OutfitItemId[];
  playMode?: PlayModeType;
  clubFollowers?: number;
  repliedFeedPostIds?: Record<string, string>;
  resolvedSocialScenarioIds?: Record<string, string>;
  resolvedBoardroomIds?: Record<string, string>;
  activeBoardroomGoalClause?: {
    minGoals: number;
    bonusCr: number;
    label: string;
  } | null;
  activeHeatTalkBuff?: ActiveHeatTalkBuffState | null;
  claimedAchievementIds?: string[];
  claimedLegacyIds?: string[];
  wonTournamentCounts?: Record<string, { count: number; lastWinnerClub: string }>;
  tacticalFamiliesWon?: string[];
  maxUnbeatenStreak?: number;
  tournamentRun?: TournamentRunState;
  profileName?: string;
  hasConfirmedInGameName?: boolean;
  bgmVolume?: number;
  sfxVolume?: number;
  voiceVolume?: number;
  isMusicMuted?: boolean;
  isSfxMuted?: boolean;
  ttsEnabled?: boolean;
  stadiumEnhancerEnabled?: boolean;
  masteringPreset?: StadiumMasteringPresetId;
  autoSubEnabled?: boolean;
  autoManageEnabled?: boolean;
  heroMomentsEnabled?: boolean;
  showVsCoachPanels?: boolean;
  showPitchHeatmap?: boolean;
}

const ASSETS_MANIFEST: Record<string, string> = {
  premier_division_shield: 'assets/images/premier_division_shield.png',
  dynasty_cup_trophy: 'assets/images/dynasty_cup_trophy.png',
  match_soccer_ball: 'assets/images/match_soccer_ball.png',
  manager_tactical_board_icon: 'assets/images/manager_tactical_board_icon.png',
};

interface CustomWindow extends Window {
  canHandleBackKey?: boolean;
}

type ActiveScreenMode = 'HUB' | 'LIVE_MATCH' | 'PENALTY_SHOOTOUT' | 'POST_MATCH';
type HubTab =
  | 'BENTO_HOME'
  | 'SQUAD'
  | 'TACTICS_2026'
  | 'CLUB_FACILITIES'
  | 'STICKMAN_ANIMATIONS'
  | 'DRESSING_ROOM'
  | 'TRAINING_GROUND'
  | 'MUSIC_LIBRARY'
  | 'TRANSFERS'
  | 'LEAGUE'
  | 'CUP'
  | 'SOCIAL_FLEX'
  | 'CLUB_MASCOT'
  | 'BECOME_A_LEGEND'
  | 'SPONSORS_PRESS'
  | 'WORLD_ATLAS'
  | 'TROPHY_VAULT'
  | 'PASSPORT'
  | 'SET_PIECE_LAB'
  | 'AWARDS_GALA'
  | 'LOCKER_ROOM'
  | 'LEGEND_RELATIONS';
type ShoutType = 'ENCOURAGE' | 'DEMAND_MORE' | 'TIGHTEN_UP';

interface PitchPlayerEntity {
  id: string;
  squadPlayer: SquadPlayer;
  team: 'HOME' | 'AWAY';
  slotIndex: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  anchorX: number;
  anchorY: number;
  stamina: number;
  hasYellowCard: boolean;
  isSentOff?: boolean;
  actionCooldown: number;
  boostTimer: number;
}

interface BallEntity {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  spin: number;
  ownerId: string | null;
  lastTouchTeam: 'HOME' | 'AWAY';
  lastTouchPlayerName: string;
  lastPassFromX: number;
  lastPassFromY: number;
  targetX: number;
  targetY: number;
  isShot: boolean;
}

interface PitchParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  ttl: number;
  maxTtl: number;
}

interface TouchlineCoachEntity {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  dir: 1 | -1;
  animState: CoachAnimState;
  stateTimer: number;
  animTime: number;
  shoutBubble: string;
}

interface PenaltyState {
  round: number; // 1..5+
  turn: 'PLAYER_KICK' | 'AI_KICK';
  phase: 'AIMING' | 'POWER' | 'FLIGHT' | 'RESULT';
  aimX: number; // -1 (left) to 1 (right)
  aimY: number; // 0 (low) to 1 (high)
  power: number; // 0..100 oscillating
  powerDir: number;
  ballX: number;
  ballY: number;
  ballSpin: number;
  keeperX: number;
  keeperY: number;
  keeperTargetX: number;
  keeperTargetY: number;
  flightTimer: number;
  resultText: string;
  playerHistory: Array<'GOAL' | 'MISS'>;
  aiHistory: Array<'GOAL' | 'MISS'>;
  playerScore: number;
  aiScore: number;
  isComplete: boolean;
  winner: 'HOME' | 'AWAY' | null;
}

/** Cel-Shaded SVG Procedural Kit Icon supporting all 7 kit patterns for UI cards and headers */
function KitJerseyIcon({
  primary,
  secondary,
  style,
  size = 28,
}: {
  primary: string;
  secondary: string;
  style: KitStyle;
  size?: number;
}) {
  const uid = React.useId();
  const clipId = `kit-clip-${uid}`;
  const jerseyPath =
    'M10 5 L14 3 L22 3 L26 5 L33 11 L29 17 L25 14 L25 32 L11 32 L11 14 L7 17 L3 11 Z';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      className="shrink-0 drop-shadow">
      <defs>
        <clipPath id={clipId}>
          <path d={jerseyPath} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="36" height="36" fill={primary} />
        {style === 'STRIPES' && (
          <>
            <rect x="11" y="0" width="3.5" height="36" fill={secondary} />
            <rect x="17" y="0" width="3.5" height="36" fill={secondary} />
            <rect x="23" y="0" width="3.5" height="36" fill={secondary} />
          </>
        )}
        {style === 'HOOPS' && (
          <>
            <rect x="0" y="10" width="36" height="4" fill={secondary} />
            <rect x="0" y="18" width="36" height="4" fill={secondary} />
            <rect x="0" y="26" width="36" height="4" fill={secondary} />
          </>
        )}
        {style === 'HALVED' && (
          <rect x="18" y="0" width="18" height="36" fill={secondary} />
        )}
        {style === 'QUARTERS' && (
          <>
            <rect x="18" y="0" width="18" height="18" fill={secondary} />
            <rect x="0" y="18" width="18" height="18" fill={secondary} />
          </>
        )}
        {style === 'CHEVRON' && (
          <polygon
            points="6,11 18,21 30,11 30,16 18,26 6,16"
            fill={secondary}
          />
        )}
        {style === 'SASH' && (
          <polygon points="4,32 10,34 32,6 26,4" fill={secondary} />
        )}
        {/* Hard-edged Cel-Shaded Highlight & Shadow Split */}
        <polygon
          points="0,0 18,0 14,36 0,36"
          fill="#ffffff"
          fillOpacity="0.18"
        />
        <polygon
          points="20,0 36,0 36,36 18,36"
          fill="#020617"
          fillOpacity="0.24"
        />
        {/* Cel-Shaded Collar V-Neck */}
        <polygon
          points="14,3 18,8 22,3"
          fill="#0f172a"
          stroke={secondary}
          strokeWidth="1"
        />
      </g>
      {/* Bold Cel-Shaded Ink Outline */}
      <path
        d={jerseyPath}
        fill="none"
        stroke="#0f172a"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d={jerseyPath}
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

/**
 * Vibrant Vector Nation Crest & Club Logo Icon for all 214+ World Nations & Clubs.
 * Renders every nation's & club's authentic, full-color Real Country Flag inside a
 * gleaming 3D bevel-framed broadcast shield crest across every single screen in the game!
 */
function ClubLogoIcon({ club, size = 32 }: { club: ClubData; size?: number }) {
  return <ClubLogo club={club} size={size} />;
}

/**
 * Enlarged Full-Body Cel-Shaded Stickman Head Coach Figure for UI Tactical Cards & Hero Preview.
 * Framed so the enlarged coach's cap, glasses, facial expression, jacket/tie, tactical board,
 * pointing arm, legs, and boots fill the frame boldly without ever clipping!
 */
function StickmanCoachIcon({
  club,
  size = 48,
  frameless = false,
  archetypeOverride,
}: {
  club: ClubData;
  size?: number;
  frameless?: boolean;
  archetypeOverride?: CoachArchetype;
}) {
  return (
    <CoachStickmanPortrait
      club={club}
      size={size}
      frameless={frameless}
      archetypeOverride={archetypeOverride}
    />
  );
}

/**
 * Clean, High-Contrast Cel-Shaded Sports Card Backdrop for all 64 Clubs.
 * Removes all distracting wireframe blocks, odd geometric rectangles, and cluttered 3-letter watermarks
 * from behind the club titles, replacing them with crisp cel-shaded color bands and a clean border trim.
 */
function ClubThemeBoardBackdrop({
  club,
  variant = 'CARD',
}: {
  club: ClubData;
  variant?: 'CARD' | 'HERO' | 'PLATE';
}) {
  const tb = club.themeBoard;
  const trimColor =
    tb.trimColor.toLowerCase() === '#0f172a' ? '#fbbf24' : tb.trimColor;

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none rounded-[inherit]"
      style={{
        background: '#090d16',
      }}>
      {/* Clean Cel-Shaded Diagonal Color Blocking Bands (Strictly outside text plates) */}
      <svg
        viewBox="0 0 320 140"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full">
        {/* Deep Slate Cel Base */}
        <rect x="0" y="0" width="320" height="140" fill="#090d16" />

        {/* Left & Top Cel-Shaded Club Primary Band */}
        <polygon
          points="0,0 135,0 85,140 0,140"
          fill={club.primaryColor}
          fillOpacity={variant === 'PLATE' ? '0.42' : '0.34'}
        />

        {/* Hard-Edged Cel Highlight Ribbon */}
        <polygon
          points="135,0 146,0 96,140 85,140"
          fill={trimColor}
          fillOpacity="0.55"
        />

        {/* Right Corner Cel-Shaded Secondary Accent Wedge */}
        <polygon
          points="245,0 320,0 320,140 195,140"
          fill={club.secondaryColor}
          fillOpacity="0.24"
        />
        <polygon
          points="240,0 247,0 197,140 190,140"
          fill="#ffffff"
          fillOpacity="0.14"
        />
      </svg>

      {/* Top Cel-Shaded National Flag Tri-Band Signature Bar (omitted on compact PLATE to prevent overlapping header text) */}
      {variant !== 'PLATE' &&
        (() => {
          const bands = club.flagColors || [
            club.primaryColor,
            trimColor,
            club.awayColor,
          ];
          return (
            <div className="absolute inset-x-0 top-0 h-1.5 grid grid-cols-3">
              <div style={{ backgroundColor: bands[0] }} />
              <div style={{ backgroundColor: bands[1] }} />
              <div style={{ backgroundColor: bands[2] }} />
            </div>
          );
        })()}
    </div>
  );
}

/**
 * Dynamic Single-Line Auto-Fit Font Size Calculator.
 * Automatically scales font size down as character length increases so labels
 * fit on 1 single line without wrapping onto a 2nd line or overlapping neighbors.
 */
function getAutoFitFontSize(
  text: string,
  maxPx: number,
  minPx: number,
  softLimitChars = 16,
  hardLimitChars = 34,
): string {
  const len = (text || '').trim().length;
  if (len <= softLimitChars) return `${maxPx}px`;
  if (len >= hardLimitChars) return `${minPx}px`;
  const ratio = (len - softLimitChars) / Math.max(1, hardLimitChars - softLimitChars);
  const computed = maxPx - ratio * (maxPx - minPx);
  return `${Math.max(minPx, Math.round(computed * 10) / 10)}px`;
}

/** Authentic Real-World Football Geometry SVG Icon with 3D Spherical Shading, Stitched Seams & Valve Dimple */
function MatchBallIcon({
  ballSpec,
  size = 24,
}: {
  ballSpec: MatchBallSpec;
  size?: number;
}) {
  const uid = React.useId();
  const clipId = `ball-clip-${uid}`;
  const gradId = `ball-grad-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className="shrink-0 drop-shadow">
      <defs>
        <clipPath id={clipId}>
          <circle cx="16" cy="16" r="14" />
        </clipPath>
        <radialGradient id={gradId} cx="35%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0.45" />
        </radialGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Base Sphere Leather Shell */}
        <rect x="0" y="0" width="32" height="32" fill={ballSpec.baseColor} />

        {ballSpec.pattern === 'PENTAGON' && (
          <>
            {/* Classic 32-Panel Telstar Buckminster Hex Seams & Pentagons */}
            <g stroke="#334155" strokeWidth="1" fill="none">
              <line x1="16" y1="10.2" x2="16" y2="5" />
              <line x1="21.5" y1="14.2" x2="26.5" y2="12.2" />
              <line x1="19.4" y1="20.6" x2="23.2" y2="25.2" />
              <line x1="12.6" y1="20.6" x2="8.8" y2="25.2" />
              <line x1="10.5" y1="14.2" x2="5.5" y2="12.2" />
              <polygon points="16,5 26.5,12.2 23.2,25.2 8.8,25.2 5.5,12.2" />
            </g>
            <polygon
              points="16,10.2 21.5,14.2 19.4,20.6 12.6,20.6 10.5,14.2"
              fill={ballSpec.panelColor}
            />
            <polygon points="13,1 19,1 18,5 14,5" fill={ballSpec.panelColor} />
            <polygon points="27,9 31,14 27,15 25,11" fill={ballSpec.panelColor} />
            <polygon points="25,24 21,29 20,26 24,23" fill={ballSpec.panelColor} />
            <polygon points="7,24 11,29 12,26 8,23" fill={ballSpec.panelColor} />
            <polygon points="5,9 1,14 5,15 7,11" fill={ballSpec.panelColor} />
          </>
        )}

        {ballSpec.pattern === 'TANGO' && (
          <>
            {/* Tango España / Azteca Triad Crown */}
            <rect x="0" y="0" width="32" height="32" fill={ballSpec.panelColor} />
            <circle
              cx="16"
              cy="16"
              r="5.8"
              fill={ballSpec.baseColor}
              stroke={ballSpec.accentColor}
              strokeWidth="1.2"
            />
            <circle
              cx="26.5"
              cy="16"
              r="5.2"
              fill={ballSpec.baseColor}
              stroke={ballSpec.accentColor}
              strokeWidth="1.1"
            />
            <circle
              cx="10.5"
              cy="25.2"
              r="5.2"
              fill={ballSpec.baseColor}
              stroke={ballSpec.accentColor}
              strokeWidth="1.1"
            />
            <circle
              cx="10.5"
              cy="6.8"
              r="5.2"
              fill={ballSpec.baseColor}
              stroke={ballSpec.accentColor}
              strokeWidth="1.1"
            />
          </>
        )}

        {ballSpec.pattern === 'STAR' && (
          <>
            {/* Champions Starball 8-Point Finale */}
            <polygon
              points="16,3 18.6,10.8 25.2,6.8 21.2,13.4 29,16 21.2,18.6 25.2,25.2 18.6,21.2 16,29 13.4,21.2 6.8,25.2 10.8,18.6 3,16 10.8,13.4 6.8,6.8 13.4,10.8"
              fill={ballSpec.panelColor}
              stroke={ballSpec.accentColor}
              strokeWidth="1.1"
            />
            <circle cx="16" cy="16" r="3.2" fill={ballSpec.accentColor} />
          </>
        )}

        {ballSpec.pattern === 'FEVERNOVA_TRIGON' && (
          <>
            {/* Fevernova Golden Trigon 2002 */}
            <path
              d="M16,6 Q24,10 26,16 Q18,14 16,26 Q10,20 6,16 Q14,14 16,6 Z"
              fill={ballSpec.accentColor}
            />
            <path
              d="M16,9 Q22,12 23,16 Q17,15 16,23 Q12,19 9,16 Q15,15 16,9 Z"
              fill={ballSpec.panelColor}
            />
          </>
        )}

        {ballSpec.pattern === 'BRAZUCA_RIBBON' && (
          <>
            {/* Brazuca 6-Panel Propeller Ribbon */}
            <path
              d="M4,12 C12,6 20,26 28,20"
              fill="none"
              stroke="#10b981"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M12,28 C6,20 26,12 20,4"
              fill="none"
              stroke="#0284c7"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M6,22 C14,16 18,16 26,10"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        )}

        {ballSpec.pattern === 'AEROW_RINGS' && (
          <>
            {/* Total-90 Aerow Concentric Rings */}
            <circle
              cx="16"
              cy="16"
              r="10.2"
              fill="none"
              stroke={ballSpec.accentColor}
              strokeWidth="3"
            />
            <circle
              cx="16"
              cy="16"
              r="5.8"
              fill="none"
              stroke={ballSpec.panelColor}
              strokeWidth="3.2"
            />
            <circle cx="16" cy="16" r="2.2" fill={ballSpec.panelColor} />
          </>
        )}

        {ballSpec.pattern === 'AL_RIHLA_SHELL' && (
          <>
            {/* Al-Rihla / Lusail World Final Speed-Shell */}
            <polygon
              points="16,4 26,11 19,16"
              fill={ballSpec.panelColor}
            />
            <polygon
              points="27,16 20,27 16,19"
              fill={ballSpec.accentColor}
            />
            <polygon
              points="16,28 6,21 13,16"
              fill={ballSpec.panelColor}
            />
            <polygon
              points="5,16 12,5 16,13"
              fill={ballSpec.accentColor}
            />
          </>
        )}

        {(ballSpec.pattern === 'SPEED_2026' ||
          ballSpec.pattern === 'RETRO_SEAM' ||
          ballSpec.pattern === 'MATRIX') && (
            <>
              <polygon
                points="7,10 16,5 25,10 21,15 16,12 11,15"
                fill={ballSpec.panelColor}
              />
              <polygon
                points="7,22 16,17 25,22 21,27 16,24 11,27"
                fill={ballSpec.accentColor}
              />
            </>
          )}

        {/* Valve Dimple & 3D Spherical Shading Overlay */}
        <circle cx="20" cy="15" r="0.9" fill="#020617" />
        <rect x="0" y="0" width="32" height="32" fill={`url(#${gradId})`} />
      </g>

      <circle
        cx="16"
        cy="16"
        r="14"
        fill="none"
        stroke="#020617"
        strokeWidth="1.9"
      />
    </svg>
  );
}

// One-time schema migration: force-reset stale pre-v20 localStorage saves so all browsers/devices boot with 25-man squads & 20 modes
const FORCE_RESET_SCHEMA_V = 'ff_reset_v20_20261125';
if (typeof window !== 'undefined' && window.localStorage) {
  try {
    if (!window.localStorage.getItem(FORCE_RESET_SCHEMA_V)) {
      window.localStorage.clear();
      window.localStorage.setItem(FORCE_RESET_SCHEMA_V, '1');
    }
  } catch {
    // Ignore restricted storage environments
  }
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepperRef = useRef<ReturnType<typeof createFixedStepper>>();
  const isMobile = useIsMobile();
  const isMobileRef = useRef(isMobile);
  isMobileRef.current = isMobile;

  // Inject distinctive sports broadcast Google Font (Chakra Petch) and set document title, meta description & boot loader text
  useEffect(() => {
    void initializeNativeAds();
    document.title = `Football: Fantastic FCs — ${GAME_GENRE_IDENTITY}`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      `Football: Fantastic FCs — Genre: ${GAME_GENRE_IDENTITY}. Compete across 24 World Tournaments, 398 Clubs & Nations, 20 Modes, 50 Save Profiles, 50 Mascots, Legend Career, and 20 Songs.`,
    );
    const loaderTitleEl = document.querySelector(
      '#loading-title, .loading-title, [data-loading-title]',
    );
    if (loaderTitleEl) {
      loaderTitleEl.textContent = 'Football: Fantastic FCs — Global Edition';
    }
    const loaderSubEl = document.querySelector(
      '#loading-subtitle, .loading-subtitle, [data-loading-subtitle]',
    );
    if (loaderSubEl) {
      loaderSubEl.textContent = `${GAME_GENRE_IDENTITY} • @2026. Developed by MrLuke1618.`;
    }
    // Font 'Chakra Petch' is bundled locally via @fontsource/chakra-petch for 100% offline iOS play.
  }, []);

  // Smooth 4.0-second (4,000ms from 0% to 100%) + 650ms Goal Hold & Fade-Out Stickman Goal-Scoring Loading Splash
  const [isBootSplashActive, setIsBootSplashActive] = useState<boolean>(true);
  const [bootSplashFadingOut, setBootSplashFadingOut] =
    useState<boolean>(false);
  const [bootLoadProgress, setBootLoadProgress] = useState<number>(0);
  const [showClubDossierModal, setShowClubDossierModal] =
    useState<boolean>(false);

  // Persistent Career Save State Refs & Indicators
  const [hasSavedCareer, setHasSavedCareer] = useState<boolean>(false);
  const [lastSavedTimeLabel, setLastSavedTimeLabel] = useState<string>('Auto-Save Ready');
  const [savePulse, setSavePulse] = useState<boolean>(false);
  const [resetToastMessage, setResetToastMessage] = useState<string>('');
  const saveLoadedRef = useRef<boolean>(false);
  const squadsByClubRef = useRef<Record<string, SquadPlayer[]>>({});
  const clubCelebrationsRef = useRef<Record<string, GoalCelebrationId>>({});

  // --- GLOBAL PAUSE STATE (Do not remove) ---
  const lastCancelRef = useRef(false);

  // --- PLAYGROUND SDK INTEGRATION ---
  const { sdk, isReady } = usePlayground();
  const [exitChat] = useRpc<Record<string, unknown>, void>('ExitChat');

  // --- ASSETS ---
  const { assets, isReady: assetsReady } = useAssets(ASSETS_MANIFEST);

  const assetsReadyRef = useRef<boolean>(assetsReady);
  assetsReadyRef.current = assetsReady;

  useEffect(() => {
    let rafId = 0;
    let fadeTimer = 0;
    let holdTimer = 0;
    let cancelled = false;
    const startMs = performance.now();
    const MIN_LOAD_DURATION_MS = 4000;
    const GOAL_HOLD_MS = 650;

    let bgmPrePrimed = false;

    const tick = (nowMs: number) => {
      if (cancelled) return;
      const elapsed = Math.max(0, nowMs - startMs);
      const timeRatio = Math.min(1, elapsed / MIN_LOAD_DURATION_MS);
      const cap = assetsReadyRef.current ? 100 : 94;
      const nextProgress = Math.min(cap, Math.round(timeRatio * 100));
      setBootLoadProgress(nextProgress);

      if (!bgmPrePrimed && nextProgress >= 82 && assetsReadyRef.current) {
        bgmPrePrimed = true;
        gameAudio.startBGM();
      }

      if (timeRatio >= 1 && assetsReadyRef.current) {
        setBootLoadProgress(100);
        gameAudio.startBGM();
        fadeTimer = window.setTimeout(() => {
          if (!cancelled) {
            setBootSplashFadingOut(true);
          }
        }, 250);
        holdTimer = window.setTimeout(() => {
          if (!cancelled) {
            setIsBootSplashActive(false);
            setBootSplashFadingOut(false);
          }
        }, GOAL_HOLD_MS);
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(holdTimer);
    };
  }, []);

  const canvasWidth = getConfig('baseCanvasWidth') as number;
  const canvasHeight = getConfig('baseCanvasHeight') as number;

  if (!stepperRef.current) {
    const stepMs = getConfig('stepMs');
    const maxSubSteps = getConfig('maxSubSteps');
    stepperRef.current = createFixedStepper(stepMs, maxSubSteps);
  }

  // Do not remove: Playground save/resume
  const { initialLevel, initialScore, persistenceEnabled, autoStartPending } =
    usePlaygroundResume({
      isReady,
      assetsReady,
      onAutoStart: () => {
        if (gameStateRef.current.status === 'START') {
          initGame();
        }
      },
    });

  const TOTAL_LEVELS = 19; // Up to 19 Matchdays across Authentic Multi-Stage Tournaments & 20-Club Leagues
  const startLevel = Math.min(Math.max(1, initialLevel), TOTAL_LEVELS);
  const startScore = initialScore;

  const levelStartScoreRef = useRef(startScore);
  const prevLevelRef = useRef(startLevel);
  const runWonRef = useRef(false);

  const [gameState, setGameState] = useState<GameState>({
    status: 'START',
    score: startScore,
    level: startLevel,
  });

  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  useEffect(() => {
    if (gameState.level !== prevLevelRef.current) {
      prevLevelRef.current = gameState.level;
      levelStartScoreRef.current = gameStateRef.current.score;
    }
  }, [gameState.level]);

  useEffect(() => {
    if (gameState.status === 'VICTORY') {
      runWonRef.current = true;
      gameAudio.playVictoryFanfare();
    } else if (gameState.status === 'GAME_OVER') {
      gameAudio.playDefeatMotif();
    }
  }, [gameState.status]);

  // --- SHARED MENU & AUDIO STATES ---
  const [isGameMenuOpen, setIsGameMenuOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isHubMinimized, setIsHubMinimized] = useState(false);
  const [isSfxMuted, setIsSfxMuted] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [bgmVolume, setBgmVolume] = useState<number>(0.55);
  const [sfxVolume, setSfxVolume] = useState<number>(0.75);
  const [voiceVolume, setVoiceVolume] = useState<number>(0.9);
  const bgmVolumeRef = useRef<number>(0.55);
  bgmVolumeRef.current = bgmVolume;

  const [profilesRegistry, setProfilesRegistry] =
    useState<SaveProfilesRegistry>(() => ({
      version: 1,
      activeSlotId: 1,
      slots: {},
    }));
  const profilesRegistryRef = useRef<SaveProfilesRegistry>(profilesRegistry);
  profilesRegistryRef.current = profilesRegistry;
  const isSwitchingProfileRef = useRef<boolean>(false);
  const [settingsInitialTab, setSettingsInitialTab] =
    useState<ConsoleSettingsTabId>('SAVE_PROFILES');
  const [profileStatusBanner, setProfileStatusBanner] = useState<string>('');
  const [tacticsSliderCursor, setTacticsSliderCursor] = useState<number>(0);

  const persistAudioPrefsQuick = useCallback(
    (patch: {
      bgmVolume?: number;
      sfxVolume?: number;
      voiceVolume?: number;
      isMusicMuted?: boolean;
      isSfxMuted?: boolean;
    }) => {
      try {
        const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
        const cur = raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
        window.localStorage.setItem(
          AUDIO_PREFS_KEY,
          JSON.stringify({ ...cur, ...patch }),
        );
      } catch {
        // Ignore storage errors
      }
    },
    [],
  );

  const handleChangeBgmVolume = useCallback(
    (vol: number) => {
      const clamped = clamp(Number(vol) || 0, 0, 1);
      setBgmVolume(clamped);
      bgmVolumeRef.current = clamped;
      const shouldMute = clamped <= 0.001;
      setIsMusicMuted(shouldMute);
      gameAudio.setBgmVolume(clamped);
      persistAudioPrefsQuick({ bgmVolume: clamped, isMusicMuted: shouldMute });
    },
    [persistAudioPrefsQuick],
  );

  const handleChangeSfxVolume = useCallback(
    (vol: number) => {
      const clamped = clamp(Number(vol) || 0, 0, 1);
      setSfxVolume(clamped);
      const shouldMute = clamped <= 0.001;
      setIsSfxMuted(shouldMute);
      gameAudio.setMuted(shouldMute);
      gameAudio.setSfxVolume(clamped);
      persistAudioPrefsQuick({ sfxVolume: clamped, isSfxMuted: shouldMute });
    },
    [persistAudioPrefsQuick],
  );

  const handleChangeVoiceVolume = useCallback(
    (vol: number) => {
      const clamped = clamp(Number(vol) || 0, 0, 1);
      setVoiceVolume(clamped);
      dualCommentary.setVoiceVolume(clamped);
      gameAudio.setVoiceVolume(clamped);
      if (clamped <= 0.001) {
        dualCommentary.setTtsEnabled(false);
      } else if (!dualCommentary.getSnapshot().ttsEnabled) {
        dualCommentary.setTtsEnabled(true);
      }
      persistAudioPrefsQuick({ voiceVolume: clamped });
    },
    [persistAudioPrefsQuick],
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<{
          bgmVolume: number;
          sfxVolume: number;
          voiceVolume: number;
          isMusicMuted: boolean;
          isSfxMuted: boolean;
        }>;
        if (typeof parsed.bgmVolume === 'number') {
          const bv = clamp(parsed.bgmVolume, 0, 1);
          setBgmVolume(bv);
          bgmVolumeRef.current = bv;
          gameAudio.setBgmVolume(bv);
        } else {
          gameAudio.setBgmVolume(0.55);
        }
        if (typeof parsed.sfxVolume === 'number') {
          const sv = clamp(parsed.sfxVolume, 0, 1);
          setSfxVolume(sv);
          gameAudio.setSfxVolume(sv);
        } else {
          gameAudio.setSfxVolume(0.75);
        }
        if (typeof parsed.voiceVolume === 'number') {
          const vv = clamp(parsed.voiceVolume, 0, 1);
          setVoiceVolume(vv);
          dualCommentary.setVoiceVolume(vv);
          gameAudio.setVoiceVolume(vv);
        } else {
          dualCommentary.setVoiceVolume(0.9);
          gameAudio.setVoiceVolume(0.9);
        }
        if (typeof parsed.isMusicMuted === 'boolean') {
          setIsMusicMuted(parsed.isMusicMuted);
        }
        if (typeof parsed.isSfxMuted === 'boolean') {
          setIsSfxMuted(parsed.isSfxMuted);
          gameAudio.setMuted(parsed.isSfxMuted);
        }
      } else {
        gameAudio.setBgmVolume(0.55);
        gameAudio.setSfxVolume(0.75);
        dualCommentary.setVoiceVolume(0.9);
        gameAudio.setVoiceVolume(0.9);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const isGameMenuOpenRef = useRef(false);
  isGameMenuOpenRef.current = isGameMenuOpen;
  const isHowToPlayOpenRef = useRef(false);
  isHowToPlayOpenRef.current = isHowToPlayOpen;

  // --- 22-LANGUAGE SUPPORT, 200+ WORLD NATIONS MODAL & CONFIGURABLE MATCH DURATION ---
  const [langCode, setLangCode] = useState<LanguageCode>('en');
  const [isLangModalOpen, setIsLangModalOpen] = useState<boolean>(false);
  const [isWorldNationsModalOpen, setIsWorldNationsModalOpen] =
    useState<boolean>(false);
  const activeLang = useMemo(() => getLanguageSpec(langCode), [langCode]);
  const ui = useMemo(() => getUiStrings(langCode), [langCode]);
  const activeLangRef = useRef(activeLang);
  activeLangRef.current = activeLang;

  // --- LIVE DUAL-COMMENTATOR EDGE-TTS / WEB SPEECH VOICE & BANTER STATE ---
  const [commentarySnap, setCommentarySnap] =
    useState<CommentaryBoothSnapshot>(() => dualCommentary.getSnapshot());
  const testBanterCycleRef = useRef<number>(0);

  useEffect(() => {
    return dualCommentary.subscribe((snap) => {
      setCommentarySnap(snap);
    });
  }, []);

  useEffect(() => {
    dualCommentary.setLanguage(langCode);
  }, [langCode]);

  const [customMatchDuration, setCustomMatchDuration] = useState<number>(180);
  const customMatchDurationRef = useRef<number>(180);
  customMatchDurationRef.current = customMatchDuration;

  // --- AUTO-SUB, AUTO-COACH & HARDCORE TACTICIAN SLIDERS ---
  const [autoSubEnabled, setAutoSubEnabled] = useState<boolean>(true);
  const autoSubEnabledRef = useRef<boolean>(true);
  autoSubEnabledRef.current = autoSubEnabled;

  const [autoManageEnabled, setAutoManageEnabled] = useState<boolean>(false);
  const autoManageEnabledRef = useRef<boolean>(false);
  autoManageEnabledRef.current = autoManageEnabled;

  const [showHardcoreTactics, setShowHardcoreTactics] = useState<boolean>(false);
  const [hcLineHeight, setHcLineHeight] = useState<number>(65);
  const [hcPressTrigger, setHcPressTrigger] = useState<number>(72);
  const [hcPassDirectness, setHcPassDirectness] = useState<number>(55);
  const [hcTempo, setHcTempo] = useState<number>(70);
  const [hcCreativeFreedom, setHcCreativeFreedom] = useState<number>(68);
  const [hcOffsideTrap, setHcOffsideTrap] = useState<boolean>(true);
  const [hcTimeWasting, setHcTimeWasting] = useState<boolean>(false);

  const hardcoreRef = useRef({
    lineHeight: 65,
    pressTrigger: 72,
    passDirectness: 55,
    tempo: 70,
    creativeFreedom: 68,
    offsideTrap: true,
    timeWasting: false,
  });
  hardcoreRef.current = {
    lineHeight: hcLineHeight,
    pressTrigger: hcPressTrigger,
    passDirectness: hcPassDirectness,
    tempo: hcTempo,
    creativeFreedom: hcCreativeFreedom,
    offsideTrap: hcOffsideTrap,
    timeWasting: hcTimeWasting,
  };

  // --- COACH HEAT TALK, CROWD ATMOSPHERE & DYNASTY FLEX COLLECTIBLES ---
  const [heatTalkRepliedLevel, setHeatTalkRepliedLevel] = useState<number>(0);
  const [heatTalkBoostLabel, setHeatTalkBoostLabel] = useState<string>('');
  const [unlockedFlexIds, setUnlockedFlexIds] = useState<string[]>([
    'FLEX_GOAT_BADGE',
  ]);
  const [sharedFlexBanner, setSharedFlexBanner] = useState<string>('');
  const [rivalTacticAlert, setRivalTacticAlert] = useState<string>('');

  // --- POST-MATCH BONUS TELEMETRY ---
  const tacticalActionTriggeredRef = useRef<boolean>(false);
  const [lastMatchBonusSummary, setLastMatchBonusSummary] = useState<{
    homeGateBonus: number;
    heroStyleBonus: number;
    giantKillerBonus?: number;
    commercialSponsorPayout?: number;
    sponsorClausePayout?: number;
    sponsorClauseSummary?: string;
    museumTourBonus?: number;
  } | null>(null);

  // --- TIER 1: INTERACTIVE HALFTIME DRESSING ROOM TEAM TALK (45') ---
  const [isHalftimeModalOpen, setIsHalftimeModalOpen] =
    useState<boolean>(false);
  const isHalftimeModalOpenRef = useRef<boolean>(false);
  isHalftimeModalOpenRef.current = isHalftimeModalOpen;
  const [activeHalftimeTalkLabel, setActiveHalftimeTalkLabel] =
    useState<string>('');
  const halftimeBuffRef = useRef<{
    talkId: HalftimeTeamTalkId | null;
    shotAndPressBoost: number;
    passAndInterceptBoost: number;
    defenseAndGkBoost: number;
    expiresAtMinute: number;
  }>({
    talkId: null,
    shotAndPressBoost: 1,
    passAndInterceptBoost: 1,
    defenseAndGkBoost: 1,
    expiresAtMinute: 90,
  });

  const [tacticsSubMode, setTacticsSubMode] = useState<
    'FORMATION' | 'PHILOSOPHY' | 'MATCH_BALL' | 'COACH_SLIDERS' | 'SET_PIECES'
  >('FORMATION');
  const [menuCarouselPage, setMenuCarouselPage] = useState<number>(0);
  const menuSwipeStartXRef = useRef<number | null>(null);
  const [setPieceSpecialists, setSetPieceSpecialists] =
    useState<SetPieceSpecialists>(() => loadSetPieceSpecialists([]));
  const setPieceSpecialistsRef = useRef(setPieceSpecialists);
  setPieceSpecialistsRef.current = setPieceSpecialists;
  const [activeSetPiece, setActiveSetPiece] =
    useState<ActiveSetPieceEvent | null>(null);
  const activeSetPieceRef = useRef<ActiveSetPieceEvent | null>(null);
  activeSetPieceRef.current = activeSetPiece;
  const [activeVarReview, setActiveVarReview] =
    useState<ActiveVarReviewEvent | null>(null);
  const activeVarReviewRef = useRef<ActiveVarReviewEvent | null>(null);
  activeVarReviewRef.current = activeVarReview;
  const [activeMatchSituation, setActiveMatchSituation] =
    useState<InMatchSpecialSituationSpec | null>(null);
  const activeMatchSituationRef = useRef<InMatchSpecialSituationSpec | null>(null);
  activeMatchSituationRef.current = activeMatchSituation;
  const varChecksCountRef = useRef<number>(0);
  const offsideTrackerRef = useRef<{
    pendingTeam: 'HOME' | 'AWAY' | null;
    secondLastDefX: number;
    ballXAtPass: number;
    targetPlayerId: string | null;
    isBorderline: boolean;
  }>({
    pendingTeam: null,
    secondLastDefX: PITCH_BOUNDS.centerX,
    ballXAtPass: PITCH_BOUNDS.centerX,
    targetPlayerId: null,
    isBorderline: false,
  });
  const offsideVisualRef = useRef<{
    timer: number;
    laserX: number;
    side: 'TOP' | 'BOTTOM';
    label: string;
  }>({
    timer: 0,
    laserX: PITCH_BOUNDS.centerX,
    side: 'TOP',
    label: 'OFFSIDE!',
  });
  const [transferDeckMode, setTransferDeckMode] = useState<
    'WONDERKIDS' | 'GLOBAL_MARKET'
  >('WONDERKIDS');
  const [showSponsorsModal, setShowSponsorsModal] = useState<boolean>(false);
  const [worldRankingSnap, setWorldRankingSnap] = useState(() =>
    syncDailyWorldRankings(),
  );

  // Daily-Updating Men's World Ranking Sync on Boot + 60-Second Date-Rollover Watcher
  useEffect(() => {
    const initialSnap = syncDailyWorldRankings((remoteSnap) => {
      setWorldRankingSnap(remoteSnap);
    });
    setWorldRankingSnap(initialSnap);

    const intervalId = window.setInterval(() => {
      const nextSnap = syncDailyWorldRankings();
      setWorldRankingSnap((prev) =>
        prev.syncDate !== nextSnap.syncDate ? nextSnap : prev,
      );
    }, 60000);

    return () => window.clearInterval(intervalId);
  }, []);
  const [spotlightTransferIdx, setSpotlightTransferIdx] = useState<number>(0);
  const [transferPosFilter, setTransferPosFilter] = useState<
    'ALL' | PositionRole
  >('ALL');
  const [transferTierFilter, setTransferTierFilter] = useState<
    'ALL' | 'AFFORDABLE' | 'ELITE_85'
  >('ALL');
  const [wonderkidRegionFilter, setWonderkidRegionFilter] = useState<
    'ALL' | YouthScoutingRegionId
  >('ALL');
  const [marketRefreshSeed, setMarketRefreshSeed] = useState<number>(0);
  const [lastFreeYouthScoutMd, setLastFreeYouthScoutMd] = useState<number>(-1);

  // --- BUYABLE CUSTOM STADIUMS (8 TIERS), HEAD COACH MASTERY, 12 TRAINING DRILLS & 50 PLAYSTYLES MODAL ---
  const [ownedStadiumIds, setOwnedStadiumIds] = useState<BuyableStadiumId[]>([
    'STAD_HOMETOWN_HERITAGE',
  ]);
  const [equippedStadiumId, setEquippedStadiumId] = useState<BuyableStadiumId>(
    'STAD_HOMETOWN_HERITAGE',
  );
  const equippedStadiumIdRef = useRef<BuyableStadiumId>(equippedStadiumId);
  equippedStadiumIdRef.current = equippedStadiumId;

  const [activeNextMatchDrillId, setActiveNextMatchDrillId] =
    useState<TrainingDrill12Id | null>(null);
  const activeNextMatchDrillIdRef = useRef<TrainingDrill12Id | null>(
    activeNextMatchDrillId,
  );
  activeNextMatchDrillIdRef.current = activeNextMatchDrillId;

  const [coachArchetypeOverride, setCoachArchetypeOverride] = useState<
    CoachArchetype | undefined
  >(undefined);
  const coachArchetypeOverrideRef = useRef<CoachArchetype | undefined>(
    coachArchetypeOverride,
  );
  coachArchetypeOverrideRef.current = coachArchetypeOverride;

  const [coachMasteryLevel, setCoachMasteryLevel] = useState<number>(1);
  const coachMasteryLevelRef = useRef<number>(coachMasteryLevel);
  coachMasteryLevelRef.current = coachMasteryLevel;

  // --- TACTICAL COUNTER-SYSTEM & ANTI-META ADAPTATION ENGINE STATE ---
  const [consecutiveSameTacticCount, setConsecutiveSameTacticCount] =
    useState<number>(0);
  const consecutiveSameTacticCountRef = useRef<number>(0);
  consecutiveSameTacticCountRef.current = consecutiveSameTacticCount;
  const lastTacticSignatureRef = useRef<string>('');
  const [isCounterLockedByAi, setIsCounterLockedByAi] =
    useState<boolean>(false);
  const isCounterLockedByAiRef = useRef<boolean>(false);
  isCounterLockedByAiRef.current = isCounterLockedByAi;
  const highPossessionStreakSecRef = useRef<number>(0);

  const [playStyleModalPlayerIdx, setPlayStyleModalPlayerIdx] = useState<
    number | null
  >(null);
  const [youthIntakeSeed, setYouthIntakeSeed] = useState<number>(0);

  // --- MODE 11: CLUB MASCOT COMPANION SYSTEM STATE ---
  const [mascotState, setMascotState] = useState<ClubMascotState>({
    activeMascotId: 'MASCOT_01_GOLDEN_DRAGON',
    unlockedMascotIds: ['MASCOT_01_GOLDEN_DRAGON'],
    level: 1,
    energy: 85,
    bond: 60,
    isRoarBuffActive: true,
  });
  const mascotStateRef = useRef<ClubMascotState>(mascotState);
  mascotStateRef.current = mascotState;

  // --- MODE 12: "⭐ BECOME A LEGEND" CUSTOM PLAYER CAREER STATE ---
  const [customLegend, setCustomLegend] = useState<CustomLegendProfile>(
    DEFAULT_CUSTOM_LEGEND,
  );
  const customLegendRef = useRef<CustomLegendProfile>(customLegend);
  customLegendRef.current = customLegend;
  const callForPassTimerRef = useRef<number>(0);
  const [isCallingForPassUi, setIsCallingForPassUi] = useState<boolean>(false);

  // --- COMMERCIAL SPONSORSHIPS, PITCH ADVERTISEMENTS & STAKEHOLDER RELATIONS STATE ---
  // --- PRO OUTFIT & GEAR ARMORY OWNED INVENTORY STATE (75 SHIRTS, BOOTS & ACCESSORIES) ---
  const [ownedOutfitIds, setOwnedOutfitIds] = useState<OutfitItemId[]>(
    DEFAULT_OWNED_OUTFIT_IDS,
  );
  const ownedOutfitIdsRef = useRef<OutfitItemId[]>(ownedOutfitIds);
  ownedOutfitIdsRef.current = ownedOutfitIds;
  const [lockerTargetPlayerIdx, setLockerTargetPlayerIdx] = useState<number>(9);

  const [stakeholderRelations, setStakeholderRelations] =
    useState<StakeholderRelationsState>(DEFAULT_STAKEHOLDER_RELATIONS);
  const stakeholderRelationsRef =
    useRef<StakeholderRelationsState>(stakeholderRelations);
  stakeholderRelationsRef.current = stakeholderRelations;
  const commercialPayoutSummary = useMemo(
    () => computeCommercialPerMatchPayout(stakeholderRelations),
    [stakeholderRelations],
  );
  const commercialPayoutRef = useRef(commercialPayoutSummary);
  commercialPayoutRef.current = commercialPayoutSummary;

  // --- TIER 2: FREEZE-FRAME HERO MOMENT (1-ON-1 BREAKAWAY SLOW-MO) ---
  const [heroMomentsEnabled, setHeroMomentsEnabled] = useState<boolean>(true);
  const heroMomentsEnabledRef = useRef<boolean>(true);
  heroMomentsEnabledRef.current = heroMomentsEnabled;
  const [activeHeroMoment, setActiveHeroMoment] = useState<{
    active: boolean;
    carrierId: string;
    carrierPlayer: SquadPlayer | null;
    supportTeammateId: string;
    supportTeammateName: string;
    remainingSeconds: number;
  }>({
    active: false,
    carrierId: '',
    carrierPlayer: null,
    supportTeammateId: '',
    supportTeammateName: 'Winger',
    remainingSeconds: 3.5,
  });
  const activeHeroMomentRef = useRef(activeHeroMoment);
  activeHeroMomentRef.current = activeHeroMoment;
  const heroMomentsCountRef = useRef<number>(0);
  const heroMomentCooldownRef = useRef<number>(0);
  const heroStyleBonusEarnedRef = useRef<number>(0);

  // --- TIER 2: 5-SECOND INSTANT GOAL REPLAY & 2D TACTICAL HEATMAP TOGGLE ---
  const [showPitchHeatmap, setShowPitchHeatmap] = useState<boolean>(false);
  const showPitchHeatmapRef = useRef<boolean>(false);
  showPitchHeatmapRef.current = showPitchHeatmap;
  const replayRingBufferRef = useRef<ReplayFrameSnapshot[]>([]);
  const [lastGoalReplayData, setLastGoalReplayData] = useState<{
    frames: ReplayFrameSnapshot[];
    scorerName: string;
    scoringClub: ClubData;
    shotSpeedKmh: number;
    minute: number;
  } | null>(null);
  const [isGoalReplayModalOpen, setIsGoalReplayModalOpen] =
    useState<boolean>(false);
  const isGoalReplayModalOpenRef = useRef<boolean>(false);
  isGoalReplayModalOpenRef.current = isGoalReplayModalOpen;

  // --- TIER 3: STADIUM & CLUB FACILITY UPGRADES (LEVELS 1-5) ---
  const [clubFacilities, setClubFacilities] = useState<ClubFacilitiesState>(
    DEFAULT_CLUB_FACILITIES,
  );
  const clubFacilitiesRef = useRef<ClubFacilitiesState>(clubFacilities);
  clubFacilitiesRef.current = clubFacilities;

  // --- LEFT/RIGHT VS STICKMAN COACH PANELS, CELEBRATIONS, AMBIENCE, JUKEBOX & ACHIEVEMENTS ---
  const [showVsCoachPanels, setShowVsCoachPanels] = useState<boolean>(true);
  const [compactCoachBadges, setCompactCoachBadges] = useState<boolean>(false);
  const [showMatchOptionsPopover, setShowMatchOptionsPopover] =
    useState<boolean>(false);
  const [postMatchSlide, setPostMatchSlide] = useState<0 | 1 | 2>(0);
  // --- MODE 10 (SOCIAL), MODE 13 (BOARDROOM DILEMMAS) & MODE 15 (TROPHY VAULT) STATES ---
  const [clubFollowers, setClubFollowers] = useState<number>(125000);
  const [repliedFeedPostIds, setRepliedFeedPostIds] = useState<
    Record<string, string>
  >({});
  const [resolvedSocialScenarioIds, setResolvedSocialScenarioIds] = useState<
    Record<string, string>
  >({});
  const [resolvedBoardroomIds, setResolvedBoardroomIds] = useState<
    Record<string, string>
  >({});
  const [activeBoardroomGoalClause, setActiveBoardroomGoalClause] = useState<{
    minGoals: number;
    bonusCr: number;
    label: string;
  } | null>(null);
  const activeBoardroomGoalClauseRef = useRef(activeBoardroomGoalClause);
  activeBoardroomGoalClauseRef.current = activeBoardroomGoalClause;
  const [activeHeatTalkBuff, setActiveHeatTalkBuff] =
    useState<ActiveHeatTalkBuffState | null>(null);
  const activeHeatTalkBuffRef = useRef(activeHeatTalkBuff);
  activeHeatTalkBuffRef.current = activeHeatTalkBuff;
  const [claimedAchievementIds, setClaimedAchievementIds] = useState<string[]>(
    [],
  );
  const [claimedLegacyIds, setClaimedLegacyIds] = useState<string[]>([]);
  const [wonTournamentCounts, setWonTournamentCounts] = useState<
    Record<string, { count: number; lastWinnerClub: string }>
  >({});
  const wonTournamentCountsRef = useRef(wonTournamentCounts);
  wonTournamentCountsRef.current = wonTournamentCounts;
  const [tacticalFamiliesWon, setTacticalFamiliesWon] = useState<string[]>([]);
  const [maxUnbeatenStreak, setMaxUnbeatenStreak] = useState<number>(0);
  const [homeCoachUiState, setHomeCoachUiState] = useState<{
    animState: CoachAnimState;
    bubble: string;
  }>({ animState: 'PACING', bubble: 'KEEP OUR SHAPE!' });
  const [awayCoachUiState, setAwayCoachUiState] = useState<{
    animState: CoachAnimState;
    bubble: string;
  }>({ animState: 'PACING', bubble: 'PRESS THEM HIGH!' });

  const [activeCelebrationId, setActiveCelebrationId] =
    useState<GoalCelebrationId>('DRAGON_CRANE_WAVE');
  const activeCelebrationRef = useRef<GoalCelebrationId>(activeCelebrationId);
  activeCelebrationRef.current = activeCelebrationId;

  const [liveGoalCelebrationOverlay, setLiveGoalCelebrationOverlay] = useState<{
    active: boolean;
    club: ClubData | null;
    scorerName: string;
    celebrationId: GoalCelebrationId;
  }>({
    active: false,
    club: null,
    scorerName: '',
    celebrationId: 'KNEE_SLIDE_GUITAR',
  });

  const [activeAmbienceId, setActiveAmbienceId] =
    useState<StadiumAmbienceId>('IMPERIAL_GONG_BRASS');
  const activeAmbienceRef = useRef<StadiumAmbienceId>(activeAmbienceId);
  activeAmbienceRef.current = activeAmbienceId;
  const [isAmbienceEnabled, setIsAmbienceEnabled] = useState<boolean>(true);
  const isAmbienceEnabledRef = useRef<boolean>(isAmbienceEnabled);
  isAmbienceEnabledRef.current = isAmbienceEnabled;

  // Stadium Music Box / Jukebox State ("United Under The Lights" is Track #1 Official Theme Song of 10 Handcrafted Football Anthems)
  const [activeMusicTrackId, setActiveMusicTrackId] = useState<string>(
    DEFAULT_BGM_TRACK_ID,
  );
  const [isJukeboxSynthPlaying, setIsJukeboxSynthPlaying] =
    useState<boolean>(true);
  const [autoPlaylistCycle, setAutoPlaylistCycle] = useState<boolean>(false);
  const [trackElapsedSec, setTrackElapsedSec] = useState<number>(0);
  const [playedTrackIds, setPlayedTrackIds] = useState<string[]>([
    DEFAULT_BGM_TRACK_ID,
  ]);
  const [jukeboxPartition, setJukeboxPartition] =
    useState<Jukebox50v50CelebrationPartition>(() =>
      generateJukebox50v50Partition(),
    );
  const handleReshuffleJukeboxPools = useCallback(() => {
    setJukeboxPartition(generateJukebox50v50Partition());
  }, []);
  const [isMusicModalOpen, setIsMusicModalOpen] = useState<boolean>(false);
  const [nativeBgmPlaying, setNativeBgmPlaying] = useState<boolean>(false);
  // Web Audio API Stadium Bass & Crowd Clap Enhancer + 3-Mode Stadium Mastering Preset
  const [stadiumEnhancerEnabled, setStadiumEnhancerEnabled] =
    useState<boolean>(true);
  const [masteringPreset, setMasteringPreset] =
    useState<StadiumMasteringPresetId>('STADIUM_PUNCH');

  const activeBgmTrack = useMemo(
    () =>
      FAN_MUSIC_LIBRARY.find((t) => t.id === activeMusicTrackId) ||
      FAN_MUSIC_LIBRARY[0],
    [activeMusicTrackId],
  );

  const isOriginalProceduralTheme =
    !activeBgmTrack.assetUrl ||
    activeBgmTrack.id.startsWith('synth_');

  // Procedural Synthesizer Sequencer (strictly for synth_* fallback tracks without .mp3 assets;
  // studio .mp3 tracks use true 3-band Web Audio BiquadFilter EQ + DSP seamless looping in gameAudio!)
  useEffect(() => {
    if (!isJukeboxSynthPlaying || isMusicMuted || !isOriginalProceduralTheme) {
      return;
    }
    const bpm = activeBgmTrack.bpm || 128;
    const stepMs = Math.max(180, Math.round(60000 / bpm / 2));
    let step = 0;
    const timer = setInterval(() => {
      const userBgm = bgmVolumeRef.current;
      if (userBgm <= 0.001) return;
      const duckMult = commentarySnap.isSpeaking
        ? 0.16
        : screenModeRef.current === 'LIVE_MATCH' ||
          screenModeRef.current === 'PENALTY_SHOOTOUT'
          ? 0.42
          : 1.0;
      const vol = Math.min(1, userBgm * duckMult);
      gameAudio.playOriginalThemeStep(step, vol, activeBgmTrack.id);
      step = (step + 1) % 32;
    }, stepMs);
    return () => clearInterval(timer);
  }, [
    isJukeboxSynthPlaying,
    isMusicMuted,
    bgmVolume,
    isOriginalProceduralTheme,
    activeBgmTrack,
    commentarySnap.isSpeaking,
  ]);

  // Manager Achievements System (100 Unlockable Achievements #1 to #100)
  const [unlockedAchievementIds, setUnlockedAchievementIds] = useState<
    string[]
  >([]);
  const unlockedAchRef = useRef<string[]>([]);
  unlockedAchRef.current = unlockedAchievementIds;
  const [achievementProgress, setAchievementProgress] = useState<
    Record<string, number>
  >({});
  const [achievementToast, setAchievementToast] = useState<{
    number: number;
    title: string;
    icon: string;
    rewardCredits: number;
  } | null>(null);
  const unbeatenStreakRef = useRef<number>(0);
  const preSeasonWonSeasonRef = useRef<number>(0);
  const [isPreSeasonFixture, setIsPreSeasonFixture] = useState<boolean>(false);
  const isPreSeasonFixtureRef = useRef<boolean>(false);
  isPreSeasonFixtureRef.current = isPreSeasonFixture;

  const recordAchievementProgress = useCallback(
    (achId: string, addAmount = 1, absoluteValue?: number) => {
      const spec = MANAGER_ACHIEVEMENTS_CATALOG.find((a) => a.id === achId);
      if (!spec) return;

      setAchievementProgress((prev) => {
        const cur = prev[achId] ?? 0;
        const nextVal =
          absoluteValue !== undefined
            ? Math.max(cur, absoluteValue)
            : cur + addAmount;
        if (
          nextVal >= spec.targetValue &&
          !unlockedAchRef.current.includes(achId)
        ) {
          unlockedAchRef.current = [...unlockedAchRef.current, achId];
          const totalUnlockedNow = unlockedAchRef.current.length;
          setUnlockedAchievementIds((u) =>
            u.includes(achId) ? u : [...u, achId],
          );
          setGameState((gs) => ({
            ...gs,
            score: gs.score + spec.rewardScore,
          }));
          setAchievementToast({
            number: spec.number,
            title: spec.title,
            icon: spec.icon,
            rewardCredits: spec.rewardCredits,
          });
          gameAudio.playPowerupChime();
          setTimeout(() => {
            setAchievementToast((t) => (t?.title === spec.title ? null : t));
          }, 3800);

          // Check #100 Legend of Football Unity achievement when 15+ achievements unlocked
          const unitySpec = MANAGER_ACHIEVEMENTS_CATALOG.find(
            (a) => a.id === 'ACH_ONE_PITCH_UNITY',
          );
          if (
            unitySpec &&
            totalUnlockedNow >= unitySpec.targetValue &&
            !unlockedAchRef.current.includes('ACH_ONE_PITCH_UNITY')
          ) {
            unlockedAchRef.current = [
              ...unlockedAchRef.current,
              'ACH_ONE_PITCH_UNITY',
            ];
            setUnlockedAchievementIds((u) =>
              u.includes('ACH_ONE_PITCH_UNITY')
                ? u
                : [...u, 'ACH_ONE_PITCH_UNITY'],
            );
          }
        }
        return { ...prev, [achId]: nextVal };
      });
    },
    [],
  );

  // Select a BGM Track and update discovery achievements (Instant NO-OP if same track is already playing!)
  const handleSelectBgmTrack = useCallback(
    (track: FanMusicTrackSpec) => {
      setActiveMusicTrackId((prevId) => {
        if (prevId === track.id) {
          // Never reset or interrupt a track that is already active!
          return prevId;
        }
        setTrackElapsedSec(0);
        return track.id;
      });
      setIsJukeboxSynthPlaying(true);
      setPlayedTrackIds((prev) => {
        const next = prev.includes(track.id) ? prev : [...prev, track.id];
        recordAchievementProgress('ACH_BGM_PLAY_1', 0, next.length);
        recordAchievementProgress('ACH_STADIUM_DJ', 0, next.length);
        recordAchievementProgress('ACH_BGM_PLAY_5', 0, next.length);
        recordAchievementProgress('ACH_BGM_PLAY_ALL_10', 0, next.length);
        return next;
      });
    },
    [recordAchievementProgress],
  );

  // Sync live Full-Duration BGM playback progress cleanly without ever resetting or cutting off the audio stream
  useEffect(() => {
    if (!isJukeboxSynthPlaying || isMusicMuted) return;
    const fallbackDur = activeBgmTrack.durationSec || 32;
    const timer = setInterval(() => {
      if (!isOriginalProceduralTheme) {
        const snap = gameAudio.getBgmPlaybackState();
        setNativeBgmPlaying(snap.isPlaying);
        if (snap.duration > 0) {
          setTrackElapsedSec(Math.floor(snap.currentTime));
        }
        return;
      }
      setTrackElapsedSec((prev) => {
        if (prev + 1 >= fallbackDur) {
          if (autoPlaylistCycle && isOriginalProceduralTheme) {
            const curIdx = FAN_MUSIC_LIBRARY.findIndex(
              (t) => t.id === activeBgmTrack.id,
            );
            const nextTrack =
              FAN_MUSIC_LIBRARY[(curIdx + 1) % FAN_MUSIC_LIBRARY.length];
            if (nextTrack) {
              handleSelectBgmTrack(nextTrack);
            }
          }
          return 0;
        }
        return prev + 1;
      });
    }, 250);
    return () => clearInterval(timer);
  }, [
    isJukeboxSynthPlaying,
    isMusicMuted,
    isOriginalProceduralTheme,
    activeBgmTrack,
    autoPlaylistCycle,
    handleSelectBgmTrack,
  ]);

  // --- CLUB & CAREER STATE (24 GLOBAL, CONTINENTAL, REGIONAL & DOMESTIC TOURNAMENTS) ---
  const [activeTournamentId, setActiveTournamentId] =
    useState<WorldTournamentId>('ASE');
  const activeTournamentIdRef = useRef<WorldTournamentId>(activeTournamentId);
  activeTournamentIdRef.current = activeTournamentId;
  const activeTournamentSpec = useMemo(
    () => getTournamentSpec(activeTournamentId),
    [activeTournamentId],
  );

  const [startScreenFilterMode, setStartScreenFilterMode] =
    useState<TeamPickerScopeId>('ALL_TEAMS');
  const [startScreenSearch, setStartScreenSearch] = useState<string>('');
  const [startCarouselSlide, setStartCarouselSlide] = useState<
    'IDENTITY' | 'TACTICS_BOARD' | 'STICKMAN_ANIMATIONS' | 'LORE_POET'
  >('IDENTITY');
  const [startCelebrationCategory, setStartCelebrationCategory] = useState<
    'ALL' | CelebrationCategory
  >('ALL');
  const [isStartDetailsOpen, setIsStartDetailsOpen] = useState<boolean>(false);
  const startSwipeXRef = useRef<number | null>(null);
  const [startInfoPopup, setStartInfoPopup] = useState<
    null | 'POET_LORE' | 'SQUAD_PREVIEW' | 'TOURNEY_LIST' | 'TIPS'
  >(null);
  const [userClubId, setUserClubId] = useState<string>('c02'); // Default Royal Thăng Long
  const [seasonNumber, setSeasonNumber] = useState<number>(1);
  const [clubCredits, setClubCredits] = useState<number>(
    getConfig('startingClubCredits') as number,
  );
  const [trophiesWon, setTrophiesWon] = useState<string[]>([]);

  const userClub = useMemo(() => findClubById(userClubId), [userClubId]);

  // Squad & Expanded 2026 Tactical Setup
  const [userSquad, setUserSquad] = useState<SquadPlayer[]>(() =>
    sanitizeSquad(generateClubSquad(ALL_CLUBS[0]), ALL_CLUBS[0]),
  );
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState<number | null>(
    null,
  );
  const [formation, setFormation] = useState<FormationName>('4-3-3');
  const [tacticalPhilosophy, setTacticalPhilosophy] =
    useState<TacticalPhilosophyId>('POSITIONAL_PLAY');
  const [mentality, setMentality] = useState<MentalityType>('ATTACKING');
  const [passingStyle, setPassingStyle] = useState<PassingStyleType>('SHORT');
  const [pressingLine, setPressingLine] =
    useState<PressingLineType>('HIGH_LINE_TRAP');
  const [buildUpWidth, setBuildUpWidth] =
    useState<BuildUpWidthType>('WIDE_OVERLOADS');
  const [fullBackRole, setFullBackRole] =
    useState<FullBackRoleType>('INVERTED_MIDFIELD');

  // Home/Away Kit Selection & Match Ball Selection
  const [userKitChoice, setUserKitChoice] = useState<'HOME' | 'AWAY'>('HOME');
  const [opponentKitChoice, setOpponentKitChoice] = useState<
    'AUTO' | 'HOME' | 'AWAY'
  >('AUTO');
  const [selectedBallMode, setSelectedBallMode] = useState<
    'AUTO' | MatchBallType
  >('AUTO');

  const [transferTargets, setTransferTargets] = useState<SquadPlayer[]>(() =>
    generateTransferMarketTargets(1, 1),
  );

  const [screenMode, setScreenMode] = useState<ActiveScreenMode>('HUB');
  const screenModeRef = useRef<ActiveScreenMode>(screenMode);
  screenModeRef.current = screenMode;

  const isLivePitchAudioMode =
    gameState.status === 'PLAYING' &&
    (screenMode === 'LIVE_MATCH' || screenMode === 'PENALTY_SHOOTOUT');
  const presetBoostFactor =
    masteringPreset === 'FESTIVAL_HYPE'
      ? 1.08
      : masteringPreset === 'STADIUM_PUNCH'
        ? 1.03
        : 0.96;
  // Proportional BGM volume & ducking: respects user 0%–100% slider (so 15% External Music Mode never jumps back up to 55%!)
  const bgmDuckFactor = commentarySnap.isSpeaking
    ? 0.16
    : isLivePitchAudioMode
      ? 0.42
      : presetBoostFactor;
  const effectiveMusicVolume =
    isMusicMuted || bgmVolume <= 0.001
      ? 0
      : Number(Math.min(1, bgmVolume * bgmDuckFactor).toFixed(3));
  // NEVER modify or strip query parameters from activeBgmTrack.assetUrl (preserves signed GCS/CDN URLs!)
  const exactBgmAssetUrl = isOriginalProceduralTheme
    ? ''
    : activeBgmTrack.assetUrl;

  // Immediate Zero-Click Dual-Deck Crossfade Loop Engine Sync (Never resets currentTime across mode/match transitions!)
  useEffect(() => {
    if (!exactBgmAssetUrl || isOriginalProceduralTheme) {
      setNativeBgmPlaying(false);
    }
    const effectivelyMuted = isMusicMuted || bgmVolume <= 0.001;
    const shouldPlay = Boolean(
      assetsReady &&
      exactBgmAssetUrl &&
      isJukeboxSynthPlaying &&
      !effectivelyMuted &&
      !isOriginalProceduralTheme,
    );
    gameAudio.syncBGM({
      url: exactBgmAssetUrl,
      bpm: activeBgmTrack.bpm || 128,
      shouldPlay,
      volume: effectiveMusicVolume,
      muted: effectivelyMuted,
      duckFactor: bgmDuckFactor,
      autoCycle: autoPlaylistCycle,
      enhancerEnabled: stadiumEnhancerEnabled,
      masteringPreset,
      onTrackCycleEnd: () => {
        const curIdx = FAN_MUSIC_LIBRARY.findIndex(
          (t) => t.id === activeBgmTrack.id,
        );
        const nextTrack =
          FAN_MUSIC_LIBRARY[(curIdx + 1) % FAN_MUSIC_LIBRARY.length];
        if (nextTrack) {
          handleSelectBgmTrack(nextTrack);
        }
      },
    });
  }, [
    assetsReady,
    isBootSplashActive,
    exactBgmAssetUrl,
    activeBgmTrack.bpm,
    isJukeboxSynthPlaying,
    isMusicMuted,
    bgmVolume,
    bgmDuckFactor,
    effectiveMusicVolume,
    isOriginalProceduralTheme,
    autoPlaylistCycle,
    stadiumEnhancerEnabled,
    masteringPreset,
    activeBgmTrack.id,
    handleSelectBgmTrack,
  ]);

  const [hubTab, setHubTab] = useState<HubTab>('BENTO_HOME');
  const [playMode, setPlayMode] = useState<PlayModeType>('COMPETITIVE');
  const playModeRef = useRef<PlayModeType>(playMode);
  playModeRef.current = playMode;

  const [showReadinessModal, setShowReadinessModal] = useState<boolean>(false);
  const usedManualTacticsRef = useRef<boolean>(true);
  const lockedBattleModifiersRef = useRef<PreMatchBattleModifiers | undefined>(
    undefined,
  );
  const liveInputTrackerRef = useRef<{
    wasInstantSim: boolean;
    frames1x2x: number;
    frames4x: number;
    wonPreMatchHardCounter: boolean;
    usedManualTactics: boolean;
    shoutsCount: number;
    midMatchAdaptations: number;
    heroMomentsScored: number;
  }>({
    wasInstantSim: false,
    frames1x2x: 1,
    frames4x: 0,
    wonPreMatchHardCounter: false,
    usedManualTactics: true,
    shoutsCount: 0,
    midMatchAdaptations: 0,
    heroMomentsScored: 0,
  });
  const [lastScoreBreakdown, setLastScoreBreakdown] =
    useState<CompetitiveMatchScoreBreakdown | null>(null);
  const [lastMatchStats, setLastMatchStats] =
    useState<MatchTelemetryStats | null>(null);
  const pendingSimTelemetryRef = useRef<MatchTelemetryStats | null>(null);
  const matchTelemetryRef = useRef<{
    homeShotsOnTarget: number;
    awayShotsOnTarget: number;
    homeBigChances: number;
    awayBigChances: number;
    homePassesAttempted: number;
    homePassesCompleted: number;
    awayPassesAttempted: number;
    awayPassesCompleted: number;
    homeTackles: number;
    awayTackles: number;
    homeGkSaves: number;
    awayGkSaves: number;
    homeCorners: number;
    awayCorners: number;
    homeFoulsOffsides: number;
    awayFoulsOffsides: number;
    homeDistanceUnits: number;
    awayDistanceUnits: number;
    pendingPassTeam: 'HOME' | 'AWAY' | null;
    lastHomeAssisterName: string;
    lastHomeAssisterIsLegend: boolean;
    goalTimeline: MatchGoalEvent[];
  }>({
    homeShotsOnTarget: 0,
    awayShotsOnTarget: 0,
    homeBigChances: 0,
    awayBigChances: 0,
    homePassesAttempted: 1,
    homePassesCompleted: 1,
    awayPassesAttempted: 1,
    awayPassesCompleted: 1,
    homeTackles: 0,
    awayTackles: 0,
    homeGkSaves: 0,
    awayGkSaves: 0,
    homeCorners: 0,
    awayCorners: 0,
    homeFoulsOffsides: 0,
    awayFoulsOffsides: 0,
    homeDistanceUnits: 0,
    awayDistanceUnits: 0,
    pendingPassTeam: null,
    lastHomeAssisterName: '',
    lastHomeAssisterIsLegend: false,
    goalTimeline: [],
  });

  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [isTouchGuideMode, setIsTouchGuideMode] = useState<boolean>(false);
  const [showAdvisorModal, setShowAdvisorModal] = useState<boolean>(false);
  const [matchSpeed, setMatchSpeed] = useState<1 | 2 | 4>(1);
  const matchSpeedRef = useRef<1 | 2 | 4>(1);
  matchSpeedRef.current = matchSpeed;

  // Authentic Multi-Stage Real-World Tournament Run State (All 24 Competitions)
  const [tournamentRun, setTournamentRun] = useState<TournamentRunState>(() =>
    createTournamentRun('ASE', findClubById('c02'), 1),
  );
  const tournamentRunRef = useRef<TournamentRunState>(tournamentRun);
  tournamentRunRef.current = tournamentRun;

  const liveFixtureInfo = useMemo(
    () => getCurrentUserFixtureInfo(tournamentRun),
    [tournamentRun],
  );
  const liveStageBadge = liveFixtureInfo.stageShortBadge;

  // League Table & Schedule mirror synced from active TournamentRunState
  const [leagueTable, setLeagueTable] = useState<LeagueRow[]>([]);
  const [cupMatches, setCupMatches] = useState<CupMatchNode[]>([]);
  const [aliveCupClubIds, setAliveCupClubIds] = useState<string[]>([]);
  const [currentCupRoundName, setCurrentCupRoundName] =
    useState<string>('Group Stage');

  // Active Match UI states (Default to ALL_CLUBS[0] so it never matches default userClubId 'c02' / ALL_CLUBS[1])
  const [opponentClub, setOpponentClub] = useState<ClubData>(ALL_CLUBS[0]);
  const [isCupFixture, setIsCupFixture] = useState<boolean>(false);
  const [homeScore, setHomeScore] = useState<number>(0);
  const [awayScore, setAwayScore] = useState<number>(0);
  const [matchMinute, setMatchMinute] = useState<number>(0);
  const [homePossession, setHomePossession] = useState<number>(50);
  const [homeShots, setHomeShots] = useState<number>(0);
  const [awayShots, setAwayShots] = useState<number>(0);
  const [homeXg, setHomeXg] = useState<number>(0);
  const [awayXg, setAwayXg] = useState<number>(0);
  const [subsUsed, setSubsUsed] = useState<number>(0);
  const [shoutCooldown, setShoutCooldown] = useState<number>(0);
  const [activeShoutText, setActiveShoutText] = useState<string>('');
  const [commentaryTicker, setCommentaryTicker] = useState<string>(
    'Welcome to Football: Fantastic FCs! Set your 2026 tactics, select your match ball, and kick off.',
  );
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Resolve Active Match Ball Spec (AUTO picks themed ball for Cup or Final)
  const activeMatchBallSpec = useMemo<MatchBallSpec>(() => {
    if (selectedBallMode !== 'AUTO') {
      return (
        MATCH_BALL_CATALOG.find((b) => b.id === selectedBallMode) ||
        MATCH_BALL_CATALOG[0]
      );
    }
    if (tournamentRun.phase === 'FINAL') {
      return (
        MATCH_BALL_CATALOG.find((b) => b.id === 'GOLDEN_FINALE') ||
        MATCH_BALL_CATALOG[0]
      );
    }
    if (isCupFixture) {
      return (
        MATCH_BALL_CATALOG.find((b) => b.id === 'CHAMPIONS_STARBALL') ||
        MATCH_BALL_CATALOG[0]
      );
    }
    return MATCH_BALL_CATALOG[0]; // 2026 Dynasty Pro Elite
  }, [selectedBallMode, isCupFixture, tournamentRun.phase]);

  const activeMatchBallRef = useRef<MatchBallSpec>(activeMatchBallSpec);
  activeMatchBallRef.current = activeMatchBallSpec;

  // Resolve Active Home & Away Kits with Clash Detection + Manual Override
  const resolvedKits = useMemo(() => {
    const homeKit = getClubActiveKit(userClub, userKitChoice);
    let awayVariant: 'HOME' | 'AWAY' = 'HOME';
    if (opponentKitChoice === 'AUTO') {
      awayVariant = isKitClash(homeKit.primary, opponentClub.primaryColor)
        ? 'AWAY'
        : 'HOME';
    } else {
      awayVariant = opponentKitChoice;
    }
    const awayKit = getClubActiveKit(opponentClub, awayVariant);
    return { homeKit, awayKit, awayVariant };
  }, [userClub, opponentClub, userKitChoice, opponentKitChoice]);

  const resolvedKitsRef = useRef(resolvedKits);
  resolvedKitsRef.current = resolvedKits;

  // Re-partition 50 vs. 50 Disjoint Goal Celebrations whenever Home or Opponent team changes
  useEffect(() => {
    setJukeboxPartition(generateJukebox50v50Partition());
  }, [userClub.id, opponentClub.id]);

  // Compute Balanced 5-Pillar Synergy Breakdown for User Club & Opponent Club
  const homeSynergy = useMemo(
    () =>
      calculateTeamSynergyBreakdown({
        club: userClub,
        squad: userSquad,
        coachArchetype: coachArchetypeOverride || userClub.coach.archetype,
        coachMasteryLevel,
        equippedStadiumId,
        facilities: clubFacilities,
        activeDrillId: activeNextMatchDrillId,
        formation,
        philosophy: tacticalPhilosophy,
        mentality,
        kitVariant: userKitChoice,
        opponentClub,
        stakeholderOvrBonus: commercialPayoutSummary.holdersOvrBonus,
        mascotState,
      }),
    [
      userClub,
      userSquad,
      coachArchetypeOverride,
      coachMasteryLevel,
      equippedStadiumId,
      clubFacilities,
      activeNextMatchDrillId,
      formation,
      tacticalPhilosophy,
      mentality,
      userKitChoice,
      opponentClub,
      commercialPayoutSummary.holdersOvrBonus,
      mascotState,
    ],
  );
  const homeSynergyRef = useRef(homeSynergy);
  homeSynergyRef.current = homeSynergy;

  const awaySynergy = useMemo(
    () =>
      calculateTeamSynergyBreakdown({
        club: opponentClub,
        coachArchetype: opponentClub.coach.archetype,
        coachMasteryLevel:
          opponentClub.worldRank <= 12
            ? 4
            : opponentClub.worldRank <= 35
              ? 2
              : 1,
        equippedStadiumId:
          opponentClub.worldRank <= 10
            ? 'STAD_CYBER_SUPERDOME'
            : opponentClub.worldRank <= 30
              ? 'STAD_ULTRAS_COLOSSEUM'
              : 'STAD_HOMETOWN_HERITAGE',
        facilities: DEFAULT_CLUB_FACILITIES,
        activeDrillId: null,
        formation: opponentClub.preferredFormation,
        philosophy: opponentClub.preferredPhilosophy,
        mentality: 'BALANCED',
        kitVariant: resolvedKits.awayVariant,
        opponentClub: userClub,
      }),
    [opponentClub, resolvedKits.awayVariant, userClub],
  );
  const awaySynergyRef = useRef(awaySynergy);
  awaySynergyRef.current = awaySynergy;

  // Apply a 2026 Tactical Philosophy preset (also breaks any active AI Scout Counter-Lock!)
  const handleSelectPhilosophy = useCallback(
    (philId: TacticalPhilosophyId, isFromAssistant = false) => {
      const spec =
        TACTICAL_PHILOSOPHIES.find((p) => p.id === philId) ||
        TACTICAL_PHILOSOPHIES[0];
      usedManualTacticsRef.current = !isFromAssistant;
      if (screenModeRef.current === 'LIVE_MATCH') {
        liveInputTrackerRef.current.midMatchAdaptations += 1;
      }
      setTacticalPhilosophy(spec.id);
      setFormation(spec.recommendedFormation);
      setMentality(spec.defaultMentality);
      setPassingStyle(spec.defaultPassing);
      setPressingLine(spec.defaultPressing);
      setBuildUpWidth(spec.defaultWidth);
      setFullBackRole(spec.defaultFullBack);
      if (isCounterLockedByAiRef.current) {
        setIsCounterLockedByAi(false);
        isCounterLockedByAiRef.current = false;
        highPossessionStreakSecRef.current = 0;
        setRivalTacticAlert(
          `✅ TACTICAL ADAPTATION! Switched to ${spec.shortName} (${spec.recommendedFormation}) — broke Rival Counter-Lock!`,
        );
      }
      recordAchievementProgress('ACH_TACTICAL_CHAMELEON', 1);
      gameAudio.playConfirmSelect();
    },
    [recordAchievementProgress],
  );

  // Penalty Shootout UI state mirror
  const [penaltyUi, setPenaltyUi] = useState<{
    round: number;
    turn: 'PLAYER_KICK' | 'AI_KICK';
    phase: string;
    playerScore: number;
    aiScore: number;
    resultText: string;
    playerHistory: Array<'GOAL' | 'MISS'>;
    aiHistory: Array<'GOAL' | 'MISS'>;
  }>({
    round: 1,
    turn: 'PLAYER_KICK',
    phase: 'AIMING',
    playerScore: 0,
    aiScore: 0,
    resultText: isMobile
      ? 'Tap Aim / ◀ ▶ & Tap ACT to Lock Power!'
      : 'Aim with Arrows / Touch and lock Power!',
    playerHistory: [],
    aiHistory: [],
  });

  // --- REFS FOR 60 FPS MATCH SIMULATION ENGINE ---
  const pitchPlayersRef = useRef<PitchPlayerEntity[]>([]);
  const ballRef = useRef<BallEntity>({
    x: PITCH_BOUNDS.centerX,
    y: PITCH_BOUNDS.centerY,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    spin: 0,
    ownerId: null,
    lastTouchTeam: 'HOME',
    lastTouchPlayerName: 'L. Vance',
    lastPassFromX: PITCH_BOUNDS.centerX,
    lastPassFromY: PITCH_BOUNDS.centerY,
    targetX: PITCH_BOUNDS.centerX,
    targetY: PITCH_BOUNDS.centerY,
    isShot: false,
  });
  const particlesRef = useRef<PitchParticle[]>([]);
  const coachesRef = useRef<{
    home: TouchlineCoachEntity;
    away: TouchlineCoachEntity;
  }>({
    home: {
      x: PITCH_BOUNDS.centerX - 140,
      y: PITCH_BOUNDS.bottom + 2,
      minX: PITCH_BOUNDS.centerX - 220,
      maxX: PITCH_BOUNDS.centerX - 65,
      dir: 1,
      animState: 'PACING',
      stateTimer: 0,
      animTime: 0,
      shoutBubble: '',
    },
    away: {
      x: PITCH_BOUNDS.centerX + 140,
      y: PITCH_BOUNDS.bottom + 2,
      minX: PITCH_BOUNDS.centerX + 65,
      maxX: PITCH_BOUNDS.centerX + 220,
      dir: -1,
      animState: 'PACING',
      stateTimer: 0,
      animTime: 1.7,
      shoutBubble: '',
    },
  });

  const cameraRef = useRef<{ x: number; y: number; zoom: number; shake: number }>(
    {
      x: PITCH_BOUNDS.centerX,
      y: PITCH_BOUNDS.centerY,
      zoom: 1,
      shake: 0,
    },
  );
  const netRippleRef = useRef<{ left: number; right: number }>({
    left: 0,
    right: 0,
  });
  const goalBannerTimerRef = useRef<{
    timer: number;
    text: string;
    color: string;
    countryCode?: string;
  }>({
    timer: 0,
    text: '',
    color: '#10b981',
    countryCode: 'VIE',
  });
  const matchClockRef = useRef<{
    elapsedRealSeconds: number;
    homePossFrames: number;
    awayPossFrames: number;
    homeGoals: number;
    awayGoals: number;
    homeShots: number;
    awayShots: number;
    homeXg: number;
    awayXg: number;
    shoutCooldown: number;
    activeShout: ShoutType | null;
    activeShoutTimer: number;
    halftimeTriggered: boolean;
    kickoffPauseTimer: number;
    shotGlobalCooldown: number;
    crowdExcitement: number;
    activeChantText: string;
    chantSide: 'HOME' | 'AWAY';
    rivalShiftStage: number;
    awayLiveFormation: FormationName;
    awayLiveMentality: MentalityType;
    awayLivePhilosophy?: TacticalPhilosophyId;
  }>({
    elapsedRealSeconds: 0,
    homePossFrames: 1,
    awayPossFrames: 1,
    homeGoals: 0,
    awayGoals: 0,
    homeShots: 0,
    awayShots: 0,
    homeXg: 0,
    awayXg: 0,
    shoutCooldown: 0,
    activeShout: null,
    activeShoutTimer: 0,
    halftimeTriggered: false,
    kickoffPauseTimer: 1.5,
    shotGlobalCooldown: 0,
    crowdExcitement: 0.25,
    activeChantText: 'OLÉ! OLÉ! OLÉ!',
    chantSide: 'HOME',
    rivalShiftStage: 0,
    awayLiveFormation: '4-3-3',
    awayLiveMentality: 'BALANCED',
  });

  // Live Tactical Counter-System & Anti-Meta Matchup Evaluation
  const activeAwayFormationForCounter =
    screenMode === 'LIVE_MATCH' && matchClockRef.current?.awayLiveFormation
      ? matchClockRef.current.awayLiveFormation
      : opponentClub.preferredFormation;
  const activeAwayPhilosophyForCounter =
    screenMode === 'LIVE_MATCH' && matchClockRef.current?.awayLivePhilosophy
      ? matchClockRef.current.awayLivePhilosophy
      : opponentClub.preferredPhilosophy;

  const tacticalCounterEval = useMemo(
    () =>
      evaluateTacticalCounterMatchup({
        homePhilosophy: tacticalPhilosophy,
        homeFormation: formation,
        awayPhilosophy: activeAwayPhilosophyForCounter,
        awayFormation: activeAwayFormationForCounter,
        consecutiveSameTacticCount,
        isCounterLockedByAi,
      }),
    [
      tacticalPhilosophy,
      formation,
      activeAwayPhilosophyForCounter,
      activeAwayFormationForCounter,
      consecutiveSameTacticCount,
      isCounterLockedByAi,
    ],
  );
  const tacticalCounterEvalRef = useRef(tacticalCounterEval);
  tacticalCounterEvalRef.current = tacticalCounterEval;

  const activeMatchdayHeatBuff = useMemo(
    () =>
      activeHeatTalkBuff &&
        activeHeatTalkBuff.matchday === gameState.level &&
        activeHeatTalkBuff.opponentClubId === opponentClub.id
        ? activeHeatTalkBuff
        : null,
    [activeHeatTalkBuff, gameState.level, opponentClub.id],
  );

  // Unified Pre-Match Tactical & Bonus Calculation Engine across all 15 Modes!
  const preMatchBattleReport = useMemo(
    () =>
      computePreMatchBattleReport({
        homeClub: userClub,
        awayClub: opponentClub,
        homeSquad: userSquad,
        formation,
        philosophy: tacticalPhilosophy,
        mentality,
        sliders: {
          lineHeight: hcLineHeight,
          pressTrigger: hcPressTrigger,
          passDirectness: hcPassDirectness,
          tempo: hcTempo,
          creativeFreedom: hcCreativeFreedom,
          offsideTrap: hcOffsideTrap,
          timeWasting: hcTimeWasting,
        },
        homeSynergy,
        awaySynergy,
        tacticalCounter: tacticalCounterEval,
        activeDrillId: activeNextMatchDrillId,
        equippedStadiumId,
        facilities: clubFacilities,
        mascotState,
        customLegend,
        stakeholders: stakeholderRelations,
        playMode,
        heatTalkBuff: activeMatchdayHeatBuff,
      }),
    [
      userClub,
      opponentClub,
      userSquad,
      formation,
      tacticalPhilosophy,
      mentality,
      hcLineHeight,
      hcPressTrigger,
      hcPassDirectness,
      hcTempo,
      hcCreativeFreedom,
      hcOffsideTrap,
      hcTimeWasting,
      homeSynergy,
      awaySynergy,
      tacticalCounterEval,
      activeNextMatchDrillId,
      equippedStadiumId,
      clubFacilities,
      mascotState,
      customLegend,
      stakeholderRelations,
      playMode,
      activeMatchdayHeatBuff,
    ],
  );
  const preMatchBattleReportRef = useRef(preMatchBattleReport);
  preMatchBattleReportRef.current = preMatchBattleReport;

  const handleApplyAssistantAutoTacticAdvice = useCallback(() => {
    const rec = computeAssistantAutoTacticAdvice({
      homeClub: userClubRef.current,
      awayClub: opponentClubRef.current,
      awayFormation: activeAwayFormationForCounter,
      awayPhilosophy: activeAwayPhilosophyForCounter,
    });
    handleSelectPhilosophy(rec.philosophy, true);
    setFormation(rec.formation);
    setMentality(rec.mentality);
    setPassingStyle(rec.passingStyle);
    setPressingLine(rec.pressingLine);
    setBuildUpWidth(rec.buildUpWidth);
    setFullBackRole(rec.fullBackRole);
    setHcLineHeight(rec.sliders.lineHeight);
    setHcPressTrigger(rec.sliders.pressTrigger);
    setHcPassDirectness(rec.sliders.passDirectness);
    setHcTempo(rec.sliders.tempo);
    setHcCreativeFreedom(rec.sliders.creativeFreedom);
    setHcOffsideTrap(rec.sliders.offsideTrap);
    setHcTimeWasting(rec.sliders.timeWasting);
    setStatusMessage(`🧠 ${rec.reasonSummary}`);
  }, [
    activeAwayFormationForCounter,
    activeAwayPhilosophyForCounter,
    handleSelectPhilosophy,
  ]);

  const penaltyRef = useRef<PenaltyState>({
    round: 1,
    turn: 'PLAYER_KICK',
    phase: 'AIMING',
    aimX: 0,
    aimY: 0.4,
    power: 50,
    powerDir: 1,
    ballX: PITCH_BOUNDS.right - 165,
    ballY: PITCH_BOUNDS.centerY,
    ballSpin: 0,
    keeperX: PITCH_BOUNDS.right - 6,
    keeperY: PITCH_BOUNDS.centerY,
    keeperTargetX: PITCH_BOUNDS.right - 6,
    keeperTargetY: PITCH_BOUNDS.centerY,
    flightTimer: 0,
    resultText: 'Aim corner and press Shoot!',
    playerHistory: [],
    aiHistory: [],
    playerScore: 0,
    aiScore: 0,
    isComplete: false,
    winner: null,
  });

  const formationRef = useRef<FormationName>(formation);
  formationRef.current = formation;
  const tacticalPhilosophyRef =
    useRef<TacticalPhilosophyId>(tacticalPhilosophy);
  tacticalPhilosophyRef.current = tacticalPhilosophy;
  const mentalityRef = useRef<MentalityType>(mentality);
  mentalityRef.current = mentality;
  const passingStyleRef = useRef<PassingStyleType>(passingStyle);
  passingStyleRef.current = passingStyle;
  const pressingLineRef = useRef<PressingLineType>(pressingLine);
  pressingLineRef.current = pressingLine;
  const buildUpWidthRef = useRef<BuildUpWidthType>(buildUpWidth);
  buildUpWidthRef.current = buildUpWidth;
  const fullBackRoleRef = useRef<FullBackRoleType>(fullBackRole);
  fullBackRoleRef.current = fullBackRole;

  const userClubRef = useRef<ClubData>(userClub);
  userClubRef.current = userClub;
  const opponentClubRef = useRef<ClubData>(opponentClub);
  opponentClubRef.current = opponentClub;
  const userSquadRef = useRef<SquadPlayer[]>(userSquad);
  userSquadRef.current = userSquad;
  const isCupFixtureRef = useRef<boolean>(isCupFixture);
  isCupFixtureRef.current = isCupFixture;
  const langCodeRef = useRef<LanguageCode>(langCode);
  langCodeRef.current = langCode;
  const currentCupRoundNameRef = useRef<string>(currentCupRoundName);
  currentCupRoundNameRef.current = currentCupRoundName;

  // Build real-time Lore-Aware Match Banter Context for Leo & Max Dual Commentary
  const buildBanterContext = useCallback(
    (overrides?: Partial<MatchBanterContext>): MatchBanterContext => {
      const mc = matchClockRef.current;
      const totalFrames = Math.max(1, mc.homePossFrames + mc.awayPossFrames);
      const calcPoss = Math.round((mc.homePossFrames / totalFrames) * 100);
      const curMin = Math.min(
        90,
        Math.floor(
          (mc.elapsedRealSeconds /
            Math.max(45, customMatchDurationRef.current)) *
          90,
        ),
      );
      return {
        homeClub: userClubRef.current,
        awayClub: opponentClubRef.current,
        homeScore: mc.homeGoals,
        awayScore: mc.awayGoals,
        minute: curMin,
        homePossession: calcPoss,
        homeShots: mc.homeShots,
        awayShots: mc.awayShots,
        homeXg: mc.homeXg,
        awayXg: mc.awayXg,
        homeFormation: formationRef.current,
        awayFormation:
          mc.awayLiveFormation || opponentClubRef.current.preferredFormation,
        homePhilosophy: tacticalPhilosophyRef.current,
        awayPhilosophy: opponentClubRef.current.preferredPhilosophy,
        activeCelebrationId: activeCelebrationRef.current,
        isCupFixture: isCupFixtureRef.current,
        cupRoundName: currentCupRoundNameRef.current,
        langCode: langCodeRef.current,
        mascotName: getClubMascotSpec(mascotStateRef.current.activeMascotId)
          .shortName,
        ...overrides,
      };
    },
    [],
  );

  // Interactive "Test Banter" handler cycling through Kickoff Lore, Goal Song, Poem Recital & Tactical Meme Roast
  const handleTriggerTestBanter = useCallback(() => {
    if (!dualCommentary.getSnapshot().ttsEnabled) {
      dualCommentary.setTtsEnabled(true);
    }
    const mode = testBanterCycleRef.current % 4;
    testBanterCycleRef.current += 1;
    const starStriker =
      userSquadRef.current[9]?.fullName ||
      userSquadRef.current[0]?.fullName ||
      'Lucas Vance';
    const ctx = buildBanterContext({
      actorName: starStriker,
    });
    if (mode === 0) {
      dualCommentary.speakKickoff(ctx);
    } else if (mode === 1) {
      gameAudio.playCrowdGoalRoarAndCelebration();
      dualCommentary.speakGoal(ctx, 'HOME');
    } else if (mode === 2) {
      dualCommentary.speakSpontaneousPoem(ctx, 'HOME');
    } else {
      dualCommentary.speakLiveSituationBanter(ctx);
    }
  }, [buildBanterContext]);

  const wasConfirmPressedRef = useRef(false);

  useEffect(() => {
    const canHandleBackKey = gameState.status !== 'START';
    (window as CustomWindow).canHandleBackKey = canHandleBackKey;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'PLAYGROUND_CAN_HANDLE_BACK_KEY',
          value: canHandleBackKey,
        },
        '*',
      );
    }
  }, [gameState.status]);

  // "🙋 Call for Pass! [Space / C]" — Makes Created Legend raise arm with golden PASS! ring & triggers immediate teammate pass!
  const triggerCallForPass = useCallback(() => {
    if (
      screenModeRef.current !== 'LIVE_MATCH' ||
      isHalftimeModalOpenRef.current ||
      isGoalReplayModalOpenRef.current ||
      activeHeroMomentRef.current.active
    ) {
      return;
    }
    const players = pitchPlayersRef.current;
    const legendEnt = players.find(
      (pl) => pl.team === 'HOME' && isLegendSquadPlayer(pl.squadPlayer),
    );
    if (!legendEnt) {
      gameAudio.playCrispClick();
      return;
    }

    callForPassTimerRef.current = 2.8;
    setIsCallingForPassUi(true);
    legendEnt.boostTimer = Math.max(legendEnt.boostTimer, 4.5);

    const ball = ballRef.current;
    const ownerEnt = ball.ownerId
      ? players.find((pl) => pl.id === ball.ownerId)
      : undefined;

    if (ownerEnt && ownerEnt.team === 'HOME' && ownerEnt.id !== legendEnt.id) {
      const leadOffset = legendEnt.squadPlayer.position === 'FWD' ? 36 : 22;
      const targetX = clamp(
        legendEnt.x + leadOffset,
        PITCH_BOUNDS.left + 36,
        PITCH_BOUNDS.right - 36,
      );
      const targetY = clamp(
        legendEnt.y + legendEnt.vy * 0.16,
        PITCH_BOUNDS.top + 24,
        PITCH_BOUNDS.bottom - 24,
      );
      const pdx = targetX - ball.x;
      const pdy = targetY - ball.y;
      const pdist = Math.max(1, Math.hypot(pdx, pdy));
      const spd = clamp(pdist * 2.25, 420, 650);

      ball.ownerId = null;
      ball.isShot = false;
      ball.lastTouchTeam = 'HOME';
      ball.lastPassFromX = ownerEnt.x;
      ball.lastPassFromY = ownerEnt.y;
      ball.targetX = targetX;
      ball.targetY = targetY;
      ball.vx = (pdx / pdist) * spd;
      ball.vy = (pdy / pdist) * spd;
      ball.vz = pdist > 290 ? 55 : 14;
      ownerEnt.actionCooldown = 0.45;

      const tel = matchTelemetryRef.current;
      tel.homePassesAttempted += 1;
      tel.pendingPassTeam = 'HOME';
      tel.lastHomeAssisterName =
        ownerEnt.squadPlayer.shortName || ownerEnt.squadPlayer.fullName;
      tel.lastHomeAssisterIsLegend = false;

      gameAudio.playBallKickPass();
      setCommentaryTicker(
        `🙋 CALL FOR PASS! ${ownerEnt.squadPlayer.shortName} spots ★ ${legendEnt.squadPlayer.fullName}'s raised arm and fires a laser pass to their feet!`,
      );
    } else {
      gameAudio.playConfirmSelect();
      setCommentaryTicker(
        `🙋 ★ ${legendEnt.squadPlayer.fullName} calls for the ball! Teammates are scanning to feed ★ YOU immediately!`,
      );
    }
  }, []);

  const snapshotOffsideForPass = useCallback(
    (
      passTeam: 'HOME' | 'AWAY',
      passerX: number,
      targetEnt: (typeof pitchPlayersRef.current)[number],
    ) => {
      const defenders = pitchPlayersRef.current
        .filter((d) => d.team !== passTeam)
        .sort((a, b) => (passTeam === 'HOME' ? b.x - a.x : a.x - b.x));
      const secondLastDefX =
        defenders[1]?.x ??
        defenders[0]?.x ??
        (passTeam === 'HOME' ? PITCH_BOUNDS.right - 80 : PITCH_BOUNDS.left + 80);
      const inOppHalf =
        passTeam === 'HOME'
          ? targetEnt.x > PITCH_BOUNDS.centerX
          : targetEnt.x < PITCH_BOUNDS.centerX;
      if (!inOppHalf) {
        offsideTrackerRef.current.pendingTeam = null;
        return;
      }
      const marginPx =
        passTeam === 'HOME'
          ? targetEnt.x - Math.max(secondLastDefX, passerX)
          : Math.min(secondLastDefX, passerX) - targetEnt.x;
      offsideTrackerRef.current = {
        pendingTeam: marginPx > 4 ? passTeam : null,
        secondLastDefX,
        ballXAtPass: passerX,
        targetPlayerId: targetEnt.id,
        isBorderline: marginPx > 4 && marginPx <= 22,
      };
    },
    [],
  );

  // "⚡ Through Ball [T]" — Threads a weighted lead pass behind the opponent backline
  const triggerThroughBall = useCallback(() => {
    if (
      screenModeRef.current !== 'LIVE_MATCH' ||
      isHalftimeModalOpenRef.current ||
      isGoalReplayModalOpenRef.current ||
      activeHeroMomentRef.current.active ||
      activeSetPieceRef.current ||
      activeVarReviewRef.current ||
      activeMatchSituationRef.current
    ) {
      return;
    }
    const players = pitchPlayersRef.current;
    const ball = ballRef.current;
    const owner = players.find((pl) => pl.id === ball.ownerId && pl.team === 'HOME');
    if (!owner) {
      gameAudio.playCrispClick();
      setCommentaryTicker('⚡ Through Ball queued — wait until your team has possession!');
      return;
    }
    const runners = players.filter(
      (pl) =>
        pl.team === 'HOME' &&
        pl.id !== owner.id &&
        pl.slotIndex > 0 &&
        pl.x >= owner.x - 30,
    );
    const runner = runners.sort((a, b) => b.x - a.x)[0];
    if (!runner) return;

    const leadX = clamp(
      runner.x + 85 + Math.max(0, runner.vx * 0.35),
      PITCH_BOUNDS.left + 60,
      PITCH_BOUNDS.right - 45,
    );
    const leadY = clamp(
      runner.y + runner.vy * 0.25,
      PITCH_BOUNDS.top + 30,
      PITCH_BOUNDS.bottom - 30,
    );
    snapshotOffsideForPass('HOME', owner.x, runner);

    const pdx = leadX - ball.x;
    const pdy = leadY - ball.y;
    const pdist = Math.max(1, Math.hypot(pdx, pdy));
    const spd = clamp(pdist * 2.25, 420, 660);
    ball.ownerId = null;
    ball.isShot = false;
    ball.lastTouchTeam = 'HOME';
    ball.lastPassFromX = owner.x;
    ball.lastPassFromY = owner.y;
    ball.targetX = leadX;
    ball.targetY = leadY;
    ball.vx = (pdx / pdist) * spd;
    ball.vy = (pdy / pdist) * spd;
    ball.vz = 26;
    owner.actionCooldown = 0.45;
    runner.boostTimer = Math.max(runner.boostTimer, 2.5);

    matchTelemetryRef.current.homePassesAttempted += 1;
    matchTelemetryRef.current.pendingPassTeam = 'HOME';
    matchTelemetryRef.current.lastHomeAssisterName =
      owner.squadPlayer.shortName || owner.squadPlayer.fullName;
    gameAudio.playBallKickPass();
    setCommentaryTicker(
      `⚡ THROUGH BALL! ${owner.squadPlayer.shortName} threads a razor-sharp lead pass behind the backline for ${runner.squadPlayer.shortName}!`,
    );
  }, [snapshotOffsideForPass]);

  // "🎯 Wing Cross [X]" — Whips a high curved aerial cross toward the penalty spot / far post
  const triggerWingCross = useCallback(() => {
    if (
      screenModeRef.current !== 'LIVE_MATCH' ||
      isHalftimeModalOpenRef.current ||
      isGoalReplayModalOpenRef.current ||
      activeHeroMomentRef.current.active ||
      activeSetPieceRef.current ||
      activeVarReviewRef.current ||
      activeMatchSituationRef.current
    ) {
      return;
    }
    const players = pitchPlayersRef.current;
    const ball = ballRef.current;
    const owner = players.find((pl) => pl.id === ball.ownerId && pl.team === 'HOME');
    if (!owner) {
      gameAudio.playCrispClick();
      setCommentaryTicker('🎯 Wing Cross queued — wait until your team has possession!');
      return;
    }
    const boxTargets = players.filter(
      (pl) => pl.team === 'HOME' && pl.id !== owner.id && pl.slotIndex > 0,
    );
    const striker =
      boxTargets.sort((a, b) => b.x - a.x)[0] || boxTargets[0];
    const targetX = PITCH_BOUNDS.right - 95;
    const targetY =
      PITCH_BOUNDS.centerY + (owner.y < PITCH_BOUNDS.centerY ? 28 : -28);
    if (striker) {
      snapshotOffsideForPass('HOME', owner.x, striker);
      striker.boostTimer = Math.max(striker.boostTimer, 2.2);
    }

    const pdx = targetX - ball.x;
    const pdy = targetY - ball.y;
    const pdist = Math.max(1, Math.hypot(pdx, pdy));
    const spd = clamp(pdist * 2.1, 380, 610);
    ball.ownerId = null;
    ball.isShot = false;
    ball.lastTouchTeam = 'HOME';
    ball.lastPassFromX = owner.x;
    ball.lastPassFromY = owner.y;
    ball.targetX = targetX;
    ball.targetY = targetY;
    ball.vx = (pdx / pdist) * spd;
    ball.vy = (pdy / pdist) * spd;
    ball.vz = 155; // High curved aerial cross arc!
    owner.actionCooldown = 0.48;

    matchTelemetryRef.current.homePassesAttempted += 1;
    matchTelemetryRef.current.pendingPassTeam = 'HOME';
    matchTelemetryRef.current.lastHomeAssisterName =
      owner.squadPlayer.shortName || owner.squadPlayer.fullName;
    gameAudio.playBallKickPass();
    setCommentaryTicker(
      `🎯 WHIPPED CROSS! ${owner.squadPlayer.shortName} curls a lofted delivery into the 6-yard mixer!`,
    );
  }, [snapshotOffsideForPass]);

  // Keyboard shortcuts for Touchline Shouts (Q/W/E), Call for Pass (Space / C), Speed (1/2/3), and Escape Menu
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      const activeTag = (document.activeElement as HTMLElement | null)?.tagName;
      if (
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT' ||
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT'
      ) {
        return;
      }
      if (e.key === 'Escape' || e.code === 'Escape') {
        if (isHowToPlayOpenRef.current) {
          setIsHowToPlayOpen(false);
          e.preventDefault();
          return;
        }
        if (gameStateRef.current.status === 'START') {
          initGame();
          e.preventDefault();
          return;
        }
        if (gameStateRef.current.status === 'PLAYING') {
          setIsGameMenuOpen((prev) => !prev);
          e.preventDefault();
          return;
        }
      }

      if (
        gameStateRef.current.status !== 'PLAYING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }

      if (screenModeRef.current === 'LIVE_MATCH') {
        const activeEl = document.activeElement;
        const isTypingOrButton =
          activeEl instanceof HTMLInputElement ||
          activeEl instanceof HTMLTextAreaElement ||
          activeEl instanceof HTMLSelectElement;
        if (!isTypingOrButton) {
          if (e.key.toLowerCase() === 'c') {
            e.preventDefault();
            triggerCallForPass();
            return;
          }
          if (
            (e.code === 'Space' || e.key === ' ') &&
            !(activeEl instanceof HTMLButtonElement)
          ) {
            e.preventDefault();
            triggerCallForPass();
            return;
          }
        }
        if (e.key === '1') {
          setMatchSpeed(1);
          gameAudio.playCrispClick();
        } else if (e.key === '2') {
          setMatchSpeed(2);
          gameAudio.playCrispClick();
        } else if (e.key === '3') {
          setMatchSpeed(4);
          gameAudio.playCrispClick();
        } else if (e.key.toLowerCase() === 'q') {
          triggerTouchlineShout('ENCOURAGE');
        } else if (e.key.toLowerCase() === 'w') {
          triggerTouchlineShout('DEMAND_MORE');
        } else if (e.key.toLowerCase() === 'e') {
          triggerTouchlineShout('TIGHTEN_UP');
        } else if (e.key.toLowerCase() === 't') {
          triggerThroughBall();
        } else if (e.key.toLowerCase() === 'x') {
          triggerWingCross();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerCallForPass, triggerThroughBall, triggerWingCross]);

  const inputRef = useInput(canvasRef, true, {
    width: canvasWidth,
    height: canvasHeight,
  });

  // Sync App UI & Next Opponent directly from the Authentic Multi-Stage Tournament Run State
  const syncStateFromTournamentRun = useCallback(
    (run: TournamentRunState, club: ClubData): ClubData => {
      tournamentRunRef.current = run;
      setTournamentRun(run);
      const info = getCurrentUserFixtureInfo(run);
      isCupFixtureRef.current = info.isKnockout;
      setIsCupFixture(info.isKnockout);
      const roundLabel = getStageDisplayLabel(
        run.phase,
        getTournamentSpec(run.tournamentId),
        run.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT' &&
        run.phase === 'ROUND_OF_32',
      );
      currentCupRoundNameRef.current = roundLabel;
      setCurrentCupRoundName(roundLabel);

      const uGrp =
        run.groups.find((g) => g.id === run.userGroupId) || run.groups[0];
      if (uGrp) {
        setLeagueTable(
          uGrp.rows.map((r) => ({
            clubId: r.clubId,
            played: r.played,
            won: r.won,
            drawn: r.drawn,
            lost: r.lost,
            gf: r.gf,
            ga: r.ga,
            pts: r.pts,
          })),
        );
      } else {
        setLeagueTable([]);
      }

      let nextOpp = opponentClubRef.current;
      if (info.opponentClubId && info.opponentClubId !== 'TBD') {
        nextOpp = findClubById(info.opponentClubId);
        opponentClubRef.current = nextOpp;
        setOpponentClub(nextOpp);
      } else if (!nextOpp || nextOpp.id === club.id) {
        const fallback =
          getTournamentClubs(run.tournamentId, club).find(
            (c) => c.id !== club.id,
          ) || ALL_CLUBS[0];
        nextOpp = fallback;
        opponentClubRef.current = fallback;
        setOpponentClub(fallback);
      }
      return nextOpp;
    },
    [],
  );

  // Initialize Authentic Multi-Stage Tournament Standings, Groups & Knockout Shells for chosen club & tournament
  const initializeSeasonCompetitions = useCallback(
    (
      club: ClubData,
      seasonNum: number,
      overrideTournamentId?: WorldTournamentId,
    ): { run: TournamentRunState; nextOpp: ClubData } => {
      const tourneyId = normalizeTournamentId(
        overrideTournamentId ||
        activeTournamentIdRef.current ||
        club.tournamentId ||
        'GWC',
      );
      const freshRun = createTournamentRun(tourneyId, club, seasonNum);
      const nextOpp = syncStateFromTournamentRun(freshRun, club);
      const tourneyPool = getTournamentClubs(tourneyId, club);
      setAliveCupClubIds(tourneyPool.map((c) => c.id));
      setCupMatches([]);
      setTransferTargets(
        generateTransferMarketTargets(
          club.tier,
          seasonNum,
          clubFacilitiesRef.current.youthLabLevel,
        ),
      );
      return { run: freshRun, nextOpp };
    },
    [syncStateFromTournamentRun],
  );

  // Sync next scheduled opponent from the active Multi-Stage Tournament Run
  const prepareMatchdayFixture = useCallback(
    (
      levelNum: number,
      club: ClubData,
      currentAliveCupIds: string[],
      overrideTournamentId?: WorldTournamentId,
    ): ClubData => {
      void levelNum;
      void currentAliveCupIds;
      const tourneyId = normalizeTournamentId(
        overrideTournamentId ||
        activeTournamentIdRef.current ||
        club.tournamentId ||
        'GWC',
      );
      const curRun = tournamentRunRef.current;
      if (
        curRun &&
        normalizeTournamentId(curRun.tournamentId) === tourneyId &&
        curRun.userClubId === club.id &&
        curRun.phase !== 'TOURNAMENT_COMPLETE' &&
        curRun.userStatus === 'ACTIVE'
      ) {
        return syncStateFromTournamentRun(curRun, club);
      }
      const freshRun = createTournamentRun(tourneyId, club, seasonNumber);
      return syncStateFromTournamentRun(freshRun, club);
    },
    [seasonNumber, syncStateFromTournamentRun],
  );

  const subsUsedRef = useRef<number>(0);
  subsUsedRef.current = subsUsed;

  // Seed 22 players on the 2D pitch with full name sanitization
  const spawn22PitchPlayers = useCallback(
    (
      homeClub: ClubData,
      awayClub: ClubData,
      homeSquad: SquadPlayer[],
      homeFormation: FormationName,
      kickoffSide: 'HOME' | 'AWAY' = 'HOME',
    ) => {
      const cleanHomeSquad = sanitizeSquad(homeSquad, homeClub);
      const awaySquad = sanitizeSquad(generateClubSquad(awayClub), awayClub);
      const homeSlots = FORMATIONS[homeFormation] || FORMATIONS['4-3-3'];
      const awaySlots =
        FORMATIONS[
        matchClockRef.current?.awayLiveFormation || awayClub.preferredFormation
        ] || FORMATIONS['4-3-3'];

      const entities: PitchPlayerEntity[] = [];

      // 11 Home Players (Attacking Left -> Right)
      for (let i = 0; i < 11; i++) {
        const sp = sanitizePlayer(
          cleanHomeSquad[i] || cleanHomeSquad[0],
          `${homeClub.id}_h`,
          i,
        );
        const slot = homeSlots[i] || homeSlots[0];
        const ax = PITCH_BOUNDS.left + slot.x * PITCH_BOUNDS.width;
        const ay = PITCH_BOUNDS.top + slot.y * PITCH_BOUNDS.height;
        entities.push({
          id: `HOME_${i}`,
          squadPlayer: sp,
          team: 'HOME',
          slotIndex: i,
          x: ax,
          y: ay,
          vx: 0,
          vy: 0,
          anchorX: ax,
          anchorY: ay,
          stamina: sp.stamina,
          hasYellowCard: false,
          actionCooldown: 0,
          boostTimer: 0,
        });
      }

      // 11 Away Players (Attacking Right -> Left, mirrored X)
      for (let i = 0; i < 11; i++) {
        const sp = sanitizePlayer(
          awaySquad[i] || awaySquad[0],
          `${awayClub.id}_a`,
          i,
        );
        const slot = awaySlots[i] || awaySlots[0];
        const ax = PITCH_BOUNDS.right - slot.x * PITCH_BOUNDS.width;
        const ay = PITCH_BOUNDS.top + (1 - slot.y) * PITCH_BOUNDS.height;
        entities.push({
          id: `AWAY_${i}`,
          squadPlayer: sp,
          team: 'AWAY',
          slotIndex: i,
          x: ax,
          y: ay,
          vx: 0,
          vy: 0,
          anchorX: ax,
          anchorY: ay,
          stamina: 100,
          hasYellowCard: false,
          actionCooldown: 0,
          boostTimer: 0,
        });
      }

      pitchPlayersRef.current = entities;

      const kickerEntity =
        kickoffSide === 'HOME'
          ? entities[9] || entities[0]
          : entities[20] || entities[11];
      if (kickerEntity) {
        kickerEntity.x =
          PITCH_BOUNDS.centerX + (kickoffSide === 'HOME' ? -8 : 8);
        kickerEntity.y = PITCH_BOUNDS.centerY;
      }

      const strikerName =
        kickerEntity?.squadPlayer?.shortName ||
        kickerEntity?.squadPlayer?.name ||
        'L. Vance';

      // Place ball at center spot with kickoff striker ready
      ballRef.current = {
        x: PITCH_BOUNDS.centerX,
        y: PITCH_BOUNDS.centerY,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        spin: 0,
        ownerId: kickoffSide === 'HOME' ? 'HOME_9' : 'AWAY_9',
        lastTouchTeam: kickoffSide,
        lastTouchPlayerName: strikerName,
        lastPassFromX: PITCH_BOUNDS.centerX,
        lastPassFromY: PITCH_BOUNDS.centerY,
        targetX:
          PITCH_BOUNDS.centerX + (kickoffSide === 'HOME' ? -90 : 90),
        targetY: PITCH_BOUNDS.centerY,
        isShot: false,
      };
    },
    [],
  );

  // Switch Active World Tournament anytime (Preserves saved squads, credits, dynasty score & achievements!)
  const handleSelectTournament = useCallback(
    (tourneyId: WorldTournamentId, keepCurrentClub = false) => {
      // Cache current club's customized squad before switching
      if (userClubRef.current && userSquadRef.current?.length >= 11) {
        squadsByClubRef.current[userClubRef.current.id] = sanitizeSquad(
          userSquadRef.current,
          userClubRef.current,
        );
      }
      setActiveTournamentId(tourneyId);
      activeTournamentIdRef.current = tourneyId;
      const tourneyClubs = getTournamentClubs(tourneyId);
      const targetClub =
        keepCurrentClub && tourneyClubs.some((c) => c.id === userClubRef.current.id)
          ? userClubRef.current
          : tourneyClubs[0] || userClubRef.current;

      setUserClubId(targetClub.id);
      const defMascot = resolveDefaultMascotForClub(targetClub);
      setMascotState((prev) => ({
        ...prev,
        activeMascotId: defMascot,
        unlockedMascotIds: prev.unlockedMascotIds.includes(defMascot)
          ? prev.unlockedMascotIds
          : [...prev.unlockedMascotIds, defMascot],
      }));
      const savedCel =
        clubCelebrationsRef.current[targetClub.id] ||
        targetClub.lore.defaultCelebration;
      setActiveCelebrationId(savedCel);
      setActiveAmbienceId(targetClub.lore.ambienceProfile);
      const restoredOrFreshSquad = sanitizeSquad(
        squadsByClubRef.current[targetClub.id] || generateClubSquad(targetClub),
        targetClub,
      );
      if (customLegendRef.current.isEnabled) {
        const legPlayer = buildLegendSquadPlayer(
          customLegendRef.current,
          targetClub.id,
        );
        const slot =
          legPlayer.position === 'GK'
            ? 0
            : legPlayer.position === 'DEF'
              ? 2
              : legPlayer.position === 'MID'
                ? 7
                : 9;
        restoredOrFreshSquad[slot] = legPlayer;
      }
      squadsByClubRef.current[targetClub.id] = restoredOrFreshSquad;
      setUserSquad(restoredOrFreshSquad);
      handleSelectPhilosophy(targetClub.preferredPhilosophy);
      const { nextOpp } = initializeSeasonCompetitions(
        targetClub,
        seasonNumber,
        tourneyId,
      );
      spawn22PitchPlayers(
        targetClub,
        nextOpp,
        restoredOrFreshSquad,
        targetClub.preferredFormation,
      );
      setGameState((prev) => ({
        ...prev,
        level: 1,
      }));
      gameAudio.playConfirmSelect();
    },
    [
      handleSelectPhilosophy,
      initializeSeasonCompetitions,
      prepareMatchdayFixture,
      seasonNumber,
      spawn22PitchPlayers,
    ],
  );

  // Select a club on the Start Screen or World Nations Modal (Preserves saved squads, credits & achievements!)
  const handleSelectClub = useCallback(
    (club: ClubData, explicitTourneyId?: WorldTournamentId) => {
      if (userClubRef.current && userSquadRef.current?.length >= 11) {
        squadsByClubRef.current[userClubRef.current.id] = sanitizeSquad(
          userSquadRef.current,
          userClubRef.current,
        );
      }
      const nextTourneyId =
        explicitTourneyId ||
        (WORLD_TOURNAMENTS_CATALOG.some((t) => t.id === startScreenFilterMode)
          ? (startScreenFilterMode as WorldTournamentId)
          : club.tournamentId || activeTournamentIdRef.current);
      setActiveTournamentId(nextTourneyId);
      activeTournamentIdRef.current = nextTourneyId;
      setUserClubId(club.id);
      const defMascot = resolveDefaultMascotForClub(club);
      setMascotState((prev) => ({
        ...prev,
        activeMascotId: defMascot,
        unlockedMascotIds: prev.unlockedMascotIds.includes(defMascot)
          ? prev.unlockedMascotIds
          : [...prev.unlockedMascotIds, defMascot],
      }));
      const savedCel =
        clubCelebrationsRef.current[club.id] || club.lore.defaultCelebration;
      setActiveCelebrationId(savedCel);
      setActiveAmbienceId(club.lore.ambienceProfile);
      const restoredOrFreshSquad = sanitizeSquad(
        squadsByClubRef.current[club.id] || generateClubSquad(club),
        club,
      );
      if (customLegendRef.current.isEnabled) {
        const legPlayer = buildLegendSquadPlayer(
          customLegendRef.current,
          club.id,
        );
        const slot =
          legPlayer.position === 'GK'
            ? 0
            : legPlayer.position === 'DEF'
              ? 2
              : legPlayer.position === 'MID'
                ? 7
                : 9;
        restoredOrFreshSquad[slot] = legPlayer;
      }
      squadsByClubRef.current[club.id] = restoredOrFreshSquad;
      setUserSquad(restoredOrFreshSquad);
      handleSelectPhilosophy(club.preferredPhilosophy);
      const { nextOpp } = initializeSeasonCompetitions(
        club,
        seasonNumber,
        nextTourneyId,
      );
      spawn22PitchPlayers(
        club,
        nextOpp,
        restoredOrFreshSquad,
        club.preferredFormation,
      );
      setGameState((prev) => ({
        ...prev,
        level: 1,
      }));
      gameAudio.playConfirmSelect();
    },
    [
      handleSelectPhilosophy,
      initializeSeasonCompetitions,
      prepareMatchdayFixture,
      seasonNumber,
      spawn22PitchPlayers,
      startScreenFilterMode,
    ],
  );

  // Starts or resumes a run WITHOUT wiping saved career credits, squads, or achievements!
  const startRun = useCallback(
    (level: number, score: number, forceFullReset = false) => {
      const clampedLevel = Math.min(Math.max(1, level), TOTAL_LEVELS);
      levelStartScoreRef.current = score;
      prevLevelRef.current = clampedLevel;
      runWonRef.current = false;
      setIsGameMenuOpen(false);
      setIsHowToPlayOpen(false);

      setGameState((prev) => ({
        ...prev,
        status: 'PLAYING',
        level: clampedLevel,
        score,
      }));

      if (forceFullReset) {
        const freshSquad = sanitizeSquad(
          generateClubSquad(userClubRef.current),
          userClubRef.current,
        );
        squadsByClubRef.current[userClubRef.current.id] = freshSquad;
        setUserSquad(freshSquad);
        setClubCredits(getConfig('startingClubCredits') as number);
        setSeasonNumber(1);
        initializeSeasonCompetitions(userClubRef.current, 1);
        const allIds = ALL_CLUBS.map((c) => c.id);
        prepareMatchdayFixture(1, userClubRef.current, allIds);
        spawn22PitchPlayers(
          userClubRef.current,
          opponentClubRef.current,
          freshSquad,
          formationRef.current,
        );
      } else {
        const cleanExisting = sanitizeSquad(
          userSquadRef.current,
          userClubRef.current,
        );
        squadsByClubRef.current[userClubRef.current.id] = cleanExisting;
        setUserSquad(cleanExisting);
        spawn22PitchPlayers(
          userClubRef.current,
          opponentClubRef.current,
          cleanExisting,
          formationRef.current,
        );
      }

      setIsHubMinimized(false);
      setScreenMode('HUB');

      if (sdk) {
        sdk.startGame();
      }
    },
    [
      sdk,
      initializeSeasonCompetitions,
      prepareMatchdayFixture,
      spawn22PitchPlayers,
    ],
  );

  const initGame = useCallback(() => {
    // Always preserve player's current matchday level & dynasty score unless runWonRef was triggered
    if (!runWonRef.current) {
      startRun(
        Math.max(1, gameStateRef.current.level),
        Math.max(0, gameStateRef.current.score),
        false,
      );
    } else {
      // Starting a new season after winning the campaign keeps credits, squad & trophies!
      setSeasonNumber((s) => s + 1);
      initializeSeasonCompetitions(userClubRef.current, seasonNumber + 1);
      prepareMatchdayFixture(
        1,
        userClubRef.current,
        ALL_CLUBS.map((c) => c.id),
      );
      startRun(1, gameStateRef.current.score, false);
    }
  }, [
    startRun,
    initializeSeasonCompetitions,
    prepareMatchdayFixture,
    seasonNumber,
  ]);

  const resetGame = useCallback(() => {
    setSeasonNumber((s) => s + 1);
    initializeSeasonCompetitions(userClubRef.current, seasonNumber + 1);
    prepareMatchdayFixture(
      1,
      userClubRef.current,
      ALL_CLUBS.map((c) => c.id),
    );
    startRun(1, gameStateRef.current.score, false);
  }, [
    startRun,
    initializeSeasonCompetitions,
    prepareMatchdayFixture,
    seasonNumber,
  ]);

  const handleStartNewTournamentCampaign = useCallback(() => {
    const nextSeason = seasonNumber + 1;
    setSeasonNumber(nextSeason);
    const { nextOpp } = initializeSeasonCompetitions(
      userClubRef.current,
      nextSeason,
      activeTournamentIdRef.current,
    );
    spawn22PitchPlayers(
      userClubRef.current,
      nextOpp,
      userSquadRef.current,
      formationRef.current,
    );
    setGameState((prev) => ({
      ...prev,
      level: 1,
    }));
    setStatusMessage(
      `🔄 Launched New ${getTournamentSpec(activeTournamentIdRef.current).name} Campaign!`,
    );
  }, [initializeSeasonCompetitions, seasonNumber, spawn22PitchPlayers]);

  const handleSimulateTournamentRemainder = useCallback(() => {
    const simulated = simulateRemainderOfTournament(tournamentRunRef.current);
    syncStateFromTournamentRun(simulated, userClubRef.current);
    if (simulated.championClubId) {
      const champ = findClubById(simulated.championClubId);
      setWonTournamentCounts((prev) => ({
        ...prev,
        [simulated.tournamentId]: {
          count: prev[simulated.tournamentId]?.count || 0,
          lastWinnerClub: champ.name,
        },
      }));
      setStatusMessage(
        `👑 Simulated Remainder: ${champ.name} crowned ${getTournamentSpec(simulated.tournamentId).shortName} Champion!`,
      );
    }
  }, [syncStateFromTournamentRun]);

  // --- 50-PROFILE MULTI-USER DEVICE SAVE SYSTEM (Isolated Slots #01..#50 + Seamless Migration) ---
  const buildProfileSlotSummaryFromPayload = useCallback(
    (
      slotId: number,
      payload: Partial<SavedCareerState>,
      overrideProfileName?: string,
    ): ProfileSlotSummary => {
      const club = findClubById(payload.playerClubId || 'c02');
      const squad =
        Array.isArray(payload.userSquad) && payload.userSquad.length >= 11
          ? payload.userSquad
          : generateClubSquad(club);
      const leg: CustomLegendProfile = {
        ...DEFAULT_CUSTOM_LEGEND,
        ...(payload.customLegend || {}),
      };
      const syn = calculateTeamSynergyBreakdown({
        club,
        squad,
        coachArchetype: payload.coachArchetypeOverride || club.coach.archetype,
        coachMasteryLevel: payload.coachMasteryLevel || 1,
        equippedStadiumId:
          payload.equippedStadiumId || 'STAD_HOMETOWN_HERITAGE',
        facilities: payload.clubFacilities || DEFAULT_CLUB_FACILITIES,
        activeDrillId: payload.activeNextMatchDrillId || null,
        formation: payload.formation || club.preferredFormation,
        philosophy: payload.tacticalPhilosophy || club.preferredPhilosophy,
        mentality: payload.mentality || 'ATTACKING',
        mascotState: payload.mascotState,
      });
      const defaultName =
        slotId === 1 ? DEFAULT_PROFILE_NAME : `Profile #${slotId}`;
      const cleanProfileName =
        sliceGraphemes(
          resolveDefaultProfileNameForSlot(
            slotId,
            overrideProfileName || payload.profileName || defaultName,
          ),
          24,
        ) || defaultName;
      const tourneyId = normalizeTournamentId(
        payload.activeTournamentId || club.tournamentId || 'ASE',
      );
      const tourneySpec = getTournamentSpec(tourneyId);
      const tRun = payload.tournamentRun;
      const stagePart = tRun
        ? getStageDisplayLabel(
          tRun.phase,
          tourneySpec,
          tRun.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT' &&
          tRun.phase === 'ROUND_OF_32',
        )
        : 'Opening Stage';

      let wins = payload.achievementProgress?.ACH_WIN_100 || 0;
      let draws = 0;
      let losses = 0;
      if (tRun?.groups?.length) {
        for (const grp of tRun.groups) {
          const row = grp.rows?.find((r) => r.clubId === club.id);
          if (row) {
            wins = Math.max(wins, row.won || 0);
            draws += row.drawn || 0;
            losses += row.lost || 0;
          }
        }
      }

      const mSpec = getClubMascotSpec(
        payload.mascotState?.activeMascotId ||
        resolveDefaultMascotForClub(club),
      );
      const eqStad = getBuyableStadiumSpec(
        payload.equippedStadiumId || 'STAD_HOMETOWN_HERITAGE',
      );
      const distinctCups = payload.wonTournamentCounts
        ? Object.values(payload.wonTournamentCounts).filter(
          (v) => (v?.count || 0) > 0,
        ).length
        : 0;
      const hasCustomName =
        Boolean(payload.hasConfirmedInGameName) ||
        Boolean(
          overrideProfileName &&
          !isLegacyDefaultProfileName(overrideProfileName) &&
          overrideProfileName.trim() !== DEFAULT_PROFILE_NAME,
        ) ||
        (cleanProfileName !== DEFAULT_PROFILE_NAME &&
          !isLegacyDefaultProfileName(cleanProfileName) &&
          !cleanProfileName.startsWith('Profile #'));

      return {
        slotId,
        profileName: cleanProfileName,
        hasConfirmedInGameName: hasCustomName,
        clubId: club.id,
        clubName: club.name,
        countryCode: club.countryCode,
        activeTournamentId: tourneyId,
        tournamentName: tourneySpec.shortName,
        tournamentStageLabel: `${tourneySpec.shortName} • ${stagePart}`,
        effectiveOvr: syn.effectiveMatchOvr,
        credits: Math.max(0, Math.round(Number(payload.credits) || 0)),
        dynastyScore: Math.max(
          0,
          Math.round(Number(payload.dynastyScore) || 0),
        ),
        wins,
        draws,
        losses,
        trophiesCount: Array.isArray(payload.trophiesWon)
          ? payload.trophiesWon.length
          : 0,
        distinctCupsCount: Math.max(
          distinctCups,
          Array.isArray(payload.trophiesWon) ? payload.trophiesWon.length : 0,
        ),
        mascotIcon: mSpec.icon,
        mascotName: mSpec.shortName,
        mascotLevel: payload.mascotState?.level || 1,
        stadiumTier: eqStad.tier,
        stadiumName: eqStad.shortName,
        socialFollowers: payload.clubFollowers ?? 125000,
        legendFullName:
          `${leg.firstName || 'Google'} ${leg.lastName || 'Playground'}`.trim(),
        legendOvr: computeLegendOverall(leg),
        playMode: payload.playMode === 'CASUAL' ? 'CASUAL' : 'COMPETITIVE',
        savedAt: payload.savedAt || Date.now(),
      };
    },
    [],
  );

  // Cleanly hydrate 100% of career & preference state from a profile slot payload with zero cross-profile bleed
  const applySavedPayloadToState = useCallback(
    (parsed: Partial<SavedCareerState>, fallbackClubId = 'c02') => {
      const loadedClub = findClubById(parsed.playerClubId || fallbackClubId);
      const loadedTourney: WorldTournamentId = normalizeTournamentId(
        parsed.activeTournamentId || loadedClub.tournamentId || 'ASE',
      );
      const resolvedPlayMode: PlayModeType =
        parsed.playMode === 'CASUAL' ? 'CASUAL' : 'COMPETITIVE';
      setPlayMode(resolvedPlayMode);
      playModeRef.current = resolvedPlayMode;

      setUserClubId(loadedClub.id);
      userClubRef.current = loadedClub;
      setActiveTournamentId(loadedTourney);
      activeTournamentIdRef.current = loadedTourney;

      const loadedCredits =
        typeof parsed.credits === 'number' && Number.isFinite(parsed.credits)
          ? Math.max(0, Math.round(parsed.credits))
          : 0;
      setClubCredits(loadedCredits);

      const loadedSeason =
        typeof parsed.season === 'number' && Number.isFinite(parsed.season)
          ? Math.max(1, Math.round(parsed.season))
          : 1;
      setSeasonNumber(loadedSeason);

      const loadedLevel =
        typeof parsed.matchday === 'number' && Number.isFinite(parsed.matchday)
          ? clamp(Math.round(parsed.matchday), 1, TOTAL_LEVELS)
          : 1;
      const loadedScore =
        typeof parsed.dynastyScore === 'number' &&
          Number.isFinite(parsed.dynastyScore)
          ? Math.max(0, Math.round(parsed.dynastyScore))
          : 0;

      levelStartScoreRef.current = loadedScore;
      prevLevelRef.current = loadedLevel;
      runWonRef.current = false;
      setGameState((prev) => ({
        ...prev,
        level: loadedLevel,
        score: loadedScore,
      }));

      squadsByClubRef.current =
        parsed.squadsByClub && typeof parsed.squadsByClub === 'object'
          ? { ...parsed.squadsByClub }
          : {};
      clubCelebrationsRef.current =
        parsed.clubCelebrations && typeof parsed.clubCelebrations === 'object'
          ? { ...parsed.clubCelebrations }
          : {};

      let rawLoadedSquad = sanitizeSquad(
        parsed.userSquad ||
        squadsByClubRef.current[loadedClub.id] ||
        generateClubSquad(loadedClub),
        loadedClub,
      );
      const loadedAvgOvr = Math.round(
        rawLoadedSquad
          .slice(0, 11)
          .reduce((acc, p) => acc + (p.rating || 75), 0) / 11,
      );
      const hasMatchStats = rawLoadedSquad.some(
        (p) =>
          (p.goals || 0) > 0 || (p.assists || 0) > 0 || p.isYouthWonderkid,
      );
      if (
        !hasMatchStats &&
        Math.abs(loadedAvgOvr - loadedClub.baseOvr) >= 3
      ) {
        rawLoadedSquad = sanitizeSquad(
          generateClubSquad(loadedClub),
          loadedClub,
        );
      }
      squadsByClubRef.current[loadedClub.id] = rawLoadedSquad;
      userSquadRef.current = rawLoadedSquad;
      setUserSquad(rawLoadedSquad);

      const resolvedFormation: FormationName =
        parsed.formation && FORMATIONS[parsed.formation]
          ? parsed.formation
          : loadedClub.preferredFormation;
      setFormation(resolvedFormation);
      formationRef.current = resolvedFormation;

      const resolvedPhilosophy: TacticalPhilosophyId =
        parsed.tacticalPhilosophy || loadedClub.preferredPhilosophy;
      setTacticalPhilosophy(resolvedPhilosophy);
      tacticalPhilosophyRef.current = resolvedPhilosophy;

      setMentality(parsed.mentality || 'ATTACKING');
      setPassingStyle(parsed.passingStyle || 'SHORT');
      setPressingLine(parsed.pressingLine || 'HIGH_LINE_TRAP');
      setBuildUpWidth(parsed.buildUpWidth || 'WIDE_OVERLOADS');
      setFullBackRole(parsed.fullBackRole || 'INVERTED_MIDFIELD');

      const hs = parsed.hardcoreSliders;
      setShowHardcoreTactics(Boolean(hs?.showHardcoreTactics));
      setHcLineHeight(typeof hs?.lineHeight === 'number' ? hs.lineHeight : 65);
      setHcPressTrigger(
        typeof hs?.pressTrigger === 'number' ? hs.pressTrigger : 72,
      );
      setHcPassDirectness(
        typeof hs?.passDirectness === 'number' ? hs.passDirectness : 55,
      );
      setHcTempo(typeof hs?.tempo === 'number' ? hs.tempo : 70);
      setHcCreativeFreedom(
        typeof hs?.creativeFreedom === 'number' ? hs.creativeFreedom : 68,
      );
      setHcOffsideTrap(
        typeof hs?.offsideTrap === 'boolean' ? hs.offsideTrap : true,
      );
      setHcTimeWasting(
        typeof hs?.timeWasting === 'boolean' ? hs.timeWasting : false,
      );

      setCupMatches(Array.isArray(parsed.cupMatches) ? parsed.cupMatches : []);
      setAliveCupClubIds(
        Array.isArray(parsed.aliveCupClubIds) &&
          parsed.aliveCupClubIds.length > 0
          ? parsed.aliveCupClubIds
          : getTournamentClubs(loadedTourney, loadedClub).map((c) => c.id),
      );

      let loadedOpponent: ClubData = ALL_CLUBS[0];
      if (
        parsed.tournamentRun &&
        typeof parsed.tournamentRun === 'object' &&
        normalizeTournamentId(parsed.tournamentRun.tournamentId) ===
        loadedTourney &&
        parsed.tournamentRun.userClubId === loadedClub.id &&
        Array.isArray(parsed.tournamentRun.groups) &&
        Array.isArray(parsed.tournamentRun.knockoutRounds)
      ) {
        loadedOpponent = syncStateFromTournamentRun(
          parsed.tournamentRun,
          loadedClub,
        );
      } else {
        const migratedRun = createTournamentRun(
          loadedTourney,
          loadedClub,
          loadedSeason,
        );
        loadedOpponent = syncStateFromTournamentRun(migratedRun, loadedClub);
      }

      const loadedAch = Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [];
      unlockedAchRef.current = loadedAch;
      setUnlockedAchievementIds(loadedAch);
      setAchievementProgress(
        parsed.achievementProgress &&
          typeof parsed.achievementProgress === 'object'
          ? parsed.achievementProgress
          : {},
      );
      setUnlockedFlexIds(
        Array.isArray(parsed.unlockedFlexCards) &&
          parsed.unlockedFlexCards.length > 0
          ? parsed.unlockedFlexCards
          : ['FLEX_GOAT_BADGE'],
      );
      setTrophiesWon(
        Array.isArray(parsed.trophiesWon) ? parsed.trophiesWon : [],
      );
      setSelectedBallMode(parsed.selectedBallId || 'AUTO');
      setActiveMusicTrackId(parsed.selectedTrackId || DEFAULT_BGM_TRACK_ID);
      setPlayedTrackIds(
        Array.isArray(parsed.playedTrackIds) &&
          parsed.playedTrackIds.length > 0
          ? parsed.playedTrackIds
          : [DEFAULT_BGM_TRACK_ID],
      );
      setLangCode(normalizeLanguageCode(parsed.language));
      setActiveCelebrationId(
        parsed.activeCelebrationId || loadedClub.lore.defaultCelebration,
      );
      setActiveAmbienceId(
        parsed.activeAmbienceId || loadedClub.lore.ambienceProfile,
      );
      setIsAmbienceEnabled(
        typeof parsed.isAmbienceEnabled === 'boolean'
          ? parsed.isAmbienceEnabled
          : true,
      );
      setUserKitChoice(parsed.userKitChoice || 'HOME');
      setOpponentKitChoice(parsed.opponentKitChoice || 'AUTO');
      setCustomMatchDuration(
        typeof parsed.customMatchDuration === 'number' &&
          parsed.customMatchDuration >= 45
          ? parsed.customMatchDuration
          : 180,
      );

      if (
        Array.isArray(parsed.transferTargets) &&
        parsed.transferTargets.length >= 40
      ) {
        setTransferTargets(
          parsed.transferTargets.map((t, i) =>
            sanitizePlayer(t, 'mkt_saved', i),
          ),
        );
      } else {
        setTransferTargets(
          generateTransferMarketTargets(
            loadedClub.tier,
            loadedSeason,
            parsed.clubFacilities?.youthLabLevel || 1,
            0,
          ),
        );
      }

      setClubFacilities(
        parsed.clubFacilities && typeof parsed.clubFacilities === 'object'
          ? {
            stadiumLevel: clamp(
              Number(parsed.clubFacilities.stadiumLevel) || 1,
              1,
              5,
            ),
            youthLabLevel: clamp(
              Number(parsed.clubFacilities.youthLabLevel) || 1,
              1,
              5,
            ),
            sportsScienceLevel: clamp(
              Number(parsed.clubFacilities.sportsScienceLevel) || 1,
              1,
              5,
            ),
            analyticsSuiteLevel: clamp(
              Number(parsed.clubFacilities.analyticsSuiteLevel) || 1,
              1,
              5,
            ),
          }
          : DEFAULT_CLUB_FACILITIES,
      );

      setOwnedStadiumIds(
        Array.isArray(parsed.ownedStadiumIds) &&
          parsed.ownedStadiumIds.length > 0
          ? parsed.ownedStadiumIds
          : ['STAD_HOMETOWN_HERITAGE'],
      );
      setEquippedStadiumId(
        parsed.equippedStadiumId || 'STAD_HOMETOWN_HERITAGE',
      );
      setActiveNextMatchDrillId(
        parsed.activeNextMatchDrillId !== undefined
          ? parsed.activeNextMatchDrillId
          : null,
      );
      setCoachArchetypeOverride(parsed.coachArchetypeOverride);
      setCoachMasteryLevel(
        typeof parsed.coachMasteryLevel === 'number' &&
          parsed.coachMasteryLevel >= 1
          ? clamp(parsed.coachMasteryLevel, 1, 5)
          : 1,
      );
      setConsecutiveSameTacticCount(
        typeof parsed.consecutiveSameTacticCount === 'number' &&
          parsed.consecutiveSameTacticCount >= 0
          ? parsed.consecutiveSameTacticCount
          : 0,
      );
      lastTacticSignatureRef.current =
        typeof parsed.lastTacticSignature === 'string'
          ? parsed.lastTacticSignature
          : '';
      setIsCounterLockedByAi(false);
      isCounterLockedByAiRef.current = false;

      if (parsed.mascotState && typeof parsed.mascotState === 'object') {
        setMascotState(parsed.mascotState);
      } else {
        const defMascot = resolveDefaultMascotForClub(loadedClub);
        setMascotState({
          activeMascotId: defMascot,
          unlockedMascotIds: [defMascot],
          level: 1,
          energy: 85,
          bond: 60,
          isRoarBuffActive: true,
        });
      }

      if (parsed.customLegend && typeof parsed.customLegend === 'object') {
        const loadedFn = (parsed.customLegend.firstName || '').trim();
        const loadedLn = (parsed.customLegend.lastName || '').trim();
        const isLegacyDefaultName =
          (loadedFn === 'Alex' && loadedLn === 'Legend') ||
          (loadedFn === 'Luke' && loadedLn === 'Hoàng') ||
          !loadedFn;
        const isUntouchedOldStats =
          (parsed.customLegend.careerMatches || 0) === 0 &&
          parsed.customLegend.pace === 78 &&
          parsed.customLegend.shooting === 82;
        setCustomLegend({
          ...DEFAULT_CUSTOM_LEGEND,
          ...parsed.customLegend,
          ...(isUntouchedOldStats
            ? {
              pace: 65,
              shooting: 65,
              passing: 65,
              dribbling: 65,
              tackling: 65,
              staminaCapacity: 65,
            }
            : {}),
          positionMasteryXp: {
            FWD: parsed.customLegend.positionMasteryXp?.FWD ?? 25,
            MID: parsed.customLegend.positionMasteryXp?.MID ?? 0,
            DEF: parsed.customLegend.positionMasteryXp?.DEF ?? 0,
            GK: parsed.customLegend.positionMasteryXp?.GK ?? 0,
          },
          firstName: isLegacyDefaultName ? 'Google' : loadedFn,
          lastName: isLegacyDefaultName ? 'Playground' : loadedLn,
        });
      } else {
        setCustomLegend({
          ...DEFAULT_CUSTOM_LEGEND,
          nationalityCode: loadedClub.countryCode,
        });
      }

      setStakeholderRelations(
        parsed.stakeholderRelations &&
          typeof parsed.stakeholderRelations === 'object'
          ? {
            ...DEFAULT_STAKEHOLDER_RELATIONS,
            ...parsed.stakeholderRelations,
          }
          : DEFAULT_STAKEHOLDER_RELATIONS,
      );
      setOwnedOutfitIds(
        Array.isArray(parsed.ownedOutfitIds) &&
          parsed.ownedOutfitIds.length > 0
          ? Array.from(
            new Set([
              ...DEFAULT_OWNED_OUTFIT_IDS,
              ...(parsed.ownedOutfitIds as OutfitItemId[]),
            ]),
          )
          : DEFAULT_OWNED_OUTFIT_IDS,
      );
      setClubFollowers(
        typeof parsed.clubFollowers === 'number' &&
          Number.isFinite(parsed.clubFollowers) &&
          parsed.clubFollowers >= 0
          ? Math.round(parsed.clubFollowers)
          : 125000,
      );
      setRepliedFeedPostIds(
        parsed.repliedFeedPostIds &&
          typeof parsed.repliedFeedPostIds === 'object'
          ? parsed.repliedFeedPostIds
          : {},
      );
      setResolvedSocialScenarioIds(
        parsed.resolvedSocialScenarioIds &&
          typeof parsed.resolvedSocialScenarioIds === 'object'
          ? parsed.resolvedSocialScenarioIds
          : {},
      );
      setResolvedBoardroomIds(
        parsed.resolvedBoardroomIds &&
          typeof parsed.resolvedBoardroomIds === 'object'
          ? parsed.resolvedBoardroomIds
          : {},
      );
      setActiveBoardroomGoalClause(
        parsed.activeBoardroomGoalClause !== undefined
          ? parsed.activeBoardroomGoalClause
          : null,
      );
      setActiveHeatTalkBuff(
        parsed.activeHeatTalkBuff !== undefined
          ? parsed.activeHeatTalkBuff
          : null,
      );
      setClaimedAchievementIds(
        Array.isArray(parsed.claimedAchievementIds)
          ? parsed.claimedAchievementIds
          : [],
      );
      setClaimedLegacyIds(
        Array.isArray(parsed.claimedLegacyIds) ? parsed.claimedLegacyIds : [],
      );
      setWonTournamentCounts(
        parsed.wonTournamentCounts &&
          typeof parsed.wonTournamentCounts === 'object'
          ? parsed.wonTournamentCounts
          : {},
      );
      setTacticalFamiliesWon(
        Array.isArray(parsed.tacticalFamiliesWon)
          ? parsed.tacticalFamiliesWon
          : [],
      );
      setMaxUnbeatenStreak(
        typeof parsed.maxUnbeatenStreak === 'number' &&
          Number.isFinite(parsed.maxUnbeatenStreak)
          ? parsed.maxUnbeatenStreak
          : 0,
      );
      unbeatenStreakRef.current = 0;

      // Apply per-profile Audio & Gameplay preferences if stored in this profile
      if (typeof parsed.bgmVolume === 'number') {
        const bv = clamp(parsed.bgmVolume, 0, 1);
        setBgmVolume(bv);
        bgmVolumeRef.current = bv;
        gameAudio.setBgmVolume(bv);
      }
      if (typeof parsed.sfxVolume === 'number') {
        const sv = clamp(parsed.sfxVolume, 0, 1);
        setSfxVolume(sv);
        gameAudio.setSfxVolume(sv);
      }
      if (typeof parsed.voiceVolume === 'number') {
        const vv = clamp(parsed.voiceVolume, 0, 1);
        setVoiceVolume(vv);
        dualCommentary.setVoiceVolume(vv);
        gameAudio.setVoiceVolume(vv);
      }
      if (typeof parsed.isMusicMuted === 'boolean') {
        setIsMusicMuted(parsed.isMusicMuted);
      }
      if (typeof parsed.isSfxMuted === 'boolean') {
        setIsSfxMuted(parsed.isSfxMuted);
        gameAudio.setMuted(parsed.isSfxMuted);
      }
      if (typeof parsed.ttsEnabled === 'boolean') {
        dualCommentary.setTtsEnabled(parsed.ttsEnabled);
      }
      if (typeof parsed.stadiumEnhancerEnabled === 'boolean') {
        setStadiumEnhancerEnabled(parsed.stadiumEnhancerEnabled);
      }
      if (parsed.masteringPreset) {
        setMasteringPreset(parsed.masteringPreset);
      }
      if (typeof parsed.autoSubEnabled === 'boolean') {
        setAutoSubEnabled(parsed.autoSubEnabled);
      }
      if (typeof parsed.autoManageEnabled === 'boolean') {
        setAutoManageEnabled(parsed.autoManageEnabled);
      }
      if (typeof parsed.heroMomentsEnabled === 'boolean') {
        setHeroMomentsEnabled(parsed.heroMomentsEnabled);
      }
      if (typeof parsed.showVsCoachPanels === 'boolean') {
        setShowVsCoachPanels(parsed.showVsCoachPanels);
      }
      if (typeof parsed.showPitchHeatmap === 'boolean') {
        setShowPitchHeatmap(parsed.showPitchHeatmap);
      }

      setLastMatchBonusSummary(null);
      setLastGoalReplayData(null);
      spawn22PitchPlayers(
        loadedClub,
        loadedOpponent,
        rawLoadedSquad,
        resolvedFormation,
      );
    },
    [spawn22PitchPlayers, syncStateFromTournamentRun],
  );

  const saveCareerToLocalStorage = useCallback(
    (isManual = false, explicitSlotId?: number, explicitName?: string) => {
      if (!saveLoadedRef.current || isSwitchingProfileRef.current) return;
      try {
        const reg = profilesRegistryRef.current;
        const targetSlotId = clamp(
          explicitSlotId || reg.activeSlotId || 1,
          1,
          MAX_SAVE_PROFILES,
        );
        const existingSlotMeta = reg.slots[targetSlotId];
        const fallbackSlotName =
          targetSlotId === 1
            ? DEFAULT_PROFILE_NAME
            : `Profile #${targetSlotId}`;
        const resolvedProfileName =
          sliceGraphemes(
            resolveDefaultProfileNameForSlot(
              targetSlotId,
              explicitName || existingSlotMeta?.profileName || fallbackSlotName,
            ),
            24,
          ) || fallbackSlotName;

        const currentClub = userClubRef.current;
        const cleanCurrentSquad = sanitizeSquad(
          userSquadRef.current,
          currentClub,
        );
        squadsByClubRef.current[currentClub.id] = cleanCurrentSquad;
        clubCelebrationsRef.current[currentClub.id] = activeCelebrationId;

        // Compact squadsByClub so cycling through dozens of clubs never bloats localStorage past its 5MB quota
        const prunedSquadsByClub: Record<string, SquadPlayer[]> = {
          [currentClub.id]: cleanCurrentSquad,
        };
        let extraSavedClubs = 0;
        for (const [cid, sq] of Object.entries(squadsByClubRef.current)) {
          if (cid === currentClub.id || !Array.isArray(sq)) continue;
          if (extraSavedClubs >= 6) break;
          const hasCustomProgress = sq.some(
            (p) =>
              (p.goals || 0) > 0 ||
              (p.assists || 0) > 0 ||
              p.isYouthWonderkid ||
              p.isCustomLegend ||
              Boolean(p.equippedShirtId) ||
              Boolean(p.equippedBootsId) ||
              Boolean(p.equippedAccessoryId),
          );
          if (hasCustomProgress) {
            prunedSquadsByClub[cid] = sq;
            extraSavedClubs += 1;
          }
        }
        squadsByClubRef.current = prunedSquadsByClub;

        const isConfirmedName =
          Boolean(explicitName) ||
          Boolean(existingSlotMeta?.hasConfirmedInGameName) ||
          (resolvedProfileName !== DEFAULT_PROFILE_NAME &&
            !isLegacyDefaultProfileName(resolvedProfileName));

        const nowTs = Date.now();
        const payload: SavedCareerState = {
          version: 1,
          savedAt: nowTs,
          profileName: resolvedProfileName,
          hasConfirmedInGameName: isConfirmedName,
          playerClubId: currentClub.id,
          activeTournamentId,
          credits: clubCredits,
          dynastyScore: gameStateRef.current.score,
          season: seasonNumber,
          matchday: gameStateRef.current.level,
          userSquad: cleanCurrentSquad,
          squadsByClub: prunedSquadsByClub,
          formation,
          tacticalPhilosophy,
          mentality,
          passingStyle,
          pressingLine,
          buildUpWidth,
          fullBackRole,
          hardcoreSliders: {
            showHardcoreTactics,
            lineHeight: hcLineHeight,
            pressTrigger: hcPressTrigger,
            passDirectness: hcPassDirectness,
            tempo: hcTempo,
            creativeFreedom: hcCreativeFreedom,
            offsideTrap: hcOffsideTrap,
            timeWasting: hcTimeWasting,
          },
          leagueTable,
          cupMatches,
          aliveCupClubIds,
          currentCupRoundName,
          opponentClubId: opponentClub.id,
          isCupFixture,
          unlockedAchievements: unlockedAchievementIds,
          achievementProgress,
          unlockedFlexCards: unlockedFlexIds,
          trophiesWon,
          selectedBallId: selectedBallMode,
          selectedTrackId: activeMusicTrackId,
          playedTrackIds,
          language: langCode,
          activeCelebrationId,
          clubCelebrations: clubCelebrationsRef.current,
          activeAmbienceId,
          isAmbienceEnabled,
          userKitChoice,
          opponentKitChoice,
          customMatchDuration,
          transferTargets,
          clubFacilities,
          ownedStadiumIds,
          equippedStadiumId,
          activeNextMatchDrillId,
          coachArchetypeOverride,
          coachMasteryLevel,
          consecutiveSameTacticCount,
          lastTacticSignature: lastTacticSignatureRef.current,
          mascotState,
          customLegend,
          stakeholderRelations,
          ownedOutfitIds,
          playMode,
          clubFollowers,
          repliedFeedPostIds,
          resolvedSocialScenarioIds,
          resolvedBoardroomIds,
          activeBoardroomGoalClause,
          activeHeatTalkBuff,
          claimedAchievementIds,
          claimedLegacyIds,
          wonTournamentCounts,
          tacticalFamiliesWon,
          maxUnbeatenStreak,
          tournamentRun: tournamentRunRef.current,
          bgmVolume,
          sfxVolume,
          voiceVolume,
          isMusicMuted,
          isSfxMuted,
          ttsEnabled: commentarySnap.ttsEnabled,
          stadiumEnhancerEnabled,
          masteringPreset,
          autoSubEnabled,
          autoManageEnabled,
          heroMomentsEnabled,
          showVsCoachPanels,
          showPitchHeatmap,
        };

        // Update in-memory profile summary FIRST so UI always updates even if localStorage is full or restricted!
        const summary = buildProfileSlotSummaryFromPayload(
          targetSlotId,
          payload,
          resolvedProfileName,
        );
        if (isConfirmedName) {
          summary.hasConfirmedInGameName = true;
        }
        const prevMeta = reg.slots[targetSlotId];
        const nextReg: SaveProfilesRegistry = {
          version: 1,
          activeSlotId: targetSlotId,
          slots: {
            ...reg.slots,
            [targetSlotId]: summary,
          },
        };
        profilesRegistryRef.current = nextReg;
        const shouldRefreshRegistryUi =
          isManual ||
          Boolean(explicitName) ||
          reg.activeSlotId !== targetSlotId ||
          !prevMeta ||
          prevMeta.profileName !== summary.profileName ||
          prevMeta.hasConfirmedInGameName !== summary.hasConfirmedInGameName ||
          prevMeta.clubId !== summary.clubId ||
          prevMeta.effectiveOvr !== summary.effectiveOvr ||
          prevMeta.credits !== summary.credits ||
          prevMeta.dynastyScore !== summary.dynastyScore ||
          prevMeta.trophiesCount !== summary.trophiesCount ||
          prevMeta.legendOvr !== summary.legendOvr ||
          prevMeta.playMode !== summary.playMode;
        if (shouldRefreshRegistryUi) {
          setProfilesRegistry(nextReg);
        }

        try {
          window.localStorage.setItem(
            PROFILES_REGISTRY_KEY,
            JSON.stringify(nextReg),
          );
          if (isConfirmedName) {
            window.localStorage.setItem(MANAGER_NAME_CONFIRMED_KEY, 'true');
          }
        } catch (regErr) {
          console.warn('[SaveProfile] Registry storage warning:', regErr);
        }

        try {
          const serialized = JSON.stringify(payload);
          window.localStorage.setItem(
            getProfileSlotKey(targetSlotId),
            serialized,
          );
          window.localStorage.setItem(CANONICAL_SAVE_KEY, serialized);
        } catch (slotErr) {
          console.warn('[SaveProfile] Slot storage quota warning:', slotErr);
        }

        setHasSavedCareer(true);
        const nowStr = new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
        setLastSavedTimeLabel(
          isManual
            ? `Slot #${targetSlotId} Saved ${nowStr}`
            : `Slot #${targetSlotId} Auto-Saved ${nowStr}`,
        );
        setSavePulse(true);
        setTimeout(() => setSavePulse(false), 750);
      } catch {
        // Ignore quota / sandboxed storage errors
      }
    },
    [
      activeAmbienceId,
      activeCelebrationId,
      activeMusicTrackId,
      activeTournamentId,
      achievementProgress,
      aliveCupClubIds,
      autoManageEnabled,
      autoSubEnabled,
      bgmVolume,
      buildProfileSlotSummaryFromPayload,
      buildUpWidth,
      claimedAchievementIds,
      claimedLegacyIds,
      clubCredits,
      clubFacilities,
      clubFollowers,
      coachArchetypeOverride,
      coachMasteryLevel,
      commentarySnap.ttsEnabled,
      consecutiveSameTacticCount,
      cupMatches,
      currentCupRoundName,
      customLegend,
      customMatchDuration,
      equippedStadiumId,
      formation,
      fullBackRole,
      hcCreativeFreedom,
      hcLineHeight,
      hcOffsideTrap,
      hcPassDirectness,
      hcPressTrigger,
      hcTempo,
      hcTimeWasting,
      heroMomentsEnabled,
      isAmbienceEnabled,
      isCupFixture,
      isMusicMuted,
      isSfxMuted,
      langCode,
      leagueTable,
      mascotState,
      masteringPreset,
      maxUnbeatenStreak,
      mentality,
      opponentClub.id,
      opponentKitChoice,
      ownedOutfitIds,
      ownedStadiumIds,
      passingStyle,
      playMode,
      playedTrackIds,
      pressingLine,
      repliedFeedPostIds,
      resolvedBoardroomIds,
      resolvedSocialScenarioIds,
      seasonNumber,
      selectedBallMode,
      sfxVolume,
      showHardcoreTactics,
      showPitchHeatmap,
      showVsCoachPanels,
      stadiumEnhancerEnabled,
      stakeholderRelations,
      tacticalFamiliesWon,
      tacticalPhilosophy,
      tournamentRun,
      transferTargets,
      trophiesWon,
      unlockedAchievementIds,
      unlockedFlexIds,
      userKitChoice,
      voiceVolume,
      wonTournamentCounts,
      activeBoardroomGoalClause,
      activeHeatTalkBuff,
      activeNextMatchDrillId,
    ],
  );

  // Load 50-Profile Save Registry on mount (with automatic seamless migration into Slot #1!)
  useEffect(() => {
    try {
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (!k) continue;
        const rawVal = window.localStorage.getItem(k);
        if (rawVal && (rawVal.includes('undefined') || rawVal.includes('NaN'))) {
          window.localStorage.setItem(
            k,
            rawVal.replace(/undefined/g, 'Vance').replace(/NaN/g, '75'),
          );
        }
      }

      // 1. Check 50-Profile Multi-User Registry first
      const rawReg = window.localStorage.getItem(PROFILES_REGISTRY_KEY);
      if (rawReg) {
        const parsedReg = JSON.parse(rawReg) as Partial<SaveProfilesRegistry>;
        if (
          parsedReg &&
          typeof parsedReg === 'object' &&
          parsedReg.slots &&
          typeof parsedReg.slots === 'object'
        ) {
          const occupiedIds = Object.keys(parsedReg.slots)
            .map(Number)
            .filter((n) => n >= 1 && n <= MAX_SAVE_PROFILES)
            .sort((a, b) => a - b);
          if (occupiedIds.length > 0) {
            const desiredSlot = clamp(
              Number(parsedReg.activeSlotId) || occupiedIds[0],
              1,
              MAX_SAVE_PROFILES,
            );
            const resolvedActiveSlot = parsedReg.slots[desiredSlot]
              ? desiredSlot
              : occupiedIds[0];
            const slotJson =
              window.localStorage.getItem(
                getProfileSlotKey(resolvedActiveSlot),
              ) || window.localStorage.getItem(CANONICAL_SAVE_KEY);
            if (slotJson) {
              const parsedSlot = JSON.parse(
                slotJson,
              ) as Partial<SavedCareerState>;
              if (parsedSlot && typeof parsedSlot === 'object') {
                const normalizedSlots: Record<number, ProfileSlotSummary> = {
                  ...(parsedReg.slots as Record<number, ProfileSlotSummary>),
                };
                let didMigrateSlot1 = false;
                if (
                  normalizedSlots[1] &&
                  isLegacyDefaultProfileName(normalizedSlots[1].profileName)
                ) {
                  normalizedSlots[1] = {
                    ...normalizedSlots[1],
                    profileName: DEFAULT_PROFILE_NAME,
                  };
                  didMigrateSlot1 = true;
                }
                if (
                  resolvedActiveSlot === 1 &&
                  isLegacyDefaultProfileName(parsedSlot.profileName)
                ) {
                  parsedSlot.profileName = DEFAULT_PROFILE_NAME;
                  didMigrateSlot1 = true;
                }
                const validReg: SaveProfilesRegistry = {
                  version: 1,
                  activeSlotId: resolvedActiveSlot,
                  slots: normalizedSlots,
                };
                if (didMigrateSlot1) {
                  try {
                    window.localStorage.setItem(
                      PROFILES_REGISTRY_KEY,
                      JSON.stringify(validReg),
                    );
                    if (resolvedActiveSlot === 1) {
                      const updatedActiveJson = JSON.stringify(parsedSlot);
                      window.localStorage.setItem(
                        getProfileSlotKey(1),
                        updatedActiveJson,
                      );
                      window.localStorage.setItem(
                        CANONICAL_SAVE_KEY,
                        updatedActiveJson,
                      );
                    } else {
                      const rawSlot1 = window.localStorage.getItem(
                        getProfileSlotKey(1),
                      );
                      if (rawSlot1) {
                        const parsedSlot1 = JSON.parse(
                          rawSlot1,
                        ) as Partial<SavedCareerState>;
                        if (isLegacyDefaultProfileName(parsedSlot1.profileName)) {
                          parsedSlot1.profileName = DEFAULT_PROFILE_NAME;
                          window.localStorage.setItem(
                            getProfileSlotKey(1),
                            JSON.stringify(parsedSlot1),
                          );
                        }
                      }
                    }
                  } catch {
                    // Ignore storage write errors during migration
                  }
                }
                profilesRegistryRef.current = validReg;
                setProfilesRegistry(validReg);
                applySavedPayloadToState(
                  parsedSlot,
                  parsedSlot.playerClubId || 'c02',
                );
                setHasSavedCareer(true);
                saveLoadedRef.current = true;
                return;
              }
            }
          }
        }
      }

      // 2. Seamless Migration of Existing Single-Slot / Legacy Save into Slot #1: Playground
      let rawLegacyJson = window.localStorage.getItem(CANONICAL_SAVE_KEY);
      if (!rawLegacyJson) {
        for (const legacyKey of LEGACY_SAVE_KEYS) {
          const candidate = window.localStorage.getItem(legacyKey);
          if (candidate && candidate.includes('playerClubId')) {
            rawLegacyJson = candidate;
            break;
          }
        }
      }

      if (rawLegacyJson) {
        const parsed = JSON.parse(rawLegacyJson) as Partial<SavedCareerState>;
        if (parsed && typeof parsed === 'object' && parsed.playerClubId) {
          const migratedName = resolveDefaultProfileNameForSlot(
            1,
            parsed.profileName,
          );
          const migratedPayload: Partial<SavedCareerState> = {
            ...parsed,
            profileName: migratedName,
          };
          applySavedPayloadToState(migratedPayload, parsed.playerClubId);
          const slot1Summary = buildProfileSlotSummaryFromPayload(
            1,
            migratedPayload,
            migratedName,
          );
          const serializedMigrated = JSON.stringify(migratedPayload);
          window.localStorage.setItem(getProfileSlotKey(1), serializedMigrated);
          window.localStorage.setItem(CANONICAL_SAVE_KEY, serializedMigrated);
          const migratedReg: SaveProfilesRegistry = {
            version: 1,
            activeSlotId: 1,
            slots: { 1: slot1Summary },
          };
          profilesRegistryRef.current = migratedReg;
          setProfilesRegistry(migratedReg);
          window.localStorage.setItem(
            PROFILES_REGISTRY_KEY,
            JSON.stringify(migratedReg),
          );
          setHasSavedCareer(true);
          saveLoadedRef.current = true;
          return;
        }
      }
    } catch {
      // Fallback to default Slot #1 career initialization
    }

    // 3. Fresh first-time initialization into Slot #1: Playground
    const defaultClub = findClubById('c02'); // Royal Thăng Long
    const defaultSquad = sanitizeSquad(
      generateClubSquad(defaultClub),
      defaultClub,
    );
    squadsByClubRef.current[defaultClub.id] = defaultSquad;
    setUserSquad(defaultSquad);
    const { run: initialRun, nextOpp: initialOpp } = initializeSeasonCompetitions(
      defaultClub,
      1,
      'ASE',
    );
    spawn22PitchPlayers(
      defaultClub,
      initialOpp,
      defaultSquad,
      defaultClub.preferredFormation,
    );
    try {
      const initialPayload: Partial<SavedCareerState> = {
        version: 1,
        savedAt: Date.now(),
        profileName: DEFAULT_PROFILE_NAME,
        playerClubId: defaultClub.id,
        activeTournamentId: 'ASE',
        credits: getConfig('startingClubCredits') as number,
        dynastyScore: 0,
        season: 1,
        matchday: 1,
        userSquad: defaultSquad,
        formation: defaultClub.preferredFormation,
        tacticalPhilosophy: defaultClub.preferredPhilosophy,
        tournamentRun: initialRun,
        customLegend: {
          ...DEFAULT_CUSTOM_LEGEND,
          nationalityCode: defaultClub.countryCode,
        },
        playMode: 'COMPETITIVE',
      };
      const slot1Summary = buildProfileSlotSummaryFromPayload(
        1,
        initialPayload,
        DEFAULT_PROFILE_NAME,
      );
      const initReg: SaveProfilesRegistry = {
        version: 1,
        activeSlotId: 1,
        slots: { 1: slot1Summary },
      };
      profilesRegistryRef.current = initReg;
      setProfilesRegistry(initReg);
      window.localStorage.setItem(
        getProfileSlotKey(1),
        JSON.stringify(initialPayload),
      );
      window.localStorage.setItem(
        PROFILES_REGISTRY_KEY,
        JSON.stringify(initReg),
      );
    } catch {
      // Ignore storage errors
    }
    saveLoadedRef.current = true;
  }, [
    applySavedPayloadToState,
    buildProfileSlotSummaryFromPayload,
    initializeSeasonCompetitions,
    spawn22PitchPlayers,
  ]);

  // Auto-save active profile slot whenever career state changes
  useEffect(() => {
    if (!saveLoadedRef.current || isSwitchingProfileRef.current) return;
    saveCareerToLocalStorage(false);
  }, [saveCareerToLocalStorage, gameState.score, gameState.level, userSquad]);

  // 1. Switch / Load an Occupied Save Profile Slot (Auto-saves current slot first!)
  const handleSwitchToProfile = useCallback(
    (targetSlotId: number) => {
      const clampedTarget = clamp(targetSlotId, 1, MAX_SAVE_PROFILES);
      const reg = profilesRegistryRef.current;
      if (clampedTarget === reg.activeSlotId) {
        const curName =
          reg.slots[clampedTarget]?.profileName ||
          (clampedTarget === 1
            ? DEFAULT_PROFILE_NAME
            : `Profile #${clampedTarget}`);
        setProfileStatusBanner(
          `✓ Slot #${String(clampedTarget).padStart(2, '0')} (${curName}) is already your active profile!`,
        );
        gameAudio.playConfirmSelect();
        return;
      }

      // Auto-save current active slot before switching so zero progress is lost!
      saveCareerToLocalStorage(false);

      try {
        const rawTarget = window.localStorage.getItem(
          getProfileSlotKey(clampedTarget),
        );
        if (!rawTarget) {
          gameAudio.playErrorBuzz();
          setProfileStatusBanner(
            `⚠️ Slot #${String(clampedTarget).padStart(2, '0')} is empty — click Start Fresh Career or Save Copy instead!`,
          );
          return;
        }
        const parsedTarget = JSON.parse(rawTarget) as Partial<SavedCareerState>;
        isSwitchingProfileRef.current = true;

        const targetSummary =
          reg.slots[clampedTarget] ||
          buildProfileSlotSummaryFromPayload(clampedTarget, parsedTarget);
        const nextReg: SaveProfilesRegistry = {
          version: 1,
          activeSlotId: clampedTarget,
          slots: {
            ...profilesRegistryRef.current.slots,
            [clampedTarget]: targetSummary,
          },
        };
        profilesRegistryRef.current = nextReg;
        setProfilesRegistry(nextReg);
        window.localStorage.setItem(
          PROFILES_REGISTRY_KEY,
          JSON.stringify(nextReg),
        );
        window.localStorage.setItem(CANONICAL_SAVE_KEY, rawTarget);

        applySavedPayloadToState(
          parsedTarget,
          parsedTarget.playerClubId || 'c02',
        );
        setScreenMode('HUB');
        setIsHubMinimized(false);
        const msg = `✅ Loaded Slot #${String(clampedTarget).padStart(2, '0')}: ${targetSummary.profileName} (${targetSummary.clubName} • ${targetSummary.credits.toLocaleString()} CR • ${targetSummary.dynastyScore.toLocaleString()} PTS)!`;
        setProfileStatusBanner(msg);
        setStatusMessage(msg);
        gameAudio.playConfirmSelect();

        window.setTimeout(() => {
          isSwitchingProfileRef.current = false;
        }, 0);
      } catch {
        isSwitchingProfileRef.current = false;
        gameAudio.playErrorBuzz();
      }
    },
    [
      applySavedPayloadToState,
      buildProfileSlotSummaryFromPayload,
      saveCareerToLocalStorage,
    ],
  );

  // 2. Save Current Live Career Progress into Specific Slot (Empty or Occupied)
  const handleSaveCurrentToSlot = useCallback(
    (targetSlotId: number, customName?: string) => {
      try {
        saveLoadedRef.current = true;
        const clampedTarget = clamp(targetSlotId, 1, MAX_SAVE_PROFILES);
        // If saving into a DIFFERENT slot, auto-save the previous active slot first so both stay intact!
        if (clampedTarget !== profilesRegistryRef.current.activeSlotId) {
          saveCareerToLocalStorage(false);
        }
        saveCareerToLocalStorage(true, clampedTarget, customName);
        const savedMeta = profilesRegistryRef.current.slots[clampedTarget];
        const msg = `💾 Saved Career into Slot #${String(clampedTarget).padStart(2, '0')}: ${savedMeta?.profileName || customName || (clampedTarget === 1 ? DEFAULT_PROFILE_NAME : `Profile #${clampedTarget}`)}!`;
        setProfileStatusBanner(msg);
        setStatusMessage(msg);
        gameAudio.playConfirmSelect();
      } catch (err) {
        console.error('[SaveProfile] handleSaveCurrentToSlot error:', err);
      }
    },
    [saveCareerToLocalStorage],
  );

  // 3. Start a Brand-New Isolated 0 CR / 65 OVR Career in an Empty Slot (#01..#50)
  const handleStartFreshProfileInSlot = useCallback(
    (targetSlotId: number, profileName: string) => {
      const clampedTarget = clamp(targetSlotId, 1, MAX_SAVE_PROFILES);
      const fallbackFreshName =
        clampedTarget === 1
          ? DEFAULT_PROFILE_NAME
          : `Profile #${clampedTarget}`;
      const cleanName =
        sliceGraphemes(
          resolveDefaultProfileNameForSlot(clampedTarget, profileName),
          24,
        ) || fallbackFreshName;

      // Flush current active profile first so Player 1's career is 100% preserved!
      saveCareerToLocalStorage(false);
      isSwitchingProfileRef.current = true;

      try {
        const freshClub = findClubById('c02');
        const freshSquad = sanitizeSquad(
          generateClubSquad(freshClub),
          freshClub,
        );
        const freshRun = createTournamentRun('ASE', freshClub, 1);
        const defMascot = resolveDefaultMascotForClub(freshClub);
        const freshLegend: CustomLegendProfile = {
          ...DEFAULT_CUSTOM_LEGEND,
          nationalityCode: freshClub.countryCode,
        };

        const freshPayload: SavedCareerState = {
          version: 1,
          savedAt: Date.now(),
          profileName: cleanName,
          hasConfirmedInGameName: true,
          playerClubId: freshClub.id,
          activeTournamentId: 'ASE',
          credits: 0,
          dynastyScore: 0,
          season: 1,
          matchday: 1,
          userSquad: freshSquad,
          squadsByClub: { [freshClub.id]: freshSquad },
          formation: freshClub.preferredFormation,
          tacticalPhilosophy: freshClub.preferredPhilosophy,
          mentality: 'ATTACKING',
          passingStyle: 'SHORT',
          pressingLine: 'HIGH_LINE_TRAP',
          buildUpWidth: 'WIDE_OVERLOADS',
          fullBackRole: 'INVERTED_MIDFIELD',
          hardcoreSliders: {
            showHardcoreTactics: false,
            lineHeight: 65,
            pressTrigger: 72,
            passDirectness: 55,
            tempo: 70,
            creativeFreedom: 68,
            offsideTrap: true,
            timeWasting: false,
          },
          leagueTable: [],
          cupMatches: [],
          aliveCupClubIds: getTournamentClubs('ASE', freshClub).map((c) => c.id),
          currentCupRoundName: 'Group Stage',
          opponentClubId: ALL_CLUBS[0].id,
          isCupFixture: false,
          unlockedAchievements: [],
          achievementProgress: {},
          unlockedFlexCards: ['FLEX_GOAT_BADGE'],
          trophiesWon: [],
          selectedBallId: 'AUTO',
          selectedTrackId: DEFAULT_BGM_TRACK_ID,
          playedTrackIds: [DEFAULT_BGM_TRACK_ID],
          language: langCode,
          activeCelebrationId: freshClub.lore.defaultCelebration,
          clubCelebrations: {
            [freshClub.id]: freshClub.lore.defaultCelebration,
          },
          activeAmbienceId: freshClub.lore.ambienceProfile,
          isAmbienceEnabled: true,
          userKitChoice: 'HOME',
          opponentKitChoice: 'AUTO',
          customMatchDuration: 180,
          transferTargets: generateTransferMarketTargets(
            freshClub.tier,
            1,
            1,
            0,
          ),
          clubFacilities: DEFAULT_CLUB_FACILITIES,
          ownedStadiumIds: ['STAD_HOMETOWN_HERITAGE'],
          equippedStadiumId: 'STAD_HOMETOWN_HERITAGE',
          activeNextMatchDrillId: null,
          coachArchetypeOverride: undefined,
          coachMasteryLevel: 1,
          consecutiveSameTacticCount: 0,
          lastTacticSignature: '',
          mascotState: {
            activeMascotId: defMascot,
            unlockedMascotIds: [defMascot],
            level: 1,
            energy: 85,
            bond: 60,
            isRoarBuffActive: true,
          },
          customLegend: freshLegend,
          stakeholderRelations: DEFAULT_STAKEHOLDER_RELATIONS,
          ownedOutfitIds: DEFAULT_OWNED_OUTFIT_IDS,
          playMode: 'COMPETITIVE',
          clubFollowers: 125000,
          repliedFeedPostIds: {},
          resolvedSocialScenarioIds: {},
          resolvedBoardroomIds: {},
          activeBoardroomGoalClause: null,
          activeHeatTalkBuff: null,
          claimedAchievementIds: [],
          claimedLegacyIds: [],
          wonTournamentCounts: {},
          tacticalFamiliesWon: [],
          maxUnbeatenStreak: 0,
          tournamentRun: freshRun,
          bgmVolume,
          sfxVolume,
          voiceVolume,
          isMusicMuted,
          isSfxMuted,
          ttsEnabled: commentarySnap.ttsEnabled,
          stadiumEnhancerEnabled,
          masteringPreset,
          autoSubEnabled: true,
          autoManageEnabled: false,
          heroMomentsEnabled: true,
          showVsCoachPanels: true,
          showPitchHeatmap: false,
        };

        const serialized = JSON.stringify(freshPayload);
        window.localStorage.setItem(getProfileSlotKey(clampedTarget), serialized);
        window.localStorage.setItem(CANONICAL_SAVE_KEY, serialized);

        const freshSummary = buildProfileSlotSummaryFromPayload(
          clampedTarget,
          freshPayload,
          cleanName,
        );
        const nextReg: SaveProfilesRegistry = {
          version: 1,
          activeSlotId: clampedTarget,
          slots: {
            ...profilesRegistryRef.current.slots,
            [clampedTarget]: freshSummary,
          },
        };
        profilesRegistryRef.current = nextReg;
        setProfilesRegistry(nextReg);
        window.localStorage.setItem(
          PROFILES_REGISTRY_KEY,
          JSON.stringify(nextReg),
        );

        applySavedPayloadToState(freshPayload, freshClub.id);
        setScreenMode('HUB');
        setHubTab('BENTO_HOME');
        setIsHubMinimized(false);
        const msg = `➕ Created & Activated Slot #${String(clampedTarget).padStart(2, '0')}: ${cleanName} (Fresh 0 CR • Season 1 • 65 OVR Legend)!`;
        setProfileStatusBanner(msg);
        setStatusMessage(msg);
        gameAudio.playVictoryFanfare();
      } catch {
        gameAudio.playErrorBuzz();
      } finally {
        window.setTimeout(() => {
          isSwitchingProfileRef.current = false;
        }, 0);
      }
    },
    [
      applySavedPayloadToState,
      bgmVolume,
      buildProfileSlotSummaryFromPayload,
      commentarySnap.ttsEnabled,
      isMusicMuted,
      isSfxMuted,
      langCode,
      masteringPreset,
      saveCareerToLocalStorage,
      sfxVolume,
      stadiumEnhancerEnabled,
      voiceVolume,
    ],
  );

  // 4. Inline Rename Any Save Profile Slot (#01..#50)
  const handleRenameProfileSlot = useCallback(
    (slotId: number, newName: string) => {
      const clampedId = clamp(slotId, 1, MAX_SAVE_PROFILES);
      const reg = profilesRegistryRef.current;
      const curSlot = reg.slots[clampedId];
      if (!curSlot) return;
      const cleanName =
        sliceGraphemes(newName.trim(), 24) ||
        (clampedId === 1 ? DEFAULT_PROFILE_NAME : `Profile #${clampedId}`);
      try {
        const rawSlot = window.localStorage.getItem(getProfileSlotKey(clampedId));
        if (rawSlot) {
          const parsed = JSON.parse(rawSlot) as Partial<SavedCareerState>;
          parsed.profileName = cleanName;
          parsed.hasConfirmedInGameName = true;
          const updatedStr = JSON.stringify(parsed);
          window.localStorage.setItem(getProfileSlotKey(clampedId), updatedStr);
          if (clampedId === reg.activeSlotId) {
            window.localStorage.setItem(CANONICAL_SAVE_KEY, updatedStr);
          }
        }
        const nextReg: SaveProfilesRegistry = {
          ...reg,
          slots: {
            ...reg.slots,
            [clampedId]: {
              ...curSlot,
              profileName: cleanName,
              hasConfirmedInGameName: true,
            },
          },
        };
        profilesRegistryRef.current = nextReg;
        setProfilesRegistry(nextReg);
        window.localStorage.setItem(
          PROFILES_REGISTRY_KEY,
          JSON.stringify(nextReg),
        );
        setProfileStatusBanner(
          `✏️ Renamed Slot #${String(clampedId).padStart(2, '0')} to "${cleanName}"!`,
        );
        gameAudio.playConfirmSelect();
      } catch {
        // Ignore storage errors
      }
    },
    [],
  );

  // 5. Duplicate Any Occupied Profile Slot into the Next Available Empty Slot (1..50)
  const handleDuplicateSlotToEmpty = useCallback(
    (sourceSlotId: number): number | null => {
      const clampedSrc = clamp(sourceSlotId, 1, MAX_SAVE_PROFILES);
      if (clampedSrc === profilesRegistryRef.current.activeSlotId) {
        saveCareerToLocalStorage(false);
      }
      const reg = profilesRegistryRef.current;
      let targetEmptyId: number | null = null;
      for (let i = 1; i <= MAX_SAVE_PROFILES; i++) {
        if (!reg.slots[i]) {
          targetEmptyId = i;
          break;
        }
      }
      if (targetEmptyId === null) {
        gameAudio.playErrorBuzz();
        setProfileStatusBanner(
          `⚠️ All ${MAX_SAVE_PROFILES} / ${MAX_SAVE_PROFILES} Save Slots are full! Delete an unused slot first to duplicate.`,
        );
        return null;
      }

      try {
        const rawSrc = window.localStorage.getItem(getProfileSlotKey(clampedSrc));
        if (!rawSrc) {
          gameAudio.playErrorBuzz();
          return null;
        }
        const parsedSrc = JSON.parse(rawSrc) as Partial<SavedCareerState>;
        const baseName = (
          reg.slots[clampedSrc]?.profileName ||
          parsedSrc.profileName ||
          (clampedSrc === 1 ? DEFAULT_PROFILE_NAME : `Profile #${clampedSrc}`)
        )
          .replace(/\s*\(Copy\)$/i, '')
          .slice(0, 24);
        const copyName = `${baseName} (Copy)`;
        const copyPayload: Partial<SavedCareerState> = {
          ...parsedSrc,
          profileName: copyName,
          savedAt: Date.now(),
        };
        window.localStorage.setItem(
          getProfileSlotKey(targetEmptyId),
          JSON.stringify(copyPayload),
        );
        const copySummary = buildProfileSlotSummaryFromPayload(
          targetEmptyId,
          copyPayload,
          copyName,
        );
        const nextReg: SaveProfilesRegistry = {
          ...reg,
          slots: {
            ...reg.slots,
            [targetEmptyId]: copySummary,
          },
        };
        profilesRegistryRef.current = nextReg;
        setProfilesRegistry(nextReg);
        window.localStorage.setItem(
          PROFILES_REGISTRY_KEY,
          JSON.stringify(nextReg),
        );
        setProfileStatusBanner(
          `📋 Duplicated Slot #${String(clampedSrc).padStart(2, '0')} ➔ Slot #${String(targetEmptyId).padStart(2, '0')} (${copyName})!`,
        );
        gameAudio.playPowerupChime();
        return targetEmptyId;
      } catch {
        gameAudio.playErrorBuzz();
        return null;
      }
    },
    [buildProfileSlotSummaryFromPayload, saveCareerToLocalStorage],
  );

  // 6. Delete a Save Profile Slot (Safely switches to next occupied slot or initializes fresh Slot #1 if active slot deleted)
  const handleDeleteProfileSlot = useCallback(
    (slotId: number) => {
      const clampedId = clamp(slotId, 1, MAX_SAVE_PROFILES);
      const reg = profilesRegistryRef.current;
      if (!reg.slots[clampedId]) return;

      try {
        window.localStorage.removeItem(getProfileSlotKey(clampedId));
        const nextSlots = { ...reg.slots };
        delete nextSlots[clampedId];

        if (clampedId !== reg.activeSlotId) {
          const nextReg: SaveProfilesRegistry = {
            ...reg,
            slots: nextSlots,
          };
          profilesRegistryRef.current = nextReg;
          setProfilesRegistry(nextReg);
          window.localStorage.setItem(
            PROFILES_REGISTRY_KEY,
            JSON.stringify(nextReg),
          );
          setProfileStatusBanner(
            `🗑️ Cleared Save Slot #${String(clampedId).padStart(2, '0')} — Slot is now Empty & Ready!`,
          );
          gameAudio.playConfirmSelect();
          return;
        }

        // Deleted the currently active profile -> switch to lowest remaining occupied slot or fresh Slot #1
        const remainingIds = Object.keys(nextSlots)
          .map(Number)
          .sort((a, b) => a - b);
        if (remainingIds.length > 0) {
          const fallbackSlot = remainingIds[0];
          const rawFallback = window.localStorage.getItem(
            getProfileSlotKey(fallbackSlot),
          );
          isSwitchingProfileRef.current = true;
          const nextReg: SaveProfilesRegistry = {
            version: 1,
            activeSlotId: fallbackSlot,
            slots: nextSlots,
          };
          profilesRegistryRef.current = nextReg;
          setProfilesRegistry(nextReg);
          window.localStorage.setItem(
            PROFILES_REGISTRY_KEY,
            JSON.stringify(nextReg),
          );
          if (rawFallback) {
            window.localStorage.setItem(CANONICAL_SAVE_KEY, rawFallback);
            const parsedFb = JSON.parse(
              rawFallback,
            ) as Partial<SavedCareerState>;
            applySavedPayloadToState(parsedFb, parsedFb.playerClubId || 'c02');
          }
          setProfileStatusBanner(
            `🗑️ Deleted Slot #${String(clampedId).padStart(2, '0')} & switched to Slot #${String(fallbackSlot).padStart(2, '0')}: ${nextSlots[fallbackSlot]?.profileName}!`,
          );
          window.setTimeout(() => {
            isSwitchingProfileRef.current = false;
          }, 0);
        } else {
          const emptyReg: SaveProfilesRegistry = {
            version: 1,
            activeSlotId: 1,
            slots: {},
          };
          profilesRegistryRef.current = emptyReg;
          setProfilesRegistry(emptyReg);
          handleStartFreshProfileInSlot(1, DEFAULT_PROFILE_NAME);
        }
        gameAudio.playConfirmSelect();
      } catch {
        isSwitchingProfileRef.current = false;
      }
    },
    [applySavedPayloadToState, handleStartFreshProfileInSlot],
  );

  // Reset ONLY the currently active profile slot to a fresh 0 CR Season 1 start (preserves all other 49 profiles!)
  const handleResetSavedCareer = useCallback(
    (stayOnCurrentScreen = true) => {
      const activeSlot = profilesRegistryRef.current.activeSlotId || 1;
      const activeName = resolveDefaultProfileNameForSlot(
        activeSlot,
        profilesRegistryRef.current.slots[activeSlot]?.profileName,
      );

      squadsByClubRef.current = {};
      clubCelebrationsRef.current = {};
      unlockedAchRef.current = [];
      setUnlockedAchievementIds([]);
      setAchievementProgress({});
      setUnlockedFlexIds(['FLEX_GOAT_BADGE']);
      setTrophiesWon([]);
      setClubCredits(0);
      setSeasonNumber(1);
      setClubFacilities(DEFAULT_CLUB_FACILITIES);
      setOwnedStadiumIds(['STAD_HOMETOWN_HERITAGE']);
      setEquippedStadiumId('STAD_HOMETOWN_HERITAGE');
      setActiveNextMatchDrillId(null);
      setCoachArchetypeOverride(undefined);
      setCoachMasteryLevel(1);
      setConsecutiveSameTacticCount(0);
      lastTacticSignatureRef.current = '';
      setIsCounterLockedByAi(false);
      setCustomLegend(DEFAULT_CUSTOM_LEGEND);
      setStakeholderRelations(DEFAULT_STAKEHOLDER_RELATIONS);
      setOwnedOutfitIds(DEFAULT_OWNED_OUTFIT_IDS);
      setClubFollowers(125000);
      setRepliedFeedPostIds({});
      setResolvedSocialScenarioIds({});
      setResolvedBoardroomIds({});
      setActiveBoardroomGoalClause(null);
      setActiveHeatTalkBuff(null);
      setClaimedAchievementIds([]);
      setClaimedLegacyIds([]);
      setWonTournamentCounts({});
      setTacticalFamiliesWon([]);
      setMaxUnbeatenStreak(0);
      unbeatenStreakRef.current = 0;
      setLastMatchBonusSummary(null);
      setLastGoalReplayData(null);
      setLastSavedTimeLabel(`Slot #${activeSlot} Fresh 0 CR`);

      const currentClub = userClubRef.current;
      const freshSquad = sanitizeSquad(
        generateClubSquad(currentClub),
        currentClub,
      );
      squadsByClubRef.current[currentClub.id] = freshSquad;
      userSquadRef.current = freshSquad;
      setUserSquad(freshSquad);
      const { nextOpp } = initializeSeasonCompetitions(
        currentClub,
        1,
        activeTournamentIdRef.current,
      );
      spawn22PitchPlayers(
        currentClub,
        nextOpp,
        freshSquad,
        formationRef.current,
      );

      levelStartScoreRef.current = 0;
      prevLevelRef.current = 1;
      runWonRef.current = false;
      setGameState((prev) => ({
        ...prev,
        status: stayOnCurrentScreen ? prev.status : 'PLAYING',
        level: 1,
        score: 0,
      }));

      setStatusMessage(
        `Reset Profile #${activeSlot} (${activeName}) to Fresh Start! (0 CR • Season 1 • Other Profiles Untouched)`,
      );
      setResetToastMessage(
        `Profile #${activeSlot} (${activeName}) Reset to 0 CR • Season 1!`,
      );
      setTimeout(() => {
        setResetToastMessage('');
      }, 3600);
      gameAudio.playConfirmSelect();
      hapticWhistle();
    },
    [initializeSeasonCompetitions, spawn22PitchPlayers],
  );

  // --- PLAYGROUND SDK SCORE & LIFECYCLE REPORTING ---
  usePlaygroundGameLifecycle(gameState, sdk);

  // Auto-start when ?autoplay is in the URL
  const hasAutoplayed = useRef(false);
  useEffect(() => {
    if (
      !hasAutoplayed.current &&
      new URLSearchParams(window.location.search).has('autoplay')
    ) {
      hasAutoplayed.current = true;
      initGame();
    }
  }, [initGame]);

  // --- SQUAD LINEUP & FORMATION MANAGEMENT ---
  const handleSquadSlotClick = (index: number) => {
    gameAudio.playCrispClick();
    if (selectedPlayerIndex === null) {
      setSelectedPlayerIndex(index);
      return;
    }
    if (selectedPlayerIndex === index) {
      setSelectedPlayerIndex(null);
      return;
    }

    // Swap the two players in the squad array
    setUserSquad((prev) => {
      const next = sanitizeSquad([...prev], userClubRef.current);
      const temp = next[selectedPlayerIndex];
      next[selectedPlayerIndex] = next[index];
      next[index] = temp;

      // Also sync active pitch entities if in HUB or LIVE_MATCH
      if (screenModeRef.current === 'LIVE_MATCH') {
        const maxSubs = getConfig('maxSubstitutions') as number;
        const isSub =
          (selectedPlayerIndex < 11 && index >= 11) ||
          (selectedPlayerIndex >= 11 && index < 11);
        if (isSub) {
          if (subsUsed >= maxSubs) {
            gameAudio.playErrorBuzz();
            setCommentaryTicker(
              `All ${maxSubs} substitutions have already been used!`,
            );
            return prev;
          }
          const pitchIdx =
            selectedPlayerIndex < 11 ? selectedPlayerIndex : index;
          const incomingPlayer = sanitizePlayer(
            next[pitchIdx],
            userClubRef.current.id,
            pitchIdx,
          );
          const entity = pitchPlayersRef.current.find(
            (e) => e.team === 'HOME' && e.slotIndex === pitchIdx,
          );
          if (entity) {
            entity.squadPlayer = incomingPlayer;
            entity.stamina = incomingPlayer.stamina;
            entity.boostTimer = 5;
          }
          setSubsUsed((s) => s + 1);
          liveInputTrackerRef.current.midMatchAdaptations += 1;
          tacticalActionTriggeredRef.current = true;
          recordAchievementProgress('ACH_LIVE_SUB_TACTICIAN', 1);
          gameAudio.playPowerupChime();
          setCommentaryTicker(
            `SUBSTITUTION: ${incomingPlayer.fullName} (${incomingPlayer.rating} OVR) enters the pitch with fresh legs!`,
          );
        }
      } else {
        spawn22PitchPlayers(
          userClubRef.current,
          opponentClubRef.current,
          next,
          formationRef.current,
        );
      }

      return next;
    });
    setSelectedPlayerIndex(null);
  };

  const handleDirectSwapSquadSlots = useCallback(
    (idxA: number, idxB: number) => {
      if (idxA === idxB) return;
      setUserSquad((prev) => {
        const next = sanitizeSquad([...prev], userClubRef.current);
        if (!next[idxA] || !next[idxB]) return prev;
        const tmp = next[idxA];
        next[idxA] = next[idxB];
        next[idxB] = tmp;
        const clean = sanitizeSquad(next, userClubRef.current);
        squadsByClubRef.current[userClubRef.current.id] = clean;
        if (screenModeRef.current !== 'LIVE_MATCH') {
          spawn22PitchPlayers(
            userClubRef.current,
            opponentClubRef.current,
            clean,
            formationRef.current,
          );
        }
        return clean;
      });
      setSelectedPlayerIndex(null);
      gameAudio.playConfirmSelect();
    },
    [spawn22PitchPlayers],
  );

  // --- TRANSFER MARKET & YOUTH ACADEMY SCOUTING (SUPPORTS 22+ MAN ROSTER & RESERVE SQUAD) ---
  const handleSignTransferTarget = (rawTarget: SquadPlayer) => {
    const target = sanitizePlayer(rawTarget, 'transfer_target', 99);
    if (clubCredits < target.creditCost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(
        `Insufficient Club Credits! Need ${target.creditCost} CR.`,
      );
      return;
    }

    setUserSquad((prev) => {
      const next = sanitizeSquad([...prev], userClubRef.current);
      if (selectedPlayerIndex !== null && next[selectedPlayerIndex]) {
        const outgoing = sanitizePlayer(
          next[selectedPlayerIndex],
          userClubRef.current.id,
          selectedPlayerIndex,
        );
        next[selectedPlayerIndex] = sanitizePlayer(
          {
            ...target,
            shirtNumber: outgoing.shirtNumber,
          },
          userClubRef.current.id,
          selectedPlayerIndex,
        );
        setStatusMessage(
          `Signed ${target.fullName} (${target.rating} OVR) for ${target.creditCost} CR! Replaced ${outgoing.fullName}.`,
        );
      } else {
        // Add directly into the Reserve & Youth Development Squad (or swap into lowest-rated Reserve slot if > 26 players)
        if (next.length < 26) {
          const newIdx = next.length;
          next.push(
            sanitizePlayer(
              {
                ...target,
                shirtNumber: 20 + newIdx,
                isStarter: false,
                squadRole: 'RESERVE',
              },
              userClubRef.current.id,
              newIdx,
            ),
          );
          setStatusMessage(
            `Signed ${target.fullName} (${target.rating} OVR) for ${target.creditCost} CR into your Reserve Squad (${next.length}-Man Club Roster)!`,
          );
        } else {
          let lowestRating = 999;
          let replaceIdx = 16;
          for (let i = 16; i < next.length; i++) {
            if (next[i].rating < lowestRating) {
              lowestRating = next[i].rating;
              replaceIdx = i;
            }
          }
          const outgoing = next[replaceIdx];
          next[replaceIdx] = sanitizePlayer(
            {
              ...target,
              shirtNumber: outgoing.shirtNumber,
            },
            userClubRef.current.id,
            replaceIdx,
          );
          setStatusMessage(
            `Signed ${target.fullName} (${target.rating} OVR) for ${target.creditCost} CR! Replaced Reserve ${outgoing.fullName}.`,
          );
        }
      }
      return sanitizeSquad(next, userClubRef.current);
    });

    setClubCredits((c) => c - target.creditCost);
    setTransferTargets((prev) => prev.filter((t) => t.id !== target.id));
    setSelectedPlayerIndex(null);
    recordAchievementProgress('ACH_TRANSFER_MOGUL', 1);
    recordAchievementProgress('ACH_TRANSFERS_3', 1);
    recordAchievementProgress('ACH_TRANSFERS_5', 1);
    if (target.age <= 19 || target.name.toLowerCase().includes('youth')) {
      recordAchievementProgress('ACH_YOUTH_PROMOTION', 1);
      setStakeholderRelations((prev) => ({
        ...prev,
        holdersApproval: Math.min(100, prev.holdersApproval + 8),
      }));
    }
    if (target.creditCost <= 450) {
      recordAchievementProgress('ACH_BARGAIN_HUNTER', 1);
    }
    if (target.rating >= 86) {
      recordAchievementProgress('ACH_GALACTICO_SIGNING', 1);
    }
    gameAudio.playCoinPickup();
  };

  const handleRestSquadStamina = () => {
    const recoveryCost = 100;
    if (clubCredits < recoveryCost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(`Need ${recoveryCost} CR for Sports Science Recovery!`);
      return;
    }
    setClubCredits((c) => c - recoveryCost);
    setUserSquad((prev) =>
      sanitizeSquad(prev, userClubRef.current).map((p) => ({
        ...p,
        stamina: 100,
        morale: Math.min(5, p.morale + 1),
        injuryDaysRemaining: Math.max(0, (p.injuryDaysRemaining || 0) - 1),
        injuryType:
          (p.injuryDaysRemaining || 0) - 1 <= 0 ? 'NONE' : p.injuryType,
        injuryLabel:
          (p.injuryDaysRemaining || 0) - 1 <= 0 ? '' : p.injuryLabel,
      })),
    );
    setCustomLegend((prev) => ({
      ...prev,
      currentStamina: 100,
      injuryDaysRemaining: Math.max(0, (prev.injuryDaysRemaining || 0) - 1),
      injuryType:
        (prev.injuryDaysRemaining || 0) - 1 <= 0 ? 'NONE' : prev.injuryType,
    }));
    recordAchievementProgress('ACH_SPORTS_SCIENCE', 1);
    recordAchievementProgress('ACH_MAX_MORALE_XI', 1);
    gameAudio.playPowerupChime();
    setStatusMessage(
      'Full squad stamina restored to 100%, morale boosted & -1 MD healed off minor knocks!',
    );
  };

  // --- INSTANT PHYSIO MEDICAL CLINIC REHAB FOR ANY INJURED OR FATIGUED PLAYER (80 CR/MD) ---
  const handleHealPlayerInjury = useCallback(
    (playerIdx: number) => {
      const target = userSquadRef.current[playerIdx];
      if (!target) return;
      const injDays = target.injuryDaysRemaining || 0;
      const cost = Math.max(1, injDays) * PHYSIO_REHAB_COST_PER_MD;
      if (clubCredits < cost) {
        gameAudio.playErrorBuzz();
        setStatusMessage(
          `Insufficient Club Credits! Need ${cost} CR for Instant Physio Rehab on #${target.shirtNumber} ${target.fullName}.`,
        );
        return;
      }
      setClubCredits((c) => c - cost);
      setUserSquad((prev) => {
        const next = sanitizeSquad([...prev], userClubRef.current);
        if (next[playerIdx]) {
          next[playerIdx] = {
            ...next[playerIdx],
            stamina: 100,
            injuryType: 'NONE',
            injuryDaysRemaining: 0,
            injuryLabel: '',
            morale: 5,
          };
        }
        return next;
      });
      if (target.isCustomLegend) {
        setCustomLegend((prev) => ({
          ...prev,
          currentStamina: 100,
          injuryType: 'NONE',
          injuryDaysRemaining: 0,
        }));
      }
      recordAchievementProgress('ACH_SPORTS_SCIENCE', 1);
      gameAudio.playPowerupChime();
      setStatusMessage(
        `💊 MEDICAL CLINIC REHAB COMPLETE! #${target.shirtNumber} ${target.fullName} is 100% healed & match-fit!`,
      );
    },
    [clubCredits, recordAchievementProgress],
  );

  // --- MODE 11: CLUB MASCOT COMPANION INTERACTIONS ---
  const handleSelectOrAdoptMascot = useCallback(
    (mSpec: ClubMascotSpec) => {
      const isUnlocked =
        mSpec.adoptCostCr === 0 ||
        mascotStateRef.current.unlockedMascotIds.includes(mSpec.id);
      if (isUnlocked) {
        setMascotState((prev) => ({
          ...prev,
          activeMascotId: mSpec.id,
          isRoarBuffActive: true,
        }));
        gameAudio.playConfirmSelect();
        setStatusMessage(
          `${mSpec.icon} Equipped ${mSpec.name} as your Touchline Club Mascot (${mSpec.buffSummary})!`,
        );
        return;
      }
      if (clubCredits < mSpec.adoptCostCr) {
        gameAudio.playErrorBuzz();
        setStatusMessage(
          `Need ${mSpec.adoptCostCr} CR to adopt ${mSpec.icon} ${mSpec.name}!`,
        );
        return;
      }
      setClubCredits((c) => c - mSpec.adoptCostCr);
      setMascotState((prev) => ({
        ...prev,
        activeMascotId: mSpec.id,
        unlockedMascotIds: prev.unlockedMascotIds.includes(mSpec.id)
          ? prev.unlockedMascotIds
          : [...prev.unlockedMascotIds, mSpec.id],
        energy: 100,
        bond: Math.min(100, prev.bond + 15),
        isRoarBuffActive: true,
      }));
      gameAudio.playVictoryFanfare();
      setStatusMessage(
        `${mSpec.icon} MASCOT ADOPTED! ${mSpec.name} joins ${userClubRef.current.name} (${mSpec.buffSummary})!`,
      );
    },
    [clubCredits],
  );

  const handleFeedMascot = useCallback(() => {
    const cost = 50;
    if (clubCredits < cost && mascotStateRef.current.energy >= 80) {
      gameAudio.playErrorBuzz();
      setStatusMessage('Need 50 CR for a Mascot Power Feast!');
      return;
    }
    if (clubCredits >= cost) {
      setClubCredits((c) => c - cost);
    }
    setMascotState((prev) => ({
      ...prev,
      energy: 100,
      bond: Math.min(100, prev.bond + 10),
      isRoarBuffActive: true,
    }));
    gameAudio.playPowerupChime();
    const spec = getClubMascotSpec(mascotStateRef.current.activeMascotId);
    setStatusMessage(
      `🍖 Fed ${spec.icon} ${spec.shortName}! Energy 100% & Pre-Match Roar Buff ACTIVE!`,
    );
  }, [clubCredits]);

  const handlePlayMascotTrickDrill = useCallback(() => {
    setMascotState((prev) => ({
      ...prev,
      bond: Math.min(100, prev.bond + 15),
      isRoarBuffActive: true,
    }));
    setUserSquad((prev) =>
      sanitizeSquad(prev, userClubRef.current).map((p) => ({
        ...p,
        morale: Math.min(5, p.morale + 1),
      })),
    );
    gameAudio.playCoinPickup();
    setStatusMessage(
      '🎾 Mascot Freestyle Trick Drill complete! Loyalty Bond +15% & Squad Morale boosted!',
    );
  }, []);

  const handleLevelUpMascot = useCallback(() => {
    const curLv = mascotStateRef.current.level;
    if (curLv >= 10) return;
    const cost = curLv * 180;
    if (clubCredits < cost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(`Need ${cost} CR to evolve Mascot to Level ${curLv + 1}/10!`);
      return;
    }
    const nextLv = Math.min(10, curLv + 1);
    setClubCredits((c) => c - cost);
    setMascotState((prev) => ({
      ...prev,
      level: nextLv,
      energy: 100,
      bond: Math.min(100, prev.bond + 15),
      isRoarBuffActive: true,
    }));
    setStakeholderRelations((prev) => ({
      ...prev,
      holdersApproval: Math.min(100, prev.holdersApproval + 6),
    }));
    const evo = getMascotEvolutionStage(nextLv);
    gameAudio.playLevelUpStinger();
    setStatusMessage(
      `⬆️ MASCOT EVOLVED TO LV.${nextLv}/10 (${evo.title} • +${evo.ovrBonus} Team OVR Aura)!`,
    );
  }, [clubCredits]);

  // --- MODE 12: BECOME A LEGEND CUSTOMIZATION & SKILL TREE UPGRADES ---
  const syncCustomLegendIntoSquad = useCallback(
    (leg: CustomLegendProfile) => {
      if (!leg.isEnabled) return;
      const builtLegend = buildLegendSquadPlayer(leg, userClubRef.current.id);
      const targetSlot =
        leg.position === 'GK'
          ? 0
          : leg.position === 'DEF'
            ? 2
            : leg.position === 'MID'
              ? 7
              : 9;
      setUserSquad((prev) => {
        const clean = sanitizeSquad([...prev], userClubRef.current).map((p) =>
          p.isCustomLegend ? { ...p, isCustomLegend: false } : p,
        );
        clean[targetSlot] = {
          ...builtLegend,
          isStarter: true,
          squadRole: 'STARTER',
        };
        squadsByClubRef.current[userClubRef.current.id] = clean;
        return clean;
      });
    },
    [],
  );

  const handleUpdateCustomLegend = useCallback(
    (patch: Partial<CustomLegendProfile>) => {
      setCustomLegend((prev) => {
        const next = { ...prev, ...patch };
        syncCustomLegendIntoSquad(next);
        return next;
      });
      gameAudio.playCrispClick();
    },
    [syncCustomLegendIntoSquad],
  );

  const handleUpgradeLegendStat = useCallback(
    (
      statKey:
        | 'pace'
        | 'shooting'
        | 'passing'
        | 'dribbling'
        | 'tackling'
        | 'staminaCapacity',
      useCredits: boolean,
    ) => {
      const curVal = customLegendRef.current[statKey];
      if (curVal >= 99) return;
      if (useCredits) {
        if (clubCredits < 100) {
          gameAudio.playErrorBuzz();
          setStatusMessage('Need 100 CR to train this Legend attribute!');
          return;
        }
        setClubCredits((c) => c - 100);
      } else {
        if (customLegendRef.current.skillPoints <= 0) {
          gameAudio.playErrorBuzz();
          setStatusMessage('Earn more Skill Points (SP) by playing matches or scoring goals!');
          return;
        }
      }
      setCustomLegend((prev) => {
        const next: CustomLegendProfile = {
          ...prev,
          [statKey]: Math.min(99, prev[statKey] + 2),
          skillPoints: useCredits
            ? prev.skillPoints
            : Math.max(0, prev.skillPoints - 1),
          level: Math.min(50, prev.level + 1),
        };
        syncCustomLegendIntoSquad(next);
        return next;
      });
      gameAudio.playLevelUpStinger();
    },
    [clubCredits, syncCustomLegendIntoSquad],
  );

  const handleHealLegendPhysio = useCallback(() => {
    const injDays = customLegendRef.current.injuryDaysRemaining || 0;
    const rehabLv = clubFacilitiesRef.current.rehabClinicLevel || 1;
    const rawCost = Math.max(1, injDays) * PHYSIO_REHAB_COST_PER_MD;
    const cost = Math.max(40, Math.round(rawCost * (1 - rehabLv * 0.1)));
    if (clubCredits < cost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(`Need ${cost} CR for Legend Physio Rehab!`);
      return;
    }
    setClubCredits((c) => c - cost);
    setCustomLegend((prev) => {
      const next: CustomLegendProfile = {
        ...prev,
        currentStamina: 100,
        injuryType: 'NONE',
        injuryDaysRemaining: 0,
      };
      syncCustomLegendIntoSquad(next);
      return next;
    });
    gameAudio.playPowerupChime();
    setStatusMessage('💊 Your Created Legend is 100% healed and ready for kickoff!');
  }, [clubCredits, syncCustomLegendIntoSquad]);

  const handleSelectClubForLegend = useCallback(
    (club: ClubData) => {
      handleSelectClub(club);
      const nextLeg: CustomLegendProfile = {
        ...customLegendRef.current,
        isEnabled: true,
      };
      setCustomLegend(nextLeg);
      syncCustomLegendIntoSquad(nextLeg);
      setStatusMessage(
        `★ ${nextLeg.firstName} ${nextLeg.lastName} (${computeLegendOverall(nextLeg)} OVR) transferred into ${club.name}'s Starting XI!`,
      );
    },
    [handleSelectClub, syncCustomLegendIntoSquad],
  );

  const handleResetLegendTo65 = useCallback(() => {
    const freshLegend: CustomLegendProfile = {
      ...DEFAULT_CUSTOM_LEGEND,
      nationalityCode: userClubRef.current.countryCode,
    };
    setCustomLegend(freshLegend);
    syncCustomLegendIntoSquad(freshLegend);
    gameAudio.playConfirmSelect();
    setStatusMessage(
      '↺ Reset Legend to 65 OVR Rookie across all 6 attributes! Ready for a steady grind to 99 OVR!',
    );
  }, [syncCustomLegendIntoSquad]);

  // Auto-unlock Milestone Outfits (Sovereign Pro Elite Kit on 1+ Trophy, 24K Golden Boot Cleats on 5+ Goals)
  useEffect(() => {
    const unlocked: OutfitItemId[] = [];
    if (
      trophiesWon.length > 0 &&
      !ownedOutfitIdsRef.current.includes('SHIRT_08_SOVEREIGN_ELITE')
    ) {
      unlocked.push('SHIRT_08_SOVEREIGN_ELITE');
    }
    const hasTopScorer = userSquad.some((p) => (p.goals || 0) >= 5);
    if (
      hasTopScorer &&
      !ownedOutfitIdsRef.current.includes('BOOTS_08_GOLDEN_LEGEND')
    ) {
      unlocked.push('BOOTS_08_GOLDEN_LEGEND');
    }
    if (unlocked.length > 0) {
      setOwnedOutfitIds((prev) => Array.from(new Set([...prev, ...unlocked])));
    }
  }, [trophiesWon.length, userSquad]);

  // --- PRO OUTFIT & GEAR ARMORY BUY / EQUIP HANDLERS ---
  const handleBuyOrEquipOutfit = useCallback(
    (playerIdx: number, item: OutfitItemSpec) => {
      const target = userSquadRef.current[playerIdx];
      if (!target) return;
      const isOwned =
        item.priceCr === 0 || ownedOutfitIdsRef.current.includes(item.id);
      if (!isOwned) {
        if (clubCredits < item.priceCr) {
          gameAudio.playErrorBuzz();
          setStatusMessage(
            `Insufficient Club Credits! Need ${item.priceCr.toLocaleString()} CR to unlock ${item.icon} ${item.name}.`,
          );
          return;
        }
        setClubCredits((c) => c - item.priceCr);
        setOwnedOutfitIds((prev) =>
          prev.includes(item.id) ? prev : [...prev, item.id],
        );
      }

      const patchField =
        item.slot === 'SHIRT'
          ? { equippedShirtId: item.id }
          : item.slot === 'BOOTS'
            ? { equippedBootsId: item.id }
            : { equippedAccessoryId: item.id };

      setUserSquad((prev) => {
        const next = sanitizeSquad([...prev], userClubRef.current);
        if (next[playerIdx]) {
          next[playerIdx] = { ...next[playerIdx], ...patchField };
          const ent = pitchPlayersRef.current.find(
            (e) => e.team === 'HOME' && e.slotIndex === playerIdx,
          );
          if (ent) {
            ent.squadPlayer = next[playerIdx];
          }
        }
        squadsByClubRef.current[userClubRef.current.id] = next;
        return next;
      });

      if (target.isCustomLegend) {
        setCustomLegend((prev) => ({ ...prev, ...patchField }));
      }

      gameAudio.playPowerupChime();
      setStatusMessage(
        `${isOwned ? '✅ EQUIPPED' : '🛍️ PURCHASED & EQUIPPED'}: ${item.icon} ${item.name} on #${target.shirtNumber} ${target.fullName} (${item.benefitSummary})!`,
      );
    },
    [clubCredits],
  );

  const handleEquipOutfitToEntireXi = useCallback((item: OutfitItemSpec) => {
    const isOwned =
      item.priceCr === 0 || ownedOutfitIdsRef.current.includes(item.id);
    if (!isOwned) return;
    const patchField =
      item.slot === 'SHIRT'
        ? { equippedShirtId: item.id }
        : item.slot === 'BOOTS'
          ? { equippedBootsId: item.id }
          : { equippedAccessoryId: item.id };

    setUserSquad((prev) => {
      const next = sanitizeSquad([...prev], userClubRef.current).map(
        (sp, idx) => (idx < 11 ? { ...sp, ...patchField } : sp),
      );
      pitchPlayersRef.current.forEach((ent) => {
        if (ent.team === 'HOME' && next[ent.slotIndex]) {
          ent.squadPlayer = next[ent.slotIndex];
        }
      });
      squadsByClubRef.current[userClubRef.current.id] = next;
      return next;
    });
    setCustomLegend((prev) => ({ ...prev, ...patchField }));
    gameAudio.playVictoryFanfare();
    setStatusMessage(
      `✨ EQUIPPED TO STARTING XI: All 11 starters now wear ${item.icon} ${item.name} (${item.benefitSummary})!`,
    );
  }, []);

  const handleTogglePlayerSleeveLength = useCallback((playerIdx: number) => {
    setUserSquad((prev) => {
      const next = sanitizeSquad([...prev], userClubRef.current);
      if (next[playerIdx]) {
        const nextPref = next[playerIdx].preferLongSleeve === false;
        next[playerIdx] = { ...next[playerIdx], preferLongSleeve: nextPref };
        if (next[playerIdx].isCustomLegend) {
          setCustomLegend((leg) => ({ ...leg, preferLongSleeve: nextPref }));
        }
      }
      squadsByClubRef.current[userClubRef.current.id] = next;
      return next;
    });
    gameAudio.playCrispClick();
  }, []);

  const handleBuyOrEquipLegendOutfit = useCallback(
    (item: OutfitItemSpec) => {
      const isOwned =
        item.priceCr === 0 || ownedOutfitIdsRef.current.includes(item.id);
      if (!isOwned) {
        if (clubCredits < item.priceCr) {
          gameAudio.playErrorBuzz();
          setStatusMessage(
            `Need ${item.priceCr.toLocaleString()} CR to unlock ${item.icon} ${item.name} for your Legend!`,
          );
          return;
        }
        setClubCredits((c) => c - item.priceCr);
        setOwnedOutfitIds((prev) =>
          prev.includes(item.id) ? prev : [...prev, item.id],
        );
      }
      const patch =
        item.slot === 'SHIRT'
          ? { equippedShirtId: item.id }
          : item.slot === 'BOOTS'
            ? { equippedBootsId: item.id }
            : { equippedAccessoryId: item.id };
      setCustomLegend((prev) => {
        const next = { ...prev, ...patch };
        syncCustomLegendIntoSquad(next);
        return next;
      });
      gameAudio.playPowerupChime();
      setStatusMessage(
        `${item.icon} ${item.name} equipped on ★ ${customLegendRef.current.firstName} ${customLegendRef.current.lastName}!`,
      );
    },
    [clubCredits, syncCustomLegendIntoSquad],
  );

  // --- PILLAR 1: WHOLE-SQUAD TRAINING CAMP (+1 OVR TO ALL 16 PLAYERS) & POSITION LINE UNIT UPGRADES ---
  const handleUpgradeWholeSquad = useCallback(() => {
    const cost = 250;
    if (clubCredits < cost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(
        `Insufficient Club Credits! Need ${cost} CR for a Whole-Squad Training Camp (+1 OVR to all 16 players).`,
      );
      return;
    }
    setClubCredits((c) => c - cost);
    setUserSquad((prev) => {
      const next = sanitizeSquad([...prev], userClubRef.current).map((p) => ({
        ...p,
        rating: Math.min(99, p.rating + 1),
        potential: Math.max(p.potential || 88, Math.min(99, p.rating + 2)),
        pace: Math.min(99, p.pace + 1),
        passing: Math.min(99, p.passing + 1),
        shooting: Math.min(99, p.shooting + 1),
        tackling: Math.min(99, p.tackling + 1),
        morale: Math.min(5, p.morale + 1),
      }));
      squadsByClubRef.current[userClubRef.current.id] = next;
      return next;
    });
    recordAchievementProgress('ACH_TRAINING_GURU', 1);
    gameAudio.playLevelUpStinger();
    setStatusMessage(
      `⬆️ WHOLE-SQUAD UPGRADE COMPLETE! All 16 ${userClubRef.current.name} players gained +1 OVR & +1 All Attributes!`,
    );
  }, [clubCredits, recordAchievementProgress]);

  const handleUpgradePositionLine = useCallback(
    (pos: PositionRole) => {
      const cost = 120;
      if (clubCredits < cost) {
        gameAudio.playErrorBuzz();
        setStatusMessage(
          `Insufficient Club Credits! Need ${cost} CR to upgrade your ${pos} Unit Line (+1 OVR).`,
        );
        return;
      }
      setClubCredits((c) => c - cost);
      setUserSquad((prev) => {
        const next = sanitizeSquad([...prev], userClubRef.current).map((p) => {
          if (p.position !== pos) return p;
          return {
            ...p,
            rating: Math.min(99, p.rating + 1),
            potential: Math.max(p.potential || 88, Math.min(99, p.rating + 2)),
            pace: Math.min(99, p.pace + 1),
            passing:
              pos === 'MID' || pos === 'GK'
                ? Math.min(99, p.passing + 2)
                : Math.min(99, p.passing + 1),
            shooting:
              pos === 'FWD' || pos === 'MID'
                ? Math.min(99, p.shooting + 2)
                : p.shooting,
            tackling:
              pos === 'DEF' || pos === 'GK'
                ? Math.min(99, p.tackling + 2)
                : p.tackling,
          };
        });
        squadsByClubRef.current[userClubRef.current.id] = next;
        return next;
      });
      recordAchievementProgress('ACH_TRAINING_1', 1);
      gameAudio.playPowerupChime();
      setStatusMessage(
        `⬆️ ${pos} UNIT UPGRADED! Every ${pos} in ${userClubRef.current.name} gained +1 OVR & +2 Specialist Stats!`,
      );
    },
    [clubCredits, recordAchievementProgress],
  );

  // --- OPEN 50 POSITIONAL PLAYSTYLES MODAL OR EQUIP UP TO 3 PLAYSTYLE BADGES (150 CR) ---
  const handleUnlockOrCyclePlayStyleTrait = (playerIdx: number) => {
    setPlayStyleModalPlayerIdx(playerIdx);
    gameAudio.playCrispClick();
  };

  const handleAssignPlayStyleToPlayer = useCallback(
    (playerIdx: number, traitId: string, slotIndex: 0 | 1 | 2) => {
      const targetPlayer = userSquadRef.current[playerIdx];
      if (!targetPlayer) return;
      const curList = [...(targetPlayer.playStyles || [])];
      const alreadyHasTrait = curList.includes(traitId);
      const traitCost = alreadyHasTrait ? 0 : 150;
      if (clubCredits < traitCost) {
        gameAudio.playErrorBuzz();
        setStatusMessage(
          `Need ${traitCost} CR to equip a new Positional PlayStyle Badge from the 50-Badge Catalog!`,
        );
        return;
      }
      const spec = getPlayStyleTraitSpec(traitId);
      if (traitCost > 0) {
        setClubCredits((c) => c - traitCost);
      }
      setUserSquad((prev) => {
        const next = sanitizeSquad([...prev], userClubRef.current);
        const p = next[playerIdx];
        if (p) {
          const slots: string[] = [
            p.playStyles?.[0] || p.playStyleTrait || '',
            p.playStyles?.[1] || p.secondaryPlayStyleTrait || '',
            p.playStyles?.[2] || p.tertiaryPlayStyleTrait || '',
          ];
          // Remove traitId if it was in another slot to prevent duplicates
          for (let i = 0; i < 3; i++) {
            if (slots[i] === traitId && i !== slotIndex) {
              slots[i] = '';
            }
          }
          slots[slotIndex] = traitId;
          const cleanPlayStyles = slots.filter(Boolean).slice(0, 3);
          next[playerIdx] = {
            ...p,
            playStyles: cleanPlayStyles,
            playStyleTrait: cleanPlayStyles[0],
            secondaryPlayStyleTrait: cleanPlayStyles[1],
            tertiaryPlayStyleTrait: cleanPlayStyles[2],
            rating: traitCost > 0 ? Math.min(99, p.rating + 1) : p.rating,
          };
          const ent = pitchPlayersRef.current.find(
            (e) => e.team === 'HOME' && e.slotIndex === playerIdx,
          );
          if (ent) {
            ent.squadPlayer = next[playerIdx];
          }
          if (p.isCustomLegend) {
            setCustomLegend((leg) => ({
              ...leg,
              playStyles: [
                cleanPlayStyles[0] || leg.playStyles[0],
                cleanPlayStyles[1] || leg.playStyles[1],
                cleanPlayStyles[2] || leg.playStyles[2],
              ],
            }));
          }
        }
        squadsByClubRef.current[userClubRef.current.id] = next;
        return next;
      });
      gameAudio.playPowerupChime();
      setStatusMessage(
        `#${targetPlayer.shirtNumber} ${targetPlayer.fullName} equipped ${spec?.icon || '★'} #${spec?.number || ''} ${spec?.name || traitId} in Slot #${slotIndex + 1}${traitCost > 0 ? ' (+1 OVR)' : ''}!`,
      );
    },
    [clubCredits],
  );

  const handleEquipPlayStyleFromModal = (
    traitId: string,
    slotIndex: 0 | 1 | 2,
  ) => {
    if (playStyleModalPlayerIdx === null) return;
    handleAssignPlayStyleToPlayer(playStyleModalPlayerIdx, traitId, slotIndex);
  };

  // --- COMMERCIAL SPONSORSHIP CONTRACTS & STAKEHOLDER RELATIONS HANDLERS ---
  const handleTriggerStakeholderAction = useCallback(
    (target: 'PRESS' | 'INVESTORS' | 'HOLDERS') => {
      const curMd = gameStateRef.current.level;
      const rel = stakeholderRelationsRef.current;
      if (target === 'PRESS') {
        if (rel.lastMediaActionMd === curMd) {
          gameAudio.playErrorBuzz();
          return;
        }
        setStakeholderRelations((prev) => ({
          ...prev,
          pressApproval: Math.min(100, prev.pressApproval + 15),
          lastMediaActionMd: curMd,
        }));
        setClubCredits((c) => c + 600);
        gameAudio.playCoinPickup();
        setStatusMessage(
          '🎤 Held Media Day & Ad Shoot! +15% Press Approval & +600 CR Broadcast Appearance Payout!',
        );
      } else if (target === 'INVESTORS') {
        if (rel.lastInvestorActionMd === curMd) {
          gameAudio.playErrorBuzz();
          return;
        }
        setStakeholderRelations((prev) => ({
          ...prev,
          investorApproval: Math.min(100, prev.investorApproval + 15),
          lastInvestorActionMd: curMd,
        }));
        setClubCredits((c) => c + 800);
        gameAudio.playCoinPickup();
        setStatusMessage(
          '📈 Presented Stadium ROI to Club Investors! +15% Investor Approval & +800 CR Capital Injection!',
        );
      } else {
        if (rel.lastHoldersActionMd === curMd) {
          gameAudio.playErrorBuzz();
          return;
        }
        setStakeholderRelations((prev) => ({
          ...prev,
          holdersApproval: Math.min(100, prev.holdersApproval + 15),
          lastHoldersActionMd: curMd,
        }));
        setClubCredits((c) => c + 700);
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            morale: Math.min(5, p.morale + 1),
          })),
        );
        gameAudio.playPowerupChime();
        setStatusMessage(
          '🏟️ Hosted Open Training Day for Nation Holders! +15% Holders Approval, +700 CR Heritage Grant & Squad Morale Boosted!',
        );
      }
    },
    [],
  );

  const handleSignOrEquipSponsor = useCallback(
    (sponsor: SponsorContractSpec) => {
      const rel = stakeholderRelationsRef.current;
      const alreadySigned = rel.signedSponsorIds.includes(sponsor.id);
      if (alreadySigned) {
        setStakeholderRelations((prev) => ({
          ...prev,
          activeBannerSponsorId: sponsor.id,
        }));
        gameAudio.playConfirmSelect();
        setStatusMessage(
          `📺 Equipped ${sponsor.icon} ${sponsor.brandName} on your 2D Stadium Perimeter LED Ad-Boards!`,
        );
        return;
      }

      if (
        rel.pressApproval < sponsor.reqPressApproval ||
        rel.investorApproval < sponsor.reqInvestorApproval ||
        rel.holdersApproval < sponsor.reqHoldersApproval
      ) {
        gameAudio.playErrorBuzz();
        setStatusMessage(
          `Cannot sign ${sponsor.brandName} yet! (${sponsor.requirementLabel})`,
        );
        return;
      }

      setStakeholderRelations((prev) => ({
        ...prev,
        signedSponsorIds: prev.signedSponsorIds.includes(sponsor.id)
          ? prev.signedSponsorIds
          : [...prev.signedSponsorIds, sponsor.id],
        activeBannerSponsorId: sponsor.id,
        investorApproval: Math.min(100, prev.investorApproval + 8),
        pressApproval: Math.min(100, prev.pressApproval + 5),
      }));
      setClubCredits((c) => c + sponsor.signingAdvanceCr);
      gameAudio.playVictoryFanfare();
      setStatusMessage(
        `✍️ SPONSORSHIP SIGNED! ${sponsor.icon} ${sponsor.brandName} paid +${sponsor.signingAdvanceCr.toLocaleString()} CR Advance (+${sponsor.perMatchCr} CR/Match + ${sponsor.clauseTitle})!`,
      );
    },
    [],
  );

  // --- MODE 10 (SOCIAL), MODE 13 (BOARDROOM DILEMMAS) & MODE 15 (TROPHIES) HANDLERS ---
  const handleReplyToFeedPost = useCallback(
    (
      post: LiveFootyFeedPostSpec,
      replyType: 'SPICY' | 'CLASSY' | 'MONETIZE' | 'RATIO_FIGHT',
    ) => {
      if (repliedFeedPostIds[post.id]) return;
      const grindCount = Object.keys(repliedFeedPostIds).length;
      const grindMult = 1 + Math.min(1.0, grindCount * 0.05);
      if (replyType === 'RATIO_FIGHT') {
        const gainFans = Math.round(post.spicyFollowersGain * 1.75 * grindMult);
        const gainCr = Math.round(300 * grindMult);
        setClubFollowers((f) => f + gainFans);
        setClubCredits((c) => c + gainCr);
        setStakeholderRelations((prev) => ({
          ...prev,
          pressApproval: clamp(prev.pressApproval - 6, 0, 100),
        }));
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            morale: Math.min(5, p.morale + 1),
          })),
        );
        const summary = `⚔️ Ratio & Fight Back (+${formatCompactFollowers(gainFans)} Fans • +${gainCr} CR • +1 Morale • -6% Press)`;
        setRepliedFeedPostIds((prev) => ({ ...prev, [post.id]: summary }));
        setSharedFlexBanner(`RATIO WAR WON ON FOOTYFEED: ${summary}`);
        recordAchievementProgress('ACH_RATIO_WAR_CHAMP', 1);
        setCustomLegend((prev) => {
          const rel = prev.relationships || { boss: 62, teammates: 62, fans: 58, lifestyle: 55 };
          return {
            ...prev,
            relationships: {
              ...rel,
              fans: clamp(rel.fans + 6, 0, 100),
              teammates: clamp(rel.teammates - 3, 0, 100),
            },
          };
        });
      } else if (replyType === 'SPICY') {
        const gainFans = Math.round(post.spicyFollowersGain * grindMult);
        const gainCr = Math.round(150 * grindMult);
        setClubFollowers((f) => f + gainFans);
        setClubCredits((c) => c + gainCr);
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            morale: Math.min(5, p.morale + 1),
          })),
        );
        const summary = `🔥 Spicy Clap Back (+${formatCompactFollowers(gainFans)} Followers & +${gainCr} CR Match Hype)`;
        setRepliedFeedPostIds((prev) => ({ ...prev, [post.id]: summary }));
        setSharedFlexBanner(`TRENDING ON FOOTYFEED: ${summary}`);
      } else if (replyType === 'CLASSY') {
        setClubFollowers((f) => f + 15000);
        setStakeholderRelations((prev) => ({
          ...prev,
          pressApproval: clamp(prev.pressApproval + 8, 0, 100),
          investorApproval: clamp(prev.investorApproval + 8, 0, 100),
        }));
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            morale: Math.min(5, p.morale + 1),
          })),
        );
        const summary =
          '🤝 Classy PR Salute (+8% Press & Sponsor Approval • +1 Morale)';
        setRepliedFeedPostIds((prev) => ({ ...prev, [post.id]: summary }));
        setSharedFlexBanner(`OFFICIAL PR SALUTE PRAISED ON FOOTYFEED!`);
      } else {
        const rev = Math.round(
          computeCreatorMonetizePayout(clubFollowers) * grindMult,
        );
        const gainFans = Math.round(18000 * grindMult);
        setClubCredits((c) => c + rev);
        setClubFollowers((f) => f + gainFans);
        const summary = `🎬 Monetized Highlight Reel (+${rev} CR Creator Revenue & +${formatCompactFollowers(gainFans)} Followers)`;
        setRepliedFeedPostIds((prev) => ({ ...prev, [post.id]: summary }));
        setSharedFlexBanner(summary);
      }
      recordAchievementProgress('ACH_VIRAL_BANTER', 1);
      recordAchievementProgress('ACH_VIRAL_5', 1);
      gameAudio.playPowerupChime();
    },
    [clubFollowers, recordAchievementProgress, repliedFeedPostIds],
  );

  const handleResolveSocialScenario = useCallback(
    (scenario: SocialDramaScenarioSpec, choice: SocialScenarioChoiceSpec) => {
      if (resolvedSocialScenarioIds[scenario.id]) return;
      if (
        choice.creditsDelta < 0 &&
        clubCredits < Math.abs(choice.creditsDelta)
      ) {
        gameAudio.playErrorBuzz();
        return;
      }
      setClubFollowers((f) => Math.max(1000, f + choice.followersDelta));
      if (choice.creditsDelta !== 0) {
        setClubCredits((c) => Math.max(0, c + choice.creditsDelta));
      }
      setStakeholderRelations((prev) => ({
        ...prev,
        pressApproval: clamp(prev.pressApproval + choice.pressDelta, 10, 100),
        investorApproval: clamp(
          prev.investorApproval + choice.investorDelta,
          10,
          100,
        ),
        holdersApproval: clamp(
          prev.holdersApproval + choice.holdersDelta,
          10,
          100,
        ),
      }));
      if (choice.moraleDelta !== 0 || choice.staminaDelta !== 0) {
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            morale: clamp(p.morale + choice.moraleDelta, 1, 5),
            stamina: clamp(p.stamina + choice.staminaDelta, 25, 100),
          })),
        );
      }
      const summary = `${choice.icon} ${choice.label} (${choice.effectSummary})`;
      setResolvedSocialScenarioIds((prev) => ({
        ...prev,
        [scenario.id]: summary,
      }));
      setSharedFlexBanner(
        `SCENARIO #${scenario.number} RESOLVED: ${summary}`,
      );
      recordAchievementProgress('ACH_VIRAL_BANTER', 1);
      recordAchievementProgress('ACH_VIRAL_5', 1);
      gameAudio.playCoinPickup();
    },
    [clubCredits, recordAchievementProgress, resolvedSocialScenarioIds],
  );

  const handleSelectHeatTalkResponse = useCallback(
    (
      scenario: PreMatchHeatScenarioSpec,
      option: HeatTalkResponseOptionSpec,
    ) => {
      const curMd = gameStateRef.current.level;
      const opp = opponentClubRef.current;
      const shortBadgeMap = {
        GUARANTEE_WIN: '🔥 +8% Shot & +1,500 CR Bet',
        MIND_GAME_TRAP: '🧠 -5% Rival Def & +10% Space',
        UNDERDOG_SIEGE: '🛡️ +10% Grit & -15% Injury Risk',
        ICE_COLD_MIC_DROP: '😎 +6% Finishing & +400 CR',
      } as const;

      const buff: ActiveHeatTalkBuffState = {
        scenarioId: scenario.id,
        choiceId: option.id,
        matchday: curMd,
        opponentClubId: opp.id,
        label: `${option.icon} ${option.shortTitle} (${option.effectSummary})`,
        shortBadge: shortBadgeMap[option.id],
        shotPowerBonusPct: option.shotPowerBonusPct,
        rivalDefenseDebuffPct: option.rivalDefenseDebuffPct,
        counterSpaceBonusPct: option.counterSpaceBonusPct,
        staminaGritBonusPct: option.staminaGritBonusPct,
        moraleBonus: option.moraleBonus,
        injuryRiskReducePct: option.injuryRiskReducePct,
        winBonusCr: option.winBonusCr,
        lossPressPenalty: option.lossPressPenalty,
      };

      setActiveHeatTalkBuff(buff);
      setHeatTalkRepliedLevel(curMd);
      setHeatTalkBoostLabel(buff.shortBadge);
      setClubFollowers((f) => f + option.followersDelta);
      if (option.immediateCreditsDelta > 0) {
        setClubCredits((c) => c + option.immediateCreditsDelta);
      }
      setStakeholderRelations((prev) => ({
        ...prev,
        pressApproval: clamp(prev.pressApproval + option.pressDelta, 10, 100),
        investorApproval: clamp(
          prev.investorApproval + option.investorDelta,
          10,
          100,
        ),
        holdersApproval: clamp(
          prev.holdersApproval + option.holdersDelta,
          10,
          100,
        ),
      }));
      if (option.moraleBonus > 0 || option.staminaGritBonusPct > 0) {
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            morale: clamp(p.morale + option.moraleBonus, 1, 5),
            stamina:
              option.staminaGritBonusPct > 0
                ? clamp(p.stamina + 5, 25, 100)
                : p.stamina,
          })),
        );
      }
      setHomeCoachUiState({
        animState:
          option.id === 'GUARANTEE_WIN'
            ? 'SHOUTING'
            : option.id === 'MIND_GAME_TRAP'
              ? 'GALAXY_BRAIN'
              : 'POINTING',
        bubble: option.quoteLabel.replace(/"/g, '').toUpperCase(),
      });
      setAwayCoachUiState({
        animState: 'FRUSTRATED',
        bubble: 'WAIT TILL KICK-OFF!',
      });

      const banner = `🎙️ HEAT TALK LOCKED vs ${opp.code}: ${option.icon} ${option.shortTitle} (${buff.shortBadge})`;
      setSharedFlexBanner(banner);
      setStatusMessage(banner);
      recordAchievementProgress('ACH_CLAPBACK_KING', 1);
      recordAchievementProgress('ACH_CLAPBACK_5', 1);
      recordAchievementProgress('ACH_VIRAL_BANTER', 1);
      gameAudio.playPowerupChime();
    },
    [recordAchievementProgress],
  );

  const handleResolveBoardroomScenario = useCallback(
    (scenario: BoardroomScenarioSpec, choice: BoardroomChoiceSpec) => {
      if (resolvedBoardroomIds[scenario.id]) return;
      if (
        choice.creditsDelta < 0 &&
        clubCredits < Math.abs(choice.creditsDelta)
      ) {
        gameAudio.playErrorBuzz();
        return;
      }
      if (choice.creditsDelta !== 0) {
        setClubCredits((c) => Math.max(0, c + choice.creditsDelta));
      }
      if (choice.followersDelta) {
        setClubFollowers((f) => Math.max(1000, f + choice.followersDelta));
      }
      setStakeholderRelations((prev) => ({
        ...prev,
        pressApproval: clamp(prev.pressApproval + choice.pressDelta, 10, 100),
        investorApproval: clamp(
          prev.investorApproval + choice.investorDelta,
          10,
          100,
        ),
        holdersApproval: clamp(
          prev.holdersApproval + choice.holdersDelta,
          10,
          100,
        ),
      }));
      if (choice.staminaDelta !== 0 || choice.moraleDelta !== 0) {
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            stamina: clamp(p.stamina + choice.staminaDelta, 25, 100),
            morale: clamp(p.morale + choice.moraleDelta, 1, 5),
          })),
        );
      }
      if (choice.nextMatchGoalClause) {
        setActiveBoardroomGoalClause(choice.nextMatchGoalClause);
      }
      const summary = `${choice.icon} ${choice.label} (${choice.effectSummary})`;
      setResolvedBoardroomIds((prev) => ({ ...prev, [scenario.id]: summary }));
      setStatusMessage(
        `📋 Boardroom Dilemma #${scenario.number} Resolved: ${summary}`,
      );
      gameAudio.playPowerupChime();
    },
    [clubCredits, resolvedBoardroomIds],
  );

  const handleClaimAchievementReward = useCallback(
    (achId: string, rewardCr: number, title: string) => {
      if (claimedAchievementIds.includes(achId)) return;
      setClaimedAchievementIds((prev) => [...prev, achId]);
      setClubCredits((c) => c + rewardCr);
      setStatusMessage(
        `🎁 Claimed Milestone "${title}" Reward: +${rewardCr.toLocaleString()} CR added to Club Treasury!`,
      );
      gameAudio.playCoinPickup();
    },
    [claimedAchievementIds],
  );

  const handleClaimLegacyReward = useCallback(
    (legacy: DynastyLegacyScenarioSpec) => {
      if (claimedLegacyIds.includes(legacy.id)) return;
      setClaimedLegacyIds((prev) => [...prev, legacy.id]);
      setClubCredits((c) => c + legacy.rewardCredits);
      setGameState((gs) => ({
        ...gs,
        score: gs.score + legacy.rewardPts,
      }));
      setStatusMessage(
        `👑 DYNASTY LEGACY #${legacy.number} IMMORTALIZED! Claimed +${legacy.rewardCredits.toLocaleString()} CR & +${legacy.rewardPts.toLocaleString()} Hall-of-Fame PTS!`,
      );
      gameAudio.playVictoryFanfare();
    },
    [claimedLegacyIds],
  );

  // --- BUY OR EQUIP CUSTOM ARCHITECTURAL STADIUM (8 TIERS) ---
  const handleBuyOrEquipStadium = (stad: BuyableStadiumSpec) => {
    const isOwned =
      stad.priceCredits === 0 || ownedStadiumIds.includes(stad.id);
    if (isOwned) {
      setEquippedStadiumId(stad.id);
      gameAudio.playConfirmSelect();
      setStatusMessage(
        `Equipped ${stad.icon} ${stad.name} (Capacity ${stad.capacity.toLocaleString()} • +${stad.gateBonusCr} CR Home Gate Bonus/match)!`,
      );
      return;
    }
    const hasDiscount = commercialPayoutRef.current.hasInvestorUpgradeDiscount;
    const effectivePrice = hasDiscount
      ? Math.round(stad.priceCredits * 0.85)
      : stad.priceCredits;
    if (clubCredits < effectivePrice) {
      gameAudio.playErrorBuzz();
      setStatusMessage(
        `Insufficient Club Credits! Need ${effectivePrice.toLocaleString()} CR${hasDiscount ? ' (-15% Investor Discount)' : ''} to purchase ${stad.name}.`,
      );
      return;
    }
    setClubCredits((c) => c - effectivePrice);
    setOwnedStadiumIds((prev) =>
      prev.includes(stad.id) ? prev : [...prev, stad.id],
    );
    setEquippedStadiumId(stad.id);
    setStakeholderRelations((prev) => ({
      ...prev,
      investorApproval: Math.min(100, prev.investorApproval + 10),
      holdersApproval: Math.min(100, prev.holdersApproval + 6),
    }));
    recordAchievementProgress('ACH_SPORTS_SCIENCE', 1);
    gameAudio.playVictoryFanfare();
    setStatusMessage(
      `🏟️ STADIUM ACQUIRED! Purchased & equipped ${stad.icon} ${stad.name} for ${effectivePrice.toLocaleString()} CR (${stad.capacity.toLocaleString()} Cap • ${stad.pitchBuffLabel})!`,
    );
  };

  // --- HEAD COACH STRATEGY FOCUS SWITCH & MASTERY UPGRADE (LV 1..5) ---
  const handleSwitchCoachArchetype = (arch: CoachArchetype) => {
    setCoachArchetypeOverride(arch);
    const prof = getCoachStrategyProfile(arch);
    gameAudio.playConfirmSelect();
    setStatusMessage(
      `Coach ${userClub.coach.name} switched tactical focus to ${prof.icon} ${prof.title} (${prof.summaryLine})!`,
    );
  };

  const handleUpgradeCoachMastery = () => {
    if (coachMasteryLevel >= 5) {
      gameAudio.playCrispClick();
      return;
    }
    const cost = coachMasteryLevel * 250;
    if (clubCredits < cost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(
        `Need ${cost} CR to upgrade Head Coach Mastery to Level ${coachMasteryLevel + 1}/5!`,
      );
      return;
    }
    const nextLv = Math.min(5, coachMasteryLevel + 1);
    setClubCredits((c) => c - cost);
    setCoachMasteryLevel(nextLv);
    gameAudio.playLevelUpStinger();
    setStatusMessage(
      `⬆️ Head Coach ${userClub.coach.name} Mastery upgraded to Level ${nextLv}/5 (+${(nextLv - 1) * 5}% Leadership Bonus amplification)!`,
    );
  };

  // --- PROMISING YOUTH ACADEMY WONDERKIDS SCOUTING DECK (3 HOMETOWN YOUNGSTERS AGES 16-18) ---
  const youthWonderkids = useMemo(
    () =>
      generateYouthAcademyWonderkids(
        userClub,
        seasonNumber,
        clubFacilities.youthLabLevel,
        coachArchetypeOverride || userClub.coach.archetype,
        youthIntakeSeed,
      ),
    [
      userClub,
      seasonNumber,
      clubFacilities.youthLabLevel,
      coachArchetypeOverride,
      youthIntakeSeed,
    ],
  );

  const handleRefreshTransferMarket = () => {
    const nextSeed = marketRefreshSeed + 1;
    setMarketRefreshSeed(nextSeed);
    setTransferTargets(
      generateTransferMarketTargets(
        userClub.tier,
        seasonNumber,
        clubFacilities.youthLabLevel,
        nextSeed,
      ),
    );
    setSpotlightTransferIdx(0);
    gameAudio.playConfirmSelect();
    setStatusMessage(
      `🌍 Refreshed Global Scouting Network! All ${TRANSFER_MARKET.length} stars across 6 Confederations updated with live scouting reports!`,
    );
  };

  const handleRefreshYouthIntake = () => {
    const isFreeThisMd = lastFreeYouthScoutMd !== gameState.level;
    const refreshCost = isFreeThisMd ? 0 : 150;
    if (!isFreeThisMd && clubCredits < refreshCost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(
        `Need ${refreshCost} CR for an extra Global Youth Scout dispatch this matchday!`,
      );
      return;
    }
    if (refreshCost > 0) {
      setClubCredits((c) => c - refreshCost);
    }
    setLastFreeYouthScoutMd(gameState.level);
    setYouthIntakeSeed((s) => s + 1);
    setSpotlightTransferIdx(0);
    gameAudio.playConfirmSelect();
    setStatusMessage(
      `🔭 Global Youth Scouts returned with a fresh 24-Wonderkid Class (Ages 16–19, up to 97 POT) across all 6 World Scouting Camps!`,
    );
  };

  // --- TIER 3: UPGRADE CLUB FACILITY (LEVELS 1 TO 5) ---
  const handleUpgradeClubFacility = (
    facilityId: ClubFacilityId,
    cost: number,
  ) => {
    const curLv = clubFacilities[facilityId] || 1;
    if (curLv >= 5) return;
    const hasDiscount = commercialPayoutRef.current.hasInvestorUpgradeDiscount;
    const effectiveCost = hasDiscount ? Math.round(cost * 0.85) : cost;
    if (clubCredits < effectiveCost) {
      gameAudio.playErrorBuzz();
      setStatusMessage(
        `Insufficient Club Credits! Need ${effectiveCost} CR${hasDiscount ? ' (-15% Investor Discount)' : ''} to upgrade this facility to Level ${curLv + 1}.`,
      );
      return;
    }
    const nextLv = Math.min(5, curLv + 1);
    const spec = CLUB_FACILITIES_CATALOG.find((f) => f.id === facilityId);
    setClubCredits((c) => c - effectiveCost);
    setStakeholderRelations((prev) => ({
      ...prev,
      investorApproval: Math.min(100, prev.investorApproval + 6),
    }));
    setClubFacilities((prev) => {
      const updated = { ...prev, [facilityId]: nextLv };
      if (facilityId === 'youthLabLevel') {
        setTransferTargets(
          generateTransferMarketTargets(
            userClubRef.current.tier,
            seasonNumber,
            nextLv,
          ),
        );
      }
      return updated;
    });
    recordAchievementProgress('ACH_SPORTS_SCIENCE', 1);
    gameAudio.playLevelUpStinger();
    setStatusMessage(
      `Upgraded ${spec?.title || facilityId} to Level ${nextLv}/5! (${spec?.effectPerLevelText(nextLv) || ''})`,
    );
  };

  // --- TIER 1: RESOLVE HALFTIME STICKMAN DRESSING ROOM TEAM TALK (45') ---
  const handleSelectHalftimeTalk = useCallback(
    (talkId: HalftimeTeamTalkId) => {
      const spec =
        HALFTIME_TEAM_TALKS_CATALOG.find((t) => t.id === talkId) ||
        HALFTIME_TEAM_TALKS_CATALOG[0];
      setIsHalftimeModalOpen(false);
      isHalftimeModalOpenRef.current = false;
      setActiveHalftimeTalkLabel(`${spec.icon} ${spec.title}`);

      // VoltEdge Isotonic Energy Sponsor grants +5% extra Halftime Stamina Recovery to all Home players!
      if (commercialPayoutRef.current.hasVoltEdgeStaminaBuff) {
        pitchPlayersRef.current.forEach((p) => {
          if (p.team === 'HOME') {
            p.stamina = Math.min(100, p.stamina + 5);
          }
        });
      }

      if (talkId === 'PASSION_PRIDE') {
        halftimeBuffRef.current = {
          talkId,
          shotAndPressBoost: 1.06,
          passAndInterceptBoost: 1.06,
          defenseAndGkBoost: 1.06,
          expiresAtMinute: 90,
        };
        pitchPlayersRef.current.forEach((p) => {
          if (p.team === 'HOME') {
            p.stamina = Math.min(100, p.stamina + 12);
            p.boostTimer = 10;
          }
        });
        setUserSquad((prev) =>
          sanitizeSquad(prev, userClubRef.current).map((p) => ({
            ...p,
            stamina: Math.min(100, p.stamina + 12),
            morale: Math.min(5, p.morale + 1),
          })),
        );
      } else if (talkId === 'HAIRDRYER_TREATMENT') {
        halftimeBuffRef.current = {
          talkId,
          shotAndPressBoost: 1.15,
          passAndInterceptBoost: 1.04,
          defenseAndGkBoost: 1.0,
          expiresAtMinute: 70, // 25 match minutes from 45'
        };
        pitchPlayersRef.current.forEach((p) => {
          if (p.team === 'HOME') {
            p.boostTimer = 12;
          }
        });
      } else if (talkId === 'TACTICAL_CHALKBOARD') {
        halftimeBuffRef.current = {
          talkId,
          shotAndPressBoost: 1.04,
          passAndInterceptBoost: 1.15,
          defenseAndGkBoost: 1.08,
          expiresAtMinute: 90,
        };
      } else {
        halftimeBuffRef.current = {
          talkId,
          shotAndPressBoost: 1.0,
          passAndInterceptBoost: 1.05,
          defenseAndGkBoost: 1.18,
          expiresAtMinute: 90,
        };
      }

      coachesRef.current.home.animState = spec.coachPose;
      coachesRef.current.home.stateTimer = 4.5;
      coachesRef.current.home.shoutBubble = spec.coachBubble;
      setHomeCoachUiState({
        animState: spec.coachPose,
        bubble: spec.coachBubble,
      });

      setCommentaryTicker(
        `45' HALFTIME TEAM TALK: Coach ${userClubRef.current.coach.name} delivers ${spec.title} — ${spec.effectSummary}!`,
      );
      dualCommentary.speakHalftimeTeamTalk(
        buildBanterContext({ minute: 45 }),
        talkId,
      );
    },
    [buildBanterContext],
  );

  // --- TIER 2: RESOLVE FREEZE-FRAME HERO MOMENT (1-ON-1 BREAKAWAY DECISION) ---
  const handleResolveHeroMoment = useCallback(
    (choiceId: HeroMomentChoiceId) => {
      const hm = activeHeroMomentRef.current;
      if (!hm.active) return;

      setActiveHeroMoment((prev) => ({ ...prev, active: false }));
      activeHeroMomentRef.current = { ...hm, active: false };
      tacticalActionTriggeredRef.current = true;
      heroMomentCooldownRef.current = 18;

      const players = pitchPlayersRef.current;
      const ball = ballRef.current;
      const carrier =
        players.find((p) => p.id === hm.carrierId) ||
        players.find((p) => p.team === 'HOME' && p.slotIndex === 9) ||
        players[9];
      const support =
        players.find((p) => p.id === hm.supportTeammateId) ||
        players.find((p) => p.team === 'HOME' && p.slotIndex === 8) ||
        carrier;

      if (!carrier) return;

      const carrierTrait = carrier.squadPlayer.playStyleTrait;
      const baseShotSkill = carrier.squadPlayer.shooting / 100;
      const conversionRoll = Math.random();

      // Calculate high conversion chance with PlayStyle synergy
      let goalThreshold = 0.72;
      if (choiceId === 'FINESSE_TOP_BINS') {
        goalThreshold =
          0.74 +
          (carrierTrait === 'CANNON_SHOT' ? 0.14 : 0) +
          (baseShotSkill - 0.75) * 0.25;
      } else if (choiceId === 'SWEAT_SQUARE_PASS') {
        goalThreshold =
          0.78 +
          (carrierTrait === 'TIKI_TAKA_MAESTRO' ? 0.12 : 0);
      } else {
        goalThreshold =
          0.7 +
          (carrierTrait === 'SPEED_DEMON' ? 0.15 : 0);
      }

      const isGoalScored = conversionRoll < clamp(goalThreshold, 0.65, 0.93);
      const scorerEntity =
        choiceId === 'SWEAT_SQUARE_PASS' && support ? support : carrier;
      const scorerName = isCleanNameToken(scorerEntity.squadPlayer?.fullName)
        ? scorerEntity.squadPlayer.fullName
        : isCleanNameToken(scorerEntity.squadPlayer?.shortName)
          ? scorerEntity.squadPlayer.shortName
          : 'Star Striker';

      ball.ownerId = null;
      ball.isShot = true;
      ball.lastTouchTeam = 'HOME';
      ball.lastTouchPlayerName = scorerName;
      ball.lastPassFromX = carrier.x;
      ball.lastPassFromY = carrier.y;

      const mc = matchClockRef.current;
      const tel = matchTelemetryRef.current;
      mc.homeShots += 1;
      mc.homeXg = Number((mc.homeXg + 0.58).toFixed(2));
      tel.homeBigChances += 1;
      tel.homeShotsOnTarget += 1;
      if (choiceId === 'SWEAT_SQUARE_PASS' && carrier.id !== scorerEntity.id) {
        tel.lastHomeAssisterName =
          carrier.squadPlayer.shortName || carrier.squadPlayer.fullName;
        tel.lastHomeAssisterIsLegend = isLegendSquadPlayer(carrier.squadPlayer);
      }
      setHomeShots(mc.homeShots);
      setHomeXg(mc.homeXg);

      const curMin = Math.min(
        90,
        Math.floor(
          (mc.elapsedRealSeconds /
            Math.max(45, customMatchDurationRef.current)) *
          90,
        ),
      );

      if (isGoalScored) {
        liveInputTrackerRef.current.heroMomentsScored += 1;
        // Place ball cleanly into the net so the goal registers and replay captures the finish
        if (choiceId === 'SWEAT_SQUARE_PASS' && support) {
          support.x = PITCH_BOUNDS.right - 52;
          support.y = PITCH_BOUNDS.centerY + 26;
        }
        ball.x = PITCH_BOUNDS.right + 4;
        ball.y =
          choiceId === 'FINESSE_TOP_BINS'
            ? PITCH_BOUNDS.goalTop + 22
            : PITCH_BOUNDS.centerY + 14;
        ball.vx = 920;
        ball.vy = 0;

        if (choiceId === 'CHIP_DRIBBLE_KEEPER') {
          heroStyleBonusEarnedRef.current += 50;
          setClubCredits((c) => c + 50);
          setStatusMessage(
            `🔥 HERO MOMENT STYLE GOAL! ${scorerName} chipped the keeper for +50 CR Instant Style Bonus!`,
          );
        }
        // Credit assist on square pass
        if (choiceId === 'SWEAT_SQUARE_PASS' && carrier.id !== scorerEntity.id) {
          setUserSquad((prev) =>
            sanitizeSquad(prev, userClubRef.current).map((sp) =>
              sp.id === carrier.squadPlayer.id
                ? { ...sp, assists: (sp.assists || 0) + 1 }
                : sp,
            ),
          );
        }
      } else {
        // Saved by the keeper!
        const enemyGk = players.find(
          (gk) => gk.team === 'AWAY' && gk.slotIndex === 0,
        );
        if (enemyGk) {
          ball.ownerId = enemyGk.id;
          ball.lastTouchTeam = 'AWAY';
          ball.isShot = false;
          enemyGk.actionCooldown = 1.0;
        }
        tel.awayGkSaves += 1;
        gameAudio.playShieldBlock();
        gameAudio.playCrowdNearMissGasp();
      }

      dualCommentary.speakHeroMomentResolution(
        buildBanterContext({
          minute: curMin,
          actorName: scorerName,
        }),
        choiceId,
        isGoalScored,
      );
    },
    [buildBanterContext],
  );

  // --- START LIVE 2D MATCH ---
  const handleKickOffMatch = () => {
    if (gameStateRef.current.status === 'START') {
      setGameState((prev) => ({ ...prev, status: 'PLAYING' }));
      if (sdk) {
        sdk.startGame();
      }
    }
    // Ensure active tournament run has a live scheduled fixture (auto-restart if previous cup ended)
    let activeRun = tournamentRunRef.current;
    if (
      !activeRun ||
      activeRun.phase === 'TOURNAMENT_COMPLETE' ||
      activeRun.userStatus === 'ELIMINATED' ||
      activeRun.userClubId !== userClubRef.current.id ||
      normalizeTournamentId(activeRun.tournamentId) !==
      activeTournamentIdRef.current
    ) {
      activeRun = createTournamentRun(
        activeTournamentIdRef.current,
        userClubRef.current,
        seasonNumber,
      );
    }
    const scheduledOpponent = syncStateFromTournamentRun(
      activeRun,
      userClubRef.current,
    );
    setShowClubDossierModal(false);
    setIsHubMinimized(false);
    gameAudio.playLevelUpStinger();
    setHomeScore(0);
    setAwayScore(0);
    setMatchMinute(0);
    setHomePossession(50);
    setHomeShots(0);
    setAwayShots(0);
    setHomeXg(0);
    setAwayXg(0);
    setSubsUsed(0);
    setShoutCooldown(0);
    setActiveShoutText('');
    setActiveHalftimeTalkLabel('');
    setIsHalftimeModalOpen(false);
    isHalftimeModalOpenRef.current = false;
    setActiveHeroMoment((prev) => ({ ...prev, active: false }));
    activeHeroMomentRef.current = {
      ...activeHeroMomentRef.current,
      active: false,
    };
    heroMomentsCountRef.current = 0;
    heroMomentCooldownRef.current = 8;
    heroStyleBonusEarnedRef.current = 0;
    tacticalActionTriggeredRef.current = false;
    callForPassTimerRef.current = 0;
    setIsCallingForPassUi(false);
    pendingSimTelemetryRef.current = null;
    matchTelemetryRef.current = {
      homeShotsOnTarget: 0,
      awayShotsOnTarget: 0,
      homeBigChances: 0,
      awayBigChances: 0,
      homePassesAttempted: 1,
      homePassesCompleted: 1,
      awayPassesAttempted: 1,
      awayPassesCompleted: 1,
      homeTackles: 0,
      awayTackles: 0,
      homeGkSaves: 0,
      awayGkSaves: 0,
      homeCorners: 0,
      awayCorners: 0,
      homeFoulsOffsides: 0,
      awayFoulsOffsides: 0,
      homeDistanceUnits: 0,
      awayDistanceUnits: 0,
      pendingPassTeam: null,
      lastHomeAssisterName: '',
      lastHomeAssisterIsLegend: false,
      goalTimeline: [],
    };
    setLastMatchBonusSummary(null);
    replayRingBufferRef.current = [];
    halftimeBuffRef.current = {
      talkId: null,
      shotAndPressBoost: 1,
      passAndInterceptBoost: 1,
      defenseAndGkBoost: 1,
      expiresAtMinute: 90,
    };

    // Lock in Unified Pre-Match Battle Modifiers across all 14 game modes BEFORE entering Live Match!
    const liveBattleReport = preMatchBattleReportRef.current;
    lockedBattleModifiersRef.current = liveBattleReport.modifiers;
    liveInputTrackerRef.current = {
      wasInstantSim: false,
      frames1x2x: 1,
      frames4x: 0,
      wonPreMatchHardCounter:
        tacticalCounterEvalRef.current.verdict === 'HARD_COUNTER_ADVANTAGE',
      usedManualTactics: usedManualTacticsRef.current,
      shoutsCount: 0,
      midMatchAdaptations: 0,
      heroMomentsScored: 0,
    };

    // Track consecutive matches with the exact same formation + tactical philosophy
    const currentTacticSig = `${formationRef.current}__${tacticalPhilosophyRef.current}`;
    let nextSpamCount = 1;
    if (lastTacticSignatureRef.current === currentTacticSig) {
      nextSpamCount = consecutiveSameTacticCountRef.current + 1;
    }
    lastTacticSignatureRef.current = currentTacticSig;
    setConsecutiveSameTacticCount(nextSpamCount);
    consecutiveSameTacticCountRef.current = nextSpamCount;
    highPossessionStreakSecRef.current = 0;

    // If the user has spammed the exact same formation + tactic for 3+ matches in a row, AI scouts counter-lock early!
    if (nextSpamCount >= 3) {
      const hardCounter = getHardCounterTacticAndFormation(
        tacticalPhilosophyRef.current,
        formationRef.current,
      );
      setIsCounterLockedByAi(true);
      isCounterLockedByAiRef.current = true;
      setRivalTacticAlert(
        `📡 TACTICAL SCOUT COUNTER-LOCK (${nextSpamCount}x Same Tactic)! Rival Coach deployed ${hardCounter.family.icon} ${hardCounter.family.shortName} (${hardCounter.formation}) — Switch formation/philosophy to break their lock!`,
      );
    } else {
      setIsCounterLockedByAi(false);
      isCounterLockedByAiRef.current = false;
      setRivalTacticAlert('');
    }

    const chants = activeLangRef.current.commentary.crowdChants;
    matchClockRef.current = {
      elapsedRealSeconds: 0,
      homePossFrames: 1,
      awayPossFrames: 1,
      homeGoals: 0,
      awayGoals: 0,
      homeShots: 0,
      awayShots: 0,
      homeXg: 0,
      awayXg: 0,
      shoutCooldown: 0,
      activeShout: null,
      activeShoutTimer: 0,
      halftimeTriggered: false,
      kickoffPauseTimer: 1.6,
      shotGlobalCooldown: 1.2,
      crowdExcitement: 0.35,
      activeChantText: chants[0] || 'OLÉ! OLÉ!',
      chantSide: 'HOME',
      rivalShiftStage: 0,
      awayLiveFormation: scheduledOpponent.preferredFormation,
      awayLiveMentality: 'BALANCED',
    };

    coachesRef.current.home.animState = 'POINTING';
    coachesRef.current.home.stateTimer = 2.5;
    coachesRef.current.home.shoutBubble =
      activeLangRef.current.commentary.goalShoutBubble;
    coachesRef.current.away.animState = 'POINTING';
    coachesRef.current.away.stateTimer = 2.5;
    coachesRef.current.away.shoutBubble = 'PRESS HIGH!';

    spawn22PitchPlayers(
      userClubRef.current,
      scheduledOpponent,
      userSquadRef.current,
      formationRef.current,
      'HOME',
    );

    // Apply Active Next-Match Training Drill Starting Stamina Delta (Boost or Fatigue Trade-Off Penalty)
    const activeDrillSpec = getTrainingDrill12Spec(
      activeNextMatchDrillIdRef.current,
    );
    if (activeDrillSpec && activeDrillSpec.startingStaminaDelta !== 0) {
      pitchPlayersRef.current.forEach((pl) => {
        if (pl.team === 'HOME' && pl.slotIndex > 0) {
          pl.stamina = clamp(
            pl.stamina + activeDrillSpec.startingStaminaDelta,
            45,
            100,
          );
        }
      });
    }

    setCommentaryTicker(
      activeLangRef.current.commentary.kickoff(
        userClubRef.current.stadiumName,
        `${userClubRef.current.name} (${userClubRef.current.countryCode})`,
        `${scheduledOpponent.name} (${scheduledOpponent.countryCode})`,
      ),
    );
    setScreenMode('LIVE_MATCH');
    gameAudio.playCrowdCheerWave();
    dualCommentary.speakKickoff(
      buildBanterContext({
        minute: 1,
        homeScore: 0,
        awayScore: 0,
        homePossession: 50,
      }),
    );
  };

  // --- PRE-MATCH COACH HEAT TALK CLAPBACK ---
  const handleCoachHeatClapback = (idx: number) => {
    const clap =
      activeLang.heatTalk.clapbacks[idx] || activeLang.heatTalk.clapbacks[0];
    setHeatTalkRepliedLevel(gameState.level);
    setHeatTalkBoostLabel(clap.moraleBoost);
    setUserSquad((prev) =>
      sanitizeSquad(prev, userClub).map((p) => ({
        ...p,
        morale: Math.min(5, p.morale + 1),
      })),
    );
    setHomeCoachUiState({
      animState: idx === 0 ? 'SHOUTING' : idx === 1 ? 'GALAXY_BRAIN' : 'POINTING',
      bubble: clap.label.toUpperCase(),
    });
    setAwayCoachUiState({
      animState: 'FRUSTRATED',
      bubble: 'WAIT TILL KICK-OFF!',
    });
    recordAchievementProgress('ACH_CLAPBACK_KING', 1);
    recordAchievementProgress('ACH_CLAPBACK_5', 1);
    recordAchievementProgress('ACH_MAX_MORALE_XI', 1);
    gameAudio.playPowerupChime();
    setStakeholderRelations((prev) => ({
      ...prev,
      pressApproval: Math.min(100, prev.pressApproval + 8),
    }));
    setStatusMessage(
      `Press Conference Victory! ${clap.moraleBoost} & +8% Press Approval (Match Rewards: Win +1,200 CR | Draw +500 CR | Loss +150 CR)`,
    );
  };

  // --- INSTANT SIMULATE MATCHDAY (Uses Unified Pre-Match Battle Report OVR!) ---
  const handleInstantSimMatch = () => {
    if (gameStateRef.current.status === 'START') {
      setGameState((prev) => ({ ...prev, status: 'PLAYING' }));
      if (sdk) {
        sdk.startGame();
      }
    }
    let activeRun = tournamentRunRef.current;
    if (
      !activeRun ||
      activeRun.phase === 'TOURNAMENT_COMPLETE' ||
      activeRun.userStatus === 'ELIMINATED' ||
      activeRun.userClubId !== userClubRef.current.id ||
      normalizeTournamentId(activeRun.tournamentId) !==
      activeTournamentIdRef.current
    ) {
      activeRun = createTournamentRun(
        activeTournamentIdRef.current,
        userClubRef.current,
        seasonNumber,
      );
    }
    syncStateFromTournamentRun(activeRun, userClubRef.current);
    setShowClubDossierModal(false);
    gameAudio.playConfirmSelect();
    const battleRep = preMatchBattleReportRef.current;
    lockedBattleModifiersRef.current = battleRep.modifiers;
    liveInputTrackerRef.current = {
      wasInstantSim: true,
      frames1x2x: 0,
      frames4x: 0,
      wonPreMatchHardCounter:
        tacticalCounterEvalRef.current.verdict === 'HARD_COUNTER_ADVANTAGE',
      usedManualTactics: usedManualTacticsRef.current,
      shoutsCount: 0,
      midMatchAdaptations: 0,
      heroMomentsScored: 0,
    };
    const uOvr = battleRep.modifiers.homeEffectiveBattleOvr;
    const oOvr = battleRep.modifiers.awayEffectiveBattleOvr;
    const diff =
      (uOvr - oOvr + (playModeRef.current === 'CASUAL' ? 1.8 : 0)) / 6.5;

    // Realistic football goal distribution preserving World Superpower challenge
    const homeLambda = clamp(1.32 + diff * 0.48, 0.42, 2.75);
    const awayLambda = clamp(1.25 - diff * 0.48, 0.42, 2.65);
    const sampleGoals = (lam: number) => {
      const r = Math.random();
      if (r < 0.22 / lam) return 0;
      if (r < 0.58) return 1;
      if (r < 0.84) return Math.round(lam);
      if (r < 0.95) return Math.min(4, Math.round(lam) + 1);
      return Math.min(4, Math.round(lam) + 2);
    };

    const hG = sampleGoals(homeLambda);
    const aG = sampleGoals(awayLambda);

    const simStats = generateSimulatedMatchTelemetry({
      homeClub: userClubRef.current,
      awayClub: opponentClubRef.current,
      homeSquad: userSquadRef.current,
      homeBattleOvr: uOvr,
      awayBattleOvr: oOvr,
      homeGoals: hG,
      awayGoals: aG,
      passingStyle: passingStyleRef.current,
      pressingLine: pressingLineRef.current,
    });
    pendingSimTelemetryRef.current = simStats;

    // Credit simulated Home goals & assists to userSquad and Created Legend!
    if (hG > 0) {
      const homeEvents = simStats.goalTimeline.filter((e) => e.team === 'HOME');
      setUserSquad((prev) => {
        const clean = sanitizeSquad([...prev], userClubRef.current);
        let legendGoalsSim = 0;
        homeEvents.forEach((ev) => {
          const sIdx = clean.findIndex(
            (sp) =>
              sp.fullName === ev.scorerName || sp.shortName === ev.scorerName,
          );
          const targetIdx = sIdx >= 0 ? sIdx : 9;
          if (clean[targetIdx]) {
            if (isLegendSquadPlayer(clean[targetIdx])) {
              legendGoalsSim += 1;
            }
            clean[targetIdx] = {
              ...clean[targetIdx],
              goals: (clean[targetIdx].goals || 0) + 1,
            };
          }
          if (ev.assistName) {
            const aIdx = clean.findIndex(
              (sp) => sp.shortName === ev.assistName,
            );
            if (aIdx >= 0 && clean[aIdx]) {
              clean[aIdx] = {
                ...clean[aIdx],
                assists: (clean[aIdx].assists || 0) + 1,
              };
            }
          }
        });
        if (legendGoalsSim > 0) {
          setCustomLegend((leg) => ({
            ...leg,
            careerGoals: leg.careerGoals + legendGoalsSim,
            skillPoints: leg.skillPoints + legendGoalsSim,
          }));
        }
        return clean;
      });
    }

    setHomeScore(hG);
    setAwayScore(aG);
    setHomeShots(simStats.homeShots);
    setAwayShots(simStats.awayShots);
    setHomePossession(simStats.homePossessionPct);
    setHomeXg(simStats.homeXg);
    setAwayXg(simStats.awayXg);

    matchClockRef.current.homeGoals = hG;
    matchClockRef.current.awayGoals = aG;
    matchClockRef.current.homeShots = simStats.homeShots;
    matchClockRef.current.awayShots = simStats.awayShots;
    matchClockRef.current.homeXg = simStats.homeXg;
    matchClockRef.current.awayXg = simStats.awayXg;
    matchClockRef.current.homePossFrames = simStats.homePossessionPct;
    matchClockRef.current.awayPossFrames = simStats.awayPossessionPct;

    if (
      (isCupFixtureRef.current || isKnockoutStage(tournamentRunRef.current.phase)) &&
      hG === aG
    ) {
      startPenaltyShootout();
    } else {
      completeMatchday(hG, aG, undefined, simStats);
    }
  };

  // --- TOUCHLINE SHOUTS ---
  const triggerTouchlineShout = (type: ShoutType) => {
    if (matchClockRef.current.shoutCooldown > 0) {
      gameAudio.playErrorBuzz();
      return;
    }
    const rawCd = getConfig('shoutCooldownSeconds') as number;
    const coachProf = getCoachStrategyProfile(
      coachArchetypeOverrideRef.current || userClubRef.current.coach.archetype,
    );
    const cd = Math.max(
      6,
      Math.round(rawCd * coachProf.shoutCooldownFactor),
    );
    matchClockRef.current.shoutCooldown = cd;
    matchClockRef.current.activeShout = type;
    matchClockRef.current.activeShoutTimer = 8;
    setShoutCooldown(cd);

    // Apply glowing emerald boost ring to all 11 home players
    pitchPlayersRef.current.forEach((p) => {
      if (p.team === 'HOME') {
        p.boostTimer = 8;
        p.stamina = Math.min(100, p.stamina + 6);
      }
    });

    // Animate Home Stickman Coach waving arms & barking instructions!
    const shortBubbles: Record<ShoutType, string> = {
      ENCOURAGE: 'BELIEVE! PUSH!',
      DEMAND_MORE: 'ATTACK! SHOOT!',
      TIGHTEN_UP: 'HOLD THE LINE!',
    };
    coachesRef.current.home.animState = 'SHOUTING';
    coachesRef.current.home.stateTimer = 4.5;
    coachesRef.current.home.shoutBubble = shortBubbles[type];
    setHomeCoachUiState({
      animState: 'SHOUTING',
      bubble: shortBubbles[type],
    });
    tacticalActionTriggeredRef.current = true;
    liveInputTrackerRef.current.shoutsCount += 1;
    recordAchievementProgress('ACH_SHOUT_COMMANDER', 1);

    gameAudio.playPowerupChime();
    const labelMap: Record<ShoutType, string> = {
      ENCOURAGE: 'ENCOURAGE (+Morale & Passing Accuracy)',
      DEMAND_MORE: 'DEMAND MORE (+Sprint Speed & Finishing)',
      TIGHTEN_UP: 'TIGHTEN UP (+Defensive Compactness & Tackling)',
    };
    setActiveShoutText(labelMap[type]);
    setCommentaryTicker(
      `TOUCHLINE SHOUT: Coach ${userClubRef.current.coach.name} barks "${labelMap[type]}" from the technical area!`,
    );
    gameAudio.playCrowdCheerWave();
    dualCommentary.speakTouchlineTactics(
      buildBanterContext({
        shoutLabel: labelMap[type],
      }),
      'USER_SHOUT',
    );
  };

  // --- QUICK SUBSTITUTION FOR MOST FATIGUED PLAYER ---
  const handleQuickSubstitution = () => {
    const maxSubs = getConfig('maxSubstitutions') as number;
    if (subsUsed >= maxSubs) {
      gameAudio.playErrorBuzz();
      setCommentaryTicker(`All ${maxSubs} substitutions already used!`);
      return;
    }
    // Find lowest stamina outfield starter
    let lowestStamina = 999;
    let starterIdx = 1;
    for (let i = 1; i < 11; i++) {
      const entity = pitchPlayersRef.current.find(
        (e) => e.team === 'HOME' && e.slotIndex === i,
      );
      const st = entity ? entity.stamina : userSquad[i]?.stamina ?? 100;
      if (st < lowestStamina) {
        lowestStamina = st;
        starterIdx = i;
      }
    }
    // Find freshest bench player (indices 11..15)
    const benchIdx = 12 + (subsUsed % 4);
    setSelectedPlayerIndex(starterIdx);
    setTimeout(() => {
      handleSquadSlotClick(benchIdx);
    }, 0);
  };

  // --- LAUNCH INTERACTIVE PENALTY SHOOTOUT ---
  const startPenaltyShootout = useCallback(() => {
    gameAudio.playLevelUpStinger();
    penaltyRef.current = {
      round: 1,
      turn: 'PLAYER_KICK',
      phase: 'AIMING',
      aimX: 0,
      aimY: 0.45,
      power: 50,
      powerDir: 1,
      ballX: PITCH_BOUNDS.right - 165,
      ballY: PITCH_BOUNDS.centerY,
      ballSpin: 0,
      keeperX: PITCH_BOUNDS.right - 8,
      keeperY: PITCH_BOUNDS.centerY,
      keeperTargetX: PITCH_BOUNDS.right - 8,
      keeperTargetY: PITCH_BOUNDS.centerY,
      flightTimer: 0,
      resultText: isMobileRef.current
        ? 'Tap Aim / ◀ ▶ & Tap ACT to Lock Power!'
        : 'Aim corner and lock shot power!',
      playerHistory: [],
      aiHistory: [],
      playerScore: 0,
      aiScore: 0,
      isComplete: false,
      winner: null,
    };
    setPenaltyUi({
      round: 1,
      turn: 'PLAYER_KICK',
      phase: 'AIMING',
      playerScore: 0,
      aiScore: 0,
      resultText: isMobileRef.current
        ? 'Tap Aim / ◀ ▶ & Tap ACT to Lock Power!'
        : 'Aim corner and lock shot power!',
      playerHistory: [],
      aiHistory: [],
    });
    setCommentaryTicker(
      `PENALTY SHOOTOUT at ${userClubRef.current.stadiumName}! Nerves of steel required!`,
    );
    setScreenMode('PENALTY_SHOOTOUT');
    gameAudio.playCrowdCheerWave();
    dualCommentary.speakMilestone(
      buildBanterContext({ minute: 90 }),
      'PENALTY_START',
    );
  }, [buildBanterContext]);

  // --- RESOLVE MATCHDAY & SIMULATE AI MATCHES IN BACKGROUND ---
  const completeMatchday = useCallback(
    (
      finalHomeGoals: number,
      finalAwayGoals: number,
      penaltyWinner?: 'HOME' | 'AWAY',
      explicitTelemetry?: MatchTelemetryStats,
    ) => {
      const uClub = userClubRef.current;
      const oClub = opponentClubRef.current;
      const resolvedTelemetry =
        explicitTelemetry ||
        pendingSimTelemetryRef.current ||
        (() => {
          const mcNow = matchClockRef.current;
          const telNow = matchTelemetryRef.current;
          const homeEnts = pitchPlayersRef.current.filter(
            (e) => e.team === 'HOME',
          );
          const awayEnts = pitchPlayersRef.current.filter(
            (e) => e.team === 'AWAY',
          );
          const avgHomeStam =
            homeEnts.length > 0
              ? homeEnts.reduce((s, e) => s + e.stamina, 0) / homeEnts.length
              : 76;
          const avgAwayStam =
            awayEnts.length > 0
              ? awayEnts.reduce((s, e) => s + e.stamina, 0) / awayEnts.length
              : 74;
          return finalizeLiveMatchTelemetry({
            homeGoals: finalHomeGoals,
            awayGoals: finalAwayGoals,
            homePossFrames: mcNow.homePossFrames,
            awayPossFrames: mcNow.awayPossFrames,
            homeShots: mcNow.homeShots,
            awayShots: mcNow.awayShots,
            homeShotsOnTarget: telNow.homeShotsOnTarget,
            awayShotsOnTarget: telNow.awayShotsOnTarget,
            homeXg: mcNow.homeXg,
            awayXg: mcNow.awayXg,
            homeBigChances: telNow.homeBigChances,
            awayBigChances: telNow.awayBigChances,
            homePassesAttempted: telNow.homePassesAttempted,
            homePassesCompleted: telNow.homePassesCompleted,
            awayPassesAttempted: telNow.awayPassesAttempted,
            awayPassesCompleted: telNow.awayPassesCompleted,
            homeTackles: telNow.homeTackles,
            awayTackles: telNow.awayTackles,
            homeGkSaves: telNow.homeGkSaves,
            awayGkSaves: telNow.awayGkSaves,
            homeCorners: telNow.homeCorners,
            awayCorners: telNow.awayCorners,
            homeFoulsOffsides: telNow.homeFoulsOffsides,
            awayFoulsOffsides: telNow.awayFoulsOffsides,
            homeDistanceUnits: telNow.homeDistanceUnits,
            awayDistanceUnits: telNow.awayDistanceUnits,
            homeAvgStaminaPct: avgHomeStam,
            awayAvgStaminaPct: avgAwayStam,
            goalTimeline: telNow.goalTimeline,
          });
        })();
      setLastMatchStats(resolvedTelemetry);
      pendingSimTelemetryRef.current = null;
      const isWon =
        finalHomeGoals > finalAwayGoals ||
        (finalHomeGoals === finalAwayGoals && penaltyWinner === 'HOME');
      const isDraw = finalHomeGoals === finalAwayGoals && !penaltyWinner;

      // ======================================================================
      // ZERO-TO-GLORY CREDIT GRIND ECONOMY:
      // Match Win: +300 CR | Match Draw: +100 CR | Match Loss: +0 CR
      // + Tournament / Cup Prize Payouts scaled by difficulty!
      // ======================================================================
      const matchResultCredits = isWon
        ? ECONOMY_PRIZE_RULES.matchWin // +300 CR
        : isDraw
          ? ECONOMY_PRIZE_RULES.matchDraw // +100 CR
          : ECONOMY_PRIZE_RULES.matchLoss; // 0 CR

      // Pre-Season Invitational Trophy (+500 CR Easy Warm-Up Trophy on Matchday 1 Win or Invitational fixture)
      let preSeasonPrize = 0;
      if (
        isWon &&
        (isPreSeasonFixtureRef.current ||
          (gameStateRef.current.level === 1 &&
            preSeasonWonSeasonRef.current !== seasonNumber))
      ) {
        preSeasonWonSeasonRef.current = seasonNumber;
        preSeasonPrize = ECONOMY_PRIZE_RULES.preSeasonInvitational; // +500 CR
        setTrophiesWon((t) =>
          t.includes(`S${seasonNumber} Pre-Season Invitational Trophy`)
            ? t
            : [...t, `S${seasonNumber} Pre-Season Invitational Trophy`],
        );
        recordAchievementProgress('ACH_PRESEASON_TROPHY', 1);
      }
      setIsPreSeasonFixture(false);

      // Resolve Authentic Multi-Stage Tournament Matchday / Knockout Tie Across All Concurrent Fixtures!
      const prevStage = tournamentRunRef.current.phase;
      const tourneyResolution = resolveUserTournamentMatch(
        tournamentRunRef.current,
        finalHomeGoals,
        finalAwayGoals,
        penaltyWinner,
      );
      const updatedRun = tourneyResolution.nextRun;
      tournamentRunRef.current = updatedRun;
      setTournamentRun(updatedRun);

      const updatedUserGrp =
        updatedRun.groups.find((g) => g.id === updatedRun.userGroupId) ||
        updatedRun.groups[0];
      if (updatedUserGrp) {
        setLeagueTable(
          updatedUserGrp.rows.map((r) => ({
            clubId: r.clubId,
            played: r.played,
            won: r.won,
            drawn: r.drawn,
            lost: r.lost,
            gf: r.gf,
            ga: r.ga,
            pts: r.pts,
          })),
        );
      }

      // Knockout Round Progression Bonuses & Official Competition Title Prize
      let cupStageBonus = 0;
      if (isWon && isKnockoutStage(prevStage)) {
        if (prevStage === 'ROUND_OF_32') {
          cupStageBonus = ECONOMY_PRIZE_RULES.dynastyCupR32;
          recordAchievementProgress('ACH_CUP_R32', 1);
        } else if (prevStage === 'ROUND_OF_16') {
          cupStageBonus = ECONOMY_PRIZE_RULES.dynastyCupR16;
          recordAchievementProgress('ACH_CUP_R16', 1);
        } else if (prevStage === 'QUARTER_FINAL') {
          cupStageBonus = ECONOMY_PRIZE_RULES.dynastyCupQF;
          recordAchievementProgress('ACH_CUP_QF', 1);
        } else if (prevStage === 'SEMI_FINAL') {
          cupStageBonus = ECONOMY_PRIZE_RULES.dynastyCupSF;
          recordAchievementProgress('ACH_CUP_SF', 1);
        } else if (prevStage === 'FINAL') {
          recordAchievementProgress('ACH_CUP_CHAMPION', 1);
        }
      }

      const tourneySpec = getTournamentSpec(updatedRun.tournamentId);
      if (tourneyResolution.didWinTournament) {
        cupStageBonus += tourneySpec.prizeCredits;
        setWonTournamentCounts((prev) => ({
          ...prev,
          [tourneySpec.id]: {
            count: (prev[tourneySpec.id]?.count || 0) + 1,
            lastWinnerClub: uClub.name,
          },
        }));

        if (
          ['ECS', 'ASC', 'EKC', 'ASE', 'AGN', 'OLY'].includes(tourneySpec.id)
        ) {
          recordAchievementProgress('ACH_TIER4_TITLE', 1);
        } else if (
          ['NGC', 'ECT', 'FRA1', 'BRA1', 'AEC', 'ITA1', 'GER1', 'ANC'].includes(
            tourneySpec.id,
          )
        ) {
          recordAchievementProgress('ACH_TIER3_TITLE', 1);
        } else if (
          ['ESP1', 'ENG1', 'AFN', 'FIN', 'SAL', 'CAC'].includes(tourneySpec.id)
        ) {
          recordAchievementProgress('ACH_TIER2_TITLE', 1);
        } else {
          recordAchievementProgress('ACH_TIER1_TITLE', 1);
        }

        setTrophiesWon((t) => {
          const nextTrophies = [
            ...t,
            `S${seasonNumber} ${tourneySpec.name} Champion (+${tourneySpec.prizeCredits.toLocaleString()} CR)`,
          ];
          if (nextTrophies.length >= 2) {
            recordAchievementProgress(
              'ACH_DOUBLE_CROWN',
              0,
              nextTrophies.length,
            );
          }
          return nextTrophies;
        });
        gameAudio.playVictoryFanfare();
      } else if (updatedRun.championClubId) {
        const aiChamp = findClubById(updatedRun.championClubId);
        setWonTournamentCounts((prev) => ({
          ...prev,
          [tourneySpec.id]: {
            count: prev[tourneySpec.id]?.count || 0,
            lastWinnerClub: aiChamp.name,
          },
        }));
      }

      // Check & Unlock Dynasty Flex Collectibles
      const newlyUnlocked: string[] = [];
      const checkUnlock = (flexId: string, cond: boolean) => {
        if (
          cond &&
          !unlockedFlexIds.includes(flexId) &&
          !newlyUnlocked.includes(flexId)
        ) {
          newlyUnlocked.push(flexId);
        }
      };

      checkUnlock('FLEX_GOAT_BADGE', isWon);
      checkUnlock(
        'FLEX_DIAMOND_SUIT',
        finalHomeGoals >= 2 || penaltyWinner === 'HOME',
      );
      checkUnlock('FLEX_VIRAL_CARD', isWon && isKnockoutStage(prevStage));
      checkUnlock(
        'FLEX_CHALKBOARD',
        isWon && (homePossession >= 54 || showHardcoreTactics),
      );
      checkUnlock(
        'FLEX_BUS_PARADE',
        isWon &&
        (tourneyResolution.didQualifyKnockout ||
          gameStateRef.current.level >= 4),
      );
      checkUnlock('FLEX_TREBLE_RING', tourneyResolution.didWinTournament);

      if (newlyUnlocked.length > 0) {
        setUnlockedFlexIds((prev) => [...prev, ...newlyUnlocked]);
      }

      const mc = matchClockRef.current;
      const totalPossFrames = Math.max(1, mc.homePossFrames + mc.awayPossFrames);
      const finalPossPct = Math.round(
        (mc.homePossFrames / totalPossFrames) * 100,
      );

      // ======================================================================
      // TIER 3 + BUYABLE CUSTOM STADIUM HOME GATE REVENUE BONUS & COACH WIN BONUS
      // ======================================================================
      const stadiumLv = clamp(
        clubFacilitiesRef.current.stadiumLevel || 1,
        1,
        5,
      );
      const equippedStadSpec = getBuyableStadiumSpec(
        equippedStadiumIdRef.current,
      );
      const activeCoachProf = getCoachStrategyProfile(
        coachArchetypeOverrideRef.current || uClub.coach.archetype,
      );
      const activeMascotSpec = getClubMascotSpec(
        mascotStateRef.current.activeMascotId,
      );
      const mascotHypeBonusCr = mascotStateRef.current.isRoarBuffActive
        ? activeMascotSpec.matchCreditBonusCr
        : 0;
      const coachDerbyWinBonus = isWon ? activeCoachProf.derbyWinBonusCr : 0;
      const homeGateBonusCr =
        stadiumLv * 50 +
        equippedStadSpec.gateBonusCr +
        coachDerbyWinBonus +
        mascotHypeBonusCr;

      // GIANT-KILLER UPSET BONUS (Only triggers when genuinely defeating a team >= 8 Base OVR higher!)
      const isGiantKillerWin =
        isWon &&
        oClub.baseOvr - uClub.baseOvr >=
        SYNERGY_BALANCE_CONFIG.giantKillerMinBaseOvrGap;
      const giantKillerUpsetBonusCr = isGiantKillerWin
        ? ECONOMY_PRIZE_RULES.giantKillerUpsetBonus
        : 0;

      // EQUIPPED PRO OUTFIT & GEAR MATCH BONUS CR (Across Starting XI)
      const xiGearStyleBonusCr = Math.min(
        250,
        userSquadRef.current
          .slice(0, 11)
          .reduce(
            (sum, sp) =>
              sum +
              computePlayerGearBonuses({
                equippedShirtId: sp.equippedShirtId,
                equippedBootsId: sp.equippedBootsId,
                equippedAccessoryId: sp.equippedAccessoryId,
                preferLongSleeve: sp.preferLongSleeve,
              }).matchCrBonus,
            0,
          ),
      );

      // COMMERCIAL SPONSORSHIPS, PERFORMANCE CLAUSES & PASSIVE MUSEUM TOUR PAYOUT
      const commPayout =
        commercialPayoutRef.current.totalCommercialPerMatchCr +
        xiGearStyleBonusCr;

      const nextUnbeatenVal = isWon || isDraw ? unbeatenStreakRef.current + 1 : 0;
      const clauseEval = evaluateSignedSponsorPerformanceClauses({
        signedSponsorIds: stakeholderRelationsRef.current.signedSponsorIds,
        isWon,
        isDraw,
        homeGoals: finalHomeGoals,
        awayGoals: finalAwayGoals,
        homePossessionPct: finalPossPct,
        unbeatenStreak: nextUnbeatenVal,
        isGiantKillerWin,
        isCupWin: isWon && isCupFixtureRef.current,
      });

      let boardroomClauseBonusCr = 0;
      const activeBrClause = activeBoardroomGoalClauseRef.current;
      if (activeBrClause) {
        if (finalHomeGoals >= activeBrClause.minGoals) {
          boardroomClauseBonusCr = activeBrClause.bonusCr;
        }
        setActiveBoardroomGoalClause(null);
      }

      let heatTalkWinBonusCr = 0;
      let heatTalkLossPressPenalty = 0;
      const curHeatBuff = activeHeatTalkBuffRef.current;
      if (curHeatBuff && curHeatBuff.opponentClubId === oClub.id) {
        if (isWon && curHeatBuff.winBonusCr > 0) {
          heatTalkWinBonusCr = curHeatBuff.winBonusCr;
        } else if (!isWon && !isDraw && curHeatBuff.lossPressPenalty > 0) {
          heatTalkLossPressPenalty = curHeatBuff.lossPressPenalty;
        }
        setActiveHeatTalkBuff(null);
      }

      const totalClausePayoutCr =
        clauseEval.totalClauseBonusCr +
        boardroomClauseBonusCr +
        heatTalkWinBonusCr;
      const clauseSummaryLabels = [
        ...clauseEval.triggeredClauses.map((c) => c.brandName.split(' ')[0]),
        ...(boardroomClauseBonusCr > 0 ? ['Boardroom Clause'] : []),
        ...(heatTalkWinBonusCr > 0 ? ['Heat-Talk Bet +1,500 CR'] : []),
      ].join(', ');

      const distinctMuseumCups = WORLD_TOURNAMENTS_CATALOG.filter(
        (c) => (wonTournamentCountsRef.current[c.id]?.count || 0) > 0,
      ).length;
      const museumTourBonusCr = distinctMuseumCups * 150;

      // Grow Social Followers dynamically from on-pitch excitement!
      const matchFollowerGain = isGiantKillerWin
        ? 65000
        : isWon
          ? 24000 + finalHomeGoals * 8000
          : isDraw
            ? 8000 + finalHomeGoals * 4000
            : 3000;
      setClubFollowers((f) => f + matchFollowerGain);

      if (isWon) {
        if (playModeRef.current === 'CASUAL') {
          recordAchievementProgress('ACH_CASUAL_CHILL_WIN', 1);
        } else {
          recordAchievementProgress('ACH_HARDCORE_COMP_STREAK', 1);
        }
        recordAchievementProgress('ACH_COACH_OF_THE_YEAR', 1);
        const famId = resolveTacticalFamily(
          tacticalPhilosophyRef.current,
          formationRef.current,
        );
        setTacticalFamiliesWon((prev) =>
          prev.includes(famId) ? prev : [...prev, famId],
        );
      }

      setStakeholderRelations((prev) => ({
        ...prev,
        pressApproval: clamp(
          prev.pressApproval +
          (finalHomeGoals >= 2 ? 6 : isWon ? 4 : isDraw ? 1 : -2) -
          heatTalkLossPressPenalty,
          15,
          100,
        ),
        investorApproval: clamp(
          prev.investorApproval + (isWon ? 6 : isDraw ? 2 : -3),
          15,
          100,
        ),
        holdersApproval: clamp(
          prev.holdersApproval +
          (isGiantKillerWin ? 10 : isWon ? 5 : isDraw ? 2 : -2),
          15,
          100,
        ),
      }));

      setLastMatchBonusSummary({
        homeGateBonus: homeGateBonusCr,
        heroStyleBonus: heroStyleBonusEarnedRef.current,
        giantKillerBonus: giantKillerUpsetBonusCr,
        commercialSponsorPayout: commPayout,
        sponsorClausePayout: totalClausePayoutCr,
        sponsorClauseSummary: clauseSummaryLabels,
        museumTourBonus: museumTourBonusCr,
      });

      const facilityUpkeepCr = computeFacilityMatchdayUpkeepCr(
        clubFacilitiesRef.current,
        playModeRef.current === 'COMPETITIVE',
      );
      const legendRelEval = evaluateLegendRelationships(
        customLegendRef.current,
        playModeRef.current === 'COMPETITIVE',
      );
      const totalEarnedCredits =
        matchResultCredits +
        giantKillerUpsetBonusCr +
        preSeasonPrize +
        cupStageBonus +
        homeGateBonusCr +
        commPayout +
        totalClausePayoutCr +
        museumTourBonusCr +
        legendRelEval.merchBonusCr -
        facilityUpkeepCr;

      setClubCredits((c) => {
        const nextCredits = c + totalEarnedCredits;
        if (nextCredits > 0) {
          recordAchievementProgress('ACH_ZERO_TO_HERO_START', 1);
        }
        recordAchievementProgress('ACH_EARN_300_CR', 0, nextCredits);
        recordAchievementProgress('ACH_EARN_1000_CR', 0, nextCredits);
        recordAchievementProgress('ACH_EARN_3000_CR', 0, nextCredits);
        recordAchievementProgress('ACH_EARN_6000_CR', 0, nextCredits);
        return nextCredits;
      });

      // Persist player stamina drain, rotation recovery (+35% for Bench/Reserves), and real-life injury rolls!
      const isCasualPlay = playModeRef.current === 'CASUAL';
      const scienceRecoveryBonus =
        clamp(clubFacilitiesRef.current.sportsScienceLevel || 1, 1, 5) * 6 +
        (isCasualPlay ? 18 : 0);
      const philRiskMod =
        TACTICAL_PHILOSOPHIES.find(
          (tp) => tp.id === tacticalPhilosophyRef.current,
        )?.injuryRiskModPct || 0;
      const drillRiskMod =
        getTrainingDrill12Spec(activeNextMatchDrillIdRef.current)
          ?.injuryRiskModPct || 0;
      const mascotProtPct = activeMascotSpec.injuryProtectionPct || 0;

      setUserSquad((prev) =>
        sanitizeSquad(prev, uClub).map((p, idx) => {
          const isMotmWinner =
            isWon &&
            ((finalHomeGoals > 0 && idx === 9) ||
              (finalAwayGoals === 0 && idx === 0));
          if (idx < 11) {
            const entity = pitchPlayersRef.current.find(
              (e) => e.team === 'HOME' && e.slotIndex === idx,
            );
            const endStam = entity ? entity.stamina : p.stamina;
            const nextStam = Math.max(
              28,
              Math.min(100, Math.round(endStam + 8 + scienceRecoveryBonus)),
            );
            const injRoll =
              (p.injuryDaysRemaining || 0) > 0
                ? {
                  injured: true,
                  injuryType: p.injuryType || 'MINOR_KNOCK',
                  injuryDaysRemaining: p.injuryDaysRemaining || 1,
                  injuryLabel: p.injuryLabel || 'Minor Knock / Cramp',
                }
                : rollForPlayerInjury(
                  endStam,
                  philRiskMod + drillRiskMod,
                  mascotProtPct +
                  (lockedBattleModifiersRef.current?.heatInjuryReducePct ||
                    0) +
                  computePlayerGearBonuses({
                    equippedShirtId: p.equippedShirtId,
                    equippedBootsId: p.equippedBootsId,
                    equippedAccessoryId: p.equippedAccessoryId,
                    preferLongSleeve: p.preferLongSleeve,
                  }).injuryReducePct,
                  playModeRef.current,
                );

            // Youth Academy Wonderkids & Custom Legends gain +1 OVR Breakthrough Evolution when playing!
            const canEvolveWonderkid =
              Boolean(p.isYouthWonderkid || p.isCustomLegend) &&
              (isWon || isDraw) &&
              p.rating < (p.potential || 99);

            if (p.isCustomLegend) {
              setCustomLegend((leg) => {
                const posMap: Record<PositionRole, number> = {
                  FWD: leg.positionMasteryXp?.FWD ?? 25,
                  MID: leg.positionMasteryXp?.MID ?? 0,
                  DEF: leg.positionMasteryXp?.DEF ?? 0,
                  GK: leg.positionMasteryXp?.GK ?? 0,
                };
                posMap[leg.position] = Math.min(
                  100,
                  posMap[leg.position] + 12 + finalHomeGoals * 4,
                );
                return {
                  ...leg,
                  positionMasteryXp: posMap,
                  careerMatches: leg.careerMatches + 1,
                  careerMotm: leg.careerMotm + (isMotmWinner ? 1 : 0),
                  skillPoints:
                    leg.skillPoints +
                    1 +
                    (isWon ? 1 : 0) +
                    (finalHomeGoals > 0 ? 1 : 0),
                  level: Math.min(50, leg.level + 1),
                  currentStamina: nextStam,
                  injuryType: injRoll.injured ? injRoll.injuryType : 'NONE',
                  injuryDaysRemaining: injRoll.injured
                    ? injRoll.injuryDaysRemaining
                    : 0,
                };
              });
            }

            return {
              ...p,
              rating: canEvolveWonderkid
                ? Math.min(p.potential || 99, p.rating + 1)
                : p.rating,
              pace: canEvolveWonderkid ? Math.min(99, p.pace + 1) : p.pace,
              passing: canEvolveWonderkid
                ? Math.min(99, p.passing + 1)
                : p.passing,
              shooting: canEvolveWonderkid
                ? Math.min(99, p.shooting + 1)
                : p.shooting,
              tackling: canEvolveWonderkid
                ? Math.min(99, p.tackling + 1)
                : p.tackling,
              motmCount: (p.motmCount || 0) + (isMotmWinner ? 1 : 0),
              stamina: nextStam,
              injuryType: injRoll.injured ? injRoll.injuryType : 'NONE',
              injuryDaysRemaining: injRoll.injured
                ? injRoll.injuryDaysRemaining
                : 0,
              injuryLabel: injRoll.injured ? injRoll.injuryLabel : '',
              morale: isWon
                ? Math.min(5, p.morale + 1)
                : isDraw
                  ? p.morale
                  : Math.max(2, p.morale - 1),
            };
          }
          // Resting a player on the Bench or Reserves restores +35% Stamina, heals injuries (-2 MD with Rehab Clinic Lv.3+), and clears 1-match Red Card suspensions!
          const rehabHealDays = (clubFacilitiesRef.current.rehabClinicLevel || 1) >= 3 ? 2 : 1;
          const remDays = Math.max(0, (p.injuryDaysRemaining || 0) - rehabHealDays);
          const remSusp = Math.max(0, (p.redCardMatchesRemaining || 0) - 1);
          return {
            ...p,
            stamina: Math.min(100, p.stamina + 35 + scienceRecoveryBonus),
            injuryDaysRemaining: remDays,
            injuryType: remDays <= 0 ? 'NONE' : p.injuryType,
            injuryLabel: remDays <= 0 ? '' : p.injuryLabel,
            redCardMatchesRemaining: remSusp,
          };
        }),
      );

      // Compute Dual Play Mode Score Breakdown (Stress-Free Casual vs. 1.00x–3.50x Competitive Multiplier!)
      const tracker = liveInputTrackerRef.current;
      const playedMostlyLive1x2x =
        !tracker.wasInstantSim && tracker.frames1x2x >= tracker.frames4x;
      const scoreBreakdown = computeCompetitiveMatchScoreBreakdown({
        playMode: playModeRef.current,
        isWon,
        isDraw,
        homeGoals: finalHomeGoals,
        awayGoals: finalAwayGoals,
        homeBaseOvr: uClub.baseOvr,
        awayBaseOvr: oClub.baseOvr,
        stadiumDynastyBonus: equippedStadSpec.dynastyBonusPerMatch,
        wasInstantSim: tracker.wasInstantSim,
        playedMostlyLive1x2x,
        wonPreMatchHardCounter: tracker.wonPreMatchHardCounter,
        usedManualTactics: tracker.usedManualTactics,
        touchlineShoutsCount: tracker.shoutsCount,
        midMatchAdaptationsCount: tracker.midMatchAdaptations,
        heroMomentsSuccessCount:
          tracker.heroMomentsScored + (penaltyWinner === 'HOME' ? 1 : 0),
      });
      setLastScoreBreakdown(scoreBreakdown);

      const scoreDelta = scoreBreakdown.totalEarnedPts;
      const nextTotalScore = gameStateRef.current.score + scoreDelta;

      // Evaluate 100 Manager Career Achievements (#1 to #100)
      if (isWon) {
        recordAchievementProgress('ACH_FIRST_WIN', 1);
        recordAchievementProgress('ACH_WIN_3', 1);
        recordAchievementProgress('ACH_WIN_5', 1);
        recordAchievementProgress('ACH_WIN_10', 1);
        recordAchievementProgress('ACH_WIN_25', 1);
        recordAchievementProgress('ACH_WIN_50', 1);
        recordAchievementProgress('ACH_WIN_100', 1);

        // Formation Mastery (#21–#28)
        const fmtAchMap: Record<FormationName, string> = {
          '4-3-3': 'ACH_FMT_433',
          '4-3-3-F9': 'ACH_FMT_433',
          '4-2-3-1': 'ACH_FMT_4231',
          '4-4-2': 'ACH_FMT_442',
          '4-4-2-DIA': 'ACH_FMT_442',
          '3-5-2': 'ACH_FMT_352',
          '3-4-2-1': 'ACH_FMT_3421',
          '3-2-4-1': 'ACH_FMT_3241',
          '4-1-4-1': 'ACH_FMT_4141',
          '5-3-2': 'ACH_FMT_532',
          '4-2-2-2': 'ACH_FMT_3421',
          '3-4-3': 'ACH_FMT_3241',
          '4-3-2-1': 'ACH_FMT_433',
          '4-1-2-1-2': 'ACH_FMT_4141',
          '3-1-4-2': 'ACH_FMT_352',
          '3-3-3-1': 'ACH_FMT_3421',
          '4-2-4': 'ACH_FMT_442',
          '5-2-2-1': 'ACH_FMT_532',
          '3-2-2-3': 'ACH_FMT_3241',
          '4-3-1-2': 'ACH_FMT_4231',
          '5-4-1': 'ACH_FMT_532',
          '4-5-1': 'ACH_FMT_4141',
          '3-4-1-2': 'ACH_FMT_352',
          '4-2-1-3': 'ACH_FMT_4231',
        };
        recordAchievementProgress(fmtAchMap[formationRef.current], 1);

        // 2026 Tactical Philosophy Mastery (#29–#36, covering all 32 systems)
        const philAchMap: Record<TacticalPhilosophyId, string> = {
          POSITIONAL_PLAY: 'ACH_PHIL_POSITIONAL',
          FALSE_9_OVERLOAD: 'ACH_PHIL_POSITIONAL',
          GEGENPRESSING: 'ACH_PHIL_GEGENPRESS',
          RELATIONISM: 'ACH_PHIL_RELATIONISM',
          ARTIFICIAL_TRANSITION: 'ACH_PHIL_BAIT_SURGE',
          INVERTED_REST_DEFENSE: 'ACH_PHIL_INVERTED',
          RELATIONAL_BOX: 'ACH_PHIL_BOX',
          LOW_BLOCK_COUNTER: 'ACH_PHIL_LOW_BLOCK',
          TOTAL_FLUIDITY: 'ACH_PHIL_TOTAL_FLUIDITY',
          BIELSA_VERTICAL_PRESS: 'ACH_PHIL_GEGENPRESS',
          CATENACCIO_MODERNO: 'ACH_PHIL_LOW_BLOCK',
          CHRISTMAS_TREE_FLUIDITY: 'ACH_PHIL_TOTAL_FLUIDITY',
          WINGBACK_BOMBARDMENT: 'ACH_PHIL_INVERTED',
          DEEP_REGISTA_LAUNCHPAD: 'ACH_PHIL_BAIT_SURGE',
          HIGH_LINE_SWEEPER_TRAP: 'ACH_PHIL_POSITIONAL',
          DIAMOND_TIKITAKA_CAROUSEL: 'ACH_PHIL_RELATIONISM',
          CLASSIC_TWIN_STRIKER_DUO: 'ACH_PHIL_BAIT_SURGE',
          MIDFIELD_DIAMOND_PRESS_TRAP: 'ACH_PHIL_GEGENPRESS',
          FRONT_FOUR_BLITZKRIEG: 'ACH_PHIL_GEGENPRESS',
          LA_NUESTRA_ENGANCHE_10: 'ACH_PHIL_RELATIONISM',
          INZAGHI_INTER_CB_ROTATIONS: 'ACH_PHIL_INVERTED',
          DE_ZERBI_STUDS_BAIT: 'ACH_PHIL_POSITIONAL',
          SLOT_VERTICAL_REST_DEFENSE: 'ACH_PHIL_POSITIONAL',
          IRAOLA_CHAOS_SECOND_BALL: 'ACH_PHIL_GEGENPRESS',
          ALONSO_DOUBLE_10_BOX: 'ACH_PHIL_BOX',
          SACCHI_25M_COMPACT_ZONE: 'ACH_PHIL_GEGENPRESS',
          ANCELOTTI_ASYMMETRIC_DIAMOND: 'ACH_PHIL_RELATIONISM',
          SIMEONE_CHOLISMO_MID_BLOCK: 'ACH_PHIL_LOW_BLOCK',
          CRUYFF_343_DIAMOND_SWAP: 'ACH_PHIL_TOTAL_FLUIDITY',
          MOURINHO_DECOY_TRANSITION_TRAP: 'ACH_PHIL_LOW_BLOCK',
          FLICK_HALFWAY_HIGH_LINE: 'ACH_PHIL_GEGENPRESS',
          FERGUSON_FLYING_WINGERS_442: 'ACH_PHIL_BAIT_SURGE',
        };
        recordAchievementProgress(philAchMap[tacticalPhilosophyRef.current], 1);

        if (homePossession >= 60) {
          recordAchievementProgress('ACH_POSSESSION_60', 1);
        }
        if (showHardcoreTactics) {
          recordAchievementProgress('ACH_HARDCORE_TACTICIAN_WIN', 1);
        }
        if (
          oClub.baseOvr - uClub.baseOvr >=
          SYNERGY_BALANCE_CONFIG.giantKillerMinBaseOvrGap
        ) {
          recordAchievementProgress('ACH_GIANT_KILLER_UPSET', 1);
        }
      }

      // Unbeaten Streak (#18–#20)
      if (isWon || isDraw) {
        unbeatenStreakRef.current += 1;
        setMaxUnbeatenStreak((prev) =>
          Math.max(prev, unbeatenStreakRef.current),
        );
        recordAchievementProgress(
          'ACH_UNBEATEN_3',
          0,
          unbeatenStreakRef.current,
        );
        recordAchievementProgress(
          'ACH_UNBEATEN_5',
          0,
          unbeatenStreakRef.current,
        );
        recordAchievementProgress(
          'ACH_UNBEATEN_10',
          0,
          unbeatenStreakRef.current,
        );
      } else {
        unbeatenStreakRef.current = 0;
      }

      // Match Goal Milestones (#11–#17)
      if (finalHomeGoals >= 3) {
        recordAchievementProgress('ACH_GOAL_FEST', 3);
      }
      if (finalHomeGoals >= 4) {
        recordAchievementProgress('ACH_FOUR_GOAL_BLITZ', 4);
      }
      if (finalHomeGoals >= 5) {
        recordAchievementProgress('ACH_FIVE_GOAL_RIOT', 5);
      }
      if (isWon && finalAwayGoals === 0) {
        recordAchievementProgress('ACH_CLEAN_SHEET', 1);
        recordAchievementProgress('ACH_CLEAN_SHEET_5', 1);
        recordAchievementProgress('ACH_CLEAN_SHEET_10', 1);
      }
      if (penaltyWinner === 'HOME') {
        recordAchievementProgress('ACH_PENALTY_ICE', 1);
        recordAchievementProgress('ACH_PENALTY_3', 1);
      }
      if (finalHomeGoals > 0) {
        recordAchievementProgress('ACH_TEN_GOALS', finalHomeGoals);
        recordAchievementProgress('ACH_GOALS_25', finalHomeGoals);
        recordAchievementProgress('ACH_GOALS_50', finalHomeGoals);
        recordAchievementProgress('ACH_GOALS_100', finalHomeGoals);
      }

      // Starting XI Average OVR (#78–#79)
      const xiAvg = Math.round(
        userSquadRef.current
          .slice(0, 11)
          .reduce((acc, p) => acc + (p.rating || 75), 0) / 11,
      );
      if (xiAvg >= 82) {
        recordAchievementProgress('ACH_SQUAD_82_OVR', 0, xiAvg);
      }
      if (xiAvg >= 86) {
        recordAchievementProgress('ACH_SQUAD_86_OVR', 0, xiAvg);
      }

      // Dynasty Score Milestones (#56–#59)
      recordAchievementProgress('ACH_DYNASTY_1000', 0, nextTotalScore);
      recordAchievementProgress('ACH_DYNASTY_IMMORTAL', 0, nextTotalScore);
      recordAchievementProgress('ACH_DYNASTY_5000', 0, nextTotalScore);
      recordAchievementProgress('ACH_DYNASTY_10000', 0, nextTotalScore);

      setGameState((prev) => ({
        ...prev,
        score: prev.score + scoreDelta,
      }));

      if (isWon) {
        gameAudio.playCrowdGoalRoarAndCelebration();
      } else {
        gameAudio.playCrowdCheerWave();
      }
      dualCommentary.speakMilestone(
        buildBanterContext({
          minute: 90,
          homeScore: finalHomeGoals,
          awayScore: finalAwayGoals,
        }),
        'FULLTIME',
      );

      // Apply Elo-Calibrated Men's World Ranking Points Update!
      const updatedWrSnap = recordCareerWorldRankingMatchResult(
        uClub.countryCode,
        oClub.countryCode,
        finalHomeGoals,
        finalAwayGoals,
      );
      setWorldRankingSnap(updatedWrSnap);

      setPostMatchSlide(0);
      setShowMatchOptionsPopover(false);
      setScreenMode('POST_MATCH');
    },
    [
      buildBanterContext,
      homePossession,
      recordAchievementProgress,
      seasonNumber,
      showHardcoreTactics,
      unlockedFlexIds,
    ],
  );

  const handleWatchRewardedAd = useCallback(async () => {
    const granted = await showRewardedAd('+300 CR Sponsor Bonus', (paused) => {
      if (paused) setIsJukeboxSynthPlaying(false);
    });
    if (granted) {
      setClubCredits((c) => c + 300);
      gameAudio.playPowerupChime();
      setStatusMessage('📺 Sponsor Ad Complete! +300 CR added to your Club Treasury!');
    } else {
      setStatusMessage('📺 Ad closed early — watch the full ad to claim +300 CR.');
    }
  }, []);

  // Advance from Post-Match Summary to Next Group Matchday, Next Knockout Round, Elimination Summary, or Victory Finale!
  const handleContinueAfterMatch = () => {
    gameAudio.playConfirmSelect();
    void maybeShowPostMatchInterstitial(false, (paused) => {
      if (paused) setIsJukeboxSynthPlaying(false);
    });
    const curRun = tournamentRunRef.current;

    const awardGoldenBootIfEarned = () => {
      const topUserScorer = [...userSquadRef.current].sort(
        (a, b) => (b.goals || 0) - (a.goals || 0),
      )[0];
      if (topUserScorer && (topUserScorer.goals || 0) >= 3) {
        setClubCredits((c) => c + 500);
        const gbLabel = `S${seasonNumber} Golden Boot (${topUserScorer.fullName} • +500 CR)`;
        setTrophiesWon((t) => (t.includes(gbLabel) ? t : [...t, gbLabel]));
      }
    };

    // 1. Crowned Champion of the Cup OR Finished #1 in Pure League -> Direct VICTORY!
    if (curRun.userStatus === 'CHAMPION') {
      recordAchievementProgress('ACH_PROMOTION_HERO', 1);
      awardGoldenBootIfEarned();
      // Per operational constraint 23: End the final level by setting gameState.status to 'VICTORY' directly
      setGameState((prev) => ({
        ...prev,
        score: prev.score + 1500,
        status: 'VICTORY',
      }));
      return;
    }

    // 2. Completed all Matchdays of a Pure 18/20-Club Domestic League (Rank >= 2)
    if (
      curRun.structureType === 'PURE_LEAGUE' &&
      curRun.phase === 'TOURNAMENT_COMPLETE'
    ) {
      const leagueRows = curRun.groups[0]?.rows || [];
      const rankIndex = leagueRows.findIndex(
        (r) => r.clubId === userClubRef.current.id,
      );
      const rank = rankIndex >= 0 ? rankIndex + 1 : 2;
      const relegationCutoff = leagueRows.length >= 20 ? 18 : 16;

      if (playModeRef.current === 'COMPETITIVE' && rank >= relegationCutoff) {
        setGameState((prev) => ({
          ...prev,
          status: 'GAME_OVER',
        }));
        return;
      }

      if (rank <= 4) {
        recordAchievementProgress('ACH_PROMOTION_HERO', 1);
      }
      awardGoldenBootIfEarned();
      setGameState((prev) => ({
        ...prev,
        score: prev.score + (rank <= 4 ? 750 : 350),
        status: 'VICTORY',
      }));
      return;
    }

    // 3. Eliminated in Group Stage / Swiss League Phase / Knockout Round -> Open 09. Tournament Elimination Summary!
    if (curRun.userStatus === 'ELIMINATED') {
      syncStateFromTournamentRun(curRun, userClubRef.current);
      setHubTab('LEAGUE');
      setScreenMode('HUB');
      return;
    }

    // 4. Active Campaign Continues -> Advance to Next Group Matchday or Next Knockout Tie!
    const nextLevel = Math.min(TOTAL_LEVELS, gameStateRef.current.level + 1);
    setGameState((prev) => ({
      ...prev,
      level: nextLevel,
    }));

    const nextOpp = syncStateFromTournamentRun(curRun, userClubRef.current);
    spawn22PitchPlayers(
      userClubRef.current,
      nextOpp,
      userSquadRef.current,
      formationRef.current,
    );
    setHubTab(curRun.justQualifiedKnockout ? 'LEAGUE' : 'BENTO_HOME');
    setScreenMode('HUB');
  };

  // Spawn turf or confetti particles
  const spawnParticles = (
    x: number,
    y: number,
    color: string,
    count: number,
    speed = 110,
  ) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spd = (0.3 + Math.random() * 0.7) * speed;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        color,
        size: 3 + Math.random() * 4,
        alpha: 1,
        ttl: 0.45 + Math.random() * 0.45,
        maxTtl: 0.9,
      });
    }
  };

  // Trigger a penalty shootout kick or dive action
  const handlePenaltyActionLock = useCallback(() => {
    const p = penaltyRef.current;
    if (p.isComplete) return;

    if (p.phase === 'AIMING') {
      p.phase = 'POWER';
      p.power = 20;
      p.powerDir = 1;
      gameAudio.playCrispClick();
      setPenaltyUi((prev) => ({
        ...prev,
        phase: 'POWER',
        resultText: 'Lock Power Bar Now!',
      }));
    } else if (p.phase === 'POWER') {
      p.phase = 'FLIGHT';
      p.flightTimer = 0;
      gameAudio.playBallShotStrike();

      const goalHalfH =
        (PITCH_BOUNDS.goalBottom - PITCH_BOUNDS.goalTop) / 2 - 14;
      if (p.turn === 'PLAYER_KICK') {
        // AI keeper picks a dive direction
        const aiDiveDir = (Math.random() * 2 - 1) * 0.95;
        p.keeperTargetY = PITCH_BOUNDS.centerY + aiDiveDir * goalHalfH;
      } else {
        // Player keeper dives toward p.aimX; AI shooter picks a corner
        p.keeperTargetY = PITCH_BOUNDS.centerY + p.aimX * goalHalfH;
        p.aimX = (Math.random() * 2 - 1) * 0.92;
      }
      setPenaltyUi((prev) => ({
        ...prev,
        phase: 'FLIGHT',
        resultText: p.turn === 'PLAYER_KICK' ? 'Shot fired!' : 'Keeper dives!',
      }));
    }
  }, []);

  // ============================================================================
  // 60 FPS GAME UPDATE LOOP
  // ============================================================================
  const update = (deltaTime: number) => {
    if (
      gameStateRef.current.status !== 'PLAYING' ||
      isGameMenuOpenRef.current ||
      isHowToPlayOpenRef.current
    ) {
      return;
    }

    const input = inputRef.current;
    const confirmNow = input.actions.confirm;
    const confirmEdge = confirmNow && !wasConfirmPressedRef.current;
    wasConfirmPressedRef.current = confirmNow;

    // Update particles
    for (let i = particlesRef.current.length - 1; i >= 0; i--) {
      const pt = particlesRef.current[i];
      pt.x += pt.vx * deltaTime;
      pt.y += pt.vy * deltaTime;
      pt.ttl -= deltaTime;
      pt.alpha = clamp(pt.ttl / pt.maxTtl, 0, 1);
      if (pt.ttl <= 0) {
        particlesRef.current.splice(i, 1);
      }
    }

    // Update Stickman Head Coaches along the touchline technical areas
    const updateCoach = (c: TouchlineCoachEntity, dt: number) => {
      c.animTime += dt;
      if (c.stateTimer > 0) {
        c.stateTimer = Math.max(0, c.stateTimer - dt);
        if (c.stateTimer <= 0) {
          c.animState = 'PACING';
          c.shoutBubble = '';
        }
      }
      if (c.animState === 'PACING') {
        c.x += c.dir * 26 * dt;
        if (c.x >= c.maxX) {
          c.x = c.maxX;
          c.dir = -1;
        } else if (c.x <= c.minX) {
          c.x = c.minX;
          c.dir = 1;
        }
      }
    };
    updateCoach(coachesRef.current.home, deltaTime);
    updateCoach(coachesRef.current.away, deltaTime);

    // Decay net ripples & screen shake
    netRippleRef.current.left = Math.max(
      0,
      netRippleRef.current.left - deltaTime * 2.2,
    );
    netRippleRef.current.right = Math.max(
      0,
      netRippleRef.current.right - deltaTime * 2.2,
    );
    cameraRef.current.shake = Math.max(
      0,
      cameraRef.current.shake - deltaTime * 25,
    );
    if (goalBannerTimerRef.current.timer > 0) {
      goalBannerTimerRef.current.timer = Math.max(
        0,
        goalBannerTimerRef.current.timer - deltaTime,
      );
    }

    // ---------------- PENALTY SHOOTOUT MINI-GAME SIMULATION ----------------
    if (screenModeRef.current === 'PENALTY_SHOOTOUT') {
      const p = penaltyRef.current;
      // Smoothly zoom camera onto right penalty box
      cameraRef.current.x +=
        (PITCH_BOUNDS.right - 160 - cameraRef.current.x) * 4 * deltaTime;
      cameraRef.current.y +=
        (PITCH_BOUNDS.centerY - cameraRef.current.y) * 4 * deltaTime;
      cameraRef.current.zoom += (1.35 - cameraRef.current.zoom) * 4 * deltaTime;

      if (p.phase === 'AIMING') {
        if (input.actions.left) p.aimX = clamp(p.aimX - deltaTime * 1.8, -1, 1);
        if (input.actions.right)
          p.aimX = clamp(p.aimX + deltaTime * 1.8, -1, 1);
        if (input.actions.up) p.aimY = clamp(p.aimY + deltaTime * 1.5, 0, 1);
        if (input.actions.down) p.aimY = clamp(p.aimY - deltaTime * 1.5, 0, 1);
        if (confirmEdge) {
          handlePenaltyActionLock();
        }
      } else if (p.phase === 'POWER') {
        p.power += p.powerDir * deltaTime * 145;
        if (p.power >= 100) {
          p.power = 100;
          p.powerDir = -1;
        } else if (p.power <= 5) {
          p.power = 5;
          p.powerDir = 1;
        }
        if (confirmEdge) {
          handlePenaltyActionLock();
        }
      } else if (p.phase === 'FLIGHT') {
        p.flightTimer += deltaTime * 2.2;
        p.ballSpin += deltaTime * 18;
        const t = clamp(p.flightTimer, 0, 1);
        const goalHalfH =
          (PITCH_BOUNDS.goalBottom - PITCH_BOUNDS.goalTop) / 2 - 12;
        const overhitMultiplier = p.power > 95 ? 1.28 : 1;
        const targetY =
          PITCH_BOUNDS.centerY + p.aimX * goalHalfH * overhitMultiplier;
        const targetX = PITCH_BOUNDS.right + 10;

        p.ballX =
          PITCH_BOUNDS.right - 165 + (targetX - (PITCH_BOUNDS.right - 165)) * t;
        p.ballY = PITCH_BOUNDS.centerY + (targetY - PITCH_BOUNDS.centerY) * t;
        p.keeperY =
          PITCH_BOUNDS.centerY +
          (p.keeperTargetY - PITCH_BOUNDS.centerY) * Math.min(1, t * 1.12);

        if (t >= 1) {
          p.phase = 'RESULT';
          p.flightTimer = 0;
          const distToKeeper = Math.abs(p.ballY - p.keeperY);
          const missedFrame =
            p.ballY < PITCH_BOUNDS.goalTop + 5 ||
            p.ballY > PITCH_BOUNDS.goalBottom - 5;
          const saved = !missedFrame && distToKeeper < 23;
          const isGoal = !missedFrame && !saved;

          if (isGoal) {
            netRippleRef.current.right = 1;
            gameAudio.playCoinPickup();
            gameAudio.playCrowdGoalRoarAndCelebration();
            spawnParticles(
              PITCH_BOUNDS.right + 12,
              p.ballY,
              '#10b981',
              24,
              150,
            );
          } else {
            cameraRef.current.shake = 8;
            gameAudio.playShieldBlock();
            gameAudio.playCrowdNearMissGasp();
            spawnParticles(p.ballX, p.ballY, '#f59e0b', 16, 120);
          }

          if (p.turn === 'PLAYER_KICK') {
            p.playerHistory.push(isGoal ? 'GOAL' : 'MISS');
            if (isGoal) {
              p.playerScore += 1;
              liveInputTrackerRef.current.heroMomentsScored += 1;
            }
            p.resultText = isGoal
              ? 'GOAL! Clinical finish into the net!'
              : missedFrame
                ? 'MISSED! Blasted wide of the post!'
                : 'SAVED by the opposition keeper!';
          } else {
            p.aiHistory.push(isGoal ? 'GOAL' : 'MISS');
            if (isGoal) p.aiScore += 1;
            else if (saved) {
              liveInputTrackerRef.current.heroMomentsScored += 1;
            }
            p.resultText = isGoal
              ? 'AI SCORES past your dive!'
              : saved
                ? 'BRILLIANT SAVE by your Goalkeeper!'
                : 'AI RATTLES THE POST & MISSES!';
          }

          setPenaltyUi({
            round: p.round,
            turn: p.turn,
            phase: 'RESULT',
            playerScore: p.playerScore,
            aiScore: p.aiScore,
            resultText: p.resultText,
            playerHistory: [...p.playerHistory],
            aiHistory: [...p.aiHistory],
          });
        }
      } else if (p.phase === 'RESULT') {
        p.flightTimer += deltaTime;
        if (p.flightTimer >= 1.35) {
          // Advance turn or finish shootout
          if (p.turn === 'PLAYER_KICK') {
            p.turn = 'AI_KICK';
            p.phase = 'AIMING';
            p.aimX = 0;
            p.ballX = PITCH_BOUNDS.right - 165;
            p.ballY = PITCH_BOUNDS.centerY;
            p.keeperY = PITCH_BOUNDS.centerY;
            p.resultText = 'YOUR KEEPER TURN: Aim dive direction & press Dive!';
            setPenaltyUi({
              round: p.round,
              turn: p.turn,
              phase: p.phase,
              playerScore: p.playerScore,
              aiScore: p.aiScore,
              resultText: p.resultText,
              playerHistory: [...p.playerHistory],
              aiHistory: [...p.aiHistory],
            });
          } else {
            // Both teams have taken `p.round` kicks
            const kicksTaken = p.round;
            const remaining = Math.max(0, 5 - kicksTaken);
            const playerLead = p.playerScore - p.aiScore;

            const isDecidedRegular =
              kicksTaken <= 5 &&
              (playerLead > remaining || -playerLead > remaining);
            const isDecidedSuddenDeath =
              kicksTaken >= 5 && p.playerScore !== p.aiScore;

            if (isDecidedRegular || isDecidedSuddenDeath) {
              p.isComplete = true;
              const winSide = p.playerScore > p.aiScore ? 'HOME' : 'AWAY';
              p.winner = winSide;
              completeMatchday(
                matchClockRef.current.homeGoals,
                matchClockRef.current.awayGoals,
                winSide,
              );
              return;
            }

            p.round += 1;
            p.turn = 'PLAYER_KICK';
            p.phase = 'AIMING';
            p.aimX = 0;
            p.ballX = PITCH_BOUNDS.right - 165;
            p.ballY = PITCH_BOUNDS.centerY;
            p.keeperY = PITCH_BOUNDS.centerY;
            p.resultText = `Round ${p.round}: Aim shot & lock power!`;
            setPenaltyUi({
              round: p.round,
              turn: p.turn,
              phase: p.phase,
              playerScore: p.playerScore,
              aiScore: p.aiScore,
              resultText: p.resultText,
              playerHistory: [...p.playerHistory],
              aiHistory: [...p.aiHistory],
            });
          }
        }
      }
      return;
    }

    // ---------------- HUB TACTICAL PREVIEW IDLE ANIMATION ----------------
    if (screenModeRef.current !== 'LIVE_MATCH') {
      cameraRef.current.x +=
        (PITCH_BOUNDS.centerX - cameraRef.current.x) * 4 * deltaTime;
      cameraRef.current.y +=
        (PITCH_BOUNDS.centerY - cameraRef.current.y) * 4 * deltaTime;
      cameraRef.current.zoom += (1 - cameraRef.current.zoom) * 4 * deltaTime;

      // Gently lerp players to their active formation anchors so switching formations in Hub animates smoothly
      const slots = FORMATIONS[formationRef.current] || FORMATIONS['4-3-3'];
      for (const p of pitchPlayersRef.current) {
        if (p.team === 'HOME') {
          const slot = slots[p.slotIndex] || slots[0];
          p.anchorX = PITCH_BOUNDS.left + slot.x * PITCH_BOUNDS.width;
          p.anchorY = PITCH_BOUNDS.top + slot.y * PITCH_BOUNDS.height;
          p.x += (p.anchorX - p.x) * 6 * deltaTime;
          p.y += (p.anchorY - p.y) * 6 * deltaTime;
        }
      }
      return;
    }

    // ---------------- LIVE 2D TOP-DOWN 22-PLAYER MATCH ENGINE ----------------
    if (
      isHalftimeModalOpenRef.current ||
      isGoalReplayModalOpenRef.current ||
      activeSetPieceRef.current ||
      activeVarReviewRef.current ||
      activeMatchSituationRef.current
    ) {
      return;
    }
    if (offsideVisualRef.current.timer > 0) {
      offsideVisualRef.current.timer = Math.max(
        0,
        offsideVisualRef.current.timer - deltaTime,
      );
    }

    // Handle active 3.5-Second Freeze-Frame Hero Moment countdown & Auto-AI fallback
    if (activeHeroMomentRef.current.active) {
      const nextRem = Math.max(
        0,
        activeHeroMomentRef.current.remainingSeconds - deltaTime,
      );
      activeHeroMomentRef.current.remainingSeconds = nextRem;
      setActiveHeroMoment((prev) => ({
        ...prev,
        remainingSeconds: nextRem,
      }));

      if (autoManageEnabledRef.current || nextRem <= 0) {
        const trait =
          activeHeroMomentRef.current.carrierPlayer?.playStyleTrait;
        const autoPick: HeroMomentChoiceId =
          trait === 'CANNON_SHOT'
            ? 'FINESSE_TOP_BINS'
            : trait === 'TIKI_TAKA_MAESTRO'
              ? 'SWEAT_SQUARE_PASS'
              : Math.random() < 0.5
                ? 'FINESSE_TOP_BINS'
                : 'CHIP_DRIBBLE_KEEPER';
        handleResolveHeroMoment(autoPick);
      }
      return;
    }

    if (matchSpeedRef.current <= 2) {
      liveInputTrackerRef.current.frames1x2x += 1;
    } else {
      liveInputTrackerRef.current.frames4x += 1;
    }
    const simDt = deltaTime * matchSpeedRef.current;
    const mc = matchClockRef.current;
    const totalMatchDuration = Math.max(45, customMatchDurationRef.current);
    const durationScale = 90 / totalMatchDuration;
    heroMomentCooldownRef.current = Math.max(
      0,
      heroMomentCooldownRef.current - simDt,
    );
    if (callForPassTimerRef.current > 0) {
      callForPassTimerRef.current = Math.max(
        0,
        callForPassTimerRef.current - deltaTime,
      );
      if (callForPassTimerRef.current <= 0) {
        setIsCallingForPassUi(false);
      }
    }

    mc.elapsedRealSeconds += simDt;
    mc.shotGlobalCooldown = Math.max(0, mc.shotGlobalCooldown - simDt);
    mc.crowdExcitement = Math.max(0.2, mc.crowdExcitement - deltaTime * 0.28);

    if (mc.shoutCooldown > 0) {
      mc.shoutCooldown = Math.max(0, mc.shoutCooldown - simDt);
      setShoutCooldown(Math.ceil(mc.shoutCooldown));
    }
    if (mc.activeShoutTimer > 0) {
      mc.activeShoutTimer = Math.max(0, mc.activeShoutTimer - simDt);
      if (mc.activeShoutTimer <= 0) {
        mc.activeShout = null;
        setActiveShoutText('');
      }
    }

    const currentMinute = Math.min(
      90,
      Math.floor((mc.elapsedRealSeconds / totalMatchDuration) * 90),
    );
    if (currentMinute !== matchMinute) {
      setMatchMinute(currentMinute);
      const totalFrames = mc.homePossFrames + mc.awayPossFrames;
      setHomePossession(Math.round((mc.homePossFrames / totalFrames) * 100));

      // Spawn a Clock-Paused 3-Choice Special Match Situation at 28' and 67'
      if (
        (currentMinute === 28 || currentMinute === 67) &&
        !activeSetPieceRef.current &&
        !activeVarReviewRef.current &&
        !activeHeroMomentRef.current.active &&
        !autoManageEnabledRef.current &&
        IN_MATCH_SPECIAL_SITUATIONS.length > 0
      ) {
        const normalPool = IN_MATCH_SPECIAL_SITUATIONS.filter((s) => !s.isRareCrowdChaos);
        const rarePool = IN_MATCH_SPECIAL_SITUATIONS.filter((s) => s.isRareCrowdChaos);
        const useRare = rarePool.length > 0 && Math.random() < 0.22;
        const pool = useRare ? rarePool : normalPool.length > 0 ? normalPool : IN_MATCH_SPECIAL_SITUATIONS;
        const pickedSit = pool[Math.floor(Math.random() * pool.length)];
        if (pickedSit) {
          hapticWhistle();
          if (pickedSit.isRareCrowdChaos) {
            spawnParticles(PITCH_BOUNDS.right - 90, PITCH_BOUNDS.centerY, '#ef4444', 18, 95);
            spawnParticles(PITCH_BOUNDS.right - 120, PITCH_BOUNDS.centerY + 35, '#94a3b8', 22, 70);
          }
          setActiveMatchSituation(pickedSit);
          activeMatchSituationRef.current = pickedSit;
        }
      }

      // Rotate localized stadium crowd chants, play Crowd Cheer Wave & trigger Lore/Situation Banter every 12 match minutes
      if (currentMinute > 0 && currentMinute % 12 === 0) {
        const chants = activeLangRef.current.commentary.crowdChants;
        mc.activeChantText =
          chants[(currentMinute / 12) % chants.length] || 'OLÉ! OLÉ!';
        mc.chantSide = mc.homeGoals >= mc.awayGoals ? 'HOME' : 'AWAY';
        gameAudio.playCrowdCheerWave();
        if (isAmbienceEnabledRef.current) {
          triggerProceduralAmbienceSample(activeAmbienceRef.current);
        }
        if (
          !dualCommentary.getSnapshot().isSpeaking &&
          currentMinute < 42 &&
          currentMinute < 86
        ) {
          dualCommentary.speakLiveSituationBanter(
            buildBanterContext({
              minute: currentMinute,
              homeScore: mc.homeGoals,
              awayScore: mc.awayGoals,
            }),
          );
        }
      }

      // 1. AUTO-SUBSTITUTION ENGINE (Swaps fatigued <58% starters for fresh bench players)
      const maxSubs = getConfig('maxSubstitutions') as number;
      if (
        autoSubEnabledRef.current &&
        subsUsedRef.current < maxSubs &&
        currentMinute >= 52 &&
        currentMinute % 6 === 0
      ) {
        let worstStam = 62;
        let worstSlot = -1;
        for (const p of pitchPlayersRef.current) {
          if (p.team === 'HOME' && p.slotIndex > 0 && p.stamina < worstStam) {
            worstStam = p.stamina;
            worstSlot = p.slotIndex;
          }
        }
        if (worstSlot > 0) {
          const benchIdx = 12 + (subsUsedRef.current % 4);
          handleSquadSlotClick(worstSlot);
          setTimeout(() => handleSquadSlotClick(benchIdx), 10);
        }
      }

      // 2. AUTO-MANAGE / AI ASSISTANT COACH (Fires optimal Shouts & Mentality adjustments)
      if (autoManageEnabledRef.current && mc.shoutCooldown <= 0) {
        if (mc.homeGoals < mc.awayGoals) {
          triggerTouchlineShout('DEMAND_MORE');
          setMentality('ALL_OUT_ATTACK');
        } else if (mc.homeGoals > mc.awayGoals && currentMinute >= 72) {
          triggerTouchlineShout('TIGHTEN_UP');
          setMentality('DEFENSIVE');
        } else if (currentMinute % 15 === 0) {
          triggerTouchlineShout('ENCOURAGE');
        }
      }

      // 3. REAL-TIME AI RIVAL STICKMAN HEAD COACH STRATEGY BATTLES & ANTI-META COUNTER-LOCK
      const curTotalPossFrames = Math.max(
        1,
        mc.homePossFrames + mc.awayPossFrames,
      );
      const liveHomePossPct = Math.round(
        (mc.homePossFrames / curTotalPossFrames) * 100,
      );
      if (liveHomePossPct > 62) {
        highPossessionStreakSecRef.current += totalMatchDuration / 90;
      } else {
        highPossessionStreakSecRef.current = Math.max(
          0,
          highPossessionStreakSecRef.current - (totalMatchDuration / 90) * 0.5,
        );
      }

      // Trigger "📡 TACTICAL SCOUT COUNTER-LOCK!" if holding >62% possession for 25+ match minutes without adapting
      const possessionMinutesHeld =
        (highPossessionStreakSecRef.current / totalMatchDuration) * 90;
      const shouldTriggerCounterLock =
        !isCounterLockedByAiRef.current &&
        (possessionMinutesHeld >= 25 ||
          (consecutiveSameTacticCountRef.current >= 2 && currentMinute >= 24));

      const shouldShiftStage1 = currentMinute >= 30 && mc.rivalShiftStage === 0;
      const shouldShiftStage2 = currentMinute >= 62 && mc.rivalShiftStage === 1;
      const shouldShiftStage3 =
        currentMinute >= 78 &&
        mc.rivalShiftStage === 2 &&
        mc.homeGoals !== mc.awayGoals;

      if (
        shouldTriggerCounterLock ||
        shouldShiftStage1 ||
        shouldShiftStage2 ||
        shouldShiftStage3
      ) {
        mc.rivalShiftStage += 1;
        const oClub = opponentClubRef.current;
        const hardCounter = getHardCounterTacticAndFormation(
          tacticalPhilosophyRef.current,
          formationRef.current,
        );
        const newFmt = hardCounter.formation;
        const newPhil =
          TACTICAL_PHILOSOPHIES.find((p) => p.id === hardCounter.philosophy) ||
          TACTICAL_PHILOSOPHIES[0];
        mc.awayLiveFormation = newFmt;
        (
          mc as { awayLivePhilosophy?: TacticalPhilosophyId }
        ).awayLivePhilosophy = newPhil.id;
        mc.awayLiveMentality = hardCounter.mentality;

        setIsCounterLockedByAi(true);
        isCounterLockedByAiRef.current = true;
        highPossessionStreakSecRef.current = 0;

        coachesRef.current.away.animState =
          mc.awayGoals < mc.homeGoals ? 'GALAXY_BRAIN' : 'SHOUTING';
        coachesRef.current.away.stateTimer = 4.2;
        coachesRef.current.away.shoutBubble = `${newFmt} • ${newPhil.shortName.toUpperCase()}!`;
        setAwayCoachUiState({
          animState: mc.awayGoals < mc.homeGoals ? 'GALAXY_BRAIN' : 'SHOUTING',
          bubble: `${newFmt} • ${newPhil.shortName.toUpperCase()}!`,
        });

        const alertStr = `⚠️ RIVAL COACH COUNTERED YOUR TACTIC! ${oClub.coach.name} shifted ${oClub.code} to ${hardCounter.family.icon} ${newFmt} ${newPhil.shortName} — Switch formation/philosophy to break their lock!`;
        setRivalTacticAlert(alertStr);
        setCommentaryTicker(alertStr);
        gameAudio.playConfirmSelect();
        dualCommentary.speakTouchlineTactics(
          buildBanterContext({
            minute: currentMinute,
            awayFormation: newFmt,
            awayPhilosophy: newPhil.id,
          }),
          'RIVAL_TACTIC_SHIFT',
        );
      }
    }

    // Halftime whistle at 45' -> Trigger Interactive 16:9 Halftime Stickman Dressing Room Team Talk
    if (currentMinute >= 45 && !mc.halftimeTriggered) {
      mc.halftimeTriggered = true;
      mc.kickoffPauseTimer = 1.6;
      gameAudio.playConfirmSelect();
      gameAudio.playCrowdCheerWave();
      hapticWhistle();
      spawn22PitchPlayers(
        userClubRef.current,
        opponentClubRef.current,
        userSquadRef.current,
        formationRef.current,
        'AWAY',
      );
      setIsHalftimeModalOpen(true);
      isHalftimeModalOpenRef.current = true;
      setCommentaryTicker(
        activeLangRef.current.commentary.halftime(
          userClubRef.current.code,
          mc.homeGoals,
          mc.awayGoals,
          opponentClubRef.current.code,
        ),
      );
      dualCommentary.speakMilestone(
        buildBanterContext({
          minute: 45,
          homeScore: mc.homeGoals,
          awayScore: mc.awayGoals,
        }),
        'HALFTIME',
      );
      return;
    }

    // Full-time whistle at 90'
    if (mc.elapsedRealSeconds >= totalMatchDuration) {
      gameAudio.playLevelUpStinger();
      hapticWhistle();
      if (
        (isCupFixtureRef.current ||
          isKnockoutStage(tournamentRunRef.current.phase)) &&
        mc.homeGoals === mc.awayGoals
      ) {
        startPenaltyShootout();
      } else {
        completeMatchday(mc.homeGoals, mc.awayGoals);
      }
      return;
    }

    // Post-goal / Kickoff reset celebration pause so scores stay authentic!
    if (mc.kickoffPauseTimer > 0) {
      mc.kickoffPauseTimer = Math.max(0, mc.kickoffPauseTimer - deltaTime);
      return;
    }

    const ball = ballRef.current;
    const players = pitchPlayersRef.current;
    const hc = hardcoreRef.current;
    const fac = clubFacilitiesRef.current;
    const htBuff = halftimeBuffRef.current;
    const htActive = currentMinute <= htBuff.expiresAtMinute;
    const activeCoachProf = getCoachStrategyProfile(
      coachArchetypeOverrideRef.current ||
      userClubRef.current.coach.archetype,
    );
    const masteryAmp = 1 + (coachMasteryLevelRef.current - 1) * 0.03;
    const activeStadSpec = getBuyableStadiumSpec(equippedStadiumIdRef.current);
    const activeDrillSpec = getTrainingDrill12Spec(
      activeNextMatchDrillIdRef.current,
    );
    const hSyn = homeSynergyRef.current;
    const aSyn = awaySynergyRef.current;
    const tacCounter = tacticalCounterEvalRef.current;
    const activeBattleMods =
      lockedBattleModifiersRef.current || preMatchBattleReportRef.current.modifiers;
    const matchChallenge = computeLiveMatchChallengeModifiers({
      homeBaseOvr: userClubRef.current.baseOvr,
      awayBaseOvr: opponentClubRef.current.baseOvr,
      homeIsMaxHarmony: hSyn.isMaxHarmony,
      awayCoachArchetype: opponentClubRef.current.coach.archetype,
      awayWorldRank: opponentClubRef.current.worldRank,
      battleModifiers: activeBattleMods,
    });
    const awayPhilSpec =
      TACTICAL_PHILOSOPHIES.find(
        (tp) =>
          tp.id ===
          (mc.awayLivePhilosophy || opponentClubRef.current.preferredPhilosophy),
      ) || TACTICAL_PHILOSOPHIES[0];

    const analyticsCohesion =
      (1 + (clamp(fac.analyticsSuiteLevel || 1, 1, 5) - 1) * 0.03) *
      activeCoachProf.tacticalCohesionMult *
      masteryAmp;
    const scienceDrainFactor = Math.max(
      0.46,
      (1 - clamp(fac.sportsScienceLevel || 1, 1, 5) * 0.06) *
      activeCoachProf.staminaDrainFactor *
      hSyn.pitchStaminaDrainMult *
      activeBattleMods.casualStaminaDrainScale *
      activeBattleMods.heatStaminaDrainScale *
      (activeDrillSpec ? activeDrillSpec.staminaDrainMult : 1),
    );

    // Record lightweight 150-frame (~5s) circular Ring-Buffer for Instant Goal Replay
    replayRingBufferRef.current.push({
      ballX: ball.x,
      ballY: ball.y,
      ballZ: ball.z,
      ballVx: ball.vx,
      ballVy: ball.vy,
      ballSpin: ball.spin,
      isShot: ball.isShot,
      players: players.map((pl) => ({
        x: pl.x,
        y: pl.y,
        team: pl.team,
        shirtNumber: pl.squadPlayer.shirtNumber || pl.slotIndex + 1,
        shortName: pl.squadPlayer.shortName || pl.squadPlayer.name,
        isGK: pl.slotIndex === 0,
      })),
    });
    if (replayRingBufferRef.current.length > 150) {
      replayRingBufferRef.current.shift();
    }

    const baseSpeed =
      (getConfig('playerBaseSpeed') as number) *
      (0.88 + (hc.tempo / 100) * 0.22);
    const passSpeed =
      (getConfig('ballPassSpeed') as number) *
      (0.9 + (hc.passDirectness / 100) * 0.2) *
      analyticsCohesion *
      activeCoachProf.passCompletionMult *
      activeStadSpec.homeStatMult *
      tacCounter.homePassCompletionMult *
      matchChallenge.homeBattleBridgeMult *
      matchChallenge.homeHeatCounterSpaceMult *
      (activeDrillSpec ? activeDrillSpec.passSpeedMult : 1) *
      (htActive ? htBuff.passAndInterceptBoost : 1);
    const lateComebackMult =
      currentMinute >= 75 ? activeCoachProf.lateComebackShotMult : 1;
    const shotSpeed =
      (getConfig('ballShotSpeed') as number) *
      0.92 *
      activeStadSpec.homeStatMult *
      lateComebackMult *
      tacCounter.homeShotCreationMult *
      matchChallenge.homeBattleBridgeMult *
      matchChallenge.homeHeatShotPowerMult *
      (activeDrillSpec ? activeDrillSpec.shotSpeedMult : 1) *
      (htActive ? htBuff.shotAndPressBoost : 1);
    const staminaDrain =
      (getConfig('staminaDrainRate') as number) *
      durationScale *
      (0.8 + (hc.pressTrigger / 100) * 0.35) *
      scienceDrainFactor;

    // Spin ball based on velocity
    const ballSpeed = Math.hypot(ball.vx, ball.vy);
    ball.spin += (ballSpeed * 0.018 + 0.4) * simDt;

    // Track possession
    if (ball.lastTouchTeam === 'HOME') {
      mc.homePossFrames += 1;
    } else {
      mc.awayPossFrames += 1;
    }

    // Active 2026 Tactical Philosophy & Granular Slider Modifiers
    const philSpec =
      TACTICAL_PHILOSOPHIES.find(
        (tp) => tp.id === tacticalPhilosophyRef.current,
      ) || TACTICAL_PHILOSOPHIES[0];

    const mentalityShiftMap: Record<MentalityType, number> = {
      ULTRA_DEFENSIVE: -0.11,
      DEFENSIVE: -0.06,
      BALANCED: 0.02,
      ATTACKING: 0.08,
      ALL_OUT_ATTACK: 0.14,
    };
    const pressingShiftMap: Record<PressingLineType, number> = {
      LOW_BLOCK: -0.08,
      MID_BLOCK: 0,
      HIGH_LINE_TRAP: 0.06,
      GEGENPRESS: 0.1,
    };
    const widthScaleMap: Record<BuildUpWidthType, number> = {
      NARROW_MIDDLE: 0.72,
      BALANCED: 1.0,
      WIDE_OVERLOADS: 1.24,
      RELATIONIST_ONETWOS: 0.88,
    };

    const hcLineShift = ((hc.lineHeight - 50) / 100) * 0.12;
    const timeWasteShift = hc.timeWasting ? -0.06 : 0;
    const homeMentalityShift =
      mentalityShiftMap[mentalityRef.current] +
      pressingShiftMap[pressingLineRef.current] * 0.5 +
      hcLineShift +
      timeWasteShift;
    const shoutShift =
      mc.activeShout === 'DEMAND_MORE'
        ? 0.06
        : mc.activeShout === 'TIGHTEN_UP'
          ? -0.05
          : 0;
    const widthScale = widthScaleMap[buildUpWidthRef.current];

    // Normalize ball position (0..1 across pitch)
    const ballNormX = clamp(
      (ball.x - PITCH_BOUNDS.left) / PITCH_BOUNDS.width,
      0,
      1,
    );
    const ballNormY = clamp(
      (ball.y - PITCH_BOUNDS.top) / PITCH_BOUNDS.height,
      0,
      1,
    );

    const homeSlots = FORMATIONS[formationRef.current] || FORMATIONS['4-3-3'];
    const awaySlots =
      FORMATIONS[
      mc.awayLiveFormation || opponentClubRef.current.preferredFormation
      ] || FORMATIONS['4-3-3'];

    // Find closest & second-closest player per team to press the ball (Gegenpress sends 2 pressers!)
    let closestHomeId = '';
    let secondHomeId = '';
    let closestHomeDist = 999999;
    let secondHomeDist = 999999;

    let closestAwayId = '';
    let secondAwayId = '';
    let closestAwayDist = 999999;
    let secondAwayDist = 999999;

    for (const p of players) {
      if (p.slotIndex === 0) continue; // Keepers stay near box
      const d = Math.hypot(p.x - ball.x, p.y - ball.y);
      if (p.team === 'HOME') {
        if (d < closestHomeDist) {
          secondHomeDist = closestHomeDist;
          secondHomeId = closestHomeId;
          closestHomeDist = d;
          closestHomeId = p.id;
        } else if (d < secondHomeDist) {
          secondHomeDist = d;
          secondHomeId = p.id;
        }
      } else {
        if (d < closestAwayDist) {
          secondAwayDist = closestAwayDist;
          secondAwayId = closestAwayId;
          closestAwayDist = d;
          closestAwayId = p.id;
        } else if (d < secondAwayDist) {
          secondAwayDist = d;
          secondAwayId = p.id;
        }
      }
    }

    const isHomeGegenpress =
      pressingLineRef.current === 'GEGENPRESS' ||
      tacticalPhilosophyRef.current === 'GEGENPRESSING' ||
      mc.activeShout === 'DEMAND_MORE';

    // Update all 22 autonomous players
    for (const p of players) {
      p.actionCooldown = Math.max(0, p.actionCooldown - simDt);
      p.boostTimer = Math.max(0, p.boostTimer - simDt);

      const safePlayerName = isCleanNameToken(p.squadPlayer?.shortName)
        ? p.squadPlayer.shortName
        : isCleanNameToken(p.squadPlayer?.name)
          ? p.squadPlayer.name
          : 'L. Vance';

      // Update dynamic tactical anchor
      if (p.team === 'HOME') {
        const slot = homeSlots[p.slotIndex] || homeSlots[0];
        if (p.slotIndex === 0) {
          // Goalkeeper actively narrows shooting angle and dives toward incoming shots
          p.anchorX = PITCH_BOUNDS.left + 24;
          const targetGkY =
            ball.isShot && ball.vx < 0
              ? ball.targetY
              : PITCH_BOUNDS.centerY + (ball.y - PITCH_BOUNDS.centerY) * 0.78;
          p.anchorY = clamp(
            targetGkY,
            PITCH_BOUNDS.goalTop + 14,
            PITCH_BOUNDS.goalBottom - 14,
          );
        } else {
          let roleShiftX = 0;
          let roleShiftY = 0;

          // 2026 Full-Back / Wing-Back Role adjustments (slots 1 and 4)
          const isWideBack = p.slotIndex === 1 || p.slotIndex === 4;
          if (isWideBack && ball.lastTouchTeam === 'HOME') {
            if (fullBackRoleRef.current === 'INVERTED_MIDFIELD') {
              roleShiftX = 0.14;
              roleShiftY = p.slotIndex === 1 ? 0.16 : -0.16;
            } else if (fullBackRoleRef.current === 'OVERLAPPING') {
              roleShiftX = 0.22;
              roleShiftY = p.slotIndex === 1 ? -0.06 : 0.06;
            } else if (fullBackRoleRef.current === 'STAY_BACK_3') {
              roleShiftX = -0.05;
              roleShiftY = p.slotIndex === 1 ? 0.06 : -0.06;
            }
          }

          // Attacking penetration boost for forwards & attacking mids when team has ball
          if (
            ball.lastTouchTeam === 'HOME' &&
            (slot.role === 'FWD' || p.slotIndex >= 7)
          ) {
            roleShiftX += 0.09;
          }

          // Total Fluidity & Relationism dynamic roam
          const fluidWave =
            philSpec.fluidRoamFactor *
            0.045 *
            Math.sin(mc.elapsedRealSeconds * 1.8 + p.slotIndex * 1.3);

          const centeredY = 0.5 + (slot.y - 0.5) * widthScale + roleShiftY;

          let dynamicX = clamp(
            slot.x +
            roleShiftX +
            fluidWave +
            (ballNormX - 0.5) * 0.32 +
            homeMentalityShift +
            shoutShift,
            0.09,
            0.94,
          );
          let dynamicY = clamp(
            centeredY + (ballNormY - 0.5) * 0.22 - fluidWave * 0.6,
            0.06,
            0.94,
          );

          // Relationism (Escadinhas): teammates gravitate toward the ball side to form one-two triangles
          if (
            (buildUpWidthRef.current === 'RELATIONIST_ONETWOS' ||
              tacticalPhilosophyRef.current === 'RELATIONISM') &&
            ball.lastTouchTeam === 'HOME'
          ) {
            dynamicY = dynamicY * 0.72 + ballNormY * 0.28;
          }

          // Mode 12 "Feed the Legend (★ YOU)": Smart forward channel runs into prime 18-yard scoring pockets!
          if (isLegendSquadPlayer(p.squadPlayer)) {
            const legBoost = computeLegendAttackingRunBoost({
              role: p.squadPlayer.position || slot.role,
              baseNormX: dynamicX,
              baseNormY: dynamicY,
              ballNormX,
              ballNormY,
              elapsedSec: mc.elapsedRealSeconds,
              homeHasPossession: ball.lastTouchTeam === 'HOME',
              isCallingForPass: callForPassTimerRef.current > 0,
            });
            dynamicX = legBoost.targetNormX;
            dynamicY = legBoost.targetNormY;
          }

          p.anchorX = PITCH_BOUNDS.left + dynamicX * PITCH_BOUNDS.width;
          p.anchorY = PITCH_BOUNDS.top + dynamicY * PITCH_BOUNDS.height;
        }
      } else {
        const slot = awaySlots[p.slotIndex] || awaySlots[0];
        if (p.slotIndex === 0) {
          p.anchorX = PITCH_BOUNDS.right - 24;
          const targetGkY =
            ball.isShot && ball.vx > 0
              ? ball.targetY
              : PITCH_BOUNDS.centerY + (ball.y - PITCH_BOUNDS.centerY) * 0.78;
          p.anchorY = clamp(
            targetGkY,
            PITCH_BOUNDS.goalTop + 14,
            PITCH_BOUNDS.goalBottom - 14,
          );
        } else {
          // Away team also makes dangerous attacking runs when in possession
          const awayAttackPush =
            ball.lastTouchTeam === 'AWAY' && slot.role === 'FWD' ? -0.09 : 0;
          const dynamicX = clamp(
            1 - slot.x + awayAttackPush + (ballNormX - 0.5) * 0.32,
            0.06,
            0.91,
          );
          const dynamicY = clamp(
            1 - slot.y + (ballNormY - 0.5) * 0.22,
            0.06,
            0.94,
          );
          p.anchorX = PITCH_BOUNDS.left + dynamicX * PITCH_BOUNDS.width;
          p.anchorY = PITCH_BOUNDS.top + dynamicY * PITCH_BOUNDS.height;
        }
      }

      if (p.isSentOff) {
        p.vx = 0;
        p.vy = 0;
        p.x = PITCH_BOUNDS.centerX;
        p.y = PITCH_BOUNDS.top - 24;
        return;
      }

      // Compute movement target
      let moveTargetX = p.anchorX;
      let moveTargetY = p.anchorY;
      const isBallOwner = ball.ownerId === p.id;
      const isPrimaryPresser =
        p.id === closestHomeId || p.id === closestAwayId;
      const isSecondaryPresser =
        (isHomeGegenpress &&
          p.id === secondHomeId &&
          ball.lastTouchTeam === 'AWAY') ||
        (p.id === secondAwayId &&
          ball.lastTouchTeam === 'HOME' &&
          closestAwayDist < 220);

      if (isBallOwner) {
        // Dribble purposefully toward opponent goal box
        moveTargetX =
          p.team === 'HOME' ? PITCH_BOUNDS.right - 65 : PITCH_BOUNDS.left + 65;
        moveTargetY = p.anchorY * 0.48 + PITCH_BOUNDS.centerY * 0.52;
      } else if (isPrimaryPresser) {
        moveTargetX = ball.x;
        moveTargetY = ball.y;
      } else if (isSecondaryPresser) {
        // Second presser closes down passing angle
        moveTargetX = (ball.x + p.anchorX) * 0.5;
        moveTargetY = (ball.y + p.anchorY) * 0.5;
      } else if (
        ball.ownerId === null &&
        Math.hypot(p.x - ball.x, p.y - ball.y) < 185
      ) {
        moveTargetX = ball.x;
        moveTargetY = ball.y;
      }

      const dx = moveTargetX - p.x;
      const dy = moveTargetY - p.y;
      const dist = Math.hypot(dx, dy);

      // Real-life fatigue & minor knock penalty when stamina drops below 35%
      const lowStaminaPenalty =
        p.stamina < 35 ? 0.82 : 1.0;
      const injuryKnockPenalty =
        (p.squadPlayer.injuryDaysRemaining || 0) > 0 ? 0.88 : 1.0;
      // Positional Familiarity: 100% in natural role, -8% when out of position!
      const pSlotRole =
        p.team === 'HOME'
          ? (homeSlots[p.slotIndex] || homeSlots[0]).role
          : (awaySlots[p.slotIndex] || awaySlots[0]).role;
      const slotFamiliarityMult =
        pSlotRole === p.squadPlayer.position ? 1.0 : 0.92;
      const pGear = computePlayerGearBonuses({
        equippedShirtId: p.squadPlayer.equippedShirtId,
        equippedBootsId: p.squadPlayer.equippedBootsId,
        equippedAccessoryId: p.squadPlayer.equippedAccessoryId,
        preferLongSleeve: p.squadPlayer.preferLongSleeve,
      });
      const staminaFactor =
        (0.68 + 0.32 * (p.stamina / 100)) *
        lowStaminaPenalty *
        injuryKnockPenalty;
      const paceFactor =
        0.75 +
        (Math.min(99, p.squadPlayer.pace + pGear.paceBonus) / 100) * 0.44;
      const shoutSpeedBoost = p.boostTimer > 0 ? 1.14 : 1;
      const trId = p.squadPlayer.playStyleTrait || '';
      const playerTraits = p.squadPlayer.playStyles || [trId];
      const hasAnyTrait = (ids: string[]) =>
        ids.some((id) => playerTraits.includes(id));
      const speedDemonTraitBoost =
        hasAnyTrait([
          'SPEED_DEMON',
          'DEF_RECOVERY_SPRINTER',
          'DEF_OVERLAPPING_EXPRESS',
          'MID_HALF_SPACE_INFILTRATOR',
          'FWD_GHOST_BEHIND_LINE',
        ]) &&
          (isBallOwner || ball.lastTouchTeam === p.team || isPrimaryPresser)
          ? 1.16
          : 1;
      const teamSynSpeed =
        p.team === 'HOME' ? hSyn.pitchSpeedMult : aSyn.pitchSpeedMult;
      const aeroBootSponsorMult =
        p.team === 'HOME' && commercialPayoutRef.current.hasAeroStrikeSpeedBuff
          ? 1.04
          : 1.0;
      const coachAndDrillSpeed =
        p.team === 'HOME'
          ? activeCoachProf.pressingSpeedMult *
          aeroBootSponsorMult *
          matchChallenge.homeGritSpeedMult *
          (activeDrillSpec ? activeDrillSpec.pressSpeedMult : 1) *
          teamSynSpeed
          : matchChallenge.awayCoachPressSpeedMult * teamSynSpeed;
      const htPressSpeed =
        p.team === 'HOME' && htActive ? htBuff.shotAndPressBoost : 1;
      const philTempo =
        p.team === 'HOME' ? philSpec.tempoBoost : awayPhilSpec.tempoBoost;
      const legendOffBallMult =
        p.team === 'HOME' &&
          !isBallOwner &&
          isLegendSquadPlayer(p.squadPlayer) &&
          ball.lastTouchTeam === 'HOME'
          ? callForPassTimerRef.current > 0
            ? 1.24
            : 1.18
          : 1.0;
      const maxSpd =
        baseSpeed *
        staminaFactor *
        paceFactor *
        slotFamiliarityMult *
        shoutSpeedBoost *
        speedDemonTraitBoost *
        coachAndDrillSpeed *
        htPressSpeed *
        philTempo *
        legendOffBallMult;

      if (dist > 4) {
        p.vx = (dx / dist) * maxSpd;
        p.vy = (dy / dist) * maxSpd;
        const stepDist = Math.hypot(p.vx, p.vy) * simDt;
        if (p.team === 'HOME') {
          matchTelemetryRef.current.homeDistanceUnits += stepDist;
        } else {
          matchTelemetryRef.current.awayDistanceUnits += stepDist;
        }
        p.x += p.vx * simDt;
        p.y += p.vy * simDt;

        if (p.slotIndex > 0) {
          p.stamina = Math.max(
            22,
            p.stamina -
            staminaDrain *
            Math.max(0.65, 1 - pGear.staminaSavePct / 100) *
            (isPrimaryPresser || isBallOwner ? 1.25 : 0.65) *
            simDt,
          );
        }
      } else {
        p.vx = 0;
        p.vy = 0;
      }

      // Keep inside pitch boundaries
      p.x = clamp(p.x, PITCH_BOUNDS.left + 12, PITCH_BOUNDS.right - 12);
      p.y = clamp(p.y, PITCH_BOUNDS.top + 12, PITCH_BOUNDS.bottom - 12);

      // Check ball acquisition / tackle / interception (50 Positional DEF/MID PlayStyles + Training Drill + Tactical Counter)
      const hasDefTackleTrait = hasAnyTrait([
        'BRICK_WALL',
        'DEF_SLIDE_SURGEON',
        'DEF_SHOT_BLOCKER',
        'MID_BALL_WINNING_DESTROYER',
        'MID_COUNTER_PRESS_TRIGGER',
      ]);
      const baseTackleRad = hasDefTackleTrait ? 26.5 : 22;
      const teamTackleMult =
        p.team === 'HOME'
          ? hSyn.pitchTackleMult * tacCounter.homeInterceptionMult
          : (aSyn.pitchTackleMult * matchChallenge.awaySuperpowerTackleMult) /
          tacCounter.homePossessionBreakMult;
      const tackleRadius =
        (p.team === 'HOME' && activeDrillSpec
          ? baseTackleRad * activeDrillSpec.tackleRadiusMult
          : baseTackleRad) *
        clamp(teamTackleMult, 0.88, 1.18);
      const distToBall = Math.hypot(p.x - ball.x, p.y - ball.y);
      if (distToBall < tackleRadius && p.actionCooldown <= 0 && ball.z < 19) {
        if (ball.ownerId === null) {
          const tel = matchTelemetryRef.current;
          if (
            offsideTrackerRef.current.pendingTeam === p.team &&
            !offsideTrackerRef.current.isBorderline
          ) {
            const laserX = offsideTrackerRef.current.secondLastDefX;
            offsideTrackerRef.current.pendingTeam = null;
            offsideVisualRef.current = {
              timer: 2.2,
              laserX,
              side: p.y < PITCH_BOUNDS.centerY ? 'TOP' : 'BOTTOM',
              label: 'OFFSIDE!',
            };
            hapticWhistle();
            gameAudio.playShieldBlock();
            if (p.team === 'HOME') tel.homeFoulsOffsides += 1;
            else tel.awayFoulsOffsides += 1;
            const oppDef =
              players.find((d) => d.team !== p.team && d.slotIndex <= 3) ||
              players.find((d) => d.team !== p.team);
            if (oppDef) {
              ball.ownerId = oppDef.id;
              ball.lastTouchTeam = oppDef.team;
              oppDef.x = clamp(laserX, PITCH_BOUNDS.left + 80, PITCH_BOUNDS.right - 80);
              ball.x = oppDef.x;
              ball.y = oppDef.y;
            }
            tel.pendingPassTeam = null;
            setCommentaryTicker(
              `🚩 OFFSIDE! Assistant Referee raises the checkered flag on ${safePlayerName}! Indirect free kick awarded.`,
            );
            return;
          }
          offsideTrackerRef.current.pendingTeam = null;
          if (tel.pendingPassTeam === p.team) {
            if (p.team === 'HOME') tel.homePassesCompleted += 1;
            else tel.awayPassesCompleted += 1;
          } else if (tel.pendingPassTeam && tel.pendingPassTeam !== p.team) {
            if (p.team === 'HOME') tel.homeTackles += 1;
            else tel.awayTackles += 1;
          }
          tel.pendingPassTeam = null;
          ball.ownerId = p.id;
          ball.lastTouchTeam = p.team;
          ball.lastTouchPlayerName = safePlayerName;
          ball.isShot = false;
        } else if (ball.ownerId !== p.id) {
          const currentOwner = players.find((o) => o.id === ball.ownerId);
          if (currentOwner && currentOwner.team !== p.team) {
            // Attackers inside the final third get slight dribble protection so they can get shots off!
            const oppGoalX =
              currentOwner.team === 'HOME'
                ? PITCH_BOUNDS.right
                : PITCH_BOUNDS.left;
            const inScoringZone =
              Math.hypot(oppGoalX - currentOwner.x, PITCH_BOUNDS.centerY - currentOwner.y) <
              270;

            const brickWallBonus =
              p.squadPlayer.playStyleTrait === 'BRICK_WALL' ? 14 : 0;
            const htDefBonus =
              p.team === 'HOME' && htActive
                ? (htBuff.defenseAndGkBoost - 1) * 55
                : 0;
            const tacklerEffBonus =
              (p.team === 'HOME'
                ? hSyn.effectiveMatchOvr - 75
                : aSyn.effectiveMatchOvr - 75) * 0.45;
            const dribblerEffBonus =
              (currentOwner.team === 'HOME'
                ? hSyn.effectiveMatchOvr - 75
                : aSyn.effectiveMatchOvr - 75) * 0.45;
            const ownerGear = computePlayerGearBonuses({
              equippedShirtId: currentOwner.squadPlayer.equippedShirtId,
              equippedBootsId: currentOwner.squadPlayer.equippedBootsId,
              equippedAccessoryId: currentOwner.squadPlayer.equippedAccessoryId,
              preferLongSleeve: currentOwner.squadPlayer.preferLongSleeve,
            });
            const tackleScore =
              (p.squadPlayer.tackling + pGear.tacklingBonus) *
              slotFamiliarityMult *
              (p.team === 'HOME' ? matchChallenge.homeBattleBridgeMult : 1) +
              tacklerEffBonus +
              brickWallBonus +
              htDefBonus +
              (p.boostTimer > 0 ? 10 : 0) +
              Math.random() * 26;
            const dribbleScore =
              currentOwner.squadPlayer.pace +
              ownerGear.dribblingBonus +
              ownerGear.paceBonus * 0.5 +
              dribblerEffBonus +
              (inScoringZone ? 14 : 0) +
              Math.random() * 30;
            if (tackleScore > dribbleScore) {
              const prevOwnerName = isCleanNameToken(
                currentOwner.squadPlayer?.shortName,
              )
                ? currentOwner.squadPlayer.shortName
                : 'Attacker';
              if (p.team === 'HOME') {
                matchTelemetryRef.current.homeTackles += 1;
              } else {
                matchTelemetryRef.current.awayTackles += 1;
              }
              matchTelemetryRef.current.pendingPassTeam = null;
              ball.ownerId = p.id;
              ball.lastTouchTeam = p.team;
              ball.lastTouchPlayerName = safePlayerName;
              ball.isShot = false;
              currentOwner.actionCooldown = 0.85;
              p.actionCooldown = 0.4;
              spawnParticles(ball.x, ball.y, '#d1d5db', 7, 70);
              gameAudio.playJumpLandingThud();
              setCommentaryTicker(
                activeLangRef.current.commentary.tackle(
                  currentMinute,
                  safePlayerName,
                  prevOwnerName,
                ),
              );
              if (
                !dualCommentary.getSnapshot().isSpeaking &&
                Math.random() < 0.25
              ) {
                dualCommentary.speakContextEvent(
                  buildBanterContext({
                    minute: currentMinute,
                    defenderName: safePlayerName,
                    actorName: prevOwnerName,
                  }),
                  'CRUNCHING_SLIDE_TACKLE',
                  'LOW',
                  'TACTICAL_SASS',
                  `🛡️ TACKLE • ${currentMinute}'`,
                  p.team,
                );
              }
            } else {
              p.actionCooldown = 0.85;
              if (Math.random() < 0.14) {
                if (p.team === 'HOME') {
                  matchTelemetryRef.current.homeFoulsOffsides += 1;
                } else {
                  matchTelemetryRef.current.awayFoulsOffsides += 1;
                }
                // Trigger Direct Free Kick, Regulation Penalty, or VAR Review on fouls
                const fouledTeam = currentOwner.team;
                const targetGoalX =
                  fouledTeam === 'HOME' ? PITCH_BOUNDS.right : PITCH_BOUNDS.left;
                const distToGoalPx = Math.abs(targetGoalX - p.x);
                const inPenaltyBox =
                  distToGoalPx < 165 &&
                  Math.abs(p.y - PITCH_BOUNDS.centerY) < 165;
                const inFreeKickZone = distToGoalPx >= 165 && distToGoalPx <= 350;

                // Yellow Card / 2nd-Yellow or Straight Red Card Send-Off on reckless fouls!
                const cultRisk = p.squadPlayer.personalityTrait === 'CULT_HERO' ? 0.08 : 0;
                const straightRed = inPenaltyBox && p.slotIndex > 0 && Math.random() < 0.12 + cultRisk;
                const secondYellowRed = p.hasYellowCard && Math.random() < 0.35 + cultRisk;
                if ((straightRed || secondYellowRed) && !p.isSentOff) {
                  p.isSentOff = true;
                  p.x = PITCH_BOUNDS.centerX;
                  p.y = PITCH_BOUNDS.top - 24;
                  hapticWhistle();
                  setCommentaryTicker(
                    `🟥 RED CARD (${currentMinute}')! ${safePlayerName} SENT OFF (${secondYellowRed ? '2nd Yellow' : 'Reckless Box Foul'})!`,
                  );
                  if (p.team === 'HOME' && playModeRef.current === 'COMPETITIVE') {
                    setUserSquad((prev) =>
                      prev.map((sp) =>
                        sp.id === p.squadPlayer.id
                          ? { ...sp, redCardMatchesRemaining: 1 }
                          : sp,
                      ),
                    );
                  }
                } else if (!p.hasYellowCard && Math.random() < 0.36 + cultRisk) {
                  p.hasYellowCard = true;
                  setCommentaryTicker(
                    `🟨 YELLOW CARD (${currentMinute}')! ${safePlayerName} cautioned for a late tackle.`,
                  );
                }
                const varFreq = getVarFrequencySetting();
                const varChance =
                  varFreq === 'OFF' ? 0 : varFreq === 'HIGH_DRAMA' ? 0.55 : 0.25;

                const atkClub =
                  fouledTeam === 'HOME'
                    ? userClubRef.current
                    : opponentClubRef.current;
                const defClub =
                  fouledTeam === 'HOME'
                    ? opponentClubRef.current
                    : userClubRef.current;
                const taker =
                  fouledTeam === 'HOME'
                    ? userSquadRef.current.find(
                      (sp) =>
                        sp.id ===
                        (inPenaltyBox
                          ? setPieceSpecialistsRef.current.penaltyTakerId
                          : setPieceSpecialistsRef.current.freeKickTakerId),
                    ) || userSquadRef.current[9]
                    : currentOwner.squadPlayer;

                if (
                  inPenaltyBox &&
                  matchSpeedRef.current < 4 &&
                  !activeSetPieceRef.current &&
                  !activeVarReviewRef.current
                ) {
                  if (varChecksCountRef.current < 2 && Math.random() < varChance) {
                    varChecksCountRef.current += 1;
                    const awarded = Math.random() < 0.72;
                    setActiveVarReview({
                      type: 'PENALTY_CHECK',
                      attackingTeam: fouledTeam,
                      marginCm: 0,
                      verdict: awarded ? 'PENALTY_AWARDED' : 'PLAY_ON',
                      headline: awarded
                        ? '📺 VAR: PENALTY AWARDED!'
                        : '📺 VAR: PLAY ON — CLEAN BALL TACKLE!',
                      detail: 'Checking box contact on touchline monitor...',
                      minute: Math.max(1, currentMinute),
                    });
                  } else {
                    setActiveSetPiece({
                      type: 'PENALTY',
                      attackingTeam: fouledTeam,
                      distanceMeters: 11,
                      takerName: taker?.shortName || atkClub.code,
                      takerShirt: taker?.shirtNumber || 9,
                      takerShooting: taker?.shooting || 78,
                      takerPassing: taker?.passing || 75,
                      takerPrimaryColor: atkClub.primaryColor,
                      takerSecondaryColor: atkClub.secondaryColor,
                      gkPrimaryColor: '#f59e0b',
                      defPrimaryColor: defClub.primaryColor,
                      minute: Math.max(1, currentMinute),
                    });
                  }
                } else if (
                  inFreeKickZone &&
                  matchSpeedRef.current < 4 &&
                  Math.random() < 0.35 &&
                  !activeSetPieceRef.current &&
                  !activeVarReviewRef.current
                ) {
                  setActiveSetPiece({
                    type: 'FREE_KICK',
                    attackingTeam: fouledTeam,
                    distanceMeters: clamp(Math.round(distToGoalPx / 11), 18, 30),
                    takerName: taker?.shortName || atkClub.code,
                    takerShirt: taker?.shirtNumber || 10,
                    takerShooting: taker?.shooting || 80,
                    takerPassing: taker?.passing || 78,
                    takerPrimaryColor: atkClub.primaryColor,
                    takerSecondaryColor: atkClub.secondaryColor,
                    gkPrimaryColor: '#f59e0b',
                    defPrimaryColor: defClub.primaryColor,
                    minute: Math.max(1, currentMinute),
                  });
                }
              }
            }
          }
        }
      }

      // Autonomous decision-making when player owns the ball
      if (ball.ownerId === p.id) {
        const dir = p.team === 'HOME' ? 1 : -1;
        ball.x = p.x + dir * 13;
        ball.y = p.y;
        ball.vx = p.vx;
        ball.vy = p.vy;
        ball.z = 0;
        ball.lastTouchPlayerName = safePlayerName;

        const goalX =
          p.team === 'HOME' ? PITCH_BOUNDS.right : PITCH_BOUNDS.left;
        const distToGoal = Math.hypot(
          goalX - p.x,
          PITCH_BOUNDS.centerY - p.y,
        );

        // 0. Check for Tier 2 "Freeze-Frame Hero Moment" (1-on-1 Breakaway into Final Third / Penalty Box — Created Legend gets priority & wider trigger range!)
        const isLegendCarrier = isLegendSquadPlayer(p.squadPlayer);
        if (
          p.team === 'HOME' &&
          p.slotIndex > 0 &&
          heroMomentsEnabledRef.current &&
          heroMomentsCountRef.current < (isLegendCarrier ? 4 : 2) &&
          heroMomentCooldownRef.current <= 0 &&
          distToGoal < (isLegendCarrier ? 295 : 235) &&
          p.x > PITCH_BOUNDS.right - (isLegendCarrier ? 355 : 290)
        ) {
          heroMomentsCountRef.current += 1;
          heroMomentCooldownRef.current = isLegendCarrier ? 14 : 25;
          const supportMate =
            players.find(
              (m) =>
                m.team === 'HOME' &&
                m.id !== p.id &&
                m.slotIndex >= 7 &&
                m.x > PITCH_BOUNDS.centerX,
            ) ||
            players.find((m) => m.team === 'HOME' && m.id !== p.id && m.slotIndex > 0);
          const supportName =
            supportMate?.squadPlayer.shortName ||
            supportMate?.squadPlayer.fullName ||
            'Teammate';
          const newHm = {
            active: true,
            carrierId: p.id,
            carrierPlayer: p.squadPlayer,
            supportTeammateId: supportMate?.id || '',
            supportTeammateName: supportName,
            remainingSeconds: 3.5,
          };
          activeHeroMomentRef.current = newHm;
          setActiveHeroMoment(newHm);
          gameAudio.playPowerupChime();
          return;
        }

        // 1. Evaluate Shooting Opportunity (Boosted shot-window readiness when Legend has the ball in the final third!)
        const baseShootRange =
          p.team === 'HOME' &&
            (passingStyleRef.current === 'DIRECT' ||
              mentalityRef.current === 'ALL_OUT_ATTACK')
            ? 275
            : 250;
        const shootRange =
          p.team === 'HOME' && isLegendCarrier
            ? baseShootRange + 30
            : baseShootRange;
        const isInsideBox = distToGoal < (isLegendCarrier ? 215 : 195);
        // Frame-rate independent probability (per-second rate * simDt)
        const shootRatePerSec =
          (isInsideBox ? 1.55 : 0.65) *
          (p.team === 'HOME' && isLegendCarrier ? 1.65 : 1.0);
        const canFireShotNow =
          p.team === 'HOME' && isLegendCarrier
            ? mc.shotGlobalCooldown <= 1.4
            : mc.shotGlobalCooldown <= 0;

        if (
          distToGoal < shootRange &&
          p.slotIndex > 0 &&
          canFireShotNow &&
          Math.random() < shootRatePerSec * simDt
        ) {
          mc.shotGlobalCooldown = isLegendCarrier ? 2.4 : 3.2;
          mc.crowdExcitement = 0.75;
          ball.ownerId = null;
          ball.isShot = true;
          ball.lastPassFromX = p.x;
          ball.lastPassFromY = p.y;
          const shooterSyn = p.team === 'HOME' ? hSyn : aSyn;
          const accuracy = clamp(
            (Math.min(99, p.squadPlayer.shooting + pGear.shootingBonus) / 100) *
            slotFamiliarityMult *
            shooterSyn.pitchShotMult *
            (p.team === 'HOME'
              ? matchChallenge.homeGritStatMult
              : matchChallenge.awaySuperpowerShotAccMult) +
            (p.team === 'HOME' && isLegendCarrier ? 0.06 : 0),
            0.48,
            0.98,
          );

          // Target goalmouth with realistic finishing variance (Synergy & Giant-Killer Resolve tighten shot dispersion!)
          const enemyGk = players.find(
            (gk) => gk.team !== p.team && gk.slotIndex === 0,
          );
          const gkY = enemyGk ? enemyGk.y : PITCH_BOUNDS.centerY;
          const preferredCornerY =
            gkY > PITCH_BOUNDS.centerY
              ? PITCH_BOUNDS.goalTop + 28
              : PITCH_BOUNDS.goalBottom - 28;
          const goalSpread = Math.max(14, (1 - accuracy * 0.72) * 85);
          const aimY = clamp(
            preferredCornerY + (Math.random() * 2 - 1) * goalSpread,
            PITCH_BOUNDS.goalTop - 14,
            PITCH_BOUNDS.goalBottom + 14,
          );

          ball.targetX = goalX;
          ball.targetY = aimY;

          const sdx = goalX - ball.x;
          const sdy = aimY - ball.y;
          const sdist = Math.max(1, Math.hypot(sdx, sdy));
          const hasFwdShotTrait =
            hasAnyTrait([
              'CANNON_SHOT',
              'FWD_FINESSE_CURLER',
              'FWD_FOX_IN_THE_BOX',
              'FWD_CUT_INSIDE_WINGER',
              'FWD_ACROBATIC_VOLLEY',
              'MID_SCREAMER',
            ]) ||
            (playerTraits.includes('FWD_CLUTCH_90_ICON') &&
              currentMinute >= 75);
          const cannonTraitBoost = hasFwdShotTrait ? 1.18 : 1.0;
          const powerBoost =
            (p.boostTimer > 0 ? 1.1 : 1.03) *
            (1 + pGear.shootingBonus * 0.014) *
            cannonTraitBoost *
            clamp(shooterSyn.pitchShotMult, 0.85, 1.22);
          ball.vx = (sdx / sdist) * shotSpeed * powerBoost;
          ball.vy = (sdy / sdist) * shotSpeed * powerBoost;
          ball.vz = 85 + Math.random() * 55;
          p.actionCooldown = 0.65;

          const shotXg = Number(
            clamp(0.54 - distToGoal / 680, 0.08, 0.76).toFixed(2),
          );
          if (p.team === 'HOME') {
            mc.homeShots += 1;
            mc.homeXg = Number((mc.homeXg + shotXg).toFixed(2));
            if (shotXg >= 0.3) {
              matchTelemetryRef.current.homeBigChances += 1;
            }
            setHomeShots(mc.homeShots);
            setHomeXg(mc.homeXg);
            coachesRef.current.home.animState = 'POINTING';
            coachesRef.current.home.stateTimer = 1.8;
            coachesRef.current.home.shoutBubble = 'SHOOT!';
          } else {
            mc.awayShots += 1;
            mc.awayXg = Number((mc.awayXg + shotXg).toFixed(2));
            if (shotXg >= 0.3) {
              matchTelemetryRef.current.awayBigChances += 1;
            }
            setAwayShots(mc.awayShots);
            setAwayXg(mc.awayXg);
            coachesRef.current.away.animState = 'POINTING';
            coachesRef.current.away.stateTimer = 1.8;
            coachesRef.current.away.shoutBubble = 'FINISH IT!';
          }

          gameAudio.playBallShotStrike();
          setCommentaryTicker(
            `${currentMinute}' STRIKE! ${safePlayerName} unleashes a venomous drive toward the corner (${shotXg} xG)!`,
          );
          if (
            !dualCommentary.getSnapshot().isSpeaking &&
            Math.random() < 0.35 &&
            currentMinute < 42 &&
            currentMinute < 86
          ) {
            dualCommentary.speakShotOrSave(
              buildBanterContext({
                minute: currentMinute,
                actorName: safePlayerName,
              }),
              'SHOT_STRIKE',
              p.team,
            );
          }
        } else {
          // 2. Evaluate Passing / Through-Ball Lane to a Teammate (Strong 3.5x–4.5x CPU Teammate Pass Priority to Created Legend!)
          const opponentNearby = players.some(
            (op) =>
              op.team !== p.team &&
              Math.hypot(op.x - p.x, op.y - p.y) < 64,
          );
          const homeLegendMate =
            p.team === 'HOME' && !isLegendCarrier
              ? players.find(
                (m) =>
                  m.team === 'HOME' &&
                  m.id !== p.id &&
                  isLegendSquadPlayer(m.squadPlayer),
              )
              : undefined;
          const distToLegendMate = homeLegendMate
            ? Math.hypot(homeLegendMate.x - p.x, homeLegendMate.y - p.y)
            : 9999;
          const isLegendCallingNow =
            Boolean(homeLegendMate) && callForPassTimerRef.current > 0;
          const isLegendInPrimeRange =
            Boolean(homeLegendMate) &&
            distToLegendMate < 360 &&
            homeLegendMate!.x > p.x - 45;

          const basePassChance =
            p.slotIndex === 0
              ? 0.28
              : opponentNearby
                ? 0.2
                : passingStyleRef.current === 'SHORT'
                  ? 0.095
                  : 0.065;
          const passChance = isLegendCallingNow
            ? 0.92
            : isLegendInPrimeRange
              ? Math.max(basePassChance, 0.22)
              : basePassChance;

          if (Math.random() < passChance) {
            let bestTarget: PitchPlayerEntity | null = null;
            let bestScore = -9999;

            for (const mate of players) {
              if (mate.team !== p.team || mate.id === p.id) continue;
              const d = Math.hypot(mate.x - p.x, mate.y - p.y);
              if (d < 48 || d > 640) continue;

              const forwardGain = (mate.x - p.x) * dir;
              const styleBonus =
                passingStyleRef.current === 'SHORT'
                  ? -Math.abs(d - 165) * 0.4
                  : passingStyleRef.current === 'DIRECT'
                    ? forwardGain * 0.75
                    : forwardGain * 0.35;
              const attackerBonus =
                mate.squadPlayer.position === 'FWD' ? 65 : 0;
              let score =
                forwardGain * 1.05 +
                styleBonus +
                attackerBonus +
                (Math.random() * 50 - 20);

              // Strong 3.5x–4.5x CPU Teammate Pass-Selection Priority Weight for Created Legend!
              if (
                p.team === 'HOME' &&
                mate.slotIndex > 0 &&
                isLegendSquadPlayer(mate.squadPlayer)
              ) {
                const markersWithin52Px = players.filter(
                  (op) =>
                    op.team === 'AWAY' &&
                    Math.hypot(op.x - mate.x, op.y - mate.y) < 52,
                ).length;
                score = evaluateLegendPassPriorityWeight({
                  basePassScore: score,
                  distancePx: d,
                  markersWithin52Px,
                  isCallingForPass: callForPassTimerRef.current > 0,
                });
              }

              if (score > bestScore) {
                bestScore = score;
                bestTarget = mate;
              }
            }

            if (bestTarget) {
              const tel = matchTelemetryRef.current;
              if (p.team === 'HOME') {
                tel.homePassesAttempted += 1;
                tel.lastHomeAssisterName = safePlayerName;
                tel.lastHomeAssisterIsLegend = isLegendCarrier;
              } else {
                tel.awayPassesAttempted += 1;
              }
              tel.pendingPassTeam = p.team;

              ball.ownerId = null;
              ball.isShot = false;
              ball.lastPassFromX = p.x;
              ball.lastPassFromY = p.y;
              // Penetrating through-ball lead into space ahead of attacking runners
              const throughLead =
                bestTarget.squadPlayer.position === 'FWD' ? 42 : 26;
              const leadX = clamp(
                bestTarget.x + dir * throughLead,
                PITCH_BOUNDS.left + 35,
                PITCH_BOUNDS.right - 35,
              );
              const leadY = clamp(
                bestTarget.y + bestTarget.vy * 0.2,
                PITCH_BOUNDS.top + 25,
                PITCH_BOUNDS.bottom - 25,
              );
              ball.targetX = leadX;
              ball.targetY = leadY;

              const pdx = leadX - ball.x;
              const pdy = leadY - ball.y;
              const pdist = Math.max(1, Math.hypot(pdx, pdy));
              const passerSyn = p.team === 'HOME' ? hSyn : aSyn;
              const teamPassCoachMult =
                p.team === 'HOME' ? 1 : matchChallenge.awayCoachPassMult;
              const spd = clamp(
                pdist * 2.05 * passerSyn.pitchPassMult * teamPassCoachMult,
                340,
                (p.team === 'HOME'
                  ? passSpeed
                  : (getConfig('ballPassSpeed') as number) *
                  matchChallenge.awayCoachPassMult) *
                clamp(passerSyn.pitchPassMult, 0.82, 1.22),
              );
              ball.vx = (pdx / pdist) * spd;
              ball.vy = (pdy / pdist) * spd;
              ball.vz = pdist > 310 ? 70 : 16;
              p.actionCooldown =
                p.team === 'AWAY'
                  ? 0.42 * matchChallenge.awayActionCooldownScale
                  : 0.42;
              gameAudio.playBallKickPass();
            }
          }
        }
      }
    }

    // Update free ball physics
    if (ball.ownerId === null) {
      ball.x += ball.vx * simDt;
      ball.y += ball.vy * simDt;

      // Vertical bounce height
      if (ball.z > 0 || ball.vz > 0) {
        ball.z += ball.vz * simDt;
        ball.vz -= 360 * simDt;
        if (ball.z <= 0) {
          ball.z = 0;
          ball.vz = -ball.vz * 0.35;
          if (Math.abs(ball.vz) < 20) ball.vz = 0;
        }
      }

      const friction = Math.pow(0.22, simDt);
      ball.vx *= friction;
      ball.vy *= friction;

      // Check Defender Shot Blocks inside Penalty Area
      if (ball.isShot) {
        for (const def of players) {
          if (def.slotIndex === 0 || def.team === ball.lastTouchTeam) continue;
          const defDist = Math.hypot(def.x - ball.x, def.y - ball.y);
          if (defDist < 19 && def.actionCooldown <= 0 && Math.random() < 0.42) {
            ball.isShot = false;
            ball.vx = -ball.vx * 0.35 + (Math.random() * 2 - 1) * 140;
            ball.vy = (Math.random() * 2 - 1) * 220;
            def.actionCooldown = 0.9;
            if (def.team === 'HOME') {
              matchTelemetryRef.current.homeTackles += 1;
              if (Math.random() < 0.5) matchTelemetryRef.current.awayCorners += 1;
            } else {
              matchTelemetryRef.current.awayTackles += 1;
              if (Math.random() < 0.5) matchTelemetryRef.current.homeCorners += 1;
            }
            spawnParticles(ball.x, ball.y, '#94a3b8', 10, 90);
            gameAudio.playShieldBlock();
            break;
          }
        }
      }

      // Check Goalkeeper saves against shots (calibrated for authentic football save percentages!)
      for (const gk of players) {
        if (gk.slotIndex !== 0) continue;
        const gkDist = Math.hypot(gk.x - ball.x, gk.y - ball.y);
        const gkTrait = gk.squadPlayer.playStyleTrait || '';
        const hasGkTrait =
          gkTrait === 'PENALTY_PSYCHIC' || gkTrait.startsWith('GK_');
        const psychicReach = hasGkTrait ? 37.5 : 34;
        if (gkDist < psychicReach && gk.actionCooldown <= 0) {
          const psychicReflex = hasGkTrait ? 0.1 : 0;
          const drillGkBonus =
            gk.team === 'HOME' && activeDrillSpec
              ? activeDrillSpec.gkSaveBonus
              : 0;
          const gkGearBonus =
            computePlayerGearBonuses({
              equippedShirtId: gk.squadPlayer.equippedShirtId,
              equippedBootsId: gk.squadPlayer.equippedBootsId,
              equippedAccessoryId: gk.squadPlayer.equippedAccessoryId,
              preferLongSleeve: gk.squadPlayer.preferLongSleeve,
            }).gkSaveBonusPct / 100;
          const htGkBonus =
            (gk.team === 'HOME' && htActive
              ? (htBuff.defenseAndGkBoost - 1) * 0.45
              : gk.team === 'AWAY'
                ? matchChallenge.awayGkReflexBonus
                : 0) +
            drillGkBonus +
            gkGearBonus;
          const saveSkill = gk.squadPlayer.rating / 100;
          const gkName = isCleanNameToken(gk.squadPlayer?.shortName)
            ? gk.squadPlayer.shortName
            : 'Goalkeeper';
          if (
            !ball.isShot ||
            Math.random() < 0.64 * saveSkill + 0.14 + psychicReflex + htGkBonus
          ) {
            const wasDangerousShot = ball.isShot;
            ball.ownerId = gk.id;
            ball.lastTouchTeam = gk.team;
            ball.lastTouchPlayerName = gkName;
            ball.isShot = false;
            gk.actionCooldown = 0.85;
            mc.crowdExcitement = 0.65;
            matchTelemetryRef.current.pendingPassTeam = null;
            gameAudio.playShieldBlock();
            if (wasDangerousShot) {
              if (gk.team === 'HOME') {
                matchTelemetryRef.current.homeGkSaves += 1;
                matchTelemetryRef.current.awayShotsOnTarget += 1;
                if (Math.random() < 0.38) matchTelemetryRef.current.awayCorners += 1;
              } else {
                matchTelemetryRef.current.awayGkSaves += 1;
                matchTelemetryRef.current.homeShotsOnTarget += 1;
                if (Math.random() < 0.38) matchTelemetryRef.current.homeCorners += 1;
              }
              gameAudio.playCrowdNearMissGasp();
              dualCommentary.speakShotOrSave(
                buildBanterContext({
                  minute: currentMinute,
                  actorName: gkName,
                }),
                'BIG_SAVE',
                gk.team === 'HOME' ? 'AWAY' : 'HOME',
              );
            }
            spawnParticles(ball.x, ball.y, '#fde047', 14, 105);
            setCommentaryTicker(
              activeLangRef.current.commentary.save(currentMinute, gkName),
            );
          }
        }
      }

      // Check LEFT GOAL (Away Team Scores)
      if (ball.x <= PITCH_BOUNDS.left) {
        if (
          ball.y >= PITCH_BOUNDS.goalTop &&
          ball.y <= PITCH_BOUNDS.goalBottom
        ) {
          // Check goalpost clang (narrower post tolerance so more shots go in!)
          if (
            Math.abs(ball.y - PITCH_BOUNDS.goalTop) < 6 ||
            Math.abs(ball.y - PITCH_BOUNDS.goalBottom) < 6
          ) {
            ball.vx = Math.abs(ball.vx) * 0.65;
            ball.x = PITCH_BOUNDS.left + 8;
            cameraRef.current.shake = 12;
            coachesRef.current.away.animState = 'BOTTLE_KICK';
            coachesRef.current.away.stateTimer = 3.0;
            gameAudio.playShieldBlock();
            gameAudio.playCrowdNearMissGasp();
            setCommentaryTicker(
              activeLangRef.current.commentary.woodwork(
                currentMinute,
                opponentClubRef.current.name,
              ),
            );
            dualCommentary.speakShotOrSave(
              buildBanterContext({
                minute: currentMinute,
              }),
              'WOODWORK_CLANG',
              'AWAY',
            );
          } else {
            mc.awayGoals += 1;
            mc.kickoffPauseTimer = 2.0;
            mc.shotGlobalCooldown = 3.5;
            mc.crowdExcitement = 1.0;
            mc.chantSide = 'AWAY';
            setAwayScore(mc.awayGoals);
            netRippleRef.current.left = 1;
            cameraRef.current.shake = 14;
            const scorer = isCleanNameToken(ball.lastTouchPlayerName)
              ? ball.lastTouchPlayerName
              : opponentClubRef.current.code;
            matchTelemetryRef.current.awayShotsOnTarget += 1;
            matchTelemetryRef.current.goalTimeline.push({
              minute: Math.max(1, currentMinute),
              team: 'AWAY',
              scorerName: scorer,
            });
            const shotKmh = clamp(
              Math.round(Math.hypot(ball.vx, ball.vy) * 0.135),
              88,
              134,
            );
            setLastGoalReplayData({
              frames: [...replayRingBufferRef.current],
              scorerName: scorer,
              scoringClub: opponentClubRef.current,
              shotSpeedKmh: shotKmh,
              minute: currentMinute,
            });
            goalBannerTimerRef.current = {
              timer: 2.6,
              text: `GOAL! ${opponentClubRef.current.name} (${scorer} • ${shotKmh} km/h)!`,
              color: opponentClubRef.current.primaryColor,
              countryCode: opponentClubRef.current.countryCode,
            };
            // Away coach celebrates, Home coach kicks bottle or puts hands on head!
            coachesRef.current.away.animState = 'CELEBRATING';
            coachesRef.current.away.stateTimer = 4.0;
            coachesRef.current.away.shoutBubble =
              activeLangRef.current.commentary.goalShoutBubble;
            coachesRef.current.home.animState = 'BOTTLE_KICK';
            coachesRef.current.home.stateTimer = 4.0;
            coachesRef.current.home.shoutBubble =
              activeLangRef.current.commentary.missShoutBubble;
            setAwayCoachUiState({
              animState: 'CELEBRATING',
              bubble: activeLangRef.current.commentary.goalShoutBubble,
            });
            setHomeCoachUiState({
              animState: 'BOTTLE_KICK',
              bubble: activeLangRef.current.commentary.missShoutBubble,
            });
            setLiveGoalCelebrationOverlay({
              active: true,
              club: opponentClubRef.current,
              scorerName: scorer,
              celebrationId:
                opponentClubRef.current.lore.defaultCelebration ||
                'CEL_002',
            });
            setTimeout(() => {
              setLiveGoalCelebrationOverlay((prev) => ({
                ...prev,
                active: false,
              }));
            }, 3500);

            gameAudio.playErrorBuzz();
            gameAudio.playCrowdGoalRoarAndCelebration();
            spawnParticles(
              PITCH_BOUNDS.left - 12,
              ball.y,
              opponentClubRef.current.primaryColor,
              32,
              170,
            );
            setCommentaryTicker(
              activeLangRef.current.commentary.goalAway(
                currentMinute,
                scorer,
                opponentClubRef.current.name,
                mc.homeGoals,
                mc.awayGoals,
              ),
            );
            dualCommentary.speakGoal(
              buildBanterContext({
                minute: currentMinute,
                homeScore: mc.homeGoals,
                awayScore: mc.awayGoals,
                actorName: scorer,
                isLongRangeGoal:
                  Math.hypot(
                    PITCH_BOUNDS.left - ball.lastPassFromX,
                    PITCH_BOUNDS.centerY - ball.lastPassFromY,
                  ) > 215,
              }),
              'AWAY',
            );
            spawn22PitchPlayers(
              userClubRef.current,
              opponentClubRef.current,
              userSquadRef.current,
              formationRef.current,
              'HOME',
            );
            return;
          }
        } else {
          // Bounce back into play / goal kick
          ball.x = PITCH_BOUNDS.left + 12;
          ball.vx = Math.abs(ball.vx) * 0.5;
        }
      }

      // Check RIGHT GOAL (Home / Player Team Scores!)
      if (ball.x >= PITCH_BOUNDS.right) {
        if (
          ball.y >= PITCH_BOUNDS.goalTop &&
          ball.y <= PITCH_BOUNDS.goalBottom
        ) {
          if (
            Math.abs(ball.y - PITCH_BOUNDS.goalTop) < 6 ||
            Math.abs(ball.y - PITCH_BOUNDS.goalBottom) < 6
          ) {
            ball.vx = -Math.abs(ball.vx) * 0.65;
            ball.x = PITCH_BOUNDS.right - 8;
            cameraRef.current.shake = 12;
            coachesRef.current.home.animState = 'VAR_SIGNAL';
            coachesRef.current.home.stateTimer = 3.0;
            gameAudio.playShieldBlock();
            gameAudio.playCrowdNearMissGasp();
            setCommentaryTicker(
              activeLangRef.current.commentary.woodwork(
                currentMinute,
                userClubRef.current.name,
              ),
            );
            dualCommentary.speakShotOrSave(
              buildBanterContext({
                minute: currentMinute,
              }),
              'WOODWORK_CLANG',
              'HOME',
            );
          } else {
            mc.homeGoals += 1;
            mc.kickoffPauseTimer = 2.0;
            mc.shotGlobalCooldown = 3.5;
            mc.crowdExcitement = 1.0;
            mc.chantSide = 'HOME';
            setHomeScore(mc.homeGoals);
            netRippleRef.current.right = 1;
            cameraRef.current.shake = 16;
            const scorer = isCleanNameToken(ball.lastTouchPlayerName)
              ? ball.lastTouchPlayerName
              : userClubRef.current.code;
            const recordedAssist =
              matchTelemetryRef.current.lastHomeAssisterName &&
                matchTelemetryRef.current.lastHomeAssisterName !== scorer
                ? matchTelemetryRef.current.lastHomeAssisterName
                : undefined;
            matchTelemetryRef.current.homeShotsOnTarget += 1;
            matchTelemetryRef.current.goalTimeline.push({
              minute: Math.max(1, currentMinute),
              team: 'HOME',
              scorerName: scorer,
              assistName: recordedAssist,
            });
            if (
              recordedAssist &&
              matchTelemetryRef.current.lastHomeAssisterIsLegend
            ) {
              setCustomLegend((leg) => ({
                ...leg,
                careerAssists: leg.careerAssists + 1,
                skillPoints: leg.skillPoints + 1,
              }));
            }
            const shotKmh = clamp(
              Math.round(Math.hypot(ball.vx, ball.vy) * 0.135),
              92,
              138,
            );
            setLastGoalReplayData({
              frames: [...replayRingBufferRef.current],
              scorerName: scorer,
              scoringClub: userClubRef.current,
              shotSpeedKmh: shotKmh,
              minute: currentMinute,
            });
            // Persist goal & assist on userSquad for Golden Boot & Top Playmaker Leaderboards!
            setUserSquad((prev) => {
              const clean = sanitizeSquad([...prev], userClubRef.current);
              const sIdx = clean.findIndex(
                (sp) =>
                  sp.shortName === scorer ||
                  sp.fullName === scorer ||
                  sp.name === scorer,
              );
              const targetIdx = sIdx >= 0 ? sIdx : 9;
              if (clean[targetIdx]) {
                if (clean[targetIdx].isCustomLegend) {
                  setCustomLegend((leg) => ({
                    ...leg,
                    careerGoals: leg.careerGoals + 1,
                    skillPoints: leg.skillPoints + 1,
                  }));
                }
                clean[targetIdx] = {
                  ...clean[targetIdx],
                  goals: (clean[targetIdx].goals || 0) + 1,
                };
              }
              const assistIdx = targetIdx === 7 ? 8 : 7;
              if (clean[assistIdx]) {
                clean[assistIdx] = {
                  ...clean[assistIdx],
                  assists: (clean[assistIdx].assists || 0) + 1,
                };
              }
              return clean;
            });
            goalBannerTimerRef.current = {
              timer: 2.8,
              text: `GOAL! ${userClubRef.current.name} (${scorer} • ${shotKmh} km/h)!`,
              color: '#10b981',
              countryCode: userClubRef.current.countryCode,
            };
            // Home coach jumps & fist-pumps, Away coach frustrated!
            coachesRef.current.home.animState = 'CELEBRATING';
            coachesRef.current.home.stateTimer = 4.2;
            coachesRef.current.home.shoutBubble =
              activeLangRef.current.commentary.goalShoutBubble;
            coachesRef.current.away.animState = 'FRUSTRATED';
            coachesRef.current.away.stateTimer = 4.2;
            coachesRef.current.away.shoutBubble =
              activeLangRef.current.commentary.missShoutBubble;
            setHomeCoachUiState({
              animState: 'CELEBRATING',
              bubble: activeLangRef.current.commentary.goalShoutBubble,
            });
            setAwayCoachUiState({
              animState: 'FRUSTRATED',
              bubble: activeLangRef.current.commentary.missShoutBubble,
            });
            setLiveGoalCelebrationOverlay({
              active: true,
              club: userClubRef.current,
              scorerName: scorer,
              celebrationId: activeCelebrationRef.current,
            });
            setTimeout(() => {
              setLiveGoalCelebrationOverlay((prev) => ({
                ...prev,
                active: false,
              }));
            }, 3500);

            gameAudio.playCoinPickup();
            gameAudio.playCrowdGoalRoarAndCelebration();
            spawnParticles(
              PITCH_BOUNDS.right + 12,
              ball.y,
              '#10b981',
              40,
              190,
            );
            spawnParticles(
              PITCH_BOUNDS.right - 20,
              ball.y,
              '#fbbf24',
              28,
              160,
            );
            setCommentaryTicker(
              activeLangRef.current.commentary.goalHome(
                currentMinute,
                scorer,
                userClubRef.current.name,
                mc.homeGoals,
                mc.awayGoals,
              ),
            );
            dualCommentary.speakGoal(
              buildBanterContext({
                minute: currentMinute,
                homeScore: mc.homeGoals,
                awayScore: mc.awayGoals,
                actorName: scorer,
                isLongRangeGoal:
                  Math.hypot(
                    PITCH_BOUNDS.right - ball.lastPassFromX,
                    PITCH_BOUNDS.centerY - ball.lastPassFromY,
                  ) > 215,
              }),
              'HOME',
            );
            spawn22PitchPlayers(
              userClubRef.current,
              opponentClubRef.current,
              userSquadRef.current,
              formationRef.current,
              'AWAY',
            );
            return;
          }
        } else {
          if (
            ball.isShot &&
            matchSpeedRef.current < 4 &&
            Math.random() < 0.28 &&
            !activeSetPieceRef.current &&
            !activeVarReviewRef.current
          ) {
            const cornerSide: 'LEFT' | 'RIGHT' =
              ball.y < PITCH_BOUNDS.centerY ? 'LEFT' : 'RIGHT';
            const takerId =
              cornerSide === 'LEFT'
                ? setPieceSpecialistsRef.current.leftCornerTakerId
                : setPieceSpecialistsRef.current.rightCornerTakerId;
            const taker =
              userSquadRef.current.find((sp) => sp.id === takerId) ||
              userSquadRef.current[7];
            setActiveSetPiece({
              type: 'CORNER',
              attackingTeam: 'HOME',
              distanceMeters: 30,
              takerName: taker?.shortName || userClubRef.current.code,
              takerShirt: taker?.shirtNumber || 7,
              takerShooting: taker?.shooting || 76,
              takerPassing: taker?.passing || 82,
              takerPrimaryColor: userClubRef.current.primaryColor,
              takerSecondaryColor: userClubRef.current.secondaryColor,
              gkPrimaryColor: '#f59e0b',
              defPrimaryColor: opponentClubRef.current.primaryColor,
              cornerSide,
              minute: Math.max(1, currentMinute),
            });
          }
          ball.x = PITCH_BOUNDS.right - 12;
          ball.vx = -Math.abs(ball.vx) * 0.5;
        }
      }

      // Top & Bottom Touchlines
      if (ball.y <= PITCH_BOUNDS.top) {
        ball.y = PITCH_BOUNDS.top + 8;
        ball.vy = Math.abs(ball.vy) * 0.6;
      } else if (ball.y >= PITCH_BOUNDS.bottom) {
        ball.y = PITCH_BOUNDS.bottom - 8;
        ball.vy = -Math.abs(ball.vy) * 0.6;
      }
    }

    // Smooth camera pan & subtle zoom on penalty box attacks
    const distFromCenter = Math.abs(ball.x - PITCH_BOUNDS.centerX);
    const targetZoom = 1 + (distFromCenter / PITCH_BOUNDS.width) * 0.08;
    const targetCamX =
      PITCH_BOUNDS.centerX + (ball.x - PITCH_BOUNDS.centerX) * 0.14;
    const targetCamY =
      PITCH_BOUNDS.centerY + (ball.y - PITCH_BOUNDS.centerY) * 0.1;

    cameraRef.current.x +=
      (targetCamX - cameraRef.current.x) * 4.5 * deltaTime;
    cameraRef.current.y +=
      (targetCamY - cameraRef.current.y) * 4.5 * deltaTime;
    cameraRef.current.zoom +=
      (targetZoom - cameraRef.current.zoom) * 4 * deltaTime;
  };

  // ============================================================================
  // 60 FPS CANVAS RENDER LOOP
  // ============================================================================
  const draw = (ctx: CanvasRenderingContext2D) => {
    prepareCanvas(ctx, canvasWidth, canvasHeight);
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);

    const uClub = userClubRef.current;
    const oClub = opponentClubRef.current;
    const { homeKit, awayKit } = resolvedKitsRef.current;
    const ballSpec = activeMatchBallRef.current;

    // 1. Outer Stadium Surround & Dark-Slate Crowd Borders
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    const cam = cameraRef.current;
    const shakeX = cam.shake > 0 ? (Math.random() * 2 - 1) * cam.shake : 0;
    const shakeY = cam.shake > 0 ? (Math.random() * 2 - 1) * cam.shake : 0;

    ctx.save();
    ctx.translate(canvasWidth / 2 + shakeX, canvasHeight / 2 + shakeY);
    ctx.scale(cam.zoom, cam.zoom);
    ctx.translate(-cam.x, -cam.y);

    // 2. Live Cheering Stadium Crowd Stands, Scarves, Flashbulbs, Tifo Smoke & Chants!
    const stadiumPyroBoost =
      (clamp(clubFacilitiesRef.current.stadiumLevel || 1, 1, 5) - 1) * 0.15;
    const eqStad = getBuyableStadiumSpec(equippedStadiumIdRef.current);
    drawStadiumCrowdAndAtmosphere(
      ctx,
      PITCH_BOUNDS,
      uClub,
      oClub,
      coachesRef.current.home.animTime,
      Math.min(1, matchClockRef.current.crowdExcitement + stadiumPyroBoost),
      matchClockRef.current.activeChantText,
      matchClockRef.current.chantSide,
      equippedStadiumIdRef.current,
    );

    // 2B. Compact Stadium Rim Ad-Boards (`padX = 24, padY = 22` around enlarged pitch!)
    ctx.fillStyle = eqStad.tier >= 2 ? eqStad.surroundColor : '#1e293b';
    ctx.fillRect(
      PITCH_BOUNDS.left - 24,
      PITCH_BOUNDS.top - 22,
      PITCH_BOUNDS.width + 48,
      PITCH_BOUNDS.height + 52,
    );

    // Colored LED Perimeter Ad-Boards hugging the touchlines
    ctx.strokeStyle =
      eqStad.tier >= 2 ? eqStad.accentColor : uClub.primaryColor;
    ctx.lineWidth = 4.5;
    ctx.strokeRect(
      PITCH_BOUNDS.left - 10,
      PITCH_BOUNDS.top - 10,
      PITCH_BOUNDS.width + 20,
      PITCH_BOUNDS.height + 20,
    );

    // Slim Perimeter LED Sponsor Text along Top Rim
    const displayStadName =
      eqStad.tier >= 2 ? `${eqStad.name} (${uClub.city})` : uClub.stadiumName;
    const displayStadCap = Math.max(uClub.stadiumCapacity, eqStad.capacity);
    const activeBannerSponsor = getSponsorContractSpec(
      stakeholderRelationsRef.current.activeBannerSponsorId,
    );
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.font = `bold 11px ${CANVAS_UNICODE_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      `${eqStad.icon} ${displayStadName.toUpperCase()} (${displayStadCap.toLocaleString()})  •  ${activeBannerSponsor.ledBannerText}`,
      PITCH_BOUNDS.centerX,
      PITCH_BOUNDS.top - 15,
    );

    // 3. Mowed Stadium Grass Stripes (Themed by Club Pitch Theme)
    const stripeCount = 18;
    const stripeW = PITCH_BOUNDS.width / stripeCount;
    const grassPalettes: Record<ClubData['pitchTheme'], [string, string]> = {
      EMERALD: ['#059669', '#047857'],
      LUSH: ['#16a34a', '#15803d'],
      CLASSIC: ['#15803d', '#166534'],
      ROYAL: ['#0d9488', '#0f766e'],
    };
    const [lightGrass, darkGrass] =
      grassPalettes[uClub.pitchTheme] || grassPalettes.LUSH;

    for (let i = 0; i < stripeCount; i++) {
      ctx.fillStyle = i % 2 === 0 ? lightGrass : darkGrass;
      ctx.fillRect(
        PITCH_BOUNDS.left + i * stripeW,
        PITCH_BOUNDS.top,
        stripeW + 0.5,
        PITCH_BOUNDS.height,
      );
    }

    // Center Circle Home Club Crest Watermark on the Turf
    drawClubLogoCanvas(
      ctx,
      PITCH_BOUNDS.centerX,
      PITCH_BOUNDS.centerY,
      54,
      uClub,
      0.22,
    );

    // Tactical Thirds Subtle Guidelines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.11)';
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(
      PITCH_BOUNDS.left + PITCH_BOUNDS.width / 3,
      PITCH_BOUNDS.top,
    );
    ctx.lineTo(
      PITCH_BOUNDS.left + PITCH_BOUNDS.width / 3,
      PITCH_BOUNDS.bottom,
    );
    ctx.moveTo(
      PITCH_BOUNDS.left + (PITCH_BOUNDS.width * 2) / 3,
      PITCH_BOUNDS.top,
    );
    ctx.lineTo(
      PITCH_BOUNDS.left + (PITCH_BOUNDS.width * 2) / 3,
      PITCH_BOUNDS.bottom,
    );
    ctx.stroke();
    ctx.setLineDash([]);

    // 4. Crisp White Regulation Pitch Markings
    ctx.strokeStyle = THEME.pitchLineColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(
      PITCH_BOUNDS.left,
      PITCH_BOUNDS.top,
      PITCH_BOUNDS.width,
      PITCH_BOUNDS.height,
    );

    // Halfway line & Center Circle
    ctx.beginPath();
    ctx.moveTo(PITCH_BOUNDS.centerX, PITCH_BOUNDS.top);
    ctx.lineTo(PITCH_BOUNDS.centerX, PITCH_BOUNDS.bottom);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(
      PITCH_BOUNDS.centerX,
      PITCH_BOUNDS.centerY,
      82,
      0,
      Math.PI * 2,
    );
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(
      PITCH_BOUNDS.centerX,
      PITCH_BOUNDS.centerY,
      4.5,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    // Left & Right 18-Yard Penalty Boxes & 6-Yard Boxes
    const boxTop = PITCH_BOUNDS.centerY - PITCH_BOUNDS.boxHeight / 2;
    const sixTop = PITCH_BOUNDS.centerY - PITCH_BOUNDS.sixYardHeight / 2;

    // Left Box
    ctx.strokeRect(
      PITCH_BOUNDS.left,
      boxTop,
      PITCH_BOUNDS.boxWidth,
      PITCH_BOUNDS.boxHeight,
    );
    ctx.strokeRect(
      PITCH_BOUNDS.left,
      sixTop,
      PITCH_BOUNDS.sixYardWidth,
      PITCH_BOUNDS.sixYardHeight,
    );
    ctx.beginPath();
    ctx.arc(
      PITCH_BOUNDS.left + 150,
      PITCH_BOUNDS.centerY,
      4,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.beginPath();
    ctx.arc(
      PITCH_BOUNDS.left + 150,
      PITCH_BOUNDS.centerY,
      72,
      -0.64,
      0.64,
    );
    ctx.stroke();

    // Right Box
    ctx.strokeRect(
      PITCH_BOUNDS.right - PITCH_BOUNDS.boxWidth,
      boxTop,
      PITCH_BOUNDS.boxWidth,
      PITCH_BOUNDS.boxHeight,
    );
    ctx.strokeRect(
      PITCH_BOUNDS.right - PITCH_BOUNDS.sixYardWidth,
      sixTop,
      PITCH_BOUNDS.sixYardWidth,
      PITCH_BOUNDS.sixYardHeight,
    );
    ctx.beginPath();
    ctx.arc(
      PITCH_BOUNDS.right - 150,
      PITCH_BOUNDS.centerY,
      4,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.beginPath();
    ctx.arc(
      PITCH_BOUNDS.right - 150,
      PITCH_BOUNDS.centerY,
      72,
      Math.PI - 0.64,
      Math.PI + 0.64,
    );
    ctx.stroke();

    // 4B. Touchline Technical Areas & Animated Stickman Head Coaches!
    const hc = coachesRef.current.home;
    const ac = coachesRef.current.away;

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.8;
    // Home Technical Area Box
    ctx.strokeRect(
      hc.minX - 18,
      PITCH_BOUNDS.bottom + 2,
      hc.maxX - hc.minX + 36,
      36,
    );
    // Away Technical Area Box
    ctx.strokeRect(
      ac.minX - 18,
      PITCH_BOUNDS.bottom + 2,
      ac.maxX - ac.minX + 36,
      36,
    );
    ctx.setLineDash([]);

    // Dugout Benches behind Coaches
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = uClub.primaryColor;
    ctx.lineWidth = 2;
    ctx.fillRect(hc.minX - 8, PITCH_BOUNDS.bottom + 30, 74, 10);
    ctx.strokeRect(hc.minX - 8, PITCH_BOUNDS.bottom + 30, 74, 10);

    ctx.strokeStyle = oClub.primaryColor;
    ctx.fillRect(ac.maxX - 66, PITCH_BOUNDS.bottom + 30, 74, 10);
    ctx.strokeRect(ac.maxX - 66, PITCH_BOUNDS.bottom + 30, 74, 10);
    ctx.restore();

    // Render Home & Away Tailored Couture Head Coaches + Active Club Mascot cheering on the touchline!
    drawStickmanCoachCanvas(
      ctx,
      hc.x,
      hc.y,
      uClub,
      hc.animState,
      hc.animTime,
      1,
      hc.shoutBubble,
      { archetypeOverride: coachArchetypeOverrideRef.current },
    );
    drawClubMascotCanvas(
      ctx,
      hc.minX - 36,
      hc.y + 2,
      getClubMascotSpec(mascotStateRef.current.activeMascotId),
      mascotStateRef.current.level,
      hc.animTime,
      matchClockRef.current.crowdExcitement > 0.45,
    );
    drawStickmanCoachCanvas(
      ctx,
      ac.x,
      ac.y,
      oClub,
      ac.animState,
      ac.animTime,
      -1,
      ac.shoutBubble,
    );

    // 5. Animated Goal Nets (Left & Right)
    const leftPulse = netRippleRef.current.left * 10;
    const rightPulse = netRippleRef.current.right * 10;

    ctx.fillStyle =
      netRippleRef.current.left > 0
        ? 'rgba(239, 68, 68, 0.35)'
        : 'rgba(255, 255, 255, 0.18)';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.fillRect(
      PITCH_BOUNDS.left - PITCH_BOUNDS.goalDepth - leftPulse,
      PITCH_BOUNDS.goalTop,
      PITCH_BOUNDS.goalDepth + leftPulse,
      PITCH_BOUNDS.goalBottom - PITCH_BOUNDS.goalTop,
    );
    ctx.strokeRect(
      PITCH_BOUNDS.left - PITCH_BOUNDS.goalDepth - leftPulse,
      PITCH_BOUNDS.goalTop,
      PITCH_BOUNDS.goalDepth + leftPulse,
      PITCH_BOUNDS.goalBottom - PITCH_BOUNDS.goalTop,
    );

    ctx.fillStyle =
      netRippleRef.current.right > 0
        ? 'rgba(16, 185, 129, 0.42)'
        : 'rgba(255, 255, 255, 0.18)';
    ctx.fillRect(
      PITCH_BOUNDS.right,
      PITCH_BOUNDS.goalTop,
      PITCH_BOUNDS.goalDepth + rightPulse,
      PITCH_BOUNDS.goalBottom - PITCH_BOUNDS.goalTop,
    );
    ctx.strokeRect(
      PITCH_BOUNDS.right,
      PITCH_BOUNDS.goalTop,
      PITCH_BOUNDS.goalDepth + rightPulse,
      PITCH_BOUNDS.goalBottom - PITCH_BOUNDS.goalTop,
    );

    // 6. PENALTY SHOOTOUT RENDERING OVERRIDE (Behind-the-Shooter 3D Perspective Camera!)
    if (screenModeRef.current === 'PENALTY_SHOOTOUT') {
      const p = penaltyRef.current;
      const shooterIsHome = p.turn === 'PLAYER_KICK';
      const specPenaltyPlayer = userSquadRef.current.find(
        (sp) => sp.id === setPieceSpecialistsRef.current.penaltyTakerId,
      );
      const shooterPlayer = shooterIsHome
        ? specPenaltyPlayer || userSquadRef.current[9] || userSquadRef.current[0]
        : undefined;
      const atkClub = shooterIsHome ? uClub : oClub;
      const defClub = shooterIsHome ? oClub : uClub;
      const flightSpan = Math.max(1, PITCH_BOUNDS.right - 165);
      const flightProg =
        p.phase === 'AIMING' || p.phase === 'POWER'
          ? 0
          : clamp((p.ballX - (PITCH_BOUNDS.right - 165)) / flightSpan, 0, 1);
      const gkGoalHalfH =
        (PITCH_BOUNDS.goalBottom - PITCH_BOUNDS.goalTop) / 2 || 70;
      const gkDiveNorm = clamp(
        (p.keeperY - PITCH_BOUNDS.centerY) / gkGoalHalfH,
        -1,
        1,
      );

      ctx.restore();
      drawBehindShooterSetPieceCanvas(ctx, canvasWidth, canvasHeight, {
        mode: 'PENALTY',
        phase: p.phase,
        aimX: p.aimX,
        aimY: p.aimY ?? 0.45,
        curlSpin: p.ballSpin > 0 ? 1 : p.ballSpin < 0 ? -1 : 0,
        flightProgress: flightProg,
        ballHeightArc: (p.power || 60) / 100,
        keeperDiveX: gkDiveNorm,
        keeperDiveY: p.phase === 'FLIGHT' || p.phase === 'RESULT' ? 0.45 : 0.1,
        wallCount: 0,
        wallJumpProgress: 0,
        takerName: shooterPlayer?.shortName || atkClub.code,
        takerShirt: shooterPlayer?.shirtNumber || 9,
        takerPrimaryColor: atkClub.primaryColor,
        takerSecondaryColor: atkClub.secondaryColor,
        gkPrimaryColor: '#f59e0b',
        defPrimaryColor: defClub.primaryColor,
        animTime: hc.animTime,
        showReticle: p.phase === 'AIMING' || p.phase === 'POWER',
        bannerText: `PENALTY SHOOTOUT • ROUND ${p.round} • BEHIND-SHOOTER CAM`,
      });
      return;
    }

    // 6A-OFFSIDE. Draw Linesman Checkered Flag & Dashed Offside Laser Line
    if (offsideVisualRef.current.timer > 0) {
      const ov = offsideVisualRef.current;
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.9)';
      ctx.lineWidth = 3;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(ov.laserX, PITCH_BOUNDS.top);
      ctx.lineTo(ov.laserX, PITCH_BOUNDS.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      const flagY =
        ov.side === 'TOP' ? PITCH_BOUNDS.top - 16 : PITCH_BOUNDS.bottom + 16;
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(ov.laserX - 10, flagY - 10, 10, 10);
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(ov.laserX, flagY - 10, 10, 10);
      ctx.restore();
    }

    // 6B. TIER 2: 2D PITCH HEATMAP & TACTICAL PASSING WEB OVERLAY (60 FPS)
    const ball = ballRef.current;
    if (showPitchHeatmapRef.current) {
      ctx.save();
      const homePlayers = pitchPlayersRef.current.filter(
        (pl) => pl.team === 'HOME',
      );
      // Draw translucent tactical passing web links between neighboring home teammates
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.34)';
      ctx.lineWidth = 2;
      for (let i = 0; i < homePlayers.length; i++) {
        for (let j = i + 1; j < homePlayers.length; j++) {
          const pA = homePlayers[i];
          const pB = homePlayers[j];
          if (!pA || !pB) continue;
          const dist = Math.hypot(pA.x - pB.x, pA.y - pB.y);
          if (dist < 290) {
            ctx.beginPath();
            ctx.moveTo(pA.x, pA.y);
            ctx.lineTo(pB.x, pB.y);
            ctx.stroke();
          }
        }
      }
      // Draw soft positional heatmap radial glow zones under all players
      for (const pl of pitchPlayersRef.current) {
        const isH = pl.team === 'HOME';
        const heatR = pl.slotIndex === 0 ? 45 : 74;
        const grad = ctx.createRadialGradient(
          pl.x,
          pl.y,
          4,
          pl.x,
          pl.y,
          heatR,
        );
        grad.addColorStop(
          0,
          isH ? 'rgba(16, 185, 129, 0.36)' : 'rgba(245, 158, 11, 0.28)',
        );
        grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pl.x, pl.y, heatR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 7. Pass & Shot Trajectory Vector Overlay
    const showVectors = getConfig('enableTrajectoryVectors') as boolean;
    if (
      showVectors &&
      ball.ownerId === null &&
      Math.hypot(ball.vx, ball.vy) > 90
    ) {
      ctx.save();
      ctx.strokeStyle = ball.isShot
        ? 'rgba(245, 158, 11, 0.75)'
        : 'rgba(52, 211, 153, 0.55)';
      ctx.lineWidth = ball.isShot ? 3.5 : 2;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(ball.x, ball.y);
      ctx.lineTo(ball.targetX, ball.targetY);
      ctx.stroke();
      ctx.restore();
    }

    // 8. Render Live Match Referee + All 22 Autonomous Animated Cel-Shaded Stickmen!
    void homeKit;
    void awayKit;
    const discRadius = getConfig('playerDiscRadius') as number;
    drawMatchRefereeStickman(ctx, ball.x, ball.y, hc.animTime);

    const sortedPlayers = [...pitchPlayersRef.current].sort(
      (a, b) => a.y - b.y,
    );
    const isGoalPause = goalBannerTimerRef.current.timer > 0;
    const goalScoringCountry = goalBannerTimerRef.current.countryCode;

    for (const p of sortedPlayers) {
      const isHome = p.team === 'HOME';
      const isOwner = ball.ownerId === p.id;
      const isLegend = Boolean(isHome && isLegendSquadPlayer(p.squadPlayer));

      // Freeze-Frame Hero Moment Spotlight Ring + Ball Carrier PlayStyle Badge above Stickman!
      if (isOwner) {
        ctx.save();
        if (activeHeroMomentRef.current.active) {
          const pulseR =
            discRadius + 24 + Math.sin(coachesRef.current.home.animTime * 9) * 5;
          const spotGrad = ctx.createRadialGradient(
            p.x,
            p.y - 12,
            discRadius,
            p.x,
            p.y - 12,
            Math.max(10, pulseR + 28),
          );
          spotGrad.addColorStop(0, 'rgba(245, 158, 11, 0.48)');
          spotGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.fillStyle = spotGrad;
          ctx.beginPath();
          ctx.arc(p.x, p.y - 12, Math.max(10, pulseR + 28), 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 3.5;
          ctx.setLineDash([8, 5]);
          ctx.beginPath();
          ctx.arc(p.x, p.y - 12, Math.max(6, pulseR), 0, Math.PI * 2);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        const carrierTrait = getPlayStyleTraitSpec(
          p.squadPlayer?.playStyleTrait,
        );
        if (carrierTrait) {
          const traitText = `${carrierTrait.icon} ${carrierTrait.shortLabel.toUpperCase()}`;
          ctx.font = '900 10px "Chakra Petch", sans-serif';
          const tw = ctx.measureText(traitText).width + 12;
          ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(p.x - tw / 2, p.y - 62, tw, 16, 5);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#ffffff';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(traitText, p.x, p.y - 54);
        }
        ctx.restore();
      }

      const numVal = p.squadPlayer.shirtNumber || p.slotIndex + 1;
      const cleanName = isCleanNameToken(p.squadPlayer?.lastName)
        ? p.squadPlayer.lastName
        : isCleanNameToken(p.squadPlayer?.shortName)
          ? p.squadPlayer.shortName
          : `P${numVal}`;
      const teamCountry = isHome ? uClub.countryCode : oClub.countryCode;
      const isCelebratingGoal =
        isGoalPause && goalScoringCountry === teamCountry;

      drawMatchStickmanPlayer(ctx, {
        x: p.x,
        y: p.y,
        vx:
          Math.abs(p.vx) > 2
            ? p.vx
            : isHome
              ? 4
              : -4,
        vy: p.vy,
        animTime: hc.animTime,
        countryCode: teamCountry,
        kitVariant: isHome
          ? userKitChoice
          : resolvedKitsRef.current.awayVariant,
        shirtNumber: numVal,
        displayName: cleanName,
        positionLabel: p.squadPlayer.position || (p.slotIndex === 0 ? 'GK' : 'XI'),
        isGK: p.slotIndex === 0,
        isBallOwner: isOwner,
        isCustomLegend: isLegend,
        isCallingForPass: Boolean(isLegend && callForPassTimerRef.current > 0),
        stamina: p.stamina,
        boostTimer: p.boostTimer,
        actionCooldown: p.actionCooldown,
        poseOverride: isCelebratingGoal ? 'CELEBRATE' : 'AUTO',
        emotion: isCelebratingGoal
          ? 'ECSTATIC'
          : (p.squadPlayer.injuryDaysRemaining || 0) > 0
            ? 'INJURED'
            : p.hasYellowCard
              ? 'FURIOUS'
              : p.stamina < 40
                ? 'EXHAUSTED'
                : p.boostTimer > 0
                  ? 'HYPED'
                  : isLegend
                    ? 'DETERMINED'
                    : 'FOCUSED',
        scale: 1.22,
        skinColorOverride: isLegend
          ? customLegendRef.current.skinColor
          : undefined,
        hairStyle: isLegend ? customLegendRef.current.hairStyle : undefined,
        hairColor: isLegend ? customLegendRef.current.hairColor : undefined,
        equippedShirtId: p.squadPlayer.equippedShirtId,
        equippedBootsId: p.squadPlayer.equippedBootsId,
        equippedAccessoryId: p.squadPlayer.equippedAccessoryId,
        preferLongSleeve: p.squadPlayer.preferLongSleeve,
      });
    }

    // 9. Render Custom Match Football (with Vertical Bounce Shadow, Spin & Velocity Trail)
    const bounceOffset = Math.min(28, ball.z * 0.25);

    // Ball ground shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.ellipse(
      ball.x + 3,
      ball.y + 5,
      Math.max(4, 10 - bounceOffset * 0.15),
      Math.max(3, 7 - bounceOffset * 0.1),
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();

    drawMatchBallCanvas(
      ctx,
      ball.x,
      ball.y - bounceOffset,
      getConfig('ballRadius') as number,
      ball.spin,
      ballSpec,
      ball.vx,
      ball.vy,
    );

    // 10. Render Turf Dust & Goal Celebration Confetti Particles
    for (const pt of particlesRef.current) {
      ctx.save();
      ctx.globalAlpha = pt.alpha;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(1, pt.size), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();

    // 11. Sleek Non-Blocking Top Ribbon Goal Celebration Flash Banner (Above Pitch Bounds)
    if (goalBannerTimerRef.current.timer > 0) {
      ctx.save();
      ctx.fillStyle = 'rgba(2, 6, 23, 0.95)';
      ctx.fillRect(canvasWidth / 2 - 340, 8, 680, 40);
      ctx.strokeStyle = goalBannerTimerRef.current.color;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(canvasWidth / 2 - 340, 8, 680, 40);
      drawCountryFlagOnCanvas(
        ctx,
        goalBannerTimerRef.current.countryCode || uClub.countryCode,
        canvasWidth / 2 - 324,
        16,
        36,
        24,
        { borderRadius: 3, borderColor: '#ffffff', borderWidth: 1 },
      );
      ctx.fillStyle = '#ffffff';
      ctx.font = `bold 19px ${CANVAS_UNICODE_FONT_FAMILY}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(goalBannerTimerRef.current.text, canvasWidth / 2 + 16, 28);
      ctx.restore();
    }
  };

  // --- Game Loop ---
  const updateRef = useRef(update);
  const drawRef = useRef(draw);
  updateRef.current = update;
  drawRef.current = draw;

  useEffect(() => {
    let raf = 0;
    const loop = (time: number) => {
      stepperRef.current?.(time, (dt) => updateRef.current(dt));
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) drawRef.current(ctx);
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const isMusicPlaying = !['START', 'GAME_OVER', 'VICTORY'].includes(
    gameState.status,
  );

  // Derived Asset Dimensions preserving aspect ratio
  const shieldH = 36;
  const shieldW = Math.round(
    shieldH * (getConfig('assetShieldAspectRatio') as number),
  );
  const trophyH = 36;
  const trophyW = Math.round(
    trophyH * (getConfig('assetTrophyAspectRatio') as number),
  );
  const boardH = 32;
  const boardW = Math.round(
    boardH * (getConfig('assetTacticalBoardAspectRatio') as number),
  );

  const activePhilosophyObj = useMemo(
    () =>
      TACTICAL_PHILOSOPHIES.find((p) => p.id === tacticalPhilosophy) ||
      TACTICAL_PHILOSOPHIES[0],
    [tacticalPhilosophy],
  );

  // Full 398-Team Filtered Pool (184 Domestic & Continental Clubs + 214 World Nations)
  const startScreenClubsList = useMemo<ClubData[]>(
    () => filterSelectableTeams(startScreenFilterMode, startScreenSearch),
    [startScreenFilterMode, startScreenSearch],
  );

  const currentStartClubIndex = useMemo(() => {
    const exactIdIdx = startScreenClubsList.findIndex(
      (c) => c.id === userClub.id,
    );
    if (exactIdIdx >= 0) return exactIdIdx;
    const countryFallbackIdx = startScreenClubsList.findIndex(
      (c) => c.countryCode === userClub.countryCode,
    );
    return countryFallbackIdx >= 0 ? countryFallbackIdx : 0;
  }, [startScreenClubsList, userClub.id, userClub.countryCode]);

  const handleCycleStartClub = useCallback(
    (delta: number) => {
      if (startScreenClubsList.length === 0) return;
      const len = startScreenClubsList.length;
      const nextIdx = (currentStartClubIndex + delta + len) % len;
      const nextClub = startScreenClubsList[nextIdx];
      if (!nextClub) return;
      const isTourneyMode = WORLD_TOURNAMENTS_CATALOG.some(
        (t) => t.id === startScreenFilterMode,
      );
      handleSelectClub(
        nextClub,
        isTourneyMode
          ? (startScreenFilterMode as WorldTournamentId)
          : nextClub.tournamentId,
      );
    },
    [
      currentStartClubIndex,
      handleSelectClub,
      startScreenClubsList,
      startScreenFilterMode,
    ],
  );

  // Left / Right keyboard arrow navigation on the Start Screen Spotlight Carousel
  useEffect(() => {
    if (gameState.status !== 'START') return;
    const onStartKey = (e: KeyboardEvent) => {
      if (
        showSettingsModal ||
        showAdvisorModal ||
        isHowToPlayOpen ||
        isLangModalOpen ||
        isWorldNationsModalOpen ||
        isMusicModalOpen ||
        startInfoPopup !== null
      ) {
        return;
      }
      if (e.isComposing || e.keyCode === 229) return;
      const activeEl = document.activeElement;
      if (
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        handleCycleStartClub(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        handleCycleStartClub(1);
      }
    };
    window.addEventListener('keydown', onStartKey, true);
    return () => window.removeEventListener('keydown', onStartKey, true);
  }, [
    gameState.status,
    handleCycleStartClub,
    isHowToPlayOpen,
    isLangModalOpen,
    isMusicModalOpen,
    isWorldNationsModalOpen,
    showAdvisorModal,
    showSettingsModal,
    startInfoPopup,
  ]);

  const advisorTelemetry = useMemo<AdvisorLiveTelemetryContext>(
    () => ({
      credits: clubCredits,
      dynastyScore: gameState.score,
      matchday: gameState.level,
      season: seasonNumber,
      playMode,
      userClub,
      awayClub: opponentClub,
      userSquad,
      formation,
      tacticalPhilosophy,
      tacticalCounterEval,
      homeSynergy,
      activeNextMatchDrillId,
      equippedStadiumId,
      ownedStadiumIds,
      clubFacilities,
      ownedOutfitIds,
      mascotState,
      customLegend,
      stakeholderRelations,
      clubFollowers,
      unlockedAchievementIds,
      claimedAchievementIds,
      activeHeatTalkBuff: activeMatchdayHeatBuff,
      activeTournamentId,
      liveStageBadge,
      transferTargets,
      youthWonderkids,
    }),
    [
      activeMatchdayHeatBuff,
      activeNextMatchDrillId,
      activeTournamentId,
      claimedAchievementIds,
      clubCredits,
      clubFacilities,
      clubFollowers,
      customLegend,
      equippedStadiumId,
      formation,
      gameState.level,
      gameState.score,
      homeSynergy,
      liveStageBadge,
      mascotState,
      opponentClub,
      ownedOutfitIds,
      ownedStadiumIds,
      playMode,
      seasonNumber,
      stakeholderRelations,
      tacticalCounterEval,
      tacticalPhilosophy,
      transferTargets,
      unlockedAchievementIds,
      userClub,
      userSquad,
      youthWonderkids,
    ],
  );

  const handleExecuteAdvisorAction = useCallback(
    (btn: AdvisorActionButton) => {
      if (btn.actionType === 'APPLY_AUTO_COUNTER_TACTIC') {
        handleApplyAssistantAutoTacticAdvice();
        setShowAdvisorModal(false);
        return;
      }
      if (btn.actionType === 'NAVIGATE' && btn.targetTab) {
        if (gameStateRef.current.status === 'START') {
          setGameState((prev) => ({ ...prev, status: 'PLAYING' }));
          sdk?.startGame();
        }
        setScreenMode('HUB');
        setIsHubMinimized(false);
        setHubTab(btn.targetTab as HubTab);
        setShowAdvisorModal(false);
        gameAudio.playConfirmSelect();
      }
    },
    [handleApplyAssistantAutoTacticAdvice, sdk],
  );

  const activeProfileSlotId = profilesRegistry.activeSlotId || 1;
  const activeSlotMeta = profilesRegistry.slots[activeProfileSlotId];
  const activeProfileName = resolveDefaultProfileNameForSlot(
    activeProfileSlotId,
    activeSlotMeta?.profileName,
  );
  const usedProfilesCount = Math.max(
    1,
    Object.keys(profilesRegistry.slots).length,
  );

  // Zero boot-blocking modals on startup: Slot #01 activates automatically and Mode 16. PASSPORT is right on the 4x4 Main Menu!
  const effectivelyMusicMuted = isMusicMuted || bgmVolume <= 0.001;

  const showManagerHub =
    (gameState.status === 'START' ||
      (gameState.status === 'PLAYING' && screenMode === 'HUB')) &&
    !isHubMinimized;
  const isActivelyInMatchPlay =
    gameState.status === 'PLAYING' &&
    !showManagerHub &&
    !showClubDossierModal &&
    (screenMode === 'LIVE_MATCH' ||
      screenMode === 'PENALTY_SHOOTOUT' ||
      (screenMode === 'HUB' && isHubMinimized));

  return (
    <LanguageProvider
      langCode={langCode}
      onOpenLangModal={() => setIsLangModalOpen(true)}
      onSelectLang={(code) => {
        const norm = normalizeLanguageCode(code);
        setLangCode(norm);
        if (norm !== 'en') {
          recordAchievementProgress('ACH_POLYGLOT_BROADCAST', 1);
        }
      }}>
      <div
        style={{ fontFamily: THEME.fontFamily }}
        className="fixed inset-0 w-screen h-screen overflow-hidden touch-none flex flex-col bg-slate-950 text-slate-50 select-none">
        {(!assetsReady || isBootSplashActive) && (
          <StickmanGoalLoadingSplashCanvas
            progress={bootLoadProgress}
            isFadingOut={bootSplashFadingOut}
            onSkipOrFinish={() => {
              if (assetsReady && bootLoadProgress >= 85) {
                setIsBootSplashActive(false);
                setBootSplashFadingOut(false);
              }
            }}
          />
        )}

        {activeMatchSituation && (
          <InMatchSpecialSituationModal
            situation={activeMatchSituation}
            minute={matchMinute}
            onSelectChoice={(choice: InMatchSpecialSituationChoiceSpec) => {
              const sit = activeMatchSituation;
              setActiveMatchSituation(null);
              activeMatchSituationRef.current = null;
              if (choice.homeGoalDelta > 0) {
                matchClockRef.current.homeGoals += choice.homeGoalDelta;
                setHomeScore((s) => s + choice.homeGoalDelta);
              }
              if (choice.awayGoalDelta > 0) {
                matchClockRef.current.awayGoals += choice.awayGoalDelta;
                setAwayScore((s) => s + choice.awayGoalDelta);
              }
              if (choice.creditsDelta !== 0) {
                setClubCredits((c) => Math.max(0, c + choice.creditsDelta));
              }
              if (choice.pressDelta !== 0) {
                setStakeholderRelations((prev) => ({
                  ...prev,
                  pressApproval: clamp(prev.pressApproval + choice.pressDelta, 0, 100),
                }));
              }
              if (choice.staminaDelta !== 0 || choice.moraleDelta !== 0) {
                setUserSquad((prev) =>
                  sanitizeSquad(prev, userClubRef.current).map((p) =>
                    p.isStarter
                      ? {
                        ...p,
                        stamina: clamp(p.stamina + choice.staminaDelta, 15, 100),
                        morale: clamp(p.morale + choice.moraleDelta, 1, 5),
                      }
                      : p,
                  ),
                );
              }
              if (choice.fansDelta !== 0 || choice.bossDelta !== 0 || choice.teammatesDelta !== 0) {
                setCustomLegend((prev) => {
                  const rel = prev.relationships || {
                    boss: 62,
                    teammates: 62,
                    fans: 58,
                    lifestyle: 55,
                  };
                  return {
                    ...prev,
                    relationships: {
                      ...rel,
                      boss: clamp(rel.boss + choice.bossDelta, 0, 100),
                      teammates: clamp(rel.teammates + choice.teammatesDelta, 0, 100),
                      fans: clamp(rel.fans + choice.fansDelta, 0, 100),
                    },
                  };
                });
              }
              setCommentaryTicker(
                `${sit.icon} ${sit.title} → ${choice.icon} ${choice.label} (${choice.tradeoffText})`,
              );
              recordAchievementProgress('ACH_CLOCK_PAUSED_DECIDER', 1);
              if (sit.isRareCrowdChaos) {
                recordAchievementProgress('ACH_SMOKE_FLARE_SURVIVOR', 1);
              }
            }}
          />
        )}

        {/* Dual-Deck Seamless Equal-Power Crossfade Loop Engine (Deck A + Deck B) */}
        <audio
          data-bgm-player="true"
          data-bgm-deck="A"
          preload="auto"
          playsInline
          onCanPlay={() => {
            if (assetsReadyRef.current) {
              gameAudio.syncBGM({
                url: exactBgmAssetUrl,
                bpm: activeBgmTrack.bpm || 128,
                shouldPlay: Boolean(
                  exactBgmAssetUrl &&
                  isJukeboxSynthPlaying &&
                  !effectivelyMusicMuted &&
                  !isOriginalProceduralTheme,
                ),
                volume: effectiveMusicVolume,
                muted: effectivelyMusicMuted,
                duckFactor: bgmDuckFactor,
                autoCycle: autoPlaylistCycle,
                enhancerEnabled: stadiumEnhancerEnabled,
                masteringPreset,
              });
            }
          }}
          onPlay={() => setNativeBgmPlaying(true)}
          style={{ display: 'none' }}
        />
        <audio
          data-bgm-deck="B"
          preload="auto"
          playsInline
          onPlay={() => setNativeBgmPlaying(true)}
          style={{ display: 'none' }}
        />

        <BackgroundMusic
          url=""
          isPlaying={false}
          isMuted={effectivelyMusicMuted}
          volume={effectiveMusicVolume}
        />

        {isLangModalOpen && (
          <LanguageSelectorModal
            currentLang={langCode}
            onSelectLang={(code) => {
              setLangCode(code);
              if (code !== 'en') {
                recordAchievementProgress('ACH_POLYGLOT_BROADCAST', 1);
              }
              gameAudio.playConfirmSelect();
            }}
            onClose={() => setIsLangModalOpen(false)}
          />
        )}

        {showSponsorsModal && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Sponsors, Advertisements and Stakeholder Relations"
            data-playground-modal="true"
            className="fixed inset-0 z-[1075] bg-slate-950 overflow-y-auto touch-auto">
            <div className="min-h-full flex flex-col items-center p-1 sm:p-2">
              <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:max-h-[1040px] overflow-hidden">
                <SponsorsAndStakeholdersPanel
                  userClub={userClub}
                  stakeholders={stakeholderRelations}
                  clubCredits={clubCredits}
                  currentMatchday={gameState.level}
                  resolvedBoardroomIds={resolvedBoardroomIds}
                  activeBoardroomGoalClause={activeBoardroomGoalClause}
                  onTriggerStakeholderAction={handleTriggerStakeholderAction}
                  onResolveBoardroomScenario={handleResolveBoardroomScenario}
                  onSignOrEquipSponsor={handleSignOrEquipSponsor}
                  onClose={() => setShowSponsorsModal(false)}
                />
              </div>
            </div>
          </div>
        )}

        {isWorldNationsModalOpen && (
          <WorldNationsSelectorModal
            currentClub={userClub}
            onSelectWorldNationClub={(club) => {
              handleSelectClub(club);
              recordAchievementProgress('ACH_WORLD_NATION_EXPLORER', 1);
              setStatusMessage(
                `Selected ${club.name} (${club.countryName} • ${club.countryCode}) — Poet: ${club.lore.poetLaureateName}!`,
              );
            }}
            onClose={() => setIsWorldNationsModalOpen(false)}
          />
        )}

        {playStyleModalPlayerIdx !== null &&
          userSquad[playStyleModalPlayerIdx] && (
            <PlayStyle50CatalogModal
              selectedPlayer={sanitizePlayer(
                userSquad[playStyleModalPlayerIdx],
                userClub.id,
                playStyleModalPlayerIdx,
              )}
              clubCredits={clubCredits}
              formation={formation}
              tacticalPhilosophy={tacticalPhilosophy}
              onEquipPlayStyle={handleEquipPlayStyleFromModal}
              onClose={() => setPlayStyleModalPlayerIdx(null)}
            />
          )}

        {isGoalReplayModalOpen && lastGoalReplayData && (
          <GoalReplayModal
            frames={lastGoalReplayData.frames}
            scorerName={lastGoalReplayData.scorerName}
            scoringClub={lastGoalReplayData.scoringClub}
            homeClub={userClub}
            awayClub={opponentClub}
            homeKit={resolvedKits.homeKit}
            awayKit={resolvedKits.awayKit}
            ballSpec={activeMatchBallSpec}
            shotSpeedKmh={lastGoalReplayData.shotSpeedKmh}
            minute={lastGoalReplayData.minute}
            onClose={() => {
              setIsGoalReplayModalOpen(false);
              isGoalReplayModalOpenRef.current = false;
            }}
          />
        )}

        {showReadinessModal && (
          <PreMatchBattleReadinessModal
            report={preMatchBattleReport}
            userClub={userClub}
            opponentClub={opponentClub}
            playMode={playMode}
            mascotState={mascotState}
            customLegend={customLegend}
            equippedStadiumId={equippedStadiumId}
            coachArchetypeOverride={coachArchetypeOverride}
            activeTournamentId={activeTournamentId}
            renderLayerPreview={(modeId) => (
              <BentoModePreviewCanvas
                modeId={modeId}
                club={userClub}
                mascotState={mascotState}
                customLegend={customLegend}
                equippedStadiumId={equippedStadiumId}
                className="flex-1 min-h-[70px] w-full rounded-lg overflow-hidden"
              />
            )}
            onTogglePlayMode={(m) => {
              setPlayMode(m);
              gameAudio.playConfirmSelect();
            }}
            onApplyAssistantAdvice={handleApplyAssistantAutoTacticAdvice}
            onOpenSquadCustomize={() => {
              setShowReadinessModal(false);
              if (gameStateRef.current.status === 'START') {
                setGameState((prev) => ({ ...prev, status: 'PLAYING' }));
                sdk?.startGame();
              }
              setScreenMode('HUB');
              setIsHubMinimized(false);
              setHubTab('SQUAD');
              gameAudio.playConfirmSelect();
            }}
            onNavigateToMode={(targetModeId) => {
              setShowReadinessModal(false);
              if (gameStateRef.current.status === 'START') {
                setGameState((prev) => ({ ...prev, status: 'PLAYING' }));
                sdk?.startGame();
              }
              setScreenMode('HUB');
              setIsHubMinimized(false);
              setHubTab(targetModeId as HubTab);
            }}
            onKickOffMatch={handleKickOffMatch}
            onClose={() => setShowReadinessModal(false)}
          />
        )}

        {activeSetPiece && (
          <InteractiveSetPieceModal
            event={activeSetPiece}
            onResolve={(outcome: SetPieceOutcome) => {
              const ev = activeSetPiece;
              setActiveSetPiece(null);
              activeSetPieceRef.current = null;
              setCommentaryTicker(outcome.summary);
              if (outcome.scored && outcome.scoringTeam) {
                if (outcome.scoringTeam === 'HOME') {
                  matchClockRef.current.homeGoals += 1;
                  setHomeScore(matchClockRef.current.homeGoals);
                  matchTelemetryRef.current.homeShotsOnTarget += 1;
                } else {
                  matchClockRef.current.awayGoals += 1;
                  setAwayScore(matchClockRef.current.awayGoals);
                  matchTelemetryRef.current.awayShotsOnTarget += 1;
                }
                matchTelemetryRef.current.goalTimeline.push({
                  minute: ev.minute,
                  team: outcome.scoringTeam,
                  scorerName: ev.takerName,
                });
                spawn22PitchPlayers(
                  userClubRef.current,
                  opponentClubRef.current,
                  userSquadRef.current,
                  formationRef.current,
                  outcome.scoringTeam === 'HOME' ? 'AWAY' : 'HOME',
                );
              }
            }}
          />
        )}

        {activeMatchSituation && (
          <InMatchSpecialSituationModal
            situation={activeMatchSituation}
            minute={matchMinute}
            onSelectChoice={(choice: InMatchSpecialSituationChoiceSpec) => {
              const sit = activeMatchSituation;
              setActiveMatchSituation(null);
              activeMatchSituationRef.current = null;
              if (choice.homeGoalDelta > 0) {
                matchClockRef.current.homeGoals += choice.homeGoalDelta;
                setHomeScore((s) => s + choice.homeGoalDelta);
              }
              if (choice.awayGoalDelta > 0) {
                matchClockRef.current.awayGoals += choice.awayGoalDelta;
                setAwayScore((s) => s + choice.awayGoalDelta);
              }
              if (choice.creditsDelta !== 0) {
                setClubCredits((c) => Math.max(0, c + choice.creditsDelta));
              }
              if (choice.pressDelta !== 0) {
                setStakeholderRelations((prev) => ({
                  ...prev,
                  pressApproval: clamp(prev.pressApproval + choice.pressDelta, 0, 100),
                }));
              }
              if (choice.staminaDelta !== 0 || choice.moraleDelta !== 0) {
                setUserSquad((prev) =>
                  sanitizeSquad(prev, userClubRef.current).map((p) =>
                    p.isStarter
                      ? {
                        ...p,
                        stamina: clamp(p.stamina + choice.staminaDelta, 15, 100),
                        morale: clamp(p.morale + choice.moraleDelta, 1, 5),
                      }
                      : p,
                  ),
                );
              }
              if (choice.fansDelta !== 0 || choice.bossDelta !== 0 || choice.teammatesDelta !== 0) {
                setCustomLegend((prev) => {
                  const rel = prev.relationships || {
                    boss: 62,
                    teammates: 62,
                    fans: 58,
                    lifestyle: 55,
                  };
                  return {
                    ...prev,
                    relationships: {
                      ...rel,
                      boss: clamp(rel.boss + choice.bossDelta, 0, 100),
                      teammates: clamp(rel.teammates + choice.teammatesDelta, 0, 100),
                      fans: clamp(rel.fans + choice.fansDelta, 0, 100),
                    },
                  };
                });
              }
              setCommentaryTicker(
                `${sit.icon} ${sit.title} → ${choice.icon} ${choice.label} (${choice.tradeoffText})`,
              );
              recordAchievementProgress('ACH_CLOCK_PAUSED_DECIDER', 1);
              if (sit.isRareCrowdChaos) {
                recordAchievementProgress('ACH_SMOKE_FLARE_SURVIVOR', 1);
              }
            }}
          />
        )}

        {activeVarReview && (
          <VarReviewOverlayModal
            event={activeVarReview}
            onComplete={(reaction) => {
              const ev = activeVarReview;
              setActiveVarReview(null);
              activeVarReviewRef.current = null;
              const reactionMsg =
                reaction === 'APPEAL'
                  ? ' (Manager appealed at touchline!)'
                  : reaction === 'CALM'
                    ? ' (Squad kept composed!)'
                    : '';
              setCommentaryTicker(`${ev.headline}${reactionMsg}`);
              if (ev.verdict === 'PENALTY_AWARDED') {
                const taker =
                  ev.attackingTeam === 'HOME'
                    ? userSquadRef.current.find(
                      (sp) =>
                        sp.id ===
                        setPieceSpecialistsRef.current.penaltyTakerId,
                    ) || userSquadRef.current[9]
                    : undefined;
                const atkClub =
                  ev.attackingTeam === 'HOME'
                    ? userClubRef.current
                    : opponentClubRef.current;
                const defClub =
                  ev.attackingTeam === 'HOME'
                    ? opponentClubRef.current
                    : userClubRef.current;
                setActiveSetPiece({
                  type: 'PENALTY',
                  attackingTeam: ev.attackingTeam,
                  distanceMeters: 11,
                  takerName: taker?.shortName || atkClub.code,
                  takerShirt: taker?.shirtNumber || 9,
                  takerShooting: taker?.shooting || 80,
                  takerPassing: taker?.passing || 76,
                  takerPrimaryColor: atkClub.primaryColor,
                  takerSecondaryColor: atkClub.secondaryColor,
                  gkPrimaryColor: '#f59e0b',
                  defPrimaryColor: defClub.primaryColor,
                  minute: ev.minute,
                });
              }
            }}
          />
        )}

        {activeMatchSituation && (
          <InMatchSpecialSituationModal
            situation={activeMatchSituation}
            minute={matchMinute}
            onSelectChoice={(choice: InMatchSpecialSituationChoiceSpec) => {
              const sit = activeMatchSituation;
              setActiveMatchSituation(null);
              activeMatchSituationRef.current = null;
              if (choice.homeGoalDelta > 0) {
                matchClockRef.current.homeGoals += choice.homeGoalDelta;
                setHomeScore((s) => s + choice.homeGoalDelta);
              }
              if (choice.awayGoalDelta > 0) {
                matchClockRef.current.awayGoals += choice.awayGoalDelta;
                setAwayScore((s) => s + choice.awayGoalDelta);
              }
              if (choice.creditsDelta !== 0) {
                setClubCredits((c) => Math.max(0, c + choice.creditsDelta));
              }
              if (choice.pressDelta !== 0) {
                setStakeholderRelations((prev) => ({
                  ...prev,
                  pressApproval: clamp(prev.pressApproval + choice.pressDelta, 0, 100),
                }));
              }
              if (choice.staminaDelta !== 0 || choice.moraleDelta !== 0) {
                setUserSquad((prev) =>
                  sanitizeSquad(prev, userClubRef.current).map((p) =>
                    p.isStarter
                      ? {
                        ...p,
                        stamina: clamp(p.stamina + choice.staminaDelta, 15, 100),
                        morale: clamp(p.morale + choice.moraleDelta, 1, 5),
                      }
                      : p,
                  ),
                );
              }
              if (choice.fansDelta !== 0 || choice.bossDelta !== 0 || choice.teammatesDelta !== 0) {
                setCustomLegend((prev) => {
                  const rel = prev.relationships || {
                    boss: 62,
                    teammates: 62,
                    fans: 58,
                    lifestyle: 55,
                  };
                  return {
                    ...prev,
                    relationships: {
                      ...rel,
                      boss: clamp(rel.boss + choice.bossDelta, 0, 100),
                      teammates: clamp(rel.teammates + choice.teammatesDelta, 0, 100),
                      fans: clamp(rel.fans + choice.fansDelta, 0, 100),
                    },
                  };
                });
              }
              setCommentaryTicker(
                `${sit.icon} ${sit.title} → ${choice.icon} ${choice.label} (${choice.tradeoffText})`,
              );
              recordAchievementProgress('ACH_CLOCK_PAUSED_DECIDER', 1);
              if (sit.isRareCrowdChaos) {
                recordAchievementProgress('ACH_SMOKE_FLARE_SURVIVOR', 1);
              }
            }}
          />
        )}

        {/* ====================================================================
          TOP BROADCAST HUD BAR — STRICTLY RENDERED ONLY DURING ACTUAL MATCH PLAY!
          (Hidden on the Main Menu / Manager Hub so the Main Menu takes center stage cleanly)
         ==================================================================== */}
        {isActivelyInMatchPlay && (
          <header
            className={`w-full min-h-[46px] bg-slate-900 border-b border-emerald-500/30 ${isMobile ? 'px-8 py-1.5 touch-auto' : 'px-2.5 py-1.5'
              } flex flex-nowrap items-center justify-between gap-2 z-20 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}>
            {/* Left Cluster: Club Crest + Name + EFF OVR | Dynasty & CR Pill | MD 1/15 */}
            <div className="flex flex-nowrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setShowClubDossierModal(true);
                }}
                title="Click to inspect Club Dossier or switch Club"
                className={`${isMobile ? 'min-h-[48px] min-w-[48px]' : 'min-h-[38px]'
                  } px-2.5 py-1 flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 border border-emerald-500/50 rounded-xl shrink-0 whitespace-nowrap shadow transition-colors`}>
                <ClubLogoIcon club={userClub} size={24} />
                <CountryFlag
                  country={userClub.countryCode}
                  flagEmoji={userClub.countryFlag}
                  size={16}
                />
                <span
                  style={{
                    fontSize: getAutoFitFontSize(
                      userClub.name,
                      12.5,
                      9.5,
                      16,
                      28,
                    ),
                  }}
                  className="font-black text-slate-50 leading-normal whitespace-nowrap">
                  {userClub.name}
                </span>
                <span className="text-[10px] font-black bg-emerald-500 text-slate-950 px-1.5 py-0.5 rounded whitespace-nowrap">
                  🔥 {homeSynergy.effectiveMatchOvr} OVR
                </span>
              </button>

              <div
                title="Dynasty Career Score, Club Credits (CR) & Current Stage"
                className="h-9 px-3 rounded-lg bg-slate-900 border border-amber-400/50 text-amber-300 text-xs font-bold flex items-center gap-2 shrink-0 whitespace-nowrap">
                <Trophy size={13} className="shrink-0" />
                <span>{gameState.score} PTS</span>
                <span className="text-amber-400/35">|</span>
                <span>{clubCredits} CR</span>
                <span className="text-amber-400/35 hidden sm:inline">|</span>
                <span className="hidden sm:inline">
                  {liveStageBadge.replace(/^📅\s*/, '').trim()}
                </span>
              </div>
            </div>

            {/* Center Cluster: Live Matchup Scoreboard Pill [HOME FLAG + CREST 0 - 0 AWAY CREST + FLAG] */}
            <div className="flex items-center gap-1.5 bg-slate-950 border border-emerald-500/40 rounded-xl px-3 py-1 shrink-0 whitespace-nowrap shadow-inner">
              <CountryFlag country={userClub.countryCode} size={16} />
              <ClubLogoIcon club={userClub} size={22} />
              <span className="text-xs font-black tracking-wide text-slate-100">
                {userClub.code}
              </span>
              <span className="text-sm font-black text-emerald-400 px-1.5">
                {homeScore} - {awayScore}
              </span>
              <span className="text-xs font-black tracking-wide text-slate-100">
                {opponentClub.code}
              </span>
              <ClubLogoIcon club={opponentClub} size={22} />
              <CountryFlag country={opponentClub.countryCode} size={16} />
              {screenMode === 'LIVE_MATCH' && (
                <span className="ml-1 text-[10px] font-black bg-emerald-500 text-slate-950 px-1.5 py-0.5 rounded">
                  {matchMinute}&apos;
                </span>
              )}
            </div>

            {/* Right Cluster: Unified Tier-3 Utility Navigation Bar */}
            <div className="flex flex-nowrap items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setShowAdvisorModal(true);
                }}
                title={`Ask Club Tactical & Budget Advisor (${clubCredits.toLocaleString()} CR)`}
                className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap`}>
                <span>💬 {ui.advisor}</span>
              </button>

              <InstantLanguageSelect
                className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } w-[132px] px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 font-bold text-xs cursor-pointer transition-colors shrink-0`}
              />

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setScreenMode('HUB');
                  setIsHubMinimized(false);
                  setHubTab('BENTO_HOME');
                }}
                className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap`}>
                <Home size={14} className="shrink-0" />
                <span>{ui.mainMenu}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setScreenMode('HUB');
                  setIsHubMinimized(false);
                  setHubTab('PASSPORT');
                }}
                title={`Open 16. PASSPORT — Active Save Profile #${activeProfileSlotId}: ${activeProfileName} (${usedProfilesCount}/50 Profiles Used)`}
                className={`hidden lg:flex ${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 font-bold text-xs items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap`}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>{ui.profiles}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setShowSettingsModal(true);
                }}
                title={`Open Game Settings, Audio Mixer & 50 Save Profiles (Active: Profile #${activeProfileSlotId}: ${activeProfileName})`}
                aria-label="Open Game Settings"
                className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap`}>
                <Settings size={14} className="shrink-0" />
                <span className="hidden sm:inline">{ui.settings}</span>
              </button>

              <button
                type="button"
                data-guide-ignore="true"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsTouchGuideMode((v) => !v);
                }}
                title="Toggle Touch Guide Mode — Tap any button to read its explanation without activating it"
                aria-label="Toggle Touch Guide Mode"
                className={`min-w-[44px] ${isMobile ? 'min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-lg border font-black text-xs flex items-center justify-center transition-colors shrink-0 whitespace-nowrap ${
                    isTouchGuideMode
                      ? 'bg-amber-400 border-amber-300 text-slate-950 shadow'
                      : 'bg-slate-900 hover:bg-slate-800 border-emerald-500/35 hover:border-emerald-400/70 text-amber-300'
                  }`}>
                ?
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsHowToPlayOpen(true);
                }}
                aria-label="Open How to Play Help"
                className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap`}>
                <HelpCircle size={14} className="shrink-0" />
                <span className="hidden md:inline">{ui.help}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsGameMenuOpen(true);
                }}
                aria-label="Open Pause Menu"
                className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shrink-0 whitespace-nowrap`}>
                <Menu size={15} />
              </button>
            </div>
          </header>
        )}

        {/* Reset Saved State Confirmation Toast Banner (Visible over both Welcome Pop-Up and HUD) */}
        {resetToastMessage && (
          <div className="fixed top-14 left-1/2 -translate-x-1/2 z-[1200] bg-slate-950 border-2 border-emerald-400 rounded-2xl px-4 py-2 shadow-2xl flex items-center gap-2.5 pointer-events-none whitespace-nowrap">
            <span className="text-lg">🗑️</span>
            <span className="text-xs font-black text-emerald-300">
              {resetToastMessage}
            </span>
          </div>
        )}

        {/* Achievement Unlock Pop-Up Toast Notification */}
        {achievementToast && (
          <div className="fixed top-14 left-1/2 -translate-x-1/2 z-[1100] bg-slate-950 border-2 border-amber-400 rounded-2xl px-4 py-2.5 shadow-2xl flex items-center gap-3 animate-bounce pointer-events-none">
            <span className="text-2xl">{achievementToast.icon}</span>
            <div>
              <div className="text-[10px] font-black text-amber-400 uppercase tracking-wider">
                ★ ACHIEVEMENT #{achievementToast.number}/100 UNLOCKED!
              </div>
              <div className="text-xs font-black text-white">
                {achievementToast.title}
              </div>
            </div>
          </div>
        )}

        {/* Stadium Music Library Modal */}
        {isMusicModalOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Stadium Music Library"
            data-playground-modal="true"
            className="fixed inset-0 z-[1040] bg-slate-950 overflow-y-auto touch-auto">
            <div className="min-h-full flex flex-col items-center p-1 sm:p-2">
              <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:max-h-[1040px] overflow-hidden">
                <StadiumMusicLibraryModal
                  activeTrackId={activeMusicTrackId}
                  isJukeboxPlaying={isJukeboxSynthPlaying}
                  isMusicMuted={isMusicMuted}
                  bgmVolume={bgmVolume}
                  onChangeBgmVolume={handleChangeBgmVolume}
                  autoPlaylistCycle={autoPlaylistCycle}
                  trackElapsedSec={trackElapsedSec}
                  playedTrackIds={playedTrackIds}
                  homeClub={userClub}
                  awayClub={opponentClub}
                  homeSquad={userSquad}
                  stadiumEnhancerEnabled={stadiumEnhancerEnabled}
                  masteringPreset={masteringPreset}
                  celebrationPartition={jukeboxPartition}
                  onReshuffleCelebrationPools={handleReshuffleJukeboxPools}
                  onSelectTrack={(trk) => {
                    handleSelectBgmTrack(trk);
                    gameAudio.playConfirmSelect();
                  }}
                  onToggleJukeboxPlay={() => {
                    setIsJukeboxSynthPlaying((p) => !p);
                    gameAudio.playCrispClick();
                  }}
                  onToggleAutoCycle={() => {
                    setAutoPlaylistCycle((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  onToggleStadiumEnhancer={() => {
                    setStadiumEnhancerEnabled((v) => !v);
                  }}
                  onSelectMasteringPreset={(preset) => {
                    setMasteringPreset(preset);
                  }}
                  onSeekTrackSec={(sec) => {
                    setTrackElapsedSec(sec);
                    gameAudio.seekBGM(sec);
                  }}
                  onToggleMuteMusic={() => {
                    setIsMusicMuted((m) => !m);
                    gameAudio.playCrispClick();
                  }}
                  onClose={() => setIsMusicModalOpen(false)}
                />
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
          MAIN FLEX-1 WORKSPACE: LEFT/RIGHT VS STICKMAN HEAD COACH PANELS + 2D PITCH CANVAS
         ==================================================================== */}
        {assetsReady && (
          <div className="flex-1 w-full min-h-0 overflow-hidden flex items-center justify-center bg-slate-950 relative px-1 py-0.5 gap-1.5">
            {/* LEFT SIDE: SLIM HOME COUTURE HEAD COACH CARD (`w-[118px] xl:w-[136px]` or compact badge) */}
            {isActivelyInMatchPlay && showVsCoachPanels && !isMobile && (
              <StickmanCoachVsSidePanel
                side="HOME"
                club={userClub}
                animState={homeCoachUiState.animState}
                speechBubble={homeCoachUiState.bubble}
                formation={formation}
                mentalityLabel={mentality}
                score={homeScore}
                isWinning={homeScore >= awayScore}
                isCompact={compactCoachBadges}
                archetypeOverride={coachArchetypeOverride}
                onToggleCompact={() => setCompactCoachBadges((v) => !v)}
                onTriggerPose={(st, bub) => {
                  coachesRef.current.home.animState = st;
                  coachesRef.current.home.stateTimer = 4.0;
                  coachesRef.current.home.shoutBubble = bub;
                  setHomeCoachUiState({ animState: st, bubble: bub });
                  gameAudio.playConfirmSelect();
                }}
              />
            )}

            {/* CENTER: ENLARGED ~86% 16:9 2D PITCH CONTAINER */}
            <div className="flex-1 h-full min-w-0 min-h-0 overflow-hidden flex items-center justify-center relative bg-slate-950">
              <canvas
                ref={canvasRef}
                width={canvasWidth}
                height={canvasHeight}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  aspectRatio: `${canvasWidth} / ${canvasHeight}`,
                }}
                className={`max-w-full max-h-full ${showManagerHub || showClubDossierModal
                  ? 'invisible pointer-events-none'
                  : ''
                  }`}
              />

              {/* Single Non-Overlapping Stadium Rim Strip (Readable on Mobile & Never Covers Green Pitch!) */}
              {screenMode === 'LIVE_MATCH' && (
                <div className="absolute top-0.5 left-1/2 -translate-x-1/2 z-20 flex flex-nowrap items-center justify-center gap-1.5 px-2 pointer-events-none max-w-full overflow-hidden whitespace-nowrap">
                  <span
                    className={`text-[11px] sm:text-xs font-black px-2.5 py-0.5 rounded whitespace-nowrap border ${tacticalCounterEval.verdict === 'HARD_COUNTER_ADVANTAGE'
                      ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                      : tacticalCounterEval.verdict === 'COUNTERED_BY_RIVAL'
                        ? 'bg-rose-950 border-rose-400 text-rose-200 animate-pulse'
                        : 'bg-slate-950 border-slate-700 text-amber-300'
                      }`}>
                    ⚔️ {tacticalCounterEval.homeFamily.code} vs{' '}
                    {tacticalCounterEval.awayFamily.code}:{' '}
                    {tacticalCounterEval.verdict === 'HARD_COUNTER_ADVANTAGE'
                      ? '+18% Edge'
                      : tacticalCounterEval.verdict === 'COUNTERED_BY_RIVAL'
                        ? 'Countered!'
                        : 'Balanced'}
                  </span>
                  {activeHalftimeTalkLabel && (
                    <span className="bg-emerald-950 border border-emerald-400 text-emerald-200 text-[11px] sm:text-xs font-black px-2.5 py-0.5 rounded whitespace-nowrap">
                      🍊 {activeHalftimeTalkLabel}
                    </span>
                  )}
                </div>
              )}

              {/* Tier 1: Interactive 16:9 Halftime Stickman Dressing Room Team Talk Modal (45') */}
              {screenMode === 'LIVE_MATCH' && isHalftimeModalOpen && (
                <HalftimeDressingRoomModal
                  homeClub={userClub}
                  awayClub={opponentClub}
                  homeScore={homeScore}
                  awayScore={awayScore}
                  homePossession={homePossession}
                  homeShots={homeShots}
                  awayShots={awayShots}
                  squad={userSquad}
                  autoManageEnabled={autoManageEnabled}
                  onSelectTeamTalk={handleSelectHalftimeTalk}
                />
              )}

              {/* Tier 2: 3.5-Second Freeze-Frame Hero Moment Overlay */}
              {screenMode === 'LIVE_MATCH' &&
                activeHeroMoment.active &&
                activeHeroMoment.carrierPlayer && (
                  <HeroMomentFreezeOverlay
                    carrierPlayer={activeHeroMoment.carrierPlayer}
                    supportTeammateName={activeHeroMoment.supportTeammateName}
                    homeClub={userClub}
                    remainingSeconds={activeHeroMoment.remainingSeconds}
                    onSelectHeroAction={handleResolveHeroMoment}
                  />
                )}

              {/* Live Multi-Stickman Team Goal Celebration Showcase Overlay + Instant 5s Replay Trigger */}
              {liveGoalCelebrationOverlay.active &&
                liveGoalCelebrationOverlay.club &&
                screenMode === 'LIVE_MATCH' && (
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-full max-w-2xl px-2 flex flex-col items-center gap-1.5 pointer-events-none">
                    {lastGoalReplayData && (
                      <button
                        type="button"
                        onClick={() => {
                          gameAudio.playCrispClick();
                          setIsGoalReplayModalOpen(true);
                          isGoalReplayModalOpenRef.current = true;
                        }}
                        className="pointer-events-auto min-h-[38px] px-3.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs rounded-xl border-2 border-slate-950 shadow-xl flex items-center gap-1.5 whitespace-nowrap">
                        <span>
                          ⏪ Watch 5s Goal Replay (0.5x Slow-Mo •{' '}
                          {lastGoalReplayData.shotSpeedKmh} km/h)
                        </span>
                      </button>
                    )}
                    <StickmanGoalCelebrationStage
                      celebrationId={liveGoalCelebrationOverlay.celebrationId}
                      club={liveGoalCelebrationOverlay.club}
                      scorerName={liveGoalCelebrationOverlay.scorerName}
                      compact
                    />
                  </div>
                )}
            </div>

            {/* RIGHT SIDE: SLIM RIVAL COUTURE HEAD COACH CARD (`w-[118px] xl:w-[136px]` or compact badge) */}
            {isActivelyInMatchPlay && showVsCoachPanels && !isMobile && (
              <StickmanCoachVsSidePanel
                side="AWAY"
                club={opponentClub}
                animState={awayCoachUiState.animState}
                speechBubble={awayCoachUiState.bubble}
                formation={
                  matchClockRef.current.awayLiveFormation ||
                  opponentClub.preferredFormation
                }
                mentalityLabel={matchClockRef.current.awayLiveMentality}
                score={awayScore}
                isWinning={awayScore > homeScore}
                isCompact={compactCoachBadges}
                onToggleCompact={() => setCompactCoachBadges((v) => !v)}
              />
            )}

            {/* ================================================================
              FLOATING NON-BLOCKING PILL WHEN HUB BOARD IS MINIMIZED TO PEEK PITCH
             ================================================================ */}
            {gameState.status === 'PLAYING' &&
              screenMode === 'HUB' &&
              isHubMinimized && (
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-slate-900 border-2 border-emerald-500/70 rounded-xl px-3 py-1.5 shadow-2xl">
                  <ClubLogoIcon club={userClub} size={22} />
                  <span className="text-xs font-bold text-slate-200">
                    {ui.livePitchPreview} ({formation})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.playCrispClick();
                      setIsHubMinimized(false);
                    }}
                    className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'min-h-[40px]'
                      } px-3 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-bold flex items-center justify-center`}>
                    {ui.openMainMenu}
                  </button>
                  <button
                    type="button"
                    onClick={handleKickOffMatch}
                    className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'min-h-[40px]'
                      } px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black flex items-center justify-center gap-1`}>
                    <Play size={14} />
                    <span>{ui.kickOff}</span>
                  </button>
                </div>
              )}

            {/* ================================================================
              MAIN MENU & PRE-MATCH MANAGER DASHBOARD HUB OVERLAY
              (THE VERY FIRST SCREEN USERS SEE RIGHT AFTER LOADING!)
              Features:
              1. Animated "Football: Fantastic FCs" Hero Logo & Crest Header
              2. Default-Highlighted Team Selection & Matchup Hero Section
              3. 5×2 Bento Grid where ALL 10 cards share the exact same unified outline color
             ================================================================ */}
            {showManagerHub && !showClubDossierModal && (
              <div
                className={
                  isMobile
                    ? 'absolute inset-0 z-10 bg-slate-950 overflow-y-auto touch-auto'
                    : 'absolute inset-0 z-10 bg-slate-950 overflow-hidden touch-auto flex flex-col'
                }>
                <div
                  className={
                    isMobile
                      ? 'min-h-full w-full flex flex-col items-center px-8 py-2'
                      : 'min-h-0 flex-1 h-full w-full flex flex-col items-center justify-center p-1.5 overflow-hidden'
                  }>
                  <div
                    className={
                      isMobile
                        ? 'm-auto w-full max-w-[1840px] bg-slate-900 border-2 border-emerald-500/40 rounded-2xl p-2.5 shadow-2xl flex flex-col justify-between gap-2'
                        : 'w-[98vw] max-w-[1840px] min-h-0 flex-1 h-full max-h-[1040px] bg-slate-900 border-2 border-emerald-500/40 rounded-2xl p-2.5 shadow-2xl flex flex-col justify-start gap-1.5 overflow-hidden'
                    }>
                    {hubTab === 'BENTO_HOME' ? (
                      <>
                        {/* 1. COMPACT SINGLE-ROW HERO HEADER */}
                        <GameLogoAnimationHeader
                          dynastyScore={gameState.score}
                          clubCredits={clubCredits}
                          matchday={gameState.level}
                          totalMatchdays={TOTAL_LEVELS}
                          stageBadgeLabel={liveStageBadge}
                          activeProfileSlotId={activeProfileSlotId}
                          activeProfileName={activeProfileName}
                          usedProfilesCount={usedProfilesCount}
                          unclaimedMilestonesCount={
                            unlockedAchievementIds.filter(
                              (id) => !claimedAchievementIds.includes(id),
                            ).length
                          }
                          onOpenAdvisor={() => {
                            gameAudio.playCrispClick();
                            setShowAdvisorModal(true);
                          }}
                          onOpenSaveProfiles={() => {
                            if (gameStateRef.current.status === 'START') {
                              setGameState((prev) => ({
                                ...prev,
                                status: 'PLAYING',
                              }));
                              sdk?.startGame();
                            }
                            gameAudio.playConfirmSelect();
                            setHubTab('PASSPORT');
                          }}
                          onOpenWorldAtlas={() => {
                            gameAudio.playCrispClick();
                            setHubTab('WORLD_ATLAS');
                          }}
                          onOpenSettings={() => {
                            gameAudio.playCrispClick();
                            setShowSettingsModal(true);
                          }}
                          onOpenHelp={() => {
                            gameAudio.playCrispClick();
                            setIsHowToPlayOpen(true);
                          }}
                          isTouchGuideMode={isTouchGuideMode}
                          onToggleTouchGuideMode={() => {
                            gameAudio.playCrispClick();
                            setIsTouchGuideMode((v) => !v);
                          }}
                        />

                        {/* 2. COMPACT TEAM SELECTION & MATCH COMMAND BOX (3-Tier Console Color Hierarchy) */}
                        {(() => {
                          const btnSizeCls = isMobile
                            ? 'min-w-[48px] min-h-[48px]'
                            : 'h-9';
                          const tier3MatchBtn = `${btnSizeCls} px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0`;
                          const userWrCal = getWorldNationCalibration(
                            userClub.countryCode,
                          );

                          return (
                            <div className="bg-slate-950 border border-emerald-500/35 rounded-xl p-2 flex flex-wrap xl:flex-nowrap items-center justify-between gap-2 shrink-0 max-w-full">
                              {/* Left: Unified Matchup Selector */}
                              <div className="flex flex-wrap items-center gap-1.5 min-w-0 max-w-full">
                                <select
                                  aria-label="Filter Main Menu Team Selection Pool (398 Clubs and Nations)"
                                  value={startScreenFilterMode}
                                  onChange={(e) => {
                                    const nextScope =
                                      e.target.value as TeamPickerScopeId;
                                    setStartScreenFilterMode(nextScope);
                                    const list = filterSelectableTeams(
                                      nextScope,
                                      '',
                                    );
                                    if (
                                      list.length > 0 &&
                                      !list.some((c) => c.id === userClub.id)
                                    ) {
                                      const isT =
                                        WORLD_TOURNAMENTS_CATALOG.some(
                                          (t) => t.id === nextScope,
                                        );
                                      handleSelectClub(
                                        list[0],
                                        isT
                                          ? (nextScope as WorldTournamentId)
                                          : list[0].tournamentId,
                                      );
                                    } else {
                                      gameAudio.playCrispClick();
                                    }
                                  }}
                                  className={`${btnSizeCls} w-auto min-w-[132px] max-w-[175px] pl-2.5 pr-6 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 text-xs font-bold leading-normal cursor-pointer transition-colors shrink-0`}>
                                  {TEAM_PICKER_SCOPE_OPTIONS.map((opt) => (
                                    <option
                                      key={opt.id}
                                      value={opt.id}
                                      className="bg-slate-950 text-slate-100">
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>

                                <button
                                  type="button"
                                  onClick={() => handleCycleStartClub(-1)}
                                  title="Previous Team"
                                  className={tier3MatchBtn}>
                                  ◀
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    gameAudio.playCrispClick();
                                    setShowClubDossierModal(true);
                                  }}
                                  title={`Open Club & Nations Dossier (${ALL_SELECTABLE_TEAMS.length} Teams) • Live Men's World Ranking #${userWrCal.rank} (${userWrCal.points.toFixed(0)}p ${userWrCal.movementBadge})`}
                                  className={`${isMobile
                                    ? 'min-w-[48px] min-h-[48px] py-1.5'
                                    : 'py-1 min-h-[34px]'
                                    } px-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/45 hover:border-emerald-400 flex items-center gap-1.5 leading-tight transition-colors shrink-0`}>
                                  <ClubLogoIcon club={userClub} size={20} />
                                  <CountryFlag
                                    country={userClub.countryCode}
                                    size={14}
                                  />
                                  <KitJersey
                                    countryCode={userClub.countryCode}
                                    variant={userKitChoice}
                                    size={16}
                                  />
                                  <span className="text-xs font-black text-slate-100 truncate max-w-[88px] sm:max-w-[140px]">
                                    {userClub.name}
                                  </span>
                                  <span className="text-[10px] font-black bg-emerald-500/20 border border-emerald-400/45 text-emerald-300 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0">
                                    {homeSynergy.effectiveMatchOvr}
                                  </span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleCycleStartClub(1)}
                                  title="Next Team"
                                  className={tier3MatchBtn}>
                                  ▶
                                </button>

                                <span className="text-[11px] font-black text-amber-300 px-0.5 shrink-0">
                                  {ui.vs}
                                </span>

                                <div className="py-1 min-h-[34px] px-2.5 rounded-lg bg-slate-900 border border-slate-700/90 flex items-center gap-1.5 leading-tight shrink-0">
                                  <ClubLogoIcon club={opponentClub} size={18} />
                                  <CountryFlag
                                    country={opponentClub.countryCode}
                                    size={14}
                                  />
                                  <KitJersey
                                    countryCode={opponentClub.countryCode}
                                    variant={resolvedKits.awayVariant}
                                    size={16}
                                  />
                                  <span className="text-xs font-bold text-slate-200 truncate max-w-[88px] sm:max-w-[140px]">
                                    {opponentClub.name}
                                  </span>
                                  <span className="text-[10px] font-bold bg-slate-800 border border-slate-600 text-slate-200 px-1.5 py-0.5 rounded whitespace-nowrap shrink-0">
                                    {awaySynergy.effectiveMatchOvr}
                                  </span>
                                </div>
                              </div>

                              {/* Right: Compact Match Actions + Sole Primary CTA */}
                              <div className="flex flex-wrap items-center gap-1.5 shrink-0 ml-auto">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPlayMode((m) =>
                                      m === 'CASUAL' ? 'COMPETITIVE' : 'CASUAL',
                                    );
                                    gameAudio.playConfirmSelect();
                                  }}
                                  title="Switch between Stress-Free Casual Mode and High-Score Competitive Mode (1.00x–3.50x Score Multiplier)"
                                  className={`${btnSizeCls} px-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-amber-400/50 hover:border-amber-300 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0`}>
                                  {playMode === 'COMPETITIVE' ? (
                                    <Trophy size={13} className="shrink-0" />
                                  ) : (
                                    <Shield size={13} className="shrink-0" />
                                  )}
                                  <span>
                                    {playMode === 'COMPETITIVE'
                                      ? ui.competitiveMode
                                      : ui.casualMode}
                                  </span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    gameAudio.playCrispClick();
                                    setShowReadinessModal(true);
                                  }}
                                  title="Open Pre-Match Tactical Readiness Breakdown & Assistant Auto-Tactic Advice"
                                  className={tier3MatchBtn}>
                                  <Activity size={13} className="shrink-0" />
                                  <span>{ui.readiness}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={handleInstantSimMatch}
                                  className={tier3MatchBtn}>
                                  <Zap size={13} className="shrink-0" />
                                  <span>{ui.instantSim}</span>
                                </button>

                                <button
                                  type="button"
                                  data-testid="start-button"
                                  onClick={handleKickOffMatch}
                                  className={`${btnSizeCls} px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs border border-emerald-300 shadow-md flex items-center justify-center gap-1.5 transition-all whitespace-nowrap shrink-0`}>
                                  <Play size={14} className="shrink-0 fill-current" />
                                  <span>{ui.kickOffMatch}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })()}

                        {/* 3. VIEWPORT-BOUNDED 2x2 MAIN MENU CAROUSEL (20 MODES = 5 PAGES x 4 CARDS) */}
                        {(() => {
                          const activeStadSpec = getBuyableStadiumSpec(
                            equippedStadiumId,
                          );
                          const activeStadTier = activeStadSpec.tier;
                          const avgSqOvr = userSquad.length
                            ? Math.round(
                              userSquad.reduce((s, p) => s + p.rating, 0) /
                              userSquad.length,
                            )
                            : userClub.baseOvr;
                          const avgSqStamina = userSquad.length
                            ? Math.round(
                              userSquad.reduce((s, p) => s + p.stamina, 0) /
                              userSquad.length,
                            )
                            : 100;
                          const activeDrillObj = getTrainingDrill12Spec(
                            activeNextMatchDrillId,
                          );
                          const activeMascotObj = getClubMascotSpec(
                            mascotState.activeMascotId,
                          );
                          const legendOvr = computeLegendOverall(customLegend);
                          const wrInfo = getWorldNationCalibration(
                            userClub.countryCode,
                          );
                          const distinctCupsCount =
                            WORLD_TOURNAMENTS_CATALOG.filter(
                              (c) =>
                                (wonTournamentCounts[c.id]?.count || 0) > 0 ||
                                trophiesWon.some((t) =>
                                  t.toLowerCase().includes(c.name.toLowerCase()),
                                ),
                            ).length;
                          const unclaimedMilestones =
                            unlockedAchievementIds.filter(
                              (id) => !claimedAchievementIds.includes(id),
                            ).length;
                          const padActiveSlot = String(activeProfileSlotId).padStart(
                            2,
                            '0',
                          );

                          const modeCards: Array<{
                            num: string;
                            tab: HubTab;
                            title: string;
                            metricPill: string;
                          }> = [
                              // Row 1 (01-04)
                              {
                                num: '01',
                                tab: 'SQUAD',
                                title: ui.mode01,
                                metricPill: `${userSquad.length} ${ui.unitPlayers} • ${avgSqOvr} OVR`,
                              },
                              {
                                num: '02',
                                tab: 'TACTICS_2026',
                                title: ui.mode02,
                                metricPill: `32 ${ui.unitSystems} • ${formation}`,
                              },
                              {
                                num: '03',
                                tab: 'TRAINING_GROUND',
                                title: ui.mode03,
                                metricPill: activeDrillObj
                                  ? `${ui.unitDrill} #${activeDrillObj.number}/32 • ${avgSqStamina}% Fit`
                                  : `32 ${ui.unitDrills} • ${avgSqStamina}% Fit`,
                              },
                              {
                                num: '04',
                                tab: 'TRANSFERS',
                                title: ui.mode04,
                                metricPill: `${transferTargets.length} ${ui.unitStars} • ${youthWonderkids.length} U21`,
                              },
                              // Row 2 (05-08)
                              {
                                num: '05',
                                tab: 'CLUB_FACILITIES',
                                title: ui.mode05,
                                metricPill: `${ui.unitTier} ${activeStadTier}/8 • ${(activeStadSpec.capacity || 42000).toLocaleString()} Cap`,
                              },
                              {
                                num: '06',
                                tab: 'DRESSING_ROOM',
                                title: ui.mode06,
                                metricPill: `50 ${ui.unitStyles} • 75 ${ui.unitGear}`,
                              },
                              {
                                num: '07',
                                tab: 'STICKMAN_ANIMATIONS',
                                title: ui.mode07,
                                metricPill: `100 ${ui.unitDances}`,
                              },
                              {
                                num: '08',
                                tab: 'MUSIC_LIBRARY',
                                title: ui.mode08,
                                metricPill: `20 ${ui.unitSongs}`,
                              },
                              // Row 3 (09-12)
                              {
                                num: '09',
                                tab: 'LEAGUE',
                                title: ui.mode09,
                                metricPill: `${activeTournamentSpec.teamCount} ${ui.unitTeams} • ${liveStageBadge}`,
                              },
                              {
                                num: '10',
                                tab: 'SOCIAL_FLEX',
                                title: ui.mode10,
                                metricPill: `${formatCompactFollowers(clubFollowers)} ${ui.unitFans} • ${SOCIAL_SCENARIOS.length} Drama`,
                              },
                              {
                                num: '11',
                                tab: 'CLUB_MASCOT',
                                title: ui.mode11,
                                metricPill: `#${activeMascotObj.number}/50 • Lv.${mascotState.level}`,
                              },
                              {
                                num: '12',
                                tab: 'BECOME_A_LEGEND',
                                title: ui.mode12,
                                metricPill: `${sliceGraphemes(customLegend.firstName, 10)} (${legendOvr} OVR)`,
                              },
                              // Row 4 (13-16)
                              {
                                num: '13',
                                tab: 'SPONSORS_PRESS',
                                title: ui.mode13,
                                metricPill: `${stakeholderRelations.signedSponsorIds.length}/${SPONSOR_CONTRACTS_CATALOG.length} ${ui.unitBrands} • ${SPONSOR_BOARDROOM_SCENARIOS.length} Cases`,
                              },
                              {
                                num: '14',
                                tab: 'WORLD_ATLAS',
                                title: ui.mode14,
                                metricPill: `214 ${ui.unitNations} • #${wrInfo.rank} FIFA`,
                              },
                              {
                                num: '15',
                                tab: 'TROPHY_VAULT',
                                title: ui.mode15,
                                metricPill:
                                  unclaimedMilestones > 0
                                    ? `${distinctCupsCount}/24 • ${unclaimedMilestones} ${ui.unitClaim}`
                                    : `${distinctCupsCount}/24 ${ui.unitCups}`,
                              },
                              {
                                num: '16',
                                tab: 'PASSPORT',
                                title: ui.mode16,
                                metricPill: `${ui.unitSlot} #${padActiveSlot}/50`,
                              },
                              // Row 5 (17-20)
                              {
                                num: '17',
                                tab: 'SET_PIECE_LAB',
                                title: '17. SET-PIECE LAB',
                                metricPill: 'Swipe Curve • Free Kicks & Pens',
                              },
                              {
                                num: '18',
                                tab: 'AWARDS_GALA',
                                title: '18. AWARDS & GALA',
                                metricPill: `Ballon d’Or • ${customLegend.careerGoals}G`,
                              },
                              {
                                num: '19',
                                tab: 'LOCKER_ROOM',
                                title: '19. LOCKER ROOM & BEEF',
                                metricPill: evaluateDressingRoomCliques(userSquad).badgeLabel,
                              },
                              {
                                num: '20',
                                tab: 'LEGEND_RELATIONS',
                                title: '20. LEGEND RELATIONS',
                                metricPill: evaluateLegendRelationships(
                                  customLegend,
                                  playMode === 'COMPETITIVE',
                                ).statusTag,
                              },
                            ];

                          const carouselPages = [
                            { id: 0, range: '01–04', label: '⚽ Squad & Tactics' },
                            { id: 1, range: '05–08', label: '🏟️ Club & Audio' },
                            { id: 2, range: '09–12', label: '🏆 Cups & Legend' },
                            { id: 3, range: '13–16', label: '🌍 World & Vault' },
                            { id: 4, range: '17–20', label: '🌟 Pro & Gala' },
                          ];
                          const safePage = ((menuCarouselPage % 5) + 5) % 5;
                          const visibleCards = modeCards.slice(
                            safePage * 4,
                            safePage * 4 + 4,
                          );
                          const stepCarousel = (delta: number) => {
                            setMenuCarouselPage((p) => (p + delta + 5) % 5);
                            hapticMenuTap();
                            gameAudio.playCrispClick();
                          };

                          return (
                            <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
                              {/* 2x2 Carousel Grid (Showcases 4 Modes at a Time, Swipeable) */}
                              <div
                                onTouchStart={(e) => {
                                  menuSwipeStartXRef.current =
                                    e.touches[0]?.clientX ?? null;
                                }}
                                onTouchEnd={(e) => {
                                  const startX = menuSwipeStartXRef.current;
                                  menuSwipeStartXRef.current = null;
                                  if (startX === null) return;
                                  const endX = e.changedTouches[0]?.clientX ?? startX;
                                  const dx = endX - startX;
                                  if (dx > 40) stepCarousel(-1);
                                  else if (dx < -40) stepCarousel(1);
                                }}
                                className="grid grid-cols-2 grid-rows-2 flex-1 min-h-0 gap-2.5 overflow-hidden">
                                {visibleCards.map((card) => (
                                  <button
                                    key={card.num}
                                    type="button"
                                    onClick={() => {
                                      if (gameStateRef.current.status === 'START') {
                                        setGameState((prev) => ({
                                          ...prev,
                                          status: 'PLAYING',
                                        }));
                                        if (sdk) {
                                          sdk.startGame();
                                        }
                                      }
                                      hapticMenuTap();
                                      gameAudio.playConfirmSelect();
                                      setHubTab(card.tab);
                                    }}
                                    className={`group h-full min-h-0 ${isMobile ? 'min-h-[116px] min-w-[48px]' : ''
                                      } flex flex-col p-2 gap-1.5 overflow-hidden bg-slate-950 hover:bg-slate-900 border border-emerald-500/45 hover:border-emerald-400 rounded-xl text-left transition-colors`}>
                                    <BentoModePreviewCanvas
                                      modeId={
                                        card.tab as Exclude<
                                          HubTab,
                                          'BENTO_HOME' | 'CUP'
                                        >
                                      }
                                      club={userClub}
                                      mascotState={mascotState}
                                      customLegend={customLegend}
                                      equippedStadiumId={equippedStadiumId}
                                      className="flex-1 min-h-0 w-full overflow-hidden rounded-md"
                                    />

                                    <div className="w-full shrink-0 min-h-[24px] flex items-center justify-between gap-1.5 px-1 leading-none min-w-0">
                                      <span className="text-xs sm:text-sm font-extrabold text-white group-hover:text-emerald-300 tracking-tight py-0.5 leading-normal whitespace-nowrap truncate">
                                        {card.title}
                                      </span>
                                      <div className="flex items-center gap-1 shrink-0 min-w-0">
                                        <span className="inline-block max-w-[120px] sm:max-w-[165px] text-[11px] font-bold bg-slate-900 border border-emerald-500/35 text-emerald-300 px-2 py-0.5 rounded leading-tight truncate">
                                          {card.metricPill}
                                        </span>
                                        <span className="text-xs font-black text-emerald-400 group-hover:translate-x-0.5 transition-transform leading-none shrink-0">
                                          ▸
                                        </span>
                                      </div>
                                    </div>
                                  </button>
                                ))}
                              </div>

                              {/* Bottom Carousel Navigation Bar */}
                              <div className="shrink-0 flex items-center justify-between gap-2 bg-slate-950 border border-emerald-500/35 rounded-xl px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => stepCarousel(-1)}
                                  className="min-h-[38px] min-w-[48px] px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-slate-100 hover:text-emerald-300 text-xs font-black shrink-0">
                                  ◀ {ui.prev}
                                </button>

                                <div className="flex items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                                  {carouselPages.map((pg) => {
                                    const active = pg.id === safePage;
                                    return (
                                      <button
                                        key={pg.id}
                                        type="button"
                                        onClick={() => {
                                          setMenuCarouselPage(pg.id);
                                          hapticMenuTap();
                                          gameAudio.playCrispClick();
                                        }}
                                        className={`min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-black whitespace-nowrap border transition-colors ${active
                                          ? 'bg-emerald-500 text-slate-950 border-white shadow'
                                          : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-500/50'
                                          }`}>
                                        <span className="sm:hidden">{pg.range}</span>
                                        <span className="hidden sm:inline">
                                          {pg.label} ({pg.range})
                                        </span>
                                      </button>
                                    );
                                  })}
                                </div>

                                <button
                                  type="button"
                                  onClick={() => stepCarousel(1)}
                                  className="min-h-[38px] min-w-[48px] px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-slate-100 hover:text-emerald-300 text-xs font-black shrink-0">
                                  {ui.next} ▶
                                </button>
                              </div>
                            </div>
                          );
                        })()}

                        {/* 4. Clean Main Menu Footer Bar */}
                        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-slate-400 font-bold leading-tight">
                          <span className="inline-flex items-center gap-1.5">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                              className="text-emerald-400 shrink-0">
                              <path d="M9 18V5l12-2v13" />
                              <circle cx="6" cy="18" r="3" />
                              <circle cx="18" cy="16" r="3" />
                            </svg>
                            <span>
                              {`${ui.officialThemeSong}: ${FAN_MUSIC_LIBRARY[0].title} (${FAN_MUSIC_LIBRARY[0].bpm} BPM)`}
                            </span>
                          </span>
                          <span className="text-amber-300 font-black">
                            @2026. Developed by MrLuke1618.
                          </span>
                        </div>
                      </>
                    ) : (
                      /* ======================================================
                         SINGLE-MODE TOP NAVIGATION BAR (1 MODE DISPLAYED AT A TIME!)
                         Left: [◀ 🏠 Main Menu] | Center: [◀ Prev Mode] [11 / 12 • 🦁 Club Mascot ▾] [Next Mode ▶] | Right: [▶ Kick Off] [⚙️] [✕]
                         100% Uncut on Every Phone, Tablet & PC!
                         ====================================================== */
                      (() => {
                        const focusModes: Array<{
                          num: string;
                          tab: HubTab;
                          icon: string;
                          title: string;
                        }> = [
                            { num: '01', tab: 'SQUAD', icon: '🛡️', title: ui.mode01 },
                            { num: '02', tab: 'TACTICS_2026', icon: '📐', title: ui.mode02 },
                            { num: '03', tab: 'TRAINING_GROUND', icon: '🎯', title: ui.mode03 },
                            { num: '04', tab: 'TRANSFERS', icon: '🌱', title: ui.mode04 },
                            { num: '05', tab: 'CLUB_FACILITIES', icon: '🏟️', title: ui.mode05 },
                            { num: '06', tab: 'DRESSING_ROOM', icon: '👕', title: ui.mode06 },
                            { num: '07', tab: 'STICKMAN_ANIMATIONS', icon: '🕺', title: ui.mode07 },
                            { num: '08', tab: 'MUSIC_LIBRARY', icon: '🎵', title: ui.mode08 },
                            { num: '09', tab: 'LEAGUE', icon: '🏆', title: ui.mode09 },
                            { num: '10', tab: 'SOCIAL_FLEX', icon: '📱', title: ui.mode10 },
                            { num: '11', tab: 'CLUB_MASCOT', icon: '🦁', title: ui.mode11 },
                            { num: '12', tab: 'BECOME_A_LEGEND', icon: '⭐', title: ui.mode12 },
                            { num: '13', tab: 'SPONSORS_PRESS', icon: '💼', title: ui.mode13 },
                            { num: '14', tab: 'WORLD_ATLAS', icon: '🌍', title: ui.mode14 },
                            { num: '15', tab: 'TROPHY_VAULT', icon: '👑', title: ui.mode15 },
                            { num: '16', tab: 'PASSPORT', icon: '🪪', title: ui.mode16 },
                            { num: '17', tab: 'SET_PIECE_LAB', icon: '🎯', title: '17. SET-PIECE LAB' },
                            { num: '18', tab: 'AWARDS_GALA', icon: '🌕', title: '18. AWARDS & GALA' },
                            { num: '19', tab: 'LOCKER_ROOM', icon: '🥊', title: '19. LOCKER ROOM & BEEF' },
                            { num: '20', tab: 'LEGEND_RELATIONS', icon: '⚖️', title: '20. LEGEND RELATIONS' },
                          ];
                        const normalizedTab: HubTab =
                          hubTab === 'CUP' ? 'LEAGUE' : hubTab;
                        const curModeIdx = Math.max(
                          0,
                          focusModes.findIndex((m) => m.tab === normalizedTab),
                        );
                        const cycleFocusMode = (delta: number) => {
                          const nextM =
                            focusModes[
                            (curModeIdx + delta + focusModes.length) %
                            focusModes.length
                            ];
                          if (nextM) {
                            gameAudio.playCrispClick();
                            setHubTab(nextM.tab);
                          }
                        };

                        const modeNavSizeCls = isMobile
                          ? 'min-w-[48px] min-h-[48px]'
                          : 'min-h-[38px]';

                        return (
                          <div className="bg-slate-900 border border-emerald-500/50 rounded-xl px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
                            {/* Left Side: Main Menu Button */}
                            <button
                              type="button"
                              onClick={() => {
                                gameAudio.playCrispClick();
                                setHubTab('BENTO_HOME');
                              }}
                              className={`${modeNavSizeCls} px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl flex items-center justify-center gap-1.5 shadow transition-colors shrink-0`}>
                              <span>◀ 🏠 {ui.mainMenu}</span>
                            </button>

                            {/* Center: Single-Mode Navigator (Strictly 1 Active Mode Displayed Between ◀ and ▶) */}
                            <div className="flex-1 min-w-0 flex items-center justify-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => cycleFocusMode(-1)}
                                className={`${modeNavSizeCls} px-3 py-1 bg-slate-950 hover:bg-emerald-600 text-white border border-slate-700 rounded-xl font-black text-xs shrink-0 flex items-center justify-center transition-colors`}>
                                ◀ {ui.prevMode}
                              </button>

                              <select
                                aria-label="Select Active Manager Mode"
                                value={normalizedTab}
                                onChange={(e) => {
                                  gameAudio.playCrispClick();
                                  setHubTab(e.target.value as HubTab);
                                }}
                                className={`${modeNavSizeCls} w-auto min-w-[210px] sm:min-w-[340px] max-w-full pl-3.5 pr-8 py-1.5 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow`}>
                                {focusModes.map((m, idx) => (
                                  <option
                                    key={m.num}
                                    value={m.tab}
                                    className="bg-slate-950 text-white">
                                    {idx + 1} / {focusModes.length} • {m.icon}{' '}
                                    {m.title}
                                  </option>
                                ))}
                              </select>

                              <button
                                type="button"
                                onClick={() => cycleFocusMode(1)}
                                className={`${modeNavSizeCls} px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs shadow shrink-0 flex items-center justify-center transition-colors`}>
                                {ui.nextMode} ▶
                              </button>
                            </div>

                            {/* Right Side: Advisor | Language | Kick Off | Settings | Close */}
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  gameAudio.playCrispClick();
                                  setShowAdvisorModal(true);
                                }}
                                title="Open Real-Time State-Aware Club Tactical & Budget Advisor"
                                className={`${modeNavSizeCls} px-3 py-1 bg-slate-950 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/55 rounded-xl font-black text-xs flex items-center justify-center gap-1 shadow transition-colors shrink-0 whitespace-nowrap`}>
                                <span>💬 {ui.askAdvisor} ({clubCredits.toLocaleString()} CR)</span>
                              </button>

                              <InstantLanguageSelect
                                className={`${modeNavSizeCls} w-[134px] px-2 py-1 bg-slate-950 hover:bg-slate-800 border border-emerald-500/45 text-white rounded-xl font-black text-xs cursor-pointer shrink-0`}
                              />

                              <button
                                type="button"
                                onClick={handleKickOffMatch}
                                className={`${modeNavSizeCls} px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-white font-black text-xs rounded-xl flex items-center justify-center gap-1 shadow`}>
                                <Play size={13} />
                                <span>{ui.kickOff}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  gameAudio.playCrispClick();
                                  setShowSettingsModal(true);
                                }}
                                title={ui.settings}
                                className={`${modeNavSizeCls} px-2.5 py-1 bg-slate-800 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 rounded-xl font-black text-xs flex items-center justify-center`}>
                                ⚙️
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  gameAudio.playCrispClick();
                                  setHubTab('BENTO_HOME');
                                }}
                                title={ui.mainMenu}
                                className={`${modeNavSizeCls} px-2.5 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black text-xs flex items-center justify-center`}>
                                ✕
                              </button>
                            </div>
                          </div>
                        );
                      })()
                    )}

                {/* ============================================================
                    ACTIVE FOCUS MODE STAGE (EDGE-TO-EDGE FLEX-1 ZERO-SCROLLBAR CONTAINER)
                   ============================================================ */}
                {hubTab !== 'BENTO_HOME' && (
                  <div className="flex-1 min-h-0 overflow-y-auto touch-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex flex-col justify-start">
                {/* ============================================================
                    TAB 1: 01. SQUAD & XI (Unified 3-Tier Fixed 46dvh Live Preview + 1-Player-at-a-Time Action Deck!)
                   ============================================================ */}
                {hubTab === 'SQUAD' && (
                  <StartingXiPlayerSpotlightCarousel
                    userClub={userClub}
                    userSquad={userSquad}
                    formation={formation}
                    tacticalPhilosophy={tacticalPhilosophy}
                    tacticalCounterEval={tacticalCounterEval}
                    onSelectFormation={setFormation}
                    onSelectPhilosophy={handleSelectPhilosophy}
                    kit={resolvedKits.homeKit}
                    userKitChoice={userKitChoice}
                    onSelectKitChoice={(kv) => {
                      setUserKitChoice(kv);
                      recordAchievementProgress('ACH_KIT_STYLIST', 1);
                      gameAudio.playCrispClick();
                    }}
                    homeSynergy={homeSynergy}
                    onUpgradeWholeSquad={handleUpgradeWholeSquad}
                    onUpgradePositionLine={handleUpgradePositionLine}
                    selectedPlayerIndex={selectedPlayerIndex}
                    clubCredits={clubCredits}
                    ownedOutfitIds={ownedOutfitIds}
                    onBuyOrEquipOutfit={handleBuyOrEquipOutfit}
                    onEquipOutfitToEntireXi={handleEquipOutfitToEntireXi}
                    onTogglePlayerSleeveLength={handleTogglePlayerSleeveLength}
                    onSelectOrSwapSlot={handleSquadSlotClick}
                    onDirectSwapSlots={handleDirectSwapSquadSlots}
                    onOpenPlayStyleModal={handleUnlockOrCyclePlayStyleTrait}
                    onAssignPlayStyleDirect={handleAssignPlayStyleToPlayer}
                                                onRestSquadStamina={handleRestSquadStamina}
                            onHealPlayerInjury={handleHealPlayerInjury}
                            onResolvePlayerBeef={(mode) => {
                              if (mode === 'TEAM_DINNER') {
                                if (clubCredits < 100) {
                                  gameAudio.playErrorBuzz();
                                  setStatusMessage('Need 100 CR to host a Squad Peace-Maker Dinner!');
                                  return;
                                }
                                setClubCredits((c) => c - 100);
                                setUserSquad((prev) =>
                                  sanitizeSquad(prev, userClubRef.current).map((p) => ({
                                    ...p,
                                    morale: Math.min(5, p.morale + 1),
                                  })),
                                );
                                setStakeholderRelations((prev) => ({
                                  ...prev,
                                  pressApproval: clamp(prev.pressApproval + 4, 0, 100),
                                }));
                                gameAudio.playPowerupChime();
                                recordAchievementProgress('ACH_BEEF_PEACEMAKER', 1);
                                setStatusMessage('🍕 Squad Peace-Maker Dinner! Player beef settled (+1 XI Morale • +4% Press).');
                              } else {
                                setUserSquad((prev) =>
                                  sanitizeSquad(prev, userClubRef.current).map((p) =>
                                    p.isStarter
                                      ? {
                                          ...p,
                                          stamina: Math.max(40, p.stamina - 3),
                                          morale: Math.min(5, p.morale + 1),
                                        }
                                      : p,
                                  ),
                                );
                                gameAudio.playConfirmSelect();
                                recordAchievementProgress('ACH_BEEF_PEACEMAKER', 1);
                                setStatusMessage('🥊 Training Ground Duel! Rivalry turned into healthy competitive fire (+1 Morale • -3% Stamina).');
                              }
                            }}
                            onOpenOutfitArmory={(pIdx) => {
                      setLockerTargetPlayerIdx(pIdx);
                      setHubTab('DRESSING_ROOM');
                      gameAudio.playCrispClick();
                    }}
                  />
                )}

                {/* ============================================================
                    TAB 2: 02. TACTICS & SYSTEMS (Unified 3-Tier Fixed 46dvh Live Preview + 1-Chunk Action Deck!)
                   ============================================================ */}
                {hubTab === 'TACTICS_2026' &&
                  (() => {
                    const fmtIdx = Math.max(0, FORMATION_LIST.indexOf(formation));
                    const fmtMeta = FORMATION_DESCRIPTIONS[formation];
                    const philIdx = Math.max(
                      0,
                      TACTICAL_PHILOSOPHIES.findIndex(
                        (p) => p.id === tacticalPhilosophy,
                      ),
                    );
                    const ballIdx = Math.max(
                      0,
                      MATCH_BALL_CATALOG.findIndex(
                        (b) => b.id === activeMatchBallSpec.id,
                      ),
                    );
                    const activeArch =
                      coachArchetypeOverride || userClub.coach.archetype;
                    const cProf = getCoachStrategyProfile(activeArch);
                    const curFashion = resolveCoachFashionStyleSpec(activeArch);
                    const curFIdx = Math.max(
                      0,
                      COACH_FASHION_STYLES.findIndex(
                        (s) => s.id === curFashion.id,
                      ),
                    );

                    const cycleActiveTacticItem = (delta: number) => {
                      if (tacticsSubMode === 'FORMATION') {
                        usedManualTacticsRef.current = true;
                        const nextFmt =
                          FORMATION_LIST[
                            (fmtIdx + delta + FORMATION_LIST.length) %
                              FORMATION_LIST.length
                          ];
                        setFormation(nextFmt);
                        gameAudio.playCrispClick();
                      } else if (tacticsSubMode === 'PHILOSOPHY') {
                        const nextPhil =
                          TACTICAL_PHILOSOPHIES[
                            (philIdx + delta + TACTICAL_PHILOSOPHIES.length) %
                              TACTICAL_PHILOSOPHIES.length
                          ];
                        handleSelectPhilosophy(nextPhil.id);
                      } else if (tacticsSubMode === 'MATCH_BALL') {
                        const nextB =
                          MATCH_BALL_CATALOG[
                            (ballIdx + delta + MATCH_BALL_CATALOG.length) %
                              MATCH_BALL_CATALOG.length
                          ];
                        setSelectedBallMode(nextB.id);
                        recordAchievementProgress('ACH_BALL_COLLECTOR', 1);
                        gameAudio.playConfirmSelect();
                      } else {
                        const nextSt =
                          COACH_FASHION_STYLES[
                            (curFIdx + delta + COACH_FASHION_STYLES.length) %
                              COACH_FASHION_STYLES.length
                          ];
                        handleSwitchCoachArchetype(nextSt.id);
                      }
                    };

                    return (
                      <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-between gap-2 overflow-hidden">
                        {/* Row 1: Top Selector Bar (`h-12 shrink-0`) */}
                        <div className="min-h-[46px] bg-slate-950 border border-emerald-500/50 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                          <button
                            type="button"
                            onClick={() => cycleActiveTacticItem(-1)}
                            className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                            ◀ PREV
                          </button>

                          <div className="flex items-center gap-1.5 min-w-0">
                            <select
                              aria-label="Select Tactics Section"
                              value={tacticsSubMode}
                              onChange={(e) => {
                                setTacticsSubMode(
                                  e.target.value as typeof tacticsSubMode,
                                );
                                gameAudio.playCrispClick();
                              }}
                              className="min-h-[36px] w-auto min-w-[195px] max-w-full pl-3 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border border-white rounded-lg text-xs font-black cursor-pointer">
                                                                    <option value="FORMATION" className="bg-slate-950 text-white">
                                        1/5 • 📐 Formations ({FORMATION_LIST.length})
                                      </option>
                                      <option value="PHILOSOPHY" className="bg-slate-950 text-white">
                                        2/5 • 🧠 Systems ({TACTICAL_PHILOSOPHIES.length})
                                      </option>
                                      <option value="MATCH_BALL" className="bg-slate-950 text-white">
                                        3/5 • ⚽ Match Balls (10)
                                      </option>
                              <option value="COACH_SLIDERS" className="bg-slate-950 text-white">
                                4/5 • 👔 Coach &amp; Sliders
                              </option>
                              <option value="SET_PIECES" className="bg-slate-950 text-white">
                                5/5 • 🎯 Set-Piece Specialists
                              </option>
                            </select>

                            {tacticsSubMode === 'FORMATION' && (
                                                                    <select
                                        aria-label={`Select Formation 1 to ${FORMATION_LIST.length}`}
                                        value={formation}
                                        onChange={(e) => {
                                          usedManualTacticsRef.current = true;
                                          setFormation(e.target.value as FormationName);
                                          gameAudio.playCrispClick();
                                        }}
                                        className="min-h-[36px] w-auto min-w-[260px] sm:min-w-[380px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
                                        {FORMATION_LIST.map((f, idx) => (
                                          <option key={f} value={f} className="bg-slate-950 text-white">
                                            #{idx + 1}/{FORMATION_LIST.length} • {f} —{' '}
                                            {FORMATION_DESCRIPTIONS[f]?.title}
                                          </option>
                                        ))}
                                      </select>
                            )}

                            {tacticsSubMode === 'PHILOSOPHY' && (
                              <select
                                aria-label="Select Tactical System 1 to 32"
                                value={tacticalPhilosophy}
                                onChange={(e) =>
                                  handleSelectPhilosophy(
                                    e.target.value as TacticalPhilosophyId,
                                  )
                                }
                                className="min-h-[36px] w-auto min-w-[270px] sm:min-w-[400px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
                                {TACTICAL_PHILOSOPHIES.map((p) => (
                                  <option key={p.id} value={p.id} className="bg-slate-950 text-white">
                                    #{p.number}/32 • {p.shortName} (
                                    {p.recommendedFormation})
                                  </option>
                                ))}
                              </select>
                            )}

                            {tacticsSubMode === 'MATCH_BALL' && (
                              <select
                                aria-label="Select Match Ball"
                                value={selectedBallMode}
                                onChange={(e) => {
                                  const val = e.target.value as
                                    | 'AUTO'
                                    | MatchBallType;
                                  setSelectedBallMode(val);
                                  gameAudio.playConfirmSelect();
                                }}
                                className="min-h-[36px] w-auto min-w-[260px] sm:min-w-[380px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
                                <option value="AUTO" className="bg-slate-950 text-amber-300">
                                  ★ Auto Cup Ball ({activeMatchBallSpec.shortName})
                                </option>
                                {MATCH_BALL_CATALOG.map((bSpec, idx) => (
                                  <option key={bSpec.id} value={bSpec.id} className="bg-slate-950 text-white">
                                    #{idx + 1}/10 • ⚽ {bSpec.name}
                                  </option>
                                ))}
                              </select>
                            )}

                            {tacticsSubMode === 'COACH_SLIDERS' && (
                              <select
                                aria-label="Select Head Coach Couture Style (1 to 50)"
                                value={curFashion.id}
                                onChange={(e) =>
                                  handleSwitchCoachArchetype(
                                    e.target.value as CoachFashionStyleId,
                                  )
                                }
                                className="min-h-[36px] w-auto min-w-[280px] sm:min-w-[440px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
                                {COACH_FASHION_STYLES.map((st) => (
                                  <option key={st.id} value={st.id} className="bg-slate-950 text-white">
                                    #{st.number}/{COACH_FASHION_STYLES.length} •{' '}
                                    {st.icon} {st.name}
                                  </option>
                                ))}
                              </select>
                            )}

                            <button
                              type="button"
                              onClick={handleApplyAssistantAutoTacticAdvice}
                              className="min-h-[34px] px-2.5 py-1 bg-slate-900 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/50 rounded-lg text-xs font-black shrink-0">
                              🧠 Auto-Counter ({tacticalCounterEval.recommendedCounterFamily.shortName})
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => cycleActiveTacticItem(1)}
                            className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow">
                            NEXT ▶
                          </button>
                        </div>

                        {/* Row 2: Universal Fixed 46dvh Live Preview Stage */}
                        {tacticsSubMode === 'FORMATION' && (
                          <TacticalFormationStickmanCanvas
                            formation={formation}
                            club={userClub}
                            squad={userSquad}
                            kit={resolvedKits.homeKit}
                          />
                        )}
                        {tacticsSubMode === 'PHILOSOPHY' && (
                          <TacticalPhilosophyStickmanStage
                            philosophy={activePhilosophyObj}
                            homeClub={userClub}
                            awayClub={opponentClub}
                          />
                        )}
                        {tacticsSubMode === 'MATCH_BALL' && (
                          <MatchBallStickmanCurveStage
                            ballSpec={activeMatchBallSpec}
                            club={userClub}
                          />
                        )}
                        {tacticsSubMode === 'COACH_SLIDERS' && (
                          <CoachStrategySlidersStickmanStage
                            club={userClub}
                            lineHeight={hcLineHeight}
                            pressTrigger={hcPressTrigger}
                            passDirectness={hcPassDirectness}
                            tempo={hcTempo}
                          />
                        )}

                        {/* Row 3: Bottom 1-Chunk-At-A-Time Tactical Digest Deck */}
                        <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-between gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span
                              className={`font-black px-2.5 py-0.5 rounded border ${
                                tacticalCounterEval.verdict ===
                                'HARD_COUNTER_ADVANTAGE'
                                  ? 'bg-emerald-500 text-slate-950 border-white'
                                  : tacticalCounterEval.verdict ===
                                      'COUNTERED_BY_RIVAL'
                                    ? 'bg-rose-600 text-white border-amber-300'
                                    : 'bg-slate-900 text-amber-300 border-amber-500/40'
                              }`}>
                              ⚔️ {tacticalCounterEval.badgeText}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                gameAudio.playCrispClick();
                                setShowReadinessModal(true);
                              }}
                              className="min-h-[32px] px-3 py-0.5 bg-slate-900 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/45 rounded-lg font-black">
                              📊 Full Matchup Readiness
                            </button>
                          </div>

                          {tacticsSubMode === 'FORMATION' && (
                            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
                              <div>
                                <div className="text-sm font-black text-white">
                                  📐 Formation #{fmtIdx + 1}/{FORMATION_LIST.length}: {formation} —{' '}
                                  <span className="text-amber-300">
                                    {fmtMeta?.title}
                                  </span>
                                </div>
                                <div className="text-slate-300 font-semibold">
                                  Style: {fmtMeta?.styleTag} • Family:{' '}
                                  {tacticalCounterEval.homeFamily.icon}{' '}
                                  {tacticalCounterEval.homeFamily.shortName}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => setTacticsSubMode('PHILOSOPHY')}
                                className="min-h-[38px] px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl shadow">
                                🧠 Pair With Tactical System →
                              </button>
                            </div>
                          )}

                          {tacticsSubMode === 'PHILOSOPHY' && (
                            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-1 my-auto text-xs">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-sm font-black text-white whitespace-normal break-words leading-snug">
                                  🧠 #{activePhilosophyObj.number}/32:{' '}
                                  {activePhilosophyObj.name} (
                                  {activePhilosophyObj.recommendedFormation})
                                </span>
                                <span className="text-amber-300 font-black">
                                  🔋 Load:{' '}
                                  {activePhilosophyObj.physicalFatigueLoad ||
                                    'Moderate'}
                                </span>
                              </div>
                              <div className="text-slate-300 whitespace-normal break-words leading-snug">
                                {activePhilosophyObj.description}
                              </div>
                            </div>
                          )}

                          {tacticsSubMode === 'MATCH_BALL' && (
                            <div className="bg-slate-900 border border-amber-500/45 rounded-xl p-2.5 flex items-center justify-between gap-3 my-auto text-xs">
                              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                                <MatchBallIcon
                                  ballSpec={activeMatchBallSpec}
                                  size={32}
                                />
                                <div className="min-w-0 flex-1">
                                  <div className="text-sm font-black text-white whitespace-normal break-words leading-snug">
                                    ⚽ {activeMatchBallSpec.name}
                                  </div>
                                  <div className="text-slate-300 whitespace-normal break-words leading-snug">
                                    {activeMatchBallSpec.description}
                                  </div>
                                </div>
                              </div>
                              <span className="bg-slate-950 border border-emerald-500/45 text-emerald-300 font-black px-2.5 py-1 rounded-lg shrink-0">
                                {activeMatchBallSpec.pattern}
                              </span>
                            </div>
                          )}

                          {tacticsSubMode === 'COACH_SLIDERS' &&
                            (() => {
                              const sliderSpecs = [
                                {
                                  label: '1/4 • Defensive Line Height',
                                  val: hcLineHeight,
                                  min: 15,
                                  max: 95,
                                  set: setHcLineHeight,
                                },
                                {
                                  label: '2/4 • Pressing Trigger Intensity',
                                  val: hcPressTrigger,
                                  min: 20,
                                  max: 100,
                                  set: setHcPressTrigger,
                                },
                                {
                                  label: '3/4 • Pass Directness',
                                  val: hcPassDirectness,
                                  min: 15,
                                  max: 95,
                                  set: setHcPassDirectness,
                                },
                                {
                                  label: '4/4 • Match Tempo',
                                  val: hcTempo,
                                  min: 25,
                                  max: 100,
                                  set: setHcTempo,
                                },
                              ];
                              const curS =
                                sliderSpecs[tacticsSliderCursor % 4] ||
                                sliderSpecs[0];
                              return (
                                <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setTacticsSliderCursor((c) => (c + 3) % 4);
                                      gameAudio.playCrispClick();
                                    }}
                                    className="min-h-[34px] px-2.5 py-1 bg-slate-950 border border-slate-700 text-white rounded-lg font-black">
                                    ◀ Slider
                                  </button>

                                  <div className="flex-1 min-w-[200px] flex items-center gap-2">
                                    <span className="font-black text-amber-300 whitespace-nowrap">
                                      {curS.label}: {curS.val}%
                                    </span>
                                    <input
                                      type="range"
                                      min={curS.min}
                                      max={curS.max}
                                      value={curS.val}
                                      onPointerDown={(e) => {
                                        try {
                                          e.currentTarget.setPointerCapture(
                                            e.pointerId,
                                          );
                                        } catch {
                                          // Ignore
                                        }
                                      }}
                                      onChange={(e) => {
                                        usedManualTacticsRef.current = true;
                                        curS.set(Number(e.target.value));
                                      }}
                                      className="flex-1 accent-emerald-400 touch-none select-none cursor-pointer"
                                    />
                                  </div>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setTacticsSliderCursor((c) => (c + 1) % 4);
                                      gameAudio.playCrispClick();
                                    }}
                                    className="min-h-[34px] px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-lg font-black">
                                    Slider ▶
                                  </button>

                                  <button
                                    type="button"
                                    onClick={handleUpgradeCoachMastery}
                                    className="min-h-[34px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-lg shadow">
                                    {coachMasteryLevel >= 5
                                      ? `★ ${cProf.title} Lv.5`
                                      : `⬆️ Mastery Lv.${coachMasteryLevel + 1} (${coachMasteryLevel * 250} CR)`}
                                  </button>
                                </div>
                              );
                            })()}
                          {tacticsSubMode === 'SET_PIECES' && (
                            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-2 my-auto text-xs">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-black text-amber-300">
                                  🎯 Set-Piece Specialists &amp; Club Captain
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const auto = resolveDefaultSetPieceSpecialists(userSquad);
                                    setSetPieceSpecialists(auto);
                                    saveSetPieceSpecialists(auto);
                                    gameAudio.playConfirmSelect();
                                  }}
                                  className="min-h-[32px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-lg">
                                  ⚡ Auto-Suggest Best
                                </button>
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-5 gap-1.5">
                                {(
                                  [
                                    { key: 'freeKickTakerId' as const, label: 'Free Kicks' },
                                    { key: 'penaltyTakerId' as const, label: 'Penalties' },
                                    { key: 'leftCornerTakerId' as const, label: 'Left Corner' },
                                    { key: 'rightCornerTakerId' as const, label: 'Right Corner' },
                                    { key: 'captainId' as const, label: 'Captain' },
                                  ] as const
                                ).map((slot) => (
                                  <label key={slot.key} className="flex flex-col gap-1">
                                    <span className="text-[10px] font-black text-slate-400 uppercase">
                                      {slot.label}
                                    </span>
                                    <select
                                      value={setPieceSpecialists[slot.key]}
                                      onChange={(e) => {
                                        const next = {
                                          ...setPieceSpecialists,
                                          [slot.key]: e.target.value,
                                        };
                                        setSetPieceSpecialists(next);
                                        saveSetPieceSpecialists(next);
                                        gameAudio.playCrispClick();
                                      }}
                                      className="min-h-[34px] px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-white font-bold text-xs">
                                      {userSquad.slice(0, 16).map((sp) => (
                                        <option key={sp.id} value={sp.id}>
                                          #{sp.shirtNumber} {sp.shortName} (SHO {sp.shooting})
                                        </option>
                                      ))}
                                    </select>
                                  </label>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                {/* ============================================================
                    TAB 2C: 05. STADIUM SHOWROOM & INCREMENTAL FACILITIES
                   ============================================================ */}
                {hubTab === 'CLUB_FACILITIES' && (
                  <ClubFacilitiesUpgradePanel
                    userClub={userClub}
                    facilities={clubFacilities}
                    clubCredits={clubCredits}
                    ownedStadiumIds={ownedStadiumIds}
                    equippedStadiumId={equippedStadiumId}
                    onBuyOrEquipStadium={handleBuyOrEquipStadium}
                    onUpgradeFacility={handleUpgradeClubFacility}
                  />
                )}

                {/* ============================================================
                    TAB 3: 04. TRANSFERS & YOUTH ACADEMY — 60 GLOBAL TRANSFER STARS
                    & 24 MULTI-REGION YOUTH ACADEMY WONDERKIDS (ZERO SCROLL, 1-ITEM SPOTLIGHT!)
                   ============================================================ */}
                {hubTab === 'TRANSFERS' &&
                  (() => {
                    const baseDeckPool =
                      transferDeckMode === 'WONDERKIDS'
                        ? youthWonderkids
                        : transferTargets.map((t, i) =>
                            sanitizePlayer(t, 'mkt_target', i),
                          );

                    const filteredPool = baseDeckPool.filter((pl) => {
                      if (
                        transferPosFilter !== 'ALL' &&
                        pl.position !== transferPosFilter
                      ) {
                        return false;
                      }
                      if (transferDeckMode === 'GLOBAL_MARKET') {
                        if (
                          transferTierFilter === 'AFFORDABLE' &&
                          pl.creditCost > Math.max(450, clubCredits)
                        ) {
                          return false;
                        }
                        if (
                          transferTierFilter === 'ELITE_85' &&
                          pl.rating < 85
                        ) {
                          return false;
                        }
                      } else {
                        if (
                          wonderkidRegionFilter !== 'ALL' &&
                          pl.scoutingRegion !== wonderkidRegionFilter
                        ) {
                          return false;
                        }
                      }
                      return true;
                    });

                    const activeList = filteredPool;
                    const safeIdx =
                      activeList.length > 0
                        ? ((spotlightTransferIdx % activeList.length) +
                            activeList.length) %
                          activeList.length
                        : 0;
                    const rawTarget = activeList[safeIdx];
                    const target = rawTarget
                      ? sanitizePlayer(rawTarget, 'scout_target', safeIdx)
                      : null;
                    const currentStarterSamePos =
                      userSquad
                        .slice(0, 11)
                        .find((sp) => sp.position === target?.position) ||
                      userSquad[0];

                    const cycleScoutTarget = (delta: number) => {
                      if (activeList.length === 0) return;
                      setSpotlightTransferIdx(
                        (i) =>
                          (i + delta + activeList.length) % activeList.length,
                      );
                      gameAudio.playCrispClick();
                    };

                    const isFreeScoutAvailable =
                      lastFreeYouthScoutMd !== gameState.level;
                    const targetCountryCode =
                      target?.nationalityCode || userClub.countryCode;
                    const targetRegionSpec = target?.scoutingRegion
                      ? YOUTH_SCOUTING_REGIONS.find(
                          (r) => r.id === target.scoutingRegion,
                        )
                      : undefined;
                    const marketTierBadge =
                      target?.marketTier === 'WORLD_SUPERSTAR'
                        ? '👑 World Superstar (90–94 OVR)'
                        : target?.marketTier === 'CONTINENTAL_ICON'
                          ? '⭐ Continental Icon (85–89 OVR)'
                          : target?.marketTier === 'TACTICAL_PRO'
                            ? '🧭 Tactical Specialist (79–84 OVR)'
                            : '💎 Matchday Bargain Gem (74–78 OVR)';

                    return (
                      <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-between gap-2 overflow-hidden">
                        {/* Row 1: Top Selector Bar (`h-12 shrink-0`) */}
                        <div className="min-h-[46px] bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                          <button
                            type="button"
                            onClick={() => cycleScoutTarget(-1)}
                            disabled={activeList.length === 0}
                            className="shrink-0 min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
                            ◀ PREV
                          </button>

                          <div className="flex items-center gap-1.5 min-w-0">
                            <button
                              type="button"
                              onClick={() => {
                                setTransferDeckMode('GLOBAL_MARKET');
                                setSpotlightTransferIdx(0);
                                gameAudio.playCrispClick();
                              }}
                              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-black border shrink-0 ${
                                transferDeckMode === 'GLOBAL_MARKET'
                                  ? 'bg-amber-400 border-white text-slate-950'
                                  : 'bg-slate-900 border-slate-700 text-slate-300'
                              }`}>
                              🌍 Stars ({transferTargets.length})
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setTransferDeckMode('WONDERKIDS');
                                setSpotlightTransferIdx(0);
                                gameAudio.playCrispClick();
                              }}
                              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-black border shrink-0 ${
                                transferDeckMode === 'WONDERKIDS'
                                  ? 'bg-emerald-500 border-white text-slate-950'
                                  : 'bg-slate-900 border-slate-700 text-slate-300'
                              }`}>
                              🌱 Youth ({youthWonderkids.length})
                            </button>

                            <select
                              aria-label="Filter Position"
                              value={transferPosFilter}
                              onChange={(e) => {
                                setTransferPosFilter(
                                  e.target.value as 'ALL' | PositionRole,
                                );
                                setSpotlightTransferIdx(0);
                                gameAudio.playCrispClick();
                              }}
                              className="min-h-[34px] w-auto min-w-[96px] pl-2.5 pr-7 py-1 leading-normal bg-slate-900 text-emerald-300 border border-emerald-500/45 rounded-lg text-xs font-black cursor-pointer">
                              {(['ALL', 'FWD', 'MID', 'DEF', 'GK'] as const).map(
                                (posOpt) => (
                                  <option key={posOpt} value={posOpt}>
                                    {posOpt === 'ALL' ? 'All Pos' : posOpt}
                                  </option>
                                ),
                              )}
                            </select>

                            {transferDeckMode === 'GLOBAL_MARKET' ? (
                              <select
                                aria-label="Filter Market Tier"
                                value={transferTierFilter}
                                onChange={(e) => {
                                  setTransferTierFilter(
                                    e.target.value as typeof transferTierFilter,
                                  );
                                  setSpotlightTransferIdx(0);
                                  gameAudio.playCrispClick();
                                }}
                                className="min-h-[34px] w-auto min-w-[138px] pl-2.5 pr-7 py-1 leading-normal bg-slate-900 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-black cursor-pointer">
                                <option value="ALL">All Tiers</option>
                                <option value="AFFORDABLE">💰 Affordable</option>
                                <option value="ELITE_85">⭐ 85+ Elite</option>
                              </select>
                            ) : (
                              <select
                                aria-label="Filter Youth Scouting Camp Region"
                                value={wonderkidRegionFilter}
                                onChange={(e) => {
                                  setWonderkidRegionFilter(
                                    e.target.value as
                                      | 'ALL'
                                      | YouthScoutingRegionId,
                                  );
                                  setSpotlightTransferIdx(0);
                                  gameAudio.playCrispClick();
                                }}
                                className="min-h-[34px] w-auto min-w-[190px] max-w-full pl-2.5 pr-8 py-1 leading-normal bg-slate-900 text-emerald-300 border border-emerald-500/45 rounded-lg text-xs font-black cursor-pointer">
                                <option value="ALL">🌐 All 6 Camps</option>
                                {YOUTH_SCOUTING_REGIONS.map((reg) => (
                                  <option key={reg.id} value={reg.id}>
                                    {reg.icon} {reg.name}
                                  </option>
                                ))}
                              </select>
                            )}

                            {activeList.length > 0 && target && (
                              <select
                                aria-label="Direct Jump Transfer or Wonderkid Target"
                                value={safeIdx}
                                onChange={(e) => {
                                  setSpotlightTransferIdx(
                                    Number(e.target.value),
                                  );
                                  gameAudio.playCrispClick();
                                }}
                                className="min-h-[36px] w-auto min-w-[280px] sm:min-w-[420px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
                                {activeList.map((pl, idx) => (
                                  <option
                                    key={pl.id}
                                    value={idx}
                                    className="bg-slate-950 text-white">
                                    #{idx + 1}/{activeList.length} • [
                                    {pl.position}] {pl.fullName} ({pl.rating} OVR •{' '}
                                    {pl.creditCost.toLocaleString()} CR)
                                  </option>
                                ))}
                              </select>
                            )}

                            <button
                              type="button"
                              onClick={
                                transferDeckMode === 'GLOBAL_MARKET'
                                  ? handleRefreshTransferMarket
                                  : handleRefreshYouthIntake
                              }
                              className="min-h-[34px] px-2.5 py-1 bg-slate-900 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                              {transferDeckMode === 'GLOBAL_MARKET'
                                ? '🔄 Refresh'
                                : `🔭 Scout (${isFreeScoutAvailable ? 'FREE' : '150 CR'})`}
                            </button>

                            <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg shrink-0">
                              🪙 {clubCredits.toLocaleString()} CR
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => cycleScoutTarget(1)}
                            disabled={activeList.length === 0}
                            className="shrink-0 min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
                            NEXT ▶
                          </button>
                        </div>

                        {/* Row 2: Universal Fixed 46dvh Live Preview Stage (`TransferScoutStageCanvas`) */}
                        <TransferScoutStageCanvas
                          target={target}
                          compareStarter={currentStarterSamePos}
                          userClub={userClub}
                          deckMode={transferDeckMode}
                          youthLabLevel={clubFacilities.youthLabLevel}
                        />

                        {/* Row 3: Bottom Focused 1-Player Scouting & Contract Signing Deck */}
                        <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-between gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                          {target ? (
                            <>
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div className="flex flex-wrap items-center gap-2 min-w-0">
                                  <CountryFlag
                                    country={targetCountryCode}
                                    size={17}
                                  />
                                  <span className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
                                    [{target.position}] {target.fullName} (Age{' '}
                                    {target.age})
                                  </span>
                                  <span className="bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded">
                                    {target.rating} OVR
                                  </span>
                                  <span className="bg-slate-900 border border-emerald-500/45 text-emerald-300 font-black px-2 py-0.5 rounded">
                                    🚀 {target.potential || target.rating + 5} POT
                                  </span>
                                </div>

                                <span className="text-[11px] font-black text-amber-300">
                                  {transferDeckMode === 'WONDERKIDS'
                                    ? `${targetRegionSpec?.icon || '🌱'} ${targetRegionSpec?.name || 'Youth Academy'}`
                                    : marketTierBadge}
                                </span>
                              </div>

                              <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2.5 my-auto">
                                <div className="min-w-0 flex-1 flex flex-col gap-0.5 text-xs">
                                  <div className="text-slate-200 whitespace-normal break-words leading-snug">
                                    <strong className="text-amber-300 mr-1">
                                      📋 Scout Report:
                                    </strong>
                                    {target.scoutingReport ||
                                      'Versatile first-team signing ready to fight for a starting spot.'}
                                  </div>
                                  <div className="flex flex-wrap items-center gap-1.5">
                                    {(target.playStyles || []).map((tid) => {
                                      const ts = getPlayStyleTraitSpec(tid);
                                      if (!ts) return null;
                                      return (
                                        <span
                                          key={tid}
                                          className="text-[10px] font-black bg-slate-950 border border-amber-400/50 text-amber-300 px-2 py-0.5 rounded">
                                          {ts.icon} {ts.shortLabel}
                                        </span>
                                      );
                                    })}
                                  </div>
                                </div>

                                <button
                                  type="button"
                                  disabled={userSquad.some(
                                    (sp) => sp.id === target.id,
                                  )}
                                  onClick={() => handleSignTransferTarget(target)}
                                  className={`min-h-[42px] px-5 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all shadow-lg whitespace-nowrap shrink-0 ${
                                    userSquad.some((sp) => sp.id === target.id)
                                      ? 'bg-slate-800 text-emerald-300 border border-emerald-500/45 cursor-default'
                                      : clubCredits >= target.creditCost
                                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white'
                                        : 'bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/45'
                                  }`}>
                                  {userSquad.some((sp) => sp.id === target.id)
                                    ? '✓ Signed to Club Roster'
                                    : transferDeckMode === 'WONDERKIDS'
                                      ? `🌱 Promote Wonderkid (${target.creditCost.toLocaleString()} CR)`
                                      : `✍️ Sign Global Star (${target.creditCost.toLocaleString()} CR)`}
                                </button>
                              </div>
                            </>
                          ) : (
                            <div className="my-auto flex items-center justify-between gap-2 text-xs text-slate-300 px-2">
                              <span>
                                No players match your current Position / Tier filter.
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setTransferPosFilter('ALL');
                                  setTransferTierFilter('ALL');
                                  setWonderkidRegionFilter('ALL');
                                  setSpotlightTransferIdx(0);
                                  gameAudio.playCrispClick();
                                }}
                                className="min-h-[38px] px-4 py-1.5 bg-emerald-500 text-slate-950 font-black rounded-xl">
                                Reset Filters
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}

                {/* ============================================================
                    TAB 4 & 5: 09. AUTHENTIC MULTI-STAGE REAL-WORLD TOURNAMENT CENTER
                    (All 24 Competitions: 48/36/32/24/20/18/16/10/4 Teams, Group Tables, Swiss Phase, Progressive Knockout Bracket, Best 3rd-Place & Golden Boot)
                   ============================================================ */}
                {(hubTab === 'LEAGUE' || hubTab === 'CUP') && (
                  <AuthenticTournamentHubPanel
                    tournamentRun={tournamentRun}
                    userClub={userClub}
                    userSquad={userSquad}
                    dynastyScore={gameState.score}
                    shieldImgSrc={ASSETS_MANIFEST.premier_division_shield}
                    onSelectTournament={(tid) =>
                      handleSelectTournament(tid, true)
                    }
                    onStartNewCampaign={handleStartNewTournamentCampaign}
                    onSimulateRemainder={handleSimulateTournamentRemainder}
                    onKickOffMatch={handleKickOffMatch}
                  />
                )}

                {/* ============================================================
                    TAB 2B: DEDICATED STICKMAN ANIMATIONS & 100 GOAL CELEBRATIONS STUDIO
                   ============================================================ */}
                {hubTab === 'STICKMAN_ANIMATIONS' && (
                  <Celebration100BrowserSection
                    userClub={userClub}
                    scorerName={
                      userSquad[9]?.fullName ||
                      userSquad[0]?.fullName ||
                      'Lucas Vance'
                    }
                    activeCelebration={activeCelebrationId}
                    onSelectCelebration={(id) => {
                      setActiveCelebrationId(id);
                      recordAchievementProgress('ACH_CELEBRATION_DIRECTOR', 1);
                      recordAchievementProgress('ACH_CELEBRATION_10', 1);
                      recordAchievementProgress('ACH_CELEBRATION_25', 1);
                      setStatusMessage(
                        `Signature Stickman Goal Celebration updated! Your stickman squad will perform it on the next goal!`,
                      );
                    }}
                  />
                )}

                {/* ============================================================
                    TAB 6: 06. LOCKER ROOM & PRO OUTFIT ARMORY
                   ============================================================ */}
                {hubTab === 'DRESSING_ROOM' && (
                  <DressingRoomAndLorePanel
                    userClub={userClub}
                    squad={userSquad}
                    clubCredits={clubCredits}
                    ownedOutfitIds={ownedOutfitIds}
                    onBuyOrEquipOutfit={handleBuyOrEquipOutfit}
                    onEquipOutfitToEntireXi={handleEquipOutfitToEntireXi}
                    onTogglePlayerSleeveLength={handleTogglePlayerSleeveLength}
                    userKitChoice={userKitChoice}
                    onSelectKitVariant={(v) => {
                      setUserKitChoice(v);
                      recordAchievementProgress('ACH_KIT_STYLIST', 1);
                    }}
                    initialPlayerIndex={lockerTargetPlayerIdx}
                    activeAmbience={activeAmbienceId}
                    onSelectAmbience={(id) => {
                      setActiveAmbienceId(id);
                      recordAchievementProgress('ACH_AMBIENCE_MAESTRO', 1);
                      setStatusMessage(
                        `Stadium Ambience Sound Profile switched!`,
                      );
                    }}
                    isAmbienceEnabled={isAmbienceEnabled}
                    onToggleAmbience={() =>
                      setIsAmbienceEnabled((prev) => !prev)
                    }
                    coachArchetypeOverride={coachArchetypeOverride}
                    coachMasteryLevel={coachMasteryLevel}
                    onSwitchCoachArchetype={handleSwitchCoachArchetype}
                    onUpgradeCoachMastery={handleUpgradeCoachMastery}
                    onOpenAnimationsTab={() => setHubTab('STICKMAN_ANIMATIONS')}
                    onRecitePoem={() => {
                      recordAchievementProgress('ACH_POET_SOCIETY', 1);
                      recordAchievementProgress('ACH_POET_5', 1);
                      recordAchievementProgress('ACH_MAX_MORALE_XI', 1);
                      setUserSquad((prev) =>
                        sanitizeSquad(prev, userClub).map((p) => ({
                          ...p,
                          morale: 5,
                        })),
                      );
                      setStatusMessage(
                        `Ultras chanted ${userClub.lore.poetLaureateName}'s battle poem! Squad Morale boosted to 5/5!`,
                      );
                    }}
                  />
                )}

                {/* ============================================================
                    TAB 7: 03. TRAINING CENTER (12 SPECIALIZED PROGRAMS WITH BOOSTS & PENALTIES)
                   ============================================================ */}
                {hubTab === 'TRAINING_GROUND' && (
                  <StickmanTrainingGroundPanel
                    userClub={userClub}
                    squad={userSquad}
                    activeNextMatchDrillId={activeNextMatchDrillId}
                    clubCredits={clubCredits}
                    onUpgradeWholeSquad={handleUpgradeWholeSquad}
                    onUpgradePositionLine={handleUpgradePositionLine}
                    onCompleteDrill={(drillSpec, _rewardCr, boostLabel) => {
                      setActiveNextMatchDrillId(drillSpec.id);
                      recordAchievementProgress('ACH_TRAINING_1', 1);
                      recordAchievementProgress('ACH_TRAINING_GURU', 1);
                      recordAchievementProgress('ACH_TRAINING_5', 1);
                      recordAchievementProgress('ACH_TRAINING_10', 1);
                      recordAchievementProgress('ACH_MAX_MORALE_XI', 1);
                      const unlockTraitSpec = getPlayStyleTraitSpec(
                        drillSpec.unlockPlayStyleId,
                      );
                      let masteryGranted = false;
                      setUserSquad((prev) =>
                        sanitizeSquad(prev, userClub).map((p, idx) => {
                          const evolveWonderkid =
                            Boolean(p.isYouthWonderkid) &&
                            p.rating < (p.potential || 92);
                          let nextPlayStyles = [...(p.playStyles || [])];
                          if (
                            !masteryGranted &&
                            idx < 11 &&
                            unlockTraitSpec &&
                            p.position === unlockTraitSpec.position &&
                            !nextPlayStyles.includes(unlockTraitSpec.id)
                          ) {
                            masteryGranted = true;
                            if (nextPlayStyles.length < 3) {
                              nextPlayStyles.push(unlockTraitSpec.id);
                            } else {
                              nextPlayStyles[2] = unlockTraitSpec.id;
                            }
                          }
                          const nextStam = clamp(
                            p.stamina +
                              (drillSpec.startingStaminaDelta > 0
                                ? drillSpec.startingStaminaDelta
                                : Math.max(-8, drillSpec.startingStaminaDelta)),
                            28,
                            100,
                          );
                          const healedDays =
                            drillSpec.healsInjuryDays ||
                            (drillSpec.id === 'DRILL_17_ICE_BATH' ? 1 : 0);
                          const remInjuryDays = Math.max(
                            0,
                            (p.injuryDaysRemaining || 0) - healedDays,
                          );
                          if (p.isCustomLegend) {
                            setCustomLegend((leg) => {
                              const posMap: Record<PositionRole, number> = {
                                FWD: leg.positionMasteryXp?.FWD ?? 25,
                                MID: leg.positionMasteryXp?.MID ?? 0,
                                DEF: leg.positionMasteryXp?.DEF ?? 0,
                                GK: leg.positionMasteryXp?.GK ?? 0,
                              };
                              posMap[leg.position] = Math.min(
                                100,
                                posMap[leg.position] + 8,
                              );
                              return {
                                ...leg,
                                positionMasteryXp: posMap,
                                currentStamina: nextStam,
                                injuryDaysRemaining: remInjuryDays,
                                injuryType:
                                  remInjuryDays <= 0 ? 'NONE' : leg.injuryType,
                              };
                            });
                          }
                          return {
                            ...p,
                            rating: evolveWonderkid
                              ? Math.min(p.potential || 96, p.rating + 1)
                              : p.rating,
                            stamina: nextStam,
                            injuryDaysRemaining: remInjuryDays,
                            injuryType:
                              remInjuryDays <= 0 ? 'NONE' : p.injuryType,
                            injuryLabel:
                              remInjuryDays <= 0 ? '' : p.injuryLabel,
                            morale: Math.min(5, p.morale + 1),
                            playStyles: nextPlayStyles,
                            playStyleTrait: nextPlayStyles[0],
                            secondaryPlayStyleTrait: nextPlayStyles[1],
                            tertiaryPlayStyleTrait: nextPlayStyles[2],
                            passing:
                              drillSpec.permanentStatKey === 'passing'
                                ? Math.min(99, p.passing + 1)
                                : p.passing,
                            shooting:
                              drillSpec.permanentStatKey === 'shooting'
                                ? Math.min(99, p.shooting + 1)
                                : p.shooting,
                            tackling:
                              drillSpec.permanentStatKey === 'tackling'
                                ? Math.min(99, p.tackling + 1)
                                : p.tackling,
                            pace:
                              drillSpec.permanentStatKey === 'pace'
                                ? Math.min(99, p.pace + 1)
                                : p.pace,
                          };
                        }),
                      );
                      setStatusMessage(
                        `Next-Match Training Drill #${drillSpec.number}/${TRAINING_DRILLS_12_CATALOG.length} Activated! ${boostLabel}`,
                      );
                    }}
                  />
                )}

                {/* ============================================================
                    TAB 8: STADIUM MUSIC BOX / JUKEBOX (10 GENERATED UNITY BGM SONGS)
                   ============================================================ */}
                {hubTab === 'MUSIC_LIBRARY' && (
                  <StadiumMusicLibraryModal
                    activeTrackId={activeMusicTrackId}
                    isJukeboxPlaying={isJukeboxSynthPlaying}
                    isMusicMuted={isMusicMuted}
                    bgmVolume={bgmVolume}
                    onChangeBgmVolume={handleChangeBgmVolume}
                    autoPlaylistCycle={autoPlaylistCycle}
                    trackElapsedSec={trackElapsedSec}
                    playedTrackIds={playedTrackIds}
                    homeClub={userClub}
                    awayClub={opponentClub}
                    homeSquad={userSquad}
                    stadiumEnhancerEnabled={stadiumEnhancerEnabled}
                    masteringPreset={masteringPreset}
                    celebrationPartition={jukeboxPartition}
                    onReshuffleCelebrationPools={handleReshuffleJukeboxPools}
                    onSelectTrack={(trk) => {
                      handleSelectBgmTrack(trk);
                      gameAudio.playConfirmSelect();
                      setStatusMessage(
                        `Now Playing BGM #${trk.number}: "${trk.title}" by ${trk.artist} (${trk.bpm} BPM • ${trk.energyRating})!`,
                      );
                    }}
                    onToggleJukeboxPlay={() => {
                      setIsJukeboxSynthPlaying((p) => !p);
                      gameAudio.playCrispClick();
                    }}
                    onToggleAutoCycle={() => {
                      setAutoPlaylistCycle((v) => !v);
                      gameAudio.playCrispClick();
                    }}
                    onToggleStadiumEnhancer={() => {
                      setStadiumEnhancerEnabled((v) => !v);
                    }}
                    onSelectMasteringPreset={(preset) => {
                      setMasteringPreset(preset);
                    }}
                    onSeekTrackSec={(sec) => {
                      setTrackElapsedSec(sec);
                      gameAudio.seekBGM(sec);
                    }}
                    onToggleMuteMusic={() => {
                      setIsMusicMuted((m) => !m);
                      gameAudio.playCrispClick();
                    }}
                    onClose={() => setHubTab('BENTO_HOME')}
                  />
                )}

                {/* ============================================================
                    MODE 10: SOCIAL & VIRAL STUDIO (55+ FOOTYFEED POSTS, 50 DRAMA SCENARIOS & 32 PRE-MATCH HEAT TALKS)
                   ============================================================ */}
                                        {hubTab === 'SOCIAL_FLEX' && (() => {
                          const sortedTbl = [...leagueTable].sort(
                            (a, b) => b.pts - a.pts || (b.gf - b.ga) - (a.gf - a.ga),
                          );
                          const uPos = sortedTbl.findIndex((r) => r.clubId === userClub.id);
                          const oPos = sortedTbl.findIndex((r) => r.clubId === opponentClub.id);
                          return (
                          <SocialMediaModePanel
                            userClub={userClub}
                            opponentClub={opponentClub}
                            starPlayerName={
                              userSquad[9]?.fullName ||
                              userSquad[0]?.fullName ||
                              'Lucas Vance'
                            }
                            legendFullName={`${customLegend.firstName} ${customLegend.lastName}`}
                            mascotName={
                              getClubMascotSpec(mascotState.activeMascotId).shortName
                            }
                            homeScore={homeScore}
                            awayScore={awayScore}
                            currentMatchday={gameState.level}
                            clubFollowers={clubFollowers}
                            clubCredits={clubCredits}
                            userStandingPos={uPos >= 0 ? uPos + 1 : 1}
                            opponentStandingPos={oPos >= 0 ? oPos + 1 : 4}
                            tournamentName={activeTournamentSpec.name}
                            repliedFeedPostIds={repliedFeedPostIds}
                            resolvedSocialScenarioIds={resolvedSocialScenarioIds}
                            activeHeatTalkBuff={activeMatchdayHeatBuff}
                            lastSocialBannerMsg={sharedFlexBanner}
                            onReplyToFeedPost={handleReplyToFeedPost}
                            onResolveSocialScenario={handleResolveSocialScenario}
                            onSelectHeatTalkResponse={handleSelectHeatTalkResponse}
                            onKickOffMatch={handleKickOffMatch}
                          />
                          );
                        })()}

                {/* ============================================================
                    TAB 11: 11. CLUB MASCOT SANCTUARY (16 MASCOTS, LV 1–10 & 3 EVOLUTIONS)
                   ============================================================ */}
                {hubTab === 'CLUB_MASCOT' && (
                  <ClubMascotSanctuaryPanel
                    userClub={userClub}
                    mascotState={mascotState}
                    clubCredits={clubCredits}
                    onSelectOrAdoptMascot={handleSelectOrAdoptMascot}
                    onFeedMascot={handleFeedMascot}
                    onPlayTrickDrill={handlePlayMascotTrickDrill}
                    onLevelUpMascot={handleLevelUpMascot}
                  />
                )}

                {/* ============================================================
                    TAB 12: 12. BECOME A LEGEND (CUSTOM STICKMAN CREATOR & CAREER RPG)
                   ============================================================ */}
                {hubTab === 'BECOME_A_LEGEND' && (
                  <BecomeALegendCareerPanel
                    legend={customLegend}
                    userClub={userClub}
                    language={langCode}
                    clubCredits={clubCredits}
                    ownedOutfitIds={ownedOutfitIds}
                    onBuyOrEquipLegendOutfit={handleBuyOrEquipLegendOutfit}
                    onSelectClubForLegend={handleSelectClubForLegend}
                    onUpdateLegend={handleUpdateCustomLegend}
                    onUpgradeLegendStat={handleUpgradeLegendStat}
                                                onResetLegendTo65={handleResetLegendTo65}
                            onHealLegendPhysio={handleHealLegendPhysio}
                            onGrantLegendRpgCredits={(deltaCr) =>
                              setClubCredits((c) => Math.max(0, c + deltaCr))
                            }
                            onKickOffMatch={handleKickOffMatch}
                  />
                )}

                {/* ============================================================
                    MODE 13: COMMERCIAL SPONSORS, 24 BOARDROOM DILEMMAS & 10 TIERED BRANDS
                   ============================================================ */}
                {hubTab === 'SPONSORS_PRESS' && (
                  <SponsorsAndStakeholdersPanel
                    userClub={userClub}
                    stakeholders={stakeholderRelations}
                    clubCredits={clubCredits}
                    currentMatchday={gameState.level}
                    resolvedBoardroomIds={resolvedBoardroomIds}
                    activeBoardroomGoalClause={activeBoardroomGoalClause}
                    onTriggerStakeholderAction={handleTriggerStakeholderAction}
                    onResolveBoardroomScenario={handleResolveBoardroomScenario}
                    onSignOrEquipSponsor={handleSignOrEquipSponsor}
                  />
                )}

                {/* ============================================================
                    MODE 14: WORLD ATLAS (214 NATIONS, LIVE RANKINGS, KITS & POETS)
                   ============================================================ */}
                {hubTab === 'WORLD_ATLAS' && (
                  <WorldAtlasModePanel
                    currentClub={userClub}
                    onSelectWorldNationClub={(club) => {
                      handleSelectClub(club);
                      recordAchievementProgress('ACH_WORLD_NATION_EXPLORER', 1);
                      setStatusMessage(
                        `Selected ${club.name} (${club.countryName} • ${club.countryCode}) — Poet: ${club.lore.poetLaureateName}!`,
                      );
                      setHubTab('BENTO_HOME');
                    }}
                  />
                )}

                {/* ============================================================
                    MODE 15: TROPHIES (24-CUP MUSEUM, 100 CLAIMABLE MILESTONES, 12 LEGACIES & HALL OF FAME)
                   ============================================================ */}
                {hubTab === 'TROPHY_VAULT' &&
                  (() => {
                    const distinctWonCount = WORLD_TOURNAMENTS_CATALOG.filter(
                      (c) =>
                        (wonTournamentCounts[c.id]?.count || 0) > 0 ||
                        trophiesWon.some((t) =>
                          t.toLowerCase().includes(c.name.toLowerCase()),
                        ),
                    ).length;
                    const highestStadTier = Math.max(
                      1,
                      ...ownedStadiumIds.map(
                        (sid) => getBuyableStadiumSpec(sid).tier,
                      ),
                    );
                    const legacyProgressMap: Record<string, number> = {
                      LEG_01_INVINCIBLES: Math.max(
                        maxUnbeatenStreak,
                        achievementProgress.ACH_UNBEATEN_5 || 0,
                      ),
                      LEG_02_CONTINENTAL_TREBLE: Math.max(
                        trophiesWon.length,
                        distinctWonCount,
                      ),
                      LEG_03_GIANT_KILLER_MIRACLE:
                        (achievementProgress.ACH_GIANT_KILLER_UPSET || 0) > 0 ||
                        (userClub.worldRank >= 80 && trophiesWon.length > 0)
                          ? 1
                          : 0,
                      LEG_04_GOLDEN_ACADEMY: homeSynergy.youthGraduatesInXi,
                      LEG_05_CATENACCIO_CURTAIN:
                        achievementProgress.ACH_CLEAN_SHEET_5 ||
                        achievementProgress.ACH_CLEAN_SHEET ||
                        0,
                      LEG_06_TOTAL_GOAL_MACHINE:
                        achievementProgress.ACH_GOALS_25 ||
                        achievementProgress.ACH_TEN_GOALS ||
                        0,
                      LEG_07_TACTICAL_CHAMELEON: tacticalFamiliesWon.length,
                      LEG_08_MYTHIC_MASCOT: mascotState.level,
                      LEG_09_PLAYGROUND_GOLDEN_BALL:
                        computeLegendOverall(customLegend),
                      LEG_10_WORLD_CATHEDRAL: highestStadTier,
                      LEG_11_GLOBAL_MEDIA_MEGASTAR: clubFollowers,
                      LEG_12_FIVE_CONTINENT_SLAM: distinctWonCount,
                    };

                    return (
                      <TrophyVaultModePanel
                        userClub={userClub}
                        wonTournamentCounts={wonTournamentCounts}
                        trophiesWon={trophiesWon}
                        unlockedAchievementIds={unlockedAchievementIds}
                        claimedAchievementIds={claimedAchievementIds}
                        achievementProgress={achievementProgress}
                        claimedLegacyIds={claimedLegacyIds}
                        legacyProgressValues={legacyProgressMap}
                        dynastyScore={gameState.score}
                        clubCredits={clubCredits}
                        coachArchetypeOverride={coachArchetypeOverride}
                        mascotSpec={getClubMascotSpec(
                          mascotState.activeMascotId,
                        )}
                        customLegend={customLegend}
                        onClaimAchievementReward={handleClaimAchievementReward}
                        onClaimLegacyReward={handleClaimLegacyReward}
                      />
                    );
                  })()}

                {/* ============================================================
                    MODE 16: CAREER PASSPORT (50 SAVE PROFILES, MULTILINGUAL NAME PAD & ALL 398 CLUBS/NATIONS)
                   ============================================================ */}
                {hubTab === 'PASSPORT' && (
                  <PassportModePanel
                    registry={profilesRegistry}
                    userClub={userClub}
                    language={langCode}
                    effectiveOvr={homeSynergy.effectiveMatchOvr}
                    clubCredits={clubCredits}
                    dynastyScore={gameState.score}
                    trophiesCount={
                      WORLD_TOURNAMENTS_CATALOG.filter(
                        (c) =>
                          (wonTournamentCounts[c.id]?.count || 0) > 0 ||
                          trophiesWon.some((t) =>
                            t.toLowerCase().includes(c.name.toLowerCase()),
                          ),
                      ).length
                    }
                    tournamentStageLabel={`${activeTournamentSpec.shortName} • ${liveStageBadge}`}
                    coachArchetypeOverride={coachArchetypeOverride}
                    mascotSpec={getClubMascotSpec(mascotState.activeMascotId)}
                    mascotLevel={mascotState.level}
                    stadiumTier={getBuyableStadiumSpec(equippedStadiumId).tier}
                    customLegend={customLegend}
                    legendOvr={computeLegendOverall(customLegend)}
                    statusBannerText={profileStatusBanner}
                    onSwitchToProfile={handleSwitchToProfile}
                    onSaveCurrentToSlot={handleSaveCurrentToSlot}
                    onStartFreshProfileInSlot={handleStartFreshProfileInSlot}
                    onRenameProfileSlot={handleRenameProfileSlot}
                    onDuplicateSlotToEmpty={handleDuplicateSlotToEmpty}
                    onDeleteProfileSlot={handleDeleteProfileSlot}
                    onSelectClubOrNation={(club) => {
                      handleSelectClub(club, club.tournamentId);
                      setProfileStatusBanner(
                        `🌍 Switched Profile #${String(activeProfileSlotId).padStart(2, '0')} to ${club.name} (${club.countryName} • ${club.baseOvr} OVR)!`,
                      );
                    }}
                  />
                )}

                {hubTab === 'SET_PIECE_LAB' && (
                  <div className="h-full flex-1 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-4 flex flex-col justify-between gap-3 overflow-y-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                      <div>
                        <h2 className="text-base sm:text-lg font-black text-white">
                          🎯 17. SET-PIECE LAB — SWIPE-TO-CURVE TRAINING
                        </h2>
                        <p className="text-xs text-slate-300">
                          Practice bending Free Kicks around the jumping 4-man wall or burying Penalties (+50 CR per goal scored!).
                        </p>
                      </div>
                      <span className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-lg">
                        💰 {clubCredits.toLocaleString()} CR
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-auto">
                      <button
                        type="button"
                        onClick={() => {
                          const taker = userSquad.find((s) => s.id === setPieceSpecialists.freeKickTakerId) || userSquad[9] || userSquad[0];
                          setActiveSetPiece({
                            type: 'FREE_KICK',
                            attackingTeam: 'HOME',
                            distanceMeters: 23,
                            takerName: taker?.shortName || userClub.code,
                            takerShirt: taker?.shirtNumber || 10,
                            takerShooting: taker?.shooting || 82,
                            takerPassing: taker?.passing || 80,
                            takerPrimaryColor: userClub.primaryColor,
                            takerSecondaryColor: userClub.secondaryColor,
                            gkPrimaryColor: '#f59e0b',
                            defPrimaryColor: opponentClub.primaryColor,
                            minute: 88,
                          });
                        }}
                        className="min-h-[110px] p-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border-2 border-emerald-500/50 hover:border-amber-400 text-left flex flex-col justify-center gap-1 transition-all">
                        <span className="text-base font-black text-emerald-300">🎯 Launch 23m Curve Free-Kick Drill</span>
                        <span className="text-xs text-slate-300">Swipe an arc on the pitch canvas to bend around the wall (-15% speed trade-off, -65% wall block).</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const taker = userSquad.find((s) => s.id === setPieceSpecialists.penaltyTakerId) || userSquad[9] || userSquad[0];
                          setActiveSetPiece({
                            type: 'PENALTY',
                            attackingTeam: 'HOME',
                            distanceMeters: 11,
                            takerName: taker?.shortName || userClub.code,
                            takerShirt: taker?.shirtNumber || 9,
                            takerShooting: taker?.shooting || 84,
                            takerPassing: taker?.passing || 78,
                            takerPrimaryColor: userClub.primaryColor,
                            takerSecondaryColor: userClub.secondaryColor,
                            gkPrimaryColor: '#f59e0b',
                            defPrimaryColor: opponentClub.primaryColor,
                            minute: 90,
                          });
                        }}
                        className="min-h-[110px] p-4 rounded-2xl bg-slate-950 hover:bg-slate-800 border-2 border-amber-400/50 hover:border-emerald-400 text-left flex flex-col justify-center gap-1 transition-all">
                        <span className="text-base font-black text-amber-300">⚠️ Launch Regulation Penalty Drill</span>
                        <span className="text-xs text-slate-300">Test goalkeeper deception with swipe curl vs. straight top-bins power drives!</span>
                      </button>
                    </div>
                  </div>
                )}

                {hubTab === 'AWARDS_GALA' && (
                  <div className="h-full flex-1 bg-slate-900 border-2 border-amber-400/55 rounded-2xl p-4 flex flex-col justify-between gap-3 overflow-y-auto">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                      <div>
                        <h2 className="text-base sm:text-lg font-black text-amber-300">
                          🌕 18. AWARDS &amp; BALLON D&apos;OR GALA NIGHT
                        </h2>
                        <p className="text-xs text-slate-300">
                          Track your Legend &amp; Head Coach trophy nominations across Ballon d&apos;Or, Golden Boot, Puskás &amp; Coach of the Year!
                        </p>
                      </div>
                      <span className="bg-slate-950 border border-amber-400/50 text-amber-300 font-black text-xs px-3 py-1 rounded-lg">
                        ⭐ {customLegend.firstName} {customLegend.lastName} ({computeLegendOverall(customLegend)} OVR)
                      </span>
                    </div>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {[
                        { icon: '🌕', title: 'Ballon d’Or Race', stat: `${computeLegendOverall(customLegend)} OVR • Lv.${customLegend.level}` },
                        { icon: '👟', title: 'Golden Boot', stat: `${customLegend.careerGoals} Career Goals` },
                        { icon: '👔', title: 'Coach of the Year', stat: `${trophiesWon.length} Cups Won • ${userClub.name}` },
                        { icon: '🎯', title: 'Puskás Contender', stat: `${customLegend.careerMotm} MOTM Awards` },
                      ].map((card) => (
                        <div key={card.title} className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col gap-1">
                          <span className="text-xl">{card.icon}</span>
                          <span className="text-xs font-black text-white">{card.title}</span>
                          <span className="text-xs font-bold text-emerald-300">{card.stat}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setClubFollowers((f) => f + 120000);
                          setClubCredits((c) => c + 350);
                          recordAchievementProgress('ACH_BALLON_DOR_SHORTLIST', 1);
                          gameAudio.playPowerupChime();
                          setStatusMessage('🥂 Walked the Ballon d’Or Red Carpet! +120K Followers & +350 CR Gala Appearance!');
                        }}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow">
                        🥂 Walk Gala Red Carpet (+120K Fans • +350 CR)
                      </button>
                      <button
                        type="button"
                        onClick={() => setHubTab('BECOME_A_LEGEND')}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow">
                        📖 Open Legend Solo Career RPG (30 Chapters)
                      </button>
                    </div>
                  </div>
                )}

                {hubTab === 'LOCKER_ROOM' && (() => {
                  const clique = evaluateDressingRoomCliques(userSquad);
                  return (
                    <div className="h-full flex-1 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-4 flex flex-col justify-between gap-3 overflow-y-auto">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                        <div>
                          <h2 className="text-base sm:text-lg font-black text-white">
                            🥊 19. LOCKER ROOM, TRAITS &amp; PLAYER BEEF
                          </h2>
                          <p className="text-xs text-slate-300">{clique.summary}</p>
                        </div>
                        <span className="bg-slate-950 border border-amber-400/50 text-amber-300 font-black text-xs px-3 py-1 rounded-lg">
                          {clique.badgeLabel}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {userSquad.slice(0, 6).map((p) => {
                          const tr = getPlayerPersonalityTraitSpec(p);
                          return (
                            <div key={p.id} className="bg-slate-950 border border-slate-800 rounded-xl p-2.5 flex flex-col gap-0.5 text-xs">
                              <span className="font-black text-white">#{p.shirtNumber} {p.shortName} ({p.position})</span>
                              <span className="font-bold text-amber-300">{tr.icon} {tr.label}</span>
                              <span className="text-[11px] text-slate-300">{tr.upsideText} • ⚖️ {tr.tradeoffText}</span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setUserSquad((prev) =>
                              sanitizeSquad(prev, userClubRef.current).map((p) =>
                                p.isStarter ? { ...p, stamina: Math.max(40, p.stamina - 3), morale: Math.min(5, p.morale + 1) } : p,
                              ),
                            );
                            gameAudio.playConfirmSelect();
                            setStatusMessage('🥊 Training Ground Duel! Rivalry turned into competitive fire (+1 Morale • -3% Stamina).');
                          }}
                          className="min-h-[40px] px-4 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs">
                          🥊 Settle Beef in Training (+1 Morale / -3% Fit)
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (clubCredits < 100) {
                              gameAudio.playErrorBuzz();
                              setStatusMessage('Need 100 CR for Squad Peace-Maker Dinner!');
                              return;
                            }
                            setClubCredits((c) => c - 100);
                            setUserSquad((prev) =>
                              sanitizeSquad(prev, userClubRef.current).map((p) => ({ ...p, morale: Math.min(5, p.morale + 1) })),
                            );
                            gameAudio.playPowerupChime();
                            setStatusMessage('🍕 Team Peace-Maker Dinner! +1 XI Morale!');
                          }}
                          className="min-h-[40px] px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs">
                          🍕 Team Dinner (-100 CR • +1 XI Morale)
                        </button>
                      </div>
                    </div>
                  );
                })()}

                {hubTab === 'LEGEND_RELATIONS' && (() => {
                  const relEval = evaluateLegendRelationships(customLegend, playMode === 'COMPETITIVE');
                  const rel = customLegend.relationships || { boss: 62, teammates: 62, fans: 58, lifestyle: 55 };
                  const clampR = (v: number) => Math.max(0, Math.min(100, v));
                  return (
                    <div className="h-full flex-1 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-4 flex flex-col justify-between gap-3 overflow-y-auto">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                        <div>
                          <h2 className="text-base sm:text-lg font-black text-white">
                            ⚖️ 20. LEGEND 4-WAY RELATIONSHIPS &amp; LIFE BALANCE
                          </h2>
                          <p className="text-xs text-slate-300">
                            {relEval.statusTag} {playMode === 'COMPETITIVE' ? '(Competitive Penalties Active)' : '(Casual Mode: Zero Penalties)'}
                          </p>
                        </div>
                        <span className="bg-slate-950 border border-emerald-500/45 text-emerald-300 font-black text-xs px-3 py-1 rounded-lg">
                          Merch Bonus: +{relEval.merchBonusCr} CR/MD
                        </span>
                      </div>
                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
                        {[
                          { label: '👔 Boss Trust', val: rel.boss, note: '<30% = Benched in Comp' },
                          { label: '🤝 Teammates', val: rel.teammates, note: '<30% = -6% Pass Syn' },
                          { label: '📣 Fans Clout', val: rel.fans, note: '65%+ = +100–200 CR Merch' },
                          { label: '🥂 Lifestyle', val: rel.lifestyle, note: 'Balance fame vs. fitness' },
                        ].map((it) => (
                          <div key={it.label} className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col gap-1">
                            <span className="text-xs font-black text-white">{it.label}: {it.val}%</span>
                            <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-400" style={{ width: `${it.val}%` }} />
                            </div>
                            <span className="text-[10px] text-slate-400">{it.note}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleUpdateCustomLegend({ currentStamina: Math.max(25, customLegend.currentStamina - 6), relationships: { ...rel, boss: clampR(rel.boss + 6), lifestyle: clampR(rel.lifestyle - 5) } })}
                          className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs">
                          🏋️ Extra Grind (+6 Boss / -5 Life)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateCustomLegend({ relationships: { ...rel, lifestyle: clampR(rel.lifestyle + 8), fans: clampR(rel.fans + 6), boss: clampR(rel.boss - 4) } })}
                          className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-black text-xs">
                          🥂 Luxury Night (+8 Life / +6 Fans / -4 Boss)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleUpdateCustomLegend({ relationships: { ...rel, teammates: clampR(rel.teammates + 7), boss: clampR(rel.boss + 3), lifestyle: clampR(rel.lifestyle - 3) } })}
                          className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs">
                          🍕 Squad Bond (+7 Team / +3 Boss)
                        </button>
                      </div>
                    </div>
                  );
                })()}
                  </div>
                )}
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              PENALTY SHOOTOUT INTERACTIVE HUD OVERLAY
             ================================================================ */}
          {gameState.status === 'PLAYING' &&
            screenMode === 'PENALTY_SHOOTOUT' && (
              <div className="absolute inset-x-0 top-2 z-10 pointer-events-none flex flex-col items-center px-4">
                <div className="bg-slate-900 border border-emerald-500/50 rounded-xl px-4 py-2.5 shadow-2xl flex flex-col items-center gap-1.5 max-w-lg w-full pointer-events-auto">
                  <div className="flex items-center gap-2 text-xs font-black text-amber-400">
                    <MatchBallIcon ballSpec={activeMatchBallSpec} size={18} />
                    <span>
                      {ui.shootoutTitle} — {ui.round} {penaltyUi.round} (
                      {penaltyUi.turn === 'PLAYER_KICK'
                        ? ui.yourShot
                        : ui.yourGkDive}
                      )
                    </span>
                  </div>

                  <div className="flex items-center justify-between w-full text-xs font-bold px-2">
                    <div className="flex items-center gap-1.5">
                      <ClubLogoIcon club={userClub} size={18} />
                      <span>
                        {userClub.code}: {penaltyUi.playerScore}
                      </span>
                      <div className="flex gap-1 ml-1">
                        {penaltyUi.playerHistory.map((res, i) => (
                          <span
                            key={i}
                            className={`w-2.5 h-2.5 rounded-full ${
                              res === 'GOAL' ? 'bg-emerald-400' : 'bg-red-500'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <div className="flex gap-1 mr-1">
                        {penaltyUi.aiHistory.map((res, i) => (
                          <span
                            key={i}
                            className={`w-2.5 h-2.5 rounded-full ${
                              res === 'GOAL' ? 'bg-emerald-400' : 'bg-red-500'
                            }`}
                          />
                        ))}
                      </div>
                      <span>
                        {opponentClub.code}: {penaltyUi.aiScore}
                      </span>
                      <ClubLogoIcon club={opponentClub} size={18} />
                    </div>
                  </div>

                  {/* Shot Power Oscillating Bar */}
                  <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-700">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-red-500 transition-all duration-75"
                      style={{width: `${penaltyRef.current.power}%`}}
                    />
                  </div>

                  <div className="text-xs text-emerald-300 font-bold text-center">
                    {penaltyUi.resultText}
                  </div>
                  {penaltyUi.turn === 'AI_KICK' &&
                    userSquad[0]?.playStyleTrait === 'PENALTY_PSYCHIC' && (
                      <div className="text-[10px] font-black bg-amber-500/20 border border-amber-500/40 text-amber-400 px-2.5 py-0.5 rounded whitespace-nowrap">
                        🧤 Penalty Psychic Hint: AI Shooter is leaning{' '}
                        {penaltyRef.current.round % 2 === 1
                          ? 'LEFT / CENTER'
                          : 'RIGHT / CENTER'}
                        !
                      </div>
                    )}

                  {/* Desktop/Touch Quick Aim & Kick Buttons */}
                  <div className="flex flex-wrap items-center justify-center gap-2 mt-1">
                    <button
                      type="button"
                      onPointerDown={() => {
                        penaltyRef.current.aimX = -0.82;
                        gameAudio.playCrispClick();
                      }}
                      className="min-w-[48px] min-h-[48px] px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold touch-none pointer-events-auto">
                      {ui.aimLeft}
                    </button>
                    <button
                      type="button"
                      onPointerDown={() => {
                        penaltyRef.current.aimX = 0;
                        gameAudio.playCrispClick();
                      }}
                      className="min-w-[48px] min-h-[48px] px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold touch-none pointer-events-auto">
                      {ui.center}
                    </button>
                    <button
                      type="button"
                      onPointerDown={() => {
                        penaltyRef.current.aimX = 0.82;
                        gameAudio.playCrispClick();
                      }}
                      className="min-w-[48px] min-h-[48px] px-3 py-1 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-bold touch-none pointer-events-auto">
                      {ui.aimRight}
                    </button>
                    <button
                      type="button"
                      onPointerDown={handlePenaltyActionLock}
                      className="min-w-[48px] min-h-[48px] px-4 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black touch-none pointer-events-auto">
                      {penaltyUi.phase === 'AIMING'
                        ? ui.lockAim
                        : ui.executeKickDive}
                    </button>
                  </div>
                </div>
              </div>
            )}

          {/* ================================================================
              ZERO-SCROLL 16:9 WIDESCREEN POST-MATCH REPORT (3 SWITCHABLE SLIDES!)
             ================================================================ */}
          {gameState.status === 'PLAYING' && screenMode === 'POST_MATCH' && (
            <div className="absolute inset-0 z-20 bg-slate-950 overflow-y-auto touch-auto">
              <div className="min-h-full flex flex-col items-center px-8 py-2 sm:p-2">
              <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:h-[95dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col justify-between gap-2.5 md:overflow-hidden">
                {/* Top Header + 3-Slide Switcher (`◀ Prev` | [1] [2] [3] | `Next ▶`) */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 shrink-0">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <TournamentCupEmblem
                      tournamentId={tournamentRun.tournamentId}
                      size={36}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400 whitespace-normal break-words leading-snug">
                        {ui.fullTimeReport} • {tournamentRun.bannerHeadline}
                      </div>
                      <h2 className="text-sm sm:text-lg font-black text-amber-400 whitespace-normal break-words leading-snug">
                        {homeScore > awayScore
                          ? activeLang.ui.victoryTitle
                          : homeScore === awayScore
                            ? activeLang.ui.drawTitle
                            : activeLang.ui.defeatTitle}{' '}
                        ({userClub.code} {homeScore} - {awayScore} {opponentClub.code})
                      </h2>
                    </div>
                  </div>

                  {/* 3 Clean Switchable Report Slides */}
                  <div className="flex flex-wrap items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setPostMatchSlide(
                          (s) => ((s + 2) % 3) as 0 | 1 | 2,
                        );
                        gameAudio.playCrispClick();
                      }}
                      className="min-h-[38px] px-2.5 py-1 bg-slate-950 hover:bg-emerald-600 text-white border border-slate-700 rounded-lg font-black text-xs">
                      ◀ {ui.prev}
                    </button>
                    {(
                      [
                        {idx: 0 as const, label: `📊 ${ui.slide1Stats}`},
                        {idx: 1 as const, label: `💰 ${ui.slide2Credits}`},
                        {idx: 2 as const, label: `⭐ ${ui.slide3Motm}`},
                      ]
                    ).map((sl) => (
                      <button
                        key={sl.idx}
                        type="button"
                        onClick={() => {
                          setPostMatchSlide(sl.idx);
                          gameAudio.playCrispClick();
                        }}
                        className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border transition-colors ${
                          postMatchSlide === sl.idx
                            ? 'bg-emerald-500 border-white text-slate-950 shadow'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}>
                        {sl.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setPostMatchSlide(
                          (s) => ((s + 1) % 3) as 0 | 1 | 2,
                        );
                        gameAudio.playCrispClick();
                      }}
                      className="min-h-[38px] px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-lg font-black text-xs shadow">
                      {ui.next} ▶
                    </button>
                  </div>
                </div>

                {/* CENTER STAGE: 1 OF 3 ZERO-SCROLL WIDESCREEN SLIDES */}
                <div className="flex-1 min-h-0 flex flex-col justify-center gap-2.5 overflow-hidden">
                  {postMatchSlide === 0 &&
                    (() => {
                      const stats: MatchTelemetryStats = lastMatchStats || {
                        homePossessionPct: homePossession,
                        awayPossessionPct: 100 - homePossession,
                        homeXg,
                        awayXg,
                        homeShots: Math.max(homeScore, homeShots),
                        awayShots: Math.max(awayScore, awayShots),
                        homeShotsOnTarget: Math.max(
                          homeScore,
                          Math.round(homeShots * 0.55),
                        ),
                        awayShotsOnTarget: Math.max(
                          awayScore,
                          Math.round(awayShots * 0.5),
                        ),
                        homeBigChances: Math.max(homeScore, 2),
                        awayBigChances: Math.max(awayScore, 1),
                        homePassesCompleted: 142,
                        homePassesAttempted: 162,
                        homePassAccuracyPct: 88,
                        awayPassesCompleted: 114,
                        awayPassesAttempted: 139,
                        awayPassAccuracyPct: 82,
                        homeTacklesInterceptions: 16,
                        awayTacklesInterceptions: 13,
                        homeGkSaves: Math.max(0, awayShots - awayScore - 2),
                        awayGkSaves: Math.max(0, homeShots - homeScore - 2),
                        homeCornersSetPieces: 5,
                        awayCornersSetPieces: 3,
                        homeFoulsOffsides: 4,
                        awayFoulsOffsides: 6,
                        homeDistanceKm: 113.6,
                        awayDistanceKm: 110.4,
                        homeAvgStaminaPct: 76,
                        awayAvgStaminaPct: 73,
                        goalTimeline: [],
                      };

                      const homeTimelineStr = stats.goalTimeline
                        .filter((ev) => ev.team === 'HOME')
                        .map(
                          (ev) =>
                            `⚽ ${ev.minute}' ${ev.scorerName}${ev.assistName ? ` (${ev.assistName})` : ''}`,
                        )
                        .join(' • ');
                      const awayTimelineStr = stats.goalTimeline
                        .filter((ev) => ev.team === 'AWAY')
                        .map((ev) => `⚽ ${ev.minute}' ${ev.scorerName}`)
                        .join(' • ');

                      const statRows: Array<{
                        label: string;
                        homeText: string;
                        awayText: string;
                        homeVal: number;
                        awayVal: number;
                      }> = [
                        {
                          label: ui.stat1Possession,
                          homeText: `${stats.homePossessionPct}%`,
                          awayText: `${stats.awayPossessionPct}%`,
                          homeVal: stats.homePossessionPct,
                          awayVal: stats.awayPossessionPct,
                        },
                        {
                          label: ui.stat2Xg,
                          homeText: stats.homeXg.toFixed(2),
                          awayText: stats.awayXg.toFixed(2),
                          homeVal: stats.homeXg + 0.05,
                          awayVal: stats.awayXg + 0.05,
                        },
                        {
                          label: ui.stat3Shots,
                          homeText: String(stats.homeShots),
                          awayText: String(stats.awayShots),
                          homeVal: stats.homeShots + 0.5,
                          awayVal: stats.awayShots + 0.5,
                        },
                        {
                          label: ui.stat4OnTarget,
                          homeText: String(stats.homeShotsOnTarget),
                          awayText: String(stats.awayShotsOnTarget),
                          homeVal: stats.homeShotsOnTarget + 0.5,
                          awayVal: stats.awayShotsOnTarget + 0.5,
                        },
                        {
                          label: ui.stat5BigChances,
                          homeText: String(stats.homeBigChances),
                          awayText: String(stats.awayBigChances),
                          homeVal: stats.homeBigChances + 0.5,
                          awayVal: stats.awayBigChances + 0.5,
                        },
                        {
                          label: ui.stat6PassesAcc,
                          homeText: `${stats.homePassesCompleted} (${stats.homePassAccuracyPct}%)`,
                          awayText: `${stats.awayPassesCompleted} (${stats.awayPassAccuracyPct}%)`,
                          homeVal: stats.homePassesCompleted,
                          awayVal: stats.awayPassesCompleted,
                        },
                        {
                          label: ui.stat7Tackles,
                          homeText: String(stats.homeTacklesInterceptions),
                          awayText: String(stats.awayTacklesInterceptions),
                          homeVal: stats.homeTacklesInterceptions + 0.5,
                          awayVal: stats.awayTacklesInterceptions + 0.5,
                        },
                        {
                          label: ui.stat8Saves,
                          homeText: String(stats.homeGkSaves),
                          awayText: String(stats.awayGkSaves),
                          homeVal: stats.homeGkSaves + 0.5,
                          awayVal: stats.awayGkSaves + 0.5,
                        },
                        {
                          label: ui.stat9Corners,
                          homeText: String(stats.homeCornersSetPieces),
                          awayText: String(stats.awayCornersSetPieces),
                          homeVal: stats.homeCornersSetPieces + 0.5,
                          awayVal: stats.awayCornersSetPieces + 0.5,
                        },
                        {
                          label: ui.stat10Fouls,
                          homeText: String(stats.homeFoulsOffsides),
                          awayText: String(stats.awayFoulsOffsides),
                          homeVal: stats.homeFoulsOffsides + 0.5,
                          awayVal: stats.awayFoulsOffsides + 0.5,
                        },
                        {
                          label: ui.stat11Distance,
                          homeText: `${stats.homeDistanceKm.toFixed(1)} km`,
                          awayText: `${stats.awayDistanceKm.toFixed(1)} km`,
                          homeVal: stats.homeDistanceKm,
                          awayVal: stats.awayDistanceKm,
                        },
                        {
                          label: ui.stat12Stamina,
                          homeText: `${stats.homeAvgStaminaPct}%`,
                          awayText: `${stats.awayAvgStaminaPct}%`,
                          homeVal: stats.homeAvgStaminaPct,
                          awayVal: stats.awayAvgStaminaPct,
                        },
                      ];

                      return (
                        <div className="flex flex-col gap-2 my-auto">
                          {/* Row 1: Scoreboard & Goalscorers Minute Timeline */}
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-stretch">
                            <div className="md:col-span-4 rounded-xl border border-emerald-500/45 p-2 flex flex-col justify-between gap-1 bg-slate-950">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 min-w-0">
                                  <ClubLogoIcon club={userClub} size={32} />
                                  <CountryFlag
                                    country={userClub.countryCode}
                                    size={17}
                                  />
                                  <div className="min-w-0">
                                    <div className="text-xs font-black text-white truncate">
                                      {userClub.name}
                                    </div>
                                    <div className="text-[10px] font-bold text-emerald-400 truncate">
                                      {formation} • {activePhilosophyObj.shortName}
                                    </div>
                                  </div>
                                </div>
                                <StickmanCoachIcon
                                  club={userClub}
                                  size={34}
                                  frameless
                                  archetypeOverride={coachArchetypeOverride}
                                />
                              </div>
                              <div
                                title={homeTimelineStr}
                                className="text-[10px] font-black text-emerald-300 bg-slate-900 border border-slate-800 rounded px-2 py-0.5 whitespace-normal break-words leading-snug">
                                {homeTimelineStr ||
                                  (homeScore > 0
                                    ? `⚽ ${homeScore} Goal(s) Scored`
                                    : 'No Goals Scored')}
                              </div>
                            </div>

                            <div className="md:col-span-4 flex flex-col items-center justify-center bg-slate-950 border-2 border-amber-400/70 rounded-xl py-1.5 px-3 gap-1">
                              <div className="text-2xl sm:text-3xl font-black text-amber-400 leading-none">
                                {homeScore} - {awayScore}
                              </div>
                              <div className="flex flex-wrap items-center justify-center gap-1.5">
                                {lastScoreBreakdown && (
                                  <span className="text-[10px] font-black bg-emerald-500 text-slate-950 px-2 py-0.5 rounded">
                                    +{lastScoreBreakdown.totalEarnedPts.toLocaleString()} PTS (
                                    {lastScoreBreakdown.totalMultiplier.toFixed(2)}x)
                                  </span>
                                )}
                                {lastGoalReplayData && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      gameAudio.playCrispClick();
                                      setIsGoalReplayModalOpen(true);
                                      isGoalReplayModalOpenRef.current = true;
                                    }}
                                    className="px-2 py-0.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[10px] rounded shadow">
                                    ⏪ 5s Goal Replay ({lastGoalReplayData.shotSpeedKmh} km/h)
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="md:col-span-4 rounded-xl border border-amber-500/45 p-2 flex flex-col justify-between gap-1 bg-slate-950">
                              <div className="flex items-center justify-between gap-2">
                                <StickmanCoachIcon
                                  club={opponentClub}
                                  size={34}
                                  frameless
                                />
                                <div className="flex items-center gap-2 min-w-0 text-right">
                                  <div className="min-w-0">
                                    <div className="text-xs font-black text-white truncate">
                                      {opponentClub.name}
                                    </div>
                                    <div className="text-[10px] font-bold text-amber-300 truncate">
                                      {opponentClub.preferredFormation} • Coach{' '}
                                      {opponentClub.coach.name}
                                    </div>
                                  </div>
                                  <CountryFlag
                                    country={opponentClub.countryCode}
                                    size={17}
                                  />
                                  <ClubLogoIcon club={opponentClub} size={32} />
                                </div>
                              </div>
                              <div
                                title={awayTimelineStr}
                                className="text-[10px] font-black text-amber-300 bg-slate-900 border border-slate-800 rounded px-2 py-0.5 whitespace-normal break-words leading-snug text-right">
                                {awayTimelineStr ||
                                  (awayScore > 0
                                    ? `⚽ ${awayScore} Goal(s) Scored`
                                    : 'Clean Sheet Kept!')}
                              </div>
                            </div>
                          </div>

                          {/* Row 2: 12-Metric Head-to-Head TV-Broadcast Match Statistics Dual Comparison Grid */}
                          <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-1.5">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-1 text-xs">
                              <span className="font-black text-emerald-400 flex items-center gap-1.5">
                                <CountryFlag
                                  country={userClub.countryCode}
                                  size={14}
                                />
                                <span>{userClub.code} ({ui.homeTag})</span>
                              </span>
                              <span className="text-[11px] font-black text-amber-400 uppercase tracking-wider">
                                📊 {ui.matchStatsHeader}
                              </span>
                              <span className="font-black text-amber-300 flex items-center gap-1.5">
                                <span>({ui.awayTag}) {opponentClub.code}</span>
                                <CountryFlag
                                  country={opponentClub.countryCode}
                                  size={14}
                                />
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1.5">
                              {statRows.map((row) => {
                                const sum = Math.max(
                                  0.01,
                                  row.homeVal + row.awayVal,
                                );
                                const homePct = Math.max(
                                  8,
                                  Math.min(
                                    92,
                                    Math.round((row.homeVal / sum) * 100),
                                  ),
                                );
                                const awayPct = 100 - homePct;
                                return (
                                  <div
                                    key={row.label}
                                    className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 flex flex-col gap-0.5">
                                    <div className="flex items-center justify-between text-[11px] leading-tight">
                                      <span className="font-black text-emerald-300">
                                        {row.homeText}
                                      </span>
                                      <span className="font-bold text-slate-300 text-[10px] uppercase">
                                        {row.label}
                                      </span>
                                      <span className="font-black text-amber-300">
                                        {row.awayText}
                                      </span>
                                    </div>
                                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden flex">
                                      <div
                                        className="h-full bg-emerald-500 transition-all"
                                        style={{width: `${homePct}%`}}
                                      />
                                      <div
                                        className="h-full bg-amber-400 transition-all"
                                        style={{width: `${awayPct}%`}}
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                  {postMatchSlide === 1 && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 my-auto">
                      {/* Left 6 Cols: Itemized Prize Credits Ledger */}
                      <div className="md:col-span-6 bg-slate-950 border border-emerald-500/50 rounded-xl p-3 flex flex-col justify-between gap-2 text-xs">
                        <div className="text-xs font-black text-amber-400 uppercase border-b border-slate-800 pb-1">
                          💰 {ui.prizeBreakdownHeader}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 font-bold">
                            ⚽ {ui.matchResultPayout}:
                          </span>
                          <span className="font-black text-emerald-400">
                            +
                            {homeScore > awayScore
                              ? ECONOMY_PRIZE_RULES.matchWin
                              : homeScore === awayScore
                                ? ECONOMY_PRIZE_RULES.matchDraw
                                : ECONOMY_PRIZE_RULES.matchLoss}{' '}
                            CR
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 font-bold">
                            🏟️ {ui.stadiumMascotGate} (Lv.{clubFacilities.stadiumLevel}):
                          </span>
                          <span className="font-black text-amber-300">
                            +
                            {lastMatchBonusSummary?.homeGateBonus ||
                              clubFacilities.stadiumLevel * 50}{' '}
                            CR
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 font-bold">
                            💼 {ui.sponsorsAdsGear}:
                          </span>
                          <span className="font-black text-sky-300">
                            +{lastMatchBonusSummary?.commercialSponsorPayout || 0} CR
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 font-bold">
                            ⚡ {ui.sponsorClauses}
                            {lastMatchBonusSummary?.sponsorClauseSummary
                              ? ` (${lastMatchBonusSummary.sponsorClauseSummary})`
                              : ''}
                            :
                          </span>
                          <span className="font-black text-emerald-400">
                            +{lastMatchBonusSummary?.sponsorClausePayout || 0} CR
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 font-bold">
                            🏆 {ui.museumTourRev}:
                          </span>
                          <span className="font-black text-amber-300">
                            +{lastMatchBonusSummary?.museumTourBonus || 0} CR
                          </span>
                        </div>
                        {(lastMatchBonusSummary?.giantKillerBonus || 0) > 0 && (
                          <div className="flex items-center justify-between bg-rose-950 border border-amber-400/60 rounded-lg px-2 py-1">
                            <span className="text-amber-300 font-black">
                              🗡️ {ui.giantKillerBonus}:
                            </span>
                            <span className="font-black text-white">
                              +{lastMatchBonusSummary?.giantKillerBonus} CR!
                            </span>
                          </div>
                        )}
                        <div className="flex items-center justify-between border-t border-slate-800 pt-1.5 text-sm">
                          <span className="font-black text-white">
                            {ui.updatedTreasury}:
                          </span>
                          <span className="font-black text-amber-400">
                            💰 {clubCredits.toLocaleString()} CR
                          </span>
                        </div>
                      </div>

                      {/* Right 6 Cols: 3 Stakeholder Meters + FootyX Banter */}
                      <div className="md:col-span-6 bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-2 text-xs">
                        <div className="text-xs font-black text-sky-400 uppercase border-b border-slate-800 pb-1">
                          🏛️ {ui.stakeholderHeader}
                        </div>
                        {[
                          {
                            label: '📰 Press & Global Media',
                            val: stakeholderRelations.pressApproval,
                            col: 'bg-sky-400',
                          },
                          {
                            label: '💼 Club Investors Syndicate',
                            val: stakeholderRelations.investorApproval,
                            col: 'bg-amber-400',
                          },
                          {
                            label: '🏟️ Club & Nation Holders Trust',
                            val: stakeholderRelations.holdersApproval,
                            col: 'bg-emerald-400',
                          },
                        ].map((m) => (
                          <div key={m.label} className="flex flex-col gap-0.5">
                            <div className="flex justify-between font-bold">
                              <span className="text-slate-200">{m.label}</span>
                              <span className="text-emerald-300">{m.val}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                              <div
                                className={`h-full ${m.col}`}
                                style={{width: `${m.val}%`}}
                              />
                            </div>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => setShowSponsorsModal(true)}
                          className="min-h-[40px] w-full bg-slate-900 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40 rounded-xl font-black text-xs transition-colors">
                          💼 {ui.openBoardroomBtn}
                        </button>
                      </div>
                    </div>
                  )}

                  {postMatchSlide === 2 &&
                    (() => {
                      const motmPlayer =
                        [...userSquad.slice(0, 11)].sort(
                          (a, b) =>
                            (b.goals || 0) * 3 +
                            (b.assists || 0) * 2 +
                            b.rating -
                            ((a.goals || 0) * 3 +
                              (a.assists || 0) * 2 +
                              a.rating),
                        )[0] || userSquad[9] || userSquad[0];
                      const tiredCount = userSquad
                        .slice(0, 11)
                        .filter((p) => p.stamina < 65).length;
                      const injuredList = userSquad.filter(
                        (p) => (p.injuryDaysRemaining || 0) > 0,
                      );

                      return (
                        <div className="flex flex-col gap-2 my-auto">
                        <div className="[&>div>div:last-child]:h-24 sm:[&>div>div:last-child]:h-28">
                          <PostMatchStickmanScene
                            outcome={
                              homeScore > awayScore
                                ? 'WIN'
                                : homeScore === awayScore
                                  ? 'DRAW'
                                  : 'LOSS'
                            }
                            homeClub={userClub}
                            awayClub={opponentClub}
                            homeScore={homeScore}
                            awayScore={awayScore}
                            celebrationId={activeCelebrationId}
                            scorerName={
                              motmPlayer.fullName || 'Lucas Vance'
                            }
                            tournamentId={tournamentRun.tournamentId}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                          <div className="md:col-span-5">
                            <PlayerPositionStickmanCanvas
                              player={motmPlayer}
                              slotIndex={9}
                              formation={formation}
                              club={userClub}
                              kit={resolvedKits.homeKit}
                              compact
                            />
                          </div>

                          <div className="md:col-span-7 bg-slate-950 border border-amber-500/50 rounded-xl p-3.5 flex flex-col justify-between gap-2.5 text-xs">
                            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                              <div>
                                <div className="text-[10px] font-black text-amber-400 uppercase">
                                  ⭐ {ui.motmBadge}
                                </div>
                                <div className="text-base font-black text-white">
                                  #{motmPlayer.shirtNumber} {motmPlayer.fullName}{' '}
                                  ({motmPlayer.position} • {motmPlayer.rating} OVR)
                                </div>
                              </div>
                              <span className="bg-amber-400 text-slate-950 font-black px-2.5 py-1 rounded-lg">
                                ⚽ {motmPlayer.goals || 0}G • 🎯{' '}
                                {motmPlayer.assists || 0}A
                              </span>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                                <div className="text-[10px] font-black text-emerald-400 uppercase">
                                  🔋 {ui.squadFitnessKnocks}
                                </div>
                                <div className="text-slate-200 font-bold mt-0.5">
                                  {tiredCount} / 11 • {injuredList.length} ✚
                                </div>
                              </div>
                              <div className="bg-slate-900 border border-slate-800 rounded-xl p-2.5">
                                <div className="text-[10px] font-black text-amber-400 uppercase">
                                  ⭐ {ui.legendCareerXp}
                                </div>
                                <div className="text-slate-200 font-bold mt-0.5">
                                  Lv.{customLegend.level}/50 ({customLegend.skillPoints}{' '}
                                  SP) • {gameState.score} PTS
                                </div>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={handleRestSquadStamina}
                              className="min-h-[42px] w-full bg-slate-900 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/50 rounded-xl font-black text-xs transition-colors">
                              ⚡ {ui.instantRecoveryBtn}
                            </button>
                          </div>
                        </div>
                        </div>
                      );
                    })()}
                </div>

                {/* PERMANENT BOTTOM FOOTER: [🏠 Main Menu] | [🏆 Trophies] | [▶ CONTINUE / NEXT MATCHDAY] */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-1.5 border-t border-slate-800 shrink-0">
                  <button
                    type="button"
                    onClick={handleContinueAfterMatch}
                    className="min-h-[48px] bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-black text-xs py-2 px-3 rounded-xl transition-colors flex items-center justify-center gap-1.5">
                    <span>🏠 {ui.mainMenu}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.playCrispClick();
                      void handleWatchRewardedAd();
                    }}
                    className="min-h-[48px] bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs py-2 px-3 rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow">
                    <span>📺 Watch Ad (+300 CR)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.playCrispClick();
                      handleContinueAfterMatch();
                      setHubTab('TROPHY_VAULT');
                    }}
                    className="min-h-[48px] bg-slate-950 hover:bg-slate-800 border border-emerald-500/45 text-amber-300 font-black text-xs py-2 px-3 rounded-xl transition-colors flex items-center justify-center gap-1.5">
                    <TournamentCupBadge
                      tournamentId={tournamentRun.tournamentId}
                      size={20}
                    />
                    <span>{ui.trophiesVaultBtn}</span>
                  </button>

                  <button
                    type="button"
                    autoFocus
                    onClick={handleContinueAfterMatch}
                    className="sm:col-span-2 min-h-[48px] bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm py-2 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg">
                    <Play size={17} />
                    <span>
                      {tournamentRun.userStatus === 'CHAMPION' ||
                      (tournamentRun.structureType === 'PURE_LEAGUE' &&
                        tournamentRun.phase === 'TOURNAMENT_COMPLETE')
                        ? `🏆 ${ui.claimChampionshipGlory}`
                        : tournamentRun.userStatus === 'ELIMINATED'
                          ? `📊 ${ui.viewTournamentSummary}`
                          : tournamentRun.justQualifiedKnockout
                            ? `🎉 ${ui.advanceToStage} ${liveStageBadge.toUpperCase()}`
                            : activeLang.ui.continueBtn}
                    </span>
                  </button>
                </div>
              </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          SLEEK 2-ROW BROADCAST LIVE MATCH DOCK (ZERO WRAPPED BARS!)
          Row 1 (`h-9`): Ultra-Slim Leo & Max Live Commentary Subtitle Strip + `🔊 TTS`
          Row 2 (`h-11`): Single Non-Wrapping Match Control Bar + `⚙️ Match Options Popover`
         ==================================================================== */}
      {isActivelyInMatchPlay && (
        <footer
          className={`w-full bg-slate-900 border-t border-slate-800 ${
            isMobile ? 'px-8 py-1.5 touch-auto' : 'px-2.5 py-1'
          } flex flex-col gap-1 z-20 shrink-0 relative`}>
          {/* Floating Match Options Popover (Houses Live Volume Sliders, Auto-Sub, AI Coach, Hero Moments, Style, Match Ball, Coach Cards & Reaction cleanly!) */}
          {showMatchOptionsPopover && screenMode === 'LIVE_MATCH' && (
            <div className="absolute right-3 bottom-[88px] z-50 w-72 sm:w-80 bg-slate-950 border-2 border-emerald-400 rounded-2xl p-3 shadow-2xl flex flex-col gap-2 text-xs">
              <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                <span className="font-black text-amber-400 uppercase">
                  ⚙️ {ui.liveMatchOptions}
                </span>
                <button
                  type="button"
                  onClick={() => setShowMatchOptionsPopover(false)}
                  className="px-2 py-0.5 bg-rose-600 text-white rounded font-black text-[10px]">
                  ✕
                </button>
              </div>

              {/* Compact Real-Time BGM & SFX Sliders + 15% External Music Preset */}
              <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-black text-emerald-300 text-[11px]">
                    🎵 BGM: {isMusicMuted ? 0 : Math.round(bgmVolume * 100)}%
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        handleChangeBgmVolume(0.15);
                        gameAudio.playCrispClick();
                      }}
                      title="15% External Music Mode — Play your own external music alongside live stadium SFX!"
                      className="px-1.5 py-0.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded font-black text-[10px]">
                      🔉 15%
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleChangeBgmVolume(0.55);
                        gameAudio.playCrispClick();
                      }}
                      className="px-1.5 py-0.5 bg-slate-950 hover:bg-emerald-500 text-slate-200 hover:text-slate-950 border border-slate-700 rounded font-black text-[10px]">
                      55%
                    </button>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isMusicMuted ? 0 : Math.round(bgmVolume * 100)}
                  onPointerDown={(e) => {
                    try {
                      e.currentTarget.setPointerCapture(e.pointerId);
                    } catch {
                      // Ignore
                    }
                  }}
                  onChange={(e) =>
                    handleChangeBgmVolume(Number(e.target.value) / 100)
                  }
                  aria-label="Live Match Background Music Volume"
                  className="w-full h-2 accent-emerald-400 cursor-pointer touch-none select-none"
                />

                <div className="flex items-center justify-between gap-1.5 pt-0.5">
                  <span className="font-black text-amber-300 text-[11px]">
                    ⚽ SFX: {isSfxMuted ? 0 : Math.round(sfxVolume * 100)}%
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    🎙️ Voice: {commentarySnap.ttsEnabled ? Math.round(voiceVolume * 100) : 0}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={isSfxMuted ? 0 : Math.round(sfxVolume * 100)}
                  onPointerDown={(e) => {
                    try {
                      e.currentTarget.setPointerCapture(e.pointerId);
                    } catch {
                      // Ignore
                    }
                  }}
                  onChange={(e) =>
                    handleChangeSfxVolume(Number(e.target.value) / 100)
                  }
                  aria-label="Live Match SFX Volume"
                  className="w-full h-2 accent-amber-400 cursor-pointer touch-none select-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAutoSubEnabled((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  className={`min-h-[34px] px-2 py-1 rounded-lg font-black text-[11px] border ${
                    autoSubEnabled
                      ? 'bg-emerald-500 border-white text-slate-950'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}>
                  🔄 {ui.autoSub}: {autoSubEnabled ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAutoManageEnabled((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  className={`min-h-[34px] px-2 py-1 rounded-lg font-black text-[11px] border ${
                    autoManageEnabled
                      ? 'bg-emerald-500 border-white text-slate-950'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}>
                  🧠 {ui.aiCoach}: {autoManageEnabled ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setHeroMomentsEnabled((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  className={`min-h-[34px] px-2 py-1 rounded-lg font-black text-[11px] border ${
                    heroMomentsEnabled
                      ? 'bg-emerald-500 border-white text-slate-950'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}>
                  ⚡ {ui.heroMoments}: {heroMomentsEnabled ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowVsCoachPanels((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  className={`min-h-[34px] px-2 py-1 rounded-lg font-black text-[11px] border ${
                    showVsCoachPanels
                      ? 'bg-emerald-500 border-white text-slate-950'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                  }`}>
                  👔 {ui.coachCards}: {showVsCoachPanels ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const idx = TACTICAL_PHILOSOPHIES.findIndex(
                      (p) => p.id === tacticalPhilosophy,
                    );
                    const nextPhil =
                      TACTICAL_PHILOSOPHIES[
                        (idx + 1) % TACTICAL_PHILOSOPHIES.length
                      ];
                    handleSelectPhilosophy(nextPhil.id);
                  }}
                  className="min-h-[34px] px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 font-black text-[11px] truncate">
                  🧭 {activePhilosophyObj.shortName}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const curIdx = MATCH_BALL_CATALOG.findIndex(
                      (b) => b.id === activeMatchBallSpec.id,
                    );
                    const nextBall =
                      MATCH_BALL_CATALOG[
                        (curIdx + 1) % MATCH_BALL_CATALOG.length
                      ];
                    setSelectedBallMode(nextBall.id);
                    gameAudio.playCrispClick();
                  }}
                  className="min-h-[34px] px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-amber-500/40 text-amber-300 font-black text-[11px] truncate">
                  ⚽ {activeMatchBallSpec.shortName}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const memes: Array<{
                      state: CoachAnimState;
                      bubble: string;
                    }> = [
                      {state: 'GALAXY_BRAIN', bubble: 'HALF-SPACE CHESS!'},
                      {state: 'VAR_SIGNAL', bubble: 'CHECK VAR SCREEN!'},
                      {state: 'BOTTLE_KICK', bubble: 'TOUCHLINE FIRE!'},
                    ];
                    const pick =
                      memes[Math.floor(Math.random() * memes.length)];
                    coachesRef.current.home.animState = pick.state;
                    coachesRef.current.home.stateTimer = 3.8;
                    coachesRef.current.home.shoutBubble = pick.bubble;
                    setHomeCoachUiState({
                      animState: pick.state,
                      bubble: pick.bubble,
                    });
                    recordAchievementProgress('ACH_COACH_EMOTE_MEME', 1);
                    gameAudio.playCrispClick();
                  }}
                  className="min-h-[34px] px-2 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-[11px]">
                  🎭 {ui.coachPose}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    handleTriggerTestBanter();
                  }}
                  className="min-h-[34px] px-2 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-[11px]">
                  🎤 {ui.testBanter}
                </button>
              </div>
            </div>
          )}

          {/* ROW 1: ULTRA-SLIM LIVE COMMENTARY SUBTITLE STRIP */}
          <div
            className={`w-full ${
              isMobile ? 'min-h-[52px] py-0.5' : 'h-9'
            } bg-slate-950 border border-emerald-500/35 rounded-xl px-2.5 flex flex-nowrap items-center justify-between gap-2 overflow-hidden`}>
            {/* Left Half: LEO */}
            <div
              title={commentarySnap.leoText}
              className={`flex-1 min-w-0 flex items-center gap-1.5 truncate ${
                commentarySnap.activeSpeaker === 'LEO'
                  ? 'text-emerald-300'
                  : 'text-slate-200'
              }`}>
              <span className="text-[11px] font-black text-emerald-400 shrink-0">
                🎙️ LEO:
              </span>
              <span className="text-xs font-bold truncate">
                &ldquo;{commentarySnap.leoText}&rdquo;
              </span>
            </div>

            <span className="text-slate-700 shrink-0 hidden sm:inline">|</span>

            {/* Right Half: MAX */}
            <div
              title={commentarySnap.maxText}
              className={`flex-1 min-w-0 hidden sm:flex items-center gap-1.5 truncate ${
                commentarySnap.activeSpeaker === 'MAX'
                  ? 'text-amber-300'
                  : 'text-amber-100/90'
              }`}>
              <span className="text-[11px] font-black text-amber-400 shrink-0">
                🎧 MAX:
              </span>
              <span className="text-xs font-bold truncate">
                &ldquo;{commentarySnap.maxText}&rdquo;
              </span>
            </div>

            {/* Far Right: Compact 🔊 TTS Icon Toggle */}
            <button
              type="button"
              onClick={() => {
                dualCommentary.toggleTtsEnabled();
                gameAudio.playCrispClick();
              }}
              title="Toggle Live AI Voice-Over Commentary (TTS)"
              className={`${
                isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-7'
              } px-2.5 rounded-lg font-black text-[10px] border shrink-0 flex items-center justify-center gap-1 transition-colors ${
                commentarySnap.ttsEnabled
                  ? 'bg-emerald-600 border-emerald-300 text-white'
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}>
              <span>{commentarySnap.ttsEnabled ? '🔊 TTS' : '🔇 TTS'}</span>
            </button>
          </div>

          {/* ROW 2: SINGLE NON-WRAPPING MATCH CONTROL BAR (ZERO WRAPPED BUTTONS!) */}
          {screenMode === 'LIVE_MATCH' && (
            <div
              className={`w-full ${
                isMobile ? 'min-h-[52px] touch-auto' : 'h-11'
              } flex flex-nowrap items-center justify-between gap-1.5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden`}>
              {/* Left Cluster: [1x | 2x | 4x] Segmented Speed Pill + [Shape] + [Mentality] */}
              <div className="flex flex-nowrap items-center gap-1.5 shrink-0">
                <div
                  className={`${
                    isMobile ? 'min-h-[52px]' : 'h-9'
                  } bg-slate-950 border border-slate-700 rounded-xl p-0.5 flex items-center shrink-0`}>
                  {([1, 2, 4] as Array<1 | 2 | 4>).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => {
                        setMatchSpeed(spd);
                        gameAudio.playCrispClick();
                      }}
                      className={`${
                        isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-7'
                      } px-2.5 rounded-lg text-xs font-black transition-colors pointer-events-auto flex items-center justify-center ${
                        matchSpeed === spd
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}>
                      {spd}x
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    liveInputTrackerRef.current.midMatchAdaptations += 1;
                    const idx = FORMATION_LIST.indexOf(formation);
                    const nextFmt =
                      FORMATION_LIST[(idx + 1) % FORMATION_LIST.length];
                    setFormation(nextFmt);
                    if (isCounterLockedByAiRef.current) {
                      setIsCounterLockedByAi(false);
                      isCounterLockedByAiRef.current = false;
                      highPossessionStreakSecRef.current = 0;
                    }
                    gameAudio.playCrispClick();
                    coachesRef.current.home.animState = 'POINTING';
                    coachesRef.current.home.stateTimer = 2.2;
                    coachesRef.current.home.shoutBubble = `SHAPE: ${nextFmt}!`;
                    dualCommentary.speakTouchlineTactics(
                      buildBanterContext({homeFormation: nextFmt}),
                      'USER_SHAPE_SHIFT',
                    );
                  }}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition-colors shrink-0 pointer-events-auto flex items-center justify-center`}>
                  📐 {formation}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    liveInputTrackerRef.current.midMatchAdaptations += 1;
                    const order: MentalityType[] = [
                      'ULTRA_DEFENSIVE',
                      'DEFENSIVE',
                      'BALANCED',
                      'ATTACKING',
                      'ALL_OUT_ATTACK',
                    ];
                    const nextM =
                      order[(order.indexOf(mentality) + 1) % order.length];
                    setMentality(nextM);
                    gameAudio.playCrispClick();
                  }}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition-colors shrink-0 pointer-events-auto flex items-center justify-center`}>
                  {mentality.replace(/_/g, ' ')}
                </button>
              </div>

              {/* Center Cluster: [🙋 Call Pass] + [📣 Encourage] [🔥 Demand] [🛡️ Tighten] [🔄 Sub (0/3)] */}
              <div className="flex flex-nowrap items-center gap-1 shrink-0">
                {customLegend.isEnabled && (
                  <button
                    type="button"
                    onClick={triggerCallForPass}
                    title="Demand an immediate teammate pass to your Created Legend!"
                    className={`${
                      isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                    } px-2.5 rounded-xl text-xs font-black border transition-all shrink-0 pointer-events-auto flex items-center justify-center ${
                    isCallingForPassUi
                        ? 'bg-amber-400 border-white text-slate-950 shadow-lg scale-105'
                        : 'bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border-amber-400/60'
                    }`}>
                    {isMobile ? `🙋 ${ui.callPass}` : `🙋 ${ui.callPass} (C)`}
                  </button>
                )}
                <button
                  type="button"
                  disabled={shoutCooldown > 0}
                  onClick={() => triggerTouchlineShout('ENCOURAGE')}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl text-xs font-black border transition-colors shrink-0 pointer-events-auto flex items-center justify-center ${
                    shoutCooldown > 0
                      ? 'bg-slate-950 border-slate-800 text-slate-500'
                      : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-400 text-slate-950'
                  }`}>
                  {shoutCooldown > 0
                    ? `📣 ${shoutCooldown}s`
                    : isMobile
                      ? `📣 ${ui.encourage}`
                      : `📣 ${ui.encourage} (Q)`}
                </button>

                <button
                  type="button"
                  disabled={shoutCooldown > 0}
                  onClick={() => triggerTouchlineShout('DEMAND_MORE')}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl text-xs font-black border transition-colors shrink-0 pointer-events-auto flex items-center justify-center ${
                    shoutCooldown > 0
                      ? 'bg-slate-950 border-slate-800 text-slate-500'
                      : 'bg-amber-500 hover:bg-amber-400 border-amber-300 text-slate-950'
                  }`}>
                  {shoutCooldown > 0
                    ? `🔥 ${shoutCooldown}s`
                    : isMobile
                      ? `🔥 ${ui.demandMore}`
                      : `🔥 ${ui.demandMore} (W)`}
                </button>

                <button
                  type="button"
                  disabled={shoutCooldown > 0}
                  onClick={() => triggerTouchlineShout('TIGHTEN_UP')}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl text-xs font-bold border transition-colors shrink-0 pointer-events-auto flex items-center justify-center ${
                    shoutCooldown > 0
                      ? 'bg-slate-950 border-slate-800 text-slate-500'
                      : 'bg-slate-950 hover:bg-slate-800 border-slate-700 text-slate-100'
                  }`}>
                  {shoutCooldown > 0
                    ? `🛡️ ${shoutCooldown}s`
                    : isMobile
                      ? `🛡️ ${ui.tightenUp}`
                      : `🛡️ ${ui.tightenUp} (E)`}
                </button>

                <button
                  type="button"
                  onClick={triggerThroughBall}
                  title="Thread a weighted Through Ball behind the defense (T)"
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl bg-slate-950 hover:bg-emerald-500 border border-emerald-500/60 text-emerald-300 hover:text-slate-950 text-xs font-black transition-colors shrink-0 pointer-events-auto flex items-center justify-center`}>
                  {isMobile ? '⚡ Through' : '⚡ Through (T)'}
                </button>

                <button
                  type="button"
                  onClick={triggerWingCross}
                  title="Whip an aerial Wing Cross into the box (X)"
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl bg-slate-950 hover:bg-amber-400 border border-amber-400/60 text-amber-300 hover:text-slate-950 text-xs font-black transition-colors shrink-0 pointer-events-auto flex items-center justify-center`}>
                  {isMobile ? '🎯 Cross' : '🎯 Cross (X)'}
                </button>

                <button
                  type="button"
                  onClick={handleQuickSubstitution}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-100 text-xs font-black shrink-0 pointer-events-auto flex items-center justify-center`}>
                  🔄 {ui.sub} ({subsUsed}/3)
                </button>
              </div>

              {/* Right Cluster: [⏪ Replay] [🔥 Heatmap] [⚙️ Match Options Popover] */}
              <div className="flex flex-nowrap items-center gap-1 shrink-0">
                <button
                  type="button"
                  disabled={!lastGoalReplayData}
                  onClick={() => {
                    if (!lastGoalReplayData) return;
                    gameAudio.playCrispClick();
                    setIsGoalReplayModalOpen(true);
                    isGoalReplayModalOpenRef.current = true;
                  }}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl text-xs font-black border shrink-0 pointer-events-auto flex items-center justify-center ${
                    lastGoalReplayData
                      ? 'bg-amber-500 hover:bg-amber-400 border-amber-300 text-slate-950'
                      : 'bg-slate-950 border-slate-800 text-slate-600'
                  }`}>
                  ⏪ {ui.replay}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowPitchHeatmap((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-2.5 rounded-xl text-xs font-black border shrink-0 pointer-events-auto flex items-center justify-center ${
                    showPitchHeatmap
                      ? 'bg-amber-500 border-amber-300 text-slate-950'
                      : 'bg-slate-950 border-slate-700 text-slate-200'
                  }`}>
                  🔥 {ui.heatmap}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowMatchOptionsPopover((v) => !v);
                    gameAudio.playCrispClick();
                  }}
                  className={`${
                    isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
                  } px-3 rounded-xl text-xs font-black border shrink-0 pointer-events-auto flex items-center justify-center ${
                    showMatchOptionsPopover
                      ? 'bg-emerald-500 border-white text-slate-950'
                      : 'bg-slate-800 hover:bg-slate-700 border-emerald-500/40 text-emerald-300'
                  }`}>
                  ⚙️ {ui.options}
                </button>
              </div>
            </div>
          )}

          {/* ================================================================
              PERSISTENT MOBILE TOUCH CONTROLS (Rendered when useIsMobile() is true)
              Uniform 48x48px buttons spaced with px-8 (32px) safe margin
             ================================================================ */}
          {isMobile && screenMode === 'PENALTY_SHOOTOUT' && (
            <div className="w-full px-8 pt-1 flex items-center justify-between gap-2 pointer-events-none">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onPointerDown={() => {
                    inputRef.current.actions.left = true;
                    if (screenModeRef.current === 'PENALTY_SHOOTOUT') {
                      penaltyRef.current.aimX = clamp(
                        penaltyRef.current.aimX - 0.35,
                        -1,
                        1,
                      );
                    }
                  }}
                  onPointerUp={() => {
                    inputRef.current.actions.left = false;
                  }}
                  onPointerLeave={() => {
                    inputRef.current.actions.left = false;
                  }}
                  onPointerCancel={() => {
                    inputRef.current.actions.left = false;
                  }}
                  className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-xl bg-slate-800 border border-slate-600 text-white font-bold text-xs flex items-center justify-center pointer-events-auto touch-none select-none">
                  ◀
                </button>
                <button
                  type="button"
                  onPointerDown={() => {
                    inputRef.current.actions.right = true;
                    if (screenModeRef.current === 'PENALTY_SHOOTOUT') {
                      penaltyRef.current.aimX = clamp(
                        penaltyRef.current.aimX + 0.35,
                        -1,
                        1,
                      );
                    }
                  }}
                  onPointerUp={() => {
                    inputRef.current.actions.right = false;
                  }}
                  onPointerLeave={() => {
                    inputRef.current.actions.right = false;
                  }}
                  onPointerCancel={() => {
                    inputRef.current.actions.right = false;
                  }}
                  className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-xl bg-slate-800 border border-slate-600 text-white font-bold text-xs flex items-center justify-center pointer-events-auto touch-none select-none">
                  ▶
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onPointerDown={() => {
                    if (screenModeRef.current === 'LIVE_MATCH') {
                      triggerTouchlineShout('ENCOURAGE');
                    } else if (screenModeRef.current === 'PENALTY_SHOOTOUT') {
                      handlePenaltyActionLock();
                    } else {
                      handleKickOffMatch();
                    }
                  }}
                  onPointerUp={() => {
                    inputRef.current.actions.confirm = false;
                  }}
                  onPointerLeave={() => {
                    inputRef.current.actions.confirm = false;
                  }}
                  onPointerCancel={() => {
                    inputRef.current.actions.confirm = false;
                  }}
                  className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-xl bg-emerald-600 border border-emerald-400 text-white font-black text-xs flex items-center justify-center pointer-events-auto touch-none select-none">
                  ACT
                </button>
                <button
                  type="button"
                  onPointerDown={() => {
                    setMatchSpeed((s) => (s === 1 ? 2 : s === 2 ? 4 : 1));
                    gameAudio.playCrispClick();
                  }}
                  onPointerUp={() => {}}
                  onPointerLeave={() => {}}
                  onPointerCancel={() => {}}
                  className="w-12 h-12 min-w-[48px] min-h-[48px] rounded-xl bg-amber-600 border border-amber-400 text-white font-black text-xs flex items-center justify-center pointer-events-auto touch-none select-none">
                  {matchSpeed}x
                </button>
              </div>
            </div>
          )}
        </footer>
      )}

      {/* ====================================================================
          DEDICATED GAME MENU OVERLAY (SLEEK 16:9 WIDESCREEN)
         ==================================================================== */}
      {isGameMenuOpen && (
        <MenuOverlay tone="neutral" zIndex={1000}>
          <div className="w-full md:w-[97vw] max-w-[1840px] md:h-[95dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-4 sm:p-6 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-4 items-center md:overflow-hidden">
            {/* Left 5 Columns: Active Club Theme Board Hero Card */}
            <div className="md:col-span-5 relative overflow-hidden h-full rounded-xl border border-emerald-500/40 p-4 flex flex-col justify-between gap-3">
              <ClubThemeBoardBackdrop club={userClub} variant="HERO" />
              <div className="relative z-10 flex items-center justify-between gap-1.5">
                <span className="text-[10px] font-black bg-emerald-500 text-slate-950 px-2 py-0.5 rounded uppercase">
                  {userClub.themeBoard.serialCode}
                </span>
                <span className="text-[10px] font-bold text-amber-300 flex items-center gap-1.5">
                  <TournamentCupEmblem
                    tournamentId={activeTournamentSpec.id}
                    size={20}
                  />
                  <span>{activeTournamentSpec.name}</span>
                </span>
              </div>

              <div className="relative z-10 flex flex-col items-center gap-2 my-auto">
                <ClubLogoIcon club={userClub} size={56} />
                <div className="flex items-center gap-2">
                  <CountryFlag country={userClub.countryCode} size={20} />
                  <KitJerseyIcon
                    primary={userClub.primaryColor}
                    secondary={userClub.secondaryColor}
                    style={userClub.kitStyle}
                    size={32}
                  />
                  <KitJerseyIcon
                    primary={userClub.awayColor}
                    secondary={userClub.awaySecondaryColor}
                    style={userClub.awayKitStyle}
                    size={32}
                  />
                  <StickmanCoachIcon club={userClub} size={34} />
                </div>
                <div className="text-lg font-black text-white text-center">
                  {userClub.name} ({userClub.countryName})
                </div>
                <div className="text-xs font-bold text-emerald-300 text-center">
                  {userClub.themeBoard.boardTitle}
                </div>
                <div className="text-[11px] italic text-slate-200 text-center">
                  &ldquo;{userClub.themeBoard.motto}&rdquo;
                </div>
              </div>

              <div className="relative z-10 text-[11px] text-slate-300 text-center border-t border-white/15 pt-2">
                Coach {userClub.coach.name} • {userClub.stadiumName}
              </div>
            </div>

            {/* Right 7 Columns: 16:9 Broadcast Game Menu Controls */}
            <div className="md:col-span-7 flex flex-col justify-between gap-2.5 h-full">
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
                <div className="min-w-0">
                  <div className="text-[10px] font-black text-amber-300 leading-normal">
                    Genre: {GAME_GENRE_IDENTITY}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-emerald-400 leading-normal">
                    {ui.pauseMenuTitle}
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  <InstantLanguageSelect className="min-h-[48px] w-[142px] px-2.5 bg-slate-950 hover:bg-slate-800 border border-emerald-500/45 text-white rounded-xl font-black text-xs cursor-pointer shrink-0" />
                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.playCrispClick();
                      setIsGameMenuOpen(false);
                    }}
                    aria-label="Close Menu"
                    className="min-w-[48px] min-h-[48px] px-3.5 bg-rose-600 hover:bg-rose-500 text-white border border-rose-300 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 shadow-lg">
                    <X size={16} />
                    <span>{ui.close}</span>
                  </button>
                </div>
              </div>

              {/* 1. Resume */}
              <button
                type="button"
                autoFocus
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsGameMenuOpen(false);
                }}
                className="min-w-[48px] min-h-[48px] w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base sm:text-lg py-2.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors">
                <Play size={20} />
                <span>{ui.resumeMatchBtn}</span>
              </button>

              {/* 2. Granular Real-Time BGM & SFX Volume Sliders + Commentator Voice Selectors */}
              <div className="w-full grid grid-cols-2 gap-2">
                <div className="bg-slate-950 border border-emerald-500/45 rounded-xl px-3 py-1.5 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs font-black">
                    <span className="text-emerald-300">
                      🎵 BGM: {isMusicMuted ? 0 : Math.round(bgmVolume * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleChangeBgmVolume(0.15);
                        gameAudio.playCrispClick();
                      }}
                      className="px-1.5 py-0.5 bg-amber-400 text-slate-950 rounded text-[10px] font-black">
                      🔉 15%
                    </button>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={isMusicMuted ? 0 : Math.round(bgmVolume * 100)}
                    onPointerDown={(e) => {
                      try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                      } catch {
                        // Ignore
                      }
                    }}
                    onChange={(e) =>
                      handleChangeBgmVolume(Number(e.target.value) / 100)
                    }
                    aria-label="Pause Menu BGM Volume"
                    className="w-full h-2 accent-emerald-400 cursor-pointer touch-none select-none"
                  />
                </div>

                <div className="bg-slate-950 border border-emerald-500/45 rounded-xl px-3 py-1.5 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-xs font-black">
                    <span className="text-amber-300">
                      ⚽ SFX: {isSfxMuted ? 0 : Math.round(sfxVolume * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        handleChangeSfxVolume(isSfxMuted ? 0.75 : 0);
                      }}
                      className="px-1.5 py-0.5 bg-slate-800 text-slate-200 rounded text-[10px] font-black">
                      {isSfxMuted ? 'Unmute' : 'Mute'}
                    </button>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={isSfxMuted ? 0 : Math.round(sfxVolume * 100)}
                    onPointerDown={(e) => {
                      try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                      } catch {
                        // Ignore
                      }
                    }}
                    onChange={(e) =>
                      handleChangeSfxVolume(Number(e.target.value) / 100)
                    }
                    aria-label="Pause Menu SFX Volume"
                    className="w-full h-2 accent-amber-400 cursor-pointer touch-none select-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    dualCommentary.cycleVoice('LEO');
                  }}
                  className="min-w-[48px] min-h-[40px] bg-slate-800 hover:bg-emerald-800 border border-emerald-500/40 text-emerald-300 font-bold text-xs py-1.5 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors truncate">
                  <span>🎙️ Leo: {commentarySnap.leoVoiceLabel} ↻</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    dualCommentary.cycleVoice('MAX');
                  }}
                  className="min-w-[48px] min-h-[40px] bg-slate-800 hover:bg-amber-800 border border-amber-500/40 text-amber-300 font-bold text-xs py-1.5 px-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors truncate">
                  <span>🎧 Max: {commentarySnap.maxVoiceLabel} ↻</span>
                </button>
              </div>

              {/* 3. Try Level Again & 4. How to Play side-by-side in 16:9 */}
              <div className="w-full grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setIsGameMenuOpen(false);
                    startRun(
                      gameStateRef.current.level,
                      levelStartScoreRef.current,
                    );
                  }}
                  className="min-w-[48px] min-h-[48px] bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  <RotateCw size={17} />
                  <span>{ui.tryLevelAgainBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setIsHowToPlayOpen(true);
                  }}
                  className="min-w-[48px] min-h-[48px] bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm py-2 px-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
                  <HelpCircle size={17} />
                  <span>{activeLang.ui.howToPlay}</span>
                </button>
              </div>

              {/* 4B. Save Active Profile & Open 50 Save Profiles Manager */}
              <div className="w-full grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    saveCareerToLocalStorage(true);
                    setIsGameMenuOpen(false);
                    setStatusMessage(
                      `Saved Slot #${activeProfileSlotId}: ${activeProfileName} (${userClub.name} • ${clubCredits} CR • Dynasty ${gameState.score})`,
                    );
                    gameAudio.playConfirmSelect();
                  }}
                  className="min-w-[48px] min-h-[44px] bg-emerald-800 hover:bg-emerald-700 border border-emerald-400/50 text-white font-bold text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors truncate">
                  <span>💾 Save Slot #{activeProfileSlotId}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setIsGameMenuOpen(false);
                    setSettingsInitialTab('SAVE_PROFILES');
                    setShowSettingsModal(true);
                  }}
                  className="min-w-[48px] min-h-[44px] bg-slate-950 hover:bg-emerald-500 border border-emerald-500/45 text-emerald-300 hover:text-slate-950 font-black text-xs py-2 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-colors truncate">
                  <span>👤 Profiles ({usedProfilesCount}/50)</span>
                </button>
              </div>

              {/* 5. Quit to Menu */}
              <button
                type="button"
                onClick={() => {
                  saveCareerToLocalStorage(false);
                  gameAudio.playCrispClick();
                  setIsGameMenuOpen(false);
                  setIsHowToPlayOpen(false);
                  setGameState((prev) => ({...prev, status: 'START'}));
                }}
                className="min-w-[48px] min-h-[48px] w-full bg-red-900 hover:bg-red-800 border border-red-700 text-white font-bold text-sm py-2.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-colors">
                <Home size={18} />
                <span>{ui.quitToClubSelectorBtn}</span>
              </button>
            </div>
          </div>
        </MenuOverlay>
      )}

      {/* ====================================================================
          HOW TO PLAY SUB-MODAL (INTERACTIVE 10-SLIDE FEATURE DEMONSTRATION CAROUSEL)
         ==================================================================== */}
      {isHowToPlayOpen && (
        <MenuOverlay tone="neutral" zIndex={1001}>
          <HowToPlayCarouselModal
            userClub={userClub}
            onClose={() => setIsHowToPlayOpen(false)}
          />
        </MenuOverlay>
      )}

      {/* ====================================================================
          FULL 16:9 SINGLE-TEAM SPOTLIGHT DOSSIER & KIT STUDIO OVERLAY
          (Opened on demand when clicking "🔄 Select Team & Cup" or team badge on Main Menu)
         ==================================================================== */}
      {((gameState.status === 'START' &&
        !autoStartPending &&
        assetsReady &&
        showClubDossierModal) ||
        showClubDossierModal) && (
        <MenuOverlay tone="neutral" zIndex={40}>
          {(() => {
            const isTourneyMode = WORLD_TOURNAMENTS_CATALOG.some(
              (t) => t.id === startScreenFilterMode,
            );
            const carouselClubs = filterSelectableTeams(
              startScreenFilterMode,
              startScreenSearch,
            );

            const exactIdx = carouselClubs.findIndex(
              (c) => c.id === userClub.id,
            );
            const rawIndex =
              exactIdx >= 0
                ? exactIdx
                : carouselClubs.findIndex(
                    (c) => c.countryCode === userClub.countryCode,
                  );
            const activeClubIndex = rawIndex >= 0 ? rawIndex : 0;
            const spotlightClub =
              carouselClubs[activeClubIndex] || userClub;
            const prevClub =
              carouselClubs[
                (activeClubIndex - 1 + carouselClubs.length) %
                  carouselClubs.length
              ] || spotlightClub;
            const nextClub =
              carouselClubs[
                (activeClubIndex + 1) % carouselClubs.length
              ] || spotlightClub;

            const selectClubAtIndex = (idx: number) => {
              const wrappedIdx =
                ((idx % carouselClubs.length) + carouselClubs.length) %
                carouselClubs.length;
              const target = carouselClubs[wrappedIdx];
              if (target) {
                handleSelectClub(
                  target,
                  isTourneyMode
                    ? (startScreenFilterMode as WorldTournamentId)
                    : target.tournamentId,
                );
              }
            };

            const scopeOrder = TEAM_PICKER_SCOPE_OPTIONS.map((o) => o.id);
            const currentScopeIdx = Math.max(
              0,
              scopeOrder.indexOf(startScreenFilterMode),
            );
            const cycleTournament = (delta: number) => {
              const nextScope =
                scopeOrder[
                  (currentScopeIdx + delta + scopeOrder.length) %
                    scopeOrder.length
                ];
              setStartScreenFilterMode(nextScope);
              const nextPool = filterSelectableTeams(nextScope, '');
              const isT = WORLD_TOURNAMENTS_CATALOG.some(
                (t) => t.id === nextScope,
              );
              if (isT) {
                handleSelectTournament(nextScope as WorldTournamentId, false);
              } else if (nextPool[0]) {
                handleSelectClub(nextPool[0], nextPool[0].tournamentId);
              }
            };

            const clubOvr =
              spotlightClub.baseOvr ||
              Math.round(
                (spotlightClub.att + spotlightClub.mid + spotlightClub.def) / 3,
              );
            const spotlightSynergy = calculateTeamSynergyBreakdown({
              club: spotlightClub,
              squad:
                spotlightClub.id === userClub.id
                  ? userSquad
                  : squadsByClubRef.current[spotlightClub.id],
              coachArchetype:
                spotlightClub.id === userClub.id
                  ? coachArchetypeOverride || spotlightClub.coach.archetype
                  : spotlightClub.coach.archetype,
              coachMasteryLevel:
                spotlightClub.id === userClub.id ? coachMasteryLevel : 1,
              equippedStadiumId:
                spotlightClub.id === userClub.id
                  ? equippedStadiumId
                  : 'STAD_HOMETOWN_HERITAGE',
              facilities:
                spotlightClub.id === userClub.id
                  ? clubFacilities
                  : DEFAULT_CLUB_FACILITIES,
              activeDrillId:
                spotlightClub.id === userClub.id
                  ? activeNextMatchDrillId
                  : null,
              formation:
                spotlightClub.id === userClub.id
                  ? formation
                  : spotlightClub.preferredFormation,
              philosophy:
                spotlightClub.id === userClub.id
                  ? tacticalPhilosophy
                  : spotlightClub.preferredPhilosophy,
              mentality:
                spotlightClub.id === userClub.id ? mentality : 'ATTACKING',
              mascotState:
                spotlightClub.id === userClub.id ? mascotState : undefined,
            });
            const hasSavedRun =
              hasSavedCareer ||
              clubCredits > 0 ||
              gameState.score > 0 ||
              unlockedAchievementIds.length > 0;
            const clubPhilosophy =
              TACTICAL_PHILOSOPHIES.find(
                (p) => p.id === spotlightClub.preferredPhilosophy,
              ) || TACTICAL_PHILOSOPHIES[0];

            const playBtnLabel = `PLAY AS ${spotlightClub.name.toUpperCase()}`;
            const cityStadiumLine = `${spotlightClub.city} • 🏟️ ${spotlightClub.stadiumName} (${(spotlightClub.stadiumCapacity / 1000).toFixed(0)}k)`;

            return (
              <div
                onKeyDown={(e) => {
                  const tag = (e.target as HTMLElement)?.tagName;
                  if (tag === 'INPUT' || tag === 'SELECT') return;
                  if (e.key === 'ArrowLeft') {
                    e.stopPropagation();
                    selectClubAtIndex(activeClubIndex - 1);
                  } else if (e.key === 'ArrowRight') {
                    e.stopPropagation();
                    selectClubAtIndex(activeClubIndex + 1);
                  }
                }}
                className="w-full md:w-[97vw] max-w-[1840px] md:h-[95dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 p-2.5 sm:p-4 rounded-2xl shadow-2xl flex flex-col justify-between gap-2.5 overflow-hidden relative">
                {/* ============================================================
                    1. ULTRA-CLEAN COMPACT 1-LINE TOP HEADER BAR (NEVER WRAPS)
                   ============================================================ */}
                <div className="w-full flex flex-nowrap items-center justify-between gap-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                  {/* Left: Crest Icon + Title */}
                  <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                    <img
                      src={ASSETS_MANIFEST.premier_division_shield}
                      alt="Crest"
                      style={{width: shieldW * 0.62, height: shieldH * 0.62}}
                      className="object-contain drop-shadow shrink-0"
                    />
                    <h1
                      data-i18n-skip="true"
                      className="shrink-0 whitespace-nowrap text-base sm:text-lg lg:text-xl font-black text-amber-300 tracking-tight">
                      FOOTBALL: FANTASTIC FCs
                    </h1>
                  </div>

                  {/* Center: Sleek Tournament Selector Pill Carousel + Compact Search */}
                  <div className="flex flex-nowrap items-center gap-1 flex-1 justify-center min-w-0">
                    <TournamentCupEmblem
                      tournamentId={activeTournamentSpec.id}
                      size={26}
                    />
                    <button
                      type="button"
                      onClick={() => cycleTournament(-1)}
                      title="Previous Tournament"
                      aria-label="Previous Tournament"
                      className="min-w-[30px] min-h-[30px] px-1.5 bg-slate-800 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-slate-700 rounded-lg text-xs font-black transition-colors shrink-0">
                      ◀
                    </button>

                    <div className="relative flex items-center min-w-0 w-auto max-w-full">
                      <select
                        aria-label="Select Team Pool, League, Confederation or Tournament"
                        value={startScreenFilterMode}
                        onChange={(e) => {
                          const val = e.target.value as TeamPickerScopeId;
                          setStartScreenFilterMode(val);
                          const isT = WORLD_TOURNAMENTS_CATALOG.some(
                            (t) => t.id === val,
                          );
                          if (isT) {
                            handleSelectTournament(val as WorldTournamentId, false);
                          } else {
                            const nextPool = filterSelectableTeams(val, '');
                            if (nextPool[0]) {
                              handleSelectClub(
                                nextPool[0],
                                nextPool[0].tournamentId,
                              );
                            }
                          }
                        }}
                        className="w-auto min-w-[260px] sm:min-w-[360px] max-w-full min-h-[34px] pl-3 pr-8 py-1.5 leading-normal bg-slate-950 hover:bg-slate-900 text-amber-300 border border-emerald-500/50 rounded-lg text-xs font-black cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-400">
                        {TEAM_PICKER_SCOPE_OPTIONS.map((opt) => (
                          <option
                            key={opt.id}
                            value={opt.id}
                            className="bg-slate-950 text-white">
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => cycleTournament(1)}
                      title="Next League / Tournament"
                      aria-label="Next League or Tournament"
                      className="min-w-[30px] min-h-[30px] px-1.5 bg-slate-800 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-slate-700 rounded-lg text-xs font-black transition-colors shrink-0">
                      ▶
                    </button>

                    <input
                      type="text"
                      dir="auto"
                      value={startScreenSearch}
                      onChange={(e) => setStartScreenSearch(e.target.value)}
                      onKeyDown={(e) => e.stopPropagation()}
                      onKeyUp={(e) => e.stopPropagation()}
                      placeholder={`🔍 Search ${ALL_SELECTABLE_TEAMS.length} teams...`}
                      className="min-h-[30px] px-2 py-0.5 bg-slate-950 border border-slate-700 focus:border-emerald-400 rounded-lg text-[11px] text-white placeholder-slate-400 w-32 sm:w-44 focus:outline-none shrink-0"
                    />
                  </div>

                  {/* Right: Compact Icon/Pill Buttons + Reset Save + Single-X Close Button */}
                  <div className="flex flex-nowrap items-center gap-1 shrink-0 whitespace-nowrap">
                    <button
                      type="button"
                      title={`World Atlas (${ALL_WORLD_NATIONS_RAW.length} Nations & Poets)`}
                      onClick={() => {
                        gameAudio.playCrispClick();
                        setIsWorldNationsModalOpen(true);
                      }}
                      className="min-h-[30px] px-2 py-0.5 bg-amber-400/20 hover:bg-amber-400 hover:text-slate-950 text-amber-300 border border-amber-400/50 rounded-lg font-black text-[11px] flex items-center gap-1 transition-colors shrink-0">
                      <span>🌍</span>
                      <span className="hidden xl:inline">
                        {ALL_WORLD_NATIONS_RAW.length}
                      </span>
                    </button>

                    <InstantLanguageSelect className="min-h-[30px] w-[126px] px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 rounded-lg font-bold text-[11px] cursor-pointer shrink-0" />

                    <button
                      type="button"
                      title="How to Play & 2026 Rules"
                      onClick={() => setIsHowToPlayOpen(true)}
                      className="min-h-[30px] px-2 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg font-bold text-[11px] flex items-center gap-1 transition-colors shrink-0">
                      <HelpCircle size={13} />
                      <span className="hidden xl:inline">Rules</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowClubDossierModal(false);
                        initGame();
                      }}
                      data-testid="close-start-modal"
                      aria-label="Close Pop-Up Window and Return to Main Menu"
                      className="min-w-[42px] min-h-[30px] px-2 py-0.5 bg-rose-600 hover:bg-rose-500 text-white border border-rose-300 rounded-lg font-black text-[11px] flex items-center justify-center gap-1 shadow-lg transition-colors shrink-0">
                      <X size={13} />
                      <span>Close</span>
                    </button>
                  </div>
                </div>

                {/* ============================================================
                    2. MAIN FOCUS (75%+ AREA): SINGLE-TEAM SPOTLIGHT CAROUSEL STAGE
                    3-Row Flex Column structure with zero text wrapping & zero overlap!
                   ============================================================ */}
                <div
                  onPointerDown={(e) => {
                    startSwipeXRef.current = e.clientX;
                  }}
                  onPointerUp={(e) => {
                    if (startSwipeXRef.current !== null) {
                      const dx = e.clientX - startSwipeXRef.current;
                      if (dx > 50) {
                        selectClubAtIndex(activeClubIndex - 1);
                      } else if (dx < -50) {
                        selectClubAtIndex(activeClubIndex + 1);
                      }
                    }
                    startSwipeXRef.current = null;
                  }}
                  className="flex-1 min-h-0 w-full flex items-stretch justify-between gap-2 relative">
                  {/* Far-Left Side-Peek Silhouette & Big Tactile ◀ PREV Button */}
                  <button
                    type="button"
                    onClick={() => selectClubAtIndex(activeClubIndex - 1)}
                    aria-label={`Previous Club: ${prevClub.name}`}
                    className="group relative overflow-hidden w-16 sm:w-28 md:w-32 shrink-0 rounded-2xl border-2 border-slate-800 hover:border-emerald-400 bg-slate-900 flex flex-col items-center justify-between p-2 transition-all hover:scale-[1.01] shadow-lg">
                    <ClubThemeBoardBackdrop club={prevClub} variant="CARD" />
                    <div className="relative z-10 text-[9px] font-black uppercase tracking-wider text-slate-300 group-hover:text-emerald-300 whitespace-nowrap flex items-center justify-center gap-1 w-full shrink-0">
                      <CountryFlag country={prevClub.countryCode} size={13} />
                      <span>{prevClub.countryCode}</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center gap-1.5 my-auto">
                      <div className="opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all drop-shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                        <ClubLogoIcon club={prevClub} size={76} />
                      </div>
                      <span className="min-h-[32px] px-2 py-0.5 rounded-xl bg-slate-950 group-hover:bg-emerald-500 text-emerald-400 group-hover:text-slate-950 border border-emerald-500/40 font-black text-[11px] flex items-center gap-1 shadow-md transition-colors whitespace-nowrap">
                        <span>◀</span>
                        <span className="hidden sm:inline">PREV</span>
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: getAutoFitFontSize(prevClub.name, 10, 8, 12, 24),
                      }}
                      className="relative z-10 font-bold text-slate-200 whitespace-nowrap overflow-hidden text-ellipsis w-full text-center shrink-0">
                      {prevClub.name}
                    </div>
                  </button>

                  {/* ==========================================================
                      CENTER SPOTLIGHT CARD: STRICT 3-ROW FLEX COLUMN (NO OVERLAPS!)
                     ========================================================== */}
                  <div className="flex-1 min-w-0 h-full relative overflow-hidden rounded-2xl border-2 border-emerald-400/90 bg-slate-950 shadow-2xl flex flex-col justify-between p-2.5 sm:p-3 gap-2">
                    <ClubThemeBoardBackdrop
                      club={spotlightClub}
                      variant="HERO"
                    />

                    {/* ROW 1 (Top Sub-Header): Single-Line Badges & Sub-Card Tabs (Hidden Scrollbar, Zero Vertical Clipping!) */}
                    <div className="relative z-10 min-h-[38px] py-1 flex flex-nowrap items-center justify-between gap-1.5 border-b border-white/10 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                      <div className="flex flex-nowrap items-center gap-1.5 shrink-0">
                        <span className="text-[11px] font-black bg-emerald-500 text-slate-950 px-2 py-0.5 rounded-md uppercase shadow whitespace-nowrap flex items-center gap-1.5">
                          <CountryFlag
                            country={spotlightClub.countryCode}
                            size={15}
                          />
                          <span>{spotlightClub.countryName}</span>
                        </span>
                        <span className="text-[11px] font-black bg-slate-950 text-amber-300 border border-amber-400/40 px-2 py-0.5 rounded-md whitespace-nowrap flex items-center gap-1.5">
                          <TournamentCupEmblem
                            tournamentId={activeTournamentSpec.id}
                            size={18}
                          />
                          <span>{activeTournamentSpec.shortName}</span>
                        </span>
                        <span className="hidden lg:inline-flex text-[10px] font-bold bg-slate-900 text-slate-300 border border-white/10 px-2 py-0.5 rounded-md whitespace-nowrap">
                          Team {activeClubIndex + 1} of {carouselClubs.length}
                        </span>
                        <span className="hidden xl:inline-flex text-[10px] font-black bg-emerald-950 text-emerald-300 border border-emerald-400/50 px-2 py-0.5 rounded-md whitespace-nowrap">
                          🟢 Live Men&apos;s World Ranking • Auto-Synced{' '}
                          {worldRankingSnap.syncDate}
                        </span>
                      </div>

                      {/* Single Dossier Section Navigator (◀ | 1 Active Dossier View | ▶) */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const views = [
                              'IDENTITY',
                              'TACTICS_BOARD',
                              'STICKMAN_ANIMATIONS',
                              'LORE_POET',
                            ] as const;
                            const idx = views.indexOf(startCarouselSlide);
                            setStartCarouselSlide(
                              views[(idx - 1 + views.length) % views.length],
                            );
                            gameAudio.playCrispClick();
                          }}
                          className="min-h-[28px] px-2 py-0.5 rounded-md text-[10px] font-black bg-slate-900 hover:bg-emerald-600 text-white border border-slate-700">
                          ◀
                        </button>

                        <select
                          aria-label="Select Club Dossier Section"
                          value={startCarouselSlide}
                          onChange={(e) => {
                            setStartCarouselSlide(
                              e.target.value as typeof startCarouselSlide,
                            );
                            gameAudio.playCrispClick();
                          }}
                          className="min-h-[34px] w-auto min-w-[215px] pl-3 pr-8 py-1.5 leading-normal rounded-md text-[11px] font-black bg-emerald-500 text-slate-950 border border-white cursor-pointer">
                          <option value="IDENTITY" className="bg-slate-950 text-white">
                            1 / 4 • 🛡️ Flag Kits &amp; Identity
                          </option>
                          <option
                            value="TACTICS_BOARD"
                            className="bg-slate-950 text-white">
                            2 / 4 • 📐 Tactics Board
                          </option>
                          <option
                            value="STICKMAN_ANIMATIONS"
                            className="bg-slate-950 text-white">
                            3 / 4 • 🕺 Celebrations
                          </option>
                          <option value="LORE_POET" className="bg-slate-950 text-white">
                            4 / 4 • 📜 Poet &amp; Lore
                          </option>
                        </select>

                        <button
                          type="button"
                          onClick={() => {
                            const views = [
                              'IDENTITY',
                              'TACTICS_BOARD',
                              'STICKMAN_ANIMATIONS',
                              'LORE_POET',
                            ] as const;
                            const idx = views.indexOf(startCarouselSlide);
                            setStartCarouselSlide(
                              views[(idx + 1) % views.length],
                            );
                            gameAudio.playCrispClick();
                          }}
                          className="min-h-[28px] px-2 py-0.5 rounded-md text-[10px] font-black bg-emerald-500 text-slate-950">
                          ▶
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setStartInfoPopup('SQUAD_PREVIEW');
                            gameAudio.playCrispClick();
                          }}
                          title="Inspect Starting XI Squad Pop-Up Card"
                          className="min-h-[28px] px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1">
                          <span>👥 Squad XI</span>
                        </button>
                      </div>
                    </div>

                    {/* ========================================================
                        ROW 2 (Middle Content Stage — flex-1 min-h-0):
                        SLIDE 1 (DEFAULT): VISUAL IDENTITY, HERO CREST (164px), LARGE KITS (108px), LARGE COACH (124px) & STAT BARS
                       ======================================================== */}
                    {startCarouselSlide === 'IDENTITY' && (
                      <div className="relative z-10 flex-1 min-h-0 grid grid-cols-12 gap-2.5 items-stretch">
                        {/* Left 5 Cols: Hero Club Identity Card with 164px Cel-Shaded Club Logo & Stadium Spotlight Aura */}
                        <div className="col-span-5 flex flex-col justify-between bg-slate-950 border border-white/15 rounded-2xl p-2.5 shadow-xl min-w-0 overflow-hidden relative">
                          {/* Subtle Glowing Stadium Spotlight Aura Behind the 164px Club Crest */}
                          <div
                            className="absolute inset-0 pointer-events-none opacity-35"
                            style={{
                              background: `radial-gradient(circle at 50% 48%, ${spotlightClub.primaryColor} 0%, ${spotlightClub.logoAccentColor}44 42%, transparent 74%)`,
                            }}
                          />

                          {/* Top Row of Left Identity Box: Live Daily-Updating Men's World Ranking Badge on Left, Base vs Effective Synergy Match OVR on Right */}
                          <div className="relative z-10 w-full flex items-center justify-between gap-1 shrink-0">
                            {(() => {
                              const spWrCal = getWorldNationCalibration(
                                spotlightClub.countryCode,
                              );
                              return (
                                <span
                                  title={`🟢 Live Men's World Ranking • Auto-Synced ${spWrCal.syncDate}`}
                                  className="text-[10px] font-black text-amber-300 bg-slate-900 border border-amber-500/50 px-2 py-0.5 rounded-md whitespace-nowrap">
                                  🟢 Men&apos;s WR #{spWrCal.rank} ({spWrCal.points.toFixed(0)}p {spWrCal.movementBadge})
                                </span>
                              );
                            })()}
                            <span className="bg-emerald-500 text-slate-950 font-black text-[11px] px-2.5 py-0.5 rounded-full border border-white shadow whitespace-nowrap">
                              Base {clubOvr} ➔ 🔥{' '}
                              {spotlightSynergy.effectiveMatchOvr} EFF OVR (+
                              {spotlightSynergy.totalSynergyBoostOvr})
                            </span>
                          </div>

                          {/* Center Hero Cel-Shaded Club Crest (164x164 — Fills the Center Card Stage Heroically!) */}
                          <div className="relative z-10 my-auto flex items-center justify-center py-0.5">
                            <div className="drop-shadow-[0_0_24px_rgba(251,191,36,0.38)] transition-transform duration-300 hover:scale-105">
                              <ClubLogoIcon club={spotlightClub} size={164} />
                            </div>
                          </div>

                          {/* Bottom Identity Stack: Strictly 1-Line Auto-Fitted Club Title + 1-Line Auto-Fitted City/Stadium */}
                          <div className="relative z-10 w-full flex flex-col items-center gap-1 shrink-0 min-w-0">
                            <h2
                              style={{
                                fontSize: getAutoFitFontSize(
                                  spotlightClub.name,
                                  19,
                                  12,
                                  15,
                                  28,
                                ),
                              }}
                              title={spotlightClub.name}
                              className="w-full font-black text-white tracking-tight leading-tight text-center whitespace-nowrap overflow-hidden text-ellipsis px-1">
                              {spotlightClub.name}
                            </h2>

                            <div
                              style={{
                                fontSize: getAutoFitFontSize(
                                  cityStadiumLine,
                                  11,
                                  8.5,
                                  22,
                                  42,
                                ),
                              }}
                              title={cityStadiumLine}
                              className="w-full font-bold text-amber-300 bg-slate-900 border border-amber-400/30 px-2 py-0.5 rounded-md flex items-center justify-center gap-1.5 whitespace-nowrap overflow-hidden">
                              <CountryFlag
                                country={spotlightClub.countryCode}
                                size={14}
                              />
                              <span className="truncate">{cityStadiumLine}</span>
                            </div>
                          </div>
                        </div>

                        {/* Right 7 Cols: Top Row (108px Home Kit, 108px Away Kit, 124px Full-Body Head Coach) + Bottom Row (ATT / MID / DEF Bars) */}
                        <div className="col-span-7 flex flex-col justify-between gap-2 min-w-0 overflow-hidden">
                          {/* Top Row: 3 Equal Visual Stage Cards with Large Jerseys (108px) & Full-Body Frameless Head Coach (124px) */}
                          <div className="flex-1 min-h-0 grid grid-cols-3 gap-2 bg-slate-950 border border-white/15 rounded-2xl p-2 shadow-lg items-stretch">
                            {/* FLAG-AUTHENTIC HOME KIT STAGE (108px Jersey) */}
                            <div className="relative flex flex-col items-center justify-between bg-slate-900 border border-slate-800 rounded-xl p-1.5 min-w-0 overflow-hidden">
                              <div
                                className="absolute inset-0 pointer-events-none opacity-25"
                                style={{
                                  background: `radial-gradient(circle at 50% 42%, ${spotlightClub.primaryColor}, transparent 72%)`,
                                }}
                              />
                              <div className="relative z-10 my-auto flex items-center justify-center">
                                <KitJersey
                                  countryCode={spotlightClub.countryCode}
                                  variant="HOME"
                                  size={108}
                                />
                              </div>
                              <div className="relative z-10 w-full text-center shrink-0">
                                <div className="text-[10px] font-black text-white uppercase whitespace-nowrap leading-tight">
                                  {spotlightClub.countryCode} Flag Home
                                </div>
                                <div className="text-[9px] text-slate-400 font-bold whitespace-nowrap leading-tight">
                                  National Heritage
                                </div>
                              </div>
                            </div>

                            {/* FLAG-AUTHENTIC AWAY KIT STAGE (108px Jersey) */}
                            <div className="relative flex flex-col items-center justify-between bg-slate-900 border border-slate-800 rounded-xl p-1.5 min-w-0 overflow-hidden">
                              <div
                                className="absolute inset-0 pointer-events-none opacity-25"
                                style={{
                                  background: `radial-gradient(circle at 50% 42%, ${spotlightClub.awayColor}, transparent 72%)`,
                                }}
                              />
                              <div className="relative z-10 my-auto flex items-center justify-center">
                                <KitJersey
                                  countryCode={spotlightClub.countryCode}
                                  variant="AWAY"
                                  size={108}
                                />
                              </div>
                              <div className="relative z-10 w-full text-center shrink-0">
                                <div className="text-[10px] font-black text-white uppercase whitespace-nowrap leading-tight">
                                  {spotlightClub.countryCode} Flag Away
                                </div>
                                <div className="text-[9px] text-slate-400 font-bold whitespace-nowrap leading-tight">
                                  Alternate Colors
                                </div>
                              </div>
                            </div>

                            {/* HEAD COACH STAGE (124px Full-Body Cel-Shaded Head Coach without cramped inner box!) */}
                            <div className="relative flex flex-col items-center justify-between bg-slate-900 border border-emerald-500/50 rounded-xl p-1.5 min-w-0 overflow-hidden">
                              <div
                                className="absolute inset-0 pointer-events-none opacity-30"
                                style={{
                                  background: `radial-gradient(circle at 50% 45%, ${spotlightClub.primaryColor}, transparent 75%)`,
                                }}
                              />
                              <div className="relative z-10 my-auto flex items-center justify-center">
                                <StickmanCoachIcon
                                  club={spotlightClub}
                                  size={124}
                                  frameless
                                />
                              </div>
                              <div className="relative z-10 w-full text-center shrink-0 min-w-0 px-0.5">
                                <div
                                  style={{
                                    fontSize: getAutoFitFontSize(
                                      `Coach ${spotlightClub.coach.name}`,
                                      11,
                                      7.5,
                                      13,
                                      26,
                                    ),
                                  }}
                                  title={`Coach ${spotlightClub.coach.name}`}
                                  className="font-black text-emerald-300 whitespace-nowrap w-full leading-tight">
                                  Coach {spotlightClub.coach.name}
                                </div>
                                <div
                                  style={{
                                    fontSize: getAutoFitFontSize(
                                      `${spotlightClub.preferredFormation} • ${clubPhilosophy.shortName}`,
                                      9.5,
                                      7.2,
                                      15,
                                      28,
                                    ),
                                  }}
                                  className="text-amber-300 font-bold whitespace-nowrap w-full leading-tight">
                                  {spotlightClub.preferredFormation} •{' '}
                                  {clubPhilosophy.shortName}
                                </div>
                                {(() => {
                                  const spCoachProf = getCoachStrategyProfile(
                                    spotlightClub.coach.archetype,
                                  );
                                  return (
                                    <div
                                      title={spCoachProf.summaryLine}
                                      className="text-[8.5px] font-black text-emerald-400 truncate w-full leading-tight">
                                      {spCoachProf.icon}{' '}
                                      {spCoachProf.primaryBonuses[0]}
                                    </div>
                                  );
                                })()}
                              </div>
                            </div>
                          </div>

                          {/* Bottom Row: Compact ATT / MID / DEF Stat Bars + Single-Line Emblem Caption */}
                          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-2 flex flex-col gap-1.5 shadow-md shrink-0">
                            <div className="grid grid-cols-3 gap-2">
                              {/* ATT Bar */}
                              <div className="bg-slate-900 border border-white/10 rounded-xl px-2.5 py-1.5 flex flex-col gap-1">
                                <div className="flex items-center justify-between text-xs font-black whitespace-nowrap">
                                  <span className="text-slate-400">ATT</span>
                                  <span className="text-emerald-400">
                                    {spotlightClub.att}
                                  </span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-emerald-400 rounded-full"
                                    style={{width: `${spotlightClub.att}%`}}
                                  />
                                </div>
                              </div>

                              {/* MID Bar */}
                              <div className="bg-slate-900 border border-white/10 rounded-xl px-2.5 py-1.5 flex flex-col gap-1">
                                <div className="flex items-center justify-between text-xs font-black whitespace-nowrap">
                                  <span className="text-slate-400">MID</span>
                                  <span className="text-emerald-400">
                                    {spotlightClub.mid}
                                  </span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-emerald-500 rounded-full"
                                    style={{width: `${spotlightClub.mid}%`}}
                                  />
                                </div>
                              </div>

                              {/* DEF Bar */}
                              <div className="bg-slate-900 border border-white/10 rounded-xl px-2.5 py-1.5 flex flex-col gap-1">
                                <div className="flex items-center justify-between text-xs font-black whitespace-nowrap">
                                  <span className="text-slate-400">DEF</span>
                                  <span className="text-amber-400">
                                    {spotlightClub.def}
                                  </span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                                  <div
                                    className="h-full bg-amber-400 rounded-full"
                                    style={{width: `${spotlightClub.def}%`}}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-2 text-[10px] text-slate-300 px-1 whitespace-nowrap overflow-hidden">
                              <span className="font-bold text-amber-400 truncate">
                                {spotlightSynergy.colorAura.icon}{' '}
                                {spotlightSynergy.colorAura.name}:{' '}
                                {spotlightSynergy.colorAura.buffSummary}
                              </span>
                              <span className="text-emerald-400 font-bold shrink-0">
                                🔥 {spotlightSynergy.coachHarmonyPct}% Harmony •
                                Tap Tabs 2–4 →
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ========================================================
                        SLIDE 2 (TAB 2): DEDICATED FULL-WIDTH 2026 TACTICS BOARD & PHILOSOPHY BREAKDOWN
                       ======================================================== */}
                    {startCarouselSlide === 'TACTICS_BOARD' && (
                      <div className="relative z-10 flex-1 min-h-0 grid grid-cols-12 gap-2.5 items-stretch">
                        {/* Left 7 Cols: Full-Stage 2026 Tactical Formation Pitch Board */}
                        <div className="col-span-7 bg-slate-950 border border-emerald-500/50 rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 min-w-0 overflow-hidden shadow-xl">
                          <div className="flex items-center justify-between gap-2 shrink-0 whitespace-nowrap">
                            <span className="text-xs font-black text-emerald-400 uppercase truncate">
                              📐 2026 Tactical Formation Board: {spotlightClub.preferredFormation} (
                              {FORMATION_DESCRIPTIONS[spotlightClub.preferredFormation]?.title ||
                                spotlightClub.preferredFormation}
                              )
                            </span>
                            <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded shrink-0">
                              #{clubPhilosophy.number}/{TACTICAL_PHILOSOPHIES.length} • {clubPhilosophy.shortName}
                            </span>
                          </div>

                          <svg
                            viewBox="0 0 340 165"
                            className="w-full flex-1 min-h-0 rounded-xl bg-emerald-900 border border-emerald-400/50">
                            <rect
                              x="6"
                              y="6"
                              width="328"
                              height="153"
                              fill="none"
                              stroke="rgba(255,255,255,0.72)"
                              strokeWidth="1.6"
                            />
                            <line
                              x1="170"
                              y1="6"
                              x2="170"
                              y2="159"
                              stroke="rgba(255,255,255,0.5)"
                              strokeWidth="1.3"
                            />
                            <circle
                              cx="170"
                              cy="82.5"
                              r="24"
                              fill="none"
                              stroke="rgba(255,255,255,0.5)"
                              strokeWidth="1.3"
                            />
                            <rect
                              x="6"
                              y="40"
                              width="42"
                              height="85"
                              fill="none"
                              stroke="rgba(255,255,255,0.45)"
                              strokeWidth="1.2"
                            />
                            <rect
                              x="292"
                              y="40"
                              width="42"
                              height="85"
                              fill="none"
                              stroke="rgba(255,255,255,0.45)"
                              strokeWidth="1.2"
                            />
                            {(
                              FORMATIONS[spotlightClub.preferredFormation] ||
                              FORMATIONS['4-3-3']
                            ).map((slot, sIdx) => {
                              const cx = 16 + slot.x * 304;
                              const cy = 14 + slot.y * 137;
                              return (
                                <g key={sIdx}>
                                  <circle
                                    cx={cx}
                                    cy={cy}
                                    r="9"
                                    fill={
                                      sIdx === 0
                                        ? '#eab308'
                                        : spotlightClub.primaryColor
                                    }
                                    stroke="#ffffff"
                                    strokeWidth="1.8"
                                  />
                                  <text
                                    x={cx}
                                    y={cy + 2.8}
                                    textAnchor="middle"
                                    fill="#ffffff"
                                    fontSize="7"
                                    fontWeight="900">
                                    {slot.label}
                                  </text>
                                </g>
                              );
                            })}
                          </svg>

                          <div className="flex items-center justify-between gap-2 text-[10px] text-slate-300 font-semibold whitespace-nowrap overflow-hidden shrink-0">
                            <span className="truncate">
                              {FORMATION_DESCRIPTIONS[spotlightClub.preferredFormation]?.styleTag}
                            </span>
                            <span className="text-emerald-400 font-black shrink-0">
                              Coach {spotlightClub.coach.name} ({spotlightClub.coach.title})
                            </span>
                          </div>
                        </div>

                        {/* Right 5 Cols: Tactical Philosophy Details, Mentality, Pressing, Width & Full-Back Role Breakdown */}
                        <div className="col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex flex-col justify-between gap-2 min-w-0 overflow-hidden shadow-xl">
                          <div className="flex flex-col gap-1 border-b border-slate-800 pb-1.5 shrink-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[10px] font-black text-amber-400 uppercase">
                                2026 TACTICAL PHILOSOPHY
                              </span>
                              <span className="text-[10px] font-black bg-emerald-600 text-slate-950 px-2 py-0.5 rounded">
                                {spotlightClub.preferredFormation}
                              </span>
                            </div>
                            <div className="text-xs font-black text-slate-50 truncate">
                              {clubPhilosophy.name}
                            </div>
                            <div className="text-[10px] font-bold text-emerald-400 truncate">
                              {clubPhilosophy.subtitle}
                            </div>
                          </div>

                          <p className="text-[11px] text-slate-300 leading-snug line-clamp-3 my-auto">
                            {clubPhilosophy.description}
                          </p>

                          <div className="grid grid-cols-2 gap-1.5 text-[10px] shrink-0">
                            <div className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1">
                              <span className="text-slate-400 block font-bold uppercase text-[9px]">
                                Mentality
                              </span>
                              <span className="font-black text-amber-400 truncate block">
                                {clubPhilosophy.defaultMentality.replace(/_/g, ' ')}
                              </span>
                            </div>
                            <div className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1">
                              <span className="text-slate-400 block font-bold uppercase text-[9px]">
                                Pressing Line
                              </span>
                              <span className="font-black text-emerald-400 truncate block">
                                {clubPhilosophy.defaultPressing.replace(/_/g, ' ')}
                              </span>
                            </div>
                            <div className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1">
                              <span className="text-slate-400 block font-bold uppercase text-[9px]">
                                Build-Up Width
                              </span>
                              <span className="font-black text-slate-50 truncate block">
                                {clubPhilosophy.defaultWidth.replace(/_/g, ' ')}
                              </span>
                            </div>
                            <div className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1">
                              <span className="text-slate-400 block font-bold uppercase text-[9px]">
                                Full-Back Role
                              </span>
                              <span className="font-black text-amber-400 truncate block">
                                {clubPhilosophy.defaultFullBack.replace(/_/g, ' ')}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ========================================================
                        SLIDE 3 (TAB 3): DEDICATED FULL-STAGE 60 FPS STICKMAN ANIMATIONS & GOAL CELEBRATION PREVIEW THEATER
                       ======================================================== */}
                    {startCarouselSlide === 'STICKMAN_ANIMATIONS' && (
                      <div className="relative z-10 flex-1 min-h-0 flex flex-col justify-between gap-2 bg-slate-950 border border-emerald-500/50 rounded-2xl p-2.5 overflow-hidden shadow-xl">
                        {(() => {
                          const previewCelId =
                            spotlightClub.id === userClub.id
                              ? activeCelebrationId
                              : clubCelebrationsRef.current[spotlightClub.id] ||
                                spotlightClub.lore.defaultCelebration;
                          const curNum = resolveCelebrationNumber(previewCelId);
                          const curSpec = getCelebration100Spec(curNum);
                          const filteredStartCels =
                            startCelebrationCategory === 'ALL'
                              ? STICKMAN_100_CELEBRATIONS
                              : STICKMAN_100_CELEBRATIONS.filter(
                                  (c) => c.category === startCelebrationCategory,
                                );

                          const assignStartCelebration = (newId: GoalCelebrationId) => {
                            clubCelebrationsRef.current[spotlightClub.id] = newId;
                            setActiveCelebrationId(newId);
                            recordAchievementProgress('ACH_CELEBRATION_DIRECTOR', 1);
                            gameAudio.playCrispClick();
                          };

                          return (
                            <>
                              {/* Top Control Bar: Active Celebration Info + Category Filter + Prev / Random / Next */}
                              <div className="flex flex-wrap items-center justify-between gap-1.5 shrink-0">
                                <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
                                  <span className="text-[10px] font-black bg-amber-500 text-slate-950 px-2 py-0.5 rounded uppercase shrink-0">
                                    🕺 #{curSpec.number}/100
                                  </span>
                                  <span className="text-xs font-black text-slate-50 whitespace-normal break-words leading-snug">
                                    {curSpec.name}
                                  </span>
                                  <span className="hidden md:inline text-[10px] text-slate-400 whitespace-normal break-words leading-snug">
                                    — {curSpec.description}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1 shrink-0">
                                  <select
                                    aria-label="Filter Stickman Celebration Category"
                                    value={startCelebrationCategory}
                                    onChange={(e) => {
                                      const nextCat = e.target.value as
                                        | 'ALL'
                                        | CelebrationCategory;
                                      setStartCelebrationCategory(nextCat);
                                      if (nextCat !== 'ALL') {
                                        const firstInCat =
                                          STICKMAN_100_CELEBRATIONS.find(
                                            (c) => c.category === nextCat,
                                          );
                                        if (firstInCat) {
                                          assignStartCelebration(firstInCat.id);
                                        }
                                      }
                                    }}
                                    className="min-h-[34px] w-auto min-w-[205px] pl-3 pr-8 py-1.5 leading-normal bg-slate-900 text-slate-200 border border-slate-700 rounded-lg text-xs font-bold cursor-pointer">
                                    <option value="ALL">All 100 Celebrations</option>
                                    {(
                                      Object.keys(
                                        CELEBRATION_CATEGORY_LABELS,
                                      ) as CelebrationCategory[]
                                    ).map((catKey) => (
                                      <option key={catKey} value={catKey}>
                                        {CELEBRATION_CATEGORY_LABELS[catKey].icon}{' '}
                                        {CELEBRATION_CATEGORY_LABELS[catKey].label}
                                      </option>
                                    ))}
                                  </select>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      const idx = filteredStartCels.findIndex(
                                        (c) => c.number === curNum,
                                      );
                                      const prevItem =
                                        filteredStartCels[
                                          ((idx >= 0 ? idx : 0) -
                                            1 +
                                            filteredStartCels.length) %
                                            filteredStartCels.length
                                        ];
                                      if (prevItem) {
                                        assignStartCelebration(prevItem.id);
                                      }
                                    }}
                                    className="min-h-[28px] px-2 py-0.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-bold">
                                    ◀ Prev
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      const randItem =
                                        filteredStartCels[
                                          Math.floor(
                                            Math.random() *
                                              filteredStartCels.length,
                                          )
                                        ] || STICKMAN_100_CELEBRATIONS[0];
                                      assignStartCelebration(randItem.id);
                                      gameAudio.playPowerupChime();
                                    }}
                                    className="min-h-[28px] px-2 py-0.5 bg-amber-500/15 hover:bg-amber-500 text-amber-400 hover:text-slate-950 border border-amber-500/40 rounded-lg text-[10px] font-black">
                                    🎲 Random
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      const idx = filteredStartCels.findIndex(
                                        (c) => c.number === curNum,
                                      );
                                      const nextItem =
                                        filteredStartCels[
                                          ((idx >= 0 ? idx : 0) + 1) %
                                            filteredStartCels.length
                                        ];
                                      if (nextItem) {
                                        assignStartCelebration(nextItem.id);
                                      }
                                    }}
                                    className="min-h-[28px] px-2 py-0.5 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 rounded-lg text-[10px] font-bold">
                                    Next ▶
                                  </button>
                                </div>
                              </div>

                              {/* Center Full-Stage Live 60 FPS Stickman Goal Celebration Theater */}
                              <div className="flex-1 min-h-0 flex items-center justify-center">
                                <StickmanGoalCelebrationStage
                                  celebrationId={previewCelId}
                                  club={spotlightClub}
                                  scorerName={
                                    userSquad[9]?.fullName || 'Star Striker'
                                  }
                                  compact
                                />
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    )}

                    {/* ========================================================
                        SLIDE 4: COUNTRY LORE, CULTURAL SYMBOL & TEAM POET VERSE CARD (Red Box #3: Each Lore Item on Its Own Dedicated 1-Line Row!)
                       ======================================================== */}
                    {startCarouselSlide === 'LORE_POET' && (
                      <div className="relative z-10 flex-1 min-h-0 grid grid-cols-12 gap-2.5 items-stretch">
                        {/* Left 5 Cols: 5 Dedicated Multi-Line-Safe Lore Rows (Landmark, Symbol, Ultras, Derby, Head Coach) */}
                        <div className="col-span-5 bg-slate-950 border border-slate-800 rounded-2xl p-2.5 flex flex-col justify-between gap-1 min-w-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden text-[11px]">
                          <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 whitespace-normal break-words leading-snug font-black text-emerald-300">
                            🗺️ Landmark: {spotlightClub.lore.landmarkName}
                          </div>
                          <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 whitespace-normal break-words leading-snug font-black text-amber-300">
                            ⭐ Symbol: {spotlightClub.lore.culturalSymbol}
                          </div>
                          <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 whitespace-normal break-words leading-snug font-bold text-emerald-400">
                            🥁 Ultras: {spotlightClub.lore.supportersGroupName}
                          </div>
                          <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 whitespace-normal break-words leading-snug font-bold text-rose-300">
                            ⚔️ Derby: {spotlightClub.lore.derbyRivalName}
                          </div>
                          <div className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 whitespace-normal break-words leading-snug font-bold text-sky-300">
                            👔 Head Coach: {spotlightClub.coach.name}
                          </div>
                        </div>

                        {/* Right 7 Cols: Stylized Club Poet Laureate 4-Line Verse Card */}
                        <div className="col-span-7 bg-slate-950 border-2 border-amber-400/50 rounded-2xl p-2.5 flex flex-col justify-between gap-1.5 shadow-lg min-w-0 overflow-hidden">
                          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1 shrink-0">
                            <div className="min-w-0">
                              <div className="text-[9px] font-black text-amber-400 uppercase tracking-wider whitespace-nowrap overflow-hidden text-ellipsis">
                                📜 Club Poet Laureate •{' '}
                                {spotlightClub.lore.ambienceLabel}
                              </div>
                              <div className="text-xs font-black text-white whitespace-nowrap overflow-hidden text-ellipsis">
                                &ldquo;{spotlightClub.lore.poemTitle}&rdquo; —{' '}
                                <span className="text-emerald-300">
                                  {spotlightClub.lore.poetLaureateName}
                                </span>
                              </div>
                            </div>
                            <CountryFlag
                              country={spotlightClub.countryCode}
                              size={24}
                            />
                          </div>

                          <div className="my-auto bg-slate-900 border border-amber-500/30 rounded-xl p-2 flex flex-col gap-0.5 text-[11px] italic text-amber-100 overflow-hidden">
                            {spotlightClub.lore.poemLines.map((line, lIdx) => (
                              <div
                                key={lIdx}
                                className="leading-snug break-words">
                                &ldquo;{line}&rdquo;
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* ========================================================
                        ROW 3 (Dedicated Non-Overlapping Footer Row):
                        PLAY AS [CLUB] + RESUME SAVED CAREER + RESET SAVED STATE
                       ======================================================== */}
                    <div className="relative z-10 min-h-[44px] py-0.5 flex flex-nowrap items-center justify-between gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setShowClubDossierModal(false);
                          initGame();
                        }}
                        autoFocus
                        data-testid="start-button"
                        className="flex-1 min-w-0 h-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3.5 rounded-xl font-black transition-all flex items-center justify-center gap-1.5 shadow-xl whitespace-nowrap overflow-hidden">
                        <Play size={17} className="shrink-0" />
                        <CountryFlag
                          country={spotlightClub.countryCode}
                          size={18}
                        />
                        <span
                          style={{
                            fontSize: getAutoFitFontSize(
                              playBtnLabel,
                              14.5,
                              10.5,
                              24,
                              44,
                            ),
                          }}
                          className="whitespace-nowrap overflow-hidden text-ellipsis">
                          {playBtnLabel}
                        </span>
                      </button>

                      {hasSavedRun && (
                        <button
                          type="button"
                          onClick={() => {
                            setShowClubDossierModal(false);
                            initGame();
                          }}
                          title={`Resume Saved Career: ${clubCredits} CR • Dynasty: ${gameState.score} PTS • ${liveStageBadge}`}
                          className="h-full px-3 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl font-black text-xs flex items-center gap-1 shadow-lg transition-colors shrink-0 whitespace-nowrap">
                          <span>💾</span>
                          <span>
                            RESUME SAVED CAREER ({clubCredits} CR •{' '}
                            {liveStageBadge})
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleResetSavedCareer(true)}
                        data-testid="reset-save-button"
                        title="Clear all saved progress in localStorage and reset to a fresh 0 CR Season 1 start"
                        className="h-full px-3 bg-rose-700 hover:bg-rose-600 text-white border border-rose-300/70 rounded-xl font-black text-xs flex items-center gap-1 shadow-lg transition-colors shrink-0 whitespace-nowrap">
                        <span>🗑️</span>
                        <span>RESET SAVE</span>
                      </button>
                    </div>
                  </div>

                  {/* Far-Right Side-Peek Silhouette & Big Tactile NEXT ▶ Button */}
                  <button
                    type="button"
                    onClick={() => selectClubAtIndex(activeClubIndex + 1)}
                    aria-label={`Next Club: ${nextClub.name}`}
                    className="group relative overflow-hidden w-16 sm:w-28 md:w-32 shrink-0 rounded-2xl border-2 border-slate-800 hover:border-emerald-400 bg-slate-900 flex flex-col items-center justify-between p-2 transition-all hover:scale-[1.01] shadow-lg">
                    <ClubThemeBoardBackdrop club={nextClub} variant="CARD" />
                    <div className="relative z-10 text-[9px] font-black uppercase tracking-wider text-slate-300 group-hover:text-emerald-300 whitespace-nowrap flex items-center justify-center gap-1 w-full shrink-0">
                      <CountryFlag country={nextClub.countryCode} size={13} />
                      <span>{nextClub.countryCode}</span>
                    </div>

                    <div className="relative z-10 flex flex-col items-center gap-1.5 my-auto">
                      <div className="opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all drop-shadow-[0_0_12px_rgba(16,185,129,0.3)]">
                        <ClubLogoIcon club={nextClub} size={76} />
                      </div>
                      <span className="min-h-[32px] px-2 py-0.5 rounded-xl bg-slate-950 group-hover:bg-emerald-500 text-emerald-400 group-hover:text-slate-950 border border-emerald-500/40 font-black text-[11px] flex items-center gap-1 shadow-md transition-colors whitespace-nowrap">
                        <span className="hidden sm:inline">NEXT</span>
                        <span>▶</span>
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: getAutoFitFontSize(nextClub.name, 10, 8, 12, 24),
                      }}
                      className="relative z-10 font-bold text-slate-200 whitespace-nowrap overflow-hidden text-ellipsis w-full text-center shrink-0">
                      {nextClub.name}
                    </div>
                  </button>
                </div>

                {/* ============================================================
                    3. COMPACT SINGLE-TEAM DIRECT JUMP FOOTER & CREDIT (ZERO MULTI-PILL OVERFLOW!)
                   ============================================================ */}
                <div className="w-full flex flex-wrap items-center justify-between gap-2 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => selectClubAtIndex(activeClubIndex - 1)}
                    className="min-h-[30px] px-2.5 py-0.5 bg-slate-900 hover:bg-emerald-600 text-white rounded-lg text-[11px] font-black">
                    ◀ PREV TEAM
                  </button>

                  <select
                    aria-label="Direct Jump to Any Team in Filter"
                    value={activeClubIndex}
                    onChange={(e) => selectClubAtIndex(Number(e.target.value))}
                    className="min-h-[36px] flex-1 min-w-[260px] max-w-full pl-3.5 pr-8 py-1.5 leading-normal bg-slate-900 text-amber-300 border border-emerald-500/40 rounded-lg text-xs font-black cursor-pointer">
                    {carouselClubs.map((cItem, idx) => (
                      <option
                        key={`${cItem.id}_${idx}`}
                        value={idx}
                        className="bg-slate-950 text-white">
                        {idx + 1} / {carouselClubs.length} •{' '}
                        {cItem.isNationalTeam === false ? '🛡️ Club' : '🏳️ Nation'}{' '}
                        [{cItem.countryCode}] {cItem.name} ({cItem.baseOvr} OVR)
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => selectClubAtIndex(activeClubIndex + 1)}
                    className="min-h-[30px] px-2.5 py-0.5 bg-emerald-500 text-slate-950 rounded-lg text-[11px] font-black">
                    NEXT TEAM ▶
                  </button>

                  <span className="text-[10px] text-slate-400 font-semibold hidden md:inline">
                    @2026. Developed by MrLuke1618.
                  </span>
                </div>

                {/* Optional Starting XI Squad Preview Pop-Up Sub-Modal */}
                {startInfoPopup === 'SQUAD_PREVIEW' && (
                  <div className="absolute inset-0 z-50 bg-slate-950 overflow-y-auto touch-auto">
                    <div className="min-h-full flex flex-col items-center p-4">
                    <div className="m-auto w-full max-w-2xl bg-slate-900 border-2 border-emerald-400 rounded-2xl p-4 shadow-2xl flex flex-col gap-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <div className="flex items-center gap-2.5">
                          <ClubLogoIcon club={spotlightClub} size={40} />
                          <div>
                            <h3 className="text-base font-black text-white flex items-center gap-2">
                              <CountryFlag
                                country={spotlightClub.countryCode}
                                size={18}
                              />
                              <span>
                                {spotlightClub.name} — Starting XI Preview (
                                {spotlightClub.preferredFormation})
                              </span>
                            </h3>
                            <div className="text-xs text-emerald-300 font-bold">
                              Head Coach: {spotlightClub.coach.name} •{' '}
                              {clubPhilosophy.shortName}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStartInfoPopup(null)}
                          className="min-w-[48px] min-h-[48px] px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-black text-xs flex items-center justify-center gap-1">
                          <X size={14} />
                          <span>Close</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-xs">
                        {userSquad.slice(0, 11).map((rawP, idx) => {
                          const p = sanitizePlayer(rawP, spotlightClub.id, idx);
                          return (
                            <div
                              key={p.id}
                              className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 flex items-center justify-between">
                              <div className="min-w-0">
                                <div className="text-[10px] font-black text-emerald-400">
                                  #{p.shirtNumber} • {p.position}
                                </div>
                                <div className="font-bold text-white truncate">
                                  {p.fullName}
                                </div>
                              </div>
                              <span className="font-black text-amber-400 ml-1">
                                {p.rating}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    </div>
                  </div>
                )}

                {/* Optional Club Details Pop-Up Inspect Sub-Modal */}
                {isStartDetailsOpen && (
                  <div className="absolute inset-0 z-50 bg-slate-950 overflow-y-auto touch-auto">
                    <div className="min-h-full flex flex-col items-center p-4">
                    <div className="m-auto w-full max-w-2xl bg-slate-900 border-2 border-emerald-400 rounded-2xl p-4 shadow-2xl flex flex-col gap-3">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                        <div className="flex items-center gap-2.5">
                          <ClubLogoIcon club={spotlightClub} size={44} />
                          <div>
                            <h3 className="text-base font-black text-white flex items-center gap-2">
                              <CountryFlag
                                country={spotlightClub.countryCode}
                                size={18}
                              />
                              <span>{spotlightClub.name} — Club Dossier</span>
                            </h3>
                            <div className="text-xs text-emerald-300 font-bold">
                              {spotlightClub.countryName} •{' '}
                              {activeTournamentSpec.name} (+
                              {activeTournamentSpec.prizeCredits.toLocaleString()}{' '}
                              CR)
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsStartDetailsOpen(false)}
                          className="min-w-[48px] min-h-[48px] px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-black text-xs flex items-center justify-center gap-1">
                          <X size={14} />
                          <span>Close</span>
                        </button>
                      </div>

                      <p className="text-xs text-slate-200 leading-relaxed">
                        {spotlightClub.lore.backgroundStory}
                      </p>

                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-3 flex flex-col gap-1.5 text-xs">
                        <div className="font-black text-emerald-300">
                          🗺️ Landmark: {spotlightClub.lore.landmarkName}
                        </div>
                        <div className="font-black text-amber-300">
                          ⭐ Symbol: {spotlightClub.lore.culturalSymbol}
                        </div>
                        <div className="font-bold text-emerald-400">
                          🥁 Ultras: {spotlightClub.lore.supportersGroupName}
                        </div>
                        <div className="font-bold text-rose-300">
                          ⚔️ Derby: {spotlightClub.lore.derbyRivalName}
                        </div>
                        <div className="font-bold text-sky-300">
                          👔 Head Coach: {spotlightClub.coach.name} (
                          {spotlightClub.coach.title})
                        </div>
                      </div>
                    </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </MenuOverlay>
      )}

      {/* ====================================================================
          PAUSED OVERLAY
         ==================================================================== */}
      {gameState.status === 'PAUSED' && (
        <Overlay
          title={ui.matchPausedTitle}
          description={ui.matchPausedDesc}
          actionLabel={ui.resumeMatchBtn}
          onAction={() =>
            setGameState((prev) => ({...prev, status: 'PLAYING'}))
          }
          icon={<Play size={24} />}
          tone="neutral"
        />
      )}

      {/* ====================================================================
          GAME OVER OVERLAY
         ==================================================================== */}
      {gameState.status === 'GAME_OVER' && (
        <Overlay
          title={ui.clubRelegatedTitle}
          description={`${ui.clubRelegatedDesc} ${gameState.score}`}
          actionLabel={ui.tryAgainBtn}
          onAction={initGame}
          icon={<RotateCw size={24} />}
          tone="danger">
          <button
            type="button"
            onClick={() =>
              setGameState((prev) => ({...prev, status: 'START'}))
            }
            className="min-w-[48px] min-h-[48px] mt-4 bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-full font-bold text-base">
            {ui.changeClubBtn}
          </button>
        </Overlay>
      )}

      {/* ====================================================================
          VICTORY OVERLAY
         ==================================================================== */}
      {gameState.status === 'VICTORY' && (
        <Overlay
          title={ui.dynastyChampionsTitle}
          description={`${ui.dynastyChampionsDesc} ${gameState.score} (${userClub.name})`}
          actionLabel={ui.playAgainBtn}
          onAction={resetGame}
          icon={<RotateCw size={24} />}
          tone="victory">
          <div className="mt-4 flex flex-col items-center gap-2.5">
            <div className="flex items-center gap-3 bg-slate-950 border border-amber-400/60 rounded-2xl px-4 py-2 shadow-xl">
              <TournamentCupEmblem
                tournamentId={tournamentRun.tournamentId}
                size={52}
              />
              <div className="text-left">
                <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                  {activeTournamentSpec.categoryLabel}
                </div>
                <div className="text-sm font-black text-white">
                  {getTournamentSpec(tournamentRun.tournamentId).name}
                </div>
              </div>
            </div>
            {trophiesWon.length > 0 && (
              <div className="text-xs text-emerald-200 font-bold text-center">
                🏆 {trophiesWon.join(' • ')}
              </div>
            )}
            <button
              type="button"
              onClick={() =>
                setGameState((prev) => ({...prev, status: 'START'}))
              }
              className="min-w-[48px] min-h-[48px] bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-full font-bold text-base border border-emerald-400/40">
              {ui.selectAnotherClubBtn}
            </button>
          </div>
        </Overlay>
      )}

      {showSettingsModal && (
        <ConsoleSettingsModal
          initialTab={settingsInitialTab}
          profilesRegistry={profilesRegistry}
          profileStatusBanner={profileStatusBanner}
          onSwitchToProfile={handleSwitchToProfile}
          onSaveCurrentToSlot={handleSaveCurrentToSlot}
          onStartFreshProfileInSlot={handleStartFreshProfileInSlot}
          onRenameProfileSlot={handleRenameProfileSlot}
          onDuplicateSlotToEmpty={handleDuplicateSlotToEmpty}
          onDeleteProfileSlot={handleDeleteProfileSlot}
          bgmVolume={bgmVolume}
          sfxVolume={sfxVolume}
          voiceVolume={voiceVolume}
          onChangeBgmVolume={handleChangeBgmVolume}
          onChangeSfxVolume={handleChangeSfxVolume}
          onChangeVoiceVolume={handleChangeVoiceVolume}
          playMode={playMode}
          onSelectPlayMode={(m) => setPlayMode(m)}
          customMatchDuration={customMatchDuration}
          onSelectMatchDuration={(sec) => setCustomMatchDuration(sec)}
          autoSubEnabled={autoSubEnabled}
          onToggleAutoSub={() => {
            setAutoSubEnabled((v) => !v);
            gameAudio.playCrispClick();
          }}
          autoManageEnabled={autoManageEnabled}
          onToggleAutoManage={() => {
            setAutoManageEnabled((v) => !v);
            gameAudio.playCrispClick();
          }}
          heroMomentsEnabled={heroMomentsEnabled}
          onToggleHeroMoments={() => {
            setHeroMomentsEnabled((v) => !v);
            gameAudio.playCrispClick();
          }}
          showVsCoachPanels={showVsCoachPanels}
          onToggleVsCoachPanels={() => {
            setShowVsCoachPanels((v) => !v);
            gameAudio.playCrispClick();
          }}
          showPitchHeatmap={showPitchHeatmap}
          onTogglePitchHeatmap={() => {
            setShowPitchHeatmap((v) => !v);
            gameAudio.playCrispClick();
          }}
          isSfxMuted={isSfxMuted}
          onToggleSfxMute={() => {
            if (isSfxMuted && sfxVolume <= 0.001) {
              handleChangeSfxVolume(0.75);
            } else {
              const nextMuted = gameAudio.toggleMute();
              setIsSfxMuted(nextMuted);
              persistAudioPrefsQuick({isSfxMuted: nextMuted});
            }
          }}
          isMusicMuted={isMusicMuted}
          onToggleMusicMute={() => {
            if (isMusicMuted && bgmVolume <= 0.001) {
              handleChangeBgmVolume(0.55);
            } else {
              setIsMusicMuted((m) => {
                const next = !m;
                persistAudioPrefsQuick({isMusicMuted: next});
                return next;
              });
            }
            gameAudio.playCrispClick();
          }}
          stadiumEnhancerEnabled={stadiumEnhancerEnabled}
          onToggleStadiumEnhancer={() => {
            setStadiumEnhancerEnabled((v) => !v);
            gameAudio.playCrispClick();
          }}
          masteringPreset={masteringPreset}
          onSelectMasteringPreset={(preset) => setMasteringPreset(preset)}
          activeTrackTitle={activeBgmTrack.title}
          onOpenMusicLibrary={() => {
            setHubTab('MUSIC_LIBRARY');
            setIsHubMinimized(false);
          }}
          ttsEnabled={commentarySnap.ttsEnabled}
          onToggleTts={() => {
            if (!commentarySnap.ttsEnabled && voiceVolume <= 0.001) {
              handleChangeVoiceVolume(0.9);
            } else {
              dualCommentary.toggleTtsEnabled();
            }
            gameAudio.playCrispClick();
          }}
          leoVoiceLabel={commentarySnap.leoVoiceLabel}
          maxVoiceLabel={commentarySnap.maxVoiceLabel}
          onCycleLeoVoice={() => {
            gameAudio.playCrispClick();
            dualCommentary.cycleVoice('LEO');
          }}
          onCycleMaxVoice={() => {
            gameAudio.playCrispClick();
            dualCommentary.cycleVoice('MAX');
          }}
          onTestLiveBanter={() => {
            gameAudio.playCrispClick();
            handleTriggerTestBanter();
          }}
          currentLang={langCode}
          onSelectLang={(code) => {
            setLangCode(code);
            if (code !== 'en') {
              recordAchievementProgress('ACH_POLYGLOT_BROADCAST', 1);
            }
          }}
          lastSavedTimeLabel={lastSavedTimeLabel}
          onManualSaveNow={() => {
            saveCareerToLocalStorage(true);
            setStatusMessage(
              `Saved Slot #${activeProfileSlotId}: ${activeProfileName} (${userClub.name} • ${clubCredits} CR • Dynasty ${gameState.score})`,
            );
            gameAudio.playConfirmSelect();
          }}
          onOpenWorldNationsAtlas={() => setIsWorldNationsModalOpen(true)}
          onResetSavedCareer={() => {
            setShowSettingsModal(false);
            handleResetSavedCareer(true);
          }}
          onWatchRewardedAd={() => {
            setShowSettingsModal(false);
            void handleWatchRewardedAd();
          }}
          onPreviewAttPrompt={() => {
            setShowSettingsModal(false);
            void triggerAttSimulation().then((res) => {
              setStatusMessage(
                res === 'authorized'
                  ? '🛡️ ATT Preview: Personalized Ads Allowed'
                  : '🛡️ ATT Preview: Ask App Not to Track (Non-Personalized Ads)',
              );
            });
          }}
          onPreviewInterstitialAd={() => {
            setShowSettingsModal(false);
            void maybeShowPostMatchInterstitial(true, (paused) => {
              if (paused) setIsJukeboxSynthPlaying(false);
            });
          }}
          onClose={() => setShowSettingsModal(false)}
        />
      )}

      {showAdvisorModal && (
        <ClubAdvisorChatbotModal
          telemetry={advisorTelemetry}
          language={langCode}
          onExecuteAction={handleExecuteAdvisorAction}
          onClose={() => setShowAdvisorModal(false)}
        />
      )}

      <AdSimulationOverlay />
      <TouchGuideBridge
        guideMode={isTouchGuideMode}
        onToggleGuideMode={() => setIsTouchGuideMode((v) => !v)}
      />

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

    </div>
    </LanguageProvider>
  );
}