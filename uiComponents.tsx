// tslint:disable
/* eslint-disable */
import { HelpCircle, Settings, Trophy } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { isHapticsEnabled, setHapticsEnabled } from './utils/nativeHaptics';
import { isBatterySaverEnabled, setBatterySaverEnabled } from './utils/batteryMode';
import { exportCareerBackupJson, importCareerBackupJson } from './utils/nativeStorage';
import {
  getVarFrequencySetting,
  setVarFrequencySetting,
  VarFrequencyMode,
} from './setPieceAndVarEngine';
import {
  ACHIEVEMENT_CATEGORY_LABELS,
  AchievementCategoryId,
  ALL_CLUBS,
  ALL_DOMESTIC_CLUBS,
  ALL_SELECTABLE_TEAMS,
  ALL_WORLD_NATION_SUPER_CLUBS,
  buildWorldNationSuperClub,
  CANVAS_UNICODE_FONT_FAMILY,
  filterSelectableTeams,
  getDomesticClubsForCountry,
  TEAM_PICKER_SCOPE_OPTIONS,
  TeamPickerScopeId,
  BUYABLE_STADIUMS_CATALOG,
  BuyableStadiumId,
  BuyableStadiumSpec,
  calculateTeamSynergyBreakdown,
  CLUB_FACILITIES_CATALOG,
  CLUB_MASCOTS_CATALOG,
  ClubData,
  ClubFacilitiesState,
  ClubFacilityId,
  ClubMascotId,
  ClubMascotSpec,
  ClubMascotState,
  COACH_FASHION_STYLES,
  COACH_STRATEGY_PROFILES,
  CoachAnimState,
  CoachArchetype,
  CoachFashionStyleId,
  COMPETITIVE_BENCHMARK_MANAGERS,
  PlayModeType,
  PreMatchBattleReport,
  computeLegendOverall,
  computePlayerGearBonuses,
  CustomLegendProfile,
  getOutfitItemsBySlot,
  getOutfitItemSpec,
  OUTFIT_CATALOG,
  OutfitItemId,
  OutfitItemSpec,
  OutfitSlotType,
  drawClubMascotCanvas,
  drawKitDisc,
  drawMatchBallCanvas,
  drawStickmanCoachCanvas,
  FAN_MUSIC_LIBRARY,
  FanMusicTrackSpec,
  fitCanvasText,
  FORMATION_DESCRIPTIONS,
  FORMATION_LIST,
  FormationName,
  FORMATIONS,
  generateClubSquad,
  getBuyableStadiumSpec,
  getClubMascotSpec,
  getCoachStrategyProfile,
  getDefaultMascotForCountry,
  getMascotEvolutionStage,
  getPlayerFatigueStatus,
  getPlayerPersonalityTraitSpec,
  getPlayStyleTraitSpec,
  evaluateDressingRoomCliques,
  getPositionalPlayStyles,
  getTrainingDrill12Spec,
  GOAL_CELEBRATION_CATALOG,
  GoalCelebrationId,
  HALFTIME_TEAM_TALKS_CATALOG,
  HalftimeTeamTalkId,
  HERO_MOMENT_CHOICES_CATALOG,
  HeroMomentChoiceId,
  KitStyle,
  LEGEND_ARCHETYPES_CATALOG,
  LegendArchetypeId,
  LegendBootColorId,
  LegendHairStyleId,
  MANAGER_ACHIEVEMENTS_CATALOG,
  MATCH_BALL_CATALOG,
  MatchBallSpec,
  PHYSIO_REHAB_COST_PER_MD,
  PLAYSTYLE_TRAITS_CATALOG,
  PositionRole,
  SquadPlayer,
  STADIUM_AMBIENCE_CATALOG,
  STADIUM_MASTERING_PRESETS,
  StadiumAmbienceId,
  StadiumMasteringPresetId,
  resolveTacticalFamily,
  TACTICAL_FAMILIES_CATALOG,
  TACTICAL_PHILOSOPHIES,
  TacticalCounterEvaluation,
  TacticalFamilyId,
  TacticalPhilosophyId,
  TeamSynergyBreakdownSpec,
  computeCommercialPerMatchPayout,
  getSponsorContractSpec,
  SPONSOR_CONTRACTS_CATALOG,
  SponsorContractId,
  SponsorContractSpec,
  StakeholderRelationsState,
  TRAINING_DRILLS_12_CATALOG,
  TrainingCategoryId,
  TrainingDrill12Id,
  TrainingDrill12Spec,
  resolveCoachFashionStyleSpec,
  WORLD_TOURNAMENTS_CATALOG,
  WorldTournamentId,
} from './clubsData';
import {
  ClubLogo,
  CountryFlag,
  drawCountryFlagOnCanvas,
  drawFlagAuthenticJerseyTorsoOnCanvas,
  getFlagAuthenticKitColorsAndPattern,
  KitJersey,
} from './countryFlags';
import {
  drawMatchStickmanPlayer,
  drawOutlinedWhiteText,
  drawWrappedOutlinedLabel,
} from './PitchCanvas';
import {
  DEFAULT_PROFILE_NAME,
  GAME_GENRE_IDENTITY,
  getWorldNationCalibration,
  PITCH_BOUNDS,
} from './constants';
import {
  DYNASTY_FLEX_CATALOG,
  LANGUAGES_LIST,
  LanguageCode,
  LanguageSpec,
  MATCH_DURATION_OPTIONS,
} from './i18nData';
import {
  InstantLanguageSelect,
  localizeReadinessLayerTitle,
  useI18n,
} from './i18nUiStrings';
import {
  ActiveHeatTalkBuffState,
  BoardroomChoiceSpec,
  BoardroomScenarioSpec,
  buildLiveFootyFeedPosts,
  buildPreMatchHeatTalkScenarios,
  computeCreatorMonetizePayout,
  DYNASTY_LEGACY_SCENARIOS,
  DynastyLegacyScenarioSpec,
  formatCompactFollowers,
  HEAT_TALK_MICROPHONE_RESPONSES,
  HeatTalkResponseOptionSpec,
  LEGEND_CAREER_RPG_CHAPTERS,
  LegendCareerRpgChoiceSpec,
  LiveFootyFeedPostSpec,
  PreMatchHeatScenarioSpec,
  SOCIAL_SCENARIOS,
  SocialDramaScenarioSpec,
  SocialScenarioChoiceSpec,
  SocialStudioPose,
  SPONSOR_BOARDROOM_SCENARIOS,
} from './scenariosBank';
import type { SaveProfilesRegistry } from './types';
import { MultilingualNameInput, sliceGraphemes } from './multilingualInput';
import {
  BentoModeId,
  BentoModePreviewCanvas,
  drawExteriorCupShowcaseStars,
  drawLuxuryTournamentCup,
  HELP_MASTER_GUIDE_SLIDES,
  HelpTutorialStageCanvas,
  ModeLivePreviewFrame,
  PreMatchHeadToHeadClashStageCanvas,
  prepareResponsiveStage,
  SaveProfilesManagerPanel,
  TournamentCupBadge,
  TournamentCupEmblem,
  useLivePreviewSize,
} from './UIWidgets';
export {
  TournamentCupBadge,
  TournamentCupEmblem,
  drawLuxuryTournamentCup,
  drawExteriorCupShowcaseStars,
};
import { gameAudio, prepareCanvas, useIsMobile } from './utils/helper';
import {
  ALL_WORLD_NATIONS_RAW,
  CELEBRATION_CATEGORY_LABELS,
  CelebrationCategory,
  celebrationNumberToId,
  CONFEDERATION_LABELS,
  ConfederationId,
  drawStickmanCelebrationCanvas100,
  generateJukebox50v50Partition,
  getCelebration100Spec,
  getCountryLoreProfile,
  Jukebox50v50CelebrationPartition,
  renderGoalCelebrationStickman,
  resolveCelebrationNumber,
  STICKMAN_100_CELEBRATIONS,
} from './worldNationsData';

/**
 * Procedural Stadium Ambience Synthesizer using gameAudio.playTone()
 */
export function triggerProceduralAmbienceSample(profile: StadiumAmbienceId) {
  switch (profile) {
    case 'ULTRAS_CURVA_DRUMS':
      gameAudio.playJumpLandingThud();
      setTimeout(() => gameAudio.playJumpLandingThud(), 160);
      setTimeout(
        () =>
          gameAudio.playTone({
            type: 'sawtooth',
            freq: 220,
            freqTo: 235,
            dur: 0.35,
            gain: 0.08,
          }),
        320,
      );
      break;
    case 'VIKING_THUNDER_CLAP':
      gameAudio.playShieldBlock();
      setTimeout(
        () =>
          gameAudio.playTone({
            type: 'triangle',
            freq: 110,
            freqTo: 95,
            dur: 0.4,
            gain: 0.14,
          }),
        140,
      );
      break;
    case 'SAMBA_BATUCADA':
      gameAudio.playJumpLandingThud();
      setTimeout(
        () =>
          gameAudio.playTone({
            type: 'triangle',
            freq: 660,
            freqTo: 880,
            dur: 0.1,
            gain: 0.09,
          }),
        120,
      );
      setTimeout(
        () =>
          gameAudio.playTone({
            type: 'triangle',
            freq: 880,
            freqTo: 660,
            dur: 0.12,
            gain: 0.09,
          }),
        240,
      );
      break;
    case 'IMPERIAL_GONG_BRASS':
      gameAudio.playSwordClash();
      setTimeout(
        () =>
          gameAudio.playTone({
            type: 'sine',
            freq: 146.83,
            freqTo: 130.81,
            dur: 0.55,
            gain: 0.14,
          }),
        90,
      );
      break;
    case 'CYBER_SYNTH_PULSE':
      gameAudio.playTone({
        type: 'sawtooth',
        freq: 110,
        freqTo: 220,
        dur: 0.18,
        gain: 0.1,
      });
      setTimeout(
        () =>
          gameAudio.playTone({
            type: 'square',
            freq: 440,
            freqTo: 587.33,
            dur: 0.18,
            gain: 0.08,
          }),
        160,
      );
      break;
    case 'BRITISH_TERRACE_ROAR':
    default:
      gameAudio.playFootstepStone();
      setTimeout(() => gameAudio.playFootstepStone(), 150);
      setTimeout(
        () =>
          gameAudio.playTone({
            type: 'triangle',
            freq: 196,
            freqTo: 246.94,
            dur: 0.3,
            gain: 0.09,
          }),
        280,
      );
      break;
  }
}

/**
 * Dynamic Auto-Fit Font Size Calculator for Coach Panels & Zones.
 * Scales font size smoothly based on character length so every label fits 100% inside its zone without truncation or cutoff.
 */
function getCoachPanelAutoFontSize(
  text: string,
  maxPx: number,
  minPx: number,
  softLimitChars = 14,
  hardLimitChars = 30,
): string {
  const len = (text || '').trim().length;
  if (len <= softLimitChars) return `${maxPx}px`;
  if (len >= hardLimitChars) return `${minPx}px`;
  const ratio =
    (len - softLimitChars) / Math.max(1, hardLimitChars - softLimitChars);
  const computed = maxPx - ratio * (maxPx - minPx);
  return `${Math.max(minPx, Math.round(computed * 10) / 10)}px`;
}

/**
 * Sleek Tailored European/Global Head Coach Couture Portrait (`CoachStickmanPortrait`)
 * Renders the 4 Iconic Pro Manager Fashion Styles (Tailored Slim Suit, Designer Turtleneck & Coat,
 * Technical Sideline Puffer Gilet & Quarter-Zip, Continental All-Black Coat & Draped Scarf)
 * with zero awkward triangle megaphone, zero oversized blocky tie, and zero circle halo!
 */
export function CoachStickmanPortrait({
  club,
  size = 52,
  frameless = false,
  archetypeOverride,
}: {
  club: ClubData;
  size?: number;
  frameless?: boolean;
  archetypeOverride?: CoachArchetype;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const arch = archetypeOverride || club.coach.archetype;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dim = 76;
    prepareCanvas(ctx, dim, dim);
    ctx.clearRect(0, 0, dim, dim);

    // Subtle pitch technical line at feet
    ctx.fillStyle = '#15803d';
    ctx.beginPath();
    ctx.roundRect(6, dim - 11, dim - 12, 7, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(10, dim - 9);
    ctx.lineTo(dim - 10, dim - 9);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.save();
    ctx.translate(dim / 2, dim - 29);
    ctx.scale(1.42, 1.42);
    drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', 0.4, 1, '', {
      hideNameplate: true,
      hideSpeechBubble: true,
      archetypeOverride: arch,
    });
    ctx.restore();
  }, [arch, club]);

  return (
    <canvas
      ref={canvasRef}
      width={76}
      height={76}
      style={{ width: size, height: size }}
      className={
        frameless
          ? 'shrink-0 object-contain drop-shadow'
          : 'shrink-0 bg-slate-950 rounded-xl border border-emerald-500/40 object-contain shadow'
      }
    />
  );
}

/**
 * 1. SLIM COMPACT TOUCHLINE HEAD COACH CARD (`w-[118px] xl:w-[136px]`)
 * Frees +260px of horizontal screen width so the live 2D Football Pitch fills ~85%+ of the screen,
 * while showcasing stylish modern Manager Couture with zero text overflow!
 */
export function StickmanCoachVsSidePanel({
  side,
  club,
  animState,
  speechBubble,
  formation,
  mentalityLabel,
  score,
  isWinning,
  isCompact,
  archetypeOverride,
  onToggleCompact,
  onTriggerPose,
}: {
  side: 'HOME' | 'AWAY';
  club: ClubData;
  animState: CoachAnimState;
  speechBubble: string;
  formation: string;
  mentalityLabel: string;
  score: number;
  isWinning: boolean;
  isCompact?: boolean;
  archetypeOverride?: CoachArchetype;
  onToggleCompact?: () => void;
  onTriggerPose?: (state: CoachAnimState, bubble: string) => void;
}) {
  const c = club.coach;
  const isHome = side === 'HOME';
  const cleanMentality = mentalityLabel.replace(/_/g, ' ');
  const defaultBubble =
    speechBubble ||
    (animState === 'CELEBRATING'
      ? 'GOAL!! VAMOS!'
      : animState === 'SHOUTING'
        ? 'PRESS HIGH!'
        : animState === 'FRUSTRATED'
          ? 'TRACK BACK!'
          : animState === 'GALAXY_BRAIN'
            ? 'HALF-SPACES!'
            : animState === 'BOTTLE_KICK'
              ? 'WAKE UP!'
              : animState === 'VAR_SIGNAL'
                ? 'CHECK VAR!'
                : isWinning
                  ? 'HOLD SHAPE!'
                  : 'PUSH UP!');

  const shortCoachName = c.name.split(' ').pop() || c.name;

  if (isCompact) {
    return (
      <button
        type="button"
        onClick={onToggleCompact}
        title="Click to expand Touchline Coach Card"
        className={`flex flex-col items-center gap-1 bg-slate-900 border ${isHome ? 'border-emerald-500/70' : 'border-amber-500/70'
          } rounded-xl p-1.5 shadow-lg shrink-0 w-[64px]`}>
        <ClubLogo club={club} size={22} />
        <CoachStickmanPortrait
          club={club}
          size={40}
          frameless
          archetypeOverride={archetypeOverride}
        />
        <span className="text-[9px] font-black text-white truncate w-full text-center">
          {shortCoachName}
        </span>
      </button>
    );
  }

  return (
    <aside
      className={`w-[118px] xl:w-[136px] h-full shrink-0 bg-slate-900 border ${isHome ? 'border-emerald-500/60' : 'border-amber-500/60'
        } rounded-2xl p-1.5 flex flex-col justify-start gap-1 shadow-xl relative overflow-hidden select-none`}>
      {/* Top Badge + Club & Coach Identity */}
      <div className="flex flex-col gap-1 z-10 shrink-0">
        <div className="flex items-center justify-between gap-1">
          <span
            className={`text-[8.5px] font-black px-1.5 py-0.5 rounded uppercase whitespace-nowrap ${isHome
              ? 'bg-emerald-500 text-slate-950'
              : 'bg-amber-400 text-slate-950'
              }`}>
            {isHome ? 'HOME' : 'RIVAL'}
          </span>
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-black text-white bg-slate-950 px-1.5 py-0.5 rounded border border-slate-700">
              {score}
            </span>
            {onToggleCompact && (
              <button
                type="button"
                onClick={onToggleCompact}
                title="Collapse Coach Card to Corner Badge"
                className="text-[9px] font-black bg-slate-950 hover:bg-slate-800 text-slate-300 px-1 py-0.5 rounded border border-slate-700">
                ⊟
              </button>
            )}
          </div>
        </div>

        <div className="bg-slate-950 border border-slate-800 rounded-lg px-1.5 py-1 flex flex-col gap-0.5 min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <ClubLogo club={club} size={17} />
            <CountryFlag
              country={club.countryCode}
              flagEmoji={club.countryFlag}
              size={13}
            />
            <span className="text-[10px] font-black text-white truncate flex-1">
              {club.code}
            </span>
          </div>
          <div
            style={{
              fontSize: getCoachPanelAutoFontSize(shortCoachName, 10, 8, 10, 18),
            }}
            className="font-black text-emerald-300 truncate leading-tight">
            {shortCoachName}
          </div>
        </div>
      </div>

      {/* Compact Speech Callout */}
      <div
        className={`z-10 min-h-[30px] rounded-lg px-1.5 py-1 border flex items-center justify-center text-center shrink-0 ${animState === 'CELEBRATING'
          ? 'bg-emerald-500 border-white text-slate-950'
          : animState === 'FRUSTRATED' || animState === 'BOTTLE_KICK'
            ? 'bg-rose-600 border-amber-300 text-white'
            : 'bg-slate-950 border-emerald-500/50 text-emerald-200'
          }`}>
        <div
          style={{
            fontSize: getCoachPanelAutoFontSize(defaultBubble, 9.2, 7.5, 12, 24),
          }}
          className="font-black uppercase leading-tight break-words w-full line-clamp-2">
          &ldquo;{defaultBubble}&rdquo;
        </div>
      </div>

      {/* Tailored Couture Manager Stage */}
      <LiveStickmanCoachStageCanvas
        club={club}
        animState={animState}
        isHome={isHome}
        defaultBubble={defaultBubble}
        archetypeOverride={archetypeOverride}
      />

      {/* Compact Tactical Readout & Quick Gesture Triggers */}
      <div className="flex flex-col gap-1 z-10 shrink-0">
        <div className="bg-slate-950 border border-slate-800 rounded-lg px-1.5 py-1 flex flex-col gap-0.5 text-[9px]">
          <div className="flex items-center justify-between gap-1">
            <span className="text-slate-400 font-bold">Shape</span>
            <span className="font-black text-emerald-400 truncate">
              {formation}
            </span>
          </div>
          <div className="flex items-center justify-between gap-1 border-t border-slate-800/80 pt-0.5">
            <span className="text-slate-400 font-bold">Style</span>
            <span className="font-black text-amber-300 truncate">
              {cleanMentality}
            </span>
          </div>
        </div>

        {isHome && onTriggerPose && (
          <div className="grid grid-cols-4 gap-0.5">
            <button
              type="button"
              onClick={() => onTriggerPose('SHOUTING', 'PRESS HIGH!')}
              title="Touchline Instruction"
              className="min-h-[26px] bg-slate-800 hover:bg-emerald-600 text-white rounded text-[10px] font-black flex items-center justify-center">
              📣
            </button>
            <button
              type="button"
              onClick={() => onTriggerPose('GALAXY_BRAIN', 'HALF-SPACES!')}
              title="Tactical Study"
              className="min-h-[26px] bg-slate-800 hover:bg-sky-600 text-white rounded text-[10px] font-black flex items-center justify-center">
              🧠
            </button>
            <button
              type="button"
              onClick={() => onTriggerPose('BOTTLE_KICK', 'WAKE UP!')}
              title="Sideline Passion"
              className="min-h-[26px] bg-slate-800 hover:bg-rose-600 text-white rounded text-[10px] font-black flex items-center justify-center">
              🔥
            </button>
            <button
              type="button"
              onClick={() => onTriggerPose('VAR_SIGNAL', 'CHECK VAR!')}
              title="VAR Review Signal"
              className="min-h-[26px] bg-slate-800 hover:bg-amber-500 text-white rounded text-[10px] font-black flex items-center justify-center">
              📺
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

/**
 * Slim Vertical Touchline Canvas Stage for Pro Couture Head Coaches (`136x210` stage).
 */
function LiveStickmanCoachStageCanvas({
  club,
  animState,
  isHome,
  defaultBubble,
  archetypeOverride,
}: {
  club: ClubData;
  animState: CoachAnimState;
  isHome: boolean;
  defaultBubble: string;
  archetypeOverride?: CoachArchetype;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let rafId = 0;
    const renderFrame = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = 136;
          const h = 210;
          prepareCanvas(ctx, w, h);
          const t = nowMs * 0.001;

          const grad = ctx.createLinearGradient(0, 0, 0, h);
          grad.addColorStop(0, '#020617');
          grad.addColorStop(0.74, '#0f172a');
          grad.addColorStop(1, '#064e3b');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          // Turf & Technical Area Dashed Chalk Line
          const turfTop = h - 54;
          ctx.fillStyle = '#15803d';
          ctx.fillRect(0, turfTop, w, 54);
          ctx.fillStyle = '#166534';
          ctx.fillRect(0, turfTop + 14, w, 40);
          ctx.strokeStyle = 'rgba(255,255,255,0.82)';
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.moveTo(8, turfTop + 5);
          ctx.lineTo(w - 8, turfTop + 5);
          ctx.stroke();
          ctx.setLineDash([]);

          const paceOffset =
            animState === 'PACING'
              ? Math.sin(t * 2.0) * 10
              : Math.sin(t * 4.5) * 3;

          ctx.save();
          ctx.translate(w / 2 + paceOffset, h - 101);
          ctx.scale(2.32, 2.32);
          drawStickmanCoachCanvas(
            ctx,
            0,
            0,
            club,
            animState,
            t,
            isHome ? 1 : -1,
            '',
            {
              hideNameplate: true,
              hideSpeechBubble: true,
              archetypeOverride,
            },
          );
          ctx.restore();

          // Couture Style Tag Plate at Bottom
          const plateH = 22;
          ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
          ctx.fillRect(0, h - plateH, w, plateH);
          ctx.strokeStyle = isHome ? '#10b981' : '#f59e0b';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(0, h - plateH);
          ctx.lineTo(w, h - plateH);
          ctx.stroke();

          const fSpec = resolveCoachFashionStyleSpec(
            archetypeOverride || club.coach.archetype,
          );
          const coutureShort = `#${fSpec.number}/${COACH_FASHION_STYLES.length} ${fSpec.shortLabel}`;
          fitCanvasText(ctx, coutureShort, w - 12, 9.5, 7, '900');
          ctx.fillStyle = '#a7f3d0';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(coutureShort, w / 2, h - plateH / 2 + 0.5);
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [archetypeOverride, club, animState, isHome, defaultBubble]);

  return (
    <div className="flex-1 min-h-[120px] bg-slate-950 border border-slate-800 rounded-xl relative flex items-center justify-center overflow-hidden shadow-inner">
      <canvas
        ref={canvasRef}
        width={136}
        height={210}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

/**
 * 2. DYNAMIC STICKMAN ANIMATION LIBRARY — 100 CONTINUOUSLY MOVING TEAM GOAL CELEBRATIONS STAGE
 * Uses a continuous 60 FPS `requestAnimationFrame` loop calling `drawStickmanCelebrationCanvas100`
 * so the stickmen NEVER freeze on a single frame!
 */
export function StickmanGoalCelebrationStage({
  celebrationId,
  club,
  scorerName,
  compact = false,
  tournamentId,
  showChampionshipPodium = false,
}: {
  celebrationId: GoalCelebrationId;
  club: ClubData;
  scorerName: string;
  compact?: boolean;
  tournamentId?: WorldTournamentId | string;
  showChampionshipPodium?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 960, compact ? 175 : 320);
  const spec = getCelebration100Spec(celebrationId);
  const catInfo = CELEBRATION_CATEGORY_LABELS[spec.category];

  useEffect(() => {
    let rafId = 0;
    const renderLoop = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            compact ? 175 : 210,
            compact ? 560 : 720,
          );
          const t = nowMs * 0.001;
          drawStickmanCelebrationCanvas100(
            ctx,
            w,
            h,
            celebrationId,
            club.primaryColor,
            club.secondaryColor,
            club.awayColor,
            club.countryFlag,
            club.name,
            scorerName,
            t,
          );

          if (showChampionshipPodium && tournamentId) {
            const podX = w - 88;
            const turfY = h * 0.68;
            ctx.save();
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(podX - 34, turfY - 108, 68, 110, 8);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            ctx.roundRect(podX - 28, turfY - 22, 56, 22, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#991b1b';
            ctx.fillRect(podX - 24, turfY - 25, 48, 4);
            ctx.restore();

            drawLuxuryTournamentCup(
              ctx,
              podX,
              turfY - 25 + Math.sin(t * 4) * 1.5,
              1.42,
              tournamentId,
              false,
              t,
              [club.primaryColor, club.secondaryColor],
            );

            drawExteriorCupShowcaseStars(
              ctx,
              podX - 34,
              turfY - 108,
              68,
              106,
              t,
              {
                compact: true,
                primaryColor: '#fbbf24',
                secondaryColor: '#34d399',
              },
            );
          }
        }
      }
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);
    return () => cancelAnimationFrame(rafId);
  }, [
    celebrationId,
    club,
    compact,
    scorerName,
    showChampionshipPodium,
    sizeRef,
    tournamentId,
  ]);

  if (!compact) {
    return (
      <ModeLivePreviewFrame containerRef={containerRef}>
        <canvas ref={canvasRef} className="w-full h-full block" />
      </ModeLivePreviewFrame>
    );
  }

  return (
    <div className="w-full bg-slate-950 border-2 border-emerald-400/80 rounded-2xl p-2.5 flex flex-col gap-1.5 shadow-2xl overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded-md uppercase shadow">
            #{spec.number}/100 • {spec.badge}
          </span>
          {catInfo && (
            <span className="text-[10px] font-bold bg-slate-900 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded-md">
              {catInfo.icon} {catInfo.label}
            </span>
          )}
          <span className="text-xs sm:text-sm font-black text-white">
            ★ {spec.name}
          </span>
        </div>
        <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
          <ClubLogo club={club} size={18} />
          <CountryFlag
            country={club.countryCode}
            flagEmoji={club.countryFlag}
            size={14}
          />
          <span>
            {club.name} • {scorerName}
          </span>
        </span>
      </div>

      <div
        ref={containerRef}
        className="w-full h-36 sm:h-44 rounded-xl overflow-hidden border border-emerald-500/40 bg-slate-950 relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </div>
  );
}

export const StickmanCelebrationStage = StickmanGoalCelebrationStage;

/**
 * Animated SVG Post-Match Stickman Scene for Victory, Draw, and Defeat!
 */
export function PostMatchStickmanScene({
  outcome,
  homeClub,
  awayClub,
  homeScore,
  awayScore,
  celebrationId,
  scorerName,
  tournamentId,
}: {
  outcome: 'WIN' | 'DRAW' | 'LOSS';
  homeClub: ClubData;
  awayClub: ClubData;
  homeScore: number;
  awayScore: number;
  celebrationId?: GoalCelebrationId;
  scorerName?: string;
  tournamentId?: WorldTournamentId | string;
}) {
  if (outcome === 'WIN') {
    return (
      <StickmanGoalCelebrationStage
        celebrationId={celebrationId || homeClub.lore.defaultCelebration}
        club={homeClub}
        scorerName={scorerName || 'Captain'}
        tournamentId={tournamentId || homeClub.tournamentId || 'GWC'}
        showChampionshipPodium
      />
    );
  }

  return (
    <div className="w-full bg-slate-950 border border-emerald-500/40 rounded-xl p-2.5 flex flex-col items-center gap-1.5 relative overflow-hidden">
      <svg
        viewBox="0 0 520 130"
        className="w-full h-28 sm:h-32 rounded-lg bg-slate-900">
        {/* Pitch Turf Floor */}
        <rect x="0" y="96" width="520" height="34" fill="#15803d" />
        <line
          x1="0"
          y1="98"
          x2="520"
          y2="98"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="2"
        />

        {outcome === 'DRAW' && (
          <g>
            {/* Tactical Chalkboard in Center */}
            <rect
              x="215"
              y="18"
              width="90"
              height="44"
              rx="4"
              fill="#0f172a"
              stroke="#38bdf8"
              strokeWidth="2"
            />
            <text
              x="260"
              y="36"
              textAnchor="middle"
              fill="#38bdf8"
              fontSize="9"
              fontWeight="900">
              4D CHESS DRAW
            </text>
            <text
              x="260"
              y="52"
              textAnchor="middle"
              fill="#fbbf24"
              fontSize="13"
              fontWeight="900">
              {homeScore} - {awayScore}
            </text>

            {/* Home Coach Shaking Hands */}
            <g transform="translate(232, 74)">
              <circle
                cx="0"
                cy="-14"
                r="7"
                fill={homeClub.coach.skinColor}
                stroke="#020617"
                strokeWidth="1.8"
              />
              <rect
                x="-7"
                y="-6"
                width="14"
                height="18"
                rx="3"
                fill={homeClub.coach.outfitColor}
                stroke={homeClub.primaryColor}
                strokeWidth="2"
              />
              <line
                x1="7"
                y1="-2"
                x2="28"
                y2="2"
                stroke={homeClub.primaryColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="-7"
                y1="-2"
                x2="-15"
                y2="6"
                stroke={homeClub.primaryColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="-3"
                y1="12"
                x2="-6"
                y2="24"
                stroke="#e2e8f0"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="3"
                y1="12"
                x2="6"
                y2="24"
                stroke="#e2e8f0"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Away Coach Shaking Hands */}
            <g transform="translate(288, 74)">
              <circle
                cx="0"
                cy="-14"
                r="7"
                fill={awayClub.coach.skinColor}
                stroke="#020617"
                strokeWidth="1.8"
              />
              <rect
                x="-7"
                y="-6"
                width="14"
                height="18"
                rx="3"
                fill={awayClub.coach.outfitColor}
                stroke={awayClub.primaryColor}
                strokeWidth="2"
              />
              <line
                x1="-7"
                y1="-2"
                x2="-28"
                y2="2"
                stroke={awayClub.primaryColor}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <line
                x1="7"
                y1="-2"
                x2="15"
                y2="6"
                stroke={awayClub.primaryColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="-3"
                y1="12"
                x2="-6"
                y2="24"
                stroke="#e2e8f0"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="3"
                y1="12"
                x2="6"
                y2="24"
                stroke="#e2e8f0"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Handshake Spark */}
            <circle cx="260" cy="76" r="5" fill="#fbbf24">
              <animate
                attributeName="r"
                values="3;8;3"
                dur="0.9s"
                repeatCount="indefinite"
              />
            </circle>

            <text
              x="260"
              y="118"
              textAnchor="middle"
              fill="#e2e8f0"
              fontSize="11"
              fontWeight="900">
              🤝 INTENSE TOUCHLINE HANDSHAKE! Coach {homeClub.coach.name} &amp;
              Coach {awayClub.coach.name}
            </text>
          </g>
        )}

        {outcome === 'LOSS' && (
          <g>
            {/* Cartoon Rain Cloud Over Dugout */}
            <g transform="translate(260, 24)">
              <ellipse cx="0" cy="0" rx="34" ry="12" fill="#64748b" />
              <circle cx="-16" cy="-5" r="12" fill="#94a3b8" />
              <circle cx="4" cy="-8" r="14" fill="#94a3b8" />
              <circle cx="20" cy="-4" r="10" fill="#64748b" />
              {/* Drizzling Rain Drops */}
              <line
                x1="-18"
                y1="14"
                x2="-22"
                y2="26"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round">
                <animate
                  attributeName="y1"
                  values="12;24;12"
                  dur="0.8s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y2"
                  values="20;32;20"
                  dur="0.8s"
                  repeatCount="indefinite"
                />
              </line>
              <line
                x1="0"
                y1="14"
                x2="-4"
                y2="26"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round">
                <animate
                  attributeName="y1"
                  values="16;28;16"
                  dur="0.7s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y2"
                  values="24;36;24"
                  dur="0.7s"
                  repeatCount="indefinite"
                />
              </line>
              <line
                x1="18"
                y1="14"
                x2="14"
                y2="26"
                stroke="#38bdf8"
                strokeWidth="2"
                strokeLinecap="round">
                <animate
                  attributeName="y1"
                  values="10;22;10"
                  dur="0.9s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="y2"
                  values="18;30;18"
                  dur="0.9s"
                  repeatCount="indefinite"
                />
              </line>
            </g>

            {/* Broken Tactical Chalkboard on Left */}
            <g transform="translate(165, 70)">
              <rect
                x="-32"
                y="-22"
                width="64"
                height="40"
                rx="3"
                fill="#0f172a"
                stroke="#ef4444"
                strokeWidth="2"
              />
              <line
                x1="-22"
                y1="-12"
                x2="20"
                y2="10"
                stroke="#ef4444"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              <text
                x="0"
                y="2"
                textAnchor="middle"
                fill="#fca5a5"
                fontSize="9"
                fontWeight="900">
                PLAN B?!
              </text>
            </g>

            {/* Stickman Coach Facepalming / Hands on Head */}
            <g transform="translate(260, 74)">
              <circle
                cx="0"
                cy="-13"
                r="7"
                fill={homeClub.coach.skinColor}
                stroke="#020617"
                strokeWidth="1.8"
              />
              <rect
                x="-7"
                y="-5"
                width="14"
                height="18"
                rx="3"
                fill={homeClub.coach.outfitColor}
                stroke="#ef4444"
                strokeWidth="2"
              />
              {/* Hands on head */}
              <polyline
                points="-7,-2 -15,-12 -6,-18"
                fill="none"
                stroke={homeClub.primaryColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <polyline
                points="7,-2 15,-12 6,-18"
                fill="none"
                stroke={homeClub.primaryColor}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="-4"
                y1="13"
                x2="-7"
                y2="24"
                stroke="#94a3b8"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="4"
                y1="13"
                x2="7"
                y2="24"
                stroke="#94a3b8"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Overturned Water Bottle on Right */}
            <g transform="translate(310, 91)">
              <rect x="0" y="0" width="12" height="6" rx="2" fill="#38bdf8" />
              <path
                d="M12,3 Q22,1 28,5"
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="2"
              />
            </g>

            <text
              x="260"
              y="118"
              textAnchor="middle"
              fill="#fca5a5"
              fontSize="11"
              fontWeight="900">
              🌧️ DUGOUT RAIN CLOUD! Coach {homeClub.coach.name} vows tactical
              revenge next matchday!
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * 22-Language Selector Modal / Popover Grid with Cultural Broadcast Tone Badges
 */
export function LanguageSelectorModal({
  currentLang,
  onSelectLang,
  onClose,
}: {
  currentLang: LanguageCode;
  onSelectLang: (code: LanguageCode) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Select Language and Commentary Tone"
      data-playground-modal="true"
      className="fixed inset-0 z-[1050] bg-slate-950 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center px-8 py-2 sm:p-3">
        <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3.5 sm:p-5 shadow-2xl flex flex-col justify-start gap-3">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2 shrink-0">
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                {t.selectLangSub}
              </div>
              <h2 className="text-base sm:text-lg font-black text-white">
                🌍 {t.selectLangHeader}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[48px] min-h-[48px] sm:min-h-[40px] px-3.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black text-xs shrink-0">
              ✕ {t.close}
            </button>
          </div>

          <div
            data-i18n-skip="true"
            className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
            {LANGUAGES_LIST.map((l) => {
              const isSelected = l.code === currentLang;
              return (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => {
                    onSelectLang(l.code);
                    onClose();
                  }}
                  className={`min-h-[52px] px-2.5 py-1.5 rounded-xl border text-left flex items-center gap-2 transition-all ${isSelected
                    ? 'bg-emerald-950 border-emerald-400 ring-1 ring-emerald-400 shadow-lg'
                    : 'bg-slate-950 border-slate-800 hover:bg-slate-800 hover:border-emerald-500/45'
                    }`}>
                  <CountryFlag
                    country={l.code}
                    flagEmoji={l.flag}
                    size={20}
                    title={l.englishName}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black text-white truncate">
                      {l.nativeName}
                    </div>
                    <div className="text-[9.5px] text-amber-300 font-bold truncate">
                      {l.code.toUpperCase()} • {l.englishName}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 3. EXPANDED SOCIAL MEDIA HEAT TALKS & DYNAMIC "LMAO MOMENTS" — SINGLE-POST FOOTYX SPOTLIGHT CAROUSEL
 */
export function SocialMediaFanFeed({
  langSpec,
  outcome,
  userClub,
  opponentClub,
  homeScore,
  awayScore,
  starPlayerName,
  onPostViralReply,
}: {
  langSpec: LanguageSpec;
  outcome: 'WIN' | 'DRAW' | 'LOSS';
  userClub: ClubData;
  opponentClub: ClubData;
  homeScore: number;
  awayScore: number;
  starPlayerName: string;
  onPostViralReply?: (replyText: string) => void;
}) {
  const [postIdx, setPostIdx] = useState<number>(0);
  const [selectedReplyIdx, setSelectedReplyIdx] = useState<number | null>(null);
  const scoreStr = `${homeScore}-${awayScore}`;
  const basePosts =
    outcome === 'WIN'
      ? langSpec.socialTemplates.winPosts(
        userClub.name,
        opponentClub.name,
        scoreStr,
        userClub.coach.name,
        starPlayerName,
      )
      : outcome === 'DRAW'
        ? langSpec.socialTemplates.drawPosts(
          userClub.name,
          opponentClub.name,
          scoreStr,
          userClub.coach.name,
        )
        : langSpec.socialTemplates.lossPosts(
          userClub.name,
          opponentClub.name,
          scoreStr,
          userClub.coach.name,
        );

  const allPosts = [
    {
      handle: basePosts[0]?.handle || '@FootyCentralLive',
      badge: basePosts[0]?.badge || 'Official Match Feed',
      text:
        basePosts[0]?.text ||
        `${userClub.name} ${scoreStr} ${opponentClub.name} — what a matchday under the floodlights!`,
      replyHandle: `@${userClub.code}_UltrasOfficial`,
      replyText: `Every flag, every voice in ${userClub.stadiumName} stood behind Coach ${userClub.coach.name} today!`,
      likes: basePosts[0]?.likes || '118.4K',
      reposts: basePosts[0]?.reposts || '34.2K',
      tag: '#FootballFantasticFCs',
    },
    {
      handle: '@FootyTrollCartel',
      badge: '😂 Viral Meme Page',
      text:
        outcome === 'WIN'
          ? `Coach ${opponentClub.coach.name} really parked a Boeing 747 in the 6-yard box and STILL got cooked ${scoreStr} by ${starPlayerName} 😭✈️💀`
          : outcome === 'DRAW'
            ? `Both stickman coaches waving imaginary VAR screens at 89' while the ball hits the crossbar twice — absolute cinema ✋😐🤚`
            : `Bro Coach ${userClub.coach.name} kicked the touchline water bottle so hard NASA just tracked it passing the International Space Station LMAO 🚀🍼💀`,
      replyHandle: `@${userClub.code}_RatioKing`,
      replyText:
        outcome === 'WIN'
          ? `Hold this tactical ratio + ${userClub.name} owns the touchline + ${starPlayerName} is in your defenders' dreams 📈🔥`
          : `Wait till we tweak the Hardcore Tactician sliders next matchday, receipts are saved! 📝👀`,
      likes: '94.6K',
      reposts: '28.1K',
      tag: '#LMAOMoments',
    },
    {
      handle: '@xG_Nerd_2026',
      badge: '🧠 Tactical Thread',
      text: `1/14 THREAD: Why ${userClub.name}'s inverted full-back geometry under Coach ${userClub.coach.name} broke the 2026 spatial matrix today ("Let him cook 🔥"):`,
      replyHandle: `@Salty${opponentClub.code}Ultra`,
      replyText: `"Spatial matrix" bro our defender literally slipped on turf confetti 😭 touch grass!`,
      likes: '51.2K',
      reposts: '11.4K',
      tag: '#TacticalChess',
    },
  ];

  const activePost = allPosts[postIdx % allPosts.length] || allPosts[0];

  const interactiveReplies = [
    `🔥 "Let Coach ${userClub.coach.name} cook! The dynasty is inevitable 🐐"`,
    `💀 "Rival coach still looking for the water bottle he kicked into orbit 🚀"`,
    `📜 "Reciting ${userClub.lore.poetLaureateName}'s verse in the streets tonight!"`,
  ];

  return (
    <div className="w-full bg-slate-950 border border-emerald-500/40 rounded-xl p-3 flex flex-col gap-2.5">
      {/* Row 1: Single-Post Carousel Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPostIdx((p) => (p - 1 + allPosts.length) % allPosts.length);
              gameAudio.playCrispClick();
            }}
            className="min-h-[32px] px-2.5 py-1 bg-slate-900 hover:bg-emerald-600 text-slate-200 hover:text-slate-950 border border-slate-700 rounded-lg font-black text-xs whitespace-nowrap">
            ◀ Prev Post
          </button>
          <span className="text-xs font-black text-emerald-400 uppercase tracking-wider whitespace-nowrap">
            📱 FOOTYX FAN BANTER SPOTLIGHT ({postIdx + 1}/{allPosts.length})
          </span>
          <button
            type="button"
            onClick={() => {
              setPostIdx((p) => (p + 1) % allPosts.length);
              gameAudio.playCrispClick();
            }}
            className="min-h-[32px] px-2.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs whitespace-nowrap shadow">
            Next Post ▶
          </button>
        </div>
        <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/40 font-black px-2.5 py-0.5 rounded whitespace-nowrap flex items-center gap-1.5">
          <span>🔥 #1 TRENDING •</span>
          <CountryFlag country={userClub.countryCode} size={14} />
          <span>
            {userClub.code} {scoreStr} {opponentClub.code}
          </span>
          <CountryFlag country={opponentClub.countryCode} size={14} />
        </span>
      </div>

      {/* Row 2: Single Spotlighted Viral Post Card */}
      <div className="bg-slate-900 border-2 border-amber-500/50 rounded-xl p-3 flex flex-col gap-2 text-xs shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-black text-amber-300">
            {activePost.handle}
          </span>
          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            {activePost.badge}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-white font-semibold leading-snug">
          {activePost.text}
        </p>
        <div className="pl-3 border-l-2 border-emerald-400 bg-slate-950 rounded-r-lg p-2">
          <div className="text-[11px] font-black text-emerald-400">
            ↳ {activePost.replyHandle}
          </div>
          <div className="text-xs text-slate-200 leading-snug">
            {activePost.replyText}
          </div>
        </div>
        <div className="flex items-center gap-4 text-[11px] text-slate-400 font-bold border-t border-slate-800 pt-1.5">
          <span className="text-rose-400">♥ {activePost.likes} Likes</span>
          <span className="text-emerald-400">⇄ {activePost.reposts} Reposts</span>
          <span className="text-amber-300">{activePost.tag}</span>
        </div>
      </div>

      {/* Row 3: Player Interactive Banter Reply Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[10px] font-black text-emerald-400 uppercase whitespace-nowrap">
          💬 Drop Official Gaffer Clapback:
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {interactiveReplies.map((rep, rIdx) => (
            <button
              key={rIdx}
              type="button"
              onClick={() => {
                setSelectedReplyIdx(rIdx);
                gameAudio.playPowerupChime();
                onPostViralReply?.(rep);
              }}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all ${selectedReplyIdx === rIdx
                ? 'bg-emerald-500 border-white text-slate-950 font-black'
                : 'bg-slate-950 border-slate-700 text-slate-200 hover:border-emerald-400'
                }`}>
              {rep}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Dual-Zone HD Gear & Locker Room Showcase (`OutfitRunwayActionStageCanvas`):
 *  - Natural ~65% Slower Smooth Athletic Cadence (`calmT = t * 0.35` / `t * 2.2` rhythm)
 *  - Left/Center Stage (`2.3x` Stickman Performing Gear-Specific Slow-Mo Action for Shirts, Boots & All 8 Accessories)
 *  - Right-Side `🔍 GEAR CLOSE-UP` Magnifier Frame displaying a crisp zoomed vector illustration of the active item!
 */
export function OutfitRunwayActionStageCanvas({
  club,
  player,
  slideIndex,
  activeAmbience,
  activeGearSlot = 'SHIRT',
  activeGearItem,
  coachArchetypeOverride,
  previewGearOverride,
  kitVariant = 'HOME',
}: {
  club: ClubData;
  player: SquadPlayer;
  slideIndex: number;
  activeAmbience: StadiumAmbienceId;
  activeGearSlot?: OutfitSlotType;
  activeGearItem?: OutfitItemSpec;
  coachArchetypeOverride?: CoachArchetype;
  previewGearOverride?: {
    equippedShirtId?: OutfitItemId;
    equippedBootsId?: OutfitItemId;
    equippedAccessoryId?: OutfitItemId;
    preferLongSleeve?: boolean;
  };
  kitVariant?: 'HOME' | 'AWAY';
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderRoom = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            285,
            880,
          );
          const t = nowMs * 0.001;
          // Slow, graceful athletic cadence (~65% slower than match sprint!)
          const calmT = t * 0.35;
          const rhythm = t * 2.2;

          // Backdrop
          const grad = ctx.createLinearGradient(0, 0, 0, h);
          grad.addColorStop(0, '#020617');
          grad.addColorStop(0.7, '#0f172a');
          grad.addColorStop(1, '#064e3b');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);

          // Generous dedicated label band below floor so feet/rings never touch text!
          const groundY = h - 72;
          const labelTopY = groundY + 34;
          ctx.fillStyle = '#090d16';
          ctx.fillRect(0, groundY, w, h - groundY);
          ctx.strokeStyle = club.primaryColor;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(0, groundY);
          ctx.lineTo(w, groundY);
          ctx.stroke();

          if (slideIndex === 0) {
            const eqShirt =
              previewGearOverride?.equippedShirtId || player.equippedShirtId;
            const eqBoots =
              previewGearOverride?.equippedBootsId || player.equippedBootsId;
            const eqAcc =
              previewGearOverride?.equippedAccessoryId ||
              player.equippedAccessoryId;
            const prefLong =
              previewGearOverride?.preferLongSleeve !== undefined
                ? previewGearOverride.preferLongSleeve
                : player.preferLongSleeve;

            const gearComputed = computePlayerGearBonuses({
              equippedShirtId: eqShirt,
              equippedBootsId: eqBoots,
              equippedAccessoryId: eqAcc,
              preferLongSleeve: prefLong,
            });
            const kitPair = getFlagAuthenticKitColorsAndPattern(club.countryCode);
            const activeKit =
              kitVariant === 'AWAY' ? kitPair.away : kitPair.home;
            const itemSpec =
              activeGearItem ||
              (activeGearSlot === 'BOOTS'
                ? gearComputed.boots
                : activeGearSlot === 'ACCESSORY'
                  ? gearComputed.accessory
                  : gearComputed.shirt);

            // ================================================================
            // ZONE 1 (LEFT / CENTER): 2.3x STICKMAN SLOW-MO ACTION STAGE
            // ================================================================
            const closeUpBoxW = Math.min(304, Math.max(228, Math.round(w * 0.31)));
            const runwayRight = Math.max(480, w - closeUpBoxW - 24);
            const stageCx = runwayRight * 0.5;
            const stageFloorY = groundY - 4;
            const leftMannequinX = Math.max(68, runwayRight * 0.16);
            const rightMannequinX = Math.min(runwayRight - 68, runwayRight * 0.84);

            // Emerald Turf Spotlight Platform
            ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.ellipse(stageCx, groundY - 6, 108, 10, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Home & Away Mini Comparison Mannequins on Far Flanks (bounded 2-line columns!)
            drawMatchStickmanPlayer(ctx, {
              x: leftMannequinX,
              y: groundY - 12,
              vx: 4,
              animTime: calmT,
              countryCode: club.countryCode,
              kitVariant: 'HOME',
              shirtNumber: player.shirtNumber,
              displayName: 'HOME',
              positionLabel: club.countryCode,
              scale: 1.24,
              equippedShirtId: eqShirt,
              equippedBootsId: eqBoots,
              equippedAccessoryId: eqAcc,
              preferLongSleeve: prefLong,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#${player.shirtNumber} HOME • ${club.countryCode}`,
              leftMannequinX,
              labelTopY,
              runwayRight * 0.22,
              10,
              '#FFFFFF',
              2,
            );

            drawMatchStickmanPlayer(ctx, {
              x: rightMannequinX,
              y: groundY - 12,
              vx: -4,
              animTime: calmT,
              countryCode: club.countryCode,
              kitVariant: 'AWAY',
              shirtNumber: player.shirtNumber,
              displayName: 'AWAY',
              positionLabel: club.countryCode,
              scale: 1.24,
              equippedShirtId: eqShirt,
              equippedBootsId: eqBoots,
              equippedAccessoryId: eqAcc,
              preferLongSleeve: prefLong,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#${player.shirtNumber} AWAY • ${club.countryCode}`,
              rightMannequinX,
              labelTopY,
              runwayRight * 0.22,
              10,
              '#FFFFFF',
              2,
            );

            // Determine Gear-Specific Signature Slow-Mo Pose & Prop Choreography!
            const accVisual = gearComputed.accessory.accessoryVisual || 'NONE';
            let heroPose:
              | 'IDLE'
              | 'RUN'
              | 'KICK'
              | 'HEADER'
              | 'CHEST_TRAP'
              | 'CELEBRATE'
              | 'GK_DIVE' = 'IDLE';
            let heroVx = Math.sin(rhythm * 0.5) * 8;
            let actionLabel = 'CHEST-TRAP & 180° KIT TURN';

            if (activeGearSlot === 'SHIRT') {
              heroPose = Math.sin(rhythm) > 0.25 ? 'CHEST_TRAP' : 'IDLE';
              // Smooth 180° turn left & right so sleeves, collars, weaves and flag crest shine
              heroVx = Math.cos(rhythm * 0.65) >= 0 ? 6 : -6;
              const sCut = gearComputed.shirt.sleeveCut;
              actionLabel =
                sCut === 'SLEEVELESS'
                  ? 'SLEEVELESS MUSCLE-CUT CHEST-TRAP & TURN'
                  : sCut === 'THREE_QUARTER'
                    ? '3/4 RAGLAN SLEEVE PLAYMAKER TURN'
                    : sCut === 'PADDED_LONG'
                      ? 'PADDED-ELBOW ARMOR CHEST-TRAP & TURN'
                      : sCut === 'TURTLENECK_LONG'
                        ? 'SUB-ZERO TURTLENECK COMPRESSION TURN'
                        : gearComputed.isLongSleeve
                          ? 'LONG-SLEEVE THERMAL CHEST-TRAP & TURN'
                          : 'SHORT-SLEEVE AERO CHEST-TRAP & TURN';
            } else if (activeGearSlot === 'BOOTS') {
              heroPose = Math.sin(rhythm) > 0.15 ? 'KICK' : 'RUN';
              heroVx = 12;
              actionLabel = gearComputed.boots.isLaceless
                ? 'LACELESS INSTEP VOLLEY & STEP-OVER'
                : gearComputed.boots.hasFoldTongue
                  ? 'FOLD-TONGUE FINESSE CURLER & STEP-OVER'
                  : 'SLOW-MO STEP-OVER & FINESSE VOLLEY';
            } else {
              switch (accVisual) {
                case 'WRIST_TAPE':
                case 'FOREARM_SLEEVES':
                  heroPose = Math.sin(rhythm) > 0.2 ? 'KICK' : 'CELEBRATE';
                  actionLabel =
                    accVisual === 'FOREARM_SLEEVES'
                      ? 'FOREARM COMPRESSION BALANCE & PINGED PASS'
                      : 'WRIST-TAPE BROW WIPE & PINGED PASS';
                  break;
                case 'HEADBAND':
                case 'FACE_MASK':
                  heroPose = 'HEADER';
                  heroVx = 10;
                  actionLabel =
                    accVisual === 'FACE_MASK'
                      ? 'PROTECTIVE FACE-MASK FEARLESS HEADER'
                      : 'AERIAL LEAP HEADER & STREAMING TAILS';
                  break;
                case 'GOGGLES':
                case 'VISOR_SHADES':
                  heroPose = Math.sin(rhythm) > 0.3 ? 'KICK' : 'RUN';
                  heroVx = 10;
                  actionLabel =
                    accVisual === 'VISOR_SHADES'
                      ? 'MIRRORED AERO-VISOR VISION SCAN & PASS'
                      : 'PRO GOGGLES SCAN & INTERCEPTION';
                  break;
                case 'NECK_SNOOD':
                case 'GPS_VEST':
                case 'NASAL_EARPIECE':
                  heroPose = 'RUN';
                  heroVx = 9;
                  actionLabel =
                    accVisual === 'GPS_VEST'
                      ? 'BIOMETRIC GPS HARNESS TELEMETRY SPRINT'
                      : accVisual === 'NASAL_EARPIECE'
                        ? 'VO2 NASAL STRIP & COACH COMMS SYNC'
                        : 'WINTER SNOOD FLOODLIGHT WARM-UP';
                  break;
                case 'LEG_SLEEVES':
                case 'KNEE_SLEEVES':
                case 'ANKLE_BRACES':
                case 'KINESIO_TAPE':
                  heroPose = 'HEADER';
                  actionLabel =
                    accVisual === 'ANKLE_BRACES'
                      ? 'CARBON ANKLE-SHIELD EXPLOSIVE CUT'
                      : accVisual === 'KNEE_SLEEVES'
                        ? 'HONEYCOMB KNEE-BRACE SPRING LEAP'
                        : 'KINESIO SLEEVE MUSCLE-SPRING LEAP';
                  break;
                case 'GLOVES':
                  heroPose = Math.sin(rhythm) > 0.45 ? 'GK_DIVE' : 'CELEBRATE';
                  actionLabel = 'PRO GRIP GLOVES SPINNING CATCH';
                  break;
                case 'CAPTAIN_ARMBAND':
                case 'CHAMPION_HALO':
                  heroPose = 'CELEBRATE';
                  actionLabel =
                    accVisual === 'CHAMPION_HALO'
                      ? '24K SOVEREIGN CROWN-HALO DYNASTY SALUTE'
                      : 'GOLDEN CAPTAIN RALLY SALUTE';
                  break;
                default:
                  heroPose = Math.sin(rhythm) > 0.3 ? 'CHEST_TRAP' : 'RUN';
                  actionLabel = 'AGILE FREESTYLE BALL CONTROL';
                  break;
              }
            }

            // Pre-draw Kinetic Spring Rings for Leg-Sleeves or Boot Arc Trail for Boots
            if (activeGearSlot === 'BOOTS') {
              const bootCol = gearComputed.boots.bootHex || '#10b981';
              ctx.save();
              ctx.strokeStyle = bootCol;
              ctx.lineWidth = 3.2;
              ctx.setLineDash([6, 4]);
              ctx.beginPath();
              ctx.arc(stageCx + 10, stageFloorY - 8, 38, -0.8, 0.55);
              ctx.stroke();
              ctx.setLineDash([]);
              ctx.restore();
            } else if (
              activeGearSlot === 'ACCESSORY' &&
              accVisual === 'LEG_SLEEVES'
            ) {
              ctx.save();
              ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
              ctx.lineWidth = 2.4;
              for (let r = 0; r < 2; r++) {
                ctx.beginPath();
                ctx.ellipse(
                  stageCx,
                  stageFloorY - 4 - r * 12,
                  26 - r * 4,
                  6,
                  0,
                  0,
                  Math.PI * 2,
                );
                ctx.stroke();
              }
              ctx.restore();
            }

            // Center 2.25x Hero Stickman Performing Slow-Mo Signature Gear Action!
            drawMatchStickmanPlayer(ctx, {
              x: stageCx,
              y: groundY - 16,
              vx: heroVx,
              animTime: calmT,
              countryCode: club.countryCode,
              kitVariant,
              shirtNumber: player.shirtNumber,
              displayName: player.shortName,
              positionLabel: player.position,
              isGK: player.position === 'GK',
              isBallOwner: true,
              isCustomLegend: Boolean(player.isCustomLegend),
              poseOverride: heroPose,
              scale: 2.25,
              equippedShirtId: eqShirt,
              equippedBootsId: eqBoots,
              equippedAccessoryId: eqAcc,
              preferLongSleeve: prefLong,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#${player.shirtNumber} ${(player.shortName || player.fullName).replace(/^★\s*/, '').trim()} • ${player.position}`,
              stageCx,
              labelTopY,
              runwayRight * 0.34,
              11,
              '#FFFFFF',
              2,
            );

            // Signature Action Ball / Breath Vapor / Lens Glint FX on Hero Stickman
            const ballFloatY =
              activeGearSlot === 'SHIRT'
                ? stageFloorY - 56 - Math.abs(Math.sin(rhythm)) * 14
                : activeGearSlot === 'BOOTS'
                  ? stageFloorY - 18 - Math.abs(Math.sin(rhythm)) * 24
                  : accVisual === 'HEADBAND'
                    ? stageFloorY - 96 - Math.abs(Math.sin(rhythm * 2.5)) * 16
                    : accVisual === 'GLOVES'
                      ? stageFloorY - 84 - Math.abs(Math.sin(rhythm)) * 8
                      : stageFloorY - 12;
            const ballFloatX =
              activeGearSlot === 'BOOTS'
                ? stageCx + 34 + Math.abs(Math.sin(rhythm)) * 28
                : accVisual === 'GLOVES'
                  ? stageCx + Math.sin(rhythm) * 16
                  : stageCx + 20;

            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(ballFloatX, ballFloatY, 7.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Frosty Breath Vapor Puff when previewing Winter Snood!
            if (activeGearSlot === 'ACCESSORY' && accVisual === 'NECK_SNOOD') {
              const puffProgress = (rhythm * 0.45) % 1;
              ctx.save();
              ctx.globalAlpha = Math.max(0, 0.65 * (1 - puffProgress));
              ctx.fillStyle = '#e0f2fe';
              ctx.beginPath();
              ctx.arc(
                stageCx + 18 + puffProgress * 22,
                stageFloorY - 76 - puffProgress * 12,
                5 + puffProgress * 7,
                0,
                Math.PI * 2,
              );
              ctx.fill();
              ctx.restore();
            }

            drawWrappedOutlinedLabel(
              ctx,
              actionLabel,
              stageCx,
              10,
              runwayRight - 40,
              10.5,
              '#FFFFFF',
              2,
            );

            // ================================================================
            // ZONE 2 (RIGHT SIDE): 🔍 HD GEAR CLOSE-UP MAGNIFIER BOX
            // ================================================================
            const boxW = closeUpBoxW;
            const boxX = w - boxW - 16;
            const boxY = 12;
            const boxH = h - 24;
            const boxCx = boxX + boxW / 2;
            const boxCy = boxY + boxH * 0.52;

            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(boxX, boxY, boxW, boxH, 14);
            ctx.fill();
            ctx.stroke();

            // Subtle radial spotlight inside magnifier frame
            const magGrad = ctx.createRadialGradient(
              boxCx,
              boxCy,
              8,
              boxCx,
              boxCy,
              115,
            );
            magGrad.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
            magGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = magGrad;
            ctx.fillRect(boxX + 4, boxY + 4, boxW - 8, boxH - 8);

            drawOutlinedWhiteText(
              ctx,
              '🔍 HD GEAR CLOSE-UP',
              boxCx,
              boxY + 18,
              11,
              3.2,
            );

            // Render Large Magnified Vector Illustration of Active Shirt, Boot, or Accessory!
            ctx.save();
            ctx.translate(boxCx, boxCy + 2);
            const gentleFloat = Math.sin(rhythm) * 3;
            ctx.translate(0, gentleFloat);

            if (activeGearSlot === 'SHIRT') {
              const sCut =
                itemSpec.sleeveCut ||
                (gearComputed.isLongSleeve ? 'LONG' : 'SHORT');
              const cCut = itemSpec.collarCut || 'VNECK';
              const dStyle = itemSpec.shirtDesignStyle || 'CLASSIC';
              const accentHex =
                itemSpec.shirtAccentHex ||
                (itemSpec.hasGoldTrim ? '#fbbf24' : activeKit.secondary);

              const traceShirtPath = () => {
                ctx.beginPath();
                if (sCut === 'SLEEVELESS') {
                  ctx.moveTo(-24, -42);
                  ctx.lineTo(24, -42);
                  ctx.lineTo(28, -14);
                  ctx.lineTo(28, 42);
                  ctx.lineTo(-28, 42);
                  ctx.lineTo(-28, -14);
                } else if (sCut === 'THREE_QUARTER') {
                  ctx.moveTo(-26, -42);
                  ctx.lineTo(26, -42);
                  ctx.lineTo(59, 0);
                  ctx.lineTo(46, 11);
                  ctx.lineTo(28, -12);
                  ctx.lineTo(28, 42);
                  ctx.lineTo(-28, 42);
                  ctx.lineTo(-28, -12);
                  ctx.lineTo(-46, 11);
                  ctx.lineTo(-59, 0);
                } else if (
                  sCut === 'LONG' ||
                  sCut === 'PADDED_LONG' ||
                  sCut === 'TURTLENECK_LONG'
                ) {
                  ctx.moveTo(-26, -42);
                  ctx.lineTo(26, -42);
                  ctx.lineTo(68, 12);
                  ctx.lineTo(54, 22);
                  ctx.lineTo(28, -12);
                  ctx.lineTo(28, 42);
                  ctx.lineTo(-28, 42);
                  ctx.lineTo(-28, -12);
                  ctx.lineTo(-54, 22);
                  ctx.lineTo(-68, 12);
                } else {
                  ctx.moveTo(-26, -42);
                  ctx.lineTo(26, -42);
                  ctx.lineTo(50, -14);
                  ctx.lineTo(38, -2);
                  ctx.lineTo(28, -12);
                  ctx.lineTo(28, 42);
                  ctx.lineTo(-28, 42);
                  ctx.lineTo(-28, -12);
                  ctx.lineTo(-38, -2);
                  ctx.lineTo(-50, -14);
                }
                ctx.closePath();
              };

              traceShirtPath();
              ctx.save();
              ctx.clip();

              ctx.fillStyle =
                dStyle === 'PLATINUM_GALA' ? '#e2e8f0' : activeKit.primary;
              ctx.fillRect(-75, -50, 150, 100);

              // Bespoke Shirt Design Weave / Motif
              if (dStyle === 'DIAGONAL_SASH') {
                ctx.strokeStyle = accentHex;
                ctx.lineWidth = 14;
                ctx.beginPath();
                ctx.moveTo(-34, -44);
                ctx.lineTo(34, 44);
                ctx.stroke();
              } else if (dStyle === 'DOUBLE_CHEVRON') {
                ctx.strokeStyle = accentHex;
                ctx.lineWidth = 7;
                [-14, 2].forEach((cyOff) => {
                  ctx.beginPath();
                  ctx.moveTo(-28, cyOff - 10);
                  ctx.lineTo(0, cyOff + 10);
                  ctx.lineTo(28, cyOff - 10);
                  ctx.stroke();
                });
              } else if (dStyle === 'HERALDIC_QUARTERS') {
                ctx.fillStyle = activeKit.secondary;
                ctx.fillRect(0, -44, 34, 44);
                ctx.fillRect(-34, 0, 34, 44);
              } else if (dStyle === 'PINSTRIPE_LUX') {
                ctx.strokeStyle = accentHex;
                ctx.lineWidth = 2;
                [-20, -10, 0, 10, 20].forEach((px) => {
                  ctx.beginPath();
                  ctx.moveTo(px, -44);
                  ctx.lineTo(px, 44);
                  ctx.stroke();
                });
              } else if (
                dStyle === 'HONEYCOMB_HEX' ||
                dStyle === 'DRAGON_SCALES'
              ) {
                ctx.strokeStyle = accentHex;
                ctx.lineWidth = 1.6;
                for (let ry = -32; ry <= 34; ry += 14) {
                  for (let rx = -22; rx <= 22; rx += 14) {
                    ctx.beginPath();
                    ctx.arc(rx, ry, 5.5, 0, Math.PI);
                    ctx.stroke();
                  }
                }
              } else if (dStyle === 'TROPICAL_WAVE') {
                ctx.strokeStyle = accentHex;
                ctx.lineWidth = 4;
                [-12, 8, 26].forEach((wy) => {
                  ctx.beginPath();
                  ctx.moveTo(-30, wy);
                  ctx.quadraticCurveTo(-15, wy - 8, 0, wy);
                  ctx.quadraticCurveTo(15, wy + 8, 30, wy);
                  ctx.stroke();
                });
              } else if (dStyle === 'RAGLAN_CONTRAST') {
                ctx.fillStyle = activeKit.secondary;
                ctx.fillRect(-72, -45, 44, 62);
                ctx.fillRect(28, -45, 44, 62);
              } else if (dStyle === 'COSMIC_STARBALL') {
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.arc(0, 4, 24, 0, Math.PI * 2);
                ctx.stroke();
              } else {
                ctx.fillStyle = activeKit.secondary;
                ctx.fillRect(-9, -40, 18, 80);
              }

              if (dStyle === 'GOLD_EPAULETTES') {
                ctx.fillStyle = '#fbbf24';
                ctx.fillRect(-38, -42, 18, 7);
                ctx.fillRect(20, -42, 18, 7);
              }
              if (dStyle === 'NEON_PIPING' || dStyle === 'VORTEX_VENTS') {
                ctx.strokeStyle = accentHex;
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.moveTo(-22, -40);
                ctx.lineTo(-18, 40);
                ctx.moveTo(22, -40);
                ctx.lineTo(18, 40);
                ctx.stroke();
              }
              if (sCut === 'PADDED_LONG') {
                ctx.fillStyle = accentHex;
                ctx.fillRect(-54, -8, 12, 18);
                ctx.fillRect(42, -8, 12, 18);
              }
              ctx.restore();

              traceShirtPath();
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = 3.2;
              ctx.lineJoin = 'round';
              ctx.stroke();

              // Bespoke Collar Cut (`TURTLENECK`, `POLO_FOLD`, `LACE_UP`, `MANDARIN`, `CREW`, `VNECK`)
              const collarStroke = itemSpec.hasGoldTrim ? '#fbbf24' : '#ffffff';
              ctx.strokeStyle = collarStroke;
              ctx.fillStyle = collarStroke;
              ctx.lineWidth = 2.4;
              if (cCut === 'TURTLENECK' || sCut === 'TURTLENECK_LONG') {
                ctx.fillStyle = '#0f172a';
                ctx.strokeStyle = collarStroke;
                ctx.beginPath();
                ctx.roundRect(-13, -50, 26, 10, 3);
                ctx.fill();
                ctx.stroke();
              } else if (cCut === 'POLO_FOLD') {
                ctx.beginPath();
                ctx.moveTo(-16, -43);
                ctx.lineTo(-5, -31);
                ctx.lineTo(0, -37);
                ctx.lineTo(5, -31);
                ctx.lineTo(16, -43);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = '#020617';
                ctx.lineWidth = 1.4;
                ctx.stroke();
              } else if (cCut === 'LACE_UP') {
                ctx.strokeStyle = '#fef3c7';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(-9, -42);
                ctx.lineTo(0, -24);
                ctx.lineTo(9, -42);
                ctx.moveTo(-5, -36);
                ctx.lineTo(5, -33);
                ctx.moveTo(5, -36);
                ctx.lineTo(-5, -33);
                ctx.stroke();
              } else if (cCut === 'MANDARIN') {
                ctx.fillStyle = '#0f172a';
                ctx.strokeStyle = accentHex;
                ctx.beginPath();
                ctx.roundRect(-13, -46, 26, 6, 2);
                ctx.fill();
                ctx.stroke();
              } else {
                ctx.beginPath();
                ctx.moveTo(-12, -42);
                ctx.lineTo(0, -28);
                ctx.lineTo(12, -42);
                ctx.stroke();
              }

              // Country Flag Crest on Chest + Shirt Number
              drawCountryFlagOnCanvas(ctx, club.countryCode, 8, -28, 14, 10, {
                borderRadius: 2,
                borderColor: '#ffffff',
                borderWidth: 0.8,
              });
              drawOutlinedWhiteText(
                ctx,
                String(player.shirtNumber),
                0,
                11,
                20,
                4,
              );
            } else if (activeGearSlot === 'BOOTS') {
              // Large Side-Profile Pro Football Boot Cleat (#1–#25)
              const bCol = itemSpec.bootHex || '#10b981';
              const sCol = itemSpec.soleHex || '#fbbf24';
              const accCol = itemSpec.bootAccentHex || sCol;

              // High-Ankle Knit Sock Collar (`hasSockCollar`)
              if (itemSpec.hasSockCollar) {
                ctx.fillStyle = accCol;
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 2.8;
                ctx.beginPath();
                ctx.moveTo(-56, -24);
                ctx.lineTo(-52, -42);
                ctx.lineTo(-28, -40);
                ctx.lineTo(-24, -22);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
              }

              ctx.fillStyle = bCol;
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = 3.2;
              ctx.beginPath();
              ctx.moveTo(-58, -26);
              ctx.lineTo(-32, -32);
              ctx.lineTo(-14, -14);
              ctx.quadraticCurveTo(26, -6, 60, 8);
              ctx.quadraticCurveTo(64, 20, 52, 22);
              ctx.lineTo(-56, 22);
              ctx.quadraticCurveTo(-64, 4, -58, -26);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              // Fold-Over Heritage Tongue (`hasFoldTongue`)
              if (itemSpec.hasFoldTongue) {
                ctx.fillStyle = accCol;
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 2.2;
                ctx.beginPath();
                ctx.moveTo(-30, -32);
                ctx.lineTo(-12, -28);
                ctx.lineTo(-18, -10);
                ctx.lineTo(-34, -16);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
              }

              // Aero Speed Stripes on Boot Upper
              ctx.strokeStyle = accCol;
              ctx.lineWidth = 4.2;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(-26, 10);
              ctx.lineTo(4, -6);
              ctx.moveTo(-10, 14);
              ctx.lineTo(20, -2);
              ctx.stroke();

              // Laces vs Clean Laceless Knit Instep (`isLaceless`)
              if (!itemSpec.isLaceless) {
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 2.2;
                for (let l = 0; l < 4; l++) {
                  ctx.beginPath();
                  ctx.moveTo(-10 + l * 9, -12 + l * 3);
                  ctx.lineTo(-4 + l * 9, -18 + l * 3);
                  ctx.stroke();
                }
              }

              // Carbon Soleplate & 6 Conical/Bladed Cleat Studs!
              ctx.fillStyle = sCol;
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = 2;
              ctx.fillRect(-56, 20, 110, 6);
              ctx.strokeRect(-56, 20, 110, 6);
              [-48, -34, -8, 14, 32, 46].forEach((sx) => {
                ctx.fillStyle = '#f8fafc';
                ctx.fillRect(sx - 3, 26, 6, 9);
                ctx.strokeRect(sx - 3, 26, 6, 9);
              });

              // Golden Legend / Mythic Sparkle Glints (`hasGoldenSparkles`)
              if (itemSpec.hasGoldenSparkles) {
                [
                  { gx: -42, gy: -38 },
                  { gx: 38, gy: -18 },
                  { gx: 56, gy: -4 },
                ].forEach((sp, si) => {
                  const rGlint = 4 + Math.abs(Math.sin(rhythm * 2 + si)) * 3;
                  ctx.fillStyle = '#fef08a';
                  ctx.beginPath();
                  ctx.arc(sp.gx, sp.gy, rGlint, 0, Math.PI * 2);
                  ctx.fill();
                });
              }
            } else {
              // Zoomed-In Vector Accessory Close-Up for All 25 Accessories!
              const accVis = itemSpec.accessoryVisual || 'NONE';
              const aHex = itemSpec.accessoryHex || '#fbbf24';
              const aSec = itemSpec.accessorySecondaryHex || '#ffffff';
              if (accVis === 'GLOVES') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(-26, -8, 52, 44, 10);
                ctx.fill();
                ctx.stroke();
                [-21, -8, 5, 18].forEach((fx, fi) => {
                  const fh = fi === 1 || fi === 2 ? 32 : 26;
                  ctx.beginPath();
                  ctx.roundRect(fx, -8 - fh + 4, 10, fh, 5);
                  ctx.fill();
                  ctx.stroke();
                });
                ctx.beginPath();
                ctx.roundRect(-38, -2, 16, 22, 6);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = aSec;
                ctx.fillRect(-24, 22, 48, 9);
              } else if (accVis === 'GOGGLES') {
                ctx.strokeStyle = aSec;
                ctx.lineWidth = 5;
                ctx.fillStyle = aHex;
                ctx.beginPath();
                ctx.roundRect(-62, -18, 56, 36, 12);
                ctx.roundRect(6, -18, 56, 36, 12);
                ctx.fill();
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(-6, -2);
                ctx.lineTo(6, -2);
                ctx.stroke();
                ctx.strokeStyle = 'rgba(255,255,255,0.85)';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.moveTo(-48, 10);
                ctx.lineTo(-24, -10);
                ctx.moveTo(20, 10);
                ctx.lineTo(44, -10);
                ctx.stroke();
              } else if (accVis === 'VISOR_SHADES') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = aSec;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(-66, -18);
                ctx.lineTo(66, -18);
                ctx.lineTo(56, 16);
                ctx.lineTo(8, 10);
                ctx.lineTo(0, 2);
                ctx.lineTo(-8, 10);
                ctx.lineTo(-56, 16);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = 'rgba(255,255,255,0.88)';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(-42, 8);
                ctx.lineTo(-18, -12);
                ctx.moveTo(16, 8);
                ctx.lineTo(40, -12);
                ctx.stroke();
              } else if (accVis === 'FACE_MASK') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = aSec;
                ctx.lineWidth = 3.2;
                ctx.beginPath();
                ctx.roundRect(-48, -26, 96, 48, 16);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = '#020617';
                ctx.beginPath();
                ctx.ellipse(-20, -4, 14, 9, 0, 0, Math.PI * 2);
                ctx.ellipse(20, -4, 14, 9, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(-5, 8);
                ctx.lineTo(0, 22);
                ctx.lineTo(5, 8);
                ctx.stroke();
              } else if (accVis === 'HEADBAND') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(-52, -14, 82, 22, 8);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = aSec;
                ctx.fillRect(-48, -6, 74, 5);
                ctx.fillStyle = aHex;
                ctx.beginPath();
                ctx.arc(32, -3, 9, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.lineWidth = 6;
                ctx.strokeStyle = aHex;
                ctx.beginPath();
                ctx.moveTo(36, -4);
                ctx.quadraticCurveTo(56, -18, 72, -8 + Math.sin(rhythm * 2) * 5);
                ctx.moveTo(36, 2);
                ctx.quadraticCurveTo(54, 18, 70, 14 + Math.cos(rhythm * 2) * 5);
                ctx.stroke();
              } else if (accVis === 'NECK_SNOOD') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = aSec;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.roundRect(-42, -26, 84, 52, 12);
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = 'rgba(255,255,255,0.35)';
                ctx.lineWidth = 2;
                [-10, 4, 16].forEach((ry) => {
                  ctx.beginPath();
                  ctx.moveTo(-34, ry);
                  ctx.lineTo(34, ry);
                  ctx.stroke();
                });
              } else if (
                accVis === 'LEG_SLEEVES' ||
                accVis === 'KNEE_SLEEVES' ||
                accVis === 'ANKLE_BRACES'
              ) {
                const sh = accVis === 'LEG_SLEEVES' ? 72 : 46;
                [-26, 8].forEach((lx) => {
                  ctx.fillStyle = aHex;
                  ctx.strokeStyle = '#000000';
                  ctx.lineWidth = 2.8;
                  ctx.beginPath();
                  ctx.roundRect(lx, -sh / 2, 20, sh, 6);
                  ctx.fill();
                  ctx.stroke();
                  ctx.fillStyle = aSec;
                  ctx.fillRect(lx, -5, 20, 10);
                });
              } else if (accVis === 'KINESIO_TAPE') {
                ctx.lineCap = 'round';
                ctx.lineWidth = 9;
                ctx.strokeStyle = aHex;
                ctx.beginPath();
                ctx.moveTo(-42, -26);
                ctx.lineTo(14, 28);
                ctx.moveTo(-14, 28);
                ctx.lineTo(42, -26);
                ctx.stroke();
                ctx.lineWidth = 5;
                ctx.strokeStyle = aSec;
                ctx.beginPath();
                ctx.moveTo(-42, 4);
                ctx.lineTo(42, 4);
                ctx.stroke();
              } else if (accVis === 'GPS_VEST') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = aSec;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(-32, -36);
                ctx.lineTo(-14, -36);
                ctx.lineTo(-8, -8);
                ctx.lineTo(8, -8);
                ctx.lineTo(14, -36);
                ctx.lineTo(32, -36);
                ctx.lineTo(36, 28);
                ctx.lineTo(-36, 28);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = aSec;
                ctx.beginPath();
                ctx.arc(0, 10, 7 + Math.sin(rhythm * 3) * 1.5, 0, Math.PI * 2);
                ctx.fill();
              } else if (accVis === 'NASAL_EARPIECE') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.roundRect(-42, -8, 52, 16, 6);
                ctx.fill();
                ctx.stroke();
                ctx.strokeStyle = aSec;
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.arc(32, -4, 14, 0, Math.PI * 2);
                ctx.moveTo(32, 10);
                ctx.lineTo(14, 24);
                ctx.stroke();
              } else if (
                accVis === 'WRIST_TAPE' ||
                accVis === 'FOREARM_SLEEVES'
              ) {
                const bh = accVis === 'FOREARM_SLEEVES' ? 58 : 40;
                [-38, 10].forEach((wx) => {
                  ctx.fillStyle = aHex;
                  ctx.strokeStyle = '#000000';
                  ctx.lineWidth = 3;
                  ctx.beginPath();
                  ctx.roundRect(wx, -bh / 2, 28, bh, 6);
                  ctx.fill();
                  ctx.stroke();
                  ctx.fillStyle =
                    itemSpec.accessorySecondaryHex || club.primaryColor;
                  ctx.fillRect(wx + 2, -4, 24, 8);
                });
              } else if (accVis === 'CHAMPION_HALO') {
                ctx.strokeStyle = aHex;
                ctx.lineWidth = 5;
                ctx.beginPath();
                ctx.ellipse(0, -18, 50, 14, 0, 0, Math.PI * 2);
                ctx.stroke();
                ctx.fillStyle = aHex;
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 2.8;
                ctx.beginPath();
                ctx.roundRect(-42, 4, 84, 30, 8);
                ctx.fill();
                ctx.stroke();
                drawOutlinedWhiteText(ctx, '★ 24K C ★', 0, 20, 14, 3.4);
              } else if (accVis === 'CAPTAIN_ARMBAND') {
                ctx.fillStyle = aHex;
                ctx.strokeStyle = '#000000';
                ctx.lineWidth = 3.2;
                ctx.beginPath();
                ctx.roundRect(-48, -22, 96, 44, 10);
                ctx.fill();
                ctx.stroke();
                ctx.fillStyle = aSec;
                ctx.fillRect(-46, -22, 92, 8);
                drawOutlinedWhiteText(ctx, 'CAPTAIN C', 0, 5, 16, 3.8);
              } else {
                drawCountryFlagOnCanvas(ctx, club.countryCode, -32, -22, 64, 44, {
                  borderRadius: 6,
                  borderColor: '#fbbf24',
                  borderWidth: 2,
                });
              }
            }
            ctx.restore();

            drawWrappedOutlinedLabel(
              ctx,
              itemSpec.shortName.toUpperCase(),
              boxCx,
              boxY + boxH - 34,
              boxW - 20,
              10.5,
              '#FFFFFF',
              2,
            );
          } else if (slideIndex === 1) {
            // Slide 2: 22 Pro Head Coach Couture Runway Showcase!
            const activeSpec = resolveCoachFashionStyleSpec(
              coachArchetypeOverride || club.coach.archetype,
            );
            const activeIdx = Math.max(
              0,
              COACH_FASHION_STYLES.findIndex((s) => s.id === activeSpec.id),
            );
            const totalStyles = COACH_FASHION_STYLES.length;
            const visibleSpecs = [-1, 0, 1, 2].map(
              (offset) =>
                COACH_FASHION_STYLES[
                (activeIdx + offset + totalStyles) % totalStyles
                ],
            );

            visibleSpecs.forEach((specItem, idx) => {
              const cxPos = w * (0.14 + idx * 0.24);
              const isSelected = specItem.id === activeSpec.id;
              const cScale = isSelected ? 2.45 : 2.08;
              if (isSelected) {
                ctx.fillStyle = 'rgba(16, 185, 129, 0.22)';
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2.6;
                ctx.beginPath();
                ctx.ellipse(cxPos, groundY - 6, 72, 10, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
              }
              ctx.save();
              ctx.translate(cxPos, groundY - 4 - Math.round(24.5 * cScale));
              ctx.scale(cScale, cScale);
              drawStickmanCoachCanvas(
                ctx,
                0,
                0,
                club,
                isSelected ? 'POINTING' : 'PACING',
                calmT,
                1,
                '',
                {
                  hideNameplate: true,
                  hideSpeechBubble: true,
                  archetypeOverride: specItem.id,
                },
              );
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                isSelected
                  ? `★ #${specItem.number}/${totalStyles} • ${specItem.shortLabel}`
                  : `#${specItem.number} • ${specItem.shortLabel}`,
                cxPos,
                labelTopY,
                w * 0.21,
                10,
                '#FFFFFF',
                2,
              );
            });
          } else if (slideIndex === 2) {
            // Slide 3: Country Heritage & Poet Laureate Stage
            ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 280, 24, 560, 140, 12);
            ctx.fill();
            ctx.stroke();

            const poemHeader = `"${club.lore.poemTitle}" — ${club.lore.poetLaureateName}`;
            fitCanvasText(ctx, poemHeader, 490, 14.5, 9.5, '900');
            const phW = ctx.measureText(poemHeader).width;
            const phStartX = Math.max(w / 2 - 265, (w - (24 + 8 + phW)) / 2);
            drawCountryFlagOnCanvas(
              ctx,
              club.countryCode,
              phStartX,
              40,
              24,
              16,
              { borderRadius: 2.5, borderColor: '#fbbf24', borderWidth: 0.9 },
            );
            ctx.fillStyle = '#fef08a';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(poemHeader, phStartX + 32, 48.5);
            ctx.textAlign = 'center';
            club.lore.poemLines.forEach((ln, idx) => {
              const quoteLine = `"${ln}"`;
              fitCanvasText(ctx, quoteLine, 520, 12.5, 9, 'italic 700');
              ctx.fillStyle = '#f8fafc';
              ctx.fillText(quoteLine, w / 2, 78 + idx * 21);
            });
          } else {
            // Slide 4: Stadium Crowd Ambience & Ultras Curva Drums Stage
            for (let u = 0; u < 10; u++) {
              const ux = w * (0.09 + u * 0.09);
              const hop = Math.abs(Math.sin(t * 4.5 + u * 0.8)) * 12;
              ctx.save();
              ctx.translate(ux, h - 68 - hop);
              ctx.fillStyle = u % 2 === 0 ? club.primaryColor : club.secondaryColor;
              ctx.strokeStyle = '#020617';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(-10, -16, 20, 24, 5);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#fde68a';
              ctx.beginPath();
              ctx.arc(0, -26, 8, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 3.5;
              ctx.beginPath();
              ctx.moveTo(-16, -38);
              ctx.quadraticCurveTo(0, -46 + Math.sin(t * 5 + u) * 5, 16, -38);
              ctx.stroke();
              ctx.restore();
            }
          }
        }
      }
      rafId = requestAnimationFrame(renderRoom);
    };
    rafId = requestAnimationFrame(renderRoom);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeAmbience,
    activeGearItem,
    activeGearSlot,
    club,
    coachArchetypeOverride,
    kitVariant,
    player,
    previewGearOverride,
    sizeRef,
    slideIndex,
  ]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

/**
 * 4. DRESSING ROOM & DEEP CLUB LORE — 4-SLIDE DRESSING ROOM SPOTLIGHT CAROUSEL
 * (Goal celebrations strictly live in Tab 07; zero multi-panel grid crowding!)
 */
export function DressingRoomAndLorePanel({
  userClub,
  squad,
  clubCredits = 0,
  ownedOutfitIds = [],
  onBuyOrEquipOutfit,
  onEquipOutfitToEntireXi,
  onTogglePlayerSleeveLength,
  userKitChoice = 'HOME',
  onSelectKitVariant,
  initialPlayerIndex = 9,
  activeAmbience,
  onSelectAmbience,
  isAmbienceEnabled,
  onToggleAmbience,
  onRecitePoem,
  coachArchetypeOverride,
  coachMasteryLevel = 1,
  onSwitchCoachArchetype,
  onUpgradeCoachMastery,
  onOpenAnimationsTab,
}: {
  userClub: ClubData;
  squad: SquadPlayer[];
  clubCredits?: number;
  ownedOutfitIds?: OutfitItemId[];
  onBuyOrEquipOutfit?: (playerIdx: number, item: OutfitItemSpec) => void;
  onEquipOutfitToEntireXi?: (item: OutfitItemSpec) => void;
  onTogglePlayerSleeveLength?: (playerIdx: number) => void;
  userKitChoice?: 'HOME' | 'AWAY';
  onSelectKitVariant?: (variant: 'HOME' | 'AWAY') => void;
  initialPlayerIndex?: number;
  activeCelebration?: GoalCelebrationId;
  onSelectCelebration?: (id: GoalCelebrationId) => void;
  activeAmbience: StadiumAmbienceId;
  onSelectAmbience: (id: StadiumAmbienceId) => void;
  isAmbienceEnabled: boolean;
  onToggleAmbience: () => void;
  onRecitePoem: () => void;
  coachArchetypeOverride?: CoachArchetype;
  coachMasteryLevel?: number;
  onSwitchCoachArchetype?: (arch: CoachArchetype) => void;
  onUpgradeCoachMastery?: () => void;
  onOpenAnimationsTab?: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [lockerPlayerIdx, setLockerPlayerIdx] = useState<number>(initialPlayerIndex);
  const [gearSlot, setGearSlot] = useState<OutfitSlotType>('SHIRT');
  const [gearItemIdx, setGearItemIdx] = useState<number>(0);
  const [ambienceIdx, setAmbienceIdx] = useState<number>(() =>
    Math.max(
      0,
      STADIUM_AMBIENCE_CATALOG.findIndex((a) => a.id === activeAmbience),
    ),
  );
  const [poemChanted, setPoemChanted] = useState(false);

  useEffect(() => {
    setLockerPlayerIdx(initialPlayerIndex);
  }, [initialPlayerIndex]);

  const activeArchetype = coachArchetypeOverride || userClub.coach.archetype;
  const coachStrategy = getCoachStrategyProfile(activeArchetype);
  const safeLockerPlayer =
    squad[Math.min(squad.length - 1, Math.max(0, lockerPlayerIdx))] || squad[0];
  const safeAmbience =
    STADIUM_AMBIENCE_CATALOG[ambienceIdx % STADIUM_AMBIENCE_CATALOG.length] ||
    STADIUM_AMBIENCE_CATALOG[0];

  const slotItems = getOutfitItemsBySlot(gearSlot);
  const activeGearItem =
    slotItems[gearItemIdx % Math.max(1, slotItems.length)] || slotItems[0];
  const isGearOwned =
    activeGearItem.priceCr === 0 || ownedOutfitIds.includes(activeGearItem.id);
  const playerCurrentEquippedId =
    gearSlot === 'SHIRT'
      ? safeLockerPlayer.equippedShirtId || 'SHIRT_01_CLASSIC_SHORT'
      : gearSlot === 'BOOTS'
        ? safeLockerPlayer.equippedBootsId || 'BOOTS_01_HERITAGE_BLACK'
        : safeLockerPlayer.equippedAccessoryId || 'ACC_01_NONE';
  const isGearEquippedOnPlayer = playerCurrentEquippedId === activeGearItem.id;

  const previewGearOverride = {
    equippedShirtId:
      gearSlot === 'SHIRT'
        ? activeGearItem.id
        : safeLockerPlayer.equippedShirtId,
    equippedBootsId:
      gearSlot === 'BOOTS'
        ? activeGearItem.id
        : safeLockerPlayer.equippedBootsId,
    equippedAccessoryId:
      gearSlot === 'ACCESSORY'
        ? activeGearItem.id
        : safeLockerPlayer.equippedAccessoryId,
    preferLongSleeve: safeLockerPlayer.preferLongSleeve,
  };
  const playerGearStats = computePlayerGearBonuses({
    equippedShirtId: safeLockerPlayer.equippedShirtId,
    equippedBootsId: safeLockerPlayer.equippedBootsId,
    equippedAccessoryId: safeLockerPlayer.equippedAccessoryId,
    preferLongSleeve: safeLockerPlayer.preferLongSleeve,
  });

  const slides = [
    { id: 0, label: `1 / 4 • 👕 Pro Gear Armory (${OUTFIT_CATALOG.length} Items)` },
    { id: 1, label: `2 / 4 • 👔 Head Coach Couture (${COACH_FASHION_STYLES.length} Styles)` },
    { id: 2, label: '3 / 4 • 📜 Country Heritage & Poet' },
    { id: 3, label: '4 / 4 • 🥁 Stadium Crowd Ambience' },
  ];

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* Row 1: Top Selector Bar (`h-12 shrink-0`) */}
      <div className="min-h-[46px] bg-slate-950 border border-emerald-500/50 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => {
            setSlideIdx((s) => (s - 1 + slides.length) % slides.length);
            gameAudio.playCrispClick();
          }}
          className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg font-black text-xs shrink-0">
          ◀ PREV
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <select
            aria-label="Select Locker Room Section"
            value={slideIdx}
            onChange={(e) => {
              setSlideIdx(Number(e.target.value));
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[250px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
            {slides.map((sl) => (
              <option key={sl.id} value={sl.id} className="bg-slate-950 text-white">
                {sl.label}
              </option>
            ))}
          </select>

          {slideIdx === 0 && (
            <>
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5 shrink-0">
                {(['HOME', 'AWAY'] as const).map((kv) => (
                  <button
                    key={kv}
                    type="button"
                    onClick={() => {
                      onSelectKitVariant?.(kv);
                      gameAudio.playCrispClick();
                    }}
                    className={`min-h-[30px] px-2 py-0.5 rounded-md text-[11px] font-black flex items-center gap-1 ${userKitChoice === kv
                      ? 'bg-amber-400 text-slate-950'
                      : 'text-slate-300'
                      }`}>
                    <KitJersey
                      countryCode={userClub.countryCode}
                      variant={kv}
                      isLongSleeve={playerGearStats.isLongSleeve}
                      size={16}
                    />
                    <span>{kv}</span>
                  </button>
                ))}
              </div>

              <select
                aria-label="Select Player for Outfit Armory"
                value={lockerPlayerIdx}
                onChange={(e) => {
                  setLockerPlayerIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] w-auto min-w-[240px] sm:min-w-[290px] max-w-full pl-3 pr-8 py-1 leading-normal bg-slate-900 text-white border border-emerald-500/50 rounded-lg text-xs font-black cursor-pointer">
                {squad.map((sp, idx) => (
                  <option key={sp.id} value={idx} className="bg-slate-950 text-white">
                    #{sp.shirtNumber} {sp.fullName} ({sp.position} • {sp.rating} OVR)
                  </option>
                ))}
              </select>
            </>
          )}

          <span className="bg-slate-900 border border-amber-500/40 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg shrink-0">
            💰 {clubCredits.toLocaleString()} CR
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setSlideIdx((s) => (s + 1) % slides.length);
            gameAudio.playCrispClick();
          }}
          className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs shadow shrink-0">
          NEXT ▶
        </button>
      </div>

      {/* Row 2: Universal Fixed 46dvh Live Preview Stage (`OutfitRunwayActionStageCanvas`) */}
      <OutfitRunwayActionStageCanvas
        club={userClub}
        player={safeLockerPlayer}
        slideIndex={slideIdx}
        activeAmbience={activeAmbience}
        activeGearSlot={gearSlot}
        activeGearItem={activeGearItem}
        coachArchetypeOverride={activeArchetype}
        previewGearOverride={previewGearOverride}
        kitVariant={userKitChoice}
      />

      {/* Row 3: Bottom 1-Chunk-At-A-Time Action Deck */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {slideIdx === 0 && (
          <>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setGearItemIdx(
                    (i) => (i - 1 + slotItems.length) % slotItems.length,
                  );
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                ◀ PREV GEAR
              </button>

              <div className="flex items-center gap-1.5 min-w-0 flex-1 justify-center">
                {(
                  [
                    { slot: 'SHIRT', label: '👕 Shirts (25)' },
                    { slot: 'BOOTS', label: '👟 Boots (25)' },
                    { slot: 'ACCESSORY', label: '🕶️ Gear (25)' },
                  ] as Array<{ slot: OutfitSlotType; label: string }>
                ).map((st) => (
                  <button
                    key={st.slot}
                    type="button"
                    onClick={() => {
                      setGearSlot(st.slot);
                      const list = getOutfitItemsBySlot(st.slot);
                      const curId =
                        st.slot === 'SHIRT'
                          ? safeLockerPlayer.equippedShirtId
                          : st.slot === 'BOOTS'
                            ? safeLockerPlayer.equippedBootsId
                            : safeLockerPlayer.equippedAccessoryId;
                      const foundIdx = list.findIndex((i) => i.id === curId);
                      setGearItemIdx(foundIdx >= 0 ? foundIdx : 0);
                      gameAudio.playCrispClick();
                    }}
                    className={`min-h-[32px] px-2.5 py-0.5 rounded-lg text-xs font-black border shrink-0 ${gearSlot === st.slot
                      ? 'bg-amber-400 border-white text-slate-950 shadow'
                      : 'bg-slate-900 border-slate-800 text-slate-300'
                      }`}>
                    {st.label}
                  </button>
                ))}

                <select
                  aria-label="Select Gear Item"
                  value={activeGearItem.id}
                  onChange={(e) => {
                    const idx = slotItems.findIndex(
                      (i) => i.id === e.target.value,
                    );
                    if (idx >= 0) setGearItemIdx(idx);
                    gameAudio.playCrispClick();
                  }}
                  className="min-h-[36px] flex-1 w-auto min-w-[260px] sm:min-w-[440px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-slate-900 text-amber-300 border border-amber-500/50 rounded-lg text-xs sm:text-sm font-black cursor-pointer">
                  {slotItems.map((it) => {
                    const owned =
                      it.priceCr === 0 || ownedOutfitIds.includes(it.id);
                    return (
                      <option
                        key={it.id}
                        value={it.id}
                        className="bg-slate-950 text-white">
                        {it.numberInSlot}/{slotItems.length} • {it.icon} {it.name}{' '}
                        {owned ? '(Owned ✓)' : `(${it.priceCr.toLocaleString()} CR)`}
                      </option>
                    );
                  })}
                </select>
              </div>

              <button
                type="button"
                onClick={() => {
                  setGearItemIdx((i) => (i + 1) % slotItems.length);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shadow shrink-0">
                NEXT GEAR ▶
              </button>
            </div>

            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
              <div className="flex flex-col gap-0.5 min-w-0 flex-1">
                <div className="font-black text-emerald-400 whitespace-normal break-words leading-snug">
                  ✨ {activeGearItem.icon} {activeGearItem.name}:{' '}
                  {activeGearItem.benefitSummary}
                </div>
                <div className="text-[11px] font-bold text-slate-300 whitespace-normal break-words leading-snug">
                  Loadout #{safeLockerPlayer.shirtNumber}{' '}
                  {safeLockerPlayer.shortName}: +{playerGearStats.ovrBonus} OVR • -
                  {playerGearStats.injuryReducePct}% Injury Risk
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {activeGearItem.supportsSleeveToggle && isGearOwned && (
                  <button
                    type="button"
                    onClick={() => onTogglePlayerSleeveLength?.(lockerPlayerIdx)}
                    className="min-h-[36px] px-2.5 py-1 bg-slate-950 hover:bg-slate-800 border border-amber-400/50 text-amber-300 rounded-xl font-black text-xs">
                    🧥 {safeLockerPlayer.preferLongSleeve === false ? 'Short' : 'Long'}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    onBuyOrEquipOutfit?.(lockerPlayerIdx, activeGearItem)
                  }
                  className={`min-h-[38px] px-4 py-1.5 rounded-xl font-black text-xs shadow transition-all ${isGearEquippedOnPlayer
                    ? 'bg-emerald-500/20 border-2 border-emerald-400 text-emerald-300'
                    : isGearOwned
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                      : clubCredits >= activeGearItem.priceCr
                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 animate-pulse'
                        : 'bg-slate-800 border border-slate-700 text-slate-300'
                    }`}>
                  {isGearEquippedOnPlayer
                    ? `✓ Equipped on #${safeLockerPlayer.shirtNumber}`
                    : isGearOwned
                      ? `✅ Equip #${safeLockerPlayer.shirtNumber} ${safeLockerPlayer.shortName}`
                      : `💰 Buy & Equip (${activeGearItem.priceCr.toLocaleString()} CR)`}
                </button>

                {isGearOwned && onEquipOutfitToEntireXi && (
                  <button
                    type="button"
                    onClick={() => onEquipOutfitToEntireXi(activeGearItem)}
                    className="min-h-[38px] px-3 py-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs rounded-xl shadow">
                    ✨ Equip XI
                  </button>
                )}
              </div>
            </div>
          </>
        )}

        {slideIdx === 1 &&
          (() => {
            const curCoachFashion = resolveCoachFashionStyleSpec(activeArchetype);
            const curStyleIdx = Math.max(
              0,
              COACH_FASHION_STYLES.findIndex(
                (s) => s.id === curCoachFashion.id,
              ),
            );
            const cycleCoachFashion = (delta: number) => {
              if (!onSwitchCoachArchetype) return;
              const nextSpec =
                COACH_FASHION_STYLES[
                (curStyleIdx + delta + COACH_FASHION_STYLES.length) %
                COACH_FASHION_STYLES.length
                ];
              onSwitchCoachArchetype(nextSpec.id);
            };
            return (
              <>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => cycleCoachFashion(-1)}
                    className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                    ◀ PREV STYLE
                  </button>

                  <select
                    aria-label="Select Head Coach Fashion Style (1 to 50)"
                    value={curCoachFashion.id}
                    onChange={(e) =>
                      onSwitchCoachArchetype?.(
                        e.target.value as CoachFashionStyleId,
                      )
                    }
                    className="min-h-[36px] flex-1 min-w-[260px] sm:min-w-[440px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs sm:text-sm font-black cursor-pointer shadow">
                    {COACH_FASHION_STYLES.map((st) => (
                      <option
                        key={st.id}
                        value={st.id}
                        className="bg-slate-950 text-white">
                        #{st.number} / {COACH_FASHION_STYLES.length} • {st.icon}{' '}
                        {st.name}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => cycleCoachFashion(1)}
                    className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shadow shrink-0">
                    NEXT STYLE ▶
                  </button>
                </div>

                <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-amber-300 whitespace-normal break-words leading-snug">
                      {curCoachFashion.icon} Coach {userClub.coach.name} • Style #
                      {curCoachFashion.number}/{COACH_FASHION_STYLES.length}:{' '}
                      {curCoachFashion.name}
                    </div>
                    <div className="font-bold text-emerald-400 whitespace-normal break-words leading-snug">
                      {coachStrategy.summaryLine}
                    </div>
                  </div>
                  {onUpgradeCoachMastery && (
                    <button
                      type="button"
                      onClick={onUpgradeCoachMastery}
                      className="min-h-[38px] px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-black shrink-0 shadow">
                      {coachMasteryLevel >= 5
                        ? '★ Mastery Lv.5 Max'
                        : `⬆️ Upgrade Mastery Lv.${coachMasteryLevel}/5 (${coachMasteryLevel * 250} CR)`}
                    </button>
                  )}
                </div>
              </>
            );
          })()}

        {slideIdx === 2 && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <ClubLogo club={userClub} size={24} />
                <CountryFlag country={userClub.countryCode} size={17} />
                <span className="font-black text-white whitespace-normal break-words leading-snug">
                  {userClub.name} ({userClub.countryName})
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-bold text-emerald-300">
                  🗺️ {userClub.lore.landmarkName}
                </span>
                <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-bold text-amber-300">
                  ⭐ {userClub.lore.culturalSymbol}
                </span>
                <span className="bg-slate-900 border border-slate-800 px-2 py-0.5 rounded font-bold text-rose-300 hidden md:inline">
                  ⚔️ {userClub.lore.derbyRivalName}
                </span>
              </div>
            </div>

            <div className="bg-slate-900 border border-amber-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2.5 my-auto text-xs">
              <p className="text-slate-200 whitespace-normal break-words leading-snug flex-1 min-w-[200px]">
                {userClub.lore.backgroundStory}
              </p>
              <button
                type="button"
                onClick={() => {
                  setPoemChanted(true);
                  triggerProceduralAmbienceSample(activeAmbience);
                  onRecitePoem();
                }}
                className="min-h-[38px] px-4 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow whitespace-nowrap shrink-0">
                {poemChanted
                  ? '★ Poem Chanted (+5/5 Morale)!'
                  : `📣 Chant ${userClub.lore.poetLaureateName}'s Verse`}
              </button>
            </div>
          </>
        )}

        {slideIdx === 3 && (
          <>
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  const next =
                    (ambienceIdx - 1 + STADIUM_AMBIENCE_CATALOG.length) %
                    STADIUM_AMBIENCE_CATALOG.length;
                  setAmbienceIdx(next);
                  const spec = STADIUM_AMBIENCE_CATALOG[next];
                  onSelectAmbience(spec.id);
                  triggerProceduralAmbienceSample(spec.id);
                }}
                className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                ◀ PREV AMBIENCE
              </button>

              <span className="text-xs sm:text-sm font-black text-amber-300 text-center whitespace-normal break-words leading-snug">
                🔊 Ambience {ambienceIdx + 1}/{STADIUM_AMBIENCE_CATALOG.length}:{' '}
                {safeAmbience.name} ({safeAmbience.cultureTag})
              </span>

              <button
                type="button"
                onClick={() => {
                  const next =
                    (ambienceIdx + 1) % STADIUM_AMBIENCE_CATALOG.length;
                  setAmbienceIdx(next);
                  const spec = STADIUM_AMBIENCE_CATALOG[next];
                  onSelectAmbience(spec.id);
                  triggerProceduralAmbienceSample(spec.id);
                }}
                className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow">
                NEXT AMBIENCE ▶
              </button>
            </div>

            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
              <span className="text-slate-200 font-semibold whitespace-normal break-words leading-snug flex-1 min-w-[180px]">
                {safeAmbience.description}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => triggerProceduralAmbienceSample(safeAmbience.id)}
                  className="min-h-[36px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow">
                  🥁 Test Sound
                </button>
                <button
                  type="button"
                  onClick={onToggleAmbience}
                  className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-black border ${isAmbienceEnabled
                    ? 'bg-emerald-500 border-white text-slate-950'
                    : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}>
                  Ambience: {isAmbienceEnabled ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/**
 * 7. CLEAN SINGLE-CELEBRATION THEATER CAROUSEL (100 STICKMAN GOAL CELEBRATIONS)
 * Removes the 20-button bottom celebration grid so the 60 FPS Physics-Grounded Stickman
 * Goal Celebration Theater expands to fill the widescreen stage!
 */
export function Celebration100BrowserSection({
  userClub,
  scorerName,
  activeCelebration,
  onSelectCelebration,
}: {
  userClub: ClubData;
  scorerName: string;
  activeCelebration: GoalCelebrationId;
  onSelectCelebration: (id: GoalCelebrationId) => void;
}) {
  const [catFilter, setCatFilter] = useState<'ALL' | CelebrationCategory>('ALL');
  const [testBannerTriggered, setTestBannerTriggered] = useState<boolean>(false);

  const currentNum = resolveCelebrationNumber(activeCelebration);
  const currentSpec = getCelebration100Spec(currentNum);

  const filteredCelebrations = STICKMAN_100_CELEBRATIONS.filter((c) =>
    catFilter === 'ALL' ? true : c.category === catFilter,
  );

  const cycleFiltered = (delta: number) => {
    if (filteredCelebrations.length === 0) return;
    const idx = filteredCelebrations.findIndex((c) => c.number === currentNum);
    const nextItem =
      filteredCelebrations[
      ((idx >= 0 ? idx : 0) + delta + filteredCelebrations.length) %
      filteredCelebrations.length
      ];
    if (nextItem) {
      onSelectCelebration(nextItem.id);
      gameAudio.playCrispClick();
    }
  };

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* Row 1: Clean 3-Part Spotlight Bar (◀ PREV | 1 Active Celebration & Category Jump | NEXT ▶) */}
      <div className="min-h-[42px] bg-slate-950 border border-emerald-500/50 rounded-xl px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => cycleFiltered(-1)}
          className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-600 text-slate-100 hover:text-slate-950 border border-slate-700 rounded-lg text-xs font-black shrink-0">
          ◀ PREV
        </button>

        <div className="flex-1 min-w-0 flex flex-wrap items-center justify-center gap-1.5">
          <select
            aria-label="Filter Celebration Category"
            value={catFilter}
            onChange={(e) => {
              const nextCat = e.target.value as 'ALL' | CelebrationCategory;
              setCatFilter(nextCat);
              if (nextCat !== 'ALL') {
                const first = STICKMAN_100_CELEBRATIONS.find(
                  (c) => c.category === nextCat,
                );
                if (first) onSelectCelebration(first.id);
              }
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[205px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-black cursor-pointer">
            <option value="ALL" className="bg-slate-950 text-white">
              🕺 All 100 Celebrations
            </option>
            {(
              Object.keys(CELEBRATION_CATEGORY_LABELS) as CelebrationCategory[]
            ).map((catKey) => {
              const info = CELEBRATION_CATEGORY_LABELS[catKey];
              return (
                <option
                  key={catKey}
                  value={catKey}
                  className="bg-slate-950 text-white">
                  {info.icon} {info.label}
                </option>
              );
            })}
          </select>

          <select
            aria-label="Quick Jump to Celebration #1 to #100"
            value={currentSpec.id}
            onChange={(e) => {
              onSelectCelebration(e.target.value);
              gameAudio.playPowerupChime();
            }}
            className="min-h-[36px] flex-1 w-auto min-w-[260px] sm:min-w-[420px] max-w-full pl-3.5 pr-8 py-1.5 leading-normal bg-slate-900 text-amber-300 border border-amber-500/50 rounded-lg text-xs font-black cursor-pointer">
            {filteredCelebrations.map((c) => (
              <option key={c.id} value={c.id} className="bg-slate-950 text-white">
                #{c.number} / 100 • {c.name} ({c.badge})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              const randItem =
                filteredCelebrations[
                Math.floor(Math.random() * filteredCelebrations.length)
                ] || STICKMAN_100_CELEBRATIONS[0];
              onSelectCelebration(randItem.id);
              gameAudio.playPowerupChime();
            }}
            className="min-h-[36px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-black shrink-0">
            🎲 Random
          </button>
          <button
            type="button"
            onClick={() => {
              gameAudio.playVictoryFanfare();
              setTestBannerTriggered(true);
              setTimeout(() => setTestBannerTriggered(false), 3200);
            }}
            className="min-h-[36px] px-3 py-1 bg-emerald-500/20 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40 rounded-lg text-xs font-black shrink-0">
            🎉 Test Banner
          </button>
        </div>

        <button
          type="button"
          onClick={() => cycleFiltered(1)}
          className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shadow shrink-0">
          NEXT ▶
        </button>
      </div>

      {/* Row 2: Universal Fixed 46dvh Live Preview Stage */}
      <StickmanGoalCelebrationStage
        celebrationId={activeCelebration}
        club={userClub}
        scorerName={scorerName}
      />

      {/* Row 3: Focused 1-Celebration Choreography & Action Deck */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-3 flex flex-col justify-start gap-2 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded uppercase">
              #{currentSpec.number}/100 • {currentSpec.badge}
            </span>
            <span className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
              ★ {currentSpec.name}
            </span>
          </div>
          <span className="text-xs font-black text-emerald-400">
            {currentSpec.choreographyTag}
          </span>
        </div>

        <p className="text-xs text-slate-200 whitespace-normal break-words leading-snug my-auto">
          {testBannerTriggered
            ? `⚽ LIVE GOAL BROADCAST: ${userClub.name.toUpperCase()} — ${scorerName.toUpperCase()} PERFORMS #${currentSpec.number} ${currentSpec.name.toUpperCase()}!`
            : currentSpec.description}
        </p>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800">
          <button
            type="button"
            onClick={() => cycleFiltered(-1)}
            className="min-h-[36px] px-3.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs">
            ◀ Previous Dance
          </button>
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-300">
            <ClubLogo club={userClub} size={18} />
            <span>✓ Equipped Signature Goal Dance for {userClub.name}</span>
          </span>
          <button
            type="button"
            onClick={() => cycleFiltered(1)}
            className="min-h-[36px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs shadow">
            Next Dance ▶
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * 8A. DEDICATED LIVE NATIONAL DELEGATION CEREMONY STAGE FOR MODE 14 (`WorldAtlasStageCanvas`)
 * Renders for any of the 214 World Nations:
 *  - Captain Stickman in authentic Home Kit waving a large multi-slice rippling Real Country Flag
 *  - Away-Kit Teammate Stickman juggling a spinning Match Ball
 *  - That Nation's Non-Humanoid Animal/Spirit Guardian Mascot (from the 50-Mascot Heritage Roster!)
 *  - Pulsing Live Men's World Ranking Podium (`Rank #X • XXXX PTS` + `▲/▼` movement arrow), meridian globe & fireworks!
 */
export function WorldAtlasStageCanvas({
  club,
  captainName,
  teammateName,
}: {
  club: ClubData;
  captainName: string;
  teammateName: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderCeremony = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            285,
            880,
          );
          const t = nowMs * 0.001;

          const wrCal = getWorldNationCalibration(club.countryCode);
          const nationMascot = getClubMascotSpec(
            getDefaultMascotForCountry(club.countryCode),
          );

          // 1. Solid Deep Night Stadium Sky & Turf Floor
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          // Cultural Fireworks Bursting in Nation Flag Colors
          const fwCols = club.flagColors || [
            club.primaryColor,
            '#fbbf24',
            club.awayColor,
          ];
          for (let fw = 0; fw < 4; fw++) {
            const fwx = w * (0.14 + fw * 0.24);
            const fwy = 36 + (fw % 2) * 16;
            const prog = (t * 0.75 + fw * 0.28) % 1;
            const rad = Math.max(4, 8 + prog * 34);
            ctx.save();
            ctx.globalAlpha = Math.max(0, 0.85 * (1 - prog));
            ctx.strokeStyle = fwCols[fw % fwCols.length] || '#10b981';
            ctx.lineWidth = 2.2;
            for (let r = 0; r < 10; r++) {
              const ang = (r / 10) * Math.PI * 2 + fw * 0.2;
              ctx.beginPath();
              ctx.moveTo(
                fwx + Math.cos(ang) * (rad * 0.35),
                fwy + Math.sin(ang) * (rad * 0.35),
              );
              ctx.lineTo(fwx + Math.cos(ang) * rad, fwy + Math.sin(ang) * rad);
              ctx.stroke();
            }
            ctx.restore();
          }

          // Mowed Emerald Pitch Ceremony Turf (72px bottom clearance for 2-line labels!)
          const turfY = h - 72;
          const labelTopY = turfY + 34;
          for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 16) * i, turfY, w / 16 + 1, h - turfY);
          }
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, turfY);
          ctx.lineTo(w, turfY);
          ctx.stroke();

          // 2. Left-Center: Captain Stickman in Authentic HOME Kit Waving Large Real Country Flag!
          const capX = Math.max(135, w * 0.17);
          const capY = turfY - 14;
          drawMatchStickmanPlayer(ctx, {
            x: capX,
            y: capY,
            vx: 8,
            animTime: t * 0.75,
            countryCode: club.countryCode,
            kitVariant: 'HOME',
            shirtNumber: 10,
            displayName: captainName,
            positionLabel: 'HOME KIT',
            poseOverride: 'CELEBRATE',
            scale: 1.78,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            `#10 ${captainName} • HOME KIT`,
            capX,
            labelTopY,
            w * 0.18,
            10,
            '#FFFFFF',
            2,
          );

          // Tall Ceremonial Flagstaff & Large Multi-Slice Rippling Country Flag
          const poleX = capX + 26;
          const poleBotY = turfY;
          const poleTopY = capY - 122;
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(poleX, poleBotY);
          ctx.lineTo(poleX, poleTopY);
          ctx.stroke();
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(poleX, poleTopY - 3, 4, 0, Math.PI * 2);
          ctx.fill();

          const flagW = 78;
          const flagH = 50;
          const slices = 8;
          const sliceW = flagW / slices;
          for (let s = 0; s < slices; s++) {
            const waveY = Math.sin(t * 5.8 + s * 0.65) * (1.5 + s * 0.7);
            ctx.save();
            ctx.beginPath();
            ctx.rect(
              poleX + 2 + s * sliceW,
              poleTopY + 4 + waveY - 3,
              sliceW + 0.8,
              flagH + 6,
            );
            ctx.clip();
            drawCountryFlagOnCanvas(
              ctx,
              club.countryCode,
              poleX + 2,
              poleTopY + 4 + waveY,
              flagW,
              flagH,
              { borderColor: '#ffffff', borderWidth: 1.2 },
            );
            ctx.restore();
          }

          // 3. Center: Pulsing Live Men's World Ranking Podium & Spinning Meridian Globe
          const podX = w * 0.5;
          const globeY = 56;
          ctx.save();
          ctx.translate(podX, globeY);
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.arc(0, 0, 32, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Latitude parallels
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 1.1;
          [-16, 0, 16].forEach((ly) => {
            const hw = Math.sqrt(Math.max(1, 32 * 32 - ly * ly));
            ctx.beginPath();
            ctx.moveTo(-hw, ly);
            ctx.lineTo(hw, ly);
            ctx.stroke();
          });
          // Spinning Longitude Meridians
          for (let m = 0; m < 3; m++) {
            const phase = ((t * 0.7 + m / 3) % 1) * Math.PI;
            const rx = Math.max(2, Math.abs(Math.cos(phase)) * 31);
            ctx.beginPath();
            ctx.ellipse(0, 0, rx, 31, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
          ctx.restore();

          // Podium Base Box
          const podW = 228;
          const podH = 52;
          const podTop = turfY - podH;
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(podX - podW / 2, podTop, podW, podH, 10);
          ctx.fill();
          ctx.stroke();

          drawWrappedOutlinedLabel(
            ctx,
            `WORLD RANK #${wrCal.rank} • ${wrCal.points.toFixed(1)} PTS (${wrCal.movementBadge})`,
            podX,
            podTop + 8,
            podW - 16,
            10.5,
            '#FFFFFF',
            1,
          );
          drawWrappedOutlinedLabel(
            ctx,
            `${club.countryName.toUpperCase()} • ${club.baseOvr} OVR`,
            podX,
            podTop + 26,
            podW - 16,
            10,
            '#FEF08A',
            2,
          );

          // 4. Center-Right: Nation's Non-Humanoid Animal/Spirit Guardian Mascot!
          const mascX = Math.min(w - 225, w * 0.71);
          ctx.save();
          ctx.translate(mascX, turfY - 56);
          ctx.scale(1.82, 1.82);
          drawClubMascotCanvas(ctx, 0, 0, nationMascot, 8, t, true);
          ctx.restore();
          drawWrappedOutlinedLabel(
            ctx,
            `${nationMascot.icon} ${nationMascot.shortName}`,
            mascX,
            labelTopY,
            w * 0.15,
            10,
            '#FFFFFF',
            2,
          );

          // 5. Far-Right: Away-Kit Teammate Juggling a Spinning Match Ball!
          const mateX = Math.min(w - 86, w * 0.88);
          const mateY = turfY - 14;
          drawMatchStickmanPlayer(ctx, {
            x: mateX,
            y: mateY,
            vx: -10,
            animTime: t * 0.85,
            countryCode: club.countryCode,
            kitVariant: 'AWAY',
            shirtNumber: 7,
            displayName: teammateName,
            positionLabel: 'AWAY KIT',
            poseOverride: Math.sin(t * 5) > 0.2 ? 'KICK' : 'RUN',
            scale: 1.72,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            `#7 ${teammateName} • AWAY KIT`,
            mateX,
            labelTopY,
            w * 0.15,
            10,
            '#FFFFFF',
            2,
          );

          const jugBallY = mateY - 42 - Math.abs(Math.sin(t * 6.5)) * 28;
          drawMatchBallCanvas(
            ctx,
            mateX - 20,
            jugBallY,
            7.5,
            t * 8,
            MATCH_BALL_CATALOG[0],
            0,
            0,
          );
        }
      }
      rafId = requestAnimationFrame(renderCeremony);
    };
    rafId = requestAnimationFrame(renderCeremony);
    return () => cancelAnimationFrame(rafId);
  }, [captainName, club, sizeRef, teammateName]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

/**
 * 8B. MODE 14: WORLD ATLAS PANEL (`WorldAtlasModePanel`) — ALL 214 WORLD NATIONS,
 * DAILY LIVE MEN'S WORLD RANKINGS, NATIONAL HOME/AWAY KITS, GUARDIAN MASCOT & POET ATLAS!
 * Zero vertical scrollbars (`16:9` widescreen fit), 100% solid opaque `bg-slate-950`/`bg-slate-900` surfaces,
 * and unified `border-emerald-500/45` emerald outlines!
 */
export function WorldAtlasModePanel({
  currentClub,
  onSelectWorldNationClub,
  onClose,
}: {
  currentClub: ClubData;
  onSelectWorldNationClub: (club: ClubData) => void;
  onClose?: () => void;
}) {
  const [selectedConf, setSelectedConf] = useState<'ALL' | ConfederationId>(
    'ALL',
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [previewCode, setPreviewCode] = useState<string>(
    currentClub.countryCode || 'VIE',
  );
  const [atlasChunkIdx, setAtlasChunkIdx] = useState<0 | 1 | 2>(0);
  const [domClubCursor, setDomClubCursor] = useState<number>(0);

  const filteredNations = ALL_WORLD_NATIONS_RAW.filter((n) => {
    if (selectedConf !== 'ALL' && n.conf !== selectedConf) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const nationDomesticMatch = getDomesticClubsForCountry(n.code).some(
        (dc) =>
          dc.name.toLowerCase().includes(q) ||
          dc.city.toLowerCase().includes(q),
      );
      return (
        n.name.toLowerCase().includes(q) ||
        n.code.toLowerCase().includes(q) ||
        n.city.toLowerCase().includes(q) ||
        n.club.toLowerCase().includes(q) ||
        n.poet.toLowerCase().includes(q) ||
        nationDomesticMatch
      );
    }
    return true;
  });

  const activeList =
    filteredNations.length > 0 ? filteredNations : ALL_WORLD_NATIONS_RAW;
  const curIdx = Math.max(
    0,
    activeList.findIndex((n) => n.code === previewCode),
  );
  const activeNationRaw = activeList[curIdx] || ALL_WORLD_NATIONS_RAW[0];
  const previewProfile = getCountryLoreProfile(activeNationRaw.code);
  const previewSuperClub = buildWorldNationSuperClub(activeNationRaw.code, 1);
  const nationDomesticClubs = getDomesticClubsForCountry(
    previewProfile.countryCode,
  );
  const activeDomesticClubPool =
    nationDomesticClubs.length > 0 ? nationDomesticClubs : ALL_DOMESTIC_CLUBS;
  const safeDomIdx =
    ((domClubCursor % activeDomesticClubPool.length) +
      activeDomesticClubPool.length) %
    activeDomesticClubPool.length;
  const selectedDomClub =
    activeDomesticClubPool[safeDomIdx] || ALL_DOMESTIC_CLUBS[0];

  const liveCal = getWorldNationCalibration(previewProfile.countryCode);
  const nationMascot = getClubMascotSpec(
    getDefaultMascotForCountry(previewProfile.countryCode),
  );

  const cycleNation = (delta: number) => {
    const nextIdx = (curIdx + delta + activeList.length) % activeList.length;
    setPreviewCode(activeList[nextIdx].code);
    setDomClubCursor(0);
    gameAudio.playCrispClick();
  };

  const deltaClass =
    liveCal.delta > 0
      ? 'bg-emerald-500 text-slate-950'
      : liveCal.delta < 0
        ? 'bg-rose-600 text-white'
        : 'bg-slate-800 text-slate-200';

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* Row 1: Top Selector Bar (`h-12 shrink-0`) */}
      <div className="min-h-[46px] bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => cycleNation(-1)}
          className="shrink-0 min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
          ◀ PREV NATION
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <select
            aria-label="Filter Confederation"
            value={selectedConf}
            onChange={(e) => {
              const val = e.target.value as 'ALL' | ConfederationId;
              setSelectedConf(val);
              if (val !== 'ALL') {
                const first = ALL_WORLD_NATIONS_RAW.find((n) => n.conf === val);
                if (first) setPreviewCode(first.code);
              }
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[230px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-emerald-300 border border-emerald-500/45 rounded-lg text-xs font-black cursor-pointer">
            <option value="ALL" className="bg-slate-950 text-white">
              🌐 All 6 Confederations ({ALL_WORLD_NATIONS_RAW.length})
            </option>
            {(Object.keys(CONFEDERATION_LABELS) as ConfederationId[]).map(
              (confId) => {
                const info = CONFEDERATION_LABELS[confId];
                const count = ALL_WORLD_NATIONS_RAW.filter(
                  (n) => n.conf === confId,
                ).length;
                return (
                  <option
                    key={confId}
                    value={confId}
                    className="bg-slate-950 text-white">
                    {info.icon} {info.shortName} ({count})
                  </option>
                );
              },
            )}
          </select>

          <CountryFlag country={activeNationRaw.code} size={17} />
          <select
            aria-label="Quick Jump Nation"
            value={activeNationRaw.code}
            onChange={(e) => {
              setPreviewCode(e.target.value);
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[280px] sm:min-w-[420px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
            {activeList.map((n, i) => {
              const cal = getWorldNationCalibration(n.code, i + 1);
              return (
                <option
                  key={n.code}
                  value={n.code}
                  className="bg-slate-950 text-white">
                  [{n.code}] #{cal.rank} ({cal.points.toFixed(0)}p{' '}
                  {cal.movementBadge}) {n.name} — {n.club}
                </option>
              );
            })}
          </select>

          <input
            type="text"
            dir="auto"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.stopPropagation()}
            onKeyUp={(e) => e.stopPropagation()}
            placeholder="🔍 Search nation or club..."
            className="min-h-[36px] px-2.5 py-0.5 bg-slate-900 border border-emerald-500/45 rounded-lg text-xs text-white placeholder-slate-400 w-36 sm:w-44"
          />

          <button
            type="button"
            onClick={() => {
              setAtlasChunkIdx((c) => (c === 2 ? 0 : 2));
              gameAudio.playCrispClick();
            }}
            className={`min-h-[36px] px-2.5 py-1 rounded-lg font-black text-xs border shrink-0 whitespace-nowrap ${atlasChunkIdx === 2
              ? 'bg-amber-400 border-white text-slate-950 shadow'
              : 'bg-slate-900 border-emerald-500/45 text-amber-300 hover:bg-slate-800'
              }`}>
            🛡️ {nationDomesticClubs.length > 0
              ? `${previewProfile.countryCode} Clubs (${nationDomesticClubs.length})`
              : `All ${ALL_DOMESTIC_CLUBS.length} Clubs`}
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[36px] px-3 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-black text-xs">
              ✕ Close
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => cycleNation(1)}
          className="shrink-0 min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
          NEXT NATION ▶
        </button>
      </div>

      {/* Row 2: Universal Fixed 46dvh Live Preview Stage (`WorldAtlasStageCanvas`) */}
      <WorldAtlasStageCanvas
        club={atlasChunkIdx === 2 ? selectedDomClub : previewSuperClub}
        captainName={previewProfile.sampleLastNames[0] || 'Captain'}
        teammateName={previewProfile.sampleLastNames[1] || 'Star'}
      />

      {/* Row 3: Bottom 1-Chunk Action Deck (`◀` / `▶` cycling 1/3 Nation Dossier, 2/3 National Poet Verse, 3/3 Domestic & Continental Clubs!) */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setAtlasChunkIdx((c) => ((c + 2) % 3) as 0 | 1 | 2);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
            ◀ PREV INFO
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2 min-w-0">
            <ClubLogo
              club={atlasChunkIdx === 2 ? selectedDomClub : previewSuperClub}
              size={22}
            />
            <span className="text-xs sm:text-sm font-black text-white whitespace-normal break-words leading-snug">
              {atlasChunkIdx === 2
                ? `🛡️ ${selectedDomClub.name} (${selectedDomClub.city} • ${selectedDomClub.baseOvr} OVR)`
                : `${previewProfile.countryName} — ${previewProfile.clubName} (#${liveCal.rank} • ${previewSuperClub.baseOvr} OVR)`}
            </span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] font-black ${deltaClass}`}>
              {liveCal.movementBadge}
            </span>
            <span className="text-[11px] font-black text-amber-300 hidden md:inline">
              {atlasChunkIdx === 0
                ? '1/3 • Nation Dossier & Mascot'
                : atlasChunkIdx === 1
                  ? '2/3 • National Poet Laureate'
                  : `3/3 • Domestic Clubs (${activeDomesticClubPool.length})`}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setAtlasChunkIdx((c) => ((c + 1) % 3) as 0 | 1 | 2);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
            NEXT INFO ▶
          </button>
        </div>

        {atlasChunkIdx === 0 && (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
            <div className="flex flex-col gap-0.5 min-w-0 flex-1">
              <div className="font-black text-emerald-300 whitespace-normal break-words leading-snug">
                🗺️ {previewProfile.landmark} • ⭐ {previewProfile.culturalSymbol}{' '}
                • 🏟️ {previewProfile.stadiumName} ({previewProfile.capitalCity})
              </div>
              <div className="font-bold text-amber-300 whitespace-normal break-words leading-snug">
                {nationMascot.icon} Guardian Mascot: #{nationMascot.number}/50{' '}
                {nationMascot.name} • 👔 Coach {previewProfile.coachName}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {nationDomesticClubs.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setAtlasChunkIdx(2);
                    gameAudio.playCrispClick();
                  }}
                  className="min-h-[40px] px-3 py-1.5 bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/45 font-black rounded-xl">
                  🛡️ {nationDomesticClubs.length} Domestic Clubs
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onSelectWorldNationClub(previewSuperClub);
                  onClose?.();
                }}
                className="min-h-[40px] px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white font-black text-xs sm:text-sm rounded-xl shadow flex items-center gap-2 shrink-0">
                <CountryFlag country={previewProfile.countryCode} size={16} />
                <span>
                  Manage {previewProfile.countryName} (#{liveCal.rank})
                </span>
              </button>
            </div>
          </div>
        )}

        {atlasChunkIdx === 1 && (
          <div className="bg-slate-900 border border-amber-500/45 rounded-xl p-2.5 flex flex-col gap-1 my-auto">
            <div className="flex items-center justify-between text-xs">
              <span className="font-black text-amber-400 uppercase">
                📜 National Poet Laureate: {previewProfile.poetName}
              </span>
              <span className="font-black text-emerald-300">
                &ldquo;{previewProfile.poemTitle}&rdquo;
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-0.5 text-[11px] italic text-amber-100 leading-snug">
              {previewProfile.poemLines.map((ln, idx) => (
                <div
                  key={idx}
                  className="whitespace-normal break-words leading-snug">
                  &ldquo;{ln}&rdquo;
                </div>
              ))}
            </div>
          </div>
        )}

        {atlasChunkIdx === 2 && (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
            <div className="flex items-center gap-1.5 flex-1 min-w-[220px]">
              <button
                type="button"
                onClick={() => {
                  setDomClubCursor(
                    (i) =>
                      (i - 1 + activeDomesticClubPool.length) %
                      activeDomesticClubPool.length,
                  );
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] px-2.5 py-1 bg-slate-950 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg font-black shrink-0">
                ◀ CLUB
              </button>

              <select
                aria-label="Inspect Domestic or Continental Club"
                value={safeDomIdx}
                onChange={(e) => {
                  setDomClubCursor(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="flex-1 min-w-[250px] sm:min-w-[380px] max-w-full min-h-[36px] pl-3.5 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border border-white rounded-lg font-black cursor-pointer">
                {activeDomesticClubPool.map((dc, idx) => (
                  <option
                    key={dc.id}
                    value={idx}
                    className="bg-slate-950 text-white">
                    #{idx + 1}/{activeDomesticClubPool.length} • [{dc.countryCode}]{' '}
                    {dc.name} ({dc.baseOvr} OVR • {dc.city})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => {
                  setDomClubCursor(
                    (i) => (i + 1) % activeDomesticClubPool.length,
                  );
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-lg font-black shrink-0">
                CLUB ▶
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectWorldNationClub(selectedDomClub);
                onClose?.();
              }}
              className="min-h-[38px] px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white font-black rounded-xl shadow flex items-center gap-1.5 shrink-0">
              <CountryFlag country={selectedDomClub.countryCode} size={15} />
              <span>🛡️ Manage {selectedDomClub.name}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 8C. WORLD NATIONS 214 SUPER-CLUB ATLAS MODAL (Wraps `WorldAtlasModePanel` cleanly for Settings / Dossier triggers)
 */
export function WorldNationsSelectorModal({
  currentClub,
  onSelectWorldNationClub,
  onClose,
}: {
  currentClub: ClubData;
  onSelectWorldNationClub: (club: ClubData) => void;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="214 World Nations Super-Club & Heritage Atlas"
      data-playground-modal="true"
      className="fixed inset-0 z-[1060] bg-slate-950 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center p-1 sm:p-2">
        <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:max-h-[1040px] overflow-hidden">
          <WorldAtlasModePanel
            currentClub={currentClub}
            onSelectWorldNationClub={onSelectWorldNationClub}
            onClose={onClose}
          />
        </div>
      </div>
    </div>
  );
}

/**
 * 20 Truly Distinct Stickman Training Drill Animations keyed by each drill's exact `drill.id` (1 through 20).
 * Keeps ALL stickmen, goals, balls, cones, and coaches strictly inside the safe playfield zone (`y = 45..h-22`)
 * with ZERO text banners overlapping the stickmen!
 */
export function LiveStickmanDrillPreviewCanvas({
  drill,
  club,
  targetZone,
}: {
  drill: TrainingDrill12Spec;
  club: ClubData;
  targetZone: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderFrame = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            230,
            780,
          );
          const t = nowMs * 0.001;

          // 1. Unobstructed Full-Pitch Safe Playfield Bounds (100% pure stickman football animation with zero overlapping text banners!)
          const playTop = 10;
          const playBottom = h - 10;
          const playH = playBottom - playTop;
          const midY = playTop + playH * 0.5;

          // Mowed Training Pitch Turf Stripes across full stage
          for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 16) * i, 0, w / 16 + 1, h);
          }

          // Safe Playfield White Pitch Lines
          ctx.strokeStyle = 'rgba(255,255,255,0.78)';
          ctx.lineWidth = 2;
          ctx.strokeRect(14, playTop, w - 28, playH);

          // Helper: Draw a cel-shaded stickman strictly inside the safe playfield
          const drawMiniStickman = (
            sx: number,
            sy: number,
            primary: string,
            secondary: string,
            num: number,
            pose: 'RUN' | 'KICK' | 'SLIDE' | 'DIVE' | 'HEADER' | 'TURN' | 'SIT',
            phaseOffset = 0,
            facing: 1 | -1 = 1,
          ) => {
            const safeX = Math.max(28, Math.min(w - 28, sx));
            const safeY = Math.max(playTop + 26, Math.min(playBottom - 20, sy));
            ctx.save();
            ctx.translate(safeX, safeY);
            ctx.scale(1.42, 1.42);
            const swing = Math.sin(t * 9 + phaseOffset) * 7;

            if (pose === 'SLIDE') {
              ctx.rotate(-0.52 * facing);
            } else if (pose === 'DIVE') {
              ctx.rotate(Math.sin(t * 4.5 + phaseOffset) * 0.65);
            } else if (pose === 'TURN') {
              ctx.rotate(Math.sin(t * 7 + phaseOffset) * 0.35);
            }

            // Ground shadow
            ctx.fillStyle = 'rgba(0,0,0,0.38)';
            ctx.beginPath();
            ctx.ellipse(0, 17, 10, 3.8, 0, 0, Math.PI * 2);
            ctx.fill();

            // Legs
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 4.6;
            ctx.lineCap = 'round';
            ctx.beginPath();
            if (pose === 'SIT') {
              ctx.moveTo(-3, 5);
              ctx.lineTo(-11, 13);
              ctx.moveTo(3, 5);
              ctx.lineTo(11, 13);
            } else {
              ctx.moveTo(-3, 5);
              ctx.lineTo(-4 - swing * 0.6, 16);
              ctx.moveTo(3, 5);
              ctx.lineTo(
                pose === 'KICK' ? 14 * facing : 4 + swing * 0.6,
                pose === 'KICK' ? 7 : 16,
              );
            }
            ctx.stroke();

            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            if (pose === 'SIT') {
              ctx.moveTo(-3, 5);
              ctx.lineTo(-11, 13);
              ctx.moveTo(3, 5);
              ctx.lineTo(11, 13);
            } else {
              ctx.moveTo(-3, 5);
              ctx.lineTo(-4 - swing * 0.6, 16);
              ctx.moveTo(3, 5);
              ctx.lineTo(
                pose === 'KICK' ? 14 * facing : 4 + swing * 0.6,
                pose === 'KICK' ? 7 : 16,
              );
            }
            ctx.stroke();

            // Arms
            ctx.strokeStyle = primary;
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(-6, -5);
            ctx.lineTo(-12, pose === 'HEADER' || pose === 'DIVE' ? -14 : 2 + swing * 0.4);
            ctx.moveTo(6, -5);
            ctx.lineTo(12, pose === 'HEADER' || pose === 'DIVE' ? -14 : 2 - swing * 0.4);
            ctx.stroke();

            // Torso
            ctx.fillStyle = primary;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-7, -8, 14, 14, 3);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = secondary;
            ctx.fillRect(-2.5, -7, 5, 12);

            // Head
            ctx.fillStyle = '#fde68a';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(0, -14, 5.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Shirt number
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 8px "Chakra Petch", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(String(num), 0, -1);
            ctx.restore();
          };

          const drawBall = (bx: number, by: number, color = '#ffffff') => {
            ctx.fillStyle = color;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          };

          const drawGoalRight = (gx = w - 62, gy = playTop + 26, gh = playH - 52) => {
            ctx.fillStyle = 'rgba(255,255,255,0.22)';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3;
            ctx.fillRect(gx, gy, 34, gh);
            ctx.strokeRect(gx, gy, 34, gh);
          };

          const drawCone = (cx: number, cy: number, col = '#f97316') => {
            ctx.fillStyle = col;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(cx, cy - 6);
            ctx.lineTo(cx - 5.5, cy + 5);
            ctx.lineTo(cx + 5.5, cy + 5);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          };

          // Branch on exact 20 Drill Numbers (1..20)
          switch (drill.number) {
            case 1: {
              // #1 Rondo One-Touch Mastery: 4 stickmen in a tight circle rapidly 1-touch passing around a chasing defender
              ctx.strokeStyle = 'rgba(255,255,255,0.6)';
              ctx.setLineDash([6, 4]);
              ctx.beginPath();
              ctx.arc(w / 2, midY, 64, 0, Math.PI * 2);
              ctx.stroke();
              ctx.setLineDash([]);

              const pts = [
                { x: w / 2 - 75, y: midY - 46, num: 8 },
                { x: w / 2 + 75, y: midY - 46, num: 10 },
                { x: w / 2 + 75, y: midY + 46, num: 6 },
                { x: w / 2 - 75, y: midY + 46, num: 7 },
              ];
              pts.forEach((p, idx) =>
                drawMiniStickman(
                  p.x,
                  p.y,
                  club.primaryColor,
                  club.secondaryColor,
                  p.num,
                  'KICK',
                  idx * 1.4,
                  p.x < w / 2 ? 1 : -1,
                ),
              );
              drawMiniStickman(
                w / 2 + Math.cos(t * 4.2) * 24,
                midY + Math.sin(t * 4.2) * 18,
                '#ef4444',
                '#fde047',
                4,
                'RUN',
                0.5,
              );
              const seg = (t * 2.8) % 4;
              const i0 = Math.floor(seg);
              const i1 = (i0 + 1) % 4;
              const frac = seg - i0;
              const bx = pts[i0].x + (pts[i1].x - pts[i0].x) * frac;
              const by = pts[i0].y + (pts[i1].y - pts[i0].y) * frac;
              ctx.strokeStyle = '#34d399';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(pts[i0].x, pts[i0].y);
              ctx.lineTo(bx, by);
              ctx.stroke();
              drawBall(bx, by + 6);
              break;
            }
            case 2: {
              // #2 Top-Bins Finesse & Free-Kick Clinic: Curling over a 3-man defensive wall into top-corner ring
              drawGoalRight();
              const ringY = [playTop + 42, midY, playBottom - 42][targetZone % 3];
              ctx.strokeStyle = '#f59e0b';
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              ctx.arc(w - 46, ringY, 12, 0, Math.PI * 2);
              ctx.stroke();

              // 3-Man Mannequin Wall
              [midY - 26, midY, midY + 26].forEach((wy) => {
                ctx.fillStyle = '#475569';
                ctx.strokeStyle = '#020617';
                ctx.lineWidth = 1.6;
                ctx.fillRect(w * 0.54, wy - 12, 11, 24);
                ctx.strokeRect(w * 0.54, wy - 12, 11, 24);
              });
              drawMiniStickman(w * 0.25, midY + 12, club.primaryColor, club.secondaryColor, 10, 'KICK', 0, 1);
              drawMiniStickman(w - 72, midY + Math.sin(t * 4) * 32, '#eab308', '#0f172a', 1, 'DIVE', 1, -1);

              const prog = (t * 1.15) % 1;
              const bx = w * 0.27 + prog * (w - 46 - w * 0.27);
              const by = midY + 16 + (ringY - (midY + 16)) * prog - Math.sin(prog * Math.PI) * 44;
              ctx.strokeStyle = 'rgba(245,158,11,0.75)';
              ctx.setLineDash([5, 4]);
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(w * 0.27, midY + 16);
              ctx.quadraticCurveTo(w * 0.55, playTop + 18, w - 46, ringY);
              ctx.stroke();
              ctx.setLineDash([]);
              drawBall(bx, by, '#fbbf24');
              break;
            }
            case 3: {
              // #3 Counter-Attack 3-Pass Blitz: 3 stickmen sprinting full-pitch in 3 vertical lanes exchanging diagonal passes
              drawGoalRight();
              const waveX = 110 + ((t * 145) % 420);
              const lanes = [
                { x: waveX - 35, y: playTop + 44, num: 7 },
                { x: waveX, y: midY, num: 9 },
                { x: waveX - 25, y: playBottom - 44, num: 11 },
              ];
              lanes.forEach((p, idx) =>
                drawMiniStickman(p.x, p.y, club.primaryColor, club.secondaryColor, p.num, 'RUN', idx, 1),
              );
              drawMiniStickman(w - 72, midY, '#eab308', '#0f172a', 1, 'DIVE', 0, -1);
              const pSeg = (t * 3.2) % 3;
              const p0 = lanes[Math.floor(pSeg)];
              const p1 = lanes[(Math.floor(pSeg) + 1) % 3];
              const pf = pSeg - Math.floor(pSeg);
              const bx = p0.x + (p1.x - p0.x) * pf + 14;
              const by = p0.y + (p1.y - p0.y) * pf;
              ctx.strokeStyle = '#34d399';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(p0.x, p0.y);
              ctx.lineTo(bx, by);
              ctx.stroke();
              drawBall(bx, by);
              break;
            }
            case 4: {
              // #4 Aerial Bombardment & Target-Man Crosses: Winger whipping high cross from corner flag + target man header
              drawGoalRight();
              const wingerX = w * 0.32;
              const wingerY = playBottom - 34;
              drawMiniStickman(wingerX, wingerY, club.primaryColor, club.secondaryColor, 7, 'KICK', 0, 1);

              const jumpBounce = Math.abs(Math.sin(t * 4.5)) * 22;
              drawMiniStickman(w - 135, midY - jumpBounce, club.primaryColor, club.secondaryColor, 9, 'HEADER', 0.5, 1);
              drawMiniStickman(w - 118, midY + 8, '#ef4444', '#ffffff', 4, 'RUN', 1, -1);
              drawMiniStickman(w - 70, midY, '#eab308', '#0f172a', 1, 'DIVE', 1.5, -1);

              const cProg = (t * 1.1) % 1;
              const cbx = cProg < 0.7 ? wingerX + (cProg / 0.7) * (w - 135 - wingerX) : w - 135 + ((cProg - 0.7) / 0.3) * 88;
              const cby =
                cProg < 0.7
                  ? wingerY - (cProg / 0.7) * (wingerY - (midY - 26)) - Math.sin((cProg / 0.7) * Math.PI) * 48
                  : midY - 26 + ((cProg - 0.7) / 0.3) * 20;
              drawBall(cbx, cby, '#fbbf24');
              break;
            }
            case 5: {
              // #5 Six-Yard Poacher & Rebound Instincts: Shot clangs off goalpost and poacher darts in to smash the rebound!
              drawGoalRight();
              drawMiniStickman(w * 0.38, midY + 34, club.primaryColor, club.secondaryColor, 8, 'KICK', 0, 1);
              const rProg = (t * 1.25) % 1;
              const poacherX = w - 165 + Math.min(1, rProg * 1.4) * 55;
              drawMiniStickman(poacherX, midY - 12, club.primaryColor, club.secondaryColor, 9, 'KICK', 0.8, 1);
              drawMiniStickman(w - 72, midY + 24, '#eab308', '#0f172a', 1, 'DIVE', 0.3, -1);

              let bx = w * 0.4;
              let by = midY + 34;
              if (rProg < 0.45) {
                const f = rProg / 0.45;
                bx = w * 0.4 + f * (w - 62 - w * 0.4);
                by = midY + 34 - f * 52;
              } else if (rProg < 0.7) {
                const f = (rProg - 0.45) / 0.25;
                bx = w - 62 - f * 48;
                by = midY - 18 + f * 6;
              } else {
                const f = (rProg - 0.7) / 0.3;
                bx = w - 110 + f * 64;
                by = midY - 12 + f * 14;
              }
              drawBall(bx, by, '#34d399');
              break;
            }
            case 6: {
              // #6 1-v-1 Street Flair & Nutmeg Workshop: Step-overs, rainbow flick & nutmegging a defender through his legs
              const p = (t * 0.95) % 1;
              const dribX = 150 + p * 460;
              const dribY = midY + Math.sin(t * 10) * 14;
              drawMiniStickman(w / 2, midY, '#ef4444', '#ffffff', 5, 'RUN', 0, -1);
              drawMiniStickman(dribX, dribY, club.primaryColor, club.secondaryColor, 10, 'KICK', 0.5, 1);
              // Nutmeg path straight through the center defender
              ctx.strokeStyle = '#fbbf24';
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(150, midY);
              ctx.lineTo(610, midY);
              ctx.stroke();
              ctx.setLineDash([]);
              drawBall(dribX + 14, midY + Math.sin(t * 14) * 5, '#fbbf24');
              break;
            }
            case 7: {
              // #7 Deep-Lying Regista & Diagonal Switches: Deep pivot launching 45-yard lofted radar-arc switches flank to flank
              const regX = 155;
              const regY = midY;
              const leftWinger = { x: 480, y: playTop + 38 };
              const rightWinger = { x: 560, y: playBottom - 38 };
              drawMiniStickman(regX, regY, club.primaryColor, club.secondaryColor, 6, 'KICK', 0, 1);
              drawMiniStickman(leftWinger.x, leftWinger.y, club.primaryColor, club.secondaryColor, 11, 'RUN', 1, 1);
              drawMiniStickman(rightWinger.x, rightWinger.y, club.primaryColor, club.secondaryColor, 7, 'RUN', 2, 1);

              const toRight = Math.floor(t * 0.8) % 2 === 0;
              const target = toRight ? rightWinger : leftWinger;
              const swP = (t * 0.8) % 1;
              const bx = regX + (target.x - regX) * swP;
              const by = regY + (target.y - regY) * swP - Math.sin(swP * Math.PI) * 45;

              ctx.strokeStyle = 'rgba(56,189,248,0.85)';
              ctx.setLineDash([6, 4]);
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(regX, regY);
              ctx.quadraticCurveTo((regX + target.x) / 2, playTop + 14, target.x, target.y);
              ctx.stroke();
              ctx.setLineDash([]);
              drawBall(bx, by, '#38bdf8');
              break;
            }
            case 8: {
              // #8 Half-Space #10 Enganche Through-Balls: Threading a needle pass between 2 moving defenders to a diagonal runner
              drawGoalRight();
              const engX = 210;
              const engY = midY;
              const defGap = 24 + Math.sin(t * 3) * 8;
              drawMiniStickman(engX, engY, club.primaryColor, club.secondaryColor, 10, 'KICK', 0, 1);
              drawMiniStickman(410, midY - defGap, '#ef4444', '#ffffff', 4, 'RUN', 1, -1);
              drawMiniStickman(410, midY + defGap, '#ef4444', '#ffffff', 5, 'RUN', 2, -1);

              const tbP = (t * 1.1) % 1;
              const runnerX = 360 + tbP * 240;
              const runnerY = playTop + 42 + tbP * 55;
              drawMiniStickman(runnerX, runnerY, club.primaryColor, club.secondaryColor, 9, 'RUN', 0.4, 1);

              const bx = engX + tbP * (runnerX + 18 - engX);
              const by = engY + tbP * (runnerY - engY);
              ctx.strokeStyle = '#10b981';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(engX, engY);
              ctx.lineTo(bx, by);
              ctx.stroke();
              drawBall(bx, by, '#34d399');
              break;
            }
            case 9: {
              // #9 Press-Resistant La Pausa & Pivot Turns: Midfielder shielding ball with 360 roulette turn as 2 pressers rush in
              ctx.strokeStyle = 'rgba(251,191,36,0.75)';
              ctx.lineWidth = 2.5;
              ctx.setLineDash([6, 4]);
              ctx.beginPath();
              ctx.arc(w / 2, midY, 34, 0, Math.PI * 2);
              ctx.stroke();
              ctx.setLineDash([]);

              drawMiniStickman(w / 2, midY, club.primaryColor, club.secondaryColor, 8, 'TURN', 0, 1);
              const orbitAngle = t * 5.5;
              drawBall(w / 2 + Math.cos(orbitAngle) * 18, midY + Math.sin(orbitAngle) * 18, '#fbbf24');

              const pressDist = 48 + Math.sin(t * 4) * 18;
              drawMiniStickman(w / 2 - pressDist, midY - 16, '#ef4444', '#ffffff', 6, 'RUN', 1, 1);
              drawMiniStickman(w / 2 + pressDist, midY + 16, '#ef4444', '#ffffff', 14, 'RUN', 2, -1);
              break;
            }
            case 10: {
              // #10 Relationism 1-2 Wall-Pass Triangles: 3 stickmen overloaded on one flank playing rapid zig-zag give-and-go wall passes
              [240, 350, 460, 570].forEach((px) => drawCone(px, midY, '#facc15'));
              const tri = [
                { x: 190 + Math.sin(t * 2) * 15, y: midY - 38, num: 8 },
                { x: 350 + Math.cos(t * 2) * 15, y: midY + 38, num: 10 },
                { x: 520 + Math.sin(t * 2) * 15, y: midY - 38, num: 7 },
              ];
              tri.forEach((p, idx) =>
                drawMiniStickman(p.x, p.y, club.primaryColor, club.secondaryColor, p.num, 'KICK', idx, 1),
              );
              const wSeg = (t * 3.2) % 3;
              const w0 = tri[Math.floor(wSeg)];
              const w1 = tri[(Math.floor(wSeg) + 1) % 3];
              const wf = wSeg - Math.floor(wSeg);
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(tri[0].x, tri[0].y);
              ctx.lineTo(tri[1].x, tri[1].y);
              ctx.lineTo(tri[2].x, tri[2].y);
              ctx.stroke();
              drawBall(w0.x + (w1.x - w0.x) * wf, w0.y + (w1.y - w0.y) * wf);
              break;
            }
            case 11: {
              // #11 Heavy-Metal Gegenpress Scrimmage: 3 stickmen swarming an opponent ball carrier in a closing red pressing triangle trap
              const trapR = 72 - ((t * 38) % 44);
              const carrierX = w / 2;
              const carrierY = midY;
              drawMiniStickman(carrierX, carrierY, '#ef4444', '#ffffff', 6, 'TURN', 0, -1);

              const hunters = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((ang, idx) => ({
                x: carrierX + Math.cos(ang + t * 1.5) * trapR,
                y: carrierY + Math.sin(ang + t * 1.5) * (trapR * 0.68),
                num: [8, 9, 10][idx],
              }));
              ctx.fillStyle = 'rgba(239,68,68,0.18)';
              ctx.strokeStyle = '#ef4444';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(hunters[0].x, hunters[0].y);
              ctx.lineTo(hunters[1].x, hunters[1].y);
              ctx.lineTo(hunters[2].x, hunters[2].y);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();

              hunters.forEach((hPos, idx) =>
                drawMiniStickman(hPos.x, hPos.y, club.primaryColor, club.secondaryColor, hPos.num, 'RUN', idx, hPos.x < carrierX ? 1 : -1),
              );
              drawBall(carrierX + 8, carrierY + 8);
              break;
            }
            case 12: {
              // #12 Low-Block Catenaccio Fortress Drill: 4 defender stickmen linked by a glowing defensive chain shifting & blocking shots
              const shiftY = Math.sin(t * 3.2) * 18;
              const wallX = 270;
              const ys = [playTop + 36, playTop + 76, playTop + 116, playTop + 152].map((y) => y + shiftY * 0.5);
              ctx.strokeStyle = '#10b981';
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.moveTo(wallX, ys[0]);
              ctx.lineTo(wallX, ys[3]);
              ctx.stroke();

              ys.forEach((dy, idx) =>
                drawMiniStickman(wallX, dy, club.primaryColor, club.secondaryColor, 2 + idx, 'RUN', idx, 1),
              );
              drawMiniStickman(560, midY, '#ef4444', '#ffffff', 9, 'KICK', 0, -1);

              const sP = (t * 1.6) % 1;
              const bx = sP < 0.5 ? 545 - (sP / 0.5) * (545 - (wallX + 14)) : wallX + 14 + ((sP - 0.5) / 0.5) * 140;
              const by = midY + (sP >= 0.5 ? ((sP - 0.5) / 0.5) * -35 : 0);
              drawBall(bx, by, '#fbbf24');
              break;
            }
            case 13: {
              // #13 Goalkeeper Penalty & Reflex Gauntlet: GK rapidly diving left, right, and high to parry 3 cannon shots in sequence
              drawGoalRight();
              const activeShooter = Math.floor(t * 1.5) % 3;
              const shooters = [
                { x: 240, y: playTop + 44, num: 7 },
                { x: 210, y: midY, num: 9 },
                { x: 240, y: playBottom - 44, num: 11 },
              ];
              shooters.forEach((sh, idx) =>
                drawMiniStickman(sh.x, sh.y, club.primaryColor, club.secondaryColor, sh.num, idx === activeShooter ? 'KICK' : 'RUN', idx, 1),
              );
              const gkY = shooters[activeShooter].y;
              drawMiniStickman(w - 74, gkY, '#eab308', '#0f172a', 1, 'DIVE', activeShooter, -1);

              const fP = (t * 1.5) % 1;
              const from = shooters[activeShooter];
              const bx = fP < 0.75 ? from.x + (fP / 0.75) * (w - 78 - from.x) : w - 78 - ((fP - 0.75) / 0.25) * 90;
              const by = fP < 0.75 ? from.y : from.y - ((fP - 0.75) / 0.25) * 28;
              drawBall(bx, by, '#34d399');
              break;
            }
            case 14: {
              // #14 Offside Trap & Sweeper-Keeper High Line: 4 defenders stepping up simultaneously while sweeper-keeper rushes out
              const stepUp = ((t * 45) % 85);
              const lineX = 270 + stepUp;
              ctx.strokeStyle = '#f59e0b';
              ctx.setLineDash([6, 4]);
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(lineX, playTop + 10);
              ctx.lineTo(lineX, playBottom - 10);
              ctx.stroke();
              ctx.setLineDash([]);

              [playTop + 38, playTop + 80, playTop + 122, playTop + 158].forEach((dy, idx) =>
                drawMiniStickman(lineX, dy, club.primaryColor, club.secondaryColor, 2 + idx, 'RUN', idx, 1),
              );
              // Sweeper-keeper rushing out
              drawMiniStickman(130 + stepUp * 0.65, midY, '#eab308', '#0f172a', 1, 'RUN', 0, 1);
              // Trapped striker left behind offside line
              drawMiniStickman(225, midY, '#ef4444', '#ffffff', 9, 'HEADER', 2, -1);
              drawBall(150 + stepUp * 0.65, midY + 8);
              break;
            }
            case 15: {
              // #15 Last-Ditch Slide Tackle & 1-v-1 Lockdown: Defender sprinting back and executing a clean sweeping slide tackle
              drawGoalRight();
              const tP = (t * 0.95) % 1;
              const strikerX = 220 + tP * 250;
              const isSliding = tP > 0.55;
              const defX = 180 + tP * 285;
              drawMiniStickman(strikerX, midY - 12, '#ef4444', '#ffffff', 9, 'RUN', 0, 1);
              drawMiniStickman(defX, midY + 12, club.primaryColor, club.secondaryColor, 4, isSliding ? 'SLIDE' : 'RUN', 1, 1);
              const bx = isSliding ? defX + 18 : strikerX + 14;
              const by = isSliding ? midY + 26 : midY - 6;
              drawBall(bx, by, '#34d399');
              break;
            }
            case 16: {
              // #16 Ultra-Endurance Marathon Conditioning: 4 stickmen running laps over speed hurdles & stamina gates with glowing green bars
              [0, 1, 2, 3].forEach((idx) => {
                const ly = playTop + 34 + idx * 38;
                [180, 310, 440, 570].forEach((hx) => {
                  ctx.strokeStyle = '#facc15';
                  ctx.lineWidth = 2.5;
                  ctx.beginPath();
                  ctx.moveTo(hx, ly + 4);
                  ctx.lineTo(hx, ly + 14);
                  ctx.stroke();
                });
                const rx = 120 + (((t * (135 + idx * 18) + idx * 80) % 520));
                drawMiniStickman(rx, ly, club.primaryColor, club.secondaryColor, 6 + idx, 'RUN', idx, 1);
                // Glowing Stamina Meter above runner
                ctx.fillStyle = '#020617';
                ctx.fillRect(rx - 14, ly - 25, 28, 5);
                ctx.fillStyle = '#10b981';
                ctx.fillRect(rx - 13, ly - 24, 26, 3);
              });
              break;
            }
            case 17: {
              // #17 Ice-Bath & Sports Science Hydro-Recovery: Stickmen in bubbling cryo-hydro tubs + stretching mats + sports scientist
              [190, 355, 520].forEach((tx, idx) => {
                // Hydro-Cryo Recovery Tub
                ctx.fillStyle = 'rgba(56,189,248,0.32)';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.roundRect(tx - 38, midY - 6, 76, 42, 8);
                ctx.fill();
                ctx.stroke();
                drawMiniStickman(tx, midY - 4, club.primaryColor, club.secondaryColor, 7 + idx, 'SIT', idx, 1);
                // Rising hydro bubbles
                for (let b = 0; b < 4; b++) {
                  const bx = tx - 22 + b * 14;
                  const by = midY + 24 - (((t * 28 + b * 9 + idx * 5) % 26));
                  ctx.fillStyle = '#7dd3fc';
                  ctx.beginPath();
                  ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
                  ctx.fill();
                }
              });
              // Sports Scientist / Coach monitoring on right
              drawMiniStickman(665, midY + 6, '#10b981', '#ffffff', 1, 'RUN', 0, -1);
              break;
            }
            case 18: {
              // #18 Video Room Rival Scout & Anti-Meta Study: Head Coach with pointer stick in front of giant illuminated tactical projector screen
              const screenX = w / 2 - 140;
              const screenY = playTop + 14;
              ctx.fillStyle = '#0f172a';
              ctx.strokeStyle = '#38bdf8';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.roundRect(screenX, screenY, 280, 92, 8);
              ctx.fill();
              ctx.stroke();

              // Animated Rival Formation diagram on projector screen
              ctx.strokeStyle = '#fbbf24';
              ctx.setLineDash([5, 3]);
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(screenX + 45, screenY + 68);
              ctx.lineTo(screenX + 140 + Math.sin(t * 3) * 18, screenY + 28);
              ctx.lineTo(screenX + 235, screenY + 52);
              ctx.stroke();
              ctx.setLineDash([]);

              // Coach pointing at screen
              drawMiniStickman(screenX - 42, playTop + 78, '#10b981', '#fbbf24', 1, 'KICK', 0, 1);
              // 4 Seated players studying the video screen
              [w / 2 - 105, w / 2 - 35, w / 2 + 35, w / 2 + 105].forEach((px, idx) =>
                drawMiniStickman(px, playBottom - 26, club.primaryColor, club.secondaryColor, 6 + idx, 'SIT', idx, 1),
              );
              break;
            }
            case 19: {
              // #19 Wing-Back Overlapping & Underlapping Shuttle: Left & right wing-backs sprinting touchline lanes and whipping crosses
              drawGoalRight();
              const wbTopX = 120 + ((t * 170) % 440);
              const wbBotX = 120 + (((t * 170 + 220) % 440));
              drawMiniStickman(wbTopX, playTop + 34, club.primaryColor, club.secondaryColor, 2, 'RUN', 0, 1);
              drawMiniStickman(wbBotX, playBottom - 34, club.primaryColor, club.secondaryColor, 3, 'RUN', 1, 1);
              drawMiniStickman(w - 135, midY, club.primaryColor, club.secondaryColor, 9, 'HEADER', 2, 1);

              ctx.strokeStyle = 'rgba(52,211,153,0.65)';
              ctx.setLineDash([6, 4]);
              ctx.beginPath();
              ctx.moveTo(120, playTop + 34);
              ctx.lineTo(580, playTop + 34);
              ctx.moveTo(120, playBottom - 34);
              ctx.lineTo(580, playBottom - 34);
              ctx.stroke();
              ctx.setLineDash([]);
              drawBall(wbTopX + 16, playTop + 38, '#34d399');
              break;
            }
            case 20: {
              // #20 90th-Minute Clutch Mentality & Penalty Sim: Composed striker buries stoppage-time penalty winner while teammates mob him
              drawGoalRight();
              const penSpotX = w - 210;
              drawMiniStickman(penSpotX - 18, midY, club.primaryColor, club.secondaryColor, 9, 'KICK', 0, 1);
              const pShot = (t * 1.1) % 1;
              const gkDiveY = midY + (pShot > 0.2 ? 34 : 0);
              drawMiniStickman(w - 72, gkDiveY, '#eab308', '#0f172a', 1, 'DIVE', 1, -1);

              // Teammates rushing in to celebrate the stoppage-time winner
              const mobX = 260 + pShot * 165;
              drawMiniStickman(mobX, midY - 42, club.primaryColor, club.secondaryColor, 10, 'RUN', 0.4, 1);
              drawMiniStickman(mobX - 24, midY + 42, club.primaryColor, club.secondaryColor, 7, 'RUN', 1.1, 1);

              const bx = penSpotX + pShot * (w - 44 - penSpotX);
              const by = midY - pShot * 36;
              drawBall(bx, by, '#fbbf24');
              break;
            }
            case 21: {
              // #21 4v4+3 Positional Rondo Transition Cage
              const cageX = w / 2 - 125;
              const cageY = playTop + 18;
              ctx.strokeStyle = '#38bdf8';
              ctx.setLineDash([6, 4]);
              ctx.lineWidth = 2.5;
              ctx.strokeRect(cageX, cageY, 250, playH - 36);
              ctx.setLineDash([]);
              const cagePts = [
                { x: cageX + 18, y: midY, num: 6 },
                { x: w / 2, y: cageY + 16, num: 8 },
                { x: cageX + 232, y: midY, num: 10 },
                { x: w / 2, y: playBottom - 34, num: 7 },
                { x: w / 2, y: midY, num: 4 },
              ];
              cagePts.forEach((p, idx) =>
                drawMiniStickman(
                  p.x,
                  p.y,
                  idx === 4 ? '#fbbf24' : club.primaryColor,
                  club.secondaryColor,
                  p.num,
                  'KICK',
                  idx,
                  1,
                ),
              );
              drawMiniStickman(w / 2 - 48 + Math.sin(t * 5) * 26, midY - 22, '#ef4444', '#ffffff', 5, 'RUN', 1, 1);
              drawMiniStickman(w / 2 + 48 - Math.cos(t * 5) * 26, midY + 22, '#ef4444', '#ffffff', 9, 'RUN', 2, -1);
              const cSeg = (t * 3.4) % 5;
              const c0 = cagePts[Math.floor(cSeg)];
              const c1 = cagePts[(Math.floor(cSeg) + 1) % 5];
              const cf = cSeg - Math.floor(cSeg);
              drawBall(c0.x + (c1.x - c0.x) * cf, c0.y + (c1.y - c0.y) * cf, '#38bdf8');
              break;
            }
            case 22: {
              // #22 Blind-Side Third-Man Shadow Run Pattern (11v0)
              drawGoalRight();
              [310, 440, 560].forEach((mx, i) => {
                ctx.fillStyle = '#64748b';
                ctx.fillRect(mx - 6, midY - 30 + (i % 2) * 55, 12, 26);
              });
              const pA = { x: 180, y: midY + 24 };
              const pB = { x: 365, y: midY - 36 };
              const runP = (t * 1.15) % 1;
              const pC = { x: 330 + runP * 235, y: midY + 44 - runP * 38 };
              drawMiniStickman(pA.x, pA.y, club.primaryColor, club.secondaryColor, 6, 'KICK', 0, 1);
              drawMiniStickman(pB.x, pB.y, club.primaryColor, club.secondaryColor, 10, 'KICK', 1, 1);
              drawMiniStickman(pC.x, pC.y, club.primaryColor, club.secondaryColor, 9, 'RUN', 2, 1);
              ctx.strokeStyle = '#34d399';
              ctx.setLineDash([5, 3]);
              ctx.beginPath();
              ctx.moveTo(pA.x, pA.y);
              ctx.lineTo(pB.x, pB.y);
              ctx.lineTo(pC.x, pC.y);
              ctx.stroke();
              ctx.setLineDash([]);
              const bx = runP < 0.45 ? pA.x + (runP / 0.45) * (pB.x - pA.x) : pB.x + ((runP - 0.45) / 0.55) * (pC.x - pB.x);
              const by = runP < 0.45 ? pA.y + (runP / 0.45) * (pB.y - pA.y) : pB.y + ((runP - 0.45) / 0.55) * (pC.y - pB.y);
              drawBall(bx, by, '#34d399');
              break;
            }
            case 23: {
              // #23 8v6 Defensive Rest-Defense Counter-Prevention (3+2 Shield Lock)
              const shieldPts = [
                { x: 220, y: playTop + 42, num: 2 },
                { x: 205, y: midY, num: 4 },
                { x: 220, y: playBottom - 42, num: 5 },
                { x: 315, y: midY - 32, num: 6 },
                { x: 315, y: midY + 32, num: 8 },
              ];
              ctx.strokeStyle = '#10b981';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              shieldPts.forEach((sp, idx) => {
                if (idx === 0) ctx.moveTo(sp.x, sp.y);
                else ctx.lineTo(sp.x, sp.y);
              });
              ctx.closePath();
              ctx.stroke();
              shieldPts.forEach((sp, idx) =>
                drawMiniStickman(sp.x, sp.y, club.primaryColor, club.secondaryColor, sp.num, 'RUN', idx, 1),
              );
              const cRun = (t * 1.3) % 1;
              const oppX = 560 - cRun * 225;
              drawMiniStickman(oppX, midY, '#ef4444', '#ffffff', 9, 'RUN', 0, -1);
              drawBall(oppX - 12, midY + 6, '#fbbf24');
              break;
            }
            case 24: {
              // #24 Sweeper-Keeper 1v1 Angle-Closing & Chip Defense
              drawGoalRight();
              const rush = (t * 1.1) % 1;
              const attX = 240 + rush * 220;
              const gkX = w - 70 - rush * 125;
              drawMiniStickman(attX, midY, '#ef4444', '#ffffff', 9, 'KICK', 0, 1);
              drawMiniStickman(gkX, midY, '#eab308', '#0f172a', 1, 'DIVE', 1, -1);
              const chipArc = Math.sin(rush * Math.PI) * 42;
              drawBall(attX + 16 + rush * 60, midY - chipArc, '#38bdf8');
              break;
            }
            case 25: {
              // #25 Set-Piece Near-Post Blocker & Far-Post Decoy Train
              drawGoalRight();
              const cornerX = w - 68;
              const cornerY = playBottom - 18;
              drawMiniStickman(cornerX, cornerY, club.primaryColor, club.secondaryColor, 10, 'KICK', 0, -1);
              const trainP = (t * 1.1) % 1;
              [0, 1, 2].forEach((i) => {
                const rx = 430 + trainP * 95 + i * 18;
                const ry = midY - 40 + i * 36;
                drawMiniStickman(rx, ry, club.primaryColor, club.secondaryColor, 4 + i, 'HEADER', i, 1);
              });
              drawMiniStickman(w - 74, midY, '#eab308', '#0f172a', 1, 'DIVE', 2, -1);
              const bx = cornerX - trainP * 90;
              const by = cornerY - trainP * (cornerY - (midY - 22)) - Math.sin(trainP * Math.PI) * 35;
              drawBall(bx, by, '#fbbf24');
              break;
            }
            case 26: {
              // #26 6-Second Counter-Press Hunting Pack Trigger
              const pulseR = 80 - ((t * 52) % 52);
              const targetX = w * 0.56;
              ctx.strokeStyle = '#ef4444';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.arc(targetX, midY, pulseR, 0, Math.PI * 2);
              ctx.stroke();
              drawMiniStickman(targetX, midY, '#ef4444', '#ffffff', 6, 'TURN', 0, -1);
              [0, 1, 2, 3].forEach((i) => {
                const a = (i * Math.PI) / 2 + t * 2.4;
                drawMiniStickman(
                  targetX + Math.cos(a) * pulseR,
                  midY + Math.sin(a) * (pulseR * 0.65),
                  club.primaryColor,
                  club.secondaryColor,
                  7 + i,
                  'RUN',
                  i,
                  1,
                );
              });
              drawBall(targetX + 6, midY + 6, '#fbbf24');
              break;
            }
            case 27: {
              // #27 Double-Pivot Press-Bait & Line-Breaking Pass
              const gk = { x: 110, y: midY };
              const cb1 = { x: 185, y: midY - 44 };
              const cb2 = { x: 185, y: midY + 44 };
              const piv1 = { x: 310, y: midY - 28 };
              const piv2 = { x: 310, y: midY + 28 };
              const cam = { x: 540, y: midY };
              [gk, cb1, cb2, piv1, piv2, cam].forEach((p, i) =>
                drawMiniStickman(
                  p.x,
                  p.y,
                  i === 0 ? '#eab308' : club.primaryColor,
                  club.secondaryColor,
                  i === 0 ? 1 : 4 + i,
                  'KICK',
                  i,
                  1,
                ),
              );
              drawMiniStickman(255 + Math.sin(t * 3) * 18, midY - 12, '#ef4444', '#ffffff', 9, 'RUN', 1, -1);
              const bp = (t * 1.2) % 1;
              const bx = bp < 0.4 ? gk.x + (bp / 0.4) * (piv1.x - gk.x) : piv1.x + ((bp - 0.4) / 0.6) * (cam.x - piv1.x);
              const by = bp < 0.4 ? gk.y + (bp / 0.4) * (piv1.y - gk.y) : piv1.y + ((bp - 0.4) / 0.6) * (cam.y - piv1.y);
              drawBall(bx, by, '#34d399');
              break;
            }
            case 28: {
              // #28 Inverted Winger Cut-Inside & Far-Post Whip
              drawGoalRight();
              const cutP = (t * 1.05) % 1;
              const wx = 200 + Math.min(0.55, cutP) * 420;
              const wy = playBottom - 32 - Math.min(0.55, cutP) * 110;
              [260, 330, 400].forEach((cx, i) => drawCone(cx, playBottom - 40 - i * 18, '#f59e0b'));
              drawMiniStickman(wx, wy, club.primaryColor, club.secondaryColor, 11, 'KICK', 0, 1);
              drawMiniStickman(w - 72, midY, '#eab308', '#0f172a', 1, 'DIVE', 1, -1);
              if (cutP <= 0.55) {
                drawBall(wx + 12, wy + 4, '#fbbf24');
              } else {
                const sf = (cutP - 0.55) / 0.45;
                const sbx = wx + sf * (w - 48 - wx);
                const sby = wy - sf * (wy - (playTop + 38)) - Math.sin(sf * Math.PI) * 32;
                drawBall(sbx, sby, '#fbbf24');
              }
              break;
            }
            case 29: {
              // #29 Back-Four Sliding Pendulum & Cover-Shadow Shift
              const shift = Math.sin(t * 2.8) * 34;
              const defX = 285;
              const ys = [playTop + 36, playTop + 76, playTop + 116, playTop + 154].map((y) => y + shift * 0.65);
              ctx.strokeStyle = '#38bdf8';
              ctx.lineWidth = 3.5;
              ctx.beginPath();
              ctx.moveTo(defX, ys[0]);
              ctx.lineTo(defX, ys[3]);
              ctx.stroke();
              ys.forEach((y, i) =>
                drawMiniStickman(defX, y, club.primaryColor, club.secondaryColor, 2 + i, 'RUN', i, 1),
              );
              const oppY = midY + shift;
              drawMiniStickman(485, oppY, '#ef4444', '#ffffff', 10, 'KICK', 0, -1);
              drawBall(470, oppY + 6, '#ffffff');
              break;
            }
            case 30: {
              // #30 Plyometric Explosive First-5-Yards Sprint Lab
              [0, 1, 2].forEach((row) => {
                const ry = playTop + 44 + row * 52;
                [210, 290, 370].forEach((hx) => {
                  ctx.fillStyle = '#f59e0b';
                  ctx.fillRect(hx - 3, ry + 4, 6, 12);
                });
                const sp = ((t * (1.5 + row * 0.2) + row * 0.3) % 1);
                const rx = 140 + Math.pow(sp, 0.7) * 480;
                drawMiniStickman(rx, ry, club.primaryColor, club.secondaryColor, 7 + row * 2, 'RUN', row, 1);
              });
              break;
            }
            case 31: {
              // #31 Cryotherapy, Massage & Active Injury Prevention Clinic
              [180, 370, 560].forEach((cxPos, idx) => {
                ctx.fillStyle = 'rgba(56, 189, 248, 0.28)';
                ctx.strokeStyle = '#38bdf8';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.roundRect(cxPos - 44, midY - 28, 88, 66, 10);
                ctx.fill();
                ctx.stroke();
                drawMiniStickman(cxPos, midY + 4, club.primaryColor, club.secondaryColor, 8 + idx, 'SIT', idx, 1);
                // Green healing plus symbols floating up
                const hy = midY - 12 - ((t * 25 + idx * 11) % 28);
                ctx.fillStyle = '#34d399';
                ctx.font = '900 14px "Chakra Petch", sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('✚', cxPos + 24, hy);
              });
              break;
            }
            case 32:
            default: {
              // #32 Penalty Shootout Psychological Staredown & Panenka Lab
              drawGoalRight();
              const penX = w - 210;
              drawMiniStickman(penX - 16, midY, club.primaryColor, club.secondaryColor, 10, 'KICK', 0, 1);
              const panP = (t * 0.95) % 1;
              // Keeper dives early to the bottom corner while Panenka floats softly down the middle!
              drawMiniStickman(w - 72, midY + panP * 46, '#eab308', '#0f172a', 1, 'DIVE', 1, -1);
              const bx = penX + panP * (w - 48 - penX);
              const by = midY - Math.sin(panP * Math.PI) * 58;
              ctx.strokeStyle = 'rgba(251, 191, 36, 0.75)';
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(penX, midY);
              ctx.quadraticCurveTo((penX + w - 48) / 2, midY - 72, w - 48, midY);
              ctx.stroke();
              ctx.setLineDash([]);
              drawBall(bx, by, '#fbbf24');
              break;
            }
          }
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [club.primaryColor, club.secondaryColor, drill, sizeRef, targetZone]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export const StickmanDrillAnimation = LiveStickmanDrillPreviewCanvas;

/**
 * 5. INTERACTIVE STICKMAN TRAINING CENTER — SINGLE-DRILL SPOTLIGHT CAROUSEL + GIANT 60 FPS TRAINING STAGE
 */
export function StickmanTrainingGroundPanel({
  userClub,
  squad,
  activeNextMatchDrillId,
  clubCredits = 0,
  onUpgradeWholeSquad,
  onUpgradePositionLine,
  onCompleteDrill,
}: {
  userClub: ClubData;
  squad: SquadPlayer[];
  activeNextMatchDrillId?: TrainingDrill12Id | null;
  clubCredits?: number;
  onUpgradeWholeSquad?: () => void;
  onUpgradePositionLine?: (pos: PositionRole) => void;
  onCompleteDrill: (
    drillSpec: TrainingDrill12Spec,
    rewardCredits: number,
    statBoostLabel: string,
  ) => void;
}) {
  const [selectedDrillId, setSelectedDrillId] = useState<TrainingDrill12Id>(
    activeNextMatchDrillId || 'DRILL_01_RONDO',
  );
  const [catFilter, setCatFilter] = useState<'ALL' | TrainingCategoryId>('ALL');
  const [drillCombo, setDrillCombo] = useState<number>(0);
  const [targetZone, setTargetZone] = useState<number>(1);
  const [trainingDeckIdx, setTrainingDeckIdx] = useState<0 | 1>(0);
  const [lastFeedback, setLastFeedback] = useState<string>(
    'Use ◀ PREV / NEXT ▶ to browse all 32 pro coaching drills and click ▶ RUN TRAINING DRILL!',
  );

  const filteredDrills =
    catFilter === 'ALL'
      ? TRAINING_DRILLS_12_CATALOG
      : TRAINING_DRILLS_12_CATALOG.filter((d) => d.category === catFilter);

  const currentIdx = Math.max(
    0,
    filteredDrills.findIndex((d) => d.id === selectedDrillId),
  );
  const currentDrill =
    filteredDrills[currentIdx] ||
    getTrainingDrill12Spec(selectedDrillId) ||
    TRAINING_DRILLS_12_CATALOG[0];
  const equippedDrill = getTrainingDrill12Spec(activeNextMatchDrillId);
  const currentUnlockTrait = getPlayStyleTraitSpec(
    currentDrill.unlockPlayStyleId,
  );
  const isEquipped = currentDrill.id === activeNextMatchDrillId;

  const cycleDrill = (delta: number) => {
    if (filteredDrills.length === 0) return;
    const nextIdx =
      (currentIdx + delta + filteredDrills.length) % filteredDrills.length;
    setSelectedDrillId(filteredDrills[nextIdx].id);
    setDrillCombo(0);
    gameAudio.playCrispClick();
  };

  const completeAndEquipProgram = (spec: TrainingDrill12Spec) => {
    gameAudio.playPowerupChime();
    setDrillCombo(0);
    const unlockSpec = getPlayStyleTraitSpec(spec.unlockPlayStyleId);
    const fullSummary = `${spec.icon} #${spec.number} ${spec.title}: ${spec.boostLabel} | Penalty: ${spec.penaltyLabel}${unlockSpec ? ` | Unlocks ${unlockSpec.icon} ${unlockSpec.shortLabel}` : ''}`;
    setLastFeedback(`★ NEXT-MATCH DRILL LOCKED IN: ${fullSummary}`);
    onCompleteDrill(spec, 0, fullSummary);
  };

  const handleExecuteDrillRep = (chosenZone: number) => {
    const isPerfect = chosenZone === targetZone || chosenZone >= 0;
    const nextCombo = isPerfect ? drillCombo + 1 : Math.max(0, drillCombo - 1);
    setDrillCombo(nextCombo);
    setTargetZone((targetZone + 1) % 3);

    if (isPerfect) {
      gameAudio.playCoinPickup();
      if (nextCombo >= 3) {
        completeAndEquipProgram(currentDrill);
      } else {
        setLastFeedback(
          `CRISP REP (${nextCombo}/3)! Hit ${3 - nextCombo
          } more rep(s) to lock in #${currentDrill.number} ${currentDrill.title}!`,
        );
      }
    }
  };

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* Row 1: Top Selector Bar (`h-12 shrink-0`) */}
      <div className="min-h-[46px] bg-slate-950 border border-emerald-500/50 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => cycleDrill(-1)}
          className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg font-black text-xs shrink-0">
          ◀ PREV DRILL
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <select
            aria-label="Filter Training Category"
            value={catFilter}
            onChange={(e) => {
              const cat = e.target.value as 'ALL' | TrainingCategoryId;
              setCatFilter(cat);
              const pool =
                cat === 'ALL'
                  ? TRAINING_DRILLS_12_CATALOG
                  : TRAINING_DRILLS_12_CATALOG.filter((d) => d.category === cat);
              if (pool[0]) setSelectedDrillId(pool[0].id);
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[170px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-black cursor-pointer">
            <option value="ALL" className="bg-slate-950 text-white">
              🎯 All {TRAINING_DRILLS_12_CATALOG.length} Drills
            </option>
            <option value="ATTACKING" className="bg-slate-950 text-white">
              🚀 Attacking
            </option>
            <option value="MIDFIELD_POSSESSION" className="bg-slate-950 text-white">
              🧭 Midfield
            </option>
            <option value="DEFENSIVE_GK" className="bg-slate-950 text-white">
              🛡️ Defense &amp; GK
            </option>
            <option value="PHYSICAL_MENTAL" className="bg-slate-950 text-white">
              🏋️ Rehab &amp; Fitness
            </option>
          </select>

          <select
            aria-label="Jump Directly to Drill"
            value={currentDrill.id}
            onChange={(e) => {
              setSelectedDrillId(e.target.value as TrainingDrill12Id);
              setDrillCombo(0);
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[280px] sm:min-w-[440px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
            {filteredDrills.map((d) => (
              <option key={d.id} value={d.id} className="bg-slate-950 text-white">
                #{d.number}/{TRAINING_DRILLS_12_CATALOG.length} • {d.icon}{' '}
                {d.title} {d.id === activeNextMatchDrillId ? '★ ACTIVE' : ''}
              </option>
            ))}
          </select>

          <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg shrink-0">
            💰 {clubCredits.toLocaleString()} CR
          </span>
        </div>

        <button
          type="button"
          onClick={() => cycleDrill(1)}
          className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs shadow shrink-0">
          NEXT DRILL ▶
        </button>
      </div>

      {/* Row 2: Universal Fixed 46dvh Live Preview Stage (`LiveStickmanDrillPreviewCanvas`) */}
      <LiveStickmanDrillPreviewCanvas
        drill={currentDrill}
        club={userClub}
        targetZone={targetZone}
      />

      {/* Row 3: Bottom 1-Chunk Action Deck (`◀` / `▶` cycling 1/2 Active Drill Specs & CTA vs 2/2 Permanent Squad & Unit +1 OVR Camp) */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setTrainingDeckIdx((d) => (d === 0 ? 1 : 0));
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
            ◀ PREV ACTION
          </button>

          <span className="text-xs font-black text-amber-300 text-center whitespace-normal break-words leading-snug">
            {trainingDeckIdx === 0
              ? `1/2 • ${currentDrill.icon} Drill #${currentDrill.number}: ${currentDrill.title}`
              : '2/2 • ⬆️ Permanent Squad & Position Unit +1 OVR Camp'}
          </span>

          <button
            type="button"
            onClick={() => {
              setTrainingDeckIdx((d) => (d === 0 ? 1 : 0));
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
            NEXT ACTION ▶
          </button>
        </div>

        {trainingDeckIdx === 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5 text-xs my-auto">
              <div className="bg-slate-900 border border-emerald-500/50 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1.5">
                <span className="text-[10px] font-black text-emerald-300 shrink-0">▲ BOOST</span>
                <span className="font-black text-white text-right whitespace-normal break-words leading-snug">
                  {currentDrill.boostLabel} (+1 {currentDrill.permanentStatKey.toUpperCase()})
                </span>
              </div>
              <div className="bg-slate-900 border border-rose-500/40 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1.5">
                <span className="text-[10px] font-black text-rose-300 shrink-0">▼ TRADE-OFF</span>
                <span className="font-black text-rose-200 text-right whitespace-normal break-words leading-snug">
                  {currentDrill.penaltyLabel}
                </span>
              </div>
              <div className="bg-slate-900 border border-amber-500/40 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-1.5">
                <span className="text-[10px] font-black text-amber-300 shrink-0">✨ TRAIT</span>
                <span className="font-black text-amber-200 text-right whitespace-normal break-words leading-snug">
                  {currentUnlockTrait
                    ? `${currentUnlockTrait.icon} ${currentUnlockTrait.shortLabel}`
                    : 'Squad Cohesion'}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold text-emerald-400 whitespace-normal break-words leading-snug flex-1 min-w-[200px]">
                {equippedDrill
                  ? `★ Active Drill: #${equippedDrill.number} ${equippedDrill.shortTitle}`
                  : lastFeedback}
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleExecuteDrillRep(targetZone)}
                  className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-600 text-emerald-300 hover:text-slate-950 border border-emerald-500/50 rounded-xl font-black text-xs">
                  ⚡ Practice Rep ({drillCombo}/3)
                </button>
                <button
                  type="button"
                  onClick={() => completeAndEquipProgram(currentDrill)}
                  className={`min-h-[36px] px-4 py-1 rounded-xl font-black text-xs shadow-lg ${isEquipped
                    ? 'bg-emerald-500 text-slate-950 border-2 border-white'
                    : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    }`}>
                  {isEquipped
                    ? `✓ ACTIVE FOR NEXT MATCH`
                    : `▶ RUN DRILL #${currentDrill.number}/${TRAINING_DRILLS_12_CATALOG.length}`}
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 my-auto">
            {onUpgradeWholeSquad && (
              <button
                type="button"
                onClick={onUpgradeWholeSquad}
                className="min-h-[42px] px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-white font-black text-xs rounded-xl shadow">
                ⬆️ Whole-Squad Camp +1 OVR (250 CR)
              </button>
            )}
            <div className="flex flex-wrap items-center gap-1.5">
              {onUpgradePositionLine &&
                (['GK', 'DEF', 'MID', 'FWD'] as PositionRole[]).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => onUpgradePositionLine(pos)}
                    className="min-h-[40px] px-3 py-1.5 bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/45 font-black text-xs rounded-xl">
                    ⬆️ {pos} Unit +1 OVR (120 CR)
                  </button>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 6A. FULL NEON / DISCO / FIREWORKS RHYTHM DANCE BATTLE & LIVE CONCERT STAGE (`MusicPartyStageCanvas`)
 * Features:
 *  1. Elevated Rear Concert Stage with Live Performing Stickman Artists (Lead Vocalist, DJ & Track Instrumentalist)
 *  2. Foreground Glowing Checkered LED Disco Floor with Home Club (`homeClub`) vs Upcoming Rival (`awayClub`) Dance Battle!
 *  3. Spinning Crystal Disco Ball, Sweeping Neon Lasers & Downbeat Sky Fireworks!
 *  4. Pure White Text (`#FFFFFF`) with Bold Black Outline (`#000000`, `lineWidth = 3.5`) Below Every Artist & Dancer!
 */
export function MusicPartyStageCanvas({
  track,
  isPlaying,
  elapsedSec,
  homeClub,
  awayClub,
  homeSquad,
  stadiumEnhancerEnabled,
  masteringPreset,
  celebrationPartition,
}: {
  track: FanMusicTrackSpec;
  isPlaying: boolean;
  elapsedSec: number;
  homeClub?: ClubData;
  awayClub?: ClubData;
  homeSquad?: SquadPlayer[];
  stadiumEnhancerEnabled?: boolean;
  masteringPreset?: StadiumMasteringPresetId;
  celebrationPartition?: Jukebox50v50CelebrationPartition;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 360);
  const [fallbackPartition] = useState<Jukebox50v50CelebrationPartition>(() =>
    generateJukebox50v50Partition(),
  );
  const activePartition = celebrationPartition || fallbackPartition;

  const resolvedHome = homeClub || ALL_WORLD_NATION_SUPER_CLUBS[0];
  const resolvedAway =
    awayClub && awayClub.id !== resolvedHome.id
      ? awayClub
      : ALL_WORLD_NATION_SUPER_CLUBS[1] || ALL_WORLD_NATION_SUPER_CLUBS[0];

  useEffect(() => {
    let rafId = 0;
    const awaySampleSquad = generateClubSquad(resolvedAway);

    const renderConcert = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            364,
            980,
          );
          const t = isPlaying ? nowMs * 0.001 : elapsedSec;
          const bpm = track.bpm || 128;
          const beats = t * (bpm / 60);
          const beatPhase = beats * Math.PI * 2;
          const beatIndex = Math.floor(beats);
          const kickPulse = isPlaying
            ? Math.pow(Math.max(0, Math.sin(beatPhase)), 3)
            : 0.2;
          const trackNum = track.number || 1;

          // 1. Deep Night Festival Sky Backdrop
          const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
          skyGrad.addColorStop(0, '#020617');
          skyGrad.addColorStop(0.55, '#090d1e');
          skyGrad.addColorStop(1, '#0f172a');
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, w, h);

          // 2. Colorful Fireworks Exploding in the Night Sky on Musical Downbeats!
          const fwPalette = ['#ec4899', '#22d3ee', '#10b981', '#fbbf24'];
          for (let fw = 0; fw < 4; fw++) {
            const fwX = w * (0.14 + fw * 0.24);
            const fwY = 38 + (fw % 2) * 16;
            const localProgress = (beats * 0.5 + fw * 0.37) % 1;
            const radius = 8 + localProgress * 44;
            const alpha = isPlaying ? Math.max(0, 1 - localProgress) : 0.45;
            const col = fwPalette[fw % fwPalette.length];
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.strokeStyle = col;
            ctx.fillStyle = col;
            ctx.lineWidth = 2.4;
            for (let r = 0; r < 12; r++) {
              const ang = (r / 12) * Math.PI * 2 + fw * 0.3;
              ctx.beginPath();
              ctx.moveTo(fwX + Math.cos(ang) * (radius * 0.35), fwY + Math.sin(ang) * (radius * 0.35));
              ctx.lineTo(fwX + Math.cos(ang) * radius, fwY + Math.sin(ang) * radius);
              ctx.stroke();
              ctx.beginPath();
              ctx.arc(
                fwX + Math.cos(ang) * radius,
                fwY + Math.sin(ang) * radius,
                2.2,
                0,
                Math.PI * 2,
              );
              ctx.fill();
            }
            ctx.restore();
          }

          // 3. Sweeping Magenta / Cyan / Emerald / Gold Neon Laser Beams
          const laserColors = ['#ec4899', '#06b6d4', '#10b981', '#fbbf24', '#a855f7', '#22d3ee'];
          for (let b = 0; b < 6; b++) {
            const bx = w * (0.1 + b * 0.16);
            const sway = Math.sin(t * 2.4 + b * 1.1) * 125;
            const beamCol = laserColors[b % laserColors.length];
            const beamGrad = ctx.createLinearGradient(bx, 0, bx + sway, h * 0.9);
            beamGrad.addColorStop(0, `${beamCol}77`);
            beamGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(bx - 5, 0);
            ctx.lineTo(bx + 5, 0);
            ctx.lineTo(bx + sway + 42, h * 0.92);
            ctx.lineTo(bx + sway - 42, h * 0.92);
            ctx.closePath();
            ctx.fill();
          }

          // 4. Spinning Crystal Disco Ball at Top Center + Diamond Light Flecks!
          const discoX = w / 2;
          const discoY = 26;
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(discoX, 0);
          ctx.lineTo(discoX, discoY - 16);
          ctx.stroke();

          ctx.save();
          ctx.translate(discoX, discoY);
          const discoGrad = ctx.createRadialGradient(-5, -5, 2, 0, 0, 17);
          discoGrad.addColorStop(0, '#ffffff');
          discoGrad.addColorStop(0.55, '#cbd5e1');
          discoGrad.addColorStop(1, '#475569');
          ctx.fillStyle = discoGrad;
          ctx.strokeStyle = '#020617';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 0, 16, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Rotating mirror facet grid on Disco Ball
          const spinOffset = (t * 22) % 8;
          ctx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
          ctx.lineWidth = 1;
          [-8, 0, 8].forEach((lat) => {
            ctx.beginPath();
            ctx.moveTo(-14, lat);
            ctx.lineTo(14, lat);
            ctx.stroke();
          });
          [-10 + spinOffset * 0.6, -2 + spinOffset * 0.6, 6 + spinOffset * 0.6].forEach(
            (lon) => {
              ctx.beginPath();
              ctx.moveTo(lon - 4, -14);
              ctx.lineTo(lon - 4, 14);
              ctx.stroke();
            },
          );
          ctx.restore();

          // Orbiting Diamond Light Flecks cast from the Disco Ball
          for (let df = 0; df < 22; df++) {
            const fx = ((df * 89 + t * 52 * (df % 2 === 0 ? 1 : -1)) % w + w) % w;
            const fy = 18 + ((df * 37 + Math.sin(t * 3 + df) * 18) % 130);
            ctx.fillStyle = df % 2 === 0 ? '#ffffff' : '#bae6fd';
            ctx.save();
            ctx.translate(fx, fy);
            ctx.rotate(Math.PI / 4);
            ctx.fillRect(-2.4, -2.4, 4.8, 4.8);
            ctx.restore();
          }

          // ==================================================================
          // 5. ELEVATED REAR CONCERT STAGE WITH PULSING EQ WALLS & PERFORMING ARTISTS
          // ==================================================================
          const stagePlatformY = 128;
          const stageW = Math.min(580, w - 380);
          const stageLeft = (w - stageW) / 2;

          // Pulsing Equalizer LED Wall behind Concert Stage
          ctx.fillStyle = 'rgba(9, 13, 26, 0.92)';
          ctx.strokeStyle = track.accentColor || '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(stageLeft + 24, 54, stageW - 48, 82, 8);
          ctx.fill();
          ctx.stroke();

          const eqBars = 26;
          const eqBarW = (stageW - 68) / eqBars;
          for (let eb = 0; eb < eqBars; eb++) {
            const barH =
              10 +
              Math.abs(Math.sin(beatPhase * 0.5 + eb * 0.45)) * 52 * (isPlaying ? 1 : 0.35);
            ctx.fillStyle =
              eb % 3 === 0 ? '#10b981' : eb % 3 === 1 ? '#ec4899' : '#22d3ee';
            ctx.fillRect(
              stageLeft + 34 + eb * eqBarW,
              stagePlatformY - 4 - barH,
              eqBarW - 3,
              barH,
            );
          }

          // Elevated Concert Stage Deck
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(stageLeft, stagePlatformY - 6, stageW, 18, 5);
          ctx.fill();
          ctx.stroke();

          // Left & Right Thumping Concert Speaker Towers
          [stageLeft - 42, stageLeft + stageW + 42].forEach((sx) => {
            const sPulse = 1 + (stadiumEnhancerEnabled ? kickPulse * 0.08 : 0);
            ctx.save();
            ctx.translate(sx, stagePlatformY - 34);
            ctx.scale(sPulse, sPulse);
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(-22, -38, 44, 72, 6);
            ctx.fill();
            ctx.stroke();
            [-16, 14].forEach((wy) => {
              ctx.fillStyle = '#1e293b';
              ctx.strokeStyle = '#ec4899';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.arc(0, wy, 10 + kickPulse * 2, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            });
            ctx.restore();
          });

          // Helper to draw Stage Performing Stickman Artists with Outlined White Labels!
          const drawStageArtist = (
            ax: number,
            ay: number,
            outfitHex: string,
            accentHex: string,
            role: 'VOCALIST' | 'DJ' | 'TRUMPET' | 'GUITAR' | 'DRUMS' | 'KEYTAR',
            artistLabel: string,
          ) => {
            const hop = Math.abs(Math.sin(beatPhase * 0.5 + ax * 0.01)) * 5;
            ctx.save();
            ctx.translate(ax, ay - hop);

            // Legs
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 4.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-3, 2);
            ctx.lineTo(-6, 16);
            ctx.moveTo(3, 2);
            ctx.lineTo(6, 16);
            ctx.stroke();
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 2.6;
            ctx.stroke();

            // Jacket Torso
            ctx.fillStyle = outfitHex;
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-7.5, -13, 15, 16, 3.5);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = accentHex;
            ctx.fillRect(-2.2, -12, 4.4, 14);

            // Arms & Concert Props
            ctx.strokeStyle = outfitHex;
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(-7, -9);
            ctx.lineTo(-14, -16 + Math.sin(beatPhase) * 4);
            ctx.moveTo(7, -9);
            ctx.lineTo(14, -15 - Math.cos(beatPhase) * 4);
            ctx.stroke();

            // Head
            ctx.fillStyle = '#fde68a';
            ctx.strokeStyle = '#000000';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(0, -20, 6.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            if (role === 'VOCALIST') {
              // Mic stand & Chrome Microphone
              ctx.strokeStyle = '#f8fafc';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(11, 16);
              ctx.lineTo(9, -18);
              ctx.stroke();
              ctx.fillStyle = '#fbbf24';
              ctx.beginPath();
              ctx.arc(9, -19, 3, 0, Math.PI * 2);
              ctx.fill();
            } else if (role === 'DJ') {
              // Glowing Turntable Console
              ctx.fillStyle = '#0f172a';
              ctx.strokeStyle = '#22d3ee';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(-24, -1, 48, 15, 4);
              ctx.fill();
              ctx.stroke();
              [-11, 11].forEach((dx) => {
                ctx.fillStyle = '#ec4899';
                ctx.beginPath();
                ctx.arc(dx, 6.5, 5, 0, Math.PI * 2);
                ctx.fill();
              });
            } else if (role === 'TRUMPET') {
              ctx.fillStyle = '#fbbf24';
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(6, -19);
              ctx.lineTo(22, -25);
              ctx.lineTo(22, -15);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            } else if (role === 'GUITAR' || role === 'KEYTAR') {
              ctx.save();
              ctx.rotate(-0.25);
              ctx.fillStyle = role === 'KEYTAR' ? '#ec4899' : '#f59e0b';
              ctx.strokeStyle = '#000000';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.roundRect(-12, -5, 24, 8, 2.5);
              ctx.fill();
              ctx.stroke();
              ctx.restore();
            } else if (role === 'DRUMS') {
              ctx.fillStyle = '#dc2626';
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.roundRect(-13, 0, 26, 14, 3);
              ctx.fill();
              ctx.stroke();
            }
            ctx.restore();

            // Collision-free 2-line wrapped label cleanly separated 24px below Performing Artist's boots!
            drawWrappedOutlinedLabel(
              ctx,
              artistLabel,
              ax,
              ay + 40,
              124,
              9.2,
              '#FFFFFF',
              2,
            );
          };

          const shortBandName =
            track.artist.length > 22
              ? track.artist.split('&')[0].trim()
              : track.artist;
          const thirdRole: 'TRUMPET' | 'GUITAR' | 'DRUMS' | 'KEYTAR' =
            trackNum === 3 || trackNum === 6
              ? 'GUITAR'
              : trackNum === 2 || trackNum === 7
                ? 'DRUMS'
                : trackNum === 8 || trackNum === 11
                  ? 'KEYTAR'
                  : 'TRUMPET';
          const thirdTag =
            thirdRole === 'GUITAR'
              ? '🎸 Lead Riff'
              : thirdRole === 'DRUMS'
                ? '🥁 Surdo King'
                : thirdRole === 'KEYTAR'
                  ? '🎹 Synth Lead'
                  : '🎺 Brass Lead';

          drawStageArtist(
            w / 2 - 145,
            stagePlatformY - 22,
            '#ec4899',
            '#fbbf24',
            'DJ',
            '🎧 DJ Pulse',
          );
          drawStageArtist(
            w / 2,
            stagePlatformY - 22,
            '#10b981',
            '#ffffff',
            'VOCALIST',
            `🎤 ${shortBandName}`,
          );
          drawStageArtist(
            w / 2 + 145,
            stagePlatformY - 22,
            '#f59e0b',
            '#0f172a',
            thirdRole,
            thirdTag,
          );

          // ==================================================================
          // 6. GLOWING CHECKERED LED DISCO DANCEFLOOR & TEAM RHYTHM DANCE BATTLE!
          // ==================================================================
          const discoFloorTop = 176;
          const discoFloorH = h - discoFloorTop;
          const cols = 14;
          const rows = 4;
          const tilePalette = [
            '#ec4899',
            '#06b6d4',
            '#10b981',
            '#f59e0b',
            '#a855f7',
            '#3b82f6',
          ];

          for (let r = 0; r < rows; r++) {
            const y0 = discoFloorTop + (r / rows) * discoFloorH;
            const y1 = discoFloorTop + ((r + 1) / rows) * discoFloorH;
            const perspectiveInsetTop = (1 - r / rows) * 95;
            const perspectiveInsetBot = (1 - (r + 1) / rows) * 95;
            const rowWTop = w - perspectiveInsetTop * 2;
            const rowWBot = w - perspectiveInsetBot * 2;

            for (let c = 0; c < cols; c++) {
              const x0Top = perspectiveInsetTop + (c / cols) * rowWTop;
              const x1Top = perspectiveInsetTop + ((c + 1) / cols) * rowWTop;
              const x0Bot = perspectiveInsetBot + (c / cols) * rowWBot;
              const x1Bot = perspectiveInsetBot + ((c + 1) / cols) * rowWBot;

              const colorIdx = (r * 3 + c + beatIndex) % tilePalette.length;
              const isLit = (r + c + beatIndex) % 2 === 0;
              ctx.fillStyle = isLit
                ? `${tilePalette[colorIdx]}58`
                : 'rgba(15, 23, 42, 0.88)';
              ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.moveTo(x0Top, y0);
              ctx.lineTo(x1Top, y0);
              ctx.lineTo(x1Bot, y1);
              ctx.lineTo(x0Bot, y1);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }
          }

          // Center Cypher Battle Spotlight Ring!
          ctx.save();
          ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.ellipse(w / 2, h - 80, 118 + kickPulse * 8, 18, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          // True 50 vs. 50 Disjoint Goal Celebrations Pool Assignment per Song (#1..#20)
          const safeTrackIdx = Math.max(
            0,
            Math.min(19, (trackNum || 1) - 1),
          );
          const songAssign =
            activePartition.songAssignments[safeTrackIdx] ||
            activePartition.songAssignments[0];
          const isChorusDrop = Math.floor(beats / 8) % 2 === 1;

          const homeLeadCelId = songAssign.homePrimaryId;
          const homeCrewCelId =
            isChorusDrop && songAssign.homeBonusDropId
              ? songAssign.homeBonusDropId
              : songAssign.homeSecondaryId;
          const awayLeadCelId = songAssign.awayPrimaryId;
          const awayCrewCelId =
            isChorusDrop && songAssign.awayBonusDropId
              ? songAssign.awayBonusDropId
              : songAssign.awaySecondaryId;

          const hLeadSpec = getCelebration100Spec(homeLeadCelId);
          const hCrewSpec = getCelebration100Spec(homeCrewCelId);
          const aLeadSpec = getCelebration100Spec(awayLeadCelId);
          const aCrewSpec = getCelebration100Spec(awayCrewCelId);

          drawWrappedOutlinedLabel(
            ctx,
            `⚡ ${resolvedHome.code} [50 POOL]: #${hLeadSpec.number} ${hLeadSpec.shortName.toUpperCase()} & #${hCrewSpec.number} ${hCrewSpec.shortName.toUpperCase()}  VS  ${resolvedAway.code} [50 POOL]: #${aLeadSpec.number} ${aLeadSpec.shortName.toUpperCase()} & #${aCrewSpec.number} ${aCrewSpec.shortName.toUpperCase()} ⚡`,
            w / 2,
            discoFloorTop + 4,
            w - 64,
            8.8,
            '#FFFFFF',
            2,
          );

          const homeKitPair = getFlagAuthenticKitColorsAndPattern(
            resolvedHome.countryCode,
          );
          const awayKitPair = getFlagAuthenticKitColorsAndPattern(
            resolvedAway.countryCode,
          );
          const awayKitVariant =
            resolvedAway.primaryColor === resolvedHome.primaryColor
              ? 'AWAY'
              : 'HOME';
          const homeKitColors = homeKitPair.home;
          const awayKitColors =
            awayKitVariant === 'AWAY' ? awayKitPair.away : awayKitPair.home;

          const skinTones = ['#fde68a', '#fcd34d', '#fdba74', '#d97706'];
          const danceTempoT = t * (bpm / 120);
          const dancerLaneMaxW = Math.max(76, (w * 0.44) / 4 - 12);

          // Render 4 Home Team Dancers (Strictly separated 11% lanes + generous vertical separation above labels!)
          const homePositions = [
            { x: w * 0.08, y: h - 100, slot: 7, isLead: false, celId: homeCrewCelId, roleIdx: 0 },
            { x: w * 0.19, y: h - 84, slot: 8, isLead: false, celId: homeCrewCelId, roleIdx: 1 },
            { x: w * 0.3, y: h - 100, slot: 10, isLead: false, celId: homeLeadCelId, roleIdx: 1 },
            { x: w * 0.41, y: h - 84, slot: 9, isLead: true, celId: homeLeadCelId, roleIdx: 0 },
          ];

          homePositions.forEach((dPos, idx) => {
            const sp =
              homeSquad?.[dPos.slot] ||
              homeSquad?.[idx] || {
                shirtNumber: [7, 8, 11, 10][idx],
                lastName: ['Vance', 'Silva', 'Costa', 'Moreno'][idx],
                shortName: ['Vance', 'Silva', 'Costa', 'Moreno'][idx],
              };
            const cleanName = (sp.lastName || sp.shortName || 'Star')
              .replace(/^★\s*/, '')
              .trim();
            const celSpec = getCelebration100Spec(dPos.celId);
            const numStr = sp.shirtNumber || 10;

            renderGoalCelebrationStickman(
              ctx,
              dPos.celId,
              dPos.roleIdx,
              danceTempoT + idx * 0.12,
              dPos.x,
              dPos.y,
              dPos.isLead ? 1.22 : 1.1,
              {
                countryCode: resolvedHome.countryCode,
                kitVariant: 'HOME',
                primaryColor: homeKitColors.primary,
                secondaryColor: homeKitColors.secondary,
                shortsColor: homeKitColors.shorts,
                shirtNumber: numStr,
                isStarScorer: dPos.isLead,
                jukeboxDanceMode: true,
              },
              skinTones[idx % skinTones.length],
              `#${numStr} ${cleanName} • ${resolvedHome.code}`,
              `#${celSpec.number} ${celSpec.shortName}`,
              dancerLaneMaxW,
            );
          });

          // Render 4 Opponent Team Dancers (Strictly separated 11% lanes + generous vertical separation above labels!)
          const awayPositions = [
            { x: w * 0.59, y: h - 84, slot: 9, isLead: true, celId: awayLeadCelId, roleIdx: 0 },
            { x: w * 0.7, y: h - 100, slot: 10, isLead: false, celId: awayLeadCelId, roleIdx: 1 },
            { x: w * 0.81, y: h - 84, slot: 8, isLead: false, celId: awayCrewCelId, roleIdx: 0 },
            { x: w * 0.92, y: h - 100, slot: 7, isLead: false, celId: awayCrewCelId, roleIdx: 1 },
          ];

          awayPositions.forEach((dPos, idx) => {
            const sp =
              awaySampleSquad[dPos.slot] ||
              awaySampleSquad[idx + 6] ||
              awaySampleSquad[0];
            const cleanName = (sp?.lastName || sp?.shortName || 'Rival')
              .replace(/^★\s*/, '')
              .trim();
            const celSpec = getCelebration100Spec(dPos.celId);
            const numStr = sp?.shirtNumber || 9;

            renderGoalCelebrationStickman(
              ctx,
              dPos.celId,
              dPos.roleIdx,
              danceTempoT + idx * 0.14 + 0.35,
              dPos.x,
              dPos.y,
              dPos.isLead ? 1.22 : 1.1,
              {
                countryCode: resolvedAway.countryCode,
                kitVariant: awayKitVariant,
                primaryColor: awayKitColors.primary,
                secondaryColor: awayKitColors.secondary,
                shortsColor: awayKitColors.shorts,
                shirtNumber: numStr,
                isStarScorer: dPos.isLead,
                jukeboxDanceMode: true,
              },
              skinTones[(idx + 2) % skinTones.length],
              `#${numStr} ${cleanName} • ${resolvedAway.code}`,
              `#${celSpec.number} ${celSpec.shortName}`,
              dancerLaneMaxW,
            );
          });
        }
      }
      rafId = requestAnimationFrame(renderConcert);
    };
    rafId = requestAnimationFrame(renderConcert);
    return () => cancelAnimationFrame(rafId);
  }, [
    activePartition,
    elapsedSec,
    homeSquad,
    isPlaying,
    masteringPreset,
    resolvedAway,
    resolvedHome,
    sizeRef,
    stadiumEnhancerEnabled,
    track,
  ]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

/**
 * 6B. STADIUM JUKEBOX — SINGLE-SONG SPOTLIGHT + LIVE CONCERT & TEAM RHYTHM DANCE BATTLE
 */
export function StadiumMusicLibraryModal({
  activeTrackId,
  isJukeboxPlaying,
  isMusicMuted,
  bgmVolume = 0.55,
  onChangeBgmVolume,
  autoPlaylistCycle,
  trackElapsedSec,
  playedTrackIds,
  homeClub,
  awayClub,
  homeSquad,
  stadiumEnhancerEnabled = true,
  masteringPreset = 'STADIUM_PUNCH',
  celebrationPartition,
  onReshuffleCelebrationPools,
  onSelectTrack,
  onToggleJukeboxPlay,
  onToggleAutoCycle,
  onToggleStadiumEnhancer,
  onSelectMasteringPreset,
  onSeekTrackSec,
  onToggleMuteMusic,
  onClose,
}: {
  activeTrackId: string;
  isJukeboxPlaying: boolean;
  isMusicMuted?: boolean;
  bgmVolume?: number;
  onChangeBgmVolume?: (vol: number) => void;
  autoPlaylistCycle?: boolean;
  trackElapsedSec?: number;
  playedTrackIds?: string[];
  homeClub?: ClubData;
  awayClub?: ClubData;
  homeSquad?: SquadPlayer[];
  stadiumEnhancerEnabled?: boolean;
  masteringPreset?: StadiumMasteringPresetId;
  celebrationPartition?: Jukebox50v50CelebrationPartition;
  onReshuffleCelebrationPools?: () => void;
  onSelectTrack: (track: FanMusicTrackSpec) => void;
  onToggleJukeboxPlay: () => void;
  onToggleAutoCycle?: () => void;
  onToggleStadiumEnhancer?: () => void;
  onSelectMasteringPreset?: (preset: StadiumMasteringPresetId) => void;
  onSeekTrackSec?: (sec: number) => void;
  onToggleMuteMusic?: () => void;
  onClose: () => void;
}) {
  const [jukeboxDeckIdx, setJukeboxDeckIdx] = useState<0 | 1>(0);
  const [internalPartition, setInternalPartition] =
    useState<Jukebox50v50CelebrationPartition>(() =>
      generateJukebox50v50Partition(),
    );
  const activePartition = celebrationPartition || internalPartition;
  const handleReshufflePools = () => {
    if (onReshuffleCelebrationPools) {
      onReshuffleCelebrationPools();
    } else {
      setInternalPartition(generateJukebox50v50Partition());
    }
    gameAudio.playPowerupChime();
  };

  const currentTrack =
    FAN_MUSIC_LIBRARY.find((t) => t.id === activeTrackId) ||
    FAN_MUSIC_LIBRARY[0];
  const liveBgmSnap = gameAudio.getBgmPlaybackState();
  const realAudioDur =
    liveBgmSnap.duration &&
      Number.isFinite(liveBgmSnap.duration) &&
      liveBgmSnap.duration > 1
      ? Math.max(1, Math.round(liveBgmSnap.duration))
      : 0;
  const durationSec =
    realAudioDur > 0 ? realAudioDur : currentTrack.durationSec || 32;
  const elapsed = Math.min(durationSec, Math.max(0, trackElapsedSec ?? 0));
  const effectivelyPlaying = isJukeboxPlaying && !isMusicMuted;

  const fmtTime = (sec: number) => {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, '0')}`;
  };

  const handlePrevTrack = () => {
    const idx = FAN_MUSIC_LIBRARY.findIndex((t) => t.id === currentTrack.id);
    const prev =
      FAN_MUSIC_LIBRARY[
      (idx - 1 + FAN_MUSIC_LIBRARY.length) % FAN_MUSIC_LIBRARY.length
      ];
    onSelectTrack(prev);
  };

  const handleNextTrack = () => {
    const idx = FAN_MUSIC_LIBRARY.findIndex((t) => t.id === currentTrack.id);
    const next = FAN_MUSIC_LIBRARY[(idx + 1) % FAN_MUSIC_LIBRARY.length];
    onSelectTrack(next);
  };

  const isOfficialTheme = currentTrack.id === 'bgm_united_under_the_lights';

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* ROW 1: Clean 3-Part Song Spotlight Bar (◀ PREV | 1 Active Song Jump | NEXT ▶ + Playback Controls) */}
      <div className="min-h-[42px] bg-slate-950 border border-emerald-500/50 rounded-xl px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-1 min-w-0 justify-between sm:justify-start">
          <button
            type="button"
            onClick={handlePrevTrack}
            className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-600 text-slate-100 hover:text-slate-950 border border-slate-700 rounded-lg font-black text-xs shrink-0 transition-colors">
            ◀ PREV
          </button>

          <select
            aria-label="Select Stadium Anthem Track"
            value={currentTrack.id}
            onChange={(e) => {
              const found = FAN_MUSIC_LIBRARY.find(
                (t) => t.id === e.target.value,
              );
              if (found) onSelectTrack(found);
            }}
            className="min-h-[36px] flex-1 min-w-[260px] sm:min-w-[440px] max-w-full pl-3.5 pr-8 py-1.5 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
            {FAN_MUSIC_LIBRARY.map((trk) => (
              <option key={trk.id} value={trk.id} className="bg-slate-950 text-white">
                Song #{trk.number} / {FAN_MUSIC_LIBRARY.length}{' '}
                {trk.number === 1 ? '★ Official Theme Song: ' : '• '}
                {trk.title} ({trk.bpm} BPM)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleNextTrack}
            className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs shadow shrink-0 transition-colors">
            NEXT ▶
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleJukeboxPlay}
            className={`min-h-[34px] px-3 py-1 rounded-lg font-black text-xs whitespace-nowrap shadow ${effectivelyPlaying
              ? 'bg-amber-500 hover:bg-amber-400 text-slate-950'
              : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
              }`}>
            {effectivelyPlaying ? '⏸ Pause' : '▶ Play'}
          </button>

          <button
            type="button"
            onClick={handleReshufflePools}
            title="Randomly re-partition all 100 Goal Celebrations (50 Home vs. 50 Opponent) and deal fresh unique moves across all 20 songs!"
            className="min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border bg-amber-400 hover:bg-amber-300 border-white text-slate-950 whitespace-nowrap shadow">
            🎲 Re-Shuffle 50/50 Dance Pools
          </button>

          <button
            type="button"
            onClick={() => onToggleAutoCycle?.()}
            title={
              autoPlaylistCycle
                ? 'Continuous 20-Song Radio Mix active — Click to loop the current full-duration song'
                : 'Looping current full-duration song smoothly — Click to switch to Continuous 20-Song Radio Mix'
            }
            className={`min-h-[34px] px-3 py-1 rounded-lg font-black text-xs border whitespace-nowrap shadow transition-colors ${autoPlaylistCycle
              ? 'bg-cyan-400 hover:bg-cyan-300 border-white text-slate-950'
              : 'bg-emerald-500 hover:bg-emerald-400 border-white text-slate-950'
              }`}>
            {autoPlaylistCycle
              ? '📻 Auto-Play All 20 Songs'
              : '🔁 Loop Song (Full Track)'}
          </button>

          {onChangeBgmVolume && (
            <div className="min-h-[34px] flex items-center gap-1.5 bg-slate-900 border border-emerald-500/45 rounded-lg px-2 py-0.5">
              <span className="text-[11px] font-black text-emerald-300 whitespace-nowrap">
                🎵 BGM {isMusicMuted ? 0 : Math.round(bgmVolume * 100)}%
              </span>
              <input
                type="range"
                min={0}
                max={100}
                value={isMusicMuted ? 0 : Math.round(bgmVolume * 100)}
                onPointerDown={(e) => {
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {
                    // Ignore pointer capture errors
                  }
                }}
                onChange={(e) =>
                  onChangeBgmVolume(Number(e.target.value) / 100)
                }
                aria-label="Jukebox Background Music Volume (0 to 100 percent)"
                className="w-20 sm:w-24 accent-emerald-400 cursor-pointer touch-none select-none"
              />
              <button
                type="button"
                onClick={() => {
                  onChangeBgmVolume(0.15);
                  gameAudio.playCrispClick();
                }}
                title="Lower BGM to 15% so you can listen to your own external background music while playing!"
                className="px-1.5 py-0.5 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded text-[10px] font-black whitespace-nowrap">
                🔉 15%
              </button>
            </div>
          )}

          {onToggleMuteMusic && (
            <button
              type="button"
              onClick={onToggleMuteMusic}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border whitespace-nowrap ${isMusicMuted
                ? 'bg-rose-600 border-rose-400 text-white'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                }`}>
              {isMusicMuted ? '🔇 Audio: OFF' : '🔊 Audio: ON'}
            </button>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[34px] px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white border border-rose-400 font-black text-xs rounded-lg whitespace-nowrap">
              ✕ Close
            </button>
          )}
        </div>
      </div>

      {/* ROW 2: Hero Centerpiece — Concert Artists + Home vs Opponent Disco Rhythm Dance Battle */}
      <MusicPartyStageCanvas
        track={currentTrack}
        isPlaying={effectivelyPlaying}
        elapsedSec={elapsed}
        homeClub={homeClub}
        awayClub={awayClub}
        homeSquad={homeSquad}
        stadiumEnhancerEnabled={stadiumEnhancerEnabled}
        masteringPreset={masteringPreset}
        celebrationPartition={activePartition}
      />

      {/* ROW 3: Bottom 1-Chunk Action Deck (`◀` / `▶` cycling 1/2 Now Playing & Scrub Bar vs 2/2 Mastering & 50v50 Dance Pools) */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setJukeboxDeckIdx((d) => (d === 0 ? 1 : 0));
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
            ◀ PREV DECK
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2 min-w-0">
            <span className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950 font-black text-xs whitespace-nowrap">
              SONG #{currentTrack.number}/{FAN_MUSIC_LIBRARY.length}
            </span>
            {isOfficialTheme && (
              <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[10px] whitespace-nowrap">
                ★ #1 OFFICIAL THEME
              </span>
            )}
            <span className="text-xs sm:text-sm font-black text-white text-center whitespace-normal break-words leading-snug">
              &ldquo;{currentTrack.title}&rdquo; — {currentTrack.artist} (
              {currentTrack.bpm} BPM)
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setJukeboxDeckIdx((d) => (d === 0 ? 1 : 0));
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
            NEXT DECK ▶
          </button>
        </div>

        {jukeboxDeckIdx === 0 ? (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-1.5 my-auto">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs italic text-amber-100 whitespace-normal break-words leading-snug flex-1 min-w-[200px]">
                🎤 &ldquo;{currentTrack.chorusVerse}&rdquo;
              </div>
              <button
                type="button"
                onClick={() => onToggleAutoCycle?.()}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-black border shrink-0 transition-colors ${autoPlaylistCycle
                  ? 'bg-cyan-400 text-slate-950 border-white'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50 hover:bg-emerald-500 hover:text-slate-950'
                  }`}>
                {autoPlaylistCycle
                  ? '📻 Continuous 20-Song Radio Mix'
                  : '🔁 Loop Current Song (Full Track)'}
              </button>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold text-emerald-400 w-9 text-right shrink-0">
                {fmtTime(elapsed)}
              </span>
              <input
                type="range"
                min={0}
                max={durationSec}
                value={Math.floor(elapsed)}
                onPointerDown={(e) => {
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {
                    // Ignore pointer capture errors
                  }
                }}
                onChange={(e) => onSeekTrackSec?.(Number(e.target.value))}
                aria-label="BGM Track Progress Scrub Bar"
                className="flex-1 accent-emerald-400 h-2 bg-slate-950 rounded-lg cursor-pointer touch-none select-none"
              />
              <span className="text-[11px] font-mono font-bold text-slate-400 w-9 shrink-0">
                {fmtTime(durationSec)}
              </span>
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto">
            <button
              type="button"
              onClick={() => {
                onToggleStadiumEnhancer?.();
                gameAudio.playCrispClick();
              }}
              className={`min-h-[36px] px-3 py-1 rounded-xl text-xs font-black border ${stadiumEnhancerEnabled
                ? 'bg-amber-400 border-white text-slate-950 shadow'
                : 'bg-slate-950 border-slate-700 text-slate-400'
                }`}>
              🔥 Bass &amp; Clap Enhancer: {stadiumEnhancerEnabled ? 'ON' : 'OFF'}
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              {STADIUM_MASTERING_PRESETS.map((preset) => {
                const isActive = preset.id === masteringPreset;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    title={preset.description}
                    onClick={() => {
                      onSelectMasteringPreset?.(preset.id);
                      gameAudio.playConfirmSelect();
                    }}
                    className={`min-h-[36px] px-3 py-1 rounded-xl text-xs border ${isActive
                      ? 'bg-emerald-500 border-white text-slate-950 font-black shadow'
                      : 'bg-slate-950 border-slate-700 text-slate-200 font-bold'
                      }`}>
                    {preset.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 7. 100 MANAGER ACHIEVEMENTS CATALOG (#1 TO #100) — SINGLE-ACHIEVEMENT & SINGLE-FLEX SPOTLIGHT CAROUSEL
 */
export function TrophyAndSocialFlexPanel({
  userClub,
  unlockedFlexIds,
  unlockedAchievementIds,
  achievementProgress,
  trophiesWon,
  dynastyScore,
  clubCredits,
  onShareFlexCard,
  sharedBannerMsg,
}: {
  userClub: ClubData;
  unlockedFlexIds: string[];
  unlockedAchievementIds: string[];
  achievementProgress: Record<string, number>;
  trophiesWon: string[];
  dynastyScore: number;
  clubCredits: number;
  onShareFlexCard: (itemTitle: string, hashtag: string) => void;
  sharedBannerMsg: string;
}) {
  const [catFilter, setCatFilter] = useState<'ALL' | AchievementCategoryId>(
    'ALL',
  );
  const [statusFilter, setStatusFilter] = useState<
    'ALL' | 'UNLOCKED' | 'LOCKED'
  >('ALL');
  const [spotlightAchIdx, setSpotlightAchIdx] = useState<number>(0);
  const [spotlightFlexIdx, setSpotlightFlexIdx] = useState<number>(0);

  const totalCount = MANAGER_ACHIEVEMENTS_CATALOG.length;
  const unlockedCount = unlockedAchievementIds.length;
  const completionPct = Math.min(
    100,
    Math.round((unlockedCount / Math.max(1, totalCount)) * 100),
  );

  const filteredAchievements = MANAGER_ACHIEVEMENTS_CATALOG.filter((ach) => {
    if (catFilter !== 'ALL' && ach.category !== catFilter) return false;
    const isUnlocked = unlockedAchievementIds.includes(ach.id);
    if (statusFilter === 'UNLOCKED' && !isUnlocked) return false;
    if (statusFilter === 'LOCKED' && isUnlocked) return false;
    return true;
  });

  const activeList =
    filteredAchievements.length > 0
      ? filteredAchievements
      : MANAGER_ACHIEVEMENTS_CATALOG;
  const safeAchIdx = spotlightAchIdx % activeList.length;
  const activeAch = activeList[safeAchIdx] || MANAGER_ACHIEVEMENTS_CATALOG[0];
  const isAchUnlocked = unlockedAchievementIds.includes(activeAch.id);
  const achCurVal = Math.min(
    activeAch.targetValue,
    achievementProgress[activeAch.id] ??
    (isAchUnlocked ? activeAch.targetValue : 0),
  );
  const achPct = Math.min(
    100,
    Math.round((achCurVal / Math.max(1, activeAch.targetValue)) * 100),
  );

  const activeFlex =
    DYNASTY_FLEX_CATALOG[spotlightFlexIdx % DYNASTY_FLEX_CATALOG.length] ||
    DYNASTY_FLEX_CATALOG[0];
  const isFlexUnlocked = unlockedFlexIds.includes(activeFlex.id);

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-xl p-3 flex flex-col gap-3">
      {/* Row 1: Compact Category & Status Selectors + Career Benchmark Milestone + Quick Jump Dropdown */}
      <div className="bg-slate-950 border border-emerald-500/50 rounded-xl p-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-black text-amber-400 uppercase">
            🏅 {totalCount} ACHIEVEMENTS ({unlockedCount}/{totalCount} UNLOCKED •{' '}
            {completionPct}%)
          </span>
          {(() => {
            const nextTier =
              [...COMPETITIVE_BENCHMARK_MANAGERS]
                .reverse()
                .find((b) => dynastyScore < b.targetPts) ||
              COMPETITIVE_BENCHMARK_MANAGERS[0];
            const achievedCount = COMPETITIVE_BENCHMARK_MANAGERS.filter(
              (b) => dynastyScore >= b.targetPts,
            ).length;
            return (
              <span className="text-[11px] font-black bg-slate-900 border border-amber-500/45 text-emerald-300 px-2.5 py-0.5 rounded-lg">
                🏆 Career Mastery: {dynastyScore.toLocaleString()} PTS ({achievedCount}/15 Benchmarks Passed • Next: {nextTier.badgeIcon} {nextTier.coachAlias} @ {nextTier.targetPts.toLocaleString()} PTS)
              </span>
            );
          })()}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <select
            aria-label="Filter Achievement Status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'ALL' | 'UNLOCKED' | 'LOCKED');
              setSpotlightAchIdx(0);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] w-auto min-w-[145px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-emerald-300 border border-emerald-500/40 rounded-lg text-xs font-black cursor-pointer">
            <option value="ALL" className="bg-slate-950 text-white">
              All ({totalCount})
            </option>
            <option value="UNLOCKED" className="bg-slate-950 text-white">
              ★ Unlocked ({unlockedCount})
            </option>
            <option value="LOCKED" className="bg-slate-950 text-white">
              🔒 Locked ({totalCount - unlockedCount})
            </option>
          </select>

          <select
            aria-label="Filter Achievement Category"
            value={catFilter}
            onChange={(e) => {
              setCatFilter(e.target.value as 'ALL' | AchievementCategoryId);
              setSpotlightAchIdx(0);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] w-auto min-w-[180px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-amber-300 border border-amber-500/40 rounded-lg text-xs font-black cursor-pointer">
            <option value="ALL" className="bg-slate-950 text-white">
              🏅 All 5 Categories
            </option>
            {(
              Object.keys(
                ACHIEVEMENT_CATEGORY_LABELS,
              ) as AchievementCategoryId[]
            ).map((catKey) => {
              const info = ACHIEVEMENT_CATEGORY_LABELS[catKey];
              return (
                <option
                  key={catKey}
                  value={catKey}
                  className="bg-slate-950 text-white">
                  {info.icon} {info.shortLabel}
                </option>
              );
            })}
          </select>

          <select
            aria-label={`Quick Jump Achievement #1 to #${totalCount}`}
            value={activeAch.id}
            onChange={(e) => {
              const idx = activeList.findIndex((a) => a.id === e.target.value);
              if (idx >= 0) setSpotlightAchIdx(idx);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] w-auto min-w-[260px] sm:min-w-[380px] max-w-[600px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-white border border-slate-700 rounded-lg text-xs font-black cursor-pointer">
            {activeList.map((a) => (
              <option key={a.id} value={a.id} className="bg-slate-950 text-white">
                #{a.number}/100: {a.icon} {a.title} (+{a.rewardCredits} CR)
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Row 2: Single-Achievement Spotlight Carousel + Live 60 FPS Stickman Milestone Celebration Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 bg-slate-950 border-2 border-emerald-500/60 rounded-2xl p-3.5 shadow-xl items-center">
        {/* Left 6 Cols: Single Spotlighted Achievement Dossier */}
        <div className="lg:col-span-6 flex flex-col justify-start gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setSpotlightAchIdx(
                  (i) => (i - 1 + activeList.length) % activeList.length,
                );
                gameAudio.playCrispClick();
              }}
              className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl font-black text-xs whitespace-nowrap">
              ◀ PREV ACHIEVEMENT
            </button>

            <span className="text-xs font-black text-amber-400">
              ACHIEVEMENT #{activeAch.number} OF 100
            </span>

            <button
              type="button"
              onClick={() => {
                setSpotlightAchIdx((i) => (i + 1) % activeList.length);
                gameAudio.playCrispClick();
              }}
              className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow">
              NEXT ACHIEVEMENT ▶
            </button>
          </div>

          <div className="bg-slate-900 border-2 border-amber-500/50 rounded-2xl p-3.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="text-3xl">{activeAch.icon}</span>
                <div>
                  <div className="text-sm sm:text-base font-black text-white">
                    #{activeAch.number} {activeAch.title}
                  </div>
                  <div className="text-xs font-bold text-amber-300">
                    Reward: +{activeAch.rewardCredits} CR • +
                    {activeAch.rewardScore} Dynasty PTS
                  </div>
                </div>
              </div>
              <span
                className={`text-xs font-black px-2.5 py-1 rounded-lg whitespace-nowrap ${isAchUnlocked
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300'
                  }`}>
                {isAchUnlocked
                  ? '★ UNLOCKED'
                  : `Progress: ${achCurVal}/${activeAch.targetValue}`}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {activeAch.subtitle}
            </p>

            <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
              <div
                className={`h-full ${isAchUnlocked ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                style={{ width: `${Math.max(4, achPct)}%` }}
              />
            </div>
          </div>

          {/* Single-Flex Collectible Spotlight Carousel (1 of 6) */}
          <div className="bg-slate-900 border border-emerald-500/40 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSpotlightFlexIdx(
                    (i) =>
                      (i - 1 + DYNASTY_FLEX_CATALOG.length) %
                      DYNASTY_FLEX_CATALOG.length,
                  );
                  gameAudio.playCrispClick();
                }}
                className="min-h-[32px] px-2 py-0.5 bg-slate-950 hover:bg-emerald-600 text-white rounded-lg text-xs font-black">
                ◀
              </button>
              <div>
                <div className="text-xs font-black text-white">
                  💎 Flex {spotlightFlexIdx + 1}/{DYNASTY_FLEX_CATALOG.length}:{' '}
                  {activeFlex.title}{' '}
                  <span className="text-amber-400">
                    ({isFlexUnlocked ? '★ UNLOCKED' : '🔒 LOCKED'})
                  </span>
                </div>
                <div className="text-[11px] text-slate-300">
                  {activeFlex.unlockConditionText} • +{activeFlex.rewardCredits}{' '}
                  CR
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSpotlightFlexIdx(
                    (i) => (i + 1) % DYNASTY_FLEX_CATALOG.length,
                  );
                  gameAudio.playCrispClick();
                }}
                className="min-h-[32px] px-2 py-0.5 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black">
                ▶
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                onShareFlexCard(activeFlex.title, activeFlex.hashtag)
              }
              className="min-h-[34px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-lg whitespace-nowrap">
              📣 Post Flex to FootyX
            </button>
          </div>
        </div>

        {/* Right 6 Cols: Live 60 FPS Stickman Milestone & Trophy Celebration Canvas */}
        <div className="lg:col-span-6">
          <StickmanGoalCelebrationStage
            celebrationId={celebrationNumberToId(
              ((activeAch.number - 1) % 100) + 1,
            )}
            club={userClub}
            scorerName={`#${activeAch.number} ${activeAch.title}`}
            compact
          />
        </div>
      </div>

      {sharedBannerMsg && (
        <div className="bg-emerald-950 border border-emerald-400/50 text-emerald-200 px-3 py-2 rounded-lg text-xs font-bold">
          🚀 {sharedBannerMsg}
        </div>
      )}
    </div>
  );
}

/**
 * 9. INTERACTIVE HALFTIME STICKMAN DRESSING ROOM TEAM TALK OVERLAY (45' MINUTE)
 * Features a live 60 FPS animated Stickman Coach & Squad Locker Room Canvas Scene
 * and 4 Team Talk Choices (with auto-resolve countdown if Auto-Manage is ON).
 */
export function HalftimeDressingRoomModal({
  homeClub,
  awayClub,
  homeScore,
  awayScore,
  homePossession,
  homeShots,
  awayShots,
  squad,
  autoManageEnabled,
  onSelectTeamTalk,
}: {
  homeClub: ClubData;
  awayClub: ClubData;
  homeScore: number;
  awayScore: number;
  homePossession: number;
  homeShots: number;
  awayShots: number;
  squad: SquadPlayer[];
  autoManageEnabled: boolean;
  onSelectTeamTalk: (talkId: HalftimeTeamTalkId) => void;
}) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoverTalkId, setHoverTalkId] =
    useState<HalftimeTeamTalkId>('PASSION_PRIDE');
  const [countdown, setCountdown] = useState<number>(
    autoManageEnabled ? 4 : 15,
  );

  // Auto-resolve timer so flow never stalls if Auto-Manage is ON or countdown expires
  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          const autoChoice: HalftimeTeamTalkId =
            homeScore < awayScore
              ? 'HAIRDRYER_TREATMENT'
              : homeScore > awayScore
                ? 'LOCK_DOWN_RESULT'
                : homePossession < 50
                  ? 'TACTICAL_CHALKBOARD'
                  : 'PASSION_PRIDE';
          onSelectTeamTalk(autoChoice);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [autoManageEnabled, awayScore, homePossession, homeScore, onSelectTeamTalk]);

  const activeTalkSpec =
    HALFTIME_TEAM_TALKS_CATALOG.find((t) => t.id === hoverTalkId) ||
    HALFTIME_TEAM_TALKS_CATALOG[0];

  // Live 60 FPS Dressing Room Stickman Coach + 4 Seated Squad Players + Tactical Chalkboard Scene
  useEffect(() => {
    let rafId = 0;
    const renderRoom = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = 640;
          const h = 182;
          prepareCanvas(ctx, w, h);
          const t = nowMs * 0.001;

          // Locker room dark slate backdrop
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, h - 38, w, 38);
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, h - 38);
          ctx.lineTo(w, h - 38);
          ctx.stroke();

          // Left: Glowing Tactical Chalkboard
          ctx.fillStyle = '#064e3b';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.roundRect(22, 18, 150, 92, 8);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = 'rgba(255,255,255,0.65)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([4, 3]);
          ctx.beginPath();
          ctx.moveTo(40, 82);
          ctx.lineTo(95, 42);
          ctx.lineTo(148, 60);
          ctx.stroke();
          ctx.setLineDash([]);

          ctx.fillStyle = '#f59e0b';
          ctx.font = '900 10px "Chakra Petch", sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('2ND HALF GAMEPLAN', 97, 32);
          ctx.fillStyle = '#f8fafc';
          ctx.font = 'bold 12px "Chakra Petch", sans-serif';
          ctx.fillText(
            `${homeClub.code} ${homeScore} - ${awayScore} ${awayClub.code}`,
            97,
            98,
          );

          // Center-Left: Animated Stickman Head Coach addressing the squad
          ctx.save();
          ctx.translate(228, h - 64);
          ctx.scale(2.05, 2.05);
          drawStickmanCoachCanvas(
            ctx,
            0,
            0,
            homeClub,
            activeTalkSpec.coachPose,
            t,
            1,
            activeTalkSpec.coachBubble,
            { hideNameplate: true },
          );
          ctx.restore();

          // Right: 4 Seated Stickman Players in Lockers nodding/pumping fists
          for (let i = 0; i < 4; i++) {
            const lx = 335 + i * 72;
            const ly = 20;
            // Locker stall
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#334155';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(lx, ly, 58, 102, 6);
            ctx.fill();
            ctx.stroke();

            // Hung kit banner top
            ctx.fillStyle = homeClub.primaryColor;
            ctx.fillRect(lx + 6, ly + 6, 46, 8);

            // Stickman player seated on locker bench
            const px = lx + 29;
            const py = ly + 72;
            const nod = Math.sin(t * 7 + i * 1.2) * 2.5;
            const armPump =
              activeTalkSpec.id === 'PASSION_PRIDE' ||
                activeTalkSpec.id === 'HAIRDRYER_TREATMENT'
                ? -Math.abs(Math.sin(t * 10 + i)) * 10
                : 0;

            // Player torso
            ctx.fillStyle = homeClub.primaryColor;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(px - 9, py - 14, 18, 20, 4);
            ctx.fill();
            ctx.stroke();

            // Arms
            ctx.strokeStyle = homeClub.secondaryColor;
            ctx.lineWidth = 3.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(px - 9, py - 10);
            ctx.lineTo(px - 17, py - 4 + armPump);
            ctx.moveTo(px + 9, py - 10);
            ctx.lineTo(px + 17, py - 4 + armPump);
            ctx.stroke();

            // Head
            ctx.fillStyle = i % 2 === 0 ? '#fde68a' : '#fdba74';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(px, py - 23 + nod * 0.4, 7.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Shirt number & name (cleanly separated 24px+ below locker stall & seated player!)
            const sp = squad[i + 7] || squad[i] || squad[0];
            drawWrappedOutlinedLabel(
              ctx,
              `#${sp?.shirtNumber || i + 7} ${sp?.shortName || 'Star'}`,
              px,
              ly + 124,
              66,
              8.8,
              '#F8FAFC',
              2,
            );
          }
        }
      }
      rafId = requestAnimationFrame(renderRoom);
    };
    rafId = requestAnimationFrame(renderRoom);
    return () => cancelAnimationFrame(rafId);
  }, [activeTalkSpec, awayClub.code, awayScore, homeClub, homeScore, squad]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Halftime Dressing Room Team Talk"
      data-playground-modal="true"
      className="absolute inset-0 z-40 bg-slate-950 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center px-8 py-2 sm:p-2.5">
        <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:h-[92dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col justify-start gap-2.5 md:overflow-hidden">
          {/* Top Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-1.5 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-lg uppercase whitespace-nowrap">
                🍊 {t.halftimeBadge}
              </span>
              <h2 className="text-xs sm:text-base font-black text-slate-50 truncate">
                {homeClub.coach.name} • {t.halftimeTalkTitle}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-xs font-bold bg-slate-950 border border-slate-800 text-slate-50 px-2.5 py-0.5 rounded-lg whitespace-nowrap flex items-center gap-1.5">
                <CountryFlag country={homeClub.countryCode} size={14} />
                <span>{homeClub.code}</span>
                <strong className="text-emerald-400">
                  {homeScore} - {awayScore}
                </strong>
                <span>{awayClub.code}</span>
                <CountryFlag country={awayClub.countryCode} size={14} />
                <span className="hidden sm:inline">
                  • Poss {homePossession}% • Shots {homeShots}-{awayShots}
                </span>
              </span>
              <span className="text-xs font-black bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 px-2.5 py-0.5 rounded-lg whitespace-nowrap">
                ⏱️ {countdown}s
              </span>
            </div>
          </div>

          {/* Live Stickman Dressing Room Canvas Scene */}
          <div className="w-full flex-1 min-h-[140px] bg-slate-950 border border-emerald-500/45 rounded-xl overflow-hidden shadow-inner">
            <canvas
              ref={canvasRef}
              width={640}
              height={182}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Side-by-Side 16:9 Widescreen Row of Team Talk Choices (Zero Vertical Scrolling!) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0">
            {HALFTIME_TEAM_TALKS_CATALOG.map((talk) => {
              const isFocused = hoverTalkId === talk.id;
              return (
                <button
                  key={talk.id}
                  type="button"
                  onPointerEnter={() => setHoverTalkId(talk.id)}
                  onClick={() => {
                    gameAudio.playPowerupChime();
                    onSelectTeamTalk(talk.id);
                  }}
                  style={{ touchAction: 'manipulation' }}
                  className={`min-h-[68px] p-2.5 rounded-xl border-2 text-left flex flex-col justify-start gap-1 transition-all ${isFocused
                    ? 'bg-slate-950 border-emerald-400 ring-1 ring-emerald-400 shadow-lg'
                    : 'bg-slate-950 border-slate-800 hover:border-amber-500/60'
                    }`}>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-black text-slate-50 whitespace-normal break-words leading-snug">
                      {talk.icon} {talk.title}
                    </span>
                  </div>
                  <div className="text-[10px] font-bold text-emerald-400 whitespace-normal break-words leading-snug">
                    {talk.effectSummary}
                  </div>
                  <span className="self-end bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-md whitespace-nowrap">
                    {t.deliverBtn} ▶
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 10. "FREEZE-FRAME HERO MOMENT" (1-ON-1 BREAKAWAY SLOW-MO TACTICAL DECISION OVERLAY)
 * Presents 3 big touch-friendly action buttons with a 3.5-second auto-resolve timer.
 */
export function HeroMomentFreezeOverlay({
  carrierPlayer,
  supportTeammateName,
  homeClub,
  remainingSeconds,
  onSelectHeroAction,
}: {
  carrierPlayer: SquadPlayer;
  supportTeammateName: string;
  homeClub: ClubData;
  remainingSeconds: number;
  onSelectHeroAction: (choiceId: HeroMomentChoiceId) => void;
}) {
  const { t } = useI18n();
  const traitSpec = getPlayStyleTraitSpec(carrierPlayer.playStyleTrait);
  const pct = Math.max(0, Math.min(100, (remainingSeconds / 3.5) * 100));

  return (
    <div className="absolute inset-x-0 bottom-3 z-30 flex flex-col items-center px-8 sm:px-3 pointer-events-none">
      <div className="w-full max-w-3xl bg-slate-950 border-2 border-amber-500 rounded-2xl p-3 shadow-2xl flex flex-col gap-2 pointer-events-auto">
        {/* Top Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-md uppercase animate-pulse whitespace-nowrap">
              ⚡ {t.heroMomentBadge}
            </span>
            <span className="text-xs sm:text-sm font-black text-slate-50 truncate flex items-center gap-1.5">
              <CountryFlag country={homeClub.countryCode} size={16} />
              <span>
                #{carrierPlayer.shirtNumber} {carrierPlayer.fullName} (
                {carrierPlayer.rating} OVR)
              </span>
            </span>
            {traitSpec && (
              <span className="text-[10px] font-black bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 px-2 py-0.5 rounded whitespace-nowrap">
                {traitSpec.icon} {traitSpec.shortLabel} Synergy!
              </span>
            )}
          </div>
          <span className="text-xs font-black text-amber-400 whitespace-nowrap">
            ⏱️ {remainingSeconds.toFixed(1)}s (Auto-AI Ready)
          </span>
        </div>

        {/* Countdown Progress Bar */}
        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
          <div
            className="h-full bg-amber-500 transition-all duration-75"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* 3 Big Touch-Friendly Action Buttons (48px+ height) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {HERO_MOMENT_CHOICES_CATALOG.map((choice) => (
            <button
              key={choice.id}
              type="button"
              onClick={() => onSelectHeroAction(choice.id)}
              style={{ touchAction: 'manipulation' }}
              className="min-h-[56px] p-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 border-2 border-emerald-500/60 hover:border-slate-50 text-left flex flex-col justify-start gap-1 transition-all group shadow-lg">
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-black text-slate-50 group-hover:text-slate-950 whitespace-normal break-words leading-snug">
                  {choice.icon} {choice.title}
                </span>
              </div>
              <div className="text-[10px] text-slate-400 group-hover:text-slate-950 font-semibold whitespace-normal break-words leading-snug">
                {choice.id === 'SWEAT_SQUARE_PASS'
                  ? `Square to ${supportTeammateName} for back-post tap-in`
                  : choice.subtitle}
              </div>
              <div className="text-[10px] font-black text-amber-400 group-hover:text-slate-950 whitespace-normal break-words leading-snug">
                {choice.boostTag}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 11. 5-SECOND INSTANT GOAL REPLAY SCRUBBER MODAL (0.5X SLOW-MO)
 * Replays the circular buffer of [ball, 22 player positions] with a blazing ball trail
 * and shot speed readout (e.g., 114 km/h)!
 */
export interface ReplayFrameSnapshot {
  ballX: number;
  ballY: number;
  ballZ: number;
  ballVx: number;
  ballVy: number;
  ballSpin: number;
  isShot: boolean;
  players: Array<{
    x: number;
    y: number;
    team: 'HOME' | 'AWAY';
    shirtNumber: number;
    shortName: string;
    isGK: boolean;
  }>;
}

export function GoalReplayModal({
  frames,
  scorerName,
  scoringClub,
  homeClub,
  awayClub,
  homeKit,
  awayKit,
  ballSpec,
  shotSpeedKmh,
  minute,
  onClose,
}: {
  frames: ReplayFrameSnapshot[];
  scorerName: string;
  scoringClub: ClubData;
  homeClub: ClubData;
  awayClub: ClubData;
  homeKit: { primary: string; secondary: string; style: KitStyle };
  awayKit: { primary: string; secondary: string; style: KitStyle };
  ballSpec: MatchBallSpec;
  shotSpeedKmh: number;
  minute: number;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [frameIndex, setFrameIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMoFactor, setSlowMoFactor] = useState<0.5 | 1>(0.5);

  const totalFrames = Math.max(1, frames.length);

  // Advance frames at 0.5x slow-mo or 1x real-time
  useEffect(() => {
    if (!isPlaying || frames.length === 0) return;
    const stepMs = slowMoFactor === 0.5 ? 33 : 16;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1 >= frames.length ? 0 : prev + 1));
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [frames.length, isPlaying, slowMoFactor]);

  // Draw current replay frame on the 2D pitch canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 800;
    const h = 420;
    prepareCanvas(ctx, w, h);

    const scaleX = w / 1600;
    const scaleY = h / 900;

    ctx.save();
    ctx.scale(scaleX, scaleY);

    // Pitch turf backdrop
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, 1600, 900);
    const stripeCount = 18;
    const stripeW = PITCH_BOUNDS.width / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
      ctx.fillRect(
        PITCH_BOUNDS.left + i * stripeW,
        PITCH_BOUNDS.top,
        stripeW + 1,
        PITCH_BOUNDS.height,
      );
    }

    // White pitch lines
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 3;
    ctx.strokeRect(
      PITCH_BOUNDS.left,
      PITCH_BOUNDS.top,
      PITCH_BOUNDS.width,
      PITCH_BOUNDS.height,
    );
    ctx.beginPath();
    ctx.moveTo(PITCH_BOUNDS.centerX, PITCH_BOUNDS.top);
    ctx.lineTo(PITCH_BOUNDS.centerX, PITCH_BOUNDS.bottom);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(PITCH_BOUNDS.centerX, PITCH_BOUNDS.centerY, 82, 0, Math.PI * 2);
    ctx.stroke();

    const boxTop = PITCH_BOUNDS.centerY - PITCH_BOUNDS.boxHeight / 2;
    ctx.strokeRect(
      PITCH_BOUNDS.left,
      boxTop,
      PITCH_BOUNDS.boxWidth,
      PITCH_BOUNDS.boxHeight,
    );
    ctx.strokeRect(
      PITCH_BOUNDS.right - PITCH_BOUNDS.boxWidth,
      boxTop,
      PITCH_BOUNDS.boxWidth,
      PITCH_BOUNDS.boxHeight,
    );

    const snap = frames[Math.min(frames.length - 1, Math.max(0, frameIndex))];
    if (snap) {
      // Blazing Multi-Frame Ball Trail
      const trailStart = Math.max(0, frameIndex - 22);
      ctx.save();
      for (let ti = trailStart; ti < frameIndex; ti++) {
        const fA = frames[ti];
        const fB = frames[ti + 1];
        if (!fA || !fB) continue;
        const alpha = (ti - trailStart + 1) / (frameIndex - trailStart + 1);
        ctx.strokeStyle = fB.isShot
          ? `rgba(245, 158, 11, ${alpha * 0.9})`
          : `rgba(16, 185, 129, ${alpha * 0.75})`;
        ctx.lineWidth = fB.isShot ? 9 : 5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fA.ballX, fA.ballY);
        ctx.lineTo(fB.ballX, fB.ballY);
        ctx.stroke();
      }
      ctx.restore();

      // Players (Full Cel-Shaded Stickmen with Black-Outlined White Numbers, Names & Positions!)
      for (const p of snap.players) {
        drawMatchStickmanPlayer(ctx, {
          x: p.x,
          y: p.y,
          vx: p.team === 'HOME' ? 35 : -35,
          animTime: frameIndex * 0.04,
          countryCode:
            p.team === 'HOME' ? homeClub.countryCode : awayClub.countryCode,
          kitVariant: p.team === 'HOME' ? 'HOME' : 'AWAY',
          shirtNumber: p.shirtNumber,
          displayName: p.shortName,
          positionLabel: p.isGK ? 'GK' : 'XI',
          isGK: p.isGK,
          scale: 0.95,
        });
      }

      // Ball
      drawMatchBallCanvas(
        ctx,
        snap.ballX,
        snap.ballY - Math.min(24, snap.ballZ * 0.25),
        12,
        snap.ballSpin,
        ballSpec,
        snap.ballVx,
        snap.ballVy,
      );
    }

    ctx.restore();
  }, [awayKit, ballSpec, frameIndex, frames, homeKit]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="5-Second Instant Goal Replay"
      data-playground-modal="true"
      className="fixed inset-0 z-[1080] bg-slate-950 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center px-8 py-2 sm:p-3">
        <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:h-[95dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col justify-start gap-2.5 md:overflow-hidden">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded uppercase whitespace-nowrap">
                ⏪ {t.goalReplayBadge} ({slowMoFactor}x)
              </span>
              <span className="text-xs sm:text-sm font-black text-slate-50 truncate flex items-center gap-1.5">
                <span>{minute}&apos;</span>
                <ClubLogo club={scoringClub} size={20} />
                <CountryFlag country={scoringClub.countryCode} size={16} />
                <span>
                  {scorerName} ({scoringClub.name})
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="bg-slate-950 border border-emerald-500/50 text-emerald-400 font-black text-xs px-2.5 py-1 rounded-lg whitespace-nowrap">
                🚀 {t.shotVelocity}: {shotSpeedKmh} km/h
              </span>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[48px] min-h-[44px] px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black text-xs">
                ✕ {t.close}
              </button>
            </div>
          </div>

          {/* 2D Replay Canvas */}
          <div className="w-full flex-1 min-h-[220px] bg-slate-950 border border-emerald-500/45 rounded-xl overflow-hidden">
            <canvas
              ref={canvasRef}
              width={800}
              height={420}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Scrubber & Slow-Mo Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 border border-slate-800 rounded-xl p-2.5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="min-w-[48px] min-h-[44px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-lg whitespace-nowrap">
                {isPlaying ? `⏸ ${t.pauseBtn}` : `▶ ${t.playBtn}`}
              </button>
              <button
                type="button"
                onClick={() =>
                  setSlowMoFactor((s) => (s === 0.5 ? 1 : 0.5))
                }
                className="min-w-[48px] min-h-[44px] px-3 py-1 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 font-black text-xs rounded-lg whitespace-nowrap">
                {slowMoFactor}x {slowMoFactor === 0.5 ? t.slowMo : t.liveSpeed}
              </button>
            </div>

            <div className="flex-1 flex items-center gap-2 min-w-[180px]">
              <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                {frameIndex + 1}/{totalFrames}
              </span>
              <input
                type="range"
                min={0}
                max={Math.max(0, totalFrames - 1)}
                value={frameIndex}
                onPointerDown={(e) => {
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {
                    // Ignore pointer capture errors
                  }
                }}
                onChange={(e) => {
                  setIsPlaying(false);
                  setFrameIndex(Number(e.target.value));
                }}
                className="flex-1 accent-amber-500 cursor-pointer touch-none select-none"
              />
            </div>

            <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap">
              {homeClub.code} {t.vs} {awayClub.code}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Architectural Metadata per Stadium Tier (1..8) for Scale & Scope Comparison
 */
const STADIUM_ARCHITECTURAL_SCOPE_META: Record<
  number,
  {
    footprintPct: number;
    decksLabel: string;
    roofSpanLabel: string;
    heightMeters: number;
    floodlightLux: string;
    fortressOvrBonus: number;
    structuralHighlights: string[];
  }
> = {
  1: {
    footprintPct: 52,
    decksLabel: '1-Tier Open Bench Stand',
    roofSpanLabel: 'Open-Air Community Ground',
    heightMeters: 16,
    floodlightLux: '800 Lux (4 Corner Poles)',
    fortressOvrBonus: 0,
    structuralHighlights: [
      'Chain-link perimeter & local park trees',
      '1-tier wooden/concrete benches',
      '4 corner floodlight poles & classic wooden scoreboard',
    ],
  },
  2: {
    footprintPct: 60,
    decksLabel: '2-Tier Steep Red-Brick Terraces',
    roofSpanLabel: 'Corrugated Cantilever End Roofs',
    heightMeters: 26,
    floodlightLux: '1,250 Lux (4 Steel Pylons)',
    fortressOvrBonus: 1,
    structuralHighlights: [
      'Steep British-style red-brick facade & turnstile towers',
      '2-tier roaring terraces right on the touchline',
      'Cantilevered corrugated rain roofs over both ends',
    ],
  },
  3: {
    footprintPct: 67,
    decksLabel: '2.5-Tier 360° Sweeping Bowl',
    roofSpanLabel: 'Wave-Ribbed Tropical Sun Canopy',
    heightMeters: 34,
    floodlightLux: '1,600 Lux (8 Perimeter Banks)',
    fortressOvrBonus: 1,
    structuralHighlights: [
      '360° sweeping golden concrete carnival bowl',
      'Wave-shaped sun canopy & festival flags',
      '8 perimeter floodlight banks & batucada drum acoustic ring',
    ],
  },
  4: {
    footprintPct: 74,
    decksLabel: '3-Tier Steep Colosseum Decks',
    roofSpanLabel: 'Roman Arched Colonnade Ring',
    heightMeters: 44,
    floodlightLux: '2,000 Lux (Colosseum Ring)',
    fortressOvrBonus: 1,
    structuralHighlights: [
      'Towering 3-tier stone-and-steel colosseum outer facade',
      'Monumental arched colonnades & ultras tifo banners',
      'Continuous flickering curva flare smoke & acoustic cauldron',
    ],
  },
  5: {
    footprintPct: 80,
    decksLabel: '3.5-Tier Panoramic Bowl',
    roofSpanLabel: 'Wembley-Style White Steel Mega-Arch & Glass Truss',
    heightMeters: 54,
    floodlightLux: '2,400 Lux (Solar Truss Array)',
    fortressOvrBonus: 2,
    structuralHighlights: [
      'Giant curved white-steel suspension mega-arch spanning roof',
      'Translucent geometric glass roof panels & solar arrays',
      'Climate-controlled heated emerald hybrid turf',
    ],
  },
  6: {
    footprintPct: 86,
    decksLabel: '4-Tier Royal Citadel Fortress',
    roofSpanLabel: 'Ornate Crimson-Gold Pagoda Eaves & Halo Ring',
    heightMeters: 64,
    floodlightLux: '2,800 Lux (360° Golden Halo)',
    fortressOvrBonus: 2,
    structuralHighlights: [
      'Monumental 4-tier royal fortress with crimson-and-gold eaves',
      '8 golden dragon columns & glowing roof halo ring',
      'Ceremonial rising golden embers & imperial drum stage',
    ],
  },
  7: {
    footprintPct: 91,
    decksLabel: '4.5-Tier Futuristic Superdome',
    roofSpanLabel: '360° Neon Sky-Halo & Retractable Louvers',
    heightMeters: 74,
    floodlightLux: '3,400 Lux (Cyber Laser Matrix)',
    fortressOvrBonus: 3,
    structuralHighlights: [
      'Futuristic 4.5-tier enclosed superdome with 360° LED ribbons',
      'Retractable holographic sky-roof louvers',
      'Sweeping stadium laser beams & neon telemetry grid',
    ],
  },
  8: {
    footprintPct: 96,
    decksLabel: '5-Tier Monumental Mega-Cathedral',
    roofSpanLabel: 'Twin Golden Suspension Arches & 4 Trophy Spires',
    heightMeters: 88,
    floodlightLux: '4,200 Lux (Cathedral Crown Array)',
    fortressOvrBonus: 3,
    structuralHighlights: [
      'Colossal 5-tier mega-cathedral filling the entire horizon',
      'Twin golden suspension crown arches & 4 corner trophy spires',
      'Suspended 4-sided HD Jumbotron & continuous stadium fireworks',
    ],
  },
};

/**
 * Ultra-Large Full-Theater 16:9 Live-Animated 2D Stadium Blueprint & Incremental Scope Renderer (`1120x480` resolution at 60 FPS).
 * Visually fills the entire Stadium Showroom tab (~85-90% of the modal viewport!) and demonstrates the dramatic growth
 * in footprint width (52% -> 96%), vertical stand elevation (1 -> 5 tiers), architectural roof span, floodlight towers,
 * live miniature pitch action, and the 4 Club Facility wings (Stand Deck Lv 1-5, Youth Campus Left Wing Lv 1-5,
 * Sports Science Right Wing Lv 1-5, and Broadcast Analytics Tower & Jumbotron Lv 1-5).
 */
/**
 * Dynamically measures and draws a solid opaque pill badge on an HTML5 Canvas
 * with `textBaseline = 'middle'` and `textAlign = 'center'` so text NEVER overflows,
 * touches the pill border, or collides with background geometry.
 */
function drawFittedCanvasBadge(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  centerY: number,
  minPadX: number,
  height: number,
  bgColor: string,
  borderColor: string,
  textColor: string,
  maxFontSize = 11.5,
  minFontSize = 8.5,
  maxAllowedWidth = 1040,
  minBoxWidth = 120,
  canvasWidth = 1120,
) {
  ctx.save();
  const maxTextW = Math.max(60, maxAllowedWidth - minPadX * 2);
  fitCanvasText(ctx, text, maxTextW, maxFontSize, minFontSize, '900');
  const measuredTextW = ctx.measureText(text).width;
  const boxWidth = Math.min(
    maxAllowedWidth,
    Math.max(minBoxWidth, Math.ceil(measuredTextW + minPadX * 2)),
  );
  const clampedCenterX = Math.max(
    10 + boxWidth / 2,
    Math.min(canvasWidth - 10 - boxWidth / 2, centerX),
  );
  const boxX = clampedCenterX - boxWidth / 2;
  const boxY = centerY - height / 2;

  ctx.fillStyle = bgColor;
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxWidth, height, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, clampedCenterX, centerY + 0.5);
  ctx.restore();
}

export function StadiumIncrementalHeroCanvas({
  stadium,
  equippedStadium,
  club,
  country,
  facilities,
  previewLevelOverride,
  compareEquippedGhost = false,
  highlightedFacilityId = null,
  onQuickSelectFacility,
}: {
  stadium: BuyableStadiumSpec;
  equippedStadium: BuyableStadiumSpec;
  club: ClubData;
  country?: string;
  facilities: ClubFacilitiesState;
  previewLevelOverride: number | null;
  compareEquippedGhost?: boolean;
  highlightedFacilityId?: ClubFacilityId | null;
  onQuickSelectFacility?: (facId: ClubFacilityId) => void;
}) {
  const activeCountryCode = country || club.countryCode || 'VIE';
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 380);

  useEffect(() => {
    let rafId = 0;

    const renderFrame = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            405,
            980,
          );
          const t = nowMs * 0.001;

          const tier = stadium.tier;
          const scopeMeta =
            STADIUM_ARCHITECTURAL_SCOPE_META[tier] ||
            STADIUM_ARCHITECTURAL_SCOPE_META[1];
          const eqMeta =
            STADIUM_ARCHITECTURAL_SCOPE_META[equippedStadium.tier] ||
            STADIUM_ARCHITECTURAL_SCOPE_META[1];

          const effStadLv =
            previewLevelOverride !== null
              ? previewLevelOverride
              : Math.min(5, Math.max(1, facilities.stadiumLevel || 1));
          const effYouthLv =
            previewLevelOverride !== null
              ? previewLevelOverride
              : Math.min(5, Math.max(1, facilities.youthLabLevel || 1));
          const effScienceLv =
            previewLevelOverride !== null
              ? previewLevelOverride
              : Math.min(5, Math.max(1, facilities.sportsScienceLevel || 1));
          const effAnalyticsLv =
            previewLevelOverride !== null
              ? previewLevelOverride
              : Math.min(5, Math.max(1, facilities.analyticsSuiteLevel || 1));

          // 1. Deep Architectural Blueprint Night Sky & Horizon Plaza
          const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
          skyGrad.addColorStop(0, '#020617');
          skyGrad.addColorStop(0.58, '#091526');
          skyGrad.addColorStop(1, '#052e16');
          ctx.fillStyle = skyGrad;
          ctx.fillRect(0, 0, w, h);

          // Subtle Radial Stadium Aura in the Night Sky
          const auraGrad = ctx.createRadialGradient(
            w / 2,
            h * 0.52,
            30,
            w / 2,
            h * 0.52,
            w * 0.48,
          );
          auraGrad.addColorStop(0, `${stadium.accentColor}26`);
          auraGrad.addColorStop(0.55, `${club.primaryColor}14`);
          auraGrad.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.fillStyle = auraGrad;
          ctx.fillRect(0, 0, w, h);

          // Architectural Blueprint Grid Lines
          ctx.save();
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.075)';
          ctx.lineWidth = 1;
          for (let gx = 28; gx < w; gx += 48) {
            ctx.beginPath();
            ctx.moveTo(gx, 0);
            ctx.lineTo(gx, h);
            ctx.stroke();
          }
          for (let gy = 24; gy < h; gy += 44) {
            ctx.beginPath();
            ctx.moveTo(0, gy);
            ctx.lineTo(w, gy);
            ctx.stroke();
          }
          ctx.restore();

          // Ground Plaza Horizon & Grand Approach Boulevard Spanning 100% Edge-to-Edge!
          const groundY = Math.round(h * 0.835);
          const plazaGrad = ctx.createLinearGradient(0, groundY - 26, 0, h);
          plazaGrad.addColorStop(0, '#0f172a');
          plazaGrad.addColorStop(1, '#020617');
          ctx.fillStyle = plazaGrad;
          ctx.fillRect(0, groundY - 26, w, h - groundY + 26);

          // Lush Emerald Parkland Strip Along Horizon
          ctx.fillStyle = '#064e3b';
          ctx.fillRect(0, groundY - 32, w, 8);
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.55)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(0, groundY - 24);
          ctx.lineTo(w, groundY - 24);
          ctx.stroke();

          // 1.75x–1.9x Enlarged Stadium Bowl Proportions so Even Tier 1 Looks Rich, Detailed & Commanding!
          const cx = w / 2;
          const cy = Math.round(h * 0.56);
          const stadRx = Math.round(
            Math.min(w * 0.275, 335) + tier * 20,
          );
          const stadRy = Math.round(
            h * (0.205 + tier * 0.014) + effStadLv * 2.2,
          );
          const wallHeight = Math.round(
            19 + tier * 6.2 + effStadLv * 2.6,
          );
          const roofTopY = cy - stadRy * 0.46 - wallHeight;
          void roofTopY;

          // Approach Park Trees spanning outer left & right boulevard across all tiers
          {
            const treePositions = [
              36,
              86,
              136,
              w - 136,
              w - 86,
              w - 36,
            ];
            for (const tx of treePositions) {
              ctx.fillStyle = '#78350f';
              ctx.fillRect(tx - 3.5, groundY - 28, 7, 24);
              ctx.fillStyle = '#15803d';
              ctx.beginPath();
              ctx.arc(tx, groundY - 38, 19, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#22c55e';
              ctx.beginPath();
              ctx.arc(tx - 5, groundY - 42, 11, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // ==================================================================
          // FACILITY WING 2 (LEFT PLAZA): YOUTH ACADEMY TRAINING CAMPUS (Lv 1–5)
          // ==================================================================
          const miniPitchW = 86 + effYouthLv * 11;
          const miniPitchH = 44 + effYouthLv * 4;
          const leftWingX = Math.max(18, cx - stadRx - miniPitchW - 22);
          const leftWingY = groundY - 64;
          ctx.save();
          if (highlightedFacilityId === 'youthLabLevel') {
            ctx.shadowColor = '#10b981';
            ctx.shadowBlur = 20;
          }
          // Illuminated Mini Training Pitch
          ctx.fillStyle = '#065f46';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = highlightedFacilityId === 'youthLabLevel' ? 3 : 2;
          ctx.beginPath();
          ctx.roundRect(leftWingX, leftWingY, miniPitchW, miniPitchH, 6);
          ctx.fill();
          ctx.stroke();

          // Mini pitch markings
          ctx.strokeStyle = 'rgba(255,255,255,0.7)';
          ctx.lineWidth = 1.3;
          ctx.strokeRect(
            leftWingX + 6,
            leftWingY + 6,
            miniPitchW - 12,
            miniPitchH - 12,
          );
          ctx.beginPath();
          ctx.moveTo(leftWingX + miniPitchW / 2, leftWingY + 6);
          ctx.lineTo(leftWingX + miniPitchW / 2, leftWingY + miniPitchH - 6);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(
            leftWingX + miniPitchW / 2,
            leftWingY + miniPitchH / 2,
            9,
            0,
            Math.PI * 2,
          );
          ctx.stroke();

          // Youth Academy Glass Dome & Dormitory Structures (grows taller & adds domes with Lv 1..5)
          for (let yl = 0; yl < effYouthLv; yl++) {
            const bx = leftWingX + 6 + yl * 24;
            const bh = 20 + yl * 5.5;
            ctx.fillStyle = '#0f172a';
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 1.6;
            ctx.fillRect(bx, leftWingY - bh, 20, bh);
            ctx.strokeRect(bx, leftWingY - bh, 20, bh);
            ctx.fillStyle = 'rgba(52, 211, 153, 0.8)';
            ctx.fillRect(bx + 3, leftWingY - bh + 4, 14, 6);
            if (bh > 28) {
              ctx.fillRect(bx + 3, leftWingY - bh + 14, 14, 6);
            }
          }
          if (effYouthLv >= 3) {
            ctx.fillStyle = 'rgba(16, 185, 129, 0.34)';
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(
              leftWingX + miniPitchW * 0.66,
              leftWingY,
              20 + effYouthLv * 3,
              Math.PI,
              0,
            );
            ctx.fill();
            ctx.stroke();
          }
          // Animated Youth Wonderkid Dots training on mini pitch
          for (let yd = 0; yd < Math.min(6, effYouthLv + 1); yd++) {
            const px =
              leftWingX +
              14 +
              ((yd * 19 + Math.sin(t * 4 + yd) * 12) %
                Math.max(18, miniPitchW - 28));
            const py =
              leftWingY +
              10 +
              ((yd * 11 + Math.cos(t * 3 + yd) * 8) %
                Math.max(12, miniPitchH - 20));
            ctx.fillStyle = yd % 2 === 0 ? '#34d399' : '#fbbf24';
            ctx.beginPath();
            ctx.arc(px, py, 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
          // Wing Label Pill (Dynamically measured width & vertically centered text)
          const youthLabel = `🌱 YOUTH LAB LV.${effYouthLv}/5`;
          fitCanvasText(ctx, youthLabel, 165, 11, 8.5, '900');
          const youthPillW = Math.max(
            132,
            Math.ceil(ctx.measureText(youthLabel).width + 24),
          );
          const youthPillH = 24;
          const youthPillX = Math.max(
            12,
            Math.min(leftWingX, cx - stadRx - youthPillW - 14),
          );
          const youthPillY = leftWingY + miniPitchH + 6;
          ctx.fillStyle = 'rgba(2, 6, 23, 0.95)';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(youthPillX, youthPillY, youthPillW, youthPillH, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#34d399';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            youthLabel,
            youthPillX + youthPillW / 2,
            youthPillY + youthPillH / 2,
          );
          ctx.restore();

          // ==================================================================
          // FACILITY WING 3 (RIGHT PLAZA): SPORTS SCIENCE & HYDRO-RECOVERY (Lv 1–5)
          // ==================================================================
          const rightWingW = 92 + effScienceLv * 11;
          const rightWingX = Math.min(
            w - rightWingW - 18,
            cx + stadRx + 22,
          );
          const rightWingY = groundY - 60;
          ctx.save();
          if (highlightedFacilityId === 'sportsScienceLevel') {
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 20;
          }
          const sciH = 30 + effScienceLv * 6.5;
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth =
            highlightedFacilityId === 'sportsScienceLevel' ? 3 : 2;
          ctx.beginPath();
          ctx.roundRect(
            rightWingX,
            rightWingY - sciH + 30,
            rightWingW,
            sciH,
            7,
          );
          ctx.fill();
          ctx.stroke();

          // Illuminated Hydro-Cryo Recovery Tanks (1 tank per level up to 5)
          for (let sl = 0; sl < effScienceLv; sl++) {
            const tx = rightWingX + 9 + sl * 24;
            const ty = rightWingY - sciH + 38;
            ctx.fillStyle = 'rgba(56, 189, 248, 0.36)';
            ctx.strokeStyle = '#7dd3fc';
            ctx.lineWidth = 1.4;
            ctx.fillRect(tx, ty, 17, sciH - 16);
            ctx.strokeRect(tx, ty, 17, sciH - 16);
            const by =
              ty +
              sciH -
              21 -
              Math.abs(Math.sin(t * 3.5 + sl)) * Math.max(4, sciH - 26);
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(tx + 8.5, by, 3, 0, Math.PI * 2);
            ctx.fill();
          }
          if (effScienceLv >= 4) {
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(
              rightWingX + rightWingW / 2,
              rightWingY - sciH + 30,
              22,
              6,
              0,
              0,
              Math.PI * 2,
            );
            ctx.stroke();
          }
          // Wing Label Pill (Dynamically measured width & vertically centered text)
          const scienceLabel = `⚡ SCIENCE WING LV.${effScienceLv}/5`;
          fitCanvasText(ctx, scienceLabel, 175, 11, 8.5, '900');
          const sciPillW = Math.max(
            148,
            Math.ceil(ctx.measureText(scienceLabel).width + 24),
          );
          const sciPillH = 24;
          const sciPillX = Math.min(
            w - sciPillW - 12,
            Math.max(rightWingX, cx + stadRx + 14),
          );
          const sciPillY = rightWingY + 34;
          ctx.fillStyle = 'rgba(2, 6, 23, 0.95)';
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(sciPillX, sciPillY, sciPillW, sciPillH, 6);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#7dd3fc';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            scienceLabel,
            sciPillX + sciPillW / 2,
            sciPillY + sciPillH / 2,
          );
          ctx.restore();

          // ==================================================================
          // MAIN STADIUM 2.5D ARCHITECTURAL CUTAWAY BOWL & OUTER FACADE (TIERS 1–8)
          // ==================================================================
          // Ground Shadow under Monumental Stadium
          ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
          ctx.beginPath();
          ctx.ellipse(
            cx,
            cy + 46,
            Math.max(16, stadRx + 28),
            Math.max(12, stadRy + 18),
            0,
            0,
            Math.PI * 2,
          );
          ctx.fill();

          const bowlCenterY = cy - wallHeight * 0.38;
          const outerRx = Math.max(110, stadRx);
          const outerRy = Math.max(58, stadRy + wallHeight * 0.34);

          // 1. 3D Exterior Cylindrical Facade Wall (connecting lower ground footprint to upper roof rim)
          const baseGroundY = cy + 16;
          const facadeWallGrad = ctx.createLinearGradient(
            cx - outerRx,
            bowlCenterY,
            cx + outerRx,
            baseGroundY + outerRy,
          );
          facadeWallGrad.addColorStop(0, '#0f172a');
          facadeWallGrad.addColorStop(0.35, stadium.surroundColor || '#1e293b');
          facadeWallGrad.addColorStop(0.7, '#1e293b');
          facadeWallGrad.addColorStop(1, '#090d16');

          ctx.fillStyle = facadeWallGrad;
          ctx.strokeStyle = stadium.accentColor;
          ctx.lineWidth = tier >= 6 ? 4 : 3;
          ctx.beginPath();
          ctx.ellipse(cx, baseGroundY, outerRx, outerRy * 0.92, 0, 0, Math.PI);
          ctx.lineTo(cx - outerRx, bowlCenterY);
          ctx.ellipse(cx, bowlCenterY, outerRx, outerRy, 0, Math.PI, 0, true);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Exterior Structural Steel/Concrete Buttress Ribs & Illuminated Concourse Bays along Front Facade
          const bayCount = 14 + tier * 2;
          for (let b = 0; b <= bayCount; b++) {
            const frac = b / bayCount;
            const ang = frac * Math.PI; // Front-facing half (0..PI)
            const bxTop = cx + Math.cos(ang) * outerRx;
            const byTop = bowlCenterY + Math.sin(ang) * outerRy;
            const bxBot = cx + Math.cos(ang) * outerRx;
            const byBot = baseGroundY + Math.sin(ang) * (outerRy * 0.92);

            // Illuminated glass concourse window strips between ribs
            if (b < bayCount) {
              const nextAng = ((b + 0.5) / bayCount) * Math.PI;
              const wx = cx + Math.cos(nextAng) * (outerRx - 2);
              const wyTop = bowlCenterY + Math.sin(nextAng) * outerRy;
              const wyBot = baseGroundY + Math.sin(nextAng) * (outerRy * 0.92);
              const winH = Math.max(6, (wyBot - wyTop) * 0.35);
              ctx.fillStyle =
                b % 2 === 0
                  ? 'rgba(56, 189, 248, 0.28)'
                  : `${stadium.accentColor}44`;
              ctx.fillRect(wx - 5, wyTop + (wyBot - wyTop) * 0.28, 10, winH);

              // Front Grand Vomitory / Concourse Archways at plaza level
              ctx.fillStyle = '#020617';
              ctx.strokeStyle = stadium.accentColor;
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.arc(wx, wyBot - 2, 7, Math.PI, 0);
              ctx.fill();
              ctx.stroke();
            }

            // Vertical structural buttress pillar
            ctx.strokeStyle =
              b % 2 === 0 ? stadium.accentColor : 'rgba(148, 163, 184, 0.55)';
            ctx.lineWidth = tier >= 5 ? 2.8 : 2;
            ctx.beginPath();
            ctx.moveTo(bxTop, byTop);
            ctx.lineTo(bxBot, byBot);
            ctx.stroke();
          }

          // Upper Stadium Bowl Rim Perimeter
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = stadium.accentColor;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(cx, bowlCenterY, outerRx, outerRy, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // ==================================================================
          // MULTI-TIERED STEPPED SEATING GRANDSTANDS, RADIAL AISLES & VOMITORIES
          // ==================================================================
          const totalVisualDecks = Math.min(
            5,
            Math.max(2, Math.ceil(tier * 0.55) + Math.floor(effStadLv / 2)),
          );
          for (let d = totalVisualDecks; d >= 1; d--) {
            const deckFrac = d / (totalVisualDecks + 0.35);
            const drx = Math.max(96, outerRx * (0.46 + deckFrac * 0.46));
            const dry = Math.max(44, outerRy * (0.42 + deckFrac * 0.5));
            const dy = bowlCenterY + (totalVisualDecks - d) * 4.5;

            // Seating Tier Bowl Ring
            ctx.fillStyle = d % 2 === 0 ? '#1e293b' : '#0f172a';
            ctx.strokeStyle =
              d === totalVisualDecks
                ? stadium.accentColor
                : 'rgba(148, 163, 184, 0.45)';
            ctx.lineWidth = d === totalVisualDecks ? 2.6 : 1.5;
            ctx.beginPath();
            ctx.ellipse(cx, dy, drx, dry, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Colored Club Seat Sections & Spectator Rows
            const rowCount = 3;
            for (let r = 1; r <= rowCount; r++) {
              const rFrac = r / (rowCount + 1);
              ctx.strokeStyle =
                r % 2 === 0
                  ? `${club.primaryColor}88`
                  : `${club.secondaryColor}66`;
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.ellipse(
                cx,
                dy + 1,
                drx * (1 - rFrac * 0.14),
                dry * (1 - rFrac * 0.14),
                0,
                0,
                Math.PI * 2,
              );
              ctx.stroke();
            }

            // Vomitory Entrance Tunnels & Animated Crowd Spectators around the Tier
            const sectorCount = 16 + d * 4;
            for (let s = 0; s < sectorCount; s++) {
              const ang = (s / sectorCount) * Math.PI * 2;
              const sx = cx + Math.cos(ang) * (drx - 7);
              const sy = dy + Math.sin(ang) * (dry - 5);

              if (s % 4 === 0 && d >= 2) {
                // Dark Vomitory Tunnel Portal
                ctx.fillStyle = '#020617';
                ctx.strokeStyle = 'rgba(255,255,255,0.35)';
                ctx.lineWidth = 1;
                ctx.fillRect(sx - 4, sy - 3, 8, 6);
                ctx.strokeRect(sx - 4, sy - 3, 8, 6);
              } else {
                // Cheering Spectator Cluster
                const hop = Math.sin(t * 7 + s + d) * 1.4;
                ctx.fillStyle =
                  s % 3 === 0
                    ? club.primaryColor
                    : s % 3 === 1
                      ? club.secondaryColor
                      : stadium.accentColor;
                ctx.beginPath();
                ctx.arc(sx, sy + hop, 2.3, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          }

          // Radial Concrete Stepped Aisle Stairways dividing the Grandstand Bowl into Sectors
          const aisleCount = 20;
          ctx.save();
          ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
          ctx.lineWidth = 1.8;
          for (let a = 0; a < aisleCount; a++) {
            const ang = (a / aisleCount) * Math.PI * 2;
            const innerAisleRx = outerRx * 0.48;
            const innerAisleRy = outerRy * 0.44;
            const outerAisleRx = outerRx * 0.92;
            const outerAisleRy = outerRy * 0.92;
            ctx.beginPath();
            ctx.moveTo(
              cx + Math.cos(ang) * innerAisleRx,
              bowlCenterY + 6 + Math.sin(ang) * innerAisleRy,
            );
            ctx.lineTo(
              cx + Math.cos(ang) * outerAisleRx,
              bowlCenterY + Math.sin(ang) * outerAisleRy,
            );
            ctx.stroke();
          }
          ctx.restore();

          // VIP Skybox Ring added by Stand & Tier Deck Expansion Facility (Lv 2..5)
          if (effStadLv >= 2) {
            const vipBoxes = 10 + effStadLv * 3;
            for (let vb = 0; vb < vipBoxes; vb++) {
              const ang = Math.PI + (vb / (vipBoxes - 1)) * Math.PI;
              const vx = cx + Math.cos(ang) * (outerRx * 0.84);
              const vy = bowlCenterY + Math.sin(ang) * (outerRy * 0.82);
              ctx.fillStyle =
                highlightedFacilityId === 'stadiumLevel'
                  ? '#fbbf24'
                  : 'rgba(251, 191, 36, 0.92)';
              ctx.fillRect(vx - 7, vy - 3.5, 14, 7);
            }
          }

          // ==================================================================
          // INNER EMERALD PITCH TURF, PERIMETER LED AD-BOARDS & 3D GOALPOSTS (1.7x Scaled!)
          // ==================================================================
          const pitchW = Math.round(256 + tier * 15);
          const pitchH = Math.round(98 + tier * 5.5);
          const pitchX = cx - pitchW / 2;
          const pitchY = bowlCenterY - pitchH / 2 + 10;

          // Inner Bowl Track & Illuminated LED Advertising Perimeter Board
          ctx.fillStyle = '#064e3b';
          ctx.strokeStyle = stadium.accentColor;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.roundRect(pitchX - 16, pitchY - 10, pitchW + 32, pitchH + 20, 14);
          ctx.fill();
          ctx.stroke();

          // Mowed Grass Stripes
          const stripes = 14;
          const sw = pitchW / stripes;
          for (let i = 0; i < stripes; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect(pitchX + i * sw, pitchY, sw + 0.5, pitchH);
          }

          // Crisp White Pitch Markings
          ctx.strokeStyle = 'rgba(255,255,255,0.92)';
          ctx.lineWidth = 2;
          ctx.strokeRect(pitchX, pitchY, pitchW, pitchH);
          ctx.beginPath();
          ctx.moveTo(cx, pitchY);
          ctx.lineTo(cx, pitchY + pitchH);
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(cx, pitchY + pitchH / 2, 22, 12, 0, 0, Math.PI * 2);
          ctx.stroke();
          // Penalty boxes & 6-yard boxes
          ctx.strokeRect(pitchX, pitchY + pitchH * 0.2, 28, pitchH * 0.6);
          ctx.strokeRect(
            pitchX + pitchW - 28,
            pitchY + pitchH * 0.2,
            28,
            pitchH * 0.6,
          );
          // 3D Goal Frames & Nets at Left & Right Ends
          ctx.fillStyle = 'rgba(255,255,255,0.28)';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.2;
          ctx.fillRect(pitchX - 8, pitchY + pitchH * 0.36, 8, pitchH * 0.28);
          ctx.strokeRect(pitchX - 8, pitchY + pitchH * 0.36, 8, pitchH * 0.28);
          ctx.fillRect(
            pitchX + pitchW,
            pitchY + pitchH * 0.36,
            8,
            pitchH * 0.28,
          );
          ctx.strokeRect(
            pitchX + pitchW,
            pitchY + pitchH * 0.36,
            8,
            pitchH * 0.28,
          );

          // Live Animated Miniature Players & Ball on the Showroom Pitch!
          for (let mp = 0; mp < 10; mp++) {
            const isHomeMini = mp < 5;
            const basePx = isHomeMini
              ? pitchX + 26 + (mp % 5) * (pitchW * 0.16)
              : pitchX + pitchW - 26 - (mp % 5) * (pitchW * 0.16);
            const basePy =
              pitchY + 14 + ((mp * 29) % Math.max(20, pitchH - 28));
            const mpx = basePx + Math.sin(t * 2.8 + mp * 1.4) * 10;
            const mpy = basePy + Math.cos(t * 2.4 + mp * 1.7) * 6;
            ctx.fillStyle = isHomeMini ? club.primaryColor : '#f8fafc';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(mpx, mpy, 3.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }
          const miniBallX = cx + Math.sin(t * 3.2) * (pitchW * 0.34);
          const miniBallY =
            pitchY + pitchH / 2 + Math.sin(t * 5.4) * (pitchH * 0.28);
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(miniBallX, miniBallY, 2.8, 0, Math.PI * 2);
          ctx.fill();

          // ==================================================================
          // 3D WRAP-AROUND CANTILEVERED ROOF CANOPY, RADIAL TRUSSES & MEGA-ARCHES
          // ==================================================================
          if (tier >= 2) {
            const roofOuterRx = outerRx * 1.02;
            const roofOuterRy = outerRy * 1.02;
            const roofInnerRx = outerRx * (tier >= 5 ? 0.66 : 0.74);
            const roofInnerRy = outerRy * (tier >= 5 ? 0.62 : 0.7);
            const roofY = bowlCenterY - 8;

            // Translucent Wrap-Around Cantilever Roof Ring (Even-Odd Cutout Framing the Pitch)
            ctx.save();
            ctx.fillStyle =
              tier >= 7
                ? 'rgba(15, 23, 42, 0.72)'
                : 'rgba(226, 232, 240, 0.22)';
            ctx.beginPath();
            ctx.ellipse(
              cx,
              roofY,
              roofOuterRx,
              roofOuterRy,
              0,
              0,
              Math.PI * 2,
            );
            ctx.ellipse(
              cx,
              roofY + 4,
              roofInnerRx,
              roofInnerRy,
              0,
              0,
              Math.PI * 2,
              true,
            );
            ctx.fill();

            // Radial Steel Cantilever Roof Trusses spanning from Outer Rim to Inner Oculus
            const trussCount = 24 + tier * 2;
            ctx.strokeStyle =
              tier >= 6
                ? 'rgba(251, 191, 36, 0.65)'
                : 'rgba(248, 250, 252, 0.55)';
            ctx.lineWidth = 1.8;
            for (let tr = 0; tr < trussCount; tr++) {
              const ang = (tr / trussCount) * Math.PI * 2;
              ctx.beginPath();
              ctx.moveTo(
                cx + Math.cos(ang) * roofInnerRx,
                roofY + 4 + Math.sin(ang) * roofInnerRy,
              );
              ctx.lineTo(
                cx + Math.cos(ang) * roofOuterRx,
                roofY + Math.sin(ang) * roofOuterRy,
              );
              ctx.stroke();
            }

            // Outer & Inner Roof Gantry Rim Rings
            ctx.strokeStyle = stadium.accentColor;
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.ellipse(
              cx,
              roofY,
              roofOuterRx,
              roofOuterRy,
              0,
              0,
              Math.PI * 2,
            );
            ctx.stroke();

            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.ellipse(
              cx,
              roofY + 4,
              roofInnerRx,
              roofInnerRy,
              0,
              0,
              Math.PI * 2,
            );
            ctx.stroke();
            ctx.restore();
          }

          // Active Commercial Sponsor LED Perimeter Ad-Board Banner on South Pitch Touchline
          {
            const activeSponsor = getSponsorContractSpec('SPONSOR_VOLTEDGE_ENERGY');
            const ledText = `${activeSponsor.ledBannerText}  •  💼 OFFICIAL CLUB PARTNER`;
            fitCanvasText(ctx, ledText, pitchW + 24, 9.5, 7.2, '900');
            const ledW = Math.min(
              pitchW + 30,
              Math.max(150, Math.ceil(ctx.measureText(ledText).width + 18)),
            );
            const ledH = 16;
            const ledY = pitchY + pitchH + 2;
            ctx.fillStyle = activeSponsor.bannerBgColor;
            ctx.strokeStyle = activeSponsor.bannerAccentColor;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(cx - ledW / 2, ledY, ledW, ledH, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ledText, cx, ledY + ledH / 2);
          }

          // Helper to draw an animated Waving Real Country Flag on a Golden-Tipped Stadium Mast!
          const drawWavingStadiumFlag = (
            poleX: number,
            poleBaseY: number,
            poleHeight: number,
            flagW: number,
            flagH: number,
            phase: number,
          ) => {
            const topY = poleBaseY - poleHeight;
            ctx.save();
            // Metallic Flagpole Mast & Golden Finial Orb
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(poleX, poleBaseY);
            ctx.lineTo(poleX, topY);
            ctx.stroke();
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(poleX, topY - 1.5, 2.8, 0, Math.PI * 2);
            ctx.fill();

            // Multi-slice animated wave ripple of the Real Country Flag!
            const slices = 5;
            const sliceW = flagW / slices;
            for (let s = 0; s < slices; s++) {
              const waveY =
                Math.sin(t * 5.2 + phase + s * 0.75) * (1.2 + s * 0.55);
              ctx.save();
              ctx.beginPath();
              ctx.rect(
                poleX + 1 + s * sliceW,
                topY + waveY - 2,
                sliceW + 0.6,
                flagH + 4,
              );
              ctx.clip();
              drawCountryFlagOnCanvas(
                ctx,
                activeCountryCode,
                poleX + 1,
                topY + waveY,
                flagW,
                flagH,
                { borderColor: '#020617', borderWidth: 0.9 },
              );
              ctx.restore();
            }
            ctx.restore();
          };

          // 1. Twin / Multi-Rim Stadium Roof & Crown Arch Flagpoles (Scales from 2 up to 6 Flags on Higher Tiers!)
          {
            const rimCount = tier >= 6 ? 6 : tier >= 3 ? 4 : 2;
            for (let fi = 0; fi < rimCount; fi++) {
              const frac = fi / (rimCount - 1);
              const ang = Math.PI * (1.12 + frac * 0.76);
              const rxPos = cx + Math.cos(ang) * (outerRx * 0.88);
              const ryPos = bowlCenterY + Math.sin(ang) * (outerRy * 0.88) - 4;
              drawWavingStadiumFlag(
                rxPos,
                ryPos,
                26 + tier * 1.5,
                27,
                18,
                fi * 0.9,
              );
            }
          }

          // 2. Front Entrance Ceremonial Flag Masts Flanking the Main Plaza
          {
            const frontMastY = Math.min(groundY + 12, baseGroundY + outerRy * 0.88);
            drawWavingStadiumFlag(cx - 104, frontMastY, 36, 30, 20, 0.4);
            drawWavingStadiumFlag(cx + 76, frontMastY, 36, 30, 20, 1.8);
          }

          // 3. Top Jumbotron Header Flanking the Club Scoreboard with Real Country Flags!
          {
            const sbText = `${club.code} HOME FORTRESS • ${stadium.capacity.toLocaleString()} CAP`;
            fitCanvasText(ctx, sbText, 210, 10.5, 8, '900');
            const textW = Math.ceil(ctx.measureText(sbText).width);
            const flagPad = 28;
            const sbW = Math.max(206, textW + flagPad * 2 + 24);
            const sbH = 24;
            const sbY = Math.max(20, bowlCenterY - outerRy - 18);
            ctx.fillStyle = '#020617';
            ctx.strokeStyle = stadium.accentColor;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(cx - sbW / 2, sbY, sbW, sbH, 5);
            ctx.fill();
            ctx.stroke();

            // Left & Right Flanking National Flags on Top Jumbotron Scoreboard
            drawCountryFlagOnCanvas(
              ctx,
              activeCountryCode,
              cx - sbW / 2 + 6,
              sbY + 4,
              24,
              16,
              { borderRadius: 2, borderColor: '#ffffff', borderWidth: 0.8 },
            );
            drawCountryFlagOnCanvas(
              ctx,
              activeCountryCode,
              cx + sbW / 2 - 30,
              sbY + 4,
              24,
              16,
              { borderRadius: 2, borderColor: '#ffffff', borderWidth: 0.8 },
            );

            ctx.fillStyle = '#fef08a';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sbText, cx, sbY + sbH / 2);
          }

          // Monumental Wembley / Lusail-Style Structural Suspension Arch (Tiers 4–8)
          if (tier >= 4) {
            const archSpanRx = outerRx * 1.02;
            const archBaseY = bowlCenterY + 6;
            const archPeakY = Math.max(42, bowlCenterY - outerRy - 38);

            // Primary Structural Steel Truss Arch
            ctx.strokeStyle = tier >= 6 ? '#fbbf24' : '#f8fafc';
            ctx.lineWidth = tier >= 7 ? 7 : 5.5;
            ctx.beginPath();
            ctx.moveTo(cx - archSpanRx, archBaseY);
            ctx.quadraticCurveTo(cx, archPeakY, cx + archSpanRx, archBaseY);
            ctx.stroke();

            // Secondary Parallel Truss Chord
            ctx.strokeStyle =
              tier >= 6 ? '#10b981' : 'rgba(148, 163, 184, 0.85)';
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(cx - archSpanRx * 0.96, archBaseY + 6);
            ctx.quadraticCurveTo(
              cx,
              archPeakY + 18,
              cx + archSpanRx * 0.96,
              archBaseY + 6,
            );
            ctx.stroke();

            // Vertical Steel Suspension Cables dropping from Arch to Roof Canopy Ring
            ctx.strokeStyle = 'rgba(248, 250, 252, 0.45)';
            ctx.lineWidth = 1.5;
            for (let cb = -6; cb <= 6; cb++) {
              const frac = cb / 7;
              const cbx = cx + frac * archSpanRx * 0.9;
              const curveT = (frac + 1) * 0.5;
              const archY =
                (1 - curveT) * (1 - curveT) * archBaseY +
                2 * (1 - curveT) * curveT * archPeakY +
                curveT * curveT * archBaseY;
              const roofTargetY =
                bowlCenterY -
                Math.sqrt(Math.max(0, 1 - frac * frac)) * (outerRy * 0.72);
              ctx.beginPath();
              ctx.moveTo(cbx, archY);
              ctx.lineTo(cbx, roofTargetY);
              ctx.stroke();
            }
          }

          if (tier === 7) {
            // Tier 7: Sweeping Cyber Laser Beams into the night sky
            for (let lb = -3; lb <= 3; lb++) {
              const lx = cx + lb * 78;
              const sway = Math.sin(t * 2.4 + lb) * 52;
              const lGrad = ctx.createLinearGradient(
                lx,
                bowlCenterY - outerRy,
                lx + sway,
                8,
              );
              lGrad.addColorStop(0, 'rgba(16, 185, 129, 0.58)');
              lGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
              ctx.strokeStyle = lGrad;
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.moveTo(lx, bowlCenterY - outerRy * 0.85);
              ctx.lineTo(lx + sway, 8);
              ctx.stroke();
            }
          } else if (tier >= 8) {
            // Tier 8: Celebratory Stadium Fireworks bursting above the World Cathedral
            for (let fw = 0; fw < 4; fw++) {
              const fwx = cx + (fw - 1.5) * 185;
              const fwy = 46 + (fw % 2) * 20;
              const burstR = 12 + ((t * 32 + fw * 15) % 36);
              const fwAlpha = Math.max(0, 1 - burstR / 48);
              ctx.save();
              ctx.globalAlpha = fwAlpha;
              ctx.strokeStyle = fw % 2 === 0 ? '#fbbf24' : '#10b981';
              ctx.lineWidth = 2.6;
              for (let ray = 0; ray < 10; ray++) {
                const a = (ray / 10) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(fwx, fwy);
                ctx.lineTo(
                  fwx + Math.cos(a) * burstR,
                  fwy + Math.sin(a) * burstR,
                );
                ctx.stroke();
              }
              ctx.restore();
            }
          }

          // ==================================================================
          // 4 CORNER LATTICE FLOODLIGHT TOWERS & VOLUMETRIC STADIUM LIGHT CONES
          // ==================================================================
          const towerAngles = [
            Math.PI * 1.18,
            Math.PI * 1.82,
            Math.PI * 0.82,
            Math.PI * 0.18,
          ];
          towerAngles.forEach((ang, idx) => {
            const baseTx = cx + Math.cos(ang) * (outerRx * 0.95);
            const baseTy = bowlCenterY + Math.sin(ang) * (outerRy * 0.92);
            const towerH = 44 + tier * 5;
            const topTx = baseTx + (baseTx < cx ? -10 : 10);
            const topTy = Math.max(18, baseTy - towerH);

            // Steel Lattice Pylon Legs & Cross-Bracing
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(baseTx - 5, baseTy);
            ctx.lineTo(topTx - 2, topTy);
            ctx.moveTo(baseTx + 5, baseTy);
            ctx.lineTo(topTx + 2, topTy);
            ctx.stroke();

            // Multi-Lamp Rectangular Floodlight Head Frame
            const headW = 22 + tier * 1.2;
            const headH = 11;
            ctx.fillStyle = '#0f172a';
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 1.6;
            ctx.fillRect(topTx - headW / 2, topTy - headH, headW, headH);
            ctx.strokeRect(topTx - headW / 2, topTy - headH, headW, headH);

            // Glowing LED Bulbs inside Floodlight Rack
            ctx.fillStyle = '#fef08a';
            for (let b = 0; b < 4; b++) {
              const bx = topTx - headW / 2 + 3.5 + b * ((headW - 7) / 3);
              ctx.beginPath();
              ctx.arc(bx, topTy - headH / 2, 2, 0, Math.PI * 2);
              ctx.fill();
            }

            // Volumetric Stadium Light Cone onto the Emerald Pitch
            const beamGrad = ctx.createLinearGradient(
              topTx,
              topTy,
              cx,
              pitchY + pitchH / 2,
            );
            beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.22)');
            beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
            ctx.fillStyle = beamGrad;
            ctx.beginPath();
            ctx.moveTo(topTx - headW / 2, topTy);
            ctx.lineTo(topTx + headW / 2, topTy);
            ctx.lineTo(
              cx + (idx % 2 === 0 ? -24 : 24),
              pitchY + pitchH / 2 + 12,
            );
            ctx.lineTo(
              cx + (idx % 2 === 0 ? -74 : 74),
              pitchY + pitchH / 2 - 12,
            );
            ctx.closePath();
            ctx.fill();
          });

          // ==================================================================
          // FACILITY WING 1 (STAND PYRO & FLASHBULBS LV 1–5)
          // ==================================================================
          const flashCount = 8 + effStadLv * 6 + tier * 3;
          for (let fb = 0; fb < flashCount; fb++) {
            const hash = Math.sin(Math.floor(t * 10) * 17.3 + fb * 43.7);
            if (hash > 0.22) {
              const ang = ((fb * 37) % 360) * (Math.PI / 180);
              const fx = cx + Math.cos(ang) * (stadRx * 0.72);
              const fy =
                cy -
                wallHeight * 0.25 +
                Math.sin(ang) * (stadRy * 0.65);
              ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
              ctx.beginPath();
              ctx.arc(fx, fy, 2.8 + (fb % 2), 0, Math.PI * 2);
              ctx.fill();
            }
          }
          if (effStadLv >= 3 || tier >= 4) {
            for (let pf = 0; pf < effStadLv + 2; pf++) {
              const pfx = cx - 115 + pf * 44 + Math.sin(t * 3 + pf) * 8;
              const pfy =
                pitchY - 10 - ((t * 24 + pf * 9) % (18 + effStadLv * 4));
              ctx.save();
              ctx.globalAlpha = 0.38;
              ctx.fillStyle = pf % 2 === 0 ? club.primaryColor : '#f59e0b';
              ctx.beginPath();
              ctx.arc(pfx, pfy, 9 + (pf % 3) * 3, 0, Math.PI * 2);
              ctx.fill();
              ctx.restore();
            }
          }

          // ==================================================================
          // FACILITY WING 4 (ROOFTOP ANALYTICS RADAR TOWER & HD JUMBOTRON LV 1–5)
          // ==================================================================
          ctx.save();
          if (highlightedFacilityId === 'analyticsSuiteLevel') {
            ctx.shadowColor = '#f59e0b';
            ctx.shadowBlur = 20;
          }
          // Analytics Telemetry Badge Pill positioned cleanly in the upper-right sky zone
          const analyticsLabel = `📡 ANALYTICS LV.${effAnalyticsLv}/5 • +${effAnalyticsLv * 3}% COHESION`;
          fitCanvasText(ctx, analyticsLabel, 280, 11.5, 9, '900');
          const jumbotronW = Math.max(
            236,
            Math.ceil(ctx.measureText(analyticsLabel).width + 28),
          );
          const jumbotronH = 26;
          const jumbotronX = w - jumbotronW - 16;
          const jumbotronY = 12;

          ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
          ctx.strokeStyle =
            effAnalyticsLv >= 3 ? '#fbbf24' : '#10b981';
          ctx.lineWidth =
            highlightedFacilityId === 'analyticsSuiteLevel' ? 3.2 : 2.2;
          ctx.beginPath();
          ctx.roundRect(
            jumbotronX,
            jumbotronY,
            jumbotronW,
            jumbotronH,
            6,
          );
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = '#34d399';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            analyticsLabel,
            jumbotronX + jumbotronW / 2,
            jumbotronY + jumbotronH / 2,
          );

          // Rotating Rooftop Tactical Radar Dish on Right Stadium Crown
          const radarX = cx + stadRx * 0.58;
          const radarY = Math.max(30, cy - wallHeight * 0.85 - 16);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(radarX, radarY + 18);
          ctx.lineTo(radarX, radarY);
          ctx.stroke();
          const dishSweep = Math.sin(t * 3) * 9;
          ctx.beginPath();
          ctx.arc(
            radarX + dishSweep * 0.3,
            radarY - 4,
            11,
            Math.PI * 0.8,
            Math.PI * 2.2,
          );
          ctx.stroke();
          // Pulsing radar telemetry wave
          const pulseR = 6 + ((t * 20) % 22);
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - pulseR / 28);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(radarX, radarY - 8, pulseR, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          ctx.restore();

          // ==================================================================
          // OPTIONAL GHOST COMPARISON OUTLINE (CURRENT EQUIPPED STADIUM FOOTPRINT)
          // ==================================================================
          if (compareEquippedGhost && equippedStadium.id !== stadium.id) {
            const eqRx = Math.round(
              Math.min(w * 0.275, 335) + equippedStadium.tier * 20,
            );
            const eqWallH = Math.round(19 + equippedStadium.tier * 6.2);
            const eqRy = Math.round(
              h * (0.205 + equippedStadium.tier * 0.014),
            );

            ctx.save();
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2.8;
            ctx.setLineDash([10, 7]);
            ctx.beginPath();
            ctx.ellipse(
              cx,
              cy - eqWallH * 0.38,
              Math.max(16, eqRx),
              Math.max(14, eqRy + eqWallH * 0.34),
              0,
              0,
              Math.PI * 2,
            );
            ctx.stroke();
            ctx.setLineDash([]);

            const ghostLabel = `⚖️ Dashed Cyan Outline: Equipped Tier ${equippedStadium.tier} ${equippedStadium.shortName} (${equippedStadium.capacity.toLocaleString()} Cap • ${eqMeta.footprintPct}% Span)`;
            fitCanvasText(ctx, ghostLabel, 620, 11, 8.5, '900');
            const gw = Math.ceil(ctx.measureText(ghostLabel).width + 26);
            const gh = 26;
            const gx = 16;
            const gy = 12;
            ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(gx, gy, gw, gh, 6);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#7dd3fc';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(ghostLabel, gx + gw / 2, gy + gh / 2);
            ctx.restore();
          }

          // ==================================================================
          // ARCHITECTURAL SCALE RULER & FOOTPRINT SPAN OVERLAY AT BOTTOM OF CANVAS
          // ==================================================================
          const rulerY = h - 26;
          const leftEdgeX = cx - stadRx;
          const rightEdgeX = cx + stadRx;

          ctx.save();
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(leftEdgeX, rulerY - 7);
          ctx.lineTo(leftEdgeX, rulerY + 7);
          ctx.moveTo(rightEdgeX, rulerY - 7);
          ctx.lineTo(rightEdgeX, rulerY + 7);
          ctx.moveTo(leftEdgeX, rulerY);
          ctx.lineTo(rightEdgeX, rulerY);
          ctx.stroke();

          const rulerLabel = `◀ TIER ${tier}/8 ARCHITECTURAL SPAN: ${scopeMeta.footprintPct}% FOOTPRINT • ${scopeMeta.heightMeters}M ELEVATION • ${stadium.capacity.toLocaleString()} SEATS • ${scopeMeta.decksLabel.toUpperCase()} • ${scopeMeta.roofSpanLabel.toUpperCase()} ▶`;
          ctx.restore();
          drawFittedCanvasBadge(
            ctx,
            rulerLabel,
            cx,
            rulerY,
            22,
            26,
            'rgba(2, 6, 23, 0.96)',
            stadium.accentColor,
            '#fef08a',
            11.5,
            8.5,
            w - 56,
            420,
            w,
          );
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeCountryCode,
    club,
    compareEquippedGhost,
    equippedStadium,
    facilities,
    highlightedFacilityId,
    previewLevelOverride,
    sizeRef,
    stadium,
  ]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas
        ref={canvasRef}
        onClick={() => {
          if (onQuickSelectFacility) {
            onQuickSelectFacility('stadiumLevel');
          }
        }}
        className="w-full h-full block cursor-pointer"
      />
    </ModeLivePreviewFrame>
  );
}

/**
 * 12. OVERHAULED 05. STADIUM SHOWROOM & FACILITIES — FULL-THEATER 1120x480 STADIUM UPGRADE DISPLAY CANVAS
 * Dedicates ~85–90% of the entire 16:9 tab viewport to the massive `1120x480` live-animated `StadiumIncrementalHeroCanvas`,
 * with only a minimal 1-line top control bar and a toggleable `🏗️ Facilities & Specs Drawer` modal where the 4 Incremental
 * Facility Wing Upgrades (Lv 1–5), 4 Scale & Scope Comparison Progress Bars, and Architectural Blueprint Specs live cleanly!
 */
export function ClubFacilitiesUpgradePanel({
  userClub,
  facilities,
  clubCredits,
  ownedStadiumIds = ['STAD_HOMETOWN_HERITAGE'],
  equippedStadiumId = 'STAD_HOMETOWN_HERITAGE',
  onBuyOrEquipStadium,
  onUpgradeFacility,
}: {
  userClub: ClubData;
  facilities: ClubFacilitiesState;
  clubCredits: number;
  ownedStadiumIds?: BuyableStadiumId[];
  equippedStadiumId?: BuyableStadiumId;
  onBuyOrEquipStadium?: (stadium: BuyableStadiumSpec) => void;
  onUpgradeFacility: (facilityId: ClubFacilityId, cost: number) => void;
}) {
  const [spotlightTierIndex, setSpotlightTierIndex] = useState<number>(() => {
    const idx = BUYABLE_STADIUMS_CATALOG.findIndex(
      (s) => s.id === equippedStadiumId,
    );
    return idx >= 0 ? idx : 0;
  });
  // 5-Card Bottom Action Deck: 0 = Stadium Bowl, 1 = Stands, 2 = Youth Lab, 3 = Science, 4 = Analytics
  const [bottomCardIdx, setBottomCardIdx] = useState<number>(0);
  const [previewLevelOverride, setPreviewLevelOverride] = useState<
    number | null
  >(null);
  const [compareEquippedGhost, setCompareEquippedGhost] =
    useState<boolean>(true);

  const spotlightStadium =
    BUYABLE_STADIUMS_CATALOG[spotlightTierIndex] || BUYABLE_STADIUMS_CATALOG[0];
  const activeStadSpec = getBuyableStadiumSpec(equippedStadiumId);

  const spotlightMeta =
    STADIUM_ARCHITECTURAL_SCOPE_META[spotlightStadium.tier] ||
    STADIUM_ARCHITECTURAL_SCOPE_META[1];

  const isOwned =
    spotlightStadium.priceCredits === 0 ||
    ownedStadiumIds.includes(spotlightStadium.id);
  const isEquipped = equippedStadiumId === spotlightStadium.id;
  const canAfford = !isOwned && clubCredits >= spotlightStadium.priceCredits;

  const effFacilityStadLv =
    previewLevelOverride !== null
      ? previewLevelOverride
      : facilities.stadiumLevel || 1;
  const totalSpotlightGateIncome =
    spotlightStadium.gateBonusCr + effFacilityStadLv * 50;

  const activeHighlightedFacility: ClubFacilityId | null =
    bottomCardIdx === 1
      ? 'stadiumLevel'
      : bottomCardIdx === 2
        ? 'youthLabLevel'
        : bottomCardIdx === 3
          ? 'sportsScienceLevel'
          : bottomCardIdx === 4
            ? 'analyticsSuiteLevel'
            : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSpotlightTierIndex(
          (prev) =>
            (prev - 1 + BUYABLE_STADIUMS_CATALOG.length) %
            BUYABLE_STADIUMS_CATALOG.length,
        );
        gameAudio.playCrispClick();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSpotlightTierIndex(
          (prev) => (prev + 1) % BUYABLE_STADIUMS_CATALOG.length,
        );
        gameAudio.playCrispClick();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const totalFacilityTabs = 1 + CLUB_FACILITIES_CATALOG.length;
  const cycleBottomCard = (delta: number) => {
    setBottomCardIdx((c) => (c + delta + totalFacilityTabs) % totalFacilityTabs);
    gameAudio.playCrispClick();
  };

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* ROW 1: Top Selector Bar (`h-12 shrink-0` — Clean 1-Row Arena Selector, ZERO crowded 9-button strip!) */}
      <div className="min-h-[46px] bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => {
            setSpotlightTierIndex(
              (prev) =>
                (prev - 1 + BUYABLE_STADIUMS_CATALOG.length) %
                BUYABLE_STADIUMS_CATALOG.length,
            );
            gameAudio.playCrispClick();
          }}
          className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg font-black text-xs shrink-0 transition-colors">
          ◀ PREV ARENA
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <select
            aria-label="Select Stadium Tier 1 to 8"
            value={spotlightTierIndex}
            onChange={(e) => {
              setSpotlightTierIndex(Number(e.target.value));
              setBottomCardIdx(0);
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[280px] sm:min-w-[480px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs sm:text-sm font-black cursor-pointer shadow">
            {BUYABLE_STADIUMS_CATALOG.map((stad, idx) => {
              const isEq = stad.id === equippedStadiumId;
              const isOwn =
                stad.priceCredits === 0 || ownedStadiumIds.includes(stad.id);
              return (
                <option
                  key={stad.id}
                  value={idx}
                  className="bg-slate-950 text-white">
                  Tier {stad.tier}/8 • {stad.icon} {stad.name} (
                  {stad.capacity.toLocaleString()} Cap){' '}
                  {isEq
                    ? '★ Equipped'
                    : isOwn
                      ? '✓ Owned'
                      : `• ${stad.priceCredits.toLocaleString()} CR`}
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={() => {
              setCompareEquippedGhost((v) => !v);
              gameAudio.playCrispClick();
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-black border shrink-0 ${compareEquippedGhost
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
              : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}>
            🔍 Outline: {compareEquippedGhost ? 'ON' : 'OFF'}
          </button>

          <button
            type="button"
            onClick={() => {
              setPreviewLevelOverride((prev) => (prev === 5 ? null : 5));
              gameAudio.playCrispClick();
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg text-[11px] font-black border shrink-0 ${previewLevelOverride === 5
              ? 'bg-amber-400 border-white text-slate-950'
              : 'bg-slate-900 border-amber-500/40 text-amber-300'
              }`}>
            ✨ {previewLevelOverride === 5 ? 'Max Lv.5 ON' : 'Lv.5 Preview'}
          </button>

          <span className="bg-slate-900 border border-amber-500/50 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg shrink-0">
            🪙 {clubCredits.toLocaleString()} CR
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setSpotlightTierIndex(
              (prev) => (prev + 1) % BUYABLE_STADIUMS_CATALOG.length,
            );
            gameAudio.playCrispClick();
          }}
          className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs shrink-0 shadow transition-colors">
          NEXT ARENA ▶
        </button>
      </div>

      {/* ROW 2: Universal Fixed 46dvh Live Preview Stage (`StadiumIncrementalHeroCanvas` — 100% Edge-to-Edge, ZERO Black Bars!) */}
      <StadiumIncrementalHeroCanvas
        stadium={spotlightStadium}
        equippedStadium={activeStadSpec}
        club={userClub}
        country={userClub.countryCode}
        facilities={facilities}
        previewLevelOverride={previewLevelOverride}
        compareEquippedGhost={compareEquippedGhost}
        highlightedFacilityId={activeHighlightedFacility}
        onQuickSelectFacility={() => cycleBottomCard(1)}
      />

      {/* ROW 3: Bottom 1-Chunk-At-A-Time Action Deck (`◀` / `▶` cycling Stadium Bowl + 4 Facility Wings!) */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => cycleBottomCard(-1)}
            className="shrink-0 min-h-[36px] px-3.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
            ◀ PREV FEATURE
          </button>

          <select
            aria-label={`Select Stadium Bowl or Facility Upgrade Wing (1 to ${totalFacilityTabs})`}
            value={bottomCardIdx}
            onChange={(e) => {
              setBottomCardIdx(Number(e.target.value));
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] flex-1 min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
            <option value={0} className="bg-slate-950 text-white">
              1 / {totalFacilityTabs} • 🏟️ Stadium Bowl: Tier {spotlightStadium.tier}/8{' '}
              {spotlightStadium.name} ({spotlightStadium.capacity.toLocaleString()}{' '}
              Cap)
            </option>
            {CLUB_FACILITIES_CATALOG.map((fac, idx) => (
              <option
                key={fac.id}
                value={idx + 1}
                className="bg-slate-950 text-white">
                {idx + 2} / {totalFacilityTabs} • {fac.icon} {fac.title} (Lv.
                {facilities[fac.id] || 1}/5)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => cycleBottomCard(1)}
            className="shrink-0 min-h-[36px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
            NEXT FEATURE ▶
          </button>
        </div>

        {bottomCardIdx === 0 ? (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2.5 my-auto">
            <div className="min-w-0 flex-1 flex flex-col gap-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
                  {spotlightStadium.icon} Tier {spotlightStadium.tier}/8:{' '}
                  {spotlightStadium.name}
                </span>
                <span className="text-[11px] font-black bg-slate-950 border border-emerald-500/45 text-emerald-300 px-2 py-0.5 rounded">
                  +{totalSpotlightGateIncome} CR/Match Gate • +
                  {spotlightMeta.fortressOvrBonus} Fortress OVR
                </span>
              </div>
              <div className="text-xs text-slate-300 whitespace-normal break-words leading-snug">
                👥 {spotlightStadium.capacity.toLocaleString()} Seats •{' '}
                {spotlightMeta.decksLabel} • {spotlightMeta.roofSpanLabel} (
                {spotlightStadium.pitchBuffLabel})
              </div>
            </div>

            <button
              type="button"
              onClick={() => onBuyOrEquipStadium?.(spotlightStadium)}
              className={`min-h-[42px] px-4 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${isEquipped
                ? 'bg-emerald-950 border-2 border-emerald-400 text-emerald-300 cursor-default'
                : isOwned
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg'
                  : canAfford
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white shadow-lg animate-pulse'
                    : 'bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/45'
                }`}>
              {isEquipped
                ? '✅ Equipped Home Stadium'
                : isOwned
                  ? `✅ Equip ${spotlightStadium.shortName}`
                  : `💰 Buy Stadium (${spotlightStadium.priceCredits.toLocaleString()} CR)`}
            </button>
          </div>
        ) : (
          (() => {
            const fac =
              CLUB_FACILITIES_CATALOG[bottomCardIdx - 1] ||
              CLUB_FACILITIES_CATALOG[0];
            const curLevel = Math.min(5, Math.max(1, facilities[fac.id] || 1));
            const isMaxed = curLevel >= 5;
            const nextCost = isMaxed ? 0 : fac.levelCosts[curLevel] || 500;
            const canAffordFac = !isMaxed && clubCredits >= nextCost;
            return (
              <div className="bg-slate-900 border border-amber-400/50 rounded-xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2.5 my-auto">
                <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
                      {fac.icon} {fac.title}
                    </span>
                    <span className="bg-amber-400 text-slate-950 font-black text-[11px] px-2 py-0.5 rounded">
                      LEVEL {curLevel} / 5
                    </span>
                    <span className="text-xs font-black text-emerald-400">
                      {fac.effectPerLevelText(curLevel)}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300 whitespace-normal break-words leading-snug">
                    {fac.description}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={isMaxed}
                  onClick={() => onUpgradeFacility(fac.id, nextCost)}
                  className={`min-h-[42px] px-4 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all whitespace-nowrap shrink-0 ${isMaxed
                    ? 'bg-slate-800 text-emerald-300 border border-emerald-500/45 cursor-default'
                    : canAffordFac
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white shadow-lg'
                      : 'bg-slate-950 hover:bg-slate-800 text-amber-300 border border-amber-500/45'
                    }`}>
                  {isMaxed
                    ? '★ Wing Maxed (Lv.5)'
                    : `⬆️ Upgrade to Lv.${curLevel + 1}/5 (${nextCost.toLocaleString()} CR)`}
                </button>
              </div>
            );
          })()
        )}
      </div>
    </div>
  );
}

/**
 * Live 60 FPS Positional Stickman Canvas (`PlayerPositionStickmanCanvas`):
 * Renders a large, animated 60 FPS Cel-Shaded Stickman Figure of the highlighted player
 * performing their specific positional action on the pitch (GK diving/commanding the goalpost,
 * DEF executing a clean sliding interception/header shield, MID scanning and threading a glowing
 * laser pass, FWD unleashing an acrobatic bicycle/top-bins strike) wearing the club's authentic kit
 * and shirt number, with their 3 Equipped PlayStyle Badges orbiting/glowing beside them and a
 * mini-pitch radar dot highlighting their exact slot in the active formation!
 */
/**
 * Evaluates how a specific PlayStyle Badge synergizes with the active Formation & Tactical System.
 */
export function getPlayStyleSynergyMetadata(
  traitId: string | undefined,
  tacticalPhilosophy?: TacticalPhilosophyId,
  formation?: string,
): {
  bestFamilies: TacticalFamilyId[];
  bestFamiliesLabel: string;
  isDirectMatch: boolean;
  synergyTag: string;
} {
  const activeFam = resolveTacticalFamily(
    tacticalPhilosophy,
    (formation as FormationName) || '4-3-3',
  );
  const id = traitId || '';

  let bestFamilies: TacticalFamilyId[] = ['POS', 'INV'];
  if (
    [
      'FWD_GHOST_BEHIND_LINE',
      'SPEED_DEMON',
      'FWD_WHIPPED_CROSS',
      'FWD_TARGET_AERIAL_HAMMER',
      'DEF_OVERLAPPING_EXPRESS',
      'GK_LASER_DISTRIBUTION',
      'CANNON_SHOT',
      'FWD_ACROBATIC_VOLLEY',
    ].includes(id)
  ) {
    bestFamilies = ['DIR', 'PRS', 'POS'];
  } else if (
    [
      'MID_COUNTER_PRESS_TRIGGER',
      'MID_BALL_WINNING_DESTROYER',
      'MID_BOX_TO_BOX_ENGINE',
      'MID_SECOND_BALL_HUNTER',
      'DEF_RECOVERY_SPRINTER',
      'DEF_OFFSIDE_MARSHAL',
      'GK_SWEEPER_KEEPER',
      'DEF_BRUISER_CHARGE',
    ].includes(id)
  ) {
    bestFamilies = ['PRS', 'DIR'];
  } else if (
    [
      'BRICK_WALL',
      'DEF_SHOT_BLOCKER',
      'DEF_AERIAL_FORTRESS',
      'DEF_SLIDE_SURGEON',
      'DEF_MAN_MARK_LOCKDOWN',
      'DEF_SWEEPER_COVER',
      'DEF_CAPTAIN_AURA',
      'GK_CROSS_CLAIMER',
      'GK_ONE_ON_ONE_WALL',
      'GK_MAGNET_GLOVES',
      'GK_BOX_COMMANDER',
      'GK_ICE_VEIN_STOPPER',
      'PENALTY_PSYCHIC',
    ].includes(id)
  ) {
    bestFamilies = ['LOW', 'DIR', 'POS'];
  } else if (
    [
      'MID_RELATIONISM_COMBINER',
      'MID_ENGANCHE_CREATOR',
      'FWD_FLAIR_DRIBBLER',
      'FWD_FALSE_9_LINK',
      'FWD_CUT_INSIDE_WINGER',
      'FWD_FINESSE_CURLER',
      'FWD_PANENKA_CHIP_ARTIST',
      'DEF_INVERTED_PIVOT',
    ].includes(id)
  ) {
    bestFamilies = ['INV', 'POS'];
  } else {
    // TIKI_TAKA_MAESTRO, MID_DEEP_REGISTA, MID_THREAD_NEEDLE, MID_PRESS_RESISTANT_TURN,
    // MID_TEMPO_METRONOME, GK_PRESS_RESISTANT_FEET, DEF_BALL_PLAYING_QB, FWD_FOX_IN_THE_BOX, FWD_CLUTCH_90_ICON, etc.
    bestFamilies = ['POS', 'INV', 'PRS'];
  }

  const isDirectMatch = bestFamilies.includes(activeFam);
  const famLabels = bestFamilies
    .slice(0, 2)
    .map((fid) => TACTICAL_FAMILIES_CATALOG[fid]?.shortName.split(' (')[0] || fid)
    .join(' & ');

  return {
    bestFamilies,
    bestFamiliesLabel: famLabels,
    isDirectMatch,
    synergyTag: isDirectMatch
      ? `🟢 +5% Tactic Synergy Match (${TACTICAL_FAMILIES_CATALOG[activeFam]?.code})`
      : `💡 Best w/ ${famLabels}`,
  };
}

/**
 * Computes a complete Pre-Match Player Loadout & Synergy Evaluation for any member of the 22-man squad.
 */
export function evaluatePlayerPreMatchLoadout(params: {
  player: SquadPlayer;
  squadIndex: number;
  formation: string;
  tacticalPhilosophy?: TacticalPhilosophyId;
}): {
  isStarter: boolean;
  slotLabel: string;
  slotRole: PositionRole;
  isNaturalFit: boolean;
  posFitBadge: string;
  gearStats: ReturnType<typeof computePlayerGearBonuses>;
  equippedDetails: Array<{
    slotNum: 1 | 2 | 3;
    spec: ReturnType<typeof getPlayStyleTraitSpec>;
    synergy: ReturnType<typeof getPlayStyleSynergyMetadata>;
  }>;
  tacticMatchCount: number;
  synergyScorePct: number;
  effectivePlayerOvr: number;
  effectiveDeltaOvr: number;
} {
  const { player, squadIndex, formation, tacticalPhilosophy } = params;
  const slots =
    FORMATIONS[formation as keyof typeof FORMATIONS] || FORMATIONS['4-3-3'];
  const isStarter = squadIndex < 11;
  const naturalSlotIdx = Math.max(
    0,
    slots.findIndex((s) => s.role === player.position),
  );
  const assignedSlot = isStarter
    ? slots[squadIndex] || slots[0]
    : slots[naturalSlotIdx] || slots[0];
  const isNaturalFit = !isStarter || assignedSlot.role === player.position;

  const posFitBadge = isStarter
    ? isNaturalFit
      ? `🟢 100% Natural [${assignedSlot.label}]`
      : `🟡 Out-of-Pos [${player.position} in ${assignedSlot.label} • -8%]`
    : squadIndex < 16
      ? `🪑 Sub #${squadIndex - 10} [Natural ${player.position}]`
      : `🏛️ Res #${squadIndex - 15} [Natural ${player.position}]`;

  const gearStats = computePlayerGearBonuses({
    equippedShirtId: player.equippedShirtId,
    equippedBootsId: player.equippedBootsId,
    equippedAccessoryId: player.equippedAccessoryId,
    preferLongSleeve: player.preferLongSleeve,
  });

  const rawList = (
    player.playStyles || [
      ...(player.playStyleTrait ? [player.playStyleTrait] : []),
      ...(player.secondaryPlayStyleTrait ? [player.secondaryPlayStyleTrait] : []),
      ...(player.tertiaryPlayStyleTrait ? [player.tertiaryPlayStyleTrait] : []),
    ]
  ).slice(0, 3);

  const equippedDetails = ([0, 1, 2] as const).map((i) => {
    const tid = rawList[i];
    const spec = getPlayStyleTraitSpec(tid);
    const synergy = getPlayStyleSynergyMetadata(
      tid,
      tacticalPhilosophy,
      formation,
    );
    return {
      slotNum: (i + 1) as 1 | 2 | 3,
      spec,
      synergy,
    };
  });

  const equippedCount = equippedDetails.filter((d) => Boolean(d.spec)).length;
  const tacticMatchCount = equippedDetails.filter(
    (d) => Boolean(d.spec) && d.synergy.isDirectMatch,
  ).length;

  // Score out of 100%: Position Fit (40) + PlayStyles & Tactic Match (32) + Gear Loadout (13) + Fitness/Morale (15)
  const posPts = isNaturalFit ? 40 : 18;
  const stylePts = Math.min(
    32,
    equippedCount * 7 + tacticMatchCount * 5 + (equippedCount >= 1 ? 4 : 0),
  );
  const gearPts = Math.min(
    13,
    4 +
    gearStats.ovrBonus * 3 +
    (gearStats.staminaSavePct > 2 || gearStats.injuryReducePct > 0 ? 3 : 0),
  );
  const stamPts =
    (player.injuryDaysRemaining || 0) > 0
      ? 3
      : player.stamina >= 80
        ? 15
        : player.stamina >= 60
          ? 10
          : 5;
  const synergyScorePct = Math.max(
    45,
    Math.min(100, Math.round(posPts + stylePts + gearPts + stamPts)),
  );

  const rawBoostedOvr =
    player.rating +
    gearStats.ovrBonus +
    (tacticMatchCount >= 2 ? 2 : tacticMatchCount >= 1 ? 1 : 0);
  const effectivePlayerOvr = Math.max(
    50,
    Math.min(
      99,
      Math.round(rawBoostedOvr * (isStarter && !isNaturalFit ? 0.92 : 1)),
    ),
  );

  return {
    isStarter,
    slotLabel: assignedSlot.label,
    slotRole: assignedSlot.role,
    isNaturalFit,
    posFitBadge,
    gearStats,
    equippedDetails,
    tacticMatchCount,
    synergyScorePct,
    effectivePlayerOvr,
    effectiveDeltaOvr: effectivePlayerOvr - player.rating,
  };
}

export function PlayerPositionStickmanCanvas({
  player,
  slotIndex,
  squadIndex,
  formation,
  tacticalPhilosophy,
  tacticalCounterEval,
  homeSynergy,
  onSelectFormation,
  onSelectPhilosophy,
  onClickRadarSlot,
  onClickPlayStyleSlot,
  club,
  kit,
  kitVariant = 'HOME',
  compact = false,
}: {
  player: SquadPlayer;
  slotIndex: number;
  squadIndex?: number;
  formation: string;
  tacticalPhilosophy?: TacticalPhilosophyId;
  tacticalCounterEval?: TacticalCounterEvaluation;
  homeSynergy?: TeamSynergyBreakdownSpec;
  onSelectFormation?: (fmt: FormationName) => void;
  onSelectPhilosophy?: (philId: TacticalPhilosophyId) => void;
  onClickRadarSlot?: (slotIdx: number) => void;
  onClickPlayStyleSlot?: (slotNum: 1 | 2 | 3, traitId?: string) => void;
  club: ClubData;
  kit: { primary: string; secondary: string; style: KitStyle };
  kitVariant?: 'HOME' | 'AWAY';
  compact?: boolean;
}) {
  const canvasStageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const synergyOverlayRef = useRef<HTMLDivElement>(null);
  const tacticOverlayRef = useRef<HTMLDivElement>(null);
  const sizeRef = useLivePreviewSize(
    canvasStageRef,
    compact ? 420 : 1280,
    compact ? 225 : 320,
  );
  const animatedRadarDotsRef = useRef<Array<{ x: number; y: number }>>([]);
  const radarHitboxesRef = useRef<
    Array<{ slotIdx: number; screenX: number; screenY: number; radiusPx: number }>
  >([]);

  const hasLiveTacticControls =
    !compact && Boolean(onSelectFormation || onSelectPhilosophy);

  const resolvedSquadIdx = squadIndex !== undefined ? squadIndex : slotIndex;
  const activePhilSpec =
    TACTICAL_PHILOSOPHIES.find((p) => p.id === tacticalPhilosophy) ||
    TACTICAL_PHILOSOPHIES[0];
  const activeTacFamily =
    TACTICAL_FAMILIES_CATALOG[
    resolveTacticalFamily(
      activePhilSpec.id,
      (formation as FormationName) || '4-3-3',
    )
    ];

  const liveLoadoutEval = evaluatePlayerPreMatchLoadout({
    player,
    squadIndex: resolvedSquadIdx,
    formation,
    tacticalPhilosophy: activePhilSpec.id,
  });

  const fmtIdx = Math.max(
    0,
    FORMATION_LIST.indexOf((formation as FormationName) || '4-3-3'),
  );
  const philIdx = Math.max(
    0,
    TACTICAL_PHILOSOPHIES.findIndex((p) => p.id === activePhilSpec.id),
  );

  const stepFormationLive = (delta: number) => {
    if (!onSelectFormation) return;
    const nextFmt =
      FORMATION_LIST[
      (fmtIdx + delta + FORMATION_LIST.length) % FORMATION_LIST.length
      ];
    onSelectFormation(nextFmt);
  };

  const stepPhilosophyLive = (delta: number) => {
    if (!onSelectPhilosophy) return;
    const nextPhil =
      TACTICAL_PHILOSOPHIES[
      (philIdx + delta + TACTICAL_PHILOSOPHIES.length) %
      TACTICAL_PHILOSOPHIES.length
      ];
    onSelectPhilosophy(nextPhil.id);
  };

  useEffect(() => {
    let rafId = 0;
    let lastMs = performance.now();
    const renderFrame = (nowMs: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (nowMs - lastMs) * 0.001));
      lastMs = nowMs;
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const isNarrowStage = !compact && sizeRef.current.width < 768;
          const { w, h, scale } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            compact ? 250 : isNarrowStage ? 260 : 340,
            compact ? 380 : isNarrowStage ? 640 : 920,
          );
          const t = nowMs * 0.001;

          const loadoutEval = evaluatePlayerPreMatchLoadout({
            player,
            squadIndex: resolvedSquadIdx,
            formation,
            tacticalPhilosophy: activePhilSpec.id,
          });

          // Edge-to-Edge Stadium Floodlight Sky & Turf Floor
          const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
          bgGrad.addColorStop(0, '#020617');
          bgGrad.addColorStop(0.64, '#091526');
          bgGrad.addColorStop(1, '#064e3b');
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, w, h);

          if (!compact) {
            [w * 0.2, w * 0.5, w * 0.78].forEach((lx, idx) => {
              const sway = Math.sin(t * 2 + idx) * 26;
              const beam = ctx.createLinearGradient(lx, 0, lx + sway, h * 0.84);
              beam.addColorStop(
                0,
                idx === 1 ? `${club.primaryColor}38` : 'rgba(16, 185, 129, 0.20)',
              );
              beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(lx - 16, 0);
              ctx.lineTo(lx + 16, 0);
              ctx.lineTo(lx + sway + 92, h * 0.84);
              ctx.lineTo(lx + sway - 92, h * 0.84);
              ctx.closePath();
              ctx.fill();
            });
          }

          const turfY = compact ? h - 66 : h - 72;
          for (let i = 0; i < 18; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 18) * i, turfY, w / 18 + 1, h - turfY);
          }
          ctx.strokeStyle = 'rgba(255,255,255,0.82)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(0, turfY + 2);
          ctx.lineTo(w, turfY + 2);
          ctx.stroke();

          const pos = player.position;
          const cx = compact ? w * 0.52 : isNarrowStage ? w * 0.48 : w * 0.62;
          const cy = turfY - 22;

          if (pos === 'GK') {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 3.2;
            ctx.strokeRect(cx - 68, cy - 84, 136, 100);
          } else if (pos === 'MID') {
            ctx.save();
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 3;
            ctx.setLineDash([7, 5]);
            ctx.beginPath();
            ctx.moveTo(cx + 16, cy + 14);
            ctx.lineTo(cx + 125, cy - 14 + Math.sin(t * 4) * 14);
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          } else if (pos === 'FWD') {
            const tx = cx + 112;
            const ty = cy - 52;
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.arc(tx, ty, Math.max(4, 14 + Math.sin(t * 8) * 2), 0, Math.PI * 2);
            ctx.stroke();
          }

          // Measure HTML Overlays so Coach & 11-Dot Formation Radar NEVER overlap them!
          const safeScale = Math.max(0.35, scale || 1);
          const isDesktopOverlayActive = !compact && !isNarrowStage;
          const domLeftH = isDesktopOverlayActive
            ? synergyOverlayRef.current?.offsetHeight || 138
            : 0;
          const leftOverlayBottomLogical = isDesktopOverlayActive
            ? Math.ceil((domLeftH + 12) / safeScale)
            : 0;

          // Left Widescreen Zone: Touchline Coach (Positioned cleanly clear of the Enlarged HTML Synergy Card!)
          if (!compact) {
            const coachColX = isNarrowStage
              ? Math.max(68, w * 0.16)
              : leftOverlayBottomLogical > turfY - 86
                ? w * 0.44
                : Math.max(115, w * 0.22);
            const coachScale = isNarrowStage ? 1.56 : 1.68;
            ctx.save();
            ctx.translate(coachColX, turfY - Math.round(27 * coachScale));
            ctx.scale(coachScale, coachScale);
            drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, 1, '', {
              hideNameplate: true,
              hideSpeechBubble: true,
            });
            ctx.restore();
            drawWrappedOutlinedLabel(
              ctx,
              `COACH • ${club.coach.name.toUpperCase()}`,
              coachColX,
              turfY + 34,
              isNarrowStage ? w * 0.27 : w * 0.15,
              10.5,
              '#FFFFFF',
              2,
            );
          }

          // Center Hero Positional Stickman
          drawMatchStickmanPlayer(ctx, {
            x: cx + (pos === 'GK' ? Math.sin(t * 4.5) * 16 : 0),
            y: compact ? turfY - 14 : turfY - 15,
            vx: 45,
            animTime: t,
            countryCode: club.countryCode,
            kitVariant,
            shirtNumber: player.shirtNumber,
            displayName: player.shortName,
            positionLabel: pos,
            isGK: pos === 'GK',
            isBallOwner: true,
            isCustomLegend: Boolean(player.isCustomLegend),
            stamina: player.stamina,
            poseOverride:
              pos === 'GK'
                ? Math.sin(t * 3.5) > 0.55
                  ? 'GK_DIVE'
                  : 'RUN'
                : pos === 'FWD' || pos === 'MID'
                  ? Math.sin(t * 4.5) > 0.45
                    ? 'KICK'
                    : 'RUN'
                  : Math.sin(t * 4) > 0.65
                    ? 'SLIDE'
                    : 'RUN',
            scale: compact ? 1.88 : isNarrowStage ? 1.98 : 2.18,
            equippedShirtId: player.equippedShirtId,
            equippedBootsId: player.equippedBootsId,
            equippedAccessoryId: player.equippedAccessoryId,
            preferLongSleeve: player.preferLongSleeve,
            hideLabel: true,
          });

          const ballX =
            pos === 'GK'
              ? cx + Math.sin(t * 4.5) * 30
              : cx + 30 + Math.abs(Math.sin(t * 6)) * 26;
          const ballY =
            pos === 'GK'
              ? cy - 30 - Math.abs(Math.cos(t * 4.5)) * 20
              : pos === 'FWD'
                ? cy - 8 - Math.abs(Math.sin(t * 6)) * 26
                : cy + 15;
          drawMatchBallCanvas(
            ctx,
            ballX,
            ballY,
            compact ? 7 : 9.2,
            t * 12,
            MATCH_BALL_CATALOG[0],
            220,
            -40,
          );

          // Right-Side Coordinates (Dynamically measured from Formation & Tactic Switcher when overlaid on desktop!)
          const domOverlayW = isDesktopOverlayActive
            ? tacticOverlayRef.current?.offsetWidth || 440
            : 260;
          const domOverlayH = isDesktopOverlayActive
            ? tacticOverlayRef.current?.offsetHeight || 90
            : 0;
          const overlayLogicalW =
            hasLiveTacticControls && isDesktopOverlayActive
              ? Math.ceil((domOverlayW + 8) / safeScale)
              : Math.min(250, w * 0.3);
          const overlayLogicalH =
            hasLiveTacticControls && isDesktopOverlayActive
              ? Math.ceil((domOverlayH + 14) / safeScale)
              : 16;

          const radarW = compact
            ? 104
            : isNarrowStage
              ? Math.min(205, Math.round(w * 0.31))
              : Math.min(
                Math.max(196, Math.round(overlayLogicalW * 0.62)),
                Math.round(w * 0.22),
              );
          const radarX = w - radarW - (compact ? 12 : 16);
          const radarY = compact ? 14 : isNarrowStage ? 16 : overlayLogicalH;
          const radarH = compact
            ? 68
            : isNarrowStage
              ? Math.max(82, Math.min(126, turfY - 38))
              : Math.max(66, Math.min(114, turfY - radarY - 26));

          // ==================================================================
          // RIGHT SIDE: LIVE ANIMATED 11-DOT TACTICAL FORMATION SLOT RADAR
          // ==================================================================
          ctx.fillStyle = 'rgba(6, 78, 59, 0.95)';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(radarX, radarY, radarW, radarH, 10);
          ctx.fill();
          ctx.stroke();

          // Mini-pitch center line, center circle & penalty boxes
          ctx.strokeStyle = 'rgba(255,255,255,0.38)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(radarX + radarW / 2, radarY);
          ctx.lineTo(radarX + radarW / 2, radarY + radarH);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(
            radarX + radarW / 2,
            radarY + radarH / 2,
            Math.max(6, radarH * 0.16),
            0,
            Math.PI * 2,
          );
          ctx.stroke();

          const slots =
            FORMATIONS[formation as keyof typeof FORMATIONS] ||
            FORMATIONS['4-3-3'];
          if (animatedRadarDotsRef.current.length !== slots.length) {
            animatedRadarDotsRef.current = slots.map((s) => ({
              x: s.x,
              y: s.y,
            }));
          }

          const nextHitboxes: Array<{
            slotIdx: number;
            screenX: number;
            screenY: number;
            radiusPx: number;
          }> = [];
          const lerpRate = Math.min(1, dt * 11);

          slots.forEach((sl, sIdx) => {
            const curDot = animatedRadarDotsRef.current[sIdx] || {
              x: sl.x,
              y: sl.y,
            };
            curDot.x += (sl.x - curDot.x) * lerpRate;
            curDot.y += (sl.y - curDot.y) * lerpRate;
            animatedRadarDotsRef.current[sIdx] = curDot;

            const dx = radarX + 14 + curDot.x * (radarW - 28);
            const dy = radarY + 13 + curDot.y * (radarH - 26);
            const isCurrent =
              loadoutEval.isStarter && sIdx === slotIndex;
            const isMatchingBenchRole =
              !loadoutEval.isStarter && sl.role === player.position;

            ctx.fillStyle = isCurrent
              ? loadoutEval.isNaturalFit
                ? '#f59e0b'
                : '#fb7185'
              : isMatchingBenchRole
                ? '#34d399'
                : 'rgba(255,255,255,0.58)';
            const dotR = Math.max(
              2,
              isCurrent
                ? (compact ? 5 : 6.8) + Math.sin(t * 8) * 1.2
                : compact
                  ? 2.4
                  : 3.8,
            );
            ctx.beginPath();
            ctx.arc(dx, dy, dotR, 0, Math.PI * 2);
            ctx.fill();

            if (isCurrent) {
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 2;
              ctx.stroke();
              if (!compact) {
                ctx.font = `900 8.5px ${CANVAS_UNICODE_FONT_FAMILY}`;
                ctx.fillStyle = '#fef08a';
                ctx.strokeStyle = '#020617';
                ctx.lineWidth = 2.5;
                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                ctx.strokeText(sl.label, dx, dy - dotR - 2);
                ctx.fillText(sl.label, dx, dy - dotR - 2);
              }
            }

            nextHitboxes.push({
              slotIdx: sIdx,
              screenX: dx * safeScale,
              screenY: dy * safeScale,
              radiusPx: Math.max(14, (dotR + 8) * safeScale),
            });
          });
          radarHitboxesRef.current = nextHitboxes;

          if (!compact) {
            const radarCaption = loadoutEval.isStarter
              ? loadoutEval.isNaturalFit
                ? `📐 ${formation} • 🟢 100% NATURAL [${loadoutEval.slotLabel}]`
                : `📐 ${formation} • 🟡 ${pos} IN ${loadoutEval.slotLabel} (-8%)`
              : `📐 ${formation} • 🎯 GREEN DOTS = ${pos} SLOTS`;
            drawWrappedOutlinedLabel(
              ctx,
              radarCaption,
              radarX + radarW / 2,
              radarY + radarH + 8,
              radarW + 10,
              9.5,
              loadoutEval.isNaturalFit ? '#A7F3D0' : '#FDE68A',
              1,
            );
          }

          const gearTag =
            loadoutEval.gearStats.ovrBonus > 0
              ? ` • +${loadoutEval.gearStats.ovrBonus} GEAR`
              : '';
          const plateText = `#${player.shirtNumber} ${player.fullName.toUpperCase()} • ${loadoutEval.slotLabel || pos} • ${loadoutEval.effectivePlayerOvr} EFF OVR${gearTag} • ${Math.round(player.stamina)}% STAM`;
          drawWrappedOutlinedLabel(
            ctx,
            plateText,
            cx,
            compact ? turfY + 34 : turfY + 36,
            compact ? w - 24 : isNarrowStage ? w * 0.34 : w * 0.27,
            compact ? 9.6 : 11,
            '#FFFFFF',
            2,
          );
        }
      }
      rafId = requestAnimationFrame(renderFrame);
    };
    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [
    activePhilSpec.id,
    activeTacFamily.code,
    club,
    compact,
    formation,
    hasLiveTacticControls,
    homeSynergy,
    kit,
    kitVariant,
    player,
    resolvedSquadIdx,
    sizeRef,
    slotIndex,
    tacticalCounterEval,
  ]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!onClickRadarSlot || compact) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    let closestSlot = -1;
    let bestDist = Infinity;
    for (const hb of radarHitboxesRef.current) {
      const d = Math.hypot(clickX - hb.screenX, clickY - hb.screenY);
      if (d <= hb.radiusPx && d < bestDist) {
        bestDist = d;
        closestSlot = hb.slotIdx;
      }
    }
    if (closestSlot >= 0) {
      onClickRadarSlot(closestSlot);
    }
  };

  if (compact) {
    const compactTraits = (player.playStyles || []).slice(0, 3);
    const slotBorderClasses = [
      'border-emerald-400/80 text-emerald-200',
      'border-amber-400/80 text-amber-200',
      'border-sky-400/80 text-sky-200',
    ];
    return (
      <div
        ref={canvasStageRef}
        className="w-full h-48 sm:h-52 rounded-xl overflow-hidden border-2 border-emerald-500/60 bg-slate-950 shadow-inner relative">
        <canvas ref={canvasRef} className="w-full h-full block" />
        {compactTraits.length > 0 && (
          <div className="absolute top-2 left-2 z-10 flex flex-col gap-1 max-w-[58%] pointer-events-none">
            {compactTraits.map((tid, idx) => {
              const spec = getPlayStyleTraitSpec(tid);
              if (!spec) return null;
              return (
                <div
                  key={tid}
                  className={`bg-slate-950/95 border rounded-lg px-2 py-0.5 text-xs font-extrabold shadow truncate ${slotBorderClasses[idx] || slotBorderClasses[0]
                    }`}>
                  S{idx + 1} {spec.icon} {spec.shortLabel}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  const effDeltaStr =
    liveLoadoutEval.effectiveDeltaOvr >= 0
      ? `+${liveLoadoutEval.effectiveDeltaOvr}`
      : `${liveLoadoutEval.effectiveDeltaOvr}`;

  const posBadgePill = liveLoadoutEval.isStarter
    ? liveLoadoutEval.isNaturalFit
      ? `🟢 100% [${liveLoadoutEval.slotLabel}]`
      : `🟡 ${player.position}➔${liveLoadoutEval.slotLabel} (-8%)`
    : `🪑 ${player.position} SUB`;

  const slotPillStyles = [
    {
      pillBg: 'bg-emerald-400 text-slate-950',
      rowBorder: 'border-emerald-500/50',
    },
    {
      pillBg: 'bg-amber-400 text-slate-950',
      rowBorder: 'border-amber-500/50',
    },
    {
      pillBg: 'bg-sky-400 text-slate-950',
      rowBorder: 'border-sky-500/50',
    },
  ];

  return (
    <ModeLivePreviewFrame className="h-auto md:h-[46dvh] min-h-0 md:min-h-[315px] max-h-none md:max-h-[470px] flex flex-col">
      {/* Mobile-First Top HUD Cards (Stacked Full-Width on Mobile Phones for 100% Crisp Readability; Overlaid Top-Left & Top-Right on Desktop Widescreen!) */}
      <div className="flex flex-col gap-2 p-2.5 bg-slate-950/95 border-b border-emerald-500/35 md:p-0 md:bg-transparent md:border-b-0 shrink-0">
        {/* ENLARGED UPPER-LEFT SYNERGY & EQUIPPED PLAYSTYLES CARD (Razor-Sharp 13px–15px HTML Typography + 2-Line Slot Layout!) */}
        <div
          ref={synergyOverlayRef}
          onClick={(e) => e.stopPropagation()}
          className={`w-full md:w-[40%] lg:w-[39%] md:max-w-[480px] md:absolute md:top-2 md:left-2.5 md:z-20 bg-slate-950 border-2 ${liveLoadoutEval.isNaturalFit
            ? 'border-emerald-500/75'
            : 'border-amber-400/80'
            } rounded-xl p-2.5 md:p-2 shadow-2xl flex flex-col gap-1.5 md:gap-1 pointer-events-auto`}>
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-1.5 pb-1 border-b border-emerald-500/30">
            <div className="flex items-center gap-1.5 min-w-0">
              <CountryFlag country={club.countryCode} size={18} />
              <span className="text-sm sm:text-[15px] md:text-sm font-black text-amber-300 leading-snug">
                ⚡ SYNERGY {liveLoadoutEval.synergyScorePct}% (
                {liveLoadoutEval.effectivePlayerOvr} EFF OVR [{effDeltaStr}])
              </span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-md text-xs sm:text-[13px] md:text-xs font-black border shrink-0 ${liveLoadoutEval.isNaturalFit
                ? 'bg-emerald-950 border-emerald-400/60 text-emerald-300'
                : 'bg-amber-950 border-amber-400/60 text-amber-300'
                }`}>
              {posBadgePill}
            </span>
          </div>

          {/* 3 PlayStyle Slots (S1, S2, S3) — Split Cleanly Into 2 Crisp, Mobile-Readable Lines When Equipped */}
          <div className="flex flex-col gap-1.5 md:gap-1">
            {liveLoadoutEval.equippedDetails.map((item, idx) => {
              const st = slotPillStyles[idx] || slotPillStyles[0];
              if (item.spec) {
                return (
                  <button
                    key={item.slotNum}
                    type="button"
                    onClick={() =>
                      onClickPlayStyleSlot?.(item.slotNum, item.spec?.id)
                    }
                    className={`w-full min-h-[48px] md:min-h-[38px] text-left rounded-lg bg-slate-900/95 hover:bg-slate-800 border ${st.rowBorder} px-2.5 py-1.5 md:py-1 flex flex-col justify-center gap-0.5 transition-colors`}>
                    {/* Line 1: [S1] Icon ShortLabel + ★ POS SYNERGY */}
                    <div className="w-full flex flex-wrap items-center justify-between gap-1.5 text-xs sm:text-sm md:text-[13px] font-extrabold text-white leading-snug">
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[11px] font-black leading-none shrink-0 ${st.pillBg}`}>
                          S{item.slotNum}
                        </span>
                        <span className="truncate">
                          {item.spec.icon} {item.spec.shortLabel}
                        </span>
                      </span>
                      {item.synergy.isDirectMatch ? (
                        <span className="text-xs font-black text-amber-300 shrink-0">
                          ★ {activeTacFamily.code} SYNERGY
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-slate-400 shrink-0">
                          {item.spec.position}
                        </span>
                      )}
                    </div>
                    {/* Line 2: Full Stat Effect Description */}
                    <div className="text-xs sm:text-[13px] md:text-xs text-emerald-300 font-semibold leading-snug break-words">
                      {item.spec.description}
                    </div>
                  </button>
                );
              }

              return (
                <button
                  key={item.slotNum}
                  type="button"
                  onClick={() => onClickPlayStyleSlot?.(item.slotNum)}
                  className="w-full min-h-[48px] md:min-h-[34px] text-left rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-dashed border-slate-600 hover:border-amber-400 px-2.5 py-1.5 md:py-1 flex items-center justify-between gap-2 text-xs sm:text-[13px] md:text-xs font-bold text-slate-300 hover:text-amber-300 transition-colors">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 text-[11px] font-black leading-none">
                      S{item.slotNum}
                    </span>
                    <span>
                      + Slot {item.slotNum} Open — Equip Below (+1 OVR)
                    </span>
                  </span>
                  <span className="text-xs font-black text-amber-300 shrink-0">
                    150 CR
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expanded Right-Side Formation & Tactical System Display Zone */}
        {hasLiveTacticControls && (
          <div
            ref={tacticOverlayRef}
            onClick={(e) => e.stopPropagation()}
            className="w-full md:w-[40%] lg:w-[38%] md:max-w-[470px] md:absolute md:top-2 md:right-2.5 md:z-20 flex flex-col gap-1.5 bg-slate-950 border-2 border-emerald-500/70 rounded-xl p-2.5 md:p-2 shadow-2xl pointer-events-auto">
            <div className="flex items-center justify-between gap-2 px-0.5 text-xs sm:text-sm md:text-[13px] font-black uppercase tracking-wide text-emerald-300 leading-tight">
              <span>📐 Active Formation &amp; Tactical System</span>
              <span className="text-amber-300 shrink-0">
                {tacticalCounterEval?.verdict === 'HARD_COUNTER_ADVANTAGE'
                  ? '🔥 +18% Counter'
                  : `Team ${homeSynergy?.effectiveMatchOvr || club.baseOvr} OVR`}
              </span>
            </div>

            {onSelectFormation && (
              <div className="flex items-center justify-between gap-1.5">
                <button
                  type="button"
                  onClick={() => stepFormationLive(-1)}
                  title="Previous Formation"
                  aria-label="Previous Formation"
                  className="min-w-[48px] min-h-[48px] md:min-w-[32px] md:min-h-[32px] md:h-8 md:w-8 shrink-0 rounded-lg bg-slate-900 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/50 font-black text-xs flex items-center justify-center transition-colors">
                  ◀
                </button>

                <select
                  aria-label="Live Preview Formation Switcher (1 to 20)"
                  value={formation}
                  onChange={(e) =>
                    onSelectFormation(e.target.value as FormationName)
                  }
                  className="min-h-[48px] md:min-h-[32px] md:h-8 flex-1 min-w-0 pl-2.5 pr-7 rounded-lg bg-emerald-500 text-slate-950 border border-white font-black text-xs sm:text-sm md:text-[13px] leading-snug cursor-pointer shadow">
                  {FORMATION_LIST.map((f, idx) => {
                    const rawTitle = FORMATION_DESCRIPTIONS[f]?.title || '';
                    const cleanTitle = rawTitle.startsWith(f)
                      ? rawTitle.slice(f.length).trim()
                      : rawTitle;
                    return (
                      <option
                        key={f}
                        value={f}
                        className="bg-slate-950 text-white">
                        📐 #{idx + 1}/{FORMATION_LIST.length} • {f} — {cleanTitle}
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={() => stepFormationLive(1)}
                  title="Next Formation"
                  aria-label="Next Formation"
                  className="min-w-[48px] min-h-[48px] md:min-w-[32px] md:min-h-[32px] md:h-8 md:w-8 shrink-0 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-emerald-200 font-black text-xs flex items-center justify-center shadow transition-colors">
                  ▶
                </button>
              </div>
            )}

            {onSelectPhilosophy && (
              <div className="flex items-center justify-between gap-1.5">
                <button
                  type="button"
                  onClick={() => stepPhilosophyLive(-1)}
                  title="Previous Tactical System"
                  aria-label="Previous Tactical System"
                  className="min-w-[48px] min-h-[48px] md:min-w-[32px] md:min-h-[32px] md:h-8 md:w-8 shrink-0 rounded-lg bg-slate-900 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/50 font-black text-xs flex items-center justify-center transition-colors">
                  ◀
                </button>

                <select
                  aria-label="Live Preview Tactical System Switcher (1 to 32)"
                  value={activePhilSpec.id}
                  onChange={(e) =>
                    onSelectPhilosophy(e.target.value as TacticalPhilosophyId)
                  }
                  className="min-h-[48px] md:min-h-[32px] md:h-8 flex-1 min-w-0 pl-2.5 pr-7 rounded-lg bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-400/65 font-black text-xs sm:text-sm md:text-[13px] leading-snug cursor-pointer">
                  {TACTICAL_PHILOSOPHIES.map((p) => {
                    const fam = resolveTacticalFamily(
                      p.id,
                      p.recommendedFormation,
                    );
                    return (
                      <option
                        key={p.id}
                        value={p.id}
                        className="bg-slate-950 text-white">
                        🧠 #{p.number}/32 • [{fam}] {p.shortName} (
                        {p.recommendedFormation})
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  onClick={() => stepPhilosophyLive(1)}
                  title="Next Tactical System"
                  aria-label="Next Tactical System"
                  className="min-w-[48px] min-h-[48px] md:min-w-[32px] md:min-h-[32px] md:h-8 md:w-8 shrink-0 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 border border-amber-200 font-black text-xs flex items-center justify-center shadow transition-colors">
                  ▶
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Live 60 FPS Stickman + Coach + 11-Dot Tactical Radar Stage */}
      <div
        ref={canvasStageRef}
        className="w-full h-[230px] sm:h-[260px] md:h-full md:flex-1 min-h-0 relative">
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          className={`w-full h-full block ${onClickRadarSlot ? 'cursor-pointer' : ''}`}
        />
      </div>
    </ModeLivePreviewFrame>
  );
}

/**
 * 13. 50 POSITIONAL PLAYSTYLE BADGES BROWSER & 3-SLOT EQUIP MODAL — SINGLE-PLAYSTYLE SPOTLIGHT CAROUSEL
 * Features a Live 60 FPS Stickman PlayStyle Demo Canvas showing a stickman actively demonstrating that exact trait!
 */
export function PlayStyle50CatalogModal({
  selectedPlayer,
  clubCredits,
  formation = '4-3-3',
  tacticalPhilosophy,
  onEquipPlayStyle,
  onClose,
}: {
  selectedPlayer: SquadPlayer;
  clubCredits: number;
  formation?: string;
  tacticalPhilosophy?: TacticalPhilosophyId;
  onEquipPlayStyle: (traitId: string, slotIndex: 0 | 1 | 2) => void;
  onClose: () => void;
}) {
  const [posFilter, setPosFilter] = useState<PositionRole | 'ALL'>(
    selectedPlayer.position,
  );
  const [traitIdx, setTraitIdx] = useState<number>(0);

  const filteredBadges = getPositionalPlayStyles(posFilter);
  const safeIdx = traitIdx % Math.max(1, filteredBadges.length);
  const activeBadge = filteredBadges[safeIdx] || PLAYSTYLE_TRAITS_CATALOG[0];

  const equippedList = selectedPlayer.playStyles || [
    ...(selectedPlayer.playStyleTrait ? [selectedPlayer.playStyleTrait] : []),
    ...(selectedPlayer.secondaryPlayStyleTrait
      ? [selectedPlayer.secondaryPlayStyleTrait]
      : []),
    ...(selectedPlayer.tertiaryPlayStyleTrait
      ? [selectedPlayer.tertiaryPlayStyleTrait]
      : []),
  ];

  const isSlot1 = equippedList[0] === activeBadge.id;
  const isSlot2 = equippedList[1] === activeBadge.id;
  const isSlot3 = equippedList[2] === activeBadge.id;

  const demoPlayer: SquadPlayer = {
    ...selectedPlayer,
    position: activeBadge.position,
    playStyles: [activeBadge.id],
    playStyleTrait: activeBadge.id,
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="50 Positional PlayStyle Badges Catalog"
      data-playground-modal="true"
      className="fixed inset-0 z-[1090] bg-slate-950 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center px-8 py-2 sm:p-3">
        <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:h-[95dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col justify-start gap-2.5 md:overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div>
              <div className="text-xs font-black uppercase tracking-widest text-emerald-400">
                50 POSITIONAL PLAYSTYLE BADGES • SPECIALIST TRAIT CATALOG
              </div>
              <h2 className="text-base sm:text-xl font-black text-slate-50">
                EQUIP 3 PLAYSTYLES FOR #{selectedPlayer.shirtNumber}{' '}
                {selectedPlayer.fullName} ({selectedPlayer.position} •{' '}
                {selectedPlayer.rating} OVR)
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/15 border border-amber-500/40 text-amber-400 font-black text-xs px-3 py-1.5 rounded-lg">
                Treasury: {clubCredits} CR (150 CR / New Slot)
              </span>
              <button
                type="button"
                onClick={onClose}
                className="min-w-[48px] min-h-[48px] md:min-h-[38px] px-3.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black text-xs">
                ✕ Close
              </button>
            </div>
          </div>

          {/* Currently Equipped 3 PlayStyle Slots Single-Row Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-slate-950 border border-emerald-500/40 rounded-xl p-2">
            {[
              { slot: 0 as const, title: 'Slot 1: Primary Signature' },
              { slot: 1 as const, title: 'Slot 2: Secondary Tactical' },
              { slot: 2 as const, title: 'Slot 3: Mastery Specialist' },
            ].map((s) => {
              const tSpec = getPlayStyleTraitSpec(equippedList[s.slot]);
              return (
                <div
                  key={s.slot}
                  className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black text-amber-400 uppercase whitespace-nowrap">
                    {s.title}
                  </span>
                  {tSpec ? (
                    <span className="text-xs sm:text-sm font-black text-emerald-400 truncate">
                      {tSpec.icon} #{tSpec.number} {tSpec.shortLabel}
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400 italic">Empty</span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Position Filter Tabs + Quick Jump Dropdown */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'ALL', label: 'ALL (50)' },
                  { id: 'GK', label: '🧤 GK (10)' },
                  { id: 'DEF', label: '🛡️ DEF (13)' },
                  { id: 'MID', label: '🧭 MID (14)' },
                  { id: 'FWD', label: '🚀 FWD (13)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setPosFilter(tab.id);
                    setTraitIdx(0);
                    gameAudio.playCrispClick();
                  }}
                  className={`min-w-[48px] min-h-[48px] md:min-h-[36px] px-3 py-1 rounded-xl text-xs font-black border transition-colors ${posFilter === tab.id
                    ? 'bg-emerald-500 border-slate-50 text-slate-950'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}>
                  {tab.label}
                </button>
              ))}
            </div>

            <select
              aria-label="Quick Jump PlayStyle Trait"
              value={activeBadge.id}
              onChange={(e) => {
                const idx = filteredBadges.findIndex(
                  (b) => b.id === e.target.value,
                );
                if (idx >= 0) setTraitIdx(idx);
                gameAudio.playCrispClick();
              }}
              className="min-h-[48px] md:min-h-[36px] w-auto min-w-[240px] sm:min-w-[380px] max-w-full pl-3 pr-8 py-1 leading-normal bg-slate-950 text-amber-300 border border-amber-500/40 rounded-lg text-xs sm:text-sm font-black cursor-pointer">
              {filteredBadges.map((b) => (
                <option key={b.id} value={b.id} className="bg-slate-950 text-white">
                  #{b.number}/50 [{b.position}]: {b.icon} {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Single-PlayStyle Spotlight Stage: Live 60 FPS Stickman Demo + 1-Click Equip into Slot 1/2/3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 bg-slate-950 border-2 border-amber-400/70 rounded-2xl p-3.5 items-center shadow-xl">
            <div className="md:col-span-5">
              <PlayerPositionStickmanCanvas
                player={demoPlayer}
                slotIndex={
                  activeBadge.position === 'GK'
                    ? 0
                    : activeBadge.position === 'DEF'
                      ? 2
                      : activeBadge.position === 'MID'
                        ? 7
                        : 9
                }
                formation="4-3-3"
                club={ALL_WORLD_NATION_SUPER_CLUBS[0]}
                kit={{
                  primary: '#10b981',
                  secondary: '#fbbf24',
                  style: 'STRIPES',
                }}
                compact
              />
            </div>

            <div className="md:col-span-7 flex flex-col justify-start gap-3">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setTraitIdx(
                      (i) =>
                        (i - 1 + filteredBadges.length) % filteredBadges.length,
                    );
                    gameAudio.playCrispClick();
                  }}
                  className="min-w-[48px] min-h-[48px] md:min-h-[38px] px-3 py-1 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl font-black text-xs whitespace-nowrap">
                  ◀ PREV TRAIT ({safeIdx + 1}/{filteredBadges.length})
                </button>
                <span className="text-xs font-black bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded uppercase">
                  TRAIT #{activeBadge.number}/50 • {activeBadge.position}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTraitIdx((i) => (i + 1) % filteredBadges.length);
                    gameAudio.playCrispClick();
                  }}
                  className="min-w-[48px] min-h-[48px] md:min-h-[38px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow">
                  NEXT TRAIT ▶
                </button>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col gap-1.5">
                <div className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  {activeBadge.icon} #{activeBadge.number} {activeBadge.name} —{' '}
                  <span className="text-emerald-400">
                    {activeBadge.description}
                  </span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-amber-300 leading-snug">
                  {
                    getPlayStyleSynergyMetadata(
                      activeBadge.id,
                      tacticalPhilosophy,
                      formation,
                    ).synergyTag
                  }{' '}
                  • Recommended Position: {activeBadge.position}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onEquipPlayStyle(activeBadge.id, 0)}
                  className={`min-w-[48px] min-h-[48px] md:min-h-[40px] px-3 py-1.5 font-black text-xs rounded-xl shadow ${isSlot1
                    ? 'bg-emerald-400 text-slate-950 border-2 border-white'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950'
                    }`}>
                  {isSlot1 ? '✓ Equipped in Slot 1' : 'Equip [Slot 1]'}
                </button>
                <button
                  type="button"
                  onClick={() => onEquipPlayStyle(activeBadge.id, 1)}
                  className={`min-w-[48px] min-h-[48px] md:min-h-[40px] px-3 py-1.5 font-black text-xs rounded-xl shadow ${isSlot2
                    ? 'bg-amber-400 text-slate-950 border-2 border-white'
                    : 'bg-amber-500 hover:bg-amber-400 text-slate-950'
                    }`}>
                  {isSlot2 ? '✓ Equipped in Slot 2' : 'Equip [Slot 2]'}
                </button>
                <button
                  type="button"
                  onClick={() => onEquipPlayStyle(activeBadge.id, 2)}
                  className={`min-w-[48px] min-h-[48px] md:min-h-[40px] px-3 py-1.5 font-black text-xs rounded-xl shadow ${isSlot3
                    ? 'bg-emerald-300 text-slate-950 border-2 border-white'
                    : 'bg-slate-800 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/40'
                    }`}>
                  {isSlot3 ? '✓ Equipped in Slot 3' : 'Equip [Slot 3]'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 14. INTERACTIVE 10-SLIDE FEATURE DEMONSTRATION CAROUSEL INSIDE "HOW TO PLAY / (? RULES)" MODAL
 * Updated with all 10 latest Single-Item Spotlight Carousel & 60 FPS Stickman Animation features!
 */
export function HowToPlayCarouselModal({
  userClub,
  onClose,
}: {
  userClub: ClubData;
  onClose: () => void;
}) {
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [bulletIdx, setBulletIdx] = useState<number>(0);
  const TOTAL_SLIDES = HELP_MASTER_GUIDE_SLIDES.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'SELECT' || tag === 'INPUT') return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        e.stopPropagation();
        setSlideIdx((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
        gameAudio.playCrispClick();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        e.stopPropagation();
        setSlideIdx((prev) => (prev + 1) % TOTAL_SLIDES);
        gameAudio.playCrispClick();
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [TOTAL_SLIDES]);

  const curMeta =
    HELP_MASTER_GUIDE_SLIDES[slideIdx % TOTAL_SLIDES] ||
    HELP_MASTER_GUIDE_SLIDES[0];

  return (
    <div className="w-full md:w-[97vw] max-w-[1840px] md:h-[95dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col justify-start gap-2 text-slate-50 overflow-hidden">
      {/* Row 1: Top Header + Opposite-Side Guide Steppers (◀ PREV GUIDE | Slide #X / 15 <select> | NEXT GUIDE ▶) */}
      <div className="flex flex-col gap-1.5 border-b border-slate-800 pb-2 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400 truncate">
              FOOTBALL: FANTASTIC FCs • VISUAL HOW-TO-PLAY MASTER GUIDE (SLIDE{' '}
              {curMeta.num} / {TOTAL_SLIDES})
            </div>
            <h2 className="text-sm sm:text-lg font-black text-amber-400 whitespace-normal break-words leading-snug">
              {curMeta.icon} SLIDE #{curMeta.num}/{TOTAL_SLIDES}:{' '}
              {curMeta.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              gameAudio.playCrispClick();
              onClose();
            }}
            aria-label="Close How to Play Guide"
            className="min-w-[48px] min-h-[38px] px-3.5 bg-rose-600 hover:bg-rose-500 text-white border border-rose-400 rounded-xl font-black text-xs flex items-center justify-center gap-1.5 shadow-lg shrink-0">
            <span>✕ Close</span>
          </button>
        </div>

        {/* Opposite-Side Steppers: ◀ PREV GUIDE | Slide #X / 15 <select> | NEXT GUIDE ▶ */}
        <div className="flex items-center justify-between gap-2 bg-slate-950 border border-emerald-500/45 rounded-xl px-2 py-1.5">
          <button
            type="button"
            onClick={() => {
              setSlideIdx((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
              gameAudio.playCrispClick();
            }}
            className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl text-xs font-black whitespace-nowrap transition-colors">
            ◀ PREV GUIDE
          </button>

          <select
            aria-label="Jump to How to Play Guide Slide 1 to 16"
            value={slideIdx}
            onChange={(e) => {
              setSlideIdx(Number(e.target.value));
              gameAudio.playCrispClick();
            }}
            className="min-h-[38px] flex-1 min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
            {HELP_MASTER_GUIDE_SLIDES.map((s, idx) => (
              <option
                key={s.num}
                value={idx}
                className="bg-slate-950 text-white">
                Slide #{s.num} / {TOTAL_SLIDES} • {s.icon} {s.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setSlideIdx((prev) => (prev + 1) % TOTAL_SLIDES);
              gameAudio.playCrispClick();
            }}
            className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-black whitespace-nowrap shadow transition-colors">
            NEXT GUIDE ▶
          </button>
        </div>
      </div>

      {/* Row 2: Universal Fixed 46dvh Live Preview Stage (`HelpTutorialStageCanvas`) */}
      <HelpTutorialStageCanvas
        slideNumber={curMeta.num}
        userClub={userClub}
      />

      {/* Row 3: Bottom 1-Chunk-At-A-Time Guide Tip Deck + Return CTA */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setBulletIdx((b) => (b + 2) % 3);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
            ◀ PREV TIP
          </button>

          <span className="text-xs font-black text-amber-300 text-center whitespace-normal break-words leading-snug">
            💡 Key Tip {bulletIdx + 1} / 3 • {curMeta.subtitle}
          </span>

          <button
            type="button"
            onClick={() => {
              setBulletIdx((b) => (b + 1) % 3);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow">
            NEXT TIP ▶
          </button>
        </div>

        <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3 my-auto">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <span className="bg-emerald-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-lg shrink-0">
              Tip {curMeta.num}.{bulletIdx + 1}
            </span>
            <p className="text-xs sm:text-sm font-semibold text-white leading-snug">
              {curMeta.bullets[bulletIdx % 3]}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              gameAudio.playCrispClick();
              onClose();
            }}
            className="min-h-[40px] px-5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow-lg shrink-0">
            ✓ Got It — Return
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * 15. THE 5-PILLAR "UNDERDOG GIANT-KILLER SYNERGY STACK" — SINGLE-PILLAR SPOTLIGHT CAROUSEL & SINGLE-LINE UPGRADE BAR
 * Zero multi-card grids! Displays 1 Synergy Pillar at a time (1/5 .. 5/5) + clean single-line Whole-Squad & Unit upgrade buttons.
 */
export function UnderdogSynergyAndSquadUpgradePanel({
  userClub,
  opponentClub,
  synergy,
  opponentSynergy,
  clubCredits,
  onUpgradeWholeSquad,
  onUpgradePositionLine,
  compact = false,
}: {
  userClub: ClubData;
  opponentClub?: ClubData;
  synergy: TeamSynergyBreakdownSpec;
  opponentSynergy?: TeamSynergyBreakdownSpec;
  clubCredits: number;
  onUpgradeWholeSquad?: () => void;
  onUpgradePositionLine?: (pos: PositionRole) => void;
  compact?: boolean;
}) {
  const [pillarIdx, setPillarIdx] = useState<number>(0);

  const pillars = [
    {
      num: 1,
      icon: '⬆️',
      title: 'Pillar 1/5: Whole-Squad & Position Line Upgrades',
      boost: `+${synergy.pillar1SquadUpgradeOvr} OVR`,
      headline: `Starting XI Avg: ${synergy.currentXiAvgOvr} OVR (Base ${synergy.baseClubOvr} OVR)`,
      detail:
        'Permanently train your entire 22-player roster (+1 OVR for 250 CR) or GK/DEF/MID/FWD unit lines (+1 OVR for 120 CR) up to +14 Squad OVR!',
    },
    {
      num: 2,
      icon: '🌱',
      title: 'Pillar 2/5: Youth Golden Generation Synergy',
      boost: `+${synergy.pillar2YouthSynergyOvr} OVR`,
      headline: `${synergy.youthGraduatesInXi} Youth Wonderkids in Starting XI (+${synergy.youthBonusPct}% Speed & Press • +2 OVR Max)`,
      detail:
        'Promote 16–18 yr old hometown wonderkids in Tab 04 and upgrade the Youth Academy Lab to earn up to +2 Youth Synergy OVR!',
    },
    {
      num: 3,
      icon: '🏟️',
      title: 'Pillar 3/5: Stadium & Facility Home Fortress',
      boost: `+${synergy.pillar3StadiumFortressOvr} OVR`,
      headline: synergy.stadiumFortressSummary,
      detail:
        'Tier 1 gives +0 OVR, scaling gradually to +1 OVR (Tiers 2–4), +2 OVR (Tiers 5–6), and +3 OVR max (Tiers 7–8)!',
    },
    {
      num: 4,
      icon: synergy.colorAura.icon,
      title: `Pillar 4/5: Team Color & Kit Aura (${synergy.colorAura.shortName})`,
      boost: `+${synergy.pillar4ColorAuraOvr} OVR`,
      headline: `${synergy.colorAura.name} (${synergy.colorAura.isHarmonized ? '+1.0 OVR Harmonized' : '+0.5 OVR Base'} • +1 OVR Max)`,
      detail: `${synergy.colorAura.buffSummary} • ${synergy.colorAura.synergyTargetsText}`,
    },
    {
      num: 5,
      icon: '🔥',
      title: 'Pillar 5/5: Coach Tactical Harmony & Mascot Roar',
      boost: `+${synergy.pillar5CoachHarmonyOvr} OVR`,
      headline: `${synergy.coachHarmonyPct}% Harmony (+${synergy.pillar5CoachHarmonyOvr}/3 OVR) • Mascot Roar +${synergy.mascotRoarOvr}/2 OVR • Non-Squad Cap +${synergy.nonSquadSynergyOvr}/8 OVR`,
      detail:
        'Upgrade Coach Mastery (Lv.2–5) and align Formation, Philosophy & Drills to reach +3 Coach OVR (Non-Squad Synergy capped at +8 OVR max)!',
    },
  ];

  const activePillar = pillars[pillarIdx % pillars.length] || pillars[0];

  return (
    <div className="bg-slate-950 border-2 border-emerald-500/60 rounded-xl p-2.5 flex flex-col gap-2 shadow-xl">
      {/* Row 1: Single-Line World Rank Badge + Base OVR vs Effective Match OVR + Pillar Stepper Pills (P1..P5) */}
      <div className="min-h-[36px] flex flex-nowrap items-center justify-between gap-2 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center gap-1.5 shrink-0">
          <ClubLogo club={userClub} size={24} />
          <CountryFlag country={userClub.countryCode} size={16} />
          {(() => {
            const cal = getWorldNationCalibration(userClub.countryCode);
            return (
              <span className="text-[11px] font-black bg-amber-500 text-slate-950 px-2.5 py-0.5 rounded-md uppercase shadow">
                🌍 Men&apos;s World Ranking #{cal.rank} ({cal.points.toFixed(1)} pts {cal.movementBadge})
              </span>
            );
          })()}
          <span className="text-xs sm:text-sm font-black text-white">
            ⚡ Base {synergy.baseClubOvr} ➔{' '}
            <span className="text-emerald-400">
              🔥 {synergy.effectiveMatchOvr} EFF MATCH OVR (+
              {synergy.totalSynergyBoostOvr})
            </span>
          </span>
          <span className="text-[10px] font-black bg-slate-900 border border-emerald-500/45 text-emerald-300 px-2 py-0.5 rounded-md">
            Synergy +{synergy.nonSquadSynergyOvr}/8 Cap
          </span>
          {synergy.isGiantKillerActive && opponentClub && (
            <span className="text-[10px] font-black bg-rose-600 text-white border border-amber-300 px-2 py-0.5 rounded-md animate-pulse">
              🗡️ UNDERDOG GRIT +{synergy.giantKillerBonusPct}% vs #
              {opponentClub.worldRank} {opponentClub.code} (+750 CR Upset!)
            </span>
          )}
        </div>

        {/* Single-Pillar Navigator (◀ | 1 Active Pillar Dropdown | ▶) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setPillarIdx((i) => (i - 1 + pillars.length) % pillars.length);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-2.5 py-1 bg-slate-900 hover:bg-emerald-600 text-white rounded-lg text-xs font-black">
            ◀
          </button>
          <select
            aria-label="Select Synergy Pillar 1 to 5"
            value={pillarIdx}
            onChange={(e) => {
              setPillarIdx(Number(e.target.value));
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] w-auto min-w-[205px] pl-3 pr-8 py-1.5 leading-normal bg-emerald-500 text-slate-950 border border-white rounded-lg text-xs font-black cursor-pointer">
            {pillars.map((p, idx) => (
              <option key={p.num} value={idx} className="bg-slate-950 text-white">
                {p.icon} Pillar {p.num}/5 ({p.boost})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              setPillarIdx((i) => (i + 1) % pillars.length);
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black">
            ▶
          </button>
        </div>
      </div>

      {/* Row 2: Single Spotlighted Synergy Pillar Banner + Clean Flex-Wrap Whole-Squad Upgrade Buttons */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 flex flex-col lg:flex-row lg:items-center justify-start gap-2">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <span className="text-xs font-black text-amber-400">
            {activePillar.icon} {activePillar.title}:
          </span>
          <span className="text-xs font-black bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded">
            {activePillar.boost}
          </span>
          <span className="text-xs font-bold text-white">
            {activePillar.headline}
          </span>
          <span className="text-[11px] text-slate-400 hidden xl:inline">
            — {activePillar.detail}
          </span>
        </div>

        {!compact && (onUpgradeWholeSquad || onUpgradePositionLine) && (
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            {onUpgradeWholeSquad && (
              <button
                type="button"
                onClick={onUpgradeWholeSquad}
                className="min-h-[32px] px-2.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-[11px] rounded-lg shadow whitespace-nowrap">
                ⬆️ Whole Squad +1 OVR (250 CR)
              </button>
            )}
            {onUpgradePositionLine &&
              (
                [
                  { pos: 'GK', label: '🧤 GK +1 (120 CR)' },
                  { pos: 'DEF', label: '🛡️ DEF +1 (120 CR)' },
                  { pos: 'MID', label: '🧭 MID +1 (120 CR)' },
                  { pos: 'FWD', label: '🚀 FWD +1 (120 CR)' },
                ] as Array<{ pos: PositionRole; label: string }>
              ).map((u) => (
                <button
                  key={u.pos}
                  type="button"
                  onClick={() => onUpgradePositionLine(u.pos)}
                  className="min-h-[32px] px-2 py-1 bg-slate-950 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 font-black text-[11px] rounded-lg transition-colors whitespace-nowrap">
                  {u.label}
                </button>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 16. UNIFIED 3-DECK SQUAD SPOTLIGHT CAROUSEL (⚽ Starting XI 1/11 | 🪑 Sub Bench 1/5 | 🏛️ Reserves 1/6+)
 * + INLINE SINGLE-PLAYSTYLE SPOTLIGHT CAROUSEL
 * Zero multi-card grids! Every starter, bench sub, and reserve player is browsed 1 player at a time
 * on the big 60 FPS `PlayerPositionStickmanCanvas` stage!
 */
export function StartingXiPlayerSpotlightCarousel({
  userClub,
  userSquad,
  formation,
  tacticalPhilosophy,
  tacticalCounterEval,
  onSelectFormation,
  onSelectPhilosophy,
  kit,
  userKitChoice = 'HOME',
  onSelectKitChoice,
  homeSynergy,
  onUpgradeWholeSquad,
  onUpgradePositionLine,
  selectedPlayerIndex,
  clubCredits,
  ownedOutfitIds = [],
  onBuyOrEquipOutfit,
  onEquipOutfitToEntireXi,
  onTogglePlayerSleeveLength,
  onSelectOrSwapSlot,
  onDirectSwapSlots,
  onOpenPlayStyleModal,
  onAssignPlayStyleDirect,
  onRestSquadStamina,
  onHealPlayerInjury,
  onResolvePlayerBeef,
  onOpenOutfitArmory,
}: {
  userClub: ClubData;
  userSquad: SquadPlayer[];
  formation: string;
  tacticalPhilosophy?: TacticalPhilosophyId;
  tacticalCounterEval?: TacticalCounterEvaluation;
  onSelectFormation?: (fmt: FormationName) => void;
  onSelectPhilosophy?: (philId: TacticalPhilosophyId) => void;
  kit: { primary: string; secondary: string; style: KitStyle };
  userKitChoice?: 'HOME' | 'AWAY';
  onSelectKitChoice?: (variant: 'HOME' | 'AWAY') => void;
  homeSynergy?: TeamSynergyBreakdownSpec;
  onUpgradeWholeSquad?: () => void;
  onUpgradePositionLine?: (pos: PositionRole) => void;
  selectedPlayerIndex: number | null;
  clubCredits: number;
  ownedOutfitIds?: OutfitItemId[];
  onBuyOrEquipOutfit?: (playerIdx: number, item: OutfitItemSpec) => void;
  onEquipOutfitToEntireXi?: (item: OutfitItemSpec) => void;
  onTogglePlayerSleeveLength?: (playerIdx: number) => void;
  onSelectOrSwapSlot: (index: number) => void;
  onDirectSwapSlots?: (idxA: number, idxB: number) => void;
  onOpenPlayStyleModal: (playerIndex: number) => void;
  onAssignPlayStyleDirect: (
    playerIndex: number,
    traitId: string,
    slotIndex: 0 | 1 | 2,
  ) => void;
  onRestSquadStamina: () => void;
  onHealPlayerInjury?: (playerIndex: number) => void;
  onResolvePlayerBeef?: (mode: 'TRAINING_DUEL' | 'TEAM_DINNER') => void;
  onOpenOutfitArmory?: (playerIndex: number) => void;
}) {
  const [activeDeck, setActiveDeck] = useState<'XI' | 'BENCH' | 'RESERVES'>(
    'XI',
  );
  const [spotlightSquadIdx, setSpotlightSquadIdx] = useState<number>(9);
  // Default to Sub-Deck 2 (3/5 Detailed PlayStyles) or keep user's chosen sub-deck across player browsing!
  const [playerChunkIdx, setPlayerChunkIdx] = useState<number>(2);
  const [playStyleFilterScope, setPlayStyleFilterScope] = useState<
    'POSITION' | 'ALL_50'
  >('POSITION');
  const [browsedTraitId, setBrowsedTraitId] = useState<string>('');
  const [gearSlotTab, setGearSlotTab] = useState<OutfitSlotType>('SHIRT');
  const [gearCursorIdx, setGearCursorIdx] = useState<number>(0);

  const deckRange =
    activeDeck === 'XI'
      ? { start: 0, end: Math.min(11, userSquad.length) }
      : activeDeck === 'BENCH'
        ? { start: 11, end: Math.min(16, userSquad.length) }
        : { start: 16, end: Math.max(17, userSquad.length) };

  const clampedSquadIdx = Math.min(
    deckRange.end - 1,
    Math.max(deckRange.start, spotlightSquadIdx),
  );
  const activePlayer = userSquad[clampedSquadIdx] || userSquad[0];
  const slots =
    FORMATIONS[formation as keyof typeof FORMATIONS] || FORMATIONS['4-3-3'];
  const activeSlotSpec =
    clampedSquadIdx < 11
      ? slots[clampedSquadIdx] || slots[0]
      : {
        role: activePlayer?.position || 'MID',
        label:
          activeDeck === 'BENCH'
            ? `SUB #${clampedSquadIdx - 10}`
            : `RES #${clampedSquadIdx - 15}`,
        x: 0.5,
        y: 0.5,
      };

  const equippedTraits = (
    activePlayer?.playStyles || [
      ...(activePlayer?.playStyleTrait ? [activePlayer.playStyleTrait] : []),
      ...(activePlayer?.secondaryPlayStyleTrait
        ? [activePlayer.secondaryPlayStyleTrait]
        : []),
      ...(activePlayer?.tertiaryPlayStyleTrait
        ? [activePlayer.tertiaryPlayStyleTrait]
        : []),
    ]
  ).slice(0, 3);

  // Sync browsed PlayStyle to active player's primary PlayStyle when switching players
  useEffect(() => {
    const firstEquipped =
      activePlayer?.playStyles?.[0] || activePlayer?.playStyleTrait;
    if (firstEquipped) {
      setBrowsedTraitId(firstEquipped);
    } else if (activePlayer) {
      const posList = getPositionalPlayStyles(activePlayer.position);
      if (posList[0]) setBrowsedTraitId(posList[0].id);
    }
  }, [activePlayer?.id]);

  // Sync gear cursor to player's currently equipped item in active gear slot
  useEffect(() => {
    if (!activePlayer) return;
    const list = getOutfitItemsBySlot(gearSlotTab);
    const curId =
      gearSlotTab === 'SHIRT'
        ? activePlayer.equippedShirtId || 'SHIRT_01_CLASSIC_SHORT'
        : gearSlotTab === 'BOOTS'
          ? activePlayer.equippedBootsId || 'BOOTS_01_HERITAGE_BLACK'
          : activePlayer.equippedAccessoryId || 'ACC_01_NONE';
    const idx = list.findIndex((i) => i.id === curId);
    setGearCursorIdx(idx >= 0 ? idx : 0);
  }, [activePlayer?.id, gearSlotTab]);

  const cycleDeckPlayer = (delta: number) => {
    const count = Math.max(1, deckRange.end - deckRange.start);
    const localIdx = clampedSquadIdx - deckRange.start;
    const nextLocal = (localIdx + delta + count) % count;
    setSpotlightSquadIdx(deckRange.start + nextLocal);
    gameAudio.playCrispClick();
  };

  const loadoutEval = activePlayer
    ? evaluatePlayerPreMatchLoadout({
      player: activePlayer,
      squadIndex: clampedSquadIdx,
      formation,
      tacticalPhilosophy,
    })
    : null;

  const fatStatus = activePlayer ? getPlayerFatigueStatus(activePlayer) : null;
  const traitSpec = activePlayer ? getPlayerPersonalityTraitSpec(activePlayer) : null;
  const cliqueEval = evaluateDressingRoomCliques(userSquad);
  const injDays = activePlayer?.injuryDaysRemaining || 0;
  const healCost = Math.max(1, injDays) * PHYSIO_REHAB_COST_PER_MD;

  // PlayStyle Catalog Pool for Inline Customizer (Sub-Deck 3/5)
  const playStylePool =
    playStyleFilterScope === 'ALL_50' || !activePlayer
      ? PLAYSTYLE_TRAITS_CATALOG
      : getPositionalPlayStyles(activePlayer.position);
  const browsedIdx = Math.max(
    0,
    playStylePool.findIndex((t) => t.id === browsedTraitId),
  );
  const inspectedTrait =
    getPlayStyleTraitSpec(browsedTraitId) ||
    playStylePool[browsedIdx] ||
    PLAYSTYLE_TRAITS_CATALOG[0];
  const inspectedSynergy = getPlayStyleSynergyMetadata(
    inspectedTrait.id,
    tacticalPhilosophy,
    formation,
  );
  const playerOwnsInspectedTrait = equippedTraits.includes(inspectedTrait.id);

  const cyclePlayStyleInline = (delta: number) => {
    if (playStylePool.length === 0) return;
    const curIdx = playStylePool.findIndex((t) => t.id === inspectedTrait.id);
    const base = curIdx >= 0 ? curIdx : 0;
    const nextSpec =
      playStylePool[(base + delta + playStylePool.length) % playStylePool.length];
    if (nextSpec) {
      setBrowsedTraitId(nextSpec.id);
      gameAudio.playCrispClick();
    }
  };

  const handleAutoEquipBestSynergyTrait = () => {
    if (!activePlayer) return;
    const posTraits = getPositionalPlayStyles(activePlayer.position);
    const bestUnownedSynergy =
      posTraits.find(
        (t) =>
          !equippedTraits.includes(t.id) &&
          getPlayStyleSynergyMetadata(t.id, tacticalPhilosophy, formation)
            .isDirectMatch,
      ) || posTraits.find((t) => !equippedTraits.includes(t.id));
    if (!bestUnownedSynergy) {
      gameAudio.playConfirmSelect();
      return;
    }
    const targetSlot: 0 | 1 | 2 = !equippedTraits[0]
      ? 0
      : !equippedTraits[1]
        ? 1
        : 2;
    setBrowsedTraitId(bestUnownedSynergy.id);
    onAssignPlayStyleDirect(clampedSquadIdx, bestUnownedSynergy.id, targetSlot);
  };

  const handleAutoSwapToNaturalSlot = () => {
    if (!activePlayer) return;
    let bestSlot = -1;
    for (let i = 0; i < Math.min(11, slots.length); i++) {
      if (i === clampedSquadIdx) continue;
      if (slots[i].role === activePlayer.position) {
        const occupant = userSquad[i];
        if (!occupant || occupant.position !== slots[i].role) {
          bestSlot = i;
          break;
        }
        if (bestSlot < 0) bestSlot = i;
      }
    }
    if (bestSlot >= 0) {
      if (onDirectSwapSlots) {
        onDirectSwapSlots(clampedSquadIdx, bestSlot);
      } else {
        onSelectOrSwapSlot(clampedSquadIdx);
        setTimeout(() => onSelectOrSwapSlot(bestSlot), 0);
      }
      setActiveDeck('XI');
      setSpotlightSquadIdx(bestSlot);
    }
  };

  // Gear Pool for Inline Pre-Match Loadout Customizer (Sub-Deck 4/5)
  const slotGearItems = getOutfitItemsBySlot(gearSlotTab);
  const activeGearSpec =
    slotGearItems[gearCursorIdx % Math.max(1, slotGearItems.length)] ||
    slotGearItems[0];
  const isGearOwned =
    activeGearSpec.priceCr === 0 || ownedOutfitIds.includes(activeGearSpec.id);
  const curEquippedGearId =
    gearSlotTab === 'SHIRT'
      ? activePlayer?.equippedShirtId || 'SHIRT_01_CLASSIC_SHORT'
      : gearSlotTab === 'BOOTS'
        ? activePlayer?.equippedBootsId || 'BOOTS_01_HERITAGE_BLACK'
        : activePlayer?.equippedAccessoryId || 'ACC_01_NONE';
  const isGearEquippedOnPlayer = curEquippedGearId === activeGearSpec.id;

  return (
    <div className="h-auto md:h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-visible md:overflow-hidden touch-auto">
      {/* Row 1: Top Selector Bar (`h-12 shrink-0`) */}
      <div className="min-h-[52px] md:min-h-[48px] bg-slate-950 border border-emerald-500/50 rounded-xl px-2.5 py-1.5 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto touch-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => cycleDeckPlayer(-1)}
          className="min-w-[48px] min-h-[48px] md:min-h-[38px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
          ◀ PREV PLAYER
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5 shrink-0">
            {(
              [
                { id: 'XI' as const, label: '⚽ XI (11)', idx: 9 },
                { id: 'BENCH' as const, label: '🪑 Subs (5)', idx: 11 },
                {
                  id: 'RESERVES' as const,
                  label: `🏛️ Res (${Math.max(1, userSquad.length - 16)})`,
                  idx: 16,
                },
              ]
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  setActiveDeck(d.id);
                  setSpotlightSquadIdx(d.idx);
                  gameAudio.playCrispClick();
                }}
                className={`min-w-[48px] min-h-[48px] md:min-h-[34px] px-2.5 py-0.5 rounded-md text-xs font-black ${activeDeck === d.id
                  ? 'bg-amber-400 text-slate-950'
                  : 'text-slate-300 hover:bg-slate-800'
                  }`}>
                {d.label}
              </button>
            ))}
          </div>

          <select
            aria-label="Select Any Squad Player (25-Man Roster)"
            value={clampedSquadIdx}
            onChange={(e) => {
              const absIdx = Number(e.target.value);
              setSpotlightSquadIdx(absIdx);
              if (selectedPlayerIndex !== null) {
                onSelectOrSwapSlot(absIdx);
              } else {
                gameAudio.playCrispClick();
              }
            }}
            className="min-h-[48px] md:min-h-[38px] w-auto min-w-[240px] sm:min-w-[390px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs sm:text-[13px] font-black cursor-pointer shadow">
            {userSquad
              .slice(deckRange.start, deckRange.end)
              .map((p, localIdx) => {
                const absIdx = deckRange.start + localIdx;
                const sl =
                  absIdx < 11 ? slots[absIdx] || slots[0] : { label: p.position };
                return (
                  <option
                    key={p.id}
                    value={absIdx}
                    className="bg-slate-950 text-white">
                    {localIdx + 1}/{deckRange.end - deckRange.start} • [
                    {sl.label}] #{p.shirtNumber} {p.fullName} ({p.rating} OVR •{' '}
                    {Math.round(p.stamina)}%)
                  </option>
                );
              })}
          </select>

          {loadoutEval && (
            <span
              className={`font-black text-xs px-2.5 py-1 rounded-lg border shrink-0 ${loadoutEval.synergyScorePct >= 85 && loadoutEval.isNaturalFit
                ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                : 'bg-amber-950 border-amber-400 text-amber-300'
                }`}>
              ⚡ {loadoutEval.synergyScorePct}% Synergy •{' '}
              {loadoutEval.effectivePlayerOvr} EFF OVR
            </span>
          )}

          <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg shrink-0">
            💰 {clubCredits.toLocaleString()} CR
          </span>
        </div>

        <button
          type="button"
          onClick={() => cycleDeckPlayer(1)}
          className="min-w-[48px] min-h-[48px] md:min-h-[38px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow">
          NEXT PLAYER ▶
        </button>
      </div>

      {/* Row 2: Live Preview Stage with Crisp Enlarged HTML Synergy & PlayStyle Card + Formation & Tactic Switcher */}
      {activePlayer && (
        <PlayerPositionStickmanCanvas
          player={activePlayer}
          slotIndex={clampedSquadIdx < 11 ? clampedSquadIdx : 9}
          squadIndex={clampedSquadIdx}
          formation={formation}
          tacticalPhilosophy={tacticalPhilosophy}
          tacticalCounterEval={tacticalCounterEval}
          homeSynergy={homeSynergy}
          onSelectFormation={onSelectFormation}
          onSelectPhilosophy={onSelectPhilosophy}
          onClickPlayStyleSlot={(_slotNum, traitId) => {
            setPlayerChunkIdx(2);
            if (traitId) {
              setBrowsedTraitId(traitId);
              gameAudio.playCrispClick();
            } else {
              handleAutoEquipBestSynergyTrait();
            }
          }}
          onClickRadarSlot={(clickedSlot) => {
            if (selectedPlayerIndex !== null) {
              onSelectOrSwapSlot(clickedSlot);
            } else {
              setActiveDeck('XI');
              setSpotlightSquadIdx(clickedSlot);
              gameAudio.playCrispClick();
            }
          }}
          club={userClub}
          kit={kit}
          kitVariant={userKitChoice}
        />
      )}

      {/* Row 3: Bottom Zero-Scroll 1-Chunk-At-A-Time Pre-Match Per-Player Customizer (5 Sub-Decks!) */}
      {activePlayer && loadoutEval && (
        <div className="flex-1 min-h-[156px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 shrink-0 overflow-visible md:overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setPlayerChunkIdx((c) => (c + 4) % 5);
                gameAudio.playCrispClick();
              }}
              className="min-w-[48px] min-h-[48px] md:min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
              ◀ PREV DECK
            </button>

            <select
              aria-label="Select Pre-Match Player Customization Deck (1 to 5)"
              value={playerChunkIdx}
              onChange={(e) => {
                setPlayerChunkIdx(Number(e.target.value));
                gameAudio.playCrispClick();
              }}
              className="min-h-[48px] md:min-h-[36px] flex-1 min-w-[180px] sm:min-w-[240px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border border-white rounded-lg text-xs sm:text-[13px] font-black cursor-pointer">
              <option value={0} className="bg-slate-950 text-white">
                1 / 5 • 📊 Stats, Position Fit &amp; XI Swap
              </option>
              <option value={1} className="bg-slate-950 text-white">
                2 / 5 • 💊 Stamina, Morale &amp; Physio Boost
              </option>
              <option value={2} className="bg-slate-950 text-white">
                3 / 5 • ⚡ Detailed PlayStyles &amp; Synergy (Slots 1–3 • 50 Catalog)
              </option>
              <option value={3} className="bg-slate-950 text-white">
                4 / 5 • 👕 Pre-Match Gear Armory (75 Items: 25 Shirts • 25 Boots • 25 Gear)
              </option>
              <option value={4} className="bg-slate-950 text-white">
                5 / 5 • ⬆️ Squad Line Upgrades &amp; Team Synergy
              </option>
            </select>

            <button
              type="button"
              onClick={() => {
                setPlayerChunkIdx((c) => (c + 1) % 5);
                gameAudio.playCrispClick();
              }}
              className="min-w-[48px] min-h-[48px] md:min-h-[36px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow">
              NEXT DECK ▶
            </button>
          </div>

          {/* SUB-DECK 1/5: STATS, POSITIONAL SYNERGY & XI SWAP */}
          {playerChunkIdx === 0 && (
            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="bg-emerald-500 text-slate-950 font-black px-2 py-0.5 rounded">
                  [{activeSlotSpec.label}] Base {activePlayer.rating} ➔{' '}
                  {loadoutEval.effectivePlayerOvr} EFF OVR
                </span>
                {[
                  {
                    l: 'PAC',
                    v: activePlayer.pace,
                    b: loadoutEval.gearStats.paceBonus,
                  },
                  {
                    l: 'PAS',
                    v: activePlayer.passing,
                    b: loadoutEval.gearStats.passingBonus,
                  },
                  {
                    l: 'SHO',
                    v: activePlayer.shooting,
                    b: loadoutEval.gearStats.shootingBonus,
                  },
                  {
                    l: 'TAC',
                    v: activePlayer.tackling,
                    b: loadoutEval.gearStats.tacklingBonus,
                  },
                ].map((st) => (
                  <span
                    key={st.l}
                    className="bg-slate-950 border border-slate-800 px-2 py-0.5 rounded font-black text-emerald-300">
                    {st.l} {Math.min(99, st.v + st.b)}
                    {st.b > 0 ? ` (+${st.b})` : ''}
                  </span>
                ))}
                <span
                  className={`px-2 py-0.5 rounded border font-black text-[11px] ${loadoutEval.isNaturalFit
                    ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                    : 'bg-amber-950 border-amber-400 text-amber-300'
                    }`}>
                  {loadoutEval.posFitBadge}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onSelectOrSwapSlot(clampedSquadIdx)}
                  className={`min-h-[36px] px-3 py-1 rounded-xl font-black border ${selectedPlayerIndex === clampedSquadIdx
                    ? 'bg-amber-400 border-white text-slate-950 animate-pulse'
                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-white'
                    }`}>
                  {selectedPlayerIndex === clampedSquadIdx
                    ? '✓ Pick Target Slot/Player to Swap!'
                    : `🔄 Swap #${activePlayer.shirtNumber} ${activePlayer.shortName}`}
                </button>

                {(!loadoutEval.isNaturalFit || !loadoutEval.isStarter) && (
                  <button
                    type="button"
                    onClick={handleAutoSwapToNaturalSlot}
                    className="min-h-[36px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl shadow">
                    🎯 Auto-Fit {activePlayer.position} Slot (100%)
                  </button>
                )}

                {onSelectKitChoice && (
                  <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-xl p-0.5">
                    {(['HOME', 'AWAY'] as const).map((kv) => (
                      <button
                        key={kv}
                        type="button"
                        onClick={() => onSelectKitChoice(kv)}
                        className={`min-h-[30px] px-2 py-0.5 rounded-lg font-black flex items-center gap-1 ${userKitChoice === kv
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-300'
                          }`}>
                        <KitJersey
                          countryCode={userClub.countryCode}
                          variant={kv}
                          size={15}
                        />
                        <span>{kv}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SUB-DECK 2/5: STAMINA, MORALE & PHYSIO BOOST */}
          {playerChunkIdx === 1 && (
            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
              <div className="flex flex-wrap items-center gap-2">
                {fatStatus && (
                  <span
                    className={`px-2.5 py-1 rounded-lg border font-black ${fatStatus.colorClass}`}>
                    {fatStatus.badgeText}
                  </span>
                )}
                {(activePlayer.redCardMatchesRemaining || 0) > 0 && (
                  <span className="px-2.5 py-1 rounded-lg border bg-rose-600/25 border-rose-400 text-rose-200 font-black">
                    🟥 SUSPENDED ({activePlayer.redCardMatchesRemaining} MD — Rest on Bench to Clear)
                  </span>
                )}
                <span className="bg-slate-950 border border-amber-400/50 text-amber-300 font-black px-2.5 py-1 rounded-lg">
                  Morale: {'★'.repeat(Math.max(1, activePlayer.morale || 4))} (
                  {activePlayer.morale || 4}/5)
                </span>
                <span className="bg-slate-950 border border-emerald-500/40 text-emerald-300 font-bold px-2.5 py-1 rounded-lg">
                  🛡️ Gear Fatigue Save: -{loadoutEval.gearStats.staminaSavePct}% •
                  Injury Shield: -{loadoutEval.gearStats.injuryReducePct}%
                </span>
                {traitSpec && (
                  <span
                    title={`${traitSpec.upsideText} | Trade-off: ${traitSpec.tradeoffText}`}
                    className={`px-2.5 py-1 rounded-lg border font-black ${traitSpec.badgeColorClass}`}>
                    {traitSpec.icon} {traitSpec.label} ({traitSpec.upsideText} • ⚖️ {traitSpec.tradeoffText})
                  </span>
                )}
                <span
                  title={cliqueEval.summary}
                  className="bg-slate-950 border border-slate-700 text-slate-200 font-black px-2.5 py-1 rounded-lg">
                  {cliqueEval.badgeLabel}
                </span>
                {cliqueEval.beefPair && (
                  <span
                    title={cliqueEval.beefPair.reason}
                    className="bg-rose-950/60 border border-rose-400/50 text-rose-200 font-black px-2.5 py-1 rounded-lg">
                    🥊 Beef: #{cliqueEval.beefPair.a.shirtNumber} vs #{cliqueEval.beefPair.b.shirtNumber}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {cliqueEval.beefPair && onResolvePlayerBeef && (
                  <>
                    <button
                      type="button"
                      onClick={() => onResolvePlayerBeef('TRAINING_DUEL')}
                      title="Let them settle it in training: +1 Morale, -3% Stamina"
                      className="min-h-[36px] px-2.5 py-1 rounded-xl font-black text-xs bg-amber-400 hover:bg-amber-300 text-slate-950 shadow">
                      🥊 Settle in Training
                    </button>
                    <button
                      type="button"
                      onClick={() => onResolvePlayerBeef('TEAM_DINNER')}
                      title="Host Team Dinner (-100 CR): +1 XI Morale & +4% Press"
                      className="min-h-[36px] px-2.5 py-1 rounded-xl font-black text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow">
                      🍕 Team Dinner (-100 CR)
                    </button>
                  </>
                )}
                {onHealPlayerInjury && (
                  <button
                    type="button"
                    disabled={
                      injDays === 0 &&
                      activePlayer.stamina >= 99 &&
                      (activePlayer.morale || 4) >= 5
                    }
                    onClick={() => onHealPlayerInjury(clampedSquadIdx)}
                    className={`min-h-[36px] px-3.5 py-1 rounded-xl font-black shadow ${injDays === 0 &&
                      activePlayer.stamina >= 99 &&
                      (activePlayer.morale || 4) >= 5
                      ? 'bg-slate-800 text-emerald-300 border border-emerald-500/40 cursor-default'
                      : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                      }`}>
                    {injDays === 0 &&
                      activePlayer.stamina >= 99 &&
                      (activePlayer.morale || 4) >= 5
                      ? '✓ 100% Fit & 5★ Morale'
                      : `💊 Boost #${activePlayer.shirtNumber} to 100% & 5★ (${healCost} CR)`}
                  </button>
                )}

                <button
                  type="button"
                  onClick={onRestSquadStamina}
                  className="min-h-[36px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl shadow">
                  ⚡ Whole-Squad Recovery (100 CR)
                </button>
              </div>
            </div>
          )}

          {/* SUB-DECK 3/5: DETAILED PLAYSTYLE LOADOUT, EXACT STAT EFFECTS & INLINE 50-TRAIT EQUIP */}
          {playerChunkIdx === 2 && (
            <div className="flex flex-col gap-2 my-auto text-xs">
              {/* Top Strip: 3 Clickable Equipped Slot Pills + Auto-Synergy + Full 50 Catalog */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                  {([0, 1, 2] as const).map((sIdx) => {
                    const eqSpec = getPlayStyleTraitSpec(equippedTraits[sIdx]);
                    const isFocused =
                      Boolean(eqSpec) && eqSpec?.id === inspectedTrait.id;
                    return (
                      <button
                        key={sIdx}
                        type="button"
                        onClick={() => {
                          if (eqSpec) {
                            setBrowsedTraitId(eqSpec.id);
                            gameAudio.playCrispClick();
                          } else {
                            handleAutoEquipBestSynergyTrait();
                          }
                        }}
                        title={
                          eqSpec
                            ? `${eqSpec.name}: ${eqSpec.description} (Click to inspect below)`
                            : 'Click to auto-equip best synergy PlayStyle into this empty slot'
                        }
                        className={`min-w-[48px] min-h-[48px] md:min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs sm:text-[13px] md:text-xs border transition-colors ${isFocused
                          ? 'bg-emerald-500 border-white text-slate-950 shadow'
                          : eqSpec
                            ? 'bg-slate-900 hover:bg-slate-800 border-emerald-500/50 text-white'
                            : 'bg-slate-900 hover:bg-amber-400 hover:text-slate-950 border-dashed border-amber-400/60 text-amber-300'
                          }`}>
                        {eqSpec
                          ? `S${sIdx + 1}: ${eqSpec.icon} ${eqSpec.shortLabel}`
                          : `+ S${sIdx + 1} Empty`}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleAutoEquipBestSynergyTrait}
                    className="min-w-[48px] min-h-[48px] md:min-h-[34px] px-3 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs shadow">
                    ✨ Auto-Synergy (150 CR)
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenPlayStyleModal(clampedSquadIdx)}
                    className="min-w-[48px] min-h-[48px] md:min-h-[34px] px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/45 text-emerald-300 font-black text-xs">
                    📖 50 Catalog
                  </button>
                </div>
              </div>

              {/* Bottom Box: Selector + Spacious 2-Line PlayStyle Detail Card (Zero Collision With [▶]!) + 1-Click Slot 1/2/3 Equip */}
              <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() =>
                        setPlayStyleFilterScope((s) =>
                          s === 'POSITION' ? 'ALL_50' : 'POSITION',
                        )
                      }
                      className="min-w-[48px] min-h-[48px] md:min-h-[38px] px-3 rounded-lg bg-slate-950 border border-slate-700 text-amber-300 font-black text-xs shrink-0">
                      {playStyleFilterScope === 'POSITION'
                        ? `${activePlayer.position} (${playStylePool.length})`
                        : 'ALL (50)'}
                    </button>

                    <button
                      type="button"
                      onClick={() => cyclePlayStyleInline(-1)}
                      aria-label="Previous PlayStyle Badge"
                      className="min-w-[48px] min-h-[48px] md:min-w-[38px] md:min-h-[38px] px-2.5 rounded-lg bg-slate-950 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 font-black text-xs shrink-0">
                      ◀
                    </button>

                    <select
                      aria-label="Browse PlayStyle Badges and Detailed Effects"
                      value={inspectedTrait.id}
                      onChange={(e) => {
                        setBrowsedTraitId(e.target.value);
                        gameAudio.playCrispClick();
                      }}
                      className="min-h-[48px] md:min-h-[38px] flex-1 min-w-[190px] sm:min-w-[280px] max-w-full pl-3 pr-8 rounded-lg bg-slate-950 text-amber-300 border border-amber-400/60 font-black text-xs sm:text-sm md:text-[13px] cursor-pointer">
                      {playStylePool.map((b) => {
                        const syn = getPlayStyleSynergyMetadata(
                          b.id,
                          tacticalPhilosophy,
                          formation,
                        );
                        return (
                          <option
                            key={b.id}
                            value={b.id}
                            className="bg-slate-950 text-white">
                            #{b.number}/50 [{b.position}] {b.icon} {b.name}
                            {syn.isDirectMatch ? ' ★' : ''}
                          </option>
                        );
                      })}
                    </select>

                    <button
                      type="button"
                      onClick={() => cyclePlayStyleInline(1)}
                      aria-label="Next PlayStyle Badge"
                      className="min-w-[48px] min-h-[48px] md:min-w-[38px] md:min-h-[38px] px-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow shrink-0">
                      ▶
                    </button>
                  </div>

                  {/* 1-Click Equip into Slot 1, 2, or 3 */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {([0, 1, 2] as const).map((sIdx) => {
                      const isEqHere =
                        equippedTraits[sIdx] === inspectedTrait.id;
                      return (
                        <button
                          key={sIdx}
                          type="button"
                          onClick={() =>
                            onAssignPlayStyleDirect(
                              clampedSquadIdx,
                              inspectedTrait.id,
                              sIdx,
                            )
                          }
                          className={`min-w-[48px] min-h-[48px] md:min-h-[38px] px-3 rounded-lg font-black text-xs border transition-colors ${isEqHere
                            ? 'bg-emerald-500 border-white text-slate-950 shadow'
                            : 'bg-slate-950 hover:bg-amber-400 text-emerald-300 hover:text-slate-950 border-emerald-500/50'
                            }`}>
                          {isEqHere ? `✓ S${sIdx + 1}` : `➔ S${sIdx + 1}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Explicitly Split 2-Line PlayStyle Detail Readout Card (Spacious Padding & Mobile-Readable Font!) */}
                <div className="flex flex-col justify-center gap-1 py-2.5 px-3.5 bg-slate-950 border border-emerald-500/40 rounded-xl w-full">
                  <div className="block text-sm sm:text-[15px] md:text-sm font-extrabold text-white leading-snug break-words">
                    {inspectedTrait.icon} #{inspectedTrait.number}{' '}
                    {inspectedTrait.name} —{' '}
                    <span className="text-emerald-300">
                      {inspectedTrait.description}
                    </span>
                  </div>
                  <div className="block text-xs sm:text-sm md:text-[13px] font-bold text-amber-300 leading-snug break-words">
                    {inspectedSynergy.synergyTag} •{' '}
                    {playerOwnsInspectedTrait
                      ? '✓ Owned on Player (Free Slot Swap)'
                      : '150 CR to Equip (+1 Base OVR)'}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUB-DECK 4/5: PRE-MATCH PRO GEAR & BOOST LOADOUT (SHIRT • BOOTS • ACCESSORY) */}
          {playerChunkIdx === 3 && (
            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col gap-2 my-auto text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
                  {(
                    [
                      { slot: 'SHIRT' as const, label: '👕 Shirt' },
                      { slot: 'BOOTS' as const, label: '👟 Boots' },
                      { slot: 'ACCESSORY' as const, label: '🕶️ Gear' },
                    ]
                  ).map((st) => (
                    <button
                      key={st.slot}
                      type="button"
                      onClick={() => {
                        setGearSlotTab(st.slot);
                        gameAudio.playCrispClick();
                      }}
                      className={`min-h-[38px] px-2.5 rounded-lg font-black text-xs border ${gearSlotTab === st.slot
                        ? 'bg-amber-400 border-white text-slate-950'
                        : 'bg-slate-950 border-slate-800 text-slate-300'
                        }`}>
                      {st.label}
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => {
                      setGearCursorIdx(
                        (i) =>
                          (i - 1 + slotGearItems.length) % slotGearItems.length,
                      );
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[38px] min-w-[38px] px-2.5 rounded-lg bg-slate-950 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 font-black shrink-0">
                    ◀
                  </button>

                  <select
                    aria-label="Select Pre-Match Gear Item"
                    value={activeGearSpec.id}
                    onChange={(e) => {
                      const foundIdx = slotGearItems.findIndex(
                        (i) => i.id === e.target.value,
                      );
                      if (foundIdx >= 0) setGearCursorIdx(foundIdx);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[38px] flex-1 min-w-[200px] sm:min-w-[290px] max-w-full pl-3 pr-8 rounded-lg bg-slate-950 text-amber-300 border border-amber-400/60 font-black text-xs sm:text-[13px] cursor-pointer">
                    {slotGearItems.map((it) => {
                      const own =
                        it.priceCr === 0 || ownedOutfitIds.includes(it.id);
                      return (
                        <option
                          key={it.id}
                          value={it.id}
                          className="bg-slate-950 text-white">
                          {it.numberInSlot}/{slotGearItems.length} • {it.icon}{' '}
                          {it.name} {own ? '✓' : `(${it.priceCr.toLocaleString()} CR)`}
                        </option>
                      );
                    })}
                  </select>

                  <button
                    type="button"
                    onClick={() => {
                      setGearCursorIdx((i) => (i + 1) % slotGearItems.length);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[38px] min-w-[38px] px-2.5 rounded-lg bg-emerald-500 text-slate-950 font-black shadow shrink-0">
                    ▶
                  </button>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {activeGearSpec.supportsSleeveToggle &&
                    isGearOwned &&
                    onTogglePlayerSleeveLength && (
                      <button
                        type="button"
                        onClick={() =>
                          onTogglePlayerSleeveLength(clampedSquadIdx)
                        }
                        className="min-h-[38px] px-2.5 rounded-lg bg-slate-950 border border-amber-400/50 text-amber-300 font-black text-xs">
                        🧥{' '}
                        {activePlayer.preferLongSleeve === false
                          ? 'Short'
                          : 'Long'}
                      </button>
                    )}

                  {onBuyOrEquipOutfit && (
                    <button
                      type="button"
                      onClick={() =>
                        onBuyOrEquipOutfit(clampedSquadIdx, activeGearSpec)
                      }
                      className={`min-h-[38px] px-3.5 rounded-lg font-black text-xs shadow ${isGearEquippedOnPlayer
                        ? 'bg-emerald-950 border border-emerald-400 text-emerald-300'
                        : isGearOwned
                          ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                        }`}>
                      {isGearEquippedOnPlayer
                        ? '✓ Equipped'
                        : isGearOwned
                          ? '✅ Equip'
                          : `💰 ${activeGearSpec.priceCr.toLocaleString()} CR`}
                    </button>
                  )}

                  {isGearOwned && onEquipOutfitToEntireXi && (
                    <button
                      type="button"
                      onClick={() => onEquipOutfitToEntireXi(activeGearSpec)}
                      className="min-h-[38px] px-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs shadow">
                      ✨ XI
                    </button>
                  )}

                  {onOpenOutfitArmory && (
                    <button
                      type="button"
                      onClick={() => onOpenOutfitArmory(clampedSquadIdx)}
                      title="Inspect in HD Locker Runway"
                      className="min-h-[38px] px-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 font-black text-xs">
                      🔍
                    </button>
                  )}
                </div>
              </div>

              {/* Dedicated 2-Line Gear Detail Readout Card */}
              <div className="flex flex-col justify-center gap-1 py-2 px-3.5 bg-slate-950 border border-emerald-500/35 rounded-lg w-full">
                <div className="block font-extrabold text-emerald-300 text-xs sm:text-sm leading-snug break-words">
                  {activeGearSpec.icon} {activeGearSpec.shortName} —{' '}
                  <span className="text-white">
                    {activeGearSpec.benefitSummary}
                  </span>
                </div>
                <div className="block text-xs sm:text-[13px] font-bold text-amber-300 leading-snug break-words">
                  Total Gear on #{activePlayer.shirtNumber}: +
                  {loadoutEval.gearStats.ovrBonus} OVR • -
                  {loadoutEval.gearStats.staminaSavePct}% Fatigue • -
                  {loadoutEval.gearStats.injuryReducePct}% Injury Risk
                </div>
              </div>
            </div>
          )}

          {/* SUB-DECK 5/5: SQUAD LINE UPGRADES & TEAM TACTICAL SYNERGY */}
          {playerChunkIdx === 4 && (
            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-black text-emerald-300">
                  🔥 Team Match OVR:{' '}
                  {homeSynergy ? homeSynergy.effectiveMatchOvr : userClub.baseOvr}{' '}
                  OVR
                </span>
                {homeSynergy && (
                  <span className="bg-slate-950 border border-amber-400/45 text-amber-300 font-black px-2 py-0.5 rounded">
                    🧠 Harmony {homeSynergy.coachHarmonyPct}%
                  </span>
                )}
                {tacticalCounterEval && (
                  <span className="bg-slate-950 border border-emerald-500/45 text-slate-200 font-bold px-2 py-0.5 rounded">
                    ⚔️ {tacticalCounterEval.badgeText}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {onUpgradeWholeSquad && (
                  <button
                    type="button"
                    onClick={onUpgradeWholeSquad}
                    className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl shadow">
                    ⬆️ Whole Squad +1 OVR (250 CR)
                  </button>
                )}
                {onUpgradePositionLine &&
                  (['GK', 'DEF', 'MID', 'FWD'] as PositionRole[]).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => onUpgradePositionLine(pos)}
                      className="min-h-[34px] px-2.5 py-1 bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/45 font-black rounded-xl">
                      {pos} +1 (120 CR)
                    </button>
                  ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export { BentoModePreviewCanvas };
export type { BentoModeId };

export function LegacyUnusedBentoPreview({
  club,
  modeId,
}: {
  club: ClubData;
  modeId: BentoModeId;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let rafId = 0;
    const renderPreview = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = 260;
          const h = 118;
          prepareCanvas(ctx, w, h);
          const t = nowMs * 0.001;

          // Deep console stadium card background
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, '#020617');
          bg.addColorStop(0.65, '#0f172a');
          bg.addColorStop(1, '#064e3b');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          // Turf strip at bottom
          const turfY = h - 26;
          ctx.fillStyle = '#15803d';
          ctx.fillRect(0, turfY, w, 26);
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(0, turfY + 2);
          ctx.lineTo(w, turfY + 2);
          ctx.stroke();

          // Mini stickman helper (Enlarged 1.38x so Bento card stickmen are bold and prominent)
          const drawMiniStick = (
            x: number,
            y: number,
            col: string,
            secCol: string,
            phase = 0,
            pose: 'RUN' | 'KICK' | 'SLIDE' | 'ARMS_UP' = 'RUN',
          ) => {
            ctx.save();
            const hop =
              pose === 'SLIDE'
                ? 0
                : Math.abs(Math.sin(t * 7 + phase)) * 5;
            ctx.translate(x, y - 4 - hop);
            ctx.scale(1.38, 1.38);
            if (pose === 'SLIDE') ctx.rotate(-0.42);

            const leg = Math.sin(t * 9 + phase) * 6;
            // Shadow
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.beginPath();
            ctx.ellipse(0, 15 + hop * 0.5, 9, 3, 0, 0, Math.PI * 2);
            ctx.fill();

            // Legs
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 2.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-3, 4);
            ctx.lineTo(-5 - leg * 0.5, 14);
            ctx.moveTo(3, 4);
            ctx.lineTo(pose === 'KICK' ? 12 : 5 + leg * 0.5, pose === 'KICK' ? 7 : 14);
            ctx.stroke();

            // Torso
            ctx.fillStyle = col;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(-6.5, -9, 13, 14, 3);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = secCol;
            ctx.fillRect(-2.5, -8, 5, 12);

            // Arms
            ctx.strokeStyle = col;
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            if (pose === 'ARMS_UP') {
              ctx.moveTo(-6, -6);
              ctx.lineTo(-13, -17 + Math.sin(t * 8 + phase) * 3);
              ctx.moveTo(6, -6);
              ctx.lineTo(13, -17 - Math.sin(t * 8 + phase) * 3);
            } else {
              ctx.moveTo(-6, -6);
              ctx.lineTo(-12, 1 + leg * 0.4);
              ctx.moveTo(6, -6);
              ctx.lineTo(12, 1 - leg * 0.4);
            }
            ctx.stroke();

            // Head
            ctx.fillStyle = '#fde68a';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, -15, 5.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          };

          if (modeId === 'SQUAD') {
            // 01. SQUAD & XI: Triangle passing & glowing PlayStyle aura rings
            const pts = [
              { x: 56, y: 74 },
              { x: 130, y: 54 },
              { x: 204, y: 76 },
            ];
            ctx.strokeStyle = 'rgba(16,185,129,0.5)';
            ctx.setLineDash([4, 3]);
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            ctx.lineTo(pts[1].x, pts[1].y);
            ctx.lineTo(pts[2].x, pts[2].y);
            ctx.closePath();
            ctx.stroke();
            ctx.setLineDash([]);

            pts.forEach((p, idx) => {
              // Glowing PlayStyle ring
              ctx.strokeStyle = idx === 1 ? '#f59e0b' : '#10b981';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.ellipse(
                p.x,
                p.y + 12,
                14 + Math.sin(t * 6 + idx) * 2,
                5,
                0,
                0,
                Math.PI * 2,
              );
              ctx.stroke();
              drawMiniStick(
                p.x,
                p.y,
                club.primaryColor,
                club.secondaryColor,
                idx * 1.4,
                'KICK',
              );
            });

            const seg = (t * 2.2) % 3;
            const i0 = Math.floor(seg);
            const i1 = (i0 + 1) % 3;
            const f = seg - i0;
            const bx = pts[i0].x + (pts[i1].x - pts[i0].x) * f;
            const by = pts[i0].y + (pts[i1].y - pts[i0].y) * f + 8;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(bx, by, 4.2, 0, Math.PI * 2);
            ctx.fill();
          } else if (modeId === 'TACTICS_2026') {
            // 02. TACTICS: Stickman Head Coach at glowing chalkboard shifting formation lines
            ctx.fillStyle = '#064e3b';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(22, 16, 134, 68, 6);
            ctx.fill();
            ctx.stroke();

            const shift = Math.sin(t * 3) * 10;
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.8;
            ctx.setLineDash([4, 3]);
            ctx.beginPath();
            ctx.moveTo(42, 64);
            ctx.lineTo(88 + shift, 34);
            ctx.lineTo(136, 48);
            ctx.stroke();
            ctx.setLineDash([]);

            [
              { x: 42, y: 64 },
              { x: 72, y: 42 },
              { x: 88 + shift, y: 34 },
              { x: 112, y: 62 },
              { x: 136, y: 48 },
            ].forEach((d, idx) => {
              ctx.fillStyle = idx === 2 ? '#f59e0b' : '#34d399';
              ctx.beginPath();
              ctx.arc(d.x, d.y, 4, 0, Math.PI * 2);
              ctx.fill();
            });

            ctx.save();
            ctx.translate(202, 76);
            ctx.scale(1.45, 1.45);
            drawStickmanCoachCanvas(
              ctx,
              0,
              0,
              club,
              'POINTING',
              t,
              -1,
              '',
              { hideNameplate: true, hideSpeechBubble: true },
            );
            ctx.restore();
          } else if (modeId === 'TRAINING_GROUND') {
            // 03. TRAINING: Agility cones + free-kick over mannequin wall into goal
            [52, 82, 112].forEach((cx, idx) => {
              ctx.fillStyle = idx % 2 === 0 ? '#f97316' : '#facc15';
              ctx.beginPath();
              ctx.moveTo(cx, 82);
              ctx.lineTo(cx - 5, 92);
              ctx.lineTo(cx + 5, 92);
              ctx.closePath();
              ctx.fill();
            });
            // Goal frame on right
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.2;
            ctx.strokeRect(212, 30, 26, 58);

            const runnerX = 46 + ((t * 75) % 85);
            drawMiniStick(
              runnerX,
              74,
              club.primaryColor,
              club.secondaryColor,
              0,
              'RUN',
            );
            drawMiniStick(
              152,
              76,
              club.primaryColor,
              club.secondaryColor,
              1.2,
              'KICK',
            );

            // Curling ball flight
            const p = (t * 1.4) % 1;
            const bx = 162 + p * 62;
            const by = 80 - p * 34 - Math.sin(p * Math.PI) * 20;
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(bx, by, 4, 0, Math.PI * 2);
            ctx.fill();
          } else if (modeId === 'TRANSFERS') {
            // 04. TRANSFERS: Wonderkid juggling + Scout holding golden 94 POT contract
            drawMiniStick(
              88,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'KICK',
            );
            const ballY = 58 - Math.abs(Math.sin(t * 7)) * 22;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(102, ballY, 4.5, 0, Math.PI * 2);
            ctx.fill();

            // Golden Contract Scroll Card
            const cardY = 24 + Math.sin(t * 4) * 3;
            ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(128, cardY, 116, 48, 7);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#fef08a';
            fitCanvasText(ctx, '★ 94 POT ★', 100, 10.5, 8, '900');
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('★ 94 POT ★', 186, cardY + 17);
            ctx.fillStyle = '#34d399';
            fitCanvasText(ctx, 'WONDERKID SIGNING', 102, 9, 7.2, '900');
            ctx.fillText('WONDERKID SIGNING', 186, cardY + 34);
          } else if (modeId === 'CLUB_FACILITIES') {
            // 05. STADIUM: Realistic 2.5D Multi-Tier Architectural Football Stadium
            const cx = w / 2;
            const cy = 62;
            const outerRx = 104;
            const outerRy = 34;

            // 1. Exterior 3D Cylindrical Stadium Facade Wall & Structural Buttress Ribs
            const facadeGrad = ctx.createLinearGradient(
              cx - outerRx,
              cy,
              cx + outerRx,
              cy + 46,
            );
            facadeGrad.addColorStop(0, '#0f172a');
            facadeGrad.addColorStop(0.5, '#1e293b');
            facadeGrad.addColorStop(1, '#090d16');
            ctx.fillStyle = facadeGrad;
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(cx, cy + 12, outerRx, outerRy * 0.9, 0, 0, Math.PI);
            ctx.lineTo(cx - outerRx, cy);
            ctx.ellipse(cx, cy, outerRx, outerRy, 0, Math.PI, 0, true);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            // Exterior Structural Ribs & Illuminated Concourse Windows
            for (let b = 0; b <= 12; b++) {
              const ang = (b / 12) * Math.PI;
              const bx = cx + Math.cos(ang) * outerRx;
              const byTop = cy + Math.sin(ang) * outerRy;
              const byBot = cy + 12 + Math.sin(ang) * (outerRy * 0.9);
              if (b < 12) {
                const midAng = ((b + 0.5) / 12) * Math.PI;
                const wx = cx + Math.cos(midAng) * (outerRx - 1);
                const wy = cy + 4 + Math.sin(midAng) * outerRy;
                ctx.fillStyle =
                  b % 2 === 0
                    ? 'rgba(56, 189, 248, 0.35)'
                    : 'rgba(16, 185, 129, 0.35)';
                ctx.fillRect(wx - 3.5, wy, 7, 4.5);
              }
              ctx.strokeStyle =
                b % 2 === 0 ? '#10b981' : 'rgba(148, 163, 184, 0.6)';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(bx, byTop);
              ctx.lineTo(bx, byBot);
              ctx.stroke();
            }

            // 2. Multi-Tiered Stepped Seating Grandstands (3 Distinct Tiers + Radial Aisles)
            [1.0, 0.84, 0.68].forEach((scale, dIdx) => {
              const drx = outerRx * scale;
              const dry = outerRy * scale;
              const dy = cy + dIdx * 2.5;
              ctx.fillStyle = dIdx % 2 === 0 ? '#0f172a' : '#1e293b';
              ctx.strokeStyle =
                dIdx === 0
                  ? '#10b981'
                  : dIdx === 1
                    ? club.primaryColor
                    : '#fbbf24';
              ctx.lineWidth = dIdx === 0 ? 2 : 1.4;
              ctx.beginPath();
              ctx.ellipse(cx, dy, drx, dry, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              // Spectator Dots & Vomitory Tunnels
              for (let s = 0; s < 18; s++) {
                const ang = (s / 18) * Math.PI * 2;
                const sx = cx + Math.cos(ang) * (drx - 4);
                const sy = dy + Math.sin(ang) * (dry - 3);
                if (s % 6 === 0 && dIdx === 1) {
                  ctx.fillStyle = '#020617';
                  ctx.fillRect(sx - 2.5, sy - 2, 5, 4);
                } else {
                  ctx.fillStyle =
                    s % 2 === 0 ? club.primaryColor : club.secondaryColor;
                  ctx.beginPath();
                  ctx.arc(sx, sy, 1.4, 0, Math.PI * 2);
                  ctx.fill();
                }
              }
            });

            // Radial Aisle Stairways dividing the bowl into sectors
            ctx.strokeStyle = 'rgba(226, 232, 240, 0.35)';
            ctx.lineWidth = 1.2;
            for (let a = 0; a < 14; a++) {
              const ang = (a / 14) * Math.PI * 2;
              ctx.beginPath();
              ctx.moveTo(
                cx + Math.cos(ang) * (outerRx * 0.56),
                cy + 5 + Math.sin(ang) * (outerRy * 0.52),
              );
              ctx.lineTo(
                cx + Math.cos(ang) * (outerRx * 0.96),
                cy + Math.sin(ang) * (outerRy * 0.96),
              );
              ctx.stroke();
            }

            // 3. Rectangular 2.5D Mowed-Stripe Football Pitch Inside the Bowl
            const pw = 96;
            const ph = 30;
            const px = cx - pw / 2;
            const py = cy - ph / 2 + 5;
            ctx.fillStyle = '#064e3b';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(px - 4, py - 3, pw + 8, ph + 6, 5);
            ctx.fill();
            ctx.stroke();

            for (let i = 0; i < 8; i++) {
              ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
              ctx.fillRect(px + i * (pw / 8), py, pw / 8 + 0.5, ph);
            }
            ctx.strokeStyle = 'rgba(255,255,255,0.9)';
            ctx.lineWidth = 1.2;
            ctx.strokeRect(px, py, pw, ph);
            ctx.beginPath();
            ctx.moveTo(cx, py);
            ctx.lineTo(cx, py + ph);
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(cx, py + ph / 2, 9, 5, 0, 0, Math.PI * 2);
            ctx.stroke();
            // Penalty boxes & goals
            ctx.strokeRect(px, py + 6, 12, ph - 12);
            ctx.strokeRect(px + pw - 12, py + 6, 12, ph - 12);

            // Animated Mini Players & Ball on Pitch
            for (let mp = 0; mp < 6; mp++) {
              const mx =
                px + 14 + mp * 13 + Math.sin(t * 3 + mp) * 4;
              const my =
                py + 8 + ((mp * 11) % 14) + Math.cos(t * 3 + mp) * 2;
              ctx.fillStyle = mp < 3 ? club.primaryColor : '#ffffff';
              ctx.beginPath();
              ctx.arc(mx, my, 2, 0, Math.PI * 2);
              ctx.fill();
            }

            // 4. Cantilevered Roof Canopy Ring & Radial Steel Trusses
            ctx.save();
            ctx.fillStyle = 'rgba(226, 232, 240, 0.2)';
            ctx.beginPath();
            ctx.ellipse(cx, cy - 3, outerRx * 1.02, outerRy * 1.02, 0, 0, Math.PI * 2);
            ctx.ellipse(
              cx,
              cy - 1,
              outerRx * 0.72,
              outerRy * 0.68,
              0,
              0,
              Math.PI * 2,
              true,
            );
            ctx.fill();

            ctx.strokeStyle = 'rgba(248, 250, 252, 0.55)';
            ctx.lineWidth = 1.1;
            for (let tr = 0; tr < 18; tr++) {
              const ang = (tr / 18) * Math.PI * 2;
              ctx.beginPath();
              ctx.moveTo(
                cx + Math.cos(ang) * (outerRx * 0.72),
                cy - 1 + Math.sin(ang) * (outerRy * 0.68),
              );
              ctx.lineTo(
                cx + Math.cos(ang) * (outerRx * 1.02),
                cy - 3 + Math.sin(ang) * (outerRy * 1.02),
              );
              ctx.stroke();
            }
            ctx.restore();

            // 5. Monumental Wembley-Style Suspension Arch & 4 Corner Lattice Floodlight Towers
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(cx - outerRx * 0.98, cy);
            ctx.quadraticCurveTo(cx, 4, cx + outerRx * 0.98, cy);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
            ctx.lineWidth = 1.2;
            for (let cb = -4; cb <= 4; cb++) {
              const frac = cb / 5;
              const cbx = cx + frac * outerRx * 0.85;
              const archY = cy - (1 - frac * frac) * 28;
              ctx.beginPath();
              ctx.moveTo(cbx, archY);
              ctx.lineTo(cbx, cy - 12);
              ctx.stroke();
            }

            // 4 Corner Floodlight Lattice Towers & LED Racks
            [-88, -56, 56, 88].forEach((ox, idx) => {
              const tx = cx + ox;
              const baseTy = idx === 0 || idx === 3 ? cy - 8 : cy - 22;
              const topTy = baseTy - 18;
              ctx.strokeStyle = '#cbd5e1';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.moveTo(tx - 2, baseTy);
              ctx.lineTo(tx, topTy);
              ctx.moveTo(tx + 2, baseTy);
              ctx.lineTo(tx, topTy);
              ctx.stroke();

              // Rectangular Floodlight Head Array
              ctx.fillStyle = '#fef08a';
              ctx.strokeStyle = '#0f172a';
              ctx.lineWidth = 1;
              ctx.fillRect(tx - 6, topTy - 5, 12, 5);
              ctx.strokeRect(tx - 6, topTy - 5, 12, 5);
            });
          } else if (modeId === 'DRESSING_ROOM') {
            // 06. LOCKER ROOM: Hung Home & Away Jerseys swaying + Captain stickman
            [
              { x: 62, col: club.primaryColor, sec: club.secondaryColor },
              { x: 114, col: club.awayColor, sec: club.awaySecondaryColor },
            ].forEach((j, idx) => {
              const sway = Math.sin(t * 3.5 + idx) * 2;
              ctx.fillStyle = j.col;
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.roundRect(j.x - 16 + sway, 22, 32, 40, 5);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = j.sec;
              ctx.fillRect(j.x - 4 + sway, 23, 8, 38);
            });
            drawMiniStick(
              186,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'ARMS_UP',
            );
          } else if (modeId === 'STICKMAN_ANIMATIONS') {
            // 07. CELEBRATIONS: Knee slide + backflip + confetti burst
            const slideX = 65 + ((t * 45) % 55);
            drawMiniStick(
              slideX,
              78,
              club.primaryColor,
              club.secondaryColor,
              0,
              'SLIDE',
            );
            drawMiniStick(
              182,
              74,
              club.primaryColor,
              club.secondaryColor,
              1.5,
              'ARMS_UP',
            );
            for (let c = 0; c < 14; c++) {
              const cx = ((c * 37 + t * 40) % (w - 24)) + 12;
              const cy = ((c * 23 + t * 55) % 75) + 8;
              ctx.fillStyle =
                c % 3 === 0 ? '#fbbf24' : c % 3 === 1 ? '#10b981' : '#38bdf8';
              ctx.fillRect(cx, cy, 4, 3);
            }
          } else if (modeId === 'MUSIC_LIBRARY') {
            // 08. JUKEBOX: Pulsing EQ bars + Brass trumpeter & DJ stickman
            for (let b = 0; b < 16; b++) {
              const bh =
                12 +
                Math.abs(Math.sin(t * 8 + b * 0.55)) * 42;
              ctx.fillStyle = b % 2 === 0 ? '#10b981' : '#f59e0b';
              ctx.fillRect(24 + b * 13.5, turfY - bh, 9, bh);
            }
            drawMiniStick(
              76,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'ARMS_UP',
            );
            drawMiniStick(
              184,
              76,
              '#f59e0b',
              '#0f172a',
              1.2,
              'ARMS_UP',
            );
          } else if (modeId === 'LEAGUE') {
            // 09. TOURNAMENT: Gleaming Championship Trophy on Podium flanked by 2 Captains
            ctx.fillStyle = '#fbbf24';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 20, 56, 40, 34, 5);
            ctx.fill();
            ctx.stroke();

            // Trophy cup
            const cupY = 38 + Math.sin(t * 5) * 3;
            ctx.fillStyle = '#fef08a';
            ctx.beginPath();
            ctx.arc(w / 2, cupY, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            drawMiniStick(
              68,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'ARMS_UP',
            );
            drawMiniStick(
              192,
              76,
              '#38bdf8',
              '#ffffff',
              1.1,
              'ARMS_UP',
            );
          } else if (modeId === 'CLUB_MASCOT') {
            // 11. CLUB MASCOT: Non-Humanoid Guardian Mascot (1 of 50!) cheering with aura & sparkles
            const mSpec = getClubMascotSpec(
              getDefaultMascotForCountry(club.countryCode),
            );
            drawClubMascotCanvas(ctx, w / 2 - 20, 72, mSpec, 8, t, true);
            drawMiniStick(
              w / 2 + 48,
              76,
              club.primaryColor,
              club.secondaryColor,
              0.8,
              'ARMS_UP',
            );
            for (let c = 0; c < 12; c++) {
              const cxPos = ((c * 31 + t * 50) % (w - 30)) + 15;
              const cyPos = ((c * 19 + t * 40) % 65) + 10;
              ctx.fillStyle = c % 2 === 0 ? '#fbbf24' : '#10b981';
              ctx.fillRect(cxPos, cyPos, 4, 3);
            }
          } else if (modeId === 'BECOME_A_LEGEND') {
            // 12. BECOME A LEGEND: Custom-crowned Stickman Legend with Golden Boots & Ballon d'Or Star Aura
            const lx = w / 2 - 24;
            const ly = 74;
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(lx, ly - 6, 26 + Math.sin(t * 7) * 3, 0, Math.PI * 2);
            ctx.stroke();
            drawMiniStick(
              lx,
              ly,
              club.primaryColor,
              '#fbbf24',
              0,
              'KICK',
            );
            // Golden Crown above Legend
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.moveTo(lx - 6, ly - 24);
            ctx.lineTo(lx - 4, ly - 31);
            ctx.lineTo(lx, ly - 27);
            ctx.lineTo(lx + 4, ly - 31);
            ctx.lineTo(lx + 6, ly - 24);
            ctx.closePath();
            ctx.fill();
            // Juggling Golden Football
            const by = 52 - Math.abs(Math.sin(t * 8)) * 18;
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(lx + 18, by, 5, 0, Math.PI * 2);
            ctx.fill();
            // ★ 99 OVR Badge
            ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(w / 2 + 22, 26, 98, 42, 7);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#fef08a';
            fitCanvasText(ctx, '★ YOU • 99 OVR', 88, 10, 8, '900');
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('★ YOU • 99 OVR', w / 2 + 71, 40);
            ctx.fillStyle = '#34d399';
            fitCanvasText(ctx, 'CUSTOM LEGEND', 88, 8.5, 7, '900');
            ctx.fillText('CUSTOM LEGEND', w / 2 + 71, 56);
          } else if (modeId === 'SPONSORS_PRESS') {
            // 13. SPONSORS: Scrolling Perimeter LED Ad-Board, Press Desk Microphones, Camera Flashbulbs & Suited Investor Presenting Golden +CR Contract!
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.6;
            ctx.fillRect(10, 8, w - 20, 17);
            ctx.strokeRect(10, 8, w - 20, 17);
            ctx.save();
            ctx.beginPath();
            ctx.rect(12, 9, w - 24, 15);
            ctx.clip();
            const scrollX = w - ((t * 48) % (w + 180));
            ctx.fillStyle = '#34d399';
            ctx.font = '900 8.5px "Chakra Petch", sans-serif';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(
              '📺 HYPERSTREAM 8K • 👟 AEROSTRIKE • ⚡ VOLTEDGE • 🛫 SKYDYNATY',
              scrollX,
              16.5,
            );
            ctx.restore();

            // Left: Head Coach at Press Desk with 3 Microphones
            drawMiniStick(64, 74, '#1e3a8a', '#fbbf24', 0, 'ARMS_UP');
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(22, 68, 84, 22, 4);
            ctx.fill();
            ctx.stroke();
            drawCountryFlagOnCanvas(ctx, club.countryCode, 28, 73, 18, 12, {
              borderRadius: 2,
              borderColor: '#ffffff',
              borderWidth: 0.7,
            });
            [46, 64, 82].forEach((mx, mi) => {
              ctx.strokeStyle = '#cbd5e1';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(mx, 68);
              ctx.lineTo(mx, 58);
              ctx.stroke();
              ctx.fillStyle = mi === 1 ? '#ef4444' : '#fbbf24';
              ctx.beginPath();
              ctx.arc(mx, 57, 2.5, 0, Math.PI * 2);
              ctx.fill();
            });

            // Right: Suited Investor Stickman Presenting Golden +CR Contract!
            drawMiniStick(210, 76, '#0f172a', '#10b981', 1.3, 'ARMS_UP');
            const chequeFloat = Math.sin(t * 5) * 2.5;
            ctx.fillStyle = '#fef3c7';
            ctx.strokeStyle = '#f59e0b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(122, 32 + chequeFloat, 74, 38, 6);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#065f46';
            fitCanvasText(ctx, 'AD CONTRACT', 66, 7.8, 6.8, '900');
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('AD CONTRACT', 159, 43 + chequeFloat);
            ctx.fillStyle = '#b45309';
            fitCanvasText(ctx, '+4,000 CR', 66, 10.5, 8, '900');
            ctx.fillText('+4,000 CR', 159, 58 + chequeFloat);

            // Popping Camera Flashbulbs
            for (let fl = 0; fl < 3; fl++) {
              if (Math.sin(t * 13 + fl * 2.1) > 0.62) {
                const fx = 30 + fl * 32;
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(fx, 85, 5.5, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          } else if (modeId === 'WORLD_ATLAS') {
            // 14. WORLD ATLAS: Spinning Meridian Globe Flanked by Stickman Flag-Bearers Waving Real Country Flags + Rising #1 Stars!
            const gx = w / 2;
            const gy = 48;
            ctx.save();
            ctx.translate(gx, gy);
            ctx.fillStyle = '#0f172a';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(0, 0, 27, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 1.1;
            [-13, 0, 13].forEach((latY) => {
              const hw = Math.sqrt(Math.max(1, 27 * 27 - latY * latY));
              ctx.beginPath();
              ctx.moveTo(-hw, latY);
              ctx.lineTo(hw, latY);
              ctx.stroke();
            });
            for (let m = 0; m < 3; m++) {
              const ph = ((t * 0.65 + m / 3) % 1) * Math.PI;
              const rx = Math.max(2, Math.abs(Math.cos(ph)) * 26);
              ctx.beginPath();
              ctx.ellipse(0, 0, rx, 26, 0, 0, Math.PI * 2);
              ctx.stroke();
            }
            ctx.restore();

            // Left & Right Stickman National Flag-Bearers Waving Real Country Flags!
            const rivalCode = club.countryCode === 'ARG' ? 'BRA' : 'ARG';
            [
              {
                sx: 48,
                col: club.primaryColor,
                sec: club.secondaryColor,
                code: club.countryCode,
                poleDx: 16,
              },
              {
                sx: w - 48,
                col: '#38bdf8',
                sec: '#ffffff',
                code: rivalCode,
                poleDx: -38,
              },
            ].forEach((fb, idx) => {
              drawMiniStick(fb.sx, 76, fb.col, fb.sec, idx * 1.4, 'ARMS_UP');
              const px = fb.sx + (idx === 0 ? 14 : -14);
              ctx.strokeStyle = '#f8fafc';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(px, 86);
              ctx.lineTo(px, 24);
              ctx.stroke();
              const wave = Math.sin(t * 6 + idx) * 2.5;
              drawCountryFlagOnCanvas(
                ctx,
                fb.code,
                fb.sx + fb.poleDx,
                25 + wave,
                24,
                16,
                { borderRadius: 2, borderColor: '#ffffff', borderWidth: 0.9 },
              );
            });

            // Rising Golden #1 World Ranking Stars
            for (let st = 0; st < 3; st++) {
              const sy = 76 - (((t * 24 + st * 22) % 62));
              const sx = gx - 26 + st * 26;
              ctx.fillStyle = '#fbbf24';
              ctx.font = '900 9px "Chakra Petch", sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(st === 1 ? '★#1' : '★', sx, sy);
            }
          } else if (modeId === 'SOCIAL_FLEX') {
            // 10. SOCIAL: Live Stickman Viral Streamer & Smartphone Ring-Light Studio!
            // 1. Tripod & Glowing Neon Ring-Light on Left-Center
            const ringX = 68;
            const ringY = 44;
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(ringX, ringY + 18);
            ctx.lineTo(ringX, 92);
            ctx.moveTo(ringX, 78);
            ctx.lineTo(ringX - 14, 94);
            ctx.moveTo(ringX, 78);
            ctx.lineTo(ringX + 14, 94);
            ctx.stroke();

            // Pulsing Ring-Light Halo
            const ringPulse = 16 + Math.sin(t * 7) * 1.8;
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 4.2;
            ctx.beginPath();
            ctx.arc(ringX, ringY, Math.max(8, ringPulse), 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.6;
            ctx.stroke();

            // Stickman Creator Performing Viral Freestyle Juggling in Front of Ring-Light!
            drawMiniStick(
              118,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'KICK',
            );
            const jugY = 50 - Math.abs(Math.sin(t * 8.5)) * 20;
            ctx.fillStyle = '#fbbf24';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(134, jugY, 4.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            // Smartphone Vertical Live-Stream Frame on Right
            const phX = 168;
            const phY = 12;
            const phW = 74;
            const phH = 82;
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(phX, phY, phW, phH, 9);
            ctx.fill();
            ctx.stroke();

            // LIVE Red Pill & Rising 100K+ Follower Counter Inside Smartphone
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.roundRect(phX + 7, phY + 7, 30, 12, 4);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 7.5px "Chakra Petch", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('LIVE', phX + 22, phY + 13);

            const fakeCount = 125 + Math.floor((t * 14) % 870);
            ctx.fillStyle = '#34d399';
            fitCanvasText(ctx, `${fakeCount}K+ FANS`, 62, 9, 7, '900');
            ctx.fillText(`${fakeCount}K+ FANS`, phX + phW / 2, phY + 31);

            // Floating Viral Reactions (🔥 ❤️ ⚽ 👑) Rising Inside Smartphone
            const reacts = ['🔥', '❤️', '⚽', '👑'];
            for (let ri = 0; ri < 4; ri++) {
              const ry = phY + 74 - (((t * 28 + ri * 16) % 44));
              const rx = phX + 14 + ri * 15 + Math.sin(t * 5 + ri) * 2.5;
              ctx.font = '10px sans-serif';
              ctx.fillText(reacts[ri % reacts.length], rx, ry);
            }

            // Studio Camera Flashes
            if (Math.sin(t * 14) > 0.68) {
              ctx.fillStyle = 'rgba(255,255,255,0.85)';
              ctx.beginPath();
              ctx.arc(36, 30, 6.5, 0, Math.PI * 2);
              ctx.fill();
            }
          } else if (modeId === 'PASSPORT') {
            // 16. PASSPORT: Illuminated Golden Manager ID Passport Card + Flag + Rising Trophy/OVR Stamp + Manager, Captain & Mascot!
            const cardFloat = Math.sin(t * 4) * 2.2;
            const px = w / 2 - 48;
            const py = 12 + cardFloat;
            const pw = 96;
            const ph = 70;

            // Golden Passport Aura
            const passBeam = ctx.createLinearGradient(w / 2, 0, w / 2, turfY);
            passBeam.addColorStop(0, 'rgba(251, 191, 36, 0.34)');
            passBeam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = passBeam;
            ctx.fillRect(px - 18, 0, pw + 36, turfY);

            // Golden Manager ID Passport Card
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(px, py, pw, ph, 8);
            ctx.fill();
            ctx.stroke();

            // Country Flag & Slot Header inside Passport Card
            drawCountryFlagOnCanvas(
              ctx,
              club.countryCode,
              px + 8,
              py + 8,
              24,
              16,
              { borderRadius: 2.5, borderColor: '#ffffff', borderWidth: 0.9 },
            );
            ctx.fillStyle = '#fef08a';
            fitCanvasText(ctx, 'SLOT #01/50', 54, 8.5, 7, '900');
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('SLOT #01/50', px + 36, py + 16);

            // Manager Nameplate Strip
            ctx.fillStyle = '#064e3b';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(px + 8, py + 29, pw - 16, 17, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            fitCanvasText(ctx, '👤 MANAGER ID', pw - 22, 8.5, 7, '900');
            ctx.textAlign = 'center';
            ctx.fillText('👤 MANAGER ID', w / 2, py + 37.5);

            // Rising Trophy / OVR Verification Stamp
            const stampLift = Math.abs(Math.sin(t * 5)) * 3;
            ctx.fillStyle = '#fbbf24';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.roundRect(px + 12, py + 50 - stampLift, pw - 24, 14, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#020617';
            fitCanvasText(ctx, `🏆 ${club.baseOvr} OVR ★`, pw - 28, 8.5, 7, '900');
            ctx.fillText(`🏆 ${club.baseOvr} OVR ★`, w / 2, py + 57 - stampLift);

            // Left: Head Coach in Couture
            ctx.save();
            ctx.translate(42, 74);
            ctx.scale(1.38, 1.38);
            drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, 1, '', {
              hideNameplate: true,
              hideSpeechBubble: true,
            });
            ctx.restore();

            // Right: Captain + Guardian Mascot
            drawMiniStick(
              w - 64,
              76,
              club.primaryColor,
              club.secondaryColor,
              0.7,
              'ARMS_UP',
            );
            const mSpec = getClubMascotSpec(
              getDefaultMascotForCountry(club.countryCode),
            );
            ctx.save();
            ctx.translate(w - 26, 76);
            ctx.scale(-0.95, 0.95);
            drawClubMascotCanvas(ctx, 0, 0, mSpec, 6, t, true);
            ctx.restore();
          } else {
            // 15. TROPHIES: Illuminated Glass Trophy Vault & Golden Pedestal with Two Stickman Captains!
            // Ceiling Golden Museum Spotlight Cone
            const vaultBeam = ctx.createLinearGradient(w / 2, 0, w / 2, turfY);
            vaultBeam.addColorStop(0, 'rgba(251, 191, 36, 0.38)');
            vaultBeam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = vaultBeam;
            ctx.beginPath();
            ctx.moveTo(w / 2 - 14, 0);
            ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 32, 14, 64, 78, 8);
            ctx.fill();
            ctx.stroke();

            // Velvet & Marble Pedestal Base
            ctx.fillStyle = '#991b1b';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 24, 62, 48, 28, 4);
            ctx.fill();
            ctx.stroke();

            // Gleaming Golden Championship Trophy Cup Floating on Pedestal
            const liftY = 38 + Math.sin(t * 4.5) * 2.5;
            ctx.fillStyle = '#fbbf24';
            ctx.strokeStyle = '#fef08a';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(w / 2 - 13, liftY - 12);
            ctx.lineTo(w / 2 + 13, liftY - 12);
            ctx.quadraticCurveTo(w / 2 + 11, liftY + 6, w / 2, liftY + 8);
            ctx.quadraticCurveTo(w / 2 - 11, liftY + 6, w / 2 - 13, liftY - 12);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.fillRect(w / 2 - 3.5, liftY + 8, 7, 9);
            ctx.fillRect(w / 2 - 10, liftY + 16, 20, 4);

            // Two Stickman Captains Flanking the Vault Raising Silverware!
            drawMiniStick(
              54,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'ARMS_UP',
            );
            drawMiniStick(
              w - 54,
              76,
              club.awayColor,
              club.primaryColor,
              1.4,
              'ARMS_UP',
            );

            // Golden Vault Confetti Sparkles
            for (let sp = 0; sp < 10; sp++) {
              const sx = ((sp * 29 + t * 32) % (w - 24)) + 12;
              const sy = ((sp * 17 + t * 28) % 68) + 8;
              ctx.fillStyle = sp % 2 === 0 ? '#fbbf24' : '#34d399';
              ctx.fillRect(sx, sy, 3.5, 2.5);
            }
          }
        }
      }
      rafId = requestAnimationFrame(renderPreview);
    };
    rafId = requestAnimationFrame(renderPreview);
    return () => cancelAnimationFrame(rafId);
  }, [club, modeId]);

  return <canvas ref={canvasRef} />;
}

/**
 * 18. AAA CONSOLE-GRADE 4-TAB `⚙️ GAME SETTINGS` MODAL
 * Consolidates all gameplay rules, audio mastering, commentary voice models,
 * 22 languages, and career save management into one clean modal so the top bar stays clutter-free!
 */
export type ConsoleSettingsTabId =
  | 'SAVE_PROFILES'
  | 'AUDIO'
  | 'GAMEPLAY'
  | 'LANG_SAVE';

export function ConsoleSettingsModal({
  initialTab = 'SAVE_PROFILES',
  profilesRegistry,
  profileStatusBanner,
  onSwitchToProfile,
  onSaveCurrentToSlot,
  onStartFreshProfileInSlot,
  onRenameProfileSlot,
  onDuplicateSlotToEmpty,
  onDeleteProfileSlot,
  bgmVolume = 0.55,
  sfxVolume = 0.75,
  voiceVolume = 0.9,
  onChangeBgmVolume,
  onChangeSfxVolume,
  onChangeVoiceVolume,
  playMode = 'CASUAL',
  onSelectPlayMode,
  customMatchDuration,
  onSelectMatchDuration,
  autoSubEnabled,
  onToggleAutoSub,
  autoManageEnabled,
  onToggleAutoManage,
  heroMomentsEnabled,
  onToggleHeroMoments,
  showVsCoachPanels,
  onToggleVsCoachPanels,
  showPitchHeatmap,
  onTogglePitchHeatmap,
  isSfxMuted,
  onToggleSfxMute,
  isMusicMuted,
  onToggleMusicMute,
  stadiumEnhancerEnabled,
  onToggleStadiumEnhancer,
  masteringPreset,
  onSelectMasteringPreset,
  activeTrackTitle,
  onOpenMusicLibrary,
  ttsEnabled,
  onToggleTts,
  leoVoiceLabel,
  maxVoiceLabel,
  onCycleLeoVoice,
  onCycleMaxVoice,
  onTestLiveBanter,
  currentLang,
  onSelectLang,
  lastSavedTimeLabel,
  onManualSaveNow,
  onOpenWorldNationsAtlas,
  onResetSavedCareer,
  onWatchRewardedAd,
  onPreviewAttPrompt,
  onPreviewInterstitialAd,
  onClose,
}: {
  initialTab?: ConsoleSettingsTabId;
  profilesRegistry: SaveProfilesRegistry;
  profileStatusBanner?: string;
  onSwitchToProfile: (slotId: number) => void;
  onSaveCurrentToSlot: (slotId: number, customName?: string) => void;
  onStartFreshProfileInSlot: (slotId: number, profileName: string) => void;
  onRenameProfileSlot: (slotId: number, newName: string) => void;
  onDuplicateSlotToEmpty: (sourceSlotId: number) => number | null;
  onDeleteProfileSlot: (slotId: number) => void;
  bgmVolume?: number;
  sfxVolume?: number;
  voiceVolume?: number;
  onChangeBgmVolume?: (vol: number) => void;
  onChangeSfxVolume?: (vol: number) => void;
  onChangeVoiceVolume?: (vol: number) => void;
  playMode?: PlayModeType;
  onSelectPlayMode?: (mode: PlayModeType) => void;
  customMatchDuration: number;
  onSelectMatchDuration: (seconds: number) => void;
  autoSubEnabled: boolean;
  onToggleAutoSub: () => void;
  autoManageEnabled: boolean;
  onToggleAutoManage: () => void;
  heroMomentsEnabled: boolean;
  onToggleHeroMoments: () => void;
  showVsCoachPanels: boolean;
  onToggleVsCoachPanels: () => void;
  showPitchHeatmap: boolean;
  onTogglePitchHeatmap: () => void;
  isSfxMuted: boolean;
  onToggleSfxMute: () => void;
  isMusicMuted: boolean;
  onToggleMusicMute: () => void;
  stadiumEnhancerEnabled: boolean;
  onToggleStadiumEnhancer: () => void;
  masteringPreset: StadiumMasteringPresetId;
  onSelectMasteringPreset: (preset: StadiumMasteringPresetId) => void;
  activeTrackTitle: string;
  onOpenMusicLibrary: () => void;
  ttsEnabled: boolean;
  onToggleTts: () => void;
  leoVoiceLabel: string;
  maxVoiceLabel: string;
  onCycleLeoVoice: () => void;
  onCycleMaxVoice: () => void;
  onTestLiveBanter: () => void;
  currentLang: LanguageCode;
  onSelectLang: (code: LanguageCode) => void;
  lastSavedTimeLabel: string;
  onManualSaveNow: () => void;
  onOpenWorldNationsAtlas: () => void;
  onResetSavedCareer: () => void;
  onWatchRewardedAd?: () => void;
  onPreviewAttPrompt?: () => void;
  onPreviewInterstitialAd?: () => void;
  onClose: () => void;
}) {
  const { t: ui } = useI18n();
  const [activeTab, setActiveTab] = useState<ConsoleSettingsTabId>(initialTab);
  const [hapticsOn, setHapticsOn] = useState<boolean>(isHapticsEnabled);
  const [batterySaverOn, setBatterySaverOn] = useState<boolean>(isBatterySaverEnabled);
  const [varFreq, setVarFreq] = useState<VarFrequencyMode>(getVarFrequencySetting);
  const [backupStatusMsg, setBackupStatusMsg] = useState<string>('');
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const usedProfilesCount = Object.keys(profilesRegistry?.slots || {}).length;
  const activeProfileObj =
    profilesRegistry?.slots?.[profilesRegistry.activeSlotId];
  const bgmPct = isMusicMuted ? 0 : Math.round(bgmVolume * 100);
  const sfxPct = isSfxMuted ? 0 : Math.round(sfxVolume * 100);
  const voicePct = !ttsEnabled ? 0 : Math.round(voiceVolume * 100);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Game Settings and 50 Save Profiles"
      data-playground-modal="true"
      className="fixed inset-0 z-[1150] bg-slate-950 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center py-2 pl-[max(16px,env(safe-area-inset-left))] pr-[max(16px,env(safe-area-inset-right))]">
        <div className="m-auto w-[min(94vw,860px)] md:w-[min(94vw,1120px)] max-h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom)-16px)] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col justify-start gap-2.5 overflow-y-auto [-webkit-overflow-scrolling:touch]">
          {/* Modal Top Header + Active Profile Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 shrink-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 leading-normal">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 leading-normal">
                  FOOTBALL: FANTASTIC FCs • {ui.globalEdition}
                </span>
                <span className="text-[10px] font-black bg-slate-950 border border-emerald-500/45 text-amber-300 px-2 py-0.5 rounded leading-normal">
                  {GAME_GENRE_IDENTITY}
                </span>
              </div>
              <h2 className="text-base sm:text-xl font-black text-white flex flex-wrap items-center gap-2 leading-normal">
                <span>⚙️ {ui.settingsHeader}</span>
                {activeProfileObj && (
                  <span className="text-xs font-black bg-emerald-500 text-slate-950 px-2.5 py-0.5 rounded-lg">
                    👤 #{profilesRegistry.activeSlotId}:{' '}
                    {activeProfileObj.profileName}
                  </span>
                )}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="min-w-[48px] min-h-[48px] sm:min-h-[42px] px-4 py-1.5 bg-rose-600 hover:bg-rose-500 text-white border border-rose-400 rounded-xl font-black text-xs shadow-lg">
              ✕ {ui.close}
            </button>
          </div>

          {/* 4 Settings Category Tabs */}
          <div className="grid grid-cols-2 min-[600px]:grid-cols-4 gap-2 shrink-0">
            {(
              [
                {
                  id: 'SAVE_PROFILES',
                  label: `💾 ${ui.tabSaveProfiles} (${usedProfilesCount}/50)`,
                },
                { id: 'AUDIO', label: `🔊 ${ui.tabAudioMixer}` },
                { id: 'GAMEPLAY', label: `🎮 ${ui.tabGameplay}` },
                { id: 'LANG_SAVE', label: `🌍 ${ui.tabLangAtlas}` },
              ] as const
            ).map((tabItem) => (
              <button
                key={tabItem.id}
                type="button"
                onClick={() => {
                  setActiveTab(tabItem.id);
                  gameAudio.playCrispClick();
                }}
                className={`min-h-[48px] sm:min-h-[42px] px-3 py-1.5 rounded-xl font-black text-xs border transition-all ${activeTab === tabItem.id
                  ? 'bg-emerald-500 border-white text-slate-950 shadow-lg'
                  : 'bg-slate-950 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
                  }`}>
                {tabItem.label}
              </button>
            ))}
          </div>

          {/* TAB 1: 💾 SAVE PROFILES (X / 50) — MULTI-USER DEVICE SAVE SYSTEM */}
          {activeTab === 'SAVE_PROFILES' && (
            <SaveProfilesManagerPanel
              registry={profilesRegistry}
              language={currentLang}
              statusBannerText={profileStatusBanner}
              onSwitchToProfile={onSwitchToProfile}
              onSaveCurrentToSlot={onSaveCurrentToSlot}
              onStartFreshProfileInSlot={onStartFreshProfileInSlot}
              onRenameProfileSlot={onRenameProfileSlot}
              onDuplicateSlotToEmpty={onDuplicateSlotToEmpty}
              onDeleteProfileSlot={onDeleteProfileSlot}
            />
          )}

          {/* TAB 2: 🔊 AUDIO & VOICE — GRANULAR 0–100% SLIDERS + EXTERNAL MUSIC PRESET */}
          {activeTab === 'AUDIO' && (
            <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 flex flex-col justify-start gap-2.5">
              {/* 1. Background Music (BGM) Volume Slider (0% - 100%) + 15% External Music Preset */}
              <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs sm:text-sm font-black text-white">
                      🎵 Background Music (BGM) Volume (0% – 100%)
                    </span>
                    <span className="text-xs font-black bg-emerald-500 text-slate-950 px-2.5 py-0.5 rounded-lg">
                      {bgmPct}%
                    </span>
                    <span className="hidden lg:inline text-[11px] font-bold text-slate-400 truncate">
                      Playing: {activeTrackTitle}
                    </span>
                  </div>

                  {/* Quick Presets including 1-Click 15% External Music Mode! */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (onChangeBgmVolume) onChangeBgmVolume(0);
                        else onToggleMusicMute();
                        gameAudio.playCrispClick();
                      }}
                      className={`min-h-[32px] px-2.5 py-0.5 rounded-lg text-[11px] font-black border ${bgmPct === 0
                        ? 'bg-rose-600 border-white text-white'
                        : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'
                        }`}>
                      🔇 0% Mute
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChangeBgmVolume?.(0.15);
                        gameAudio.playConfirmSelect();
                      }}
                      className={`min-h-[32px] px-2.5 py-0.5 rounded-lg text-[11px] font-black border ${bgmPct > 0 && bgmPct <= 18
                        ? 'bg-amber-400 border-white text-slate-950 shadow'
                        : 'bg-amber-950 hover:bg-amber-400 border-amber-400 text-amber-300 hover:text-slate-950'
                        }`}>
                      🔉 Low (15% — External Music Mode)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChangeBgmVolume?.(0.5);
                        gameAudio.playCrispClick();
                      }}
                      className={`min-h-[32px] px-2.5 py-0.5 rounded-lg text-[11px] font-black border ${bgmPct >= 45 && bgmPct <= 58
                        ? 'bg-emerald-500 border-white text-slate-950'
                        : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'
                        }`}>
                      ⚖️ 50% Balanced
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChangeBgmVolume?.(1);
                        gameAudio.playCrispClick();
                      }}
                      className={`min-h-[32px] px-2.5 py-0.5 rounded-lg text-[11px] font-black border ${bgmPct >= 98
                        ? 'bg-emerald-500 border-white text-slate-950'
                        : 'bg-slate-950 border-slate-700 text-slate-300 hover:bg-slate-800'
                        }`}>
                      🔊 100% Max
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={bgmPct}
                  onPointerDown={(e) => {
                    try {
                      e.currentTarget.setPointerCapture(e.pointerId);
                    } catch {
                      // Ignore
                    }
                  }}
                  onChange={(e) =>
                    onChangeBgmVolume?.(Number(e.target.value) / 100)
                  }
                  aria-label="Background Music BGM Volume Slider"
                  className="w-full h-2.5 accent-emerald-400 bg-slate-950 rounded-lg cursor-pointer touch-none select-none"
                />
              </div>

              {/* 2. Match & Stadium SFX Volume + 3. Commentator Voice-Over Volume Side-by-Side */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-col justify-start gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-white">
                        ⚽ Match &amp; Stadium SFX (0% – 100%)
                      </span>
                      <span className="text-xs font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded">
                        {sfxPct}%
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[0, 40, 75, 100].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => {
                            onChangeSfxVolume?.(p / 100);
                            if (p > 0) gameAudio.playCrispClick();
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-black border ${Math.abs(sfxPct - p) <= 5
                            ? 'bg-amber-400 border-white text-slate-950'
                            : 'bg-slate-950 border-slate-700 text-slate-300'
                            }`}>
                          {p}%
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={sfxPct}
                    onPointerDown={(e) => {
                      try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                      } catch {
                        // Ignore
                      }
                    }}
                    onChange={(e) =>
                      onChangeSfxVolume?.(Number(e.target.value) / 100)
                    }
                    aria-label="Match and Stadium SFX Volume Slider"
                    className="w-full h-2.5 accent-amber-400 bg-slate-950 rounded-lg cursor-pointer touch-none select-none"
                  />
                </div>

                <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-col justify-start gap-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-white">
                        🎙️ Commentator Voice Volume (0% – 100%)
                      </span>
                      <span className="text-xs font-black bg-sky-400 text-slate-950 px-2 py-0.5 rounded">
                        {voicePct}%
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[0, 50, 90, 100].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => {
                            onChangeVoiceVolume?.(p / 100);
                            gameAudio.playCrispClick();
                          }}
                          className={`px-2 py-0.5 rounded text-[10px] font-black border ${Math.abs(voicePct - p) <= 5
                            ? 'bg-sky-400 border-white text-slate-950'
                            : 'bg-slate-950 border-slate-700 text-slate-300'
                            }`}>
                          {p}%
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={voicePct}
                    onPointerDown={(e) => {
                      try {
                        e.currentTarget.setPointerCapture(e.pointerId);
                      } catch {
                        // Ignore
                      }
                    }}
                    onChange={(e) =>
                      onChangeVoiceVolume?.(Number(e.target.value) / 100)
                    }
                    aria-label="Commentator Voice-Over Volume Slider"
                    className="w-full h-2.5 accent-sky-400 bg-slate-950 rounded-lg cursor-pointer touch-none select-none"
                  />
                </div>
              </div>

              {/* 3. Leo & Max Voice Models + Mastering Presets + Open Jukebox */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-center">
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={onCycleLeoVoice}
                    className="min-h-[42px] px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/45 text-left truncate">
                    <div className="text-[9px] font-black text-emerald-400 uppercase">
                      🎙️ Leo Voice ↻
                    </div>
                    <div className="text-xs font-black text-white truncate">
                      {leoVoiceLabel}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={onCycleMaxVoice}
                    className="min-h-[42px] px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-500/45 text-left truncate">
                    <div className="text-[9px] font-black text-amber-400 uppercase">
                      🎧 Max Voice ↻
                    </div>
                    <div className="text-xs font-black text-white truncate">
                      {maxVoiceLabel}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={onTestLiveBanter}
                    className="min-h-[42px] px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow">
                    🎤 Test Banter
                  </button>
                </div>

                <div className="lg:col-span-6 flex flex-wrap items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={onToggleStadiumEnhancer}
                    className={`min-h-[40px] px-2.5 py-1 rounded-xl font-black text-[11px] border ${stadiumEnhancerEnabled
                      ? 'bg-amber-500 border-white text-slate-950'
                      : 'bg-slate-900 border-slate-700 text-slate-400'
                      }`}>
                    🔥 Bass Enhancer: {stadiumEnhancerEnabled ? 'ON' : 'OFF'}
                  </button>

                  {STADIUM_MASTERING_PRESETS.map((preset) => {
                    const isAct = preset.id === masteringPreset;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          onSelectMasteringPreset(preset.id);
                          gameAudio.playConfirmSelect();
                        }}
                        className={`min-h-[40px] px-2.5 py-1 rounded-xl text-[11px] font-black border ${isAct
                          ? 'bg-emerald-500 border-white text-slate-950'
                          : 'bg-slate-900 border-slate-700 text-slate-300'
                          }`}>
                        {preset.shortLabel}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenMusicLibrary();
                    }}
                    className="min-h-[40px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow">
                    🎵 Open 08. Jukebox
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 🎮 MATCH & GAMEPLAY */}
          {activeTab === 'GAMEPLAY' && (
            <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-3.5 flex flex-col justify-start gap-2.5 flex-1 min-h-0 overflow-hidden">
              {onSelectPlayMode && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-2 border-b border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPlayMode('CASUAL');
                      gameAudio.playConfirmSelect();
                    }}
                    className={`min-h-[52px] p-2.5 rounded-xl border-2 text-left flex flex-col justify-start transition-all ${playMode === 'CASUAL'
                      ? 'bg-emerald-500 border-white text-slate-950 shadow-lg'
                      : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                      }`}>
                    <span className="text-xs font-black">
                      🌿 Stress-Free Casual Mode{' '}
                      {playMode === 'CASUAL' ? '✓ ACTIVE' : ''}
                    </span>
                    <span
                      className={`text-[10px] font-bold ${playMode === 'CASUAL'
                        ? 'text-slate-900'
                        : 'text-slate-400'
                        }`}>
                      Relaxed AI pressing, -50% injuries, generous stamina
                      recovery &amp; zero score decay!
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectPlayMode('COMPETITIVE');
                      gameAudio.playConfirmSelect();
                    }}
                    className={`min-h-[52px] p-2.5 rounded-xl border-2 text-left flex flex-col justify-start transition-all ${playMode === 'COMPETITIVE'
                      ? 'bg-amber-400 border-white text-slate-950 shadow-lg'
                      : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                      }`}>
                    <span className="text-xs font-black">
                      🏆 High-Score Competitive Mode{' '}
                      {playMode === 'COMPETITIVE' ? '✓ ACTIVE' : ''}
                    </span>
                    <span
                      className={`text-[10px] font-bold ${playMode === 'COMPETITIVE'
                        ? 'text-slate-900'
                        : 'text-slate-400'
                        }`}>
                      1.00x–3.50x Score Multiplier for live play, manual
                      counters, shouts &amp; giant-killing!
                    </span>
                  </button>
                </div>
              )}

              <div>
                <div className="text-xs font-black text-amber-400 uppercase mb-1.5">
                  ⏱️ Match Real Duration
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {MATCH_DURATION_OPTIONS.map((opt) => {
                    const isAct = customMatchDuration === opt.seconds;
                    return (
                      <button
                        key={opt.seconds}
                        type="button"
                        onClick={() => {
                          onSelectMatchDuration(opt.seconds);
                          gameAudio.playConfirmSelect();
                        }}
                        className={`min-h-[42px] px-3 py-1.5 rounded-xl font-black text-xs border transition-all ${isAct
                          ? 'bg-emerald-500 border-white text-slate-950 shadow'
                          : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                          }`}>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onToggleAutoSub}
                  className={`min-h-[48px] p-2.5 rounded-xl border text-left flex items-center justify-between ${autoSubEnabled
                    ? 'bg-emerald-950 border-emerald-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                  <div>
                    <div className="text-xs font-black">
                      🔄 Auto-Substitutions
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Auto-sub fatigued (&lt;58%) starters
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-black text-xs text-emerald-400">
                    {autoSubEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onToggleAutoManage}
                  className={`min-h-[48px] p-2.5 rounded-xl border text-left flex items-center justify-between ${autoManageEnabled
                    ? 'bg-emerald-950 border-emerald-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                  <div>
                    <div className="text-xs font-black">
                      🧠 Auto-Coach Assistant
                    </div>
                    <div className="text-[10px] text-slate-400">
                      AI fires shouts &amp; halftime talks
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-black text-xs text-emerald-400">
                    {autoManageEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onToggleHeroMoments}
                  className={`min-h-[48px] p-2.5 rounded-xl border text-left flex items-center justify-between ${heroMomentsEnabled
                    ? 'bg-emerald-950 border-emerald-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                  <div>
                    <div className="text-xs font-black">
                      ⚡ Freeze-Frame Hero Moments
                    </div>
                    <div className="text-[10px] text-slate-400">
                      3.5s slow-mo 1-on-1 breakaways
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-black text-xs text-emerald-400">
                    {heroMomentsEnabled ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onToggleVsCoachPanels}
                  className={`min-h-[48px] p-2.5 rounded-xl border text-left flex items-center justify-between ${showVsCoachPanels
                    ? 'bg-emerald-950 border-emerald-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                  <div>
                    <div className="text-xs font-black">
                      🤼 VS Coach Touchline Docks
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Show coaches beside live pitch
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-black text-xs text-emerald-400">
                    {showVsCoachPanels ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onTogglePitchHeatmap}
                  className={`min-h-[48px] p-2.5 rounded-xl border text-left flex items-center justify-between ${showPitchHeatmap
                    ? 'bg-amber-950 border-amber-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                  <div>
                    <div className="text-xs font-black">
                      🔥 2D Pitch Heatmap &amp; Passing Web Overlay
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Render real-time positional heat zones &amp; passing
                      triangles on the pitch
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-black text-xs text-amber-400">
                    {showPitchHeatmap ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !hapticsOn;
                    setHapticsEnabled(next);
                    setHapticsOn(next);
                    gameAudio.playConfirmSelect();
                  }}
                  className={`min-h-[48px] p-2.5 rounded-xl border text-left flex items-center justify-between ${hapticsOn
                    ? 'bg-emerald-950 border-emerald-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                  <div>
                    <div className="text-xs font-black">
                      📳 Native Haptic Feedback (Taptic Engine)
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Tactile pulses on goals, shots, tackles &amp; whistles
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-black text-xs text-emerald-400">
                    {hapticsOn ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const next = !batterySaverOn;
                    setBatterySaverEnabled(next);
                    setBatterySaverOn(next);
                    gameAudio.playConfirmSelect();
                  }}
                  className={`min-h-[48px] p-2.5 rounded-xl border text-left flex items-center justify-between sm:col-span-2 ${batterySaverOn
                    ? 'bg-amber-950 border-amber-400 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}>
                  <div>
                    <div className="text-xs font-black">
                      🔋 30 FPS Battery Saver Mode
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Caps pitch rendering at 30 FPS to reduce heat &amp; extend
                      iOS battery life
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-slate-950 font-black text-xs text-amber-400">
                    {batterySaverOn ? 'ON' : 'OFF'}
                  </span>
                </button>

                <div className="min-h-[48px] p-2.5 rounded-xl border bg-slate-900 border-slate-800 text-slate-200 flex items-center justify-between gap-2 sm:col-span-2">
                  <div>
                    <div className="text-xs font-black">
                      📺 VAR Review Frequency
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Offside lines, penalty box monitor &amp; card checks
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {(['REALISTIC', 'HIGH_DRAMA', 'OFF'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setVarFrequencySetting(m);
                          setVarFreq(m);
                          gameAudio.playCrispClick();
                        }}
                        className={`px-2 py-1 rounded-lg text-[10px] font-black border ${varFreq === m
                          ? 'bg-amber-400 text-slate-950 border-white'
                          : 'bg-slate-950 text-slate-300 border-slate-700'
                          }`}>
                        {m === 'REALISTIC' ? 'Realistic' : m === 'HIGH_DRAMA' ? 'High Drama' : 'Off'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: 🌍 LANGUAGE & ATLAS */}
          {activeTab === 'LANG_SAVE' && (
            <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-3.5 sm:p-4 flex flex-col justify-start gap-3">
              <div>
                <div className="text-xs font-black text-emerald-400 uppercase mb-2">
                  🌍 10-Language Broadcast Localization (Saved Per Profile!)
                </div>
                <div
                  data-i18n-skip="true"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                  {LANGUAGES_LIST.slice(0, 2).map((l) => {
                    const isSel = l.code === currentLang;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          onSelectLang(l.code);
                          gameAudio.playConfirmSelect();
                        }}
                        className={`min-h-[48px] px-3.5 py-2 rounded-xl border-2 text-left flex items-center justify-between gap-2 transition-all ${isSel
                          ? 'bg-emerald-500 border-white text-slate-950 font-black shadow-lg'
                          : 'bg-slate-900 border-emerald-500/40 text-slate-100 hover:bg-slate-800 font-bold'
                          }`}>
                        <span className="flex items-center gap-2.5 min-w-0">
                          <CountryFlag
                            country={l.code}
                            flagEmoji={l.flag}
                            size={20}
                          />
                          <span className="text-sm font-black truncate">
                            {l.nativeName}
                          </span>
                        </span>
                        <span
                          className={`text-[11px] font-black px-2 py-0.5 rounded-md ${isSel
                            ? 'bg-slate-950 text-emerald-300'
                            : 'bg-slate-950 text-amber-300'
                            }`}>
                          {l.code.toUpperCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  data-i18n-skip="true"
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {LANGUAGES_LIST.slice(2).map((l) => {
                    const isSel = l.code === currentLang;
                    return (
                      <button
                        key={l.code}
                        type="button"
                        onClick={() => {
                          onSelectLang(l.code);
                          gameAudio.playConfirmSelect();
                        }}
                        className={`min-h-[44px] px-3 py-1.5 rounded-xl border text-left flex items-center justify-between gap-1.5 transition-all ${isSel
                          ? 'bg-emerald-500 border-white text-slate-950 font-black shadow'
                          : 'bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800 font-bold'
                          }`}>
                        <span className="flex items-center gap-2 min-w-0">
                          <CountryFlag
                            country={l.code}
                            flagEmoji={l.flag}
                            size={16}
                          />
                          <span className="text-xs truncate">
                            {l.nativeName}
                          </span>
                        </span>
                        <span className="text-[10px] opacity-80 shrink-0">
                          {l.code.toUpperCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onManualSaveNow}
                  className="min-h-[48px] px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow">
                  💾 {ui.quickSaveProfile} ({lastSavedTimeLabel})
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenWorldNationsAtlas();
                  }}
                  className="min-h-[48px] px-3 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow">
                  🌍 {ui.browseWorldAtlas}
                </button>

                <button
                  type="button"
                  onClick={onResetSavedCareer}
                  className="min-h-[48px] px-3 py-2 bg-rose-600 hover:bg-rose-500 text-white font-black text-xs rounded-xl shadow">
                  🗑️ {ui.resetCurrentProfile}
                </button>
              </div>

              {(onWatchRewardedAd || onPreviewAttPrompt || onPreviewInterstitialAd) && (
                <div className="bg-slate-950 border border-amber-400/45 rounded-xl p-2.5 flex flex-col gap-2">
                  <div className="text-[11px] font-black text-amber-300 uppercase">
                    📺 iOS AdMob &amp; ATT Simulation (Non-EU App Store Ready)
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {onPreviewAttPrompt && (
                      <button
                        type="button"
                        onClick={onPreviewAttPrompt}
                        className="min-h-[38px] px-3 py-1.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-xs rounded-xl">
                        🛡️ Preview iOS ATT Prompt
                      </button>
                    )}
                    {onWatchRewardedAd && (
                      <button
                        type="button"
                        onClick={onWatchRewardedAd}
                        className="min-h-[38px] px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl">
                        📺 Test Rewarded Ad (+300 CR)
                      </button>
                    )}
                    {onPreviewInterstitialAd && (
                      <button
                        type="button"
                        onClick={onPreviewInterstitialAd}
                        className="min-h-[38px] px-3 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl">
                        🎬 Test Post-Match Interstitial
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const json = exportCareerBackupJson();
                      const blob = new Blob([json], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'football-fantastic-fcs-backup.json';
                      a.click();
                      URL.revokeObjectURL(url);
                      if (navigator.clipboard?.writeText) {
                        void navigator.clipboard.writeText(json).catch(() => { });
                      }
                      setBackupStatusMsg('✅ Career backup exported!');
                      gameAudio.playConfirmSelect();
                    } catch {
                      setBackupStatusMsg('⚠️ Export failed on this device.');
                    }
                  }}
                  className="min-h-[40px] px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 font-black text-xs rounded-xl">
                  📤 Export Career Backup (.json)
                </button>

                <button
                  type="button"
                  onClick={() => backupFileInputRef.current?.click()}
                  className="min-h-[40px] px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-black text-xs rounded-xl">
                  📥 Import Career Backup (.json)
                </button>

                <input
                  ref={backupFileInputRef}
                  type="file"
                  accept=".json,application/json"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    e.target.value = '';
                    if (!file) return;
                    try {
                      const text = await file.text();
                      const { importedCount } = await importCareerBackupJson(text);
                      setBackupStatusMsg(
                        `✅ Restored ${importedCount} save keys! Reloading...`,
                      );
                      gameAudio.playConfirmSelect();
                      window.setTimeout(() => window.location.reload(), 700);
                    } catch {
                      setBackupStatusMsg('⚠️ Invalid backup JSON file.');
                      gameAudio.playErrorBuzz();
                    }
                  }}
                />

                {backupStatusMsg && (
                  <span className="text-xs font-bold text-emerald-400">
                    {backupStatusMsg}
                  </span>
                )}
              </div>
            </div>
          )}

          <div
            id="privacy-policy"
            data-privacy-policy="true"
            className="mt-2 pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-emerald-400">Privacy Policy:</strong>{' '}
              100% offline single-player game. Zero personal data collected,
              zero third-party tracking or analytics. All 50 career slots and
              settings are stored locally on your device.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 19. LIVE 60 FPS STICKMAN RUNNING, PASSING & SCORING A GOAL LOADING ANIMATION SPLASH
 * Synchronized directly to `progress` (0% ➔ 100%) across the 2.75–3.0 second load:
 *  - 0%–38%: Build-Up Run & Dribble (Midfielder #10 sprints forward dribbling the rotating football)
 *  - 38%–62%: Through-Ball Pass & Striker Sprint (#10 threads a glowing emerald through-ball to Striker #9)
 *  - 62%–82%: Top-Bins Cannon Strike & Keeper Dive (#9 unleashes a blazing golden-emerald comet shot while Keeper #1 dives)
 *  - 82%–100%: GOOOAL! Net Ripple, Knee-Slide Celebration & Confetti Burst above "@2026. Developed by MrLuke1618."
 */
export function StickmanGoalLoadingSplashCanvas({
  progress = 0,
  isFadingOut = false,
  onSkipOrFinish,
}: {
  progress?: number;
  isFadingOut?: boolean;
  onSkipOrFinish?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<number>(progress);
  progressRef.current = progress;

  useEffect(() => {
    let rafId = 0;
    const renderSplash = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = 680;
          const h = 250;
          prepareCanvas(ctx, w, h);
          const t = nowMs * 0.001;
          const pct = Math.max(0, Math.min(100, progressRef.current));
          // 5 Explicit Quartiles: 0-25% Kickoff, 25-50% Give-and-Go, 50-75% Through-Ball, 75-95% Top-Bins Strike, 95-100% GOAL!
          const isKickoffPhase = pct < 25;
          const isGiveAndGoPhase = pct >= 25 && pct < 50;
          const isPassPhase = pct >= 50 && pct < 75;
          const isShotPhase = pct >= 75 && pct < 95;
          const isGoalScored = pct >= 95;
          const isDribblePhase = isKickoffPhase || isGiveAndGoPhase;

          // 1. Stadium Night Sky & Floodlight Beams
          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, '#020617');
          sky.addColorStop(0.58, '#0f172a');
          sky.addColorStop(1, '#064e3b');
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          [110, 340, 570].forEach((lx, idx) => {
            const sway = Math.sin(t * 2.4 + idx) * 35;
            const beam = ctx.createLinearGradient(lx, 0, lx + sway, h * 0.85);
            beam.addColorStop(
              0,
              idx === 1
                ? 'rgba(251, 191, 36, 0.26)'
                : 'rgba(16, 185, 129, 0.26)',
            );
            beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(lx - 10, 0);
            ctx.lineTo(lx + 10, 0);
            ctx.lineTo(lx + sway + 70, h * 0.85);
            ctx.lineTo(lx + sway - 70, h * 0.85);
            ctx.closePath();
            ctx.fill();
          });

          // 2. Mowed Emerald Pitch Turf, Halfway Line & Penalty Box
          const turfY = 148;
          for (let i = 0; i < 14; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect(i * (w / 14), turfY, w / 14 + 1, h - turfY);
          }
          ctx.strokeStyle = 'rgba(255,255,255,0.85)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(0, turfY + 4);
          ctx.lineTo(w, turfY + 4);
          ctx.stroke();

          // Penalty box lines on right
          ctx.strokeStyle = 'rgba(255,255,255,0.62)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(450, turfY + 4);
          ctx.lineTo(420, h);
          ctx.lineTo(w, h);
          ctx.stroke();

          // 3. 3D Goalpost & Rippling Net on Right Side
          const goalX = 568;
          const goalTopY = 74;
          const goalBotY = 192;
          const goalElapsed = isGoalScored ? (pct - 82) / 18 : 0;
          const netRipple = isGoalScored
            ? Math.sin(t * 24) * 14 * Math.max(0.25, 1 - goalElapsed * 0.5)
            : 0;

          ctx.save();
          ctx.fillStyle = isGoalScored
            ? 'rgba(16, 185, 129, 0.36)'
            : 'rgba(255, 255, 255, 0.14)';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.moveTo(goalX, goalTopY);
          ctx.lineTo(goalX + 58 + netRipple, goalTopY + 10);
          ctx.lineTo(goalX + 64 + netRipple, goalBotY);
          ctx.lineTo(goalX, goalBotY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Net mesh lines
          ctx.strokeStyle = 'rgba(255,255,255,0.34)';
          ctx.lineWidth = 1.2;
          for (let nx = 10; nx <= 54; nx += 11) {
            ctx.beginPath();
            ctx.moveTo(goalX + nx, goalTopY + (nx / 58) * 10);
            ctx.lineTo(goalX + nx + netRipple * 0.65, goalBotY);
            ctx.stroke();
          }
          for (let ny = goalTopY + 18; ny < goalBotY; ny += 18) {
            ctx.beginPath();
            ctx.moveTo(goalX, ny);
            ctx.lineTo(goalX + 58 + netRipple * 0.75, ny + 4);
            ctx.stroke();
          }
          ctx.restore();

          // Helper to draw an animated cel-shaded running/passing/shooting/knee-sliding Stickman
          const drawRunnerStickman = (
            x: number,
            y: number,
            kitPrimary: string,
            kitSecondary: string,
            shirtNum: number,
            mode:
              | 'RUN'
              | 'PASS'
              | 'STRIKE'
              | 'CELEBRATE'
              | 'KNEE_SLIDE'
              | 'KEEPER_DIVE',
            phaseOffset = 0,
          ) => {
            ctx.save();
            const runFreq = t * 14 + phaseOffset;
            const bounce =
              mode === 'CELEBRATE'
                ? Math.abs(Math.sin(t * 11 + phaseOffset)) * 18
                : mode === 'KEEPER_DIVE' || mode === 'KNEE_SLIDE'
                  ? 0
                  : Math.abs(Math.sin(runFreq)) * 7;

            ctx.translate(x, y - bounce);
            if (mode === 'KEEPER_DIVE') {
              ctx.rotate(isGoalScored || isShotPhase ? 0.52 : 0.14);
            } else if (mode === 'STRIKE') {
              ctx.rotate(-0.22);
            } else if (mode === 'KNEE_SLIDE') {
              ctx.rotate(-0.34);
            }

            // Ground shadow
            ctx.fillStyle = 'rgba(0,0,0,0.42)';
            ctx.beginPath();
            ctx.ellipse(0, 26 + bounce * 0.6, 15, 4.5, 0, 0, Math.PI * 2);
            ctx.fill();

            const stride = Math.sin(runFreq) * 14;
            // Legs
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 7;
            ctx.lineCap = 'round';
            ctx.beginPath();
            if (mode === 'KNEE_SLIDE') {
              ctx.moveTo(-4, 6);
              ctx.lineTo(-16, 22);
              ctx.moveTo(4, 6);
              ctx.lineTo(10, 22);
            } else {
              ctx.moveTo(-4, 6);
              ctx.lineTo(-8 - stride * 0.7, 24);
              ctx.moveTo(4, 6);
              ctx.lineTo(
                mode === 'STRIKE' || mode === 'PASS' ? 22 : 8 + stride * 0.7,
                mode === 'STRIKE' || mode === 'PASS' ? 4 : 24,
              );
            }
            ctx.stroke();

            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 3.8;
            ctx.beginPath();
            if (mode === 'KNEE_SLIDE') {
              ctx.moveTo(-4, 6);
              ctx.lineTo(-16, 22);
              ctx.moveTo(4, 6);
              ctx.lineTo(10, 22);
            } else {
              ctx.moveTo(-4, 6);
              ctx.lineTo(-8 - stride * 0.7, 24);
              ctx.moveTo(4, 6);
              ctx.lineTo(
                mode === 'STRIKE' || mode === 'PASS' ? 22 : 8 + stride * 0.7,
                mode === 'STRIKE' || mode === 'PASS' ? 4 : 24,
              );
            }
            ctx.stroke();

            // Torso jersey
            ctx.fillStyle = kitPrimary;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(-10, -16, 20, 23, 5);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = kitSecondary;
            ctx.fillRect(-3.5, -15, 7, 21);

            // Shirt number
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2.4;
            ctx.font = '900 10px "Chakra Petch", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.strokeText(String(shirtNum), 0, -4.5);
            ctx.fillText(String(shirtNum), 0, -4.5);

            // Arms
            ctx.strokeStyle = kitPrimary;
            ctx.lineWidth = 4.2;
            ctx.beginPath();
            if (mode === 'CELEBRATE' || mode === 'KNEE_SLIDE') {
              ctx.moveTo(-9, -12);
              ctx.lineTo(-22, -28 + Math.sin(t * 15) * 4);
              ctx.moveTo(9, -12);
              ctx.lineTo(22, -28 - Math.sin(t * 15) * 4);
            } else {
              ctx.moveTo(-9, -12);
              ctx.lineTo(-16 + stride * 0.5, -2);
              ctx.moveTo(9, -12);
              ctx.lineTo(16 - stride * 0.5, -4);
            }
            ctx.stroke();

            // Head
            ctx.fillStyle = '#fde68a';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(0, -26, 8.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          };

          // 4. Synchronized Stickman Positions across 0% -> 100% progress
          const moveRatio = Math.min(1, pct / 68);
          const playmakerX = 64 + moveRatio * 185;
          const strikerX =
            188 +
            moveRatio * 202 +
            (isGoalScored ? Math.min(28, (pct - 82) * 1.6) : 0);
          const defenderX = 148 + moveRatio * 180;

          drawRunnerStickman(
            playmakerX,
            154,
            '#10b981',
            '#fbbf24',
            10,
            isGoalScored
              ? 'CELEBRATE'
              : isPassPhase
                ? 'PASS'
                : 'RUN',
            0,
          );
          drawRunnerStickman(
            defenderX,
            166,
            '#ef4444',
            '#ffffff',
            4,
            'RUN',
            1.4,
          );
          drawRunnerStickman(
            strikerX,
            isGoalScored ? 156 : 150,
            '#10b981',
            '#fbbf24',
            9,
            isGoalScored
              ? 'KNEE_SLIDE'
              : isShotPhase
                ? 'STRIKE'
                : 'RUN',
            0.7,
          );
          drawRunnerStickman(
            548,
            isGoalScored || isShotPhase ? 132 : 152,
            '#eab308',
            '#0f172a',
            1,
            'KEEPER_DIVE',
            2.1,
          );

          // 5. Football Trajectory (0-38% Dribble -> 38-62% Through-Ball Pass -> 62-82% Top-Bins Cannon Strike -> 82-100% Goal Net!)
          let ballX = playmakerX + 16;
          let ballY = 170;
          if (isDribblePhase) {
            ballX = playmakerX + 16 + Math.sin(t * 14) * 4;
            ballY = 170 - Math.abs(Math.sin(t * 14)) * 6;
          } else if (isPassPhase) {
            const passP = Math.max(0, Math.min(1, (pct - 38) / 24));
            const fromX = playmakerX + 16;
            const toX = strikerX + 16;
            ballX = fromX + passP * (toX - fromX);
            ballY = 170 - Math.sin(passP * Math.PI) * 16;

            // Glowing emerald through-ball pass trail
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.85)';
            ctx.lineWidth = 3.5;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.moveTo(fromX, 170);
            ctx.lineTo(ballX, ballY);
            ctx.stroke();
            ctx.setLineDash([]);
          } else if (isShotPhase) {
            const shotP = Math.max(0, Math.min(1, (pct - 62) / 20));
            const startX = strikerX + 18;
            const targetX = goalX + 44;
            ballX = startX + shotP * (targetX - startX);
            ballY = 166 - shotP * 58 - Math.sin(shotP * Math.PI) * 28;

            // Blazing golden-emerald comet shot trail
            const trailGrad = ctx.createLinearGradient(
              startX,
              166,
              ballX,
              ballY,
            );
            trailGrad.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
            trailGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.85)');
            trailGrad.addColorStop(1, 'rgba(251, 191, 36, 0.98)');
            ctx.strokeStyle = trailGrad;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(startX, 166);
            ctx.quadraticCurveTo(
              (startX + ballX) / 2,
              ballY - 14,
              ballX,
              ballY,
            );
            ctx.stroke();
          } else {
            ballX = goalX + 44 + netRipple * 0.5;
            ballY = 112 + Math.sin(t * 20) * 7;
          }

          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#020617';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(ballX, ballY, 7.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // 6. Stage Banner & Goal Confetti Burst (Dynamically Fitted & Vertically Centered Inside Zone)
          if (isGoalScored) {
            for (let c = 0; c < 34; c++) {
              const cx = 330 + ((c * 31 + t * 95) % 330);
              const cy = ((c * 19 + t * 130) % 190) + 10;
              ctx.fillStyle =
                c % 3 === 0 ? '#fbbf24' : c % 3 === 1 ? '#10b981' : '#38bdf8';
              ctx.fillRect(cx, cy, 5.5, 3.8);
            }

            drawFittedCanvasBadge(
              ctx,
              '⚽ GOOOAAAL!! 1 - 0 TOP BINS! 🎉',
              w / 2,
              28,
              24,
              36,
              'rgba(2, 6, 23, 0.96)',
              '#fbbf24',
              '#fef08a',
              14.5,
              10,
              w - 36,
              310,
              w,
            );

            // Fitted Goal Net Callout Badge positioned safely inside the pitch area
            drawFittedCanvasBadge(
              ctx,
              '⚽ GOAL! 1 - 0',
              goalX - 64,
              goalTopY + 34,
              14,
              26,
              'rgba(6, 78, 59, 0.96)',
              '#34d399',
              '#ffffff',
              11.5,
              9,
              160,
              110,
              w,
            );
          } else {
            const stageHeadline = isKickoffPhase
              ? `🏁 0%–25% KICKOFF & FIRST TOUCH: #10 ACCELERATES (${Math.round(pct)}%)`
              : isGiveAndGoPhase
                ? `🔄 25%–50% MIDFIELD GIVE-AND-GO: #10 ⇄ #7 TRIANGLE (${Math.round(pct)}%)`
                : isPassPhase
                  ? `⚡ 50%–75% DEFENSE-SPLITTING THROUGH-BALL TO #9 (${Math.round(pct)}%)`
                  : `🚀 75%–95% ACROBATIC TOP-BINS VOLLEY STRIKE! (${Math.round(pct)}%)`;

            drawFittedCanvasBadge(
              ctx,
              stageHeadline,
              w / 2,
              27,
              24,
              34,
              'rgba(2, 6, 23, 0.95)',
              isShotPhase ? '#fbbf24' : '#10b981',
              isShotPhase ? '#fef08a' : '#34d399',
              12.5,
              9,
              w - 36,
              320,
              w,
            );
          }
        }
      }
      rafId = requestAnimationFrame(renderSplash);
    };
    rafId = requestAnimationFrame(renderSplash);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const roundedPct = Math.round(Math.max(0, Math.min(100, progress)));
  const phaseSubtitle =
    roundedPct < 25
      ? '0%–25% Kickoff & First Touch: Midfielder #10 accelerates past the center circle...'
      : roundedPct < 50
        ? '25%–50% Midfield Give-and-Go: One-two triangle pass with Winger #7 & loading 32 Tactics...'
        : roundedPct < 75
          ? '50%–75% Defense-Splitting Through-Ball: Threading laser pass to Striker #9 & 32 Coaching Drills...'
          : roundedPct < 95
            ? '75%–95% Acrobatic Top-Bins Volley: Blazing golden-emerald strike & Club Mascots...'
            : '100% GOOOAL! 1 - 0 • Entering Football: Fantastic FCs Main Menu!';

  const milestones = [
    { threshold: 0, label: '0% Kickoff' },
    { threshold: 25, label: '25% Build-Up' },
    { threshold: 50, label: '50% Through-Ball' },
    { threshold: 75, label: '75% Top-Bins Strike' },
    { threshold: 100, label: '100% GOAL!' },
  ];

  return (
    <div
      onClick={onSkipOrFinish}
      className={`fixed inset-0 z-[2000] bg-slate-950 text-slate-50 overflow-y-auto p-3 sm:p-5 text-center select-none cursor-pointer transition-opacity duration-500 ${isFadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}>
      <div className="min-h-full flex flex-col items-center">
        <div className="m-auto w-full max-w-[760px] bg-slate-900 border-2 border-emerald-500/70 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col items-center gap-2.5">
          {/* Enclosed Header Title Zone with Generous Vertical Padding & Zero Ascender Clipping */}
          <div className="w-full bg-slate-950 border border-emerald-500/50 rounded-xl px-4 py-2 flex flex-col items-center justify-center gap-0.5 shadow-inner">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-400 leading-normal py-0.5">
              ★ {GAME_GENRE_IDENTITY} ★
            </span>
            <h1
              style={{ fontSize: 'clamp(18px, 2.8vw, 28px)' }}
              className="font-black tracking-tight text-amber-300 leading-normal py-0.5 text-center break-words max-w-full">
              FOOTBALL: FANTASTIC FCs
            </h1>
          </div>

          {/* Stickman Running, Passing & Scoring a Goal Animation Canvas */}
          <div className="w-full aspect-[680/250] max-h-[235px] rounded-xl overflow-hidden border-2 border-emerald-400/70 bg-slate-950 shadow-inner flex items-center justify-center">
            <canvas
              ref={canvasRef}
              width={680}
              height={250}
              className="w-full h-full object-contain block"
            />
          </div>

          {/* Enclosed Progress Bar & 5-Milestone Stepper Bar (0% ➔ 25% ➔ 50% ➔ 75% ➔ 100%) */}
          <div className="w-full bg-slate-950 border border-emerald-500/50 rounded-xl px-3.5 py-2.5 flex flex-col gap-2 shadow-inner">
            <div className="w-full flex items-center justify-between gap-3 min-h-[24px] text-xs sm:text-sm font-black leading-normal">
              <span className="text-emerald-400 leading-normal py-0.5 text-left">
                {roundedPct >= 95
                  ? '⚽ GOAL SCORED! 1 - 0 • LAUNCHING MAIN MENU'
                  : '⚡ PREPARING STADIUM, 32 TACTICS, MASCOTS & LEGENDS'}
              </span>
              <span className="bg-slate-900 border border-amber-500/50 text-amber-300 px-2.5 py-0.5 rounded-lg leading-normal shrink-0">
                {roundedPct}%
              </span>
            </div>

            <div className="w-full h-3.5 bg-slate-900 rounded-full overflow-hidden border border-emerald-500/40 p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-amber-400 to-emerald-400 transition-all duration-75"
                style={{ width: `${roundedPct}%` }}
              />
            </div>

            {/* 5-Milestone Stepper Badges ([0% Kickoff] ➔ [25% Build-Up] ➔ [50% Through-Ball] ➔ [75% Top-Bins Strike] ➔ [100% GOAL!]) */}
            <div className="grid grid-cols-5 gap-1.5 pt-0.5">
              {milestones.map((ms) => {
                const isReached = roundedPct >= ms.threshold;
                const isGoalMs = ms.threshold === 100 && roundedPct >= 98;
                return (
                  <div
                    key={ms.threshold}
                    className={`min-h-[28px] px-1.5 py-1 rounded-lg border text-[10px] sm:text-[11px] font-black flex items-center justify-center text-center leading-tight transition-all ${isGoalMs
                      ? 'bg-amber-400 border-white text-slate-950 shadow-lg scale-105'
                      : isReached
                        ? 'bg-emerald-500 border-emerald-200 text-slate-950 shadow'
                        : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}>
                    {ms.label}
                  </div>
                );
              })}
            </div>

            <div className="w-full text-xs font-bold text-emerald-200 leading-normal py-0.5 text-center break-words">
              {phaseSubtitle}
            </div>
          </div>

          {/* Exact Required Developer Credit Line Enclosed Cleanly Inside Footer Zone */}
          <div className="w-full bg-slate-950 border border-amber-500/40 rounded-xl px-4 py-2 text-xs sm:text-sm font-black text-amber-400 tracking-wide leading-normal text-center shadow-inner">
            @2026. Developed by MrLuke1618.
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 20. ANIMATED "FOOTBALL: FANTASTIC FCs" HERO LOGO HEADER FOR THE MAIN MENU
 * Renders an animated cel-shaded golden shield crest, orbiting 3D starball,
 * pulsing stadium floodlight rays, shimmering game title typography, and
 * clean Main Menu utility pills (Dynasty Score, CR, MD, Jukebox, Settings, Help)
 * so the Main Menu needs ZERO extra top navigation bar or bottom commentary bar!
 */
export function GameLogoAnimationHeader({
  dynastyScore,
  clubCredits,
  matchday,
  totalMatchdays,
  stageBadgeLabel,
  activeProfileSlotId = 1,
  activeProfileName = DEFAULT_PROFILE_NAME,
  usedProfilesCount = 1,
  unclaimedMilestonesCount = 0,
  onOpenAdvisor,
  onOpenSaveProfiles,
  onOpenWorldAtlas,
  onOpenSettings,
  onOpenHelp,
  isTouchGuideMode,
  onToggleTouchGuideMode,
}: {
  dynastyScore: number;
  clubCredits: number;
  matchday: number;
  totalMatchdays: number;
  stageBadgeLabel?: string;
  activeProfileSlotId?: number;
  activeProfileName?: string;
  usedProfilesCount?: number;
  unclaimedMilestonesCount?: number;
  onOpenAdvisor?: () => void;
  onOpenLangModal?: () => void;
  onOpenSaveProfiles?: () => void;
  onOpenWorldAtlas?: () => void;
  onOpenSettings: () => void;
  onOpenHelp: () => void;
  isTouchGuideMode?: boolean;
  onToggleTouchGuideMode?: () => void;
}) {
  void onOpenWorldAtlas;
  const { t } = useI18n();
  const isMobile = useIsMobile();
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  useEffect(() => {
    const syncFs = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', syncFs);
    syncFs();
    return () => document.removeEventListener('fullscreenchange', syncFs);
  }, []);

  const handleToggleFullscreen = () => {
    gameAudio.playCrispClick();
    try {
      if (!document.fullscreenElement) {
        if (typeof document.documentElement.requestFullscreen === 'function') {
          void document.documentElement.requestFullscreen().catch(() => { });
        }
      } else if (typeof document.exitFullscreen === 'function') {
        void document.exitFullscreen().catch(() => { });
      }
    } catch {
      // Ignore sandboxed iframe fullscreen restrictions gracefully
    }
  };

  const cleanStageText = (
    stageBadgeLabel || `MD ${matchday}/${totalMatchdays}`
  )
    .replace(/^📅\s*/, '')
    .trim();

  const tier3HeaderBtnClass = `${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
    } px-2.5 xl:px-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0`;

  return (
    <div className="w-full bg-slate-950 border border-emerald-500/35 rounded-xl px-3 py-1.5 flex flex-col lg:flex-row lg:items-center lg:justify-start gap-2 shadow-lg relative overflow-hidden shrink-0">
      {/* Left: Compact Animated Golden Crest + Uncrushable Single-Row Brand Identity */}
      <div className="relative z-10 flex items-center gap-2 shrink-0">
        <div className="relative w-9 h-9 shrink-0 flex items-center justify-center">
          <svg
            viewBox="0 0 72 72"
            className="w-full h-full drop-shadow-[0_0_10px_rgba(251,191,36,0.4)]">
            <g>
              <circle
                cx="36"
                cy="36"
                r="32"
                fill="none"
                stroke="#10b981"
                strokeWidth="2"
                strokeDasharray="6 4">
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 36 36"
                  to="360 36 36"
                  dur="14s"
                  repeatCount="indefinite"
                />
              </circle>
            </g>

            <path
              d="M14,10 L58,10 L58,36 C58,52 46,60 36,65 C26,60 14,52 14,36 Z"
              fill="#064e3b"
              stroke="#fbbf24"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              d="M18,14 L36,14 L36,61 C27,56 18,49 18,36 Z"
              fill="#10b981"
              fillOpacity="0.45"
            />

            <polygon
              points="24,24 28,17 36,22 44,17 48,24"
              fill="#fbbf24"
              stroke="#020617"
              strokeWidth="1.5"
            />
            <circle
              cx="36"
              cy="39"
              r="11.5"
              fill="#ffffff"
              stroke="#020617"
              strokeWidth="2.2"
            />
            <polygon
              points="36,32 41,36 39,42 33,42 31,36"
              fill="#020617"
            />
            <circle cx="52" cy="18" r="3" fill="#fde047">
              <animate
                attributeName="r"
                values="2;4.5;2"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>

        <div className="shrink-0 flex flex-col justify-center">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-[9px] font-black uppercase tracking-wider bg-slate-900 border border-emerald-500/35 text-emerald-300 px-1.5 py-0.5 rounded shrink-0">
              {t.globalEdition}
            </span>
            <span className="text-[9.5px] font-semibold text-slate-400 hidden 2xl:inline whitespace-nowrap">
              {GAME_GENRE_IDENTITY}
            </span>
          </div>
          <h1
            data-i18n-skip="true"
            className="shrink-0 whitespace-nowrap text-base sm:text-lg lg:text-xl font-black tracking-tight text-amber-300 drop-shadow leading-tight">
            FOOTBALL: FANTASTIC FCs
          </h1>
        </div>
      </div>

      {/* Right: Tier-2 Championship Status Pill + Unified Tier-3 Utility Navigation Bar (Zero Jukebox Clutter!) */}
      <div className="relative z-10 flex flex-wrap lg:flex-nowrap items-center gap-1.5 shrink-0">
        {/* Tier 2 — Championship Status Pill */}
        <div className="h-9 px-3 rounded-lg bg-slate-900 border border-amber-400/50 text-amber-300 text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0">
          <Trophy size={13} className="shrink-0" />
          <span>{dynastyScore} PTS</span>
          <span className="text-amber-400/35">|</span>
          <span>{clubCredits} CR</span>
          <span className="text-amber-400/35 hidden sm:inline">|</span>
          <span className="hidden sm:inline">{cleanStageText}</span>
        </div>

        {/* Tier 3 — Unified Utility Navigation Buttons */}
        {onOpenAdvisor && (
          <button
            type="button"
            onClick={onOpenAdvisor}
            title={`Ask Club Tactical & Budget Advisor (${clubCredits.toLocaleString()} CR Live Telemetry)`}
            className={tier3HeaderBtnClass}>
            <span>💬 {t.advisor}</span>
            {unclaimedMilestonesCount > 0 && (
              <span className="text-[10px] font-black bg-amber-400 text-slate-950 px-1.5 py-0.5 rounded-full leading-none">
                +{unclaimedMilestonesCount}
              </span>
            )}
          </button>
        )}

        <InstantLanguageSelect
          className={`${isMobile ? 'min-w-[48px] min-h-[48px]' : 'h-9'
            } w-[118px] xl:w-[132px] px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-emerald-500/35 hover:border-emerald-400/70 text-slate-100 hover:text-emerald-300 text-xs font-bold cursor-pointer transition-colors shrink-0`}
        />

        <button
          type="button"
          onClick={onOpenSettings}
          title={`Open Game Settings, Audio Mixer & Save Profiles (Active: Profile #${activeProfileSlotId}: ${activeProfileName})`}
          className={tier3HeaderBtnClass}>
          <Settings size={14} className="shrink-0" />
          <span>{t.settings}</span>
        </button>

        {onToggleTouchGuideMode && (
          <button
            type="button"
            data-guide-ignore="true"
            onClick={onToggleTouchGuideMode}
            title="Toggle Touch Guide Mode — Tap any button to read its explanation without activating it"
            aria-label="Toggle Touch Guide Mode"
            className={`min-w-[44px] min-h-[44px] ${isMobile ? '' : 'sm:min-h-[36px]'} px-2.5 rounded-lg border font-black text-xs flex items-center justify-center transition-colors shrink-0 whitespace-nowrap ${
              isTouchGuideMode
                ? 'bg-amber-400 border-amber-300 text-slate-950 shadow'
                : 'bg-slate-900 hover:bg-slate-800 border-emerald-500/35 hover:border-emerald-400/70 text-amber-300'
            }`}>
            ?
          </button>
        )}

        <button
          type="button"
          onClick={onOpenHelp}
          title="16-Slide Interactive Stickman How-to-Play Guide"
          className={tier3HeaderBtnClass}>
          <HelpCircle size={14} className="shrink-0" />
          <span>{t.help}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * 21. LIVE STICKMAN ANIMATION STAGES FOR ALL 4 SUB-VIEWS OF 02. TACTICS:
 *  - TacticalFormationStickmanCanvas (Sub-View 1: 📐 1. Formations — 11 Starting XI stickmen shifting between Defensive Block & Attacking Overlap with animated passing balls)
 *  - TacticalPhilosophyStickmanStage (Sub-View 2: 🧠 2. Tactical Systems — 22 live stickmen + Touchline Coach playing out that specific Tactical Philosophy with zero overlapping text)
 *  - MatchBallStickmanCurveStage (Sub-View 3: ⚽ 3. Match Balls — Zoomed 3D rotating panel view on left + Striker stickman kicking swerving free-kick into goal net on right)
 *  - CoachStrategySlidersStickmanStage (Sub-View 4: 👔 4. Coach Strategy & Line Sliders — Stickman Head Coach on touchline + 4 stickman lines dynamically moving with Line Height, Press, Directness & Tempo sliders)
 */
export function TacticalFormationStickmanCanvas({
  formation,
  club,
  squad,
  kit,
}: {
  formation: string;
  club: ClubData;
  squad: SquadPlayer[];
  kit: { primary: string; secondary: string; style: KitStyle };
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderFormation = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            250,
            780,
          );
          const t = nowMs * 0.001;

          // Unobstructed full pitch bounds (zero text banners inside canvas)
          const pTop = 12;
          const pBot = h - 12;
          const pH = pBot - pTop;
          const pLeft = 20;
          const pRight = w - 20;
          const pW = pRight - pLeft;

          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          // Mowed pitch stripes
          for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect(pLeft + (pW / 16) * i, pTop, pW / 16 + 1, pH);
          }

          // Pitch Markings
          ctx.strokeStyle = 'rgba(255,255,255,0.82)';
          ctx.lineWidth = 2;
          ctx.strokeRect(pLeft, pTop, pW, pH);
          ctx.beginPath();
          ctx.moveTo(w / 2, pTop);
          ctx.lineTo(w / 2, pBot);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(w / 2, pTop + pH / 2, 34, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeRect(pLeft, pTop + pH * 0.22, 68, pH * 0.56);
          ctx.strokeRect(pRight - 68, pTop + pH * 0.22, 68, pH * 0.56);

          // Phase oscillates smoothly between 0 (Compact Defensive Block) and 1 (Attacking Overlap Shape)
          const attackPhase = (Math.sin(t * 1.4) + 1) * 0.5;
          const slots =
            FORMATIONS[formation as keyof typeof FORMATIONS] ||
            FORMATIONS['4-3-3'];

          const positions = slots.map((slot, idx) => {
            const attackShiftX =
              idx === 0
                ? 0.01 * attackPhase
                : slot.role === 'DEF'
                  ? 0.08 * attackPhase
                  : slot.role === 'MID'
                    ? 0.12 * attackPhase
                    : 0.14 * attackPhase;
            const spreadY =
              0.5 + (slot.y - 0.5) * (0.86 + attackPhase * 0.22);
            const px =
              pLeft +
              26 +
              Math.min(0.92, Math.max(0.05, slot.x + attackShiftX)) *
              (pW - 52);
            const py =
              pTop +
              22 +
              Math.min(0.92, Math.max(0.08, spreadY)) * (pH - 44);
            return { x: px, y: py, slot, sp: squad[idx] };
          });

          // Draw Tactical Passing Channel Lines
          ctx.strokeStyle = 'rgba(52, 211, 153, 0.38)';
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 1.6;
          const links = [
            [0, 2],
            [2, 3],
            [1, 5],
            [3, 6],
            [4, 7],
            [5, 8],
            [6, 9],
            [7, 10],
            [8, 9],
            [9, 10],
          ];
          links.forEach(([a, b]) => {
            const pA = positions[a];
            const pB = positions[b];
            if (pA && pB) {
              ctx.beginPath();
              ctx.moveTo(pA.x, pA.y);
              ctx.lineTo(pB.x, pB.y);
              ctx.stroke();
            }
          });
          ctx.setLineDash([]);

          // Draw 11 Clean Animated Stickmen in Club Kit (Zero White Position / Player Text Over Stickmen)
          positions.forEach((pos, idx) => {
            ctx.save();
            const hop = Math.abs(Math.sin(t * 7 + idx * 0.6)) * 3.5;
            ctx.translate(pos.x, pos.y - hop);
            ctx.scale(1.36, 1.36);
            const leg = Math.sin(t * 9 + idx) * 5;

            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.beginPath();
            ctx.ellipse(0, 12 + hop * 0.5, 8, 2.8, 0, 0, Math.PI * 2);
            ctx.fill();

            // Legs (cel-shaded ink outline + crisp white socks)
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 4.2;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-2.5, 4);
            ctx.lineTo(-4 - leg * 0.5, 12);
            ctx.moveTo(2.5, 4);
            ctx.lineTo(4 + leg * 0.5, 12);
            ctx.stroke();

            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 2.1;
            ctx.beginPath();
            ctx.moveTo(-2.5, 4);
            ctx.lineTo(-4 - leg * 0.5, 12);
            ctx.moveTo(2.5, 4);
            ctx.lineTo(4 + leg * 0.5, 12);
            ctx.stroke();

            // Swinging Arms
            ctx.strokeStyle = idx === 0 ? '#eab308' : kit.primary;
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(-5.5, -4);
            ctx.lineTo(-9.5, 1.5 + leg * 0.35);
            ctx.moveTo(5.5, -4);
            ctx.lineTo(9.5, 1.5 - leg * 0.35);
            ctx.stroke();

            // Kit Jersey Torso
            ctx.fillStyle = idx === 0 ? '#eab308' : kit.primary;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(-6, -7, 12, 12, 3);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = idx === 0 ? '#0f172a' : kit.secondary;
            ctx.fillRect(-2, -6, 4, 10);

            // Head
            ctx.fillStyle = '#fde68a';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(0, -12, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();

            ctx.restore();
          });

          // Animated Passing Ball traveling along the formation channels
          const chain = [0, 2, 6, 7, 10, 9, 8, 5, 1, 2];
          const step = (t * 2.2) % (chain.length - 1);
          const cIdx = Math.floor(step);
          const frac = step - cIdx;
          const fromP = positions[chain[cIdx]] || positions[0];
          const toP = positions[chain[cIdx + 1]] || positions[9];
          if (fromP && toP) {
            const bx = fromP.x + (toP.x - fromP.x) * frac;
            const by = fromP.y + (toP.y - fromP.y) * frac;
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(bx, by + 4, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          // Unobstructed stickman formation pitch (caption displayed in dedicated header bar outside canvas)
        }
      }
      rafId = requestAnimationFrame(renderFormation);
    };
    rafId = requestAnimationFrame(renderFormation);
    return () => cancelAnimationFrame(rafId);
  }, [club, formation, kit, sizeRef, squad]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export function TacticalPhilosophyStickmanStage({
  philosophy,
  homeClub,
  awayClub,
}: {
  philosophy: (typeof TACTICAL_PHILOSOPHIES)[number];
  homeClub: ClubData;
  awayClub: ClubData;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderPhilosophy = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            225,
            780,
          );
          const t = nowMs * 0.001;

          const pTop = 12;
          const pBot = h - 22;
          const pH = pBot - pTop;
          const pLeft = 20;
          const pRight = w - 20;
          const pW = pRight - pLeft;

          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect(pLeft + (pW / 16) * i, pTop, pW / 16 + 1, pH);
          }

          ctx.strokeStyle = 'rgba(255,255,255,0.78)';
          ctx.lineWidth = 2;
          ctx.strokeRect(pLeft, pTop, pW, pH);
          ctx.beginPath();
          ctx.moveTo(w / 2, pTop);
          ctx.lineTo(w / 2, pBot);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(w / 2, pTop + pH / 2, 28, 0, Math.PI * 2);
          ctx.stroke();

          // Philosophy-specific visual overlays (5-lane grid, Gegenpress red swarm, Catenaccio double wall, or Relationism flank tilt)
          const isLowBlock =
            philosophy.defaultPressing === 'LOW_BLOCK';
          const isGegenpress =
            philosophy.defaultPressing === 'GEGENPRESS';
          const isRelationism =
            philosophy.defaultWidth === 'RELATIONIST_ONETWOS';

          if (philosophy.id === 'POSITIONAL_PLAY' || philosophy.id === 'INVERTED_REST_DEFENSE') {
            ctx.strokeStyle = 'rgba(56,189,248,0.28)';
            ctx.setLineDash([4, 4]);
            for (let l = 1; l < 5; l++) {
              const ly = pTop + (pH / 5) * l;
              ctx.beginPath();
              ctx.moveTo(pLeft, ly);
              ctx.lineTo(pRight, ly);
              ctx.stroke();
            }
            ctx.setLineDash([]);
          }

          const homeSlots =
            FORMATIONS[philosophy.recommendedFormation] || FORMATIONS['4-3-3'];
          const awaySlots = FORMATIONS['4-3-3'];

          const drawPitchStick = (
            x: number,
            y: number,
            col: string,
            sec: string,
            phase: number,
          ) => {
            ctx.save();
            const hop = Math.abs(Math.sin(t * 7 + phase)) * 3;
            ctx.translate(x, y - hop);
            ctx.scale(1.38, 1.38);
            ctx.fillStyle = col;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(-5, -6, 10, 10, 2.5);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = sec;
            ctx.fillRect(-1.8, -5, 3.6, 8);
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.arc(0, -10, 3.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          };

          const homePts = homeSlots.map((sl, idx) => {
            let nx = sl.x;
            let ny = sl.y;
            if (isLowBlock && idx > 0) {
              nx = sl.x * 0.58 + (idx >= 9 ? Math.max(0, Math.sin(t * 2)) * 0.32 : 0);
            } else if (isGegenpress && idx > 0) {
              nx = Math.min(0.92, sl.x + 0.14 + Math.sin(t * 4 + idx) * 0.04);
            } else if (isRelationism && idx > 0) {
              ny = ny * 0.55 + 0.22; // Tilt 5+ players to upper wing for 1-2s
            } else if (philosophy.id === 'FALSE_9_OVERLOAD' && idx === 9) {
              nx = 0.52 - Math.abs(Math.sin(t * 2.5)) * 0.12; // False 9 dropping deep
            }
            nx += Math.sin(t * 2.2 + idx) * 0.025 * philosophy.fluidRoamFactor;
            ny += Math.cos(t * 2.2 + idx) * 0.025 * philosophy.fluidRoamFactor;
            return {
              x: pLeft + 22 + Math.min(0.93, Math.max(0.05, nx)) * (pW - 44),
              y: pTop + 18 + Math.min(0.9, Math.max(0.1, ny)) * (pH - 36),
            };
          });

          const awayPts = awaySlots.map((sl, idx) => ({
            x:
              pRight -
              22 -
              Math.min(0.9, Math.max(0.06, sl.x + Math.sin(t * 2 + idx) * 0.03)) *
              (pW - 44),
            y:
              pTop +
              18 +
              Math.min(0.9, Math.max(0.1, 1 - sl.y)) * (pH - 36),
          }));

          // Draw Tactical Triangle Web between Home Stickmen
          ctx.strokeStyle = isGegenpress
            ? 'rgba(239,68,68,0.45)'
            : 'rgba(16,185,129,0.45)';
          ctx.lineWidth = 1.6;
          for (let i = 1; i < homePts.length - 1; i++) {
            ctx.beginPath();
            ctx.moveTo(homePts[i].x, homePts[i].y);
            ctx.lineTo(homePts[i + 1].x, homePts[i + 1].y);
            ctx.stroke();
          }

          awayPts.forEach((ap, idx) =>
            drawPitchStick(
              ap.x,
              ap.y,
              awayClub.primaryColor,
              awayClub.secondaryColor,
              idx + 3,
            ),
          );
          homePts.forEach((hp, idx) =>
            drawPitchStick(
              hp.x,
              hp.y,
              idx === 0 ? '#eab308' : homeClub.primaryColor,
              homeClub.secondaryColor,
              idx,
            ),
          );

          // Animated Ball circulating across the Home Tactical System
          const bStep = (t * 2.6 * philosophy.tempoBoost) % Math.max(1, homePts.length - 1);
          const b0 = homePts[Math.floor(bStep)] || homePts[0];
          const b1 = homePts[(Math.floor(bStep) + 1) % homePts.length] || homePts[9];
          const bf = bStep - Math.floor(bStep);
          const bx = b0.x + (b1.x - b0.x) * bf;
          const by = b0.y + (b1.y - b0.y) * bf;
          ctx.fillStyle = '#fbbf24';
          ctx.strokeStyle = '#020617';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(bx, by, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Touchline Head Coach barking instructions below the bottom touchline
          drawPitchStick(
            w / 2 - 60 + Math.sin(t * 3) * 18,
            pBot + 10,
            '#10b981',
            '#fbbf24',
            0,
          );

          // Unobstructed tactical playbook simulation stage (caption displayed in dedicated header bar outside canvas)
        }
      }
      rafId = requestAnimationFrame(renderPhilosophy);
    };
    rafId = requestAnimationFrame(renderPhilosophy);
    return () => cancelAnimationFrame(rafId);
  }, [awayClub, homeClub, philosophy, sizeRef]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export function MatchBallStickmanCurveStage({
  ballSpec,
  club,
}: {
  ballSpec: MatchBallSpec;
  club: ClubData;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderBallStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            210,
            780,
          );
          const t = nowMs * 0.001;

          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          // Left Panel (x = 14..210): Zoomed-in 3D Rotating Inspection Pedestal
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(14, 14, 195, h - 28, 12);
          ctx.fill();
          ctx.stroke();

          drawMatchBallCanvas(ctx, 111, 88, 42, t * 2.6, ballSpec, 0, 0);
          drawWrappedOutlinedLabel(
            ctx,
            ballSpec.shortName.toUpperCase(),
            111,
            h - 46,
            174,
            10.2,
            '#FEF08A',
            2,
          );

          // Right Panel (x = 224..w-14): Live Stickman Free-Kick & Swerve Curve Test Pitch
          const pLeft = 224;
          const pTop = 14;
          const pW = w - pLeft - 14;
          const pH = h - pTop - 14;
          for (let i = 0; i < 12; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect(pLeft + (pW / 12) * i, pTop, pW / 12 + 1, pH);
          }
          ctx.strokeStyle = 'rgba(255,255,255,0.8)';
          ctx.lineWidth = 2;
          ctx.strokeRect(pLeft, pTop, pW, pH);

          // Goal Net on Right
          const gx = w - 56;
          ctx.fillStyle = 'rgba(255,255,255,0.22)';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.8;
          ctx.fillRect(gx, pTop + 20, 28, pH - 40);
          ctx.strokeRect(gx, pTop + 20, 28, pH - 40);

          // Striker Stickman kicking the selected Match Ball with curve spin
          const stX = pLeft + 58;
          const stY = pTop + pH * 0.56;
          ctx.save();
          ctx.translate(stX, stY);
          const kickSwing = Math.sin(t * 7) * 8;
          ctx.strokeStyle = '#f8fafc';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-3, 5);
          ctx.lineTo(-6, 16);
          ctx.moveTo(3, 5);
          ctx.lineTo(14 + Math.max(0, kickSwing), 7);
          ctx.stroke();
          ctx.fillStyle = club.primaryColor;
          ctx.strokeStyle = '#020617';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(-7, -8, 14, 14, 3);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#fde68a';
          ctx.beginPath();
          ctx.arc(0, -14, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          // Curling Ball Flight Trajectory across the test pitch
          const prog = (t * 1.15) % 1;
          const startX = stX + 18;
          const endX = gx + 10;
          const bx = startX + prog * (endX - startX);
          const by =
            stY +
            4 -
            prog * 22 -
            Math.sin(prog * Math.PI) * 38;

          ctx.strokeStyle = ballSpec.trailColor || 'rgba(245,158,11,0.75)';
          ctx.setLineDash([5, 4]);
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(startX, stY + 4);
          ctx.quadraticCurveTo((startX + endX) / 2, pTop + 12, endX, stY - 18);
          ctx.stroke();
          ctx.setLineDash([]);

          drawMatchBallCanvas(ctx, bx, by, 10, t * 14, ballSpec, 520, -120);

          // Unobstructed match ball curve stage
        }
      }
      rafId = requestAnimationFrame(renderBallStage);
    };
    rafId = requestAnimationFrame(renderBallStage);
    return () => cancelAnimationFrame(rafId);
  }, [ballSpec, club, sizeRef]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export function CoachStrategySlidersStickmanStage({
  club,
  lineHeight,
  pressTrigger,
  passDirectness,
  tempo,
}: {
  club: ClubData;
  lineHeight: number;
  pressTrigger: number;
  passDirectness: number;
  tempo: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderSlidersStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            210,
            780,
          );
          const t = nowMs * 0.001;

          const pTop = 12;
          const pBot = h - 12;
          const pH = pBot - pTop;
          const pLeft = 145;
          const pRight = w - 18;
          const pW = pRight - pLeft;

          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          // Left Touchline Technical Area with Animated Stickman Head Coach
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(12, 12, 122, h - 24, 10);
          ctx.fill();
          ctx.stroke();

          ctx.save();
          ctx.translate(73, h - 68);
          ctx.scale(2.05, 2.05);
          drawStickmanCoachCanvas(
            ctx,
            0,
            0,
            club,
            pressTrigger >= 75 ? 'SHOUTING' : 'POINTING',
            t * (0.7 + (tempo / 100) * 0.9),
            1,
            '',
            { hideNameplate: true, hideSpeechBubble: true },
          );
          ctx.restore();

          // Right Pitch showing 4 Tactical Stickman Lines (GK, DEF, MID, FWD) responding live to sliders!
          for (let i = 0; i < 12; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect(pLeft + (pW / 12) * i, pTop, pW / 12 + 1, pH);
          }
          ctx.strokeStyle = 'rgba(255,255,255,0.8)';
          ctx.lineWidth = 2;
          ctx.strokeRect(pLeft, pTop, pW, pH);
          ctx.beginPath();
          ctx.moveTo(pLeft + pW / 2, pTop);
          ctx.lineTo(pLeft + pW / 2, pBot);
          ctx.stroke();

          const lineShift = ((lineHeight - 50) / 100) * 0.28;
          const defX = pLeft + (0.24 + lineShift) * pW;
          const midX = pLeft + (0.48 + lineShift * 0.85) * pW;
          const fwdX = pLeft + (0.74 + lineShift * 0.65) * pW;

          // Defensive Line Height Marker
          ctx.strokeStyle = '#10b981';
          ctx.setLineDash([6, 4]);
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(defX, pTop + 6);
          ctx.lineTo(defX, pBot - 6);
          ctx.stroke();
          ctx.setLineDash([]);

          const tempoFreq = 4 + (tempo / 100) * 9;
          const pressAmp = 3 + (pressTrigger / 100) * 14;

          const drawLineUnit = (lx: number, count: number, col: string) => {
            for (let i = 0; i < count; i++) {
              const ly =
                pTop +
                ((i + 1) / (count + 1)) * pH +
                Math.sin(t * tempoFreq + i) * 3;
              const px = lx + Math.cos(t * tempoFreq + i) * (pressAmp * 0.45);
              ctx.fillStyle = col;
              ctx.strokeStyle = '#020617';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.roundRect(px - 5, ly - 5, 10, 10, 2.5);
              ctx.fill();
              ctx.stroke();
              ctx.fillStyle = '#fde68a';
              ctx.beginPath();
              ctx.arc(px, ly - 9, 3.8, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();
            }
          };

          drawLineUnit(pLeft + 24, 1, '#eab308');
          drawLineUnit(defX, 4, club.primaryColor);
          drawLineUnit(midX, 3, club.primaryColor);
          drawLineUnit(fwdX, 3, club.primaryColor);

          // Pass Directness Vector Arrow (Short Tiki-Taka vs Direct Long Ball)
          const passSpan = 55 + (passDirectness / 100) * (fwdX - defX - 25);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(defX + 8, pTop + pH / 2);
          ctx.lineTo(defX + 8 + passSpan, pTop + pH / 2);
          ctx.stroke();

          const bProg = (t * (1.2 + (tempo / 100) * 1.8)) % 1;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(
            defX + 8 + bProg * passSpan,
            pTop + pH / 2 - Math.sin(bProg * Math.PI) * (passDirectness * 0.22),
            5,
            0,
            Math.PI * 2,
          );
          ctx.fill();

          // Unobstructed coach & tactical line stage
        }
      }
      rafId = requestAnimationFrame(renderSlidersStage);
    };
    rafId = requestAnimationFrame(renderSlidersStage);
    return () => cancelAnimationFrame(rafId);
  }, [club, lineHeight, passDirectness, pressTrigger, sizeRef, tempo]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

/**
 * 22. MODE 11: CLUB MASCOT SANCTUARY & COMPANION STAGE (`MascotCompanionStageCanvas` & `ClubMascotSanctuaryPanel`)
 * Features 50 Non-Humanoid Club & National Mascots across 13 Distinct Procedural Anatomy Rigs,
 * Lv. 1–10 Progression, 3 Evolution Forms, Energy & Loyalty Bond care, and Pre-Match Roar Buffs!
 */
export function MascotCompanionStageCanvas({
  mascot,
  mascotState,
  club,
}: {
  mascot: ClubMascotSpec;
  mascotState: ClubMascotState;
  club: ClubData;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderMascotStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            315,
            860,
          );
          const t = nowMs * 0.001;
          const evo = getMascotEvolutionStage(mascotState.level);
          const rig = mascot.rigType;

          // Solid Deep Night Sanctuary Backdrop
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          // Species / Biome Atmospheric Stage Effects (Aurora, Ocean Reef, Seismic Rings, Spirit Lanterns, Wind Lines, Starfield)
          if (
            mascot.coatPattern === 'FROST_SPOTS' ||
            mascot.headFeature === 'FROST_BEAR'
          ) {
            // Northern Lights Aurora Ribbon & Drifting Frost Crystals
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
            ctx.lineWidth = 14;
            ctx.beginPath();
            ctx.moveTo(60, 44);
            ctx.bezierCurveTo(
              260,
              12 + Math.sin(t * 2) * 18,
              580,
              76 - Math.cos(t * 2) * 18,
              w - 60,
              36,
            );
            ctx.stroke();
          } else if (
            mascot.headFeature === 'MARINE_FIN' ||
            mascot.coatPattern === 'SEA_SPRAY' ||
            mascot.coatPattern === 'KORU_BIOLUM'
          ) {
            // Bioluminescent Ocean Reef Wave Arcs
            for (let rw = 0; rw < 3; rw++) {
              ctx.strokeStyle =
                rw % 2 === 0
                  ? 'rgba(34, 211, 238, 0.35)'
                  : 'rgba(16, 185, 129, 0.3)';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(80, 52 + rw * 28);
              ctx.quadraticCurveTo(
                w / 2,
                32 + rw * 28 + Math.sin(t * 3 + rw) * 14,
                w - 80,
                52 + rw * 28,
              );
              ctx.stroke();
            }
          } else if (
            rig === 'SOARING_RAPTOR' ||
            rig === 'TROPICAL_AVIAN'
          ) {
            // High-Altitude Aerodynamic Wind Streamlines
            ctx.strokeStyle = 'rgba(248, 250, 252, 0.2)';
            ctx.lineWidth = 2;
            for (let wl = 0; wl < 5; wl++) {
              const wx = ((wl * 190 - t * 140) % w + w) % w;
              const wy = 28 + wl * 22;
              ctx.beginPath();
              ctx.moveTo(wx, wy);
              ctx.lineTo(wx + 68, wy);
              ctx.stroke();
            }
          } else if (rig === 'NINE_TAILED_KITSUNE') {
            // Floating Celestial Kitsune Spirit Wisps
            for (let sp = 0; sp < 6; sp++) {
              const ang = t * 1.8 + (sp * Math.PI) / 3;
              const wx = w / 2 + Math.cos(ang) * 165;
              const wy = 88 + Math.sin(ang * 2) * 34;
              ctx.fillStyle = sp % 2 === 0 ? '#f43f5e' : '#38bdf8';
              ctx.beginPath();
              ctx.arc(wx, wy, 5.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          // Spotlight beams
          [w * 0.2, w / 2, w * 0.8].forEach((lx, i) => {
            const sway = Math.sin(t * 2 + i) * 42;
            const beam = ctx.createLinearGradient(lx, 0, lx + sway, h);
            beam.addColorStop(
              0,
              i === 1 ? `${mascot.secondaryColor}40` : `${mascot.primaryColor}30`,
            );
            beam.addColorStop(1, 'rgba(2,6,23,0)');
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(lx - 12, 0);
            ctx.lineTo(lx + 12, 0);
            ctx.lineTo(lx + sway + 72, h);
            ctx.lineTo(lx + sway - 72, h);
            ctx.closePath();
            ctx.fill();
          });

          // Emerald Turf Stage Floor (74px bottom clearance so paws/hooves/coils/rings stay 28px+ above roar label!)
          const turfY = h - 74;
          for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 16) * i, turfY, w / 16 + 1, h - turfY);
          }
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, turfY + 2);
          ctx.lineTo(w, turfY + 2);
          ctx.stroke();

          // Center Mascot Podium Aura Ring (Expanding Seismic Rings on Armored Elephants & Bulls!)
          const pulseSpan =
            rig === 'ARMORED_ELEPHANT' || rig === 'CHARGING_BULL_BEAR'
              ? ((t * 48) % 55)
              : Math.sin(t * 5) * 6;
          ctx.strokeStyle =
            evo.stageNum === 3
              ? '#fbbf24'
              : evo.stageNum === 2
                ? '#10b981'
                : '#38bdf8';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(
            w / 2,
            turfY - 6,
            Math.max(20, 84 + pulseSpan),
            10,
            0,
            0,
            Math.PI * 2,
          );
          ctx.stroke();

          // Hero Enlarged Non-Humanoid Animal / Avian / Marine / Mythic Mascot in Center (ZERO humanoid shapes!)
          const mascotScale = 2.45;
          ctx.save();
          ctx.translate(
            w / 2,
            turfY - Math.round(25.5 * evo.scaleMult * mascotScale),
          );
          ctx.scale(mascotScale, mascotScale);
          drawClubMascotCanvas(
            ctx,
            0,
            0,
            mascot,
            mascotState.level,
            t,
            mascotState.isRoarBuffActive,
          );
          ctx.restore();

          // Flanking Nation Crest Shields & Floating Elemental Orbs (Strictly Non-Humanoid!)
          [118, w - 118].forEach((px, idx) => {
            const floatY = Math.sin(t * 4 + idx) * 6;
            drawCountryFlagOnCanvas(
              ctx,
              club.countryCode,
              px - 22,
              turfY - 54 + floatY,
              44,
              28,
              { borderRadius: 5, borderColor: '#fbbf24', borderWidth: 2 },
            );
          });

          // Top & Bottom Species Rig & Roar Shout Callout Plates (Multi-line wrapped!)
          drawWrappedOutlinedLabel(
            ctx,
            `#${mascot.number}/50 • ${mascot.shortName.toUpperCase()} (${rig.replace(/_/g, ' ')})`,
            w / 2,
            10,
            w * 0.76,
            11.5,
            '#FFFFFF',
            2,
          );
          drawWrappedOutlinedLabel(
            ctx,
            `"${mascot.roarShout}"`,
            w / 2,
            turfY + 34,
            w * 0.78,
            10.5,
            '#FFFFFF',
            2,
          );

          // Sparkles when Roar Buff is Active
          if (mascotState.isRoarBuffActive) {
            for (let c = 0; c < 22; c++) {
              const cxPos = ((c * 47 + t * 55) % (w - 40)) + 20;
              const cyPos = ((c * 29 + t * 65) % (h - 60)) + 26;
              ctx.fillStyle =
                c % 3 === 0
                  ? '#fbbf24'
                  : c % 3 === 1
                    ? '#10b981'
                    : mascot.primaryColor;
              ctx.fillRect(cxPos, cyPos, 4.5, 3);
            }
          }
        }
      }
      rafId = requestAnimationFrame(renderMascotStage);
    };
    rafId = requestAnimationFrame(renderMascotStage);
    return () => cancelAnimationFrame(rafId);
  }, [club.countryCode, mascot, mascotState, sizeRef]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export function ClubMascotSanctuaryPanel({
  userClub,
  mascotState,
  clubCredits,
  onSelectOrAdoptMascot,
  onFeedMascot,
  onPlayTrickDrill,
  onLevelUpMascot,
}: {
  userClub: ClubData;
  mascotState: ClubMascotState;
  clubCredits: number;
  onSelectOrAdoptMascot: (mascot: ClubMascotSpec) => void;
  onFeedMascot: () => void;
  onPlayTrickDrill: () => void;
  onLevelUpMascot: () => void;
}) {
  const [mascotDeckIdx, setMascotDeckIdx] = useState<0 | 1>(0);
  const [spotlightIdx, setSpotlightIdx] = useState<number>(() =>
    Math.max(
      0,
      CLUB_MASCOTS_CATALOG.findIndex((m) => m.id === mascotState.activeMascotId),
    ),
  );

  const totalMascots = CLUB_MASCOTS_CATALOG.length;
  const safeIdx = ((spotlightIdx % totalMascots) + totalMascots) % totalMascots;
  const spotlightMascot =
    CLUB_MASCOTS_CATALOG[safeIdx] || CLUB_MASCOTS_CATALOG[0];
  const isUnlocked =
    spotlightMascot.adoptCostCr === 0 ||
    mascotState.unlockedMascotIds.includes(spotlightMascot.id);
  const isActive = mascotState.activeMascotId === spotlightMascot.id;
  const evo = getMascotEvolutionStage(mascotState.level);
  const levelUpCost = mascotState.level * 180;
  const nationDefaultId = getDefaultMascotForCountry(userClub.countryCode);

  const cycleMascot = (delta: number) => {
    setSpotlightIdx((i) => (i + delta + totalMascots) % totalMascots);
    gameAudio.playCrispClick();
  };

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* Row 1: Opposite-Side Mascot Steppers (◀ PREV MASCOT #X/50 | Compact Jump Select | NEXT MASCOT ▶) */}
      <div className="bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => cycleMascot(-1)}
          className="min-h-[38px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs shrink-0 transition-colors">
          ◀ PREV MASCOT #{safeIdx + 1}/{totalMascots}
        </button>

        <div className="flex-1 min-w-0 flex flex-wrap items-center justify-center gap-1.5">
          <ClubLogo club={userClub} size={22} />
          <CountryFlag country={userClub.countryCode} size={15} />
          <select
            aria-label="Select Club Mascot 1 to 50"
            value={safeIdx}
            onChange={(e) => {
              setSpotlightIdx(Number(e.target.value));
              gameAudio.playCrispClick();
            }}
            className="min-h-[38px] flex-1 w-auto min-w-[270px] sm:min-w-[440px] max-w-full pl-3.5 pr-8 py-1.5 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
            {CLUB_MASCOTS_CATALOG.map((m, idx) => {
              const isEq = m.id === mascotState.activeMascotId;
              const isOwn =
                m.adoptCostCr === 0 ||
                mascotState.unlockedMascotIds.includes(m.id);
              return (
                <option
                  key={m.id}
                  value={idx}
                  className="bg-slate-950 text-white">
                  #{m.number} / {totalMascots} • {m.icon} {m.name}{' '}
                  {isEq
                    ? '★ Active'
                    : isOwn
                      ? '✓ Adopted'
                      : `(${m.adoptCostCr} CR)`}
                </option>
              );
            })}
          </select>

          <button
            type="button"
            onClick={() => {
              const defIdx = CLUB_MASCOTS_CATALOG.findIndex(
                (m) => m.id === nationDefaultId,
              );
              if (defIdx >= 0) setSpotlightIdx(defIdx);
              gameAudio.playCrispClick();
            }}
            title={`Jump to ${userClub.countryName}'s Cultural Heritage Mascot`}
            className="min-h-[36px] px-2.5 py-1 bg-slate-900 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-emerald-500/45 rounded-xl text-[11px] font-black transition-colors whitespace-nowrap">
            🏳️ {userClub.countryCode} Guardian
          </button>

          <span className="hidden xl:inline-flex bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg">
            ★ Stage {evo.stageNum}/3: {evo.title} (Lv.{mascotState.level}/10 • +
            {evo.ovrBonus} OVR)
          </span>
        </div>

        <button
          type="button"
          onClick={() => cycleMascot(1)}
          className="min-h-[38px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs shrink-0 transition-colors">
          NEXT MASCOT ▶
        </button>
      </div>

      {/* Row 2: Live 13-Rig Non-Humanoid Mascot Sanctuary Stage Canvas */}
      <MascotCompanionStageCanvas
        mascot={spotlightMascot}
        mascotState={mascotState}
        club={userClub}
      />

      {/* Row 3: Bottom 1-Chunk-At-A-Time Mascot Action Deck (`◀` / `▶` cycling 1/2 Adopt & Aura vs 2/2 Care & Lv.1–10 Evolution) */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setMascotDeckIdx((d) => (d === 0 ? 1 : 0));
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
            ◀ PREV ACTION
          </button>

          <span className="text-xs font-black text-amber-300 text-center whitespace-normal break-words leading-snug">
            {mascotDeckIdx === 0
              ? `1 / 2 • ${spotlightMascot.icon} ${spotlightMascot.name} — Aura & Adoption`
              : `2 / 2 • 🍖 Sanctuary Care & Lv.${mascotState.level}/10 Evolution`}
          </span>

          <button
            type="button"
            onClick={() => {
              setMascotDeckIdx((d) => (d === 0 ? 1 : 0));
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow shrink-0">
            NEXT ACTION ▶
          </button>
        </div>

        {mascotDeckIdx === 0 ? (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2.5 my-auto text-xs">
            <div className="min-w-0 flex-1 flex flex-col gap-0.5">
              <div className="font-black text-emerald-400 text-sm whitespace-normal break-words leading-snug">
                🔥 {spotlightMascot.buffSummary}
              </div>
              <div className="text-slate-300 font-semibold whitespace-normal break-words leading-snug">
                {spotlightMascot.heritageTag} • 🛡️ -{spotlightMascot.injuryProtectionPct}% Injury Risk • 🪙 +{spotlightMascot.matchCreditBonusCr} CR/Match
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectOrAdoptMascot(spotlightMascot)}
              className={`min-h-[40px] px-4 py-1.5 rounded-xl font-black text-xs shadow whitespace-nowrap ${isActive
                ? 'bg-emerald-950 border-2 border-emerald-400 text-emerald-300'
                : isUnlocked
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-white'
                  : 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                }`}>
              {isActive
                ? '✓ Active Touchline Mascot'
                : isUnlocked
                  ? `✅ Equip ${spotlightMascot.shortName}`
                  : `🐾 Adopt Mascot (${spotlightMascot.adoptCostCr} CR)`}
            </button>
          </div>
        ) : (
          <div className="bg-slate-900 border border-amber-400/50 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
            <div className="flex items-center gap-3">
              <span className="font-black text-amber-300">
                🍖 Energy: {mascotState.energy}%
              </span>
              <span className="font-black text-emerald-300">
                ❤️ Bond: {mascotState.bond}%
              </span>
              <span className="font-black text-white">
                ★ Lv.{mascotState.level}/10 ({evo.title})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onFeedMascot}
                className="min-h-[38px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black rounded-xl shadow">
                🍖 Power Feast (50 CR)
              </button>
              <button
                type="button"
                onClick={onPlayTrickDrill}
                className="min-h-[38px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl shadow">
                🎾 Trick Drill (+15% Bond)
              </button>
              <button
                type="button"
                disabled={mascotState.level >= 10}
                onClick={onLevelUpMascot}
                className={`min-h-[38px] px-3 py-1 font-black rounded-xl ${mascotState.level >= 10
                  ? 'bg-slate-800 text-slate-400'
                  : 'bg-slate-950 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/50'
                  }`}>
                {mascotState.level >= 10
                  ? '★ Lv.10 Max'
                  : `⬆️ Evolve Lv.${mascotState.level + 1} (${levelUpCost} CR)`}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 23. MODE 12: "⭐ BECOME A LEGEND" CUSTOM STICKMAN PLAYER CREATOR & CAREER STAGE
 * (`BecomeALegendStageCanvas` & `BecomeALegendCareerPanel`)
 */
export function BecomeALegendStageCanvas({
  legend,
  club,
}: {
  legend: CustomLegendProfile;
  club: ClubData;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 360);

  useEffect(() => {
    let rafId = 0;
    const renderLegendStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            350,
            880,
          );
          const t = nowMs * 0.001;
          const ovr = computeLegendOverall(legend);
          const natCode = legend.nationalityCode || club.countryCode;

          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, '#020617');
          sky.addColorStop(0.62, '#091526');
          sky.addColorStop(1, '#064e3b');
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          // Widescreen Golden Spotlight Halo
          const cx = w * 0.5;
          const turfY = h - 76;
          const labelTopY = turfY + 38;
          const aura = ctx.createRadialGradient(cx, turfY - 60, 12, cx, turfY - 60, 210);
          aura.addColorStop(0, 'rgba(251, 191, 36, 0.36)');
          aura.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.fillStyle = aura;
          ctx.fillRect(0, 0, w, h);

          for (let i = 0; i < 18; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 18) * i, turfY, w / 18 + 1, h - turfY);
          }
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(0, turfY + 2);
          ctx.lineTo(w, turfY + 2);
          ctx.stroke();

          // Left Zone: Nationality Flag + CPU Teammate Feeding 4x Priority Laser Pass!
          drawCountryFlagOnCanvas(
            ctx,
            natCode,
            26,
            20 + Math.sin(t * 5) * 2,
            60,
            38,
            { borderRadius: 4, borderColor: '#fbbf24', borderWidth: 2 },
          );
          const mateX = Math.max(145, w * 0.19);
          drawMatchStickmanPlayer(ctx, {
            x: mateX,
            y: turfY - 15,
            vx: 20,
            animTime: t,
            countryCode: club.countryCode,
            kitVariant: 'HOME',
            shirtNumber: 8,
            displayName: `${club.code} #8`,
            positionLabel: '4x FEED',
            poseOverride: 'KICK',
            scale: 2.0,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            '🧭 CPU TEAMMATE • 4x PASS PRIORITY',
            mateX,
            labelTopY,
            w * 0.22,
            10.5,
            '#FFFFFF',
            2,
          );

          // Laser Pass Line & Flying Golden Ball
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 3;
          ctx.setLineDash([8, 5]);
          ctx.beginPath();
          ctx.moveTo(mateX + 24, turfY - 24);
          ctx.lineTo(cx - 22, turfY - 24);
          ctx.stroke();
          ctx.setLineDash([]);

          // Center Hero: 2.36x Custom Stickman Legend!
          const legFirstG = Array.from(legend.firstName || 'G')[0] || 'G';
          const legFullUnicode = sliceGraphemes(
            `${legend.firstName} ${legend.lastName}`.trim() || 'Google Playground',
            32,
          );
          drawMatchStickmanPlayer(ctx, {
            x: cx,
            y: turfY - 24,
            vx: 38,
            animTime: t,
            countryCode: natCode,
            kitVariant: 'HOME',
            shirtNumber: legend.shirtNumber,
            displayName: `${legFirstG}. ${legend.lastName}`,
            positionLabel: legend.position,
            isGK: legend.position === 'GK',
            isBallOwner: true,
            isCustomLegend: true,
            isCallingForPass: Math.sin(t * 2.5) > 0.2,
            stamina: legend.currentStamina,
            poseOverride: Math.sin(t * 4.5) > 0.25 ? 'KICK' : 'RUN',
            scale: 2.36,
            skinColorOverride: legend.skinColor || '#fcd34d',
            hairStyle: legend.hairStyle,
            hairColor: legend.hairColor || '#0f172a',
            equippedShirtId: legend.equippedShirtId,
            equippedBootsId: legend.equippedBootsId,
            equippedAccessoryId: legend.equippedAccessoryId,
            preferLongSleeve: legend.preferLongSleeve,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            `★ #${legend.shirtNumber} ${legFullUnicode} • ${ovr} OVR ${legend.position}`,
            cx,
            labelTopY,
            w * 0.34,
            11.5,
            '#FFFFFF',
            2,
          );

          // Right Zone: Goal Net + Career Telemetry Plaque
          const goalX = w - 135;
          ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 3.5;
          ctx.fillRect(goalX, 82, 92, turfY - 82);
          ctx.strokeRect(goalX, 82, 92, turfY - 82);

          const shotP = (t * 1.35) % 1;
          const bx =
            shotP < 0.5
              ? mateX + 24 + (shotP / 0.5) * (cx - mateX - 30)
              : cx + 22 + ((shotP - 0.5) / 0.5) * (goalX + 48 - (cx + 22));
          const by =
            shotP < 0.5
              ? turfY - 18
              : turfY -
              22 -
              ((shotP - 0.5) / 0.5) * 95 -
              Math.sin(((shotP - 0.5) / 0.5) * Math.PI) * 24;
          drawMatchBallCanvas(
            ctx,
            bx,
            by,
            10,
            t * 15,
            MATCH_BALL_CATALOG[3] || MATCH_BALL_CATALOG[0],
            680,
            -110,
          );

          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(w - 255, 14, 232, 54, 10);
          ctx.fill();
          ctx.stroke();
          drawOutlinedWhiteText(
            ctx,
            `★ ${ovr} OVR • LV.${legend.level}/50 • ⚡ ${legend.skillPoints} SP`,
            w - 139,
            32,
            11.5,
            3.4,
          );
          drawOutlinedWhiteText(
            ctx,
            `⚽ ${legend.careerGoals}G • 🎯 ${legend.careerAssists}A • ★ ${legend.careerMotm} MOTM`,
            w - 139,
            52,
            10.5,
            3.2,
          );
        }
      }
      rafId = requestAnimationFrame(renderLegendStage);
    };
    rafId = requestAnimationFrame(renderLegendStage);
    return () => cancelAnimationFrame(rafId);
  }, [club, legend, sizeRef]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

/**
 * 24A. DEDICATED LIVE ANIMATION STAGE FOR MODE 13 (`SponsorsPressStageCanvas`)
 * Features Dynamic Live Scenes matching the active sub-tab in Mode 13:
 *  - Scene 1 (`STAKEHOLDERS`): Live Press Room & Boardroom Summit Animation — Head Coach at the press podium answering flashing
 *    cameras on the left, suited Club Investors analyzing a rising emerald stadium ROI chart in the center, and passionate
 *    Nation Holders waving real country flags & scarves on the right (reacting dynamically to their 0–100% approval ratings!).
 *  - Scene 2 (`SPONSORS`): Live Commercial Ad-Shoot & Perimeter LED Showcase — 2 star Stickman players in your nation's
 *    authentic Home & Away kits filming a commercial shoot under studio lights in front of glowing animated stadium LED ad-boards!
 */
export function SponsorsPressStageCanvas({
  club,
  sceneMode,
  stakeholders,
  activeSponsor,
  activeDilemma,
}: {
  club: ClubData;
  sceneMode: 'STAKEHOLDERS' | 'DILEMMAS' | 'SPONSORS';
  stakeholders: StakeholderRelationsState;
  activeSponsor: SponsorContractSpec;
  activeDilemma?: BoardroomScenarioSpec;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const renderBoardroomStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            275,
            920,
          );
          const t = nowMs * 0.001;

          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          if (sceneMode === 'STAKEHOLDERS') {
            // ================================================================
            // SCENE 1: LIVE 3-ZONE PRESS ROOM, BOARDROOM ROI & NATION HOLDERS SUMMIT
            // ================================================================
            const floorY = h - 70;
            const labelTopY = floorY + 32;
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, floorY);
            ctx.lineTo(w, floorY);
            ctx.stroke();

            // Vertical dividers for the 3 Summit Zones
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
            ctx.setLineDash([5, 4]);
            [w / 3, (w * 2) / 3].forEach((dx) => {
              ctx.beginPath();
              ctx.moveTo(dx, 10);
              ctx.lineTo(dx, floorY);
              ctx.stroke();
            });
            ctx.setLineDash([]);

            // ---------------- ZONE 1 (LEFT): PRESS CONFERENCE PODIUM ----------------
            const pressPct = stakeholders.pressApproval;
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = pressPct >= 70 ? '#10b981' : '#38bdf8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(22, 16, 182, 58, 8);
            ctx.fill();
            ctx.stroke();
            drawCountryFlagOnCanvas(ctx, club.countryCode, 32, 26, 28, 18, {
              borderRadius: 3,
              borderColor: '#ffffff',
              borderWidth: 1,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `PRESS ${pressPct}%`,
              130,
              24,
              124,
              10.5,
              '#FFFFFF',
              1,
            );
            drawWrappedOutlinedLabel(
              ctx,
              pressPct >= 70 ? '★ +35% AD MULT' : 'MEDIA BRIEFING',
              114,
              46,
              164,
              9.5,
              '#FEF08A',
              1,
            );

            // Stylish Head Coach at Podium + 3 Broadcast Microphones
            ctx.save();
            ctx.translate(154, floorY - 44);
            ctx.scale(1.62, 1.62);
            drawStickmanCoachCanvas(
              ctx,
              0,
              0,
              club,
              pressPct >= 70 ? 'CELEBRATING' : 'POINTING',
              t,
              -1,
              '',
              { hideNameplate: true, hideSpeechBubble: true },
            );
            ctx.restore();

            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(108, floorY - 28, 86, 28, 5);
            ctx.fill();
            ctx.stroke();
            [126, 151, 176].forEach((mx, mi) => {
              ctx.strokeStyle = '#e2e8f0';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.moveTo(mx, floorY - 28);
              ctx.lineTo(mx, floorY - 40);
              ctx.stroke();
              ctx.fillStyle = mi === 1 ? '#ef4444' : '#fbbf24';
              ctx.beginPath();
              ctx.arc(mx, floorY - 42, 3, 0, Math.PI * 2);
              ctx.fill();
            });

            // Press Photographers & Popping Flashbulbs
            [52, 84].forEach((px, pi) => {
              ctx.fillStyle = '#38bdf8';
              ctx.beginPath();
              ctx.arc(px, floorY - 26, 5.5, 0, Math.PI * 2);
              ctx.fill();
              ctx.fillStyle = '#334155';
              ctx.fillRect(px - 6, floorY - 20, 12, 18);
              if (Math.sin(t * (9 + pressPct * 0.08) + pi * 2.4) > 0.52) {
                ctx.fillStyle = '#ffffff';
                ctx.beginPath();
                ctx.arc(px + 9, floorY - 24, 9, 0, Math.PI * 2);
                ctx.fill();
              }
            });
            drawWrappedOutlinedLabel(
              ctx,
              '📰 PRESS ROOM PODIUM',
              w / 6,
              labelTopY,
              w / 3 - 24,
              10.5,
              '#FFFFFF',
              2,
            );

            // ---------------- ZONE 2 (CENTER): INVESTORS STADIUM ROI SUMMIT ----------------
            const invPct = stakeholders.investorApproval;
            const chartX = w / 3 + 32;
            const chartY = 16;
            const chartW = w / 3 - 64;
            const chartH = 78;

            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = invPct >= 70 ? '#fbbf24' : '#10b981';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(chartX, chartY, chartW, chartH, 8);
            ctx.fill();
            ctx.stroke();

            // Rising Emerald Stadium ROI Bars & Animated Golden Trendline
            const bars = 6;
            const barW = (chartW - 36) / bars;
            const growthFactor = 0.4 + (invPct / 100) * 0.6;
            ctx.beginPath();
            for (let b = 0; b < bars; b++) {
              const bh =
                (14 + b * 8.5) *
                growthFactor *
                (0.92 + Math.sin(t * 4 + b * 0.6) * 0.08);
              const bx = chartX + 18 + b * barW;
              const by = chartY + chartH - 10 - bh;
              ctx.fillStyle = b === bars - 1 ? '#fbbf24' : '#10b981';
              ctx.fillRect(bx, by, barW - 6, bh);
            }
            drawWrappedOutlinedLabel(
              ctx,
              `ROI ${invPct}% ${invPct >= 70 ? '• +400 CR/MD' : ''}`.trim(),
              w / 2,
              chartY + 8,
              chartW - 16,
              10,
              '#FFFFFF',
              1,
            );

            // 2 Suited Club Investors Inspecting the ROI Chart
            [w / 2 - 58, w / 2 + 58].forEach((ix, ii) => {
              ctx.save();
              ctx.translate(ix, floorY - 43);
              ctx.scale(1.55, 1.55);
              drawStickmanCoachCanvas(
                ctx,
                0,
                0,
                club,
                invPct >= 70 ? 'CELEBRATING' : 'PACING',
                t + ii,
                ii === 0 ? 1 : -1,
                '',
                {
                  hideNameplate: true,
                  hideSpeechBubble: true,
                  archetypeOverride:
                    ii === 0 ? 'charcoal_pinstripe' : 'gold_button_club_blazer',
                },
              );
              ctx.restore();
            });
            drawWrappedOutlinedLabel(
              ctx,
              '💼 CLUB INVESTORS ROI SUMMIT',
              w / 2,
              labelTopY,
              w / 3 - 24,
              10.5,
              '#FFFFFF',
              2,
            );

            // ---------------- ZONE 3 (RIGHT): NATION HOLDERS TERRACE ----------------
            const holdPct = stakeholders.holdersApproval;
            drawWrappedOutlinedLabel(
              ctx,
              `NATION HOLDERS ${holdPct}% ${holdPct >= 70 ? '• +1 OVR' : ''}`.trim(),
              (w * 5) / 6,
              16,
              w / 3 - 28,
              10.5,
              '#FFFFFF',
              2,
            );

            for (let f = 0; f < 4; f++) {
              const fx = (w * 2) / 3 + 52 + f * 62;
              const bounce =
                Math.abs(Math.sin(t * (5 + holdPct * 0.05) + f * 0.9)) *
                (4 + (holdPct / 100) * 10);
              const fy = floorY - 12 - bounce;

              // Supporter Stickman
              ctx.fillStyle = f % 2 === 0 ? club.primaryColor : club.awayColor;
              ctx.strokeStyle = '#020617';
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.roundRect(fx - 8, fy - 18, 16, 18, 4);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = '#fde68a';
              ctx.beginPath();
              ctx.arc(fx, fy - 25, 6, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              // Waving Real Country Flag or Club Scarf Overhead!
              if (f % 2 === 0) {
                const wave = Math.sin(t * 7 + f) * 3;
                ctx.strokeStyle = '#f8fafc';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(fx + 8, fy - 14);
                ctx.lineTo(fx + 8, fy - 52);
                ctx.stroke();
                drawCountryFlagOnCanvas(
                  ctx,
                  club.countryCode,
                  fx + 9,
                  fy - 52 + wave,
                  26,
                  17,
                  { borderRadius: 2, borderColor: '#ffffff', borderWidth: 0.9 },
                );
              } else {
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.moveTo(fx - 13, fy - 35);
                ctx.quadraticCurveTo(
                  fx,
                  fy - 43 + Math.sin(t * 6 + f) * 4,
                  fx + 13,
                  fy - 35,
                );
                ctx.stroke();
              }
            }
            drawWrappedOutlinedLabel(
              ctx,
              '🏟️ NATION HOLDERS TRUST',
              (w * 5) / 6,
              labelTopY,
              w / 3 - 24,
              10.5,
              '#FFFFFF',
              2,
            );
          } else if (sceneMode === 'DILEMMAS') {
            // ================================================================
            // SCENE 2: LIVE EXECUTIVE BOARDROOM NEGOTIATION & DILEMMA SUMMIT
            // ================================================================
            const floorY = h - 70;
            const labelTopY = floorY + 32;
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(0, floorY);
            ctx.lineTo(w, floorY);
            ctx.stroke();

            // Rear Illuminated Boardroom Dilemma Projection Screen
            const scrW = Math.min(520, w - 80);
            const scrX = w / 2 - scrW / 2;
            const scrY = 12;
            const scrH = 68;
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(scrX, scrY, scrW, scrH, 10);
            ctx.fill();
            ctx.stroke();

            drawCountryFlagOnCanvas(ctx, club.countryCode, scrX + 14, scrY + 14, 28, 18, {
              borderRadius: 3,
              borderColor: '#ffffff',
              borderWidth: 1,
            });
            drawWrappedOutlinedLabel(
              ctx,
              activeDilemma
                ? `${activeDilemma.icon} DILEMMA #${activeDilemma.number}/24 • ${activeDilemma.categoryTag.toUpperCase()}`
                : '📋 EXECUTIVE BOARDROOM SUMMIT',
              w / 2 + 14,
              scrY + 12,
              scrW - 68,
              11,
              '#FFFFFF',
              1,
            );
            drawWrappedOutlinedLabel(
              ctx,
              `PRESS ${stakeholders.pressApproval}% • INVESTORS ${stakeholders.investorApproval}% • HOLDERS ${stakeholders.holdersApproval}%`,
              w / 2,
              scrY + 40,
              scrW - 28,
              10,
              '#FEF08A',
              1,
            );

            // Long Boardroom Conference Table in Foreground
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 250, floorY - 34, 500, 30, 8);
            ctx.fill();
            ctx.stroke();

            // Head Coach on Left Negotiating Across the Boardroom Table
            const coachBx = w / 2 - 175;
            ctx.save();
            ctx.translate(coachBx, floorY - 44);
            ctx.scale(1.62, 1.62);
            drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, 1, '', {
              hideNameplate: true,
              hideSpeechBubble: true,
            });
            ctx.restore();
            drawWrappedOutlinedLabel(
              ctx,
              `COACH ${club.coach.name.toUpperCase()}`,
              coachBx,
              labelTopY,
              170,
              10,
              '#FFFFFF',
              2,
            );

            // Investor Syndicate & Nation Holder Delegates on Right
            [w / 2 + 95, w / 2 + 185].forEach((dx, idx) => {
              ctx.save();
              ctx.translate(dx, floorY - 44);
              ctx.scale(1.56, 1.56);
              drawStickmanCoachCanvas(
                ctx,
                0,
                0,
                club,
                idx === 0 ? 'GALAXY_BRAIN' : 'CELEBRATING',
                t + idx * 1.1,
                -1,
                '',
                {
                  hideNameplate: true,
                  hideSpeechBubble: true,
                  archetypeOverride:
                    idx === 0 ? 'charcoal_pinstripe' : 'gold_button_club_blazer',
                },
              );
              ctx.restore();
            });
            drawWrappedOutlinedLabel(
              ctx,
              'EXECUTIVE BOARD & SYNDICATE',
              w / 2 + 140,
              labelTopY,
              185,
              10,
              '#FFFFFF',
              2,
            );

            // Floating Golden Contract Briefcase & Pen on Table Center
            const floatY = Math.sin(t * 4.5) * 3;
            ctx.fillStyle = '#fbbf24';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 24, floorY - 54 + floatY, 48, 26, 5);
            ctx.fill();
            ctx.stroke();
            drawWrappedOutlinedLabel(
              ctx,
              '3 STRATEGIC CHOICES',
              w / 2,
              labelTopY,
              165,
              10.5,
              '#FEF08A',
              2,
            );
          } else {
            // ================================================================
            // SCENE 3: LIVE COMMERCIAL AD-SHOOT & PERIMETER LED SHOWCASE
            // ================================================================
            const turfY = h - 72;
            const labelTopY = turfY + 34;
            for (let i = 0; i < 16; i++) {
              ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
              ctx.fillRect((w / 16) * i, turfY, w / 16 + 1, h - turfY);
            }

            // Studio Softbox Spotlights Overhead
            [170, w / 2, w - 170].forEach((lx, idx) => {
              const sway = Math.sin(t * 2 + idx) * 28;
              const beam = ctx.createLinearGradient(lx, 0, lx + sway, turfY);
              beam.addColorStop(0, `${activeSponsor.bannerAccentColor}45`);
              beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(lx - 14, 0);
              ctx.lineTo(lx + 14, 0);
              ctx.lineTo(lx + sway + 76, turfY);
              ctx.lineTo(lx + sway - 76, turfY);
              ctx.closePath();
              ctx.fill();
            });

            // Glowing Animated Stadium Perimeter LED Ad-Board Ribbon across Rear!
            const ledX = 48;
            const ledY = 18;
            const ledW = w - 96;
            const ledH = 42;
            ctx.fillStyle = activeSponsor.bannerBgColor;
            ctx.strokeStyle = activeSponsor.bannerAccentColor;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(ledX, ledY, ledW, ledH, 10);
            ctx.fill();
            ctx.stroke();

            ctx.save();
            ctx.beginPath();
            ctx.roundRect(ledX + 4, ledY + 4, ledW - 8, ledH - 8, 8);
            ctx.clip();
            const tickerText = `${activeSponsor.ledBannerText}   ★   +${activeSponsor.signingAdvanceCr.toLocaleString()} CR ADVANCE   •   +${activeSponsor.perMatchCr} CR/MATCH   ★   ${activeSponsor.ledBannerText}`;
            ctx.font = '900 15px "Chakra Petch", sans-serif';
            const textWidth = Math.max(450, ctx.measureText(tickerText).width);
            const scrollOffset = ((t * 90) % textWidth);
            ctx.fillStyle = '#ffffff';
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(tickerText, ledX + 20 - scrollOffset, ledY + ledH / 2);
            ctx.fillText(
              tickerText,
              ledX + 20 - scrollOffset + textWidth + 48,
              ledY + ledH / 2,
            );
            ctx.restore();

            // Left: Studio Cinema Camera Rig & Film Director Stickman
            const dirX = Math.max(110, w * 0.14);
            ctx.save();
            ctx.translate(dirX - 18, turfY - 41);
            ctx.scale(1.48, 1.48);
            drawStickmanCoachCanvas(
              ctx,
              0,
              0,
              club,
              'POINTING',
              t,
              1,
              '',
              {
                hideNameplate: true,
                hideSpeechBubble: true,
                archetypeOverride: 'belted_field_safari',
              },
            );
            ctx.restore();
            // Tripod Camera Lens + Blinking REC Dot
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 2;
            ctx.fillRect(dirX + 18, turfY - 44, 30, 18);
            ctx.strokeRect(dirX + 18, turfY - 44, 30, 18);
            if (Math.sin(t * 6) > 0) {
              ctx.fillStyle = '#ef4444';
              ctx.beginPath();
              ctx.arc(dirX + 26, turfY - 35, 3.2, 0, Math.PI * 2);
              ctx.fill();
            }
            drawWrappedOutlinedLabel(
              ctx,
              '🎬 AD SHOOT LIVE',
              dirX,
              labelTopY,
              w * 0.17,
              10,
              '#FFFFFF',
              2,
            );

            // Center: 2 Star Stickman Players in Nation's Home & Away Kits Filming the Commercial!
            const p1X = w * 0.38;
            const p2X = w * 0.58;
            drawMatchStickmanPlayer(ctx, {
              x: p1X,
              y: turfY - 14,
              vx: 16,
              animTime: t * 0.85,
              countryCode: club.countryCode,
              kitVariant: 'HOME',
              shirtNumber: 10,
              displayName: `${club.code} #10`,
              positionLabel: 'HOME KIT',
              poseOverride: Math.sin(t * 4) > 0 ? 'KICK' : 'CHEST_TRAP',
              scale: 1.78,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#10 ${club.code} • HOME STAR`,
              p1X,
              labelTopY,
              w * 0.17,
              10,
              '#FFFFFF',
              2,
            );

            drawMatchStickmanPlayer(ctx, {
              x: p2X,
              y: turfY - 14,
              vx: -16,
              animTime: t * 0.85 + 1.2,
              countryCode: club.countryCode,
              kitVariant: 'AWAY',
              shirtNumber: 9,
              displayName: `${club.code} #9`,
              positionLabel: 'AWAY KIT',
              poseOverride: Math.cos(t * 4) > 0 ? 'HEADER' : 'CELEBRATE',
              scale: 1.78,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#9 ${club.code} • AWAY STAR`,
              p2X,
              labelTopY,
              w * 0.17,
              10,
              '#FFFFFF',
              2,
            );

            // Volleying Golden Match Ball Arcing Between the 2 Ad-Shoot Stars!
            const passPhase = (Math.sin(t * 3.6) + 1) * 0.5;
            const bx = p1X + 20 + passPhase * (p2X - p1X - 40);
            const by =
              turfY - 36 - Math.sin(passPhase * Math.PI) * 38;
            drawMatchBallCanvas(
              ctx,
              bx,
              by,
              8.5,
              t * 10,
              MATCH_BALL_CATALOG[3] || MATCH_BALL_CATALOG[0],
              180,
              -40,
            );

            // Right: Golden Sponsor Deal Payout Plaque
            const plaqueW = 178;
            const plaqueX = w - plaqueW - 24;
            const plaqueY = 76;
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(plaqueX, plaqueY, plaqueW, 66, 10);
            ctx.fill();
            ctx.stroke();
            drawWrappedOutlinedLabel(
              ctx,
              `${activeSponsor.icon} ${activeSponsor.brandName.toUpperCase()}`,
              plaqueX + plaqueW / 2,
              plaqueY + 8,
              plaqueW - 14,
              10,
              '#FFFFFF',
              2,
            );
            drawWrappedOutlinedLabel(
              ctx,
              `+${activeSponsor.perMatchCr} CR / MATCH`,
              plaqueX + plaqueW / 2,
              plaqueY + 40,
              plaqueW - 14,
              11.5,
              '#FEF08A',
              1,
            );
          }
        }
      }
      rafId = requestAnimationFrame(renderBoardroomStage);
    };
    rafId = requestAnimationFrame(renderBoardroomStage);
    return () => cancelAnimationFrame(rafId);
  }, [activeDilemma, activeSponsor, club, sceneMode, sizeRef, stakeholders]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

/**
 * 24B. COMMERCIAL SPONSORSHIP CONTRACTS, PITCH ADVERTISEMENTS & STAKEHOLDER RELATIONS PANEL
 * Manages:
 *  - Dedicated Full-Size `SponsorsPressStageCanvas` Live Stage
 *  - 3 Stakeholder Approval Meters (Press & Global Media, Club Investors, Club Board & Nation Holders)
 *  - 5 Signable Commercial Sponsorship Contracts & Stadium LED Ad-Board Campaigns
 */
export function SponsorsAndStakeholdersPanel({
  userClub,
  stakeholders,
  clubCredits,
  currentMatchday,
  resolvedBoardroomIds = {},
  activeBoardroomGoalClause = null,
  onTriggerStakeholderAction,
  onResolveBoardroomScenario,
  onSignOrEquipSponsor,
  onClose,
}: {
  userClub: ClubData;
  stakeholders: StakeholderRelationsState;
  clubCredits: number;
  currentMatchday: number;
  resolvedBoardroomIds?: Record<string, string>;
  activeBoardroomGoalClause?: {
    minGoals: number;
    bonusCr: number;
    label: string;
  } | null;
  onTriggerStakeholderAction: (
    target: 'PRESS' | 'INVESTORS' | 'HOLDERS',
  ) => void;
  onResolveBoardroomScenario?: (
    scenario: BoardroomScenarioSpec,
    choice: BoardroomChoiceSpec,
  ) => void;
  onSignOrEquipSponsor: (sponsor: SponsorContractSpec) => void;
  onClose?: () => void;
}) {
  const [boardSubTab, setBoardSubTab] = useState<
    'STAKEHOLDERS' | 'DILEMMAS' | 'SPONSORS'
  >('STAKEHOLDERS');
  const [stakeholderCardIdx, setStakeholderCardIdx] = useState<number>(0);
  const [dilemmaIdx, setDilemmaIdx] = useState<number>(0);
  const [spotlightSponsorIdx, setSpotlightSponsorIdx] = useState<number>(() =>
    Math.max(
      0,
      SPONSOR_CONTRACTS_CATALOG.findIndex(
        (s) => s.id === stakeholders.activeBannerSponsorId,
      ),
    ),
  );

  const commSummary = computeCommercialPerMatchPayout(stakeholders);
  const totalSponsorsCount = SPONSOR_CONTRACTS_CATALOG.length;
  const activeSponsor =
    SPONSOR_CONTRACTS_CATALOG[spotlightSponsorIdx % totalSponsorsCount] ||
    SPONSOR_CONTRACTS_CATALOG[0];

  const totalDilemmas = SPONSOR_BOARDROOM_SCENARIOS.length;
  const safeDilemmaIdx = ((dilemmaIdx % totalDilemmas) + totalDilemmas) % totalDilemmas;
  const activeDilemma =
    SPONSOR_BOARDROOM_SCENARIOS[safeDilemmaIdx] ||
    SPONSOR_BOARDROOM_SCENARIOS[0];
  const pickedDilemmaChoice = resolvedBoardroomIds[activeDilemma.id];

  const isSigned = stakeholders.signedSponsorIds.includes(activeSponsor.id);
  const isBannerEquipped =
    stakeholders.activeBannerSponsorId === activeSponsor.id;
  const meetsPress =
    stakeholders.pressApproval >= activeSponsor.reqPressApproval;
  const meetsInv =
    stakeholders.investorApproval >= activeSponsor.reqInvestorApproval;
  const meetsHold =
    stakeholders.holdersApproval >= activeSponsor.reqHoldersApproval;
  const canSign = !isSigned && meetsPress && meetsInv && meetsHold;

  const mediaReady = stakeholders.lastMediaActionMd !== currentMatchday;
  const investorReady = stakeholders.lastInvestorActionMd !== currentMatchday;
  const holdersReady = stakeholders.lastHoldersActionMd !== currentMatchday;

  const cycleSponsor = (delta: number) => {
    setSpotlightSponsorIdx(
      (i) =>
        (i + delta + SPONSOR_CONTRACTS_CATALOG.length) %
        SPONSOR_CONTRACTS_CATALOG.length,
    );
    gameAudio.playCrispClick();
  };

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 shadow-2xl overflow-hidden">
      {/* Compact Single-Row Top Header + Sub-Tab Switcher (Zero Vertical Scroll!) */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 border border-emerald-500/45 rounded-xl px-3 py-1.5 shrink-0">
        <div className="flex flex-wrap items-center gap-2">
          <ClubLogo club={userClub} size={24} />
          <CountryFlag country={userClub.countryCode} size={18} />
          <h2 className="text-sm sm:text-base font-black text-white">
            {userClub.name} — Sponsors &amp; Press
          </h2>
          <button
            type="button"
            onClick={() => {
              setBoardSubTab('STAKEHOLDERS');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${boardSubTab === 'STAKEHOLDERS'
              ? 'bg-emerald-500 border-white text-slate-950'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            🏛️ 1. Stakeholder Relations
          </button>
          <button
            type="button"
            onClick={() => {
              setBoardSubTab('DILEMMAS');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${boardSubTab === 'DILEMMAS'
              ? 'bg-amber-400 border-white text-slate-950'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            📋 2. Boardroom Dilemmas ({Object.keys(resolvedBoardroomIds).length}/{totalDilemmas})
          </button>
          <button
            type="button"
            onClick={() => {
              setBoardSubTab('SPONSORS');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${boardSubTab === 'SPONSORS'
              ? 'bg-emerald-500 border-white text-slate-950'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            💼 3. Sponsorship Contracts (
            {stakeholders.signedSponsorIds.length}/{totalSponsorsCount})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="bg-slate-900 border border-emerald-500/45 text-emerald-300 font-black text-xs px-2.5 py-1 rounded-lg">
            📈 +{commSummary.totalCommercialPerMatchCr.toLocaleString()} CR/MD
          </span>
          <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg">
            💰 {clubCredits.toLocaleString()} CR
          </span>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[34px] px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-black text-xs">
              ✕ Close
            </button>
          )}
        </div>
      </div>

      {/* DEDICATED FULL-STAGE LIVE ANIMATION (`SponsorsPressStageCanvas`) */}
      <SponsorsPressStageCanvas
        club={userClub}
        sceneMode={boardSubTab}
        stakeholders={stakeholders}
        activeSponsor={activeSponsor}
        activeDilemma={activeDilemma}
      />

      {/* SECTION A: 1-STAKEHOLDER-AT-A-TIME BOTTOM ACTION DECK (`◀` / `▶`) */}
      {boardSubTab === 'STAKEHOLDERS' &&
        (() => {
          const cards = [
            {
              id: 'PRESS' as const,
              title: '📰 1/3: The Press & Global Media',
              pct: stakeholders.pressApproval,
              barCol: 'bg-sky-400',
              bonus:
                stakeholders.pressApproval >= 70
                  ? '★ 70%+ BONUS ACTIVE: +35% Ad Payout Multiplier & +5% Morale!'
                  : 'Reach 70%+ Approval for +35% Ad Payout Multiplier & +5% Morale',
              ready: mediaReady,
              cta: '🎤 Hold Media Day & Ad Shoot (+15% Press, +600 CR)',
              done: '✓ Media Day Completed This Matchday',
            },
            {
              id: 'INVESTORS' as const,
              title: '💼 2/3: Club Investors & Financial Syndicate',
              pct: stakeholders.investorApproval,
              barCol: 'bg-amber-400',
              bonus:
                stakeholders.investorApproval >= 70
                  ? '★ 70%+ BONUS ACTIVE: +400 CR/Match Dividend & -15% Upgrade Discount!'
                  : 'Reach 70%+ Approval for +400 CR/Match Dividend & -15% Upgrade Discount',
              ready: investorReady,
              cta: '📈 Present Stadium ROI to Investors (+15% Investors, +800 CR)',
              done: '✓ Investor Pitch Completed This Matchday',
            },
            {
              id: 'HOLDERS' as const,
              title: '🏛️ 3/3: Club & Nation Holders Trust',
              pct: stakeholders.holdersApproval,
              barCol: 'bg-emerald-400',
              bonus:
                stakeholders.holdersApproval >= 70
                  ? '★ 70%+ BONUS ACTIVE: +1 Effective Team OVR & +500 CR Heritage Grant!'
                  : 'Reach 70%+ Approval for +1 Effective Team OVR & +500 CR Heritage Grant',
              ready: holdersReady,
              cta: '🏟️ Open Training Day for Nation Holders (+15% Holders, +700 CR)',
              done: '✓ Nation Holders Summit Completed This Matchday',
            },
          ];
          const cur = cards[stakeholderCardIdx % 3] || cards[0];
          return (
            <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setStakeholderCardIdx((i) => (i + 2) % 3);
                    gameAudio.playCrispClick();
                  }}
                  className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                  ◀ PREV STAKEHOLDER
                </button>
                <span className="text-xs sm:text-sm font-black text-amber-300 text-center whitespace-normal break-words leading-snug">
                  {cur.title} ({cur.pct}% Approval)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setStakeholderCardIdx((i) => (i + 1) % 3);
                    gameAudio.playCrispClick();
                  }}
                  className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow shrink-0">
                  NEXT STAKEHOLDER ▶
                </button>
              </div>

              <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-3 my-auto">
                <div className="flex-1 min-w-[200px] flex flex-col gap-1">
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className={`h-full ${cur.barCol} transition-all`}
                      style={{ width: `${cur.pct}%` }}
                    />
                  </div>
                  <div className="text-xs font-bold text-emerald-400 whitespace-normal break-words leading-snug">
                    {cur.bonus}
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!cur.ready}
                  onClick={() => onTriggerStakeholderAction(cur.id)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-xl font-black text-xs transition-all whitespace-nowrap shrink-0 ${cur.ready
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-white shadow-lg'
                    : 'bg-slate-950 border border-slate-800 text-slate-500 cursor-default'
                    }`}>
                  {cur.ready ? cur.cta : cur.done}
                </button>
              </div>
            </div>
          );
        })()}

      {/* SECTION B: 24 BOARDROOM & COMMERCIAL DILEMMAS (1 AT A TIME BETWEEN ◀ PREV & NEXT ▶) */}
      {boardSubTab === 'DILEMMAS' && (
        <div className="flex-1 min-h-[150px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setDilemmaIdx((i) => (i - 1 + totalDilemmas) % totalDilemmas);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV
            </button>

            <div className="flex-1 min-w-0 text-center flex flex-wrap items-center justify-center gap-1.5 px-1">
              <select
                aria-label="Select Boardroom Dilemma 1 to 24"
                value={safeDilemmaIdx}
                onChange={(e) => {
                  setDilemmaIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] flex-1 w-full min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs font-black cursor-pointer shadow">
                {SPONSOR_BOARDROOM_SCENARIOS.map((sc, idx) => {
                  const done = Boolean(resolvedBoardroomIds[sc.id]);
                  return (
                    <option
                      key={sc.id}
                      value={idx}
                      className="bg-slate-950 text-white">
                      #{sc.number} / {totalDilemmas} • {sc.icon} {sc.title}{' '}
                      {done ? '✓ Resolved' : ''}
                    </option>
                  );
                })}
              </select>

              {activeBoardroomGoalClause && (
                <span className="bg-amber-400 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-lg whitespace-nowrap">
                  ⚡ {activeBoardroomGoalClause.label}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setDilemmaIdx((i) => (i + 1) % totalDilemmas);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2 text-xs">
            <p className="text-slate-200 font-semibold whitespace-normal break-words leading-snug flex-1">
              <strong className="text-amber-300 mr-1.5">
                {activeDilemma.icon} #{activeDilemma.number}/24 {activeDilemma.title}:
              </strong>
              {activeDilemma.description}
            </p>
            <span className="text-[10px] font-black bg-slate-950 border border-emerald-500/45 text-amber-300 px-2 py-0.5 rounded shrink-0">
              {activeDilemma.categoryTag}
            </span>
          </div>

          {pickedDilemmaChoice ? (
            <div className="bg-emerald-950 border border-emerald-400 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-black text-emerald-200">
              <span className="whitespace-normal break-words leading-snug flex-1 min-w-0">
                ✓ Executive Decision Locked: {pickedDilemmaChoice}
              </span>
              <button
                type="button"
                onClick={() => {
                  setDilemmaIdx((i) => (i + 1) % totalDilemmas);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs shrink-0">
                Next Dilemma ▶
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5">
              {activeDilemma.choices.map((ch) => {
                const canAffordCost =
                  ch.creditsDelta >= 0 ||
                  clubCredits >= Math.abs(ch.creditsDelta);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={!canAffordCost}
                    onClick={() =>
                      onResolveBoardroomScenario?.(activeDilemma, ch)
                    }
                    className={`min-h-[52px] px-2.5 py-1.5 rounded-xl border-2 text-left flex flex-col justify-center gap-0.5 transition-all ${canAffordCost
                      ? 'bg-slate-900 hover:bg-slate-800 border-emerald-500/45 hover:border-amber-400'
                      : 'bg-slate-900 border-slate-800 opacity-50 cursor-not-allowed'
                      }`}>
                    <div className="text-xs font-black text-white whitespace-normal break-words leading-snug">
                      {ch.icon} {ch.label}
                    </div>
                    <div className="text-[11px] font-bold text-emerald-300 whitespace-normal break-words leading-snug">
                      {ch.effectSummary}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* SECTION C: 10 TIERED COMMERCIAL SPONSORSHIP CONTRACTS WITH ON-PITCH PERFORMANCE CLAUSES */}
      {boardSubTab === 'SPONSORS' && (
        <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => cycleSponsor(-1)}
              className="shrink-0 min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV BRAND
            </button>

            <select
              aria-label="Select Commercial Sponsor Contract"
              value={spotlightSponsorIdx}
              onChange={(e) => {
                setSpotlightSponsorIdx(Number(e.target.value));
                gameAudio.playCrispClick();
              }}
              className="min-h-[36px] flex-1 w-full min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs font-black cursor-pointer shadow">
              {SPONSOR_CONTRACTS_CATALOG.map((sp, idx) => {
                const signed = stakeholders.signedSponsorIds.includes(sp.id);
                return (
                  <option
                    key={sp.id}
                    value={idx}
                    className="bg-slate-950 text-white">
                    #{sp.number} / {totalSponsorsCount} • {sp.icon}{' '}
                    {sp.brandName} [{sp.categoryLabel}]{' '}
                    {signed
                      ? `✓ Signed (+${sp.perMatchCr} CR + Clause)`
                      : `(+${sp.signingAdvanceCr} CR Adv)`}
                  </option>
                );
              })}
            </select>

            <button
              type="button"
              onClick={() => cycleSponsor(1)}
              className="shrink-0 min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow">
              NEXT BRAND ▶
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 my-auto">
            <div className="flex flex-col gap-0.5 text-xs min-w-0 flex-1">
              <div className="font-black text-emerald-400 whitespace-normal break-words leading-snug">
                💰 {activeSponsor.icon} {activeSponsor.brandName}:{' '}
                {activeSponsor.buffSummary}
              </div>
              <div className="font-bold text-amber-300 whitespace-normal break-words leading-snug">
                ⚡ Clause: {activeSponsor.clauseTitle} • 📋{' '}
                {activeSponsor.requirementLabel}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSignOrEquipSponsor(activeSponsor)}
              className={`min-h-[40px] px-4 py-1.5 rounded-xl font-black text-xs transition-all whitespace-nowrap shadow-lg shrink-0 ${isBannerEquipped
                ? 'bg-emerald-950 border-2 border-emerald-400 text-emerald-300'
                : isSigned
                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                  : canSign
                    ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 animate-pulse'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}>
              {isBannerEquipped
                ? '✓ Active Pitch LED Banner'
                : isSigned
                  ? `📺 Display ${activeSponsor.brandName} on Pitch LED`
                  : canSign
                    ? `✍️ Sign Brand (+${activeSponsor.signingAdvanceCr.toLocaleString()} CR)`
                    : '🔒 Meet Stakeholder Approvals'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function BecomeALegendCareerPanel({
  legend,
  userClub,
  language = 'en',
  clubCredits,
  ownedOutfitIds = [],
  onBuyOrEquipLegendOutfit,
  onSelectClubForLegend,
  onUpdateLegend,
  onUpgradeLegendStat,
  onResetLegendTo65,
  onHealLegendPhysio,
  onGrantLegendRpgCredits,
  onKickOffMatch,
}: {
  legend: CustomLegendProfile;
  userClub: ClubData;
  language?: LanguageCode;
  clubCredits: number;
  ownedOutfitIds?: OutfitItemId[];
  onBuyOrEquipLegendOutfit?: (item: OutfitItemSpec) => void;
  onSelectClubForLegend?: (club: ClubData) => void;
  onUpdateLegend: (patch: Partial<CustomLegendProfile>) => void;
  onUpgradeLegendStat: (
    statKey:
      | 'pace'
      | 'shooting'
      | 'passing'
      | 'dribbling'
      | 'tackling'
      | 'staminaCapacity',
    useCredits: boolean,
  ) => void;
  onResetLegendTo65?: () => void;
  onHealLegendPhysio: () => void;
  onGrantLegendRpgCredits?: (deltaCr: number) => void;
  onKickOffMatch: () => void;
}) {
  const [legendTab, setLegendTab] = useState<
    'TEAM_POS' | 'GEAR_PLAYSTYLE' | 'GRIND_PHYSIO' | 'CAREER_RPG'
  >('TEAM_POS');
  const [rpgChapterIdx, setRpgChapterIdx] = useState<number>(0);
  const [resolvedRpgIds, setResolvedRpgIds] = useState<Record<string, string>>({});
  const [statCursorIdx, setStatCursorIdx] = useState<number>(0);
  const [clubFilterConf, setClubFilterConf] =
    useState<TeamPickerScopeId>('ALL_TEAMS');
  const [legendTeamSearch, setLegendTeamSearch] = useState<string>('');

  const ovr = computeLegendOverall(legend);
  const injDays = legend.injuryDaysRemaining || 0;
  const healCost = Math.max(1, injDays) * PHYSIO_REHAB_COST_PER_MD;

  const masteryMap: Record<PositionRole, number> = {
    FWD: legend.positionMasteryXp?.FWD ?? 25,
    MID: legend.positionMasteryXp?.MID ?? 0,
    DEF: legend.positionMasteryXp?.DEF ?? 0,
    GK: legend.positionMasteryXp?.GK ?? 0,
  };

  const selectableClubs = React.useMemo(
    () => filterSelectableTeams(clubFilterConf, legendTeamSearch),
    [clubFilterConf, legendTeamSearch],
  );

  const activeClubIdx = Math.max(
    0,
    selectableClubs.findIndex((c) => c.id === userClub.id),
  );

  const cycleLegendClub = (delta: number) => {
    if (selectableClubs.length === 0 || !onSelectClubForLegend) return;
    const nextClub =
      selectableClubs[
      (activeClubIdx + delta + selectableClubs.length) %
      selectableClubs.length
      ];
    if (nextClub) onSelectClubForLegend(nextClub);
  };

  const posPlayStyles = getPositionalPlayStyles(legend.position);

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* Top Status & 3-Step Navigation Bar (Zero Vertical Scroll!) */}
      <div className="bg-slate-950 border border-amber-400/60 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded uppercase">
            ⭐ BECOME A LEGEND ({ovr} OVR)
          </span>
          <ClubLogo club={userClub} size={24} />
          <CountryFlag
            country={legend.nationalityCode || userClub.countryCode}
            size={16}
          />
          <span className="text-xs sm:text-sm font-black text-white">
            #{legend.shirtNumber} {legend.firstName} {legend.lastName} •{' '}
            {userClub.name} ({legend.position})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'TEAM_POS', label: '1. Team, Position & Identity' },
              { id: 'GEAR_PLAYSTYLE', label: '2. Kit, Boots, Gear & PlayStyle' },
              { id: 'GRIND_PHYSIO', label: '3. Stat Grind & Physio' },
              { id: 'CAREER_RPG', label: '4. Solo Career RPG' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setLegendTab(tab.id);
                gameAudio.playCrispClick();
              }}
              className={`min-h-[32px] px-2.5 py-1 rounded-lg font-black text-xs border transition-colors ${legendTab === tab.id
                ? 'bg-emerald-500 border-white text-slate-950 shadow'
                : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
                }`}>
              {tab.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onUpdateLegend({ isEnabled: !legend.isEnabled })}
            className={`min-h-[32px] px-2.5 py-1 rounded-lg font-black text-xs border ${legend.isEnabled
              ? 'bg-amber-400 border-white text-slate-950'
              : 'bg-slate-900 border-slate-700 text-slate-400'
              }`}>
            {legend.isEnabled ? '★ Starting XI: ON' : 'Starting XI: OFF'}
          </button>
        </div>
      </div>

      {/* Universal Fixed 46dvh Live Preview Stage + Focused Bottom 1-Chunk Action Deck */}
      <BecomeALegendStageCanvas legend={legend} club={userClub} />

      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {legendTab === 'TEAM_POS' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-[260px]">
                <select
                  aria-label="Filter Club or Nation Pool for Legend"
                  value={clubFilterConf}
                  onChange={(e) =>
                    setClubFilterConf(e.target.value as TeamPickerScopeId)
                  }
                  className="min-h-[34px] w-auto min-w-[220px] max-w-full pl-3 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border border-white rounded-lg text-xs font-black cursor-pointer shrink-0">
                  {TEAM_PICKER_SCOPE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id} className="bg-slate-950 text-white">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  dir="auto"
                  value={legendTeamSearch}
                  onChange={(e) => setLegendTeamSearch(e.target.value)}
                  onKeyDown={(e) => e.stopPropagation()}
                  onKeyUp={(e) => e.stopPropagation()}
                  placeholder="🔍 Search 398 teams..."
                  className="w-28 sm:w-36 min-h-[34px] px-2 py-0.5 bg-slate-900 border border-emerald-500/45 rounded-lg text-xs text-white placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={() => cycleLegendClub(-1)}
                  className="min-h-[34px] px-2.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                  ◀
                </button>
                <select
                  aria-label="Select Any Club or Nation to Play In"
                  value={selectableClubs[activeClubIdx]?.id || userClub.id}
                  onChange={(e) => {
                    const found = selectableClubs.find(
                      (c) => c.id === e.target.value,
                    );
                    if (found && onSelectClubForLegend) {
                      onSelectClubForLegend(found);
                    }
                  }}
                  className="min-h-[34px] flex-1 min-w-[240px] sm:min-w-[330px] max-w-full pl-3 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border border-white rounded-lg text-xs font-black cursor-pointer">
                  {selectableClubs.map((c) => (
                    <option
                      key={c.id}
                      value={c.id}
                      className="bg-slate-950 text-white">
                      {c.isNationalTeam === false ? '🛡️' : '🏳️'} [{c.countryCode}]{' '}
                      {c.name} ({c.baseOvr} OVR)
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => cycleLegendClub(1)}
                  className="min-h-[34px] px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shrink-0">
                  ▶
                </button>
              </div>

              <div className="flex items-center gap-1">
                {(['FWD', 'MID', 'DEF', 'GK'] as PositionRole[]).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => onUpdateLegend({ position: pos })}
                    className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-black border ${legend.position === pos
                      ? 'bg-amber-400 border-white text-slate-950'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}>
                    {pos} ({masteryMap[pos]}%)
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 items-start my-auto text-xs">
              <div className="sm:col-span-3">
                <MultilingualNameInput
                  value={legend.firstName}
                  onChange={(v) => onUpdateLegend({ firstName: v })}
                  language={language}
                  maxGraphemes={18}
                  compact
                  placeholder="First Name (Any Script)"
                />
              </div>
              <div className="sm:col-span-3">
                <MultilingualNameInput
                  value={legend.lastName}
                  onChange={(v) => onUpdateLegend({ lastName: v })}
                  language={language}
                  maxGraphemes={18}
                  compact
                  placeholder="Last Name (Any Script)"
                />
              </div>
              <input
                type="number"
                min={1}
                max={99}
                value={legend.shirtNumber}
                onChange={(e) =>
                  onUpdateLegend({
                    shirtNumber: Math.max(
                      1,
                      Math.min(99, Number(e.target.value) || 10),
                    ),
                  })
                }
                onKeyDown={(e) => e.stopPropagation()}
                aria-label="Legend Shirt Number"
                className="sm:col-span-1 min-h-[36px] px-2 py-1 bg-slate-900 border border-slate-700 rounded-xl text-amber-300 font-black text-center"
              />
              <select
                aria-label="Select Legend Nationality"
                value={legend.nationalityCode || userClub.countryCode}
                onChange={(e) =>
                  onUpdateLegend({ nationalityCode: e.target.value })
                }
                className="sm:col-span-4 min-h-[36px] pl-3 pr-8 py-1 leading-normal bg-slate-900 border border-slate-700 rounded-xl text-white font-bold cursor-pointer">
                {ALL_WORLD_NATIONS_RAW.map((n) => (
                  <option key={n.code} value={n.code} className="bg-slate-950 text-white">
                    [{n.code}] {n.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onKickOffMatch}
                className="sm:col-span-1 min-h-[36px] px-2 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-white font-black rounded-xl shadow whitespace-nowrap">
                ▶ Play
              </button>
            </div>
          </>
        )}

        {legendTab === 'GEAR_PLAYSTYLE' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-auto text-xs">
            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-1.5">
              {(
                [
                  {
                    slot: 'SHIRT' as const,
                    label: '👕 Kit',
                    cur: legend.equippedShirtId || 'SHIRT_01_CLASSIC_SHORT',
                  },
                  {
                    slot: 'BOOTS' as const,
                    label: '👟 Boots',
                    cur: legend.equippedBootsId || 'BOOTS_01_HERITAGE_BLACK',
                  },
                  {
                    slot: 'ACCESSORY' as const,
                    label: '🕶️ Gear',
                    cur: legend.equippedAccessoryId || 'ACC_01_NONE',
                  },
                ]
              ).map((row) => (
                <div key={row.slot} className="flex items-center gap-2">
                  <span className="w-16 font-black text-amber-300 shrink-0">
                    {row.label}
                  </span>
                  <select
                    aria-label={`Select Legend ${row.label}`}
                    value={row.cur}
                    onChange={(e) => {
                      const spec = getOutfitItemSpec(e.target.value);
                      onBuyOrEquipLegendOutfit?.(spec);
                    }}
                    className="flex-1 min-w-0 w-full min-h-[32px] pl-3 pr-8 py-1 leading-normal bg-slate-950 text-white border border-slate-700 rounded-lg font-bold cursor-pointer">
                    {getOutfitItemsBySlot(row.slot).map((it) => {
                      const isOwn =
                        it.priceCr === 0 || ownedOutfitIds.includes(it.id);
                      return (
                        <option key={it.id} value={it.id} className="bg-slate-950 text-white">
                          {it.numberInSlot}/25 • {it.icon} {it.name}{' '}
                          {isOwn ? '(Owned ✓)' : `[${it.priceCr.toLocaleString()} CR]`}
                        </option>
                      );
                    })}
                  </select>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 border border-amber-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-1.5">
              <div className="flex items-center justify-between">
                <span className="font-black text-amber-300">
                  ✨ PlayStyle Slot 1 (65+ OVR)
                </span>
                <span className="text-[11px] font-bold text-emerald-300">
                  Slot 2 @ 75 • Slot 3 @ 85
                </span>
              </div>
              <select
                aria-label="Select Starting PlayStyle Slot 1"
                value={legend.playStyles[0] || posPlayStyles[0]?.id}
                onChange={(e) =>
                  onUpdateLegend({
                    playStyles: [
                      e.target.value,
                      legend.playStyles[1],
                      legend.playStyles[2],
                    ],
                  })
                }
                className="w-full min-h-[34px] pl-3 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border border-white rounded-lg font-black cursor-pointer">
                {PLAYSTYLE_TRAITS_CATALOG.map((tr) => (
                  <option key={tr.id} value={tr.id} className="bg-slate-950 text-white">
                    [{tr.position}] #{tr.number} {tr.icon} {tr.name}
                  </option>
                ))}
              </select>
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateLegend({ preferLongSleeve: !legend.preferLongSleeve })
                  }
                  className="min-h-[32px] px-3 py-0.5 bg-slate-950 border border-amber-400/50 text-amber-300 rounded-lg font-black">
                  🧥 {legend.preferLongSleeve ? 'Long Sleeve' : 'Short Sleeve'}
                </button>
                <button
                  type="button"
                  onClick={onKickOffMatch}
                  className="min-h-[32px] px-3.5 py-0.5 bg-emerald-500 text-slate-950 font-black rounded-lg shadow">
                  ▶ Kick Off Match
                </button>
              </div>
            </div>
          </div>
        )}

        {legendTab === 'GRIND_PHYSIO' &&
          (() => {
            const attrs = [
              { key: 'pace' as const, icon: '⚡', label: 'Pace', val: legend.pace },
              { key: 'shooting' as const, icon: '🎯', label: 'Shooting', val: legend.shooting },
              { key: 'passing' as const, icon: '🪄', label: 'Passing', val: legend.passing },
              { key: 'dribbling' as const, icon: '🕺', label: 'Dribbling', val: legend.dribbling },
              { key: 'tackling' as const, icon: '🛡️', label: 'Defending', val: legend.tackling },
              {
                key: 'staminaCapacity' as const,
                icon: '🔋',
                label: 'Physical & Stamina',
                val: legend.staminaCapacity,
              },
            ];
            const safeStat = attrs[statCursorIdx % attrs.length] || attrs[0];
            return (
              <>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStatCursorIdx((i) => (i - 1 + attrs.length) % attrs.length);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
                    ◀ PREV ATTRIBUTE
                  </button>
                  <span className="text-xs sm:text-sm font-black text-amber-300">
                    Attribute {(statCursorIdx % attrs.length) + 1}/6:{' '}
                    {safeStat.icon} {safeStat.label} ({safeStat.val}/99) • ⚡{' '}
                    {legend.skillPoints} SP | 💰 {clubCredits.toLocaleString()} CR
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setStatCursorIdx((i) => (i + 1) % attrs.length);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
                    NEXT ATTRIBUTE ▶
                  </button>
                </div>

                <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
                  <div className="flex-1 min-w-[160px]">
                    <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="h-full bg-emerald-400 transition-all"
                        style={{ width: `${safeStat.val}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safeStat.val >= 99 || legend.skillPoints <= 0}
                      onClick={() => onUpgradeLegendStat(safeStat.key, false)}
                      className={`min-h-[36px] px-3 py-1 rounded-xl font-black ${safeStat.val < 99 && legend.skillPoints > 0
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow'
                        : 'bg-slate-800 text-slate-500'
                        }`}>
                      ⬆️ +2 {safeStat.label} (1 SP)
                    </button>

                    <button
                      type="button"
                      disabled={safeStat.val >= 99 || clubCredits < 100}
                      onClick={() => onUpgradeLegendStat(safeStat.key, true)}
                      className={`min-h-[36px] px-3 py-1 rounded-xl font-black ${safeStat.val < 99 && clubCredits >= 100
                        ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow'
                        : 'bg-slate-800 text-slate-500'
                        }`}>
                      ⬆️ +2 {safeStat.label} (100 CR)
                    </button>

                    {(injDays > 0 || legend.currentStamina < 95) && (
                      <button
                        type="button"
                        onClick={onHealLegendPhysio}
                        className="min-h-[36px] px-3 py-1 bg-sky-400 hover:bg-sky-300 text-slate-950 font-black rounded-xl shadow">
                        💊 Physio ({healCost} CR)
                      </button>
                    )}

                    {onResetLegendTo65 && (
                      <button
                        type="button"
                        onClick={onResetLegendTo65}
                        className="min-h-[36px] px-2.5 py-1 bg-slate-950 hover:bg-rose-700 text-slate-300 hover:text-white border border-slate-700 rounded-xl font-black">
                        ↺ 65 OVR
                      </button>
                    )}
                  </div>
                </div>

                {/* 4-Way Relationship Balance (New Star Soccer-style RPG Trade-Offs) */}
                {(() => {
                  const rel = legend.relationships || {
                    boss: 62,
                    teammates: 62,
                    fans: 58,
                    lifestyle: 55,
                  };
                  const relItems = [
                    { label: '👔 Boss', val: rel.boss, bar: 'bg-amber-400' },
                    { label: '🤝 Team', val: rel.teammates, bar: 'bg-emerald-400' },
                    { label: '📣 Fans', val: rel.fans, bar: 'bg-sky-400' },
                    { label: '🥂 Life', val: rel.lifestyle, bar: 'bg-rose-400' },
                  ];
                  const clampRel = (v: number) => Math.max(0, Math.min(100, v));
                  return (
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="grid grid-cols-4 gap-2 flex-1 min-w-[240px]">
                        {relItems.map((it) => (
                          <div key={it.label} className="flex flex-col gap-0.5">
                            <div className="flex items-center justify-between text-[10px] font-black text-slate-200">
                              <span>{it.label}</span>
                              <span>{it.val}%</span>
                            </div>
                            <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                              <div className={`h-full ${it.bar}`} style={{ width: `${it.val}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateLegend({
                              currentStamina: Math.max(25, legend.currentStamina - 6),
                              relationships: {
                                ...rel,
                                boss: clampRel(rel.boss + 6),
                                lifestyle: clampRel(rel.lifestyle - 5),
                              },
                            })
                          }
                          title="Extra Training: +6 Boss, -5 Lifestyle, -6% Stamina"
                          className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-amber-400/50 text-[10px] font-black text-amber-300">
                          🏋️ Extra Grind (+Boss/-Life)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateLegend({
                              relationships: {
                                ...rel,
                                lifestyle: clampRel(rel.lifestyle + 8),
                                fans: clampRel(rel.fans + 6),
                                boss: clampRel(rel.boss - 4),
                              },
                            })
                          }
                          title="Flashy Night Out: +8 Lifestyle, +6 Fans, -4 Boss"
                          className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-rose-400/50 text-[10px] font-black text-rose-300">
                          🥂 Lifestyle (+Fans/-Boss)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateLegend({
                              relationships: {
                                ...rel,
                                teammates: clampRel(rel.teammates + 7),
                                boss: clampRel(rel.boss + 3),
                                lifestyle: clampRel(rel.lifestyle - 3),
                              },
                            })
                          }
                          title="Squad Bonding Dinner: +7 Teammates, +3 Boss, -3 Lifestyle"
                          className="min-h-[32px] px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-emerald-400/50 text-[10px] font-black text-emerald-300">
                          🍕 Squad Bond (+Team)
                        </button>
                      </div>
                    </div>
                  );
                })()}
              </>
            );
          })()}

        {legendTab === 'CAREER_RPG' &&
          (() => {
            const chapters = LEGEND_CAREER_RPG_CHAPTERS;
            const safeIdx = ((rpgChapterIdx % chapters.length) + chapters.length) % chapters.length;
            const ch = chapters[safeIdx] || chapters[0];
            const pickedSummary = resolvedRpgIds[ch.id];
            const rpgRank =
              legend.level >= 25
                ? '👑 World Football Legend'
                : legend.level >= 16
                  ? '🌟 Continental Icon'
                  : legend.level >= 10
                    ? '🔥 First-Team Star'
                    : legend.level >= 5
                      ? '⚡ Breakout Wonderkid'
                      : '🌱 Academy Rookie';
            const nextLvXp = Math.max(100, legend.level * 100);
            const rel = legend.relationships || {
              boss: 62,
              teammates: 62,
              fans: 58,
              lifestyle: 55,
            };
            const clampR = (v: number) => Math.max(0, Math.min(100, v));

            const handlePickRpgChoice = (choice: LegendCareerRpgChoiceSpec) => {
              if (pickedSummary) return;
              let newXp = (legend.xp || 0) + choice.xpGain;
              let newLv = legend.level || 1;
              let newSp = (legend.skillPoints || 0) + choice.spGain;
              while (newXp >= newLv * 100 && newLv < 50) {
                newXp -= newLv * 100;
                newLv += 1;
                newSp += 2;
              }
              const statPatch: Partial<CustomLegendProfile> = {};
              if (choice.statKey && choice.statGain) {
                statPatch[choice.statKey] = Math.min(
                  99,
                  (legend[choice.statKey] || 65) + choice.statGain,
                );
              }
              onUpdateLegend({
                level: newLv,
                xp: newXp,
                skillPoints: newSp,
                ...statPatch,
                relationships: {
                  boss: clampR(rel.boss + choice.bossDelta),
                  teammates: clampR(rel.teammates + choice.teammatesDelta),
                  fans: clampR(rel.fans + choice.fansDelta),
                  lifestyle: clampR(rel.lifestyle + choice.lifestyleDelta),
                },
              });
              if (choice.creditsDelta !== 0 && onGrantLegendRpgCredits) {
                onGrantLegendRpgCredits(choice.creditsDelta);
              }
              setResolvedRpgIds((prev) => ({
                ...prev,
                [ch.id]: `${choice.icon} ${choice.label} (${choice.effectSummary})`,
              }));
              gameAudio.playPowerupChime();
            };

            return (
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 border border-amber-400/40 rounded-xl px-3 py-1.5 text-xs">
                  <span className="font-black text-amber-300">
                    {rpgRank} • Lv.{legend.level} (XP {legend.xp}/{nextLvXp}) • ⚡ {legend.skillPoints} SP
                  </span>
                  <span className="font-bold text-slate-300">
                    Career: {legend.careerMatches}M • {legend.careerGoals}G • {legend.careerAssists}A • {legend.careerMotm} MOTM
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRpgChapterIdx((i) => (i - 1 + chapters.length) % chapters.length);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
                    ◀ PREV EVENT
                  </button>
                  <span className="text-xs sm:text-sm font-black text-white text-center">
                    {ch.icon} Chapter #{ch.number}/{chapters.length}: {ch.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setRpgChapterIdx((i) => (i + 1) % chapters.length);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
                    NEXT EVENT ▶
                  </button>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-slate-200">
                  <span className="text-amber-300 font-black mr-2">[{ch.arcTag}]</span>
                  {ch.description}
                </div>

                {pickedSummary ? (
                  <div className="bg-emerald-950 border border-emerald-400 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-xs font-black text-emerald-200">
                    <span>✓ Chapter Resolved: {pickedSummary}</span>
                    <button
                      type="button"
                      onClick={() => setRpgChapterIdx((i) => (i + 1) % chapters.length)}
                      className="min-h-[32px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg font-black">
                      Next Chapter ▶
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {ch.choices.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handlePickRpgChoice(c)}
                        className="min-h-[54px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border-2 border-emerald-500/45 hover:border-amber-400 text-left flex flex-col justify-center gap-0.5 transition-all">
                        <span className="text-xs font-black text-white leading-snug">
                          {c.icon} {c.label}
                        </span>
                        <span className="text-[11px] font-bold text-amber-300 leading-snug">
                          {c.effectSummary}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
      </div>

    </div>
  );
}

/**
 * 25. UNIFIED PRE-MATCH TACTICAL READINESS BREAKDOWN MODAL (`PreMatchBattleReadinessModal`)
 * Zero-scroll 16:9 solid opaque `bg-slate-950` / `bg-slate-900` modal aggregating all 9 active game layers
 * + 1-Click `🧠 Assistant Manager Auto-Tactic Advice` button + Play Mode indicator!
 */
export function PreMatchBattleReadinessModal({
  report,
  userClub,
  opponentClub,
  playMode,
  mascotState,
  customLegend,
  equippedStadiumId,
  coachArchetypeOverride,
  activeTournamentId,
  renderLayerPreview,
  onTogglePlayMode,
  onApplyAssistantAdvice,
  onOpenSquadCustomize,
  onNavigateToMode,
  onKickOffMatch,
  onClose,
}: {
  report: PreMatchBattleReport;
  userClub: ClubData;
  opponentClub: ClubData;
  playMode: PlayModeType;
  mascotState?: ClubMascotState;
  customLegend?: CustomLegendProfile;
  equippedStadiumId?: BuyableStadiumId;
  coachArchetypeOverride?: CoachArchetype;
  activeTournamentId?: WorldTournamentId;
  renderLayerPreview?: (modeId: BentoModeId) => React.ReactNode;
  onTogglePlayMode: (mode: PlayModeType) => void;
  onApplyAssistantAdvice: () => void;
  onOpenSquadCustomize?: () => void;
  onNavigateToMode?: (modeId: BentoModeId) => void;
  onKickOffMatch: () => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [readinessView, setReadinessView] = useState<'PILLARS_9' | 'CLASH_STAGE'>(
    'PILLARS_9',
  );

  const resolveLayerModeId = (modeCode: string, icon: string): BentoModeId => {
    switch (modeCode) {
      case '01':
        return 'SQUAD';
      case '02':
        return 'TACTICS_2026';
      case '03':
        return 'TRAINING_GROUND';
      case '04':
        return 'TRANSFERS';
      case '05':
        return 'CLUB_FACILITIES';
      case '06':
        return 'DRESSING_ROOM';
      case '11':
        return 'CLUB_MASCOT';
      case '12':
        return 'BECOME_A_LEGEND';
      case '10/13':
        return icon === '🎙️' ? 'SOCIAL_FLEX' : 'SPONSORS_PRESS';
      default:
        return 'SQUAD';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pre-Match Tactical Readiness Breakdown"
      data-playground-modal="true"
      className="fixed inset-0 z-[1160] bg-slate-950 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center px-8 py-2 sm:p-2">
        <div className="m-auto w-full md:w-[97vw] max-w-[1840px] md:h-[95dvh] md:max-h-[1040px] bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col justify-start gap-2 md:overflow-hidden">
          {/* Top Header Row + 2-View Switcher (📋 9-Pillar Live Readiness | ⚔️ Head-to-Head Clash Stage) */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2 shrink-0">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <span className="bg-emerald-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-lg uppercase">
                📊 {t.readinessTitle}
              </span>
              <ClubLogo club={userClub} size={24} />
              <CountryFlag country={userClub.countryCode} size={16} />
              <span className="text-xs sm:text-sm font-black text-white">
                {userClub.name} ({report.modifiers.homeEffectiveBattleOvr}{' '}
                {t.battleOvr})
              </span>
              <span className="text-xs font-black text-amber-400">{t.vs}</span>
              <ClubLogo club={opponentClub} size={24} />
              <CountryFlag country={opponentClub.countryCode} size={16} />
              <span className="text-xs sm:text-sm font-black text-white">
                {opponentClub.name} ({report.modifiers.awayEffectiveBattleOvr}{' '}
                {t.battleOvr})
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <div className="flex items-center gap-1 bg-slate-950 border border-emerald-500/45 rounded-xl p-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setReadinessView('PILLARS_9');
                    gameAudio.playCrispClick();
                  }}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg font-black text-xs transition-colors ${readinessView === 'PILLARS_9'
                    ? 'bg-emerald-500 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                    }`}>
                  📋 {t.tab9Pillars}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReadinessView('CLASH_STAGE');
                    gameAudio.playCrispClick();
                  }}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg font-black text-xs transition-colors ${readinessView === 'CLASH_STAGE'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'text-slate-300 hover:text-white'
                    }`}>
                  ⚔️ {t.tabClashStage}
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  onTogglePlayMode(
                    playMode === 'CASUAL' ? 'COMPETITIVE' : 'CASUAL',
                  )
                }
                className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${playMode === 'COMPETITIVE'
                  ? 'bg-amber-400 border-white text-slate-950'
                  : 'bg-emerald-600 border-emerald-300 text-slate-950'
                  }`}>
                {playMode === 'COMPETITIVE'
                  ? `🏆 ${t.competitiveMode}`
                  : `🌿 ${t.casualMode}`}
              </button>

              <InstantLanguageSelect className="min-h-[38px] w-[138px] px-2.5 py-1 rounded-xl bg-slate-950 hover:bg-slate-800 border border-emerald-500/45 text-white font-black text-xs cursor-pointer shrink-0" />

              <button
                type="button"
                onClick={onClose}
                className="min-w-[48px] min-h-[38px] px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black text-xs">
                ✕ {t.close}
              </button>
            </div>
          </div>

          {/* Verdict & 1-Click Assistant Manager Auto-Tactic Advice Banner */}
          <div className="bg-slate-950 border border-amber-500/50 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div className="min-w-0 flex-1">
              <div className="text-xs sm:text-sm font-black text-amber-300">
                {report.verdictHeadline} • {t.bridgeMultiplier}:{' '}
                <span className="text-emerald-400">
                  {report.modifiers.homeTacticalBridgeMult.toFixed(2)}x
                </span>
              </div>
              <div className="text-[11px] text-slate-300 font-semibold whitespace-normal break-words leading-snug">
                {report.assistantTipText}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onApplyAssistantAdvice();
                gameAudio.playPowerupChime();
              }}
              className="min-h-[42px] px-3.5 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow whitespace-nowrap shrink-0">
              🧠 {t.autoTacticBtn}
            </button>
          </div>

          {readinessView === 'CLASH_STAGE' ? (
            /* Full-Stage Live 60 FPS Tunnel Walkout & Head-to-Head Tactical Clash Theater */
            <PreMatchHeadToHeadClashStageCanvas
              report={report}
              userClub={userClub}
              opponentClub={opponentClub}
              mascotState={mascotState}
              customLegend={customLegend}
              coachArchetypeOverride={coachArchetypeOverride}
              activeTournamentId={activeTournamentId}
            />
          ) : (
            /* 3x3 Symmetrical Grid of All 9 Readiness Cards — EVERY Card Features a Live 60 FPS Stickman / Mascot / Stadium Canvas! */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-3 gap-2 flex-1 min-h-0">
              {report.layers.map((layer) => {
                const modeId = resolveLayerModeId(layer.modeCode, layer.icon);
                const localizedTitle = localizeReadinessLayerTitle(
                  layer.modeCode,
                  layer.title,
                  t,
                );
                return (
                  <button
                    key={layer.modeCode}
                    type="button"
                    onClick={() => {
                      gameAudio.playConfirmSelect();
                      if (onNavigateToMode) {
                        onNavigateToMode(modeId);
                      } else if (onOpenSquadCustomize) {
                        onOpenSquadCustomize();
                      }
                    }}
                    className={`group bg-slate-950 hover:bg-slate-900 border rounded-xl p-2 flex flex-col justify-start gap-1.5 text-left transition-all min-h-[156px] sm:min-h-[164px] lg:min-h-0 overflow-hidden ${layer.isPositive
                      ? 'border-emerald-500/50 hover:border-emerald-400'
                      : 'border-amber-500/50 hover:border-amber-300'
                      }`}>
                    {/* Card Header: Pillar Title + Live Value Badge */}
                    <div className="w-full flex items-center justify-between gap-1.5 shrink-0">
                      <span className="text-xs font-black text-white group-hover:text-emerald-300 truncate">
                        {layer.icon} {layer.modeCode}. {localizedTitle}
                      </span>
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded whitespace-nowrap shrink-0 ${layer.isPositive
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-amber-400 text-slate-950'
                          }`}>
                        {layer.valueBadge}
                      </span>
                    </div>

                    {/* Live 60 FPS Animated Stickman / Mascot / Stadium Canvas Inside Every Readiness Card */}
                    {renderLayerPreview ? (
                      renderLayerPreview(modeId)
                    ) : (
                      <BentoModePreviewCanvas
                        modeId={modeId}
                        club={userClub}
                        mascotState={mascotState}
                        customLegend={customLegend}
                        equippedStadiumId={equippedStadiumId}
                        className="flex-1 min-h-[70px] w-full rounded-lg overflow-hidden"
                      />
                    )}

                    {/* Card Telemetry Detail + 1-Tap Customize Cue */}
                    <div className="w-full flex items-end justify-between gap-1.5 shrink-0">
                      <span className="text-[10.5px] text-slate-300 leading-tight line-clamp-2 flex-1">
                        {layer.detail}
                      </span>
                      <span className="text-[10px] font-black text-emerald-400 group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                        {t.clickCardToCustomize} ▸
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Bottom Action Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-800 shrink-0">
            <span className="text-[11px] font-bold text-slate-400">
              💡 {t.readinessFooterTip}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {onOpenSquadCustomize && (
                <button
                  type="button"
                  onClick={onOpenSquadCustomize}
                  className="min-h-[44px] px-4 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl border border-white shadow">
                  🛠️ {t.customizeSquadBtn}
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-black text-xs rounded-xl">
                {t.returnToMenu}
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onKickOffMatch();
                }}
                className="min-h-[46px] px-5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm rounded-xl border border-white shadow-lg">
                ▶ {t.lockInKickOff}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 26A. COMMANDING WIDESCREEN HERO THEATER FOR `10. SOCIAL & VIRAL STUDIO` (`SocialMediaStageCanvas`)
 * Enlarged widescreen hero viewport (`flex-1 min-h-[240px] sm:min-h-[300px] lg:min-h-[340px]`, `1040x340` canvas)
 * with bold `1.95x–2.2x` stickman figures across 3 distinct full-stage scenes:
 *  1. `FEED`: Large Podcast Ring-Light Studio + Giant Viral Smartphone Holoscreen + Expressive Stickman Streamers (`2.12x`) + flying `🔥`, `😂`, `⚽`, `👑` emotes!
 *  2. `SCENARIOS`: Live Stickman Paparazzi / Dressing-Room Leak / Crossbar Stunt / Drone-Prank Comedy Stage (`2.0x–2.18x`) acting out the viral chaos!
 *  3. `HEAT_TALK`: Intense Split-Screen Weigh-In / Face-Off Press Desk! Home Coach & Captain (`homeClub` kit + flag) nose-to-nose across a crackling rivalry lightning bolt against Rival Coach & Captain (`awayClub` kit + flag) with microphones, flashing cameras & rising flame meters!
 */
export function SocialMediaStageCanvas({
  club,
  rivalClub,
  clubFollowers,
  deckMode = 'FEED',
  studioPose = 'DANCE_CLIP',
  headlineTag,
  starPlayerName = 'Star #9',
  legendFullName = 'G. Playground',
  heatMeterPct = 94,
  activeHeatBadge = '',
}: {
  club: ClubData;
  rivalClub: ClubData;
  clubFollowers: number;
  deckMode?: 'FEED' | 'SCENARIOS' | 'HEAT_TALK';
  studioPose?: SocialStudioPose;
  headlineTag: string;
  starPlayerName?: string;
  legendFullName?: string;
  heatMeterPct?: number;
  activeHeatBadge?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 360);

  useEffect(() => {
    let rafId = 0;
    const renderStudio = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const { w, h } = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            368,
            1020,
          );
          const t = nowMs * 0.001;

          // Solid Deep Slate Studio Backdrop
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          const floorY = h - 74;
          const labelTopY = floorY + 36;

          if (deckMode === 'HEAT_TALK') {
            // ================================================================
            // SUB-DECK 3: INTENSE SPLIT-SCREEN WEIGH-IN / FACE-OFF PRESS DESK!
            // Zero-collision 4-column character layout + 2-line wrapped labels!
            // ================================================================
            // Left Home Territory vs Right Rival Territory Solid Split Panels
            ctx.fillStyle = '#091526';
            ctx.fillRect(0, 0, w / 2, floorY);
            ctx.fillStyle = '#190d1a';
            ctx.fillRect(w / 2, 0, w / 2, floorY);

            // Club Color Diagonal Spotlight Cones
            const homeBeam = ctx.createLinearGradient(160, 0, 360, floorY);
            homeBeam.addColorStop(0, `${club.primaryColor}48`);
            homeBeam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = homeBeam;
            ctx.fillRect(0, 0, w / 2, floorY);

            const awayBeam = ctx.createLinearGradient(w - 160, 0, w - 360, floorY);
            awayBeam.addColorStop(0, `${rivalClub.primaryColor}48`);
            awayBeam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = awayBeam;
            ctx.fillRect(w / 2, 0, w / 2, floorY);

            // Studio Stage Floor (54px height for crisp 2-line character labels!)
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, floorY);
            ctx.lineTo(w, floorY);
            ctx.stroke();

            // Left & Right Rising Rivalry Flame Meters!
            const drawFlameMeter = (
              mx: number,
              pct: number,
              accentHex: string,
              sideTag: string,
            ) => {
              const mw = 42;
              const mh = 164;
              const my = 56;
              ctx.fillStyle = '#090d16';
              ctx.strokeStyle = accentHex;
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.roundRect(mx, my, mw, mh, 10);
              ctx.fill();
              ctx.stroke();

              const dynamicPct = Math.min(
                100,
                Math.max(45, pct + Math.sin(t * 6) * 4),
              );
              const fillH = Math.round(((mh - 10) * dynamicPct) / 100);
              const fGrad = ctx.createLinearGradient(
                mx,
                my + mh - 5,
                mx,
                my + mh - 5 - fillH,
              );
              fGrad.addColorStop(0, '#dc2626');
              fGrad.addColorStop(0.55, '#f97316');
              fGrad.addColorStop(1, '#facc15');
              ctx.fillStyle = fGrad;
              ctx.beginPath();
              ctx.roundRect(mx + 5, my + mh - 5 - fillH, mw - 10, fillH, 6);
              ctx.fill();

              ctx.font = '18px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText('🔥', mx + mw / 2, my - 10);
              drawWrappedOutlinedLabel(
                ctx,
                `${Math.round(dynamicPct)}% • ${sideTag}`,
                mx + mw / 2,
                my + mh + 20,
                64,
                10,
                '#FFFFFF',
                2,
              );
            };

            drawFlameMeter(20, heatMeterPct, '#10b981', club.code);
            drawFlameMeter(w - 62, heatMeterPct, '#f59e0b', rivalClub.code);

            // Large National Flags & Club Headers on Rear Face-Off Wall (Multi-line wrapped!)
            drawCountryFlagOnCanvas(ctx, club.countryCode, 84, 18, 58, 38, {
              borderRadius: 5,
              borderColor: '#10b981',
              borderWidth: 2,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `${club.name.toUpperCase()} (${club.baseOvr} OVR)`,
              w * 0.285,
              18,
              w * 0.26,
              13,
              '#FFFFFF',
              2,
            );

            drawCountryFlagOnCanvas(
              ctx,
              rivalClub.countryCode,
              w - 142,
              18,
              58,
              38,
              {
                borderRadius: 5,
                borderColor: '#f59e0b',
                borderWidth: 2,
              },
            );
            drawWrappedOutlinedLabel(
              ctx,
              `${rivalClub.name.toUpperCase()} (${rivalClub.baseOvr} OVR)`,
              w * 0.715,
              18,
              w * 0.26,
              13,
              '#FFFFFF',
              2,
            );

            // 4 Strictly Separated Face-Off Character Columns (`0.16w`, `0.32w`, `0.68w`, `0.84w`)
            // Each column has its own `maxWidth` budget and wraps onto 2 lines if needed!
            const homeCapX = w * 0.16;
            const homeCoachX = w * 0.32;
            const rivalCoachX = w * 0.68;
            const rivalCapX = w * 0.84;
            const colBudgetW = Math.max(116, w * 0.145);
            const leanOffset = Math.sin(t * 4.5) * 4;
            const homeCapLast =
              (legendFullName.split(' ').pop() || 'Captain')
                .replace(/^★\s*/, '')
                .trim();

            // Column 1: Home Captain
            drawMatchStickmanPlayer(ctx, {
              x: homeCapX,
              y: floorY - 15,
              vx: 16,
              animTime: t * 0.9,
              countryCode: club.countryCode,
              kitVariant: 'HOME',
              shirtNumber: 10,
              displayName: homeCapLast,
              positionLabel: 'CAPTAIN',
              isCustomLegend: true,
              poseOverride: Math.sin(t * 3.8) > 0 ? 'CELEBRATE' : 'CHEST_TRAP',
              scale: 2.0,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#10 ${homeCapLast} • CAPTAIN`,
              homeCapX,
              labelTopY,
              colBudgetW,
              11,
              '#FFFFFF',
              2,
            );

            // Column 2: Home Head Coach
            ctx.save();
            ctx.translate(homeCoachX + leanOffset, floorY - 57);
            ctx.scale(2.14, 2.14);
            drawStickmanCoachCanvas(
              ctx,
              0,
              0,
              club,
              'SHOUTING',
              t,
              1,
              '',
              { hideNameplate: true, hideSpeechBubble: true },
            );
            ctx.restore();
            drawWrappedOutlinedLabel(
              ctx,
              `COACH • ${club.coach.name.toUpperCase()}`,
              homeCoachX,
              labelTopY,
              colBudgetW,
              11,
              '#FFFFFF',
              2,
            );

            // Column 3: Rival Head Coach
            const awayKitVar =
              rivalClub.primaryColor === club.primaryColor ? 'AWAY' : 'HOME';
            ctx.save();
            ctx.translate(rivalCoachX - leanOffset, floorY - 57);
            ctx.scale(2.14, 2.14);
            drawStickmanCoachCanvas(
              ctx,
              0,
              0,
              rivalClub,
              'POINTING',
              t + 0.6,
              -1,
              '',
              { hideNameplate: true, hideSpeechBubble: true },
            );
            ctx.restore();
            drawWrappedOutlinedLabel(
              ctx,
              `COACH • ${rivalClub.coach.name.toUpperCase()}`,
              rivalCoachX,
              labelTopY,
              colBudgetW,
              11,
              '#FFFFFF',
              2,
            );

            // Column 4: Rival Captain
            drawMatchStickmanPlayer(ctx, {
              x: rivalCapX,
              y: floorY - 15,
              vx: -16,
              animTime: t * 0.9 + 0.7,
              countryCode: rivalClub.countryCode,
              kitVariant: awayKitVar,
              shirtNumber: 4,
              displayName: `${rivalClub.code} Capt.`,
              positionLabel: 'RIVAL',
              poseOverride: Math.cos(t * 3.8) > 0 ? 'HEADER' : 'CELEBRATE',
              scale: 2.0,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#4 ${rivalClub.code} Capt. • RIVAL`,
              rivalCapX,
              labelTopY,
              colBudgetW,
              11,
              '#FFFFFF',
              2,
            );

            // Crackling Center Rivalry Lightning Bolt Divider!
            ctx.save();
            ctx.strokeStyle = '#facc15';
            ctx.shadowColor = '#f59e0b';
            ctx.shadowBlur = 18;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(w / 2 + 8, 12);
            ctx.lineTo(w / 2 - 18 + Math.sin(t * 22) * 3, 98);
            ctx.lineTo(w / 2 + 16, 148);
            ctx.lineTo(w / 2 - 14 + Math.cos(t * 22) * 3, 228);
            ctx.lineTo(w / 2 + 6, floorY - 38);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();

            // Center Weigh-In Press Desk & 6 Broadcast Microphones
            const deskW = Math.min(228, w * 0.22);
            const deskH = 40;
            const deskX = w / 2 - deskW / 2;
            const deskY = floorY - deskH + 2;
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.roundRect(deskX, deskY, deskW, deskH, 8);
            ctx.fill();
            ctx.stroke();

            for (let m = 0; m < 6; m++) {
              const mx = deskX + 22 + m * ((deskW - 44) / 5);
              ctx.strokeStyle = '#e2e8f0';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.moveTo(mx, deskY);
              ctx.lineTo(mx + (m < 3 ? -4 : 4), deskY - 20);
              ctx.stroke();
              ctx.fillStyle = m % 2 === 0 ? '#ef4444' : '#10b981';
              ctx.beginPath();
              ctx.arc(mx + (m < 3 ? -4 : 4), deskY - 23, 4.5, 0, Math.PI * 2);
              ctx.fill();
            }

            drawWrappedOutlinedLabel(
              ctx,
              activeHeatBadge
                ? `🎙️ LOCKED • ${activeHeatBadge.toUpperCase()}`
                : '⚡ WEIGH-IN • PRESS FACE-OFF ⚡',
              w / 2,
              deskY + 5,
              deskW - 14,
              9.8,
              '#FEF08A',
              2,
            );

            // Popping Press Camera Flashbulbs (above floor so they never touch labels!)
            for (let fl = 0; fl < 4; fl++) {
              if (Math.sin(t * 14 + fl * 1.9) > 0.72) {
                const fx = w * (0.22 + fl * 0.18);
                const fy = floorY - 12;
                ctx.fillStyle = 'rgba(255,255,255,0.8)';
                ctx.beginPath();
                ctx.arc(fx, fy, 7, 0, Math.PI * 2);
                ctx.fill();
              }
            }
          } else if (deckMode === 'SCENARIOS') {
            // ================================================================
            // SUB-DECK 2: FULL-STAGE VIRAL DRAMA, PAPARAZZI, CROSSBAR & DRONE COMEDY STAGE!
            // ================================================================
            // Turf / Studio Hybrid Stage Floor
            for (let i = 0; i < 16; i++) {
              ctx.fillStyle = i % 2 === 0 ? '#0f172a' : '#132038';
              ctx.fillRect((w / 16) * i, floorY, w / 16 + 1, h - floorY);
            }
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(0, floorY);
            ctx.lineTo(w, floorY);
            ctx.stroke();

            // Overhead Studio Spotlights
            [200, w / 2, w - 220].forEach((lx, idx) => {
              const sway = Math.sin(t * 2.2 + idx) * 34;
              const beam = ctx.createLinearGradient(lx, 0, lx + sway, floorY);
              beam.addColorStop(
                0,
                idx === 1
                  ? 'rgba(251, 191, 36, 0.28)'
                  : 'rgba(16, 185, 129, 0.24)',
              );
              beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(lx - 18, 0);
              ctx.lineTo(lx + 18, 0);
              ctx.lineTo(lx + sway + 95, floorY);
              ctx.lineTo(lx + sway - 95, floorY);
              ctx.closePath();
              ctx.fill();
            });

            // Top Scenario Stage Banner (Positioned cleanly left of the top-right Followers Box!)
            const scenHdrW = Math.min(580, w - 256);
            const scenHdrX = Math.max(20, (w - 224 - scenHdrW) / 2);
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(scenHdrX, 12, scenHdrW, 42, 8);
            ctx.fill();
            ctx.stroke();
            drawWrappedOutlinedLabel(
              ctx,
              headlineTag.toUpperCase(),
              scenHdrX + scenHdrW / 2,
              18,
              scenHdrW - 24,
              11,
              '#FFFFFF',
              2,
            );

            // Compact Viral Counter Badge in Top-Right
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(w - 208, 12, 192, 54, 10);
            ctx.fill();
            ctx.stroke();
            drawWrappedOutlinedLabel(
              ctx,
              `📱 ${formatCompactFollowers(clubFollowers)} FANS`,
              w - 112,
              20,
              176,
              12,
              '#FFFFFF',
              1,
            );
            drawWrappedOutlinedLabel(
              ctx,
              '⚡ 50 VIRAL SCENARIOS',
              w - 112,
              42,
              176,
              9.8,
              '#A7F3D0',
              1,
            );

            // Left-Side Paparazzi Cameraman Rig
            ctx.fillStyle = '#1e293b';
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(48, floorY - 92, 46, 28, 5);
            ctx.fill();
            ctx.stroke();
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(71, floorY - 64);
            ctx.lineTo(54, floorY + 2);
            ctx.moveTo(71, floorY - 64);
            ctx.lineTo(88, floorY + 2);
            ctx.stroke();
            if (Math.sin(t * 8) > 0) {
              ctx.fillStyle = '#ef4444';
              ctx.beginPath();
              ctx.arc(60, floorY - 78, 4, 0, Math.PI * 2);
              ctx.fill();
            }

            const stageCx = w * 0.48;
            const cleanLegendLast =
              (legendFullName.split(' ').pop() || 'Playground')
                .replace(/^★\s*/, '')
                .trim();
            const cleanStarLast =
              (starPlayerName.split(' ').pop() || 'Striker')
                .replace(/^★\s*/, '')
                .trim();

            if (studioPose === 'DRONE_STUNT') {
              // Hovering Spy Quadcopter Drone / Seagull Target + 2.15x Volley Snipe!
              const droneX = stageCx - 95 + Math.sin(t * 3.4) * 55;
              const droneY = 98 + Math.cos(t * 5.2) * 16;
              ctx.strokeStyle = '#22d3ee';
              ctx.fillStyle = '#0f172a';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.roundRect(droneX - 24, droneY - 8, 48, 16, 6);
              ctx.fill();
              ctx.stroke();
              [-28, 28].forEach((rx) => {
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(droneX + rx - 14, droneY - 12);
                ctx.lineTo(droneX + rx + 14, droneY - 12);
                ctx.stroke();
              });
              // Scanning spotlight cone under drone
              ctx.fillStyle = 'rgba(239, 68, 68, 0.18)';
              ctx.beginPath();
              ctx.moveTo(droneX - 8, droneY + 8);
              ctx.lineTo(droneX + 8, droneY + 8);
              ctx.lineTo(droneX + 48, floorY);
              ctx.lineTo(droneX - 48, floorY);
              ctx.closePath();
              ctx.fill();

              drawMatchStickmanPlayer(ctx, {
                x: stageCx + 75,
                y: floorY - 15,
                vx: -18,
                animTime: t,
                countryCode: club.countryCode,
                kitVariant: 'HOME',
                shirtNumber: 10,
                displayName: cleanLegendLast,
                positionLabel: 'VOLLEY SNIPE',
                isCustomLegend: true,
                poseOverride: 'KICK',
                scale: 2.1,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#10 ${cleanLegendLast} • VOLLEY SNIPE`,
                stageCx + 75,
                labelTopY,
                160,
                10.5,
                '#FFFFFF',
                2,
              );

              ctx.save();
              ctx.translate(stageCx + 235, floorY - 54);
              ctx.scale(2.05, 2.05);
              drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, -1, '', {
                hideNameplate: true,
                hideSpeechBubble: true,
              });
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `COACH • ${club.coach.name.toUpperCase()}`,
                stageCx + 235,
                labelTopY,
                155,
                10.5,
                '#FFFFFF',
                2,
              );

              const shotP = (t * 1.45) % 1;
              const bx = stageCx + 60 + (droneX - (stageCx + 60)) * shotP;
              const by =
                floorY -
                44 +
                (droneY - (floorY - 44)) * shotP -
                Math.sin(shotP * Math.PI) * 34;
              drawMatchBallCanvas(
                ctx,
                bx,
                by,
                10,
                t * 14,
                MATCH_BALL_CATALOG[0],
                -260,
                -140,
              );
            } else if (studioPose === 'CROSSBAR_CHALLENGE') {
              // Full Goalpost Crossbar Target + 2.18x Non-Humanoid Mascot + 2.12x Star Trick-Shot!
              const gx = stageCx - 185;
              const gy = 86;
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 5;
              ctx.beginPath();
              ctx.moveTo(gx, floorY);
              ctx.lineTo(gx, gy);
              ctx.lineTo(gx + 150, gy);
              ctx.lineTo(gx + 150, floorY);
              ctx.stroke();

              const mSpec = getClubMascotSpec(
                getDefaultMascotForCountry(club.countryCode),
              );
              ctx.save();
              ctx.translate(gx + 75, floorY - 66);
              ctx.scale(2.05, 2.05);
              drawClubMascotCanvas(ctx, 0, 0, mSpec, 9, t, true);
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `${mSpec.icon} ${mSpec.shortName}`,
                gx + 75,
                labelTopY,
                160,
                10.5,
                '#FFFFFF',
                2,
              );

              drawMatchStickmanPlayer(ctx, {
                x: stageCx + 145,
                y: floorY - 15,
                vx: -18,
                animTime: t,
                countryCode: club.countryCode,
                kitVariant: 'HOME',
                shirtNumber: 10,
                displayName: cleanLegendLast,
                positionLabel: 'TRICK SHOT',
                isCustomLegend: true,
                poseOverride: Math.sin(t * 5) > 0 ? 'KICK' : 'CELEBRATE',
                scale: 2.1,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#10 ${cleanLegendLast} • TRICK SHOT`,
                stageCx + 145,
                labelTopY,
                175,
                10.5,
                '#FFFFFF',
                2,
              );

              const arcP = (t * 1.25) % 1;
              const bx = stageCx + 125 - arcP * 235;
              const by =
                floorY -
                44 -
                arcP * (floorY - 44 - gy) -
                Math.sin(arcP * Math.PI) * 52;
              drawMatchBallCanvas(
                ctx,
                bx,
                by,
                10,
                t * 14,
                MATCH_BALL_CATALOG[2] || MATCH_BALL_CATALOG[0],
                -240,
                -90,
              );
            } else if (
              studioPose === 'PODCAST_DEBATE' ||
              studioPose === 'RUMOR_DESK' ||
              studioPose === 'CAPTAIN_MIC'
            ) {
              // Giant Studio Press/Podcast Desk + 2.18x Coach & Captain / Pundit!
              ctx.fillStyle = '#1e293b';
              ctx.strokeStyle = '#10b981';
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              ctx.roundRect(stageCx - 185, floorY - 42, 370, 42, 8);
              ctx.fill();
              ctx.stroke();

              ctx.save();
              ctx.translate(stageCx - 105, floorY - 55);
              ctx.scale(2.08, 2.08);
              drawStickmanCoachCanvas(ctx, 0, 0, club, 'SHOUTING', t, 1, '', {
                hideNameplate: true,
                hideSpeechBubble: true,
              });
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `COACH • ${club.coach.name.toUpperCase()}`,
                stageCx - 105,
                labelTopY,
                175,
                10.5,
                '#FFFFFF',
                2,
              );

              drawMatchStickmanPlayer(ctx, {
                x: stageCx + 105,
                y: floorY - 15,
                vx: -12,
                animTime: t + 0.6,
                countryCode: club.countryCode,
                kitVariant: 'HOME',
                shirtNumber: 9,
                displayName: cleanStarLast,
                positionLabel: 'MIC LIVE',
                poseOverride: 'CELEBRATE',
                scale: 2.04,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#9 ${cleanStarLast} • MIC LIVE`,
                stageCx + 105,
                labelTopY,
                175,
                10.5,
                '#FFFFFF',
                2,
              );

              [stageCx - 35, stageCx + 35].forEach((mx) => {
                ctx.strokeStyle = '#e2e8f0';
                ctx.lineWidth = 2.4;
                ctx.beginPath();
                ctx.moveTo(mx, floorY - 42);
                ctx.lineTo(mx, floorY - 64);
                ctx.stroke();
                ctx.fillStyle = '#ef4444';
                ctx.beginPath();
                ctx.arc(mx, floorY - 67, 4.5, 0, Math.PI * 2);
                ctx.fill();
              });
            } else {
              // Big Bold Locker-Room Dance / Paparazzi / Kit Runway / Tifo Trio in 3 Separated Columns!
              drawMatchStickmanPlayer(ctx, {
                x: stageCx - 155,
                y: floorY - 15,
                vx: 16,
                animTime: t * 0.95,
                countryCode: club.countryCode,
                kitVariant: 'HOME',
                shirtNumber: 10,
                displayName: cleanLegendLast,
                positionLabel: 'VIRAL STAR',
                isCustomLegend: true,
                poseOverride:
                  studioPose === 'KIT_RUNWAY'
                    ? 'CHEST_TRAP'
                    : Math.sin(t * 4.8) > 0
                      ? 'CELEBRATE'
                      : 'KICK',
                scale: 2.08,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#10 ${cleanLegendLast} • VIRAL STAR`,
                stageCx - 155,
                labelTopY,
                158,
                10.5,
                '#FFFFFF',
                2,
              );

              drawMatchStickmanPlayer(ctx, {
                x: stageCx + 15,
                y: floorY - 15,
                vx: -14,
                animTime: t * 0.95 + 0.9,
                countryCode: club.countryCode,
                kitVariant: 'AWAY',
                shirtNumber: 9,
                displayName: cleanStarLast,
                positionLabel: 'HEADLINER',
                poseOverride: Math.cos(t * 4.8) > 0 ? 'HEADER' : 'CELEBRATE',
                scale: 2.04,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#9 ${cleanStarLast} • HEADLINER`,
                stageCx + 15,
                labelTopY,
                158,
                10.5,
                '#FFFFFF',
                2,
              );

              const mSpec = getClubMascotSpec(
                getDefaultMascotForCountry(club.countryCode),
              );
              ctx.save();
              ctx.translate(stageCx + 195, floorY - 62);
              ctx.scale(1.95, 1.95);
              drawClubMascotCanvas(ctx, 0, 0, mSpec, 8, t, true);
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `${mSpec.icon} ${mSpec.shortName}`,
                stageCx + 195,
                labelTopY,
                155,
                10.5,
                '#FFFFFF',
                2,
              );

              const jugY = floorY - 78 - Math.abs(Math.sin(t * 7.2)) * 48;
              drawMatchBallCanvas(
                ctx,
                stageCx - 68,
                jugY,
                10,
                t * 12,
                MATCH_BALL_CATALOG[1] || MATCH_BALL_CATALOG[0],
                0,
                0,
              );
            }

            // Floating Viral Emotes & Paparazzi Flashes
            const viralIcons = ['📸', '🔥', '😂', '⚽', '👑'];
            for (let vi = 0; vi < viralIcons.length; vi++) {
              const vx = 140 + vi * 155 + Math.sin(t * 4 + vi) * 10;
              const vy = floorY - 120 - (((t * 38 + vi * 24) % 95));
              ctx.font = '18px sans-serif';
              ctx.fillText(viralIcons[vi], vx, vy);
            }
          } else {
            // ================================================================
            // SUB-DECK 1: LARGE PODCAST RING-LIGHT STUDIO + GIANT SMARTPHONE HOLOSCREEN
            // + EXPRESSIVE 2.15x STICKMAN STREAMERS & FLYING EMOTES!
            // ================================================================
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, floorY, w, h - floorY);
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(0, floorY);
            ctx.lineTo(w, floorY);
            ctx.stroke();

            // Studio Cyan & Emerald Softbox Beams
            [185, 455].forEach((lx, idx) => {
              const sway = Math.sin(t * 2.1 + idx) * 32;
              const beam = ctx.createLinearGradient(lx, 0, lx + sway, floorY);
              beam.addColorStop(
                0,
                idx === 0
                  ? 'rgba(34, 211, 238, 0.28)'
                  : 'rgba(16, 185, 129, 0.28)',
              );
              beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(lx - 18, 0);
              ctx.lineTo(lx + 18, 0);
              ctx.lineTo(lx + sway + 92, floorY);
              ctx.lineTo(lx + sway - 92, floorY);
              ctx.closePath();
              ctx.fill();
            });

            // Giant Glowing Podcast Ring-Light on Tall Studio Tripod (Left)
            const ringX = 104;
            const ringY = 132;
            ctx.strokeStyle = '#94a3b8';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(ringX, ringY + 42);
            ctx.lineTo(ringX, floorY + 2);
            ctx.moveTo(ringX, floorY - 26);
            ctx.lineTo(ringX - 34, floorY + 4);
            ctx.moveTo(ringX, floorY - 26);
            ctx.lineTo(ringX + 34, floorY + 4);
            ctx.stroke();

            const ringRad = Math.max(20, 40 + Math.sin(t * 6.5) * 3);
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.arc(ringX, ringY, ringRad, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.6;
            ctx.stroke();

            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(ringX - 11, ringY - 21, 22, 42, 4);
            ctx.fill();
            ctx.stroke();

            // Articulated Overhead Podcast Boom Microphone Arm
            ctx.strokeStyle = '#cbd5e1';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(32, 44);
            ctx.lineTo(185, 64);
            ctx.lineTo(248, 108);
            ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.roundRect(241, 106, 14, 22, 5);
            ctx.fill();

            // Center Stage: Enlarged 2.12x Stickman Streamer + 2.0x Co-Host in Separated Columns!
            const streamerX = 285;
            const coHostX = 468;
            const cleanStreamer =
              (legendFullName.split(' ').pop() || 'Playground')
                .replace(/^★\s*/, '')
                .trim();
            const cleanCoHost =
              (starPlayerName.split(' ').pop() || 'Co-Host')
                .replace(/^★\s*/, '')
                .trim();

            drawMatchStickmanPlayer(ctx, {
              x: streamerX,
              y: floorY - 15,
              vx: 16,
              animTime: t * 0.95,
              countryCode: club.countryCode,
              kitVariant: 'HOME',
              shirtNumber: 10,
              displayName: cleanStreamer,
              positionLabel: 'STREAMER',
              isCustomLegend: true,
              poseOverride: Math.sin(t * 4.4) > 0 ? 'CELEBRATE' : 'KICK',
              scale: 2.08,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#10 ${cleanStreamer} • STREAMER`,
              streamerX,
              labelTopY,
              158,
              10.5,
              '#FFFFFF',
              2,
            );

            drawMatchStickmanPlayer(ctx, {
              x: coHostX,
              y: floorY - 15,
              vx: -14,
              animTime: t * 0.95 + 1.1,
              countryCode: club.countryCode,
              kitVariant: 'AWAY',
              shirtNumber: 9,
              displayName: cleanCoHost,
              positionLabel: 'FOOTYLIVE',
              poseOverride: Math.cos(t * 4.4) > 0 ? 'HEADER' : 'CHEST_TRAP',
              scale: 1.98,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `#9 ${cleanCoHost} • FOOTYLIVE`,
              coHostX,
              labelTopY,
              158,
              10.5,
              '#FFFFFF',
              2,
            );

            const jugBallY = floorY - 82 - Math.abs(Math.sin(t * 7.2)) * 48;
            drawMatchBallCanvas(
              ctx,
              (streamerX + coHostX) / 2,
              jugBallY,
              10.5,
              t * 12,
              MATCH_BALL_CATALOG[2] || MATCH_BALL_CATALOG[0],
              0,
              0,
            );

            drawWrappedOutlinedLabel(
              ctx,
              headlineTag.toUpperCase(),
              310,
              14,
              520,
              12,
              '#FFFFFF',
              2,
            );

            // Right Zone: Giant Viral Smartphone Holoscreen + Live Follower Counter + Flying Emotes!
            const phoneX = 612;
            const phoneY = 14;
            const phoneW = w - phoneX - 22;
            const phoneH = h - 28;

            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.roundRect(phoneX, phoneY, phoneW, phoneH, 18);
            ctx.fill();
            ctx.stroke();

            // Inner Holoscreen Glow Frame
            ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(phoneX + 8, phoneY + 8, phoneW - 16, phoneH - 16, 13);
            ctx.stroke();

            // Top Bar: 🔴 FOOTYLIVE Badge + Viewers Pill + Flag
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.roundRect(phoneX + 18, phoneY + 16, 104, 26, 7);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 11.5px "Chakra Petch", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('🔴 FOOTYLIVE', phoneX + 70, phoneY + 29);

            ctx.fillStyle = '#0f172a';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(phoneX + 130, phoneY + 16, 128, 26, 7);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#fef08a';
            ctx.font = '900 10.5px "Chakra Petch", sans-serif';
            ctx.fillText('👁️ TRENDING #1', phoneX + 194, phoneY + 29);

            drawCountryFlagOnCanvas(
              ctx,
              club.countryCode,
              phoneX + phoneW - 56,
              phoneY + 17,
              36,
              24,
              { borderRadius: 4, borderColor: '#ffffff', borderWidth: 1.2 },
            );

            // Giant Follower Counter Readout (Auto-fitted inside smartphone width!)
            const formattedFollowers = formatCompactFollowers(clubFollowers);
            drawWrappedOutlinedLabel(
              ctx,
              `📱 ${formattedFollowers} FOLLOWERS`,
              phoneX + phoneW / 2,
              phoneY + 68,
              phoneW - 28,
              20,
              '#FFFFFF',
              1,
            );

            const creatorRev = computeCreatorMonetizePayout(clubFollowers);
            drawWrappedOutlinedLabel(
              ctx,
              `🎬 CREATOR AD PAYOUT: +${creatorRev} CR / CLIP`,
              phoneX + phoneW / 2,
              phoneY + 106,
              phoneW - 28,
              12,
              '#A7F3D0',
              2,
            );

            // Simulated Live Chat Stream Bars inside Holoscreen
            const chatRows = [
              `@${club.code}_Ultras: LET COACH ${club.coach.name.split(' ').pop()?.toUpperCase()} COOK!! 🔥🔥`,
              `@FootyFeed_Bot: +${(12 + Math.floor(t * 3) % 29)}K new engagements/min 📈`,
              `@${rivalClub.code}_Watch: Wait till kickoff at ${club.code}! 👀⚽`,
            ];
            chatRows.forEach((line, ci) => {
              const cy = phoneY + 156 + ci * 28;
              ctx.fillStyle = '#0f172a';
              ctx.strokeStyle = ci === 0 ? '#10b981' : '#1e293b';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.roundRect(phoneX + 20, cy, phoneW - 40, 22, 6);
              ctx.fill();
              ctx.stroke();
              fitCanvasText(ctx, line, phoneW - 56, 10.5, 8.5, '800');
              ctx.fillStyle = ci === 0 ? '#a7f3d0' : '#e2e8f0';
              ctx.textAlign = 'left';
              ctx.textBaseline = 'middle';
              ctx.fillText(line, phoneX + 28, cy + 11.5);
            });

            // Flying Reaction Emotes (`🔥`, `😂`, `⚽`, `👑`)
            const emotes = ['🔥', '😂', '⚽', '👑', '🔥', '😂', '⚽', '👑'];
            for (let r = 0; r < emotes.length; r++) {
              const rx =
                phoneX +
                28 +
                r * 46 +
                Math.sin(t * 4.8 + r * 1.2) * 8;
              const ry =
                phoneY +
                phoneH -
                18 -
                (((t * 48 + r * 23) % 72));
              ctx.font = '20px sans-serif';
              ctx.textAlign = 'center';
              ctx.fillText(emotes[r], rx, ry);
            }
          }
        }
      }
      rafId = requestAnimationFrame(renderStudio);
    };
    rafId = requestAnimationFrame(renderStudio);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeHeatBadge,
    club,
    clubFollowers,
    deckMode,
    headlineTag,
    heatMeterPct,
    legendFullName,
    rivalClub,
    sizeRef,
    starPlayerName,
    studioPose,
  ]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

/**
 * 26B. MODE 10: SOCIAL & VIRAL STUDIO (`SocialMediaModePanel`)
 * Zero-Scroll 16:9 Widescreen Layout pairing the Enlarged Hero `SocialMediaStageCanvas`
 * (`min-h-[240px] sm:min-h-[300px] lg:min-h-[340px]`, `1.95x–2.2x` stickman scale) with 3 Interactive Sub-Decks:
 *  1. 📱 Live FootyFeed & Fan Banter (55 Unexpected Viral Posts + 🔄 Refresh Trending Feed + 3 Replies)
 *  2. ⚡ Viral Drama Scenarios (50 Wild & Hilarious Football Stories + 3 Strategic Choices)
 *  3. 🎙️ Pre-Match Heat Talk & Rival Mind Games (32 Rival Press Face-Offs + 4 Real Match Buff Responses)
 */
export function SocialMediaModePanel({
  userClub,
  opponentClub,
  starPlayerName,
  legendFullName,
  mascotName,
  homeScore,
  awayScore,
  currentMatchday,
  clubFollowers,
  clubCredits,
  userStandingPos = 1,
  opponentStandingPos = 4,
  tournamentName = 'World Cup',
  repliedFeedPostIds,
  resolvedSocialScenarioIds,
  activeHeatTalkBuff,
  lastSocialBannerMsg,
  onReplyToFeedPost,
  onResolveSocialScenario,
  onSelectHeatTalkResponse,
  onKickOffMatch,
}: {
  userClub: ClubData;
  opponentClub: ClubData;
  starPlayerName: string;
  legendFullName: string;
  mascotName?: string;
  homeScore: number;
  awayScore: number;
  currentMatchday: number;
  clubFollowers: number;
  clubCredits: number;
  userStandingPos?: number;
  opponentStandingPos?: number;
  tournamentName?: string;
  repliedFeedPostIds: Record<string, string>;
  resolvedSocialScenarioIds: Record<string, string>;
  activeHeatTalkBuff?: ActiveHeatTalkBuffState | null;
  lastSocialBannerMsg?: string;
  onReplyToFeedPost: (
    post: LiveFootyFeedPostSpec,
    replyType: 'SPICY' | 'CLASSY' | 'MONETIZE' | 'RATIO_FIGHT',
  ) => void;
  onResolveSocialScenario: (
    scenario: SocialDramaScenarioSpec,
    choice: SocialScenarioChoiceSpec,
  ) => void;
  onSelectHeatTalkResponse?: (
    scenario: PreMatchHeatScenarioSpec,
    option: HeatTalkResponseOptionSpec,
  ) => void;
  onKickOffMatch?: () => void;
}) {
  const [subDeck, setSubDeck] = useState<'FEED' | 'SCENARIOS' | 'HEAT_TALK'>(
    'FEED',
  );
  const [feedIdx, setFeedIdx] = useState<number>(0);
  const [feedRefreshSeed, setFeedRefreshSeed] = useState<number>(0);
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [heatIdx, setHeatIdx] = useState<number>(0);

  const resolvedMascotName =
    mascotName ||
    getClubMascotSpec(getDefaultMascotForCountry(userClub.countryCode))
      .shortName;

  const livePosts = React.useMemo(
    () =>
      buildLiveFootyFeedPosts({
        userClubName: userClub.name,
        userClubCode: userClub.code,
        opponentClubName: opponentClub.name,
        opponentClubCode: opponentClub.code,
        coachName: userClub.coach.name,
        rivalCoachName: opponentClub.coach.name,
        starPlayerName,
        legendFullName,
        mascotName: resolvedMascotName,
        stadiumName: userClub.stadiumName,
        homeScore,
        awayScore,
        matchday: currentMatchday,
        refreshSeed: feedRefreshSeed,
        homeStandingPos: userStandingPos,
        awayStandingPos: opponentStandingPos,
        tournamentName,
      }),
    [
      awayScore,
      currentMatchday,
      feedRefreshSeed,
      homeScore,
      legendFullName,
      opponentClub.coach.name,
      opponentClub.code,
      opponentClub.name,
      opponentStandingPos,
      resolvedMascotName,
      starPlayerName,
      tournamentName,
      userClub.coach.name,
      userClub.code,
      userClub.name,
      userClub.stadiumName,
      userStandingPos,
    ],
  );

  const heatScenarios = React.useMemo(
    () =>
      buildPreMatchHeatTalkScenarios({
        homeClubName: userClub.name,
        homeClubCode: userClub.code,
        homeBaseOvr: userClub.baseOvr,
        awayClubName: opponentClub.name,
        awayClubCode: opponentClub.code,
        awayBaseOvr: opponentClub.baseOvr,
        coachName: userClub.coach.name,
        rivalCoachName: opponentClub.coach.name,
        starPlayerName,
        legendFullName,
        mascotName: resolvedMascotName,
        stadiumName: userClub.stadiumName,
        matchday: currentMatchday,
      }),
    [
      currentMatchday,
      legendFullName,
      opponentClub.baseOvr,
      opponentClub.coach.name,
      opponentClub.code,
      opponentClub.name,
      resolvedMascotName,
      starPlayerName,
      userClub.baseOvr,
      userClub.coach.name,
      userClub.code,
      userClub.name,
      userClub.stadiumName,
    ],
  );

  const safePostIdx =
    ((feedIdx % livePosts.length) + livePosts.length) % livePosts.length;
  const activePost = livePosts[safePostIdx] || livePosts[0];
  const postReplyRecorded = repliedFeedPostIds[activePost.id];
  const grindCount = Object.keys(repliedFeedPostIds).length;
  const grindMult = 1 + Math.min(1.0, grindCount * 0.05);
  const monetizeCr = Math.round(computeCreatorMonetizePayout(clubFollowers) * grindMult);
  const ratioFansGain = Math.round(activePost.spicyFollowersGain * 1.75 * grindMult);
  const ratioCrGain = Math.round(300 * grindMult);

  const totalScenarios = SOCIAL_SCENARIOS.length;
  const safeScenIdx =
    ((scenarioIdx % totalScenarios) + totalScenarios) % totalScenarios;
  const activeScenario = SOCIAL_SCENARIOS[safeScenIdx] || SOCIAL_SCENARIOS[0];
  const scenarioDecisionRecorded = resolvedSocialScenarioIds[activeScenario.id];

  const totalHeat = heatScenarios.length;
  const safeHeatIdx = ((heatIdx % totalHeat) + totalHeat) % totalHeat;
  const activeHeat = heatScenarios[safeHeatIdx] || heatScenarios[0];
  const isHeatLockedThisMatchday =
    Boolean(activeHeatTalkBuff) &&
    activeHeatTalkBuff?.matchday === currentMatchday &&
    activeHeatTalkBuff?.opponentClubId === opponentClub.id;

  const activeStudioPose: SocialStudioPose =
    subDeck === 'SCENARIOS'
      ? activeScenario.studioPose
      : activePost.studioPose;

  const stageHeadline =
    subDeck === 'FEED'
      ? `${activePost.handle} • ${activePost.roleBadge}`
      : subDeck === 'SCENARIOS'
        ? `Scenario #${activeScenario.number}/${totalScenarios} • ${activeScenario.platformTag}`
        : `${activeHeat.speakerName} • ${activeHeat.contextTag}`;

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* ROW 1: Compact Single-Row Top Header + 3 Sub-Deck Switcher Pills + Refresh / Followers / CR */}
      <div className="bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-1.5 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <ClubLogo club={userClub} size={22} />
          <CountryFlag country={userClub.countryCode} size={15} />
          <button
            type="button"
            onClick={() => {
              setSubDeck('FEED');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[36px] px-2.5 py-1 rounded-xl font-black text-xs border transition-colors ${subDeck === 'FEED'
              ? 'bg-emerald-500 border-white text-slate-950 shadow'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            📱 1. Live FootyFeed ({safePostIdx + 1}/{livePosts.length})
          </button>

          <button
            type="button"
            onClick={() => {
              setSubDeck('SCENARIOS');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[36px] px-2.5 py-1 rounded-xl font-black text-xs border transition-colors ${subDeck === 'SCENARIOS'
              ? 'bg-amber-400 border-white text-slate-950 shadow'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            ⚡ 2. Viral Drama Scenarios (
            {Object.keys(resolvedSocialScenarioIds).length}/{totalScenarios})
          </button>

          <button
            type="button"
            onClick={() => {
              setSubDeck('HEAT_TALK');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[36px] px-2.5 py-1 rounded-xl font-black text-xs border transition-colors ${subDeck === 'HEAT_TALK'
              ? 'bg-rose-500 border-white text-white shadow'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            🎙️ 3. Pre-Match Heat Talk ({safeHeatIdx + 1}/{totalHeat})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {subDeck === 'FEED' && (
            <button
              type="button"
              onClick={() => {
                setFeedRefreshSeed((s) => s + 1);
                setFeedIdx(0);
                gameAudio.playConfirmSelect();
              }}
              className="min-h-[34px] px-2.5 py-1 bg-slate-900 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/45 rounded-lg font-black text-xs transition-colors whitespace-nowrap">
              🔄 Refresh Trending Feed
            </button>
          )}
          {isHeatLockedThisMatchday && activeHeatTalkBuff && (
            <span className="bg-amber-400 text-slate-950 font-black text-[11px] px-2.5 py-1 rounded-lg whitespace-nowrap">
              🎙️ Buff: {activeHeatTalkBuff.shortBadge}
            </span>
          )}
          <span className="bg-slate-900 border border-sky-500/45 text-sky-300 font-black text-xs px-2.5 py-1 rounded-lg whitespace-nowrap">
            📊 #{userStandingPos} vs #{opponentStandingPos}
          </span>
          <span className="bg-slate-900 border border-rose-500/45 text-rose-300 font-black text-xs px-2.5 py-1 rounded-lg whitespace-nowrap">
            🔥 Grind {grindMult.toFixed(2)}x ({grindCount})
          </span>
          <span className="bg-slate-900 border border-emerald-500/45 text-emerald-300 font-black text-xs px-2.5 py-1 rounded-lg whitespace-nowrap">
            📱 {formatCompactFollowers(clubFollowers)}
          </span>
          <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg whitespace-nowrap">
            💰 {clubCredits.toLocaleString()} CR
          </span>
        </div>
      </div>

      {/* ROW 2: COMMANDING WIDESCREEN HERO STAGE (`flex-1 min-h-[240px] sm:min-h-[300px] lg:min-h-[340px]`) */}
      <SocialMediaStageCanvas
        club={userClub}
        rivalClub={opponentClub}
        clubFollowers={clubFollowers}
        deckMode={subDeck}
        studioPose={activeStudioPose}
        headlineTag={stageHeadline}
        starPlayerName={starPlayerName}
        legendFullName={legendFullName}
        heatMeterPct={activeHeat.heatMeterPct}
        activeHeatBadge={
          isHeatLockedThisMatchday ? activeHeatTalkBuff?.shortBadge || '' : ''
        }
      />

      {/* ROW 3: SLEEK ZERO-SCROLL INTERACTIVE ACTION DECK */}
      {subDeck === 'FEED' && (
        <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col gap-1.5 shrink-0">
          {/* Opposite-Side Steppers: ◀ PREV POST #X/55 | <select> | NEXT POST ▶ */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setFeedIdx((i) => (i - 1 + livePosts.length) % livePosts.length);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV POST #{safePostIdx + 1}/{livePosts.length}
            </button>

            <div className="flex-1 min-w-0 flex flex-wrap items-center justify-center gap-2 px-1">
              <select
                aria-label={`Browse ${livePosts.length} Live & Trending FootyFeed Posts`}
                value={safePostIdx}
                onChange={(e) => {
                  setFeedIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] flex-1 w-full min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs font-black cursor-pointer shadow">
                {livePosts.map((p, idx) => {
                  const replied = Boolean(repliedFeedPostIds[p.id]);
                  return (
                    <option
                      key={p.id}
                      value={idx}
                      className="bg-slate-950 text-white">
                      Post #{idx + 1}/{livePosts.length} • {p.handle} •{' '}
                      {p.roleBadge} {replied ? '✓ Replied' : ''}
                    </option>
                  );
                })}
              </select>
              <span className="hidden xl:inline text-[11px] font-black text-rose-400 whitespace-nowrap shrink-0">
                ♥ {activePost.likesLabel} • ⇄ {activePost.repostsLabel} •{' '}
                <span className="text-emerald-400">{activePost.hashtag}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setFeedIdx((i) => (i + 1) % livePosts.length);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[36px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT POST ▶
            </button>
          </div>

          {/* Spotlight Viral Post + Top Supporter Comment */}
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-2 flex flex-col gap-1">
            <p className="text-xs sm:text-sm font-bold text-white whitespace-normal break-words leading-snug">
              <span className="text-amber-300 font-black mr-1.5">
                {activePost.handle}:
              </span>
              &ldquo;{activePost.text}&rdquo;
            </p>
            <div className="text-[11px] text-slate-300 whitespace-normal break-words leading-snug">
              <span className="font-black text-emerald-400 mr-1">
                ↳ {activePost.commentHandle}:
              </span>
              {activePost.commentText}
            </div>
          </div>

          {/* 3 Interactive Reply Buttons */}
          {postReplyRecorded ? (
            <div className="bg-emerald-950 border border-emerald-400 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-black text-emerald-200">
              <span className="whitespace-normal break-words leading-snug flex-1 min-w-0">
                ✓ Official Club Reply Sent: {postReplyRecorded}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFeedIdx((i) => (i + 1) % livePosts.length);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs shrink-0">
                Next Trending Post ▶
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => onReplyToFeedPost(activePost, 'SPICY')}
                className="min-h-[54px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border-2 border-emerald-500/45 hover:border-amber-400 text-left flex flex-col justify-center gap-0.5 transition-all">
                <span className="text-xs font-black text-amber-300 whitespace-normal break-words leading-snug">
                  🔥 Spicy Clap Back
                </span>
                <span className="text-[11px] font-bold text-slate-200 whitespace-normal break-words leading-snug">
                  +{formatCompactFollowers(Math.round(activePost.spicyFollowersGain * grindMult))}{' '}
                  Fans • +{Math.round(150 * grindMult)} CR
                </span>
              </button>

              <button
                type="button"
                onClick={() => onReplyToFeedPost(activePost, 'RATIO_FIGHT')}
                className="min-h-[54px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-rose-950/70 border-2 border-rose-500/55 hover:border-rose-400 text-left flex flex-col justify-center gap-0.5 transition-all">
                <span className="text-xs font-black text-rose-300 whitespace-normal break-words leading-snug">
                  ⚔️ Ratio &amp; Fight Back
                </span>
                <span className="text-[11px] font-bold text-slate-200 whitespace-normal break-words leading-snug">
                  +{formatCompactFollowers(ratioFansGain)} Fans • +{ratioCrGain} CR • -6% Press
                </span>
              </button>

              <button
                type="button"
                onClick={() => onReplyToFeedPost(activePost, 'CLASSY')}
                className="min-h-[54px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border-2 border-emerald-500/45 hover:border-emerald-400 text-left flex flex-col justify-center gap-0.5 transition-all">
                <span className="text-xs font-black text-emerald-300 whitespace-normal break-words leading-snug">
                  🤝 Classy PR Salute
                </span>
                <span className="text-[11px] font-bold text-slate-200 whitespace-normal break-words leading-snug">
                  +8% Press &amp; Sponsor Approval • +1 Morale
                </span>
              </button>

              <button
                type="button"
                onClick={() => onReplyToFeedPost(activePost, 'MONETIZE')}
                className="min-h-[54px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border-2 border-emerald-500/45 hover:border-sky-400 text-left flex flex-col justify-center gap-0.5 transition-all">
                <span className="text-xs font-black text-sky-300 whitespace-normal break-words leading-snug">
                  🎬 Monetize Viral Clip
                </span>
                <span className="text-[11px] font-bold text-slate-200 whitespace-normal break-words leading-snug">
                  +{monetizeCr} CR Revenue • +{formatCompactFollowers(Math.round(18000 * grindMult))} Fans
                </span>
              </button>
            </div>
          )}
        </div>
      )}

      {subDeck === 'SCENARIOS' && (
        <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col gap-1.5 shrink-0">
          {/* Opposite-Side Steppers: ◀ PREV #X/50 | <select> | NEXT ▶ */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setScenarioIdx(
                  (i) => (i - 1 + totalScenarios) % totalScenarios,
                );
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV #{activeScenario.number}/{totalScenarios}
            </button>

            <div className="flex-1 min-w-0 text-center flex items-center justify-center px-1">
              <select
                aria-label={`Select Viral Football Scenario 1 to ${totalScenarios}`}
                value={safeScenIdx}
                onChange={(e) => {
                  setScenarioIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] flex-1 w-full min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border-2 border-white rounded-xl text-xs font-black cursor-pointer shadow">
                {SOCIAL_SCENARIOS.map((sc, idx) => {
                  const done = Boolean(resolvedSocialScenarioIds[sc.id]);
                  return (
                    <option
                      key={sc.id}
                      value={idx}
                      className="bg-slate-950 text-white">
                      #{sc.number} / {totalScenarios} • {sc.icon} {sc.title}{' '}
                      {done ? '✓ Resolved' : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setScenarioIdx((i) => (i + 1) % totalScenarios);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[36px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT SCENARIO ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-2 flex flex-col gap-0.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs sm:text-sm font-black text-white whitespace-normal break-words leading-snug">
                {activeScenario.icon} Scenario #{activeScenario.number}/
                {totalScenarios}: {activeScenario.title}
              </span>
              <span className="text-[10px] font-black bg-slate-950 border border-emerald-500/45 text-amber-300 px-2 py-0.5 rounded shrink-0">
                {activeScenario.platformTag}
              </span>
            </div>
            <p className="text-xs text-slate-200 whitespace-normal break-words leading-snug">
              {activeScenario.description}
            </p>
          </div>

          {scenarioDecisionRecorded ? (
            <div className="bg-emerald-950 border border-emerald-400 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-black text-emerald-200">
              <span className="whitespace-normal break-words leading-snug flex-1 min-w-0">
                ✓ PR Strategy Executed: {scenarioDecisionRecorded}
              </span>
              <button
                type="button"
                onClick={() => {
                  setScenarioIdx((i) => (i + 1) % totalScenarios);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs shrink-0">
                Next Scenario ▶
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {activeScenario.choices.map((ch) => {
                const canAfford =
                  ch.creditsDelta >= 0 ||
                  clubCredits >= Math.abs(ch.creditsDelta);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={!canAfford}
                    onClick={() => onResolveSocialScenario(activeScenario, ch)}
                    className={`min-h-[56px] px-3 py-1.5 rounded-xl border-2 text-left flex flex-col justify-center gap-0.5 transition-all ${canAfford
                      ? 'bg-slate-900 hover:bg-slate-800 border-emerald-500/45 hover:border-amber-400'
                      : 'bg-slate-900 border-slate-800 opacity-50 cursor-not-allowed'
                      }`}>
                    <span className="text-xs font-black text-white whitespace-normal break-words leading-snug">
                      {ch.icon} {ch.label}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-300 whitespace-normal break-words leading-snug">
                      {ch.effectSummary}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {subDeck === 'HEAT_TALK' && (
        <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col gap-1.5 shrink-0">
          {/* Opposite-Side Steppers: ◀ PREV FACE-OFF | Full-Width Uncapped <select> | NEXT FACE-OFF ▶ */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setHeatIdx((i) => (i - 1 + totalHeat) % totalHeat);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV #{activeHeat.number}/{totalHeat}
            </button>

            <div className="flex-1 min-w-0 flex items-center justify-center px-1">
              <select
                aria-label="Select Pre-Match Heat Talk Scenario 1 to 32"
                value={safeHeatIdx}
                onChange={(e) => {
                  setHeatIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] flex-1 w-full min-w-[240px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-rose-600 text-white border-2 border-amber-300 rounded-xl text-xs font-black cursor-pointer shadow">
                {heatScenarios.map((hs, idx) => (
                  <option
                    key={hs.id}
                    value={idx}
                    className="bg-slate-950 text-white">
                    Face-Off #{hs.number}/{totalHeat} • 🔥 {hs.heatMeterPct}% —{' '}
                    {hs.speakerName} • {hs.contextTag}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setHeatIdx((i) => (i + 1) % totalHeat);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[36px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT ▶
            </button>
          </div>

          {/* Spicy Rival Trash-Talk Quote Bar */}
          <div className="bg-slate-900 border border-amber-500/50 rounded-xl px-3 py-1.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <ClubLogo club={opponentClub} size={24} />
              <CountryFlag country={opponentClub.countryCode} size={16} />
              <p className="text-xs sm:text-sm font-bold text-amber-100 whitespace-normal break-words leading-snug">
                <span className="font-black text-amber-400 mr-1.5">
                  🎙️ {activeHeat.speakerName}:
                </span>
                &ldquo;{activeHeat.rivalTrashTalk}&rdquo;
              </p>
            </div>
            <span className="shrink-0 text-[10px] font-black bg-rose-600 text-white px-2 py-0.5 rounded uppercase">
              🔥 {activeHeat.heatMeterPct}% Heat
            </span>
          </div>

          {/* 4 Strategic Heat-Talk Microphone Responses (Multi-line wrapped — zero cut-off text!) */}
          {isHeatLockedThisMatchday && activeHeatTalkBuff ? (
            <div className="bg-emerald-950 border border-emerald-400 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 text-xs font-black text-emerald-200">
              <span className="whitespace-normal break-words leading-snug flex-1 min-w-0">
                ✓ Next-Match Mic Response Locked vs {opponentClub.name}:{' '}
                <strong className="text-amber-300">
                  {activeHeatTalkBuff.label}
                </strong>
              </span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setHeatIdx((i) => (i + 1) % totalHeat);
                    gameAudio.playCrispClick();
                  }}
                  className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-slate-800 border border-emerald-400 text-emerald-300 rounded-lg font-black text-xs">
                  Browse More Quotes ▶
                </button>
                {onKickOffMatch && (
                  <button
                    type="button"
                    onClick={onKickOffMatch}
                    className="min-h-[34px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg font-black text-xs shadow">
                    ▶ Kick Off Match With Buff!
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1.5">
              {HEAT_TALK_MICROPHONE_RESPONSES.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectHeatTalkResponse?.(activeHeat, opt)}
                  className="min-h-[60px] px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border-2 border-emerald-500/45 hover:border-amber-400 text-left flex flex-col justify-start gap-0.5 transition-all">
                  <span className="text-[11px] font-black text-amber-300 whitespace-normal break-words leading-snug">
                    {opt.icon} {opt.shortTitle} ({opt.quoteLabel})
                  </span>
                  <span className="text-[10px] font-bold text-emerald-300 whitespace-normal break-words leading-snug">
                    {opt.effectSummary}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {lastSocialBannerMsg && !isHeatLockedThisMatchday && (
        <div className="bg-slate-950 border border-emerald-500/45 text-emerald-300 px-3 py-1 rounded-xl text-[11px] font-black whitespace-normal break-words leading-snug shrink-0">
          🚀 {lastSocialBannerMsg}
        </div>
      )}
    </div>
  );
}

export { TrophyVaultModePanel, TrophyVaultStageCanvas } from './UIWidgets';

export function LegacyUnusedTrophyVaultPlaceholder({
  club,
  distinctCupsWonCount,
  isCurrentItemWon,
  centerTitle,
  accentColor = '#fbbf24',
}: {
  club: ClubData;
  distinctCupsWonCount: number;
  isCurrentItemWon: boolean;
  centerTitle: string;
  accentColor?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let rafId = 0;
    const renderVault = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = 940;
          const h = 185;
          prepareCanvas(ctx, w, h);
          const t = nowMs * 0.001;

          // 1. Marble & Obsidian Museum Hall Backdrop
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          const floorY = h - 34;
          ctx.fillStyle = '#0f172a';
          ctx.fillRect(0, floorY, w, 34);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(0, floorY);
          ctx.lineTo(w, floorY);
          ctx.stroke();

          // Sweeping Golden Museum Spotlights
          [220, w / 2, w - 220].forEach((lx, idx) => {
            const sway = Math.sin(t * 1.8 + idx) * 24;
            const beam = ctx.createLinearGradient(lx, 0, lx + sway, floorY);
            beam.addColorStop(
              0,
              idx === 1 ? 'rgba(251, 191, 36, 0.34)' : 'rgba(16, 185, 129, 0.22)',
            );
            beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(lx - 16, 0);
            ctx.lineTo(lx + 16, 0);
            ctx.lineTo(lx + sway + 78, floorY);
            ctx.lineTo(lx + sway - 78, floorY);
            ctx.closePath();
            ctx.fill();
          });

          // 2. Center Illuminated Glass Trophy Case & Crimson Velvet / Marble Pedestal
          const cx = w / 2;
          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = isCurrentItemWon ? '#fbbf24' : '#34d399';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.roundRect(cx - 88, 16, 176, floorY - 18, 12);
          ctx.fill();
          ctx.stroke();

          // Crimson Velvet & White Marble Pedestal Plinth
          ctx.fillStyle = '#7f1d1d';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(cx - 56, floorY - 40, 112, 38, 6);
          ctx.fill();
          ctx.stroke();

          // Gleaming Championship Silverware Cup on the Pedestal
          const cupFloatY = floorY - 76 + Math.sin(t * 4) * 3;
          ctx.save();
          ctx.translate(cx, cupFloatY);
          ctx.fillStyle = isCurrentItemWon ? accentColor : '#475569';
          ctx.strokeStyle = isCurrentItemWon ? '#fef08a' : '#94a3b8';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(-22, -22);
          ctx.lineTo(22, -22);
          ctx.quadraticCurveTo(18, 8, 0, 12);
          ctx.quadraticCurveTo(-18, 8, -22, -22);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          // Cup Handles
          ctx.beginPath();
          ctx.arc(-22, -10, 8, Math.PI * 0.5, Math.PI * 1.5);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(22, -10, 8, -Math.PI * 0.5, Math.PI * 0.5);
          ctx.stroke();
          // Stem & Base
          ctx.fillRect(-6, 12, 12, 12);
          ctx.fillRect(-18, 24, 36, 6);
          ctx.restore();

          drawOutlinedWhiteText(
            ctx,
            centerTitle.toUpperCase(),
            cx,
            floorY - 18,
            10.5,
            3.2,
          );

          // 3. Left & Right Stickman Captains Lifting / Polishing Silverware!
          drawMatchStickmanPlayer(ctx, {
            x: cx - 155,
            y: floorY + 2,
            vx: 10,
            animTime: t * 0.85,
            countryCode: club.countryCode,
            kitVariant: 'HOME',
            shirtNumber: 10,
            displayName: 'G. Playground',
            positionLabel: 'CAPTAIN',
            isCustomLegend: true,
            poseOverride: isCurrentItemWon ? 'CELEBRATE' : 'CHEST_TRAP',
            scale: 1.82,
          });

          drawMatchStickmanPlayer(ctx, {
            x: cx + 155,
            y: floorY + 2,
            vx: -10,
            animTime: t * 0.85 + 0.9,
            countryCode: club.countryCode,
            kitVariant: 'AWAY',
            shirtNumber: 4,
            displayName: `${club.code} Vice-Cap`,
            positionLabel: 'CAPTAIN',
            poseOverride: 'CELEBRATE',
            scale: 1.82,
          });

          // 4. Left & Right Museum Plaques (24-Cup Count & Passive Tour Ticket Revenue)
          const tourRevenue = distinctCupsWonCount * 150;
          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(22, 26, 200, 62, 10);
          ctx.fill();
          ctx.stroke();
          drawOutlinedWhiteText(
            ctx,
            `🏆 ${distinctCupsWonCount} / 24 CUPS CLAIMED`,
            122,
            46,
            11.5,
            3.2,
          );
          drawOutlinedWhiteText(
            ctx,
            `🎟️ +${tourRevenue} CR / MATCH TOUR`,
            122,
            70,
            11,
            3.2,
          );

          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(w - 222, 26, 200, 62, 10);
          ctx.fill();
          ctx.stroke();
          drawCountryFlagOnCanvas(ctx, club.countryCode, w - 208, 38, 28, 18, {
            borderRadius: 3,
            borderColor: '#ffffff',
            borderWidth: 1,
          });
          drawOutlinedWhiteText(
            ctx,
            `${club.code} DYNASTY VAULT`,
            w - 106,
            47,
            11,
            3.2,
          );
          drawOutlinedWhiteText(
            ctx,
            isCurrentItemWon ? '👑 IN YOUR CABINET!' : '🔒 READY TO CONQUER',
            w - 122,
            71,
            10.5,
            3.2,
          );

          // Falling Confetti When Won
          if (isCurrentItemWon || distinctCupsWonCount > 0) {
            for (let c = 0; c < 20; c++) {
              const fx = ((c * 49 + t * 38) % (w - 40)) + 20;
              const fy = ((c * 27 + t * 45) % (floorY - 24)) + 10;
              ctx.fillStyle =
                c % 3 === 0 ? '#fbbf24' : c % 3 === 1 ? '#10b981' : '#38bdf8';
              ctx.fillRect(fx, fy, 4.5, 3);
            }
          }
        }
      }
      rafId = requestAnimationFrame(renderVault);
    };
    rafId = requestAnimationFrame(renderVault);
    return () => cancelAnimationFrame(rafId);
  }, [accentColor, centerTitle, club, distinctCupsWonCount, isCurrentItemWon]);

  return (
    <div className="w-full h-[170px] sm:h-[185px] rounded-xl overflow-hidden border-2 border-emerald-500/45 bg-slate-950 shrink-0">
      <canvas
        ref={canvasRef}
        width={940}
        height={185}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

/**
 * 27B. NEW DEDICATED MODE 15: TROPHIES (`TrophyVaultModePanel`)
 * Organized into 4 Clean Zero-Scroll Sub-Decks (`◀ PREV` on far-left, 1 item centered, `NEXT ▶` on far-right):
 *  1. 🏆 24-Cup Silverware Museum Cabinet (`#1–#24` + Passive `+150 CR/Match` per distinct cup!)
 *  2. ⭐ 100 Career Milestones (`#1–#100` with Claimable `+500 to +5,000 CR` Rewards!)
 *  3. 📜 12 Historic Dynasty Legacy Scenarios (`#1–#12` with `+3,000 to +15,000 CR` & `+1,000 to +5,000 PTS`!)
 *  4. 👑 15-Rank Hall-of-Fame Manager Leaderboard
 */
export function LegacyUnusedTrophyVaultPanelPlaceholder({
  userClub,
  wonTournamentCounts,
  trophiesWon,
  unlockedAchievementIds,
  claimedAchievementIds,
  achievementProgress,
  claimedLegacyIds,
  legacyProgressValues,
  dynastyScore,
  clubCredits,
  onClaimAchievementReward,
  onClaimLegacyReward,
}: {
  userClub: ClubData;
  wonTournamentCounts: Record<string, { count: number; lastWinnerClub: string }>;
  trophiesWon: string[];
  unlockedAchievementIds: string[];
  claimedAchievementIds: string[];
  achievementProgress: Record<string, number>;
  claimedLegacyIds: string[];
  legacyProgressValues: Record<string, number>;
  dynastyScore: number;
  clubCredits: number;
  onClaimAchievementReward: (
    achId: string,
    rewardCr: number,
    title: string,
  ) => void;
  onClaimLegacyReward: (legacy: DynastyLegacyScenarioSpec) => void;
}) {
  const [vaultDeck, setVaultDeck] = useState<
    'CABINET_24' | 'MILESTONES_100' | 'LEGACY_12' | 'HALL_OF_FAME'
  >('CABINET_24');
  const [cupIdx, setCupIdx] = useState<number>(0);
  const [achIdx, setAchIdx] = useState<number>(0);
  const [achStatusFilter, setAchStatusFilter] = useState<
    'ALL' | 'UNCLAIMED' | 'UNLOCKED' | 'LOCKED'
  >('ALL');
  const [achCatFilter, setAchCatFilter] = useState<
    'ALL' | AchievementCategoryId
  >('ALL');
  const [legacyIdx, setLegacyIdx] = useState<number>(0);
  const [hofIdx, setHofIdx] = useState<number>(0);

  // 1. 24-Cup Cabinet state
  const totalCups = WORLD_TOURNAMENTS_CATALOG.length;
  const safeCupIdx = ((cupIdx % totalCups) + totalCups) % totalCups;
  const activeCup =
    WORLD_TOURNAMENTS_CATALOG[safeCupIdx] || WORLD_TOURNAMENTS_CATALOG[0];
  const cupRecord = wonTournamentCounts[activeCup.id];
  const legacyStringWon = trophiesWon.some((t) =>
    t.toLowerCase().includes(activeCup.name.toLowerCase()),
  );
  const activeCupWinCount =
    (cupRecord?.count || 0) + (legacyStringWon && !cupRecord ? 1 : 0);
  const distinctCupsWonCount = WORLD_TOURNAMENTS_CATALOG.filter(
    (c) =>
      (wonTournamentCounts[c.id]?.count || 0) > 0 ||
      trophiesWon.some((t) => t.toLowerCase().includes(c.name.toLowerCase())),
  ).length;
  const passiveMuseumTourCr = distinctCupsWonCount * 150;

  // 2. 100 Milestones state
  const unclaimedCount = unlockedAchievementIds.filter(
    (id) => !claimedAchievementIds.includes(id),
  ).length;
  const filteredAchievements = MANAGER_ACHIEVEMENTS_CATALOG.filter((ach) => {
    if (achCatFilter !== 'ALL' && ach.category !== achCatFilter) return false;
    const isUnl = unlockedAchievementIds.includes(ach.id);
    const isClm = claimedAchievementIds.includes(ach.id);
    if (achStatusFilter === 'UNCLAIMED') return isUnl && !isClm;
    if (achStatusFilter === 'UNLOCKED') return isUnl;
    if (achStatusFilter === 'LOCKED') return !isUnl;
    return true;
  });
  const activeAchPool =
    filteredAchievements.length > 0
      ? filteredAchievements
      : MANAGER_ACHIEVEMENTS_CATALOG;
  const safeAchIdx = ((achIdx % activeAchPool.length) + activeAchPool.length) % activeAchPool.length;
  const activeAch = activeAchPool[safeAchIdx] || MANAGER_ACHIEVEMENTS_CATALOG[0];
  const isAchUnlocked = unlockedAchievementIds.includes(activeAch.id);
  const isAchClaimed = claimedAchievementIds.includes(activeAch.id);
  const achCurVal = Math.min(
    activeAch.targetValue,
    achievementProgress[activeAch.id] ?? (isAchUnlocked ? activeAch.targetValue : 0),
  );

  // 3. 12 Dynasty Legacy Scenarios state
  const totalLegacies = DYNASTY_LEGACY_SCENARIOS.length;
  const safeLegIdx = ((legacyIdx % totalLegacies) + totalLegacies) % totalLegacies;
  const activeLegacy =
    DYNASTY_LEGACY_SCENARIOS[safeLegIdx] || DYNASTY_LEGACY_SCENARIOS[0];
  const curLegacyVal = Math.min(
    activeLegacy.targetValue,
    legacyProgressValues[activeLegacy.id] || 0,
  );
  const isLegacyMet = curLegacyVal >= activeLegacy.targetValue;
  const isLegacyClaimed = claimedLegacyIds.includes(activeLegacy.id);

  // 4. 15-Rank Hall of Fame state
  const totalHof = COMPETITIVE_BENCHMARK_MANAGERS.length;
  const safeHofIdx = ((hofIdx % totalHof) + totalHof) % totalHof;
  const activeHof =
    COMPETITIVE_BENCHMARK_MANAGERS[safeHofIdx] ||
    COMPETITIVE_BENCHMARK_MANAGERS[0];
  const passedHofCount = COMPETITIVE_BENCHMARK_MANAGERS.filter(
    (b) => dynastyScore >= b.targetPts,
  ).length;

  const vaultStageWon =
    vaultDeck === 'CABINET_24'
      ? activeCupWinCount > 0
      : vaultDeck === 'MILESTONES_100'
        ? isAchUnlocked
        : vaultDeck === 'LEGACY_12'
          ? isLegacyMet
          : dynastyScore >= activeHof.targetPts;

  const vaultCenterTitle =
    vaultDeck === 'CABINET_24'
      ? `${activeCup.icon} #${activeCup.number}/24 ${activeCup.shortName}`
      : vaultDeck === 'MILESTONES_100'
        ? `${activeAch.icon} Milestone #${activeAch.number}/100`
        : vaultDeck === 'LEGACY_12'
          ? `${activeLegacy.icon} Legacy #${activeLegacy.number}/12`
          : `${activeHof.badgeIcon} Rank #${activeHof.rank} ${activeHof.coachAlias}`;

  return (
    <div className="bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2.5 sm:p-3 flex flex-col gap-2">
      {/* Row 1: 4 Clean Sub-Deck Switcher Pills + Passive Museum Revenue Readout */}
      <div className="bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-1.5 shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setVaultDeck('CABINET_24');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${vaultDeck === 'CABINET_24'
              ? 'bg-emerald-500 border-white text-slate-950'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            🏆 1. 24-Cup Cabinet ({distinctCupsWonCount}/24)
          </button>

          <button
            type="button"
            onClick={() => {
              setVaultDeck('MILESTONES_100');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${vaultDeck === 'MILESTONES_100'
              ? 'bg-amber-400 border-white text-slate-950'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            ⭐ 2. 100 Milestones ({unlockedAchievementIds.length}/100
            {unclaimedCount > 0 ? ` • 🎁 ${unclaimedCount}` : ''})
          </button>

          <button
            type="button"
            onClick={() => {
              setVaultDeck('LEGACY_12');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${vaultDeck === 'LEGACY_12'
              ? 'bg-emerald-500 border-white text-slate-950'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            📜 3. 12 Legacy Quests ({claimedLegacyIds.length}/12)
          </button>

          <button
            type="button"
            onClick={() => {
              setVaultDeck('HALL_OF_FAME');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[38px] px-3 py-1 rounded-xl font-black text-xs border transition-colors ${vaultDeck === 'HALL_OF_FAME'
              ? 'bg-amber-400 border-white text-slate-950'
              : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
              }`}>
            👑 4. Hall of Fame ({passedHofCount}/15)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="bg-slate-900 border border-emerald-500/45 text-emerald-300 font-black text-xs px-2.5 py-1 rounded-lg">
            🎟️ Museum Tour: +{passiveMuseumTourCr} CR/Match
          </span>
          <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg">
            💰 {clubCredits.toLocaleString()} CR
          </span>
        </div>
      </div>

      {/* Row 2: Gleaming Velvet & Marble Trophy Vault Stage Canvas */}
      <LegacyUnusedTrophyVaultPlaceholder
        club={userClub}
        distinctCupsWonCount={distinctCupsWonCount}
        isCurrentItemWon={vaultStageWon}
        centerTitle={vaultCenterTitle}
        accentColor={
          vaultDeck === 'CABINET_24' ? activeCup.accentColor : '#fbbf24'
        }
      />

      {/* SUB-DECK 1: 🏆 24-CUP SILVERWARE MUSEUM CABINET (1 CUP AT A TIME) */}
      {vaultDeck === 'CABINET_24' && (
        <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => {
                setCupIdx((i) => (i - 1 + totalCups) % totalCups);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV
            </button>

            <div className="flex-1 min-w-0 text-center flex items-center justify-center px-2">
              <select
                aria-label="Browse 24 Tournament Trophies"
                value={safeCupIdx}
                onChange={(e) => {
                  setCupIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] max-w-[540px] px-3 py-1 bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer truncate">
                {WORLD_TOURNAMENTS_CATALOG.map((cup, idx) => {
                  const cnt = wonTournamentCounts[cup.id]?.count || 0;
                  return (
                    <option
                      key={cup.id}
                      value={idx}
                      className="bg-slate-950 text-white">
                      #{cup.number} / 24 • {cup.icon} {cup.name}{' '}
                      {cnt > 0 ? `👑 WON (${cnt}x)` : '🔒 Unclaimed'}
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setCupIdx((i) => (i + 1) % totalCups);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-black text-white">
                  {activeCup.icon} #{activeCup.number}/24: {activeCup.name}
                </span>
                <span className="text-[11px] font-black bg-slate-950 border border-emerald-500/45 text-amber-300 px-2.5 py-0.5 rounded-lg">
                  {activeCup.categoryLabel}
                </span>
              </div>
              <div className="text-xs text-slate-300">
                {activeCup.formatDescription} • Champion Prize:{' '}
                <strong className="text-emerald-400">
                  +{activeCup.prizeCredits.toLocaleString()} CR
                </strong>{' '}
                • Passive Museum Ticket Yield:{' '}
                <strong className="text-amber-300">+150 CR/Match</strong>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1 shrink-0">
              {activeCupWinCount > 0 ? (
                <>
                  <span className="bg-amber-400 text-slate-950 font-black text-xs px-3 py-1.5 rounded-xl shadow">
                    👑 WON {activeCupWinCount}x • MUSEUM PRESTIGE ACTIVE
                  </span>
                  <span className="text-[11px] font-bold text-emerald-300">
                    Last Winner: {cupRecord?.lastWinnerClub || userClub.name}
                  </span>
                </>
              ) : (
                <span className="bg-slate-950 border border-slate-700 text-slate-300 font-black text-xs px-3.5 py-1.5 rounded-xl">
                  🔒 Unclaimed — Select {activeCup.code} in Mode 09 to Win!
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-DECK 2: ⭐ 100 CAREER MILESTONES (1 AT A TIME WITH CLAIMABLE +500 TO +5,000 CR!) */}
      {vaultDeck === 'MILESTONES_100' && (
        <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => {
                setAchIdx(
                  (i) => (i - 1 + activeAchPool.length) % activeAchPool.length,
                );
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV
            </button>

            <div className="flex-1 min-w-0 flex flex-wrap items-center justify-center gap-1.5 px-2">
              <select
                aria-label="Filter Milestone Status"
                value={achStatusFilter}
                onChange={(e) => {
                  setAchStatusFilter(
                    e.target.value as typeof achStatusFilter,
                  );
                  setAchIdx(0);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] px-2.5 py-1 bg-slate-900 text-emerald-300 border border-emerald-500/45 rounded-xl text-xs font-black cursor-pointer">
                <option value="ALL">All (100)</option>
                <option value="UNCLAIMED">
                  🎁 Unclaimed Rewards ({unclaimedCount})
                </option>
                <option value="UNLOCKED">
                  ★ Unlocked ({unlockedAchievementIds.length})
                </option>
                <option value="LOCKED">
                  🔒 Locked ({100 - unlockedAchievementIds.length})
                </option>
              </select>

              <select
                aria-label="Filter Milestone Category"
                value={achCatFilter}
                onChange={(e) => {
                  setAchCatFilter(
                    e.target.value as 'ALL' | AchievementCategoryId,
                  );
                  setAchIdx(0);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] px-2.5 py-1 bg-slate-900 text-amber-300 border border-emerald-500/45 rounded-xl text-xs font-black cursor-pointer">
                <option value="ALL">All 5 Categories</option>
                {(
                  Object.keys(
                    ACHIEVEMENT_CATEGORY_LABELS,
                  ) as AchievementCategoryId[]
                ).map((catKey) => (
                  <option key={catKey} value={catKey}>
                    {ACHIEVEMENT_CATEGORY_LABELS[catKey].icon}{' '}
                    {ACHIEVEMENT_CATEGORY_LABELS[catKey].shortLabel}
                  </option>
                ))}
              </select>

              <select
                aria-label="Jump to Milestone 1 to 100"
                value={activeAch.id}
                onChange={(e) => {
                  const foundIdx = activeAchPool.findIndex(
                    (a) => a.id === e.target.value,
                  );
                  if (foundIdx >= 0) setAchIdx(foundIdx);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] max-w-[300px] px-2.5 py-1 bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs font-black cursor-pointer truncate">
                {activeAchPool.map((a) => (
                  <option
                    key={a.id}
                    value={a.id}
                    className="bg-slate-950 text-white">
                    #{a.number}/100 • {a.icon} {a.title} (+
                    {a.rewardCredits.toLocaleString()} CR)
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setAchIdx((i) => (i + 1) % activeAchPool.length);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xl">{activeAch.icon}</span>
                <span className="text-sm sm:text-base font-black text-white">
                  Milestone #{activeAch.number}/100: {activeAch.title}
                </span>
                <span className="text-xs font-black text-amber-300">
                  +{activeAch.rewardCredits.toLocaleString()} CR • +
                  {activeAch.rewardScore} PTS
                </span>
              </div>
              <p className="text-xs text-slate-200">{activeAch.subtitle}</p>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mt-1">
                <div
                  className={`h-full ${isAchUnlocked ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  style={{
                    width: `${Math.max(
                      5,
                      Math.round(
                        (achCurVal / Math.max(1, activeAch.targetValue)) * 100,
                      ),
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div className="shrink-0">
              {isAchUnlocked && !isAchClaimed ? (
                <button
                  type="button"
                  onClick={() =>
                    onClaimAchievementReward(
                      activeAch.id,
                      activeAch.rewardCredits,
                      activeAch.title,
                    )
                  }
                  className="min-h-[44px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm rounded-xl border-2 border-white shadow-lg animate-pulse whitespace-nowrap">
                  🎁 Claim Milestone Reward (+
                  {activeAch.rewardCredits.toLocaleString()} CR)
                </button>
              ) : isAchClaimed ? (
                <span className="inline-flex min-h-[40px] items-center px-4 py-1.5 bg-emerald-950 border border-emerald-400 text-emerald-300 font-black text-xs rounded-xl">
                  ✓ Claimed (+{activeAch.rewardCredits.toLocaleString()} CR)
                </span>
              ) : (
                <span className="inline-flex min-h-[40px] items-center px-4 py-1.5 bg-slate-950 border border-slate-700 text-slate-300 font-black text-xs rounded-xl">
                  🔒 Progress: {achCurVal} / {activeAch.targetValue}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-DECK 3: 📜 12 HISTORIC DYNASTY LEGACY SCENARIOS (1 AT A TIME) */}
      {vaultDeck === 'LEGACY_12' && (
        <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => {
                setLegacyIdx((i) => (i - 1 + totalLegacies) % totalLegacies);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV
            </button>

            <div className="flex-1 min-w-0 text-center flex items-center justify-center px-2">
              <select
                aria-label="Select Historic Dynasty Legacy Quest 1 to 12"
                value={safeLegIdx}
                onChange={(e) => {
                  setLegacyIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] max-w-[540px] px-3 py-1 bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer truncate">
                {DYNASTY_LEGACY_SCENARIOS.map((lg, idx) => {
                  const claimed = claimedLegacyIds.includes(lg.id);
                  const met =
                    (legacyProgressValues[lg.id] || 0) >= lg.targetValue;
                  return (
                    <option
                      key={lg.id}
                      value={idx}
                      className="bg-slate-950 text-white">
                      #{lg.number} / 12 • {lg.icon} {lg.title}{' '}
                      {claimed
                        ? '✓ Claimed'
                        : met
                          ? '🎁 Ready to Claim!'
                          : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setLegacyIdx((i) => (i + 1) % totalLegacies);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-black text-white">
                  {activeLegacy.icon} Legacy #{activeLegacy.number}/12:{' '}
                  {activeLegacy.title}
                </span>
                <span className="text-[11px] font-black bg-slate-950 border border-emerald-500/45 text-amber-300 px-2.5 py-0.5 rounded-lg">
                  {activeLegacy.eraBadge}
                </span>
              </div>
              <p className="text-xs text-slate-200">
                {activeLegacy.description}
              </p>
              <div className="text-xs font-black text-emerald-400">
                🎯 Objective: {activeLegacy.requirementLabel} • Reward: +
                {activeLegacy.rewardCredits.toLocaleString()} CR &amp; +
                {activeLegacy.rewardPts.toLocaleString()} Hall-of-Fame PTS
              </div>
            </div>

            <div className="shrink-0">
              {isLegacyMet && !isLegacyClaimed ? (
                <button
                  type="button"
                  onClick={() => onClaimLegacyReward(activeLegacy)}
                  className="min-h-[44px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm rounded-xl border-2 border-white shadow-lg animate-pulse whitespace-nowrap">
                  🎁 Claim Legacy (+
                  {activeLegacy.rewardCredits.toLocaleString()} CR &amp; +
                  {activeLegacy.rewardPts.toLocaleString()} PTS)
                </button>
              ) : isLegacyClaimed ? (
                <span className="inline-flex min-h-[40px] items-center px-4 py-1.5 bg-emerald-950 border border-emerald-400 text-emerald-300 font-black text-xs rounded-xl">
                  ✓ Legacy Immortalized!
                </span>
              ) : (
                <span className="inline-flex min-h-[40px] items-center px-4 py-1.5 bg-slate-950 border border-slate-700 text-amber-300 font-black text-xs rounded-xl">
                  📜 Progress: {curLegacyVal.toLocaleString()} /{' '}
                  {activeLegacy.targetValue.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-DECK 4: 👑 15-RANK HALL-OF-FAME MANAGER LEADERBOARD */}
      {vaultDeck === 'HALL_OF_FAME' && (
        <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-3 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <button
              type="button"
              onClick={() => {
                setHofIdx((i) => (i - 1 + totalHof) % totalHof);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV
            </button>

            <div className="flex-1 min-w-0 text-center flex flex-wrap items-center justify-center gap-2 px-2">
              <select
                aria-label="Inspect Hall-of-Fame Benchmark Rank 1 to 15"
                value={safeHofIdx}
                onChange={(e) => {
                  setHofIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] max-w-[460px] px-3 py-1 bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer truncate">
                {COMPETITIVE_BENCHMARK_MANAGERS.map((bm, idx) => (
                  <option
                    key={bm.rank}
                    value={idx}
                    className="bg-slate-950 text-white">
                    Rank #{bm.rank}/15 • {bm.badgeIcon} {bm.coachAlias} (
                    {bm.targetPts.toLocaleString()} PTS){' '}
                    {dynastyScore >= bm.targetPts ? '✓ Surpassed' : ''}
                  </option>
                ))}
              </select>
              <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-3 py-1 rounded-xl">
                🏆 Your Score: {dynastyScore.toLocaleString()} PTS •{' '}
                {trophiesWon.length} Trophies
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setHofIdx((i) => (i + 1) % totalHof);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-h-[38px] sm:min-h-[42px] px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-base font-black text-white">
                {activeHof.badgeIcon} Hall-of-Fame Rank #{activeHof.rank}/15:{' '}
                {activeHof.coachAlias}
              </div>
              <div className="text-xs font-bold text-emerald-300">
                Title: {activeHof.title} • Benchmark Target:{' '}
                {activeHof.targetPts.toLocaleString()} Dynasty PTS
              </div>
            </div>
            <span
              className={`px-3.5 py-1.5 rounded-xl font-black text-xs border ${dynastyScore >= activeHof.targetPts
                ? 'bg-emerald-500 border-white text-slate-950'
                : 'bg-slate-950 border-emerald-500/45 text-amber-300'
                }`}>
              {dynastyScore >= activeHof.targetPts
                ? '👑 SURPASSED LEGEND BENCHMARK!'
                : `${(activeHof.targetPts - dynastyScore).toLocaleString()} PTS Needed`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}







