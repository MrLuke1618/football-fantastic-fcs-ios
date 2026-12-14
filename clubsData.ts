import {
  AUTHENTIC_WORLD_RANK_OVR_TABLE,
  CANVAS_UNICODE_FONT_FAMILY,
  ARMORY_GEAR_ITEMS,
  CLUB_MASCOTS,
  ClubMascotId,
  ClubMascotSpec,
  COACH_FASHION_STYLES,
  COACH_OUTFIT_STYLES,
  CoachCutType,
  CoachFashionStyleId,
  CoachFashionStyleSpec,
  CoachGlassesType,
  CoachHatType,
  CoachPropType,
  COMPETITIVE_BENCHMARK_MANAGERS,
  CompetitiveBenchmarkTierSpec,
  ComputedGearBonuses,
  computePlayerGearBonuses,
  DEFAULT_OWNED_OUTFIT_IDS,
  DOMESTIC_CLUB_SEEDS,
  DomesticClubSeedSpec,
  formatMovementBadge,
  getDefaultMascotForCountry,
  getLiveWorldRankingSnapshot,
  getOutfitItemsBySlot,
  getOutfitItemSpec,
  getTodayIsoDate,
  getWorldNationCalibration,
  JUKEBOX_TRACKS,
  LEGACY_TOURNAMENT_ID_MAP,
  LiveWorldRankingSnapshot,
  MascotBodyRigId,
  MascotCoatPattern,
  MascotHeadFeature,
  normalizeTournamentId,
  OUTFIT_CATALOG,
  OutfitAccessoryId,
  OutfitAccessoryVisualType,
  OutfitBootsId,
  OutfitCollarCutType,
  OutfitItemId,
  OutfitItemSpec,
  OutfitShirtDesignStyle,
  OutfitShirtId,
  OutfitSleeveCutType,
  OutfitSlotType,
  PlayModeType,
  recordCareerWorldRankingMatchResult,
  resolveCoachFashionStyleSpec,
  STADIUM_MASTERING_PRESETS,
  StadiumMasteringPresetId,
  StadiumMasteringPresetSpec,
  GlobalTransferStarSeed,
  SYNERGY_BALANCE_CONFIG,
  syncDailyWorldRankings,
  TOURNAMENTS,
  TRANSFER_MARKET,
  TransferMarketTierId,
  WorldNationCalibrationSpec,
  WorldRankTierId,
  WorldTournamentCategoryId,
  WorldTournamentId,
  WorldTournamentSpec,
  YOUTH_SCOUTING_REGIONS,
  YouthScoutingRegionId,
  YouthScoutingRegionSpec,
} from './constants';
import type {
  ActiveHeatTalkBuffState,
  HeatTalkResponseId,
  MatchGoalEvent,
  MatchTelemetryStats,
} from './types';
import {
  drawCountryFlagOnCanvas,
  getFlagAuthenticKitColorsAndPattern,
} from './countryFlags';
import {
  ALL_WORLD_NATIONS_RAW,
  celebrationNumberToId,
  CelebrationStickmanKitConfig,
  ConfederationId,
  generateJukebox50v50Partition,
  getCelebration100Spec,
  getCountryLoreProfile,
  Jukebox50v50CelebrationPartition,
  JukeboxSongCelebrationAssignment,
  renderGoalCelebrationStickman,
  STICKMAN_100_CELEBRATIONS,
} from './worldNationsData';

export {
  CANVAS_UNICODE_FONT_FAMILY,
  DOMESTIC_CLUB_SEEDS,
  SYNERGY_BALANCE_CONFIG,
  generateJukebox50v50Partition,
  renderGoalCelebrationStickman,
  STADIUM_MASTERING_PRESETS,
  JUKEBOX_TRACKS,
  AUTHENTIC_WORLD_RANK_OVR_TABLE,
  getWorldNationCalibration,
  syncDailyWorldRankings,
  recordCareerWorldRankingMatchResult,
  getLiveWorldRankingSnapshot,
  getTodayIsoDate,
  formatMovementBadge,
  COACH_FASHION_STYLES,
  COACH_OUTFIT_STYLES,
  resolveCoachFashionStyleSpec,
  OUTFIT_CATALOG,
  ARMORY_GEAR_ITEMS,
  DEFAULT_OWNED_OUTFIT_IDS,
  getOutfitItemSpec,
  getOutfitItemsBySlot,
  computePlayerGearBonuses,
  CLUB_MASCOTS,
  getDefaultMascotForCountry,
  TOURNAMENTS,
  LEGACY_TOURNAMENT_ID_MAP,
  normalizeTournamentId,
  COMPETITIVE_BENCHMARK_MANAGERS,
  TRANSFER_MARKET,
  YOUTH_SCOUTING_REGIONS,
};
export type {
  GlobalTransferStarSeed,
  TransferMarketTierId,
  YouthScoutingRegionId,
  YouthScoutingRegionSpec,
  ActiveHeatTalkBuffState,
  HeatTalkResponseId,
  MatchGoalEvent,
  MatchTelemetryStats,
  PlayModeType,
  CompetitiveBenchmarkTierSpec,
  WorldTournamentCategoryId,
  WorldTournamentId,
  WorldTournamentSpec,
  StadiumMasteringPresetId,
  StadiumMasteringPresetSpec,
  WorldNationCalibrationSpec,
  WorldRankTierId,
  LiveWorldRankingSnapshot,
  CoachCutType,
  CoachHatType,
  CoachGlassesType,
  CoachPropType,
  CoachFashionStyleId,
  CoachFashionStyleSpec,
  OutfitSlotType,
  OutfitSleeveCutType,
  OutfitCollarCutType,
  OutfitShirtDesignStyle,
  OutfitAccessoryVisualType,
  OutfitShirtId,
  OutfitBootsId,
  OutfitAccessoryId,
  OutfitItemId,
  OutfitItemSpec,
  ComputedGearBonuses,
  ClubMascotId,
  ClubMascotSpec,
  MascotBodyRigId,
  MascotCoatPattern,
  MascotHeadFeature,
  CelebrationStickmanKitConfig,
  Jukebox50v50CelebrationPartition,
  JukeboxSongCelebrationAssignment,
};

export type KitStyle =
  | 'SOLID'
  | 'STRIPES'
  | 'HOOPS'
  | 'SASH'
  | 'HALVED'
  | 'CHEVRON'
  | 'QUARTERS';

export type PositionRole = 'GK' | 'DEF' | 'MID' | 'FWD';

export type FormationName =
  | '4-3-3'
  | '4-3-3-F9'
  | '4-2-3-1'
  | '4-4-2'
  | '4-4-2-DIA'
  | '3-5-2'
  | '3-4-2-1'
  | '3-2-4-1'
  | '4-1-4-1'
  | '5-3-2'
  | '4-2-2-2'
  | '3-4-3'
  | '4-3-2-1'
  | '4-1-2-1-2'
  | '3-1-4-2'
  | '3-3-3-1'
  | '4-2-4'
  | '5-2-2-1'
  | '3-2-2-3'
  | '4-3-1-2'
  | '5-4-1'
  | '4-5-1'
  | '3-4-1-2'
  | '4-2-1-3';

export const FORMATION_DESCRIPTIONS: Record<
  FormationName,
  { title: string; styleTag: string }
> = {
  '4-3-3': { title: '4-3-3 Classic Wing Play', styleTag: 'Wide Wingers & Single Pivot' },
  '4-3-3-F9': { title: '4-3-3 False 9 (Total Fluidity)', styleTag: 'Dropping F9 & Inside Forwards' },
  '4-2-3-1': { title: '4-2-3-1 Modern Double Pivot', styleTag: 'Twin 6s & #10 Playmaker' },
  '4-4-2': { title: '4-4-2 Classic Flat', styleTag: 'Twin Strikers & Two Banks of Four' },
  '4-4-2-DIA': { title: '4-4-2 Narrow Midfield Diamond', styleTag: 'CDM + 2 Shuttlers + CAM' },
  '3-5-2': { title: '3-5-2 Wing-Back Overload', styleTag: 'Back 3 + Touchline Wing-Backs' },
  '3-4-2-1': { title: '3-4-2-1 Modern Box Midfield', styleTag: '2 Pivots + Dual #10 Half-Spaces' },
  '3-2-4-1': { title: '3-2-4-1 WM Inverted Full-Backs', styleTag: '3-2 Rest Defense + 5-Lane Attack' },
  '4-1-4-1': { title: '4-1-4-1 Twin Half-Space 8s', styleTag: 'Lone Anchor #6 + Advanced 8s' },
  '5-3-2': { title: '5-3-2 Low-Block Counter Fortress', styleTag: '5-Man Wall + Rapid Strike Duo' },
  '4-2-2-2': { title: '4-2-2-2 Brazilian Magic Box', styleTag: '2 Pivots + 2 Enganches + 2 Strikers' },
  '3-4-3': { title: '3-4-3 Total Wide Press', styleTag: 'High Back 3 + Wide Front Trident' },
  '4-3-2-1': { title: '4-3-2-1 Christmas Tree (Dual 10s)', styleTag: '3 Central Mids + 2 Narrow 10s' },
  '4-1-2-1-2': { title: '4-1-2-1-2 Narrow Tiki-Taka Diamond', styleTag: 'Tight Central Rondo' },
  '3-1-4-2': { title: '3-1-4-2 Deep Regista Anchor', styleTag: 'Quarterback #6 + Twin 8s + 2 STs' },
  '3-3-3-1': { title: '3-3-3-1 High-Octane Vertical', styleTag: '3-Man Press Wave Layers' },
  '4-2-4': { title: '4-2-4 All-Out Frontline Press', styleTag: '4-Attacker Blitzkrieg Frontline' },
  '5-2-2-1': { title: '5-2-2-1 Transition Trident', styleTag: 'Sweeper Back 5 + Counter Trident' },
  '3-2-2-3': { title: '3-2-2-3 Five-Lane Positional Attack', styleTag: 'Central 2-2 Box + 3 Forwards' },
  '4-3-1-2': { title: '4-3-1-2 Classic Enganche Playmaker', styleTag: 'Sacred #10 Behind Twin Strikers' },
'5-4-1': { title: '5-4-1 Ultra-Compact Low Block', styleTag: '5-Man Wall & Lone Counter Striker' },
'4-5-1': { title: '4-5-1 Midfield Lockdown Engine', styleTag: '5-Midfielder Press & Wing Traps' },
'3-4-1-2': { title: '3-4-1-2 Wingback Hybrid Diamond', styleTag: 'Playmaking #10 + Overlapping Wingbacks' },
'4-2-1-3': { title: '4-2-1-3 Modern Vertical Pivot', styleTag: 'Double Pivot + Free #10 + Wing Triad' },
};

export type MentalityType =
  | 'ULTRA_DEFENSIVE'
  | 'DEFENSIVE'
  | 'BALANCED'
  | 'ATTACKING'
  | 'ALL_OUT_ATTACK';

export type PassingStyleType = 'SHORT' | 'MIXED' | 'DIRECT';

export type PressingLineType =
  | 'LOW_BLOCK'
  | 'MID_BLOCK'
  | 'HIGH_LINE_TRAP'
  | 'GEGENPRESS';

export type BuildUpWidthType =
  | 'NARROW_MIDDLE'
  | 'BALANCED'
  | 'WIDE_OVERLOADS'
  | 'RELATIONIST_ONETWOS';

export type FullBackRoleType =
  | 'STAY_BACK_3'
  | 'OVERLAPPING'
  | 'INVERTED_MIDFIELD';

export type TacticalPhilosophyId =
  | 'POSITIONAL_PLAY'
  | 'FALSE_9_OVERLOAD'
  | 'GEGENPRESSING'
  | 'RELATIONISM'
  | 'ARTIFICIAL_TRANSITION'
  | 'INVERTED_REST_DEFENSE'
  | 'RELATIONAL_BOX'
  | 'LOW_BLOCK_COUNTER'
  | 'TOTAL_FLUIDITY'
  | 'BIELSA_VERTICAL_PRESS'
  | 'CATENACCIO_MODERNO'
  | 'CHRISTMAS_TREE_FLUIDITY'
  | 'WINGBACK_BOMBARDMENT'
  | 'DEEP_REGISTA_LAUNCHPAD'
  | 'HIGH_LINE_SWEEPER_TRAP'
  | 'DIAMOND_TIKITAKA_CAROUSEL'
  | 'CLASSIC_TWIN_STRIKER_DUO'
  | 'MIDFIELD_DIAMOND_PRESS_TRAP'
  | 'FRONT_FOUR_BLITZKRIEG'
  | 'LA_NUESTRA_ENGANCHE_10'
  | 'INZAGHI_INTER_CB_ROTATIONS'
  | 'DE_ZERBI_STUDS_BAIT'
  | 'SLOT_VERTICAL_REST_DEFENSE'
  | 'IRAOLA_CHAOS_SECOND_BALL'
  | 'ALONSO_DOUBLE_10_BOX'
  | 'SACCHI_25M_COMPACT_ZONE'
  | 'ANCELOTTI_ASYMMETRIC_DIAMOND'
  | 'SIMEONE_CHOLISMO_MID_BLOCK'
  | 'CRUYFF_343_DIAMOND_SWAP'
  | 'MOURINHO_DECOY_TRANSITION_TRAP'
  | 'FLICK_HALFWAY_HIGH_LINE'
  | 'FERGUSON_FLYING_WINGERS_442';

export type TacticalFatigueLoad = 'Low' | 'Moderate' | 'High' | 'Extreme';

export interface TacticalPhilosophySpec {
  id: TacticalPhilosophyId;
  number: number;
  name: string;
  shortName: string;
  subtitle: string;
  description: string;
  recommendedFormation: FormationName;
  defaultMentality: MentalityType;
  defaultPassing: PassingStyleType;
  defaultPressing: PressingLineType;
  defaultWidth: BuildUpWidthType;
  defaultFullBack: FullBackRoleType;
  tempoBoost: number;
  pressIntensity: number;
  fluidRoamFactor: number;
  inPossessionShape?: string;
  outOfPossessionTrigger?: string;
  keyPlayerRoles?: string;
  physicalFatigueLoad?: TacticalFatigueLoad;
  injuryRiskModPct?: number;
}

export const TACTICAL_PHILOSOPHIES: TacticalPhilosophySpec[] = [
  {
    id: 'POSITIONAL_PLAY',
    number: 1,
    name: 'Positional Play (Juego de Posición)',
    shortName: 'Juego de Posición',
    subtitle: '2026 Zone-Occupation & Half-Space Triangles',
    description:
      'Strict rational occupation of all 5 vertical lanes with patient third-man passing triangles and high possession control.',
    recommendedFormation: '4-3-3',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.05,
    pressIntensity: 1.15,
    fluidRoamFactor: 0.35,
  },
  {
    id: 'FALSE_9_OVERLOAD',
    number: 2,
    name: 'False-9 Half-Space Overload',
    shortName: 'False-9 Overload',
    subtitle: 'Dropping Center-Forward & Diagonal Winger Runs',
    description:
      'The center-forward drops deep into midfield to create a 4v3 numerical superiority while inside wingers knife diagonally behind the defense.',
    recommendedFormation: '4-3-3-F9',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.09,
    pressIntensity: 1.22,
    fluidRoamFactor: 0.65,
  },
  {
    id: 'GEGENPRESSING',
    number: 3,
    name: 'Gegenpressing (Heavy Metal Press)',
    shortName: 'Gegenpressing',
    subtitle: '6-Second Counter-Press & Vertical Chaos',
    description:
      'Relentless swarm pressing immediately upon losing possession, launching rapid vertical strikes before defenders recover.',
    recommendedFormation: '4-2-3-1',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'DIRECT',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'BALANCED',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.22,
    pressIntensity: 1.45,
    fluidRoamFactor: 0.45,
  },
  {
    id: 'RELATIONISM',
    number: 4,
    name: 'Relationism (Tilted Escadinhas)',
    shortName: 'Relationism',
    subtitle: 'Ball-Side Overloads & Diagonal Staircases',
    description:
      'Players gravitate toward the ball carrier to form diagonal staircases (escadinhas), one-two walls, and spontaneous tablas.',
    recommendedFormation: '4-2-2-2',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'MID_BLOCK',
    defaultWidth: 'RELATIONIST_ONETWOS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.12,
    pressIntensity: 1.1,
    fluidRoamFactor: 0.85,
  },
  {
    id: 'ARTIFICIAL_TRANSITION',
    number: 5,
    name: 'Artificial Transition (Bait & Surge)',
    shortName: 'Bait & Surge',
    subtitle: 'Lure the Opponent Press & Strike in 3 Passes',
    description:
      'Deliberately circulates deep to invite opponent pressure, then slices through with laser vertical through-balls into space.',
    recommendedFormation: '3-4-2-1',
    defaultMentality: 'BALANCED',
    defaultPassing: 'DIRECT',
    defaultPressing: 'MID_BLOCK',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.18,
    pressIntensity: 1.05,
    fluidRoamFactor: 0.4,
  },
  {
    id: 'INVERTED_REST_DEFENSE',
    number: 6,
    name: 'Inverted Full-Backs & 3-2-5 Rest Defense',
    shortName: '3-2-5 Rest Defense',
    subtitle: 'Full-Back Pivots & Five-Lane Attacking Line',
    description:
      'Full-backs step inside alongside the #6 to form a 3-2 shield against counters while 5 attackers pin the opposition backline.',
    recommendedFormation: '3-2-4-1',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.08,
    pressIntensity: 1.25,
    fluidRoamFactor: 0.5,
  },
  {
    id: 'RELATIONAL_BOX',
    number: 7,
    name: 'Relational Box Midfield (3-2-2-3)',
    shortName: 'Box Midfield 3-2-2-3',
    subtitle: 'Central Four-Man Box Overload',
    description:
      'Dominates the center of the pitch with two holding pivots and two dual #10 playmakers operating between the lines.',
    recommendedFormation: '3-2-2-3',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'MIXED',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.1,
    pressIntensity: 1.2,
    fluidRoamFactor: 0.55,
  },
  {
    id: 'LOW_BLOCK_COUNTER',
    number: 8,
    name: 'Low-Block Direct Counter (Park & Launch)',
    shortName: 'Low-Block Counter',
    subtitle: 'Compact Penalty-Box Fortress & Long Outlets',
    description:
      'Absorbs pressure with two disciplined banks in front of the box before launching lethal long balls to rapid forwards.',
    recommendedFormation: '5-3-2',
    defaultMentality: 'DEFENSIVE',
    defaultPassing: 'DIRECT',
    defaultPressing: 'LOW_BLOCK',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'STAY_BACK_3',
    tempoBoost: 1.14,
    pressIntensity: 0.85,
    fluidRoamFactor: 0.2,
  },
  {
    id: 'TOTAL_FLUIDITY',
    number: 9,
    name: 'Total Fluidity (Positionless Rotations)',
    shortName: 'Total Fluidity',
    subtitle: '2026 Total Football & Dynamic Interchanges',
    description:
      'Constant positional rotations between midfielders, wingers, and center-backs to pull markers out of shape.',
    recommendedFormation: '4-1-4-1',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'MIXED',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'RELATIONIST_ONETWOS',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.18,
    pressIntensity: 1.35,
    fluidRoamFactor: 0.95,
  },
  {
    id: 'BIELSA_VERTICAL_PRESS',
    number: 10,
    name: 'High-Octane Man-to-Man Vertical Press',
    shortName: 'Vertical Murderball',
    subtitle: 'Full-Pitch Man-Marking & Non-Stop Third-Man Sprints',
    description:
      'Relentless man-for-man pressing across every blade of grass with wave after wave of vertical overlaps and one-touch combinations.',
    recommendedFormation: '3-3-3-1',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'DIRECT',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.25,
    pressIntensity: 1.5,
    fluidRoamFactor: 0.6,
  },
  {
    id: 'CATENACCIO_MODERNO',
    number: 11,
    name: 'Catenaccio Moderno & Sweeper Counter',
    shortName: 'Catenaccio Moderno',
    subtitle: 'Iron Back-Five Padlock & Three-Pass Vertical Sting',
    description:
      'Seals central shooting lanes with an unbreakable five-man defensive bolt before springing a three-man transition trident.',
    recommendedFormation: '5-2-2-1',
    defaultMentality: 'DEFENSIVE',
    defaultPassing: 'DIRECT',
    defaultPressing: 'LOW_BLOCK',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'STAY_BACK_3',
    tempoBoost: 1.12,
    pressIntensity: 0.88,
    fluidRoamFactor: 0.25,
  },
  {
    id: 'CHRISTMAS_TREE_FLUIDITY',
    number: 12,
    name: 'Christmas Tree Dual-10 Fluidity',
    shortName: 'Christmas Tree Dual-10s',
    subtitle: 'Three-Man Midfield Core & Twin Playmaker Creators',
    description:
      'Packs the central spine with three technical midfielders shielding two roaming #10s who combine freely behind a clinical striker.',
    recommendedFormation: '4-3-2-1',
    defaultMentality: 'BALANCED',
    defaultPassing: 'SHORT',
    defaultPressing: 'MID_BLOCK',
    defaultWidth: 'RELATIONIST_ONETWOS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.07,
    pressIntensity: 1.08,
    fluidRoamFactor: 0.72,
  },
  {
    id: 'WINGBACK_BOMBARDMENT',
    number: 13,
    name: 'Wing-Back Touchline Bombardment',
    shortName: 'Wing-Back Bombard',
    subtitle: 'High-Volume Flank Overloads & Twin-Striker Crosses',
    description:
      'Stretches the opposition horizontally with marauding wing-backs delivering relentless cutbacks and crosses to a dual-striker partnership.',
    recommendedFormation: '3-5-2',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'MIXED',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.15,
    pressIntensity: 1.18,
    fluidRoamFactor: 0.42,
  },
  {
    id: 'DEEP_REGISTA_LAUNCHPAD',
    number: 14,
    name: 'Deep Regista Quarterback Launchpad',
    shortName: 'Regista Launchpad',
    subtitle: 'Deep-Lying Playmaker Orchestration & Diagonal Switches',
    description:
      'Funnel possession through a protected deep-lying Regista #6 who dictates tempo and sprays 45-yard passes to runners in stride.',
    recommendedFormation: '3-1-4-2',
    defaultMentality: 'BALANCED',
    defaultPassing: 'MIXED',
    defaultPressing: 'MID_BLOCK',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.08,
    pressIntensity: 1.06,
    fluidRoamFactor: 0.38,
  },
  {
    id: 'HIGH_LINE_SWEEPER_TRAP',
    number: 15,
    name: 'High-Line Offside Trap & Sweeper-Keeper',
    shortName: 'High-Line Offside Trap',
    subtitle: 'Halfway-Line Defensive Compression & Wide Trident Press',
    description:
      'Pushes the back three up toward the halfway circle to suffocate space, trapping opponents offside while the wide trident presses high.',
    recommendedFormation: '3-4-3',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.19,
    pressIntensity: 1.38,
    fluidRoamFactor: 0.5,
  },
  {
    id: 'DIAMOND_TIKITAKA_CAROUSEL',
    number: 16,
    name: 'Narrow Diamond Tiki-Taka Rondo',
    shortName: 'Diamond Tiki-Taka',
    subtitle: 'Hypnotic One-Touch Central Diamond Rondo',
    description:
      'Packs four technical midfielders into a tight central diamond to dizzy opponents with rapid one-touch rondo triangles through the middle.',
    recommendedFormation: '4-1-2-1-2',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.11,
    pressIntensity: 1.24,
    fluidRoamFactor: 0.68,
  },
  {
    id: 'CLASSIC_TWIN_STRIKER_DUO',
    number: 17,
    name: 'Classic Two-Striker Target & Poacher Duo',
    shortName: 'Twin-Striker Duo',
    subtitle: 'Big-Man / Little-Man Strike Partnership & Early Service',
    description:
      'Pairs a physical target forward with a lightning box poacher, supported by disciplined banks of four and early crossing.',
    recommendedFormation: '4-4-2',
    defaultMentality: 'BALANCED',
    defaultPassing: 'DIRECT',
    defaultPressing: 'MID_BLOCK',
    defaultWidth: 'BALANCED',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.13,
    pressIntensity: 1.1,
    fluidRoamFactor: 0.3,
  },
  {
    id: 'MIDFIELD_DIAMOND_PRESS_TRAP',
    number: 18,
    name: 'Midfield Diamond Counter-Pressing Trap',
    shortName: 'Diamond Press Trap',
    subtitle: 'Funnel Inside & Snap Shut the Central Trap',
    description:
      'Shows opponents inside into the congested midfield diamond where four ball-winners swarm and immediately release the front two.',
    recommendedFormation: '4-4-2-DIA',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'MIXED',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.16,
    pressIntensity: 1.36,
    fluidRoamFactor: 0.48,
  },
  {
    id: 'FRONT_FOUR_BLITZKRIEG',
    number: 19,
    name: 'Front-Four Blitzkrieg Overwhelm',
    shortName: 'Front-Four Blitz',
    subtitle: 'Four-Attacker Pinning & Ultra-Offensive Siege',
    description:
      'Pins the opposition back four man-for-man with two wingers and two center-forwards, turning every turnover into an instant goal chance.',
    recommendedFormation: '4-2-4',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'DIRECT',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.24,
    pressIntensity: 1.42,
    fluidRoamFactor: 0.52,
  },
  {
    id: 'LA_NUESTRA_ENGANCHE_10',
    number: 20,
    name: 'La Nuestra Enganche #10 Orchestration',
    shortName: 'Enganche #10 Maestro',
    subtitle: 'Sacred #10 Riquelme/Maradona Playmaker & Pause (La Pausa)',
    description:
      'Revolves around a classic #10 Enganche given total creative freedom to hold La Pausa and thread killer through-balls to twin strikers.',
    recommendedFormation: '4-3-1-2',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'MID_BLOCK',
    defaultWidth: 'RELATIONIST_ONETWOS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.09,
    pressIntensity: 1.12,
    fluidRoamFactor: 0.88,
    inPossessionShape: '2-3-1-2-2 with Free-Roaming Enganche #10',
    outOfPossessionTrigger: 'Mid-Block Funnel toward Central Shuttlers',
    keyPlayerRoles: 'Enganche #10 • Split Twin Strikers • Carrileros',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: 0,
  },
  {
    id: 'INZAGHI_INTER_CB_ROTATIONS',
    number: 21,
    name: 'Mobile Center-Back Overlapping Rotations (3-5-2)',
    shortName: 'Mobile CB Overlaps',
    subtitle: 'Overlapping Wide Center-Backs & Dropping Regista Pivot',
    description:
      'Wide center-backs overlap into the penalty box like auxiliary wingers while the deep-lying Regista drops between the remaining defenders to preserve rest-defense.',
    recommendedFormation: '3-5-2',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'MIXED',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.15,
    pressIntensity: 1.22,
    fluidRoamFactor: 0.78,
    inPossessionShape: '2-1-4-3 with Wide CB Underlaps & Regista Drop',
    outOfPossessionTrigger: '5-3-2 Compact Zonal Block & Wing-Back Press Jump',
    keyPlayerRoles: 'Marauding Wide CBs • Dropping Regista #6 • Twin Strikers',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 2,
  },
  {
    id: 'DE_ZERBI_STUDS_BAIT',
    number: 22,
    name: 'Bait-the-Press Studs-On-Ball Build-Up (4-2-4)',
    shortName: 'Studs-On-Ball Bait',
    subtitle: '18-Yard Box Studs-On-Ball Pause & Vertical Third-Man Slice',
    description:
      'Center-backs and goalkeeper hold the ball under their studs inside the 18-yard box to draw 6 opponent pressers in, then slice a vertical third-man pass into the front four.',
    recommendedFormation: '4-2-4',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.16,
    pressIntensity: 1.24,
    fluidRoamFactor: 0.62,
    inPossessionShape: '2-4-4 Deep Box Build-Up into Vertical 4-Man Frontline',
    outOfPossessionTrigger: 'Immediate Man-Oriented Counter-Press on Turnover',
    keyPlayerRoles: 'Press-Baiting CBs • Double-Pivot Wall Passers • Dropping CF',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: 1,
  },
  {
    id: 'SLOT_VERTICAL_REST_DEFENSE',
    number: 23,
    name: 'Slot Controlled Vertical Rest-Defense (4-2-3-1)',
    shortName: 'Slot Vertical Control',
    subtitle: 'Patient Double-Pivot Baiting & Locked 3+2 Rest-Defense Shield',
    description:
      'Combines patient double-pivot circulation to bait the first pressing line with explosive half-space cutbacks while keeping a locked 3+2 rest-defense shield against counters.',
    recommendedFormation: '4-2-3-1',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.12,
    pressIntensity: 1.2,
    fluidRoamFactor: 0.52,
    inPossessionShape: '3-2-4-1 with Inverted Full-Back & Half-Space #10',
    outOfPossessionTrigger: '4-2-4 High Curve Press Blocking Central Pivot',
    keyPlayerRoles: 'Tempo Double Pivot • Half-Space #10 • Inside Wingers',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: -2,
  },
  {
    id: 'IRAOLA_CHAOS_SECOND_BALL',
    number: 24,
    name: 'Iraola / Bournemouth Chaos Second-Ball Wave (4-2-3-1)',
    shortName: 'Iraola Chaos Wave',
    subtitle: 'Intentional Channel Traps & 50/50 Final-Third Second Balls',
    description:
      'Rejects sterile sideways passes by firing intentional channel passes into pressing traps to win 50/50 second balls in the opponent final third and shoot within 5 seconds.',
    recommendedFormation: '4-2-3-1',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'DIRECT',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.23,
    pressIntensity: 1.44,
    fluidRoamFactor: 0.56,
    inPossessionShape: '2-2-5-1 Direct Channel Surge & 4-Man Rebound Pack',
    outOfPossessionTrigger: 'Full-Throttle Touchline Trap on First Backward Pass',
    keyPlayerRoles: 'Second-Ball Hunter #8 • Pressing #10 • Channel Sprinter #9',
    physicalFatigueLoad: 'Extreme',
    injuryRiskModPct: 4,
  },
  {
    id: 'ALONSO_DOUBLE_10_BOX',
    number: 25,
    name: 'Double-10 Narrow Half-Space Box (3-4-2-1)',
    shortName: 'Double-10 Half-Space Box',
    subtitle: 'Twin #10s Within 15 Yards & Touchline Wing-Back Cutbacks',
    description:
      'Twin #10 playmakers operate within 15 yards of each other above a granite double pivot, pulling narrow defenses apart before releasing flying wing-backs hugging the chalk.',
    recommendedFormation: '3-4-2-1',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.14,
    pressIntensity: 1.26,
    fluidRoamFactor: 0.68,
    inPossessionShape: '3-2-4-1 Asymmetric Half-Space Box & Chalk Wing-Backs',
    outOfPossessionTrigger: '5-2-3 Mid-to-High Press Funneling Wide',
    keyPlayerRoles: 'Twin Half-Space #10s • Metronome #6 • Touchline Wing-Backs',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: 0,
  },
  {
    id: 'SACCHI_25M_COMPACT_ZONE',
    number: 26,
    name: '25-Meter Compact Horizontal Zone Press (4-4-2)',
    shortName: '25m Compact Zone Press',
    subtitle: '25-Meter Vertical Team Length & Synchronized Offside Trap',
    description:
      'Locks the distance between the twin strikers and center-backs strictly under 25 meters, moving as a single synchronized accordion block with a ruthless offside trap.',
    recommendedFormation: '4-4-2',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'MIXED',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.18,
    pressIntensity: 1.4,
    fluidRoamFactor: 0.44,
    inPossessionShape: '4-4-2 Short-Distance Support Triangles (<25m Length)',
    outOfPossessionTrigger: 'Collective Step-Up Offside Trap on Any Ball Pause',
    keyPlayerRoles: 'Offside Marshal CB • Box-to-Box Twin 8s • Pressing Front Two',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 3,
  },
  {
    id: 'ANCELOTTI_ASYMMETRIC_DIAMOND',
    number: 27,
    name: 'Asymmetric Left-Overload Diamond (4-3-1-2)',
    shortName: 'Asymmetric Left Overload',
    subtitle: 'Left-Sided Relational Triangle & Box-Crashing #10 Striker',
    description:
      'Tilts creative playmakers to the left wing in a free-roaming relational triangle while an athletic #10 attacks the penalty spot like a center-forward.',
    recommendedFormation: '4-3-1-2',
    defaultMentality: 'ATTACKING',
    defaultPassing: 'MIXED',
    defaultPressing: 'MID_BLOCK',
    defaultWidth: 'RELATIONIST_ONETWOS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.13,
    pressIntensity: 1.14,
    fluidRoamFactor: 0.86,
    inPossessionShape: 'Asymmetric 4-3-1-2 with Left-Flank 4-Man Overload',
    outOfPossessionTrigger: '4-4-2 Disciplined Mid-Block into 3-Pass Counter',
    keyPlayerRoles: 'Box-Crashing #10 • Left-Drifting Forward • Deep Quarterback #8',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: -1,
  },
  {
    id: 'SIMEONE_CHOLISMO_MID_BLOCK',
    number: 28,
    name: 'Iron-Discipline 4-4-2 Narrow Mid-Block Vice',
    shortName: 'Iron-Block 4-4-2',
    subtitle: 'Unbreakable Two-Bank Vice & Two-Striker Counter Sting',
    description:
      'Compresses central corridors with two ultra-narrow banks of four, forcing opponents toward the touchline vice before springing lethal two-striker vertical counter-combinations.',
    recommendedFormation: '4-4-2',
    defaultMentality: 'DEFENSIVE',
    defaultPassing: 'DIRECT',
    defaultPressing: 'LOW_BLOCK',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'STAY_BACK_3',
    tempoBoost: 1.14,
    pressIntensity: 1.15,
    fluidRoamFactor: 0.28,
    inPossessionShape: '4-4-2 Vertical Counter Launch to Twin Strikers',
    outOfPossessionTrigger: 'Touchline Vice Trap when Ball Reaches Wide Full-Back',
    keyPlayerRoles: 'Warrior CB Duo • Narrow Wide Workhorses • Counter Strike Pair',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 1,
  },
  {
    id: 'CRUYFF_343_DIAMOND_SWAP',
    number: 29,
    name: '3-4-3 Diamond Total Positional Swap',
    shortName: 'Total 3-4-3 Diamond',
    subtitle: 'Total Football Diamond Triangles & Continuous Zone Swaps',
    description:
      'Constructs a geometry of interlocking midfield triangles in a 3-4-3 diamond where wingers, inside midfielders, and the sweeper continuously interchange zones.',
    recommendedFormation: '3-4-3',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'SHORT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'INVERTED_MIDFIELD',
    tempoBoost: 1.17,
    pressIntensity: 1.32,
    fluidRoamFactor: 0.94,
    inPossessionShape: '3-1-2-1-3 Total Football Interlocking Diamond Grid',
    outOfPossessionTrigger: '6-Second High Possession Recovery Swarm',
    keyPlayerRoles: 'Ball-Playing Libero • Diamond #4 Pivot • Chalk-Hugging Wingers',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 2,
  },
  {
    id: 'MOURINHO_DECOY_TRANSITION_TRAP',
    number: 30,
    name: 'Masterclass Decoy Low-Block Transition Trap',
    shortName: 'Decoy Transition Trap',
    subtitle: 'Fortified Mid-Low Block & 4-Second Split-Forward Counter',
    description:
      'Lures opponents into over-committing their full-backs against a disciplined block while leaving 2 split forwards on the halfway line to punish turnovers in 4 seconds.',
    recommendedFormation: '4-3-1-2',
    defaultMentality: 'DEFENSIVE',
    defaultPassing: 'DIRECT',
    defaultPressing: 'LOW_BLOCK',
    defaultWidth: 'NARROW_MIDDLE',
    defaultFullBack: 'STAY_BACK_3',
    tempoBoost: 1.17,
    pressIntensity: 0.92,
    fluidRoamFactor: 0.32,
    inPossessionShape: '4-3-1-2 Direct Vertical Launch into Half-Space Channels',
    outOfPossessionTrigger: 'Box-Edge Interception into Immediate Long Outlet',
    keyPlayerRoles: 'Destroyer #6 • Transition #10 • Split Channel Strikers',
    physicalFatigueLoad: 'Low',
    injuryRiskModPct: -3,
  },
  {
    id: 'FLICK_HALFWAY_HIGH_LINE',
    number: 31,
    name: 'High-Line Halfway Offside Trap & 6-Man Box Crash',
    shortName: 'Halfway High-Line Trap',
    subtitle: 'Defensive Line on Halfway Circle & Relentless Vertical Siege',
    description:
      'Stations the four-man defensive line right on the halfway circle to trap opponents offside 10+ times a match while crashing 6 attackers into the penalty area.',
    recommendedFormation: '4-2-3-1',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'DIRECT',
    defaultPressing: 'GEGENPRESS',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.25,
    pressIntensity: 1.48,
    fluidRoamFactor: 0.58,
    inPossessionShape: '2-2-6 Ultra-High Halfway Line & 6-Man Penalty Box Crash',
    outOfPossessionTrigger: 'Halfway-Line Step-Up Offside Trap + Sweeper-Keeper',
    keyPlayerRoles: 'Sweeper-Keeper • Recovery Sprinter CBs • Raumdeuter #10',
    physicalFatigueLoad: 'Extreme',
    injuryRiskModPct: 5,
  },
  {
    id: 'FERGUSON_FLYING_WINGERS_442',
    number: 32,
    name: 'Classic 90s Flying Wingers & Late Box-to-Box Overlap (4-4-2)',
    shortName: '90s Flying Wingers',
    subtitle: 'Touchline-Hugging Wingers, Full-Back Overlaps & Fergie Time',
    description:
      'Blasts opponents wide with fearless touchline wingers and overlapping full-backs whipping early driven crosses to dual strikers and a late-arriving central midfielder.',
    recommendedFormation: '4-4-2',
    defaultMentality: 'ALL_OUT_ATTACK',
    defaultPassing: 'DIRECT',
    defaultPressing: 'HIGH_LINE_TRAP',
    defaultWidth: 'WIDE_OVERLOADS',
    defaultFullBack: 'OVERLAPPING',
    tempoBoost: 1.2,
    pressIntensity: 1.28,
    fluidRoamFactor: 0.48,
    inPossessionShape: '2-2-4-2 with Overlapping Full-Backs & Flying Wingers',
    outOfPossessionTrigger: 'Relentless Flank Press & Quick Switch Counter',
    keyPlayerRoles: 'Whipped-Cross Wingers • Box-to-Box Captain • Complementary ST Duo',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 2,
  },
];

const DEFAULT_TACTICAL_BLUEPRINTS: Record<
  number,
  {
    inPossessionShape: string;
    outOfPossessionTrigger: string;
    keyPlayerRoles: string;
    physicalFatigueLoad: TacticalFatigueLoad;
    injuryRiskModPct: number;
  }
> = {
  1: {
    inPossessionShape: '3-2-5 Five-Lane Positional Grid & Half-Space Triangles',
    outOfPossessionTrigger: '6-Second High Zone Press on Loss of Ball',
    keyPlayerRoles: 'Inverted Full-Back • Single Pivot #6 • Half-Space #8s',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: -1,
  },
  2: {
    inPossessionShape: '4-3-3 with Dropping False-9 Creating 4v3 Midfield Diamond',
    outOfPossessionTrigger: 'High Curve Press Forcing Long Goalkeeper Kicks',
    keyPlayerRoles: 'False-9 Playmaker • Diagonal Inside Forwards • Tiki-Taka #8',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: 0,
  },
  3: {
    inPossessionShape: '2-3-5 High-Tempo Vertical Surge & Overlapping Full-Backs',
    outOfPossessionTrigger: 'Immediate 3-Man Hunting Pack Swarm (<6 Seconds)',
    keyPlayerRoles: 'Counter-Press Trigger #8 • Pressing Forward • Express Full-Backs',
    physicalFatigueLoad: 'Extreme',
    injuryRiskModPct: 5,
  },
  4: {
    inPossessionShape: 'Tilted Ball-Side Overload (Escadinhas Diagonal Staircase)',
    outOfPossessionTrigger: 'Compact Ball-Side Cluster & Immediate 1-2 Break',
    keyPlayerRoles: 'Relationist Combiners • Roaming Enganches • Flair Wingers',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: 0,
  },
  5: {
    inPossessionShape: '3-4-2-1 Deep Press-Baiting into 3-Pass Vertical Launch',
    outOfPossessionTrigger: 'Mid-Block Trap Inviting Opponent Forward',
    keyPlayerRoles: 'Quarterback CB • Double-Pivot Baiters • Line-Ghost Strikers',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: -1,
  },
  6: {
    inPossessionShape: '3-2-5 Locked Rest-Defense Shield & Five-Lane Pinning',
    outOfPossessionTrigger: 'Instant Rest-Defense Compression Blocking Counters',
    keyPlayerRoles: 'Inverted Full-Back Pivot • Anchor #6 • Touchline Wingers',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: -1,
  },
  7: {
    inPossessionShape: '3-2-2-3 Central Four-Man Box Overload',
    outOfPossessionTrigger: 'High Central Box Press Suffocating Opponent #6',
    keyPlayerRoles: 'Dual #6 Holding Pivots • Twin #10 Creators • Poacher #9',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 1,
  },
  8: {
    inPossessionShape: '5-3-2 Direct Route-One Outlet to Rapid Strike Duo',
    outOfPossessionTrigger: '18-Yard Penalty Box Fortress & Shot-Block Wall',
    keyPlayerRoles: 'Aerial Fortress CBs • Long-Distro GK • Speed Demon Strikers',
    physicalFatigueLoad: 'Low',
    injuryRiskModPct: -3,
  },
  9: {
    inPossessionShape: 'Positionless 4-1-4-1 Continuous Zone Interchanges',
    outOfPossessionTrigger: 'Swarming Multi-Directional Counter-Press',
    keyPlayerRoles: 'Roaming Total-Footballers • Tempo Metronome • Fluid Wingers',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 3,
  },
  10: {
    inPossessionShape: '3-3-3-1 Non-Stop Third-Man Vertical Sprint Waves',
    outOfPossessionTrigger: 'Full-Pitch Man-to-Man Marking Across All 10 Outfielders',
    keyPlayerRoles: 'Marathon B2B Engines • Man-Mark Defenders • Vertical Wingers',
    physicalFatigueLoad: 'Extreme',
    injuryRiskModPct: 6,
  },
  11: {
    inPossessionShape: '5-2-2-1 Sweeper Launch into 3-Man Counter Trident',
    outOfPossessionTrigger: 'Iron Back-Five Padlock Sealing Central Lanes',
    keyPlayerRoles: 'Libero Sweeper CB • Double Destroyers • Counter Trident',
    physicalFatigueLoad: 'Low',
    injuryRiskModPct: -3,
  },
  12: {
    inPossessionShape: '4-3-2-1 Christmas Tree Spine & Twin Roaming #10s',
    outOfPossessionTrigger: 'Compact Three-Man Midfield Shield & Full-Back Cover',
    keyPlayerRoles: 'Regista #6 • Twin Creative #10s • Complete Striker #9',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: -1,
  },
  13: {
    inPossessionShape: '3-5-2 High-Volume Flank Overloads & Early Crosses',
    outOfPossessionTrigger: 'Wing-Back Pinning & Second-Ball Box Recovery',
    keyPlayerRoles: 'Express Wing-Backs • Target-Man Aerial Hammer • Poacher',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 2,
  },
  14: {
    inPossessionShape: '3-1-4-2 Deep Regista Quarterback Diagonal Switches',
    outOfPossessionTrigger: 'Protected Anchor Shield & Mid-Block Interception',
    keyPlayerRoles: 'Deep-Lying Regista #6 • Wide Shuttlers • Twin Strikers',
    physicalFatigueLoad: 'Low',
    injuryRiskModPct: -2,
  },
  15: {
    inPossessionShape: '3-4-3 High Back-Three & Wide Trident Pinning',
    outOfPossessionTrigger: 'Halfway-Line Offside Trap & Sweeper-Keeper Rush',
    keyPlayerRoles: 'Sweeper-Keeper • Offside Trap Marshal • Wide Press Trident',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 3,
  },
  16: {
    inPossessionShape: '4-1-2-1-2 Hypnotic One-Touch Central Diamond Rondo',
    outOfPossessionTrigger: 'Immediate Central Diamond Collapse on Ball Carrier',
    keyPlayerRoles: 'Tiki-Taka Diamond Quartet • Overlapping Full-Backs • Split STs',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: 0,
  },
  17: {
    inPossessionShape: '4-4-2 Two Banks of Four & Target/Poacher Strike Duo',
    outOfPossessionTrigger: 'Disciplined Zonal 4-4-2 Mid-Block & Early Clearances',
    keyPlayerRoles: 'Target-Man #9 • Fox-in-Box Poacher • Crossing Wingers',
    physicalFatigueLoad: 'Moderate',
    injuryRiskModPct: 0,
  },
  18: {
    inPossessionShape: '4-4-2 Narrow Diamond Vertical Combination Break',
    outOfPossessionTrigger: 'Funnel Inside into 4-Man Midfield Diamond Trap',
    keyPlayerRoles: 'Ball-Winning Destroyer #6 • Shuttler #8s • Counter CAM',
    physicalFatigueLoad: 'High',
    injuryRiskModPct: 2,
  },
  19: {
    inPossessionShape: '4-2-4 Four-Attacker Frontline Pinning & Instant Shots',
    outOfPossessionTrigger: '4-Man Frontline Press on Opponent Center-Backs',
    keyPlayerRoles: 'Twin Center-Forwards • Explosive Wingers • Box-to-Box Pivots',
    physicalFatigueLoad: 'Extreme',
    injuryRiskModPct: 4,
  },
};

TACTICAL_PHILOSOPHIES.forEach((phil) => {
  const def = DEFAULT_TACTICAL_BLUEPRINTS[phil.number];
  if (def) {
    phil.inPossessionShape = phil.inPossessionShape || def.inPossessionShape;
    phil.outOfPossessionTrigger =
      phil.outOfPossessionTrigger || def.outOfPossessionTrigger;
    phil.keyPlayerRoles = phil.keyPlayerRoles || def.keyPlayerRoles;
    phil.physicalFatigueLoad =
      phil.physicalFatigueLoad || def.physicalFatigueLoad;
    phil.injuryRiskModPct =
      phil.injuryRiskModPct !== undefined
        ? phil.injuryRiskModPct
        : def.injuryRiskModPct;
  }
});

export const TACTICAL_PHILOSOPHIES_2026 = TACTICAL_PHILOSOPHIES;

export type LogoShape =
  | 'HEATER'
  | 'ROUNDEL'
  | 'HEXAGON'
  | 'LOZENGE'
  | 'CROWNED'
  | 'FORTRESS'
  | 'LAUREL'
  | 'SCALLOPED'
  | 'HERALDIC_SCROLL'
  | 'CHEVRON_CREST'
  | 'OVAL_SCUDETTO'
  | 'STARBURST';

export type LogoSymbol =
  | 'DRAGON'
  | 'LION'
  | 'EAGLE'
  | 'COBRA'
  | 'BULL'
  | 'PHOENIX'
  | 'LONGSHIP'
  | 'KNIGHT'
  | 'SUNBURST'
  | 'THUNDERBOLT'
  | 'CASTLE'
  | 'TRIDENT'
  | 'WOLF'
  | 'PEGASUS'
  | 'KABUTO'
  | 'CRESCENT'
  | 'TIGER'
  | 'MOUNTAIN'
  | 'ANVIL'
  | 'OAK'
  | 'CROWN'
  | 'COMPASS'
  | 'CYBER_VISOR'
  | 'FALCON_SUN';

export type CoachArchetype =
  | CoachFashionStyleId
  | 'TRACKSUIT_TACTICIAN'
  | 'TAILORED_GAFFER'
  | 'PUFFER_PROFESSOR'
  | 'ANIMATED_PASIONISTA'
  | 'VEST_CAP_STRATEGIST';

export type CoachAnimState =
  | 'PACING'
  | 'POINTING'
  | 'SHOUTING'
  | 'CELEBRATING'
  | 'FRUSTRATED'
  | 'GALAXY_BRAIN'
  | 'BOTTLE_KICK'
  | 'VAR_SIGNAL';

export type GoalCelebrationId = string;

export type StadiumAmbienceId =
  | 'ULTRAS_CURVA_DRUMS'
  | 'VIKING_THUNDER_CLAP'
  | 'SAMBA_BATUCADA'
  | 'IMPERIAL_GONG_BRASS'
  | 'BRITISH_TERRACE_ROAR'
  | 'CYBER_SYNTH_PULSE';

export interface ClubLoreSpec {
  foundedYear: number;
  heritageSymbolism: string;
  landmarkName?: string;
  culturalSymbol?: string;
  backgroundStory: string;
  derbyRivalName: string;
  supportersGroupName: string;
  poetLaureateName: string;
  poemTitle: string;
  poemLines: [string, string, string, string];
  ambienceProfile: StadiumAmbienceId;
  ambienceLabel: string;
  defaultCelebration: GoalCelebrationId;
}

export interface GoalCelebrationSpec {
  id: GoalCelebrationId;
  number?: number;
  category?: string;
  name: string;
  shortName: string;
  badge: string;
  description: string;
  choreographyTag: string;
}

export const GOAL_CELEBRATION_CATALOG: GoalCelebrationSpec[] =
  STICKMAN_100_CELEBRATIONS;

export interface StadiumAmbienceSpec {
  id: StadiumAmbienceId;
  name: string;
  shortName: string;
  cultureTag: string;
  description: string;
  accentColor: string;
}

export const STADIUM_AMBIENCE_CATALOG: StadiumAmbienceSpec[] = [
  {
    id: 'ULTRAS_CURVA_DRUMS',
    name: 'Ultras Curva Drums & Brass Horns',
    shortName: 'Curva Drums',
    cultureTag: 'Continental Tifo Cauldron',
    description: 'Relentless double-kick curva timpani, snare rolls, and echoing brass air-horns.',
    accentColor: '#ef4444',
  },
  {
    id: 'VIKING_THUNDER_CLAP',
    name: 'Thunderous Nordic Viking Clap',
    shortName: 'Viking Clap',
    cultureTag: 'Fjord Fortress Boom',
    description: 'Accelerating stadium-wide synchronized boom-CLAP resonance with deep war-horn swells.',
    accentColor: '#38bdf8',
  },
  {
    id: 'SAMBA_BATUCADA',
    name: 'Samba Carnival Batucada Groove',
    shortName: 'Samba Batucada',
    cultureTag: 'Joga Bonito Fiesta',
    description: 'Syncopated surdo bass drums, agogô bells, and joyful whistle rhythms in the stands.',
    accentColor: '#facc15',
  },
  {
    id: 'IMPERIAL_GONG_BRASS',
    name: 'Imperial Dynasty Gong & Festival Drums',
    shortName: 'Imperial Drums',
    cultureTag: 'Golden Dragon Citadel',
    description: 'Heroic bronze gong strikes paired with rolling ceremonial festival percussion.',
    accentColor: '#f59e0b',
  },
  {
    id: 'BRITISH_TERRACE_ROAR',
    name: 'Classic British Terrace Roar & Chants',
    shortName: 'Terrace Roar',
    cultureTag: 'Floodlight Heritage',
    description: 'Rolling four-side stadium vocal swells, rhythmic handclaps, and snare cadence.',
    accentColor: '#10b981',
  },
  {
    id: 'CYBER_SYNTH_PULSE',
    name: 'Cyber Arena Neon Synth & Sub-Bass',
    shortName: 'Cyber Arena Pulse',
    cultureTag: '2026 Futuristic Dome',
    description: 'Thumping stadium sub-bass arpeggios and electric laser-crowd risers.',
    accentColor: '#a855f7',
  },
];

export interface FanMusicTrackSpec {
  id: string;
  number: number;
  title: string;
  artist: string;
  genre: string;
  bpm: number;
  durationSec: number;
  accentColor: string;
  assetUrl: string;
  energyRating: string;
  keyAndProgression: string;
  beatAndLoopStructure: string;
  bars1To4GrooveBuild: string;
  bars5To8ChorusDrop: string;
  drumPattern: string;
  signatureHook: string;
  instrumentationTags: string[];
  productionBlueprint: string;
  unityTheme: string;
  chorusVerse: string;
  vibeQuote: string;
  rootFreq: number;
  scaleNotes: number[];
  rhythmPattern: number[];
}

export const FAN_MUSIC_LIBRARY: FanMusicTrackSpec[] = JUKEBOX_TRACKS.map(
  (trk, idx) => ({
    ...trk,
    rootFreq:
      [
        261.63, // #1 C Major
        174.61, // #2 F Major
        164.81, // #3 E Minor
        146.83, // #4 D Major
        146.83, // #5 D Minor -> D Major
        220.0, // #6 A Major
        220.0, // #7 A Minor / C Major
        196.0, // #8 G Major
        130.81, // #9 C Minor Dorian Funk
        261.63, // #10 C Major
        185.0, // #11 F# Minor / D Major
        164.81, // #12 E Phrygian
        196.0, // #13 G Minor
        130.81, // #14 C Minor
        246.94, // #15 B Minor
        220.0, // #16 A Minor
        146.83, // #17 D Minor
        130.81, // #18 C Minor
        174.61, // #19 F Minor
        261.63, // #20 C Major Finale
      ][idx] || 261.63,
    scaleNotes: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25],
    rhythmPattern: [1, 0, 1, 1, 0, 1, 1, 0],
  }),
);

export type AchievementCategoryId =
  | 'MATCHDAY'
  | 'TACTICS_2026'
  | 'SILVERWARE'
  | 'ECONOMY_SQUAD'
  | 'UNITY_CULTURE';

export const ACHIEVEMENT_CATEGORY_LABELS: Record<
  AchievementCategoryId,
  { label: string; shortLabel: string; rangeLabel: string; icon: string }
> = {
  MATCHDAY: {
    label: '1–20: Matchday & Victory Milestones',
    shortLabel: '1–20 Matchday',
    rangeLabel: '#1–#20',
    icon: '⚽',
  },
  TACTICS_2026: {
    label: '21–40: 2026 Tactical Masterclasses',
    shortLabel: '21–40 Tactics',
    rangeLabel: '#21–#40',
    icon: '🧠',
  },
  SILVERWARE: {
    label: '41–60: Cup, League & Dynasty Silverware',
    shortLabel: '41–60 Silverware',
    rangeLabel: '#41–#60',
    icon: '🏆',
  },
  ECONOMY_SQUAD: {
    label: '61–80: Squad Building, Training & Economy Grind',
    shortLabel: '61–80 Economy',
    rangeLabel: '#61–#80',
    icon: '💎',
  },
  UNITY_CULTURE: {
    label: '81–120: Global Unity, Legend RPG, Social & Stickman Culture',
    shortLabel: '81–120 Unity & Lore',
    rangeLabel: '#81–#120',
    icon: '🌍',
  },
};

export interface ManagerAchievementSpec {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  icon: string;
  category: AchievementCategoryId;
  rewardCredits: number;
  rewardScore: number;
  targetValue: number;
}

const RAW_100_ACHIEVEMENTS: Array<
  Omit<ManagerAchievementSpec, 'number'>
> = [
    // ================= 1–20: MATCHDAY & VICTORY MILESTONES =================
    {
      id: 'ACH_FIRST_WIN',
      title: 'Touchline Debutant',
      subtitle: 'Win your very first official match in command of your club.',
      icon: '🏆',
      category: 'MATCHDAY',
      rewardCredits: 100,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_WIN_3',
      title: 'Three-Point Rhythm',
      subtitle: 'Secure 3 match victories across your managerial career.',
      icon: '🔥',
      category: 'MATCHDAY',
      rewardCredits: 150,
      rewardScore: 200,
      targetValue: 3,
    },
    {
      id: 'ACH_WIN_5',
      title: 'Five-Star Gaffer',
      subtitle: 'Win 5 official matches across League and Cup competitions.',
      icon: '⭐',
      category: 'MATCHDAY',
      rewardCredits: 200,
      rewardScore: 250,
      targetValue: 5,
    },
    {
      id: 'ACH_WIN_10',
      title: 'Ten-Win Tactician',
      subtitle: 'Reach 10 career victories on the touchline.',
      icon: '🎖️',
      category: 'MATCHDAY',
      rewardCredits: 300,
      rewardScore: 350,
      targetValue: 10,
    },
    {
      id: 'ACH_WIN_25',
      title: 'Silver Jubilee Manager',
      subtitle: 'Command your squad to 25 career victories.',
      icon: '🏅',
      category: 'MATCHDAY',
      rewardCredits: 500,
      rewardScore: 500,
      targetValue: 25,
    },
    {
      id: 'ACH_WIN_50',
      title: 'Half-Century Boss',
      subtitle: 'Achieve 50 total match victories in club history.',
      icon: '👑',
      category: 'MATCHDAY',
      rewardCredits: 800,
      rewardScore: 800,
      targetValue: 50,
    },
    {
      id: 'ACH_WIN_100',
      title: 'Centurion of the Touchline',
      subtitle: 'Win 100 career matches as an immortal football manager.',
      icon: '🐐',
      category: 'MATCHDAY',
      rewardCredits: 1500,
      rewardScore: 1500,
      targetValue: 100,
    },
    {
      id: 'ACH_CLEAN_SHEET',
      title: 'Padlocked Fortress',
      subtitle: 'Keep a clean sheet (0 goals conceded) in a match victory.',
      icon: '🧱',
      category: 'MATCHDAY',
      rewardCredits: 120,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_CLEAN_SHEET_5',
      title: 'Iron Curtain Backline',
      subtitle: 'Record 5 clean-sheet victories with your defense and goalkeeper.',
      icon: '🛡️',
      category: 'MATCHDAY',
      rewardCredits: 250,
      rewardScore: 300,
      targetValue: 5,
    },
    {
      id: 'ACH_CLEAN_SHEET_10',
      title: 'Minister of Defense',
      subtitle: 'Achieve 10 career shutout victories across all competitions.',
      icon: '🔒',
      category: 'MATCHDAY',
      rewardCredits: 400,
      rewardScore: 450,
      targetValue: 10,
    },
    {
      id: 'ACH_GOAL_FEST',
      title: 'Heavy Metal Goal Machine',
      subtitle: 'Score 3 or more goals in a single match.',
      icon: '⚽',
      category: 'MATCHDAY',
      rewardCredits: 150,
      rewardScore: 220,
      targetValue: 3,
    },
    {
      id: 'ACH_FOUR_GOAL_BLITZ',
      title: 'Four-Goal Floodlight Blitz',
      subtitle: 'Score 4 or more goals in a single matchday.',
      icon: '🚀',
      category: 'MATCHDAY',
      rewardCredits: 250,
      rewardScore: 300,
      targetValue: 4,
    },
    {
      id: 'ACH_FIVE_GOAL_RIOT',
      title: 'Manita Five-Goal Masterpiece',
      subtitle: 'Net 5 or more goals in a single match performance.',
      icon: '💥',
      category: 'MATCHDAY',
      rewardCredits: 400,
      rewardScore: 450,
      targetValue: 5,
    },
    {
      id: 'ACH_TEN_GOALS',
      title: 'Golden Boot Campaign (10 Goals)',
      subtitle: 'Score 10 cumulative goals across your managerial career.',
      icon: '👟',
      category: 'MATCHDAY',
      rewardCredits: 200,
      rewardScore: 250,
      targetValue: 10,
    },
    {
      id: 'ACH_GOALS_25',
      title: ' clinical Strike Force (25 Goals)',
      subtitle: 'Score 25 cumulative goals across your managerial career.',
      icon: '🎯',
      category: 'MATCHDAY',
      rewardCredits: 350,
      rewardScore: 400,
      targetValue: 25,
    },
    {
      id: 'ACH_GOALS_50',
      title: 'Fifty-Goal Fireworks',
      subtitle: 'Reach 50 cumulative team goals scored.',
      icon: '🎇',
      category: 'MATCHDAY',
      rewardCredits: 600,
      rewardScore: 650,
      targetValue: 50,
    },
    {
      id: 'ACH_GOALS_100',
      title: '100-Goal Dynasty Attack',
      subtitle: 'Score 100 cumulative goals across all seasons.',
      icon: '🌟',
      category: 'MATCHDAY',
      rewardCredits: 1200,
      rewardScore: 1200,
      targetValue: 100,
    },
    {
      id: 'ACH_UNBEATEN_3',
      title: 'Momentum Builder',
      subtitle: 'Go 3 consecutive matches unbeaten (Wins or Draws).',
      icon: '📈',
      category: 'MATCHDAY',
      rewardCredits: 150,
      rewardScore: 200,
      targetValue: 3,
    },
    {
      id: 'ACH_UNBEATEN_5',
      title: 'Unbreakable Form Streak',
      subtitle: 'Go 5 consecutive matches without tasting defeat.',
      icon: '⚡',
      category: 'MATCHDAY',
      rewardCredits: 250,
      rewardScore: 320,
      targetValue: 5,
    },
    {
      id: 'ACH_UNBEATEN_10',
      title: 'The Invincibles Run',
      subtitle: 'Achieve a 10-match unbeaten streak in your managerial career.',
      icon: '🔱',
      category: 'MATCHDAY',
      rewardCredits: 500,
      rewardScore: 600,
      targetValue: 10,
    },

    // ================= 21–40: 2026 TACTICAL MASTERCLASSES =================
    {
      id: 'ACH_FMT_433',
      title: '4-3-3 Wing Overload Master',
      subtitle: 'Win a match deploying the classic 4-3-3 formation.',
      icon: '📐',
      category: 'TACTICS_2026',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_FMT_4231',
      title: '4-2-3-1 Double Pivot Architect',
      subtitle: 'Win a match deploying the 4-2-3-1 formation.',
      icon: '🧭',
      category: 'TACTICS_2026',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_FMT_442',
      title: '4-4-2 Strike Partnership',
      subtitle: 'Win a match using the traditional twin-striker 4-4-2 shape.',
      icon: '⚔️',
      category: 'TACTICS_2026',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_FMT_352',
      title: '3-5-2 Wing-Back Express',
      subtitle: 'Win a match commanding the 3-5-2 system.',
      icon: '🛞',
      category: 'TACTICS_2026',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_FMT_3421',
      title: '3-4-2-1 Box Midfield Savant',
      subtitle: 'Win a match utilizing the modern 2026 3-4-2-1 Box shape.',
      icon: '📦',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 170,
      targetValue: 1,
    },
    {
      id: 'ACH_FMT_3241',
      title: '3-2-4-1 Pep-Era Rest Defense',
      subtitle: 'Win a match with the 3-2-4-1 five-lane attacking structure.',
      icon: '🧬',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 170,
      targetValue: 1,
    },
    {
      id: 'ACH_FMT_4141',
      title: '4-1-4-1 Lone Anchor Maestro',
      subtitle: 'Win a match deploying the 4-1-4-1 single-pivot formation.',
      icon: '⚓',
      category: 'TACTICS_2026',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_FMT_532',
      title: '5-3-2 Catenaccio Counter',
      subtitle: 'Win a match using the fortified 5-3-2 back-five formation.',
      icon: '🏰',
      category: 'TACTICS_2026',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_POSITIONAL',
      title: 'Professor of Juego de Posición',
      subtitle: 'Win a match using Positional Play (Juego de Posición).',
      icon: '🎓',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_GEGENPRESS',
      title: 'Heavy Metal Gegenpresser',
      subtitle: 'Win a match using Gegenpressing (6-Second Counter-Press).',
      icon: '🎸',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_RELATIONISM',
      title: 'Escadinhas Relationist Poet',
      subtitle: 'Win a match using Relationism (Tilted Diagonal Staircases).',
      icon: '🪜',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_BAIT_SURGE',
      title: 'Artificial Transition Trapper',
      subtitle: 'Win a match using Artificial Transition (Bait & Surge).',
      icon: '🪤',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_INVERTED',
      title: 'Inverted Full-Back Geometry',
      subtitle: 'Win a match using Inverted Full-Backs & 3-2-5 Rest Defense.',
      icon: '🔄',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_BOX',
      title: 'Relational Four-Man Box',
      subtitle: 'Win a match using Relational Box Midfield (3-2-2-3).',
      icon: '💠',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_LOW_BLOCK',
      title: 'Park & Launch Counter Master',
      subtitle: 'Win a match using Low-Block Direct Counter.',
      icon: '🚌',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_PHIL_TOTAL_FLUIDITY',
      title: '2026 Total Football Fluidity',
      subtitle: 'Win a match using Total Fluidity (Positionless Rotations).',
      icon: '🌊',
      category: 'TACTICS_2026',
      rewardCredits: 140,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_SHOUT_COMMANDER',
      title: 'Megaphone Tactician',
      subtitle: 'Issue 5 live Touchline Shouts from the technical area.',
      icon: '📢',
      category: 'TACTICS_2026',
      rewardCredits: 150,
      rewardScore: 160,
      targetValue: 5,
    },
    {
      id: 'ACH_TACTICAL_CHAMELEON',
      title: '2026 Tactical Chameleon',
      subtitle: 'Experiment with 3 different 2026 Tactical Philosophies.',
      icon: '🧠',
      category: 'TACTICS_2026',
      rewardCredits: 150,
      rewardScore: 160,
      targetValue: 3,
    },
    {
      id: 'ACH_POSSESSION_60',
      title: 'Tiki-Taka Hypnotist (60%+ Poss)',
      subtitle: 'Win a match while holding 60% or higher ball possession.',
      icon: '⏱️',
      category: 'TACTICS_2026',
      rewardCredits: 200,
      rewardScore: 220,
      targetValue: 1,
    },
    {
      id: 'ACH_HARDCORE_TACTICIAN_WIN',
      title: 'Galaxy-Brain Slider Alchemist',
      subtitle: 'Win a match after customizing the Hardcore Tactician 2026 sliders.',
      icon: '⚙️',
      category: 'TACTICS_2026',
      rewardCredits: 200,
      rewardScore: 240,
      targetValue: 1,
    },

    // ================= 41–60: CUP, LEAGUE & DYNASTY SILVERWARE =================
    {
      id: 'ACH_PRESEASON_TROPHY',
      title: 'Pre-Season Invitational Champion',
      subtitle: 'Win the Pre-Season Invitational Trophy (+500 CR Warm-Up Cup).',
      icon: '🥇',
      category: 'SILVERWARE',
      rewardCredits: 150,
      rewardScore: 200,
      targetValue: 1,
    },
    {
      id: 'ACH_TIER4_TITLE',
      title: 'Regional & Conference Cup Winner',
      subtitle: 'Win the European Conference Shield, ASEAN Championship, or Historic Knockout Cup (+20,000 to +25,000 CR Prize).',
      icon: '🛡️',
      category: 'SILVERWARE',
      rewardCredits: 250,
      rewardScore: 350,
      targetValue: 1,
    },
    {
      id: 'ACH_TIER3_TITLE',
      title: 'Continental Nations & Domestic Division Champion',
      subtitle: 'Win the Asian Nations Cup, French Première Division, or German First Division (+25,000 to +29,000 CR Prize).',
      icon: '⚔️',
      category: 'SILVERWARE',
      rewardCredits: 350,
      rewardScore: 500,
      targetValue: 1,
    },
    {
      id: 'ACH_TIER2_TITLE',
      title: 'English Top-Flight & Liberators Cup Winner',
      subtitle: 'Win the English Top-Flight First Division, Pan-American Continental Trophy, or South American Liberators Cup (+30,000 to +34,000 CR Prize).',
      icon: '🥈',
      category: 'SILVERWARE',
      rewardCredits: 500,
      rewardScore: 750,
      targetValue: 1,
    },
    {
      id: 'ACH_TIER1_TITLE',
      title: 'European Elite & Global World Nations Sovereign',
      subtitle: 'Win the European Elite Club Cup (+38,000 CR) or Global World Nations Cup (+45,000 CR).',
      icon: '👑',
      category: 'SILVERWARE',
      rewardCredits: 1000,
      rewardScore: 1200,
      targetValue: 1,
    },
    {
      id: 'ACH_CUP_GIANT_KILLER',
      title: '64-Club Cup Round of 64 Victor',
      subtitle: 'Advance past the Round of 64 in the 64-Club Dynasty Cup.',
      icon: '⚡',
      category: 'SILVERWARE',
      rewardCredits: 150,
      rewardScore: 200,
      targetValue: 1,
    },
    {
      id: 'ACH_CUP_R32',
      title: 'Dynasty Cup Round of 32 Victor',
      subtitle: 'Win your Round of 32 tie in the 64-Club Dynasty Cup.',
      icon: '🔥',
      category: 'SILVERWARE',
      rewardCredits: 200,
      rewardScore: 260,
      targetValue: 1,
    },
    {
      id: 'ACH_CUP_R16',
      title: 'Dynasty Cup Sweet Sixteen',
      subtitle: 'Conquer the Round of 16 in the 64-Club Dynasty Cup.',
      icon: '🌟',
      category: 'SILVERWARE',
      rewardCredits: 250,
      rewardScore: 320,
      targetValue: 1,
    },
    {
      id: 'ACH_CUP_QF',
      title: 'Dynasty Cup Quarter-Finalist',
      subtitle: 'Win a Quarter-Final clash in the 64-Club Dynasty Cup.',
      icon: '💎',
      category: 'SILVERWARE',
      rewardCredits: 350,
      rewardScore: 420,
      targetValue: 1,
    },
    {
      id: 'ACH_CUP_SF',
      title: 'Dynasty Cup Semi-Final Hero',
      subtitle: 'Book your ticket to the Grand Final by winning the Semi-Final.',
      icon: '🏟️',
      category: 'SILVERWARE',
      rewardCredits: 500,
      rewardScore: 600,
      targetValue: 1,
    },
    {
      id: 'ACH_CUP_CHAMPION',
      title: '64-Club Dynasty Cup Grand Champion',
      subtitle: 'Lift the 64-Club Dynasty Cup Grand Final Trophy (+6,000 CR Prize).',
      icon: '🏆',
      category: 'SILVERWARE',
      rewardCredits: 1200,
      rewardScore: 1500,
      targetValue: 1,
    },
    {
      id: 'ACH_PENALTY_ICE',
      title: 'Panenka Nerves of Steel',
      subtitle: 'Win a high-pressure Penalty Shootout.',
      icon: '🧊',
      category: 'SILVERWARE',
      rewardCredits: 250,
      rewardScore: 300,
      targetValue: 1,
    },
    {
      id: 'ACH_PENALTY_3',
      title: 'Shootout Specialist',
      subtitle: 'Win 3 career Penalty Shootouts.',
      icon: '🧤',
      category: 'SILVERWARE',
      rewardCredits: 400,
      rewardScore: 450,
      targetValue: 3,
    },
    {
      id: 'ACH_GIANT_KILLER_UPSET',
      title: 'David vs. Goliath Giant-Killer',
      subtitle: 'Defeat a club from a higher division tier than your own.',
      icon: '🗡️',
      category: 'SILVERWARE',
      rewardCredits: 300,
      rewardScore: 400,
      targetValue: 1,
    },
    {
      id: 'ACH_PROMOTION_HERO',
      title: 'Open-Top Bus Promotion Hero',
      subtitle: 'Finish in the Top 3 promotion zone of your division.',
      icon: '🚍',
      category: 'SILVERWARE',
      rewardCredits: 350,
      rewardScore: 450,
      targetValue: 1,
    },
    {
      id: 'ACH_DYNASTY_1000',
      title: 'Rising Gaffer (1,000 Dynasty Pts)',
      subtitle: 'Reach 1,000+ Dynasty Career Points.',
      icon: '📈',
      category: 'SILVERWARE',
      rewardCredits: 200,
      rewardScore: 200,
      targetValue: 1000,
    },
    {
      id: 'ACH_DYNASTY_IMMORTAL',
      title: 'Established Legend (2,500 Dynasty Pts)',
      subtitle: 'Reach 2,500+ Dynasty Career Points across the campaign.',
      icon: '👑',
      category: 'SILVERWARE',
      rewardCredits: 400,
      rewardScore: 400,
      targetValue: 2500,
    },
    {
      id: 'ACH_DYNASTY_5000',
      title: 'Hall of Fame Icon (5,000 Dynasty Pts)',
      subtitle: 'Reach 5,000+ Dynasty Career Points.',
      icon: '🏛️',
      category: 'SILVERWARE',
      rewardCredits: 750,
      rewardScore: 750,
      targetValue: 5000,
    },
    {
      id: 'ACH_DYNASTY_10000',
      title: 'Immortal GOAT Manager (10,000 Pts)',
      subtitle: 'Reach 10,000+ Dynasty Career Points.',
      icon: '🐐',
      category: 'SILVERWARE',
      rewardCredits: 1500,
      rewardScore: 1500,
      targetValue: 10000,
    },
    {
      id: 'ACH_DOUBLE_CROWN',
      title: 'The Continental Double',
      subtitle: 'Win 2 or more official trophies in your Trophy Cabinet.',
      icon: '💍',
      category: 'SILVERWARE',
      rewardCredits: 600,
      rewardScore: 800,
      targetValue: 2,
    },

    // ================= 61–80: SQUAD BUILDING, TRAINING & ECONOMY GRIND =================
    {
      id: 'ACH_ZERO_TO_HERO_START',
      title: 'Started From Zero (0 CR Grind)',
      subtitle: 'Earn your first Club Credits starting from a 0 CR treasury.',
      icon: '🌱',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 50,
      rewardScore: 100,
      targetValue: 1,
    },
    {
      id: 'ACH_EARN_300_CR',
      title: 'First Matchday Payday (300+ CR)',
      subtitle: 'Build your club treasury to at least 300 CR.',
      icon: '🪙',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 100,
      rewardScore: 150,
      targetValue: 300,
    },
    {
      id: 'ACH_EARN_1000_CR',
      title: 'Four-Figure Warchest (1,000+ CR)',
      subtitle: 'Accumulate a treasury balance of 1,000 CR or more.',
      icon: '💼',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 200,
      rewardScore: 250,
      targetValue: 1000,
    },
    {
      id: 'ACH_EARN_3000_CR',
      title: 'Championship Treasury (3,000+ CR)',
      subtitle: 'Hold 3,000 CR or more in your club treasury.',
      icon: '🏦',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 400,
      rewardScore: 450,
      targetValue: 3000,
    },
    {
      id: 'ACH_EARN_6000_CR',
      title: 'Dynasty Tycoon (6,000+ CR)',
      subtitle: 'Hold 6,000 CR or more in your club treasury.',
      icon: '💎',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 800,
      rewardScore: 850,
      targetValue: 6000,
    },
    {
      id: 'ACH_TRANSFER_MOGUL',
      title: 'First Transfer Signing',
      subtitle: 'Sign your first new player or prospect using earned Club Credits.',
      icon: '✍️',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 120,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_TRANSFERS_3',
      title: 'Squad Rebuild Trio',
      subtitle: 'Complete 3 player signings on the Transfer Market.',
      icon: '📋',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 250,
      rewardScore: 300,
      targetValue: 3,
    },
    {
      id: 'ACH_TRANSFERS_5',
      title: 'Transfer Window Director',
      subtitle: 'Sign 5 players to upgrade your 25-man squad.',
      icon: '🤝',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 400,
      rewardScore: 450,
      targetValue: 5,
    },
    {
      id: 'ACH_YOUTH_PROMOTION',
      title: 'Youth Academy Graduate',
      subtitle: 'Sign or promote an under-19 Youth Academy prospect.',
      icon: '🎓',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 180,
      rewardScore: 220,
      targetValue: 1,
    },
    {
      id: 'ACH_BARGAIN_HUNTER',
      title: 'Moneyball Bargain Hunter',
      subtitle: 'Sign a bargain transfer target costing 450 CR or less.',
      icon: '🔍',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 150,
      rewardScore: 180,
      targetValue: 1,
    },
    {
      id: 'ACH_GALACTICO_SIGNING',
      title: 'World-Class Superstar Signing',
      subtitle: 'Sign an elite transfer target rated 86+ OVR.',
      icon: '🌟',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 350,
      rewardScore: 400,
      targetValue: 1,
    },
    {
      id: 'ACH_TRAINING_1',
      title: 'First Day on the Training Pitch',
      subtitle: 'Complete your first interactive Stickman Training Ground drill.',
      icon: '🎯',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 100,
      rewardScore: 120,
      targetValue: 1,
    },
    {
      id: 'ACH_TRAINING_GURU',
      title: 'Training Ground Innovator',
      subtitle: 'Complete 3 interactive Stickman Training Ground drills.',
      icon: '🏋️',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 180,
      rewardScore: 200,
      targetValue: 3,
    },
    {
      id: 'ACH_TRAINING_5',
      title: 'Rondo & Free-Kick Specialist',
      subtitle: 'Complete 5 interactive Stickman Training Ground sessions.',
      icon: '⚡',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 300,
      rewardScore: 350,
      targetValue: 5,
    },
    {
      id: 'ACH_TRAINING_10',
      title: 'Master of the Academy Cones',
      subtitle: 'Complete 10 Stickman Training Ground sessions.',
      icon: '🏅',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 500,
      rewardScore: 550,
      targetValue: 10,
    },
    {
      id: 'ACH_SPORTS_SCIENCE',
      title: 'Sports Science Physio Guru',
      subtitle: 'Use Sports Science Recovery to restore full squad stamina.',
      icon: '🧪',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 140,
      rewardScore: 160,
      targetValue: 1,
    },
    {
      id: 'ACH_MAX_MORALE_XI',
      title: 'Dressing Room Harmony (5/5 Morale)',
      subtitle: 'Boost your squad to peak 5/5 morale through wins, poems, or drills.',
      icon: '❤️',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 200,
      rewardScore: 250,
      targetValue: 1,
    },
    {
      id: 'ACH_SQUAD_82_OVR',
      title: 'Continental Caliber Starting XI',
      subtitle: 'Lead a Starting XI with an average rating of 82+ OVR.',
      icon: '⚔️',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 250,
      rewardScore: 300,
      targetValue: 82,
    },
    {
      id: 'ACH_SQUAD_86_OVR',
      title: 'World-Beater Starting XI (86+ OVR)',
      subtitle: 'Build or command a Starting XI averaging 86+ OVR.',
      icon: '👑',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 400,
      rewardScore: 500,
      targetValue: 86,
    },
    {
      id: 'ACH_LIVE_SUB_TACTICIAN',
      title: 'Fresh Legs Super-Sub',
      subtitle: 'Make a tactical substitution during a match.',
      icon: '🔄',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },

    // ================= 81–100: GLOBAL UNITY, MUSIC, LORE & STICKMAN CULTURE =================
    {
      id: 'ACH_BGM_PLAY_1',
      title: 'Anthem of Love & Unity',
      subtitle: 'Play your first Football Unity BGM Theme Song in the Music Box.',
      icon: '🎵',
      category: 'UNITY_CULTURE',
      rewardCredits: 100,
      rewardScore: 120,
      targetValue: 1,
    },
    {
      id: 'ACH_STADIUM_DJ',
      title: 'Stadium Jukebox DJ (3 Theme Songs)',
      subtitle: 'Listen to 3 Unity BGM Theme Songs in the Stadium Music Box.',
      icon: '🎧',
      category: 'UNITY_CULTURE',
      rewardCredits: 160,
      rewardScore: 180,
      targetValue: 3,
    },
    {
      id: 'ACH_BGM_PLAY_5',
      title: 'Symphony of the Beautiful Game (5 Songs)',
      subtitle: 'Experience 5 different Unity BGM Theme Songs in the Music Box.',
      icon: '🎼',
      category: 'UNITY_CULTURE',
      rewardCredits: 240,
      rewardScore: 260,
      targetValue: 5,
    },
    {
      id: 'ACH_BGM_PLAY_ALL_10',
      title: '10/10 Global Unity Maestro',
      subtitle: 'Play all 10 generated Football Unity BGM Theme Songs in the Music Box!',
      icon: '📻',
      category: 'UNITY_CULTURE',
      rewardCredits: 500,
      rewardScore: 600,
      targetValue: 10,
    },
    {
      id: 'ACH_POET_SOCIETY',
      title: 'Laureate of the Terraces',
      subtitle: 'Recite your Club Poet’s battle verse in the Dressing Room.',
      icon: '📜',
      category: 'UNITY_CULTURE',
      rewardCredits: 120,
      rewardScore: 140,
      targetValue: 1,
    },
    {
      id: 'ACH_POET_5',
      title: 'Bard of the Beautiful Game',
      subtitle: 'Chant Club Poet verses 5 times with the Ultras.',
      icon: '✒️',
      category: 'UNITY_CULTURE',
      rewardCredits: 250,
      rewardScore: 280,
      targetValue: 5,
    },
    {
      id: 'ACH_CELEBRATION_DIRECTOR',
      title: 'Stickman Choreography Director',
      subtitle: 'Select or preview a signature Stickman Goal Celebration.',
      icon: '🕺',
      category: 'UNITY_CULTURE',
      rewardCredits: 100,
      rewardScore: 120,
      targetValue: 1,
    },
    {
      id: 'ACH_CELEBRATION_10',
      title: '10 Stickman Dances Explored',
      subtitle: 'Preview or trigger 10 Stickman Goal Celebrations from the 100-catalog.',
      icon: '🪩',
      category: 'UNITY_CULTURE',
      rewardCredits: 220,
      rewardScore: 250,
      targetValue: 10,
    },
    {
      id: 'ACH_CELEBRATION_25',
      title: '25 Celebrations Festival',
      subtitle: 'Explore or trigger 25 Stickman Goal Celebrations.',
      icon: '🎭',
      category: 'UNITY_CULTURE',
      rewardCredits: 400,
      rewardScore: 450,
      targetValue: 25,
    },
    {
      id: 'ACH_CLAPBACK_KING',
      title: 'Press Conference Mind-Games',
      subtitle: 'Deliver a spicy Pre-Match Press Conference clapback before kickoff.',
      icon: '🎙️',
      category: 'UNITY_CULTURE',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_CLAPBACK_5',
      title: 'Undefeated at the Microphone',
      subtitle: 'Win 5 Pre-Match Press Conference Heat Talks.',
      icon: '🗞️',
      category: 'UNITY_CULTURE',
      rewardCredits: 250,
      rewardScore: 300,
      targetValue: 5,
    },
    {
      id: 'ACH_VIRAL_BANTER',
      title: 'Trending #1 on FootyFeed',
      subtitle: 'Post a viral clapback or resolve a drama scenario in Mode 10 Social.',
      icon: '📱',
      category: 'UNITY_CULTURE',
      rewardCredits: 140,
      rewardScore: 160,
      targetValue: 1,
    },
    {
      id: 'ACH_VIRAL_5',
      title: 'FootyFeed & FootyLive Icon',
      subtitle: 'Deliver 5 viral replies or studio PR decisions on FootyFeed & FootyLive.',
      icon: '🔥',
      category: 'UNITY_CULTURE',
      rewardCredits: 280,
      rewardScore: 320,
      targetValue: 5,
    },
    {
      id: 'ACH_WORLD_NATION_EXPLORER',
      title: 'Ambassador of 208 World Nations',
      subtitle: 'Select a national Super-Club from the 200+ World Nations Selector.',
      icon: '🌍',
      category: 'UNITY_CULTURE',
      rewardCredits: 150,
      rewardScore: 200,
      targetValue: 1,
    },
    {
      id: 'ACH_POLYGLOT_BROADCAST',
      title: 'Global Polyglot Broadcaster',
      subtitle: 'Experience the broadcast in another language from the 22-Language Selector.',
      icon: '🗣️',
      category: 'UNITY_CULTURE',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_AMBIENCE_MAESTRO',
      title: 'Terrace Acoustics Curator',
      subtitle: 'Test a custom Stadium Ambience Sound Profile in the Dressing Room.',
      icon: '🥁',
      category: 'UNITY_CULTURE',
      rewardCredits: 120,
      rewardScore: 140,
      targetValue: 1,
    },
    {
      id: 'ACH_BALL_COLLECTOR',
      title: 'Match Ball Connoisseur',
      subtitle: 'Select a custom Match Ball from the 10-Ball Catalog.',
      icon: '⚽',
      category: 'UNITY_CULTURE',
      rewardCredits: 120,
      rewardScore: 140,
      targetValue: 1,
    },
    {
      id: 'ACH_KIT_STYLIST',
      title: 'Floodlight Kit Stylist',
      subtitle: 'Toggle between Home and Away matchday kits.',
      icon: '👕',
      category: 'UNITY_CULTURE',
      rewardCredits: 100,
      rewardScore: 120,
      targetValue: 1,
    },
    {
      id: 'ACH_COACH_EMOTE_MEME',
      title: 'Touchline Meme Choreographer',
      subtitle: 'Trigger a Stickman Coach emote (Galaxy Brain, VAR Signal, or Bottle Kick).',
      icon: '🍼',
      category: 'UNITY_CULTURE',
      rewardCredits: 120,
      rewardScore: 150,
      targetValue: 1,
    },
    {
      id: 'ACH_ONE_PITCH_UNITY',
      title: 'Legend of Football Unity (#100)',
      subtitle: 'Unlock 15 Manager Achievements celebrating the love of the sport.',
      icon: '🕊️',
      category: 'UNITY_CULTURE',
      rewardCredits: 1000,
      rewardScore: 1000,
      targetValue: 15,
    },
    {
      id: 'ACH_BALLON_DOR_SHORTLIST',
      title: 'Ballon d’Or Gala Shortlist (#101)',
      subtitle: 'Guide your Legend or Star to the Golden Ball ceremony debate!',
      icon: '🌕',
      category: 'SILVERWARE',
      rewardCredits: 900,
      rewardScore: 900,
      targetValue: 1,
    },
    {
      id: 'ACH_GOLDEN_BOOT_KING',
      title: 'Golden Boot Gala Winner (#102)',
      subtitle: 'Score 25+ cumulative goals across matches to claim the Golden Boot.',
      icon: '👟',
      category: 'SILVERWARE',
      rewardCredits: 850,
      rewardScore: 850,
      targetValue: 25,
    },
    {
      id: 'ACH_COACH_OF_THE_YEAR',
      title: 'World Coach of the Year (#103)',
      subtitle: 'Win 10+ matches as Head Coach across any Casual or Competitive run.',
      icon: '👔',
      category: 'TACTICS_2026',
      rewardCredits: 950,
      rewardScore: 950,
      targetValue: 10,
    },
    {
      id: 'ACH_GALA_DRESS_CODE',
      title: 'Red Carpet Drip (#104)',
      subtitle: 'Equip custom boots, shirt, and accessory in 06. Dressing Room.',
      icon: '🥂',
      category: 'UNITY_CULTURE',
      rewardCredits: 450,
      rewardScore: 450,
      targetValue: 1,
    },
    {
      id: 'ACH_CASUAL_CHILL_WIN',
      title: 'Sunday Vibes Champion (#105)',
      subtitle: 'Win a match in Stress-Free Casual Mode — pure fun, zero upkeep!',
      icon: '🛡️',
      category: 'MATCHDAY',
      rewardCredits: 400,
      rewardScore: 400,
      targetValue: 1,
    },
    {
      id: 'ACH_HARDCORE_COMP_STREAK',
      title: 'Hardcore Tactician (#106)',
      subtitle: 'Win 3 matches in High-Score Competitive Mode with full upkeep & rules.',
      icon: '🏆',
      category: 'MATCHDAY',
      rewardCredits: 900,
      rewardScore: 1100,
      targetValue: 3,
    },
    {
      id: 'ACH_TACTICAL_CHESSMASTER',
      title: 'Counter-Tactics Chessmaster (#107)',
      subtitle: 'Beat a rival while holding a Hard Counter Tactical Advantage.',
      icon: '♟️',
      category: 'TACTICS_2026',
      rewardCredits: 600,
      rewardScore: 700,
      targetValue: 1,
    },
    {
      id: 'ACH_24_FORMATIONS_EXPLORER',
      title: '24-Formation Tactician (#108)',
      subtitle: 'Experiment with 5 different formations in 02. Tactics.',
      icon: '📐',
      category: 'TACTICS_2026',
      rewardCredits: 500,
      rewardScore: 550,
      targetValue: 5,
    },
    {
      id: 'ACH_SWIPE_CURVE_SNIPER',
      title: 'Bend It Like a Stickman (#109)',
      subtitle: 'Score from a Swipe-to-Curve Free Kick or Penalty!',
      icon: '🎯',
      category: 'MATCHDAY',
      rewardCredits: 650,
      rewardScore: 750,
      targetValue: 1,
    },
    {
      id: 'ACH_CLOCK_PAUSED_DECIDER',
      title: 'Touchline Crisis Manager (#110)',
      subtitle: 'Resolve 3 Clock-Paused In-Match Special Situations.',
      icon: '⏸️',
      category: 'TACTICS_2026',
      rewardCredits: 550,
      rewardScore: 600,
      targetValue: 3,
    },
    {
      id: 'ACH_SMOKE_FLARE_SURVIVOR',
      title: 'Through the Pyro Haze (#111)',
      subtitle: 'Handle a rare Crowd Chaos match situation (Flares, Objects, or Brawl).',
      icon: '🧨',
      category: 'MATCHDAY',
      rewardCredits: 600,
      rewardScore: 650,
      targetValue: 1,
    },
    {
      id: 'ACH_RED_CARD_GRIT_WIN',
      title: '10-Man Fortress (#112)',
      subtitle: 'Survive a match with a Red Card send-off and still battle to the whistle.',
      icon: '🟥',
      category: 'MATCHDAY',
      rewardCredits: 800,
      rewardScore: 950,
      targetValue: 1,
    },
    {
      id: 'ACH_BEEF_PEACEMAKER',
      title: 'Dressing Room Diplomat (#113)',
      subtitle: 'Settle a Player Beef in 01. Squad via Training Duel or Team Dinner.',
      icon: '🥊',
      category: 'TACTICS_2026',
      rewardCredits: 500,
      rewardScore: 550,
      targetValue: 1,
    },
    {
      id: 'ACH_RATIO_WAR_CHAMP',
      title: 'Ratio War Menace (#114)',
      subtitle: 'Win 3 Ratio & Fight Back clapbacks in 10. Social FootyFeed.',
      icon: '⚔️',
      category: 'UNITY_CULTURE',
      rewardCredits: 650,
      rewardScore: 700,
      targetValue: 3,
    },
    {
      id: 'ACH_CREATOR_COLLAB_VIRAL',
      title: 'Streamers & Creators Icon (#115)',
      subtitle: 'Reach 1,000,000+ Followers through Social collabs and match hype.',
      icon: '🎥',
      category: 'UNITY_CULTURE',
      rewardCredits: 750,
      rewardScore: 800,
      targetValue: 1000000,
    },
    {
      id: 'ACH_REHAB_CLINIC_PRO',
      title: 'Cryo Rehab Architect (#116)',
      subtitle: 'Upgrade the Cryo Rehab Clinic or Youth Pipeline in 05. Facilities.',
      icon: '🏥',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 550,
      rewardScore: 600,
      targetValue: 1,
    },
    {
      id: 'ACH_25_MAN_ROTATION',
      title: '25-Man Squad Boss (#117)',
      subtitle: 'Rotate Bench & Reserve players to keep Squad Fitness above 85%.',
      icon: '🔄',
      category: 'ECONOMY_SQUAD',
      rewardCredits: 500,
      rewardScore: 550,
      targetValue: 1,
    },
    {
      id: 'ACH_SOLO_LEGEND_ICON',
      title: 'Solo RPG Superstar (#118)',
      subtitle: 'Complete 3 Solo Career RPG Chapters in 12. Become A Legend.',
      icon: '📖',
      category: 'UNITY_CULTURE',
      rewardCredits: 700,
      rewardScore: 800,
      targetValue: 3,
    },
    {
      id: 'ACH_FOUR_WAY_BALANCE',
      title: 'Work-Life Balance Master (#119)',
      subtitle: 'Keep Boss, Teammates, Fans & Lifestyle balanced in 12. Legend.',
      icon: '⚖️',
      category: 'UNITY_CULTURE',
      rewardCredits: 650,
      rewardScore: 750,
      targetValue: 1,
    },
    {
      id: 'ACH_COMPLETE_FOOTBALL_UNIVERSE',
      title: 'King of the Stickman World (#120)',
      subtitle: 'Unlock 30 Manager Achievements across Casual, Competitive & Legend modes!',
      icon: '👑',
      category: 'UNITY_CULTURE',
      rewardCredits: 1400,
      rewardScore: 1500,
      targetValue: 30,
    },
  ];

export const MANAGER_ACHIEVEMENTS_CATALOG: ManagerAchievementSpec[] =
  RAW_100_ACHIEVEMENTS.map((item, idx) => ({
    ...item,
    number: idx + 1,
    rewardCredits: Math.min(
      5000,
      Math.max(500, Math.round((item.rewardCredits * 3.5) / 50) * 50),
    ),
  }));

export type MatchBallType =
  | 'TELSTAR_CLASSIC'
  | 'DYNASTY_PRO_2026'
  | 'HIVIS_WINTER'
  | 'CHAMPIONS_STARBALL'
  | 'NEON_CYBER_VOLT'
  | 'RETRO_LEATHER_1970'
  | 'CRIMSON_DERBY'
  | 'GOLDEN_FINALE'
  | 'STREET_TANGO'
  | 'EMERALD_MATRIX';

export type MatchBallPatternType =
  | 'PENTAGON'
  | 'STAR'
  | 'SPEED_2026'
  | 'TANGO'
  | 'RETRO_SEAM'
  | 'MATRIX'
  | 'FEVERNOVA_TRIGON'
  | 'BRAZUCA_RIBBON'
  | 'AEROW_RINGS'
  | 'AL_RIHLA_SHELL';

export interface MatchBallSpec {
  id: MatchBallType;
  code: string;
  name: string;
  shortName: string;
  baseColor: string;
  panelColor: string;
  accentColor: string;
  trailColor: string;
  pattern: MatchBallPatternType;
  description: string;
}

export const MATCH_BALL_CATALOG: MatchBallSpec[] = [
  {
    id: 'TELSTAR_CLASSIC',
    code: 'ball_classic',
    name: 'Classic 32-Panel Telstar Buckminster',
    shortName: 'Telstar 32-Panel',
    baseColor: '#f8fafc',
    panelColor: '#0f172a',
    accentColor: '#64748b',
    trailColor: 'rgba(248, 250, 252, 0.45)',
    pattern: 'PENTAGON',
    description:
      'Authentic truncated icosahedron with black regular pentagons surrounded by white hexagons and stitched panel seams.',
  },
  {
    id: 'STREET_TANGO',
    code: 'ball_tango',
    name: 'Tango España / Azteca Triad Crown',
    shortName: 'Tango Triad Crown',
    baseColor: '#ffffff',
    panelColor: '#0f172a',
    accentColor: '#f59e0b',
    trailColor: 'rgba(226, 232, 240, 0.48)',
    pattern: 'TANGO',
    description:
      'Iconic 20-triad curved black and gold sweep panels creating 12 visual circles across a pearl-white leather sphere.',
  },
  {
    id: 'CHAMPIONS_STARBALL',
    code: 'ball_starball',
    name: 'Champions Starball 8-Point Finale',
    shortName: 'Champions Starball',
    baseColor: '#f8fafc',
    panelColor: '#1d4ed8',
    accentColor: '#10b981',
    trailColor: 'rgba(56, 189, 248, 0.55)',
    pattern: 'STAR',
    description:
      'Authentic interlocking 8-pointed thermal-bonded royal navy, emerald, and silver stars used in elite continental night tournaments.',
  },
  {
    id: 'GOLDEN_FINALE',
    code: 'ball_gold',
    name: 'Fevernova Golden Trigon 2002',
    shortName: 'Fevernova Trigon',
    baseColor: '#fef3c7',
    panelColor: '#dc2626',
    accentColor: '#d97706',
    trailColor: 'rgba(245, 158, 11, 0.6)',
    pattern: 'FEVERNOVA_TRIGON',
    description:
      'Champagne-gold pearl sphere with 4 curved crimson-and-gold turbine trigon triangles inspired by Asian World Finals.',
  },
  {
    id: 'HIVIS_WINTER',
    code: 'ball_winter',
    name: 'High-Vis Winter Yellow/Violet Premier',
    shortName: 'Hi-Vis Winter',
    baseColor: '#facc15',
    panelColor: '#581c87',
    accentColor: '#e11d48',
    trailColor: 'rgba(250, 204, 21, 0.55)',
    pattern: 'SPEED_2026',
    description:
      'Fluorescent optic-yellow sphere with bold purple and crimson geometric velocity chevrons & thermal dimple texture.',
  },
  {
    id: 'DYNASTY_PRO_2026',
    code: 'ball_samba',
    name: 'Brazuca 6-Panel Propeller Ribbon',
    shortName: 'Brazuca Ribbon',
    baseColor: '#ffffff',
    panelColor: '#10b981',
    accentColor: '#0284c7',
    trailColor: 'rgba(16, 185, 129, 0.5)',
    pattern: 'BRAZUCA_RIBBON',
    description:
      'Swirling 6-panel interlocking carnival propeller ribbon geometry in emerald, canary gold, royal blue, and coral.',
  },
  {
    id: 'CRIMSON_DERBY',
    code: 'ball_aerow',
    name: 'Total-90 Aerow Concentric Rings',
    shortName: 'Total-90 Aerow',
    baseColor: '#fff1f2',
    panelColor: '#e11d48',
    accentColor: '#1e1b4b',
    trailColor: 'rgba(225, 29, 72, 0.55)',
    pattern: 'AEROW_RINGS',
    description:
      'High-contrast concentric crimson and navy speed rings engineered for visual spin-rate tracking on free kicks.',
  },
  {
    id: 'EMERALD_MATRIX',
    code: 'ball_world_final',
    name: 'Al-Rihla / Lusail World Final Speed-Shell',
    shortName: 'Lusail Speed-Shell',
    baseColor: '#fefce8',
    panelColor: '#881337',
    accentColor: '#f59e0b',
    trailColor: 'rgba(245, 158, 11, 0.58)',
    pattern: 'AL_RIHLA_SHELL',
    description:
      '20-piece dhow-sail triangular speed-shell panels in metallic gold, maroon, and obsidian pearl.',
  },
  {
    id: 'NEON_CYBER_VOLT',
    code: 'ball_cyber',
    name: 'Neon Cyber Volt Telemetry',
    shortName: 'Cyber Volt',
    baseColor: '#0f172a',
    panelColor: '#a3e635',
    accentColor: '#ec4899',
    trailColor: 'rgba(163, 230, 53, 0.55)',
    pattern: 'MATRIX',
    description:
      'Obsidian shell with high-contrast neon volt and magenta geodesic telemetry circuits.',
  },
  {
    id: 'RETRO_LEATHER_1970',
    code: 'ball_retro_1970',
    name: 'Vintage T-Panel Leather 1970',
    shortName: 'Retro 1970 Leather',
    baseColor: '#b45309',
    panelColor: '#78350f',
    accentColor: '#fef3c7',
    trailColor: 'rgba(217, 119, 6, 0.45)',
    pattern: 'RETRO_SEAM',
    description:
      'Hand-stitched chestnut vintage 18-panel T-seam leather classic with lace valve.',
  },
];

export const MATCH_BALLS = MATCH_BALL_CATALOG;

export type PlayStyleTraitId = string;

export interface PlayStyleTraitSpec {
  id: PlayStyleTraitId;
  number: number;
  position: PositionRole;
  name: string;
  shortLabel: string;
  icon: string;
  description: string;
}

/**
 * 50 Position-Specific PlayStyle Badges Catalog (GK #1-#10, DEF #11-#23, MID #24-#37, FWD #38-#50)
 */
export const PLAYSTYLE_TRAITS_CATALOG: PlayStyleTraitSpec[] = [
  // ================= 10 GOALKEEPER (GK) PLAYSTYLES (#1–#10) =================
  {
    id: 'PENALTY_PSYCHIC',
    number: 1,
    position: 'GK',
    name: 'Penalty Psychic',
    shortLabel: 'Penalty Psychic',
    icon: '🧤',
    description: '+25% shootout save hint & dive reflex',
  },
  {
    id: 'GK_CROSS_CLAIMER',
    number: 2,
    position: 'GK',
    name: 'Cross Claimer',
    shortLabel: 'Cross Claimer',
    icon: '🦅',
    description: '+20% aerial box command & corner punch range',
  },
  {
    id: 'GK_SWEEPER_KEEPER',
    number: 3,
    position: 'GK',
    name: 'Sweeper Keeper',
    shortLabel: 'Sweeper Keeper',
    icon: '⚡',
    description: '+22% rush-out speed to clear through-balls',
  },
  {
    id: 'GK_CAT_REFLEXES',
    number: 4,
    position: 'GK',
    name: 'Cat Reflexes',
    shortLabel: 'Cat Reflexes',
    icon: '🐱',
    description: '+18% close-range reaction save probability',
  },
  {
    id: 'GK_LASER_DISTRIBUTION',
    number: 5,
    position: 'GK',
    name: 'Laser Distribution',
    shortLabel: 'Laser Distro',
    icon: '🎯',
    description: '+20% long goal-kick counter-attack accuracy',
  },
  {
    id: 'GK_ONE_ON_ONE_WALL',
    number: 6,
    position: 'GK',
    name: 'One-on-One Wall',
    shortLabel: '1v1 Wall',
    icon: '🧱',
    description: '+20% breakaway angle narrowing',
  },
  {
    id: 'GK_MAGNET_GLOVES',
    number: 7,
    position: 'GK',
    name: 'Magnet Gloves',
    shortLabel: 'Magnet Gloves',
    icon: '🧲',
    description: 'Reduces parry rebound danger by 35%',
  },
  {
    id: 'GK_BOX_COMMANDER',
    number: 8,
    position: 'GK',
    name: 'Box Commander',
    shortLabel: 'Box Commander',
    icon: '📢',
    description: '+10% defensive line positioning aura',
  },
  {
    id: 'GK_PRESS_RESISTANT_FEET',
    number: 9,
    position: 'GK',
    name: 'Press-Resistant Feet',
    shortLabel: 'Press-Resistant',
    icon: '🦶',
    description: '+18% short build-up pass accuracy under press',
  },
  {
    id: 'GK_ICE_VEIN_STOPPER',
    number: 10,
    position: 'GK',
    name: 'Ice-Vein Stopper',
    shortLabel: 'Ice-Vein GK',
    icon: '❄️',
    description: '+15% save boost in 80\'+ minute & knockout ties',
  },

  // ================= 13 DEFENDER (DEF) PLAYSTYLES (#11–#23) =================
  {
    id: 'BRICK_WALL',
    number: 11,
    position: 'DEF',
    name: 'Brick Wall Tackle',
    shortLabel: 'Brick Wall',
    icon: '🧱',
    description: '+20% standing tackle radius & ball recovery',
  },
  {
    id: 'DEF_SLIDE_SURGEON',
    number: 12,
    position: 'DEF',
    name: 'Slide-Tackle Surgeon',
    shortLabel: 'Slide Surgeon',
    icon: '🛷',
    description: '+22% clean last-ditch sliding interception',
  },
  {
    id: 'DEF_AERIAL_FORTRESS',
    number: 13,
    position: 'DEF',
    name: 'Aerial Fortress',
    shortLabel: 'Aerial Fortress',
    icon: '🗼',
    description: '+22% headed clearance & corner header power',
  },
  {
    id: 'DEF_RECOVERY_SPRINTER',
    number: 14,
    position: 'DEF',
    name: 'Recovery Sprinter',
    shortLabel: 'Recovery Sprint',
    icon: '⚡',
    description: '+16% pace burst when tracking back against breakaways',
  },
  {
    id: 'DEF_OFFSIDE_MARSHAL',
    number: 15,
    position: 'DEF',
    name: 'Offside Trap Marshal',
    shortLabel: 'Trap Marshal',
    icon: '🧠',
    description: '+18% defensive line synchronization',
  },
  {
    id: 'DEF_BALL_PLAYING_QB',
    number: 16,
    position: 'DEF',
    name: 'Ball-Playing Quarterback',
    shortLabel: 'Quarterback CB',
    icon: '🎯',
    description: '+18% line-breaking long diagonal pass from CB',
  },
  {
    id: 'DEF_OVERLAPPING_EXPRESS',
    number: 17,
    position: 'DEF',
    name: 'Overlapping Express',
    shortLabel: 'Overlap Express',
    icon: '🚂',
    description: '+16% wing-back attacking overlap stamina & cross speed',
  },
  {
    id: 'DEF_INVERTED_PIVOT',
    number: 18,
    position: 'DEF',
    name: 'Inverted Full-Back Pivot',
    shortLabel: 'Inverted Pivot',
    icon: '🔄',
    description: '+18% central midfield overload passing when cutting inside',
  },
  {
    id: 'DEF_MAN_MARK_LOCKDOWN',
    number: 19,
    position: 'DEF',
    name: 'Man-Mark Lockdown',
    shortLabel: 'Lockdown Mark',
    icon: '🔒',
    description: 'Reduces opposing star striker shot accuracy by 15%',
  },
  {
    id: 'DEF_SHOT_BLOCKER',
    number: 20,
    position: 'DEF',
    name: 'Shot Blocker Supreme',
    shortLabel: 'Shot Blocker',
    icon: '🛡️',
    description: '+22% body-block deflection radius inside 18-yard box',
  },
  {
    id: 'DEF_BRUISER_CHARGE',
    number: 21,
    position: 'DEF',
    name: 'Bruiser Shoulder-Charge',
    shortLabel: 'Bruiser Charge',
    icon: '💪',
    description: '+18% physical duel win rate',
  },
  {
    id: 'DEF_SWEEPER_COVER',
    number: 22,
    position: 'DEF',
    name: 'Sweeper Cover',
    shortLabel: 'Sweeper Cover',
    icon: '🧹',
    description: '+16% second-ball loose clearance speed',
  },
  {
    id: 'DEF_CAPTAIN_AURA',
    number: 23,
    position: 'DEF',
    name: "Captain's Backline Aura",
    shortLabel: 'Backline Aura',
    icon: '👑',
    description: '+8% stamina & composure to all defenders',
  },

  // ================= 14 MIDFIELDER (MID) PLAYSTYLES (#24–#37) =================
  {
    id: 'TIKI_TAKA_MAESTRO',
    number: 24,
    position: 'MID',
    name: 'Tiki-Taka Maestro',
    shortLabel: 'Tiki-Taka',
    icon: '🪄',
    description: '+20% one-touch short pass speed & accuracy',
  },
  {
    id: 'MID_DEEP_REGISTA',
    number: 25,
    position: 'MID',
    name: 'Deep-Lying Regista',
    shortLabel: 'Deep Regista',
    icon: '🧭',
    description: '+20% long switch-of-play & tempo dictation',
  },
  {
    id: 'MID_THREAD_NEEDLE',
    number: 26,
    position: 'MID',
    name: 'Thread-the-Needle Vision',
    shortLabel: 'Needle Vision',
    icon: '📐',
    description: '+22% defense-splitting through-ball accuracy',
  },
  {
    id: 'MID_BOX_TO_BOX_ENGINE',
    number: 27,
    position: 'MID',
    name: 'Box-to-Box Dynamo',
    shortLabel: 'B2B Dynamo',
    icon: '🔋',
    description: '-25% stamina drain across 90 minutes',
  },
  {
    id: 'MID_BALL_WINNING_DESTROYER',
    number: 28,
    position: 'MID',
    name: 'Ball-Winning Destroyer',
    shortLabel: 'Destroyer #6',
    icon: '🧲',
    description: '+20% midfield press interception & counter-press',
  },
  {
    id: 'MID_ENGANCHE_CREATOR',
    number: 29,
    position: 'MID',
    name: 'Enganche #10 Creator',
    shortLabel: 'Enganche #10',
    icon: '🎨',
    description: '+20% final-third key pass & assist creation',
  },
  {
    id: 'MID_PRESS_RESISTANT_TURN',
    number: 30,
    position: 'MID',
    name: 'Press-Resistant Turn',
    shortLabel: 'La Croqueta',
    icon: '🌀',
    description: '+18% dribble retention when surrounded in midfield',
  },
  {
    id: 'MID_SCREAMER',
    number: 31,
    position: 'MID',
    name: 'Midfield Screamer',
    shortLabel: 'Mid Screamer',
    icon: '🚀',
    description: '+18% long-shot power from 25–30 yards out',
  },
  {
    id: 'MID_HALF_SPACE_INFILTRATOR',
    number: 32,
    position: 'MID',
    name: 'Half-Space Infiltrator',
    shortLabel: 'Half-Space Run',
    icon: '⚡',
    description: '+16% late unmarked run into the penalty box',
  },
  {
    id: 'MID_DEADBALL_SPECIALIST',
    number: 33,
    position: 'MID',
    name: 'Set-Piece Deadball Specialist',
    shortLabel: 'Deadball Master',
    icon: '🎯',
    description: '+22% free-kick and corner delivery accuracy',
  },
  {
    id: 'MID_TEMPO_METRONOME',
    number: 34,
    position: 'MID',
    name: 'Tempo Metronome',
    shortLabel: 'Metronome',
    icon: '⏱️',
    description: '+12% team possession retention',
  },
  {
    id: 'MID_SECOND_BALL_HUNTER',
    number: 35,
    position: 'MID',
    name: 'Second-Ball Hunter',
    shortLabel: '2nd-Ball Hunter',
    icon: '🦅',
    description: '+20% loose rebound recovery outside the box',
  },
  {
    id: 'MID_RELATIONISM_COMBINER',
    number: 36,
    position: 'MID',
    name: 'Relationism Combiner',
    shortLabel: 'Escadinhas 1-2',
    icon: '🔀',
    description: '+18% quick 1-2 give-and-go wall pass speed',
  },
  {
    id: 'MID_COUNTER_PRESS_TRIGGER',
    number: 37,
    position: 'MID',
    name: 'Counter-Press Trigger',
    shortLabel: 'Gegen Trigger',
    icon: '🔥',
    description: '+18% high-turnover ball steal in opponent half',
  },

  // ================= 13 FORWARD / STRIKER (FWD) PLAYSTYLES (#38–#50) =================
  {
    id: 'CANNON_SHOT',
    number: 38,
    position: 'FWD',
    name: 'Cannon Shot',
    shortLabel: 'Cannon Shot',
    icon: '🚀',
    description: '+20% shot velocity & top-corner power',
  },
  {
    id: 'FWD_FINESSE_CURLER',
    number: 39,
    position: 'FWD',
    name: 'Finesse Curler',
    shortLabel: 'Finesse Curler',
    icon: '🎯',
    description: '+22% far-post curled shot accuracy',
  },
  {
    id: 'FWD_FOX_IN_THE_BOX',
    number: 40,
    position: 'FWD',
    name: 'Fox in the Box Poacher',
    shortLabel: 'Fox in Box',
    icon: '🦊',
    description: '+22% first-time tap-in & rebound positioning',
  },
  {
    id: 'SPEED_DEMON',
    number: 41,
    position: 'FWD',
    name: 'Speed Demon',
    shortLabel: 'Speed Demon',
    icon: '⚡',
    description: '+18% explosive sprint burst on breakaways',
  },
  {
    id: 'FWD_FLAIR_DRIBBLER',
    number: 42,
    position: 'FWD',
    name: 'Flair Dribbler',
    shortLabel: 'Flair Dribbler',
    icon: '🕺',
    description: '+20% 1-v-1 skill move & defender bypass',
  },
  {
    id: 'FWD_FALSE_9_LINK',
    number: 43,
    position: 'FWD',
    name: 'False-9 Link Playmaker',
    shortLabel: 'False-9 Link',
    icon: '🎭',
    description: '+18% dropping-deep assist & layoff bonus',
  },
  {
    id: 'FWD_TARGET_AERIAL_HAMMER',
    number: 44,
    position: 'FWD',
    name: 'Target-Man Aerial Hammer',
    shortLabel: 'Aerial Hammer',
    icon: '🗼',
    description: '+22% headed goal conversion on crosses',
  },
  {
    id: 'FWD_PANENKA_CHIP_ARTIST',
    number: 45,
    position: 'FWD',
    name: 'Panenka & Chip Artist',
    shortLabel: 'Chip Artist',
    icon: '🪶',
    description: '+25% chip shot over rushing keeper & penalty composure',
  },
  {
    id: 'FWD_CUT_INSIDE_WINGER',
    number: 46,
    position: 'FWD',
    name: 'Cut-Inside Winger',
    shortLabel: 'Cut-Inside Wing',
    icon: '🌪️',
    description: '+20% diagonal cut-in shot from the wing',
  },
  {
    id: 'FWD_WHIPPED_CROSS',
    number: 47,
    position: 'FWD',
    name: 'Whipped Cross Specialist',
    shortLabel: 'Whipped Cross',
    icon: '🎯',
    description: '+20% driven low & curling cross assist rate',
  },
  {
    id: 'FWD_GHOST_BEHIND_LINE',
    number: 48,
    position: 'FWD',
    name: 'Ghost Behind the Line',
    shortLabel: 'Line Ghost',
    icon: '👻',
    description: '+18% timing runs to beat the offside trap',
  },
  {
    id: 'FWD_ACROBATIC_VOLLEY',
    number: 49,
    position: 'FWD',
    name: 'Acrobatic Volley & Bicycle',
    shortLabel: 'Acrobatic Volley',
    icon: '💥',
    description: '+20% first-time aerial volley strike power',
  },
  {
    id: 'FWD_CLUTCH_90_ICON',
    number: 50,
    position: 'FWD',
    name: 'Clutch 90th-Minute Icon',
    shortLabel: '90\' Clutch Icon',
    icon: '⌚',
    description: '+22% finishing & composure in the final 15 minutes',
  },
];

export function getPositionalPlayStyles(
  position?: PositionRole | 'ALL',
): PlayStyleTraitSpec[] {
  if (!position || position === 'ALL') return PLAYSTYLE_TRAITS_CATALOG;
  return PLAYSTYLE_TRAITS_CATALOG.filter((t) => t.position === position);
}

export function getPlayStyleTraitSpec(
  id?: PlayStyleTraitId,
): PlayStyleTraitSpec | undefined {
  if (!id) return undefined;
  return PLAYSTYLE_TRAITS_CATALOG.find((t) => t.id === id);
}

/**
 * HEAD COACH UNIQUE STRATEGY PROFILES & PASSIVE CLUB LEADERSHIP BONUSES
 */
export interface CoachStrategyProfileSpec {
  archetype: CoachArchetype;
  number: number;
  icon: string;
  title: string;
  philosophyTag: string;
  primaryBonuses: string[];
  tradeOffNote: string;
  summaryLine: string;
  pressingSpeedMult: number;
  counterSprintMult: number;
  passCompletionMult: number;
  tacticalCohesionMult: number;
  shoutCooldownFactor: number;
  lateComebackShotMult: number;
  derbyWinBonusCr: number;
  throughBallMult: number;
  youthWonderkidBonusOvr: number;
  staminaDrainFactor: number;
}

const LEGACY_COACH_STRATEGY_PROFILES: Record<
  | 'TRACKSUIT_TACTICIAN'
  | 'TAILORED_GAFFER'
  | 'ANIMATED_PASIONISTA'
  | 'PUFFER_PROFESSOR'
  | 'VEST_CAP_STRATEGIST',
  CoachStrategyProfileSpec
> = {
  TRACKSUIT_TACTICIAN: {
    archetype: 'TRACKSUIT_TACTICIAN',
    number: 1,
    icon: '🧢',
    title: 'Sideline Puffer Gilet & Quarter-Zip',
    philosophyTag: 'Technical Sideline Couture & High-Press Energy',
    primaryBonuses: [
      '+6% Team Pressing Speed',
      '+5% Counter-Attack Sprint',
      '+15% Training Drill XP',
    ],
    tradeOffNote: '-3% late-game stamina trade-off',
    summaryLine: '+6% Pressing Speed • +5% Counter Sprint • +15% Drill XP (-3% Late Stamina)',
    pressingSpeedMult: 1.06,
    counterSprintMult: 1.05,
    passCompletionMult: 1.01,
    tacticalCohesionMult: 1.03,
    shoutCooldownFactor: 0.96,
    lateComebackShotMult: 1.03,
    derbyWinBonusCr: 0,
    throughBallMult: 1.02,
    youthWonderkidBonusOvr: 0,
    staminaDrainFactor: 1.03,
  },
  TAILORED_GAFFER: {
    archetype: 'TAILORED_GAFFER',
    number: 2,
    icon: '👔',
    title: 'Tailored Italian Slim Suit',
    philosophyTag: 'Bespoke Sartorial Composure & Positional Mastery',
    primaryBonuses: [
      '+5% Pass Completion & Possession Control',
      '+6% Tactical Cohesion',
      '+5% Clean Sheet Composure',
    ],
    tradeOffNote: 'Balanced tempo build-up',
    summaryLine: '+5% Pass & Possession • +6% Tactical Cohesion • +5% Clean Sheet Composure',
    pressingSpeedMult: 1.02,
    counterSprintMult: 1.02,
    passCompletionMult: 1.05,
    tacticalCohesionMult: 1.06,
    shoutCooldownFactor: 0.95,
    lateComebackShotMult: 1.03,
    derbyWinBonusCr: 25,
    throughBallMult: 1.04,
    youthWonderkidBonusOvr: 0,
    staminaDrainFactor: 0.97,
  },
  ANIMATED_PASIONISTA: {
    archetype: 'ANIMATED_PASIONISTA',
    number: 3,
    icon: '🧣',
    title: 'Continental All-Black Coat & Scarf',
    philosophyTag: 'Midnight Double-Breasted Couture & Touchline Passion',
    primaryBonuses: [
      '-20% Touchline Shout Cooldown',
      "+8% Late-Match Comeback Shot Boost (75'+)",
      '+50 CR Bonus on Derby/Rival Wins',
    ],
    tradeOffNote: 'High-emotion touchline intensity',
    summaryLine: '-20% Shout Cooldown • +8% Late Comeback Shot (75\'+) • +50 CR Win Bonus',
    pressingSpeedMult: 1.04,
    counterSprintMult: 1.03,
    passCompletionMult: 1.02,
    tacticalCohesionMult: 1.03,
    shoutCooldownFactor: 0.8,
    lateComebackShotMult: 1.08,
    derbyWinBonusCr: 50,
    throughBallMult: 1.02,
    youthWonderkidBonusOvr: 0,
    staminaDrainFactor: 0.99,
  },
  PUFFER_PROFESSOR: {
    archetype: 'PUFFER_PROFESSOR',
    number: 4,
    icon: '👓',
    title: 'Designer Turtleneck & Cashmere Coat',
    philosophyTag: 'Tailored Trench Couture, Analytics & Youth Genius',
    primaryBonuses: [
      '+6% Through-Ball & Set-Piece Conversion',
      '+1 OVR Boost to Youth Academy Wonderkids',
      '-7% Squad Stamina Drain',
    ],
    tradeOffNote: 'Calculated xG spatial geometry',
    summaryLine: '+6% Through-Balls & Set-Pieces • +1 OVR Youth Wonderkids • -7% Stamina Drain',
    pressingSpeedMult: 1.02,
    counterSprintMult: 1.02,
    passCompletionMult: 1.05,
    tacticalCohesionMult: 1.05,
    shoutCooldownFactor: 0.92,
    lateComebackShotMult: 1.04,
    derbyWinBonusCr: 0,
    throughBallMult: 1.06,
    youthWonderkidBonusOvr: 1,
    staminaDrainFactor: 0.93,
  },
  VEST_CAP_STRATEGIST: {
    archetype: 'VEST_CAP_STRATEGIST',
    number: 5,
    icon: '🧢',
    title: 'Vest & Cap Strategist',
    philosophyTag: 'Hybrid Transition & Set-Piece Architect',
    primaryBonuses: [
      '+5% Counter-Attack & Wing Overlap Speed',
      '+6% Defensive Line & Offside Trap Sync',
      '+1 OVR Boost to Youth Academy Wonderkids',
    ],
    tradeOffNote: 'Disciplined transition structure',
    summaryLine: '+5% Counter & Overlap Speed • +6% Offside Trap Sync • +1 OVR Youth Wonderkids',
    pressingSpeedMult: 1.05,
    counterSprintMult: 1.05,
    passCompletionMult: 1.04,
    tacticalCohesionMult: 1.05,
    shoutCooldownFactor: 0.9,
    lateComebackShotMult: 1.05,
    derbyWinBonusCr: 25,
    throughBallMult: 1.05,
    youthWonderkidBonusOvr: 1,
    staminaDrainFactor: 0.95,
  },
};

export const COACH_STRATEGY_PROFILES: Record<
  CoachArchetype,
  CoachStrategyProfileSpec
> = {
  ...LEGACY_COACH_STRATEGY_PROFILES,
  ...(Object.fromEntries(
    COACH_FASHION_STYLES.map((fSpec) => [
      fSpec.id,
      {
        archetype: fSpec.id,
        number: fSpec.number,
        icon: fSpec.icon,
        title: fSpec.name,
        philosophyTag: fSpec.shortLabel,
        primaryBonuses: fSpec.summaryLine.split('•').map((s) => s.trim()),
        tradeOffNote: 'Bespoke Touchline Couture Leadership',
        summaryLine: fSpec.summaryLine,
        pressingSpeedMult: fSpec.pressingSpeedMult,
        counterSprintMult: fSpec.pressingSpeedMult,
        passCompletionMult: fSpec.passCompletionMult,
        tacticalCohesionMult: fSpec.tacticalCohesionMult,
        shoutCooldownFactor: fSpec.shoutCooldownFactor,
        lateComebackShotMult: fSpec.lateComebackShotMult,
        derbyWinBonusCr: fSpec.derbyWinBonusCr,
        throughBallMult: fSpec.passCompletionMult,
        youthWonderkidBonusOvr: fSpec.youthWonderkidBonusOvr,
        staminaDrainFactor: fSpec.staminaDrainFactor,
      } satisfies CoachStrategyProfileSpec,
    ]),
  ) as Record<CoachFashionStyleId, CoachStrategyProfileSpec>),
};

export function getCoachStrategyProfile(
  archetype?: CoachArchetype | string,
): CoachStrategyProfileSpec {
  if (archetype && archetype in COACH_STRATEGY_PROFILES) {
    return COACH_STRATEGY_PROFILES[
      archetype as keyof typeof COACH_STRATEGY_PROFILES
    ];
  }
  const fSpec = resolveCoachFashionStyleSpec(archetype);
  return {
    archetype: fSpec.id,
    number: fSpec.number,
    icon: fSpec.icon,
    title: fSpec.name,
    philosophyTag: fSpec.shortLabel,
    primaryBonuses: fSpec.summaryLine.split('•').map((s) => s.trim()),
    tradeOffNote: 'Bespoke Touchline Couture Leadership',
    summaryLine: fSpec.summaryLine,
    pressingSpeedMult: fSpec.pressingSpeedMult,
    counterSprintMult: fSpec.pressingSpeedMult,
    passCompletionMult: fSpec.passCompletionMult,
    tacticalCohesionMult: fSpec.tacticalCohesionMult,
    shoutCooldownFactor: fSpec.shoutCooldownFactor,
    lateComebackShotMult: fSpec.lateComebackShotMult,
    derbyWinBonusCr: fSpec.derbyWinBonusCr,
    throughBallMult: fSpec.passCompletionMult,
    youthWonderkidBonusOvr: fSpec.youthWonderkidBonusOvr,
    staminaDrainFactor: fSpec.staminaDrainFactor,
  };
}

/**
 * 8 BUYABLE CUSTOM STADIUMS CATALOG (PROGRESSIVE ARCHITECTURAL STADIUM TIERS)
 */
export type BuyableStadiumId =
  | 'STAD_HOMETOWN_HERITAGE'
  | 'STAD_BRICK_TERRACE'
  | 'STAD_SAMBA_SUN_BOWL'
  | 'STAD_ULTRAS_COLOSSEUM'
  | 'STAD_ALPINE_ECO_PARK'
  | 'STAD_IMPERIAL_CITADEL'
  | 'STAD_CYBER_SUPERDOME'
  | 'STAD_WORLD_CATHEDRAL';

export interface BuyableStadiumSpec {
  id: BuyableStadiumId;
  tier: number;
  icon: string;
  name: string;
  shortName: string;
  priceCredits: number;
  capacity: number;
  gateBonusCr: number;
  pitchBuffLabel: string;
  architectureDescription: string;
  roofStyle: 'OPEN_CLASSIC' | 'STEEP_CANOPY' | 'SUN_BOWL' | 'COLOSSEUM_RING' | 'GLASS_ARCH' | 'GOLDEN_CITADEL' | 'NEON_HALO' | 'WORLD_CATHEDRAL';
  accentColor: string;
  surroundColor: string;
  homeStatMult: number;
  staminaDrainMult: number;
  dynastyBonusPerMatch: number;
}

export const BUYABLE_STADIUMS_CATALOG: BuyableStadiumSpec[] = [
  {
    id: 'STAD_HOMETOWN_HERITAGE',
    tier: 1,
    icon: '🏟️',
    name: 'Hometown Heritage Ground',
    shortName: 'Heritage Ground',
    priceCredits: 0,
    capacity: 28000,
    gateBonusCr: 25,
    pitchBuffLabel: 'Default Club Stadium • +25 CR Gate Bonus/match',
    architectureDescription:
      'Classic open-air hometown football ground with loyal local terraces and corner floodlight pylons.',
    roofStyle: 'OPEN_CLASSIC',
    accentColor: '#10b981',
    surroundColor: '#1e293b',
    homeStatMult: 1.0,
    staminaDrainMult: 1.0,
    dynastyBonusPerMatch: 0,
  },
  {
    id: 'STAD_BRICK_TERRACE',
    tier: 2,
    icon: '🧱',
    name: 'Brick Terrace Fortress',
    shortName: 'Brick Fortress',
    priceCredits: 900,
    capacity: 42000,
    gateBonusCr: 80,
    pitchBuffLabel: '+80 CR/match • +1 Fortress OVR & +2% Home Tackling',
    architectureDescription:
      'Tight British-style steep red-brick cheering stands right on the touchline with roaring cantilevered canopies.',
    roofStyle: 'STEEP_CANOPY',
    accentColor: '#ef4444',
    surroundColor: '#331818',
    homeStatMult: 1.015,
    staminaDrainMult: 0.99,
    dynastyBonusPerMatch: 15,
  },
  {
    id: 'STAD_SAMBA_SUN_BOWL',
    tier: 3,
    icon: '🌴',
    name: 'Samba Sun Bowl Arena',
    shortName: 'Samba Sun Bowl',
    priceCredits: 1800,
    capacity: 58000,
    gateBonusCr: 140,
    pitchBuffLabel: '+140 CR/match • +1 Fortress OVR & +3% Home Flair',
    architectureDescription:
      'Golden curved tropical bowl with festival drum acoustics, sweeping sun-ribbed arches, and carnival banners.',
    roofStyle: 'SUN_BOWL',
    accentColor: '#f59e0b',
    surroundColor: '#1e293b',
    homeStatMult: 1.025,
    staminaDrainMult: 0.98,
    dynastyBonusPerMatch: 25,
  },
  {
    id: 'STAD_ULTRAS_COLOSSEUM',
    tier: 4,
    icon: '🔥',
    name: 'Ultras Colosseum Dome',
    shortName: 'Ultras Colosseum',
    priceCredits: 3000,
    capacity: 72000,
    gateBonusCr: 220,
    pitchBuffLabel: '+220 CR/match • +1 Fortress OVR & +4% Home Press',
    architectureDescription:
      'Twin-tier acoustic cauldron with monumental colosseum arches and permanent Curva Tifo smoke flares.',
    roofStyle: 'COLOSSEUM_RING',
    accentColor: '#f97316',
    surroundColor: '#27171c',
    homeStatMult: 1.035,
    staminaDrainMult: 0.97,
    dynastyBonusPerMatch: 40,
  },
  {
    id: 'STAD_ALPINE_ECO_PARK',
    tier: 5,
    icon: '🏔️',
    name: 'Alpine Glass & Steel Eco-Park',
    shortName: 'Alpine Eco-Park',
    priceCredits: 4500,
    capacity: 80000,
    gateBonusCr: 310,
    pitchBuffLabel: '+310 CR/match • +2 Fortress OVR & -6% Stamina Drain',
    architectureDescription:
      'Panoramic architectural glass-and-titanium truss roof with climate-controlled heated hybrid emerald turf.',
    roofStyle: 'GLASS_ARCH',
    accentColor: '#34d399',
    surroundColor: '#0f292e',
    homeStatMult: 1.045,
    staminaDrainMult: 0.94,
    dynastyBonusPerMatch: 55,
  },
  {
    id: 'STAD_IMPERIAL_CITADEL',
    tier: 6,
    icon: '🐉',
    name: 'Imperial Golden Citadel Stadium',
    shortName: 'Imperial Citadel',
    priceCredits: 6200,
    capacity: 92000,
    gateBonusCr: 420,
    pitchBuffLabel: '+420 CR/match • +2 Fortress OVR & +5% Home Stats',
    architectureDescription:
      'Royal gold filigree pillars, 360-degree LED roof halo, and ceremonial dragon pyrotechnics.',
    roofStyle: 'GOLDEN_CITADEL',
    accentColor: '#fbbf24',
    surroundColor: '#291d0e',
    homeStatMult: 1.055,
    staminaDrainMult: 0.93,
    dynastyBonusPerMatch: 70,
  },
  {
    id: 'STAD_CYBER_SUPERDOME',
    tier: 7,
    icon: '⚡',
    name: 'Cyber-Floodlight Superdome 2026',
    shortName: 'Cyber Superdome',
    priceCredits: 8500,
    capacity: 105000,
    gateBonusCr: 550,
    pitchBuffLabel: '+550 CR/match • +3 Fortress OVR & +6% Shot/Pass Speed',
    architectureDescription:
      'Neon holographic perimeter ribbon boards, laser floodlight matrix, and 360° retractable sky-roof.',
    roofStyle: 'NEON_HALO',
    accentColor: '#10b981',
    surroundColor: '#091926',
    homeStatMult: 1.065,
    staminaDrainMult: 0.91,
    dynastyBonusPerMatch: 85,
  },
  {
    id: 'STAD_WORLD_CATHEDRAL',
    tier: 8,
    icon: '👑',
    name: 'Fantastic FCs World Cathedral of Football',
    shortName: 'World Cathedral',
    priceCredits: 12000,
    capacity: 125000,
    gateBonusCr: 750,
    pitchBuffLabel: '+750 CR/match • +3 Fortress OVR Max & +100 Dynasty Score',
    architectureDescription:
      'Ultimate gold-and-emerald global football monument with crown spires, fireworks, and continuous confetti storms.',
    roofStyle: 'WORLD_CATHEDRAL',
    accentColor: '#f59e0b',
    surroundColor: '#11221c',
    homeStatMult: 1.075,
    staminaDrainMult: 0.9,
    dynastyBonusPerMatch: 100,
  },
];

export function getBuyableStadiumSpec(
  id?: BuyableStadiumId | string,
): BuyableStadiumSpec {
  return (
    BUYABLE_STADIUMS_CATALOG.find((s) => s.id === id) ||
    BUYABLE_STADIUMS_CATALOG[0]
  );
}

/**
 * 20 SPECIALIZED TRAINING DRILLS WITH UPCOMING-MATCH BOOSTS, TACTICAL TRADE-OFF PENALTIES & PLAYSTYLE MASTERY UNLOCKS
 */
export type TrainingDrill12Id =
  | 'DRILL_01_RONDO'
  | 'DRILL_02_TOP_BINS'
  | 'DRILL_03_COUNTER_BLITZ'
  | 'DRILL_04_AERIAL_CROSSES'
  | 'DRILL_05_POACHER_REBOUND'
  | 'DRILL_06_STREET_FLAIR'
  | 'DRILL_07_DEEP_REGISTA'
  | 'DRILL_08_ENGANCHE_10'
  | 'DRILL_09_LA_PAUSA_PIVOT'
  | 'DRILL_10_RELATIONISM_1_2'
  | 'DRILL_11_GEGENPRESS'
  | 'DRILL_12_CATENACCIO'
  | 'DRILL_13_GK_GAUNTLET'
  | 'DRILL_14_OFFSIDE_TRAP'
  | 'DRILL_15_SLIDE_LOCKDOWN'
  | 'DRILL_16_MARATHON_COND'
  | 'DRILL_17_ICE_BATH'
  | 'DRILL_18_VIDEO_SCOUT'
  | 'DRILL_19_WINGBACK_SHUTTLE'
  | 'DRILL_20_CLUTCH_90_SIM'
  | 'DRILL_21_RONDO_CAGE'
  | 'DRILL_22_BLIND_SIDE_SHADOW'
  | 'DRILL_23_REST_DEFENSE_8V6'
  | 'DRILL_24_SWEEPER_GK_1V1'
  | 'DRILL_25_SET_PIECE_TRAIN'
  | 'DRILL_26_6SEC_HUNTING_PACK'
  | 'DRILL_27_DOUBLE_PIVOT_BAIT'
  | 'DRILL_28_INVERTED_WINGER_WHIP'
  | 'DRILL_29_BACK_FOUR_PENDULUM'
  | 'DRILL_30_PLYOMETRIC_SPRINT_LAB'
  | 'DRILL_31_CRYOTHERAPY_CLINIC'
  | 'DRILL_32_PENALTY_PANENKA_LAB'
  // Legacy ID compatibility aliases
  | 'DRILL_03_GEGENPRESS'
  | 'DRILL_04_CATENACCIO'
  | 'DRILL_05_COUNTER_BLITZ'
  | 'DRILL_06_AERIAL_CORNER'
  | 'DRILL_07_GK_GAUNTLET'
  | 'DRILL_08_OFFSIDE_TRAP'
  | 'DRILL_09_STREET_FLAIR'
  | 'DRILL_10_MARATHON_COND'
  | 'DRILL_11_ICE_BATH'
  | 'DRILL_12_VIDEO_SCOUT';

export type TrainingCategoryId =
  | 'ATTACKING'
  | 'MIDFIELD_POSSESSION'
  | 'DEFENSIVE_GK'
  | 'PHYSICAL_MENTAL';

export interface TrainingDrill12Spec {
  id: TrainingDrill12Id;
  number: number;
  category: TrainingCategoryId;
  categoryLabel: string;
  icon: string;
  title: string;
  shortTitle: string;
  boostLabel: string;
  penaltyLabel: string;
  unlockPlayStyleId: PlayStyleTraitId;
  visualMode:
  | 'RONDO'
  | 'FREE_KICK'
  | 'PRESS_SCRIMMAGE'
  | 'DEFENSE_WALL'
  | 'SPRINT_SHUTTLE'
  | 'GK_REFLEX';
  passSpeedMult: number;
  shotSpeedMult: number;
  pressSpeedMult: number;
  tackleRadiusMult: number;
  gkSaveBonus: number;
  startingStaminaDelta: number;
  staminaDrainMult: number;
  permanentStatKey: 'passing' | 'shooting' | 'tackling' | 'pace' | 'stamina';
  methodology?: string;
  injuryRiskModPct?: number;
  healsInjuryDays?: number;
}

export const TRAINING_DRILLS_12_CATALOG: TrainingDrill12Spec[] = [
  // ================= #1–#5 ATTACKING (5 DRILLS) =================
  {
    id: 'DRILL_01_RONDO',
    number: 1,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '⚡',
    title: 'Rondo One-Touch Mastery',
    shortTitle: 'Rondo One-Touch',
    boostLabel: '+15% Short Pass & Possession',
    penaltyLabel: '-6% Long-Ball Directness',
    unlockPlayStyleId: 'TIKI_TAKA_MAESTRO',
    visualMode: 'RONDO',
    passSpeedMult: 1.15,
    shotSpeedMult: 1.02,
    pressSpeedMult: 1.04,
    tackleRadiusMult: 1.0,
    gkSaveBonus: 0,
    startingStaminaDelta: -4,
    staminaDrainMult: 1.03,
    permanentStatKey: 'passing',
  },
  {
    id: 'DRILL_02_TOP_BINS',
    number: 2,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '🎯',
    title: 'Top-Bins Finesse & Free-Kick Clinic',
    shortTitle: 'Top-Bins Clinic',
    boostLabel: '+18% Shot Accuracy & Set-Pieces',
    penaltyLabel: '-8% Defensive Track-Back',
    unlockPlayStyleId: 'FWD_FINESSE_CURLER',
    visualMode: 'FREE_KICK',
    passSpeedMult: 1.02,
    shotSpeedMult: 1.18,
    pressSpeedMult: 0.94,
    tackleRadiusMult: 0.94,
    gkSaveBonus: 0,
    startingStaminaDelta: -3,
    staminaDrainMult: 1.0,
    permanentStatKey: 'shooting',
  },
  {
    id: 'DRILL_03_COUNTER_BLITZ',
    number: 3,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '🚀',
    title: 'Counter-Attack 3-Pass Blitz',
    shortTitle: '3-Pass Counter Blitz',
    boostLabel: '+20% Breakaway Sprint & Through-Balls',
    penaltyLabel: '-10% Midfield Possession Hold',
    unlockPlayStyleId: 'SPEED_DEMON',
    visualMode: 'SPRINT_SHUTTLE',
    passSpeedMult: 1.14,
    shotSpeedMult: 1.1,
    pressSpeedMult: 1.16,
    tackleRadiusMult: 0.94,
    gkSaveBonus: 0,
    startingStaminaDelta: -5,
    staminaDrainMult: 1.05,
    permanentStatKey: 'pace',
  },
  {
    id: 'DRILL_04_AERIAL_CROSSES',
    number: 4,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '🗼',
    title: 'Aerial Bombardment & Target-Man Crosses',
    shortTitle: 'Aerial & Crosses',
    boostLabel: '+22% Header & Volley Conversion',
    penaltyLabel: '-8% Ground Dribbling Agility',
    unlockPlayStyleId: 'FWD_TARGET_AERIAL_HAMMER',
    visualMode: 'FREE_KICK',
    passSpeedMult: 1.08,
    shotSpeedMult: 1.2,
    pressSpeedMult: 0.95,
    tackleRadiusMult: 1.04,
    gkSaveBonus: 0,
    startingStaminaDelta: -4,
    staminaDrainMult: 1.02,
    permanentStatKey: 'shooting',
  },
  {
    id: 'DRILL_05_POACHER_REBOUND',
    number: 5,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '🦊',
    title: 'Six-Yard Poacher & Rebound Instincts',
    shortTitle: 'Six-Yard Poacher',
    boostLabel: '+22% First-Time Tap-Ins & Cutbacks',
    penaltyLabel: '-8% Long-Range Shot Power',
    unlockPlayStyleId: 'FWD_FOX_IN_THE_BOX',
    visualMode: 'FREE_KICK',
    passSpeedMult: 1.05,
    shotSpeedMult: 1.22,
    pressSpeedMult: 1.04,
    tackleRadiusMult: 0.96,
    gkSaveBonus: 0,
    startingStaminaDelta: -3,
    staminaDrainMult: 1.0,
    permanentStatKey: 'shooting',
  },

  // ================= #6–#10 MIDFIELD & POSSESSION (5 DRILLS) =================
  {
    id: 'DRILL_06_STREET_FLAIR',
    number: 6,
    category: 'MIDFIELD_POSSESSION',
    categoryLabel: 'Midfield & Possession',
    icon: '🕺',
    title: '1-v-1 Street Flair & Nutmeg Workshop',
    shortTitle: 'Street Flair & Nutmegs',
    boostLabel: '+20% Dribbling & Hero Moment Chip',
    penaltyLabel: '-10% Team Passing Discipline',
    unlockPlayStyleId: 'FWD_FLAIR_DRIBBLER',
    visualMode: 'RONDO',
    passSpeedMult: 0.93,
    shotSpeedMult: 1.15,
    pressSpeedMult: 1.12,
    tackleRadiusMult: 0.96,
    gkSaveBonus: 0,
    startingStaminaDelta: -4,
    staminaDrainMult: 1.02,
    permanentStatKey: 'pace',
  },
  {
    id: 'DRILL_07_DEEP_REGISTA',
    number: 7,
    category: 'MIDFIELD_POSSESSION',
    categoryLabel: 'Midfield & Possession',
    icon: '🧭',
    title: 'Deep-Lying Regista & Diagonal Switches',
    shortTitle: 'Deep Regista Switches',
    boostLabel: '+20% Long Switch-of-Play & Vision',
    penaltyLabel: '-8% Box-to-Box Tackling Bite',
    unlockPlayStyleId: 'MID_DEEP_REGISTA',
    visualMode: 'RONDO',
    passSpeedMult: 1.2,
    shotSpeedMult: 1.02,
    pressSpeedMult: 0.96,
    tackleRadiusMult: 0.94,
    gkSaveBonus: 0,
    startingStaminaDelta: -3,
    staminaDrainMult: 0.98,
    permanentStatKey: 'passing',
  },
  {
    id: 'DRILL_08_ENGANCHE_10',
    number: 8,
    category: 'MIDFIELD_POSSESSION',
    categoryLabel: 'Midfield & Possession',
    icon: '🎨',
    title: 'Half-Space #10 Enganche Through-Balls',
    shortTitle: 'Enganche #10 Vision',
    boostLabel: '+22% Final-Third Key Passes & Assists',
    penaltyLabel: '-9% Central Defensive Cover',
    unlockPlayStyleId: 'MID_ENGANCHE_CREATOR',
    visualMode: 'RONDO',
    passSpeedMult: 1.22,
    shotSpeedMult: 1.08,
    pressSpeedMult: 0.95,
    tackleRadiusMult: 0.93,
    gkSaveBonus: 0,
    startingStaminaDelta: -3,
    staminaDrainMult: 1.0,
    permanentStatKey: 'passing',
  },
  {
    id: 'DRILL_09_LA_PAUSA_PIVOT',
    number: 9,
    category: 'MIDFIELD_POSSESSION',
    categoryLabel: 'Midfield & Possession',
    icon: '🌀',
    title: 'Press-Resistant La Pausa & Pivot Turns',
    shortTitle: 'La Pausa Pivot Turns',
    boostLabel: '+20% Ball Retention Under High Press',
    penaltyLabel: '-8% Counter-Attack Tempo',
    unlockPlayStyleId: 'MID_PRESS_RESISTANT_TURN',
    visualMode: 'RONDO',
    passSpeedMult: 1.16,
    shotSpeedMult: 0.98,
    pressSpeedMult: 1.04,
    tackleRadiusMult: 1.04,
    gkSaveBonus: 0,
    startingStaminaDelta: -2,
    staminaDrainMult: 0.96,
    permanentStatKey: 'passing',
  },
  {
    id: 'DRILL_10_RELATIONISM_1_2',
    number: 10,
    category: 'MIDFIELD_POSSESSION',
    categoryLabel: 'Midfield & Possession',
    icon: '🔀',
    title: 'Relationism 1-2 Wall-Pass Triangles',
    shortTitle: 'Relationism 1-2s',
    boostLabel: '+20% Give-and-Go Combination Speed',
    penaltyLabel: '-9% Wide Crossing Presence',
    unlockPlayStyleId: 'MID_RELATIONISM_COMBINER',
    visualMode: 'RONDO',
    passSpeedMult: 1.2,
    shotSpeedMult: 1.06,
    pressSpeedMult: 1.06,
    tackleRadiusMult: 0.96,
    gkSaveBonus: 0,
    startingStaminaDelta: -4,
    staminaDrainMult: 1.02,
    permanentStatKey: 'passing',
  },

  // ================= #11–#15 DEFENSIVE & GOALKEEPING (5 DRILLS) =================
  {
    id: 'DRILL_11_GEGENPRESS',
    number: 11,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🔥',
    title: 'Heavy-Metal Gegenpress Scrimmage',
    shortTitle: 'Gegenpress Scrimmage',
    boostLabel: '+20% Pressing Speed & High Turnovers',
    penaltyLabel: '-12% Starting Stamina',
    unlockPlayStyleId: 'MID_COUNTER_PRESS_TRIGGER',
    visualMode: 'PRESS_SCRIMMAGE',
    passSpeedMult: 1.04,
    shotSpeedMult: 1.05,
    pressSpeedMult: 1.2,
    tackleRadiusMult: 1.14,
    gkSaveBonus: 0,
    startingStaminaDelta: -12,
    staminaDrainMult: 1.12,
    permanentStatKey: 'tackling',
  },
  {
    id: 'DRILL_12_CATENACCIO',
    number: 12,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🧱',
    title: 'Low-Block Catenaccio Fortress Drill',
    shortTitle: 'Catenaccio Fortress',
    boostLabel: '+20% Tackle & Shot-Blocking Radius',
    penaltyLabel: '-10% Attacking Transition Speed',
    unlockPlayStyleId: 'BRICK_WALL',
    visualMode: 'DEFENSE_WALL',
    passSpeedMult: 0.98,
    shotSpeedMult: 0.96,
    pressSpeedMult: 0.92,
    tackleRadiusMult: 1.2,
    gkSaveBonus: 0.06,
    startingStaminaDelta: -4,
    staminaDrainMult: 0.95,
    permanentStatKey: 'tackling',
  },
  {
    id: 'DRILL_13_GK_GAUNTLET',
    number: 13,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🧤',
    title: 'Goalkeeper Penalty & Reflex Gauntlet',
    shortTitle: 'GK Reflex Gauntlet',
    boostLabel: '+22% GK Save Reflexes & Shootout Hints',
    penaltyLabel: '-6% Outfield Build-Up Sharpness',
    unlockPlayStyleId: 'PENALTY_PSYCHIC',
    visualMode: 'GK_REFLEX',
    passSpeedMult: 0.94,
    shotSpeedMult: 0.98,
    pressSpeedMult: 1.0,
    tackleRadiusMult: 1.05,
    gkSaveBonus: 0.18,
    startingStaminaDelta: 0,
    staminaDrainMult: 0.98,
    permanentStatKey: 'tackling',
  },
  {
    id: 'DRILL_14_OFFSIDE_TRAP',
    number: 14,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '📐',
    title: 'Offside Trap & Sweeper-Keeper High Line',
    shortTitle: 'Offside Trap High Line',
    boostLabel: '+20% Offside Trap & Rush-Out Timing',
    penaltyLabel: '-10% Deep Box Marking if Broken',
    unlockPlayStyleId: 'DEF_OFFSIDE_MARSHAL',
    visualMode: 'DEFENSE_WALL',
    passSpeedMult: 1.06,
    shotSpeedMult: 1.0,
    pressSpeedMult: 1.12,
    tackleRadiusMult: 1.14,
    gkSaveBonus: 0.08,
    startingStaminaDelta: -5,
    staminaDrainMult: 1.04,
    permanentStatKey: 'tackling',
  },
  {
    id: 'DRILL_15_SLIDE_LOCKDOWN',
    number: 15,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🛷',
    title: 'Last-Ditch Slide Tackle & 1-v-1 Lockdown',
    shortTitle: 'Slide Tackle Lockdown',
    boostLabel: '+22% Recovery Tackle & Striker Lockdown',
    penaltyLabel: '-8% Foul/Free-Kick Caution',
    unlockPlayStyleId: 'DEF_SLIDE_SURGEON',
    visualMode: 'DEFENSE_WALL',
    passSpeedMult: 0.98,
    shotSpeedMult: 1.0,
    pressSpeedMult: 1.14,
    tackleRadiusMult: 1.22,
    gkSaveBonus: 0.04,
    startingStaminaDelta: -5,
    staminaDrainMult: 1.04,
    permanentStatKey: 'tackling',
  },

  // ================= #16–#20 PHYSICAL & TACTICAL INTELLIGENCE (5 DRILLS) =================
  {
    id: 'DRILL_16_MARATHON_COND',
    number: 16,
    category: 'PHYSICAL_MENTAL',
    categoryLabel: 'Physical & Tactical',
    icon: '🏋️',
    title: 'Ultra-Endurance Marathon Conditioning',
    shortTitle: 'Marathon Conditioning',
    boostLabel: '+25% 90-Minute Stamina Capacity',
    penaltyLabel: '-8% First-Half Explosive Burst',
    unlockPlayStyleId: 'MID_BOX_TO_BOX_ENGINE',
    visualMode: 'SPRINT_SHUTTLE',
    passSpeedMult: 1.02,
    shotSpeedMult: 1.0,
    pressSpeedMult: 0.96,
    tackleRadiusMult: 1.04,
    gkSaveBonus: 0,
    startingStaminaDelta: 8,
    staminaDrainMult: 0.75,
    permanentStatKey: 'stamina',
  },
  {
    id: 'DRILL_17_ICE_BATH',
    number: 17,
    category: 'PHYSICAL_MENTAL',
    categoryLabel: 'Physical & Tactical',
    icon: '🧘',
    title: 'Ice-Bath & Sports Science Hydro-Recovery',
    shortTitle: 'Ice-Bath Hydro-Recovery',
    boostLabel: 'Restores +25% Squad Stamina & +15% Morale',
    penaltyLabel: '-5% Early-Match Aggression',
    unlockPlayStyleId: 'DEF_CAPTAIN_AURA',
    visualMode: 'GK_REFLEX',
    passSpeedMult: 1.04,
    shotSpeedMult: 1.02,
    pressSpeedMult: 0.98,
    tackleRadiusMult: 0.96,
    gkSaveBonus: 0.04,
    startingStaminaDelta: 25,
    staminaDrainMult: 0.85,
    permanentStatKey: 'stamina',
  },
  {
    id: 'DRILL_18_VIDEO_SCOUT',
    number: 18,
    category: 'PHYSICAL_MENTAL',
    categoryLabel: 'Physical & Tactical',
    icon: '🧠',
    title: 'Video Room Rival Scout & Anti-Meta Study',
    shortTitle: 'Video Room Anti-Meta',
    boostLabel: '+20% Tactical Counter-System Bonus & Interceptions',
    penaltyLabel: '-6% Creative Improv',
    unlockPlayStyleId: 'MID_THREAD_NEEDLE',
    visualMode: 'PRESS_SCRIMMAGE',
    passSpeedMult: 1.14,
    shotSpeedMult: 1.02,
    pressSpeedMult: 1.1,
    tackleRadiusMult: 1.16,
    gkSaveBonus: 0.06,
    startingStaminaDelta: 5,
    staminaDrainMult: 0.9,
    permanentStatKey: 'passing',
  },
  {
    id: 'DRILL_19_WINGBACK_SHUTTLE',
    number: 19,
    category: 'PHYSICAL_MENTAL',
    categoryLabel: 'Physical & Tactical',
    icon: '🚂',
    title: 'Wing-Back Overlapping & Underlapping Shuttle',
    shortTitle: 'Wing-Back Shuttle',
    boostLabel: '+20% Full-Back Overlap Speed & Stamina',
    penaltyLabel: '-9% Center-Back Flank Protection',
    unlockPlayStyleId: 'DEF_OVERLAPPING_EXPRESS',
    visualMode: 'SPRINT_SHUTTLE',
    passSpeedMult: 1.1,
    shotSpeedMult: 1.06,
    pressSpeedMult: 1.18,
    tackleRadiusMult: 0.95,
    gkSaveBonus: 0,
    startingStaminaDelta: 2,
    staminaDrainMult: 0.88,
    permanentStatKey: 'pace',
  },
  {
    id: 'DRILL_20_CLUTCH_90_SIM',
    number: 20,
    category: 'PHYSICAL_MENTAL',
    categoryLabel: 'Physical & Tactical',
    icon: '⌚',
    title: '90th-Minute Clutch Mentality & Penalty Sim',
    shortTitle: "90' Clutch Mentality",
    boostLabel: "+25% Late-Game 75'+ Finishing & Composure",
    penaltyLabel: '-6% First-Half Conservation',
    unlockPlayStyleId: 'FWD_CLUTCH_90_ICON',
    visualMode: 'FREE_KICK',
    passSpeedMult: 1.06,
    shotSpeedMult: 1.22,
    pressSpeedMult: 1.08,
    tackleRadiusMult: 1.04,
    gkSaveBonus: 0.08,
    startingStaminaDelta: 4,
    staminaDrainMult: 0.92,
    permanentStatKey: 'shooting',
  },
  // ================= #21–#32 REAL-LIFE PRO COACHING DRILLS (12 NEW DRILLS) =================
  {
    id: 'DRILL_21_RONDO_CAGE',
    number: 21,
    category: 'MIDFIELD_POSSESSION',
    categoryLabel: 'Midfield & Possession',
    icon: '⚡',
    title: '4v4+3 Positional Rondo Transition Cage',
    shortTitle: '4v4+3 Rondo Cage',
    boostLabel: '+18% Press Resistance & Third-Man Passing',
    penaltyLabel: '-8% Starting Stamina',
    unlockPlayStyleId: 'MID_TEMPO_METRONOME',
    visualMode: 'RONDO',
    passSpeedMult: 1.18,
    shotSpeedMult: 1.04,
    pressSpeedMult: 1.08,
    tackleRadiusMult: 1.04,
    gkSaveBonus: 0,
    startingStaminaDelta: -8,
    staminaDrainMult: 1.02,
    permanentStatKey: 'passing',
    methodology: 'Elite Academy 15x15m 4v4+3 neutral-bumper positional rondo cage.',
    injuryRiskModPct: 1,
  },
  {
    id: 'DRILL_22_BLIND_SIDE_SHADOW',
    number: 22,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '🎯',
    title: 'Blind-Side Third-Man Shadow Run Pattern (11v0)',
    shortTitle: '11v0 Shadow Pattern',
    boostLabel: '+20% Off-Ball Attacking Runs & Timing',
    penaltyLabel: '-7% Defensive Duel Sharpness',
    unlockPlayStyleId: 'FWD_GHOST_BEHIND_LINE',
    visualMode: 'SPRINT_SHUTTLE',
    passSpeedMult: 1.16,
    shotSpeedMult: 1.16,
    pressSpeedMult: 1.02,
    tackleRadiusMult: 0.93,
    gkSaveBonus: 0,
    startingStaminaDelta: -5,
    staminaDrainMult: 0.98,
    permanentStatKey: 'shooting',
    methodology: 'Choreographed 11v0 automatism pattern attacking the defender blind shoulder.',
    injuryRiskModPct: -1,
  },
  {
    id: 'DRILL_23_REST_DEFENSE_8V6',
    number: 23,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🧱',
    title: '8v6 Defensive Rest-Defense Counter-Prevention',
    shortTitle: '8v6 Rest-Defense',
    boostLabel: '+22% Counter-Attack Stopping & Recovery',
    penaltyLabel: '-8% Final-Third Creativity',
    unlockPlayStyleId: 'DEF_INVERTED_PIVOT',
    visualMode: 'DEFENSE_WALL',
    passSpeedMult: 1.06,
    shotSpeedMult: 0.94,
    pressSpeedMult: 1.15,
    tackleRadiusMult: 1.22,
    gkSaveBonus: 0.06,
    startingStaminaDelta: -6,
    staminaDrainMult: 0.96,
    permanentStatKey: 'tackling',
    methodology: '3+2 rest-defense lock drill stopping sudden 2-pass counter transitions.',
    injuryRiskModPct: 0,
  },
  {
    id: 'DRILL_24_SWEEPER_GK_1V1',
    number: 24,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🧤',
    title: 'Sweeper-Keeper 1v1 Angle-Closing & Chip Defense',
    shortTitle: 'Sweeper-Keeper 1v1',
    boostLabel: '+22% GK 1v1 Rush & Chip Save Reflex',
    penaltyLabel: '-5% Corner Claiming',
    unlockPlayStyleId: 'GK_ONE_ON_ONE_WALL',
    visualMode: 'GK_REFLEX',
    passSpeedMult: 1.08,
    shotSpeedMult: 1.0,
    pressSpeedMult: 1.06,
    tackleRadiusMult: 1.08,
    gkSaveBonus: 0.22,
    startingStaminaDelta: -4,
    staminaDrainMult: 0.96,
    permanentStatKey: 'tackling',
    methodology: 'Sweeper-Keeper 1v1 spread-block stance & high-line through-ball sweeping.',
    injuryRiskModPct: -1,
  },
  {
    id: 'DRILL_25_SET_PIECE_TRAIN',
    number: 25,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '📐',
    title: 'Set-Piece Near-Post Blocker & Far-Post Decoy Train',
    shortTitle: 'Set-Piece Decoy Train',
    boostLabel: '+24% Corner & Free-Kick Goal Conversion',
    penaltyLabel: '-6% Open-Play Tempo',
    unlockPlayStyleId: 'MID_DEADBALL_SPECIALIST',
    visualMode: 'FREE_KICK',
    passSpeedMult: 1.1,
    shotSpeedMult: 1.24,
    pressSpeedMult: 0.95,
    tackleRadiusMult: 1.06,
    gkSaveBonus: 0.05,
    startingStaminaDelta: -4,
    staminaDrainMult: 0.97,
    permanentStatKey: 'shooting',
    methodology: 'Modern set-piece coach blocker screens & 4-man back-post runs.',
    injuryRiskModPct: -1,
  },
  {
    id: 'DRILL_26_6SEC_HUNTING_PACK',
    number: 26,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🔥',
    title: '6-Second Counter-Press Hunting Pack Trigger',
    shortTitle: '6s Hunting Pack',
    boostLabel: '+22% Immediate Ball Recovery After Turnover',
    penaltyLabel: '-13% Stamina & +4% Muscle Strain Risk',
    unlockPlayStyleId: 'MID_BALL_WINNING_DESTROYER',
    visualMode: 'PRESS_SCRIMMAGE',
    passSpeedMult: 1.05,
    shotSpeedMult: 1.1,
    pressSpeedMult: 1.24,
    tackleRadiusMult: 1.2,
    gkSaveBonus: 0,
    startingStaminaDelta: -13,
    staminaDrainMult: 1.14,
    permanentStatKey: 'tackling',
    methodology: 'Siren-triggered 6-second 4-man hunting pack swarm immediately on turnover.',
    injuryRiskModPct: 4,
  },
  {
    id: 'DRILL_27_DOUBLE_PIVOT_BAIT',
    number: 27,
    category: 'MIDFIELD_POSSESSION',
    categoryLabel: 'Midfield & Possession',
    icon: '🧭',
    title: 'Double-Pivot Press-Bait & Line-Breaking Pass',
    shortTitle: 'Double-Pivot Press-Bait',
    boostLabel: '+20% Build-Up From Back Under Press',
    penaltyLabel: '-7% Long-Ball Accuracy',
    unlockPlayStyleId: 'GK_PRESS_RESISTANT_FEET',
    visualMode: 'RONDO',
    passSpeedMult: 1.2,
    shotSpeedMult: 1.02,
    pressSpeedMult: 1.04,
    tackleRadiusMult: 1.04,
    gkSaveBonus: 0.04,
    startingStaminaDelta: -5,
    staminaDrainMult: 0.96,
    permanentStatKey: 'passing',
    methodology: 'GK + 2 CBs + Double Pivot studs-on-ball baiting to break the first press line.',
    injuryRiskModPct: -1,
  },
  {
    id: 'DRILL_28_INVERTED_WINGER_WHIP',
    number: 28,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '🚀',
    title: 'Inverted Winger Cut-Inside & Far-Post Whip',
    shortTitle: 'Inverted Winger Cut-In',
    boostLabel: '+22% Edge-of-Box Curled Shots',
    penaltyLabel: '-8% Traditional Touchline Crossing',
    unlockPlayStyleId: 'FWD_CUT_INSIDE_WINGER',
    visualMode: 'FREE_KICK',
    passSpeedMult: 1.04,
    shotSpeedMult: 1.22,
    pressSpeedMult: 1.06,
    tackleRadiusMult: 0.95,
    gkSaveBonus: 0,
    startingStaminaDelta: -6,
    staminaDrainMult: 1.01,
    permanentStatKey: 'shooting',
    methodology: 'Signature inverted-winger 1v1 cut-inside slalom & far-post top-corner curler.',
    injuryRiskModPct: 1,
  },
  {
    id: 'DRILL_29_BACK_FOUR_PENDULUM',
    number: 29,
    category: 'DEFENSIVE_GK',
    categoryLabel: 'Defensive & GK',
    icon: '🛡️',
    title: 'Back-Four Sliding Pendulum & Cover-Shadow Shift',
    shortTitle: 'Back-4 Pendulum Shift',
    boostLabel: '+20% Defensive Line Zonal Coverage',
    penaltyLabel: '-7% High-Press Aggression',
    unlockPlayStyleId: 'DEF_SHOT_BLOCKER',
    visualMode: 'DEFENSE_WALL',
    passSpeedMult: 1.04,
    shotSpeedMult: 0.96,
    pressSpeedMult: 0.94,
    tackleRadiusMult: 1.2,
    gkSaveBonus: 0.08,
    startingStaminaDelta: -5,
    staminaDrainMult: 0.94,
    permanentStatKey: 'tackling',
    methodology: 'Synchronized 4-defender rope pendulum shifting horizontally to seal through-lanes.',
    injuryRiskModPct: -2,
  },
  {
    id: 'DRILL_30_PLYOMETRIC_SPRINT_LAB',
    number: 30,
    category: 'PHYSICAL_MENTAL',
    categoryLabel: 'Physical & Tactical',
    icon: '🏋️',
    title: 'Plyometric Explosive First-5-Yards Sprint Lab',
    shortTitle: 'Plyometric Sprint Lab',
    boostLabel: '+20% Acceleration Burst & Breakaway Pace',
    penaltyLabel: '-10% Stamina & +3% Hamstring Fatigue Risk',
    unlockPlayStyleId: 'DEF_RECOVERY_SPRINTER',
    visualMode: 'SPRINT_SHUTTLE',
    passSpeedMult: 1.04,
    shotSpeedMult: 1.08,
    pressSpeedMult: 1.2,
    tackleRadiusMult: 1.06,
    gkSaveBonus: 0,
    startingStaminaDelta: -10,
    staminaDrainMult: 1.08,
    permanentStatKey: 'pace',
    methodology: 'Resistance-parachute sleds, box-jump hurdles, and laser-timed 5-yard sprints.',
    injuryRiskModPct: 3,
  },
  {
    id: 'DRILL_31_CRYOTHERAPY_CLINIC',
    number: 31,
    category: 'PHYSICAL_MENTAL',
    categoryLabel: 'Physical & Tactical',
    icon: '🧬',
    title: 'Cryotherapy, Massage & Active Injury Prevention Clinic',
    shortTitle: 'Cryo & Physio Clinic',
    boostLabel: 'Heals -1 MD Injury, +30% Stamina & -60% Injury Risk!',
    penaltyLabel: '-6% Early Match Sharpness',
    unlockPlayStyleId: 'MID_BOX_TO_BOX_ENGINE',
    visualMode: 'GK_REFLEX',
    passSpeedMult: 1.02,
    shotSpeedMult: 0.96,
    pressSpeedMult: 0.96,
    tackleRadiusMult: 0.98,
    gkSaveBonus: 0.05,
    startingStaminaDelta: 30,
    staminaDrainMult: 0.78,
    permanentStatKey: 'stamina',
    methodology: '-110°C whole-body cryotherapy chambers, sports physio massage & nordic hamstring rehab.',
    injuryRiskModPct: -60,
    healsInjuryDays: 1,
  },
  {
    id: 'DRILL_32_PENALTY_PANENKA_LAB',
    number: 32,
    category: 'ATTACKING',
    categoryLabel: 'Attacking',
    icon: '🧤',
    title: 'Penalty Shootout Psychological Staredown & Panenka Lab',
    shortTitle: 'Penalty & Panenka Lab',
    boostLabel: '+25% Penalty Conversion & Keeper Read',
    penaltyLabel: '-5% Open-Play Stamina',
    unlockPlayStyleId: 'FWD_PANENKA_CHIP_ARTIST',
    visualMode: 'FREE_KICK',
    passSpeedMult: 1.04,
    shotSpeedMult: 1.2,
    pressSpeedMult: 1.0,
    tackleRadiusMult: 1.0,
    gkSaveBonus: 0.16,
    startingStaminaDelta: -5,
    staminaDrainMult: 0.98,
    permanentStatKey: 'shooting',
    methodology: 'Heart-rate variability shootout simulation, keeper eye-deception & Panenka dinks.',
    injuryRiskModPct: -2,
  },
];

export const TRAINING_PROGRAMS = TRAINING_DRILLS_12_CATALOG;

const LEGACY_DRILL_ID_MAP: Record<string, TrainingDrill12Id> = {
  DRILL_03_GEGENPRESS: 'DRILL_11_GEGENPRESS',
  DRILL_04_CATENACCIO: 'DRILL_12_CATENACCIO',
  DRILL_05_COUNTER_BLITZ: 'DRILL_03_COUNTER_BLITZ',
  DRILL_06_AERIAL_CORNER: 'DRILL_04_AERIAL_CROSSES',
  DRILL_07_GK_GAUNTLET: 'DRILL_13_GK_GAUNTLET',
  DRILL_08_OFFSIDE_TRAP: 'DRILL_14_OFFSIDE_TRAP',
  DRILL_09_STREET_FLAIR: 'DRILL_06_STREET_FLAIR',
  DRILL_10_MARATHON_COND: 'DRILL_16_MARATHON_COND',
  DRILL_11_ICE_BATH: 'DRILL_17_ICE_BATH',
  DRILL_12_VIDEO_SCOUT: 'DRILL_18_VIDEO_SCOUT',
};

export function getTrainingDrill12Spec(
  id?: TrainingDrill12Id | string | null,
): TrainingDrill12Spec | undefined {
  if (!id) return undefined;
  const resolvedId = LEGACY_DRILL_ID_MAP[id] || id;
  return TRAINING_DRILLS_12_CATALOG.find((d) => d.id === resolvedId);
}

export type TacticalBountyId =
  | 'CLEAN_SHEET_FORTRESS'
  | 'POSSESSION_MAESTRO'
  | 'TACTICAL_TOUCHLINE_MASTER';

export interface TacticalBountySpec {
  id: TacticalBountyId;
  code: 'A' | 'B' | 'C';
  title: string;
  shortTitle: string;
  icon: string;
  rewardCredits: number;
  conditionText: string;
}

export const TACTICAL_BOUNTIES_CATALOG: TacticalBountySpec[] = [
  {
    id: 'CLEAN_SHEET_FORTRESS',
    code: 'A',
    title: 'Clean Sheet Fortress',
    shortTitle: 'Clean Sheet',
    icon: '🛡️',
    rewardCredits: 600,
    conditionText: 'Finish the match without conceding a goal (0 GA).',
  },
  {
    id: 'POSSESSION_MAESTRO',
    code: 'B',
    title: 'Possession Maestro',
    shortTitle: '55%+ Poss or 2+ Goals',
    icon: '🎯',
    rewardCredits: 500,
    conditionText: 'Finish with >= 55% possession OR score 2+ goals.',
  },
  {
    id: 'TACTICAL_TOUCHLINE_MASTER',
    code: 'C',
    title: 'Tactical Touchline Master',
    shortTitle: 'Tactical Goal',
    icon: '⚡',
    rewardCredits: 800,
    conditionText:
      'Score a goal after triggering a Touchline Shout, Substitution, or Hero Moment.',
  },
];

export type HalftimeTeamTalkId =
  | 'PASSION_PRIDE'
  | 'HAIRDRYER_TREATMENT'
  | 'TACTICAL_CHALKBOARD'
  | 'LOCK_DOWN_RESULT';

export interface HalftimeTeamTalkSpec {
  id: HalftimeTeamTalkId;
  icon: string;
  title: string;
  subtitle: string;
  effectSummary: string;
  coachPose: CoachAnimState;
  coachBubble: string;
}

export const HALFTIME_TEAM_TALKS_CATALOG: HalftimeTeamTalkSpec[] = [
  {
    id: 'PASSION_PRIDE',
    icon: '🔥',
    title: '"Passion & Pride!" (Encourage)',
    subtitle: 'Rally the dressing room for the badge',
    effectSummary: 'Restores +12% Squad Stamina & boosts Morale for the 2nd half',
    coachPose: 'CELEBRATING',
    coachBubble: 'PLAY FOR THE BADGE!',
  },
  {
    id: 'HAIRDRYER_TREATMENT',
    icon: '⚡',
    title: '"Hairdryer Treatment!" (Demand More)',
    subtitle: 'High-voltage touchline wake-up call',
    effectSummary: '+15% Shot Power, Pressing Speed & Aggression for 25 mins',
    coachPose: 'SHOUTING',
    coachBubble: 'WAKE UP! ATTACK NOW!',
  },
  {
    id: 'TACTICAL_CHALKBOARD',
    icon: '🧠',
    title: '"Tactical Chalkboard Adjustment"',
    subtitle: 'Re-calibrate half-space passing triangles',
    effectSummary: '+15% Pass Accuracy & Interception Positioning for 2nd half',
    coachPose: 'GALAXY_BRAIN',
    coachBubble: 'OVERLOAD THE HALF-SPACES!',
  },
  {
    id: 'LOCK_DOWN_RESULT',
    icon: '🛡️',
    title: '"Lock Down the Result"',
    subtitle: 'Fortify the penalty box & defensive marking',
    effectSummary: '+18% Goalkeeper Reflexes & Defensive Marking for 2nd half',
    coachPose: 'POINTING',
    coachBubble: 'LOCK THE BACKLINE!',
  },
];

export type HeroMomentChoiceId =
  | 'FINESSE_TOP_BINS'
  | 'SWEAT_SQUARE_PASS'
  | 'CHIP_DRIBBLE_KEEPER';

export interface HeroMomentChoiceSpec {
  id: HeroMomentChoiceId;
  icon: string;
  title: string;
  subtitle: string;
  boostTag: string;
}

export const HERO_MOMENT_CHOICES_CATALOG: HeroMomentChoiceSpec[] = [
  {
    id: 'FINESSE_TOP_BINS',
    icon: '🎯',
    title: 'FINESSE TOP-BINS',
    subtitle: 'Curl a precision placement shot toward the far top corner',
    boostTag: '+35% Goal Conversion (+Cannon Shot Synergy)',
  },
  {
    id: 'SWEAT_SQUARE_PASS',
    icon: '⚡',
    title: 'SWEAT / SQUARE PASS',
    subtitle: 'Whip a low pass across the box for a back-post tap-in',
    boostTag: '+40% Assist & Back-Post Tap-In Chance',
  },
  {
    id: 'CHIP_DRIBBLE_KEEPER',
    icon: '🔥',
    title: 'CHIP / DRIBBLE ROUND KEEPER',
    subtitle: 'Audacious skill move or dink over the rushing keeper',
    boostTag: '+50 CR Instant Style Bonus if Scored!',
  },
];

export type ClubFacilityId =
  | 'stadiumLevel'
  | 'youthLabLevel'
  | 'sportsScienceLevel'
  | 'analyticsSuiteLevel'
  | 'rehabClinicLevel'
  | 'youthPipelineLevel';

export interface ClubFacilitiesState {
  stadiumLevel: number; // 1..5
  youthLabLevel: number; // 1..5
  sportsScienceLevel: number; // 1..5
  analyticsSuiteLevel: number; // 1..5
  rehabClinicLevel?: number; // 1..5 (Snack-sized Rehab Clinic)
  youthPipelineLevel?: number; // 1..5 (Snack-sized Youth Pipeline)
}

export const DEFAULT_CLUB_FACILITIES: ClubFacilitiesState = {
  stadiumLevel: 1,
  youthLabLevel: 1,
  sportsScienceLevel: 1,
  analyticsSuiteLevel: 1,
  rehabClinicLevel: 1,
  youthPipelineLevel: 1,
};

export function computeFacilityMatchdayUpkeepCr(
  facilities: ClubFacilitiesState,
  isCompetitive: boolean,
): number {
  if (!isCompetitive) return 0;
  const totalUpgrades =
    Math.max(0, (facilities.stadiumLevel || 1) - 1) +
    Math.max(0, (facilities.youthLabLevel || 1) - 1) +
    Math.max(0, (facilities.sportsScienceLevel || 1) - 1) +
    Math.max(0, (facilities.analyticsSuiteLevel || 1) - 1) +
    Math.max(0, (facilities.rehabClinicLevel || 1) - 1) +
    Math.max(0, (facilities.youthPipelineLevel || 1) - 1);
  return totalUpgrades * 20;
}

export interface ClubFacilitySpec {
  id: ClubFacilityId;
  icon: string;
  title: string;
  shortTitle: string;
  description: string;
  levelCosts: [number, number, number, number, number]; // index 1..4 are upgrade costs to Lv 2..5
  effectPerLevelText: (level: number) => string;
}

export const CLUB_FACILITIES_CATALOG: ClubFacilitySpec[] = [
  {
    id: 'stadiumLevel',
    icon: '🏟️',
    title: 'Stadium Capacity & Ultra Tifo Pyro',
    shortTitle: 'Stadium & Tifo Pyro',
    description:
      'Expands terrace seating, floodlight flashbulbs, and Tifo confetti while granting a Home Gate Revenue Bonus after every match.',
    levelCosts: [0, 250, 450, 750, 1100],
    effectPerLevelText: (lv) =>
      `+${lv * 50} CR Home Gate Bonus per match & Lv.${lv} Ultra Tifo Pyro`,
  },
  {
    id: 'youthLabLevel',
    icon: '🌱',
    title: 'Elite Youth Academy Lab',
    shortTitle: 'Youth Academy Lab',
    description:
      'Boosts the OVR rating floor of newly scouted Youth Academy wonderkids and unlocks a guaranteed PlayStyle trait at Lv 3+.',
    levelCosts: [0, 250, 450, 750, 1100],
    effectPerLevelText: (lv) =>
      `+${(lv - 1) * 2} OVR Youth Floor${lv >= 3 ? ' + Guaranteed PlayStyle Trait' : ''}`,
  },
  {
    id: 'sportsScienceLevel',
    icon: '⚡',
    title: 'Sports Science & Recovery Center',
    shortTitle: 'Sports Science Center',
    description:
      'Reduces in-match player stamina drain by 6% per level and recovers +8% more stamina between matchdays.',
    levelCosts: [0, 250, 450, 750, 1100],
    effectPerLevelText: (lv) =>
      `-${lv * 6}% In-Match Fatigue Drain & +${lv * 8}% Post-Match Recovery`,
  },
  {
    id: 'analyticsSuiteLevel',
    icon: '📡',
    title: 'Tactical Analytics & Scouting Suite',
    shortTitle: 'Tactical Analytics Suite',
    description:
      'Displays a live Tactical Counter-Edge readout before and during matches and grants +3% team passing & pressing cohesion per level.',
    levelCosts: [0, 250, 450, 750, 1100],
    effectPerLevelText: (lv) =>
      `+${lv * 3}% Team Passing & Pressing Cohesion + Live Counter-Edge HUD`,
  },
  {
    id: 'rehabClinicLevel',
    icon: '🏥',
    title: 'Cryo Rehab & Physio Clinic',
    shortTitle: 'Cryo Rehab Clinic',
    description:
      'Cuts Physio injury treatment cost by 10% per level and shaves 1 extra recovery matchday off knocks at Lv.3+ (+20 CR/Lv upkeep in Competitive).',
    levelCosts: [0, 220, 400, 680, 980],
    effectPerLevelText: (lv) =>
      `-${lv * 10}% Physio Cost${lv >= 3 ? ' + -1 Injury MD Recovery' : ''}`,
  },
  {
    id: 'youthPipelineLevel',
    icon: '🌟',
    title: 'Global U21 Scouting Pipeline',
    shortTitle: 'Youth Pipeline',
    description:
      'Raises Youth Academy wonderkid potential ceiling by +2 POT per level and trims U21 signing fees by 8% per level (+20 CR/Lv upkeep in Competitive).',
    levelCosts: [0, 220, 400, 680, 980],
    effectPerLevelText: (lv) =>
      `+${(lv - 1) * 2} U21 Potential Ceiling & -${lv * 8}% Academy Cost`,
  },
];

export type PlayerPersonalityTraitId =
  | 'FIREWORK_CHAOS'
  | 'PRIMA_DONNA'
  | 'CULT_HERO'
  | 'PRESS_DARLING'
  | 'IRON_ENGINE'
  | 'DRESSING_ROOM_LEADER';

export interface PlayerPersonalityTraitSpec {
  id: PlayerPersonalityTraitId;
  icon: string;
  label: string;
  upsideText: string;
  tradeoffText: string;
  badgeColorClass: string;
}

export const PLAYER_PERSONALITY_TRAITS: Record<
  PlayerPersonalityTraitId,
  PlayerPersonalityTraitSpec
> = {
  FIREWORK_CHAOS: {
    id: 'FIREWORK_CHAOS',
    icon: '🎆',
    label: 'Firework Chaos',
    upsideText: '+8% Clutch Finishing',
    tradeoffText: '-6% Press Risk',
    badgeColorClass: 'bg-rose-500/20 border-rose-400/50 text-rose-300',
  },
  PRIMA_DONNA: {
    id: 'PRIMA_DONNA',
    icon: '👑',
    label: 'Prima Donna',
    upsideText: '+15% Merch & Hype',
    tradeoffText: '-2 Morale if Benched',
    badgeColorClass: 'bg-amber-500/20 border-amber-400/50 text-amber-300',
  },
  CULT_HERO: {
    id: 'CULT_HERO',
    icon: '🔥',
    label: 'Cult Hero',
    upsideText: '+10% Home Grit & Fans',
    tradeoffText: 'Higher Card Risk',
    badgeColorClass: 'bg-orange-500/20 border-orange-400/50 text-orange-300',
  },
  PRESS_DARLING: {
    id: 'PRESS_DARLING',
    icon: '🎙️',
    label: 'Press Darling',
    upsideText: '+4% Press Approval',
    tradeoffText: '-4% Away Edge',
    badgeColorClass: 'bg-sky-500/20 border-sky-400/50 text-sky-300',
  },
  IRON_ENGINE: {
    id: 'IRON_ENGINE',
    icon: '⚙️',
    label: 'Iron Engine',
    upsideText: '-15% Stamina Drain',
    tradeoffText: 'Lower Flair Bonus',
    badgeColorClass: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300',
  },
  DRESSING_ROOM_LEADER: {
    id: 'DRESSING_ROOM_LEADER',
    icon: '🛡️',
    label: 'Captain Leader',
    upsideText: 'Stabilizes Cliques',
    tradeoffText: 'Slower Sprint Peak',
    badgeColorClass: 'bg-indigo-500/20 border-indigo-400/50 text-indigo-300',
  },
};

export function resolvePlayerPersonalityTrait(
  playerId: string,
  shirtNumber: number,
): PlayerPersonalityTraitId {
  const keys: PlayerPersonalityTraitId[] = [
    'IRON_ENGINE',
    'CULT_HERO',
    'PRESS_DARLING',
    'FIREWORK_CHAOS',
    'PRIMA_DONNA',
    'DRESSING_ROOM_LEADER',
  ];
  let hash = shirtNumber * 17;
  for (let i = 0; i < playerId.length; i++) {
    hash = (hash * 31 + playerId.charCodeAt(i)) >>> 0;
  }
  return keys[hash % keys.length];
}

export function getPlayerPersonalityTraitSpec(
  player: Pick<SquadPlayer, 'id' | 'shirtNumber' | 'personalityTrait'>,
): PlayerPersonalityTraitSpec {
  const id =
    player.personalityTrait ||
    resolvePlayerPersonalityTrait(player.id, player.shirtNumber);
  return PLAYER_PERSONALITY_TRAITS[id];
}

export function evaluateDressingRoomCliques(squad: SquadPlayer[]): {
  status: 'HARMONIOUS' | 'BALANCED' | 'CLIQUE_FRICTION';
  badgeLabel: string;
  cohesionBonusPct: number;
  summary: string;
  beefPair: { a: SquadPlayer; b: SquadPlayer; reason: string } | null;
} {
  const starters = squad.filter((p) => p.isStarter);
  let primaCount = 0;
  let cultCount = 0;
  let chaosCount = 0;
  let leaderCount = 0;
  let primaPlayer: SquadPlayer | null = null;
  let rivalPlayer: SquadPlayer | null = null;
  for (const p of starters) {
    const t = getPlayerPersonalityTraitSpec(p).id;
    if (t === 'PRIMA_DONNA') {
      primaCount++;
      if (!primaPlayer) primaPlayer = p;
    } else if (t === 'CULT_HERO') {
      cultCount++;
      if (!rivalPlayer) rivalPlayer = p;
    } else if (t === 'FIREWORK_CHAOS') {
      chaosCount++;
      if (!rivalPlayer) rivalPlayer = p;
    } else if (t === 'DRESSING_ROOM_LEADER') {
      leaderCount++;
    }
  }
  const beefPair =
    primaPlayer && rivalPlayer
      ? {
          a: primaPlayer,
          b: rivalPlayer,
          reason: `#${primaPlayer.shirtNumber} ${primaPlayer.shortName} & #${rivalPlayer.shirtNumber} ${rivalPlayer.shortName} want the spotlight!`,
        }
      : null;
  if (leaderCount >= 1 && primaCount + chaosCount <= 3) {
    return {
      status: 'HARMONIOUS',
      badgeLabel: '🤝 HARMONIOUS (+4% Syn)',
      cohesionBonusPct: 4,
      summary: `${leaderCount} Leader(s) unite the XI cliques for +4% passing cohesion.`,
      beefPair,
    };
  }
  if ((primaCount >= 2 || (primaCount >= 1 && cultCount >= 2)) && leaderCount === 0) {
    return {
      status: 'CLIQUE_FRICTION',
      badgeLabel: '⚡ CLIQUE FRICTION (-3% Syn)',
      cohesionBonusPct: -3,
      summary: 'Prima Donnas & Cult Heroes clash without a Captain Leader — rotate XI or mediate!',
      beefPair,
    };
  }
  return {
    status: 'BALANCED',
    badgeLabel: '⚖️ BALANCED (0% Syn)',
    cohesionBonusPct: 0,
    summary: 'Dressing room cliques are steady with no major ego clashes.',
    beefPair,
  };
}

export type SquadRoleTier = 'STARTER' | 'BENCH' | 'RESERVE';

export type PlayerInjuryType =
  | 'NONE'
  | 'MINOR_KNOCK'
  | 'HAMSTRING_SPRAIN'
  | 'MUSCLE_TEAR';

export interface SquadPlayer {
  id: string;
  firstName: string;
  lastName: string;
  fullName: string;
  name: string;
  shortName: string;
  shirtNumber: number;
  age: number;
  position: PositionRole;
  rating: number;
  potential?: number;
  isYouthWonderkid?: boolean;
  isCustomLegend?: boolean;
  isLegend?: boolean;
  nationalityCode?: string;
  nationalityName?: string;
  scoutingRegion?: YouthScoutingRegionId;
  scoutingReport?: string;
  marketTier?: TransferMarketTierId;
  isStarter: boolean;
  squadRole: SquadRoleTier;
  pace: number;
  passing: number;
  shooting: number;
  tackling: number;
  dribbling?: number;
  stamina: number;
  morale: number; // 1 to 5
  goals: number;
  assists: number;
  motmCount?: number;
  injuryType?: PlayerInjuryType;
  injuryDaysRemaining?: number;
  injuryLabel?: string;
  redCardMatchesRemaining?: number;
  playStyles: PlayStyleTraitId[]; // Up to 3 Equipped Positional PlayStyles (Slot 1, Slot 2, Slot 3)
  playStyleTrait?: PlayStyleTraitId;
  secondaryPlayStyleTrait?: PlayStyleTraitId;
  tertiaryPlayStyleTrait?: PlayStyleTraitId;
  equippedShirtId?: OutfitItemId;
  equippedBootsId?: OutfitItemId;
  equippedAccessoryId?: OutfitItemId;
  preferLongSleeve?: boolean;
  personalityTrait?: PlayerPersonalityTraitId;
  creditCost: number;
}

export type ClubThemeMotif =
  | 'FORTRESS_BASTION'
  | 'ROYAL_DRAGON'
  | 'INDUSTRIAL_GIRDERS'
  | 'RIVER_BRIDGE'
  | 'MARITIME_WAVES'
  | 'ALPINE_PEAKS'
  | 'GOTHIC_ARCHES'
  | 'CYBER_NEON_GRID'
  | 'FOREST_CANOPY'
  | 'SOLAR_SUNBURST'
  | 'STARLIGHT_COSMOS'
  | 'VOLCANIC_EMBER'
  | 'VALKYRIE_WINGS'
  | 'CELTIC_KNOT'
  | 'QUARRY_MONOLITH'
  | 'RAILWAY_LOCOMOTIVE';

export interface ClubThemeBoardSpec {
  motif: ClubThemeMotif;
  boardTitle: string;
  motto: string;
  architecturalBadge: string;
  gradientAngle: number;
  glowColor: string;
  trimColor: string;
  serialCode: string;
}

export interface ClubCoachSpec {
  name: string;
  archetype: CoachArchetype;
  title: string;
  outfitColor: string;
  accentColor: string;
  skinColor: string;
  hasCap: boolean;
  hasGlasses: boolean;
}

export const WORLD_TOURNAMENTS_CATALOG: WorldTournamentSpec[] = TOURNAMENTS;

export function getTournamentSpec(
  id?: WorldTournamentId | string,
): WorldTournamentSpec {
  const norm = normalizeTournamentId(id);
  return (
    WORLD_TOURNAMENTS_CATALOG.find((t) => t.id === norm) ||
    WORLD_TOURNAMENTS_CATALOG[0]
  );
}

export function resolveCountryDefaultTournament(
  countryCode: string,
  conf?: ConfederationId,
): WorldTournamentId {
  const code = (countryCode || 'VIE').toUpperCase();
  if (
    ['VIE', 'THA', 'IDN', 'MAS', 'SGP', 'PHI', 'MYA', 'CAM', 'LAO', 'BRU', 'TLS'].includes(
      code,
    )
  ) {
    return 'ASE';
  }
  if (code === 'ENG') return 'ENG1';
  if (code === 'ESP') return 'ESP1';
  if (code === 'ITA') return 'ITA1';
  if (code === 'GER') return 'GER1';
  if (code === 'FRA') return 'FRA1';
  if (code === 'BRA') return 'BRA1';
  if (
    ['QAT', 'KSA', 'IRQ', 'JOR', 'UAE', 'OMA', 'BHR', 'KWT', 'SYR', 'PLE', 'LBN', 'YEM'].includes(
      code,
    )
  ) {
    return 'AGN';
  }
  if (
    ['ARG', 'URU', 'COL', 'ECU', 'CHI', 'PER', 'PAR', 'VEN', 'BOL'].includes(
      code,
    ) ||
    conf === 'CONMEBOL'
  ) {
    return 'CAC';
  }
  if (
    ['JPN', 'KOR', 'IRN', 'AUS', 'UZB', 'IND', 'CHN', 'TJK', 'KGZ', 'PRK'].includes(
      code,
    ) ||
    conf === 'AFC'
  ) {
    return 'ANC';
  }
  if (
    ['MAR', 'SEN', 'NGA', 'CIV', 'EGY', 'ALG', 'CMR', 'MLI', 'TUN', 'RSA', 'GHA', 'COD', 'KEN'].includes(
      code,
    ) ||
    conf === 'CAF'
  ) {
    return 'AFN';
  }
  if (
    ['USA', 'MEX', 'CAN', 'PAN', 'CRC', 'JAM', 'HON', 'HAI', 'CUW', 'GUA', 'SLV', 'TRI'].includes(
      code,
    ) ||
    conf === 'CONCACAF'
  ) {
    return 'NGC';
  }
  if (conf === 'EUR') {
    return 'ENC';
  }
  return 'GWC';
}

export interface ClubData {
  id: string;
  name: string;
  code: string;
  city: string;
  countryCode: string;
  countryName: string;
  countryFlag: string;
  isNationalTeam?: boolean;
  stadiumName: string;
  stadiumCapacity: number;
  pitchTheme: 'LUSH' | 'EMERALD' | 'CLASSIC' | 'ROYAL';
  tier: 1 | 2 | 3 | 4;
  tournamentId: WorldTournamentId;
  tournamentName: string;
  // Home Kit
  primaryColor: string;
  secondaryColor: string;
  kitStyle: KitStyle;
  // Complete Away Kit
  awayColor: string;
  awaySecondaryColor: string;
  awayKitStyle: KitStyle;
  // Unique Procedural Cel-Shaded Club Logo / Crest
  logoShape: LogoShape;
  logoPattern: KitStyle;
  logoSymbol: LogoSymbol;
  logoFigureLabel: string;
  logoAccentColor: string;
  flagColors?: [string, string, string];
  nationalEmblemBadge?: string;
  // Unique 64-Club Architectural & Cultural Theme Board
  themeBoard: ClubThemeBoardSpec;
  // Deep Club Lore, What They Represent, Team Poet & Custom Ambience
  lore: ClubLoreSpec;
  // Club Head Coach & Preferred 2026 Philosophy
  coach: ClubCoachSpec;
  preferredFormation: FormationName;
  preferredPhilosophy: TacticalPhilosophyId;
  // Authentic Global Football Ranking & Calibrated Base Ratings
  worldRank: number;
  worldTierId: WorldRankTierId;
  worldTierLabel: string;
  baseOvr: number;
  att: number;
  mid: number;
  def: number;
  prestige: number;
}

export interface LeagueRow {
  clubId: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  gf: number;
  ga: number;
  pts: number;
}

export interface CupMatchNode {
  id: string;
  roundName: string;
  homeClubId: string;
  awayClubId: string;
  homeScore?: number;
  awayScore?: number;
  penaltiesText?: string;
  winnerId?: string;
}

export const TIER_NAMES: Record<1 | 2 | 3 | 4, string> = {
  1: 'Global & Elite Continental',
  2: 'Continental Championships',
  3: 'Regional & National Cups',
  4: 'Challenger Knockout Cups',
};

// Normalized formation anchors (x: 0.06..0.82 from own goal to opponent half, y: 0.1..0.9 top-to-bottom)
export const FORMATIONS: Record<
  FormationName,
  Array<{ role: PositionRole; label: string; x: number; y: number }>
> = {
  '4-3-3': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LCM', x: 0.46, y: 0.28 },
    { role: 'MID', label: 'CDM', x: 0.39, y: 0.5 },
    { role: 'MID', label: 'RCM', x: 0.46, y: 0.72 },
    { role: 'FWD', label: 'LW', x: 0.72, y: 0.18 },
    { role: 'FWD', label: 'ST', x: 0.78, y: 0.5 },
    { role: 'FWD', label: 'RW', x: 0.72, y: 0.82 },
  ],
  '4-2-3-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LDM', x: 0.38, y: 0.36 },
    { role: 'MID', label: 'RDM', x: 0.38, y: 0.64 },
    { role: 'MID', label: 'LAM', x: 0.59, y: 0.2 },
    { role: 'MID', label: 'CAM', x: 0.61, y: 0.5 },
    { role: 'MID', label: 'RAM', x: 0.59, y: 0.8 },
    { role: 'FWD', label: 'ST', x: 0.79, y: 0.5 },
  ],
  '4-4-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.16 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.84 },
    { role: 'MID', label: 'LM', x: 0.47, y: 0.16 },
    { role: 'MID', label: 'LCM', x: 0.44, y: 0.39 },
    { role: 'MID', label: 'RCM', x: 0.44, y: 0.61 },
    { role: 'MID', label: 'RM', x: 0.47, y: 0.84 },
    { role: 'FWD', label: 'LST', x: 0.76, y: 0.37 },
    { role: 'FWD', label: 'RST', x: 0.76, y: 0.63 },
  ],
  '3-5-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.21, y: 0.26 },
    { role: 'DEF', label: 'CCB', x: 0.19, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.21, y: 0.74 },
    { role: 'MID', label: 'LWB', x: 0.47, y: 0.13 },
    { role: 'MID', label: 'LCM', x: 0.43, y: 0.35 },
    { role: 'MID', label: 'CAM', x: 0.55, y: 0.5 },
    { role: 'MID', label: 'RCM', x: 0.43, y: 0.65 },
    { role: 'MID', label: 'RWB', x: 0.47, y: 0.87 },
    { role: 'FWD', label: 'LST', x: 0.77, y: 0.37 },
    { role: 'FWD', label: 'RST', x: 0.77, y: 0.63 },
  ],
  '3-4-2-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.21, y: 0.25 },
    { role: 'DEF', label: 'CCB', x: 0.19, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.21, y: 0.75 },
    { role: 'MID', label: 'LWB', x: 0.46, y: 0.13 },
    { role: 'MID', label: 'LDM', x: 0.4, y: 0.38 },
    { role: 'MID', label: 'RDM', x: 0.4, y: 0.62 },
    { role: 'MID', label: 'RWB', x: 0.46, y: 0.87 },
    { role: 'FWD', label: 'LAM', x: 0.62, y: 0.34 },
    { role: 'FWD', label: 'RAM', x: 0.62, y: 0.66 },
    { role: 'FWD', label: 'ST', x: 0.79, y: 0.5 },
  ],
  '3-2-4-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.21, y: 0.25 },
    { role: 'DEF', label: 'CCB', x: 0.19, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.21, y: 0.75 },
    { role: 'MID', label: 'LDM', x: 0.38, y: 0.38 },
    { role: 'MID', label: 'RDM', x: 0.38, y: 0.62 },
    { role: 'MID', label: 'LW', x: 0.64, y: 0.14 },
    { role: 'MID', label: 'LAM', x: 0.6, y: 0.37 },
    { role: 'MID', label: 'RAM', x: 0.6, y: 0.63 },
    { role: 'FWD', label: 'RW', x: 0.64, y: 0.86 },
    { role: 'FWD', label: 'ST', x: 0.8, y: 0.5 },
  ],
  '4-1-4-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.23, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.23, y: 0.85 },
    { role: 'MID', label: 'CDM', x: 0.36, y: 0.5 },
    { role: 'MID', label: 'LM', x: 0.54, y: 0.15 },
    { role: 'MID', label: 'LCM', x: 0.52, y: 0.38 },
    { role: 'MID', label: 'RCM', x: 0.52, y: 0.62 },
    { role: 'FWD', label: 'RM', x: 0.54, y: 0.85 },
    { role: 'FWD', label: 'ST', x: 0.78, y: 0.5 },
  ],
  '5-3-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LWB', x: 0.29, y: 0.13 },
    { role: 'DEF', label: 'LCB', x: 0.19, y: 0.3 },
    { role: 'DEF', label: 'CCB', x: 0.18, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.19, y: 0.7 },
    { role: 'DEF', label: 'RWB', x: 0.29, y: 0.87 },
    { role: 'MID', label: 'LCM', x: 0.45, y: 0.3 },
    { role: 'MID', label: 'CDM', x: 0.42, y: 0.5 },
    { role: 'MID', label: 'RCM', x: 0.45, y: 0.7 },
    { role: 'FWD', label: 'LST', x: 0.75, y: 0.37 },
    { role: 'FWD', label: 'RST', x: 0.75, y: 0.63 },
  ],
  '4-3-3-F9': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.23, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.23, y: 0.85 },
    { role: 'MID', label: 'LCM', x: 0.48, y: 0.28 },
    { role: 'MID', label: 'CDM', x: 0.38, y: 0.5 },
    { role: 'MID', label: 'RCM', x: 0.48, y: 0.72 },
    { role: 'FWD', label: 'LW', x: 0.76, y: 0.22 },
    { role: 'FWD', label: 'CF', x: 0.65, y: 0.5 },
    { role: 'FWD', label: 'RW', x: 0.76, y: 0.78 },
  ],
  '4-4-2-DIA': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'CDM', x: 0.36, y: 0.5 },
    { role: 'MID', label: 'LCM', x: 0.48, y: 0.28 },
    { role: 'MID', label: 'RCM', x: 0.48, y: 0.72 },
    { role: 'MID', label: 'CAM', x: 0.62, y: 0.5 },
    { role: 'FWD', label: 'LST', x: 0.77, y: 0.36 },
    { role: 'FWD', label: 'RST', x: 0.77, y: 0.64 },
  ],
  '4-2-2-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LDM', x: 0.39, y: 0.36 },
    { role: 'MID', label: 'RDM', x: 0.39, y: 0.64 },
    { role: 'MID', label: 'LAM', x: 0.6, y: 0.26 },
    { role: 'MID', label: 'RAM', x: 0.6, y: 0.74 },
    { role: 'FWD', label: 'LST', x: 0.78, y: 0.36 },
    { role: 'FWD', label: 'RST', x: 0.78, y: 0.64 },
  ],
  '3-4-3': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.21, y: 0.25 },
    { role: 'DEF', label: 'CCB', x: 0.19, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.21, y: 0.75 },
    { role: 'MID', label: 'LM', x: 0.46, y: 0.14 },
    { role: 'MID', label: 'LCM', x: 0.44, y: 0.38 },
    { role: 'MID', label: 'RCM', x: 0.44, y: 0.62 },
    { role: 'MID', label: 'RM', x: 0.46, y: 0.86 },
    { role: 'FWD', label: 'LW', x: 0.73, y: 0.2 },
    { role: 'FWD', label: 'ST', x: 0.79, y: 0.5 },
    { role: 'FWD', label: 'RW', x: 0.73, y: 0.8 },
  ],
  '4-3-2-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LCM', x: 0.43, y: 0.27 },
    { role: 'MID', label: 'CDM', x: 0.39, y: 0.5 },
    { role: 'MID', label: 'RCM', x: 0.43, y: 0.73 },
    { role: 'MID', label: 'LAM', x: 0.62, y: 0.35 },
    { role: 'MID', label: 'RAM', x: 0.62, y: 0.65 },
    { role: 'FWD', label: 'ST', x: 0.79, y: 0.5 },
  ],
  '4-1-2-1-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.23, y: 0.14 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.23, y: 0.86 },
    { role: 'MID', label: 'CDM', x: 0.35, y: 0.5 },
    { role: 'MID', label: 'LCM', x: 0.49, y: 0.32 },
    { role: 'MID', label: 'RCM', x: 0.49, y: 0.68 },
    { role: 'MID', label: 'CAM', x: 0.63, y: 0.5 },
    { role: 'FWD', label: 'LST', x: 0.78, y: 0.38 },
    { role: 'FWD', label: 'RST', x: 0.78, y: 0.62 },
  ],
  '3-1-4-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.21, y: 0.25 },
    { role: 'DEF', label: 'CCB', x: 0.19, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.21, y: 0.75 },
    { role: 'MID', label: 'CDM', x: 0.35, y: 0.5 },
    { role: 'MID', label: 'LWB', x: 0.49, y: 0.13 },
    { role: 'MID', label: 'LCM', x: 0.52, y: 0.36 },
    { role: 'MID', label: 'RCM', x: 0.52, y: 0.64 },
    { role: 'MID', label: 'RWB', x: 0.49, y: 0.87 },
    { role: 'FWD', label: 'LST', x: 0.77, y: 0.37 },
    { role: 'FWD', label: 'RST', x: 0.77, y: 0.63 },
  ],
  '3-3-3-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.21, y: 0.24 },
    { role: 'DEF', label: 'CCB', x: 0.19, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.21, y: 0.76 },
    { role: 'MID', label: 'LWB', x: 0.41, y: 0.16 },
    { role: 'MID', label: 'CDM', x: 0.39, y: 0.5 },
    { role: 'MID', label: 'RWB', x: 0.41, y: 0.84 },
    { role: 'MID', label: 'LAM', x: 0.61, y: 0.2 },
    { role: 'MID', label: 'CAM', x: 0.61, y: 0.5 },
    { role: 'MID', label: 'RAM', x: 0.61, y: 0.8 },
    { role: 'FWD', label: 'ST', x: 0.8, y: 0.5 },
  ],
  '4-2-4': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LCM', x: 0.45, y: 0.36 },
    { role: 'MID', label: 'RCM', x: 0.45, y: 0.64 },
    { role: 'FWD', label: 'LW', x: 0.74, y: 0.14 },
    { role: 'FWD', label: 'LST', x: 0.78, y: 0.38 },
    { role: 'FWD', label: 'RST', x: 0.78, y: 0.62 },
    { role: 'FWD', label: 'RW', x: 0.74, y: 0.86 },
  ],
  '5-2-2-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LWB', x: 0.29, y: 0.13 },
    { role: 'DEF', label: 'LCB', x: 0.19, y: 0.3 },
    { role: 'DEF', label: 'CCB', x: 0.18, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.19, y: 0.7 },
    { role: 'DEF', label: 'RWB', x: 0.29, y: 0.87 },
    { role: 'MID', label: 'LCM', x: 0.43, y: 0.37 },
    { role: 'MID', label: 'RCM', x: 0.43, y: 0.63 },
    { role: 'FWD', label: 'LAM', x: 0.63, y: 0.32 },
    { role: 'FWD', label: 'RAM', x: 0.63, y: 0.68 },
    { role: 'FWD', label: 'ST', x: 0.79, y: 0.5 },
  ],
  '3-2-2-3': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.21, y: 0.25 },
    { role: 'DEF', label: 'CCB', x: 0.19, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.21, y: 0.75 },
    { role: 'MID', label: 'LDM', x: 0.38, y: 0.37 },
    { role: 'MID', label: 'RDM', x: 0.38, y: 0.63 },
    { role: 'MID', label: 'LAM', x: 0.57, y: 0.35 },
    { role: 'MID', label: 'RAM', x: 0.57, y: 0.65 },
    { role: 'FWD', label: 'LW', x: 0.74, y: 0.18 },
    { role: 'FWD', label: 'ST', x: 0.8, y: 0.5 },
    { role: 'FWD', label: 'RW', x: 0.74, y: 0.82 },
  ],
  '4-3-1-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LCM', x: 0.43, y: 0.28 },
    { role: 'MID', label: 'CDM', x: 0.39, y: 0.5 },
    { role: 'MID', label: 'RCM', x: 0.43, y: 0.72 },
    { role: 'MID', label: 'CAM', x: 0.62, y: 0.5 },
    { role: 'FWD', label: 'LST', x: 0.78, y: 0.37 },
    { role: 'FWD', label: 'RST', x: 0.78, y: 0.63 },
  ],
  '5-4-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LWB', x: 0.25, y: 0.13 },
    { role: 'DEF', label: 'LCB', x: 0.18, y: 0.31 },
    { role: 'DEF', label: 'CCB', x: 0.17, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.18, y: 0.69 },
    { role: 'DEF', label: 'RWB', x: 0.25, y: 0.87 },
    { role: 'MID', label: 'LM', x: 0.48, y: 0.16 },
    { role: 'MID', label: 'LCM', x: 0.44, y: 0.38 },
    { role: 'MID', label: 'RCM', x: 0.44, y: 0.62 },
    { role: 'MID', label: 'RM', x: 0.48, y: 0.84 },
    { role: 'FWD', label: 'ST', x: 0.78, y: 0.5 },
  ],
  '4-5-1': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LM', x: 0.5, y: 0.14 },
    { role: 'MID', label: 'LCM', x: 0.46, y: 0.33 },
    { role: 'MID', label: 'CDM', x: 0.4, y: 0.5 },
    { role: 'MID', label: 'RCM', x: 0.46, y: 0.67 },
    { role: 'MID', label: 'RM', x: 0.5, y: 0.86 },
    { role: 'FWD', label: 'ST', x: 0.78, y: 0.5 },
  ],
  '3-4-1-2': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.25 },
    { role: 'DEF', label: 'CCB', x: 0.18, y: 0.5 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.75 },
    { role: 'MID', label: 'LWB', x: 0.46, y: 0.13 },
    { role: 'MID', label: 'LCM', x: 0.41, y: 0.38 },
    { role: 'MID', label: 'RCM', x: 0.41, y: 0.62 },
    { role: 'MID', label: 'RWB', x: 0.46, y: 0.87 },
    { role: 'MID', label: 'CAM', x: 0.61, y: 0.5 },
    { role: 'FWD', label: 'LST', x: 0.78, y: 0.37 },
    { role: 'FWD', label: 'RST', x: 0.78, y: 0.63 },
  ],
  '4-2-1-3': [
    { role: 'GK', label: 'GK', x: 0.06, y: 0.5 },
    { role: 'DEF', label: 'LB', x: 0.22, y: 0.15 },
    { role: 'DEF', label: 'LCB', x: 0.2, y: 0.38 },
    { role: 'DEF', label: 'RCB', x: 0.2, y: 0.62 },
    { role: 'DEF', label: 'RB', x: 0.22, y: 0.85 },
    { role: 'MID', label: 'LDM', x: 0.38, y: 0.37 },
    { role: 'MID', label: 'RDM', x: 0.38, y: 0.63 },
    { role: 'MID', label: 'CAM', x: 0.58, y: 0.5 },
    { role: 'FWD', label: 'LW', x: 0.74, y: 0.17 },
    { role: 'FWD', label: 'ST', x: 0.79, y: 0.5 },
    { role: 'FWD', label: 'RW', x: 0.74, y: 0.83 },
  ],
};

export const FORMATION_LIST: FormationName[] = [
  '4-3-3',
  '4-3-3-F9',
  '4-2-3-1',
  '4-4-2',
  '4-4-2-DIA',
  '3-5-2',
  '3-4-2-1',
  '3-2-4-1',
  '4-1-4-1',
  '5-3-2',
  '4-2-2-2',
  '3-4-3',
  '4-3-2-1',
  '4-1-2-1-2',
  '3-1-4-2',
  '3-3-3-1',
  '4-2-4',
  '5-2-2-1',
  '3-2-2-3',
  '4-3-1-2',
  '5-4-1',
  '4-5-1',
  '3-4-1-2',
  '4-2-1-3',
];

export const FIRST_NAMES: readonly string[] = [
  'Lucas', 'Mateo', 'Marcus', 'Leo', 'Kai', 'Julian', 'Enzo', 'Elias',
  'Victor', 'Gabriel', 'Hugo', 'Rafael', 'Dante', 'Milan', 'Soren', 'Kieran',
  'Tariq', 'Zane', 'Xavier', 'Noah', 'Felix', 'Oscar', 'Liam', 'Diego',
  'Anton', 'Bastian', 'Cyrus', 'Damon', 'Emil', 'Fabian', 'Gideon', 'Hector',
  'Adrian', 'Bruno', 'Callum', 'Dario', 'Evan', 'Filip', 'Gael', 'Henrik',
  'Ibrahim', 'Jonas', 'Kasper', 'Lorenzo', 'Micah', 'Nico', 'Orion', 'Pavel',
  'Quentin', 'Roman', 'Sebastien', 'Thiago', 'Ulrich', 'Valentin', 'Wesley', 'Yanis',
  'Zander', 'Alistair', 'Brennan', 'Cedric', 'Dominic', 'Esteban', 'Florian', 'Gonzalo',
];

export const LAST_NAMES: readonly string[] = [
  'Vance', 'Moreno', 'Lindqvist', 'Silva', 'Kovacs', 'Richter', 'Alvarez', 'Bellerin',
  'Castillo', 'Dupont', 'Eriksen', 'Fontaine', 'Novak', 'Ortega', 'Petrov', 'Quintero',
  'Rossi', 'Santana', 'Takahashi', 'Valdez', 'Wagner', 'Mercer', 'Sterling', 'Keller',
  'Navarro', 'Okafor', 'Haddad', 'Mendoza', 'Solis', 'Varga', 'Zoric', 'Costa',
  'Azevedo', 'Bergman', 'Cardozo', 'Delgado', 'Espinoza', 'Ferreira', 'Guerrero', 'Holm',
  'Ibarra', 'Jankovic', 'Kowalski', 'Larsson', 'Marquez', 'Ndiaye', 'Oliveira', 'Paredes',
  'Ramos', 'Salazar', 'Tavares', 'Ueda', 'Villarreal', 'Willems', 'Ximenez', 'Yilmaz',
  'Zuniga', 'Alcantara', 'Barros', 'Cavalcanti', 'Dombrowski', 'Elmas', 'Falk', 'Grimaldi',
];

export const COACH_FIRST_NAMES: readonly string[] = [
  'Carlo', 'Mikel', 'Julian', 'Xabi', 'Ruben', 'Roberto', 'Unai', 'Simone',
  'Thiago', 'Vincent', 'Sebastian', 'Arne', 'Kieran', 'Didier', 'Marcelo', 'Hansi',
];

export const COACH_LAST_NAMES: readonly string[] = [
  'Valverde', 'Nagel', 'Bellamy', 'Moreno', 'Motta', 'Verratti', 'Becker', 'Conti',
  'De Vries', 'Oliveira', 'Mendizabal', 'Lombardi', 'Cabrera', 'Vermeulen', 'Brandt', 'Kiriakos',
];

/**
 * Deterministic unsigned 32-bit FNV-1a hash from string seed.
 * Always returns a non-negative integer in [0, 2^32 - 1].
 */
export function seededHash(seed: string): number {
  const safeSeed = String(seed || 'default_seed');
  let h = 2166136261 >>> 0;
  for (let i = 0; i < safeSeed.length; i++) {
    h ^= safeSeed.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/**
 * Guaranteed safe array lookup that NEVER returns undefined or out-of-bounds values.
 */
export function safePick<T>(arr: readonly T[], rawIndex: number, fallback: T): T {
  if (!arr || arr.length === 0) return fallback;
  const cleanIdx = Number.isFinite(rawIndex) ? Math.abs(Math.trunc(rawIndex)) : 0;
  const item = arr[cleanIdx % arr.length];
  return item !== undefined && item !== null ? item : fallback;
}

/**
 * Validates and repairs any player name string so 'undefined', 'NaN', or empty strings can never appear.
 */
export function isCleanNameToken(val: unknown): val is string {
  if (typeof val !== 'string') return false;
  const trimmed = val.trim();
  if (!trimmed) return false;
  const lower = trimmed.toLowerCase();
  return (
    !lower.includes('undefined') &&
    !lower.includes('nan') &&
    !lower.includes('null')
  );
}

/**
 * Builds clean firstName, lastName, fullName, name, and shortName from deterministic seed or existing fields.
 */
export function buildCleanPlayerNames(
  seed: string,
  rawFirst?: unknown,
  rawLast?: unknown,
  isYouth = false,
): {
  firstName: string;
  lastName: string;
  fullName: string;
  name: string;
  shortName: string;
} {
  const h1 = seededHash(`${seed}_fn`);
  const h2 = seededHash(`${seed}_ln`);

  const fallbackFirst = safePick(FIRST_NAMES, h1, 'Lucas');
  const fallbackLast = safePick(
    LAST_NAMES,
    (h2 >>> 4) + (h1 % 17),
    'Vance',
  );

  const firstName = isCleanNameToken(rawFirst) ? rawFirst.trim() : fallbackFirst;
  const lastName = isCleanNameToken(rawLast) ? rawLast.trim() : fallbackLast;

  const firstGrapheme = Array.from(firstName)[0] || 'L';
  const initial = /^[a-z]/.test(firstGrapheme)
    ? firstGrapheme.toUpperCase()
    : firstGrapheme;
  const fullName = `${firstName} ${lastName}`.trim();
  const isCjkChar = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(firstGrapheme);
  const shortName = isCjkChar
    ? `${firstName} ${lastName}`.trim()
    : `${initial}. ${lastName}`.trim();
  const name = isYouth ? `${firstName} ${lastName} (Youth)` : `${firstName} ${lastName}`;

  return {
    firstName,
    lastName,
    fullName,
    name,
    shortName,
  };
}

/**
 * Sanitizes any SquadPlayer object (including legacy or localStorage-loaded players)
 * so that all name fields and numeric stats are 100% valid and free of 'undefined' or 'NaN'.
 */
export function sanitizePlayer(
  raw: Partial<SquadPlayer> | undefined | null,
  fallbackSeed = 'player_0',
  idx = 0,
): SquadPlayer {
  const id = isCleanNameToken(raw?.id) ? raw!.id : `${fallbackSeed}_${idx}`;
  const isYouth =
    typeof raw?.name === 'string' && raw.name.toLowerCase().includes('youth');

  // Attempt to recover first/last from raw.name if raw.firstName / raw.lastName aren't clean
  let parsedFirst = raw?.firstName;
  let parsedLast = raw?.lastName;
  if ((!isCleanNameToken(parsedFirst) || !isCleanNameToken(parsedLast)) && isCleanNameToken(raw?.name)) {
    const cleaned = raw!.name.replace(/\(Youth\)/gi, '').trim();
    const parts = cleaned.split(/\s+/);
    if (parts.length >= 2) {
      const candidateFirst = parts[0].replace('.', '');
      const candidateLast = parts.slice(1).join(' ');
      if (candidateFirst.length > 1 && isCleanNameToken(candidateFirst)) {
        parsedFirst = candidateFirst;
      }
      if (isCleanNameToken(candidateLast)) {
        parsedLast = candidateLast;
      }
    }
  }

  const names = buildCleanPlayerNames(id, parsedFirst, parsedLast, isYouth);

  const safeNum = (v: unknown, def: number, min: number, max: number) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return def;
    return Math.max(min, Math.min(max, Math.round(n)));
  };

  const rating = safeNum(raw?.rating, 75, 50, 99);
  const position: PositionRole =
    raw?.position === 'GK' ||
      raw?.position === 'DEF' ||
      raw?.position === 'MID' ||
      raw?.position === 'FWD'
      ? raw.position
      : idx === 0 || idx === 11 || idx === 16
        ? 'GK'
        : idx <= 4 || idx === 12 || idx === 17 || idx === 18
          ? 'DEF'
          : idx <= 7 || idx === 13 || idx === 14 || idx === 19 || idx === 20
            ? 'MID'
            : 'FWD';

  const posPool = getPositionalPlayStyles(position);
  const th = seededHash(`${id}_trait50_${position}`);

  // Build up to 3 unique equipped PlayStyles from raw.playStyles or legacy fields
  const rawTraitsList: string[] = [];
  if (Array.isArray(raw?.playStyles)) {
    for (const tid of raw!.playStyles) {
      if (
        typeof tid === 'string' &&
        PLAYSTYLE_TRAITS_CATALOG.some((t) => t.id === tid) &&
        !rawTraitsList.includes(tid)
      ) {
        rawTraitsList.push(tid);
      }
    }
  }
  for (const candidate of [
    raw?.playStyleTrait,
    raw?.secondaryPlayStyleTrait,
    raw?.tertiaryPlayStyleTrait,
  ]) {
    if (
      typeof candidate === 'string' &&
      PLAYSTYLE_TRAITS_CATALOG.some((t) => t.id === candidate) &&
      !rawTraitsList.includes(candidate)
    ) {
      rawTraitsList.push(candidate);
    }
  }

  // Custom Legend unlocks Slot 1 at 65 OVR, Slot 2 at 75 OVR, and Slot 3 at 85 OVR!
  const isCustomLeg = Boolean(raw?.isCustomLegend || raw?.isLegend);
  if (rawTraitsList.length === 0 && posPool.length > 0) {
    const p1 = safePick(posPool, th, posPool[0]);
    if (p1) rawTraitsList.push(p1.id);
  }
  if (
    !isCustomLeg &&
    rawTraitsList.length < 2 &&
    (rating >= 76 || isYouth || raw?.isYouthWonderkid) &&
    posPool.length > 1
  ) {
    const rem = posPool.filter((t) => !rawTraitsList.includes(t.id));
    const p2 = safePick(rem, th >>> 5, rem[0]);
    if (p2) rawTraitsList.push(p2.id);
  }
  if (
    !isCustomLeg &&
    rawTraitsList.length < 3 &&
    (rating >= 84 || (raw?.isYouthWonderkid && rating >= 75)) &&
    posPool.length > 2
  ) {
    const rem = posPool.filter((t) => !rawTraitsList.includes(t.id));
    const p3 = safePick(rem, th >>> 11, rem[0]);
    if (p3) rawTraitsList.push(p3.id);
  }

  const playStyles = rawTraitsList.slice(0, 3);
  const playStyleTrait = playStyles[0];
  const secondaryPlayStyleTrait = playStyles[1];
  const tertiaryPlayStyleTrait = playStyles[2];

  const isStarter = idx < 11;
  const squadRole: SquadRoleTier =
    idx < 11 ? 'STARTER' : idx < 16 ? 'BENCH' : 'RESERVE';

  const age = safeNum(raw?.age, idx >= 16 ? 19 : 23, 16, 40);
  const defaultPot =
    raw?.isYouthWonderkid || isYouth || age <= 20
      ? Math.min(96, Math.max(86, rating + 14 + (th % 6)))
      : Math.min(96, Math.max(rating, rating + (age <= 23 ? 5 : 2)));

  const rawInjuryDays = safeNum(raw?.injuryDaysRemaining, 0, 0, 6);
  const rawInjuryType: PlayerInjuryType =
    rawInjuryDays <= 0
      ? 'NONE'
      : raw?.injuryType === 'MINOR_KNOCK' ||
        raw?.injuryType === 'HAMSTRING_SPRAIN' ||
        raw?.injuryType === 'MUSCLE_TEAR'
        ? raw.injuryType
        : rawInjuryDays === 1
          ? 'MINOR_KNOCK'
          : rawInjuryDays === 2
            ? 'HAMSTRING_SPRAIN'
            : 'MUSCLE_TEAR';
  const rawInjuryLabel =
    rawInjuryDays <= 0
      ? ''
      : raw?.injuryLabel ||
      (rawInjuryType === 'MINOR_KNOCK'
        ? 'Minor Knock / Cramp'
        : rawInjuryType === 'HAMSTRING_SPRAIN'
          ? 'Tight Hamstring / Ankle Sprain'
          : 'Muscle Tear / Ligament Strain');

  return {
    id,
    firstName: names.firstName,
    lastName: names.lastName,
    fullName: names.fullName,
    name: names.name,
    shortName: names.shortName,
    shirtNumber: safeNum(raw?.shirtNumber, idx + 1, 1, 99),
    age,
    position,
    rating,
    potential: safeNum(raw?.potential, defaultPot, rating, 99),
    isYouthWonderkid: Boolean(raw?.isYouthWonderkid || isYouth),
    isCustomLegend: Boolean(raw?.isCustomLegend || raw?.isLegend),
    isLegend: Boolean(raw?.isCustomLegend || raw?.isLegend),
    nationalityCode:
      typeof raw?.nationalityCode === 'string' && raw.nationalityCode.trim()
        ? raw.nationalityCode.trim().toUpperCase()
        : undefined,
    nationalityName:
      typeof raw?.nationalityName === 'string' && raw.nationalityName.trim()
        ? raw.nationalityName.trim()
        : undefined,
    scoutingRegion: raw?.scoutingRegion,
    scoutingReport:
      typeof raw?.scoutingReport === 'string' && raw.scoutingReport.trim()
        ? raw.scoutingReport.trim()
        : undefined,
    marketTier: raw?.marketTier,
    isStarter,
    squadRole,
    pace: safeNum(raw?.pace, rating, 45, 99),
    passing: safeNum(raw?.passing, rating, 45, 99),
    shooting: safeNum(raw?.shooting, rating, 40, 99),
    tackling: safeNum(raw?.tackling, rating, 40, 99),
    dribbling: safeNum(raw?.dribbling, rating, 45, 99),
    stamina: safeNum(raw?.stamina, 100, 10, 100),
    morale: safeNum(raw?.morale, 4, 1, 5),
    goals: safeNum(raw?.goals, 0, 0, 999),
    assists: safeNum(raw?.assists, 0, 0, 999),
    motmCount: safeNum(raw?.motmCount, 0, 0, 999),
    injuryType: rawInjuryType,
    injuryDaysRemaining: rawInjuryDays,
    injuryLabel: rawInjuryLabel,
    redCardMatchesRemaining: safeNum(raw?.redCardMatchesRemaining, 0, 0, 3),
    playStyles,
    playStyleTrait,
    secondaryPlayStyleTrait,
    tertiaryPlayStyleTrait,
    equippedShirtId:
      (raw?.equippedShirtId &&
        OUTFIT_CATALOG.some((o) => o.id === raw.equippedShirtId)
        ? raw.equippedShirtId
        : 'SHIRT_01_CLASSIC_SHORT') as OutfitItemId,
    equippedBootsId:
      (raw?.equippedBootsId &&
        OUTFIT_CATALOG.some((o) => o.id === raw.equippedBootsId)
        ? raw.equippedBootsId
        : 'BOOTS_01_HERITAGE_BLACK') as OutfitItemId,
    equippedAccessoryId:
      (raw?.equippedAccessoryId &&
        OUTFIT_CATALOG.some((o) => o.id === raw.equippedAccessoryId)
        ? raw.equippedAccessoryId
        : 'ACC_01_NONE') as OutfitItemId,
    preferLongSleeve:
      raw?.preferLongSleeve !== undefined
        ? Boolean(raw.preferLongSleeve)
        : undefined,
    creditCost: safeNum(raw?.creditCost, Math.round((rating - 48) * 18), 50, 15000),
  };
}

export function sanitizeSquad(
  squad: Array<Partial<SquadPlayer>> | undefined | null,
  club: ClubData,
): SquadPlayer[] {
  const fullGenerated = generateClubSquad(club);
  if (!Array.isArray(squad) || squad.length < 11) {
    return fullGenerated;
  }
  const sanitized = squad.map((p, idx) =>
    sanitizePlayer(p, `${club.id}_p`, idx),
  );
  // Migrate legacy 16-player saved squads up to a full 22-Player Club Roster (11 Starters + 5 Bench + 6 Reserves)
  if (sanitized.length < 22) {
    for (let idx = sanitized.length; idx < 22; idx++) {
      const reserveFallback =
        fullGenerated[idx] ||
        sanitizePlayer(undefined, `${club.id}_res`, idx);
      sanitized.push({
        ...reserveFallback,
        isStarter: false,
        squadRole: idx < 16 ? 'BENCH' : 'RESERVE',
      });
    }
  }
  return sanitized.map((p, idx) => ({
    ...p,
    isStarter: idx < 11,
    squadRole: idx < 11 ? 'STARTER' : idx < 16 ? 'BENCH' : 'RESERVE',
  }));
}

// Base raw definitions for the 64 clubs
interface RawClubSeed {
  id: string;
  name: string;
  code: string;
  city: string;
  stadiumName: string;
  stadiumCapacity: number;
  pitchTheme: 'LUSH' | 'EMERALD' | 'CLASSIC' | 'ROYAL';
  tier: 1 | 2 | 3 | 4;
  primaryColor: string;
  secondaryColor: string;
  awayColor: string;
  kitStyle: KitStyle;
  att: number;
  mid: number;
  def: number;
  prestige: number;
}

const RAW_CLUBS: RawClubSeed[] = [
  // ================= TIER 1: PREMIER DIVISION (16 Clubs) =================
  {
    id: 'c01',
    name: 'Vanguard FC',
    code: 'VAN',
    city: 'New Avalon',
    stadiumName: 'Vanguard Arena',
    stadiumCapacity: 68000,
    pitchTheme: 'EMERALD',
    tier: 1,
    primaryColor: '#10b981',
    secondaryColor: '#064e3b',
    awayColor: '#f8fafc',
    kitStyle: 'STRIPES',
    att: 91,
    mid: 90,
    def: 89,
    prestige: 95,
  },
  {
    id: 'c02',
    name: 'Royal Thăng Long',
    code: 'RTL',
    city: 'Thăng Long',
    stadiumName: 'Thăng Long Arena',
    stadiumCapacity: 66500,
    pitchTheme: 'ROYAL',
    tier: 1,
    primaryColor: '#dc2626',
    secondaryColor: '#fbbf24',
    awayColor: '#fef08a',
    kitStyle: 'SASH',
    att: 90,
    mid: 89,
    def: 88,
    prestige: 94,
  },
  {
    id: 'c03',
    name: 'Titan Boruss',
    code: 'TIB',
    city: 'Westmark',
    stadiumName: 'Signal Weststadion',
    stadiumCapacity: 74000,
    pitchTheme: 'LUSH',
    tier: 1,
    primaryColor: '#eab308',
    secondaryColor: '#1e293b',
    awayColor: '#38bdf8',
    kitStyle: 'HOOPS',
    att: 89,
    mid: 88,
    def: 87,
    prestige: 92,
  },
  {
    id: 'c04',
    name: 'Red River United',
    code: 'RRU',
    city: 'Redbridge',
    stadiumName: 'Red River Park',
    stadiumCapacity: 62000,
    pitchTheme: 'CLASSIC',
    tier: 1,
    primaryColor: '#ef4444',
    secondaryColor: '#ffffff',
    awayColor: '#1e293b',
    kitStyle: 'SOLID',
    att: 88,
    mid: 88,
    def: 87,
    prestige: 91,
  },
  {
    id: 'c05',
    name: 'Ironforge Athletic',
    code: 'IRF',
    city: 'Ironforge',
    stadiumName: 'Ironforge Park',
    stadiumCapacity: 58000,
    pitchTheme: 'EMERALD',
    tier: 1,
    primaryColor: '#f97316',
    secondaryColor: '#1e293b',
    awayColor: '#e2e8f0',
    kitStyle: 'HALVED',
    att: 87,
    mid: 86,
    def: 88,
    prestige: 89,
  },
  {
    id: 'c06',
    name: 'Harbor City',
    code: 'HBC',
    city: 'Port Haven',
    stadiumName: 'Harbor Bowl',
    stadiumCapacity: 61000,
    pitchTheme: 'ROYAL',
    tier: 1,
    primaryColor: '#0ea5e9',
    secondaryColor: '#ffffff',
    awayColor: '#f43f5e',
    kitStyle: 'SOLID',
    att: 88,
    mid: 89,
    def: 85,
    prestige: 89,
  },
  {
    id: 'c07',
    name: 'Zenith Rovers',
    code: 'ZEN',
    city: 'Highpeak',
    stadiumName: 'Zenith Dome',
    stadiumCapacity: 54000,
    pitchTheme: 'LUSH',
    tier: 1,
    primaryColor: '#8b5cf6',
    secondaryColor: '#f8fafc',
    awayColor: '#22c55e',
    kitStyle: 'STRIPES',
    att: 86,
    mid: 87,
    def: 85,
    prestige: 87,
  },
  {
    id: 'c08',
    name: 'Kingsport Royals',
    code: 'CRA',
    city: 'Kingsport',
    stadiumName: 'Royal Crown Ground',
    stadiumCapacity: 55000,
    pitchTheme: 'CLASSIC',
    tier: 1,
    primaryColor: '#2563eb',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    kitStyle: 'SASH',
    att: 85,
    mid: 86,
    def: 86,
    prestige: 86,
  },
  {
    id: 'c09',
    name: 'Metro Stars',
    code: 'MTS',
    city: 'Metropolis',
    stadiumName: 'Metro Coliseum',
    stadiumCapacity: 59000,
    pitchTheme: 'EMERALD',
    tier: 1,
    primaryColor: '#ec4899',
    secondaryColor: '#0f172a',
    awayColor: '#fef08a',
    kitStyle: 'HOOPS',
    att: 86,
    mid: 84,
    def: 84,
    prestige: 85,
  },
  {
    id: 'c10',
    name: 'Emerald Valley',
    code: 'EMV',
    city: 'Verdant Vale',
    stadiumName: 'Emerald Stadium',
    stadiumCapacity: 51000,
    pitchTheme: 'LUSH',
    tier: 1,
    primaryColor: '#22c55e',
    secondaryColor: '#ffffff',
    awayColor: '#1e1b4b',
    kitStyle: 'STRIPES',
    att: 84,
    mid: 85,
    def: 85,
    prestige: 85,
  },
  {
    id: 'c11',
    name: 'Pacifica FC',
    code: 'PAC',
    city: 'Suncoast',
    stadiumName: 'Pacifica Bay Arena',
    stadiumCapacity: 52500,
    pitchTheme: 'ROYAL',
    tier: 1,
    primaryColor: '#06b6d4',
    secondaryColor: '#fde047',
    awayColor: '#ffffff',
    kitStyle: 'HALVED',
    att: 84,
    mid: 85,
    def: 83,
    prestige: 84,
  },
  {
    id: 'c12',
    name: 'Alpine Sporting',
    code: 'ALP',
    city: 'Montclair',
    stadiumName: 'Stade des Alpes',
    stadiumCapacity: 48000,
    pitchTheme: 'CLASSIC',
    tier: 1,
    primaryColor: '#14b8a6',
    secondaryColor: '#ffffff',
    awayColor: '#f97316',
    kitStyle: 'SOLID',
    att: 83,
    mid: 84,
    def: 85,
    prestige: 83,
  },
  {
    id: 'c13',
    name: 'Crimson Dynamo',
    code: 'CRD',
    city: 'Krasny Port',
    stadiumName: 'Dynamo Bowl',
    stadiumCapacity: 49500,
    pitchTheme: 'EMERALD',
    tier: 1,
    primaryColor: '#b91c1c',
    secondaryColor: '#f8fafc',
    awayColor: '#38bdf8',
    kitStyle: 'STRIPES',
    att: 83,
    mid: 83,
    def: 84,
    prestige: 82,
  },
  {
    id: 'c14',
    name: 'Solar Flare',
    code: 'SLF',
    city: 'Helios City',
    stadiumName: 'Helios Sun Park',
    stadiumCapacity: 47000,
    pitchTheme: 'LUSH',
    tier: 1,
    primaryColor: '#f59e0b',
    secondaryColor: '#7c2d12',
    awayColor: '#f8fafc',
    kitStyle: 'SASH',
    att: 84,
    mid: 82,
    def: 81,
    prestige: 82,
  },
  {
    id: 'c15',
    name: 'Old Town Wanderers',
    code: 'OTW',
    city: 'Oldbridge',
    stadiumName: 'Centenary Lane',
    stadiumCapacity: 45000,
    pitchTheme: 'CLASSIC',
    tier: 1,
    primaryColor: '#3b82f6',
    secondaryColor: '#ffffff',
    awayColor: '#facc15',
    kitStyle: 'HOOPS',
    att: 81,
    mid: 82,
    def: 83,
    prestige: 81,
  },
  {
    id: 'c16',
    name: 'Azure Coast',
    code: 'AZC',
    city: 'Riviera',
    stadiumName: 'Stade Azur',
    stadiumCapacity: 46000,
    pitchTheme: 'ROYAL',
    tier: 1,
    primaryColor: '#38bdf8',
    secondaryColor: '#0f172a',
    awayColor: '#fb7185',
    kitStyle: 'HALVED',
    att: 82,
    mid: 81,
    def: 81,
    prestige: 80,
  },

  // ================= TIER 2: CHAMPIONSHIP (16 Clubs) =================
  {
    id: 'c17',
    name: 'Northstar United',
    code: 'NSU',
    city: 'Borealis',
    stadiumName: 'Polaris Stadium',
    stadiumCapacity: 42000,
    pitchTheme: 'EMERALD',
    tier: 2,
    primaryColor: '#6366f1',
    secondaryColor: '#ffffff',
    awayColor: '#fde047',
    kitStyle: 'STRIPES',
    att: 80,
    mid: 79,
    def: 79,
    prestige: 78,
  },
  {
    id: 'c18',
    name: 'Silvercrest FC',
    code: 'SLV',
    city: 'Silverton',
    stadiumName: 'Silvercrest Meadows',
    stadiumCapacity: 39000,
    pitchTheme: 'CLASSIC',
    tier: 2,
    primaryColor: '#64748b',
    secondaryColor: '#38bdf8',
    awayColor: '#f43f5e',
    kitStyle: 'SOLID',
    att: 79,
    mid: 80,
    def: 78,
    prestige: 77,
  },
  {
    id: 'c19',
    name: 'Golden Gate Rovers',
    code: 'GGR',
    city: 'Bayview',
    stadiumName: 'Bayview Bridge Park',
    stadiumCapacity: 41000,
    pitchTheme: 'LUSH',
    tier: 2,
    primaryColor: '#d97706',
    secondaryColor: '#ffffff',
    awayColor: '#1e293b',
    kitStyle: 'SASH',
    att: 79,
    mid: 78,
    def: 78,
    prestige: 77,
  },
  {
    id: 'c20',
    name: 'Phoenix Hearts',
    code: 'PHX',
    city: 'Ashford',
    stadiumName: 'Ember Field',
    stadiumCapacity: 38500,
    pitchTheme: 'ROYAL',
    tier: 2,
    primaryColor: '#e11d48',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    kitStyle: 'HOOPS',
    att: 80,
    mid: 77,
    def: 77,
    prestige: 76,
  },
  {
    id: 'c21',
    name: 'Valkyrie Athletic',
    code: 'VAL',
    city: 'Asgardia',
    stadiumName: 'Valhalla Park',
    stadiumCapacity: 37000,
    pitchTheme: 'EMERALD',
    tier: 2,
    primaryColor: '#a855f7',
    secondaryColor: '#fde047',
    awayColor: '#f8fafc',
    kitStyle: 'HALVED',
    att: 78,
    mid: 78,
    def: 77,
    prestige: 75,
  },
  {
    id: 'c22',
    name: 'Stormwind City',
    code: 'STC',
    city: 'Gale Point',
    stadiumName: 'Tempest Arena',
    stadiumCapacity: 36000,
    pitchTheme: 'LUSH',
    tier: 2,
    primaryColor: '#0284c7',
    secondaryColor: '#e2e8f0',
    awayColor: '#facc15',
    kitStyle: 'STRIPES',
    att: 77,
    mid: 78,
    def: 78,
    prestige: 75,
  },
  {
    id: 'c23',
    name: 'Blackwood Forest',
    code: 'BWF',
    city: 'Oakhaven',
    stadiumName: 'Timberland Ground',
    stadiumCapacity: 35000,
    pitchTheme: 'CLASSIC',
    tier: 2,
    primaryColor: '#15803d',
    secondaryColor: '#0f172a',
    awayColor: '#f8fafc',
    kitStyle: 'HOOPS',
    att: 76,
    mid: 77,
    def: 79,
    prestige: 74,
  },
  {
    id: 'c24',
    name: 'Falcon Ridge',
    code: 'FLC',
    city: 'Hawksville',
    stadiumName: 'Aerodrome Park',
    stadiumCapacity: 34500,
    pitchTheme: 'ROYAL',
    tier: 2,
    primaryColor: '#dc2626',
    secondaryColor: '#0f172a',
    awayColor: '#e2e8f0',
    kitStyle: 'SASH',
    att: 78,
    mid: 76,
    def: 76,
    prestige: 74,
  },
  {
    id: 'c25',
    name: 'Celtic Rangers FC',
    code: 'CRF',
    city: 'Greenock',
    stadiumName: 'Cloverleaf Stadium',
    stadiumCapacity: 36500,
    pitchTheme: 'LUSH',
    tier: 2,
    primaryColor: '#16a34a',
    secondaryColor: '#ffffff',
    awayColor: '#f59e0b',
    kitStyle: 'HOOPS',
    att: 76,
    mid: 77,
    def: 76,
    prestige: 73,
  },
  {
    id: 'c26',
    name: 'Atlas Mariners',
    code: 'ATM',
    city: 'Seabrook',
    stadiumName: 'Neptune Dock Arena',
    stadiumCapacity: 33000,
    pitchTheme: 'EMERALD',
    tier: 2,
    primaryColor: '#0d9488',
    secondaryColor: '#f8fafc',
    awayColor: '#fb7185',
    kitStyle: 'SOLID',
    att: 75,
    mid: 76,
    def: 76,
    prestige: 72,
  },
  {
    id: 'c27',
    name: 'Concordia Real',
    code: 'CCR',
    city: 'San Concordia',
    stadiumName: 'Estadio Concordia',
    stadiumCapacity: 35500,
    pitchTheme: 'ROYAL',
    tier: 2,
    primaryColor: '#f8fafc',
    secondaryColor: '#7c3aed',
    awayColor: '#1e1b4b',
    kitStyle: 'SASH',
    att: 76,
    mid: 76,
    def: 74,
    prestige: 72,
  },
  {
    id: 'c28',
    name: 'Sovereign Spurs',
    code: 'SVS',
    city: 'Whitehall',
    stadiumName: 'Sovereign Lane',
    stadiumCapacity: 34000,
    pitchTheme: 'CLASSIC',
    tier: 2,
    primaryColor: '#1e3a8a',
    secondaryColor: '#ffffff',
    awayColor: '#bef264',
    kitStyle: 'HALVED',
    att: 75,
    mid: 75,
    def: 75,
    prestige: 71,
  },
  {
    id: 'c29',
    name: 'Neptune Waves',
    code: 'NPW',
    city: 'Coral Bay',
    stadiumName: 'Tidewater Bowl',
    stadiumCapacity: 31500,
    pitchTheme: 'EMERALD',
    tier: 2,
    primaryColor: '#06b6d4',
    secondaryColor: '#1e293b',
    awayColor: '#ffffff',
    kitStyle: 'STRIPES',
    att: 74,
    mid: 75,
    def: 74,
    prestige: 70,
  },
  {
    id: 'c30',
    name: 'Granite City',
    code: 'GRC',
    city: 'Stonehaven',
    stadiumName: 'Quarry Road',
    stadiumCapacity: 30000,
    pitchTheme: 'CLASSIC',
    tier: 2,
    primaryColor: '#991b1b',
    secondaryColor: '#d1d5db',
    awayColor: '#fef08a',
    kitStyle: 'SOLID',
    att: 73,
    mid: 74,
    def: 76,
    prestige: 70,
  },
  {
    id: 'c31',
    name: 'Olympia Villa',
    code: 'OLV',
    city: 'Corinthia',
    stadiumName: 'Pantheon Park',
    stadiumCapacity: 32500,
    pitchTheme: 'LUSH',
    tier: 2,
    primaryColor: '#7e22ce',
    secondaryColor: '#38bdf8',
    awayColor: '#ffffff',
    kitStyle: 'HALVED',
    att: 74,
    mid: 74,
    def: 73,
    prestige: 69,
  },
  {
    id: 'c32',
    name: 'Redwood Lumberjacks',
    code: 'RWL',
    city: 'Sequoiaville',
    stadiumName: 'Giant Forest Field',
    stadiumCapacity: 29500,
    pitchTheme: 'LUSH',
    tier: 2,
    primaryColor: '#b45309',
    secondaryColor: '#14532d',
    awayColor: '#f8fafc',
    kitStyle: 'HOOPS',
    att: 73,
    mid: 73,
    def: 74,
    prestige: 69,
  },

  // ================= TIER 3: LEAGUE ONE (16 Clubs) =================
  {
    id: 'c33',
    name: 'Silverbank Athletic',
    code: 'RPA',
    city: 'Silverbank',
    stadiumName: 'Monumental Meadow',
    stadiumCapacity: 26000,
    pitchTheme: 'CLASSIC',
    tier: 3,
    primaryColor: '#f8fafc',
    secondaryColor: '#ef4444',
    awayColor: '#1e293b',
    kitStyle: 'SASH',
    att: 72,
    mid: 71,
    def: 71,
    prestige: 67,
  },
  {
    id: 'c34',
    name: 'Eastside Locomotive',
    code: 'ESL',
    city: 'Railton',
    stadiumName: 'Junction Yard Park',
    stadiumCapacity: 24500,
    pitchTheme: 'EMERALD',
    tier: 3,
    primaryColor: '#ea580c',
    secondaryColor: '#16a34a',
    awayColor: '#ffffff',
    kitStyle: 'STRIPES',
    att: 71,
    mid: 71,
    def: 71,
    prestige: 66,
  },
  {
    id: 'c35',
    name: 'Bluebell Meadow',
    code: 'BBM',
    city: 'Springdale',
    stadiumName: 'Flora Park',
    stadiumCapacity: 22000,
    pitchTheme: 'LUSH',
    tier: 3,
    primaryColor: '#3b82f6',
    secondaryColor: '#fde047',
    awayColor: '#ffffff',
    kitStyle: 'SOLID',
    att: 70,
    mid: 71,
    def: 70,
    prestige: 65,
  },
  {
    id: 'c36',
    name: 'Copperhill Miners',
    code: 'CHM',
    city: 'Copperhill',
    stadiumName: 'Deep Shaft Arena',
    stadiumCapacity: 23500,
    pitchTheme: 'CLASSIC',
    tier: 3,
    primaryColor: '#c2410c',
    secondaryColor: '#1e293b',
    awayColor: '#e2e8f0',
    kitStyle: 'HOOPS',
    att: 70,
    mid: 69,
    def: 71,
    prestige: 65,
  },
  {
    id: 'c37',
    name: 'Starlight Wanderers',
    code: 'STW',
    city: 'Astral Falls',
    stadiumName: 'Nebula Ground',
    stadiumCapacity: 21500,
    pitchTheme: 'ROYAL',
    tier: 3,
    primaryColor: '#4f46e5',
    secondaryColor: '#f472b6',
    awayColor: '#ffffff',
    kitStyle: 'HALVED',
    att: 71,
    mid: 70,
    def: 68,
    prestige: 64,
  },
  {
    id: 'c38',
    name: 'Westbrook Arrows',
    code: 'WBA',
    city: 'Westbrook',
    stadiumName: 'Longbow Stadium',
    stadiumCapacity: 21000,
    pitchTheme: 'EMERALD',
    tier: 3,
    primaryColor: '#059669',
    secondaryColor: '#ffffff',
    awayColor: '#facc15',
    kitStyle: 'SASH',
    att: 69,
    mid: 70,
    def: 69,
    prestige: 63,
  },
  {
    id: 'c39',
    name: 'Highland Thistle',
    code: 'HLT',
    city: 'Glenmore',
    stadiumName: 'Heather Moor Park',
    stadiumCapacity: 19500,
    pitchTheme: 'LUSH',
    tier: 3,
    primaryColor: '#9333ea',
    secondaryColor: '#16a34a',
    awayColor: '#f8fafc',
    kitStyle: 'STRIPES',
    att: 68,
    mid: 69,
    def: 70,
    prestige: 63,
  },
  {
    id: 'c40',
    name: 'Bayside Gulls',
    code: 'BSG',
    city: 'Piermont',
    stadiumName: 'Lighthouse Ground',
    stadiumCapacity: 20000,
    pitchTheme: 'ROYAL',
    tier: 3,
    primaryColor: '#0284c7',
    secondaryColor: '#ffffff',
    awayColor: '#fb923c',
    kitStyle: 'HOOPS',
    att: 69,
    mid: 68,
    def: 68,
    prestige: 62,
  },
  {
    id: 'c41',
    name: 'Ambergris Dynamo',
    code: 'AMD',
    city: 'Goldport',
    stadiumName: 'Amber Field',
    stadiumCapacity: 18500,
    pitchTheme: 'CLASSIC',
    tier: 3,
    primaryColor: '#f59e0b',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    kitStyle: 'SOLID',
    att: 68,
    mid: 68,
    def: 68,
    prestige: 61,
  },
  {
    id: 'c42',
    name: 'Frostpeak Vikings',
    code: 'FPV',
    city: 'Winterhold',
    stadiumName: 'Glacier Bowl',
    stadiumCapacity: 19000,
    pitchTheme: 'EMERALD',
    tier: 3,
    primaryColor: '#38bdf8',
    secondaryColor: '#ffffff',
    awayColor: '#1e293b',
    kitStyle: 'HALVED',
    att: 67,
    mid: 68,
    def: 69,
    prestige: 61,
  },
  {
    id: 'c43',
    name: 'Sunset Palms FC',
    code: 'SPF',
    city: 'Mirage Beach',
    stadiumName: 'Oasis Stadium',
    stadiumCapacity: 18000,
    pitchTheme: 'LUSH',
    tier: 3,
    primaryColor: '#f43f5e',
    secondaryColor: '#fde047',
    awayColor: '#0f172a',
    kitStyle: 'SASH',
    att: 68,
    mid: 67,
    def: 66,
    prestige: 60,
  },
  {
    id: 'c44',
    name: 'Oakridge Rovers',
    code: 'OKR',
    city: 'Oakridge',
    stadiumName: 'Acorn Lane',
    stadiumCapacity: 17500,
    pitchTheme: 'CLASSIC',
    tier: 3,
    primaryColor: '#16a34a',
    secondaryColor: '#facc15',
    awayColor: '#ffffff',
    kitStyle: 'STRIPES',
    att: 67,
    mid: 67,
    def: 67,
    prestige: 60,
  },
  {
    id: 'c45',
    name: 'Velvet City',
    code: 'VLC',
    city: 'Silkwood',
    stadiumName: 'Loom Park',
    stadiumCapacity: 17000,
    pitchTheme: 'ROYAL',
    tier: 3,
    primaryColor: '#be185d',
    secondaryColor: '#f8fafc',
    awayColor: '#38bdf8',
    kitStyle: 'HOOPS',
    att: 66,
    mid: 67,
    def: 66,
    prestige: 59,
  },
  {
    id: 'c46',
    name: 'Steelworks United',
    code: 'SWU',
    city: 'Foundry',
    stadiumName: 'Blast Furnace Ground',
    stadiumCapacity: 18500,
    pitchTheme: 'CLASSIC',
    tier: 3,
    primaryColor: '#475569',
    secondaryColor: '#f97316',
    awayColor: '#ffffff',
    kitStyle: 'SOLID',
    att: 66,
    mid: 66,
    def: 68,
    prestige: 59,
  },
  {
    id: 'c47',
    name: 'Midland Comets',
    code: 'MDC',
    city: 'Centrewell',
    stadiumName: 'Meteor Park',
    stadiumCapacity: 16500,
    pitchTheme: 'EMERALD',
    tier: 3,
    primaryColor: '#2563eb',
    secondaryColor: '#ef4444',
    awayColor: '#f8fafc',
    kitStyle: 'HALVED',
    att: 66,
    mid: 66,
    def: 65,
    prestige: 58,
  },
  {
    id: 'c48',
    name: 'Harborview Rangers',
    code: 'HVR',
    city: 'East Dock',
    stadiumName: 'Shipyard Field',
    stadiumCapacity: 16000,
    pitchTheme: 'LUSH',
    tier: 3,
    primaryColor: '#0d9488',
    secondaryColor: '#fde047',
    awayColor: '#ffffff',
    kitStyle: 'STRIPES',
    att: 65,
    mid: 66,
    def: 65,
    prestige: 58,
  },

  // ================= TIER 4: REGIONAL LEAGUE (16 Clubs) =================
  {
    id: 'c49',
    name: 'Meadowbrook Town',
    code: 'MBT',
    city: 'Meadowbrook',
    stadiumName: 'Brookside Recreation',
    stadiumCapacity: 12000,
    pitchTheme: 'LUSH',
    tier: 4,
    primaryColor: '#22c55e',
    secondaryColor: '#ffffff',
    awayColor: '#f59e0b',
    kitStyle: 'SOLID',
    att: 64,
    mid: 63,
    def: 63,
    prestige: 55,
  },
  {
    id: 'c50',
    name: 'Cobblestone Wanderers',
    code: 'CBW',
    city: 'Old Market',
    stadiumName: 'Market Square Pitch',
    stadiumCapacity: 11500,
    pitchTheme: 'CLASSIC',
    tier: 4,
    primaryColor: '#78716c',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    kitStyle: 'HOOPS',
    att: 63,
    mid: 64,
    def: 63,
    prestige: 54,
  },
  {
    id: 'c51',
    name: 'Pinehurst Athletic',
    code: 'PNA',
    city: 'Pinehurst',
    stadiumName: 'Evergreen Park',
    stadiumCapacity: 11000,
    pitchTheme: 'LUSH',
    tier: 4,
    primaryColor: '#15803d',
    secondaryColor: '#fde047',
    awayColor: '#f8fafc',
    kitStyle: 'STRIPES',
    att: 63,
    mid: 62,
    def: 63,
    prestige: 53,
  },
  {
    id: 'c52',
    name: 'Redcliff Pirates',
    code: 'RCP',
    city: 'Smugglers Cove',
    stadiumName: 'Cutlass Bay Ground',
    stadiumCapacity: 10500,
    pitchTheme: 'EMERALD',
    tier: 4,
    primaryColor: '#dc2626',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    kitStyle: 'HALVED',
    att: 64,
    mid: 61,
    def: 61,
    prestige: 53,
  },
  {
    id: 'c53',
    name: 'Windmill County',
    code: 'WMC',
    city: 'Gale Valley',
    stadiumName: 'Millers Field',
    stadiumCapacity: 10000,
    pitchTheme: 'CLASSIC',
    tier: 4,
    primaryColor: '#f97316',
    secondaryColor: '#ffffff',
    awayColor: '#1e293b',
    kitStyle: 'SASH',
    att: 62,
    mid: 62,
    def: 62,
    prestige: 52,
  },
  {
    id: 'c54',
    name: 'Foxglove United',
    code: 'FXU',
    city: 'Briarwood',
    stadiumName: 'Bramble Lane',
    stadiumCapacity: 9800,
    pitchTheme: 'ROYAL',
    tier: 4,
    primaryColor: '#c026d3',
    secondaryColor: '#f8fafc',
    awayColor: '#fde047',
    kitStyle: 'SOLID',
    att: 62,
    mid: 61,
    def: 62,
    prestige: 52,
  },
  {
    id: 'c55',
    name: 'Canal Street Rovers',
    code: 'CSR',
    city: 'Lockport',
    stadiumName: 'Barge Basin Park',
    stadiumCapacity: 9500,
    pitchTheme: 'EMERALD',
    tier: 4,
    primaryColor: '#0284c7',
    secondaryColor: '#facc15',
    awayColor: '#ffffff',
    kitStyle: 'STRIPES',
    att: 61,
    mid: 62,
    def: 61,
    prestige: 51,
  },
  {
    id: 'c56',
    name: 'Limestone Vale',
    code: 'LMV',
    city: 'Chalkhill',
    stadiumName: 'White Cliff Ground',
    stadiumCapacity: 9200,
    pitchTheme: 'CLASSIC',
    tier: 4,
    primaryColor: '#e2e8f0',
    secondaryColor: '#2563eb',
    awayColor: '#ef4444',
    kitStyle: 'HOOPS',
    att: 61,
    mid: 61,
    def: 61,
    prestige: 51,
  },
  {
    id: 'c57',
    name: 'Beacon Hill Sparks',
    code: 'BHS',
    city: 'Watchtower',
    stadiumName: 'Lantern Road',
    stadiumCapacity: 9000,
    pitchTheme: 'ROYAL',
    tier: 4,
    primaryColor: '#eab308',
    secondaryColor: '#dc2626',
    awayColor: '#0f172a',
    kitStyle: 'SASH',
    att: 61,
    mid: 60,
    def: 60,
    prestige: 50,
  },
  {
    id: 'c58',
    name: 'Thornbury Rovers',
    code: 'THA',
    city: 'Thornbury',
    stadiumName: 'Hawthorn Pitch',
    stadiumCapacity: 8800,
    pitchTheme: 'LUSH',
    tier: 4,
    primaryColor: '#991b1b',
    secondaryColor: '#ffffff',
    awayColor: '#38bdf8',
    kitStyle: 'HALVED',
    att: 60,
    mid: 60,
    def: 61,
    prestige: 50,
  },
  {
    id: 'c59',
    name: 'Misty Fjord FC',
    code: 'MFF',
    city: 'Skagerrak',
    stadiumName: 'Driftwood Arena',
    stadiumCapacity: 8500,
    pitchTheme: 'EMERALD',
    tier: 4,
    primaryColor: '#06b6d4',
    secondaryColor: '#0f172a',
    awayColor: '#f8fafc',
    kitStyle: 'SOLID',
    att: 60,
    mid: 60,
    def: 60,
    prestige: 49,
  },
  {
    id: 'c60',
    name: 'Bellflower Casuals',
    code: 'BFC',
    city: 'Bellflower',
    stadiumName: 'Chimes Meadow',
    stadiumCapacity: 8200,
    pitchTheme: 'LUSH',
    tier: 4,
    primaryColor: '#8b5cf6',
    secondaryColor: '#fde047',
    awayColor: '#ffffff',
    kitStyle: 'STRIPES',
    att: 59,
    mid: 60,
    def: 59,
    prestige: 49,
  },
  {
    id: 'c61',
    name: 'Sandstone Nomads',
    code: 'SSN',
    city: 'Red Dune',
    stadiumName: 'Canyon Flats Field',
    stadiumCapacity: 8000,
    pitchTheme: 'CLASSIC',
    tier: 4,
    primaryColor: '#d97706',
    secondaryColor: '#78350f',
    awayColor: '#f8fafc',
    kitStyle: 'HOOPS',
    att: 59,
    mid: 59,
    def: 59,
    prestige: 48,
  },
  {
    id: 'c62',
    name: 'Fernwood Rangers',
    code: 'FWR',
    city: 'Mossglen',
    stadiumName: 'Glade Park',
    stadiumCapacity: 7800,
    pitchTheme: 'LUSH',
    tier: 4,
    primaryColor: '#10b981',
    secondaryColor: '#064e3b',
    awayColor: '#ffffff',
    kitStyle: 'SASH',
    att: 58,
    mid: 59,
    def: 59,
    prestige: 48,
  },
  {
    id: 'c63',
    name: 'Anchor Bay Swifts',
    code: 'ABS',
    city: 'Marina Cove',
    stadiumName: 'Breakwater Pitch',
    stadiumCapacity: 7500,
    pitchTheme: 'ROYAL',
    tier: 4,
    primaryColor: '#1d4ed8',
    secondaryColor: '#ffffff',
    awayColor: '#f43f5e',
    kitStyle: 'HALVED',
    att: 58,
    mid: 58,
    def: 58,
    prestige: 47,
  },
  {
    id: 'c64',
    name: 'Southgate Villagers',
    code: 'SGV',
    city: 'Southgate',
    stadiumName: 'Village Green Ground',
    stadiumCapacity: 7200,
    pitchTheme: 'CLASSIC',
    tier: 4,
    primaryColor: '#ef4444',
    secondaryColor: '#fde047',
    awayColor: '#ffffff',
    kitStyle: 'SOLID',
    att: 58,
    mid: 57,
    def: 58,
    prestige: 47,
  },
];

const LOGO_SHAPES: readonly LogoShape[] = [
  'HEATER',
  'ROUNDEL',
  'HEXAGON',
  'LOZENGE',
  'CROWNED',
  'FORTRESS',
  'LAUREL',
  'SCALLOPED',
  'HERALDIC_SCROLL',
  'CHEVRON_CREST',
  'OVAL_SCUDETTO',
  'STARBURST',
];

const LOGO_SYMBOLS: readonly LogoSymbol[] = [
  'DRAGON',
  'LION',
  'EAGLE',
  'COBRA',
  'BULL',
  'PHOENIX',
  'LONGSHIP',
  'KNIGHT',
  'SUNBURST',
  'THUNDERBOLT',
  'CASTLE',
  'TRIDENT',
  'WOLF',
  'PEGASUS',
  'KABUTO',
  'CRESCENT',
  'TIGER',
  'MOUNTAIN',
  'ANVIL',
  'OAK',
  'CROWN',
  'COMPASS',
  'CYBER_VISOR',
  'FALCON_SUN',
];

export const LOGO_FIGURE_LABELS: Record<LogoSymbol, string> = {
  DRAGON: 'Imperial Dragon',
  LION: 'Roaring Lion',
  EAGLE: 'Soaring Eagle',
  COBRA: 'Striking Viper',
  BULL: 'Charging Taurus',
  PHOENIX: 'Crowned Phoenix',
  LONGSHIP: 'Viking Longship',
  KNIGHT: 'Templar Helm & Swords',
  SUNBURST: 'Blazing Solar Flare',
  THUNDERBOLT: 'Storm Thunderbolt',
  CASTLE: 'Citadel Bastion',
  TRIDENT: 'Poseidon Trident',
  WOLF: 'Fierce Direwolf',
  PEGASUS: 'Winged Stallion',
  KABUTO: 'Samurai Kabuto',
  CRESCENT: 'Crescent & Star',
  TIGER: 'Royal Bengal Tiger',
  MOUNTAIN: 'Alpine Summit Peak',
  ANVIL: 'Ironforge Anvil',
  OAK: 'Emerald Sequoia',
  CROWN: 'Sovereign Crown',
  COMPASS: 'Navigator Compass',
  CYBER_VISOR: 'Cyber Mech Visor',
  FALCON_SUN: 'Pharaoh Winged Sun',
};

/**
 * Explicit National Flag Tri-Band Colors & Authentic Cultural Emblem/Shape Mapping
 * so every single Club Logo, Kit, and Card in the 64-Club & 212-Nation ecosystem
 * directly reflects its Club Name and Country Heritage!
 */
export interface AuthenticClubVisualSpec {
  shape: LogoShape;
  symbol: LogoSymbol;
  kitStyle: KitStyle;
  awayKitStyle: KitStyle;
  primaryColor: string;
  secondaryColor: string;
  awayColor: string;
  flagColors: [string, string, string];
  motif: ClubThemeMotif;
}

const COUNTRY_AUTHENTIC_VISUAL_MAP: Record<
  string,
  Partial<AuthenticClubVisualSpec>
> = {
  VIE: {
    shape: 'CROWNED',
    symbol: 'DRAGON',
    kitStyle: 'SASH',
    awayKitStyle: 'SOLID',
    primaryColor: '#da251d',
    secondaryColor: '#ffcd00',
    awayColor: '#fef08a',
    flagColors: ['#da251d', '#ffcd00', '#da251d'],
    motif: 'ROYAL_DRAGON',
  },
  ENG: {
    shape: 'HEATER',
    symbol: 'LION',
    kitStyle: 'SOLID',
    awayKitStyle: 'STRIPES',
    primaryColor: '#ce1124',
    secondaryColor: '#ffffff',
    awayColor: '#1e3a8a',
    flagColors: ['#ffffff', '#ce1124', '#ffffff'],
    motif: 'FORTRESS_BASTION',
  },
  GER: {
    shape: 'ROUNDEL',
    symbol: 'EAGLE',
    kitStyle: 'HOOPS',
    awayKitStyle: 'HALVED',
    primaryColor: '#eab308',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    flagColors: ['#0f172a', '#dd0000', '#ffce00'],
    motif: 'INDUSTRIAL_GIRDERS',
  },
  BEL: {
    shape: 'OVAL_SCUDETTO',
    symbol: 'TRIDENT',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SASH',
    primaryColor: '#dc2626',
    secondaryColor: '#facc15',
    awayColor: '#0f172a',
    flagColors: ['#0f172a', '#facc15', '#dc2626'],
    motif: 'VOLCANIC_EMBER',
  },
  ESP: {
    shape: 'CROWNED',
    symbol: 'CROWN',
    kitStyle: 'SASH',
    awayKitStyle: 'STRIPES',
    primaryColor: '#dc2626',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    flagColors: ['#aa151b', '#f1bf00', '#aa151b'],
    motif: 'SOLAR_SUNBURST',
  },
  FRA: {
    shape: 'ROUNDEL',
    symbol: 'CASTLE',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#1d4ed8',
    secondaryColor: '#ef4444',
    awayColor: '#ffffff',
    flagColors: ['#002654', '#ffffff', '#ed2939'],
    motif: 'GOTHIC_ARCHES',
  },
  ITA: {
    shape: 'OVAL_SCUDETTO',
    symbol: 'WOLF',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#0284c7',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    flagColors: ['#009246', '#ffffff', '#ce2b37'],
    motif: 'GOTHIC_ARCHES',
  },
  URU: {
    shape: 'HEATER',
    symbol: 'SUNBURST',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#38bdf8',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    flagColors: ['#38bdf8', '#ffffff', '#fbbf24'],
    motif: 'SOLAR_SUNBURST',
  },
  BRA: {
    shape: 'LOZENGE',
    symbol: 'SUNBURST',
    kitStyle: 'SOLID',
    awayKitStyle: 'HOOPS',
    primaryColor: '#facc15',
    secondaryColor: '#15803d',
    awayColor: '#1d4ed8',
    flagColors: ['#009c3b', '#ffdf00', '#002776'],
    motif: 'SOLAR_SUNBURST',
  },
  ARG: {
    shape: 'SCALLOPED',
    symbol: 'SUNBURST',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#38bdf8',
    secondaryColor: '#ffffff',
    awayColor: '#1e1b4b',
    flagColors: ['#74acdf', '#ffffff', '#f6b40e'],
    motif: 'SOLAR_SUNBURST',
  },
  JPN: {
    shape: 'HEXAGON',
    symbol: 'KABUTO',
    kitStyle: 'CHEVRON',
    awayKitStyle: 'SOLID',
    primaryColor: '#1d4ed8',
    secondaryColor: '#dc2626',
    awayColor: '#ffffff',
    flagColors: ['#ffffff', '#bc002d', '#1d4ed8'],
    motif: 'CYBER_NEON_GRID',
  },
  KOR: {
    shape: 'CHEVRON_CREST',
    symbol: 'TIGER',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#e11d48',
    secondaryColor: '#1e3a8a',
    awayColor: '#ffffff',
    flagColors: ['#ffffff', '#cd2e3a', '#0047a0'],
    motif: 'CYBER_NEON_GRID',
  },
  POR: {
    shape: 'SCALLOPED',
    symbol: 'COMPASS',
    kitStyle: 'HALVED',
    awayKitStyle: 'SASH',
    primaryColor: '#b91c1c',
    secondaryColor: '#15803d',
    awayColor: '#f8fafc',
    flagColors: ['#006600', '#ffcc00', '#ff0000'],
    motif: 'MARITIME_WAVES',
  },
  NED: {
    shape: 'ROUNDEL',
    symbol: 'LION',
    kitStyle: 'SOLID',
    awayKitStyle: 'CHEVRON',
    primaryColor: '#f97316',
    secondaryColor: '#0f172a',
    awayColor: '#ffffff',
    flagColors: ['#ae1c28', '#ffffff', '#21468b'],
    motif: 'RIVER_BRIDGE',
  },
  COL: {
    shape: 'LOZENGE',
    symbol: 'EAGLE',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#1d4ed8',
    awayColor: '#dc2626',
    flagColors: ['#fcd116', '#003893', '#ce1126'],
    motif: 'ALPINE_PEAKS',
  },
  CRO: {
    shape: 'FORTRESS',
    symbol: 'KNIGHT',
    kitStyle: 'QUARTERS',
    awayKitStyle: 'SOLID',
    primaryColor: '#ef4444',
    secondaryColor: '#ffffff',
    awayColor: '#1e3a8a',
    flagColors: ['#ff0000', '#ffffff', '#171796'],
    motif: 'FORTRESS_BASTION',
  },
  UKR: {
    shape: 'HEATER',
    symbol: 'TRIDENT',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#1d4ed8',
    awayColor: '#ffffff',
    flagColors: ['#0057b7', '#ffd700', '#0057b7'],
    motif: 'STARLIGHT_COSMOS',
  },
  IRN: {
    shape: 'CROWNED',
    symbol: 'TIGER',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#16a34a',
    awayColor: '#ffffff',
    flagColors: ['#239f40', '#ffffff', '#da0000'],
    motif: 'ALPINE_PEAKS',
  },
  CMR: {
    shape: 'STARBURST',
    symbol: 'LION',
    kitStyle: 'SOLID',
    awayKitStyle: 'STRIPES',
    primaryColor: '#16a34a',
    secondaryColor: '#dc2626',
    awayColor: '#facc15',
    flagColors: ['#007a5e', '#ce1126', '#fcd116'],
    motif: 'VOLCANIC_EMBER',
  },
  TUN: {
    shape: 'ROUNDEL',
    symbol: 'EAGLE',
    kitStyle: 'SOLID',
    awayKitStyle: 'SASH',
    primaryColor: '#dc2626',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    flagColors: ['#e70013', '#ffffff', '#e70013'],
    motif: 'MARITIME_WAVES',
  },
  USA: {
    shape: 'HEATER',
    symbol: 'EAGLE',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SASH',
    primaryColor: '#1e3a8a',
    secondaryColor: '#ef4444',
    awayColor: '#ffffff',
    flagColors: ['#b22234', '#ffffff', '#3c3b6e'],
    motif: 'CYBER_NEON_GRID',
  },
  MEX: {
    shape: 'STARBURST',
    symbol: 'EAGLE',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#15803d',
    secondaryColor: '#dc2626',
    awayColor: '#ffffff',
    flagColors: ['#006847', '#ffffff', '#ce1126'],
    motif: 'SOLAR_SUNBURST',
  },
  KSA: {
    shape: 'CROWNED',
    symbol: 'FALCON_SUN',
    kitStyle: 'SOLID',
    awayKitStyle: 'SASH',
    primaryColor: '#15803d',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    flagColors: ['#006c35', '#ffffff', '#fbbf24'],
    motif: 'SOLAR_SUNBURST',
  },
  TUR: {
    shape: 'ROUNDEL',
    symbol: 'CRESCENT',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#f59e0b',
    awayColor: '#ffffff',
    flagColors: ['#e30a17', '#ffffff', '#e30a17'],
    motif: 'RIVER_BRIDGE',
  },
  EGY: {
    shape: 'LAUREL',
    symbol: 'FALCON_SUN',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    flagColors: ['#ce1126', '#ffffff', '#0f172a'],
    motif: 'SOLAR_SUNBURST',
  },
  MAR: {
    shape: 'STARBURST',
    symbol: 'LION',
    kitStyle: 'SASH',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#15803d',
    awayColor: '#ffffff',
    flagColors: ['#c1272d', '#006233', '#c1272d'],
    motif: 'ALPINE_PEAKS',
  },
  NGA: {
    shape: 'CROWNED',
    symbol: 'EAGLE',
    kitStyle: 'CHEVRON',
    awayKitStyle: 'STRIPES',
    primaryColor: '#16a34a',
    secondaryColor: '#ffffff',
    awayColor: '#064e3b',
    flagColors: ['#008751', '#ffffff', '#008751'],
    motif: 'VALKYRIE_WINGS',
  },
  SRB: {
    shape: 'FORTRESS',
    symbol: 'EAGLE',
    kitStyle: 'SOLID',
    awayKitStyle: 'STRIPES',
    primaryColor: '#dc2626',
    secondaryColor: '#1e3a8a',
    awayColor: '#ffffff',
    flagColors: ['#c6363c', '#0c4076', '#ffffff'],
    motif: 'FORTRESS_BASTION',
  },
  HUN: {
    shape: 'HEATER',
    symbol: 'FALCON_SUN',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#16a34a',
    awayColor: '#ffffff',
    flagColors: ['#ce2939', '#ffffff', '#477050'],
    motif: 'RIVER_BRIDGE',
  },
  ROU: {
    shape: 'SCALLOPED',
    symbol: 'EAGLE',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#1d4ed8',
    awayColor: '#dc2626',
    flagColors: ['#002b7f', '#fcd116', '#ce1126'],
    motif: 'ALPINE_PEAKS',
  },
  GRE: {
    shape: 'LAUREL',
    symbol: 'PEGASUS',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#0284c7',
    secondaryColor: '#ffffff',
    awayColor: '#1e3a8a',
    flagColors: ['#0d5eaf', '#ffffff', '#0d5eaf'],
    motif: 'GOTHIC_ARCHES',
  },
  POL: {
    shape: 'CROWNED',
    symbol: 'EAGLE',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#ffffff',
    awayColor: '#991b1b',
    flagColors: ['#ffffff', '#dc143c', '#ffffff'],
    motif: 'VALKYRIE_WINGS',
  },
  IDN: {
    shape: 'CROWNED',
    symbol: 'PHOENIX',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    flagColors: ['#ff0000', '#ffffff', '#fbbf24'],
    motif: 'VOLCANIC_EMBER',
  },
  THA: {
    shape: 'LAUREL',
    symbol: 'BULL',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#1d4ed8',
    secondaryColor: '#dc2626',
    awayColor: '#fbbf24',
    flagColors: ['#a51931', '#f4f5f8', '#2d2a4a'],
    motif: 'ROYAL_DRAGON',
  },
  IND: {
    shape: 'HERALDIC_SCROLL',
    symbol: 'TIGER',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SASH',
    primaryColor: '#2563eb',
    secondaryColor: '#f97316',
    awayColor: '#ffffff',
    flagColors: ['#ff9933', '#ffffff', '#138808'],
    motif: 'SOLAR_SUNBURST',
  },
  CHN: {
    shape: 'HEXAGON',
    symbol: 'DRAGON',
    kitStyle: 'SASH',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#facc15',
    awayColor: '#ffffff',
    flagColors: ['#ee1c25', '#ffff00', '#ee1c25'],
    motif: 'ROYAL_DRAGON',
  },
  AUS: {
    shape: 'STARBURST',
    symbol: 'COMPASS',
    kitStyle: 'SOLID',
    awayKitStyle: 'CHEVRON',
    primaryColor: '#facc15',
    secondaryColor: '#15803d',
    awayColor: '#0f172a',
    flagColors: ['#00843d', '#ffcd00', '#00008b'],
    motif: 'MARITIME_WAVES',
  },
  PHI: {
    shape: 'CHEVRON_CREST',
    symbol: 'SUNBURST',
    kitStyle: 'SASH',
    awayKitStyle: 'SOLID',
    primaryColor: '#2563eb',
    secondaryColor: '#facc15',
    awayColor: '#dc2626',
    flagColors: ['#0038a8', '#fcd116', '#ce1126'],
    motif: 'SOLAR_SUNBURST',
  },
  SWE: {
    shape: 'HEATER',
    symbol: 'CROWN',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#1d4ed8',
    awayColor: '#ffffff',
    flagColors: ['#006aa7', '#fecc02', '#006aa7'],
    motif: 'STARLIGHT_COSMOS',
  },
  UZB: {
    shape: 'HEXAGON',
    symbol: 'WOLF',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#0284c7',
    secondaryColor: '#16a34a',
    awayColor: '#ffffff',
    flagColors: ['#0099b5', '#ffffff', '#1eb53a'],
    motif: 'STARLIGHT_COSMOS',
  },
  SUI: {
    shape: 'SCALLOPED',
    symbol: 'MOUNTAIN',
    kitStyle: 'SOLID',
    awayKitStyle: 'HALVED',
    primaryColor: '#dc2626',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    flagColors: ['#ff0000', '#ffffff', '#ff0000'],
    motif: 'ALPINE_PEAKS',
  },
  NOR: {
    shape: 'FORTRESS',
    symbol: 'LONGSHIP',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#1e3a8a',
    awayColor: '#ffffff',
    flagColors: ['#ba0c2f', '#ffffff', '#00205b'],
    motif: 'ALPINE_PEAKS',
  },
  DEN: {
    shape: 'ROUNDEL',
    symbol: 'LONGSHIP',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#ffffff',
    awayColor: '#1e293b',
    flagColors: ['#c8102e', '#ffffff', '#c8102e'],
    motif: 'MARITIME_WAVES',
  },
  SCO: {
    shape: 'HERALDIC_SCROLL',
    symbol: 'LION',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SASH',
    primaryColor: '#1e3a8a',
    secondaryColor: '#ffffff',
    awayColor: '#fbbf24',
    flagColors: ['#005eb8', '#ffffff', '#005eb8'],
    motif: 'CELTIC_KNOT',
  },
  AUT: {
    shape: 'LAUREL',
    symbol: 'EAGLE',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    flagColors: ['#ed2939', '#ffffff', '#ed2939'],
    motif: 'ALPINE_PEAKS',
  },
  CZE: {
    shape: 'FORTRESS',
    symbol: 'LION',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#1d4ed8',
    awayColor: '#ffffff',
    flagColors: ['#ffffff', '#d7141a', '#11457e'],
    motif: 'GOTHIC_ARCHES',
  },
  SEN: {
    shape: 'STARBURST',
    symbol: 'LION',
    kitStyle: 'CHEVRON',
    awayKitStyle: 'SOLID',
    primaryColor: '#16a34a',
    secondaryColor: '#facc15',
    awayColor: '#ffffff',
    flagColors: ['#00853f', '#fdef42', '#e31b23'],
    motif: 'FOREST_CANOPY',
  },
  GHA: {
    shape: 'CHEVRON_CREST',
    symbol: 'THUNDERBOLT',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#dc2626',
    awayColor: '#ffffff',
    flagColors: ['#cf0921', '#fcd116', '#006b3f'],
    motif: 'SOLAR_SUNBURST',
  },
  KEN: {
    shape: 'HEATER',
    symbol: 'LION',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#16a34a',
    awayColor: '#0f172a',
    flagColors: ['#0f172a', '#bb0000', '#006600'],
    motif: 'FORTRESS_BASTION',
  },
  RSA: {
    shape: 'STARBURST',
    symbol: 'SUNBURST',
    kitStyle: 'SASH',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#15803d',
    awayColor: '#ffffff',
    flagColors: ['#007749', '#ffb81c', '#e03c31'],
    motif: 'SOLAR_SUNBURST',
  },
  CHI: {
    shape: 'SCALLOPED',
    symbol: 'MOUNTAIN',
    kitStyle: 'SOLID',
    awayKitStyle: 'STRIPES',
    primaryColor: '#dc2626',
    secondaryColor: '#1d4ed8',
    awayColor: '#ffffff',
    flagColors: ['#0039a6', '#ffffff', '#d52b1e'],
    motif: 'ALPINE_PEAKS',
  },
  PER: {
    shape: 'LOZENGE',
    symbol: 'SUNBURST',
    kitStyle: 'SASH',
    awayKitStyle: 'SOLID',
    primaryColor: '#ffffff',
    secondaryColor: '#dc2626',
    awayColor: '#dc2626',
    flagColors: ['#d91023', '#ffffff', '#d91023'],
    motif: 'ALPINE_PEAKS',
  },
  CAN: {
    shape: 'HEXAGON',
    symbol: 'OAK',
    kitStyle: 'SOLID',
    awayKitStyle: 'HALVED',
    primaryColor: '#dc2626',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    flagColors: ['#ff0000', '#ffffff', '#ff0000'],
    motif: 'FOREST_CANOPY',
  },
  MAS: {
    shape: 'CHEVRON_CREST',
    symbol: 'TIGER',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#0f172a',
    awayColor: '#1d4ed8',
    flagColors: ['#cc0001', '#ffcc00', '#010066'],
    motif: 'ROYAL_DRAGON',
  },
  SGP: {
    shape: 'ROUNDEL',
    symbol: 'LION',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#ef4444',
    secondaryColor: '#ffffff',
    awayColor: '#1d4ed8',
    flagColors: ['#ef3340', '#ffffff', '#ef3340'],
    motif: 'MARITIME_WAVES',
  },
  UAE: {
    shape: 'CROWNED',
    symbol: 'FALCON_SUN',
    kitStyle: 'SOLID',
    awayKitStyle: 'SASH',
    primaryColor: '#ef4444',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    flagColors: ['#00732f', '#ffffff', '#ff0000'],
    motif: 'SOLAR_SUNBURST',
  },
  QAT: {
    shape: 'OVAL_SCUDETTO',
    symbol: 'CRESCENT',
    kitStyle: 'CHEVRON',
    awayKitStyle: 'SOLID',
    primaryColor: '#881337',
    secondaryColor: '#fbbf24',
    awayColor: '#ffffff',
    flagColors: ['#8a1538', '#ffffff', '#8a1538'],
    motif: 'SOLAR_SUNBURST',
  },
  ALG: {
    shape: 'HEATER',
    symbol: 'WOLF',
    kitStyle: 'HALVED',
    awayKitStyle: 'SOLID',
    primaryColor: '#16a34a',
    secondaryColor: '#ffffff',
    awayColor: '#064e3b',
    flagColors: ['#006233', '#ffffff', '#d21034'],
    motif: 'SOLAR_SUNBURST',
  },
  CIV: {
    shape: 'FORTRESS',
    symbol: 'BULL',
    kitStyle: 'SOLID',
    awayKitStyle: 'HOOPS',
    primaryColor: '#f97316',
    secondaryColor: '#16a34a',
    awayColor: '#ffffff',
    flagColors: ['#f77f00', '#ffffff', '#009e60'],
    motif: 'FOREST_CANOPY',
  },
  ECU: {
    shape: 'LOZENGE',
    symbol: 'MOUNTAIN',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#facc15',
    secondaryColor: '#1d4ed8',
    awayColor: '#dc2626',
    flagColors: ['#ffdd00', '#034ea2', '#ed1c24'],
    motif: 'ALPINE_PEAKS',
  },
  CRC: {
    shape: 'LAUREL',
    symbol: 'OAK',
    kitStyle: 'SASH',
    awayKitStyle: 'SOLID',
    primaryColor: '#dc2626',
    secondaryColor: '#1d4ed8',
    awayColor: '#ffffff',
    flagColors: ['#002b7f', '#ffffff', '#ce1126'],
    motif: 'FOREST_CANOPY',
  },
  IRL: {
    shape: 'HERALDIC_SCROLL',
    symbol: 'OAK',
    kitStyle: 'HOOPS',
    awayKitStyle: 'SOLID',
    primaryColor: '#16a34a',
    secondaryColor: '#ffffff',
    awayColor: '#f97316',
    flagColors: ['#169b62', '#ffffff', '#ff883e'],
    motif: 'CELTIC_KNOT',
  },
  NZL: {
    shape: 'CHEVRON_CREST',
    symbol: 'COMPASS',
    kitStyle: 'SOLID',
    awayKitStyle: 'HALVED',
    primaryColor: '#0f172a',
    secondaryColor: '#ffffff',
    awayColor: '#ffffff',
    flagColors: ['#0f172a', '#ffffff', '#cc142b'],
    motif: 'MARITIME_WAVES',
  },
  FIN: {
    shape: 'HEXAGON',
    symbol: 'EAGLE',
    kitStyle: 'STRIPES',
    awayKitStyle: 'SOLID',
    primaryColor: '#1d4ed8',
    secondaryColor: '#ffffff',
    awayColor: '#0f172a',
    flagColors: ['#ffffff', '#003580', '#ffffff'],
    motif: 'STARLIGHT_COSMOS',
  },
};

/**
 * Semantic Keyword & Cultural Symbol Resolver for ANY Club or World Nation.
 * Parses the club name, national cultural symbol, landmark, and country code so
 * every single logo figure, shield shape, flag ribbon, and kit color is 100% authentic!
 */
export function resolveSemanticClubIdentity(
  countryCode: string,
  clubName: string,
  culturalSymbol: string,
  landmark: string,
  primaryColor: string,
  secondaryColor: string,
  awayColor: string,
  fallbackIndex = 0,
): AuthenticClubVisualSpec {
  const code = (countryCode || 'VIE').toUpperCase();
  const explicit = COUNTRY_AUTHENTIC_VISUAL_MAP[code];
  const text = `${clubName} ${culturalSymbol} ${landmark}`.toLowerCase();

  let symbol: LogoSymbol = explicit?.symbol || 'EAGLE';
  if (!explicit?.symbol) {
    if (text.includes('dragon') || text.includes('rồng') || text.includes('druk') || text.includes('zmajevi')) {
      symbol = 'DRAGON';
    } else if (text.includes('samurai') || text.includes('kabuto') || text.includes('bushido')) {
      symbol = 'KABUTO';
    } else if (
      text.includes('tiger') ||
      text.includes('tigris') ||
      text.includes('harimau') ||
      text.includes('cheetah') ||
      text.includes('leopard') ||
      text.includes('panther') ||
      text.includes('jaguar') ||
      text.includes('lynx')
    ) {
      symbol = 'TIGER';
    } else if (
      text.includes('lion') ||
      text.includes('leone') ||
      text.includes('chinthe') ||
      text.includes('merlion')
    ) {
      symbol = 'LION';
    } else if (
      text.includes('pharaoh') ||
      text.includes('horus') ||
      text.includes('falcon') ||
      text.includes('hawk') ||
      text.includes('sparrowhawk') ||
      text.includes('jediane')
    ) {
      symbol = 'FALCON_SUN';
    } else if (
      text.includes('garuda') ||
      text.includes('phoenix') ||
      text.includes('simurgh') ||
      text.includes('quetzal') ||
      text.includes('paradise') ||
      text.includes('crane') ||
      text.includes('parrot') ||
      text.includes('ibis') ||
      text.includes('peacock') ||
      text.includes('flamingo') ||
      text.includes('swallow') ||
      text.includes('magpie')
    ) {
      symbol = 'PHOENIX';
    } else if (
      text.includes('viking') ||
      text.includes('longship') ||
      text.includes('outrigger') ||
      text.includes('canoe') ||
      text.includes('pirogue') ||
      text.includes('dhow') ||
      text.includes('voyager') ||
      text.includes('fjord')
    ) {
      symbol = 'LONGSHIP';
    } else if (
      text.includes('wolf') ||
      text.includes('wolves') ||
      text.includes('fox') ||
      text.includes('fennec') ||
      text.includes('djurto') ||
      text.includes('bear')
    ) {
      symbol = 'WOLF';
    } else if (
      text.includes('bull') ||
      text.includes('elephant') ||
      text.includes('chang') ||
      text.includes('bison') ||
      text.includes('aurochs') ||
      text.includes('kouprey') ||
      text.includes('oryx') ||
      text.includes('ibex') ||
      text.includes('antelope') ||
      text.includes('zebu') ||
      text.includes('gazelle')
    ) {
      symbol = 'BULL';
    } else if (
      text.includes('stallion') ||
      text.includes('pegasus') ||
      text.includes('horse') ||
      text.includes('akhal-teke') ||
      text.includes('chollima') ||
      text.includes('karabakh') ||
      text.includes('zebra')
    ) {
      symbol = 'PEGASUS';
    } else if (
      text.includes('trident') ||
      text.includes('tryzub') ||
      text.includes('devil') ||
      text.includes('shark') ||
      text.includes('dolphin') ||
      text.includes('marlin') ||
      text.includes('barracuda') ||
      text.includes('bonito') ||
      text.includes('snapper') ||
      text.includes('coelacanth') ||
      text.includes('mariner')
    ) {
      symbol = 'TRIDENT';
    } else if (
      text.includes('compass') ||
      text.includes('navig') ||
      text.includes('southern cross') ||
      text.includes('atoll')
    ) {
      symbol = 'COMPASS';
    } else if (
      text.includes('crescent') ||
      text.includes('galata') ||
      text.includes('mourabitoune')
    ) {
      symbol = 'CRESCENT';
    } else if (
      text.includes('cobra') ||
      text.includes('mamba') ||
      text.includes('scorpion') ||
      text.includes('crocodile') ||
      text.includes('lafaek')
    ) {
      symbol = 'COBRA';
    } else if (
      text.includes('thunder') ||
      text.includes('lightning') ||
      text.includes('nzalang') ||
      text.includes('huracán') ||
      text.includes('hornet') ||
      text.includes('wasp')
    ) {
      symbol = 'THUNDERBOLT';
    } else if (
      text.includes('crown') ||
      text.includes('royal') ||
      text.includes('kronor') ||
      text.includes('king')
    ) {
      symbol = 'CROWN';
    } else if (
      text.includes('castle') ||
      text.includes('citadel') ||
      text.includes('tower') ||
      text.includes('fortress') ||
      text.includes('bastion')
    ) {
      symbol = 'CASTLE';
    } else if (
      text.includes('knight') ||
      text.includes('crusader') ||
      text.includes('vytis') ||
      text.includes('shield') ||
      text.includes('sihlangu')
    ) {
      symbol = 'KNIGHT';
    } else if (
      text.includes('anvil') ||
      text.includes('iron') ||
      text.includes('copper') ||
      text.includes('causeway')
    ) {
      symbol = 'ANVIL';
    } else if (
      text.includes('oak') ||
      text.includes('cedar') ||
      text.includes('maple') ||
      text.includes('shamrock') ||
      text.includes('fern') ||
      text.includes('palm') ||
      text.includes('baobab') ||
      text.includes('lotus') ||
      text.includes('olive')
    ) {
      symbol = 'OAK';
    } else if (
      text.includes('mountain') ||
      text.includes('alpine') ||
      text.includes('andes') ||
      text.includes('everest') ||
      text.includes('himalaya') ||
      text.includes('kilimanjaro') ||
      text.includes('volcano') ||
      text.includes('piton') ||
      text.includes('peak')
    ) {
      symbol = 'MOUNTAIN';
    } else if (
      text.includes('sun') ||
      text.includes('sol') ||
      text.includes('star') ||
      text.includes('aurora')
    ) {
      symbol = 'SUNBURST';
    } else if (text.includes('eagle') || text.includes('condor') || text.includes('vulture')) {
      symbol = 'EAGLE';
    }
  }

  const shapeBySymbol: Record<LogoSymbol, LogoShape> = {
    DRAGON: 'CROWNED',
    LION: 'HERALDIC_SCROLL',
    EAGLE: 'CROWNED',
    COBRA: 'OVAL_SCUDETTO',
    BULL: 'FORTRESS',
    PHOENIX: 'CROWNED',
    LONGSHIP: 'FORTRESS',
    KNIGHT: 'HEATER',
    SUNBURST: 'LOZENGE',
    THUNDERBOLT: 'CHEVRON_CREST',
    CASTLE: 'FORTRESS',
    TRIDENT: 'HEATER',
    WOLF: 'OVAL_SCUDETTO',
    PEGASUS: 'LAUREL',
    KABUTO: 'HEXAGON',
    CRESCENT: 'ROUNDEL',
    TIGER: 'CHEVRON_CREST',
    MOUNTAIN: 'SCALLOPED',
    ANVIL: 'HEXAGON',
    OAK: 'LAUREL',
    CROWN: 'CROWNED',
    COMPASS: 'STARBURST',
    CYBER_VISOR: 'HEXAGON',
    FALCON_SUN: 'LAUREL',
  };

  const motifBySymbol: Record<LogoSymbol, ClubThemeMotif> = {
    DRAGON: 'ROYAL_DRAGON',
    LION: 'FORTRESS_BASTION',
    EAGLE: 'VALKYRIE_WINGS',
    COBRA: 'VOLCANIC_EMBER',
    BULL: 'QUARRY_MONOLITH',
    PHOENIX: 'VOLCANIC_EMBER',
    LONGSHIP: 'MARITIME_WAVES',
    KNIGHT: 'FORTRESS_BASTION',
    SUNBURST: 'SOLAR_SUNBURST',
    THUNDERBOLT: 'CYBER_NEON_GRID',
    CASTLE: 'GOTHIC_ARCHES',
    TRIDENT: 'MARITIME_WAVES',
    WOLF: 'ALPINE_PEAKS',
    PEGASUS: 'GOTHIC_ARCHES',
    KABUTO: 'CYBER_NEON_GRID',
    CRESCENT: 'STARLIGHT_COSMOS',
    TIGER: 'ROYAL_DRAGON',
    MOUNTAIN: 'ALPINE_PEAKS',
    ANVIL: 'INDUSTRIAL_GIRDERS',
    OAK: 'FOREST_CANOPY',
    CROWN: 'GOTHIC_ARCHES',
    COMPASS: 'MARITIME_WAVES',
    CYBER_VISOR: 'CYBER_NEON_GRID',
    FALCON_SUN: 'SOLAR_SUNBURST',
  };

  const shape = explicit?.shape || shapeBySymbol[symbol] || 'HEATER';
  const motif = explicit?.motif || motifBySymbol[symbol] || 'FORTRESS_BASTION';
  const flagKitPair = getFlagAuthenticKitColorsAndPattern(code);
  const pCol = flagKitPair.home.primary || explicit?.primaryColor || primaryColor || '#dc2626';
  const sCol = flagKitPair.home.secondary || explicit?.secondaryColor || secondaryColor || '#fbbf24';
  const aCol = flagKitPair.away.primary || explicit?.awayColor || awayColor || '#ffffff';
  const kStyle = flagKitPair.home.legacyStyle || explicit?.kitStyle || safePick(ALL_KIT_STYLES, fallbackIndex, 'STRIPES');
  const akStyle = flagKitPair.away.legacyStyle || explicit?.awayKitStyle || safePick(ALL_KIT_STYLES, fallbackIndex + 2, 'SASH');
  const flagColors: [string, string, string] = explicit?.flagColors || [
    flagKitPair.home.primary,
    flagKitPair.home.secondary,
    flagKitPair.home.accent,
  ];

  return {
    shape,
    symbol,
    kitStyle: kStyle,
    awayKitStyle: akStyle,
    primaryColor: pCol,
    secondaryColor: sCol,
    awayColor: aCol,
    flagColors,
    motif,
  };
}

const ALL_KIT_STYLES: readonly KitStyle[] = [
  'SOLID',
  'STRIPES',
  'HOOPS',
  'SASH',
  'HALVED',
  'CHEVRON',
  'QUARTERS',
];

const COACH_ARCHETYPES: readonly {
  archetype: CoachArchetype;
  title: string;
  outfit: string;
}[] = COACH_FASHION_STYLES.map((st) => ({
  archetype: st.id,
  title: st.name,
  outfit: st.jacketColor,
}));

const SKIN_TONES: readonly string[] = [
  '#fde68a',
  '#fcd34d',
  '#f59e0b',
  '#d97706',
  '#b45309',
  '#fdba74',
];

export const GLOBAL_NATION_TEAM_OVERRIDES: Record<
  string,
  {
    name: string;
    code: string;
    city: string;
    countryCode: string;
    countryName: string;
    countryFlag: string;
    stadiumName: string;
  }
> = {
  // Tier 1: Global Superpower Flagship Clubs (16 Distinct Countries)
  c01: { name: 'London Three-Lions FC', code: 'ENG', city: 'London', countryCode: 'ENG', countryName: 'England', countryFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', stadiumName: 'Royal Wembley Arch Arena' },
  c02: { name: 'Royal Thăng Long', code: 'VIE', city: 'Hà Nội', countryCode: 'VIE', countryName: 'Vietnam', countryFlag: '🇻🇳', stadiumName: 'Thăng Long Imperial Arena' },
  c03: { name: 'Titan Boruss', code: 'GER', city: 'Dortmund', countryCode: 'GER', countryName: 'Germany', countryFlag: '🇩🇪', stadiumName: 'Signal Weststadion' },
  c04: { name: 'Brussels Red Devils', code: 'BEL', city: 'Brussels', countryCode: 'BEL', countryName: 'Belgium', countryFlag: '🇧🇪', stadiumName: 'King Baudouin Atomium Park' },
  c05: { name: 'Sol Madrid CF', code: 'ESP', city: 'Madrid', countryCode: 'ESP', countryName: 'Spain', countryFlag: '🇪🇸', stadiumName: 'Estadio Sol Real' },
  c06: { name: 'Paris Lumière', code: 'FRA', city: 'Paris', countryCode: 'FRA', countryName: 'France', countryFlag: '🇫🇷', stadiumName: 'Parc de la Lumière' },
  c07: { name: 'Milano Azzurri', code: 'ITA', city: 'Milan', countryCode: 'ITA', countryName: 'Italy', countryFlag: '🇮🇹', stadiumName: 'San Siro Duomo Arena' },
  c08: { name: 'Montevideo Celeste', code: 'URU', city: 'Montevideo', countryCode: 'URU', countryName: 'Uruguay', countryFlag: '🇺🇾', stadiumName: 'Estadio Centenario Charrúa' },
  c09: { name: 'Rio Samba Stars', code: 'BRA', city: 'Rio de Janeiro', countryCode: 'BRA', countryName: 'Brazil', countryFlag: '🇧🇷', stadiumName: 'Estádio Guanabara Maracanã' },
  c10: { name: 'Buenos Aires Albiceleste', code: 'ARG', city: 'Buenos Aires', countryCode: 'ARG', countryName: 'Argentina', countryFlag: '🇦🇷', stadiumName: 'Monumental del Plata' },
  c11: { name: 'Tokyo Samurai Blue', code: 'JPN', city: 'Tokyo', countryCode: 'JPN', countryName: 'Japan', countryFlag: '🇯🇵', stadiumName: 'Shibuya National Dome' },
  c12: { name: 'Seoul Taegeuk FC', code: 'KOR', city: 'Seoul', countryCode: 'KOR', countryName: 'South Korea', countryFlag: '🇰🇷', stadiumName: 'Han River World Arena' },
  c13: { name: 'Lisbon Navigadores', code: 'POR', city: 'Lisbon', countryCode: 'POR', countryName: 'Portugal', countryFlag: '🇵🇹', stadiumName: 'Estádio da Luz Atlântico' },
  c14: { name: 'Amsterdam Oranje Total', code: 'NED', city: 'Amsterdam', countryCode: 'NED', countryName: 'Netherlands', countryFlag: '🇳🇱', stadiumName: 'Johan Total Arena' },
  c15: { name: 'Bogotá Cafeteros', code: 'COL', city: 'Bogotá', countryCode: 'COL', countryName: 'Colombia', countryFlag: '🇨🇴', stadiumName: 'El Campín Andino' },
  c16: { name: 'Zagreb Vatreni', code: 'CRO', city: 'Zagreb', countryCode: 'CRO', countryName: 'Croatia', countryFlag: '🇭🇷', stadiumName: 'Maksimir Chessboard Park' },

  // Tier 2: Continental Champions & National Giants (16 Distinct Countries)
  c17: { name: 'Kyiv Dnipro Tryzub', code: 'UKR', city: 'Kyiv', countryCode: 'UKR', countryName: 'Ukraine', countryFlag: '🇺🇦', stadiumName: 'Dnipro Golden Hills Arena' },
  c18: { name: 'Tehran Alborz Cheetahs', code: 'IRN', city: 'Tehran', countryCode: 'IRN', countryName: 'Iran', countryFlag: '🇮🇷', stadiumName: 'Azadi Mountain Bowl' },
  c19: { name: 'Yaoundé Indomitable Lions', code: 'CMR', city: 'Yaoundé', countryCode: 'CMR', countryName: 'Cameroon', countryFlag: '🇨🇲', stadiumName: 'Olembe Mount Cameroon Bowl' },
  c20: { name: 'Carthage Hannibal Eagles', code: 'TUN', city: 'Tunis', countryCode: 'TUN', countryName: 'Tunisia', countryFlag: '🇹🇳', stadiumName: 'Radès Mediterranean Bowl' },
  c21: { name: 'Metro Stars NY', code: 'USA', city: 'New York', countryCode: 'USA', countryName: 'United States', countryFlag: '🇺🇸', stadiumName: 'Hudson Liberty Coliseum' },
  c22: { name: 'Azteca Ciudad FC', code: 'MEX', city: 'Mexico City', countryCode: 'MEX', countryName: 'Mexico', countryFlag: '🇲🇽', stadiumName: 'Coloso de Santa Úrsula' },
  c23: { name: 'Riyadh Oasis Falcons', code: 'KSA', city: 'Riyadh', countryCode: 'KSA', countryName: 'Saudi Arabia', countryFlag: '🇸🇦', stadiumName: 'Kingdom Desert Arena' },
  c24: { name: 'Istanbul Crescent Galata', code: 'TUR', city: 'Istanbul', countryCode: 'TUR', countryName: 'Turkey', countryFlag: '🇹🇷', stadiumName: 'Bosphorus Inferno Park' },
  c25: { name: 'Cairo Nile Pharaohs', code: 'EGY', city: 'Cairo', countryCode: 'EGY', countryName: 'Egypt', countryFlag: '🇪🇬', stadiumName: 'Nile Pyramid International' },
  c26: { name: 'Casablanca Atlas Lions', code: 'MAR', city: 'Casablanca', countryCode: 'MAR', countryName: 'Morocco', countryFlag: '🇲🇦', stadiumName: 'Stade Mohammed Atlas' },
  c27: { name: 'Lagos Super Eagles FC', code: 'NGA', city: 'Lagos', countryCode: 'NGA', countryName: 'Nigeria', countryFlag: '🇳🇬', stadiumName: 'Victoria Island Bowl' },
  c28: { name: 'Belgrade Danube Eagles', code: 'SRB', city: 'Belgrade', countryCode: 'SRB', countryName: 'Serbia', countryFlag: '🇷🇸', stadiumName: 'Kalemegdan Fortress Bowl' },
  c29: { name: 'Budapest Magical Magyars', code: 'HUN', city: 'Budapest', countryCode: 'HUN', countryName: 'Hungary', countryFlag: '🇭🇺', stadiumName: 'Puskás Danube Chain Arena' },
  c30: { name: 'Carpathian Tricolorii', code: 'ROU', city: 'Bucharest', countryCode: 'ROU', countryName: 'Romania', countryFlag: '🇷🇴', stadiumName: 'Carpathian Arch National' },
  c31: { name: 'Athens Pantheon', code: 'GRE', city: 'Athens', countryCode: 'GRE', countryName: 'Greece', countryFlag: '🇬🇷', stadiumName: 'Acropolis Olympic Ground' },
  c32: { name: 'Warsaw Husaria', code: 'POL', city: 'Warsaw', countryCode: 'POL', countryName: 'Poland', countryFlag: '🇵🇱', stadiumName: 'Vistula Winged Arena' },

  // Tier 3: Emerging Global Nations & Regional Powerhouses (16)
  c33: { name: 'Jakarta Garuda United', code: 'JKT', city: 'Jakarta', countryCode: 'IDN', countryName: 'Indonesia', countryFlag: '🇮🇩', stadiumName: 'Gelora Bung Karno Dome' },
  c34: { name: 'Bangkok Siam Elephants', code: 'BKK', city: 'Bangkok', countryCode: 'THA', countryName: 'Thailand', countryFlag: '🇹🇭', stadiumName: 'Rajamangala Chao Phraya' },
  c35: { name: 'Mumbai Deccan Tigers', code: 'MUM', city: 'Mumbai', countryCode: 'IND', countryName: 'India', countryFlag: '🇮🇳', stadiumName: 'Arabian Sea Arena' },
  c36: { name: 'Shanghai Jade Dragons', code: 'SHA', city: 'Shanghai', countryCode: 'CHN', countryName: 'China', countryFlag: '🇨🇳', stadiumName: 'Pudong Skyline Stadium' },
  c37: { name: 'Sydney Southern Cross', code: 'SYD', city: 'Sydney', countryCode: 'AUS', countryName: 'Australia', countryFlag: '🇦🇺', stadiumName: 'Harbour Sails Stadium' },
  c38: { name: 'Manila Sampaguita FC', code: 'MNL', city: 'Manila', countryCode: 'PHI', countryName: 'Philippines', countryFlag: '🇵🇭', stadiumName: 'Rizal Bay Memorial' },
  c39: { name: 'Stockholm Tre Kronor', code: 'STO', city: 'Stockholm', countryCode: 'SWE', countryName: 'Sweden', countryFlag: '🇸🇪', stadiumName: 'Nordic Friends Bowl' },
  c40: { name: 'Tashkent Silk Road Wolves', code: 'UZB', city: 'Tashkent', countryCode: 'UZB', countryName: 'Uzbekistan', countryFlag: '🇺🇿', stadiumName: 'Pakhtakor Registan Arena' },
  c41: { name: 'Zurich Alpine FC', code: 'ZUR', city: 'Zurich', countryCode: 'SUI', countryName: 'Switzerland', countryFlag: '🇨🇭', stadiumName: 'Letzigrund Matterhorn' },
  c42: { name: 'Oslo Fjord Vikings', code: 'OSL', city: 'Oslo', countryCode: 'NOR', countryName: 'Norway', countryFlag: '🇳🇴', stadiumName: 'Ullevaal Fjord Arena' },
  c43: { name: 'Copenhagen Nord', code: 'CPH', city: 'Copenhagen', countryCode: 'DEN', countryName: 'Denmark', countryFlag: '🇩🇰', stadiumName: 'Parken Sound Ground' },
  c44: { name: 'Glasgow Highlanders', code: 'GLA', city: 'Glasgow', countryCode: 'SCO', countryName: 'Scotland', countryFlag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', stadiumName: 'Clyde Tartan Park' },
  c45: { name: 'Vienna Danube', code: 'AUT', city: 'Vienna', countryCode: 'AUT', countryName: 'Austria', countryFlag: '🇦🇹', stadiumName: 'Prater Imperial Stadium' },
  c46: { name: 'Prague Bohemia', code: 'PRG', city: 'Prague', countryCode: 'CZE', countryName: 'Czechia', countryFlag: '🇨🇿', stadiumName: 'Vltava Charles Bridge Park' },
  c47: { name: 'Dakar Teranga Lions', code: 'DAK', city: 'Dakar', countryCode: 'SEN', countryName: 'Senegal', countryFlag: '🇸🇳', stadiumName: 'Stade Abdoulaye Teranga' },
  c48: { name: 'Accra Black Stars', code: 'ACC', city: 'Accra', countryCode: 'GHA', countryName: 'Ghana', countryFlag: '🇬🇭', stadiumName: 'Independence Gold Coast' },

  // Tier 4: Global Rising Nations & World Challengers (16)
  c49: { name: 'Nairobi Harambee Stars', code: 'NBO', city: 'Nairobi', countryCode: 'KEN', countryName: 'Kenya', countryFlag: '🇰🇪', stadiumName: 'Kasarani Safari Arena' },
  c50: { name: 'Johannesburg Bafana Gold', code: 'JNB', city: 'Johannesburg', countryCode: 'RSA', countryName: 'South Africa', countryFlag: '🇿🇦', stadiumName: 'Calabash Soweto Bowl' },
  c51: { name: 'Santiago Andes Roja', code: 'SCL', city: 'Santiago', countryCode: 'CHI', countryName: 'Chile', countryFlag: '🇨🇱', stadiumName: 'Nacional Cordillera' },
  c52: { name: 'Lima Inca Sun', code: 'LIM', city: 'Lima', countryCode: 'PER', countryName: 'Peru', countryFlag: '🇵🇪', stadiumName: 'Estadio Sol del Pacífico' },
  c53: { name: 'Toronto Maple North', code: 'TOR', city: 'Toronto', countryCode: 'CAN', countryName: 'Canada', countryFlag: '🇨🇦', stadiumName: 'Lakeshore Maple Field' },
  c54: { name: 'Kuala Lumpur Tigris', code: 'KUL', city: 'Kuala Lumpur', countryCode: 'MAS', countryName: 'Malaysia', countryFlag: '🇲🇾', stadiumName: 'Bukit Jalil Twin Towers' },
  c55: { name: 'Lion City Mariners', code: 'SIN', city: 'Singapore', countryCode: 'SGP', countryName: 'Singapore', countryFlag: '🇸🇬', stadiumName: 'Marina Bay Floating Pitch' },
  c56: { name: 'Dubai Gulf Pearl', code: 'DXB', city: 'Dubai', countryCode: 'UAE', countryName: 'United Arab Emirates', countryFlag: '🇦🇪', stadiumName: 'Burj Oasis Dome' },
  c57: { name: 'Doha Maroon Stars', code: 'DOH', city: 'Doha', countryCode: 'QAT', countryName: 'Qatar', countryFlag: '🇶🇦', stadiumName: 'Lusail Pearl Iconic' },
  c58: { name: 'Algiers Desert Foxes', code: 'ALG', city: 'Algiers', countryCode: 'ALG', countryName: 'Algeria', countryFlag: '🇩🇿', stadiumName: 'Stade Casbah Méditerranée' },
  c59: { name: 'Abidjan Elephants', code: 'ABJ', city: 'Abidjan', countryCode: 'CIV', countryName: 'Ivory Coast', countryFlag: '🇨🇮', stadiumName: 'Ebimpé Lagoon Stadium' },
  c60: { name: 'Quito Equator Altitude', code: 'UIO', city: 'Quito', countryCode: 'ECU', countryName: 'Ecuador', countryFlag: '🇪🇨', stadiumName: 'Atahualpa Volcano Park' },
  c61: { name: 'San José Pura Vida', code: 'SJO', city: 'San José', countryCode: 'CRC', countryName: 'Costa Rica', countryFlag: '🇨🇷', stadiumName: 'La Sabana Tropical Arena' },
  c62: { name: 'Dublin Shamrock Rovers', code: 'DUB', city: 'Dublin', countryCode: 'IRL', countryName: 'Ireland', countryFlag: '🇮🇪', stadiumName: 'Aviva Liffey Ground' },
  c63: { name: 'Auckland Kiwi Ferns', code: 'AKL', city: 'Auckland', countryCode: 'NZL', countryName: 'New Zealand', countryFlag: '🇳🇿', stadiumName: 'Eden Harbour Park' },
  c64: { name: 'Helsinki Aurora Borealis', code: 'HEL', city: 'Helsinki', countryCode: 'FIN', countryName: 'Finland', countryFlag: '🇫🇮', stadiumName: 'Olympic Suomi Bowl' },
};

/**
 * Enriches all 64 clubs with authentic Country-Aligned Club Logos, Flag Ribbons,
 * Home & Away Kits, Stickman Head Coaches, 2026 Tactical Philosophies, and Club Theme Boards.
 */
export const ALL_CLUBS: ClubData[] = RAW_CLUBS.map((raw, idx) => {
  const h = seededHash(`${raw.id}_${raw.code}_${idx}`);

  const nationOverride = GLOBAL_NATION_TEAM_OVERRIDES[raw.id];
  const finalName = nationOverride ? nationOverride.name : raw.name;
  const finalCode = nationOverride ? nationOverride.code : raw.code;
  const finalCity = nationOverride ? nationOverride.city : raw.city;
  const finalCountryCode = nationOverride ? nationOverride.countryCode : 'GLB';
  const finalCountryName = nationOverride ? nationOverride.countryName : 'Global';
  const finalCountryFlag = nationOverride ? nationOverride.countryFlag : '🌍';
  const finalStadium = nationOverride ? nationOverride.stadiumName : raw.stadiumName;

  // Country-Authentic Lore, Heritage, Native Poet Laureate & Bespoke 4-Line Poem Engine!
  const countryProfile = getCountryLoreProfile(
    finalCountryCode,
    finalCity,
    finalName,
    finalStadium,
  );

  // Semantic & National Identity Alignment for Crest, Kit Colors & Patterns
  const visualSpec = resolveSemanticClubIdentity(
    finalCountryCode,
    finalName,
    countryProfile.culturalSymbol,
    countryProfile.landmark,
    countryProfile.primaryColor || raw.primaryColor,
    countryProfile.secondaryColor || raw.secondaryColor,
    countryProfile.awayColor || raw.awayColor,
    idx,
  );

  const primaryColor = visualSpec.primaryColor;
  const secondaryColor = visualSpec.secondaryColor;
  const awayColor = visualSpec.awayColor;
  const kitStyle = visualSpec.kitStyle;
  const awayKitStyle = visualSpec.awayKitStyle;

  const awaySecondaryColor =
    awayColor.toLowerCase() === '#ffffff' ||
      awayColor.toLowerCase() === '#f8fafc' ||
      awayColor.toLowerCase() === '#e2e8f0' ||
      awayColor.toLowerCase() === '#fef08a' ||
      awayColor.toLowerCase() === '#facc15' ||
      awayColor.toLowerCase() === '#fde047'
      ? primaryColor
      : '#ffffff';

  const logoShape = visualSpec.shape;
  const logoPattern = kitStyle;
  const logoSymbol = visualSpec.symbol;
  const logoFigureLabel =
    countryProfile.culturalSymbol.split('&')[0].trim() ||
    LOGO_FIGURE_LABELS[logoSymbol] ||
    'Royal Emblem';
  const logoAccentColor =
    secondaryColor.toLowerCase() === '#0f172a' ||
      secondaryColor.toLowerCase() === '#1e293b'
      ? '#fbbf24'
      : secondaryColor;

  const coachFirst = safePick(COACH_FIRST_NAMES, h >>> 3, 'Carlo');
  const coachLast = safePick(
    COACH_LAST_NAMES,
    (h >>> 9) + idx,
    'Valverde',
  );
  const archSpec = safePick(
    COACH_ARCHETYPES,
    idx,
    COACH_ARCHETYPES[0],
  );
  const skinColor = safePick(SKIN_TONES, h >>> 13, '#fcd34d');

  const preferredPhilosophy = safePick(
    TACTICAL_PHILOSOPHIES,
    idx,
    TACTICAL_PHILOSOPHIES[0],
  ).id;

  const preferredFormation = safePick(
    FORMATION_LIST,
    idx,
    '4-3-3',
  );

  const themeBoard: ClubThemeBoardSpec = {
    motif: visualSpec.motif,
    boardTitle: `${finalCountryCode} • ${countryProfile.landmark.split('&')[0].trim().toUpperCase()}`,
    motto: `${countryProfile.culturalSymbol.split('&')[0].trim()} of ${finalCountryName}`,
    architecturalBadge: `${finalCountryName} • ${countryProfile.culturalSymbol}`,
    gradientAngle: 115 + ((idx * 19) % 55),
    glowColor: primaryColor,
    trimColor: logoAccentColor,
    serialCode: `${finalCountryCode}-${String(idx + 1).padStart(2, '0')}-${finalCode}`,
  };

  const foundedYear = 1882 + ((idx * 7 + (h % 23)) % 64);
  const ambienceProfile = countryProfile.ambienceProfile;
  const ambienceSpec =
    STADIUM_AMBIENCE_CATALOG.find((a) => a.id === ambienceProfile) ||
    STADIUM_AMBIENCE_CATALOG[0];

  const assignedCelNum =
    countryProfile.defaultCelebrationNum ||
    ((idx * 3 + 1) % 100) + 1;
  const defaultCelebration: GoalCelebrationId =
    celebrationNumberToId(assignedCelNum);

  const lore: ClubLoreSpec = {
    foundedYear,
    heritageSymbolism: countryProfile.heritageSymbolism,
    landmarkName: countryProfile.landmark,
    culturalSymbol: countryProfile.culturalSymbol,
    backgroundStory: countryProfile.backgroundStory,
    derbyRivalName: countryProfile.derbyName,
    supportersGroupName: countryProfile.supportersNickname,
    poetLaureateName: countryProfile.poetName,
    poemTitle: countryProfile.poemTitle,
    poemLines: countryProfile.poemLines,
    ambienceProfile,
    ambienceLabel: ambienceSpec.name,
    defaultCelebration,
  };

  const resolvedTourneyId = resolveCountryDefaultTournament(
    finalCountryCode,
    countryProfile.confederation,
  );
  const resolvedTourneySpec = getTournamentSpec(resolvedTourneyId);
  const calib = getWorldNationCalibration(finalCountryCode, idx + 1);
  const calibratedTier: 1 | 2 | 3 | 4 =
    calib.rank <= 20
      ? 1
      : calib.rank <= 55
        ? 2
        : calib.rank <= 115
          ? 3
          : 4;

  return {
    ...raw,
    name: finalName,
    code: finalCode,
    city: finalCity,
    countryCode: finalCountryCode,
    countryName: finalCountryName,
    countryFlag: finalCountryFlag,
    isNationalTeam: true,
    stadiumName: finalStadium,
    tier: calibratedTier,
    worldRank: calib.rank,
    worldTierId: calib.tierId,
    worldTierLabel: calib.tierLabel,
    baseOvr: calib.baseOvr,
    att: calib.att,
    mid: calib.mid,
    def: calib.def,
    prestige: Math.max(48, Math.min(98, calib.baseOvr + 3)),
    tournamentId: resolvedTourneyId,
    tournamentName: resolvedTourneySpec.name,
    primaryColor,
    secondaryColor,
    kitStyle,
    awayColor,
    awaySecondaryColor,
    awayKitStyle,
    logoShape,
    logoPattern,
    logoSymbol,
    logoFigureLabel,
    logoAccentColor,
    flagColors: visualSpec.flagColors,
    nationalEmblemBadge: countryProfile.culturalSymbol.split('&')[0].trim(),
    themeBoard,
    lore,
    coach: {
      name: countryProfile.coachName || `${coachFirst} ${coachLast}`,
      archetype: archSpec.archetype,
      title: archSpec.title,
      outfitColor: archSpec.outfit,
      accentColor: primaryColor,
      skinColor,
      hasCap:
        archSpec.archetype === 'VEST_CAP_STRATEGIST' ||
        archSpec.archetype === 'TRACKSUIT_TACTICIAN',
      hasGlasses:
        archSpec.archetype === 'PUFFER_PROFESSOR' || (idx % 4 === 0),
    },
    preferredFormation,
    preferredPhilosophy,
  };
});

/**
 * Builds a complete, playable Super-Club for ANY of the 212+ World Nations across all 6 Confederations
 * with explicit semantic alignment between the nation's cultural symbol, club name, flag colors, and crest!
 */
export function buildWorldNationSuperClub(
  countryCode: string,
  targetTier: 1 | 2 | 3 | 4 = 1,
): ClubData {
  const existing = ALL_CLUBS.find(
    (c) => c.countryCode.toUpperCase() === countryCode.toUpperCase(),
  );
  if (existing) {
    return existing;
  }

  const profile = getCountryLoreProfile(countryCode);
  const h = seededHash(`world_nation_${profile.countryCode}`);

  const visualSpec = resolveSemanticClubIdentity(
    profile.countryCode,
    profile.clubName,
    profile.culturalSymbol,
    profile.landmark,
    profile.primaryColor,
    profile.secondaryColor,
    profile.awayColor,
    h,
  );

  const logoShape = visualSpec.shape;
  const logoSymbol = visualSpec.symbol;
  const logoFigureLabel =
    profile.culturalSymbol.split('&')[0].trim() ||
    LOGO_FIGURE_LABELS[logoSymbol] ||
    'National Emblem';
  const kitStyle = visualSpec.kitStyle;
  const awayKitStyle = visualSpec.awayKitStyle;
  const motif = visualSpec.motif;
  const archSpec = safePick(COACH_ARCHETYPES, h >>> 11, COACH_ARCHETYPES[0]);
  const skinColor = safePick(SKIN_TONES, h >>> 13, '#fcd34d');
  const preferredFormation = safePick(FORMATION_LIST, h >>> 5, '4-3-3');
  const preferredPhilosophy = safePick(
    TACTICAL_PHILOSOPHIES,
    h >>> 3,
    TACTICAL_PHILOSOPHIES[0],
  ).id;

  const calib = getWorldNationCalibration(profile.countryCode, 100 + (h % 90));
  const calibratedTier: 1 | 2 | 3 | 4 =
    calib.rank <= 20
      ? 1
      : calib.rank <= 55
        ? 2
        : calib.rank <= 115
          ? 3
          : 4;
  const ambienceSpec =
    STADIUM_AMBIENCE_CATALOG.find((a) => a.id === profile.ambienceProfile) ||
    STADIUM_AMBIENCE_CATALOG[0];

  const resolvedTourneyId = resolveCountryDefaultTournament(
    profile.countryCode,
    profile.confederation,
  );
  const resolvedTourneySpec = getTournamentSpec(resolvedTourneyId);

  return {
    id: `wn_${profile.countryCode.toLowerCase()}`,
    name: profile.clubName,
    code: profile.countryCode,
    city: profile.capitalCity,
    countryCode: profile.countryCode,
    countryName: profile.countryName,
    countryFlag: profile.flag,
    isNationalTeam: true,
    stadiumName: profile.stadiumName,
    stadiumCapacity:
      calib.rank <= 30
        ? 64000 + ((h % 18) * 1000)
        : calib.rank <= 90
          ? 45000 + ((h % 16) * 1000)
          : 24000 + ((h % 18) * 1000),
    pitchTheme: safePick(['EMERALD', 'LUSH', 'ROYAL', 'CLASSIC'] as const, h, 'EMERALD'),
    tier: calibratedTier,
    worldRank: calib.rank,
    worldTierId: calib.tierId,
    worldTierLabel: calib.tierLabel,
    baseOvr: calib.baseOvr,
    tournamentId: resolvedTourneyId,
    tournamentName: resolvedTourneySpec.name,
    primaryColor: visualSpec.primaryColor,
    secondaryColor: visualSpec.secondaryColor,
    kitStyle,
    awayColor: visualSpec.awayColor,
    awaySecondaryColor: visualSpec.primaryColor,
    awayKitStyle,
    logoShape,
    logoPattern: kitStyle,
    logoSymbol,
    logoFigureLabel,
    logoAccentColor:
      visualSpec.secondaryColor.toLowerCase() === '#0f172a'
        ? '#fbbf24'
        : visualSpec.secondaryColor,
    flagColors: visualSpec.flagColors,
    nationalEmblemBadge: profile.culturalSymbol.split('&')[0].trim(),
    themeBoard: {
      motif,
      boardTitle: `${profile.countryCode} • ${profile.landmark.split('&')[0].trim().toUpperCase()}`,
      motto: `${profile.culturalSymbol.split('&')[0].trim()} of ${profile.countryName}`,
      architecturalBadge: `${profile.countryName} • ${profile.culturalSymbol}`,
      gradientAngle: 125,
      glowColor: visualSpec.primaryColor,
      trimColor: '#fbbf24',
      serialCode: `${profile.countryCode}-WN-${profile.countryCode}`,
    },
    lore: {
      foundedYear: 1900 + (h % 65),
      heritageSymbolism: profile.heritageSymbolism,
      landmarkName: profile.landmark,
      culturalSymbol: profile.culturalSymbol,
      backgroundStory: profile.backgroundStory,
      derbyRivalName: profile.derbyName,
      supportersGroupName: profile.supportersNickname,
      poetLaureateName: profile.poetName,
      poemTitle: profile.poemTitle,
      poemLines: profile.poemLines,
      ambienceProfile: profile.ambienceProfile,
      ambienceLabel: ambienceSpec.name,
      defaultCelebration: celebrationNumberToId(profile.defaultCelebrationNum),
    },
    coach: {
      name: profile.coachName,
      archetype: archSpec.archetype,
      title: archSpec.title,
      outfitColor: archSpec.outfit,
      accentColor: visualSpec.primaryColor,
      skinColor,
      hasCap: true,
      hasGlasses: (h % 3) === 0,
    },
    preferredFormation,
    preferredPhilosophy,
    att: calib.att,
    mid: calib.mid,
    def: calib.def,
    prestige: Math.max(48, Math.min(98, calib.baseOvr + 3)),
  };
}

export const ALL_WORLD_NATION_SUPER_CLUBS: ClubData[] =
  ALL_WORLD_NATIONS_RAW.map((n, idx) =>
    buildWorldNationSuperClub(
      n.code,
      idx < 45 ? 1 : idx < 100 ? 2 : idx < 155 ? 3 : 4,
    ),
  );

function buildDomesticClubData(seed: DomesticClubSeedSpec, idx: number): ClubData {
  const baseNationClub = buildWorldNationSuperClub(seed.countryCode, 1);
  const h = seededHash(`${seed.id}_${seed.code}`);
  const archSpec = safePick(COACH_ARCHETYPES, h >>> 5, COACH_ARCHETYPES[0]);
  const coachFirst = safePick(COACH_FIRST_NAMES, h >>> 2, 'Carlo');
  const coachLast = safePick(COACH_LAST_NAMES, (h >>> 7) + idx, 'Valverde');
  const preferredFormation = safePick(FORMATION_LIST, h >>> 4, '4-3-3');
  const preferredPhilosophy = safePick(
    TACTICAL_PHILOSOPHIES,
    h >>> 9,
    TACTICAL_PHILOSOPHIES[0],
  ).id;
  const spec = getTournamentSpec(seed.leagueId);
  const shape = safePick(LOGO_SHAPES, h >>> 6, baseNationClub.logoShape);

  return {
    ...baseNationClub,
    id: seed.id,
    name: seed.name,
    code: seed.code,
    city: seed.city,
    isNationalTeam: false,
    stadiumName: seed.stadiumName,
    stadiumCapacity:
      seed.ovr >= 88
        ? 68000
        : seed.ovr >= 82
          ? 52000
          : seed.ovr >= 75
            ? 36000
            : 18500,
    tier: seed.ovr >= 85 ? 1 : seed.ovr >= 79 ? 2 : seed.ovr >= 72 ? 3 : 4,
    tournamentId: seed.leagueId,
    tournamentName: spec.name,
    primaryColor: seed.primaryColor,
    secondaryColor: seed.secondaryColor,
    kitStyle: seed.kitStyle as KitStyle,
    awayColor: seed.awayColor,
    awaySecondaryColor: seed.primaryColor,
    logoShape: shape,
    logoPattern: seed.kitStyle as KitStyle,
    logoAccentColor:
      seed.secondaryColor.toLowerCase() === '#0f172a'
        ? '#fbbf24'
        : seed.secondaryColor,
    themeBoard: {
      ...baseNationClub.themeBoard,
      boardTitle: `${seed.city.toUpperCase()} • ${seed.stadiumName.toUpperCase()}`,
      motto: `Pride of ${seed.city} • ${spec.shortName}`,
      glowColor: seed.primaryColor,
      serialCode: `CLUB-${String(idx + 1).padStart(3, '0')}-${seed.code}`,
    },
    lore: {
      ...baseNationClub.lore,
      foundedYear: 1878 + (h % 56),
      supportersGroupName: `${seed.city} Curva Ultras`,
      derbyRivalName: `${seed.city} Metropolitan Derby`,
      backgroundStory: `${seed.name} represents ${seed.city} at the ${seed.stadiumName} in the ${spec.name}, blending ${baseNationClub.countryName} heritage with floodlight ambition.`,
    },
    baseOvr: seed.ovr,
    att: Math.min(94, seed.ovr + ((h % 3) - 1)),
    mid: seed.ovr,
    def: Math.max(58, seed.ovr - (h % 2)),
    prestige: Math.min(98, seed.ovr + 3),
    preferredFormation,
    preferredPhilosophy,
    coach: {
      ...baseNationClub.coach,
      name: `${coachFirst} ${coachLast}`,
      archetype: archSpec.archetype,
      title: archSpec.title,
      outfitColor: archSpec.outfit,
      accentColor: seed.primaryColor,
    },
  };
}

export const ALL_DOMESTIC_CLUBS: ClubData[] = DOMESTIC_CLUB_SEEDS.map(
  (s, idx) => buildDomesticClubData(s, idx),
);

/**
 * Complete Unlocked Pool of ALL 398 Playable Teams:
 * 184 Named Domestic & Continental Clubs (`ALL_DOMESTIC_CLUBS`) + 214 World Nations (`ALL_WORLD_NATION_SUPER_CLUBS`)!
 */
export const ALL_SELECTABLE_TEAMS: ClubData[] = (() => {
  const list: ClubData[] = [];
  const seen = new Set<string>();
  for (const c of [
    ...ALL_DOMESTIC_CLUBS,
    ...ALL_WORLD_NATION_SUPER_CLUBS,
    ...ALL_CLUBS,
  ]) {
    if (!seen.has(c.id)) {
      seen.add(c.id);
      list.push(c);
    }
  }
  return list;
})();

export type TeamPickerScopeId =
  | 'ALL_TEAMS'
  | 'ALL_CLUBS_ONLY'
  | 'ALL_NATIONS'
  | 'CLUBS_ENG'
  | 'CLUBS_ESP'
  | 'CLUBS_ITA'
  | 'CLUBS_GER'
  | 'CLUBS_FRA'
  | 'CLUBS_BRA'
  | 'CLUBS_EUR_CONT'
  | 'CLUBS_SAL'
  | 'CLUBS_AEC'
  | 'CLUBS_ASC_WCI'
  | ConfederationId
  | WorldTournamentId;

export interface TeamPickerScopeOption {
  id: TeamPickerScopeId;
  label: string;
  shortLabel: string;
  group: 'OVERVIEW' | 'CLUB_LEAGUES' | 'WORLD_NATIONS' | 'TOURNAMENTS';
}

export const TEAM_PICKER_SCOPE_OPTIONS: TeamPickerScopeOption[] = [
  {
    id: 'ALL_TEAMS',
    label: `🌍 All Playable Teams (${ALL_SELECTABLE_TEAMS.length}: ${ALL_DOMESTIC_CLUBS.length} Clubs + ${ALL_WORLD_NATION_SUPER_CLUBS.length} Nations)`,
    shortLabel: `All Teams (${ALL_SELECTABLE_TEAMS.length})`,
    group: 'OVERVIEW',
  },
  {
    id: 'ALL_CLUBS_ONLY',
    label: `🛡️ All Domestic & Continental Clubs (${ALL_DOMESTIC_CLUBS.length})`,
    shortLabel: `All Clubs (${ALL_DOMESTIC_CLUBS.length})`,
    group: 'OVERVIEW',
  },
  {
    id: 'ALL_NATIONS',
    label: `🏳️ All World National Teams (${ALL_WORLD_NATION_SUPER_CLUBS.length})`,
    shortLabel: `All Nations (${ALL_WORLD_NATION_SUPER_CLUBS.length})`,
    group: 'OVERVIEW',
  },
  { id: 'CLUBS_ENG', label: '🦁 English Top-Flight & Knockout Clubs (32)', shortLabel: 'English Clubs (32)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_ESP', label: '☀️ Spanish Primera División Clubs (20)', shortLabel: 'Spanish Primera (20)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_ITA', label: '🏛️ Italian Calcio First Division Clubs (20)', shortLabel: 'Italian Calcio (20)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_GER', label: '⚡ German First Division Clubs (18)', shortLabel: 'German Division (18)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_FRA', label: '⚜️ French Première Division Clubs (18)', shortLabel: 'French Première (18)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_BRA', label: '🌴 Brazilian National First Division Clubs (20)', shortLabel: 'Brazilian First Div (20)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_EUR_CONT', label: '⭐ European Continental Elite Clubs (12)', shortLabel: 'Euro Elite Clubs (12)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_SAL', label: '🔥 South American Liberators Clubs (17)', shortLabel: 'Liberators Clubs (17)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_AEC', label: '🏮 Asian & ASEAN Elite Clubs (13)', shortLabel: 'Asian Elite Clubs (13)', group: 'CLUB_LEAGUES' },
  { id: 'CLUBS_ASC_WCI', label: '🌍 African & Americas Elite Clubs (14)', shortLabel: 'Africa & Americas (14)', group: 'CLUB_LEAGUES' },
  { id: 'EUR', label: '🇪🇺 Europe Nations (55)', shortLabel: 'Europe Nations (55)', group: 'WORLD_NATIONS' },
  { id: 'CONMEBOL', label: '🌎 South America Nations (10)', shortLabel: 'S. America Nations (10)', group: 'WORLD_NATIONS' },
  { id: 'CAF', label: '🦁 Africa Nations (54)', shortLabel: 'Africa Nations (54)', group: 'WORLD_NATIONS' },
  { id: 'AFC', label: '🐉 Asia & ASEAN Nations (47)', shortLabel: 'Asia & ASEAN (47)', group: 'WORLD_NATIONS' },
  { id: 'CONCACAF', label: '🦅 North/Central America & Caribbean Nations (35)', shortLabel: 'N. & C. America (35)', group: 'WORLD_NATIONS' },
  { id: 'OFC', label: '🌊 Oceania Nations (13)', shortLabel: 'Oceania Nations (13)', group: 'WORLD_NATIONS' },
  ...WORLD_TOURNAMENTS_CATALOG.map((trn) => ({
    id: trn.id as TeamPickerScopeId,
    label: `${trn.icon} Cup #${trn.number}/24: ${trn.shortName} (${trn.teamCount})`,
    shortLabel: `Cup #${trn.number}: ${trn.shortName}`,
    group: 'TOURNAMENTS' as const,
  })),
];

export function getDomesticClubsForCountry(countryCode: string): ClubData[] {
  const upper = (countryCode || '').trim().toUpperCase();
  return ALL_DOMESTIC_CLUBS.filter(
    (c) => c.countryCode.toUpperCase() === upper,
  );
}

export function filterSelectableTeams(
  scope: TeamPickerScopeId | string,
  searchQuery = '',
): ClubData[] {
  let pool: ClubData[] = [];
  if (scope === 'ALL_TEAMS') {
    pool = ALL_SELECTABLE_TEAMS;
  } else if (scope === 'ALL_CLUBS_ONLY') {
    pool = ALL_DOMESTIC_CLUBS;
  } else if (scope === 'ALL_NATIONS') {
    pool = ALL_WORLD_NATION_SUPER_CLUBS;
  } else if (scope === 'CLUBS_ENG') {
    pool = ALL_DOMESTIC_CLUBS.filter(
      (c) => c.tournamentId === 'ENG1' || c.tournamentId === 'EKC',
    );
  } else if (scope === 'CLUBS_ESP') {
    pool = ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'ESP1');
  } else if (scope === 'CLUBS_ITA') {
    pool = ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'ITA1');
  } else if (scope === 'CLUBS_GER') {
    pool = ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'GER1');
  } else if (scope === 'CLUBS_FRA') {
    pool = ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'FRA1');
  } else if (scope === 'CLUBS_BRA') {
    pool = ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'BRA1');
  } else if (scope === 'CLUBS_EUR_CONT') {
    pool = ALL_DOMESTIC_CLUBS.filter(
      (c) =>
        c.tournamentId === 'EEC' ||
        c.tournamentId === 'ECT' ||
        c.tournamentId === 'ECS',
    );
  } else if (scope === 'CLUBS_SAL') {
    pool = ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'SAL');
  } else if (scope === 'CLUBS_AEC') {
    pool = ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'AEC');
  } else if (scope === 'CLUBS_ASC_WCI') {
    pool = ALL_DOMESTIC_CLUBS.filter(
      (c) => c.tournamentId === 'ASC' || c.tournamentId === 'WCI',
    );
  } else if (WORLD_TOURNAMENTS_CATALOG.some((t) => t.id === scope)) {
    pool = getTournamentClubs(scope as WorldTournamentId);
  } else {
    const codesInConf = new Set(
      ALL_WORLD_NATIONS_RAW.filter((n) => n.conf === scope).map((n) =>
        n.code.toUpperCase(),
      ),
    );
    pool = ALL_WORLD_NATION_SUPER_CLUBS.filter((c) =>
      codesInConf.has(c.countryCode.toUpperCase()),
    );
  }

  const q = searchQuery.trim().toLowerCase();
  if (q) {
    // When searching, match inside the active scope first; if empty, search across ALL 398 teams so no club/nation is ever hidden!
    const matchFn = (c: ClubData) =>
      c.name.toLowerCase().includes(q) ||
      c.code.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.countryName.toLowerCase().includes(q) ||
      c.countryCode.toLowerCase().includes(q) ||
      c.stadiumName.toLowerCase().includes(q) ||
      c.tournamentName.toLowerCase().includes(q);
    const inScope = pool.filter(matchFn);
    if (inScope.length > 0) return inScope;
    const globalMatches = ALL_SELECTABLE_TEAMS.filter(matchFn);
    if (globalMatches.length > 0) return globalMatches;
  }

  return pool.length > 0 ? pool : ALL_SELECTABLE_TEAMS;
}

const EUROPEAN_CODES_SET = new Set([
  'ESP', 'ENG', 'GER', 'ITA', 'FRA', 'POR', 'NED', 'BEL', 'SCO', 'AUT', 'SUI',
  'TUR', 'CRO', 'UKR', 'DEN', 'NOR', 'CZE', 'GRE', 'SRB', 'POL', 'SWE', 'HUN',
  'ROU', 'SVK', 'SVN', 'CYP', 'GEO', 'FIN', 'ISL', 'IRL', 'BIH', 'ALB', 'WAL',
]);

/**
 * Returns the exact real-world number of participating clubs or national squads (`spec.teamCount`)
 * for all 24 Global, Continental, Regional & Domestic Competitions!
 */
export function getTournamentClubs(
  rawTournamentId: WorldTournamentId | string,
  ensureClub?: ClubData,
): ClubData[] {
  const tournamentId = normalizeTournamentId(rawTournamentId);
  const spec = getTournamentSpec(tournamentId);
  const targetCount = spec.teamCount || 16;
  const combinedPool: ClubData[] = [];
  const seenIds = new Set<string>();

  const pushUnique = (c: ClubData | undefined) => {
    if (!c || seenIds.has(c.id)) return;
    seenIds.add(c.id);
    combinedPool.push(c);
  };

  if (ensureClub) {
    pushUnique(ensureClub);
  }

  // 1. Domestic Top-Flight Leagues (20 or 18 clubs) & Historic English Knockout Cup (32 clubs)
  if (spec.isDomesticClubCompetition) {
    if (tournamentId === 'EKC') {
      ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'EKC').forEach(
        pushUnique,
      );
      ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'ENG1').forEach(
        pushUnique,
      );
      ALL_CLUBS.filter(
        (c) =>
          c.countryCode === 'ENG' ||
          c.countryCode === 'WAL' ||
          c.countryCode === 'SCO',
      ).forEach(pushUnique);
      return combinedPool.slice(0, targetCount);
    }

    ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === tournamentId).forEach(
      pushUnique,
    );
    const domCountry = spec.countryCodes[0] || 'ENG';
    ALL_CLUBS.filter((c) => c.countryCode === domCountry).forEach(pushUnique);
    ALL_WORLD_NATION_SUPER_CLUBS.filter(
      (c) => c.countryCode === domCountry,
    ).forEach(pushUnique);
    if (combinedPool.length < targetCount) {
      ALL_DOMESTIC_CLUBS.forEach((fb) => {
        if (combinedPool.length < targetCount) pushUnique(fb);
      });
    }
    return combinedPool.slice(0, targetCount);
  }

  // 2. National Team Cups (48, 24, 16, 10, or 4 Nations)
  if (spec.isNationalTeamCup) {
    const seenCountryCodes = new Set<string>();
    if (ensureClub) {
      seenCountryCodes.add(ensureClub.countryCode.toUpperCase());
    }
    for (const code of spec.countryCodes) {
      if (combinedPool.length >= targetCount) break;
      const upper = code.toUpperCase();
      if (seenCountryCodes.has(upper)) continue;
      const found =
        ALL_WORLD_NATION_SUPER_CLUBS.find(
          (c) => c.countryCode.toUpperCase() === upper,
        ) || buildWorldNationSuperClub(upper);
      if (found) {
        seenCountryCodes.add(upper);
        pushUnique(found);
      }
    }
    if (combinedPool.length < targetCount) {
      for (const c of ALL_WORLD_NATION_SUPER_CLUBS) {
        if (combinedPool.length >= targetCount) break;
        const u = c.countryCode.toUpperCase();
        if (!seenCountryCodes.has(u)) {
          seenCountryCodes.add(u);
          pushUnique(c);
        }
      }
    }
    return combinedPool.slice(0, targetCount);
  }

  // 3. Elite Continental & Intercontinental Club Cups (36, 32, 24, or 16 Clubs)
  if (tournamentId === 'EEC') {
    const euroElite = ALL_DOMESTIC_CLUBS.filter((c) =>
      EUROPEAN_CODES_SET.has(c.countryCode.toUpperCase()),
    ).sort((a, b) => b.baseOvr - a.baseOvr);
    euroElite.slice(0, 36).forEach(pushUnique);
    ALL_CLUBS.filter((c) =>
      EUROPEAN_CODES_SET.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    return combinedPool.slice(0, targetCount);
  }

  if (tournamentId === 'ECT') {
    const euroMid = ALL_DOMESTIC_CLUBS.filter(
      (c) =>
        EUROPEAN_CODES_SET.has(c.countryCode.toUpperCase()) &&
        c.baseOvr >= 77 &&
        c.baseOvr <= 85,
    );
    euroMid.forEach(pushUnique);
    ALL_CLUBS.filter((c) =>
      EUROPEAN_CODES_SET.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    ALL_WORLD_NATION_SUPER_CLUBS.filter((c) =>
      EUROPEAN_CODES_SET.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    return combinedPool.slice(0, targetCount);
  }

  if (tournamentId === 'ECS') {
    const targetCodes = new Set(spec.countryCodes.map((c) => c.toUpperCase()));
    ALL_DOMESTIC_CLUBS.filter(
      (c) =>
        EUROPEAN_CODES_SET.has(c.countryCode.toUpperCase()) && c.baseOvr <= 80,
    ).forEach(pushUnique);
    ALL_WORLD_NATION_SUPER_CLUBS.filter((c) =>
      targetCodes.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    ALL_CLUBS.filter((c) =>
      EUROPEAN_CODES_SET.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    return combinedPool.slice(0, targetCount);
  }

  if (tournamentId === 'SAL') {
    ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'SAL').forEach(
      pushUnique,
    );
    ALL_DOMESTIC_CLUBS.filter((c) => c.tournamentId === 'BRA1')
      .slice(0, 14)
      .forEach(pushUnique);
    const saCodes = new Set(spec.countryCodes.map((c) => c.toUpperCase()));
    ALL_CLUBS.filter((c) =>
      saCodes.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    ALL_WORLD_NATION_SUPER_CLUBS.filter((c) =>
      saCodes.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    return combinedPool.slice(0, targetCount);
  }

  if (tournamentId === 'WCI') {
    // Balanced 32-club intercontinental showcase across all confederations
    ALL_DOMESTIC_CLUBS.filter((c) => c.baseOvr >= 85)
      .slice(0, 12)
      .forEach(pushUnique);
    ALL_DOMESTIC_CLUBS.filter(
      (c) =>
        c.tournamentId === 'SAL' ||
        c.tournamentId === 'AEC' ||
        c.tournamentId === 'ASC' ||
        c.tournamentId === 'WCI',
    )
      .filter((c) => c.baseOvr >= 78)
      .forEach(pushUnique);
    ALL_DOMESTIC_CLUBS.filter(
      (c) => c.tournamentId === 'BRA1' && c.baseOvr >= 82,
    ).forEach(pushUnique);
    const wciCodes = new Set(spec.countryCodes.map((c) => c.toUpperCase()));
    ALL_CLUBS.filter((c) =>
      wciCodes.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    ALL_WORLD_NATION_SUPER_CLUBS.filter((c) =>
      wciCodes.has(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    return combinedPool.slice(0, targetCount);
  }

  if (tournamentId === 'AEC') {
    // 12 West Asian clubs + 12 East Asian clubs = 24 clubs!
    const westCodes = [
      'KSA', 'UAE', 'QAT', 'IRN', 'UZB', 'IRQ', 'JOR', 'OMA', 'BHR', 'IND', 'SYR', 'TJK',
    ];
    const eastCodes = [
      'JPN', 'KOR', 'AUS', 'THA', 'VIE', 'MAS', 'CHN', 'IDN', 'SGP', 'PHI', 'HKG', 'PRK',
    ];
    ALL_DOMESTIC_CLUBS.filter(
      (c) =>
        c.tournamentId === 'AEC' &&
        westCodes.includes(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    for (const wc of westCodes) {
      if (combinedPool.length >= 12) break;
      pushUnique(
        ALL_CLUBS.find((c) => c.countryCode.toUpperCase() === wc) ||
        ALL_WORLD_NATION_SUPER_CLUBS.find(
          (c) => c.countryCode.toUpperCase() === wc,
        ),
      );
    }
    ALL_DOMESTIC_CLUBS.filter(
      (c) =>
        c.tournamentId === 'AEC' &&
        eastCodes.includes(c.countryCode.toUpperCase()),
    ).forEach(pushUnique);
    for (const ec of eastCodes) {
      if (combinedPool.length >= targetCount) break;
      pushUnique(
        ALL_CLUBS.find((c) => c.countryCode.toUpperCase() === ec) ||
        ALL_WORLD_NATION_SUPER_CLUBS.find(
          (c) => c.countryCode.toUpperCase() === ec,
        ),
      );
    }
    return combinedPool.slice(0, targetCount);
  }

  // ASC (16 African Clubs) & any remaining continental club cup
  const targetCodes = new Set(spec.countryCodes.map((c) => c.toUpperCase()));
  ALL_DOMESTIC_CLUBS.filter(
    (c) =>
      c.tournamentId === tournamentId ||
      targetCodes.has(c.countryCode.toUpperCase()),
  ).forEach(pushUnique);
  ALL_CLUBS.forEach((c) => {
    if (targetCodes.has(c.countryCode.toUpperCase())) pushUnique(c);
  });
  ALL_WORLD_NATION_SUPER_CLUBS.forEach((c) => {
    if (targetCodes.has(c.countryCode.toUpperCase())) pushUnique(c);
  });

  return combinedPool.slice(0, targetCount);
}

export function findClubById(clubId: string): ClubData {
  const core = ALL_CLUBS.find((c) => c.id === clubId);
  if (core) return core;
  const dom = ALL_DOMESTIC_CLUBS.find((c) => c.id === clubId);
  if (dom) return dom;
  const world = ALL_WORLD_NATION_SUPER_CLUBS.find((c) => c.id === clubId);
  if (world) return world;
  if (clubId.startsWith('wn_')) {
    return buildWorldNationSuperClub(clubId.replace('wn_', '').toUpperCase());
  }
  return ALL_CLUBS[0];
}

/**
 * Deterministically generates a 22-player full club roster for any club:
 * - Indices 0..10 (11 Players): Starting XI (`isStarter: true`, `squadRole: 'STARTER'`)
 * - Indices 11..15 (Strictly 5 Players): Substitute Bench (`isStarter: false`, `squadRole: 'BENCH'`, 1 GK, 1 DEF, 2 MID, 1 FWD)
 * - Indices 16..21 (6 Players): Reserve & Youth Development Squad (`isStarter: false`, `squadRole: 'RESERVE'`, 1 GK, 2 DEF, 2 MID, 1 FWD)
 */
export function generateClubSquad(club: ClubData): SquadPlayer[] {
  // Real-Life 25-Man Pro Squad (11 Starters + 9 Matchday Bench Subs + 5 Reserves)
  const roles: PositionRole[] = [
    // Starting XI (11 — Indices 0..10)
    'GK',
    'DEF', 'DEF', 'DEF', 'DEF',
    'MID', 'MID', 'MID',
    'FWD', 'FWD', 'FWD',
    // Matchday Substitute Bench (9 — Indices 11..19)
    'GK', 'DEF', 'DEF', 'DEF', 'MID', 'MID', 'MID', 'FWD', 'FWD',
    // Reserve & U21 Development Squad (5 — Indices 20..24)
    'GK', 'DEF', 'MID', 'MID', 'FWD',
  ];
  const shirtNums = [
    1, 2, 4, 5, 3, 6, 8, 10, 7, 9, 11,
    13, 12, 14, 15, 16, 17, 18, 19, 20,
    21, 22, 23, 24, 25,
  ];

  const baseOverall = Math.round((club.att + club.mid + club.def) / 3);
  const usedNames = new Set<string>();

  const countryProfile = getCountryLoreProfile(
    club.countryCode,
    club.city,
    club.name,
    club.stadiumName,
  );
  const countryFirstPool =
    countryProfile.sampleFirstNames && countryProfile.sampleFirstNames.length > 0
      ? countryProfile.sampleFirstNames
      : FIRST_NAMES;
  const countryLastPool =
    countryProfile.sampleLastNames && countryProfile.sampleLastNames.length > 0
      ? countryProfile.sampleLastNames
      : LAST_NAMES;

  return roles.map((role, idx) => {
    const h = seededHash(`${club.id}_${club.countryCode}_p_${idx}_v3`);
    let fn = safePick(countryFirstPool, h >>> 0, 'Lucas');
    let ln = safePick(countryLastPool, (h >>> 6) + idx * 3, 'Vance');
    let candidateFull = `${fn} ${ln}`;
    let step = 1;
    while (usedNames.has(candidateFull) && step < 35) {
      fn = safePick(
        step < 14 ? countryFirstPool : FIRST_NAMES,
        (h >>> 0) + step * 5,
        'Marcus',
      );
      ln = safePick(
        step < 14 ? countryLastPool : LAST_NAMES,
        (h >>> 6) + idx * 3 + step * 7,
        'Moreno',
      );
      candidateFull = `${fn} ${ln}`;
      step++;
    }
    usedNames.add(candidateFull);

    const names = buildCleanPlayerNames(`${club.id}_p_${idx}`, fn, ln, false);
    const isReserveYouth = idx >= 18;
    const age = isReserveYouth
      ? 17 + ((h >>> 10) % 4)
      : 19 + ((h >>> 10) % 12);
    const variance = ((h >>> 14) % 5) - 2; // -2..+2 around authentic Base OVR
    const benchPenalty = idx >= 16 ? -2 : idx >= 11 ? -1 : 0;
    const targetBase = club.baseOvr || baseOverall;
    const rating = Math.max(
      53,
      Math.min(93, targetBase + variance + benchPenalty),
    );
    const underdogGrowthCeiling =
      targetBase <= 74
        ? Math.min(95, Math.max(85, rating + 14 + (h % 6)))
        : Math.min(96, Math.max(rating + 3, rating + (age <= 22 ? 6 : 3)));

    const pace = Math.max(50, Math.min(96, rating + (((h >>> 3) % 9) - 4)));
    const passing = Math.max(50, Math.min(96, rating + (((h >>> 7) % 9) - 4)));
    const shooting =
      role === 'FWD'
        ? Math.min(96, rating + 4)
        : role === 'MID'
          ? Math.min(95, rating + 1)
          : Math.max(45, rating - 10);
    const tackling =
      role === 'DEF' || role === 'GK'
        ? Math.min(96, rating + 3)
        : Math.max(45, rating - 8);

    const creditCost = Math.round((rating - 48) * 18);

    return sanitizePlayer(
      {
        id: `${club.id}_player_${idx}`,
        firstName: names.firstName,
        lastName: names.lastName,
        fullName: names.fullName,
        name: names.name,
        shortName: names.shortName,
        shirtNumber: shirtNums[idx] || idx + 1,
        age,
        position: role,
        rating,
        potential: underdogGrowthCeiling,
        isYouthWonderkid: isReserveYouth,
        nationalityCode: club.countryCode,
        nationalityName: club.countryName,
        isStarter: idx < 11,
        squadRole: idx < 11 ? 'STARTER' : idx < 20 ? 'BENCH' : 'RESERVE',
        pace,
        passing,
        shooting,
        tackling,
        dribbling: Math.max(48, Math.min(96, rating + (((h >>> 5) % 9) - 4))),
        stamina: 100,
        morale: 4,
        goals: 0,
        assists: 0,
        personalityTrait: resolvePlayerPersonalityTrait(`${club.id}_player_${idx}`, shirtNums[idx] || idx + 1),
        creditCost,
      },
      club.id,
      idx,
    );
  });
}

/**
 * Generates the full 60-Player Global Transfer Market across all 6 Confederations,
 * all 4 Positions (FWD, MID, DEF, GK), and all 4 Budget/Progression Tiers
 * (400 CR Matchday-1 Bargain Gems up to 12,000 CR World-Class Superstars).
 */
export function generateTransferMarketTargets(
  tier: 1 | 2 | 3 | 4,
  season: number,
  youthLabLevel = 1,
  marketSeed = 0,
): SquadPlayer[] {
  void tier;
  void youthLabLevel;
  return TRANSFER_MARKET.map((star, idx) => {
    const h = seededHash(`global_tm_${star.id}_s${season}_m${marketSeed}`);
    // Subtle scouting refresh form shift when player refreshes the Global Scouting Network
    const formDelta = marketSeed > 0 ? ((h % 3) - 1) : 0;
    const adjRating = Math.max(
      74,
      Math.min(94, star.rating + (star.rating >= 91 ? Math.max(0, formDelta) : formDelta)),
    );
    const adjPotential = Math.max(adjRating + 1, Math.min(98, star.potential));
    const adjCost =
      marketSeed > 0
        ? Math.max(380, Math.round((star.creditCost * (1 + ((h >>> 4) % 5 - 2) * 0.03)) / 10) * 10)
        : star.creditCost;

    const names = buildCleanPlayerNames(
      `${star.id}_s${season}_m${marketSeed}`,
      star.firstName,
      star.lastName,
      false,
    );

    const playStyles: string[] = [star.primaryTrait];
    if (star.secondaryTrait && star.secondaryTrait !== star.primaryTrait) {
      playStyles.push(star.secondaryTrait);
    }

    return sanitizePlayer(
      {
        id: `${star.id}_s${season}_m${marketSeed}`,
        firstName: names.firstName,
        lastName: names.lastName,
        fullName: names.fullName,
        name: names.name,
        shortName: names.shortName,
        shirtNumber: ((idx * 3 + 7) % 39) + 2,
        age: star.age,
        position: star.position,
        rating: adjRating,
        potential: adjPotential,
        nationalityCode: star.countryCode,
        nationalityName: star.countryName,
        marketTier: star.marketTier,
        scoutingReport: star.scoutingReport,
        pace: Math.min(99, Math.max(55, star.pace + formDelta)),
        passing: Math.min(99, Math.max(55, star.passing + formDelta)),
        shooting: Math.min(99, Math.max(44, star.shooting + formDelta)),
        tackling: Math.min(99, Math.max(44, star.tackling + formDelta)),
        stamina: 100,
        morale: 5,
        goals: 0,
        assists: 0,
        playStyles,
        playStyleTrait: star.primaryTrait,
        secondaryPlayStyleTrait: star.secondaryTrait,
        personalityTrait: resolvePlayerPersonalityTrait(`${star.id}_s${season}_m${marketSeed}`, ((idx * 3 + 7) % 39) + 2),
        creditCost: adjCost,
      },
      `mkt_${season}`,
      idx,
    );
  });
}

const WONDERKID_SCOUTING_BLURBS: Record<PositionRole, readonly string[]> = {
  FWD: [
    'Fearless teenage goal-scorer with electric acceleration and clinical two-footed finishing inside the box.',
    'Explosive academy striker who ghosts behind center-backs and curls unstoppable far-post strikes.',
    'Street-skilled wide forward who beats defenders 1v1 on either flank and delivers razor-sharp cutbacks.',
    'Acrobatic penalty-box prodigy with elite hang-time on crosses and ice-cold 1-on-1 composure.',
  ],
  MID: [
    'Visionary teenage #10 who scans three passes ahead and threads disguised defense-splitting through-balls.',
    'Press-resistant rondo graduate who glides out of tight traps and dictates tempo like a veteran.',
    'Relentless box-to-box academy engine combining high-turnover pressing with 25-yard rising screamers.',
    'Silky half-space playmaker with magnetic first-touch control and pinpoint dead-ball deliveries.',
  ],
  DEF: [
    'Modern ball-playing teenage center-back with sprinter recovery speed and 50-yard diagonal switches.',
    'Jet-heeled academy wing-back who overlaps non-stop for 90 minutes and locks down elite wingers.',
    'Commanding young backline marshal who reads through-balls early and wins every aerial duel.',
    'Surgical slide-tackling defender with elite composure building out from the 18-yard box.',
  ],
  GK: [
    'Cat-reflex teenage shot-stopper with fearless 1v1 spread-blocks and Penalty Psychic intuition.',
    'Modern sweeper-keeper prodigy comfortable playing line-breaking passes under heavy pressing.',
    'Commanding 6-foot-4 academy custodian who plucks crosses cleanly and launches 65-yard counters.',
    'Agile reflex goalkeeper famed in youth tournaments for double-saves and shootout heroics.',
  ],
};

/**
 * Generates a rich 24-Wonderkid Global Youth Academy Class (Ages 16-19, 66-76 OVR, 86-97 POT)
 * spanning all 6 Scouting Regions (4 wonderkids per camp: Domestic Hometown Academy, South American Flair Camp,
 * European Tactical Lab, African Athletic Camp, Asian Technical Hub, North American & Oceania Talent Pool).
 */
export function generateYouthAcademyWonderkids(
  club: ClubData,
  season: number,
  youthLabLevel = 1,
  coachArchetype?: CoachArchetype,
  intakeSeed = 0,
): SquadPlayer[] {
  const wonderkids: SquadPlayer[] = [];
  const rolesOrder: PositionRole[] = ['FWD', 'MID', 'DEF', 'GK'];

  const coachProfile = getCoachStrategyProfile(
    coachArchetype || club.coach.archetype,
  );
  const labOvrBonus = Math.max(0, Math.min(4, youthLabLevel - 1));
  const coachOvrBonus = coachProfile.youthWonderkidBonusOvr;
  const usedNames = new Set<string>();

  YOUTH_SCOUTING_REGIONS.forEach((regionSpec, rIdx) => {
    for (let slotInCamp = 0; slotInCamp < 4; slotInCamp++) {
      const globalIdx = rIdx * 4 + slotInCamp;
      const h = seededHash(
        `ya24_${club.id}_${club.countryCode}_${regionSpec.id}_s${season}_seed${intakeSeed}_${globalIdx}`,
      );

      // Ensure balanced position spread across all 24 wonderkids (FWD, MID, DEF, GK in every camp!)
      const role = rolesOrder[(slotInCamp + (intakeSeed % 4)) % rolesOrder.length];

      const nationCode =
        regionSpec.id === 'DOMESTIC_HOMETOWN'
          ? club.countryCode
          : safePick(
            regionSpec.countryPool,
            (h >>> 3) + slotInCamp * 5 + intakeSeed,
            club.countryCode,
          );

      const countryProfile = getCountryLoreProfile(nationCode);
      const firstPool =
        countryProfile.sampleFirstNames && countryProfile.sampleFirstNames.length > 0
          ? countryProfile.sampleFirstNames
          : FIRST_NAMES;
      const lastPool =
        countryProfile.sampleLastNames && countryProfile.sampleLastNames.length > 0
          ? countryProfile.sampleLastNames
          : LAST_NAMES;

      let fn = safePick(firstPool, (h >>> 2) + globalIdx * 3, 'Leo');
      let ln = safePick(lastPool, (h >>> 7) + globalIdx * 7, 'Vance');
      let candidateFull = `${fn} ${ln}`;
      let attempt = 1;
      while (usedNames.has(candidateFull) && attempt < 30) {
        fn = safePick(
          attempt < 12 ? firstPool : FIRST_NAMES,
          (h >>> 2) + globalIdx * 3 + attempt * 5,
          'Mateo',
        );
        ln = safePick(
          attempt < 12 ? lastPool : LAST_NAMES,
          (h >>> 7) + globalIdx * 7 + attempt * 11,
          'Moreno',
        );
        candidateFull = `${fn} ${ln}`;
        attempt++;
      }
      usedNames.add(candidateFull);

      const names = buildCleanPlayerNames(
        `ya24_${club.id}_${season}_${intakeSeed}_${globalIdx}`,
        fn,
        ln,
        true,
      );

      const age = 16 + (h % 4); // 16..19 yrs old
      const rawOvr = 66 + (h % 9) + Math.min(3, labOvrBonus + coachOvrBonus);
      const rating = Math.max(66, Math.min(76, rawOvr));
      const potential = Math.max(86, Math.min(97, 86 + ((h >>> 5) % 12)));

      const posTraits = getPositionalPlayStyles(role);
      const primaryTrait = safePick(posTraits, h >>> 4, posTraits[0]);
      const secondaryTrait = safePick(
        posTraits.filter((t) => t.id !== primaryTrait.id),
        h >>> 9,
        posTraits[1] || posTraits[0],
      );

      const fee = Math.max(
        180,
        Math.min(580, 180 + (rating - 66) * 24 + (potential - 86) * 12),
      );

      const blurbPool = WONDERKID_SCOUTING_BLURBS[role];
      const reportText = `${regionSpec.icon} ${regionSpec.name} (${countryProfile.countryName}): ${safePick(blurbPool, h >>> 11, blurbPool[0])}`;

      wonderkids.push(
        sanitizePlayer(
          {
            id: `ya24_${club.id}_${season}_${intakeSeed}_${globalIdx}`,
            firstName: names.firstName,
            lastName: names.lastName,
            fullName: names.fullName,
            name: `${names.fullName} (Youth)`,
            shortName: names.shortName,
            shirtNumber: 30 + globalIdx,
            age,
            position: role,
            rating,
            potential,
            isYouthWonderkid: true,
            nationalityCode: countryProfile.countryCode,
            nationalityName: countryProfile.countryName,
            scoutingRegion: regionSpec.id,
            scoutingReport: reportText,
            pace: Math.min(95, rating + 7 + (role === 'FWD' ? 2 : 0)),
            passing: Math.min(93, rating + 5 + (role === 'MID' ? 3 : 0)),
            shooting: Math.min(93, rating + (role === 'FWD' ? 7 : role === 'MID' ? 3 : -4)),
            tackling: Math.min(93, rating + (role === 'DEF' || role === 'GK' ? 7 : -3)),
            stamina: 100,
            morale: 5,
            goals: 0,
            assists: 0,
            playStyleTrait: primaryTrait?.id,
            secondaryPlayStyleTrait: secondaryTrait?.id,
            creditCost: fee,
          },
          `ya_${club.id}`,
          globalIdx,
        ),
      );
    }
  });

  return wonderkids;
}

export const generateYouthWonderkids = generateYouthAcademyWonderkids;

/**
 * Checks if two hex colors clash so the visiting team automatically wears its away kit.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = (hex || '#10b981').replace('#', '');
  const num = parseInt(
    clean.length === 3
      ? clean
        .split('')
        .map((c) => c + c)
        .join('')
      : clean,
    16,
  );
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function isKitClash(hexA: string, hexB: string): boolean {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const dist = Math.hypot(a.r - b.r, a.g - b.g, a.b - b.b);
  return dist < 135;
}

/**
 * Resolves the active kit colors & pattern for a club based on whether it is wearing HOME or AWAY.
 */
export function getClubActiveKit(
  club: ClubData,
  variant: 'HOME' | 'AWAY',
): { primary: string; secondary: string; style: KitStyle } {
  if (variant === 'AWAY') {
    return {
      primary: club.awayColor,
      secondary: club.awaySecondaryColor,
      style: club.awayKitStyle,
    };
  }
  return {
    primary: club.primaryColor,
    secondary: club.secondaryColor,
    style: club.kitStyle,
  };
}

/**
 * Draws a procedural patterned player disc on the 2D pitch canvas
 * supporting all 7 kit styles (SOLID, STRIPES, HOOPS, SASH, HALVED, CHEVRON, QUARTERS).
 */
export function drawKitDisc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  primary: string,
  secondary: string,
  style: KitStyle,
  isGK: boolean,
) {
  const r = Math.max(2, radius);
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();

  if (isGK) {
    ctx.fillStyle = '#eab308';
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(x - r, y - 3, r * 2, 6);
  } else {
    ctx.fillStyle = primary;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    ctx.fillStyle = secondary;
    if (style === 'STRIPES') {
      const stripeW = (r * 2) / 5;
      ctx.fillRect(x - r + stripeW, y - r, stripeW, r * 2);
      ctx.fillRect(x - r + stripeW * 3, y - r, stripeW, r * 2);
    } else if (style === 'HOOPS') {
      const hoopH = (r * 2) / 5;
      ctx.fillRect(x - r, y - r + hoopH, r * 2, hoopH);
      ctx.fillRect(x - r, y - r + hoopH * 3, r * 2, hoopH);
    } else if (style === 'HALVED') {
      ctx.fillRect(x, y - r, r, r * 2);
    } else if (style === 'QUARTERS') {
      ctx.fillRect(x, y - r, r, r);
      ctx.fillRect(x - r, y, r, r);
    } else if (style === 'CHEVRON') {
      ctx.beginPath();
      ctx.moveTo(x - r, y - r * 0.35);
      ctx.lineTo(x, y + r * 0.45);
      ctx.lineTo(x + r, y - r * 0.35);
      ctx.lineTo(x + r, y + r * 0.15);
      ctx.lineTo(x, y + r * 0.9);
      ctx.lineTo(x - r, y + r * 0.15);
      ctx.closePath();
      ctx.fill();
    } else if (style === 'SASH') {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-Math.PI / 4);
      ctx.fillRect(-r * 1.4, -4, r * 2.8, 8);
      ctx.restore();
    }
  }

  // Cel-Shaded Top-Left Specular Crescent Highlight & Bottom-Right Shadow
  ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
  ctx.beginPath();
  ctx.arc(x - r * 0.26, y - r * 0.26, r * 0.72, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(2, 6, 23, 0.28)';
  ctx.beginPath();
  ctx.arc(x + r * 0.35, y + r * 0.35, r * 0.85, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Bold Cel-Shaded Comic Ink Outer Ring
  ctx.save();
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws a club's unique procedural Cel-Shaded Logo / Crest onto a 2D Canvas
 * (used for center-circle pitch emblem, broadcast banners, etc.).
 */
export function drawClubLogoCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  club: ClubData,
  alpha = 1,
) {
  const r = Math.max(4, radius);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);

  const traceShieldPath = () => {
    ctx.beginPath();
    ctx.moveTo(-r * 0.88, -r * 0.88);
    ctx.lineTo(r * 0.88, -r * 0.88);
    ctx.lineTo(r * 0.88, r * 0.12);
    ctx.quadraticCurveTo(r * 0.86, r * 0.84, 0, r * 1.06);
    ctx.quadraticCurveTo(-r * 0.86, r * 0.84, -r * 0.88, r * 0.12);
    ctx.closePath();
  };

  traceShieldPath();
  ctx.save();
  ctx.clip();

  // Base fill + Authentic Real Country Flag across the Shield Crest
  ctx.fillStyle = club.primaryColor;
  ctx.fillRect(-r * 1.1, -r * 1.1, r * 2.2, r * 2.2);
  drawCountryFlagOnCanvas(
    ctx,
    club.countryCode,
    -r * 0.94,
    -r * 0.9,
    r * 1.88,
    r * 1.86,
    { flagEmoji: club.countryFlag },
  );

  // Subtle 3D Broadcast Specular Highlight & Bevel
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.moveTo(-r, -r);
  ctx.lineTo(r * 0.2, -r);
  ctx.lineTo(-r * 0.35, r * 1.1);
  ctx.lineTo(-r, r * 1.1);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // Outer Ink Outline + Gleaming Metallic Trim
  traceShieldPath();
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = Math.max(2.4, r * 0.14);
  ctx.stroke();

  const trimColor =
    club.logoAccentColor.toLowerCase() === '#0f172a'
      ? '#fbbf24'
      : club.logoAccentColor;
  traceShieldPath();
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = Math.max(1.4, r * 0.075);
  ctx.stroke();

  // Tucked Bottom Nation Code Scroll Plate
  if (r >= 16) {
    const pw = r * 0.96;
    const ph = Math.max(8, r * 0.32);
    ctx.fillStyle = '#020617';
    ctx.strokeStyle = trimColor;
    ctx.lineWidth = Math.max(1, r * 0.05);
    ctx.beginPath();
    ctx.roundRect(-pw / 2, r * 0.64, pw, ph, 3);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = `900 ${Math.max(7, Math.round(r * 0.23))}px "Chakra Petch", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(club.countryCode || club.code, 0, r * 0.64 + ph / 2);
  }

  ctx.restore();
}

/**
 * Draws the active Match Ball on the 2D Canvas with custom panel patterns,
 * dynamic spin rotation, and velocity trail.
 */
export function drawMatchBallCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  spinAngle: number,
  ballSpec: MatchBallSpec,
  vx = 0,
  vy = 0,
) {
  const r = Math.max(4, radius);
  const speed = Math.hypot(vx, vy);

  // Velocity Trail when ball is moving fast
  if (speed > 140) {
    ctx.save();
    const tailLen = Math.min(48, speed * 0.055);
    const nx = -vx / speed;
    const ny = -vy / speed;
    const grad = ctx.createLinearGradient(
      x,
      y,
      x + nx * tailLen,
      y + ny * tailLen,
    );
    grad.addColorStop(0, ballSpec.trailColor);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = r * 1.45;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + nx * tailLen, y + ny * tailLen);
    ctx.stroke();
    ctx.restore();
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spinAngle);

  // Clip sphere
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  // Base sphere color
  ctx.fillStyle = ballSpec.baseColor;
  ctx.fillRect(-r, -r, r * 2, r * 2);

  // Panel geometry based on ballSpec.pattern
  ctx.fillStyle = ballSpec.panelColor;
  ctx.strokeStyle = ballSpec.accentColor;
  ctx.lineWidth = Math.max(1, r * 0.14);

  if (ballSpec.pattern === 'PENTAGON') {
    // 1. Classic 32-Panel Telstar Buckminster truncated icosahedron:
    // Center regular black pentagon surrounded by 5 white hexagonal seams & 5 outer pentagons
    const pRad = r * 0.41;
    const outerMidRad = r * 0.72;
    const outerPentRad = r * 1.02;

    // Stitched white hexagon seam network first
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = Math.max(0.9, r * 0.09);
    for (let i = 0; i < 5; i++) {
      const a1 = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const a2 = ((i + 1) * Math.PI * 2) / 5 - Math.PI / 2;
      const aMid = (a1 + a2) / 2;
      const vx1 = Math.cos(a1) * pRad;
      const vy1 = Math.sin(a1) * pRad;
      const mx1 = Math.cos(a1) * outerMidRad;
      const my1 = Math.sin(a1) * outerMidRad;
      const mx2 = Math.cos(a2) * outerMidRad;
      const my2 = Math.sin(a2) * outerMidRad;
      const bridgeX = Math.cos(aMid) * (outerMidRad * 0.92);
      const bridgeY = Math.sin(aMid) * (outerMidRad * 0.92);

      ctx.beginPath();
      ctx.moveTo(vx1, vy1);
      ctx.lineTo(mx1, my1);
      ctx.lineTo(bridgeX, bridgeY);
      ctx.lineTo(mx2, my2);
      ctx.stroke();
    }

    // Center Regular Black Pentagon
    ctx.fillStyle = ballSpec.panelColor;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const px = Math.cos(a) * pRad;
      const py = Math.sin(a) * pRad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 5 Outer Black Pentagon Polygons on the Sphere Rim
    for (let i = 0; i < 5; i++) {
      const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
      const cx = Math.cos(a) * outerPentRad;
      const cy = Math.sin(a) * outerPentRad;
      ctx.beginPath();
      for (let j = 0; j < 5; j++) {
        const pa = a + Math.PI + (j * Math.PI * 2) / 5;
        const ppx = cx + Math.cos(pa) * (r * 0.34);
        const ppy = cy + Math.sin(pa) * (r * 0.34);
        if (j === 0) ctx.moveTo(ppx, ppy);
        else ctx.lineTo(ppx, ppy);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else if (ballSpec.pattern === 'STAR') {
    // 3. Champions Starball 8-Point Finale: Interlocking 8-pointed thermal-bonded stars
    ctx.fillStyle = ballSpec.panelColor;
    ctx.strokeStyle = ballSpec.accentColor;
    ctx.lineWidth = Math.max(0.9, r * 0.1);
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8 - Math.PI / 2;
      const rad = i % 2 === 0 ? r * 0.88 : r * 0.34;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner star core accent
    ctx.fillStyle = ballSpec.accentColor;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rad = i % 2 === 0 ? r * 0.36 : r * 0.15;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (ballSpec.pattern === 'TANGO') {
    // 2. Tango España / Azteca Triad Crown: 20-triad curved black/gold sweep panels creating circular windows
    ctx.fillStyle = ballSpec.panelColor;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    // Carve 4 pearl-white leather circles so the black/gold triads wrap around them
    ctx.fillStyle = ballSpec.baseColor;
    ctx.strokeStyle = ballSpec.accentColor;
    ctx.lineWidth = Math.max(0.9, r * 0.09);
    const circleOffsets = [
      { x: 0, y: 0, rad: r * 0.42 },
      { x: r * 0.78, y: 0, rad: r * 0.38 },
      { x: -r * 0.4, y: r * 0.68, rad: r * 0.38 },
      { x: -r * 0.4, y: -r * 0.68, rad: r * 0.38 },
    ];
    for (const c of circleOffsets) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (ballSpec.pattern === 'FEVERNOVA_TRIGON') {
    // 4. Fevernova Golden Trigon 2002: 4 curved red-and-gold turbine trigon blades
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = ballSpec.accentColor;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.12);
      ctx.quadraticCurveTo(r * 0.55, -r * 0.55, r * 0.92, -r * 0.15);
      ctx.quadraticCurveTo(r * 0.45, r * 0.25, 0, -r * 0.12);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = ballSpec.panelColor;
      ctx.beginPath();
      ctx.moveTo(r * 0.12, -r * 0.14);
      ctx.quadraticCurveTo(r * 0.52, -r * 0.42, r * 0.82, -r * 0.14);
      ctx.quadraticCurveTo(r * 0.45, r * 0.12, r * 0.12, -r * 0.14);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (ballSpec.pattern === 'BRAZUCA_RIBBON') {
    // 6. Brazuca 6-Panel Propeller Ribbon: Swirling carnival ribbon curves in emerald, gold, blue & coral
    const ribbonColors = ['#10b981', '#0284c7', '#f59e0b', '#f43f5e'];
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 2);
      ctx.strokeStyle = ribbonColors[i % ribbonColors.length];
      ctx.lineWidth = Math.max(1.5, r * 0.24);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-r * 0.15, -r * 0.15);
      ctx.bezierCurveTo(
        r * 0.35,
        -r * 0.65,
        r * 0.75,
        -r * 0.25,
        r * 0.85,
        r * 0.3,
      );
      ctx.stroke();
      ctx.restore();
    }
  } else if (ballSpec.pattern === 'AEROW_RINGS') {
    // 7. Total-90 Aerow Concentric Rings: High-contrast concentric red/navy speed rings
    ctx.strokeStyle = ballSpec.accentColor;
    ctx.lineWidth = Math.max(1.4, r * 0.22);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.74, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = ballSpec.panelColor;
    ctx.lineWidth = Math.max(1.4, r * 0.24);
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = ballSpec.panelColor;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2);
    ctx.fill();
  } else if (ballSpec.pattern === 'AL_RIHLA_SHELL') {
    // 8. Al-Rihla / Lusail World Final Speed-Shell: Dhow-sail triangular speed-shell panels
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.fillStyle = i % 2 === 0 ? ballSpec.panelColor : ballSpec.accentColor;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.18);
      ctx.lineTo(r * 0.78, -r * 0.42);
      ctx.lineTo(r * 0.45, r * 0.14);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (ballSpec.pattern === 'RETRO_SEAM') {
    // Vintage 18-panel T-seam leather seams
    ctx.strokeStyle = ballSpec.accentColor;
    ctx.lineWidth = Math.max(1, r * 0.11);
    ctx.beginPath();
    ctx.moveTo(-r, 0);
    ctx.lineTo(r, 0);
    ctx.moveTo(0, -r);
    ctx.lineTo(0, r);
    ctx.moveTo(-r * 0.55, -r);
    ctx.lineTo(-r * 0.55, r);
    ctx.moveTo(r * 0.55, -r);
    ctx.lineTo(r * 0.55, r);
    ctx.stroke();
  } else if (ballSpec.pattern === 'MATRIX') {
    // Cyber / Matrix glowing hex circuit
    ctx.strokeStyle = ballSpec.panelColor;
    ctx.lineWidth = Math.max(1.2, r * 0.16);
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = Math.cos(a) * r * 0.62;
      const py = Math.sin(a) * r * 0.62;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = ballSpec.accentColor;
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // 5. High-Vis Winter Yellow/Violet Premier Chevrons (SPEED_2026)
    for (let i = 0; i < 3; i++) {
      ctx.save();
      ctx.rotate((i * Math.PI * 2) / 3);
      ctx.fillStyle = ballSpec.panelColor;
      ctx.beginPath();
      ctx.moveTo(-r * 0.15, -r * 0.2);
      ctx.lineTo(r * 0.65, -r * 0.55);
      ctx.lineTo(r * 0.82, -r * 0.15);
      ctx.lineTo(r * 0.25, r * 0.15);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = ballSpec.accentColor;
      ctx.lineWidth = Math.max(1, r * 0.12);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Valve dimple detail (rotates with the ball)
  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.arc(r * 0.28, 0, Math.max(0.7, r * 0.07), 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // 3D Spherical Radial Shading & Specular Highlight (Fixed light source independent of spin rotation!)
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();

  const sphereGrad = ctx.createRadialGradient(
    -r * 0.32,
    -r * 0.32,
    r * 0.1,
    0,
    0,
    r,
  );
  sphereGrad.addColorStop(0, 'rgba(255, 255, 255, 0.38)');
  sphereGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.0)');
  sphereGrad.addColorStop(1, 'rgba(2, 6, 23, 0.45)');
  ctx.fillStyle = sphereGrad;
  ctx.fillRect(-r, -r, r * 2, r * 2);

  // Outer Cel-Shaded Sphere Rim
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.arc(0, 0, r - 0.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

/**
 * Dynamically shrinks canvas font size so `text` fits within `maxWidth` without ever slicing or clipping characters.
 */
export function fitCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxFontPx = 11,
  minFontPx = 7,
  fontWeight = '900',
  fontFamily = CANVAS_UNICODE_FONT_FAMILY,
): number {
  let size = maxFontPx;
  ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
  while (ctx.measureText(text).width > maxWidth && size > minFontPx) {
    size = Math.max(minFontPx, Number((size - 0.5).toFixed(1)));
    ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
  }
  return size;
}

/**
 * Draws a Sleek, Tailored Cel-Shaded Head Coach Figure across all 50 Pro Head Coach Couture Styles (#1–#50):
 *  - Tailoring Cuts: `suit`, `tuxedo`, `trench`, `parka`, `tracksuit`, `turtleneck`, `gilet`, `varsity`, `polo`, `cardigan`, `mandarin`
 *  - Headwear: `none`, `cap`, `beanie`, `flat_cap`, `fur_hood`, `visor`
 *  - Eyewear: `none`, `specs`, `aviators`, `smart_visor`, `tinted`, `tortoise`
 *  - Touchline Props: `tablet`, `clipboard`, `stopwatch`, `espresso`, `megaphone`, `scroll`, `headset`
 */
export function drawStickmanCoachCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  club: ClubData,
  animState: CoachAnimState,
  animTime: number,
  facingDir: 1 | -1,
  shoutLabel?: string,
  options?: {
    hideNameplate?: boolean;
    hideSpeechBubble?: boolean;
    archetypeOverride?: CoachArchetype;
  },
) {
  const coach = club.coach;
  const rawArch = options?.archetypeOverride || coach.archetype;
  const fSpec = resolveCoachFashionStyleSpec(rawArch);
  const fid = fSpec.id;
  const cut = fSpec.cutType;
  const hat: CoachHatType =
    fSpec.hatType ||
    (fSpec.hasCap ? 'cap' : fSpec.hasBeanie ? 'beanie' : 'none');
  const glasses: CoachGlassesType =
    fSpec.glassesType ||
    (fSpec.hasAviators
      ? 'aviators'
      : fSpec.hasSmartSpecs
        ? 'smart_visor'
        : fSpec.hasGlasses
          ? 'specs'
          : 'none');
  const prop: CoachPropType =
    fSpec.propType ||
    (fid === 'cashmere_turtleneck' || fid === 'cyber_analyst_coat'
      ? 'tablet'
      : 'none');

  const clubAccent =
    fSpec.accentColor || club.primaryColor || coach.accentColor || '#10b981';
  const clubSecondary = club.secondaryColor || '#fbbf24';
  const tieColor = fSpec.tieOrScarfColor || clubAccent;

  const isLongOvercoat =
    cut === 'trench' ||
    cut === 'parka' ||
    fid === 'cashmere_turtleneck' ||
    fid === 'all_black_maestro' ||
    fid === 'storm_parka_hood' ||
    fid === 'alpine_shearling_coat' ||
    fid === 'cyber_analyst_coat' ||
    fid === 'imperial_epaulette_greatcoat';

  ctx.save();

  const jumpY =
    animState === 'CELEBRATING'
      ? -Math.abs(Math.sin(animTime * 9)) * 7.5
      : animState === 'SHOUTING'
        ? -Math.abs(Math.sin(animTime * 6)) * 2
        : 0;

  ctx.translate(x, y + jumpY);

  // Subtle Ground Foot Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
  ctx.beginPath();
  ctx.ellipse(0, 22 - jumpY * 0.6, 12.5, 4.2, 0, 0, Math.PI * 2);
  ctx.fill();

  const stride =
    animState === 'PACING'
      ? Math.sin(animTime * 4.8) * 5.2
      : animState === 'CELEBRATING'
        ? Math.sin(animTime * 11) * 6
        : animState === 'BOTTLE_KICK'
          ? 7.5
          : 3.4;

  const leftFootX = -3.8 - (animState === 'BOTTLE_KICK' ? 1.5 : stride * 0.85);
  const leftFootY = 21;
  const rightFootX =
    animState === 'BOTTLE_KICK' ? facingDir * 14 : 3.8 + stride * 0.85;
  const rightFootY = animState === 'BOTTLE_KICK' ? 13 : 21;

  const drawTailoredLeg = (hx: number, fx: number, fy: number) => {
    const kx = (hx + fx) * 0.5;
    const ky = 13.5;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 5.0;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, 6.5);
    ctx.lineTo(kx, ky);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    ctx.strokeStyle = fSpec.trouserColor;
    ctx.lineWidth = 3.0;
    ctx.beginPath();
    ctx.moveTo(hx, 6.5);
    ctx.lineTo(kx, ky);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    // Tracksuit side piping stripe
    if (cut === 'tracksuit' || fid === 'retro_80s_tracktop') {
      ctx.strokeStyle = clubAccent;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(hx + (hx < 0 ? -1 : 1), 7.2);
      ctx.lineTo(fx + (hx < 0 ? -0.8 : 0.8), fy - 1.2);
      ctx.stroke();
    }
  };

  drawTailoredLeg(-2.8, leftFootX, leftFootY);
  drawTailoredLeg(2.8, rightFootX, rightFootY);

  const drawCoachShoe = (sx: number, sy: number, dirSign: number) => {
    ctx.save();
    ctx.translate(sx + dirSign * 0.9, sy + 0.8);
    ctx.fillStyle = fSpec.shoeColor;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.6, 1.75, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (
      cut === 'gilet' ||
      cut === 'varsity' ||
      cut === 'tracksuit' ||
      fid === 'puffer_gilet_cap' ||
      fid === 'varsity_bomber' ||
      fid === 'retro_80s_tracktop' ||
      fid === 'blazer_tech_hoodie' ||
      fid === 'cyber_analyst_coat'
    ) {
      ctx.strokeStyle = clubAccent;
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-2.8, 1.2);
      ctx.lineTo(2.8, 1.2);
      ctx.stroke();
    }
    ctx.restore();
  };
  drawCoachShoe(leftFootX, leftFootY, -1);
  drawCoachShoe(rightFootX, rightFootY, 1);

  const sleeveColor =
    fid === 'puffer_gilet_cap'
      ? club.primaryColor || '#10b981'
      : fSpec.sleeveColor || fSpec.jacketColor;
  const isShortPolo = cut === 'polo' || fid === 'fitted_polo_chinos';
  const hasLeatherGloves =
    fid === 'alpine_shearling_coat' ||
    fid === 'arctic_expedition_parka' ||
    fid === 'obsidian_stealth_parka';

  const drawTailoredArm = (
    sx: number,
    sy: number,
    ex: number,
    ey: number,
    hx: number,
    hy: number,
    hasWatch = false,
  ) => {
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 4.3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    if (isShortPolo) {
      ctx.strokeStyle = coach.skinColor;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      ctx.strokeStyle = fSpec.jacketColor;
      ctx.lineWidth = 2.9;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    } else {
      ctx.strokeStyle = sleeveColor;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.lineTo(hx, hy);
      ctx.stroke();
    }

    if (fSpec.hasTie || fSpec.hasBowtie || hasWatch || cut === 'parka' || fid === 'storm_parka_hood') {
      const wx = ex * 0.22 + hx * 0.78;
      const wy = ey * 0.22 + hy * 0.78;
      ctx.strokeStyle = hasWatch ? '#fbbf24' : '#f8fafc';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(hx, hy);
      ctx.stroke();
    }

    ctx.fillStyle = hasLeatherGloves ? '#291709' : coach.skinColor;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(hx, hy, 1.95, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  };

  // Rear Arm + Signature Touchline Prop (`tablet`, `clipboard`, `stopwatch`, `espresso`, `megaphone`, `scroll`)
  if (animState === 'CELEBRATING') {
    const pump = Math.sin(animTime * 12) * 3;
    drawTailoredArm(-5.8, -6.5, -10.5, -12, -12.5, -18.5 + pump, true);
  } else if (animState === 'FRUSTRATED') {
    drawTailoredArm(-5.8, -6.5, -10, -12, -5.5, -18.5, true);
  } else {
    const bob = Math.sin(animTime * 4.8) * 1.4;
    drawTailoredArm(
      -5.8 * facingDir,
      -6.5,
      -9.2 * facingDir,
      -1,
      -7.8 * facingDir,
      3.2 + bob,
      true,
    );

    const activeProp: CoachPropType =
      prop !== 'none'
        ? prop
        : animState === 'PACING' || animState === 'POINTING'
          ? 'tablet'
          : 'none';

    if (activeProp === 'tablet') {
      ctx.save();
      ctx.translate(-8.8 * facingDir, 3.5 + bob);
      ctx.rotate(-0.15 * facingDir);
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle =
        glasses === 'smart_visor' || fid === 'cyber_analyst_coat'
          ? '#22d3ee'
          : '#34d399';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(-3.2, -3.5, 6.4, 8.2, 1.2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (activeProp === 'clipboard') {
      ctx.save();
      ctx.translate(-8.8 * facingDir, 3.5 + bob);
      ctx.rotate(-0.12 * facingDir);
      ctx.fillStyle = '#92400e';
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.roundRect(-3.3, -3.8, 6.6, 8.5, 1.0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-2.4, -2.2, 4.8, 5.8);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(-1.6, -4.1, 3.2, 1.4);
      ctx.restore();
    } else if (activeProp === 'stopwatch') {
      ctx.save();
      ctx.translate(-8.4 * facingDir, 4.2 + bob);
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(0, 0, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(0, 0, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(1.1, -1.1);
      ctx.stroke();
      ctx.restore();
    } else if (activeProp === 'espresso') {
      ctx.save();
      ctx.translate(-8.6 * facingDir, 2.8 + bob);
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.roundRect(-2.2, -1.8, 4.4, 3.8, 0.9);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(-3.0, 2.2);
      ctx.lineTo(3.0, 2.2);
      ctx.stroke();
      ctx.restore();
    } else if (activeProp === 'megaphone') {
      ctx.save();
      ctx.translate(-9.4 * facingDir, 3.0 + bob);
      ctx.scale(facingDir, 1);
      ctx.fillStyle = '#ef4444';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(2.5, -1.2);
      ctx.lineTo(-4.2, -3.4);
      ctx.lineTo(-4.2, 3.4);
      ctx.lineTo(2.5, 1.2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (activeProp === 'scroll') {
      ctx.save();
      ctx.translate(-8.8 * facingDir, 3.4 + bob);
      ctx.rotate(0.28 * facingDir);
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.roundRect(-1.8, -4.4, 3.6, 8.8, 1.4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-1.9, -0.8, 3.8, 1.6);
      ctx.restore();
    }
  }

  // Parka / Fur Hood / Hoodie Collar Ring behind Neck
  if (
    hat === 'fur_hood' ||
    cut === 'parka' ||
    fid === 'storm_parka_hood' ||
    fid === 'blazer_tech_hoodie'
  ) {
    ctx.fillStyle =
      hat === 'fur_hood'
        ? '#fef3c7'
        : fid === 'blazer_tech_hoodie'
          ? '#cbd5e1'
          : fSpec.innerColor || '#065f46';
    ctx.strokeStyle = hat === 'fur_hood' ? '#78350f' : '#020617';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, -10.2, hat === 'fur_hood' ? 6.2 : 5.4, 2.6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Torso Base Silhouette
  const torsoW = 12.8;
  const torsoTop = -9.5;
  const torsoH = isLongOvercoat ? 19.5 : 16.5;

  ctx.fillStyle = fSpec.jacketColor;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.roundRect(-torsoW / 2, torsoTop, torsoW, torsoH, 3.2);
  ctx.fill();
  ctx.stroke();

  // Bespoke 50-Style Sartorial Details on Torso
  if (
    cut === 'suit' ||
    cut === 'tuxedo' ||
    cut === 'cardigan' ||
    fid === 'italian_navy_suit' ||
    fid === 'three_piece_waistcoat' ||
    fid === 'charcoal_pinstripe' ||
    fid === 'gold_button_club_blazer' ||
    fid === 'burgundy_velvet_gala' ||
    fid === 'ivory_linen_summer' ||
    fid === 'professor_cardigan'
  ) {
    if (fid === 'charcoal_pinstripe' || fid === 'silver_fox_plat_suit') {
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 0.7;
      [-4, -1.5, 1.5, 4].forEach((px) => {
        ctx.beginPath();
        ctx.moveTo(px, torsoTop + 1);
        ctx.lineTo(px, torsoTop + torsoH - 1);
        ctx.stroke();
      });
    }

    // Tuxedo satin shawl lapels
    if (cut === 'tuxedo' || fid === 'burgundy_velvet_gala') {
      ctx.strokeStyle = fSpec.accentColor || '#090d16';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-3.4, torsoTop + 0.5);
      ctx.lineTo(0, torsoTop + 9.4);
      ctx.lineTo(3.4, torsoTop + 0.5);
      ctx.stroke();
    }

    // Crisp Inner Shirt V
    ctx.fillStyle = fSpec.innerShirtColor || fSpec.innerColor;
    ctx.beginPath();
    ctx.moveTo(-2.8, torsoTop + 0.4);
    ctx.lineTo(2.8, torsoTop + 0.4);
    ctx.lineTo(0, torsoTop + 9.2);
    ctx.closePath();
    ctx.fill();

    if (fSpec.hasTie) {
      ctx.fillStyle = tieColor;
      ctx.beginPath();
      ctx.moveTo(-0.85, torsoTop + 1.4);
      ctx.lineTo(0.85, torsoTop + 1.4);
      ctx.lineTo(1.05, torsoTop + 9.0);
      ctx.lineTo(0, torsoTop + 10.4);
      ctx.lineTo(-1.05, torsoTop + 9.0);
      ctx.closePath();
      ctx.fill();
    } else if (fSpec.hasBowtie) {
      ctx.fillStyle = tieColor;
      ctx.beginPath();
      ctx.moveTo(-2.6, torsoTop + 1.0);
      ctx.lineTo(2.6, torsoTop + 2.8);
      ctx.lineTo(2.6, torsoTop + 1.0);
      ctx.lineTo(-2.6, torsoTop + 2.8);
      ctx.closePath();
      ctx.fill();
    }

    if (
      fid === 'gold_button_club_blazer' ||
      fid === 'riviera_sky_double_suit' ||
      fid === 'espresso_double_breasted'
    ) {
      ctx.fillStyle = '#fbbf24';
      [-2.1, 2.1].forEach((bx) => {
        [torsoTop + 7.5, torsoTop + 11.5].forEach((by) => {
          ctx.beginPath();
          ctx.arc(bx, by, 0.85, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    } else {
      ctx.fillStyle = fSpec.accentColor || clubSecondary;
      ctx.fillRect(2.1, torsoTop + 3.4, 2.4, 1.3);
    }
  } else if (
    cut === 'mandarin'
  ) {
    // High Mandarin Collar + Frog-Button Clasp Placket
    ctx.fillStyle = fSpec.accentColor || '#fbbf24';
    ctx.fillRect(-3.0, torsoTop - 1.8, 6.0, 2.2);
    ctx.strokeStyle = fSpec.accentColor || '#fbbf24';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(0, torsoTop + 0.5);
    ctx.lineTo(0, torsoTop + torsoH - 1.5);
    ctx.stroke();
    [torsoTop + 3.5, torsoTop + 7.2, torsoTop + 10.9].forEach((by) => {
      ctx.beginPath();
      ctx.moveTo(-2.2, by);
      ctx.lineTo(2.2, by);
      ctx.stroke();
    });
  } else if (
    cut === 'turtleneck' ||
    fid === 'cashmere_turtleneck' ||
    fid === 'alpine_shearling_coat'
  ) {
    ctx.fillStyle = fSpec.innerColor;
    ctx.fillRect(-2.4, torsoTop - 1.2, 4.8, torsoH - 1);
    if (fid === 'alpine_shearling_coat') {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.roundRect(-4.6, torsoTop - 1.6, 9.2, 4.2, 1.8);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = fSpec.innerColor;
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 0.8;
      ctx.fillRect(-2.9, torsoTop - 2.5, 5.8, 2.7);
      ctx.strokeRect(-2.9, torsoTop - 2.5, 5.8, 2.7);
    }
  } else if (fid === 'all_black_maestro') {
    ctx.fillStyle = clubAccent;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(-4.2, torsoTop - 1.4, 8.4, 3.2, 1.4);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(-3.6, torsoTop + 1.2, 2.5, 9.5);
    ctx.fillRect(1.1, torsoTop + 1.2, 2.5, 7.5);
    ctx.fillStyle = clubSecondary;
    ctx.fillRect(-3.6, torsoTop + 8.5, 2.5, 2.2);
  } else if (cut === 'varsity' || fid === 'varsity_bomber') {
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, torsoTop + 1);
    ctx.lineTo(0, torsoTop + torsoH - 1);
    ctx.stroke();
    ctx.fillStyle = clubAccent;
    ctx.fillRect(-torsoW / 2 + 1, torsoTop + torsoH - 2.6, torsoW - 2, 2);
  } else if (
    cut === 'tracksuit' ||
    fid === 'retro_80s_tracktop' ||
    fid === 'ultras_windbreaker_beanie'
  ) {
    ctx.fillStyle =
      fid === 'ultras_windbreaker_beanie'
        ? '#0f172a'
        : fSpec.innerColor || '#facc15';
    ctx.beginPath();
    ctx.moveTo(-torsoW / 2, torsoTop + 3);
    ctx.lineTo(0, torsoTop + 9.5);
    ctx.lineTo(torsoW / 2, torsoTop + 3);
    ctx.lineTo(torsoW / 2, torsoTop + 6.5);
    ctx.lineTo(0, torsoTop + 13);
    ctx.lineTo(-torsoW / 2, torsoTop + 6.5);
    ctx.closePath();
    ctx.fill();
  } else if (fid === 'blazer_tech_hoodie') {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-2.6, torsoTop, 5.2, torsoH - 1);
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-1.3, torsoTop + 1);
    ctx.lineTo(-1.3, torsoTop + 6.5);
    ctx.moveTo(1.3, torsoTop + 1);
    ctx.lineTo(1.3, torsoTop + 6.5);
    ctx.stroke();
  } else if (
    fid === 'belted_field_safari' ||
    fid === 'sahara_sand_safari' ||
    fid === 'crimson_dynasty_trench' ||
    fid === 'peaky_tweed_flatcap' ||
    fid === 'bavarian_loden_coat'
  ) {
    ctx.fillStyle = fSpec.innerColor;
    ctx.fillRect(-2.2, torsoTop, 4.4, 7.5);
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(-torsoW / 2, torsoTop + 8.5, torsoW, 2.2);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-1.4, torsoTop + 8.3, 2.8, 2.6);
  } else if (fid === 'argyle_sweater_vest') {
    ctx.fillStyle = clubAccent;
    ctx.beginPath();
    ctx.moveTo(0, torsoTop + 4);
    ctx.lineTo(3, torsoTop + 8);
    ctx.lineTo(0, torsoTop + 12);
    ctx.lineTo(-3, torsoTop + 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  } else if (cut === 'polo' || fid === 'fitted_polo_chinos') {
    ctx.fillStyle = clubAccent;
    ctx.fillRect(-2.8, torsoTop - 1.2, 5.6, 2.2);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(-0.5, torsoTop + 1, 1, 4.5);
  } else if (
    fid === 'cyber_analyst_coat' ||
    fid === 'obsidian_stealth_parka'
  ) {
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-3.2, torsoTop - 1.5);
    ctx.lineTo(2.8, torsoTop + torsoH - 1.5);
    ctx.stroke();
  } else if (fid === 'tropical_charcoal_guayabera') {
    ctx.fillStyle = '#fefce8';
    ctx.fillRect(-3.6, torsoTop + 0.5, 7.2, torsoH - 1.5);
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-1.8, torsoTop + 1);
    ctx.lineTo(-1.8, torsoTop + torsoH - 2);
    ctx.moveTo(1.8, torsoTop + 1);
    ctx.lineTo(1.8, torsoTop + torsoH - 2);
    ctx.stroke();
  } else if (
    fid === 'imperial_epaulette_greatcoat' ||
    fid === 'sovereign_24k_dynasty'
  ) {
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(-torsoW / 2 - 0.5, torsoTop - 0.6, 3.6, 2.0);
    ctx.fillRect(torsoW / 2 - 3.1, torsoTop - 0.6, 3.6, 2.0);
    [-2.0, 2.0].forEach((bx) => {
      [torsoTop + 5, torsoTop + 9, torsoTop + 13].forEach((by) => {
        ctx.beginPath();
        ctx.arc(bx, by, 0.85, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  } else {
    // Quilted Puffer Gilet / Parka Baffles & Quarter-Zip
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 0.9;
    [torsoTop + 4.2, torsoTop + 8.4, torsoTop + 12.6].forEach((qy) => {
      ctx.beginPath();
      ctx.moveTo(-torsoW / 2 + 1.2, qy);
      ctx.lineTo(torsoW / 2 - 1.2, qy);
      ctx.stroke();
    });
    ctx.fillStyle = clubAccent;
    ctx.fillRect(-2.6, torsoTop - 1.6, 5.2, 2.4);
  }

  // Draped Cashmere / Ultras Scarf Overlay for any style with `hasScarf` (beyond #4)
  if (fSpec.hasScarf && fid !== 'all_black_maestro') {
    ctx.fillStyle = tieColor;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.roundRect(-4.1, torsoTop - 1.4, 8.2, 2.8, 1.2);
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(-3.4, torsoTop + 1.0, 2.2, 8.2);
    ctx.fillRect(1.2, torsoTop + 1.0, 2.2, 6.6);
  }

  // Front Articulated Arm
  if (animState === 'CELEBRATING') {
    const pump = Math.sin(animTime * 12) * 3;
    drawTailoredArm(5.8, -6.5, 10.5, -12.5, 12.5, -19 - pump, false);
  } else if (animState === 'SHOUTING') {
    const wave = Math.sin(animTime * 8) * 2.2;
    drawTailoredArm(
      5.8 * facingDir,
      -6.5,
      10.8 * facingDir,
      -8.5,
      15.2 * facingDir,
      -11.5 + wave,
      false,
    );
  } else if (animState === 'FRUSTRATED') {
    drawTailoredArm(5.8, -6.5, 10, -12, 5.5, -18.5, false);
  } else if (animState === 'GALAXY_BRAIN') {
    drawTailoredArm(
      5.8 * facingDir,
      -6.5,
      9.2 * facingDir,
      -5,
      2.2 * facingDir,
      -11.5,
      false,
    );
  } else if (animState === 'VAR_SIGNAL') {
    drawTailoredArm(5.8, -6.5, 10.5, -11, 8.5, -14.5, false);
  } else if (animState === 'POINTING') {
    const pointBob = Math.sin(animTime * 5.5) * 1.6;
    drawTailoredArm(
      5.8 * facingDir,
      -6.5,
      10.5 * facingDir,
      -7.8,
      15.5 * facingDir,
      -9.2 + pointBob,
      false,
    );
  } else {
    const swing = Math.sin(animTime * 4.8) * 3.0;
    drawTailoredArm(
      5.8 * facingDir,
      -6.5,
      8.5 * facingDir,
      -1,
      7.8 * facingDir,
      4.2 - swing,
      false,
    );
  }

  // Head & Hair
  const headR = 6.6;
  const headY = -17.2;
  ctx.fillStyle = coach.skinColor;
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.arc(0, headY, headR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (hat === 'none' || hat === 'visor') {
    ctx.fillStyle =
      fid === 'professor_cardigan' ||
        fid === 'charcoal_pinstripe' ||
        fid === 'silver_fox_plat_suit'
        ? '#94a3b8'
        : fid === 'all_black_maestro' ||
          fid === 'imperial_epaulette_greatcoat' ||
          fid === 'mandarin_zen_silk' ||
          fid === 'jade_imperial_mandarin'
          ? '#0f172a'
          : '#3b1d0a';
    ctx.beginPath();
    ctx.arc(0, headY - 1.6, headR + 0.3, Math.PI * 1.08, Math.PI * 1.94);
    ctx.quadraticCurveTo(headR * 0.6, headY - 5.2, -headR * 0.85, headY - 2.6);
    ctx.closePath();
    ctx.fill();
  }

  // Eyes & Expression
  ctx.fillStyle = '#020617';
  ctx.beginPath();
  ctx.arc(-2.2, headY - 0.8, 0.95, 0, Math.PI * 2);
  ctx.arc(2.2, headY - 0.8, 0.95, 0, Math.PI * 2);
  ctx.fill();

  if (animState === 'SHOUTING' || animState === 'CELEBRATING') {
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.ellipse(0, headY + 2.8, 1.9, 1.3, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (animState === 'FRUSTRATED' || animState === 'BOTTLE_KICK') {
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, headY + 3.8, 1.8, Math.PI, 0);
    ctx.stroke();
  } else {
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, headY + 2.1, 1.8, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  // Eyewear: Aviators / Smart Visor / Tinted / Tortoise / Thin-Rim Spectacles
  if (glasses === 'aviators') {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(-5.0, headY - 2.6, 4.2, 3.0, 1.2);
    ctx.roundRect(0.8, headY - 2.6, 4.2, 3.0, 1.2);
    ctx.fill();
    ctx.stroke();
  } else if (glasses === 'smart_visor') {
    ctx.fillStyle = 'rgba(34, 211, 238, 0.48)';
    ctx.strokeStyle = '#22d3ee';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-5.0, headY - 2.4, 10.0, 2.5, 0.8);
    ctx.fill();
    ctx.stroke();
  } else if (glasses === 'tinted') {
    ctx.fillStyle = 'rgba(244, 63, 94, 0.55)';
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.roundRect(-4.9, headY - 2.5, 4.1, 2.8, 1.0);
    ctx.roundRect(0.8, headY - 2.5, 4.1, 2.8, 1.0);
    ctx.fill();
    ctx.stroke();
  } else if (glasses === 'tortoise') {
    ctx.fillStyle = 'rgba(254, 243, 199, 0.25)';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(-2.5, headY - 1.0, 2.0, 0, Math.PI * 2);
    ctx.arc(2.5, headY - 1.0, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (
    glasses === 'specs' ||
    (coach.hasGlasses && hat === 'none')
  ) {
    ctx.strokeStyle = '#0f172a';
    ctx.fillStyle = 'rgba(56, 189, 248, 0.24)';
    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.roundRect(-4.8, headY - 2.4, 3.8, 2.6, 0.8);
    ctx.roundRect(1.0, headY - 2.4, 3.8, 2.6, 0.8);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-1.0, headY - 1.1);
    ctx.lineTo(1.0, headY - 1.1);
    ctx.stroke();
  }

  // Analyst Comms Headset Mic Boom (`prop === 'headset'`)
  if (prop === 'headset') {
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-headR + 0.4, headY, 2.0, 0, Math.PI * 2);
    ctx.moveTo(-headR + 1.2, headY + 1.2);
    ctx.lineTo(-1.2, headY + 3.2);
    ctx.stroke();
  }

  // Headwear: Pro Cap / Ribbed Beanie / Tweed Flat Cap / Fur Hood / Sun Visor
  if (hat === 'cap') {
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, headY - 1.8, headR + 0.2, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = clubAccent;
    ctx.beginPath();
    ctx.roundRect(facingDir > 0 ? -1.5 : -9.5, headY - 2.8, 11, 2.1, 1);
    ctx.fill();
    ctx.stroke();
  } else if (hat === 'beanie') {
    ctx.fillStyle = '#0f172a';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(0, headY - 2.2, headR + 0.3, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = clubAccent;
    ctx.fillRect(-headR - 0.3, headY - 3.6, headR * 2 + 0.6, 2.2);
  } else if (hat === 'flat_cap') {
    ctx.fillStyle = '#57534e';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(-0.5 * facingDir, headY - 4.5, headR + 0.9, 3.0, -0.08 * facingDir, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#292524';
    ctx.beginPath();
    ctx.roundRect(facingDir > 0 ? 0.5 : -9.2, headY - 3.6, 8.7, 1.8, 0.9);
    ctx.fill();
    ctx.stroke();
  } else if (hat === 'fur_hood') {
    ctx.strokeStyle = '#fef3c7';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, headY - 0.4, headR + 1.2, Math.PI * 0.85, Math.PI * 2.15);
    ctx.stroke();
  } else if (hat === 'visor') {
    ctx.fillStyle = clubAccent;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.1;
    ctx.fillRect(-headR, headY - 4.0, headR * 2, 2.0);
    ctx.beginPath();
    ctx.roundRect(facingDir > 0 ? -0.5 : -9.5, headY - 3.8, 10.0, 2.0, 0.9);
    ctx.fill();
    ctx.stroke();
  }

  // Coach Nameplate on Pitch Touchline (Generous vertical separation below shoes at y ≈ 24.5)
  if (!options?.hideNameplate) {
    const tagText = `Coach ${coach.name.split(' ').pop() || coach.name}`;
    fitCanvasText(ctx, tagText, 92, 9.5, 7.5, '900');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3.0;
    ctx.strokeText(tagText, 0, 44);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText(tagText, 0, 44);
  }

  // Subtle Touchline Action Props (VAR Rectangle or Kicked Water Bottle)
  if (animState === 'BOTTLE_KICK') {
    const bx = facingDir * (11 + ((animTime * 34) % 18));
    const by = 8 - Math.abs(Math.sin(animTime * 11)) * 12;
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1;
    ctx.fillRect(bx, by, 6, 3.4);
    ctx.strokeRect(bx, by, 6, 3.4);
  } else if (animState === 'VAR_SIGNAL') {
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-8, headY - 14.5, 16, 8.5);
  }

  if (
    !options?.hideSpeechBubble &&
    (shoutLabel ||
      animState === 'CELEBRATING' ||
      animState === 'FRUSTRATED' ||
      animState === 'GALAXY_BRAIN' ||
      animState === 'BOTTLE_KICK' ||
      animState === 'VAR_SIGNAL')
  ) {
    const bubbleText =
      shoutLabel ||
      (animState === 'CELEBRATING'
        ? 'YES! VAMOS!'
        : animState === 'FRUSTRATED'
          ? 'UNBELIEVABLE!'
          : animState === 'GALAXY_BRAIN'
            ? '4D TACTICAL CHESS!'
            : animState === 'BOTTLE_KICK'
              ? '*KICKS WATER BOTTLE!*'
              : animState === 'VAR_SIGNAL'
                ? 'CHECK THE VAR SCREEN!'
                : '');
    if (bubbleText) {
      fitCanvasText(ctx, bubbleText, 128, 10, 7, '900');
      const tw = Math.min(144, ctx.measureText(bubbleText).width + 12);
      ctx.fillStyle =
        animState === 'CELEBRATING'
          ? '#10b981'
          : animState === 'FRUSTRATED' || animState === 'BOTTLE_KICK'
            ? '#ef4444'
            : animState === 'GALAXY_BRAIN'
              ? '#7c3aed'
              : '#0f172a';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-tw / 2, -43, tw, 16, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(bubbleText, 0, -35);
    }
  }

  ctx.restore();
}

export const drawHeadCoachFigure = drawStickmanCoachCanvas;

/**
 * Draws Live Stadium Audience Stands, Waving Club Scarves/Flags, Camera Flashbulbs,
 * Club-Colored Tifo Smoke Flares, and Floating Crowd Chant Banners around the pitch perimeter!
 */
export function drawStadiumCrowdAndAtmosphere(
  ctx: CanvasRenderingContext2D,
  pitchBounds: {
    left: number;
    right: number;
    top: number;
    bottom: number;
    width: number;
    height: number;
    centerX: number;
    centerY: number;
  },
  homeClub: ClubData,
  awayClub: ClubData,
  animTime: number,
  excitementLevel: number, // 0..1 (higher during shots/goals/shouts)
  activeChantText: string,
  chantSide: 'HOME' | 'AWAY',
  equippedStadiumId?: BuyableStadiumId,
) {
  ctx.save();
  const stadSpec = getBuyableStadiumSpec(equippedStadiumId);

  // Compact Stadium Rim Framing (padX = 24, padY = 22 outside enlarged pitch!)
  if (stadSpec.tier >= 2) {
    ctx.save();
    ctx.fillStyle = stadSpec.surroundColor;
    ctx.fillRect(
      pitchBounds.left - 44,
      pitchBounds.top - 36,
      pitchBounds.width + 88,
      pitchBounds.height + 88,
    );
    ctx.strokeStyle = stadSpec.accentColor;
    ctx.lineWidth = stadSpec.tier >= 6 ? 3.5 : 2.2;
    ctx.strokeRect(
      pitchBounds.left - 42,
      pitchBounds.top - 35,
      pitchBounds.width + 84,
      pitchBounds.height + 86,
    );
    ctx.restore();
  }

  // 1. Compact Touchline-Hugging Ultras Terrace Rows (Top & Bottom outer rims)
  const standStep = Math.max(14, 22 - stadSpec.tier);
  const drawStandRow = (
    startX: number,
    endX: number,
    y: number,
    isHomeSection: boolean,
    rowSeed: number,
  ) => {
    const club = isHomeSection ? homeClub : awayClub;
    for (let x = startX; x <= endX; x += standStep) {
      const idx = Math.floor((x + rowSeed * 37) / standStep);
      const bounce =
        Math.sin(animTime * (4 + excitementLevel * 6) + idx * 1.3) *
        (1.4 + excitementLevel * 3.2);
      const py = y + bounce;

      ctx.fillStyle =
        idx % 3 === 0
          ? club.primaryColor
          : idx % 3 === 1
            ? club.secondaryColor
            : club.awayColor;
      ctx.beginPath();
      ctx.arc(x, py, 4.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = idx % 2 === 0 ? '#fde68a' : '#fdba74';
      ctx.beginPath();
      ctx.arc(x, py - 4, 2.6, 0, Math.PI * 2);
      ctx.fill();

      if (idx % 4 === 0 || (excitementLevel > 0.3 && idx % 2 === 0)) {
        const wave = Math.sin(animTime * 7 + idx) * 4.5;
        ctx.strokeStyle =
          idx % 2 === 0 ? club.primaryColor : club.logoAccentColor;
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(x - 5, py - 8);
        ctx.quadraticCurveTo(x, py - 11 + wave * 0.35, x + 5, py - 8 - wave * 0.3);
        ctx.stroke();
      }
    }
  };

  drawStandRow(
    pitchBounds.left + 8,
    pitchBounds.centerX - 240,
    pitchBounds.top - 24,
    true,
    1,
  );
  drawStandRow(
    pitchBounds.centerX + 240,
    pitchBounds.right - 8,
    pitchBounds.top - 24,
    false,
    3,
  );
  drawStandRow(
    pitchBounds.left + 8,
    pitchBounds.centerX - 260,
    pitchBounds.bottom + 38,
    true,
    5,
  );
  drawStandRow(
    pitchBounds.centerX + 260,
    pitchBounds.right - 8,
    pitchBounds.bottom + 38,
    false,
    6,
  );

  // 2. Camera Flashbulbs in the Compact Rim Stands
  const flashCount = excitementLevel > 0.25 ? 12 : 4;
  for (let i = 0; i < flashCount; i++) {
    const hash = Math.sin(Math.floor(animTime * 12) * 19.7 + i * 73.1);
    if (hash > 0.35) {
      const fx =
        pitchBounds.left +
        ((Math.abs(Math.sin(i * 41.3 + Math.floor(animTime * 8))) * 997) %
          pitchBounds.width);
      const fy =
        i % 2 === 0 ? pitchBounds.top - 24 : pitchBounds.bottom + 36;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(fx, fy, 3 + (i % 2), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  void activeChantText;
  void chantSide;

  ctx.restore();
}

// ============================================================================
// THE 5-PILLAR "UNDERDOG GIANT-KILLER SYNERGY STACK" ENGINE
// ============================================================================

export type TeamColorAuraId =
  | 'CRIMSON_PASSION'
  | 'ROYAL_BLUE_COMPOSURE'
  | 'GOLD_EMERALD_FLAIR'
  | 'IRONCLAD_MONOLITH'
  | 'SUNSET_TOTAL_FOOTBALL';

export interface TeamColorAuraSpec {
  id: TeamColorAuraId;
  icon: string;
  name: string;
  shortName: string;
  accentColor: string;
  buffSummary: string;
  synergyTargetsText: string;
  isHarmonized: boolean;
  rawOvrBoost: number; // +0.5 to +1.5
  effectiveOvrBoost: number; // +0.5 to +1.0 (+1 OVR max)
  attackAggressionMult: number;
  passingPrecisionMult: number;
  dribbleSpeedMult: number;
  defensiveTackleMult: number;
  staminaRecoveryMult: number;
}

export interface TeamSynergyBreakdownSpec {
  baseClubOvr: number;
  currentXiAvgOvr: number;
  worldRank: number;
  worldTierLabel: string;
  // Pillar 1: Whole-Squad Training & Upgrade Progression (+0 to +14 OVR earned)
  pillar1SquadUpgradeOvr: number;
  // Pillar 2: Youth Academy & Youth Training Program Synergy (+0 to +2 Effective OVR)
  pillar2YouthSynergyOvr: number;
  youthGraduatesInXi: number;
  youthBonusPct: number;
  // Pillar 3: Custom Stadium & Facility Home Fortress Effects (+0 at Tier 1 up to +3 OVR max at Tiers 7–8)
  pillar3StadiumFortressOvr: number;
  stadiumFortressSummary: string;
  // Pillar 4: Team Colors & Kit Elemental Aura Synergy (+0.5 to +1.0 OVR max)
  pillar4ColorAuraOvr: number;
  colorAura: TeamColorAuraSpec;
  // Pillar 5: Team + Head Coach Tactical Harmony Synergy (+0 to +3 OVR max, requiring Mastery Lv.2–5)
  pillar5CoachHarmonyOvr: number;
  coachHarmonyPct: number; // 0..100%
  isMaxHarmony: boolean;
  // Mascot Pre-Match Roar Buff (+0.5 at Lv.1 up to +2.0 OVR max at Lv.10 when energized)
  mascotRoarOvr: number;
  // Non-Squad Combined Synergy Bonus (Soft-capped at +8 OVR max; +1..+2 at fresh unupgraded start)
  nonSquadSynergyOvr: number;
  isGiantKillerActive: boolean;
  giantKillerBonusPct: number; // Subtle +4–5% grit boost ONLY when facing >= 8 Base OVR higher rival
  // Cumulative Totals & Live 60 FPS Pitch Multipliers
  totalSynergyBoostOvr: number;
  effectiveMatchOvr: number;
  pitchSpeedMult: number;
  pitchPassMult: number;
  pitchShotMult: number;
  pitchTackleMult: number;
  pitchStaminaDrainMult: number;
}

/**
 * Pillar 4: Analyzes a club's Primary & Secondary Team Colors + Kit Pattern
 * to resolve its distinct Team Color & Kit Elemental Aura Effect (+1 to +4 Effective OVR).
 */
export function resolveTeamColorKitAura(
  club: ClubData,
  kitVariant: 'HOME' | 'AWAY' = 'HOME',
  tactics?: {
    mentality?: MentalityType;
    philosophy?: TacticalPhilosophyId;
    coachArchetype?: CoachArchetype;
  },
): TeamColorAuraSpec {
  const activeKit = getClubActiveKit(club, kitVariant);
  const rgb = hexToRgb(activeKit.primary);
  const secRgb = hexToRgb(activeKit.secondary);

  const r = rgb.r;
  const g = rgb.g;
  const b = rgb.b;
  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  const sat = maxC - minC;

  let auraId: TeamColorAuraId = 'CRIMSON_PASSION';

  // Classify primary color hue & saturation
  if (sat < 45 || (r < 55 && g < 55 && b < 65) || (r > 215 && g > 215 && b > 215)) {
    auraId = 'IRONCLAD_MONOLITH';
  } else if (r > 180 && g > 140 && b < 90) {
    // Gold / Yellow
    auraId = 'GOLD_EMERALD_FLAIR';
  } else if (g > r + 25 && g > b) {
    // Emerald / Green
    auraId = 'GOLD_EMERALD_FLAIR';
  } else if ((r > 180 && g >= 65 && g <= 145 && b < 80) || (r > 110 && b > 140 && g < 110)) {
    // Sunset Orange or Royal Purple
    auraId = 'SUNSET_TOTAL_FOOTBALL';
  } else if (b > r + 20 && b >= g) {
    // Royal / Navy / Sky Blue
    auraId = 'ROYAL_BLUE_COMPOSURE';
  } else {
    // Crimson / Red
    auraId = 'CRIMSON_PASSION';
  }

  const mentality = tactics?.mentality || 'ATTACKING';
  const phil = tactics?.philosophy || club.preferredPhilosophy;
  const arch = tactics?.coachArchetype || club.coach.archetype;
  const patternBonus =
    activeKit.style === 'SASH' ||
      activeKit.style === 'STRIPES' ||
      activeKit.style === 'HOOPS' ||
      activeKit.style === 'CHEVRON' ||
      activeKit.style === 'QUARTERS' ||
      activeKit.style === 'HALVED'
      ? 1
      : 0;
  const contrastBonus =
    Math.hypot(r - secRgb.r, g - secRgb.g, b - secRgb.b) > 130 ? 1 : 0;

  const computeAuraBoost = (isHarm: boolean) => {
    const raw =
      0.5 +
      (patternBonus ? 0.25 : 0) +
      (isHarm ? 0.5 : contrastBonus ? 0.25 : 0);
    const capped = Math.min(
      SYNERGY_BALANCE_CONFIG.kitAuraMaxOvr,
      raw >= 0.75 ? 1 : 0.5,
    );
    return { raw: Number(raw.toFixed(2)), capped };
  };

  if (auraId === 'CRIMSON_PASSION') {
    const isHarm =
      mentality === 'ATTACKING' ||
      mentality === 'ALL_OUT_ATTACK' ||
      phil === 'GEGENPRESSING' ||
      phil === 'BIELSA_VERTICAL_PRESS' ||
      phil === 'FRONT_FOUR_BLITZKRIEG' ||
      arch === 'TRACKSUIT_TACTICIAN' ||
      arch === 'ANIMATED_PASIONISTA';
    const b = computeAuraBoost(isHarm);
    return {
      id: 'CRIMSON_PASSION',
      icon: '🔴',
      name: 'Crimson Passion Aura',
      shortName: 'Crimson Passion',
      accentColor: '#ef4444',
      buffSummary:
        '+3.5% Attacking Aggression, Pressing Trigger & Comeback Grit (+1 OVR Max)',
      synergyTargetsText:
        'Synergizes with Attacking / All-Out Attack & Gegenpressing',
      isHarmonized: isHarm,
      rawOvrBoost: b.raw,
      effectiveOvrBoost: b.capped,
      attackAggressionMult: isHarm ? 1.035 : 1.02,
      passingPrecisionMult: 1.01,
      dribbleSpeedMult: 1.02,
      defensiveTackleMult: 1.01,
      staminaRecoveryMult: 1.01,
    };
  }

  if (auraId === 'ROYAL_BLUE_COMPOSURE') {
    const isHarm =
      mentality === 'BALANCED' ||
      mentality === 'ATTACKING' ||
      phil === 'POSITIONAL_PLAY' ||
      phil === 'FALSE_9_OVERLOAD' ||
      phil === 'DIAMOND_TIKITAKA_CAROUSEL' ||
      phil === 'DEEP_REGISTA_LAUNCHPAD' ||
      arch === 'TAILORED_GAFFER' ||
      arch === 'PUFFER_PROFESSOR';
    const b = computeAuraBoost(isHarm);
    return {
      id: 'ROYAL_BLUE_COMPOSURE',
      icon: '🔵',
      name: 'Royal Blue Composure Aura',
      shortName: 'Blue Composure',
      accentColor: '#38bdf8',
      buffSummary:
        '+3.5% Passing Precision, First-Touch Control & Rhythm (+1 OVR Max)',
      synergyTargetsText:
        'Synergizes with Positional Play / False-9 & Balanced / Control',
      isHarmonized: isHarm,
      rawOvrBoost: b.raw,
      effectiveOvrBoost: b.capped,
      attackAggressionMult: 1.01,
      passingPrecisionMult: isHarm ? 1.035 : 1.02,
      dribbleSpeedMult: 1.015,
      defensiveTackleMult: 1.02,
      staminaRecoveryMult: 1.02,
    };
  }

  if (auraId === 'GOLD_EMERALD_FLAIR') {
    const isHarm =
      phil === 'RELATIONISM' ||
      phil === 'RELATIONAL_BOX' ||
      phil === 'LA_NUESTRA_ENGANCHE_10' ||
      phil === 'CHRISTMAS_TREE_FLUIDITY' ||
      mentality === 'ATTACKING' ||
      arch === 'ANIMATED_PASIONISTA';
    const b = computeAuraBoost(isHarm);
    return {
      id: 'GOLD_EMERALD_FLAIR',
      icon: '🟡🟢',
      name: 'Gold & Emerald Flair Aura',
      shortName: 'Gold/Emerald Flair',
      accentColor: '#10b981',
      buffSummary:
        '+3.5% Dribbling Skill, Speed Burst & Hero Composure (+1 OVR Max)',
      synergyTargetsText:
        'Synergizes with Relationism / Magic Box & Flair PlayStyles',
      isHarmonized: isHarm,
      rawOvrBoost: b.raw,
      effectiveOvrBoost: b.capped,
      attackAggressionMult: 1.02,
      passingPrecisionMult: 1.02,
      dribbleSpeedMult: isHarm ? 1.035 : 1.02,
      defensiveTackleMult: 1.01,
      staminaRecoveryMult: 1.015,
    };
  }

  if (auraId === 'IRONCLAD_MONOLITH') {
    const isHarm =
      mentality === 'DEFENSIVE' ||
      mentality === 'ULTRA_DEFENSIVE' ||
      mentality === 'BALANCED' ||
      phil === 'LOW_BLOCK_COUNTER' ||
      phil === 'CATENACCIO_MODERNO' ||
      phil === 'ARTIFICIAL_TRANSITION' ||
      arch === 'TAILORED_GAFFER';
    const b = computeAuraBoost(isHarm);
    return {
      id: 'IRONCLAD_MONOLITH',
      icon: '⚫⚪',
      name: 'Black & White Ironclad Aura',
      shortName: 'Ironclad Monolith',
      accentColor: '#e2e8f0',
      buffSummary:
        '+3.5% Defensive Marking, Tackle Grip & GK Composure (+1 OVR Max)',
      synergyTargetsText:
        'Synergizes with Low-Block / Catenaccio & Defensive / Counter',
      isHarmonized: isHarm,
      rawOvrBoost: b.raw,
      effectiveOvrBoost: b.capped,
      attackAggressionMult: 1.01,
      passingPrecisionMult: 1.015,
      dribbleSpeedMult: 1.01,
      defensiveTackleMult: isHarm ? 1.035 : 1.02,
      staminaRecoveryMult: 1.025,
    };
  }

  // SUNSET_TOTAL_FOOTBALL
  const isHarm =
    phil === 'TOTAL_FLUIDITY' ||
    phil === 'INVERTED_REST_DEFENSE' ||
    phil === 'HIGH_LINE_SWEEPER_TRAP' ||
    phil === 'WINGBACK_BOMBARDMENT' ||
    arch === 'VEST_CAP_STRATEGIST' ||
    arch === 'PUFFER_PROFESSOR';
  const auraBoost = computeAuraBoost(isHarm);
  return {
    id: 'SUNSET_TOTAL_FOOTBALL',
    icon: '🟠🟣',
    name: 'Sunset Orange / Purple Total-Football Aura',
    shortName: 'Total-Football Aura',
    accentColor: '#f97316',
    buffSummary:
      '+3.5% Positional Fluidity, Through-Ball Vision & Stamina (+1 OVR Max)',
    synergyTargetsText:
      'Synergizes with Total Fluidity / Inverted Full-Backs',
    isHarmonized: isHarm,
    rawOvrBoost: auraBoost.raw,
    effectiveOvrBoost: auraBoost.capped,
    attackAggressionMult: 1.02,
    passingPrecisionMult: 1.025,
    dribbleSpeedMult: 1.02,
    defensiveTackleMult: 1.015,
    staminaRecoveryMult: isHarm ? 1.035 : 1.02,
  };
}

/**
 * Calculates the balanced 5-Pillar Synergy Breakdown:
 *  - Fresh unupgraded clubs on Matchday 1 receive strictly +1 to +2 EFF OVR (e.g. 72 ➔ 73 or 74 EFF OVR).
 *  - Individual Non-Squad Pillars scaled down ~50% and soft-capped at +8 OVR combined max.
 *  - Underdog Giant-Killer Grit nerfed ~50% to +4–5% and only activates vs >= 8 Base OVR higher rivals.
 */
export function calculateTeamSynergyBreakdown(params: {
  club: ClubData;
  squad?: SquadPlayer[];
  coachArchetype?: CoachArchetype;
  coachMasteryLevel?: number;
  equippedStadiumId?: BuyableStadiumId;
  facilities?: ClubFacilitiesState;
  activeDrillId?: TrainingDrill12Id | null;
  formation?: FormationName;
  philosophy?: TacticalPhilosophyId;
  mentality?: MentalityType;
  kitVariant?: 'HOME' | 'AWAY';
  opponentClub?: ClubData;
  stakeholderOvrBonus?: number;
  mascotState?: ClubMascotState;
}): TeamSynergyBreakdownSpec {
  const {
    club,
    squad,
    coachArchetype,
    coachMasteryLevel = 1,
    equippedStadiumId = 'STAD_HOMETOWN_HERITAGE',
    facilities = DEFAULT_CLUB_FACILITIES,
    activeDrillId = null,
    formation = club.preferredFormation,
    philosophy = club.preferredPhilosophy,
    mentality = 'ATTACKING',
    kitVariant = 'HOME',
    opponentClub,
    stakeholderOvrBonus = 0,
    mascotState,
  } = params;

  const baseClubOvr =
    club.baseOvr || Math.round((club.att + club.mid + club.def) / 3);
  const xi =
    squad && squad.length >= 11
      ? squad.slice(0, 11)
      : generateClubSquad(club).slice(0, 11);
  const currentXiAvgOvr = Math.round(
    xi.reduce(
      (acc, p) =>
        acc +
        (p.rating || baseClubOvr) +
        computePlayerGearBonuses({
          equippedShirtId: p.equippedShirtId,
          equippedBootsId: p.equippedBootsId,
          equippedAccessoryId: p.equippedAccessoryId,
          preferLongSleeve: p.preferLongSleeve,
        }).ovrBonus,
      0,
    ) / Math.max(1, xi.length),
  );

  // ---------------- PILLAR 1: WHOLE-SQUAD & POSITION LINE EARNED UPGRADES (+0 to +14 OVR) ----------------
  const pillar1SquadUpgradeOvr = Math.max(
    0,
    Math.min(
      SYNERGY_BALANCE_CONFIG.maxSquadTrainingUpgradeOvrCap,
      currentXiAvgOvr - baseClubOvr,
    ),
  );

  // ---------------- PILLAR 2: YOUTH ACADEMY SYNERGY (+0 at Start up to +2 OVR Max) ----------------
  const youthGraduatesInXi = xi.filter(
    (p) => Boolean(p.isYouthWonderkid) && !p.isCustomLegend,
  ).length;
  const youthLabLv = Math.max(1, Math.min(5, facilities.youthLabLevel || 1));
  const hasActiveDrill = Boolean(activeDrillId);
  const rawYouthOvr =
    (youthGraduatesInXi >= 3 ? 1.5 : youthGraduatesInXi >= 2 ? 1.0 : youthGraduatesInXi === 1 ? 0.5 : 0) +
    (youthLabLv >= 4 ? 1.0 : youthLabLv >= 2 ? 0.5 : 0) +
    (hasActiveDrill && youthGraduatesInXi >= 2 ? 0.5 : 0);
  const pillar2YouthSynergyOvr = Math.min(
    SYNERGY_BALANCE_CONFIG.youthSynergyMaxOvr,
    Math.floor(rawYouthOvr),
  );
  const youthBonusPct = Number(
    (youthGraduatesInXi * 0.8 + (youthLabLv - 1) * 0.8).toFixed(1),
  );

  // ---------------- PILLAR 3: STADIUM & FACILITY FORTRESS (+0 at Tier 1, +1 Tiers 2–4, +2 Tiers 5–6, +3 Max Tiers 7–8) ----------------
  const stadSpec = getBuyableStadiumSpec(equippedStadiumId);
  const avgFacLv =
    ((facilities.stadiumLevel || 1) +
      (facilities.sportsScienceLevel || 1) +
      (facilities.analyticsSuiteLevel || 1) +
      (facilities.youthLabLevel || 1)) /
    4;
  const stadTierOvr =
    stadSpec.tier <= 1
      ? 0
      : stadSpec.tier <= 4
        ? 1
        : stadSpec.tier <= 6
          ? 2
          : 3;
  const facBonusOvr = avgFacLv >= 4.0 ? 1 : avgFacLv >= 2.5 && stadTierOvr === 0 ? 1 : 0;
  const pillar3StadiumFortressOvr = Math.min(
    SYNERGY_BALANCE_CONFIG.stadiumFortressMaxOvr,
    stadTierOvr + facBonusOvr,
  );
  const stadiumFortressSummary = `${stadSpec.icon} ${stadSpec.shortName} (Tier ${stadSpec.tier} • +${pillar3StadiumFortressOvr} OVR) + Facilities Lv.${avgFacLv.toFixed(1)}`;

  // ---------------- PILLAR 4: KIT / COLOR ELEMENTAL AURA (+0.5 to +1.0 OVR Max) ----------------
  const colorAura = resolveTeamColorKitAura(club, kitVariant, {
    mentality,
    philosophy,
    coachArchetype: coachArchetype || club.coach.archetype,
  });
  const pillar4ColorAuraOvr = colorAura.effectiveOvrBoost;

  // ---------------- PILLAR 5: COACH TACTICAL HARMONY (+0 to +3 OVR Max, Requiring Mastery Lv.2–5) ----------------
  const philSpec =
    TACTICAL_PHILOSOPHIES.find((p) => p.id === philosophy) ||
    TACTICAL_PHILOSOPHIES[0];
  const formationMatchesPhil = philSpec.recommendedFormation === formation;
  const mentalityMatchesPhil = philSpec.defaultMentality === mentality;
  const drillSpec = getTrainingDrill12Spec(activeDrillId);
  const masteryLv = Math.max(1, Math.min(5, coachMasteryLevel));

  let harmonyPct = 36 + (masteryLv - 1) * 9; // 36% at Lv.1 .. 72% at Lv.5
  if (formationMatchesPhil) harmonyPct += 12;
  if (mentalityMatchesPhil) harmonyPct += 6;
  if (colorAura.isHarmonized) harmonyPct += 6;
  if (drillSpec) harmonyPct += 8;
  harmonyPct = Math.max(25, Math.min(100, harmonyPct));

  const isMaxHarmony = harmonyPct >= 90;
  const pillar5CoachHarmonyOvr =
    masteryLv >= 4 && harmonyPct >= 86
      ? 3
      : masteryLv >= 2 && harmonyPct >= 68
        ? 2
        : harmonyPct >= 54
          ? 1
          : 0;

  // ---------------- MASCOT PRE-MATCH ROAR BUFF (+0.5 OVR at Lv.1 up to +2.0 OVR Max at Lv.10 When Energized) ----------------
  const mascotRoarOvr = mascotState
    ? mascotState.isRoarBuffActive && mascotState.energy >= 35
      ? getMascotEvolutionStage(mascotState.level).ovrBonus
      : 0
    : 0;

  // Non-Squad Combined Synergy Bonus: Soft-capped at +8 OVR Max, and +1..+2 on fresh unupgraded start!
  const rawNonSquadSum =
    pillar2YouthSynergyOvr +
    pillar3StadiumFortressOvr +
    pillar4ColorAuraOvr +
    pillar5CoachHarmonyOvr +
    mascotRoarOvr +
    Math.min(1, Math.max(0, stakeholderOvrBonus));

  const isFreshUnupgradedBaseline =
    pillar1SquadUpgradeOvr === 0 &&
    stadSpec.tier <= 1 &&
    masteryLv <= 1 &&
    avgFacLv <= 1.25 &&
    (!mascotState || mascotState.level <= 1) &&
    !activeDrillId;

  const nonSquadSynergyOvr = isFreshUnupgradedBaseline
    ? Math.min(
      SYNERGY_BALANCE_CONFIG.startingUnupgradedMaxOvrBoost,
      Math.max(1, Math.floor(rawNonSquadSum)),
    )
    : Math.min(
      SYNERGY_BALANCE_CONFIG.maxNonSquadSynergyOvrCap,
      Math.round(rawNonSquadSum),
    );

  // Underdog Giant-Killer Grit: ONLY triggers when facing a team >= 8 Base OVR higher, nerfed ~50% to +4–5%!
  const oppBaseOvr = opponentClub ? opponentClub.baseOvr : baseClubOvr;
  const isGiantKillerActive = Boolean(
    opponentClub &&
    oppBaseOvr - baseClubOvr >= SYNERGY_BALANCE_CONFIG.giantKillerMinBaseOvrGap,
  );
  const giantKillerBonusPct = isGiantKillerActive
    ? isMaxHarmony
      ? SYNERGY_BALANCE_CONFIG.giantKillerMaxHarmonyGritPct
      : SYNERGY_BALANCE_CONFIG.giantKillerBaseGritPct
    : 0;

  const totalSynergyBoostOvr = pillar1SquadUpgradeOvr + nonSquadSynergyOvr;
  const effectiveMatchOvr = Math.min(99, baseClubOvr + totalSynergyBoostOvr);

  // Calibrated 60 FPS Pitch Multipliers preserving genuine World Ranking Superpower difficulty!
  const ovrFactor = 0.74 + ((effectiveMatchOvr - 55) / 40) * 0.37; // 55->0.74x, 73->0.906x, 82->0.99x, 90->1.064x, 95->1.11x
  const gkMult = 1 + giantKillerBonusPct / 100;
  const youthMult = 1 + youthBonusPct / 100;

  return {
    baseClubOvr,
    currentXiAvgOvr,
    worldRank: club.worldRank || 98,
    worldTierLabel: club.worldTierLabel || 'Underdog Challenger',
    pillar1SquadUpgradeOvr,
    pillar2YouthSynergyOvr,
    youthGraduatesInXi,
    youthBonusPct,
    pillar3StadiumFortressOvr,
    stadiumFortressSummary,
    pillar4ColorAuraOvr,
    colorAura,
    pillar5CoachHarmonyOvr,
    coachHarmonyPct: harmonyPct,
    isMaxHarmony,
    mascotRoarOvr,
    nonSquadSynergyOvr,
    isGiantKillerActive,
    giantKillerBonusPct,
    totalSynergyBoostOvr,
    effectiveMatchOvr,
    pitchSpeedMult: Number(
      (
        ovrFactor *
        colorAura.dribbleSpeedMult *
        youthMult *
        (isGiantKillerActive ? 1.02 : 1)
      ).toFixed(3),
    ),
    pitchPassMult: Number(
      (
        ovrFactor *
        colorAura.passingPrecisionMult *
        (1 + (harmonyPct - 50) * 0.001)
      ).toFixed(3),
    ),
    pitchShotMult: Number(
      (ovrFactor * colorAura.attackAggressionMult * gkMult).toFixed(3),
    ),
    pitchTackleMult: Number(
      (ovrFactor * colorAura.defensiveTackleMult * gkMult).toFixed(3),
    ),
    pitchStaminaDrainMult: Number(
      Math.max(
        0.65,
        (1 / colorAura.staminaRecoveryMult) * stadSpec.staminaDrainMult,
      ).toFixed(3),
    ),
  };
}

// ============================================================================
// 5-FAMILY TACTICAL COUNTER-SYSTEM & ANTI-META ADAPTATION ENGINE
// ============================================================================

export type TacticalFamilyId = 'POS' | 'PRS' | 'DIR' | 'LOW' | 'INV';

export interface TacticalFamilySpec {
  id: TacticalFamilyId;
  code: TacticalFamilyId;
  icon: string;
  name: string;
  shortName: string;
  hardCounters: [TacticalFamilyId, TacticalFamilyId];
  counteredBy: [TacticalFamilyId, TacticalFamilyId];
  summary: string;
  representativeFormation: FormationName;
  representativePhilosophy: TacticalPhilosophyId;
}

export const TACTICAL_FAMILIES_CATALOG: Record<
  TacticalFamilyId,
  TacticalFamilySpec
> = {
  POS: {
    id: 'POS',
    code: 'POS',
    icon: '🧭',
    name: 'Positional Possession (Juego de Posición & Tiki-Taka)',
    shortName: 'Positional Possession (POS)',
    hardCounters: ['LOW', 'INV'],
    counteredBy: ['PRS', 'DIR'],
    summary:
      'Hard-counters Low-Block (LOW) & Fluid Relationism (INV) by stretching compact blocks and starving drifters of the ball. Countered by High-Pressing (PRS) & Direct Counter-Blitz (DIR).',
    representativeFormation: '4-3-3',
    representativePhilosophy: 'POSITIONAL_PLAY',
  },
  PRS: {
    id: 'PRS',
    code: 'PRS',
    icon: '🔥',
    name: 'High-Octane Pressing (Vertical Counter-Press)',
    shortName: 'High-Octane Press (PRS)',
    hardCounters: ['POS', 'INV'],
    counteredBy: ['DIR', 'LOW'],
    summary:
      'Hard-counters Positional Possession (POS) & Inverted/Relationism (INV) by suffocating short build-up in their own third. Countered by Direct Counter-Blitz (DIR) & Low-Block Fortress (LOW).',
    representativeFormation: '4-2-3-1',
    representativePhilosophy: 'GEGENPRESSING',
  },
  DIR: {
    id: 'DIR',
    code: 'DIR',
    icon: '🚀',
    name: 'Direct Vertical Counter-Blitz (Route-One & 4-2-4 Wing Overload)',
    shortName: 'Direct Counter-Blitz (DIR)',
    hardCounters: ['PRS', 'POS'],
    counteredBy: ['LOW', 'INV'],
    summary:
      'Hard-counters High-Pressing (PRS) & High-Line Possession (POS) by launching instant balls behind their exposed backline. Countered by Deep Low-Block (LOW) & 3-2-5 Rest-Defense (INV).',
    representativeFormation: '4-4-2',
    representativePhilosophy: 'CLASSIC_TWIN_STRIKER_DUO',
  },
  LOW: {
    id: 'LOW',
    code: 'LOW',
    icon: '🧱',
    name: 'Compact Low-Block Fortress (Catenaccio & Park-the-Bus 5-3-2)',
    shortName: 'Low-Block Fortress (LOW)',
    hardCounters: ['DIR', 'PRS'],
    counteredBy: ['POS', 'INV'],
    summary:
      'Hard-counters Direct Counter-Blitz (DIR) & High-Pressing (PRS) by denying space in behind and draining pressers. Countered by Patient Positional Play (POS) & Asymmetric Box Overloads (INV).',
    representativeFormation: '5-3-2',
    representativePhilosophy: 'LOW_BLOCK_COUNTER',
  },
  INV: {
    id: 'INV',
    code: 'INV',
    icon: '🔀',
    name: 'Asymmetric Overloads & Relationism (3-2-5, Magic Box & Enganche)',
    shortName: 'Relationism & Inverted (INV)',
    hardCounters: ['LOW', 'DIR'],
    counteredBy: ['PRS', 'POS'],
    summary:
      'Hard-counters Compact Low-Block (LOW) & Direct Counter-Blitz (DIR) via unpredictable half-space rotations and rest-defense structure. Countered by Gegenpressing (PRS) & Positional Grid (POS).',
    representativeFormation: '4-2-2-2',
    representativePhilosophy: 'RELATIONISM',
  },
};

export function resolveTacticalFamily(
  philosophy?: TacticalPhilosophyId,
  formation?: FormationName,
): TacticalFamilyId {
  switch (philosophy) {
    case 'POSITIONAL_PLAY':
    case 'FALSE_9_OVERLOAD':
    case 'RELATIONAL_BOX':
    case 'DIAMOND_TIKITAKA_CAROUSEL':
    case 'DE_ZERBI_STUDS_BAIT':
    case 'SLOT_VERTICAL_REST_DEFENSE':
    case 'CRUYFF_343_DIAMOND_SWAP':
      return 'POS';
    case 'GEGENPRESSING':
    case 'BIELSA_VERTICAL_PRESS':
    case 'HIGH_LINE_SWEEPER_TRAP':
    case 'MIDFIELD_DIAMOND_PRESS_TRAP':
    case 'IRAOLA_CHAOS_SECOND_BALL':
    case 'SACCHI_25M_COMPACT_ZONE':
    case 'FLICK_HALFWAY_HIGH_LINE':
      return 'PRS';
    case 'ARTIFICIAL_TRANSITION':
    case 'WINGBACK_BOMBARDMENT':
    case 'DEEP_REGISTA_LAUNCHPAD':
    case 'CLASSIC_TWIN_STRIKER_DUO':
    case 'FRONT_FOUR_BLITZKRIEG':
    case 'FERGUSON_FLYING_WINGERS_442':
      return 'DIR';
    case 'LOW_BLOCK_COUNTER':
    case 'CATENACCIO_MODERNO':
    case 'SIMEONE_CHOLISMO_MID_BLOCK':
    case 'MOURINHO_DECOY_TRANSITION_TRAP':
      return 'LOW';
    case 'RELATIONISM':
    case 'INVERTED_REST_DEFENSE':
    case 'TOTAL_FLUIDITY':
    case 'CHRISTMAS_TREE_FLUIDITY':
    case 'LA_NUESTRA_ENGANCHE_10':
    case 'INZAGHI_INTER_CB_ROTATIONS':
    case 'ALONSO_DOUBLE_10_BOX':
    case 'ANCELOTTI_ASYMMETRIC_DIAMOND':
      return 'INV';
    default:
      break;
  }

  switch (formation) {
    case '5-3-2':
    case '5-2-2-1':
      return 'LOW';
    case '4-2-4':
    case '4-4-2':
    case '3-5-2':
    case '3-1-4-2':
      return 'DIR';
    case '3-3-3-1':
    case '3-4-3':
    case '4-2-3-1':
    case '4-4-2-DIA':
      return 'PRS';
    case '4-2-2-2':
    case '3-2-4-1':
    case '4-3-2-1':
    case '4-3-1-2':
      return 'INV';
    default:
      return 'POS';
  }
}

export type TacticalCounterVerdict =
  | 'HARD_COUNTER_ADVANTAGE'
  | 'NEUTRAL_DUEL'
  | 'COUNTERED_BY_RIVAL';

export interface TacticalCounterEvaluation {
  homeFamily: TacticalFamilySpec;
  awayFamily: TacticalFamilySpec;
  verdict: TacticalCounterVerdict;
  badgeText: string;
  detailText: string;
  recommendedCounterFamily: TacticalFamilySpec;
  // Live 60 FPS Engine Multipliers
  homePassCompletionMult: number;
  homeInterceptionMult: number;
  homeShotCreationMult: number;
  homePossessionBreakMult: number;
  predictabilityPenaltyPct: number;
}

export function getHardCounterTacticAndFormation(
  targetPhilosophy: TacticalPhilosophyId,
  targetFormation: FormationName,
): {
  family: TacticalFamilySpec;
  formation: FormationName;
  philosophy: TacticalPhilosophyId;
  mentality: MentalityType;
} {
  const targetFamId = resolveTacticalFamily(targetPhilosophy, targetFormation);
  const targetFam = TACTICAL_FAMILIES_CATALOG[targetFamId];
  const counterFamId = targetFam.counteredBy[0];
  const counterFam = TACTICAL_FAMILIES_CATALOG[counterFamId];
  const philSpec =
    TACTICAL_PHILOSOPHIES.find(
      (p) => p.id === counterFam.representativePhilosophy,
    ) || TACTICAL_PHILOSOPHIES[0];

  return {
    family: counterFam,
    formation: counterFam.representativeFormation,
    philosophy: counterFam.representativePhilosophy,
    mentality: philSpec.defaultMentality,
  };
}

export function evaluateTacticalCounterMatchup(params: {
  homePhilosophy: TacticalPhilosophyId;
  homeFormation: FormationName;
  awayPhilosophy: TacticalPhilosophyId;
  awayFormation: FormationName;
  consecutiveSameTacticCount?: number;
  isCounterLockedByAi?: boolean;
}): TacticalCounterEvaluation {
  const {
    homePhilosophy,
    homeFormation,
    awayPhilosophy,
    awayFormation,
    consecutiveSameTacticCount = 0,
    isCounterLockedByAi = false,
  } = params;

  const homeFamId = resolveTacticalFamily(homePhilosophy, homeFormation);
  const awayFamId = resolveTacticalFamily(awayPhilosophy, awayFormation);
  const homeFamily = TACTICAL_FAMILIES_CATALOG[homeFamId];
  const awayFamily = TACTICAL_FAMILIES_CATALOG[awayFamId];

  const recCounterId = awayFamily.counteredBy[0];
  const recommendedCounterFamily = TACTICAL_FAMILIES_CATALOG[recCounterId];

  // Scouting Decay if spamming exact same formation + tactic for 2+ consecutive matches
  const spamStacks = Math.max(0, consecutiveSameTacticCount - 1);
  const predictabilityPenaltyPct = Math.min(18, spamStacks * 6);
  const decayFactor = 1 - predictabilityPenaltyPct / 100;

  const homeHardCountersAway = homeFamily.hardCounters.includes(awayFamId);
  const awayHardCountersHome =
    isCounterLockedByAi || awayFamily.hardCounters.includes(homeFamId);

  if (homeHardCountersAway && !isCounterLockedByAi) {
    return {
      homeFamily,
      awayFamily,
      verdict: 'HARD_COUNTER_ADVANTAGE',
      badgeText: '🔥 HARD COUNTER ADVANTAGE (+18%)',
      detailText: `${homeFamily.icon} ${homeFamily.shortName} hard-counters Rival ${awayFamily.icon} ${awayFamily.shortName} (+18% Possession Break, +20% Interception & +15% Shot Creation)!`,
      recommendedCounterFamily,
      homePassCompletionMult: Number((1.14 * decayFactor).toFixed(3)),
      homeInterceptionMult: Number((1.2 * decayFactor).toFixed(3)),
      homeShotCreationMult: Number((1.15 * decayFactor).toFixed(3)),
      homePossessionBreakMult: Number((1.18 * decayFactor).toFixed(3)),
      predictabilityPenaltyPct,
    };
  }

  if (awayHardCountersHome) {
    return {
      homeFamily,
      awayFamily,
      verdict: 'COUNTERED_BY_RIVAL',
      badgeText: '⚠️ COUNTERED BY RIVAL (-15% — Switch Tactic!)',
      detailText: `Rival ${awayFamily.icon} ${awayFamily.shortName} counters your ${homeFamily.icon} ${homeFamily.shortName} (-15% Pass Completion & -18% Space Creation). Switch to ${recommendedCounterFamily.icon} ${recommendedCounterFamily.shortName} (${recommendedCounterFamily.representativeFormation}) to break their lock!`,
      recommendedCounterFamily,
      homePassCompletionMult: Number((0.85 * decayFactor).toFixed(3)),
      homeInterceptionMult: Number((0.86 * decayFactor).toFixed(3)),
      homeShotCreationMult: Number((0.82 * decayFactor).toFixed(3)),
      homePossessionBreakMult: Number((0.84 * decayFactor).toFixed(3)),
      predictabilityPenaltyPct,
    };
  }

  return {
    homeFamily,
    awayFamily,
    verdict: 'NEUTRAL_DUEL',
    badgeText: '⚖️ NEUTRAL TACTICAL DUEL',
    detailText: `${homeFamily.icon} ${homeFamily.shortName} vs Rival ${awayFamily.icon} ${awayFamily.shortName}. Tip: Switch to ${recommendedCounterFamily.icon} ${recommendedCounterFamily.shortName} (${recommendedCounterFamily.representativeFormation}) for a +18% Hard-Counter edge!`,
    recommendedCounterFamily,
    homePassCompletionMult: Number((1.0 * decayFactor).toFixed(3)),
    homeInterceptionMult: Number((1.0 * decayFactor).toFixed(3)),
    homeShotCreationMult: Number((1.0 * decayFactor).toFixed(3)),
    homePossessionBreakMult: Number((1.0 * decayFactor).toFixed(3)),
    predictabilityPenaltyPct,
  };
}

// ============================================================================
// 11. CLUB MASCOT COMPANION SYSTEM (50 NON-HUMANOID MASCOTS, 13 RIGS, LV 1–10)
// ============================================================================

export const CLUB_MASCOTS_CATALOG: ClubMascotSpec[] = CLUB_MASCOTS;

export interface ClubMascotState {
  activeMascotId: ClubMascotId;
  unlockedMascotIds: ClubMascotId[];
  level: number; // 1..10
  energy: number; // 0..100%
  bond: number; // 0..100%
  isRoarBuffActive: boolean;
}

export function resolveDefaultMascotForClub(club: ClubData): ClubMascotId {
  return getDefaultMascotForCountry(club.countryCode);
}

export function getClubMascotSpec(id?: ClubMascotId | string): ClubMascotSpec {
  return (
    CLUB_MASCOTS_CATALOG.find((m) => m.id === id) || CLUB_MASCOTS_CATALOG[0]
  );
}

export function getMascotEvolutionStage(level: number): {
  stageNum: 1 | 2 | 3;
  title: string;
  scaleMult: number;
  ovrBonus: number;
} {
  if (level >= 9) {
    return {
      stageNum: 3,
      title: 'Mythic Stadium Legend',
      scaleMult: 1.24,
      ovrBonus: 2.0,
    };
  }
  if (level >= 7) {
    return {
      stageNum: 3,
      title: 'Mythic Stadium Legend',
      scaleMult: 1.2,
      ovrBonus: 1.5,
    };
  }
  if (level >= 4) {
    return {
      stageNum: 2,
      title: 'Stadium Guardian',
      scaleMult: 1.12,
      ovrBonus: 1.0,
    };
  }
  return {
    stageNum: 1,
    title: 'Rookie Mascot Cub',
    scaleMult: 1.0,
    ovrBonus: 0.5,
  };
}

/**
 * Draws all 50 Non-Humanoid Global Club & National Mascots across 13 Distinct Procedural Anatomy Rigs
 * (ZERO humanoid stickman bodies!). Evolves visually from Rookie Cub (Lv 1–3) -> Stadium Guardian (Lv 4–7) -> Mythic Legend (Lv 8–10).
 */
export function drawClubMascotCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  mascotSpec: ClubMascotSpec,
  level: number,
  animTime: number,
  isExcited = false,
) {
  const evo = getMascotEvolutionStage(level);
  ctx.save();
  const rig = mascotSpec.rigType || 'EASTERN_DRAGON';
  const speed = isExcited ? 8.4 : 5.2;
  const hop =
    rig === 'BOUNDING_MARSUPIAL_LEMUR'
      ? Math.abs(Math.sin(animTime * speed * 1.15)) * (isExcited ? 13 : 8)
      : rig === 'ARMORED_ELEPHANT'
        ? Math.abs(Math.sin(animTime * speed * 0.7)) * 3
        : Math.abs(Math.sin(animTime * speed)) * (isExcited ? 8.5 : 4.2);

  ctx.translate(x, y - hop);
  ctx.scale(evo.scaleMult, evo.scaleMult);

  const pCol = mascotSpec.primaryColor;
  const sCol = mascotSpec.secondaryColor;
  const ink = '#020617';
  const pat = mascotSpec.coatPattern || 'NONE';
  const feat = mascotSpec.headFeature || 'NONE';

  // Ground Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 21 + hop * 0.45, 22, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stage 2 & 3 Guardian / Mythic Aura + Species Halo (Solar Disk / Crescent / Checker / Cosmic Rings)
  if (evo.stageNum >= 2 || isExcited || feat === 'COSMIC_RINGS') {
    const auraR = 25 + Math.sin(animTime * 7) * 2.8;
    ctx.strokeStyle =
      feat === 'COSMIC_RINGS' || evo.stageNum === 3 ? '#fbbf24' : '#10b981';
    ctx.lineWidth = evo.stageNum === 3 ? 2.5 : 1.7;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.arc(0, -2, Math.max(6, auraR), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    if (evo.stageNum === 3 || feat === 'COSMIC_RINGS') {
      const orbCount = feat === 'COSMIC_RINGS' ? 5 : 3;
      for (let o = 0; o < orbCount; o++) {
        const ang = animTime * 3.6 + (o * Math.PI * 2) / orbCount;
        const ox = Math.cos(ang) * 29;
        const oy = -3 + Math.sin(ang) * 13;
        ctx.fillStyle = o % 2 === 0 ? '#fbbf24' : '#34d399';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ox, oy, 3.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  // Helper: Draw mini football prop
  const drawMiniBall = (bx: number, by: number, rad = 4.6) => {
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(bx, by, Math.max(2, rad), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(bx, by, Math.max(1, rad * 0.42), 0, Math.PI * 2);
    ctx.fill();
  };

  // ==========================================================================
  // RIG 1: SERPENTINE EASTERN DRAGON / PLUMED QUETZALCOATL / MAORI TANIWHA
  // ==========================================================================
  if (rig === 'EASTERN_DRAGON') {
    const wave1 = Math.sin(animTime * 6) * 5;
    const wave2 = Math.cos(animTime * 6) * 5;

    // Plumed Wings on Quetzalcoatl OR Koru Wave Fins on Taniwha OR Golden Dorsal Spines on Dragon
    ctx.fillStyle = sCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    for (let sp = -18; sp <= 12; sp += 6) {
      const sy = -4 + Math.sin(sp * 0.18 + animTime * 6) * 6;
      ctx.beginPath();
      if (pat === 'KORU_BIOLUM') {
        ctx.arc(sp, sy - 5, 4, 0, Math.PI * 2);
      } else {
        ctx.moveTo(sp - 3, sy);
        ctx.lineTo(sp, sy - (feat === 'PLUMED_SERPENT' ? 11 : 8));
        ctx.lineTo(sp + 3, sy);
        ctx.closePath();
      }
      ctx.fill();
      ctx.stroke();
    }

    if (feat === 'PLUMED_SERPENT') {
      const flap = Math.sin(animTime * 9) * 8;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(-2, -4);
      ctx.quadraticCurveTo(-12, -24 + flap, -22, -14 + flap);
      ctx.lineTo(-8, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Sinuous S-Spine Body
    ctx.strokeStyle = ink;
    ctx.lineWidth = 11.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-24, 10 + wave1);
    ctx.bezierCurveTo(-12, -16 + wave2, 6, 16 - wave1, 16, -8 + wave2 * 0.5);
    ctx.stroke();

    ctx.strokeStyle = pCol;
    ctx.lineWidth = 7.8;
    ctx.stroke();

    ctx.strokeStyle = sCol;
    ctx.lineWidth = 3;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-22, 11 + wave1);
    ctx.bezierCurveTo(-12, -14 + wave2, 6, 17 - wave1, 15, -7 + wave2 * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4 Clawed Legs / Aquatic Flippers
    [-14, -4, 6, 13].forEach((lx, idx) => {
      const ly = idx % 2 === 0 ? 6 : 10;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(lx, ly - 5);
      ctx.lineTo(lx + (idx % 2 === 0 ? -3 : 3), ly + 8);
      ctx.stroke();
      ctx.strokeStyle = sCol;
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    const hx = 18;
    const hy = -10 + wave2 * 0.4;
    ctx.strokeStyle = sCol;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 5);
    ctx.lineTo(hx - 10, hy - 16);
    ctx.moveTo(hx - 6, hy - 11);
    ctx.lineTo(hx - 2, hy - 16);
    ctx.stroke();

    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy - 6);
    ctx.lineTo(hx + 11, hy - 4);
    ctx.lineTo(hx + 9, hy + 3);
    ctx.lineTo(hx - 6, hy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = sCol;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 1);
    ctx.quadraticCurveTo(hx + 18, hy - 8 + wave1, hx + 22, hy - 2);
    ctx.stroke();

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(hx + 2, hy - 2, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // Elemental Orb
    ctx.fillStyle = pat === 'KORU_BIOLUM' ? '#2dd4bf' : '#38bdf8';
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hx + 16, hy + 7 + Math.sin(animTime * 9) * 3, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  // ==========================================================================
  // RIG 2: WINGED FIRE WYVERN / SEA-GRIFFIN / EMBER SALAMANDER
  // ==========================================================================
  else if (rig === 'WINGED_WYVERN') {
    const isSalamander = mascotSpec.id === 'MASCOT_42_FLEMISH_SALAMANDER';
    const isGriffin = feat === 'GRIFFIN_CREST';
    const wingBeat = Math.sin(animTime * 9) * 12;

    // Barbed Tail / Flame Tail
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, 5);
    ctx.quadraticCurveTo(-24, 12, -27, -4 + Math.sin(animTime * 8) * 5);
    ctx.stroke();
    ctx.strokeStyle = pCol;
    ctx.lineWidth = 3.4;
    ctx.stroke();
    // Barbed tail spade
    ctx.fillStyle = sCol;
    ctx.beginPath();
    ctx.moveTo(-27, -4);
    ctx.lineTo(-32, -9);
    ctx.lineTo(-24, -10);
    ctx.closePath();
    ctx.fill();

    if (!isSalamander) {
      // Bat-Membrane Wyvern Wings or Feathered Griffin Wings
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = dir === 1 ? pCol : sCol;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -4);
        ctx.lineTo(dir * 16, -23 + wingBeat * 0.7);
        ctx.lineTo(dir * 27, -10 + wingBeat);
        ctx.quadraticCurveTo(dir * 18, -3 + wingBeat * 0.4, dir * 12, 3);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    } else {
      // Blazing Dorsal Flame Spines on Fire Salamander
      for (let f = -10; f <= 8; f += 5) {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(f - 3, -4);
        ctx.lineTo(f, -14 - Math.abs(Math.sin(animTime * 12 + f)) * 5);
        ctx.lineTo(f + 3, -4);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Two-Legged Wyvern Talons OR 4-Legged Griffin/Salamander Stride
    const stride = Math.sin(animTime * 9) * 5;
    const legs = isSalamander || isGriffin ? [-10, -4, 6, 11] : [-4, 5];
    legs.forEach((lx, i) => {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.moveTo(lx, 6);
      ctx.lineTo(lx + (i % 2 === 0 ? stride : -stride) * 0.6, 17);
      ctx.stroke();
      ctx.strokeStyle = sCol;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    });

    // Scaled / Muscled Body
    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(1, 1, 13, 8.5, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head + Horned Crest / Hooked Griffin Beak + Flame Breath / Sea Spray
    ctx.fillStyle = isGriffin ? '#f8fafc' : pCol;
    ctx.beginPath();
    ctx.arc(13, -8, 6.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isGriffin) {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(18, -10);
      ctx.lineTo(26, -6);
      ctx.lineTo(18, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      // Flame Breath Puff!
      const flameR = 3.5 + Math.abs(Math.sin(animTime * 12)) * 3.5;
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(24, -7, flameR, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(28, -7, flameR * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(15, -9.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    drawMiniBall(17, 13, 4.5);
  }
  // ==========================================================================
  // RIG 3: MANED LION / SAVANNA KING RIG
  // ==========================================================================
  else if (rig === 'MANED_LION') {
    const gallop = Math.sin(animTime * 9) * 6;
    const tailSwish = Math.sin(animTime * 8) * 6;

    // Tufted Lion Tail
    ctx.strokeStyle = pCol;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.quadraticCurveTo(-24, -6 + tailSwish, -25, -13 + tailSwish);
    ctx.stroke();
    ctx.fillStyle = sCol;
    ctx.beginPath();
    ctx.arc(-25, -13 + tailSwish, 3.4, 0, Math.PI * 2);
    ctx.fill();

    // 4 Prowling Lion Legs
    [-11, -5, 7, 12].forEach((lx, i) => {
      const sw = (i % 2 === 0 ? gallop : -gallop) * 0.65;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 5.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lx, 5);
      ctx.lineTo(lx + sw, 17);
      ctx.stroke();
      ctx.strokeStyle = pCol;
      ctx.lineWidth = 3;
      ctx.stroke();
    });

    // Muscular Lion Body
    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(-1, 2, 14.5, 8, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Layered Starburst Royal / Flame Mane
    ctx.fillStyle = sCol;
    ctx.beginPath();
    for (let m = 0; m < 12; m++) {
      const a = (m / 12) * Math.PI * 2 + animTime * 0.6;
      const rad = m % 2 === 0 ? 12.5 : 9.2;
      const mx = 12 + Math.cos(a) * rad;
      const my = -5 + Math.sin(a) * rad;
      if (m === 0) ctx.moveTo(mx, my);
      else ctx.lineTo(mx, my);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lion Face & Muzzle
    ctx.fillStyle = pCol;
    ctx.beginPath();
    ctx.arc(13, -5, 6.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.ellipse(18.5, -3.5, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Royal Crown on Crowned Lions
    if (feat === 'CROWN_TRIPLE') {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(8, -13);
      ctx.lineTo(10, -20);
      ctx.lineTo(13, -15);
      ctx.lineTo(16, -20);
      ctx.lineTo(18, -13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(15.5, -6.5, 1.8, 0, Math.PI * 2);
    ctx.fill();
    drawMiniBall(20, 13, 4.6);
  }
  // ==========================================================================
  // RIG 4: SPOTTED / STRIPED STEALTH FELINE (Jaguar, Tiger, Panther, Cougar, Snow Leopard, Lynx)
  // ==========================================================================
  else if (rig === 'STEALTH_FELINE') {
    const pounce = Math.sin(animTime * 9.5) * 6.5;
    const isSnowLeopard = pat === 'FROST_SPOTS';

    // Long Fluffy Tail (extra thick on Snow Leopard!)
    ctx.strokeStyle = ink;
    ctx.lineWidth = isSnowLeopard ? 6.8 : 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, 1);
    ctx.bezierCurveTo(-24, -2, -28, -12 + pounce * 0.6, -22, -16);
    ctx.stroke();
    ctx.strokeStyle = pCol;
    ctx.lineWidth = isSnowLeopard ? 4.4 : 2.6;
    ctx.stroke();

    // 4 Agile Pouncing Legs
    [-12, -6, 8, 13].forEach((lx, i) => {
      const sw = (i < 2 ? -pounce : pounce) * (i % 2 === 0 ? 0.8 : 0.5);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4.8;
      ctx.beginPath();
      ctx.moveTo(lx, 4);
      ctx.lineTo(lx + sw, 17);
      ctx.stroke();
      ctx.strokeStyle = pCol;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    });

    // Sleek Low-Slung Feline Torso
    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 1.5, 15.5, 7.2, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Coat Markings: Stripes (Tigers) | Rosettes (Jaguar/Lynx) | Frost Spots | 5-Point Black Star Aura
    if (pat === 'STRIPES') {
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2.2;
      [-9, -4, 1, 6].forEach((sx) => {
        ctx.beginPath();
        ctx.moveTo(sx, -5);
        ctx.lineTo(sx - 2, 5);
        ctx.stroke();
      });
    } else if (pat === 'ROSETTES' || pat === 'FROST_SPOTS') {
      ctx.fillStyle = pat === 'FROST_SPOTS' ? '#64748b' : '#0f172a';
      [-8, -2, 4, -5, 2].forEach((sx, i) => {
        ctx.beginPath();
        ctx.arc(sx, -1 + (i % 2) * 4, 1.9, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (pat === 'STAR_COAT') {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, -14, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Feline Head & Ears (Pointed Black Ear Tufts for Lynx!)
    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(14, -5, 6.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(10, -10);
    ctx.lineTo(11, feat === 'LYNX_TUFTS' ? -19 : -15);
    ctx.lineTo(14, -11);
    ctx.moveTo(15, -10);
    ctx.lineTo(17, feat === 'LYNX_TUFTS' ? -19 : -15);
    ctx.lineTo(19, -9);
    ctx.fill();
    ctx.stroke();

    if (feat === 'SOLAR_DISK') {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(14, -17, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(16.5, -6, 1.8, 0, Math.PI * 2);
    ctx.fill();
    drawMiniBall(21, 13, 4.6);
  }
  // ==========================================================================
  // RIG 5: HOWLING CANINE / CAPITOLINE WOLF / STEPPE WOLF / CHARRÚA HOUND
  // ==========================================================================
  else if (rig === 'HOWLING_CANINE') {
    const stride = Math.sin(animTime * 8.5) * 5.5;

    // Lunar Crescent or Sun Halo behind Canine
    if (feat === 'CRESCENT_AURA' || feat === 'SOLAR_DISK') {
      ctx.fillStyle = feat === 'CRESCENT_AURA' ? '#ef4444' : '#fbbf24';
      ctx.beginPath();
      ctx.arc(-6, -14, 6.5, 0, Math.PI * 2);
      ctx.fill();
      if (feat === 'CRESCENT_AURA') {
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(-3.5, -15, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Bushy Wolf Tail
    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(-18, -2 + Math.sin(animTime * 7) * 3, 8, 3.8, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    [-10, -5, 7, 12].forEach((lx, i) => {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lx, 5);
      ctx.lineTo(lx + (i % 2 === 0 ? stride : -stride) * 0.6, 17);
      ctx.stroke();
      ctx.strokeStyle = pCol;
      ctx.lineWidth = 2.6;
      ctx.stroke();
    });

    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 14, 7.8, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Wolf Neck, Pointed Ears & Extended Howling Snout
    ctx.beginPath();
    ctx.arc(13, -6, 6.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Pointed Lupine Snout
    ctx.fillStyle = sCol;
    ctx.beginPath();
    ctx.moveTo(16, -8);
    ctx.lineTo(25, -6);
    ctx.lineTo(17, -2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Pointed Wolf Ears
    ctx.fillStyle = pCol;
    ctx.beginPath();
    ctx.moveTo(9, -11);
    ctx.lineTo(11, -19);
    ctx.lineTo(14, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(15, -7, 1.7, 0, Math.PI * 2);
    ctx.fill();
    drawMiniBall(20, 13, 4.5);
  }
  // ==========================================================================
  // RIG 6: NINE-TAILED CELESTIAL KITSUNE SPIRIT RIG
  // ==========================================================================
  else if (rig === 'NINE_TAILED_KITSUNE') {
    const tailCount = evo.stageNum === 3 ? 9 : evo.stageNum === 2 ? 7 : 5;
    for (let tIdx = 0; tIdx < tailCount; tIdx++) {
      const spread = (tIdx - (tailCount - 1) / 2) * 0.23;
      const sway = Math.sin(animTime * 6 + tIdx) * 0.12;
      ctx.save();
      ctx.translate(-10, 2);
      ctx.rotate(-0.8 + spread + sway);
      ctx.fillStyle = tIdx % 2 === 0 ? pCol : sCol;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(-10, 0, 11.5, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(-18.5, 0, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const stride = Math.sin(animTime * 9) * 5;
    [-9, -4, 7, 11].forEach((lx, i) => {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lx, 5);
      ctx.lineTo(lx + (i % 2 === 0 ? -stride : stride) * 0.5, 17);
      ctx.stroke();
    });

    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 13.5, 7.2, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(13, -5, 6.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(16, -6);
    ctx.lineTo(23, -3);
    ctx.lineTo(15, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = sCol;
    ctx.beginPath();
    ctx.moveTo(9, -10);
    ctx.lineTo(11, -20);
    ctx.lineTo(15, -11);
    ctx.moveTo(14, -10);
    ctx.lineTo(18, -19);
    ctx.lineTo(19, -9);
    ctx.fill();
    ctx.stroke();
  }
  // ==========================================================================
  // RIG 7: SOARING RAPTOR / CONDOR / EAGLE / HORUS / GARUDA / SIMURGH RIG
  // ==========================================================================
  else if (rig === 'SOARING_RAPTOR') {
    const wingFlap = Math.sin(animTime * 9.5) * 14;
    const isSimurgh = pat === 'PEACOCK_PLUME';

    // Tail Plumes (Extra Long Iridescent Peacock Streamers for Persian Simurgh!)
    const tailLen = isSimurgh ? 27 : 15;
    for (let tf = -1; tf <= 1; tf++) {
      ctx.fillStyle = tf === 0 ? '#fbbf24' : sCol;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-6, 4);
      ctx.quadraticCurveTo(
        -16,
        8 + tf * 5,
        -6 - tailLen,
        12 + tf * 7 + Math.sin(animTime * 8 + tf) * 3,
      );
      ctx.lineTo(-10, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Wide Articulated Feather Wingspan
    [-1, 1].forEach((dir) => {
      ctx.fillStyle = pCol;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.quadraticCurveTo(
        dir * 16,
        -21 + wingFlap * 0.8,
        dir * 28,
        -12 + wingFlap,
      );
      ctx.lineTo(dir * 19, 2 + wingFlap * 0.4);
      ctx.lineTo(dir * 11, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = sCol;
      ctx.beginPath();
      ctx.moveTo(dir * 14, -10 + wingFlap * 0.6);
      ctx.lineTo(dir * 26, -10 + wingFlap);
      ctx.lineTo(dir * 18, 1 + wingFlap * 0.4);
      ctx.closePath();
      ctx.fill();
    });

    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(2, 0, 10, 12, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // White Head on Bald Eagle / Condor
    const whiteHead =
      mascotSpec.id === 'MASCOT_03_ANDEAN_CONDOR' ||
      mascotSpec.id === 'MASCOT_29_LIBERTY_EAGLE';
    ctx.fillStyle = whiteHead ? '#f8fafc' : pCol;
    ctx.beginPath();
    ctx.arc(6, -12, 6.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (feat === 'SOLAR_DISK') {
      ctx.fillStyle = '#fbbf24';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(6, -21, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Hooked Raptor Beak
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.moveTo(12, -14);
    ctx.lineTo(20, -11);
    ctx.lineTo(12, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(8.5, -13, 1.6, 0, Math.PI * 2);
    ctx.fill();

    drawMiniBall(3, 14, 5.2);
  }
  // ==========================================================================
  // RIG 8: TROPICAL TOUCAN / CARIBBEAN HUMMINGBIRD / GALLIC SUN ROOSTER RIG
  // ==========================================================================
  else if (rig === 'TROPICAL_AVIAN') {
    const isHummingbird = feat === 'HUMMINGBIRD_BEAK';
    const isToucan = feat === 'TOUCAN_BILL';
    const wingSpeed = isHummingbird ? 28 : 10;
    const flap = Math.sin(animTime * wingSpeed) * 12;

    // Tail Feathers (Twin Long Streamers on Doctor-Bird Hummingbird | Arching Sickle Tail on Gallic Rooster)
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    if (isHummingbird) {
      ctx.strokeStyle = '#064e3b';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-6, 3);
      ctx.quadraticCurveTo(-20, 12, -30, 18 + Math.sin(animTime * 9) * 3);
      ctx.moveTo(-6, 5);
      ctx.quadraticCurveTo(-18, 16, -28, 23 - Math.sin(animTime * 9) * 3);
      ctx.stroke();
    } else {
      [-4, 0, 4].forEach((ty) => {
        ctx.fillStyle = ty === 0 ? '#fbbf24' : sCol;
        ctx.beginPath();
        ctx.ellipse(-15, -4 + ty, 9, 3.2, -0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    }

    // Wings
    ctx.fillStyle = isHummingbird ? 'rgba(52, 211, 153, 0.85)' : sCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(-3, -4 + flap * 0.4, 12, 5.5, -0.5 + flap * 0.03, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Plump Avian Chest
    ctx.fillStyle = pCol;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(1, 1, 9.5, 10.5, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.arc(7, -10, 6.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isToucan) {
      // Oversized Vibrant Rainbow Curved Toucan Bill!
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(11, -14);
      ctx.quadraticCurveTo(28, -14, 27, -5);
      ctx.lineTo(11, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(24, -8, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (isHummingbird) {
      // Long Needle Nectar Beak
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(13, -10);
      ctx.lineTo(28, -12);
      ctx.stroke();
    } else {
      // Crimson Gallic Rooster Comb & Wattle
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.moveTo(3, -15);
      ctx.lineTo(6, -23);
      ctx.lineTo(9, -17);
      ctx.lineTo(12, -22);
      ctx.lineTo(12, -15);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(13, -11);
      ctx.lineTo(20, -9);
      ctx.lineTo(13, -7);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(8.5, -11, 1.8, 0, Math.PI * 2);
    ctx.fill();
    drawMiniBall(14, 13, 4.5);
  }
  // ==========================================================================
  // RIG 9: ARMORED TUSKER ELEPHANT / SIAM ROYAL WAR-ELEPHANT (Chang Suek)
  // ==========================================================================
  else if (rig === 'ARMORED_ELEPHANT') {
    const stomp = Math.sin(animTime * 6) * 3.5;
    const trunkWave = Math.sin(animTime * 7) * 7;

    // Ground-Stomp Shockwave Ring!
    ctx.strokeStyle = sCol;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(2, 18, 22 + Math.abs(stomp) * 2, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 4 Pillar Elephant Legs
    [-12, -5, 6, 12].forEach((lx, i) => {
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2;
      const ly = 5 + (i % 2 === 0 ? stomp * 0.4 : -stomp * 0.4);
      ctx.beginPath();
      ctx.roundRect(lx - 3.2, ly, 6.4, 13, 2);
      ctx.fill();
      ctx.stroke();
    });

    // Massive Elephant Barrel Body + Royal Caparison Blanket
    ctx.fillStyle = '#64748b';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(-1, 1, 16.5, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Ornate Cloth Caparison in Nation Colors
    ctx.fillStyle = pCol;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.roundRect(-10, -8, 17, 12, 3);
    ctx.fill();
    ctx.stroke();

    // Large Flapping Ear
    ctx.fillStyle = '#475569';
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(9, -4, 6.5, 8.5, -0.2 + stomp * 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Elephant Head & Swinging Trunk Tossing Football!
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(15, -5, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Swinging Prehensile Trunk
    ctx.strokeStyle = ink;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(20, -4);
    ctx.quadraticCurveTo(27, -2, 26, -12 + trunkWave * 0.6);
    ctx.stroke();
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 3.8;
    ctx.stroke();

    // Twin Curved Ivory Tusks!
    ctx.strokeStyle = '#fefce8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(18, 0);
    ctx.quadraticCurveTo(25, 3, 28, -4);
    ctx.stroke();

    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(17, -7, 1.8, 0, Math.PI * 2);
    ctx.fill();

    drawMiniBall(26, -18 + trunkWave * 0.6, 4.4);
  }
  // ==========================================================================
  // RIG 10: ANTLERED STAG / SPIRAL UNICORN / IBEX / ORYX / SPRINGBOK / VICUÑA
  // ==========================================================================
  else if (rig === 'HORNED_UNGULATE') {
    const gallop = Math.sin(animTime * 9.5) * 6.5;

    // Graceful 4-Legged Gallop
    [-11, -6, 7, 12].forEach((lx, i) => {
      const sw = (i % 2 === 0 ? gallop : -gallop) * 0.7;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 4.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lx, 4);
      ctx.lineTo(lx + sw, 17);
      ctx.stroke();
      ctx.strokeStyle = pCol;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    });

    // Sleek Ungulate Body + Upright Neck
    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-1, 2, 13.5, 7.2, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tall Graceful Neck (extra tall on Andean Vicuña!)
    const neckTopY = feat === 'VICUNA_SUN' ? -14 : -10;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(8, 0);
    ctx.lineTo(13, neckTopY);
    ctx.stroke();
    ctx.strokeStyle = pCol;
    ctx.lineWidth = 5;
    ctx.stroke();

    // Head
    ctx.fillStyle = pCol;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(15, neckTopY - 1, 6.2, 4.5, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Species-Accurate Horns / Antlers!
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2.5;
    if (feat === 'SPIRAL_HORN') {
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(16, neckTopY - 4);
      ctx.lineTo(27, neckTopY - 15);
      ctx.lineTo(19, neckTopY - 1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (feat === 'STAG_ANTLERS') {
      // Towering Branched Royal Antlers
      ctx.beginPath();
      ctx.moveTo(13, neckTopY - 4);
      ctx.lineTo(7, neckTopY - 16);
      ctx.moveTo(10, neckTopY - 10);
      ctx.lineTo(15, neckTopY - 16);
      ctx.moveTo(9, neckTopY - 13);
      ctx.lineTo(4, neckTopY - 14);
      ctx.stroke();
    } else if (feat === 'IBEX_HORNS') {
      // Heavy Ridged Backward-Sweeping Alpine Ibex Horns
      ctx.beginPath();
      ctx.arc(6, neckTopY - 5, 9, -Math.PI * 0.85, -0.1);
      ctx.stroke();
    } else if (feat === 'ORYX_HORNS') {
      // Twin Long Straight Swept-Back Scimitar Horns
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(13, neckTopY - 4);
      ctx.lineTo(-4, neckTopY - 15);
      ctx.moveTo(15, neckTopY - 4);
      ctx.lineTo(0, neckTopY - 13);
      ctx.stroke();
    } else if (feat === 'SPRINGBOK_HORNS') {
      // Curved Lyre Antelope Horns
      ctx.strokeStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(11, neckTopY - 4);
      ctx.quadraticCurveTo(13, neckTopY - 12, 8, neckTopY - 14);
      ctx.moveTo(13, neckTopY - 4);
      ctx.quadraticCurveTo(15, neckTopY - 12, 10, neckTopY - 15);
      ctx.stroke();
    } else if (feat === 'VICUNA_SUN') {
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(13, neckTopY - 10, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#020617';
    ctx.beginPath();
    ctx.arc(16.5, neckTopY - 1.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
    drawMiniBall(20, 13, 4.4);
  }
  // ==========================================================================
  // RIG 11: CHARGING MATADOR BULL / URSINE AURORA POLAR BEAR RIG
  // ==========================================================================
  else if (rig === 'CHARGING_BULL_BEAR') {
    const isBear = feat === 'FROST_BEAR';
    const charge = Math.sin(animTime * 9) * 5.5;

    [-11, -5, 7, 12].forEach((lx, i) => {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 6.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(lx, 5);
      ctx.lineTo(lx + (i % 2 === 0 ? charge : -charge) * 0.65, 17);
      ctx.stroke();
      ctx.strokeStyle = pCol;
      ctx.lineWidth = 3.6;
      ctx.stroke();
    });

    // Heavy Muscular Barrel
    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, 2, 16, 9.8, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.arc(14, -4, 7.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isBear) {
      // Rounded Polar Bear Ears + Frost Crystal Breath
      ctx.beginPath();
      ctx.arc(10, -11, 2.8, 0, Math.PI * 2);
      ctx.arc(16, -11, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(24, -4, 3 + Math.abs(Math.sin(animTime * 8)) * 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Forward-Curved Matador Bull Horns + Brass Nose Ring
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(13, -10);
      ctx.quadraticCurveTo(18, -20, 25, -14);
      ctx.stroke();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(22, -1, 2.5, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = isBear ? '#020617' : '#fef08a';
    ctx.beginPath();
    ctx.arc(16.5, -5.5, 1.7, 0, Math.PI * 2);
    ctx.fill();
    drawMiniBall(21, 13, 4.6);
  }
  // ==========================================================================
  // RIG 12: BOUNDING BOXING KANGAROO / ACROBATIC RING-TAILED SPIRIT LEMUR
  // ==========================================================================
  else if (rig === 'BOUNDING_MARSUPIAL_LEMUR') {
    const isLemur = pat === 'RING_TAIL';
    const stride = Math.sin(animTime * 9.5) * 5;

    if (isLemur) {
      // Iconic Tall Black-and-White Striped Ringed Lemur Tail!
      for (let seg = 0; seg < 7; seg++) {
        const tx = -10 - seg * 2.2;
        const ty = 4 - seg * 3.4 + Math.sin(animTime * 8 + seg * 0.5) * 2;
        ctx.fillStyle = seg % 2 === 0 ? '#ffffff' : '#0f172a';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(tx, ty, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else {
      // Muscular Kangaroo Counter-Balance Tail
      ctx.strokeStyle = ink;
      ctx.lineWidth = 6.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-8, 8);
      ctx.quadraticCurveTo(-22, 14, -26, 4 + Math.sin(animTime * 7) * 4);
      ctx.stroke();
      ctx.strokeStyle = pCol;
      ctx.lineWidth = 3.8;
      ctx.stroke();
    }

    // Springy Hind Legs
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4.8;
    ctx.beginPath();
    ctx.moveTo(-3, 8);
    ctx.lineTo(-7, 17);
    ctx.lineTo(2, 18);
    ctx.moveTo(3, 8);
    ctx.lineTo(1, 17);
    ctx.lineTo(10, 18);
    ctx.stroke();

    ctx.fillStyle = pCol;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 9.5, 10.5, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(6, -10, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (isLemur) {
      // Golden Lemur Eyes & White Mask
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(8, -11, 2.2, 0, Math.PI * 2);
      ctx.fill();
      drawMiniBall(16, -4 + stride * 0.6, 4.5);
    } else {
      // Tall Kangaroo Ears & Red Boxing Gloves!
      ctx.fillStyle = pCol;
      ctx.beginPath();
      ctx.moveTo(3, -15);
      ctx.lineTo(1, -24);
      ctx.lineTo(6, -16);
      ctx.moveTo(7, -15);
      ctx.lineTo(9, -24);
      ctx.lineTo(11, -15);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(13, -3 + stride * 0.4, 4, 0, Math.PI * 2);
      ctx.arc(16, -7 - stride * 0.4, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
  // ==========================================================================
  // RIG 13: WINGED PEGASUS / HYDRO REEF MANTA-SHARK / COSMIC STARBALL CHIMERA
  // ==========================================================================
  else {
    const isMarine = feat === 'MARINE_FIN';
    const isCosmic = feat === 'COSMIC_RINGS';
    const wingBeat = Math.sin(animTime * 8.5) * 11;

    if (isMarine) {
      // Hydro-Gliding Pacific Manta-Shark with Wide Pectoral Wings, Dorsal Fin & Water Swirl
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, 14, 20, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();

      // Wide Diamond Manta Fins
      ctx.fillStyle = pCol;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(18, -1);
      ctx.quadraticCurveTo(2, -20 + wingBeat * 0.6, -18, -4);
      ctx.lineTo(-27, -2 + Math.sin(animTime * 9) * 4);
      ctx.lineTo(-16, 4);
      ctx.quadraticCurveTo(2, 15 - wingBeat * 0.4, 18, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Shark Dorsal Fin
      ctx.fillStyle = sCol;
      ctx.beginPath();
      ctx.moveTo(-2, -6);
      ctx.lineTo(-8, -18);
      ctx.lineTo(5, -6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(12, -2, 1.8, 0, Math.PI * 2);
      ctx.fill();
      drawMiniBall(22, 6, 4.4);
    } else if (isCosmic) {
      // Cosmic Starball Phoenix-Chimera Orbiting Dual Golden Gyroscopic Football Rings!
      ctx.save();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.4;
      ctx.rotate(Math.sin(animTime * 2.5) * 0.35);
      ctx.beginPath();
      ctx.ellipse(0, -2, 28, 9, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#34d399';
      ctx.beginPath();
      ctx.ellipse(0, -2, 28, 9, -0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Radiant Starlight Phoenix Wings & Core
      [-1, 1].forEach((dir) => {
        ctx.fillStyle = dir === 1 ? '#fbbf24' : '#10b981';
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.quadraticCurveTo(dir * 18, -24 + wingBeat, dir * 28, -10 + wingBeat);
        ctx.lineTo(dir * 14, 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      drawMiniBall(0, -3, 8.5);
    } else {
      // Winged Aegean Pegasus Stallion Soaring on Clouds!
      ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
      ctx.beginPath();
      ctx.arc(-8, 15, 7, 0, Math.PI * 2);
      ctx.arc(2, 16, 8, 0, Math.PI * 2);
      ctx.arc(12, 15, 6.5, 0, Math.PI * 2);
      ctx.fill();

      const gallop = Math.sin(animTime * 9) * 6;
      [-10, -5, 7, 12].forEach((lx, i) => {
        ctx.strokeStyle = ink;
        ctx.lineWidth = 4.4;
        ctx.beginPath();
        ctx.moveTo(lx, 4);
        ctx.lineTo(lx + (i % 2 === 0 ? gallop : -gallop) * 0.6, 15);
        ctx.stroke();
        ctx.strokeStyle = pCol;
        ctx.lineWidth = 2.4;
        ctx.stroke();
      });

      ctx.fillStyle = pCol;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 1, 14, 7.5, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Feathered Pegasus Wings
      ctx.fillStyle = sCol;
      ctx.beginPath();
      ctx.moveTo(-2, -2);
      ctx.quadraticCurveTo(-12, -24 + wingBeat * 0.8, -24, -14 + wingBeat);
      ctx.lineTo(-8, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Stallion Neck & Head
      ctx.fillStyle = pCol;
      ctx.beginPath();
      ctx.arc(13, -8, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(15, -9, 1.6, 0, Math.PI * 2);
      ctx.fill();
      drawMiniBall(20, 11, 4.4);
    }
  }

  ctx.restore();
}

// ============================================================================
// 12. "⭐ BECOME A LEGEND" CUSTOM STICKMAN PLAYER CAREER SYSTEM
// ============================================================================

export type LegendArchetypeId =
  | 'CLINICAL_POACHER'
  | 'MAESTRO_10'
  | 'BOX_TO_BOX_TITAN'
  | 'WING_WIZARD'
  | 'IRON_WALL_CB'
  | 'CAT_REFLEX_GK';

export type LegendBootColorId =
  | 'GOLD_PREDATOR'
  | 'ELECTRIC_EMERALD'
  | 'CRIMSON_NITRO'
  | 'CYBER_WHITE';

export type LegendHairStyleId =
  | 'SPIKY_PRO'
  | 'HEADBAND_CAPTAIN'
  | 'SAMBA_CURLS'
  | 'BUZZ_AERO';

export interface LegendArchetypeSpec {
  id: LegendArchetypeId;
  icon: string;
  name: string;
  defaultPosition: PositionRole;
  description: string;
  baseStats: {
    pace: number;
    shooting: number;
    passing: number;
    dribbling: number;
    tackling: number;
    stamina: number;
  };
  defaultPlayStyles: [PlayStyleTraitId, PlayStyleTraitId, PlayStyleTraitId];
}

export const LEGEND_ARCHETYPES_CATALOG: LegendArchetypeSpec[] = [
  {
    id: 'CLINICAL_POACHER',
    icon: '🎯',
    name: 'Clinical #9 Poacher',
    defaultPosition: 'FWD',
    description: 'Lethal box finisher with explosive off-the-shoulder sprints and top-bins power.',
    baseStats: { pace: 65, shooting: 65, passing: 65, dribbling: 65, tackling: 65, stamina: 65 },
    defaultPlayStyles: ['CANNON_SHOT', 'FWD_FOX_IN_THE_BOX', 'SPEED_DEMON'],
  },
  {
    id: 'MAESTRO_10',
    icon: '🪄',
    name: 'Maestro #10 Playmaker',
    defaultPosition: 'MID',
    description: 'Visionary Enganche #10 who threads laser through-balls and curls 25-yard free-kicks.',
    baseStats: { pace: 65, shooting: 65, passing: 65, dribbling: 65, tackling: 65, stamina: 65 },
    defaultPlayStyles: ['TIKI_TAKA_MAESTRO', 'MID_THREAD_NEEDLE', 'MID_ENGANCHE_CREATOR'],
  },
  {
    id: 'BOX_TO_BOX_TITAN',
    icon: '🔋',
    name: 'Box-to-Box Midfield Titan',
    defaultPosition: 'MID',
    description: 'Relentless 90-minute engine dominating both penalty boxes with tackles and screamers.',
    baseStats: { pace: 65, shooting: 65, passing: 65, dribbling: 65, tackling: 65, stamina: 65 },
    defaultPlayStyles: ['MID_BOX_TO_BOX_ENGINE', 'MID_BALL_WINNING_DESTROYER', 'MID_SCREAMER'],
  },
  {
    id: 'WING_WIZARD',
    icon: '⚡',
    name: 'Joga Bonito Wing Wizard',
    defaultPosition: 'FWD',
    description: 'Blistering touchline speedster who cuts inside for far-post curlers and nutmegs.',
    baseStats: { pace: 65, shooting: 65, passing: 65, dribbling: 65, tackling: 65, stamina: 65 },
    defaultPlayStyles: ['SPEED_DEMON', 'FWD_FLAIR_DRIBBLER', 'FWD_CUT_INSIDE_WINGER'],
  },
  {
    id: 'IRON_WALL_CB',
    icon: '🧱',
    name: 'Iron Wall Center-Back',
    defaultPosition: 'DEF',
    description: 'Commanding backline captain with surgical slide tackles, aerial headers, and QB passes.',
    baseStats: { pace: 65, shooting: 65, passing: 65, dribbling: 65, tackling: 65, stamina: 65 },
    defaultPlayStyles: ['BRICK_WALL', 'DEF_SLIDE_SURGEON', 'DEF_AERIAL_FORTRESS'],
  },
  {
    id: 'CAT_REFLEX_GK',
    icon: '🧤',
    name: 'Cat-Reflex Sweeper Keeper',
    defaultPosition: 'GK',
    description: 'Acrobatic shot-stopper with Penalty Psychic intuition and 60-yard counter throws.',
    baseStats: { pace: 65, shooting: 65, passing: 65, dribbling: 65, tackling: 65, stamina: 65 },
    defaultPlayStyles: ['PENALTY_PSYCHIC', 'GK_CAT_REFLEXES', 'GK_SWEEPER_KEEPER'],
  },
];

export interface CustomLegendProfile {
  isEnabled: boolean;
  firstName: string;
  lastName: string;
  nationalityCode: string;
  position: PositionRole;
  positionMasteryXp?: Record<PositionRole, number>; // 0..100% per position (FWD, MID, DEF, GK)
  shirtNumber: number;
  archetype: LegendArchetypeId;
  hairStyle: LegendHairStyleId;
  hairColor: string;
  skinColor: string;
  bootColor: LegendBootColorId;
  hasCaptainArmband: boolean;
  celebrationId: GoalCelebrationId;
  equippedShirtId?: OutfitItemId;
  equippedBootsId?: OutfitItemId;
  equippedAccessoryId?: OutfitItemId;
  preferLongSleeve?: boolean;
  // Career Progression
  level: number; // 1..50
  xp: number;
  skillPoints: number;
  careerMatches: number;
  careerGoals: number;
  careerAssists: number;
  careerMotm: number;
  careerCleanSheets: number;
  // Core 6 Attributes (Starts strictly at 65 across all 6 stats!)
  pace: number;
  shooting: number;
  passing: number;
  dribbling: number;
  tackling: number;
  staminaCapacity: number;
  currentStamina: number;
  injuryType: PlayerInjuryType;
  injuryDaysRemaining: number;
  playStyles: [PlayStyleTraitId, PlayStyleTraitId, PlayStyleTraitId];
  relationships?: {
    boss: number; // 0..100
    teammates: number; // 0..100
    fans: number; // 0..100
    lifestyle: number; // 0..100
  };
}

export function evaluateLegendRelationships(
  legend: CustomLegendProfile,
  isCompetitive: boolean,
): {
  boss: number;
  teammates: number;
  fans: number;
  lifestyle: number;
  benchedByBoss: boolean;
  passingPenaltyPct: number;
  merchBonusCr: number;
  statusTag: string;
} {
  const rel = legend.relationships || {
    boss: 62,
    teammates: 62,
    fans: 58,
    lifestyle: 55,
  };
  const benchedByBoss = isCompetitive && rel.boss < 30;
  const passingPenaltyPct = isCompetitive && rel.teammates < 30 ? -6 : 0;
  const merchBonusCr = rel.fans >= 80 ? 200 : rel.fans >= 65 ? 100 : 0;
  const statusTag = benchedByBoss
    ? '⚠️ Boss Doghouse (Benched in Comp)'
    : passingPenaltyPct < 0
      ? '⚡ Teammate Freeze-Out (-6% Pass)'
      : merchBonusCr >= 200
        ? '🌟 Fan Icon (+200 CR Merch)'
        : '✅ Balanced Pro Life';
  return {
    boss: rel.boss,
    teammates: rel.teammates,
    fans: rel.fans,
    lifestyle: rel.lifestyle,
    benchedByBoss,
    passingPenaltyPct,
    merchBonusCr,
    statusTag,
  };
}

export const DEFAULT_CUSTOM_LEGEND: CustomLegendProfile = {
  isEnabled: true,
  firstName: 'Leo',
  lastName: 'Vanguard',
  nationalityCode: 'VIE',
  position: 'FWD',
  positionMasteryXp: {
    FWD: 25,
    MID: 0,
    DEF: 0,
    GK: 0,
  },
  shirtNumber: 10,
  archetype: 'CLINICAL_POACHER',
  hairStyle: 'HEADBAND_CAPTAIN',
  hairColor: '#0f172a',
  skinColor: '#fcd34d',
  bootColor: 'GOLD_PREDATOR',
  hasCaptainArmband: true,
  celebrationId: 'CEL_001',
  equippedShirtId: 'SHIRT_01_CLASSIC_SHORT',
  equippedBootsId: 'BOOTS_01_HERITAGE_BLACK',
  equippedAccessoryId: 'ACC_01_NONE',
  preferLongSleeve: false,
  level: 1,
  xp: 0,
  skillPoints: 2,
  careerMatches: 0,
  careerGoals: 0,
  careerAssists: 0,
  careerMotm: 0,
  careerCleanSheets: 0,
  pace: 65,
  shooting: 65,
  passing: 65,
  dribbling: 65,
  tackling: 65,
  staminaCapacity: 65,
  currentStamina: 100,
  injuryType: 'NONE',
  injuryDaysRemaining: 0,
  playStyles: ['CANNON_SHOT', 'FWD_FOX_IN_THE_BOX', 'SPEED_DEMON'],
  relationships: {
    boss: 62,
    teammates: 62,
    fans: 58,
    lifestyle: 55,
  },
};

export function computeLegendOverall(leg: CustomLegendProfile): number {
  const gearBonus = computePlayerGearBonuses({
    equippedShirtId: leg.equippedShirtId,
    equippedBootsId: leg.equippedBootsId,
    equippedAccessoryId: leg.equippedAccessoryId,
    preferLongSleeve: leg.preferLongSleeve,
  }).ovrBonus;
  const posXp = leg.positionMasteryXp?.[leg.position] || 0;
  const masteryBonus = posXp >= 100 ? 2 : posXp >= 60 ? 1 : 0;

  const baseLegendOvr = (() => {
    if (leg.position === 'GK') {
      return Math.min(
        99,
        Math.max(
          55,
          Math.round(
            leg.tackling * 0.42 +
            leg.passing * 0.22 +
            leg.pace * 0.18 +
            leg.staminaCapacity * 0.18,
          ),
        ),
      );
    }
    if (leg.position === 'DEF') {
      return Math.min(
        99,
        Math.max(
          55,
          Math.round(
            leg.tackling * 0.42 +
            leg.pace * 0.22 +
            leg.passing * 0.18 +
            leg.staminaCapacity * 0.18,
          ),
        ),
      );
    }
    if (leg.position === 'MID') {
      return Math.min(
        99,
        Math.max(
          55,
          Math.round(
            leg.passing * 0.34 +
            leg.dribbling * 0.24 +
            leg.shooting * 0.16 +
            leg.pace * 0.14 +
            leg.tackling * 0.12,
          ),
        ),
      );
    }
    return Math.min(
      99,
      Math.max(
        55,
        Math.round(
          leg.shooting * 0.38 +
          leg.pace * 0.26 +
          leg.dribbling * 0.22 +
          leg.passing * 0.14,
        ),
      ),
    );
  })();

  return Math.min(99, baseLegendOvr + gearBonus + masteryBonus);
}

export function buildLegendSquadPlayer(
  leg: CustomLegendProfile,
  clubId: string,
): SquadPlayer {
  const ovr = computeLegendOverall(leg);
  const fn = (leg.firstName || 'Google').trim();
  const ln = (leg.lastName || 'Playground').trim();
  const fullName = `${fn} ${ln}`.trim();
  const firstG = Array.from(fn)[0] || 'G';
  const initChar = /^[a-z]/.test(firstG) ? firstG.toUpperCase() : firstG;
  const isCjk = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(firstG);
  const shortName = isCjk ? `★ ${fullName}` : `★ ${initChar}. ${ln}`.trim();

  // PlayStyle Slot Unlock Rules: Slot 1 at 65 OVR, Slot 2 unlocks at 75 OVR, Slot 3 unlocks at 85 OVR
  const activeTraits: PlayStyleTraitId[] = [];
  if (leg.playStyles[0]) activeTraits.push(leg.playStyles[0]);
  if (ovr >= 75 && leg.playStyles[1]) activeTraits.push(leg.playStyles[1]);
  if (ovr >= 85 && leg.playStyles[2]) activeTraits.push(leg.playStyles[2]);

  return sanitizePlayer(
    {
      id: `${clubId}_custom_legend`,
      firstName: fn,
      lastName: ln,
      fullName,
      name: `${fullName} (★ YOU)`,
      shortName,
      shirtNumber: leg.shirtNumber || 10,
      age: 19,
      position: leg.position,
      rating: ovr,
      potential: 99,
      isYouthWonderkid: true,
      isCustomLegend: true,
      isLegend: true,
      nationalityCode: leg.nationalityCode,
      isStarter: true,
      squadRole: 'STARTER',
      pace: leg.pace,
      passing: leg.passing,
      shooting: leg.shooting,
      tackling: leg.tackling,
      dribbling: leg.dribbling,
      stamina: leg.currentStamina,
      morale: 5,
      goals: leg.careerGoals,
      assists: leg.careerAssists,
      motmCount: leg.careerMotm,
      injuryType: leg.injuryType,
      injuryDaysRemaining: leg.injuryDaysRemaining,
      playStyles: activeTraits,
      playStyleTrait: activeTraits[0],
      secondaryPlayStyleTrait: activeTraits[1],
      tertiaryPlayStyleTrait: activeTraits[2],
      equippedShirtId: leg.equippedShirtId || 'SHIRT_01_CLASSIC_SHORT',
      equippedBootsId: leg.equippedBootsId || 'BOOTS_01_HERITAGE_BLACK',
      equippedAccessoryId: leg.equippedAccessoryId || 'ACC_01_NONE',
      preferLongSleeve: leg.preferLongSleeve,
      creditCost: 0,
    },
    clubId,
    leg.position === 'GK' ? 0 : leg.position === 'DEF' ? 2 : leg.position === 'MID' ? 7 : 9,
  );
}

// ============================================================================
// UNIVERSAL STAMINA, CUMULATIVE FATIGUE & INJURY + MEDICAL REHAB HELPERS
// ============================================================================

export const PHYSIO_REHAB_COST_PER_MD = 80;

// ============================================================================
// COMMERCIAL SPONSORSHIP CONTRACTS, PITCH ADVERTISEMENTS & STAKEHOLDER RELATIONS
// ============================================================================

export type SponsorContractId =
  | 'SPONSOR_VOLTEDGE_ENERGY'
  | 'SPONSOR_HYPERSTREAM_8K'
  | 'SPONSOR_AEROSTRIKE_BOOTS'
  | 'SPONSOR_LUMINA_LED'
  | 'SPONSOR_APEX_TELEMETRY'
  | 'SPONSOR_QUANTUM_6G'
  | 'SPONSOR_CHRONO_LUX'
  | 'SPONSOR_NOVA_HYPER_EV'
  | 'SPONSOR_SKYDYNATY_AIRWAYS'
  | 'SPONSOR_GOLDEN_HERITAGE';

export type SponsorClauseType =
  | 'CLEAN_SHEET'
  | 'TWO_PLUS_GOALS'
  | 'THREE_PLUS_GOALS'
  | 'POSSESSION_55'
  | 'WIN_BY_2'
  | 'UNBEATEN_STREAK'
  | 'CLEAN_SHEET_WIN'
  | 'WIN_STREAK'
  | 'WIN_AND_3_GOALS'
  | 'UNDERDOG_OR_CUP_WIN';

export interface SponsorContractSpec {
  id: SponsorContractId;
  number: number;
  tierLabel: string;
  icon: string;
  brandName: string;
  categoryLabel: string;
  signingAdvanceCr: number;
  perMatchCr: number;
  clauseType: SponsorClauseType;
  clauseTitle: string;
  clauseBonusCr: number;
  buffSummary: string;
  ledBannerText: string;
  bannerBgColor: string;
  bannerAccentColor: string;
  reqPressApproval: number;
  reqInvestorApproval: number;
  reqHoldersApproval: number;
  requirementLabel: string;
}

export const SPONSOR_CONTRACTS_CATALOG: SponsorContractSpec[] = [
  {
    id: 'SPONSOR_VOLTEDGE_ENERGY',
    number: 1,
    tierLabel: 'Tier 1 • Starter Partner',
    icon: '⚡',
    brandName: 'VoltEdge Isotonic Nutrition',
    categoryLabel: 'Isotonic Nutrition',
    signingAdvanceCr: 1500,
    perMatchCr: 350,
    clauseType: 'CLEAN_SHEET',
    clauseTitle: 'Clean Sheet Bonus (+400 CR on 0 GA)',
    clauseBonusCr: 400,
    buffSummary:
      '+1,500 CR Advance • +350 CR/Match • +5% Halftime Stamina • Clause: +400 CR Clean Sheet',
    ledBannerText: '⚡ VOLTEDGE ISOTONIC NUTRITION • OFFICIAL HYDRATION PARTNER',
    bannerBgColor: '#1e1b4b',
    bannerAccentColor: '#f59e0b',
    reqPressApproval: 0,
    reqInvestorApproval: 0,
    reqHoldersApproval: 0,
    requirementLabel: 'Open Starter Deal (No Minimum Approval)',
  },
  {
    id: 'SPONSOR_HYPERSTREAM_8K',
    number: 2,
    tierLabel: 'Tier 1 • Media Partner',
    icon: '📺',
    brandName: 'HyperStream 8K Sports',
    categoryLabel: 'Broadcast',
    signingAdvanceCr: 1800,
    perMatchCr: 400,
    clauseType: 'TWO_PLUS_GOALS',
    clauseTitle: '2+ Goals Broadcast Bonus (+400 CR)',
    clauseBonusCr: 400,
    buffSummary:
      '+1,800 CR Advance • +400 CR/Match TV Revenue • Clause: +400 CR on 2+ Goals',
    ledBannerText: '📺 HYPERSTREAM 8K SPORTS • ULTRA-HD GLOBAL BROADCAST',
    bannerBgColor: '#0f172a',
    bannerAccentColor: '#38bdf8',
    reqPressApproval: 50,
    reqInvestorApproval: 0,
    reqHoldersApproval: 0,
    requirementLabel: 'Requires: Press Approval >= 50%',
  },
  {
    id: 'SPONSOR_AEROSTRIKE_BOOTS',
    number: 3,
    tierLabel: 'Tier 2 • Technical Gear',
    icon: '👟',
    brandName: 'AeroStrike Nitro Cleats',
    categoryLabel: 'Kit & Boots',
    signingAdvanceCr: 2200,
    perMatchCr: 450,
    clauseType: 'THREE_PLUS_GOALS',
    clauseTitle: '3+ Goals Thriller Bonus (+500 CR)',
    clauseBonusCr: 500,
    buffSummary:
      '+2,200 CR Advance • +450 CR/Match • +4% Sprint Speed • Clause: +500 CR on 3+ Goals',
    ledBannerText: '👟 AEROSTRIKE NITRO CLEATS • +4% EXPLOSIVE SPRINT SPEED',
    bannerBgColor: '#064e3b',
    bannerAccentColor: '#10b981',
    reqPressApproval: 0,
    reqInvestorApproval: 55,
    reqHoldersApproval: 0,
    requirementLabel: 'Requires: Investor Approval >= 55%',
  },
  {
    id: 'SPONSOR_LUMINA_LED',
    number: 4,
    tierLabel: 'Tier 2 • Arena Visuals',
    icon: '💡',
    brandName: 'LuminaPulse Arena Display',
    categoryLabel: 'Perimeter LED Ads',
    signingAdvanceCr: 2100,
    perMatchCr: 460,
    clauseType: 'POSSESSION_55',
    clauseTitle: '55%+ Possession Control Bonus (+450 CR)',
    clauseBonusCr: 450,
    buffSummary:
      '+2,100 CR Advance • +460 CR/Match • Clause: +450 CR on >= 55% Possession',
    ledBannerText: '💡 LUMINAPULSE 360° ARENA LED • FLOODLIGHT PERIMETER TECH',
    bannerBgColor: '#090d16',
    bannerAccentColor: '#22d3ee',
    reqPressApproval: 55,
    reqInvestorApproval: 52,
    reqHoldersApproval: 0,
    requirementLabel: 'Requires: Press >= 55% & Investors >= 52%',
  },
  {
    id: 'SPONSOR_APEX_TELEMETRY',
    number: 5,
    tierLabel: 'Tier 3 • Performance Lab',
    icon: '📡',
    brandName: 'ApexCore Biometric Tech',
    categoryLabel: 'Sports Tech',
    signingAdvanceCr: 2500,
    perMatchCr: 520,
    clauseType: 'WIN_BY_2',
    clauseTitle: '2-Goal Margin Victory Clause (+500 CR)',
    clauseBonusCr: 500,
    buffSummary:
      '+2,500 CR Advance • +520 CR/Match • Clause: +500 CR on 2+ Goal Margin Win',
    ledBannerText: '📡 APEXCORE BIOMETRIC SPORTS TECH • PRECISION ANALYTICS',
    bannerBgColor: '#0f172a',
    bannerAccentColor: '#a855f7',
    reqPressApproval: 0,
    reqInvestorApproval: 60,
    reqHoldersApproval: 55,
    requirementLabel: 'Requires: Investors >= 60% & Holders >= 55%',
  },
  {
    id: 'SPONSOR_QUANTUM_6G',
    number: 6,
    tierLabel: 'Tier 3 • Global Connectivity',
    icon: '🌐',
    brandName: 'QuantumWave 6G Telecom',
    categoryLabel: 'Telecom 6G',
    signingAdvanceCr: 2800,
    perMatchCr: 560,
    clauseType: 'UNBEATEN_STREAK',
    clauseTitle: 'Unbeaten Momentum Bonus (+550 CR on Win/Draw)',
    clauseBonusCr: 550,
    buffSummary:
      '+2,800 CR Advance • +560 CR/Match • Clause: +550 CR on 2+ Unbeaten Streak',
    ledBannerText: '🌐 QUANTUMWAVE 6G TELECOM • CONNECTED SMART STADIUMS',
    bannerBgColor: '#082f49',
    bannerAccentColor: '#38bdf8',
    reqPressApproval: 60,
    reqInvestorApproval: 60,
    reqHoldersApproval: 0,
    requirementLabel: 'Requires: Press >= 60% & Investors >= 60%',
  },
  {
    id: 'SPONSOR_CHRONO_LUX',
    number: 7,
    tierLabel: 'Tier 4 • Official Timekeeper',
    icon: '⌚',
    brandName: 'ChronosRoyale Horology',
    categoryLabel: 'Watchmaker',
    signingAdvanceCr: 3200,
    perMatchCr: 620,
    clauseType: 'CLEAN_SHEET_WIN',
    clauseTitle: 'Shutout Victory Precision Bonus (+600 CR)',
    clauseBonusCr: 600,
    buffSummary:
      '+3,200 CR Advance • +620 CR/Match • Clause: +600 CR on Clean-Sheet Victory',
    ledBannerText: '⌚ CHRONOSROYALE OFFICIAL TIMEKEEPER • EVERY SECOND COUNTS',
    bannerBgColor: '#1c1917',
    bannerAccentColor: '#fbbf24',
    reqPressApproval: 62,
    reqInvestorApproval: 64,
    reqHoldersApproval: 58,
    requirementLabel: 'Requires: Press >= 62%, Investors >= 64%, Holders >= 58%',
  },
  {
    id: 'SPONSOR_NOVA_HYPER_EV',
    number: 8,
    tierLabel: 'Tier 4 • Mobility Partner',
    icon: '🏎️',
    brandName: 'NovaDrive Hyper-EV',
    categoryLabel: 'Automotive EV',
    signingAdvanceCr: 3600,
    perMatchCr: 680,
    clauseType: 'WIN_STREAK',
    clauseTitle: 'Match Victory Turbo Bonus (+600 CR)',
    clauseBonusCr: 600,
    buffSummary:
      '+3,600 CR Advance • +680 CR/Match • Clause: +600 CR on Match Victory',
    ledBannerText: '🏎️ NOVADRIVE ELECTRIC HYPER-EV • ZERO-EMISSION VELOCITY',
    bannerBgColor: '#064e3b',
    bannerAccentColor: '#34d399',
    reqPressApproval: 64,
    reqInvestorApproval: 68,
    reqHoldersApproval: 60,
    requirementLabel: 'Requires: Press >= 64%, Investors >= 68%, Holders >= 60%',
  },
  {
    id: 'SPONSOR_SKYDYNATY_AIRWAYS',
    number: 9,
    tierLabel: 'Tier 5 • Flagship Shirt Partner',
    icon: '🛫',
    brandName: 'SkyDynasty Global Airways',
    categoryLabel: 'Global Airways',
    signingAdvanceCr: 4200,
    perMatchCr: 800,
    clauseType: 'WIN_AND_3_GOALS',
    clauseTitle: 'High-Flyer 3-Goal Victory Clause (+750 CR)',
    clauseBonusCr: 750,
    buffSummary:
      '+4,200 CR Advance • +800 CR/Match • Clause: +750 CR on Win + 3+ Goals',
    ledBannerText: '🛫 SKYDYNATY GLOBAL AIRWAYS • FLYING CHAMPIONS WORLDWIDE',
    bannerBgColor: '#172554',
    bannerAccentColor: '#34d399',
    reqPressApproval: 68,
    reqInvestorApproval: 68,
    reqHoldersApproval: 65,
    requirementLabel: 'Requires: Press >= 68%, Investors >= 68%, Holders >= 65%',
  },
  {
    id: 'SPONSOR_GOLDEN_HERITAGE',
    number: 10,
    tierLabel: 'Tier 5 • Sovereign Dynasty Partner',
    icon: '🏛️',
    brandName: 'Golden Sovereign Heritage Charter',
    categoryLabel: 'Sovereign Heritage',
    signingAdvanceCr: 5000,
    perMatchCr: 950,
    clauseType: 'UNDERDOG_OR_CUP_WIN',
    clauseTitle: 'Underdog Upset or Cup Tie Victory Clause (+900 CR)',
    clauseBonusCr: 900,
    buffSummary:
      '+5,000 CR Advance • +950 CR/Match • +15% Youth/Mascot XP • Clause: +900 CR Upset/Cup Win',
    ledBannerText: '🏛️ GOLDEN SOVEREIGN HERITAGE CHARTER • PRIDE OF THE NATION',
    bannerBgColor: '#451a03',
    bannerAccentColor: '#fbbf24',
    reqPressApproval: 70,
    reqInvestorApproval: 70,
    reqHoldersApproval: 72,
    requirementLabel: 'Requires: Press >= 70%, Investors >= 70%, Holders >= 72%',
  },
];

export function evaluateSignedSponsorPerformanceClauses(params: {
  signedSponsorIds: SponsorContractId[];
  isWon: boolean;
  isDraw: boolean;
  homeGoals: number;
  awayGoals: number;
  homePossessionPct: number;
  unbeatenStreak: number;
  isGiantKillerWin: boolean;
  isCupWin: boolean;
}): {
  totalClauseBonusCr: number;
  triggeredClauses: Array<{
    sponsorId: SponsorContractId;
    brandName: string;
    clauseTitle: string;
    bonusCr: number;
  }>;
} {
  const {
    signedSponsorIds,
    isWon,
    isDraw,
    homeGoals,
    awayGoals,
    homePossessionPct,
    unbeatenStreak,
    isGiantKillerWin,
    isCupWin,
  } = params;

  const triggeredClauses: Array<{
    sponsorId: SponsorContractId;
    brandName: string;
    clauseTitle: string;
    bonusCr: number;
  }> = [];

  for (const spec of SPONSOR_CONTRACTS_CATALOG) {
    if (!signedSponsorIds.includes(spec.id)) continue;
    let met = false;
    switch (spec.clauseType) {
      case 'CLEAN_SHEET':
        met = awayGoals === 0;
        break;
      case 'TWO_PLUS_GOALS':
        met = homeGoals >= 2;
        break;
      case 'THREE_PLUS_GOALS':
        met = homeGoals >= 3;
        break;
      case 'POSSESSION_55':
        met = homePossessionPct >= 55;
        break;
      case 'WIN_BY_2':
        met = isWon && homeGoals - awayGoals >= 2;
        break;
      case 'UNBEATEN_STREAK':
        met = (isWon || isDraw) && unbeatenStreak >= 2;
        break;
      case 'CLEAN_SHEET_WIN':
        met = isWon && awayGoals === 0;
        break;
      case 'WIN_STREAK':
        met = isWon;
        break;
      case 'WIN_AND_3_GOALS':
        met = isWon && homeGoals >= 3;
        break;
      case 'UNDERDOG_OR_CUP_WIN':
        met = isGiantKillerWin || isCupWin;
        break;
    }
    if (met) {
      triggeredClauses.push({
        sponsorId: spec.id,
        brandName: spec.brandName,
        clauseTitle: spec.clauseTitle,
        bonusCr: spec.clauseBonusCr,
      });
    }
  }

  return {
    totalClauseBonusCr: triggeredClauses.reduce((acc, c) => acc + c.bonusCr, 0),
    triggeredClauses,
  };
}

export interface StakeholderRelationsState {
  pressApproval: number; // 0..100
  investorApproval: number; // 0..100
  holdersApproval: number; // 0..100
  signedSponsorIds: SponsorContractId[];
  activeBannerSponsorId: SponsorContractId;
  lastMediaActionMd: number;
  lastInvestorActionMd: number;
  lastHoldersActionMd: number;
}

export const DEFAULT_STAKEHOLDER_RELATIONS: StakeholderRelationsState = {
  pressApproval: 56,
  investorApproval: 58,
  holdersApproval: 64,
  signedSponsorIds: ['SPONSOR_VOLTEDGE_ENERGY'],
  activeBannerSponsorId: 'SPONSOR_VOLTEDGE_ENERGY',
  lastMediaActionMd: -1,
  lastInvestorActionMd: -1,
  lastHoldersActionMd: -1,
};

export function getSponsorContractSpec(
  id?: SponsorContractId | string,
): SponsorContractSpec {
  return (
    SPONSOR_CONTRACTS_CATALOG.find((s) => s.id === id) ||
    SPONSOR_CONTRACTS_CATALOG[0]
  );
}

export function computeCommercialPerMatchPayout(
  rel: StakeholderRelationsState,
): {
  baseSponsorPerMatchCr: number;
  pressMultiplier: number;
  investorDividendCr: number;
  holdersHeritageGrantCr: number;
  totalCommercialPerMatchCr: number;
  hasAeroStrikeSpeedBuff: boolean;
  hasVoltEdgeStaminaBuff: boolean;
  hasHeritageXpBuff: boolean;
  hasInvestorUpgradeDiscount: boolean;
  holdersOvrBonus: number;
} {
  const signedSpecs = SPONSOR_CONTRACTS_CATALOG.filter((s) =>
    rel.signedSponsorIds.includes(s.id),
  );
  const baseSponsorPerMatchCr = signedSpecs.reduce(
    (sum, s) => sum + s.perMatchCr,
    0,
  );
  const pressMultiplier = rel.pressApproval >= 70 ? 1.35 : 1.0;
  const investorDividendCr = rel.investorApproval >= 70 ? 400 : 0;
  const holdersHeritageGrantCr = rel.holdersApproval >= 70 ? 500 : 0;
  const totalCommercialPerMatchCr = Math.round(
    baseSponsorPerMatchCr * pressMultiplier +
    investorDividendCr +
    holdersHeritageGrantCr,
  );
  return {
    baseSponsorPerMatchCr,
    pressMultiplier,
    investorDividendCr,
    holdersHeritageGrantCr,
    totalCommercialPerMatchCr,
    hasAeroStrikeSpeedBuff: rel.signedSponsorIds.includes(
      'SPONSOR_AEROSTRIKE_BOOTS',
    ),
    hasVoltEdgeStaminaBuff: rel.signedSponsorIds.includes(
      'SPONSOR_VOLTEDGE_ENERGY',
    ),
    hasHeritageXpBuff: rel.signedSponsorIds.includes(
      'SPONSOR_GOLDEN_HERITAGE',
    ),
    hasInvestorUpgradeDiscount: rel.investorApproval >= 70,
    holdersOvrBonus: rel.holdersApproval >= 70 ? 1 : 0,
  };
}

export function getPlayerFatigueStatus(player: SquadPlayer): {
  badgeText: string;
  shortBadge: string;
  colorClass: string;
  isHighRisk: boolean;
  isInjured: boolean;
} {
  const injDays = player.injuryDaysRemaining || 0;
  if (injDays > 0) {
    const label = player.injuryLabel || 'Muscle Strain';
    return {
      badgeText: `🚑 Injured (${label} • ${injDays} MD Out)`,
      shortBadge: `🚑 ${injDays} MD`,
      colorClass: 'bg-rose-950 border-rose-500 text-rose-300',
      isHighRisk: true,
      isInjured: true,
    };
  }
  const stam = Math.round(player.stamina ?? 100);
  if (stam < 45) {
    return {
      badgeText: `🔴 High Injury Risk (${stam}% Stamina — Rotate or Rest!)`,
      shortBadge: `🔴 ${stam}% Risk`,
      colorClass: 'bg-rose-950 border-rose-400 text-rose-300',
      isHighRisk: true,
      isInjured: false,
    };
  }
  if (stam < 72) {
    return {
      badgeText: `🟡 Tired (${stam}% Stamina)`,
      shortBadge: `🟡 ${stam}%`,
      colorClass: 'bg-amber-950 border-amber-500/60 text-amber-300',
      isHighRisk: false,
      isInjured: false,
    };
  }
  return {
    badgeText: `🟢 Fresh (${stam}% Stamina)`,
    shortBadge: `🟢 ${stam}%`,
    colorClass: 'bg-emerald-950 border-emerald-500/60 text-emerald-300',
    isHighRisk: false,
    isInjured: false,
  };
}

export function rollForPlayerInjury(
  endStamina: number,
  extraRiskPct = 0,
  mascotProtectionPct = 0,
  playMode: PlayModeType = 'CASUAL',
): {
  injured: boolean;
  injuryType: PlayerInjuryType;
  injuryDaysRemaining: number;
  injuryLabel: string;
} {
  if (endStamina >= 52 && extraRiskPct <= 0) {
    return {
      injured: false,
      injuryType: 'NONE',
      injuryDaysRemaining: 0,
      injuryLabel: '',
    };
  }
  const baseChance =
    endStamina < 28
      ? 0.24
      : endStamina < 38
        ? 0.14
        : endStamina < 50
          ? 0.06
          : 0.02;
  const modeInjuryScale = playMode === 'CASUAL' ? 0.5 : 1.0;
  const netChance =
    Math.max(0, baseChance + extraRiskPct / 100 - mascotProtectionPct / 100) *
    modeInjuryScale;
  if (Math.random() >= netChance) {
    return {
      injured: false,
      injuryType: 'NONE',
      injuryDaysRemaining: 0,
      injuryLabel: '',
    };
  }
  const r = Math.random();
  if (r < 0.58) {
    return {
      injured: true,
      injuryType: 'MINOR_KNOCK',
      injuryDaysRemaining: 1,
      injuryLabel: 'Minor Knock / Cramp',
    };
  }
  if (r < 0.88) {
    return {
      injured: true,
      injuryType: 'HAMSTRING_SPRAIN',
      injuryDaysRemaining: 2,
      injuryLabel: 'Tight Hamstring / Ankle Sprain',
    };
  }
  return {
    injured: true,
    injuryType: 'MUSCLE_TEAR',
    injuryDaysRemaining: 3,
    injuryLabel: 'Muscle Tear / Ligament Strain',
  };
}

// ============================================================================
// UNIFIED PRE-MATCH BATTLE REPORT, ASSISTANT AUTO-TACTIC & COMPETITIVE SCORING
// ============================================================================

export interface TacticalSlidersConfig {
  lineHeight: number;
  pressTrigger: number;
  passDirectness: number;
  tempo: number;
  creativeFreedom: number;
  offsideTrap: boolean;
  timeWasting: boolean;
}

export interface AssistantTacticRecommendation {
  formation: FormationName;
  philosophy: TacticalPhilosophyId;
  mentality: MentalityType;
  passingStyle: PassingStyleType;
  pressingLine: PressingLineType;
  buildUpWidth: BuildUpWidthType;
  fullBackRole: FullBackRoleType;
  sliders: TacticalSlidersConfig;
  counterFamily: TacticalFamilySpec;
  rivalFamily: TacticalFamilySpec;
  reasonSummary: string;
}

export function computeAssistantAutoTacticAdvice(params: {
  homeClub: ClubData;
  awayClub: ClubData;
  awayFormation?: FormationName;
  awayPhilosophy?: TacticalPhilosophyId;
}): AssistantTacticRecommendation {
  const {
    homeClub,
    awayClub,
    awayFormation = awayClub.preferredFormation,
    awayPhilosophy = awayClub.preferredPhilosophy,
  } = params;

  const awayFamId = resolveTacticalFamily(awayPhilosophy, awayFormation);
  const rivalFamily = TACTICAL_FAMILIES_CATALOG[awayFamId];
  const counterFamId = rivalFamily.counteredBy[0];
  const counterFamily = TACTICAL_FAMILIES_CATALOG[counterFamId];

  const isUnderdog = awayClub.baseOvr - homeClub.baseOvr >= 6;
  const chosenPhilSpec =
    TACTICAL_PHILOSOPHIES.find(
      (p) => p.id === counterFamily.representativePhilosophy,
    ) || TACTICAL_PHILOSOPHIES[0];

  const lineHeight =
    counterFamId === 'LOW'
      ? 36
      : counterFamId === 'DIR'
        ? isUnderdog
          ? 46
          : 56
        : counterFamId === 'PRS'
          ? 74
          : 64;
  const pressTrigger =
    counterFamId === 'PRS'
      ? 84
      : counterFamId === 'POS'
        ? 72
        : counterFamId === 'LOW'
          ? 42
          : 64;
  const passDirectness =
    counterFamId === 'DIR' || counterFamId === 'LOW'
      ? 78
      : counterFamId === 'POS'
        ? 34
        : 54;
  const tempo =
    counterFamId === 'PRS' || counterFamId === 'DIR'
      ? 82
      : counterFamId === 'POS'
        ? 64
        : 70;

  return {
    formation: chosenPhilSpec.recommendedFormation,
    philosophy: chosenPhilSpec.id,
    mentality:
      isUnderdog && counterFamId === 'LOW'
        ? 'DEFENSIVE'
        : chosenPhilSpec.defaultMentality,
    passingStyle: chosenPhilSpec.defaultPassing,
    pressingLine: chosenPhilSpec.defaultPressing,
    buildUpWidth: chosenPhilSpec.defaultWidth,
    fullBackRole: chosenPhilSpec.defaultFullBack,
    sliders: {
      lineHeight,
      pressTrigger,
      passDirectness,
      tempo,
      creativeFreedom: 70,
      offsideTrap: lineHeight >= 60,
      timeWasting: false,
    },
    counterFamily,
    rivalFamily,
    reasonSummary: `Assistant Advice: Deploy ${counterFamily.icon} ${counterFamily.shortName} (${chosenPhilSpec.recommendedFormation}) with Line ${lineHeight} & Press ${pressTrigger}% to Hard-Counter ${awayClub.code}'s ${rivalFamily.shortName} (+15% Tactical Counter Edge)!`,
  };
}

export interface PreMatchBattleLayerItem {
  modeCode: string;
  icon: string;
  title: string;
  valueBadge: string;
  detail: string;
  isPositive: boolean;
}

export interface PreMatchBattleModifiers {
  playMode: PlayModeType;
  homeEffectiveBattleOvr: number;
  awayEffectiveBattleOvr: number;
  positionalFamiliarityPct: number;
  outOfPositionSlots: number[];
  fitnessReadinessPct: number;
  injuredStartersCount: number;
  tacticalCounterEdgePct: number;
  sliderSynergyPct: number;
  drillActiveBoostMult: number;
  homeTacticalBridgeMult: number;
  homePositionalFamiliarityMult: number;
  casualAiPressScale: number;
  casualInjuryRiskScale: number;
  casualStaminaDrainScale: number;
  heatShotPowerMult: number;
  heatCounterSpaceMult: number;
  heatRivalDefScale: number;
  heatStaminaDrainScale: number;
  heatInjuryReducePct: number;
  heatTalkActiveBadge: string;
}

export interface PreMatchBattleReport {
  modifiers: PreMatchBattleModifiers;
  homeClubName: string;
  awayClubName: string;
  homeBaseOvr: number;
  awayBaseOvr: number;
  verdictHeadline: string;
  assistantTipText: string;
  layers: PreMatchBattleLayerItem[];
}

export function computePreMatchBattleReport(params: {
  homeClub: ClubData;
  awayClub: ClubData;
  homeSquad: SquadPlayer[];
  formation: FormationName;
  philosophy: TacticalPhilosophyId;
  mentality: MentalityType;
  sliders: TacticalSlidersConfig;
  homeSynergy: TeamSynergyBreakdownSpec;
  awaySynergy: TeamSynergyBreakdownSpec;
  tacticalCounter: TacticalCounterEvaluation;
  activeDrillId?: TrainingDrill12Id | null;
  equippedStadiumId?: BuyableStadiumId;
  facilities?: ClubFacilitiesState;
  mascotState?: ClubMascotState;
  customLegend?: CustomLegendProfile;
  stakeholders?: StakeholderRelationsState;
  playMode?: PlayModeType;
  heatTalkBuff?: ActiveHeatTalkBuffState | null;
}): PreMatchBattleReport {
  const {
    homeClub,
    awayClub,
    homeSquad,
    formation,
    philosophy,
    mentality,
    sliders,
    homeSynergy,
    awaySynergy,
    tacticalCounter,
    activeDrillId = null,
    equippedStadiumId = 'STAD_HOMETOWN_HERITAGE',
    facilities = DEFAULT_CLUB_FACILITIES,
    mascotState,
    customLegend,
    stakeholders = DEFAULT_STAKEHOLDER_RELATIONS,
    playMode = 'CASUAL',
    heatTalkBuff = null,
  } = params;

  const xi = homeSquad.slice(0, 11);
  const slots = FORMATIONS[formation] || FORMATIONS['4-3-3'];

  // 1. Squad Positional Familiarity (100% natural role, -8% out of position) & Fitness
  const outOfPositionSlots: number[] = [];
  let totalStam = 0;
  let totalMorale = 0;
  let injuredStartersCount = 0;
  let totalPlayStyles = 0;
  let totalGearOvr = 0;
  let totalGearInjuryShield = 0;

  xi.forEach((p, idx) => {
    const slot = slots[idx] || slots[0];
    if (slot.role !== p.position) {
      outOfPositionSlots.push(idx);
    }
    totalStam += p.stamina ?? 100;
    totalMorale += p.morale ?? 4;
    if ((p.injuryDaysRemaining || 0) > 0) {
      injuredStartersCount += 1;
    }
    totalPlayStyles += (p.playStyles || []).length;
    const g = computePlayerGearBonuses({
      equippedShirtId: p.equippedShirtId,
      equippedBootsId: p.equippedBootsId,
      equippedAccessoryId: p.equippedAccessoryId,
      preferLongSleeve: p.preferLongSleeve,
    });
    totalGearOvr += g.ovrBonus;
    totalGearInjuryShield += g.injuryReducePct;
  });

  const xiLen = Math.max(1, xi.length);
  const positionalFamiliarityPct = Math.max(
    72,
    Math.round(100 - (outOfPositionSlots.length / xiLen) * 28),
  );
  const homePositionalFamiliarityMult = Number(
    Math.max(0.92, 1 - outOfPositionSlots.length * 0.008).toFixed(3),
  );
  const fitnessReadinessPct = Math.round(totalStam / xiLen);
  const avgMorale = totalMorale / xiLen;
  const avgGearOvr = Number((totalGearOvr / xiLen).toFixed(1));
  const avgGearShield = Math.round(totalGearInjuryShield / xiLen);

  // 2. Tactical Counter Edge & Pro Coaching Slider Synergy
  const rawCounterPct =
    tacticalCounter.verdict === 'HARD_COUNTER_ADVANTAGE'
      ? 15
      : tacticalCounter.verdict === 'COUNTERED_BY_RIVAL'
        ? playMode === 'CASUAL'
          ? -5
          : -15
        : 0;

  const awayFamId = tacticalCounter.awayFamily.id;
  let sliderSynergyPct = 0;
  if (
    (awayFamId === 'POS' || awayFamId === 'INV') &&
    sliders.pressTrigger >= 70 &&
    sliders.lineHeight >= 60
  ) {
    sliderSynergyPct += 3;
  }
  if (
    (awayFamId === 'DIR' || awayClub.att >= 86) &&
    sliders.lineHeight <= 58
  ) {
    sliderSynergyPct += 3;
  } else if (
    awayClub.att >= 87 &&
    sliders.lineHeight >= 82 &&
    !sliders.offsideTrap
  ) {
    sliderSynergyPct -= 3;
  }
  if (sliders.offsideTrap && sliders.lineHeight >= 62) {
    sliderSynergyPct += 2;
  }
  if (
    (mentality === 'ATTACKING' || mentality === 'ALL_OUT_ATTACK') &&
    sliders.tempo >= 68
  ) {
    sliderSynergyPct += 2;
  }
  sliderSynergyPct = Math.max(-4, Math.min(8, sliderSynergyPct));

  // 3. Active Training Drill, Stadium, Mascot, Legend & Sponsors
  const drillSpec = getTrainingDrill12Spec(activeDrillId);
  const drillActiveBoostMult = drillSpec ? 1.05 : 1.0;
  const stadSpec = getBuyableStadiumSpec(equippedStadiumId);
  const comm = computeCommercialPerMatchPayout(stakeholders);
  const mascotSpec = mascotState
    ? getClubMascotSpec(mascotState.activeMascotId)
    : undefined;
  const mascotEvo = mascotState
    ? getMascotEvolutionStage(mascotState.level)
    : undefined;
  const legendActive = Boolean(customLegend?.isEnabled);
  const legendOvr = customLegend ? computeLegendOverall(customLegend) : 65;

  // Skill-Earned Giant-Killing Tactical Bridge Multiplier
  const baseGap = awayClub.baseOvr - homeClub.baseOvr;
  let tacticalSkillStack = 0;
  if (tacticalCounter.verdict === 'HARD_COUNTER_ADVANTAGE') {
    tacticalSkillStack += 0.065;
  } else if (tacticalCounter.verdict === 'COUNTERED_BY_RIVAL') {
    tacticalSkillStack -= playMode === 'CASUAL' ? 0.02 : 0.055;
  }
  if (drillSpec) tacticalSkillStack += 0.032;
  if (outOfPositionSlots.length === 0) tacticalSkillStack += 0.015;
  if (avgGearOvr >= 1) tacticalSkillStack += 0.018;
  if (mascotState?.isRoarBuffActive && (mascotState.energy ?? 0) >= 40) {
    tacticalSkillStack += 0.018;
  }
  if (avgMorale >= 4.5) tacticalSkillStack += 0.014;
  if (sliderSynergyPct >= 4) tacticalSkillStack += 0.018;
  if (heatTalkBuff) tacticalSkillStack += 0.025;

  const heatShotPowerMult = heatTalkBuff
    ? Number((1 + (heatTalkBuff.shotPowerBonusPct || 0) / 100).toFixed(3))
    : 1.0;
  const heatCounterSpaceMult = heatTalkBuff
    ? Number((1 + (heatTalkBuff.counterSpaceBonusPct || 0) / 100).toFixed(3))
    : 1.0;
  const heatRivalDefScale = heatTalkBuff
    ? Number(
      Math.max(0.85, 1 - (heatTalkBuff.rivalDefenseDebuffPct || 0) / 100).toFixed(3),
    )
    : 1.0;
  const heatStaminaDrainScale = heatTalkBuff
    ? Number(
      Math.max(0.8, 1 - (heatTalkBuff.staminaGritBonusPct || 0) / 100).toFixed(3),
    )
    : 1.0;
  const heatInjuryReducePct = heatTalkBuff?.injuryRiskReducePct || 0;
  const heatTalkActiveBadge = heatTalkBuff ? heatTalkBuff.shortBadge : '';

  // Extra Giant-Killer Bridge if underdog (>= 8 OVR gap) executes genuine tactical mastery
  const underdogSkillBridge =
    baseGap >= 8 && tacticalCounter.verdict === 'HARD_COUNTER_ADVANTAGE'
      ? Math.min(0.05, baseGap * 0.0028)
      : 0;

  const homeTacticalBridgeMult = Number(
    Math.max(
      0.92,
      Math.min(1.2, 1 + tacticalSkillStack + underdogSkillBridge),
    ).toFixed(3),
  );

  const battleOvrDelta = Math.round(
    (rawCounterPct / 5) +
    (sliderSynergyPct >= 4 ? 1 : 0) +
    (drillSpec ? 1 : 0) +
    (heatTalkBuff ? 1 : 0) -
    injuredStartersCount -
    Math.floor(outOfPositionSlots.length * 0.5),
  );
  const homeEffectiveBattleOvr = Math.max(
    55,
    Math.min(99, homeSynergy.effectiveMatchOvr + battleOvrDelta),
  );
  const awayEffectiveBattleOvr = awaySynergy.effectiveMatchOvr;

  const advice = computeAssistantAutoTacticAdvice({
    homeClub,
    awayClub,
    awayFormation: awayClub.preferredFormation,
    awayPhilosophy: awayClub.preferredPhilosophy,
  });

  const philObj =
    TACTICAL_PHILOSOPHIES.find((p) => p.id === philosophy) ||
    TACTICAL_PHILOSOPHIES[0];

  const layers: PreMatchBattleLayerItem[] = [
    {
      modeCode: '01',
      icon: '🛡️',
      title: 'Squad, Familiarity & Fitness',
      valueBadge: `${positionalFamiliarityPct}% Role Sync • ${fitnessReadinessPct}% Fit`,
      detail:
        outOfPositionSlots.length === 0
          ? `11/11 in natural roles (100%) • +${homeSynergy.pillar1SquadUpgradeOvr} Line OVR • ${totalPlayStyles} PlayStyles${injuredStartersCount > 0 ? ` • ${injuredStartersCount} Knock(s)` : ''}`
          : `${outOfPositionSlots.length} player(s) out of natural position (-8% slot stat) • ${totalPlayStyles} PlayStyles`,
      isPositive: outOfPositionSlots.length === 0 && injuredStartersCount === 0,
    },
    {
      modeCode: '02',
      icon: '📐',
      title: 'Tactical Counter & Pro Sliders',
      valueBadge: `${rawCounterPct >= 0 ? `+${rawCounterPct}%` : `${rawCounterPct}%`} Counter • ${sliderSynergyPct >= 0 ? `+${sliderSynergyPct}%` : `${sliderSynergyPct}%`} Sliders`,
      detail: `${formation} ${philObj.shortName} (${tacticalCounter.homeFamily.code}) vs ${awayClub.code} ${tacticalCounter.awayFamily.code} • Harmony ${homeSynergy.coachHarmonyPct}%`,
      isPositive: rawCounterPct >= 0,
    },
    {
      modeCode: '03',
      icon: '🎯',
      title: 'Active Training Drill',
      valueBadge: drillSpec ? `#${drillSpec.number} Active` : 'None Set',
      detail: drillSpec
        ? `${drillSpec.shortTitle}: ${drillSpec.boostLabel} (${drillSpec.penaltyLabel})`
        : 'Run any of the 32 Coaching Drills for a +18–22% targeted match boost!',
      isPositive: Boolean(drillSpec),
    },
    {
      modeCode: '04',
      icon: '🌱',
      title: 'Wonderkids & Chemistry',
      valueBadge: `+${homeSynergy.pillar2YouthSynergyOvr} OVR • +${homeSynergy.youthBonusPct}%`,
      detail: `${homeSynergy.youthGraduatesInXi} Promoted Wonderkid(s) in Starting XI`,
      isPositive: homeSynergy.youthGraduatesInXi > 0,
    },
    {
      modeCode: '05',
      icon: '🏟️',
      title: 'Stadium & 4 Facility Wings',
      valueBadge: `+${homeSynergy.pillar3StadiumFortressOvr} Fortress OVR`,
      detail: `${stadSpec.shortName} (${stadSpec.capacity.toLocaleString()} Cap) • Science -${(facilities.sportsScienceLevel || 1) * 6}% Drain • Analytics +${(facilities.analyticsSuiteLevel || 1) * 3}%`,
      isPositive: true,
    },
    {
      modeCode: '06',
      icon: '👕',
      title: 'Locker Gear & Kit Aura',
      valueBadge: `+${avgGearOvr} Gear OVR • +${homeSynergy.pillar4ColorAuraOvr} Aura`,
      detail: `${homeSynergy.colorAura.shortName} • -${avgGearShield}% Gear Injury Shield across XI`,
      isPositive: true,
    },
    {
      modeCode: '11',
      icon: mascotSpec?.icon || '🦁',
      title: 'Club Mascot Companion',
      valueBadge: mascotState?.isRoarBuffActive
        ? `+${homeSynergy.mascotRoarOvr} Roar OVR`
        : 'Resting',
      detail: mascotSpec
        ? `${mascotSpec.shortName} (Lv.${mascotState?.level || 1} ${mascotEvo?.title || ''}): ${mascotSpec.buffSummary}`
        : 'Adopt & energize a Mascot for team speed and injury protection!',
      isPositive: Boolean(mascotState?.isRoarBuffActive),
    },
    {
      modeCode: '12',
      icon: '⭐',
      title: 'Become a Legend Star',
      valueBadge: legendActive ? `${legendOvr} OVR • 4x Pass Feed` : 'Bench/Off',
      detail: legendActive
        ? `${customLegend?.firstName} ${customLegend?.lastName} (#${customLegend?.shirtNumber} ${customLegend?.position}) • 4x CPU Teammate Pass Priority & Call for Pass [Space/C]`
        : 'Enable your Created Star in Mode 12 for 4x CPU Teammate Pass Priority!',
      isPositive: legendActive,
    },
    {
      modeCode: '10/13',
      icon: heatTalkBuff ? '🎙️' : '💼',
      title: heatTalkBuff ? 'Heat Talk & Sponsors' : 'Sponsors & Nation Holders',
      valueBadge: heatTalkBuff
        ? `${heatTalkBuff.shortBadge} • +${comm.totalCommercialPerMatchCr} CR`
        : `+${comm.totalCommercialPerMatchCr} CR/MD`,
      detail: heatTalkBuff
        ? `Active Mic Buff: ${heatTalkBuff.label} • Holders ${stakeholders.holdersApproval}%`
        : `${comm.hasAeroStrikeSpeedBuff ? '+4% Sprint Boots • ' : ''}${comm.hasVoltEdgeStaminaBuff ? '+5% Halftime Stamina • ' : ''}Holders ${comm.holdersOvrBonus > 0 ? '+1 Pride OVR' : `${stakeholders.holdersApproval}%`}`,
      isPositive: true,
    },
  ];

  const ovrDiff = homeEffectiveBattleOvr - awayEffectiveBattleOvr;
  const verdictHeadline =
    ovrDiff >= 3
      ? `🟢 TACTICAL FAVORITE (${homeEffectiveBattleOvr} vs ${awayEffectiveBattleOvr} Battle OVR)`
      : ovrDiff >= -3
        ? `⚖️ EVEN FLOODLIGHT CLASH (${homeEffectiveBattleOvr} vs ${awayEffectiveBattleOvr} Battle OVR)`
        : tacticalCounter.verdict === 'HARD_COUNTER_ADVANTAGE'
          ? `🗡️ GIANT-KILLER BRIDGE READY! (${homeEffectiveBattleOvr} vs ${awayEffectiveBattleOvr} • +15% Counter Active)`
          : `🔥 UNDERDOG TEST (${homeEffectiveBattleOvr} vs ${awayEffectiveBattleOvr} — Use Counter & Drills to Bridge Gap!)`;

  return {
    modifiers: {
      playMode,
      homeEffectiveBattleOvr,
      awayEffectiveBattleOvr,
      positionalFamiliarityPct,
      outOfPositionSlots,
      fitnessReadinessPct,
      injuredStartersCount,
      tacticalCounterEdgePct: rawCounterPct,
      sliderSynergyPct,
      drillActiveBoostMult,
      homeTacticalBridgeMult,
      homePositionalFamiliarityMult,
      casualAiPressScale: playMode === 'CASUAL' ? 0.88 : 1.0,
      casualInjuryRiskScale: playMode === 'CASUAL' ? 0.5 : 1.0,
      casualStaminaDrainScale: playMode === 'CASUAL' ? 0.82 : 1.0,
      heatShotPowerMult,
      heatCounterSpaceMult,
      heatRivalDefScale,
      heatStaminaDrainScale,
      heatInjuryReducePct,
      heatTalkActiveBadge,
    },
    homeClubName: homeClub.name,
    awayClubName: awayClub.name,
    homeBaseOvr: homeClub.baseOvr,
    awayBaseOvr: awayClub.baseOvr,
    verdictHeadline,
    assistantTipText: advice.reasonSummary,
    layers,
  };
}

export interface CompetitiveMatchScoreBreakdown {
  playMode: PlayModeType;
  wasInstantSim: boolean;
  baseResultPts: number;
  liveCommandBonusMult: number;
  tacticalMastermindMult: number;
  touchlineShoutsCount: number;
  touchlineShoutFlatPts: number;
  touchlineGeneralMult: number;
  midMatchAdaptationsCount: number;
  midMatchGeniusFlatPts: number;
  midMatchGeniusMult: number;
  heroMomentsSuccessCount: number;
  heroMomentFlatPts: number;
  opponentStrengthMult: number;
  totalMultiplier: number;
  totalEarnedPts: number;
}

export function computeCompetitiveMatchScoreBreakdown(params: {
  playMode: PlayModeType;
  isWon: boolean;
  isDraw: boolean;
  homeGoals: number;
  awayGoals: number;
  homeBaseOvr: number;
  awayBaseOvr: number;
  stadiumDynastyBonus: number;
  wasInstantSim: boolean;
  playedMostlyLive1x2x: boolean;
  wonPreMatchHardCounter: boolean;
  usedManualTactics: boolean;
  touchlineShoutsCount: number;
  midMatchAdaptationsCount: number;
  heroMomentsSuccessCount: number;
}): CompetitiveMatchScoreBreakdown {
  const {
    playMode,
    isWon,
    isDraw,
    homeGoals,
    awayGoals,
    homeBaseOvr,
    awayBaseOvr,
    stadiumDynastyBonus,
    wasInstantSim,
    playedMostlyLive1x2x,
    wonPreMatchHardCounter,
    usedManualTactics,
    touchlineShoutsCount,
    midMatchAdaptationsCount,
    heroMomentsSuccessCount,
  } = params;

  const cleanSheetBonus = isWon && awayGoals === 0 ? 120 : 0;
  const baseResultPts =
    (isWon ? 500 : isDraw ? 200 : playMode === 'CASUAL' ? 75 : 40) +
    homeGoals * 55 +
    cleanSheetBonus +
    stadiumDynastyBonus;

  if (playMode === 'CASUAL') {
    const casualTotal =
      baseResultPts +
      Math.min(3, touchlineShoutsCount) * 60 +
      Math.min(3, heroMomentsSuccessCount) * 120;
    return {
      playMode,
      wasInstantSim,
      baseResultPts,
      liveCommandBonusMult: 0,
      tacticalMastermindMult: 0,
      touchlineShoutsCount,
      touchlineShoutFlatPts: Math.min(3, touchlineShoutsCount) * 60,
      touchlineGeneralMult: 0,
      midMatchAdaptationsCount,
      midMatchGeniusFlatPts: 0,
      midMatchGeniusMult: 0,
      heroMomentsSuccessCount,
      heroMomentFlatPts: Math.min(3, heroMomentsSuccessCount) * 120,
      opponentStrengthMult: 1.0,
      totalMultiplier: 1.0,
      totalEarnedPts: Math.max(75, Math.round(casualTotal)),
    };
  }

  // COMPETITIVE MODE: Real-Tactics & Live-Input Multiplier System (1.00x up to 3.50x!)
  if (wasInstantSim) {
    return {
      playMode,
      wasInstantSim: true,
      baseResultPts,
      liveCommandBonusMult: 0,
      tacticalMastermindMult: 0,
      touchlineShoutsCount: 0,
      touchlineShoutFlatPts: 0,
      touchlineGeneralMult: 0,
      midMatchAdaptationsCount: 0,
      midMatchGeniusFlatPts: 0,
      midMatchGeniusMult: 0,
      heroMomentsSuccessCount: 0,
      heroMomentFlatPts: 0,
      opponentStrengthMult: 1.0,
      totalMultiplier: 1.0,
      totalEarnedPts: Math.round(baseResultPts),
    };
  }

  const liveCommandBonusMult = playedMostlyLive1x2x ? 0.35 : 0.15;
  const tacticalMastermindMult = wonPreMatchHardCounter
    ? usedManualTactics
      ? 0.45
      : 0.22
    : 0;

  const clampedShouts = Math.min(4, touchlineShoutsCount);
  const touchlineShoutFlatPts = clampedShouts * 150;
  const touchlineGeneralMult = clampedShouts > 0 ? 0.25 : 0;

  const hasAdaptation = midMatchAdaptationsCount > 0;
  const midMatchGeniusFlatPts = hasAdaptation ? 250 : 0;
  const midMatchGeniusMult = hasAdaptation ? 0.35 : 0;

  const clampedHero = Math.min(5, heroMomentsSuccessCount);
  const heroMomentFlatPts = clampedHero * 300;

  const ovrGap = awayBaseOvr - homeBaseOvr;
  const opponentStrengthMult =
    isWon && ovrGap >= 5
      ? Number(Math.min(2.2, 1.25 + ((ovrGap - 5) / 13) * 0.95).toFixed(2))
      : isDraw && ovrGap >= 8
        ? 1.2
        : 1.0;

  const additiveSkillMult =
    1.0 +
    liveCommandBonusMult +
    tacticalMastermindMult +
    touchlineGeneralMult +
    midMatchGeniusMult;

  const totalMultiplier = Number(
    Math.max(
      1.0,
      Math.min(3.5, additiveSkillMult * opponentStrengthMult),
    ).toFixed(2),
  );

  const rawPreMultPts =
    baseResultPts +
    touchlineShoutFlatPts +
    midMatchGeniusFlatPts +
    heroMomentFlatPts;

  const totalEarnedPts = Math.round(rawPreMultPts * totalMultiplier);

  return {
    playMode,
    wasInstantSim: false,
    baseResultPts,
    liveCommandBonusMult,
    tacticalMastermindMult,
    touchlineShoutsCount: clampedShouts,
    touchlineShoutFlatPts,
    touchlineGeneralMult,
    midMatchAdaptationsCount,
    midMatchGeniusFlatPts,
    midMatchGeniusMult,
    heroMomentsSuccessCount: clampedHero,
    heroMomentFlatPts,
    opponentStrengthMult,
    totalMultiplier,
    totalEarnedPts,
  };
}

