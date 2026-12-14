import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ACHIEVEMENT_CATEGORY_LABELS,
  AchievementCategoryId,
  ALL_DOMESTIC_CLUBS,
  ALL_SELECTABLE_TEAMS,
  ALL_WORLD_NATION_SUPER_CLUBS,
  BuyableStadiumId,
  ClubData,
  ClubMascotSpec,
  ClubMascotState,
  COACH_FASHION_STYLES,
  CoachArchetype,
  COMPETITIVE_BENCHMARK_MANAGERS,
  CompetitiveBenchmarkTierSpec,
  computeLegendOverall,
  CustomLegendProfile,
  drawClubMascotCanvas,
  getBuyableStadiumSpec,
  PreMatchBattleReport,
  drawMatchBallCanvas,
  drawStickmanCoachCanvas,
  filterSelectableTeams,
  findClubById,
  fitCanvasText,
  generateClubSquad,
  getClubMascotSpec,
  getDefaultMascotForCountry,
  getMascotEvolutionStage,
  getPlayStyleTraitSpec,
  getTournamentSpec,
  normalizeTournamentId,
  MANAGER_ACHIEVEMENTS_CATALOG,
  ManagerAchievementSpec,
  MATCH_BALL_CATALOG,
  sanitizePlayer,
  SquadPlayer,
  TEAM_PICKER_SCOPE_OPTIONS,
  TeamPickerScopeId,
  WORLD_TOURNAMENTS_CATALOG,
  WorldTournamentId,
  WorldTournamentSpec,
  YOUTH_SCOUTING_REGIONS,
} from './clubsData';
import type {LanguageCode} from './i18nData';
import {InstantLanguageSelect, useI18n} from './i18nUiStrings';
import {MultilingualNameInput, sliceGraphemes} from './multilingualInput';
import {
  DEFAULT_PROFILE_NAME,
  GAME_GENRE_IDENTITY,
  isLegacyDefaultProfileName,
  TOURNAMENT_TROPHY_VISUALS,
} from './constants';
import {
  ClubLogo,
  CountryFlag,
  drawCountryFlagOnCanvas,
  KitJersey,
} from './countryFlags';
import {
  drawMatchStickmanPlayer,
  drawOutlinedWhiteText,
  drawWrappedOutlinedLabel,
} from './PitchCanvas';
export {drawWrappedOutlinedLabel};
import {
  DYNASTY_LEGACY_SCENARIOS,
  DynastyLegacyScenarioSpec,
  formatCompactFollowers,
} from './scenariosBank';
import {
  computeBestThirdPlaceTable,
  getCurrentUserFixtureInfo,
  getRowQualificationZone,
  getStageDisplayLabel,
  sortStandingRows,
} from './tournamentEngine';
import {
  MAX_SAVE_PROFILES,
  type ProfileSlotSummary,
  type SaveProfilesRegistry,
  type TournamentFixtureNode,
  type TournamentRunState,
  type TournamentStageId,
  type TournamentStandingRow,
} from './types';
import {
  AdvisorActionButton,
  AdvisorChatMessage,
  AdvisorLiveTelemetryContext,
  AdvisorTopicId,
  answerAdvisorFreeTextQuestion,
  buildAdvisorWelcomeGreeting,
  generateAdvisorTopicReply,
  inspectLiveTelemetry,
} from './advisorChatbot';
import {clamp, gameAudio, prepareCanvas} from './utils/helper';
import {renderGoalCelebrationStickman} from './worldNationsData';

// ============================================================================
// UNIVERSAL FIXED WIDESCREEN LIVE PREVIEW STAGE (`<ModeLivePreviewFrame>`)
// Modeled directly after `08. Jukebox`: identical proportion & screen area
// across ALL 15 Modes (`01`..`15`) and `? Help`, with ResizeObserver dynamic
// DPR canvas sizing so every stage spans 100% edge-to-edge with ZERO black bars!
// ============================================================================

export const MODE_LIVE_PREVIEW_FRAME_CLASS =
  'w-full h-[46dvh] min-h-[270px] max-h-[460px] shrink-0 rounded-2xl border border-emerald-500/40 bg-slate-950 overflow-hidden relative shadow-2xl';

export interface LivePreviewSize {
  width: number;
  height: number;
}

/**
 * Observes a stage container element via `ResizeObserver` and keeps a live
 * mutable ref (`sizeRef.current`) updated with exact pixel `clientWidth` × `clientHeight`
 * so 60 FPS `requestAnimationFrame` loops fill 100% of the stage with zero letterboxing.
 */
export function useLivePreviewSize(
  containerRef: React.RefObject<HTMLElement | null>,
  fallbackWidth = 1280,
  fallbackHeight = 360,
): React.MutableRefObject<LivePreviewSize> {
  const sizeRef = useRef<LivePreviewSize>({
    width: fallbackWidth,
    height: fallbackHeight,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => {
      const cw = Math.round(el.clientWidth);
      const ch = Math.round(el.clientHeight);
      if (cw > 20 && ch > 20) {
        sizeRef.current = {width: cw, height: ch};
      }
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => measure());
      ro.observe(el);
      return () => ro.disconnect();
    } else {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
  }, [containerRef]);

  return sizeRef;
}

/**
 * Prepares a 2D canvas to render edge-to-edge across the full live container
 * (`liveWidth × liveHeight`) at crisp `devicePixelRatio` while returning
 * uniform-aspect logical `{w, h}` coordinates (`scaleX === scaleY`).
 * Eliminates left/right black pillarboxes forever without stretching artwork!
 */
export function prepareResponsiveStage(
  ctx: CanvasRenderingContext2D,
  liveWidth: number,
  liveHeight: number,
  designHeight = 340,
  minLogicalWidth = 820,
): {w: number; h: number; scale: number} {
  const safeLiveW = Math.max(320, Math.floor(liveWidth || 1280));
  const safeLiveH = Math.max(200, Math.floor(liveHeight || 360));
  prepareCanvas(ctx, safeLiveW, safeLiveH);

  const scaleByHeight = safeLiveH / Math.max(120, designHeight);
  const scaleByMinWidth = safeLiveW / Math.max(320, minLogicalWidth);
  const uniformScale = Math.min(scaleByHeight, scaleByMinWidth);

  const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
  ctx.setTransform(dpr * uniformScale, 0, 0, dpr * uniformScale, 0, 0);

  return {
    w: safeLiveW / uniformScale,
    h: safeLiveH / uniformScale,
    scale: uniformScale,
  };
}

export function ModeLivePreviewFrame({
  children,
  containerRef,
  className = '',
  onClick,
}: {
  children: React.ReactNode;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={`${MODE_LIVE_PREVIEW_FRAME_CLASS} ${className}`}>
      {children}
    </div>
  );
}

export type BentoModeId =
  | 'SQUAD'
  | 'TACTICS_2026'
  | 'TRAINING_GROUND'
  | 'TRANSFERS'
  | 'CLUB_FACILITIES'
  | 'DRESSING_ROOM'
  | 'STICKMAN_ANIMATIONS'
  | 'MUSIC_LIBRARY'
  | 'LEAGUE'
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

/**
 * Responsive Viewport-Bounded Live 60 FPS Stickman Preview Canvas for all 16 Main Menu Cards (`4×4` Grid).
 * Uses `ResizeObserver` (`useLivePreviewSize`) inside a `flex-1 min-h-0 w-full overflow-hidden rounded-lg`
 * container so every card dynamically sizes & scales its animation to fit 100% of the available `1/4` row
 * height with ZERO hardcoded tall heights, ZERO clipping, and ZERO footer collision.
 */
export function BentoModePreviewCanvas({
  modeId,
  club,
  mascotState,
  customLegend,
  equippedStadiumId,
  className = '',
}: {
  modeId: BentoModeId;
  club: ClubData;
  mascotState?: ClubMascotState;
  customLegend?: CustomLegendProfile;
  equippedStadiumId?: BuyableStadiumId;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 260, 76);

  useEffect(() => {
    let rafId = 0;
    const DESIGN_W = 260;
    const DESIGN_H = 118;

    const renderPreview = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const liveW = Math.max(80, Math.floor(sizeRef.current.width || DESIGN_W));
          const liveH = Math.max(32, Math.floor(sizeRef.current.height || 76));
          prepareCanvas(ctx, liveW, liveH);
          const t = nowMs * 0.001;

          const s = Math.max(0.2, Math.min(liveW / DESIGN_W, liveH / DESIGN_H));
          const offsetX = (liveW - DESIGN_W * s) * 0.5;
          const offsetY = (liveH - DESIGN_H * s) * 0.5;
          const turfScreenY = offsetY + (DESIGN_H - 26) * s;

          // Full-bleed console stadium card background
          const bg = ctx.createLinearGradient(0, 0, 0, liveH);
          bg.addColorStop(0, '#020617');
          bg.addColorStop(0.65, '#0f172a');
          bg.addColorStop(1, '#064e3b');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, liveW, liveH);

          // Full-bleed mowed emerald turf strip at bottom
          ctx.fillStyle = '#15803d';
          ctx.fillRect(0, turfScreenY, liveW, Math.max(0, liveH - turfScreenY));
          ctx.strokeStyle = 'rgba(255,255,255,0.45)';
          ctx.lineWidth = Math.max(1, 1.5 * s);
          ctx.beginPath();
          ctx.moveTo(0, turfScreenY + 2 * s);
          ctx.lineTo(liveW, turfScreenY + 2 * s);
          ctx.stroke();

          ctx.save();
          ctx.translate(offsetX, offsetY);
          ctx.scale(s, s);

          const w = DESIGN_W;
          const h = DESIGN_H;
          const turfY = h - 26;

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
              pose === 'SLIDE' ? 0 : Math.abs(Math.sin(t * 7 + phase)) * 5;
            ctx.translate(x, y - 4 - hop);
            ctx.scale(1.38, 1.38);
            if (pose === 'SLIDE') ctx.rotate(-0.42);

            const leg = Math.sin(t * 9 + phase) * 6;
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.beginPath();
            ctx.ellipse(0, 15 + hop * 0.5, 9, 3, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 2.8;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(-3, 4);
            ctx.lineTo(-5 - leg * 0.5, 14);
            ctx.moveTo(3, 4);
            ctx.lineTo(
              pose === 'KICK' ? 12 : 5 + leg * 0.5,
              pose === 'KICK' ? 7 : 14,
            );
            ctx.stroke();

            ctx.fillStyle = col;
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(-6.5, -9, 13, 14, 3);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = secCol;
            ctx.fillRect(-2.5, -8, 5, 12);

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
            const pts = [
              {x: 56, y: 74},
              {x: 130, y: 54},
              {x: 204, y: 76},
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
              ctx.strokeStyle = idx === 1 ? '#f59e0b' : '#10b981';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.ellipse(
                p.x,
                p.y + 12,
                Math.max(4, 14 + Math.sin(t * 6 + idx) * 2),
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
              {x: 42, y: 64},
              {x: 72, y: 42},
              {x: 88 + shift, y: 34},
              {x: 112, y: 62},
              {x: 136, y: 48},
            ].forEach((d, idx) => {
              ctx.fillStyle = idx === 2 ? '#f59e0b' : '#34d399';
              ctx.beginPath();
              ctx.arc(d.x, d.y, 4, 0, Math.PI * 2);
              ctx.fill();
            });

            ctx.save();
            ctx.translate(202, 76);
            ctx.scale(1.45, 1.45);
            drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, -1, '', {
              hideNameplate: true,
              hideSpeechBubble: true,
            });
            ctx.restore();
          } else if (modeId === 'TRAINING_GROUND') {
            [52, 82, 112].forEach((cx, idx) => {
              ctx.fillStyle = idx % 2 === 0 ? '#f97316' : '#facc15';
              ctx.beginPath();
              ctx.moveTo(cx, 82);
              ctx.lineTo(cx - 5, 92);
              ctx.lineTo(cx + 5, 92);
              ctx.closePath();
              ctx.fill();
            });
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

            const p = (t * 1.4) % 1;
            const bx = 162 + p * 62;
            const by = 80 - p * 34 - Math.sin(p * Math.PI) * 20;
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(bx, by, 4, 0, Math.PI * 2);
            ctx.fill();
          } else if (modeId === 'TRANSFERS') {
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
            const stadSpec = equippedStadiumId
              ? getBuyableStadiumSpec(equippedStadiumId)
              : null;
            const stadAccent = stadSpec?.accentColor || '#10b981';
            const cx = w / 2;
            const cy = 62;
            const outerRx = 104;
            const outerRy = 34;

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
            ctx.strokeStyle = stadAccent;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.ellipse(cx, cy + 12, outerRx, outerRy * 0.9, 0, 0, Math.PI);
            ctx.lineTo(cx - outerRx, cy);
            ctx.ellipse(cx, cy, outerRx, outerRy, 0, Math.PI, 0, true);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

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

              for (let sp = 0; sp < 18; sp++) {
                const ang = (sp / 18) * Math.PI * 2;
                const waveLift =
                  Math.max(0, Math.sin(ang * 2 - t * 5.2 + dIdx * 0.6)) * 2.2;
                const sx = cx + Math.cos(ang) * (drx - 4);
                const sy = dy + Math.sin(ang) * (dry - 3) - waveLift;
                if (sp % 6 === 0 && dIdx === 1) {
                  ctx.fillStyle = '#020617';
                  ctx.fillRect(sx - 2.5, sy - 2, 5, 4);
                } else {
                  const isFlash =
                    (sp + Math.floor(t * 9 + dIdx * 4)) % 13 === 0;
                  ctx.fillStyle = isFlash
                    ? '#ffffff'
                    : sp % 2 === 0
                      ? club.primaryColor
                      : club.secondaryColor;
                  ctx.beginPath();
                  ctx.arc(sx, sy, isFlash ? 2.2 : 1.4, 0, Math.PI * 2);
                  ctx.fill();
                }
              }
            });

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

            // Live animated mini-match players & zipping ball on the pitch
            for (let mp = 0; mp < 6; mp++) {
              const mx = px + 14 + mp * 13 + Math.sin(t * 3.4 + mp * 1.1) * 5;
              const my = py + 8 + ((mp * 11) % 14) + Math.cos(t * 3.4 + mp) * 2.5;
              ctx.fillStyle = mp < 3 ? club.primaryColor : '#ffffff';
              ctx.beginPath();
              ctx.arc(mx, my, 2.0, 0, Math.PI * 2);
              ctx.fill();
            }
            const ballPhase = (t * 1.4) % 1;
            const bx = px + 16 + Math.sin(ballPhase * Math.PI * 2) * 32 + 32;
            const by = py + ph / 2 + Math.cos(ballPhase * Math.PI * 4) * 6;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(cx - outerRx * 0.98, cy);
            ctx.quadraticCurveTo(cx, 4, cx + outerRx * 0.98, cy);
            ctx.stroke();

            [-88, -56, 56, 88].forEach((ox, idx) => {
              const tx = cx + ox;
              const baseTy = idx === 0 || idx === 3 ? cy - 8 : cy - 22;
              const topTy = baseTy - 18;
              // Sweeping floodlight beam cone
              const sweep = Math.sin(t * 2.1 + idx * 1.3) * 14;
              const beamGrad = ctx.createLinearGradient(tx, topTy, cx + sweep, py + ph * 0.5);
              beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.24)');
              beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
              ctx.fillStyle = beamGrad;
              ctx.beginPath();
              ctx.moveTo(tx - 4, topTy);
              ctx.lineTo(tx + 4, topTy);
              ctx.lineTo(cx + sweep + 18, py + ph * 0.6);
              ctx.lineTo(cx + sweep - 18, py + ph * 0.6);
              ctx.closePath();
              ctx.fill();

              ctx.strokeStyle = '#cbd5e1';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.moveTo(tx - 2, baseTy);
              ctx.lineTo(tx, topTy);
              ctx.moveTo(tx + 2, baseTy);
              ctx.lineTo(tx, topTy);
              ctx.stroke();
              ctx.fillStyle = '#fef08a';
              ctx.strokeStyle = '#0f172a';
              ctx.lineWidth = 1;
              ctx.fillRect(tx - 6, topTy - 5, 12, 5);
              ctx.strokeRect(tx - 6, topTy - 5, 12, 5);
            });
          } else if (modeId === 'DRESSING_ROOM') {
            [
              {x: 62, col: club.primaryColor, sec: club.secondaryColor},
              {x: 114, col: club.awayColor, sec: club.awaySecondaryColor},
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
            for (let b = 0; b < 16; b++) {
              const bh = 12 + Math.abs(Math.sin(t * 8 + b * 0.55)) * 42;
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
            drawMiniStick(184, 76, '#f59e0b', '#0f172a', 1.2, 'ARMS_UP');
          } else if (modeId === 'LEAGUE') {
            // Clean Unobstructed Cup Display Zone + Exterior Twinkling Stars & Sparkles
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 28, 8, 56, 84, 7);
            ctx.fill();
            ctx.stroke();

            // Stepped Obsidian & Velvet Podium with Brushed Gold Trim
            const podGrad = ctx.createLinearGradient(
              w / 2 - 23,
              68,
              w / 2 + 23,
              90,
            );
            podGrad.addColorStop(0, '#090d16');
            podGrad.addColorStop(0.5, '#1e293b');
            podGrad.addColorStop(1, '#090d16');
            ctx.fillStyle = podGrad;
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 23, 68, 46, 22, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#991b1b';
            ctx.fillRect(w / 2 - 20, 68, 40, 4);

            drawLuxuryTournamentCup(
              ctx,
              w / 2,
              68 + Math.sin(t * 4) * 1.2,
              0.94,
              club.tournamentId || 'EEC',
              false,
              t,
              [club.primaryColor, club.secondaryColor],
            );

            drawExteriorCupShowcaseStars(ctx, w / 2 - 28, 8, 56, 76, t, {
              compact: true,
              primaryColor: '#fbbf24',
              secondaryColor: '#34d399',
            });

            drawMiniStick(
              50,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'ARMS_UP',
            );
            drawMiniStick(210, 76, '#38bdf8', '#ffffff', 1.1, 'ARMS_UP');
          } else if (modeId === 'CLUB_MASCOT') {
            const mSpec = getClubMascotSpec(
              mascotState?.activeMascotId ||
                getDefaultMascotForCountry(club.countryCode),
            );
            drawClubMascotCanvas(
              ctx,
              w / 2 - 20,
              72,
              mSpec,
              mascotState?.level || 8,
              t,
              mascotState ? mascotState.isRoarBuffActive : true,
            );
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
            const lx = w / 2 - 24;
            const ly = 74;
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(
              lx,
              ly - 6,
              Math.max(8, 26 + Math.sin(t * 7) * 3),
              0,
              Math.PI * 2,
            );
            ctx.stroke();
            drawMiniStick(lx, ly, club.primaryColor, '#fbbf24', 0, 'KICK');
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.moveTo(lx - 6, ly - 24);
            ctx.lineTo(lx - 4, ly - 31);
            ctx.lineTo(lx, ly - 27);
            ctx.lineTo(lx + 4, ly - 31);
            ctx.lineTo(lx + 6, ly - 24);
            ctx.closePath();
            ctx.fill();
            const by = 52 - Math.abs(Math.sin(t * 8)) * 18;
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(lx + 18, by, 5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(w / 2 + 22, 26, 98, 42, 7);
            ctx.fill();
            ctx.stroke();
            const liveLegOvr = customLegend
              ? computeLegendOverall(customLegend)
              : 99;
            const legTopTag = `★ YOU • ${liveLegOvr} OVR`;
            const legBotTag = customLegend
              ? sliceGraphemes(
                  `${customLegend.firstName} ${customLegend.lastName}`.trim() ||
                    'CUSTOM LEGEND',
                  14,
                )
              : 'CUSTOM LEGEND';
            ctx.fillStyle = '#fef08a';
            fitCanvasText(ctx, legTopTag, 88, 10, 8, '900');
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(legTopTag, w / 2 + 71, 40);
            ctx.fillStyle = '#34d399';
            fitCanvasText(ctx, legBotTag, 88, 8.5, 7, '900');
            ctx.fillText(legBotTag, w / 2 + 71, 56);
          } else if (modeId === 'SPONSORS_PRESS') {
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
              'HYPERSTREAM 8K • AEROSTRIKE • VOLTEDGE • SKYDYNATY',
              scrollX,
              16.5,
            );
            ctx.restore();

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
          } else if (modeId === 'WORLD_ATLAS') {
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
                {borderRadius: 2, borderColor: '#ffffff', borderWidth: 0.9},
              );
            });
          } else if (modeId === 'SOCIAL_FLEX') {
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

            const ringPulse = Math.max(8, 16 + Math.sin(t * 7) * 1.8);
            ctx.strokeStyle = '#22d3ee';
            ctx.lineWidth = 4.2;
            ctx.beginPath();
            ctx.arc(ringX, ringY, ringPulse, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.6;
            ctx.stroke();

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
          } else if (modeId === 'PASSPORT') {
            const cardFloat = Math.sin(t * 4) * 2.2;
            const px = w / 2 - 48;
            const py = 12 + cardFloat;
            const pw = 96;
            const ph = 70;

            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.roundRect(px, py, pw, ph, 8);
            ctx.fill();
            ctx.stroke();

            drawCountryFlagOnCanvas(
              ctx,
              club.countryCode,
              px + 8,
              py + 8,
              24,
              16,
              {borderRadius: 2.5, borderColor: '#ffffff', borderWidth: 0.9},
            );
            ctx.fillStyle = '#fef08a';
            fitCanvasText(ctx, 'SLOT #01/50', 54, 8.5, 7, '900');
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText('SLOT #01/50', px + 36, py + 16);

            ctx.fillStyle = '#064e3b';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.roundRect(px + 8, py + 29, pw - 16, 17, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = '#ffffff';
            fitCanvasText(ctx, 'MANAGER ID', pw - 22, 8.5, 7, '900');
            ctx.textAlign = 'center';
            ctx.fillText('MANAGER ID', w / 2, py + 37.5);

            const stampLift = Math.abs(Math.sin(t * 5)) * 3;
            ctx.fillStyle = '#fbbf24';
            ctx.strokeStyle = '#020617';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.roundRect(px + 12, py + 50 - stampLift, pw - 24, 14, 4);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#020617';
            fitCanvasText(ctx, `${club.baseOvr} OVR ★`, pw - 28, 8.5, 7, '900');
            ctx.fillText(`${club.baseOvr} OVR ★`, w / 2, py + 57 - stampLift);

            ctx.save();
            ctx.translate(42, 74);
            ctx.scale(1.38, 1.38);
            drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, 1, '', {
              hideNameplate: true,
              hideSpeechBubble: true,
            });
            ctx.restore();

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
          } else if (modeId === 'SET_PIECE_LAB') {
            // 17. SET-PIECE LAB: Stickman curving a golden free-kick around a 4-man wall
            drawMiniStick(48, 78, club.primaryColor, club.secondaryColor, 0, 'KICK');
            for (let wIdx = 0; wIdx < 4; wIdx++) {
              const jump = Math.max(0, Math.sin(t * 4.5)) * 7;
              drawMiniStick(120 + wIdx * 13, 76 - jump, '#334155', '#94a3b8', wIdx * 0.5, 'ARMS_UP');
            }
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.4;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(64, 72);
            ctx.quadraticCurveTo(135, 18, 212, 34);
            ctx.stroke();
            ctx.setLineDash([]);
            const p = (t * 0.9) % 1;
            const bx = (1 - p) * (1 - p) * 64 + 2 * (1 - p) * p * 135 + p * p * 212;
            const by = (1 - p) * (1 - p) * 72 + 2 * (1 - p) * p * 18 + p * p * 34;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(bx, by, 4.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.strokeRect(198, 22, 32, 46);
          } else if (modeId === 'AWARDS_GALA') {
            // 18. AWARDS & GALA: Red carpet + spinning Golden Ballon d'Or orb + tuxedo stickman
            ctx.fillStyle = '#7f1d1d';
            ctx.fillRect(0, 82, w, 24);
            drawMiniStick(84, 74, '#0f172a', '#fbbf24', 0, 'ARMS_UP');
            const orbY = 44 + Math.sin(t * 3.5) * 4;
            const grad = ctx.createRadialGradient(170, orbY - 4, 2, 170, orbY, 18);
            grad.addColorStop(0, '#fef08a');
            grad.addColorStop(0.7, '#f59e0b');
            grad.addColorStop(1, '#78350f');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(170, orbY, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.fillStyle = '#fef08a';
            fitCanvasText(ctx, 'BALLON D’OR GALA', 120, 9.5, 7.5, '900');
            ctx.textAlign = 'center';
            ctx.fillText('BALLON D’OR GALA', 170, 74);
          } else if (modeId === 'LOCKER_ROOM') {
            // 19. LOCKER ROOM & BEEF: Two rivals facing off + peacemaker spark
            drawMiniStick(72, 76, club.primaryColor, club.secondaryColor, 0, 'RUN');
            drawMiniStick(188, 76, club.awayColor, club.awaySecondaryColor, 2.2, 'RUN');
            const pulse = 1 + Math.sin(t * 6) * 0.14;
            ctx.save();
            ctx.translate(w / 2, 46);
            ctx.scale(pulse, pulse);
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(0, 0, 14, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#ffffff';
            ctx.font = '900 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('VS', 0, 1);
            ctx.restore();
          } else if (modeId === 'LEGEND_RELATIONS') {
            // 20. LEGEND RELATIONS: Stickman center + 4 animated relationship bars
            drawMiniStick(54, 76, club.primaryColor, club.secondaryColor, 0.5, 'ARMS_UP');
            const bars = [
              { label: 'BOSS', pct: 0.72 + Math.sin(t * 2) * 0.08, col: '#fbbf24' },
              { label: 'TEAM', pct: 0.68 + Math.cos(t * 2.2) * 0.08, col: '#10b981' },
              { label: 'FANS', pct: 0.82 + Math.sin(t * 1.8) * 0.06, col: '#38bdf8' },
              { label: 'LIFE', pct: 0.62 + Math.cos(t * 2.4) * 0.08, col: '#fb7185' },
            ];
            bars.forEach((b, idx) => {
              const by = 22 + idx * 18;
              ctx.fillStyle = '#0f172a';
              ctx.fillRect(102, by, 128, 11);
              ctx.fillStyle = b.col;
              ctx.fillRect(102, by, 128 * b.pct, 11);
              ctx.fillStyle = '#f8fafc';
              ctx.font = '900 8px sans-serif';
              ctx.textAlign = 'left';
              ctx.fillText(b.label, 106, by + 8);
            });
          } else {
            // Clean Crystal-Clear Cup Display Box + Twinkling Stars & Sparkles Outside Display Zone
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 32, 8, 64, 84, 8);
            ctx.fill();
            ctx.stroke();

            const velvetPlinth = ctx.createLinearGradient(
              w / 2 - 24,
              68,
              w / 2 + 24,
              90,
            );
            velvetPlinth.addColorStop(0, '#450a0a');
            velvetPlinth.addColorStop(0.5, '#991b1b');
            velvetPlinth.addColorStop(1, '#450a0a');
            ctx.fillStyle = velvetPlinth;
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(w / 2 - 24, 68, 48, 22, 4);
            ctx.fill();
            ctx.stroke();

            drawLuxuryTournamentCup(
              ctx,
              w / 2,
              68 + Math.sin(t * 4) * 1.2,
              0.94,
              'GWC',
              false,
              t,
              [club.primaryColor, club.secondaryColor],
            );

            drawExteriorCupShowcaseStars(ctx, w / 2 - 32, 8, 64, 76, t, {
              compact: true,
              primaryColor: '#fbbf24',
              secondaryColor: '#34d399',
            });

            drawMiniStick(
              46,
              76,
              club.primaryColor,
              club.secondaryColor,
              0,
              'ARMS_UP',
            );
            drawMiniStick(
              w - 46,
              76,
              club.awayColor,
              club.primaryColor,
              1.4,
              'ARMS_UP',
            );
          }

          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(renderPreview);
    };
    rafId = requestAnimationFrame(renderPreview);
    return () => cancelAnimationFrame(rafId);
  }, [club, customLegend, equippedStadiumId, mascotState, modeId, sizeRef]);

  return (
    <div
      ref={containerRef}
      className={`flex-1 min-h-0 w-full overflow-hidden rounded-md border border-slate-800/90 bg-slate-950 relative shadow-inner ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  );
}

/**
 * Live 60 FPS Pre-Match Tunnel Walkout & Head-to-Head Tactical Clash Stage (`PreMatchHeadToHeadClashStageCanvas`).
 * Showcases Home Coach + Custom Legend/Captain + Equipped Mascot + Waving Flag vs.
 * Opponent Coach + Captain + Rival Mascot + Waving Flag, Championship Silverware on Plinth,
 * crackling Tactical Counter Clash Bolt, and Spinning Match Ball before Kickoff!
 */
export function PreMatchHeadToHeadClashStageCanvas({
  report,
  userClub,
  opponentClub,
  mascotState,
  customLegend,
  coachArchetypeOverride,
  activeTournamentId,
  compact = false,
}: {
  report: PreMatchBattleReport;
  userClub: ClubData;
  opponentClub: ClubData;
  mascotState?: ClubMascotState;
  customLegend?: CustomLegendProfile;
  coachArchetypeOverride?: CoachArchetype;
  activeTournamentId?: WorldTournamentId;
  compact?: boolean;
}) {
  const {t: ui} = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(
    containerRef,
    1280,
    compact ? 170 : 360,
  );

  useEffect(() => {
    let rafId = 0;
    const homeMascot = getClubMascotSpec(
      mascotState?.activeMascotId ||
        getDefaultMascotForCountry(userClub.countryCode),
    );
    const awayMascot = getClubMascotSpec(
      getDefaultMascotForCountry(opponentClub.countryCode),
    );
    const tourneyId =
      activeTournamentId || userClub.tournamentId || 'GWC';

    const renderClashStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            compact ? 215 : 350,
            compact ? 760 : 940,
          );
          const t = nowMs * 0.001;
          const cx = w * 0.5;
          const groundY = h - (compact ? 54 : 72);
          const labelTopY = groundY + (compact ? 26 : 36);

          // 1. Split Night Stadium Tunnel Backdrop (Home Club Primary vs Rival Primary)
          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          const leftGlow = ctx.createLinearGradient(0, 0, cx, groundY);
          leftGlow.addColorStop(0, `${userClub.primaryColor}48`);
          leftGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.fillStyle = leftGlow;
          ctx.fillRect(0, 0, cx, groundY);

          const rightGlow = ctx.createLinearGradient(w, 0, cx, groundY);
          rightGlow.addColorStop(0, `${opponentClub.primaryColor}48`);
          rightGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.fillStyle = rightGlow;
          ctx.fillRect(cx, 0, cx, groundY);

          // Sweeping Floodlights
          [w * 0.16, cx, w * 0.84].forEach((lx, idx) => {
            const sway = Math.sin(t * 2.2 + idx) * 26;
            const beam = ctx.createLinearGradient(lx, 0, lx + sway, groundY);
            beam.addColorStop(
              0,
              idx === 1
                ? 'rgba(251, 191, 36, 0.28)'
                : 'rgba(16, 185, 129, 0.20)',
            );
            beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(lx - 16, 0);
            ctx.lineTo(lx + 16, 0);
            ctx.lineTo(lx + sway + 95, groundY);
            ctx.lineTo(lx + sway - 95, groundY);
            ctx.closePath();
            ctx.fill();
          });

          // Stadium Walkout Tunnel Archway in Center
          const archRx = compact ? 92 : 132;
          const archTopY = compact ? 38 : 54;
          ctx.save();
          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(cx - archRx, groundY);
          ctx.lineTo(cx - archRx, archTopY + 34);
          ctx.quadraticCurveTo(cx, archTopY - 22, cx + archRx, archTopY + 34);
          ctx.lineTo(cx + archRx, groundY);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();

          // Mowed Pitch Turf Floor
          for (let i = 0; i < 20; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 20) * i, groundY, w / 20 + 1, h - groundY);
          }
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(0, groundY);
          ctx.lineTo(w, groundY);
          ctx.stroke();

          // Top Headline Pill
          const hdrW = Math.min(w - 48, 620);
          ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(cx - hdrW / 2, 8, hdrW, compact ? 26 : 34, 8);
          ctx.fill();
          ctx.stroke();
          drawWrappedOutlinedLabel(
            ctx,
            `⚔️ ${ui.clashStageHeadline} • ${report.modifiers.homeEffectiveBattleOvr} vs ${report.modifiers.awayEffectiveBattleOvr} OVR`,
            cx,
            compact ? 12 : 14,
            hdrW - 24,
            compact ? 9.6 : 11,
            '#FFFFFF',
            1,
          );

          // Center Championship Trophy Pedestal & Crackling Clash Energy
          ctx.fillStyle = '#1e293b';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(cx - 44, groundY - 28, 88, 28, 6);
          ctx.fill();
          ctx.stroke();

          drawLuxuryTournamentCup(
            ctx,
            cx,
            groundY - 29 + Math.sin(t * 3.8) * 1.8,
            compact ? 1.35 : 1.95,
            tourneyId,
            false,
            t,
            [userClub.primaryColor, userClub.secondaryColor],
          );

          // Crackling Lightning Bolt above Trophy
          const isAdv = report.modifiers.homeTacticalBridgeMult >= 1.06;
          const isDisadv = report.modifiers.homeTacticalBridgeMult <= 0.95;
          ctx.save();
          ctx.strokeStyle = isAdv
            ? '#34d399'
            : isDisadv
              ? '#fb7185'
              : '#fbbf24';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(cx - 52, groundY - 46);
          ctx.lineTo(cx - 18, groundY - 62 + Math.sin(t * 18) * 3);
          ctx.moveTo(cx + 52, groundY - 46);
          ctx.lineTo(cx + 18, groundY - 62 - Math.cos(t * 18) * 3);
          ctx.stroke();
          ctx.restore();

          // Spinning Match Ball in Foreground Center
          drawMatchBallCanvas(
            ctx,
            cx,
            groundY - 8 - Math.abs(Math.sin(t * 5.2)) * 10,
            compact ? 7.5 : 9.5,
            t * 10,
            MATCH_BALL_CATALOG[0],
            0,
            0,
          );

          const verdictPill = isAdv
            ? `🔥 ${ui.tacticalEdge} (${report.modifiers.homeTacticalBridgeMult.toFixed(2)}x)`
            : isDisadv
              ? `⚠️ ${ui.counteredAlert} (${report.modifiers.homeTacticalBridgeMult.toFixed(2)}x)`
              : `⚖️ ${ui.balancedClash} (${report.modifiers.homeTacticalBridgeMult.toFixed(2)}x)`;
          drawWrappedOutlinedLabel(
            ctx,
            verdictPill,
            cx,
            labelTopY,
            w * 0.24,
            compact ? 9.5 : 10.8,
            isAdv ? '#A7F3D0' : '#FEF08A',
            2,
          );

          // Waving Flag Helper
          const drawSideFlag = (poleX: number, code: string, phase: number) => {
            const topY = compact ? 42 : 58;
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(poleX, groundY);
            ctx.lineTo(poleX, topY);
            ctx.stroke();
            const fw = compact ? 44 : 56;
            const fh = compact ? 28 : 36;
            const wave = Math.sin(t * 5.5 + phase) * 2.5;
            drawCountryFlagOnCanvas(
              ctx,
              code,
              poleX < cx ? poleX + 2 : poleX - fw - 2,
              topY + 4 + wave,
              fw,
              fh,
              {borderRadius: 3, borderColor: '#ffffff', borderWidth: 1.2},
            );
          };

          drawSideFlag(26, userClub.countryCode, 0);
          drawSideFlag(w - 26, opponentClub.countryCode, 1.4);

          const unitScale = compact ? 1.42 : 1.96;

          // LEFT (HOME): Mascot + Head Coach + Legend/Captain #10
          const homeMascX = w * 0.12;
          const homeCoachX = w * 0.23;
          const homeCapX = w * 0.35;
          const homeMascotLv = mascotState?.level || 6;
          const homeMascotEvo = getMascotEvolutionStage(homeMascotLv).scaleMult;

          ctx.save();
          ctx.translate(
            homeMascX,
            groundY - Math.round(24 * homeMascotEvo * (unitScale * 0.86)),
          );
          ctx.scale(unitScale * 0.86, unitScale * 0.86);
          drawClubMascotCanvas(ctx, 0, 0, homeMascot, homeMascotLv, t, true);
          ctx.restore();

          ctx.save();
          ctx.translate(homeCoachX, groundY - Math.round(26 * unitScale));
          ctx.scale(unitScale, unitScale);
          drawStickmanCoachCanvas(ctx, 0, 0, userClub, 'SHOUTING', t, 1, '', {
            hideNameplate: true,
            hideSpeechBubble: true,
            archetypeOverride: coachArchetypeOverride,
          });
          ctx.restore();

          const legShort = customLegend
            ? sliceGraphemes(
                `${customLegend.firstName} ${customLegend.lastName}`.trim(),
                14,
              )
            : userClub.code;
          drawMatchStickmanPlayer(ctx, {
            x: homeCapX,
            y: groundY - 13,
            vx: 18,
            animTime: t,
            countryCode: userClub.countryCode,
            kitVariant: 'HOME',
            shirtNumber: customLegend?.shirtNumber || 10,
            displayName: legShort,
            positionLabel: '★ YOU',
            isCustomLegend: true,
            poseOverride: Math.sin(t * 4.2) > 0 ? 'CELEBRATE' : 'KICK',
            scale: unitScale,
            hideLabel: true,
          });

          drawWrappedOutlinedLabel(
            ctx,
            `★ ${userClub.name} (${report.modifiers.homeEffectiveBattleOvr} OVR)`,
            homeCoachX + 18,
            labelTopY,
            w * 0.34,
            compact ? 9.5 : 11,
            '#FFFFFF',
            2,
          );

          // RIGHT (AWAY): Captain #9 + Rival Head Coach + Rival Mascot
          const awayCapX = w * 0.65;
          const awayCoachX = w * 0.77;
          const awayMascX = w * 0.88;
          const awayKitVar =
            opponentClub.primaryColor === userClub.primaryColor
              ? 'AWAY'
              : 'HOME';

          drawMatchStickmanPlayer(ctx, {
            x: awayCapX,
            y: groundY - 13,
            vx: -18,
            animTime: t + 0.6,
            countryCode: opponentClub.countryCode,
            kitVariant: awayKitVar,
            shirtNumber: 9,
            displayName: opponentClub.code,
            positionLabel: 'RIVAL',
            poseOverride: Math.cos(t * 4.2) > 0 ? 'CHEST_TRAP' : 'KICK',
            scale: unitScale,
            hideLabel: true,
          });

          ctx.save();
          ctx.translate(awayCoachX, groundY - Math.round(26 * unitScale));
          ctx.scale(unitScale, unitScale);
          drawStickmanCoachCanvas(
            ctx,
            0,
            0,
            opponentClub,
            'POINTING',
            t + 0.5,
            -1,
            '',
            {hideNameplate: true, hideSpeechBubble: true},
          );
          ctx.restore();

          ctx.save();
          ctx.translate(awayMascX, groundY - Math.round(26 * (unitScale * 0.84)));
          ctx.scale(-unitScale * 0.84, unitScale * 0.84);
          drawClubMascotCanvas(ctx, 0, 0, awayMascot, 5, t + 0.4, true);
          ctx.restore();

          drawWrappedOutlinedLabel(
            ctx,
            `⚔️ ${opponentClub.name} (${report.modifiers.awayEffectiveBattleOvr} OVR)`,
            awayCoachX - 18,
            labelTopY,
            w * 0.34,
            compact ? 9.5 : 11,
            '#FFFFFF',
            2,
          );
        }
      }
      rafId = requestAnimationFrame(renderClashStage);
    };
    rafId = requestAnimationFrame(renderClashStage);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeTournamentId,
    coachArchetypeOverride,
    compact,
    customLegend,
    mascotState,
    opponentClub,
    report.modifiers.awayEffectiveBattleOvr,
    report.modifiers.homeEffectiveBattleOvr,
    report.modifiers.homeTacticalBridgeMult,
    sizeRef,
    ui.balancedClash,
    ui.clashStageHeadline,
    ui.counteredAlert,
    ui.tacticalEdge,
    userClub,
  ]);

  if (compact) {
    return (
      <div
        ref={containerRef}
        className="w-full h-[126px] sm:h-[144px] shrink-0 rounded-xl border border-emerald-500/45 bg-slate-950 overflow-hidden relative shadow-xl">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    );
  }

  return (
    <ModeLivePreviewFrame containerRef={containerRef} className="flex-1 h-auto min-h-[250px] max-h-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

// ============================================================================
// 04. TRANSFERS & YOUTH — FULL-WIDESCREEN LIVE SCOUTING & SIGNING STAGE
// ============================================================================

export function TransferScoutStageCanvas({
  target,
  compareStarter,
  userClub,
  deckMode,
  youthLabLevel = 1,
}: {
  target: SquadPlayer | null;
  compareStarter?: SquadPlayer;
  userClub: ClubData;
  deckMode: 'WONDERKIDS' | 'GLOBAL_MARKET';
  youthLabLevel?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 360);

  useEffect(() => {
    let rafId = 0;
    const renderScoutStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            365,
            880,
          );
          const t = nowMs * 0.001;
          const groundY = h - 74;
          const labelTopY = groundY + 36;
          const cx = w * 0.5;

          // 1. Edge-to-Edge Night Stadium Scouting Sky & Floodlight Cones
          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, '#020617');
          sky.addColorStop(0.6, '#091526');
          sky.addColorStop(1, '#052e16');
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          // Floodlight beams spanning full width
          [w * 0.18, cx, w * 0.82].forEach((lx, idx) => {
            const sway = Math.sin(t * 2 + idx) * 32;
            const beam = ctx.createLinearGradient(lx, 0, lx + sway, groundY);
            beam.addColorStop(
              0,
              idx === 1
                ? 'rgba(251, 191, 36, 0.30)'
                : 'rgba(16, 185, 129, 0.24)',
            );
            beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(lx - 18, 0);
            ctx.lineTo(lx + 18, 0);
            ctx.lineTo(lx + sway + 115, groundY);
            ctx.lineTo(lx + sway - 115, groundY);
            ctx.closePath();
            ctx.fill();
          });

          // Subtle radar rings behind center prospect
          ctx.save();
          ctx.strokeStyle = 'rgba(16, 185, 129, 0.16)';
          ctx.lineWidth = 1.5;
          [85, 145, 205].forEach((rad) => {
            ctx.beginPath();
            ctx.arc(cx - 20, groundY - 72, rad, Math.PI, 0);
            ctx.stroke();
          });
          ctx.restore();

          // Mowed Pitch Turf across 100% of width
          const stripeCount = 20;
          const sw = w / stripeCount;
          for (let i = 0; i < stripeCount; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect(i * sw, groundY, sw + 1, h - groundY);
          }
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(0, groundY);
          ctx.lineTo(w, groundY);
          ctx.stroke();

          if (!target) {
            drawOutlinedWhiteText(
              ctx,
              '🔭 NO PLAYERS MATCH FILTER — RESET FILTER ABOVE TO SCOUT!',
              cx,
              h * 0.48,
              15,
              4,
            );
            rafId = requestAnimationFrame(renderScoutStage);
            return;
          }

          const targetCountry = target.nationalityCode || userClub.countryCode;
          const regionSpec = target.scoutingRegion
            ? YOUTH_SCOUTING_REGIONS.find((r) => r.id === target.scoutingRegion)
            : undefined;

          // Top Stage Scouting Header Pill
          const hdrW = Math.min(580, w - 60);
          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = deckMode === 'WONDERKIDS' ? '#10b981' : '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(cx - hdrW / 2, 10, hdrW, 38, 9);
          ctx.fill();
          ctx.stroke();
          drawWrappedOutlinedLabel(
            ctx,
            deckMode === 'WONDERKIDS'
              ? `🌱 YOUTH LAB LV.${youthLabLevel}/5 • ${regionSpec?.name.toUpperCase() || 'GLOBAL ACADEMY'} • AGE ${target.age}`
              : `🌍 GLOBAL SCOUTING SHOWCASE • [${target.position}] ${target.fullName.toUpperCase()} (${target.rating} OVR)`,
            cx,
            15,
            hdrW - 28,
            11,
            '#FFFFFF',
            2,
          );

          // 2. LEFT ZONE: Chief Scout & Head Coach Analyzing Target with Brass Telescope
          const scoutX = Math.max(115, w * 0.14);
          ctx.save();
          ctx.translate(scoutX, groundY - 57);
          ctx.scale(2.15, 2.15);
          drawStickmanCoachCanvas(ctx, 0, 0, userClub, 'POINTING', t, 1, '', {
            hideNameplate: true,
            hideSpeechBubble: true,
            archetypeOverride: 'belted_field_safari',
          });
          ctx.restore();

          // Scouting Spotlight Cone from Scout toward Target
          ctx.fillStyle = 'rgba(251, 191, 36, 0.12)';
          ctx.beginPath();
          ctx.moveTo(scoutX + 30, groundY - 90);
          ctx.lineTo(w * 0.44 - 50, 70);
          ctx.lineTo(w * 0.44 - 50, groundY - 8);
          ctx.closePath();
          ctx.fill();

          drawWrappedOutlinedLabel(
            ctx,
            `🔭 CHIEF SCOUT • ${userClub.code}`,
            scoutX,
            labelTopY,
            w * 0.2,
            11,
            '#FFFFFF',
            2,
          );

          // Waving Target Nationality Flag Mast beside Center Stage
          const heroX = w * 0.44;
          const mastX = heroX - 118;
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(mastX, groundY);
          ctx.lineTo(mastX, 74);
          ctx.stroke();
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(mastX, 71, 4, 0, Math.PI * 2);
          ctx.fill();
          for (let s = 0; s < 6; s++) {
            const wy = Math.sin(t * 5.6 + s * 0.7) * (1.6 + s * 0.6);
            ctx.save();
            ctx.beginPath();
            ctx.rect(mastX + 2 + s * 10, 76 + wy - 3, 10.8, 46);
            ctx.clip();
            drawCountryFlagOnCanvas(ctx, targetCountry, mastX + 2, 76 + wy, 60, 40, {
              borderColor: '#ffffff',
              borderWidth: 1.2,
            });
            ctx.restore();
          }

          // 3. CENTER HERO ZONE: 2.32x Target Star / Wonderkid Performing Live Positional Skills!
          ctx.fillStyle = 'rgba(16, 185, 129, 0.18)';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.ellipse(heroX, groundY - 6, 92, 11, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          const pos = target.position;
          const poseNow =
            pos === 'GK'
              ? Math.sin(t * 3.4) > 0.45
                ? 'GK_DIVE'
                : 'CELEBRATE'
              : pos === 'DEF'
                ? Math.sin(t * 3.8) > 0.55
                  ? 'SLIDE'
                  : 'HEADER'
                : Math.sin(t * 4.4) > 0.25
                  ? 'KICK'
                  : 'RUN';

          drawMatchStickmanPlayer(ctx, {
            x: heroX,
            y: groundY - 16,
            vx: 20,
            animTime: t * 0.95,
            countryCode: targetCountry,
            kitVariant: 'HOME',
            shirtNumber: target.shirtNumber || (pos === 'GK' ? 1 : pos === 'DEF' ? 4 : pos === 'MID' ? 8 : 9),
            displayName: target.shortName || target.fullName,
            positionLabel: pos,
            isGK: pos === 'GK',
            isBallOwner: true,
            poseOverride: poseNow,
            scale: 2.32,
            hideLabel: true,
          });

          const ballBounceY =
            groundY - 42 - Math.abs(Math.sin(t * 6.4)) * 42;
          drawMatchBallCanvas(
            ctx,
            heroX + 34,
            ballBounceY,
            10.5,
            t * 12,
            MATCH_BALL_CATALOG[deckMode === 'WONDERKIDS' ? 1 : 3] ||
              MATCH_BALL_CATALOG[0],
            180,
            -60,
          );

          drawWrappedOutlinedLabel(
            ctx,
            `[${targetCountry}] ${target.fullName.toUpperCase()} • ${target.rating} OVR ➔ 🚀 ${target.potential || target.rating + 5} POT`,
            heroX,
            labelTopY,
            w * 0.28,
            11.2,
            '#FFFFFF',
            2,
          );

          // 4. RIGHT ZONE: Holographic Contract & Side-by-Side Comparison vs Current Club Starter
          const cardW = Math.min(305, Math.max(245, w * 0.27));
          const cardX = w - cardW - 20;
          const cardY = 56;
          const cardH = groundY - 66;

          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(cardX, cardY, cardW, cardH, 12);
          ctx.fill();
          ctx.stroke();

          drawWrappedOutlinedLabel(
            ctx,
            `📋 SCOUT TELEMETRY (${target.creditCost.toLocaleString()} CR)`,
            cardX + cardW / 2,
            cardY + 11,
            cardW - 18,
            11,
            '#FFFFFF',
            1,
          );

          const attrs = [
            {lbl: 'PACE', val: target.pace, cmp: compareStarter?.pace || 75, col: '#34d399'},
            {lbl: 'PASS', val: target.passing, cmp: compareStarter?.passing || 75, col: '#38bdf8'},
            {lbl: 'SHOT', val: target.shooting, cmp: compareStarter?.shooting || 75, col: '#fbbf24'},
            {lbl: 'TACK', val: target.tackling, cmp: compareStarter?.tackling || 75, col: '#a855f7'},
          ];

          attrs.forEach((at, idx) => {
            const ry = cardY + 42 + idx * 36;
            const barMaxW = cardW - 115;
            const diff = at.val - at.cmp;
            const diffStr = diff >= 0 ? `+${diff}` : `${diff}`;

            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            ctx.roundRect(cardX + 64, ry, barMaxW, 13, 5);
            ctx.fill();

            ctx.fillStyle = at.col;
            ctx.beginPath();
            ctx.roundRect(
              cardX + 64,
              ry,
              Math.max(8, (barMaxW * Math.min(99, at.val)) / 99),
              13,
              5,
            );
            ctx.fill();

            drawOutlinedWhiteText(ctx, at.lbl, cardX + 34, ry + 6.5, 10, 3);
            drawOutlinedWhiteText(
              ctx,
              `${at.val} (${diffStr})`,
              cardX + cardW - 28,
              ry + 6.5,
              10,
              3,
            );
          });

          if (compareStarter) {
            drawWrappedOutlinedLabel(
              ctx,
              `VS STARTER #${compareStarter.shirtNumber} ${compareStarter.shortName.toUpperCase()} • ${compareStarter.rating} OVR`,
              cardX + cardW / 2,
              labelTopY,
              cardW - 8,
              10.5,
              '#FFFFFF',
              2,
            );
          }
        }
      }
      rafId = requestAnimationFrame(renderScoutStage);
    };
    rafId = requestAnimationFrame(renderScoutStage);
    return () => cancelAnimationFrame(rafId);
  }, [compareStarter, deckMode, sizeRef, target, userClub, youthLabLevel]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

// ============================================================================
// 09. TOURNAMENT — FULL-WIDESCREEN LIVE TOURNAMENT BRACKET & TROPHY STAGE
// ============================================================================

export function TournamentBracketStageCanvas({
  tournamentRun,
  spec,
  userClub,
  nextOpponent,
  championClub,
  topScorerName,
  topScorerGoals = 0,
}: {
  tournamentRun: TournamentRunState;
  spec: WorldTournamentSpec;
  userClub: ClubData;
  nextOpponent: ClubData | null;
  championClub: ClubData | null;
  topScorerName?: string;
  topScorerGoals?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 360);

  useEffect(() => {
    let rafId = 0;
    const renderTourneyStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            365,
            880,
          );
          const t = nowMs * 0.001;
          const groundY = h - 74;
          const labelTopY = groundY + 36;
          const cx = w / 2;

          // 1. Edge-to-Edge Broadcast Gala Sky & Spotlights
          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, '#020617');
          sky.addColorStop(0.55, '#091428');
          sky.addColorStop(1, '#0f172a');
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          [w * 0.18, w * 0.82].forEach((lx, idx) => {
            const sway = Math.sin(t * 1.9 + idx) * 26;
            const beam = ctx.createLinearGradient(lx, 0, lx + sway, groundY);
            beam.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
            beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(lx - 18, 0);
            ctx.lineTo(lx + 18, 0);
            ctx.lineTo(lx + sway + 105, groundY);
            ctx.lineTo(lx + sway - 105, groundY);
            ctx.closePath();
            ctx.fill();
          });

          // Celebratory fireworks strictly on outer flanks if Champion crowned (never behind/over cup!)
          if (championClub) {
            [w * 0.2, w * 0.8].forEach((fx, fi) => {
              const prog = (t * 0.8 + fi * 0.33) % 1;
              const rad = 10 + prog * 44;
              ctx.save();
              ctx.globalAlpha = Math.max(0, 0.9 * (1 - prog));
              ctx.strokeStyle = fi % 2 === 0 ? '#fbbf24' : '#10b981';
              ctx.lineWidth = 2.6;
              for (let r = 0; r < 12; r++) {
                const a = (r / 12) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(fx + Math.cos(a) * (rad * 0.3), 68 + Math.sin(a) * (rad * 0.3));
                ctx.lineTo(fx + Math.cos(a) * rad, 68 + Math.sin(a) * rad);
                ctx.stroke();
              }
              ctx.restore();
            });
          }

          // Stage Floor
          ctx.fillStyle = '#090d16';
          ctx.fillRect(0, groundY, w, h - groundY);
          ctx.strokeStyle = spec.accentColor || '#fbbf24';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(0, groundY);
          ctx.lineTo(w, groundY);
          ctx.stroke();

          // 2. Top Stage Progression Path Pill Bar (Group/League -> R32 -> R16 -> QF -> SF -> Final)
          const stagesList: Array<{id: string; label: string}> = [];
          if (spec.structureType === 'PURE_LEAGUE') {
            stagesList.push({
              id: 'GROUP_STAGE',
              label: `LEAGUE MD ${tournamentRun.currentGroupMatchday}/${tournamentRun.totalGroupMatchdays}`,
            });
            stagesList.push({id: 'TOURNAMENT_COMPLETE', label: '🏆 TITLE CROWN'});
          } else {
            if (spec.groupCount > 0) {
              stagesList.push({
                id: 'GROUP_STAGE',
                label:
                  spec.structureType === 'SWISS_LEAGUE_AND_KNOCKOUT'
                    ? `SWISS MD ${tournamentRun.currentGroupMatchday}/${tournamentRun.totalGroupMatchdays}`
                    : `GROUPS (${spec.groupCount})`,
              });
            }
            spec.knockoutStages.forEach((ks) => {
              stagesList.push({
                id: ks,
                label:
                  ks === 'ROUND_OF_32'
                    ? 'R32'
                    : ks === 'ROUND_OF_16'
                      ? 'R16'
                      : ks === 'QUARTER_FINAL'
                        ? 'QF'
                        : ks === 'SEMI_FINAL'
                          ? 'SF'
                          : '🏆 FINAL',
              });
            });
          }

          const stepSpan = Math.min(138, (w - 140) / Math.max(1, stagesList.length));
          const startX = cx - ((stagesList.length - 1) * stepSpan) / 2;
          stagesList.forEach((st, idx) => {
            const sx = startX + idx * stepSpan;
            const sy = 28;
            const isCurrent = tournamentRun.phase === st.id;
            if (idx < stagesList.length - 1) {
              ctx.strokeStyle = '#334155';
              ctx.lineWidth = 2.5;
              ctx.beginPath();
              ctx.moveTo(sx + 44, sy);
              ctx.lineTo(sx + stepSpan - 44, sy);
              ctx.stroke();
            }
            ctx.fillStyle = isCurrent ? '#f59e0b' : '#0f172a';
            ctx.strokeStyle = isCurrent ? '#ffffff' : '#10b981';
            ctx.lineWidth = isCurrent ? 2.5 : 1.6;
            ctx.beginPath();
            ctx.roundRect(sx - 48, sy - 13, 96, 26, 7);
            ctx.fill();
            ctx.stroke();
            drawOutlinedWhiteText(ctx, st.label, sx, sy, 9.8, 3);
          });

          // 3. CENTER PEDESTAL: Luxury Multi-Step Velvet-Top Championship Podium & Bespoke Silverware (`2.42x` Scale!)
          // Subtle Glass Stage Floor Reflection underneath Podium
          const floorRefl = ctx.createRadialGradient(
            cx,
            groundY + 12,
            8,
            cx,
            groundY + 12,
            132,
          );
          floorRefl.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
          floorRefl.addColorStop(0.55, 'rgba(16, 185, 129, 0.10)');
          floorRefl.addColorStop(1, 'rgba(2, 6, 23, 0)');
          ctx.fillStyle = floorRefl;
          ctx.beginPath();
          ctx.ellipse(cx, groundY + 12, 132, 16, 0, 0, Math.PI * 2);
          ctx.fill();

          // Multi-step Obsidian & Brushed-Gold Championship Plinth with Crimson Velvet Cushion Top
          const plinthGrad = ctx.createLinearGradient(
            cx - 122,
            groundY - 64,
            cx + 122,
            groundY,
          );
          plinthGrad.addColorStop(0, '#090d16');
          plinthGrad.addColorStop(0.28, '#1e293b');
          plinthGrad.addColorStop(0.5, '#0f172a');
          plinthGrad.addColorStop(0.72, '#1e293b');
          plinthGrad.addColorStop(1, '#090d16');
          ctx.fillStyle = plinthGrad;
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.roundRect(cx - 126, groundY - 12, 252, 12, 4);
          ctx.fill();
          ctx.stroke();

          ctx.beginPath();
          ctx.roundRect(cx - 116, groundY - 64, 232, 54, 9);
          ctx.fill();
          ctx.stroke();

          // Crimson Velvet Top Cushion
          const velvetTop = ctx.createLinearGradient(
            cx - 94,
            groundY - 70,
            cx + 94,
            groundY - 62,
          );
          velvetTop.addColorStop(0, '#7f1d1d');
          velvetTop.addColorStop(0.5, '#dc2626');
          velvetTop.addColorStop(1, '#7f1d1d');
          ctx.fillStyle = velvetTop;
          ctx.strokeStyle = '#fde047';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(cx - 94, groundY - 70, 188, 8, 4);
          ctx.fill();
          ctx.stroke();

          // Clean Framed Cup Display Showcase Box (100% Unobstructed Interior)
          const tourneyBoxW = 196;
          const tourneyBoxY = 54;
          const tourneyBoxH = groundY - 62 - tourneyBoxY;
          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = spec.accentColor || '#fbbf24';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.roundRect(cx - tourneyBoxW / 2, tourneyBoxY, tourneyBoxW, tourneyBoxH, 12);
          ctx.fill();
          ctx.stroke();

          drawLuxuryTournamentCup(
            ctx,
            cx,
            groundY - 70 + Math.sin(t * 3.4) * 2.0,
            2.42,
            spec.id,
            false,
            t,
            [userClub.primaryColor, userClub.secondaryColor],
          );

          // Twinkling Stars & Sparkles Strictly Outside the Cup Display Zone!
          drawExteriorCupShowcaseStars(
            ctx,
            cx - 126,
            tourneyBoxY,
            252,
            groundY - tourneyBoxY - 4,
            t,
            {
              primaryColor: '#fbbf24',
              secondaryColor: spec.accentColor || '#34d399',
            },
          );

          drawWrappedOutlinedLabel(
            ctx,
            `${spec.shortName.toUpperCase()}`,
            cx,
            groundY - 58,
            216,
            10.5,
            '#FFFFFF',
            2,
          );
          drawWrappedOutlinedLabel(
            ctx,
            `PRIZE: +${spec.prizeCredits.toLocaleString()} CR`,
            cx,
            groundY - 25,
            216,
            10.5,
            '#FEF08A',
            1,
          );
          if (topScorerName) {
            drawWrappedOutlinedLabel(
              ctx,
              `👟 GOLDEN BOOT • ${topScorerName.toUpperCase()} (${topScorerGoals}G)`,
              cx,
              labelTopY,
              w * 0.28,
              10.5,
              '#FFFFFF',
              2,
            );
          }

          // 4. LEFT ZONE: User Club Captain + Waving National Flag
          const homeX = Math.max(145, w * 0.18);
          drawCountryFlagOnCanvas(ctx, userClub.countryCode, homeX - 104, 76, 56, 36, {
            borderRadius: 4,
            borderColor: '#10b981',
            borderWidth: 2,
          });
          drawMatchStickmanPlayer(ctx, {
            x: homeX,
            y: groundY - 15,
            vx: 14,
            animTime: t * 0.9,
            countryCode: userClub.countryCode,
            kitVariant: 'HOME',
            shirtNumber: 10,
            displayName: userClub.code,
            positionLabel: '★ YOU',
            isCustomLegend: true,
            poseOverride:
              tournamentRun.userStatus === 'CHAMPION' ? 'CELEBRATE' : 'CHEST_TRAP',
            scale: 2.12,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            `★ ${userClub.name.toUpperCase()} • ${userClub.baseOvr} OVR`,
            homeX,
            labelTopY,
            w * 0.24,
            11.2,
            '#FFFFFF',
            2,
          );

          // 5. RIGHT ZONE: Next Scheduled Opponent OR Crowned Champion!
          const rivalClub =
            championClub ||
            nextOpponent ||
            findClubById(userClub.id === 'c01' ? 'c02' : 'c01');
          const awayX = Math.min(w - 145, w * 0.82);
          drawCountryFlagOnCanvas(ctx, rivalClub.countryCode, awayX + 48, 76, 56, 36, {
            borderRadius: 4,
            borderColor: '#fbbf24',
            borderWidth: 2,
          });
          drawMatchStickmanPlayer(ctx, {
            x: awayX,
            y: groundY - 15,
            vx: -14,
            animTime: t * 0.9 + 0.6,
            countryCode: rivalClub.countryCode,
            kitVariant:
              rivalClub.primaryColor === userClub.primaryColor ? 'AWAY' : 'HOME',
            shirtNumber: 9,
            displayName: rivalClub.code,
            positionLabel: championClub ? 'CHAMP' : 'RIVAL',
            poseOverride: championClub ? 'CELEBRATE' : 'KICK',
            scale: 2.12,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            championClub
              ? `👑 CHAMPION • ${rivalClub.name.toUpperCase()}`
              : `⚔️ NEXT FOE • ${rivalClub.name.toUpperCase()} (${rivalClub.baseOvr} OVR)`,
            awayX,
            labelTopY,
            w * 0.24,
            11.2,
            '#FFFFFF',
            2,
          );
        }
      }
      rafId = requestAnimationFrame(renderTourneyStage);
    };
    rafId = requestAnimationFrame(renderTourneyStage);
    return () => cancelAnimationFrame(rafId);
  }, [
    championClub,
    nextOpponent,
    sizeRef,
    spec,
    topScorerGoals,
    topScorerName,
    tournamentRun,
    userClub,
  ]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export interface AuthenticTournamentHubPanelProps {
  tournamentRun: TournamentRunState;
  userClub: ClubData;
  userSquad: SquadPlayer[];
  dynastyScore: number;
  shieldImgSrc: string;
  onSelectTournament: (tournamentId: WorldTournamentId) => void;
  onStartNewCampaign: () => void;
  onSimulateRemainder: () => void;
  onKickOffMatch: () => void;
}

type TournamentHubSubView =
  | 'STANDINGS'
  | 'KNOCKOUT_OR_FIXTURES'
  | 'GOLDEN_BOOT_RULES'
  | 'BENCHMARKS';

/**
 * Unified 3-Tier `09. Tournament` Hub:
 *  - Row 1 (`h-12`): `◀ PREV CUP` | Competition `<select>` + 4 Sub-Views | `NEXT CUP ▶`
 *  - Row 2 (`46dvh`): Universal Fixed `<ModeLivePreviewFrame>` (`TournamentBracketStageCanvas`)
 *  - Row 3: Focused 1-Chunk-at-a-Time Bottom Action Deck with `◀` / `▶` arrows (Zero Scroll!)
 */
export function AuthenticTournamentHubPanel({
  tournamentRun,
  userClub,
  userSquad,
  dynastyScore,
  shieldImgSrc,
  onSelectTournament,
  onStartNewCampaign,
  onSimulateRemainder,
  onKickOffMatch,
}: AuthenticTournamentHubPanelProps) {
  const spec = useMemo(
    () => getTournamentSpec(tournamentRun.tournamentId),
    [tournamentRun.tournamentId],
  );

  const hasGroups = tournamentRun.groups.length > 0;
  const hasKnockout = tournamentRun.knockoutRounds.length > 0;
  const isMultiGroup = tournamentRun.groups.length > 1;

  const [subView, setSubView] = useState<TournamentHubSubView>(() =>
    hasGroups ? 'STANDINGS' : 'KNOCKOUT_OR_FIXTURES',
  );
  const [selectedGroupId, setSelectedGroupId] = useState<string>(
    tournamentRun.userGroupId || tournamentRun.groups[0]?.id || 'A',
  );
  const [showBestThirdTable, setShowBestThirdTable] = useState<boolean>(false);
  const [tablePage, setTablePage] = useState<number>(0);

  const [selectedKoStage, setSelectedKoStage] = useState<TournamentStageId>(
    () =>
      tournamentRun.phase !== 'GROUP_STAGE' &&
      tournamentRun.phase !== 'TOURNAMENT_COMPLETE'
        ? tournamentRun.phase
        : tournamentRun.knockoutRounds[0]?.stageId || 'FINAL',
  );
  const [koPage, setKoPage] = useState<number>(0);
  const [selectedFixtureMd, setSelectedFixtureMd] = useState<number>(
    Math.max(1, tournamentRun.currentGroupMatchday || 1),
  );
  const [fxChunkPage, setFxChunkPage] = useState<number>(0);
  const [gbIdx, setGbIdx] = useState<number>(0);
  const [bmIdx, setBmIdx] = useState<number>(0);

  useEffect(() => {
    if (tournamentRun.groups.length === 0) {
      setSubView('KNOCKOUT_OR_FIXTURES');
    } else if (
      tournamentRun.phase === 'GROUP_STAGE' &&
      subView === 'KNOCKOUT_OR_FIXTURES' &&
      !hasKnockout
    ) {
      setSubView('STANDINGS');
    }
    setSelectedGroupId(
      tournamentRun.userGroupId || tournamentRun.groups[0]?.id || 'A',
    );
    setShowBestThirdTable(false);
    setTablePage(0);
    setKoPage(0);
    setFxChunkPage(0);
    setSelectedFixtureMd(Math.max(1, tournamentRun.currentGroupMatchday || 1));
    if (
      tournamentRun.phase !== 'GROUP_STAGE' &&
      tournamentRun.phase !== 'TOURNAMENT_COMPLETE'
    ) {
      setSelectedKoStage(tournamentRun.phase);
    } else if (tournamentRun.knockoutRounds[0]) {
      setSelectedKoStage(
        tournamentRun.phase === 'TOURNAMENT_COMPLETE'
          ? tournamentRun.knockoutRounds[
              tournamentRun.knockoutRounds.length - 1
            ].stageId
          : tournamentRun.knockoutRounds[0].stageId,
      );
    }
  }, [
    tournamentRun.tournamentId,
    tournamentRun.phase,
    tournamentRun.userGroupId,
  ]);

  const userFixtureInfo = useMemo(
    () => getCurrentUserFixtureInfo(tournamentRun),
    [tournamentRun],
  );

  const cycleTournament = (delta: number) => {
    const curIdx = WORLD_TOURNAMENTS_CATALOG.findIndex((t) => t.id === spec.id);
    const len = WORLD_TOURNAMENTS_CATALOG.length;
    const nextSpec =
      WORLD_TOURNAMENTS_CATALOG[((curIdx >= 0 ? curIdx : 0) + delta + len) % len];
    if (nextSpec) {
      gameAudio.playCrispClick();
      onSelectTournament(nextSpec.id);
    }
  };

  const activeGroupIdx = Math.max(
    0,
    tournamentRun.groups.findIndex((g) => g.id === selectedGroupId),
  );
  const activeGroup =
    tournamentRun.groups[activeGroupIdx] || tournamentRun.groups[0];

  const bestThirdRows = useMemo(
    () =>
      spec.bestThirdPlaceAdvance > 0
        ? computeBestThirdPlaceTable(tournamentRun)
        : [],
    [spec.bestThirdPlaceAdvance, tournamentRun],
  );

  const displayRows: TournamentStandingRow[] = showBestThirdTable
    ? bestThirdRows
    : sortStandingRows(activeGroup?.rows || []);

  // Compact 4-5 rows per chunk so the bottom deck fits cleanly under the fixed 46dvh Live Preview Stage!
  const ROWS_PER_PAGE = displayRows.length <= 5 ? 5 : 4;
  const totalTablePages = Math.max(
    1,
    Math.ceil(displayRows.length / ROWS_PER_PAGE),
  );
  const safeTablePage = Math.min(tablePage, totalTablePages - 1);
  const pagedRows = displayRows.slice(
    safeTablePage * ROWS_PER_PAGE,
    (safeTablePage + 1) * ROWS_PER_PAGE,
  );

  const handleJumpToMyTeamInTable = () => {
    gameAudio.playCrispClick();
    setShowBestThirdTable(false);
    if (isMultiGroup && tournamentRun.userGroupId) {
      setSelectedGroupId(tournamentRun.userGroupId);
      const uGrp = tournamentRun.groups.find(
        (g) => g.id === tournamentRun.userGroupId,
      );
      if (uGrp) {
        const uIdx = sortStandingRows(uGrp.rows).findIndex(
          (r) => r.clubId === userClub.id,
        );
        if (uIdx >= 0) setTablePage(Math.floor(uIdx / ROWS_PER_PAGE));
      }
      return;
    }
    const idx = displayRows.findIndex((r) => r.clubId === userClub.id);
    if (idx >= 0) {
      setTablePage(Math.floor(idx / ROWS_PER_PAGE));
    }
  };

  const goldenBootRows = useMemo(() => {
    const allRowsMap = new Map<string, TournamentStandingRow>();
    tournamentRun.groups.forEach((g) => {
      g.rows.forEach((r) => allRowsMap.set(r.clubId, r));
    });
    const koGoalsMap = new Map<string, number>();
    tournamentRun.knockoutRounds.forEach((kr) => {
      kr.ties.forEach((tie) => {
        if (!tie.isPlayed) return;
        if (tie.homeClubId !== 'TBD') {
          koGoalsMap.set(
            tie.homeClubId,
            (koGoalsMap.get(tie.homeClubId) || 0) + (tie.homeScore || 0),
          );
        }
        if (tie.awayClubId !== 'TBD') {
          koGoalsMap.set(
            tie.awayClubId,
            (koGoalsMap.get(tie.awayClubId) || 0) + (tie.awayScore || 0),
          );
        }
      });
    });

    const entries: Array<{
      id: string;
      playerName: string;
      club: ClubData;
      isUser: boolean;
      goals: number;
      assists: number;
      traitIcon: string;
    }> = [];

    userSquad.slice(0, 11).forEach((rawP, idx) => {
      const p = sanitizePlayer(rawP, userClub.id, idx);
      if ((p.goals || 0) > 0 || (p.assists || 0) > 0 || idx === 9 || idx === 8) {
        const tSpec = getPlayStyleTraitSpec(p.playStyleTrait);
        entries.push({
          id: p.id,
          playerName: p.fullName,
          club: userClub,
          isUser: true,
          goals: p.goals || 0,
          assists: p.assists || 0,
          traitIcon: tSpec?.icon || '⚽',
        });
      }
    });

    const participantIds = new Set<string>();
    tournamentRun.groups.forEach((g) =>
      g.clubIds.forEach((id) => participantIds.add(id)),
    );
    tournamentRun.knockoutRounds[0]?.ties.forEach((t) => {
      if (t.homeClubId !== 'TBD') participantIds.add(t.homeClubId);
      if (t.awayClubId !== 'TBD') participantIds.add(t.awayClubId);
    });

    Array.from(participantIds).forEach((cid, idx) => {
      if (cid === userClub.id) return;
      const rClub = findClubById(cid);
      const rSquad = generateClubSquad(rClub);
      const starFwd = rSquad[9] || rSquad[0];
      const totalTeamGf =
        (allRowsMap.get(cid)?.gf || 0) + (koGoalsMap.get(cid) || 0);
      const simGoals = Math.max(
        0,
        Math.round(totalTeamGf * 0.52) + (idx < 3 && totalTeamGf > 0 ? 1 : 0),
      );
      const simAssists = Math.max(0, Math.round(totalTeamGf * 0.34));
      const tSpec = getPlayStyleTraitSpec(starFwd.playStyleTrait);
      entries.push({
        id: `${cid}_gb`,
        playerName: starFwd.fullName,
        club: rClub,
        isUser: false,
        goals: simGoals,
        assists: simAssists,
        traitIcon: tSpec?.icon || '🎯',
      });
    });

    return entries
      .sort(
        (a, b) =>
          b.goals - a.goals ||
          b.assists - a.assists ||
          (b.isUser ? 1 : -1),
      )
      .slice(0, 10);
  }, [tournamentRun, userClub, userSquad]);

  const championClub = tournamentRun.championClubId
    ? findClubById(tournamentRun.championClubId)
    : null;
  const nextOpponent = userFixtureInfo.opponentClubId
    ? findClubById(userFixtureInfo.opponentClubId)
    : null;

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* ROW 1: Top Selector Bar (`h-12 shrink-0`) */}
      <div className="min-h-[46px] bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => cycleTournament(-1)}
          className="min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0 transition-colors">
          ◀ PREV CUP
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          <TournamentCupEmblem
            tournamentId={spec.id}
            size={30}
            className="shrink-0"
          />
          <img
            src={shieldImgSrc}
            alt="Competition Shield"
            className="hidden"
          />
          <select
            aria-label="Select Active Competition (1 to 24)"
            value={spec.id}
            onChange={(e) => {
              gameAudio.playCrispClick();
              onSelectTournament(e.target.value as WorldTournamentId);
            }}
            className="min-h-[36px] w-auto min-w-[280px] sm:min-w-[440px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
            {WORLD_TOURNAMENTS_CATALOG.map((trn) => (
              <option
                key={trn.id}
                value={trn.id}
                className="bg-slate-950 text-white">
                #{trn.number}/24 • {trn.icon} {trn.name} (+
                {trn.prizeCredits.toLocaleString()} CR)
              </option>
            ))}
          </select>

          <div className="flex items-center gap-1 shrink-0">
            {hasGroups && (
              <button
                type="button"
                onClick={() => {
                  setSubView('STANDINGS');
                  gameAudio.playCrispClick();
                }}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-black border transition-colors ${
                  subView === 'STANDINGS'
                    ? 'bg-amber-400 border-white text-slate-950'
                    : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}>
                📊 {isMultiGroup ? `Groups (${tournamentRun.groups.length})` : 'Table'}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setSubView('KNOCKOUT_OR_FIXTURES');
                gameAudio.playCrispClick();
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-black border transition-colors ${
                subView === 'KNOCKOUT_OR_FIXTURES'
                  ? 'bg-amber-400 border-white text-slate-950'
                  : 'bg-slate-900 border-slate-700 text-slate-300'
              }`}>
              {hasKnockout ? '⚔️ Bracket' : '📅 Fixtures'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSubView('GOLDEN_BOOT_RULES');
                gameAudio.playCrispClick();
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-black border transition-colors ${
                subView === 'GOLDEN_BOOT_RULES'
                  ? 'bg-amber-400 border-white text-slate-950'
                  : 'bg-slate-900 border-slate-700 text-slate-300'
              }`}>
              👟 Scorers &amp; Rules
            </button>
            <button
              type="button"
              onClick={() => {
                setSubView('BENCHMARKS');
                gameAudio.playCrispClick();
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-black border transition-colors ${
                subView === 'BENCHMARKS'
                  ? 'bg-amber-400 border-white text-slate-950'
                  : 'bg-slate-900 border-slate-700 text-slate-300'
              }`}>
              🏅 Ranks
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => cycleTournament(1)}
          className="min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow transition-colors">
          NEXT CUP ▶
        </button>
      </div>

      {/* ROW 2: Universal Fixed Widescreen Live Preview Stage (`46dvh`) */}
      <TournamentBracketStageCanvas
        tournamentRun={tournamentRun}
        spec={spec}
        userClub={userClub}
        nextOpponent={nextOpponent}
        championClub={championClub}
        topScorerName={goldenBootRows[0]?.playerName}
        topScorerGoals={goldenBootRows[0]?.goals || 0}
      />

      {/* ROW 3: Bottom Focused 1-Chunk Action Deck */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {subView === 'STANDINGS' && hasGroups && (
          <>
            <div className="flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (isMultiGroup && !showBestThirdTable) {
                    const nextIdx =
                      (activeGroupIdx - 1 + tournamentRun.groups.length) %
                      tournamentRun.groups.length;
                    setSelectedGroupId(tournamentRun.groups[nextIdx].id);
                    setTablePage(0);
                  } else {
                    setTablePage(
                      (p) => (p - 1 + totalTablePages) % totalTablePages,
                    );
                  }
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                {isMultiGroup && !showBestThirdTable ? '◀ PREV GROUP' : '◀ PREV SLICE'}
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1.5 min-w-0">
                {isMultiGroup ? (
                  <select
                    aria-label="Jump to Tournament Group"
                    value={showBestThirdTable ? '__BEST_3RD__' : activeGroup?.id}
                    onChange={(e) => {
                      const val = e.target.value;
                      setTablePage(0);
                      if (val === '__BEST_3RD__') {
                        setShowBestThirdTable(true);
                      } else {
                        setShowBestThirdTable(false);
                        setSelectedGroupId(val);
                      }
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] w-auto min-w-[225px] pl-3 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border border-white rounded-lg text-xs font-black cursor-pointer">
                    {tournamentRun.groups.map((g) => (
                      <option
                        key={g.id}
                        value={g.id}
                        className="bg-slate-950 text-white">
                        {g.name} ({g.rows.length} Teams)
                        {g.id === tournamentRun.userGroupId ? ' ★ YOUR GROUP' : ''}
                      </option>
                    ))}
                    {spec.bestThirdPlaceAdvance > 0 && (
                      <option
                        value="__BEST_3RD__"
                        className="bg-slate-950 text-amber-300">
                        🏅 Best 3rd-Place Table (Top {spec.bestThirdPlaceAdvance})
                      </option>
                    )}
                  </select>
                ) : (
                  <span className="text-xs font-black text-amber-300">
                    📊 Standings Ranks #{safeTablePage * ROWS_PER_PAGE + 1}–#
                    {Math.min(
                      displayRows.length,
                      (safeTablePage + 1) * ROWS_PER_PAGE,
                    )}{' '}
                    of {displayRows.length}
                  </span>
                )}

                <button
                  type="button"
                  onClick={handleJumpToMyTeamInTable}
                  className="min-h-[32px] px-2.5 py-0.5 bg-slate-900 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-400/50 rounded-lg text-[11px] font-black">
                  🎯 My Team ({userClub.code})
                </button>

                {tournamentRun.userStatus === 'ACTIVE' &&
                  tournamentRun.phase !== 'TOURNAMENT_COMPLETE' &&
                  nextOpponent && (
                    <button
                      type="button"
                      onClick={onKickOffMatch}
                      className="min-h-[32px] px-3 py-0.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-white rounded-lg text-[11px] font-black shadow">
                      ▶ Play vs {nextOpponent.code}
                    </button>
                  )}

                {tournamentRun.userStatus === 'ELIMINATED' &&
                  tournamentRun.phase !== 'TOURNAMENT_COMPLETE' && (
                    <button
                      type="button"
                      onClick={onSimulateRemainder}
                      className="min-h-[32px] px-2.5 py-0.5 bg-amber-400 text-slate-950 rounded-lg text-[11px] font-black">
                      ⚡ Sim Rest
                    </button>
                  )}

                {(tournamentRun.userStatus === 'ELIMINATED' ||
                  tournamentRun.phase === 'TOURNAMENT_COMPLETE') && (
                  <button
                    type="button"
                    onClick={onStartNewCampaign}
                    className="min-h-[32px] px-2.5 py-0.5 bg-emerald-500 text-slate-950 rounded-lg text-[11px] font-black">
                    🔄 New Campaign
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  if (isMultiGroup && !showBestThirdTable) {
                    const nextIdx =
                      (activeGroupIdx + 1) % tournamentRun.groups.length;
                    setSelectedGroupId(tournamentRun.groups[nextIdx].id);
                    setTablePage(0);
                  } else {
                    setTablePage((p) => (p + 1) % totalTablePages);
                  }
                  gameAudio.playCrispClick();
                }}
                className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow">
                {isMultiGroup && !showBestThirdTable ? 'NEXT GROUP ▶' : 'NEXT SLICE ▶'}
              </button>
            </div>

            <div className="overflow-x-auto my-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 text-[10px]">
                    <th className="py-0.5 px-2">#</th>
                    <th className="py-0.5 px-2">Team</th>
                    <th className="py-0.5 px-2 hidden md:table-cell">Zone</th>
                    <th className="py-0.5 px-1 text-center">P</th>
                    <th className="py-0.5 px-1 text-center">W-D-L</th>
                    <th className="py-0.5 px-1 text-center">GD</th>
                    <th className="py-0.5 px-2 text-right">PTS</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedRows.map((row, localIdx) => {
                    const globalIdx = safeTablePage * ROWS_PER_PAGE + localIdx;
                    const rank = globalIdx + 1;
                    const c = findClubById(row.clubId);
                    const isUser = c.id === userClub.id;
                    const zoneInfo = getRowQualificationZone(
                      tournamentRun,
                      spec,
                      globalIdx,
                      displayRows.length,
                    );
                    const gd = row.gf - row.ga;
                    return (
                      <tr
                        key={`${row.clubId}_${row.groupId || ''}`}
                        className={`border-b border-slate-800/70 ${
                          isUser
                            ? 'bg-emerald-900/70 font-black text-white'
                            : 'text-slate-200'
                        }`}>
                        <td className="py-0.5 px-2">
                          <span
                            className={`inline-block min-w-[20px] text-center px-1 rounded text-[10px] ${zoneInfo.rankPillClass}`}>
                            {rank}
                          </span>
                        </td>
                        <td className="py-0.5 px-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <CountryFlag country={c.countryCode} size={13} />
                            <ClubLogo club={c} size={17} />
                            <span className="truncate font-bold">{c.name}</span>
                            {isUser && (
                              <span className="text-[9px] font-black bg-amber-400 text-slate-950 px-1 rounded">
                                ★ YOU
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-0.5 px-2 hidden md:table-cell text-[10px] font-bold">
                          {zoneInfo.badgeText}
                        </td>
                        <td className="py-0.5 px-1 text-center">{row.played}</td>
                        <td className="py-0.5 px-1 text-center">
                          {row.won}-{row.drawn}-{row.lost}
                        </td>
                        <td className="py-0.5 px-1 text-center font-bold">
                          {gd > 0 ? `+${gd}` : gd}
                        </td>
                        <td className="py-0.5 px-2 text-right font-black text-amber-400">
                          {row.pts}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}

        {subView === 'KNOCKOUT_OR_FIXTURES' &&
          (hasKnockout ? (
            (() => {
              const koRounds = tournamentRun.knockoutRounds;
              const curStageIdx = Math.max(
                0,
                koRounds.findIndex((r) => r.stageId === selectedKoStage),
              );
              const activeRound = koRounds[curStageIdx] || koRounds[0];
              const ties = activeRound?.ties || [];
              const TIES_PER_CHUNK = 2;
              const totalTieChunks = Math.max(
                1,
                Math.ceil(ties.length / TIES_PER_CHUNK),
              );
              const safeKoPage = Math.min(koPage, totalTieChunks - 1);
              const visibleTies = ties.slice(
                safeKoPage * TIES_PER_CHUNK,
                (safeKoPage + 1) * TIES_PER_CHUNK,
              );

              return (
                <>
                  <div className="flex items-center justify-between gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (totalTieChunks > 1) {
                          setKoPage(
                            (p) => (p - 1 + totalTieChunks) % totalTieChunks,
                          );
                        } else {
                          const prevIdx =
                            (curStageIdx - 1 + koRounds.length) % koRounds.length;
                          setSelectedKoStage(koRounds[prevIdx].stageId);
                          setKoPage(0);
                        }
                        gameAudio.playCrispClick();
                      }}
                      className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black shrink-0">
                      ◀ PREV TIE
                    </button>

                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {koRounds.map((kr) => (
                        <button
                          key={kr.stageId}
                          type="button"
                          onClick={() => {
                            setSelectedKoStage(kr.stageId);
                            setKoPage(0);
                            gameAudio.playCrispClick();
                          }}
                          className={`min-h-[32px] px-2.5 py-0.5 rounded-lg text-xs font-black border ${
                            kr.stageId === activeRound?.stageId
                              ? 'bg-amber-400 border-white text-slate-950'
                              : 'bg-slate-900 border-slate-700 text-slate-300'
                          }`}>
                          {kr.stageLabel} ({kr.ties.length})
                        </button>
                      ))}
                      {totalTieChunks > 1 && (
                        <span className="text-[11px] font-black text-emerald-300">
                          Pair {safeKoPage + 1}/{totalTieChunks}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (totalTieChunks > 1) {
                          setKoPage((p) => (p + 1) % totalTieChunks);
                        } else {
                          const nextIdx = (curStageIdx + 1) % koRounds.length;
                          setSelectedKoStage(koRounds[nextIdx].stageId);
                          setKoPage(0);
                        }
                        gameAudio.playCrispClick();
                      }}
                      className="min-h-[34px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-lg text-xs font-black shrink-0 shadow">
                      NEXT TIE ▶
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 my-auto">
                    {visibleTies.map((tie: TournamentFixtureNode, idx) => {
                      const tieNum = safeKoPage * TIES_PER_CHUNK + idx + 1;
                      const isTbd =
                        tie.homeClubId === 'TBD' || tie.awayClubId === 'TBD';
                      const hClub = isTbd ? null : findClubById(tie.homeClubId);
                      const aClub = isTbd ? null : findClubById(tie.awayClubId);
                      const involvesUser =
                        tie.homeClubId === userClub.id ||
                        tie.awayClubId === userClub.id;
                      return (
                        <div
                          key={tie.id}
                          className={`rounded-xl p-2.5 border flex flex-col gap-1.5 text-xs ${
                            involvesUser
                              ? 'bg-emerald-950 border-amber-400'
                              : 'bg-slate-900 border-emerald-500/45'
                          }`}>
                          <div className="flex items-center justify-between text-[10px] font-black text-emerald-300">
                            <span>
                              {activeRound.stageLabel} • Tie #{tieNum}
                            </span>
                            <span>
                              {tie.penaltiesText ||
                                (tie.isPlayed ? 'Full-Time' : 'Single-Leg')}
                            </span>
                          </div>
                          {isTbd || !hClub || !aClub ? (
                            <div className="py-2 text-center font-bold text-slate-400">
                              🔒 Awaiting Stage Qualifiers
                            </div>
                          ) : (
                            <div className="flex items-center justify-between gap-2 bg-slate-950 rounded-lg px-2.5 py-1.5">
                              <span className="flex items-center gap-1.5 font-black text-white min-w-0">
                                <CountryFlag
                                  country={hClub.countryCode}
                                  size={14}
                                />
                                <span className="whitespace-normal break-words leading-snug">
                                  {hClub.name}
                                </span>
                              </span>
                              <span className="font-black text-amber-400 text-sm shrink-0">
                                {tie.isPlayed
                                  ? `${tie.homeScore} - ${tie.awayScore}`
                                  : 'VS'}
                              </span>
                              <span className="flex items-center gap-1.5 font-black text-white min-w-0 text-right">
                                <span className="whitespace-normal break-words leading-snug">
                                  {aClub.name}
                                </span>
                                <CountryFlag
                                  country={aClub.countryCode}
                                  size={14}
                                />
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()
          ) : (
            (() => {
              const leagueGrp = tournamentRun.groups[0];
              const maxMd = Math.max(1, tournamentRun.totalGroupMatchdays);
              const clampedMd = Math.min(maxMd, Math.max(1, selectedFixtureMd));
              const mdFixtures = (leagueGrp?.fixtures || []).filter(
                (f) => f.matchday === clampedMd,
              );
              const PER_CHUNK = 3;
              const totalChunks = Math.max(
                1,
                Math.ceil(mdFixtures.length / PER_CHUNK),
              );
              const safeChunk = Math.min(fxChunkPage, totalChunks - 1);
              const sliceFx = mdFixtures.slice(
                safeChunk * PER_CHUNK,
                (safeChunk + 1) * PER_CHUNK,
              );

              return (
                <>
                  <div className="flex items-center justify-between gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFixtureMd(
                          (m) => ((m - 2 + maxMd) % maxMd) + 1,
                        );
                        setFxChunkPage(0);
                        gameAudio.playCrispClick();
                      }}
                      className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
                      ◀ PREV MD
                    </button>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-black text-amber-300">
                        📅 Matchday {clampedMd} of {maxMd}
                      </span>
                      {totalChunks > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            setFxChunkPage((c) => (c + 1) % totalChunks);
                            gameAudio.playCrispClick();
                          }}
                          className="min-h-[30px] px-2.5 py-0.5 bg-slate-900 border border-emerald-400/50 text-emerald-300 rounded-lg text-[11px] font-black">
                          Matches {safeChunk + 1}/{totalChunks} ▶
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedFixtureMd((m) => (m % maxMd) + 1);
                        setFxChunkPage(0);
                        gameAudio.playCrispClick();
                      }}
                      className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
                      NEXT MD ▶
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 my-auto">
                    {sliceFx.map((fx) => {
                      const hC = findClubById(fx.homeClubId);
                      const aC = findClubById(fx.awayClubId);
                      const isUserMatch =
                        hC.id === userClub.id || aC.id === userClub.id;
                      return (
                        <div
                          key={fx.id}
                          className={`rounded-xl p-2.5 border flex items-center justify-between gap-2 text-xs ${
                            isUserMatch
                              ? 'bg-emerald-950 border-amber-400 text-white'
                              : 'bg-slate-900 border-slate-800 text-slate-200'
                          }`}>
                          <span className="flex items-center gap-1 font-black truncate">
                            <CountryFlag country={hC.countryCode} size={13} />
                            <span>{hC.code}</span>
                          </span>
                          <span className="font-black text-amber-400">
                            {fx.isPlayed
                              ? `${fx.homeScore} - ${fx.awayScore}`
                              : 'VS'}
                          </span>
                          <span className="flex items-center gap-1 font-black truncate">
                            <span>{aC.code}</span>
                            <CountryFlag country={aC.countryCode} size={13} />
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()
          ))}

        {subView === 'GOLDEN_BOOT_RULES' &&
          (() => {
            const totalGb = Math.max(1, goldenBootRows.length);
            const safeGb = ((gbIdx % totalGb) + totalGb) % totalGb;
            const leader = goldenBootRows[safeGb];
            return (
              <>
                <div className="flex items-center justify-between gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setGbIdx((i) => (i - 1 + totalGb) % totalGb);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
                    ◀ PREV SCORER
                  </button>
                  <span className="text-xs font-black text-amber-300">
                    👟 Golden Boot Contender #{safeGb + 1}/{totalGb} (+500 CR
                    Top Scorer Bonus)
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setGbIdx((i) => (i + 1) % totalGb);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
                    NEXT SCORER ▶
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center my-auto text-xs">
                  {leader && (
                    <div className="md:col-span-6 bg-slate-900 border border-amber-400/50 rounded-xl p-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="bg-amber-400 text-slate-950 font-black px-2 py-0.5 rounded">
                          #{safeGb + 1}
                        </span>
                        <CountryFlag
                          country={leader.club.countryCode}
                          size={16}
                        />
                        <span className="font-black text-white truncate">
                          {leader.traitIcon} {leader.playerName} (
                          {leader.club.code})
                        </span>
                      </div>
                      <span className="font-black text-emerald-400 shrink-0">
                        ⚽ {leader.goals}G • 🎯 {leader.assists}A
                      </span>
                    </div>
                  )}
                  <div className="md:col-span-6 bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex items-center justify-between gap-2">
                    <span className="text-slate-200 font-semibold whitespace-normal break-words leading-snug">
                      📋 {spec.formatDescription}
                    </span>
                    <button
                      type="button"
                      onClick={onStartNewCampaign}
                      className="min-h-[32px] px-2.5 py-1 bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/40 rounded-lg font-black text-[11px] shrink-0">
                      🔄 Redraw Cup
                    </button>
                  </div>
                </div>
              </>
            );
          })()}

        {subView === 'BENCHMARKS' &&
          (() => {
            const totalBm = COMPETITIVE_BENCHMARK_MANAGERS.length;
            const safeBm = ((bmIdx % totalBm) + totalBm) % totalBm;
            const bm = COMPETITIVE_BENCHMARK_MANAGERS[safeBm];
            const passed = dynastyScore >= bm.targetPts;
            return (
              <>
                <div className="flex items-center justify-between gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setBmIdx((i) => (i - 1 + totalBm) % totalBm);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
                    ◀ PREV BENCHMARK
                  </button>
                  <span className="text-xs font-black text-amber-300">
                    🏅 Career Benchmark #{bm.rank}/15 • Your Score:{' '}
                    {dynastyScore.toLocaleString()} PTS
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setBmIdx((i) => (i + 1) % totalBm);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[34px] px-3 py-1 bg-emerald-500 text-slate-950 rounded-lg text-xs font-black shadow">
                    NEXT BENCHMARK ▶
                  </button>
                </div>

                <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 my-auto text-xs">
                  <div>
                    <div className="text-sm font-black text-white">
                      {bm.badgeIcon} Rank #{bm.rank}: {bm.coachAlias} —{' '}
                      <span className="text-amber-300">{bm.title}</span>
                    </div>
                    <div className="text-slate-300 font-semibold">
                      Target: {bm.targetPts.toLocaleString()} Dynasty PTS (Play
                      Live in Competitive Mode for up to 3.50x Multiplier!)
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1.5 rounded-xl font-black ${
                      passed
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-950 border border-amber-500/45 text-amber-300'
                    }`}>
                    {passed
                      ? '👑 SURPASSED!'
                      : `${(bm.targetPts - dynastyScore).toLocaleString()} PTS Needed`}
                  </span>
                </div>
              </>
            );
          })()}
      </div>
    </div>
  );
}

// ============================================================================
// 15. TROPHIES & MUSEUM VAULT — BESPOKE 24-CUP SILHOUETTES & 4 LIVE ANIMATIONS
// ============================================================================

export type ActiveVaultDeckType =
  | 'CABINET'
  | 'MILESTONES'
  | 'LEGACY'
  | 'HALL_OF_FAME';

/**
 * Master Procedural Luxury Championship Silverware Renderer (`drawLuxuryTournamentCup`)
 * Renders all 24 competitions with bespoke museum-grade sculptural silhouettes,
 * multi-stop 24K mirror gold / sterling platinum-silver / rose-gold / emerald malachite /
 * mahogany / lapis gradients, engraved nameplates, fluttering championship ribbons,
 * diagonal specular shine sweeps, and 4-point diamond starlight glints.
 * Even when `isLocked === true`, renders the true sculptural silhouette in dark titanium-platinum
 * with emerald-etched holographic rims so every competition's unique artistry shines!
 */
export function drawLuxuryTournamentCup(
  ctx: CanvasRenderingContext2D,
  x: number,
  bottomY: number,
  scale: number,
  tournamentId: WorldTournamentId | string,
  isLocked = false,
  animTime = 0,
  clubRibbonColors: [string, string] = ['#10b981', '#fbbf24'],
): void {
  void TOURNAMENT_TROPHY_VISUALS;
  const normTournamentId = normalizeTournamentId(tournamentId);
  const safeScale = Math.max(0.15, Number.isFinite(scale) ? scale : 1);
  const t = Number.isFinite(animTime) ? animTime : 0;
  const [ribbonPrimary, ribbonSecondary] = clubRibbonColors || [
    '#10b981',
    '#fbbf24',
  ];

  ctx.save();
  ctx.translate(x, bottomY);
  ctx.scale(safeScale, safeScale);

  const ink = isLocked ? '#064e3b' : '#020617';
  const holoRim = '#10b981';

  // Multi-Stop Metallic & Gem Gradient Builders
  const makeGoldGrad = (x0 = -18, x1 = 18) => {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    if (isLocked) {
      g.addColorStop(0, '#0f172a');
      g.addColorStop(0.22, '#1e293b');
      g.addColorStop(0.48, '#64748b');
      g.addColorStop(0.56, '#cbd5e1');
      g.addColorStop(0.8, '#334155');
      g.addColorStop(1, '#090d16');
      return g;
    }
    g.addColorStop(0, '#78350F');
    g.addColorStop(0.18, '#B45309');
    g.addColorStop(0.38, '#F59E0B');
    g.addColorStop(0.52, '#FEF08A');
    g.addColorStop(0.74, '#D97706');
    g.addColorStop(1, '#92400E');
    return g;
  };

  const makeSilverGrad = (x0 = -18, x1 = 18) => {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    if (isLocked) {
      g.addColorStop(0, '#090d16');
      g.addColorStop(0.24, '#1e293b');
      g.addColorStop(0.5, '#94a3b8');
      g.addColorStop(0.58, '#e2e8f0');
      g.addColorStop(0.82, '#334155');
      g.addColorStop(1, '#0f172a');
      return g;
    }
    g.addColorStop(0, '#334155');
    g.addColorStop(0.18, '#64748B');
    g.addColorStop(0.36, '#CBD5E1');
    g.addColorStop(0.5, '#FFFFFF');
    g.addColorStop(0.76, '#94A3B8');
    g.addColorStop(1, '#475569');
    return g;
  };

  const makeSphereGoldGrad = (cx0: number, cy0: number, r: number) => {
    const rad = Math.max(2, r);
    const g = ctx.createRadialGradient(
      cx0 - rad * 0.34,
      cy0 - rad * 0.34,
      rad * 0.1,
      cx0,
      cy0,
      rad,
    );
    if (isLocked) {
      g.addColorStop(0, '#cbd5e1');
      g.addColorStop(0.35, '#475569');
      g.addColorStop(0.75, '#1e293b');
      g.addColorStop(1, '#090d16');
      return g;
    }
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.22, '#FEF08A');
    g.addColorStop(0.55, '#F59E0B');
    g.addColorStop(0.85, '#B45309');
    g.addColorStop(1, '#78350F');
    return g;
  };

  const makeSphereSilverGrad = (cx0: number, cy0: number, r: number) => {
    const rad = Math.max(2, r);
    const g = ctx.createRadialGradient(
      cx0 - rad * 0.34,
      cy0 - rad * 0.34,
      rad * 0.1,
      cx0,
      cy0,
      rad,
    );
    if (isLocked) {
      g.addColorStop(0, '#e2e8f0');
      g.addColorStop(0.4, '#475569');
      g.addColorStop(0.8, '#1e293b');
      g.addColorStop(1, '#090d16');
      return g;
    }
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(0.32, '#E2E8F0');
    g.addColorStop(0.68, '#94A3B8');
    g.addColorStop(1, '#334155');
    return g;
  };

  const makePedestalGrad = (
    kind: 'ONYX' | 'MAHOGANY' | 'MALACHITE' | 'LAPIS' | 'RUBY',
    x0 = -18,
    x1 = 18,
  ) => {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    if (isLocked) {
      g.addColorStop(0, '#020617');
      g.addColorStop(0.5, '#1e293b');
      g.addColorStop(1, '#020617');
      return g;
    }
    if (kind === 'MAHOGANY') {
      g.addColorStop(0, '#290f02');
      g.addColorStop(0.3, '#78350f');
      g.addColorStop(0.52, '#b45309');
      g.addColorStop(0.75, '#78350f');
      g.addColorStop(1, '#290f02');
    } else if (kind === 'MALACHITE') {
      g.addColorStop(0, '#022c22');
      g.addColorStop(0.35, '#059669');
      g.addColorStop(0.52, '#34d399');
      g.addColorStop(0.75, '#047857');
      g.addColorStop(1, '#022c22');
    } else if (kind === 'LAPIS') {
      g.addColorStop(0, '#0f172a');
      g.addColorStop(0.35, '#1d4ed8');
      g.addColorStop(0.52, '#60a5fa');
      g.addColorStop(0.75, '#1e40af');
      g.addColorStop(1, '#0f172a');
    } else if (kind === 'RUBY') {
      g.addColorStop(0, '#450a0a');
      g.addColorStop(0.35, '#b91c1c');
      g.addColorStop(0.52, '#f87171');
      g.addColorStop(0.75, '#991b1b');
      g.addColorStop(1, '#450a0a');
    } else {
      g.addColorStop(0, '#020617');
      g.addColorStop(0.35, '#1e293b');
      g.addColorStop(0.52, '#475569');
      g.addColorStop(0.75, '#1e293b');
      g.addColorStop(1, '#020617');
    }
    return g;
  };

  // Crisp Base Contact Shadow Only (No Hazy Aura Over Cup!)
  ctx.fillStyle = 'rgba(2, 6, 23, 0.52)';
  ctx.beginPath();
  ctx.ellipse(0, 1.5, 18, 3.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Helper: Stepped Luxury Plinth with Engraved Brushed-Gold Nameplate & Rivet Studs
  const drawSteppedPlinth = (
    wBot: number,
    hTot: number,
    kind: 'ONYX' | 'MAHOGANY' | 'MALACHITE' | 'LAPIS' | 'RUBY' = 'ONYX',
    trimMetal: 'GOLD' | 'SILVER' = 'GOLD',
  ) => {
    const trimFill =
      trimMetal === 'GOLD'
        ? makeGoldGrad(-wBot / 2, wBot / 2)
        : makeSilverGrad(-wBot / 2, wBot / 2);
    // Lower wider foot step
    ctx.fillStyle = makePedestalGrad(kind, -wBot / 2, wBot / 2);
    ctx.strokeStyle = isLocked ? holoRim : ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-wBot / 2, -4.5, wBot, 4.5, 1.8);
    ctx.fill();
    ctx.stroke();

    // Main plinth block
    const wMid = wBot * 0.84;
    ctx.fillStyle = makePedestalGrad(kind, -wMid / 2, wMid / 2);
    ctx.beginPath();
    ctx.roundRect(-wMid / 2, -hTot, wMid, hTot - 3.8, 2);
    ctx.fill();
    ctx.stroke();

    // Top metallic collar molding
    ctx.fillStyle = trimFill;
    ctx.beginPath();
    ctx.roundRect(-wMid * 0.46, -hTot - 2.2, wMid * 0.92, 2.8, 1.2);
    ctx.fill();
    ctx.stroke();

    // Engraved Golden Nameplate + Twin Micro Studs
    const pw = wMid * 0.68;
    const ph = Math.max(3.2, (hTot - 5) * 0.54);
    const py = -hTot + (hTot - 4 - ph) * 0.52;
    ctx.fillStyle = trimFill;
    ctx.strokeStyle = isLocked ? '#34d399' : '#451a03';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.roundRect(-pw / 2, py, pw, ph, 1);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = isLocked ? '#10b981' : '#78350f';
    ctx.beginPath();
    ctx.arc(-pw * 0.38, py + ph / 2, 0.7, 0, Math.PI * 2);
    ctx.arc(pw * 0.38, py + ph / 2, 0.7, 0, Math.PI * 2);
    ctx.fill();
  };

  // Helper: Fluttering Two-Tone Silk Championship Ribbons with Swallowtail Tips
  const drawChampionshipRibbons = (anchorX: number, anchorY: number, len = 21) => {
    const dir = anchorX < 0 ? -1 : 1;
    const waveA = Math.sin(t * 5.2 + dir) * 2.8;
    const waveB = Math.cos(t * 4.8 + dir * 1.4) * 2.4;
    const colA = isLocked ? '#1e293b' : ribbonPrimary;
    const colB = isLocked ? '#065f46' : ribbonSecondary;

    const drawSingleTail = (
      ox: number,
      oy: number,
      spreadX: number,
      tailLen: number,
      col: string,
    ) => {
      ctx.save();
      ctx.fillStyle = col;
      ctx.strokeStyle = isLocked ? '#34d399' : '#020617';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(ox - 1.6, oy);
      ctx.quadraticCurveTo(
        ox + spreadX * 0.55,
        oy + tailLen * 0.5,
        ox + spreadX - 2.1,
        oy + tailLen,
      );
      ctx.lineTo(ox + spreadX, oy + tailLen - 2.4);
      ctx.lineTo(ox + spreadX + 2.1, oy + tailLen);
      ctx.quadraticCurveTo(
        ox + spreadX * 0.55 + 2.6,
        oy + tailLen * 0.5,
        ox + 1.6,
        oy,
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    drawSingleTail(
      anchorX,
      anchorY,
      dir * 10.5 + waveA,
      len,
      colA,
    );
    drawSingleTail(
      anchorX + dir * 1.2,
      anchorY + 1.2,
      dir * 6.2 - waveB,
      len * 0.88,
      colB,
    );
  };

  // Keep Cup Interior & Sculpted Silhouette 100% Clean & Unobstructed
  // (All stars & sparkles are rendered OUTSIDE the cup display zone via drawExteriorCupShowcaseStars!)
  const drawDiamondGlint = (gx: number, gy: number, r: number, phase = 0) => {
    void gx;
    void gy;
    void r;
    void phase;
  };

  const drawDiagonalSheenOverBox = (
    bx: number,
    by: number,
    bw: number,
    bh: number,
  ) => {
    void bx;
    void by;
    void bw;
    void bh;
  };

  // ==========================================================================
  // 24 BESPOKE SCULPTURAL TOURNAMENT SILHOUETTES (GWC .. EKC)
  // Local coordinates: y = 0 is bottom base edge, rising to y = -56..-58
  // ==========================================================================
  switch (normTournamentId) {
    case 'GWC': {
      // 1. Global World Nations Cup: Double-ringed emerald malachite & 24K gold base,
      // twin spiraling victory wings cradling a sculpted meridian-engraved Golden Globe!
      drawSteppedPlinth(32, 11, 'ONYX', 'GOLD');
      // Double Emerald Malachite Inlay Rings
      ctx.fillStyle = makePedestalGrad('MALACHITE', -14, 14);
      ctx.fillRect(-13.5, -10.5, 27, 2.2);
      ctx.fillRect(-13.5, -6.8, 27, 2.0);

      // Sculpted Spiraling Twin 24K Gold Victory Wings
      ctx.fillStyle = makeGoldGrad(-16, 16);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-11.5, -12.5);
      ctx.bezierCurveTo(-15, -22, -7, -28, -14.5, -40);
      ctx.lineTo(-7.5, -36);
      ctx.bezierCurveTo(-3.5, -27, 3.5, -27, 7.5, -36);
      ctx.lineTo(14.5, -40);
      ctx.bezierCurveTo(7, -28, 15, -22, 11.5, -12.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner sculpted spiral flute crease
      ctx.strokeStyle = isLocked ? '#34d399' : '#fef08a';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-6.5, -14);
      ctx.bezierCurveTo(-2, -24, -9, -31, -11, -38);
      ctx.moveTo(6.5, -14);
      ctx.bezierCurveTo(2, -24, 9, -31, 11, -38);
      ctx.stroke();

      // Meridian-Engraved 24K Golden World Globe
      ctx.fillStyle = makeSphereGoldGrad(0, -45, 12);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -45, 11.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Engraved Meridian & Latitude Relief Arcs
      ctx.strokeStyle = isLocked ? 'rgba(52,211,153,0.65)' : 'rgba(120,53,15,0.55)';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.ellipse(0, -45, 5.5, 11.2, 0.2, 0, Math.PI * 2);
      ctx.moveTo(-11.2, -45);
      ctx.quadraticCurveTo(0, -41.5, 11.2, -45);
      ctx.stroke();

      drawDiagonalSheenOverBox(-16, -57, 32, 46);
      drawDiamondGlint(-4.5, -50, 4.8, 0.2);
      drawDiamondGlint(11, -39, 3.4, 1.7);
      break;
    }

    case 'WCI': {
      // 2. World Club Intercontinental Cup: Modernist concentric-ringed golden gyroscopic
      // astrolabe & celestial globe trophy on a stepped black-marble plinth!
      drawSteppedPlinth(34, 11.5, 'ONYX', 'GOLD');

      // Sleek tapered central gold stem
      ctx.fillStyle = makeGoldGrad(-6, 6);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-5.5, -12);
      ctx.lineTo(-2.5, -24);
      ctx.lineTo(2.5, -24);
      ctx.lineTo(5.5, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Outer & Inner Concentric Gyroscopic Golden Astrolabe Rings
      const gyY = -37;
      ctx.save();
      ctx.translate(0, gyY);
      [0, -0.46, 0.46].forEach((rot, idx) => {
        ctx.save();
        ctx.rotate(rot + Math.sin(t * 1.4 + idx) * 0.05);
        ctx.strokeStyle = isLocked ? '#34d399' : idx === 0 ? '#fef08a' : '#f59e0b';
        ctx.lineWidth = idx === 0 ? 2.6 : 2.1;
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          idx === 0 ? 17.5 : 14.5,
          idx === 0 ? 17.5 : 6.8,
          0,
          0,
          Math.PI * 2,
        );
        ctx.stroke();
        ctx.restore();
      });

      // Central Mirror-Gold Celestial Core Globe
      ctx.fillStyle = makeSphereGoldGrad(0, 0, 8.2);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      drawDiagonalSheenOverBox(-19, -56, 38, 45);
      drawDiamondGlint(-12, -48, 4.4, 0.5);
      drawDiamondGlint(3, -41, 3.8, 2.0);
      break;
    }

    case 'OLY': {
      // 3. Olympic Summer U-23 Gold Cup: Twin golden olive-laurel branches rising into
      // a flaming torch-cup bowl with a 24K gold medallion centerpiece!
      drawSteppedPlinth(32, 11, 'ONYX', 'GOLD');

      // Fluted Golden Torch-Cup Chalice
      ctx.fillStyle = makeGoldGrad(-13, 13);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-12.5, -42);
      ctx.lineTo(12.5, -42);
      ctx.quadraticCurveTo(9.5, -24, 4.2, -12);
      ctx.lineTo(-4.2, -12);
      ctx.quadraticCurveTo(-9.5, -24, -12.5, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Twin Sculpted Olive-Laurel Branches Embracing the Chalice
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? '#34d399' : '#fef08a';
        ctx.lineWidth = 2.1;
        ctx.beginPath();
        ctx.moveTo(side * 5, -13);
        ctx.bezierCurveTo(side * 20, -20, side * 21, -36, side * 13.5, -45);
        ctx.stroke();
        for (let lf = 0; lf < 4; lf++) {
          const ly = -18 - lf * 6.5;
          const lx = side * (13.5 + (lf === 1 || lf === 2 ? 3 : 0));
          ctx.fillStyle = isLocked ? '#10b981' : '#fbbf24';
          ctx.beginPath();
          ctx.ellipse(lx, ly, 3.2, 1.5, side * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Sculpted 24K Golden Victory Flame at Crown + Embossed Medallion
      ctx.fillStyle = makeGoldGrad(-8, 8);
      ctx.beginPath();
      ctx.moveTo(-6.5, -42);
      ctx.quadraticCurveTo(-8, -50, 0, -56);
      ctx.quadraticCurveTo(5, -50, 2, -47);
      ctx.quadraticCurveTo(8, -51, 6.5, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = makeSphereGoldGrad(0, -31, 5.2);
      ctx.beginPath();
      ctx.arc(0, -31, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-18, -56, 36, 44);
      drawDiamondGlint(0, -55, 4.6, 0.8);
      break;
    }

    case 'FIN': {
      // 4. Finalissima Continental Super Trophy: Sleek sculptural hourglass silver-and-gold
      // column crowned by twin intertwined continental ribbons cradling a silver football!
      drawSteppedPlinth(30, 11, 'LAPIS', 'SILVER');

      // Sculptural Hourglass Sterling-Silver Column
      ctx.fillStyle = makeSilverGrad(-12, 12);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-9.5, -12);
      ctx.bezierCurveTo(-3, -22, -3, -30, -11, -39);
      ctx.lineTo(11, -39);
      ctx.bezierCurveTo(3, -30, 3, -22, 9.5, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Twin Intertwined Gold & Silver Continental Ribbon Spirals
      ctx.strokeStyle = isLocked ? '#34d399' : '#fbbf24';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-7, -14);
      ctx.bezierCurveTo(9, -23, -11, -33, -9, -46);
      ctx.stroke();

      ctx.strokeStyle = isLocked ? '#94a3b8' : '#ffffff';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(7, -14);
      ctx.bezierCurveTo(-9, -23, 11, -33, 9, -46);
      ctx.stroke();

      // Mirror-Silver Crown Football
      ctx.fillStyle = makeSphereSilverGrad(0, -47, 8.8);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -47, 8.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-14, -56, 28, 44);
      drawDiamondGlint(-3, -51, 4.5, 1.1);
      break;
    }

    case 'ENC': {
      // 5. European Nations Championship: Tall classical sterling-silver Hellenistic
      // amphora vase with twin sculpted S-scroll handles and fluted neck on a silver plinth!
      drawSteppedPlinth(30, 11.5, 'ONYX', 'SILVER');
      drawChampionshipRibbons(-15, -39, 18);
      drawChampionshipRibbons(15, -39, 18);

      // Twin Sculpted S-Scroll Hellenistic Silver Handles
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.moveTo(side * 8.5, -43);
        ctx.bezierCurveTo(
          side * 20,
          -47,
          side * 19,
          -25,
          side * 8,
          -24,
        );
        ctx.stroke();
        ctx.strokeStyle = isLocked ? '#94a3b8' : '#ffffff';
        ctx.lineWidth = 2.4;
        ctx.stroke();
      });

      // Tall Classical Sterling-Silver Amphora Body & Flared Neck
      ctx.fillStyle = makeSilverGrad(-14, 14);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-10.5, -52);
      ctx.lineTo(10.5, -52);
      ctx.lineTo(6.5, -44);
      ctx.bezierCurveTo(14.5, -36, 12.5, -22, 4.5, -17);
      ctx.lineTo(6.5, -12);
      ctx.lineTo(-6.5, -12);
      ctx.lineTo(-4.5, -17);
      ctx.bezierCurveTo(-12.5, -22, -14.5, -36, -6.5, -44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Elliptical Flared Mouth Lip
      ctx.fillStyle = makeSilverGrad(-11, 11);
      ctx.beginPath();
      ctx.ellipse(0, -52, 10.5, 2.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-16, -55, 32, 43);
      drawDiamondGlint(-5, -52, 4.4, 0.4);
      break;
    }

    case 'CAC': {
      // 6. Pan-American Continental Trophy: Towering 4-tiered dark mahogany wood base
      // studded with miniature gold winner plaques supporting an ornate sterling-silver Grecian urn!
      // 4-Tiered Mahogany Drum Base (y = 0..-23)
      const tiers = [
        {w: 32, y0: 0, h: 5.5},
        {w: 28, y0: -5.5, h: 5.8},
        {w: 24.5, y0: -11.3, h: 5.8},
        {w: 21, y0: -17.1, h: 5.8},
      ];
      tiers.forEach((tr, rIdx) => {
        ctx.fillStyle = makePedestalGrad('MAHOGANY', -tr.w / 2, tr.w / 2);
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(-tr.w / 2, tr.y0 - tr.h, tr.w, tr.h, 1.6);
        ctx.fill();
        ctx.stroke();

        // Miniature 24K Gold Winner Plaques around each mahogany tier
        const cols = 4 - Math.floor(rIdx / 2);
        for (let c = -cols + 1; c < cols; c++) {
          ctx.fillStyle = isLocked ? '#34d399' : '#fbbf24';
          ctx.fillRect(c * 4.2 - 1.5, tr.y0 - tr.h + 1.5, 3.0, tr.h - 3);
        }
      });

      // Twin Curved Art-Deco Silver Urn Handles
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? '#94a3b8' : '#f8fafc';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(side * 8.5, -45);
        ctx.bezierCurveTo(side * 16.5, -46, side * 15, -31, side * 6.5, -30);
        ctx.stroke();
      });

      // Ornate Sterling-Silver Grecian Urn & Stepped Finial Lid (y = -23..-56)
      ctx.fillStyle = makeSilverGrad(-11, 11);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-9.5, -47);
      ctx.lineTo(9.5, -47);
      ctx.bezierCurveTo(10.5, -35, 6.5, -28, 3.8, -23);
      ctx.lineTo(-3.8, -23);
      ctx.bezierCurveTo(-6.5, -28, -10.5, -35, -9.5, -47);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Domed Silver Crown & Ball Finial
      ctx.beginPath();
      ctx.arc(0, -47, 7.5, Math.PI, 0);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = makeSphereGoldGrad(0, -54, 3.2);
      ctx.beginPath();
      ctx.arc(0, -54, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-16, -57, 32, 56);
      drawDiamondGlint(0, -55, 4.2, 1.3);
      break;
    }

    case 'AFN': {
      // 7. Africa Cup of Nations: Radiant sculpted golden solar-sphere trophy rising from
      // carved golden palm-leaf & map relief petals over triple malachite/gold rings!
      drawSteppedPlinth(31, 12, 'MALACHITE', 'GOLD');
      // Triple Gold Collar Rings
      [-11.5, -8.2, -5.0].forEach((ry) => {
        ctx.fillStyle = makeGoldGrad(-13, 13);
        ctx.fillRect(-12.5, ry, 25, 1.6);
      });

      // Carved Golden Palm-Leaf Sheaf Flaring Upward
      [-9, -4.5, 0, 4.5, 9].forEach((px, idx) => {
        ctx.fillStyle = makeGoldGrad(-15, 15);
        ctx.strokeStyle = isLocked ? holoRim : '#78350f';
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(px * 0.45, -12.5);
        ctx.quadraticCurveTo(px * 1.55, -27, px * 1.35, -39 + Math.abs(idx - 2) * 1.5);
        ctx.quadraticCurveTo(px * 0.6, -29, 0, -12.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Radiant Sculpted Golden Solar-Sphere with Continental Relief
      ctx.fillStyle = makeSphereGoldGrad(0, -45, 10.8);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, -45, 10.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      //Stylized Continental Relief Silhouette inside Golden Globe
      ctx.fillStyle = isLocked ? '#10b981' : '#fef9c3';
      ctx.beginPath();
      ctx.moveTo(-2.5, -50);
      ctx.lineTo(3.5, -49.5);
      ctx.lineTo(5.2, -45);
      ctx.lineTo(1.5, -38.5);
      ctx.lineTo(-1.2, -42);
      ctx.lineTo(-4.5, -45.5);
      ctx.closePath();
      ctx.fill();

      drawDiagonalSheenOverBox(-16, -56, 32, 44);
      drawDiamondGlint(-4, -50, 4.6, 0.7);
      break;
    }

    case 'ANC': {
      // 8. Asian Nations Cup: Blooming 8-petal sterling-silver & pearl-gold lotus
      // blossom chalice rising from a tiered flared silver base!
      drawSteppedPlinth(30, 12, 'RUBY', 'SILVER');

      // Pearl-Gold Sun Core nestled inside the Blooming Lotus
      ctx.fillStyle = makeSphereGoldGrad(0, -41, 8.2);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, -41, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 8 Blooming Layered Sterling-Silver Lotus Petals
      [-15, -10.5, -6, -2, 2, 6, 10.5, 15].forEach((px, idx) => {
        ctx.fillStyle =
          idx % 2 === 0 ? makeSilverGrad(-16, 16) : makeGoldGrad(-14, 14);
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 1.3;
        const tipY = -49 + Math.abs(px) * 0.42;
        ctx.beginPath();
        ctx.moveTo(px * 0.28, -12.5);
        ctx.quadraticCurveTo(px * 1.28, -28, px * 1.06, tipY);
        ctx.quadraticCurveTo(px * 0.42, -26, 0, -12.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      drawDiagonalSheenOverBox(-17, -53, 34, 42);
      drawDiamondGlint(0, -49, 4.6, 1.5);
      break;
    }

    case 'NGC': {
      // 9. North & Central American Gold Cup: Gleaming flared-wing 24K golden chalice
      // with sweeping vertical speed-blades cradling a central golden match ball!
      drawSteppedPlinth(32, 11.5, 'ONYX', 'GOLD');

      // Sweeping Outer Flared 24K Speed-Blades
      [-1, 1].forEach((side) => {
        ctx.fillStyle = makeGoldGrad(-18, 18);
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(side * 4.5, -12);
        ctx.bezierCurveTo(side * 19, -24, side * 21, -40, side * 14, -53);
        ctx.quadraticCurveTo(side * 9, -40, side * 3.5, -18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Central Fluted Golden Pillar & Match Ball
      ctx.fillStyle = makeGoldGrad(-9, 9);
      ctx.beginPath();
      ctx.moveTo(-8.5, -42);
      ctx.lineTo(8.5, -42);
      ctx.lineTo(4.8, -12);
      ctx.lineTo(-4.8, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = makeSphereGoldGrad(0, -45, 8.5);
      ctx.beginPath();
      ctx.arc(0, -45, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-19, -55, 38, 44);
      drawDiamondGlint(-12, -51, 4.2, 0.9);
      drawDiamondGlint(3, -48, 3.8, 2.2);
      break;
    }

    case 'ASE': {
      // 10. ASEAN Southeast Asian Championship: Twin curving golden Naga-crest / rice-stalk
      // blades rising around a faceted emerald-and-gold championship globe!
      drawSteppedPlinth(31, 11.5, 'RUBY', 'GOLD');

      // Faceted Emerald-Malachite & 24K Gold Unity Globe
      ctx.fillStyle = makePedestalGrad('MALACHITE', -10, 10);
      ctx.strokeStyle = isLocked ? holoRim : '#fbbf24';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, -39, 9.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Twin Curving Golden Naga-Crest / Rice-Stalk Blades Embracing the Globe
      [-1, 1].forEach((side) => {
        ctx.fillStyle = makeGoldGrad(-17, 17);
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(side * 4, -12);
        ctx.bezierCurveTo(side * 18, -22, side * 19, -41, side * 5.5, -53);
        ctx.quadraticCurveTo(side * 12, -39, side * 2, -16);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      drawDiagonalSheenOverBox(-18, -55, 36, 44);
      drawDiamondGlint(0, -44, 4.4, 1.2);
      break;
    }

    case 'AGN': {
      // 11. Arab & Gulf Nations Cup: Ornate gilded Arabian incense-censer & pearl-dome
      // golden goblet with geometric star latticework!
      drawSteppedPlinth(30, 11.5, 'MALACHITE', 'GOLD');

      // Gilded Dhow-Sail & Mabkhara Goblet Body
      ctx.fillStyle = makeGoldGrad(-14, 14);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-5.5, -12);
      ctx.lineTo(-3.5, -23);
      ctx.quadraticCurveTo(-15, -31, -12.5, -44);
      ctx.lineTo(12.5, -44);
      ctx.quadraticCurveTo(15, -31, 3.5, -23);
      ctx.lineTo(5.5, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Geometric 8-Point Star Lattice Band
      ctx.strokeStyle = isLocked ? '#34d399' : '#78350f';
      ctx.lineWidth = 1.1;
      for (let lx = -8; lx <= 8; lx += 4) {
        ctx.beginPath();
        ctx.moveTo(lx - 2, -39);
        ctx.lineTo(lx + 2, -33);
        ctx.moveTo(lx + 2, -39);
        ctx.lineTo(lx - 2, -33);
        ctx.stroke();
      }

      // Luminous Pearl-Dome Crown & Crescent Finial
      ctx.fillStyle = makeSphereSilverGrad(0, -46, 8.5);
      ctx.strokeStyle = isLocked ? holoRim : '#fbbf24';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -46, 8.2, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = isLocked ? '#34d399' : '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, -55.5, 2.6, 0.25 * Math.PI, 1.45 * Math.PI);
      ctx.stroke();

      drawDiagonalSheenOverBox(-15, -56, 30, 44);
      drawDiamondGlint(-3, -49, 4.2, 0.6);
      break;
    }

    case 'EEC': {
      // 12. European Elite Club Cup: Iconic wide-mouthed mirror-polished sterling-silver
      // amphora with sweeping oversized twin swan-neck handles, engraved crest band & ribbons!
      drawSteppedPlinth(30, 9.5, 'ONYX', 'SILVER');
      drawChampionshipRibbons(-20, -42, 22);
      drawChampionshipRibbons(20, -42, 22);

      // Oversized Twin Swan-Neck "Big Ears" Handles
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 5.2;
        ctx.beginPath();
        ctx.moveTo(side * 10.5, -42);
        ctx.bezierCurveTo(
          side * 25.5,
          -55,
          side * 25,
          -22,
          side * 8.5,
          -21,
        );
        ctx.stroke();

        ctx.strokeStyle = isLocked ? '#94a3b8' : '#ffffff';
        ctx.lineWidth = 2.8;
        ctx.stroke();
      });

      // Wide-Mouthed Mirror-Polished Sterling-Silver Amphora Body
      ctx.fillStyle = makeSilverGrad(-15, 15);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-14.5, -51);
      ctx.lineTo(14.5, -51);
      ctx.lineTo(10.5, -42);
      ctx.bezierCurveTo(15.5, -31, 13, -18, 4.8, -14);
      ctx.lineTo(11.5, -10);
      ctx.lineTo(-11.5, -10);
      ctx.lineTo(-4.8, -14);
      ctx.bezierCurveTo(-13, -18, -15.5, -31, -10.5, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gold-Lined Interior Mouth Rim & Engraved Star-Crest Band
      ctx.fillStyle = makeGoldGrad(-14, 14);
      ctx.beginPath();
      ctx.ellipse(0, -51, 14.2, 3.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = isLocked ? '#34d399' : '#64748b';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-11.5, -31);
      ctx.lineTo(11.5, -31);
      ctx.moveTo(-11.2, -27.5);
      ctx.lineTo(11.2, -27.5);
      ctx.stroke();

      drawDiagonalSheenOverBox(-18, -54, 36, 44);
      drawDiamondGlint(-8, -51, 4.8, 0.3);
      drawDiamondGlint(18, -46, 3.8, 1.9);
      break;
    }

    case 'ECT': {
      // 13. European Continental Trophy: Heavy octagonal-fluted handleless sterling-silver
      // & gold-lined marble-base chalice with sculpted relief players around the waist!
      drawSteppedPlinth(30, 14, 'MAHOGANY', 'GOLD');

      // Sculpted Relief Footballer Ring around Golden Collar (y = -14..-20)
      ctx.fillStyle = makeGoldGrad(-10, 10);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.roundRect(-9.5, -20.5, 19, 6.5, 2);
      ctx.fill();
      ctx.stroke();
      [-6, -2, 2, 6].forEach((rx) => {
        ctx.fillStyle = isLocked ? '#34d399' : '#fef9c3';
        ctx.beginPath();
        ctx.arc(rx, -18.5, 1.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(rx - 0.8, -17.2, 1.6, 2.6);
      });

      // Heavy Octagonal-Fluted Handleless Sterling-Silver Chalice (y = -20.5..-52)
      ctx.fillStyle = makeSilverGrad(-16, 16);
      ctx.beginPath();
      ctx.moveTo(-15.5, -51);
      ctx.lineTo(15.5, -51);
      ctx.lineTo(9.2, -20.5);
      ctx.lineTo(-9.2, -20.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Octagonal Vertical Facet Ridges
      ctx.strokeStyle = isLocked ? 'rgba(52,211,153,0.45)' : 'rgba(71,85,105,0.55)';
      ctx.lineWidth = 1.1;
      [-7.5, -2.5, 2.5, 7.5].forEach((fx) => {
        ctx.beginPath();
        ctx.moveTo(fx * 1.35, -50.5);
        ctx.lineTo(fx * 0.8, -21);
        ctx.stroke();
      });

      // Gold-Lined Interior Mouth
      ctx.fillStyle = makeGoldGrad(-15, 15);
      ctx.beginPath();
      ctx.ellipse(0, -51, 15.2, 3.0, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-16, -54, 32, 42);
      drawDiamondGlint(-9, -51, 4.5, 1.0);
      break;
    }

    case 'ECS': {
      // 14. European Conference Shield: Architectural open-ribbed silver spire basket
      // twisting upward to a brushed-brass lip ring!
      drawSteppedPlinth(30, 11, 'MALACHITE', 'SILVER');

      // Emerald Inner Core Glow Column
      ctx.fillStyle = isLocked
        ? 'rgba(16, 185, 129, 0.25)'
        : 'rgba(34, 197, 94, 0.34)';
      ctx.beginPath();
      ctx.moveTo(-11, -50);
      ctx.lineTo(11, -50);
      ctx.lineTo(6, -12);
      ctx.lineTo(-6, -12);
      ctx.closePath();
      ctx.fill();

      // 6 Twisting Architectural Open-Ribbed Silver Spire Struts
      for (let i = -2.5; i <= 2.5; i += 1) {
        const botX = i * 3.2;
        const topX = i * 5.2 + (i < 0 ? 2 : -2);
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 3.6;
        ctx.beginPath();
        ctx.moveTo(botX, -12);
        ctx.bezierCurveTo(botX * 1.4, -26, topX * 0.7, -38, topX, -50);
        ctx.stroke();

        ctx.strokeStyle = isLocked ? '#94a3b8' : '#f8fafc';
        ctx.lineWidth = 2.0;
        ctx.stroke();
      }

      // Brushed-Brass Lip Ring at Apex
      ctx.fillStyle = makeGoldGrad(-15, 15);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, -50.5, 14.5, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-16, -54, 32, 42);
      drawDiamondGlint(8, -50.5, 4.4, 0.7);
      break;
    }

    case 'SAL': {
      // 15. South American Liberators Cup: Monumental 3-tier mahogany drum pedestal
      // covered in silver winner shields, surmounted by a gleaming silver globe & golden striker mid-kick!
      const drumTiers = [
        {w: 34, y0: 0, h: 7.5},
        {w: 30, y0: -7.5, h: 7.5},
        {w: 26, y0: -15, h: 7.5},
      ];
      drumTiers.forEach((dt) => {
        ctx.fillStyle = makePedestalGrad('MAHOGANY', -dt.w / 2, dt.w / 2);
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-dt.w / 2, dt.y0 - dt.h, dt.w, dt.h, 2);
        ctx.fill();
        ctx.stroke();

        // Rows of Miniature Silver & Gold Winner Shields
        for (let sx = -dt.w / 2 + 4; sx <= dt.w / 2 - 4; sx += 5.2) {
          ctx.fillStyle = isLocked
            ? '#64748b'
            : Math.round(sx) % 2 === 0
              ? '#f8fafc'
              : '#fbbf24';
          ctx.fillRect(sx - 1.5, dt.y0 - dt.h + 1.8, 3.0, 3.8);
        }
      });

      // Silver Stem, Twin Loop Ear Handles & Gleaming Meridian Silver Globe
      ctx.fillStyle = makeSilverGrad(-6, 6);
      ctx.fillRect(-4.5, -28, 9, 5.5);

      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? '#94a3b8' : '#ffffff';
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.arc(side * 10.5, -37, 5.2, side < 0 ? Math.PI * 0.5 : -Math.PI * 0.5, side < 0 ? Math.PI * 1.5 : Math.PI * 0.5);
        ctx.stroke();
      });

      ctx.fillStyle = makeSphereSilverGrad(0, -37.5, 10.8);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -37.5, 10.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Golden Striker Silhouette Mid-Kick at Apex!
      ctx.strokeStyle = isLocked ? '#34d399' : '#fbbf24';
      ctx.lineWidth = 2.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(-1, -56.5, 2.1, 0, Math.PI * 2);
      ctx.moveTo(-1, -54.2);
      ctx.lineTo(-1, -50);
      ctx.lineTo(-3.5, -48);
      ctx.moveTo(-1, -50.5);
      ctx.lineTo(5.5, -53.5);
      ctx.moveTo(-5, -53);
      ctx.lineTo(4, -55);
      ctx.stroke();

      drawDiagonalSheenOverBox(-17, -58, 34, 58);
      drawDiamondGlint(5.5, -54, 4.2, 1.4);
      break;
    }

    case 'AEC': {
      // 16. Asian Elite Club Cup: Contemporary angular titanium-silver prism chalice
      // with glowing cyan/gold inlay channels!
      drawSteppedPlinth(31, 11.5, 'ONYX', 'SILVER');

      // Angular Titanium-Silver Geometric Prism Chalice
      ctx.fillStyle = makeSilverGrad(-17, 17);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-16.5, -51);
      ctx.lineTo(-7, -47);
      ctx.lineTo(0, -52);
      ctx.lineTo(7, -47);
      ctx.lineTo(16.5, -51);
      ctx.lineTo(9.5, -24);
      ctx.lineTo(5.5, -12);
      ctx.lineTo(-5.5, -12);
      ctx.lineTo(-9.5, -24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Glowing Cyan & 24K Gold Inlay Channels
      ctx.strokeStyle = isLocked ? '#34d399' : '#22d3ee';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-8.5, -45);
      ctx.lineTo(-3.2, -16);
      ctx.moveTo(8.5, -45);
      ctx.lineTo(3.2, -16);
      ctx.stroke();

      ctx.strokeStyle = isLocked ? '#6ee7b7' : '#fbbf24';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(0, -49);
      ctx.lineTo(0, -15);
      ctx.stroke();

      drawDiagonalSheenOverBox(-17, -53, 34, 42);
      drawDiamondGlint(0, -52, 4.5, 0.8);
      break;
    }

    case 'ASC': {
      // 17. African Club Super Cup: Twin-handled 24K gold & obsidian chalice
      // topped by a radiant diamond-cut star & globe!
      drawSteppedPlinth(31, 12, 'ONYX', 'GOLD');

      // Twin Angular Gold Handles
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? '#34d399' : '#fbbf24';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(side * 8.5, -39);
        ctx.lineTo(side * 16.5, -36);
        ctx.lineTo(side * 12.5, -22);
        ctx.lineTo(side * 5.5, -20);
        ctx.stroke();
      });

      // 24K Gold & Obsidian Obelisk Chalice Body
      ctx.fillStyle = makeGoldGrad(-11, 11);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-10.5, -41);
      ctx.lineTo(10.5, -41);
      ctx.lineTo(5.5, -12);
      ctx.lineTo(-5.5, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Radiant Diamond-Cut 8-Point Star & Globe Crown
      ctx.fillStyle = makeSphereGoldGrad(0, -48.5, 7.2);
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8 - Math.PI / 2;
        const rad = i % 2 === 0 ? 9.5 : 4.2;
        const px = Math.cos(a) * rad;
        const py = -48.5 + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-17, -57, 34, 45);
      drawDiamondGlint(0, -56, 4.6, 1.6);
      break;
    }

    case 'ENG1': {
      // 18. English Top-Flight First Division: Tall regal sterling-silver cylinder cup
      // topped by a jeweled Royal Golden Sovereign Crown with crimson velvet cushion & streaming ribbons!
      drawSteppedPlinth(31, 11.5, 'ONYX', 'GOLD');
      drawChampionshipRibbons(-17, -41, 23);
      drawChampionshipRibbons(17, -41, 23);

      // Twin Lion-Scroll Sterling Handles
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.moveTo(side * 10.5, -42);
        ctx.bezierCurveTo(side * 20, -44, side * 19, -24, side * 8.5, -24);
        ctx.stroke();
        ctx.strokeStyle = isLocked ? '#94a3b8' : '#ffffff';
        ctx.lineWidth = 2.4;
        ctx.stroke();
      });

      // Tall Regal Sterling-Silver Cylinder Cup Body
      ctx.fillStyle = makeSilverGrad(-13, 13);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-12, -45);
      ctx.lineTo(12, -45);
      ctx.lineTo(8.5, -12);
      ctx.lineTo(-8.5, -12);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Crimson Velvet Cushion inside Jeweled Royal Golden Sovereign Crown!
      ctx.fillStyle = isLocked ? '#065f46' : '#dc2626';
      ctx.beginPath();
      ctx.arc(0, -45.5, 8.5, Math.PI, 0);
      ctx.fill();

      ctx.fillStyle = makeGoldGrad(-13, 13);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-11.5, -45);
      ctx.lineTo(-13.5, -53.5);
      ctx.lineTo(-5.5, -49);
      ctx.lineTo(0, -56.5);
      ctx.lineTo(5.5, -49);
      ctx.lineTo(13.5, -53.5);
      ctx.lineTo(11.5, -45);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Ruby & Emerald Crown Jewels
      [-7, 0, 7].forEach((jx, ji) => {
        ctx.fillStyle = isLocked
          ? '#34d399'
          : ji === 1
            ? '#ef4444'
            : '#10b981';
        ctx.beginPath();
        ctx.arc(jx, -47, 1.3, 0, Math.PI * 2);
        ctx.fill();
      });

      drawDiagonalSheenOverBox(-18, -57, 36, 45);
      drawDiamondGlint(0, -56.5, 4.8, 0.2);
      break;
    }

    case 'ESP1': {
      // 19. Spanish Primera División: Wide sculptural silver coupe bowl with sweeping
      // horizontal ribbon handles & embedded gemstone cabochons!
      drawSteppedPlinth(32, 12, 'ONYX', 'SILVER');

      // Sweeping Horizontal Ribbon Handles
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.moveTo(side * 13.5, -45);
        ctx.quadraticCurveTo(side * 23, -42, side * 12, -29);
        ctx.stroke();
        ctx.strokeStyle = isLocked ? '#94a3b8' : '#ffffff';
        ctx.lineWidth = 2.4;
        ctx.stroke();
      });

      // Wide Sculptural Sterling-Silver Coupe Bowl
      ctx.fillStyle = makeSilverGrad(-17, 17);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-16.5, -48);
      ctx.lineTo(16.5, -48);
      ctx.bezierCurveTo(15.5, -28, 8.5, -21, 5.5, -12);
      ctx.lineTo(-5.5, -12);
      ctx.bezierCurveTo(-8.5, -21, -15.5, -28, -16.5, -48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Golden Collar Band Studded with Ruby, Sapphire & Emerald Gemstone Cabochons
      ctx.fillStyle = makeGoldGrad(-10, 10);
      ctx.fillRect(-7.5, -20.5, 15, 3.6);
      [-4.5, 0, 4.5].forEach((gx, gi) => {
        ctx.fillStyle = isLocked
          ? '#34d399'
          : gi === 0
            ? '#ef4444'
            : gi === 1
              ? '#2563eb'
              : '#10b981';
        ctx.beginPath();
        ctx.arc(gx, -18.7, 1.3, 0, Math.PI * 2);
        ctx.fill();
      });

      drawDiagonalSheenOverBox(-18, -50, 36, 38);
      drawDiamondGlint(-10, -48, 4.5, 1.1);
      break;
    }

    case 'ITA1': {
      // 20. Italian Calcio First Division: Sleek twisted spiral-ribbon 24K gold &
      // lapis-lazuli tower cup on a Carrara-white & onyx-banded base!
      drawSteppedPlinth(30, 13, 'LAPIS', 'GOLD');
      // Carrara-White, Emerald & Crimson Tricolore Inlay Bands on Base
      if (!isLocked) {
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(-12, -12.2, 8, 2.2);
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(-4, -12.2, 8, 2.2);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(4, -12.2, 8, 2.2);
      }

      // Flaring Twisted Spiral-Ribbon 24K Gold Tower Cup
      ctx.fillStyle = makeGoldGrad(-17, 17);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-5.2, -13);
      ctx.bezierCurveTo(-7, -27, -14, -39, -16.5, -51);
      ctx.lineTo(16.5, -51);
      ctx.bezierCurveTo(14, -39, 7, -27, 5.2, -13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Helical Spiral Vortex Gold Ribbons
      ctx.strokeStyle = isLocked ? '#34d399' : '#fef9c3';
      ctx.lineWidth = 1.8;
      [-39, -31, -23].forEach((sy, idx) => {
        const wSpan = 13 - idx * 2.5;
        ctx.beginPath();
        ctx.moveTo(-wSpan, sy - 4);
        ctx.quadraticCurveTo(0, sy + 2, wSpan * 0.85, sy + 5);
        ctx.stroke();
      });

      // Elliptical Polished Gold Rim with Lapis Ring
      ctx.fillStyle = makePedestalGrad('LAPIS', -16, 16);
      ctx.strokeStyle = isLocked ? holoRim : '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(0, -51, 16.5, 4.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-17, -55, 34, 42);
      drawDiamondGlint(-9, -51, 4.6, 0.5);
      break;
    }

    case 'GER1': {
      // 21. German First Division: Iconic circular radial Championship Silver Shield
      // engraved with sunburst rays and 5 tourmaline cabochon gems!
      drawSteppedPlinth(32, 10.5, 'ONYX', 'SILVER');

      const shY = -32.5;
      const shR = 21.5;

      // Outer Beveled Mirror-Silver Championship Shield Plate
      ctx.fillStyle = makeSilverGrad(-shR, shR);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, shY, shR, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Inner Engraved Filigree Ring
      ctx.strokeStyle = isLocked ? '#34d399' : '#64748b';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, shY, 15.8, 0, Math.PI * 2);
      ctx.stroke();

      // 16-Ray Engraved Sunburst Star in Center
      ctx.fillStyle = makeGoldGrad(-13, 13);
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i * Math.PI) / 8;
        const rad = i % 2 === 0 ? 13.5 : 5.8;
        const px = Math.cos(a) * rad;
        const py = shY + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      // 5 Glowing Amber-Tourmaline Cabochon Gems around Rim
      for (let g = 0; g < 5; g++) {
        const ga = (g * Math.PI * 2) / 5 - Math.PI / 2;
        const gx = Math.cos(ga) * 18.4;
        const gy = shY + Math.sin(ga) * 18.4;
        ctx.fillStyle = isLocked ? '#10b981' : '#d97706';
        ctx.strokeStyle = isLocked ? '#6ee7b7' : '#fef08a';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(gx, gy, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      drawDiagonalSheenOverBox(-22, -54, 44, 44);
      drawDiamondGlint(-9, shY - 14, 4.6, 1.3);
      break;
    }

    case 'FRA1': {
      // 22. French Première Division: Avant-garde Hexagonal Mirror-Platinum Shield
      // mounted at a stylish dynamic angle on a brushed steel pedestal!
      drawSteppedPlinth(31, 11.5, 'LAPIS', 'SILVER');

      ctx.save();
      ctx.translate(0, -33.5);
      ctx.rotate(-0.12);

      // Outer Faceted Mirror-Platinum Hexagon
      ctx.fillStyle = makeSilverGrad(-21, 21);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const px = Math.cos(a) * 20.5;
        const py = Math.sin(a) * 20.5;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Inner Recessed Brushed-Gold Hexagon Ring & Center Disc
      ctx.strokeStyle = isLocked ? '#34d399' : '#fbbf24';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3 - Math.PI / 6;
        const px = Math.cos(a) * 12.5;
        const py = Math.sin(a) * 12.5;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.fillStyle = makeSphereGoldGrad(0, 0, 5.5);
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      drawDiagonalSheenOverBox(-21, -54, 42, 43);
      drawDiamondGlint(9, -48, 4.5, 0.9);
      break;
    }

    case 'BRA1': {
      // 23. Brazilian Série A National League: Futuristic multi-layered golden
      // samba-wave sculptural tower cradling a mirror-silver football at its apex!
      drawSteppedPlinth(31, 12, 'MALACHITE', 'GOLD');

      // 5 Ascending Curved 24K Golden Samba-Wave Blades
      [-11, -5.5, 0, 5.5, 11].forEach((bx, idx) => {
        ctx.fillStyle = makeGoldGrad(-16, 16);
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 1.3;
        const hPeak = -51 + Math.abs(idx - 2) * 3.5;
        ctx.beginPath();
        ctx.moveTo(bx * 0.45, -12.5);
        ctx.bezierCurveTo(bx * 1.45, -26, -bx * 0.5, -37, bx * 1.15, hPeak);
        ctx.lineTo(bx * 0.75 + 2.5, hPeak + 3);
        ctx.bezierCurveTo(-bx * 0.2, -35, bx * 0.9, -24, bx * 0.45 + 2.8, -12.5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Mirror-Silver Match Football at Apex
      ctx.fillStyle = makeSphereSilverGrad(0, -47.5, 8.2);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -47.5, 8.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-17, -56, 34, 44);
      drawDiamondGlint(-3, -52, 4.6, 1.7);
      break;
    }

    case 'EKC':
    default: {
      // 24. Historic English Knockout Cup: Classic Victorian embossed sterling-silver
      // twin-ear goblet with a domed finial lid and long heritage ribbons!
      drawSteppedPlinth(31, 12.5, 'ONYX', 'SILVER');
      drawChampionshipRibbons(-18.5, -41, 24);
      drawChampionshipRibbons(18.5, -41, 24);

      // Ornate Twin Victorian S-Ear Handles
      [-1, 1].forEach((side) => {
        ctx.strokeStyle = isLocked ? holoRim : ink;
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.moveTo(side * 10.5, -42);
        ctx.bezierCurveTo(side * 21.5, -46, side * 20, -25, side * 7.5, -25);
        ctx.stroke();
        ctx.strokeStyle = isLocked ? '#94a3b8' : '#ffffff';
        ctx.lineWidth = 2.4;
        ctx.stroke();
      });

      // Classic Embossed Sterling-Silver Goblet Body & Stem
      ctx.fillStyle = makeSilverGrad(-13, 13);
      ctx.strokeStyle = isLocked ? holoRim : ink;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-12.5, -44);
      ctx.lineTo(12.5, -44);
      ctx.bezierCurveTo(12, -29, 7.5, -22, 3.8, -19);
      ctx.lineTo(5.8, -12.5);
      ctx.lineTo(-5.8, -12.5);
      ctx.lineTo(-3.8, -19);
      ctx.bezierCurveTo(-7.5, -22, -12, -29, -12.5, -44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Victorian Embossed Floral Repoussé Waist Band
      ctx.fillStyle = makeGoldGrad(-12, 12);
      ctx.fillRect(-11.2, -35.5, 22.4, 3.2);

      // Domed Sterling Lid & Champion Finial Figure
      ctx.fillStyle = makeSilverGrad(-12, 12);
      ctx.beginPath();
      ctx.arc(0, -44, 11.2, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = makeSphereGoldGrad(0, -56, 2.8);
      ctx.beginPath();
      ctx.arc(0, -56, 2.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawDiagonalSheenOverBox(-18, -58, 36, 46);
      drawDiamondGlint(0, -56.5, 4.6, 0.4);
      break;
    }
  }

  ctx.restore();
}

/**
 * Crisp Inline Multi-Stop Metallic Vector Badge (`<TournamentCupEmblem />` / `<TournamentCupBadge />`)
 * Replaces plain generic `🏆` emojis in headers, `Select Team & Cup`, `09. Tournament`, and `15. Trophies`
 * with bespoke 24K gold / mirror sterling-silver vector silhouettes!
 */
export function TournamentCupEmblem({
  tournamentId,
  size = 28,
  isLocked = false,
  className = '',
}: {
  tournamentId: WorldTournamentId | string;
  size?: number;
  isLocked?: boolean;
  className?: string;
}) {
  const normId = normalizeTournamentId(tournamentId);
  const uid = React.useId().replace(/:/g, '');
  const goldId = `cup-gold-${uid}`;
  const silverId = `cup-silv-${uid}`;
  const baseId = `cup-base-${uid}`;

  const vis =
    TOURNAMENT_TROPHY_VISUALS[normId] || TOURNAMENT_TROPHY_VISUALS.GWC;
  const isGoldPrimary = [
    'GWC',
    'WCI',
    'OLY',
    'AFN',
    'NGC',
    'ASE',
    'AGN',
    'ASC',
    'ITA1',
    'BRA1',
  ].includes(normId);
  const bodyFill = `url(#${isGoldPrimary ? goldId : silverId})`;
  const accentFill = `url(#${isGoldPrimary ? silverId : goldId})`;
  const strokeCol = isLocked ? '#10b981' : '#020617';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={`shrink-0 drop-shadow ${className}`}>
      <defs>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="0%">
          {isLocked ? (
            <>
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="48%" stopColor="#64748b" />
              <stop offset="56%" stopColor="#cbd5e1" />
              <stop offset="100%" stopColor="#0f172a" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#78350F" />
              <stop offset="22%" stopColor="#B45309" />
              <stop offset="45%" stopColor="#F59E0B" />
              <stop offset="55%" stopColor="#FEF08A" />
              <stop offset="78%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </>
          )}
        </linearGradient>
        <linearGradient id={silverId} x1="0%" y1="0%" x2="100%" y2="0%">
          {isLocked ? (
            <>
              <stop offset="0%" stopColor="#090d16" />
              <stop offset="48%" stopColor="#475569" />
              <stop offset="56%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#0f172a" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#334155" />
              <stop offset="24%" stopColor="#64748B" />
              <stop offset="46%" stopColor="#CBD5E1" />
              <stop offset="54%" stopColor="#FFFFFF" />
              <stop offset="78%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#475569" />
            </>
          )}
        </linearGradient>
        <linearGradient id={baseId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#020617" />
          <stop
            offset="50%"
            stopColor={isLocked ? '#1e293b' : vis.baseColor || '#1e293b'}
          />
          <stop offset="100%" stopColor="#020617" />
        </linearGradient>
      </defs>

      {/* Exterior Twinkling Stars & Sparkles Outside the Inner Cup Display Zone */}
      <polygon
        points="4.5,3 5.2,4.8 7,5.5 5.2,6.2 4.5,8 3.8,6.2 2,5.5 3.8,4.8"
        fill={isLocked ? '#34d399' : '#fde047'}
      />
      <polygon
        points="35.5,4 36.2,5.8 38,6.5 36.2,7.2 35.5,9 34.8,7.2 33,6.5 34.8,5.8"
        fill={isLocked ? '#6ee7b7' : '#fbbf24'}
      />
      <circle cx="3.2" cy="20" r="1.2" fill={isLocked ? '#34d399' : '#fef08a'} />
      <circle cx="36.8" cy="21" r="1.2" fill={isLocked ? '#34d399' : '#fef08a'} />
      <polygon
        points="35.2,31.5 35.8,33 37.3,33.6 35.8,34.2 35.2,35.7 34.6,34.2 33.1,33.6 34.6,33"
        fill={isLocked ? '#34d399' : '#fde047'}
      />

      {/* Clean Unobstructed Inner Cup Display Box */}
      <rect
        x="5.5"
        y="4"
        width="29"
        height="33"
        rx="7"
        fill="#090d16"
        stroke={isLocked ? '#10b981' : '#fbbf24'}
        strokeOpacity={isLocked ? '0.6' : '0.75'}
        strokeWidth="1.4"
      />

      {/* Bespoke Silhouette per Competition Family */}
      {normId === 'GWC' || normId === 'AFN' ? (
        <>
          <rect
            x="11"
            y="30"
            width="18"
            height="5"
            rx="1.5"
            fill={`url(#${baseId})`}
            stroke="#10b981"
            strokeWidth="1"
          />
          <path
            d="M13,30 C11,23 16,20 12,14 L16,15 C18,21 22,21 24,15 L28,14 C24,20 29,23 27,30 Z"
            fill={bodyFill}
            stroke={strokeCol}
            strokeWidth="1.1"
          />
          <circle
            cx="20"
            cy="11.5"
            r="6.2"
            fill={bodyFill}
            stroke={strokeCol}
            strokeWidth="1.1"
          />
        </>
      ) : normId === 'GER1' ? (
        <>
          <rect
            x="12"
            y="31"
            width="16"
            height="4"
            rx="1.2"
            fill={`url(#${baseId})`}
          />
          <circle
            cx="20"
            cy="18.5"
            r="11.5"
            fill={bodyFill}
            stroke={strokeCol}
            strokeWidth="1.2"
          />
          <circle
            cx="20"
            cy="18.5"
            r="6.2"
            fill={accentFill}
            stroke={strokeCol}
            strokeWidth="0.9"
          />
        </>
      ) : normId === 'FRA1' ? (
        <>
          <rect
            x="12"
            y="31"
            width="16"
            height="4"
            rx="1.2"
            fill={`url(#${baseId})`}
          />
          <polygon
            points="20,6.5 30.5,12.5 30.5,24.5 20,30.5 9.5,24.5 9.5,12.5"
            fill={bodyFill}
            stroke={strokeCol}
            strokeWidth="1.2"
          />
          <circle cx="20" cy="18.5" r="4.2" fill={accentFill} />
        </>
      ) : normId === 'CAC' || normId === 'SAL' ? (
        <>
          <path
            d="M10,35 L30,35 L27,22 L13,22 Z"
            fill={isLocked ? '#1e293b' : '#78350f'}
            stroke="#fbbf24"
            strokeWidth="1"
          />
          <circle
            cx="20"
            cy="14.5"
            r="6.8"
            fill={bodyFill}
            stroke={strokeCol}
            strokeWidth="1.1"
          />
          <circle cx="20" cy="6.8" r="2.1" fill={accentFill} />
        </>
      ) : normId === 'ENG1' ? (
        <>
          <rect
            x="11"
            y="31"
            width="18"
            height="4"
            rx="1.2"
            fill={`url(#${baseId})`}
          />
          <path
            d="M13,13 L27,13 L24.5,31 L15.5,31 Z"
            fill={bodyFill}
            stroke={strokeCol}
            strokeWidth="1.1"
          />
          <path
            d="M13,13 C7,12 7,22 14,23 M27,13 C33,12 33,22 26,23"
            fill="none"
            stroke={bodyFill}
            strokeWidth="2.1"
          />
          <polygon
            points="13.5,13 12,7.5 17,10.5 20,6 23,10.5 28,7.5 26.5,13"
            fill={accentFill}
            stroke={strokeCol}
            strokeWidth="0.9"
          />
        </>
      ) : (
        <>
          <rect
            x="11"
            y="31"
            width="18"
            height="4"
            rx="1.2"
            fill={`url(#${baseId})`}
          />
          <path
            d="M13,12 C6,7 6,23 14,24 M27,12 C34,7 34,23 26,24"
            fill="none"
            stroke={bodyFill}
            strokeWidth="2.2"
          />
          <path
            d="M11.5,9 L28.5,9 L25,24 L22,27 L23,31 L17,31 L18,27 L15,24 Z"
            fill={bodyFill}
            stroke={strokeCol}
            strokeWidth="1.1"
          />
          <ellipse cx="20" cy="9" rx="8.5" ry="2" fill={accentFill} />
        </>
      )}

    </svg>
  );
}

export const TournamentCupBadge = TournamentCupEmblem;

/**
 * Renders crisp cel-shaded 5-point Championship Stars (★), 4-point Diamond Sparkles (✦),
 * and radiant micro-stars strictly OUTSIDE a cup display zone `(zoneX, zoneY, zoneW, zoneH)`
 * so the sculpted cup and its display frame stay 100% crystal-clear and unobstructed!
 */
export function drawExteriorCupShowcaseStars(
  ctx: CanvasRenderingContext2D,
  zoneX: number,
  zoneY: number,
  zoneW: number,
  zoneH: number,
  animTime: number,
  options?: {
    compact?: boolean;
    primaryColor?: string;
    secondaryColor?: string;
  },
): void {
  const compact = Boolean(options?.compact);
  const colGold = options?.primaryColor || '#fbbf24';
  const colAccent = options?.secondaryColor || '#34d399';
  const t = Number.isFinite(animTime) ? animTime : 0;

  const draw5PointStar = (
    sx: number,
    sy: number,
    outerR: number,
    fillHex: string,
    rot: number,
    alpha: number,
  ) => {
    const rOut = Math.max(1.5, outerR);
    const rIn = rOut * 0.44;
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.translate(sx, sy);
    ctx.rotate(rot);
    ctx.fillStyle = fillHex;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = compact ? 1.1 : 1.5;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? rOut : rIn;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Inner bright core highlight
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.6, rIn * 0.48), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const draw4PointSparkle = (
    sx: number,
    sy: number,
    radius: number,
    fillHex: string,
    alpha: number,
  ) => {
    const r = Math.max(1.5, radius);
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.translate(sx, sy);
    ctx.fillStyle = fillHex;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = compact ? 0.8 : 1.1;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0);
    ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r);
    ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0);
    ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  const nodes: Array<{
    x: number;
    y: number;
    kind: 'STAR5' | 'SPARKLE4' | 'DOT';
    size: number;
    color: string;
    phase: number;
  }> = compact
    ? [
        {x: zoneX - 10, y: zoneY + zoneH * 0.12, kind: 'STAR5', size: 4.8, color: colGold, phase: 0.2},
        {x: zoneX - 17, y: zoneY + zoneH * 0.36, kind: 'SPARKLE4', size: 5.2, color: '#fef08a', phase: 1.4},
        {x: zoneX - 11, y: zoneY + zoneH * 0.62, kind: 'STAR5', size: 4.0, color: colAccent, phase: 2.5},
        {x: zoneX - 16, y: zoneY + zoneH * 0.82, kind: 'DOT', size: 2.0, color: '#fef08a', phase: 3.3},
        {x: zoneX + zoneW + 10, y: zoneY + zoneH * 0.12, kind: 'STAR5', size: 4.8, color: colGold, phase: 0.9},
        {x: zoneX + zoneW + 17, y: zoneY + zoneH * 0.36, kind: 'SPARKLE4', size: 5.2, color: '#fef08a', phase: 2.1},
        {x: zoneX + zoneW + 11, y: zoneY + zoneH * 0.62, kind: 'STAR5', size: 4.0, color: colAccent, phase: 3.1},
        {x: zoneX + zoneW + 16, y: zoneY + zoneH * 0.82, kind: 'DOT', size: 2.0, color: '#fef08a', phase: 4.0},
      ]
    : [
        // Left Exterior Arc Outside Display Box
        {x: zoneX - 18, y: zoneY + zoneH * 0.08, kind: 'STAR5', size: 8.5, color: colGold, phase: 0.1},
        {x: zoneX - 36, y: zoneY + zoneH * 0.24, kind: 'SPARKLE4', size: 9.5, color: '#fef08a', phase: 1.1},
        {x: zoneX - 22, y: zoneY + zoneH * 0.42, kind: 'STAR5', size: 6.8, color: colAccent, phase: 2.2},
        {x: zoneX - 40, y: zoneY + zoneH * 0.58, kind: 'SPARKLE4', size: 8.2, color: colGold, phase: 3.0},
        {x: zoneX - 20, y: zoneY + zoneH * 0.75, kind: 'STAR5', size: 7.4, color: '#fde047', phase: 3.9},
        {x: zoneX - 32, y: zoneY + zoneH * 0.14, kind: 'DOT', size: 2.8, color: '#ffffff', phase: 0.6},
        {x: zoneX - 30, y: zoneY + zoneH * 0.68, kind: 'DOT', size: 2.6, color: colAccent, phase: 2.7},
        // Right Exterior Arc Outside Display Box
        {x: zoneX + zoneW + 18, y: zoneY + zoneH * 0.08, kind: 'STAR5', size: 8.5, color: colGold, phase: 0.7},
        {x: zoneX + zoneW + 36, y: zoneY + zoneH * 0.24, kind: 'SPARKLE4', size: 9.5, color: '#fef08a', phase: 1.8},
        {x: zoneX + zoneW + 22, y: zoneY + zoneH * 0.42, kind: 'STAR5', size: 6.8, color: colAccent, phase: 2.9},
        {x: zoneX + zoneW + 40, y: zoneY + zoneH * 0.58, kind: 'SPARKLE4', size: 8.2, color: colGold, phase: 3.7},
        {x: zoneX + zoneW + 20, y: zoneY + zoneH * 0.75, kind: 'STAR5', size: 7.4, color: '#fde047', phase: 4.5},
        {x: zoneX + zoneW + 32, y: zoneY + zoneH * 0.14, kind: 'DOT', size: 2.8, color: '#ffffff', phase: 1.4},
        {x: zoneX + zoneW + 30, y: zoneY + zoneH * 0.68, kind: 'DOT', size: 2.6, color: colAccent, phase: 3.4},
      ];

  // Add top-outer corner stars when there is headroom above zoneY
  if (!compact && zoneY >= 26) {
    nodes.push(
      {x: zoneX - 10, y: zoneY - 11, kind: 'SPARKLE4', size: 7.8, color: '#fef08a', phase: 1.5},
      {x: zoneX + zoneW + 10, y: zoneY - 11, kind: 'SPARKLE4', size: 7.8, color: '#fef08a', phase: 2.6},
    );
  }

  for (const n of nodes) {
    const wave = Math.sin(t * 3.8 + n.phase);
    const bobY = Math.cos(t * 2.6 + n.phase) * (compact ? 1.2 : 2.5);
    const scalePulse = 0.74 + 0.3 * ((wave + 1) * 0.5);
    const alphaPulse = 0.52 + 0.48 * ((wave + 1) * 0.5);

    if (n.kind === 'STAR5') {
      draw5PointStar(
        n.x,
        n.y + bobY,
        n.size * scalePulse,
        n.color,
        Math.sin(t * 1.8 + n.phase) * 0.22,
        alphaPulse,
      );
    } else if (n.kind === 'SPARKLE4') {
      draw4PointSparkle(
        n.x,
        n.y + bobY,
        n.size * scalePulse,
        n.color,
        alphaPulse,
      );
    } else {
      ctx.save();
      ctx.globalAlpha = alphaPulse;
      ctx.fillStyle = n.color;
      ctx.beginPath();
      ctx.arc(n.x, n.y + bobY, Math.max(1, n.size * scalePulse), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}

export function drawBespokeTournamentTrophy(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  tournamentId: WorldTournamentId | string,
  isLocked: boolean,
  clubPrimary: string,
  clubSecondary: string,
  animTime: number,
) {
  drawLuxuryTournamentCup(
    ctx,
    cx,
    cy + 27 * scale,
    scale,
    tournamentId,
    isLocked,
    animTime,
    [clubPrimary, clubSecondary],
  );
}

export interface TrophyVaultStageCanvasProps {
  activeVaultDeck: ActiveVaultDeckType;
  selectedCup: WorldTournamentSpec;
  selectedCupWinCount: number;
  selectedMilestone: ManagerAchievementSpec;
  milestoneProgressVal: number;
  selectedLegacyQuest: DynastyLegacyScenarioSpec;
  legacyProgressVal: number;
  selectedHallOfFameRank: CompetitiveBenchmarkTierSpec;
  playerDynastyPts: number;
  trophiesWonCount: number;
  isItemUnlocked: boolean;
  isItemClaimed: boolean;
  playerClub: ClubData;
  coachStyleOverride?: CoachArchetype;
  mascotSpec?: ClubMascotSpec;
  legendProfile?: CustomLegendProfile;
}

export function TrophyVaultStageCanvas({
  activeVaultDeck,
  selectedCup,
  selectedCupWinCount,
  selectedMilestone,
  milestoneProgressVal,
  selectedLegacyQuest,
  legacyProgressVal,
  selectedHallOfFameRank,
  playerDynastyPts,
  trophiesWonCount,
  isItemUnlocked,
  isItemClaimed,
  playerClub,
  coachStyleOverride,
  mascotSpec,
  legendProfile,
}: TrophyVaultStageCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 380);

  useEffect(() => {
    let rafId = 0;
    const renderStage = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            430,
            1060,
          );
          const t = nowMs * 0.001;

          const groundY = h - 74;
          const labelTopY = groundY + 36;
          const activeMascot =
            mascotSpec ||
            getClubMascotSpec(getDefaultMascotForCountry(playerClub.countryCode));
          const legInit = legendProfile
            ? Array.from(legendProfile.firstName || 'G')[0] || 'G'
            : 'G';
          const legShort = legendProfile
            ? `${legInit}. ${legendProfile.lastName}`
            : 'G. Playground';
          const legNum = legendProfile?.shirtNumber || 10;

          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          const drawFlagMast = (
            poleX: number,
            baseY: number,
            mastH: number,
            phase: number,
          ) => {
            const topY = baseY - mastH;
            ctx.save();
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(poleX, baseY);
            ctx.lineTo(poleX, topY);
            ctx.stroke();
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.arc(poleX, topY - 3, 4.2, 0, Math.PI * 2);
            ctx.fill();

            const flagW = 72;
            const flagH = 46;
            const slices = 7;
            const sw = flagW / slices;
            for (let s = 0; s < slices; s++) {
              const wy = Math.sin(t * 5.6 + phase + s * 0.7) * (1.8 + s * 0.65);
              ctx.save();
              ctx.beginPath();
              ctx.rect(
                poleX + 2 + s * sw,
                topY + 4 + wy - 3,
                sw + 0.8,
                flagH + 6,
              );
              ctx.clip();
              drawCountryFlagOnCanvas(
                ctx,
                playerClub.countryCode,
                poleX + 2,
                topY + 4 + wy,
                flagW,
                flagH,
                {borderColor: '#ffffff', borderWidth: 1.2},
              );
              ctx.restore();
            }
            ctx.restore();
          };

          const drawFireworkBurst = (
            fx: number,
            fy: number,
            col: string,
            phase: number,
          ) => {
            const prog = (t * 0.75 + phase) % 1;
            const rad = Math.max(4, 10 + prog * 46);
            ctx.save();
            ctx.globalAlpha = Math.max(0, 0.9 * (1 - prog));
            ctx.strokeStyle = col;
            ctx.lineWidth = 2.6;
            for (let r = 0; r < 12; r++) {
              const a = (r / 12) * Math.PI * 2 + phase;
              ctx.beginPath();
              ctx.moveTo(
                fx + Math.cos(a) * (rad * 0.3),
                fy + Math.sin(a) * (rad * 0.3),
              );
              ctx.lineTo(fx + Math.cos(a) * rad, fy + Math.sin(a) * rad);
              ctx.stroke();
            }
            ctx.restore();
          };

          if (activeVaultDeck === 'CABINET') {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, groundY, w, h - groundY);
            ctx.strokeStyle = isItemUnlocked ? '#fbbf24' : '#10b981';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(w, groundY);
            ctx.stroke();

            [w * 0.19, w * 0.81].forEach((lx, idx) => {
              const sway = Math.sin(t * 1.9 + idx) * 24;
              const beam = ctx.createLinearGradient(lx, 0, lx + sway, groundY);
              beam.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
              beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
              ctx.fillStyle = beam;
              ctx.beginPath();
              ctx.moveTo(lx - 18, 0);
              ctx.lineTo(lx + 18, 0);
              ctx.lineTo(lx + sway + 105, groundY);
              ctx.lineTo(lx + sway - 105, groundY);
              ctx.closePath();
              ctx.fill();
            });

            const tourIncome = trophiesWonCount * 150;
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(22, 14, 265, 58, 10);
            ctx.fill();
            ctx.stroke();
            drawOutlinedWhiteText(
              ctx,
              `🏆 ${trophiesWonCount} / 24 CUPS IN CABINET`,
              154,
              33,
              12.5,
              3.5,
            );
            drawOutlinedWhiteText(
              ctx,
              `🎟️ +${tourIncome} CR / MATCH TOUR`,
              154,
              55,
              11.5,
              3.5,
            );

            const trophyVis =
              TOURNAMENT_TROPHY_VISUALS[selectedCup.id] ||
              TOURNAMENT_TROPHY_VISUALS.GWC;
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = isItemUnlocked ? '#fbbf24' : '#34d399';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(w - 308, 14, 286, 58, 10);
            ctx.fill();
            ctx.stroke();
            drawCountryFlagOnCanvas(
              ctx,
              playerClub.countryCode,
              w - 294,
              24,
              30,
              20,
              {borderRadius: 3, borderColor: '#ffffff', borderWidth: 1},
            );
            drawOutlinedWhiteText(
              ctx,
              isItemUnlocked
                ? `👑 WON ${Math.max(1, selectedCupWinCount)}x • ON DISPLAY!`
                : '🔒 MUSEUM SECURITY VAULT',
              w - 148,
              33,
              11.5,
              3.5,
            );
            drawWrappedOutlinedLabel(
              ctx,
              trophyVis.silhouetteLabel.toUpperCase(),
              w - 165,
              46,
              264,
              9.2,
              '#FFFFFF',
              2,
            );

            const cx = w / 2;
            if (!isItemUnlocked) {
              // 100% Clean, Unobstructed Museum Cup Display Case (Zero Laser Lines Over Cup!)
              ctx.fillStyle = '#090d16';
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2.8;
              ctx.beginPath();
              ctx.roundRect(cx - 112, 42, 224, groundY - 44, 14);
              ctx.fill();
              ctx.stroke();

              ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.roundRect(cx - 106, 48, 212, groundY - 56, 10);
              ctx.stroke();

              // Twinkling Stars & Sparkles Strictly Outside the Cup Display Zone!
              drawExteriorCupShowcaseStars(
                ctx,
                cx - 112,
                42,
                224,
                groundY - 44,
                t,
                {
                  primaryColor: '#fbbf24',
                  secondaryColor: '#34d399',
                },
              );

              // Subtle Glass Floor Reflection underneath Museum Vault Case
              const lockFloorRefl = ctx.createRadialGradient(
                cx,
                groundY + 12,
                6,
                cx,
                groundY + 12,
                118,
              );
              lockFloorRefl.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
              lockFloorRefl.addColorStop(1, 'rgba(2, 6, 23, 0)');
              ctx.fillStyle = lockFloorRefl;
              ctx.beginPath();
              ctx.ellipse(cx, groundY + 12, 118, 14, 0, 0, Math.PI * 2);
              ctx.fill();

              // Multi-Step Velvet-Top Mahogany & Obsidian Museum Plinth
              const lockPlinth = ctx.createLinearGradient(
                cx - 78,
                groundY - 70,
                cx + 78,
                groundY - 2,
              );
              lockPlinth.addColorStop(0, '#090d16');
              lockPlinth.addColorStop(0.5, '#1e293b');
              lockPlinth.addColorStop(1, '#090d16');
              ctx.fillStyle = lockPlinth;
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2.4;
              ctx.beginPath();
              ctx.roundRect(cx - 76, groundY - 68, 152, 66, 8);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = '#991b1b';
              ctx.strokeStyle = '#fde047';
              ctx.lineWidth = 1.5;
              ctx.beginPath();
              ctx.roundRect(cx - 64, groundY - 74, 128, 7, 3.5);
              ctx.fill();
              ctx.stroke();

              drawLuxuryTournamentCup(
                ctx,
                cx,
                groundY - 74 + Math.sin(t * 3.0) * 2.0,
                2.52,
                selectedCup.id,
                false,
                t,
                [playerClub.primaryColor, playerClub.secondaryColor],
              );

              drawWrappedOutlinedLabel(
                ctx,
                `#${selectedCup.number}/24 • ${selectedCup.shortName.toUpperCase()}`,
                cx,
                groundY - 60,
                138,
                10,
                '#FFFFFF',
                2,
              );
              drawWrappedOutlinedLabel(
                ctx,
                `+${selectedCup.prizeCredits.toLocaleString()} CR`,
                cx,
                groundY - 21,
                138,
                10.5,
                '#FEF08A',
                1,
              );

              [-158, 158].forEach((ox) => {
                const postX = cx + ox;
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(postX, groundY);
                ctx.lineTo(postX, groundY - 58);
                ctx.stroke();
                ctx.fillStyle = '#fef08a';
                ctx.beginPath();
                ctx.arc(postX, groundY - 61, 5, 0, Math.PI * 2);
                ctx.fill();

                ctx.strokeStyle = '#dc2626';
                ctx.lineWidth = 4.5;
                ctx.beginPath();
                ctx.moveTo(postX, groundY - 46);
                ctx.quadraticCurveTo(
                  cx + (ox < 0 ? -136 : 136),
                  groundY - 26,
                  cx + (ox < 0 ? -115 : 115),
                  groundY - 44,
                );
                ctx.stroke();
              });

              const fanX = Math.max(96, w * 0.11);
              const photoX = Math.max(238, w * 0.26);
              drawMatchStickmanPlayer(ctx, {
                x: fanX,
                y: groundY - 15,
                vx: 8,
                animTime: t * 0.8,
                countryCode: playerClub.countryCode,
                kitVariant: 'HOME',
                shirtNumber: 12,
                displayName: 'Fan',
                positionLabel: 'ULTRAS',
                poseOverride: 'CELEBRATE',
                scale: 2.0,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `${playerClub.code} • SUPPORTER`,
                fanX,
                labelTopY,
                w * 0.13,
                11,
                '#FFFFFF',
                2,
              );

              drawMatchStickmanPlayer(ctx, {
                x: photoX,
                y: groundY - 15,
                vx: 8,
                animTime: t * 0.85 + 0.9,
                countryCode: playerClub.countryCode,
                kitVariant: 'AWAY',
                shirtNumber: 7,
                displayName: 'Photographer',
                positionLabel: 'TOUR',
                poseOverride: 'CHEST_TRAP',
                scale: 2.0,
                hideLabel: true,
              });
              if (Math.sin(t * 7.5) > 0.72) {
                ctx.save();
                ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
                ctx.beginPath();
                ctx.arc(photoX + 42, groundY - 82, 18, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
              }
              drawWrappedOutlinedLabel(
                ctx,
                '📸 MUSEUM • VISITOR',
                photoX,
                labelTopY,
                w * 0.13,
                11,
                '#FFFFFF',
                2,
              );

              const capX = Math.min(w - 238, w * 0.74);
              const mascX = Math.min(w - 96, w * 0.89);
              drawMatchStickmanPlayer(ctx, {
                x: capX,
                y: groundY - 15,
                vx: -10,
                animTime: t * 0.85,
                countryCode: playerClub.countryCode,
                kitVariant: 'HOME',
                shirtNumber: legNum,
                displayName: legShort,
                positionLabel: 'CAPTAIN',
                isCustomLegend: true,
                poseOverride: 'IDLE',
                scale: 2.08,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#${legNum} ${legShort} • CAPTAIN`,
                capX,
                labelTopY,
                w * 0.135,
                11,
                '#FFFFFF',
                2,
              );

              ctx.save();
              ctx.translate(mascX, groundY - 62);
              ctx.scale(-1.98, 1.98);
              drawClubMascotCanvas(ctx, 0, 0, activeMascot, 8, t, false);
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `${activeMascot.icon} ${activeMascot.shortName.toUpperCase()}`,
                mascX,
                labelTopY,
                w * 0.13,
                11,
                '#FFFFFF',
                2,
              );
            } else {
              drawFireworkBurst(w * 0.2, 74, '#fbbf24', 0.1);
              drawFireworkBurst(w * 0.8, 74, '#38bdf8', 0.78);

              drawFlagMast(52, groundY, 215, 0.2);
              drawFlagMast(w - 128, groundY, 215, 1.5);

              const coachX = Math.max(175, w * 0.17);
              ctx.save();
              ctx.translate(coachX, groundY - 56);
              ctx.scale(2.12, 2.12);
              drawStickmanCoachCanvas(
                ctx,
                0,
                0,
                playerClub,
                'CELEBRATING',
                t,
                1,
                '',
                {
                  hideNameplate: true,
                  hideSpeechBubble: true,
                  archetypeOverride: coachStyleOverride,
                },
              );
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `COACH • ${playerClub.coach.name.toUpperCase()}`,
                coachX,
                labelTopY,
                w * 0.17,
                11,
                '#FFFFFF',
                2,
              );

              // Glass Floor Reflection underneath Championship Podium
              const winFloorRefl = ctx.createRadialGradient(
                cx,
                groundY + 14,
                10,
                cx,
                groundY + 14,
                178,
              );
              winFloorRefl.addColorStop(0, 'rgba(251, 191, 36, 0.34)');
              winFloorRefl.addColorStop(0.6, 'rgba(16, 185, 129, 0.12)');
              winFloorRefl.addColorStop(1, 'rgba(2, 6, 23, 0)');
              ctx.fillStyle = winFloorRefl;
              ctx.beginPath();
              ctx.ellipse(cx, groundY + 14, 178, 16, 0, 0, Math.PI * 2);
              ctx.fill();

              // Velvet-Top Multi-Step Championship Podium
              ctx.fillStyle = '#090d16';
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.roundRect(cx - 176, groundY - 42, 352, 42, 8);
              ctx.fill();
              ctx.stroke();

              ctx.fillStyle = '#991b1b';
              ctx.strokeStyle = '#fde047';
              ctx.lineWidth = 1.6;
              ctx.beginPath();
              ctx.roundRect(cx - 156, groundY - 48, 312, 7, 3.5);
              ctx.fill();
              ctx.stroke();

              drawWrappedOutlinedLabel(
                ctx,
                `👑 ${selectedCup.shortName.toUpperCase()} CHAMPIONS!`,
                cx,
                groundY - 36,
                326,
                11,
                '#FFFFFF',
                2,
              );

              const liftBounce = Math.abs(Math.sin(t * 4.8)) * 9;
              const capColX = w * 0.39;
              const viceColX = w * 0.61;
              drawMatchStickmanPlayer(ctx, {
                x: cx - 78,
                y: groundY - 68,
                vx: 12,
                animTime: t,
                countryCode: playerClub.countryCode,
                kitVariant: 'HOME',
                shirtNumber: legNum,
                displayName: legShort,
                positionLabel: 'CAPTAIN',
                isCustomLegend: true,
                poseOverride: 'CELEBRATE',
                scale: 2.08,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#${legNum} ${legShort} • CAPTAIN`,
                capColX,
                labelTopY,
                w * 0.18,
                11,
                '#FFFFFF',
                2,
              );

              drawMatchStickmanPlayer(ctx, {
                x: cx + 78,
                y: groundY - 68,
                vx: -12,
                animTime: t + 0.4,
                countryCode: playerClub.countryCode,
                kitVariant: 'AWAY',
                shirtNumber: 4,
                displayName: 'Vice-Cap',
                positionLabel: 'CAPTAIN',
                poseOverride: 'CELEBRATE',
                scale: 2.08,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                `#4 ${playerClub.code} • VICE-CAPTAIN`,
                viceColX,
                labelTopY,
                w * 0.18,
                11,
                '#FFFFFF',
                2,
              );

              // Clean Unobstructed Championship Cup Showcase Frame Above Captains
              const winBoxW = 132;
              const winBoxH = 166;
              const winBoxY = groundY - 286 - liftBounce * 0.5;
              ctx.fillStyle = '#090d16';
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2.6;
              ctx.beginPath();
              ctx.roundRect(cx - winBoxW / 2, winBoxY, winBoxW, winBoxH, 14);
              ctx.fill();
              ctx.stroke();

              drawLuxuryTournamentCup(
                ctx,
                cx,
                groundY - 128 - liftBounce * 0.5,
                2.62,
                selectedCup.id,
                false,
                t,
                [playerClub.primaryColor, playerClub.secondaryColor],
              );

              // Twinkling Stars & Sparkles Strictly Outside the Cup Display Zone!
              drawExteriorCupShowcaseStars(
                ctx,
                cx - winBoxW / 2,
                winBoxY,
                winBoxW,
                winBoxH,
                t,
                {
                  primaryColor: '#fbbf24',
                  secondaryColor: '#fef08a',
                },
              );

              const mascX = Math.min(w - 175, w * 0.83);
              ctx.save();
              ctx.translate(mascX, groundY - 63);
              ctx.scale(1.95, 1.95);
              drawClubMascotCanvas(ctx, 0, 0, activeMascot, 10, t, true);
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `${activeMascot.icon} ${activeMascot.shortName.toUpperCase()}`,
                mascX,
                labelTopY,
                w * 0.17,
                11,
                '#FFFFFF',
                2,
              );
            }
          } else if (activeVaultDeck === 'MILESTONES') {
            const splitX = w * 0.64;
            for (let i = 0; i < 12; i++) {
              ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
              ctx.fillRect((splitX / 12) * i, groundY, splitX / 12 + 1, h - groundY);
            }
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(splitX, 0, w - splitX, h);
            ctx.fillStyle = '#090d16';
            ctx.fillRect(splitX, groundY, w - splitX, h - groundY);

            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(w, groundY);
            ctx.moveTo(splitX, 14);
            ctx.lineTo(splitX, groundY);
            ctx.stroke();

            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(22, 12, splitX - 44, 38, 8);
            ctx.fill();
            ctx.stroke();
            drawWrappedOutlinedLabel(
              ctx,
              `🎬 MILESTONE #${selectedMilestone.number}/100 • ${selectedMilestone.title.toUpperCase()}`,
              splitX / 2,
              17,
              splitX - 64,
              11,
              '#FFFFFF',
              2,
            );

            const goalX = splitX - 102;
            const ripple = Math.sin(t * 16) * 8;
            ctx.fillStyle = 'rgba(16, 185, 129, 0.24)';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(goalX, 92);
            ctx.lineTo(goalX + 64 + ripple, 104);
            ctx.lineTo(goalX + 68 + ripple, groundY);
            ctx.lineTo(goalX, groundY);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

            const airFloat = Math.abs(Math.sin(t * 3.8)) * 18;
            const strikerX = splitX * 0.34;
            ctx.save();
            ctx.translate(strikerX, groundY - 96 - airFloat);
            ctx.rotate(-0.78);
            drawMatchStickmanPlayer(ctx, {
              x: 0,
              y: 0,
              vx: 26,
              animTime: t,
              countryCode: playerClub.countryCode,
              kitVariant: 'HOME',
              shirtNumber: legNum,
              displayName: legShort,
              positionLabel: 'STRIKER',
              isCustomLegend: true,
              poseOverride: 'KICK',
              scale: 2.18,
              hideLabel: true,
            });
            ctx.restore();
            drawWrappedOutlinedLabel(
              ctx,
              `#${legNum} ${legShort} • MILESTONE REPLAY`,
              strikerX,
              labelTopY,
              splitX * 0.54,
              11.2,
              '#FFFFFF',
              2,
            );

            const shotProg = (t * 1.15) % 1;
            const bx = strikerX + 30 + shotProg * (goalX + 42 - (strikerX + 30));
            const by =
              groundY -
              112 +
              (138 - (groundY - 112)) * shotProg -
              Math.sin(shotProg * Math.PI) * 32;
            drawMatchBallCanvas(
              ctx,
              bx,
              by,
              11.5,
              t * 16,
              MATCH_BALL_CATALOG[3] || MATCH_BALL_CATALOG[0],
              780,
              -140,
            );

            const forgeCx = splitX + (w - splitX) / 2;
            const medalCy = 188;
            const pct = Math.min(
              100,
              Math.round(
                (milestoneProgressVal / Math.max(1, selectedMilestone.targetValue)) *
                  100,
              ),
            );
            drawOutlinedWhiteText(
              ctx,
              '⚒️ 24K MEDAL MINTING PRESS',
              forgeCx,
              32,
              12.5,
              3.5,
            );

            const outerR = 86;
            ctx.strokeStyle = '#1e293b';
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.arc(forgeCx, medalCy, outerR, 0, Math.PI * 2);
            ctx.stroke();

            ctx.strokeStyle = isItemClaimed
              ? '#10b981'
              : isItemUnlocked
                ? '#fbbf24'
                : '#38bdf8';
            ctx.lineWidth = 8;
            ctx.beginPath();
            ctx.arc(
              forgeCx,
              medalCy,
              outerR,
              -Math.PI / 2,
              -Math.PI / 2 + (Math.PI * 2 * Math.max(4, pct)) / 100,
            );
            ctx.stroke();

            const spinWidth = Math.max(0.28, Math.abs(Math.cos(t * 2.1)));
            ctx.save();
            ctx.translate(forgeCx, medalCy);
            ctx.scale(spinWidth, 1);
            ctx.fillStyle = !isItemUnlocked
              ? '#0c4a6e'
              : isItemClaimed
                ? '#fbbf24'
                : '#f59e0b';
            ctx.strokeStyle = !isItemUnlocked ? '#38bdf8' : '#fef08a';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.arc(0, 0, 62, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            drawOutlinedWhiteText(
              ctx,
              `#${selectedMilestone.number}`,
              0,
              -8,
              22,
              4.2,
            );
            drawOutlinedWhiteText(ctx, '★ 24K ★', 0, 18, 12, 3.4);
            ctx.restore();

            drawWrappedOutlinedLabel(
              ctx,
              `REWARD: +${selectedMilestone.rewardCredits.toLocaleString()} CR • +${selectedMilestone.rewardScore} PTS`,
              forgeCx,
              labelTopY,
              w - splitX - 28,
              11,
              '#FFFFFF',
              2,
            );
          } else if (activeVaultDeck === 'LEGACY') {
            for (let i = 0; i < 16; i++) {
              ctx.fillStyle = i % 2 === 0 ? '#0f172a' : '#132038';
              ctx.fillRect((w / 16) * i, groundY, w / 16 + 1, h - groundY);
            }
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.8;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(w, groundY);
            ctx.stroke();

            const legPct = Math.min(
              100,
              Math.round(
                (legacyProgressVal / Math.max(1, selectedLegacyQuest.targetValue)) *
                  100,
              ),
            );
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#10b981';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(24, 10, w - 48, 38, 10);
            ctx.fill();
            ctx.stroke();

            const barFillW = Math.round(((w - 56) * Math.max(3, legPct)) / 100);
            ctx.fillStyle = isItemUnlocked
              ? 'rgba(16, 185, 129, 0.35)'
              : 'rgba(245, 158, 11, 0.28)';
            ctx.beginPath();
            ctx.roundRect(28, 14, barFillW, 30, 7);
            ctx.fill();

            drawWrappedOutlinedLabel(
              ctx,
              `${selectedLegacyQuest.icon} LEGACY #${selectedLegacyQuest.number}/12: ${selectedLegacyQuest.title.toUpperCase()} • ${legacyProgressVal.toLocaleString()} / ${selectedLegacyQuest.targetValue.toLocaleString()} (${legPct}%)`,
              w / 2,
              16,
              w - 72,
              11.2,
              '#FFFFFF',
              2,
            );

            const cx = w / 2;
            drawMatchStickmanPlayer(ctx, {
              x: cx,
              y: groundY - 16,
              vx: 10,
              animTime: t,
              countryCode: playerClub.countryCode,
              kitVariant: 'HOME',
              shirtNumber: legNum,
              displayName: legShort,
              positionLabel: 'DYNASTY',
              isCustomLegend: true,
              poseOverride: 'CELEBRATE',
              scale: 2.2,
              hideLabel: true,
            });
            const cupIds: WorldTournamentId[] = ['GWC', 'EEC', 'ENG1', 'SAL'];
            cupIds.forEach((cid, idx) => {
              const ang = t * 1.25 + (idx * Math.PI * 2) / 4;
              const ox = cx + Math.cos(ang) * 285;
              const oy = 225 + Math.sin(ang) * 42;
              ctx.fillStyle = '#090d16';
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 1.8;
              ctx.beginPath();
              ctx.roundRect(ox - 32, oy - 118, 64, 122, 8);
              ctx.fill();
              ctx.stroke();
              drawLuxuryTournamentCup(
                ctx,
                ox,
                oy,
                1.88,
                cid,
                false,
                t,
                [playerClub.primaryColor, playerClub.secondaryColor],
              );
              drawExteriorCupShowcaseStars(
                ctx,
                ox - 32,
                oy - 118,
                64,
                122,
                t + idx * 0.8,
                {
                  compact: true,
                  primaryColor: '#fbbf24',
                  secondaryColor: '#34d399',
                },
              );
            });
            drawWrappedOutlinedLabel(
              ctx,
              `👑 +${selectedLegacyQuest.rewardCredits.toLocaleString()} CR & +${selectedLegacyQuest.rewardPts.toLocaleString()} PTS LEGACY REWARD`,
              cx,
              labelTopY,
              w * 0.72,
              11.5,
              '#FFFFFF',
              2,
            );
          } else {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, groundY, w, h - groundY);
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(w, groundY);
            ctx.stroke();

            const pedX = Math.max(248, w * 0.24);
            const pedW = 210;
            const pedTopY = groundY - 128;
            ctx.fillStyle = '#e2e8f0';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(pedX - pedW / 2, pedTopY, pedW, 128, 8);
            ctx.fill();
            ctx.stroke();

            // Luxury Hall-of-Fame Sovereign Trophy on Left Marble Plinth + Exterior Stars
            const hofCupX = Math.max(78, pedX - pedW / 2 - 56);
            ctx.fillStyle = '#090d16';
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.roundRect(hofCupX - 36, groundY - 166, 72, 166, 9);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#1e293b';
            ctx.beginPath();
            ctx.roundRect(hofCupX - 30, groundY - 44, 60, 42, 5);
            ctx.fill();
            ctx.stroke();
            drawLuxuryTournamentCup(
              ctx,
              hofCupX,
              groundY - 46 + Math.sin(t * 3.2) * 1.8,
              1.92,
              'GWC',
              false,
              t,
              [playerClub.primaryColor, playerClub.secondaryColor],
            );
            drawExteriorCupShowcaseStars(
              ctx,
              hofCupX - 36,
              groundY - 166,
              72,
              152,
              t,
              {
                compact: true,
                primaryColor: '#fbbf24',
                secondaryColor: '#34d399',
              },
            );

            ctx.fillStyle = '#090d16';
            ctx.beginPath();
            ctx.roundRect(pedX - pedW / 2 + 12, pedTopY + 18, pedW - 24, 92, 6);
            ctx.fill();

            drawOutlinedWhiteText(
              ctx,
              `${selectedHallOfFameRank.badgeIcon} RANK #${selectedHallOfFameRank.rank} / 15`,
              pedX,
              pedTopY + 40,
              12.5,
              3.5,
            );
            drawOutlinedWhiteText(
              ctx,
              `${selectedHallOfFameRank.targetPts.toLocaleString()} PTS`,
              pedX,
              pedTopY + 66,
              14,
              3.8,
            );
            drawWrappedOutlinedLabel(
              ctx,
              selectedHallOfFameRank.title.toUpperCase(),
              pedX,
              pedTopY + 82,
              pedW - 32,
              9.2,
              '#FFFFFF',
              2,
            );

            const gmStyle =
              COACH_FASHION_STYLES[
                (selectedHallOfFameRank.rank - 1) % COACH_FASHION_STYLES.length
              ]?.id || 'imperial_epaulette_greatcoat';
            ctx.save();
            ctx.translate(pedX, pedTopY - 56);
            ctx.scale(2.15, 2.15);
            drawStickmanCoachCanvas(
              ctx,
              0,
              0,
              playerClub,
              'POINTING',
              t * 0.8,
              1,
              '',
              {
                hideNameplate: true,
                hideSpeechBubble: true,
                archetypeOverride: gmStyle,
              },
            );
            ctx.restore();
            drawWrappedOutlinedLabel(
              ctx,
              selectedHallOfFameRank.coachAlias.toUpperCase(),
              pedX,
              labelTopY,
              pedW + 16,
              11,
              '#FFFFFF',
              2,
            );

            const totalSteps = 8;
            const stairRightX = w - 120;
            const stairLeftX = pedX + pedW / 2 + 16;
            const stepSpanX = (stairRightX - stairLeftX) / totalSteps;
            const stepRiseY = 128 / totalSteps;

            const ratio = clamp(
              playerDynastyPts / Math.max(1, selectedHallOfFameRank.targetPts),
              0,
              1,
            );
            const activeStepIdx = Math.min(
              totalSteps - 1,
              Math.floor(ratio * totalSteps),
            );
            const surpassed = playerDynastyPts >= selectedHallOfFameRank.targetPts;

            for (let s = 0; s < totalSteps; s++) {
              const sx = stairRightX - (s + 1) * stepSpanX;
              const sy = groundY - (s + 1) * stepRiseY;
              const stepH = (s + 1) * stepRiseY;
              const isLit = surpassed || s <= activeStepIdx;
              ctx.fillStyle = isLit ? '#78350f' : '#090d16';
              ctx.strokeStyle = isLit ? '#fbbf24' : '#334155';
              ctx.lineWidth = isLit ? 2.6 : 1.6;
              ctx.beginPath();
              ctx.roundRect(sx, sy, stepSpanX - 3, stepH, 4);
              ctx.fill();
              ctx.stroke();
            }

            const userStepX = surpassed
              ? stairLeftX + stepSpanX * 0.5
              : stairRightX - (ratio * (totalSteps - 0.5) + 0.5) * stepSpanX;
            const userStepY = surpassed
              ? pedTopY
              : groundY - (ratio * (totalSteps - 0.5) + 0.5) * stepRiseY;

            drawMatchStickmanPlayer(ctx, {
              x: userStepX + 20,
              y: userStepY - 14,
              vx: -14,
              animTime: t,
              countryCode: playerClub.countryCode,
              kitVariant: 'HOME',
              shirtNumber: legNum,
              displayName: legShort,
              positionLabel: 'CAPTAIN',
              isCustomLegend: true,
              poseOverride: surpassed ? 'CELEBRATE' : 'RUN',
              scale: 2.04,
              hideLabel: true,
            });
            drawWrappedOutlinedLabel(
              ctx,
              `PANTHEON ASCENT • ${playerDynastyPts.toLocaleString()} / ${selectedHallOfFameRank.targetPts.toLocaleString()} PTS`,
              (stairLeftX + stairRightX) / 2,
              labelTopY,
              stairRightX - stairLeftX - 16,
              11.2,
              '#FFFFFF',
              2,
            );
          }
        }
      }
      rafId = requestAnimationFrame(renderStage);
    };
    rafId = requestAnimationFrame(renderStage);
    return () => cancelAnimationFrame(rafId);
  }, [
    activeVaultDeck,
    coachStyleOverride,
    isItemClaimed,
    isItemUnlocked,
    legacyProgressVal,
    legendProfile,
    mascotSpec,
    milestoneProgressVal,
    playerClub,
    playerDynastyPts,
    selectedCup,
    selectedCupWinCount,
    selectedHallOfFameRank,
    selectedLegacyQuest,
    selectedMilestone,
    sizeRef,
    trophiesWonCount,
  ]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export interface TrophyVaultModePanelProps {
  userClub: ClubData;
  wonTournamentCounts: Record<string, {count: number; lastWinnerClub: string}>;
  trophiesWon: string[];
  unlockedAchievementIds: string[];
  claimedAchievementIds: string[];
  achievementProgress: Record<string, number>;
  claimedLegacyIds: string[];
  legacyProgressValues: Record<string, number>;
  dynastyScore: number;
  clubCredits: number;
  coachArchetypeOverride?: CoachArchetype;
  mascotSpec?: ClubMascotSpec;
  customLegend?: CustomLegendProfile;
  onClaimAchievementReward: (
    achId: string,
    rewardCr: number,
    title: string,
  ) => void;
  onClaimLegacyReward: (legacy: DynastyLegacyScenarioSpec) => void;
}

export function TrophyVaultModePanel({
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
  coachArchetypeOverride,
  mascotSpec,
  customLegend,
  onClaimAchievementReward,
  onClaimLegacyReward,
}: TrophyVaultModePanelProps) {
  const [activeVaultDeck, setActiveVaultDeck] =
    useState<ActiveVaultDeckType>('CABINET');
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

  const totalCups = WORLD_TOURNAMENTS_CATALOG.length;
  const safeCupIdx = ((cupIdx % totalCups) + totalCups) % totalCups;
  const selectedCup =
    WORLD_TOURNAMENTS_CATALOG[safeCupIdx] || WORLD_TOURNAMENTS_CATALOG[0];
  const cupRecord = wonTournamentCounts[selectedCup.id];
  const legacyStringWon = trophiesWon.some((t) =>
    t.toLowerCase().includes(selectedCup.name.toLowerCase()),
  );
  const selectedCupWinCount =
    (cupRecord?.count || 0) + (legacyStringWon && !cupRecord ? 1 : 0);
  const distinctCupsWonCount = WORLD_TOURNAMENTS_CATALOG.filter(
    (c) =>
      (wonTournamentCounts[c.id]?.count || 0) > 0 ||
      trophiesWon.some((t) => t.toLowerCase().includes(c.name.toLowerCase())),
  ).length;
  const passiveMuseumTourCr = distinctCupsWonCount * 150;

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
  const safeAchIdx =
    ((achIdx % activeAchPool.length) + activeAchPool.length) %
    activeAchPool.length;
  const selectedMilestone =
    activeAchPool[safeAchIdx] || MANAGER_ACHIEVEMENTS_CATALOG[0];
  const isAchUnlocked = unlockedAchievementIds.includes(selectedMilestone.id);
  const isAchClaimed = claimedAchievementIds.includes(selectedMilestone.id);
  const achCurVal = Math.min(
    selectedMilestone.targetValue,
    achievementProgress[selectedMilestone.id] ??
      (isAchUnlocked ? selectedMilestone.targetValue : 0),
  );

  const totalLegacies = DYNASTY_LEGACY_SCENARIOS.length;
  const safeLegIdx =
    ((legacyIdx % totalLegacies) + totalLegacies) % totalLegacies;
  const selectedLegacyQuest =
    DYNASTY_LEGACY_SCENARIOS[safeLegIdx] || DYNASTY_LEGACY_SCENARIOS[0];
  const curLegacyVal = Math.min(
    selectedLegacyQuest.targetValue,
    legacyProgressValues[selectedLegacyQuest.id] || 0,
  );
  const isLegacyMet = curLegacyVal >= selectedLegacyQuest.targetValue;
  const isLegacyClaimed = claimedLegacyIds.includes(selectedLegacyQuest.id);

  const totalHof = COMPETITIVE_BENCHMARK_MANAGERS.length;
  const safeHofIdx = ((hofIdx % totalHof) + totalHof) % totalHof;
  const selectedHallOfFameRank =
    COMPETITIVE_BENCHMARK_MANAGERS[safeHofIdx] ||
    COMPETITIVE_BENCHMARK_MANAGERS[0];
  const passedHofCount = COMPETITIVE_BENCHMARK_MANAGERS.filter(
    (b) => dynastyScore >= b.targetPts,
  ).length;

  const isItemUnlocked =
    activeVaultDeck === 'CABINET'
      ? selectedCupWinCount > 0
      : activeVaultDeck === 'MILESTONES'
        ? isAchUnlocked
        : activeVaultDeck === 'LEGACY'
          ? isLegacyMet
          : dynastyScore >= selectedHallOfFameRank.targetPts;

  const isItemClaimed =
    activeVaultDeck === 'CABINET'
      ? selectedCupWinCount > 0
      : activeVaultDeck === 'MILESTONES'
        ? isAchClaimed
        : activeVaultDeck === 'LEGACY'
          ? isLegacyClaimed
          : dynastyScore >= selectedHallOfFameRank.targetPts;

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* ROW 1: Top Selector Bar (`h-12 shrink-0`) */}
      <div className="min-h-[46px] bg-slate-950 border border-emerald-500/45 rounded-xl px-2 flex flex-nowrap items-center justify-between gap-1.5 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex flex-nowrap items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveVaultDeck('CABINET');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border transition-colors shrink-0 whitespace-nowrap ${
              activeVaultDeck === 'CABINET'
                ? 'bg-emerald-500 border-white text-slate-950 shadow'
                : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
            }`}>
            🏆 1. 24-Cup Cabinet ({distinctCupsWonCount}/24)
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveVaultDeck('MILESTONES');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border transition-colors shrink-0 whitespace-nowrap ${
              activeVaultDeck === 'MILESTONES'
                ? 'bg-amber-400 border-white text-slate-950 shadow'
                : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
            }`}>
            ⭐ 2. 100 Milestones ({unlockedAchievementIds.length}/100
            {unclaimedCount > 0 ? ` • 🎁 ${unclaimedCount}` : ''})
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveVaultDeck('LEGACY');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border transition-colors shrink-0 whitespace-nowrap ${
              activeVaultDeck === 'LEGACY'
                ? 'bg-emerald-500 border-white text-slate-950 shadow'
                : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
            }`}>
            📜 3. 12 Legacy Quests ({claimedLegacyIds.length}/12)
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveVaultDeck('HALL_OF_FAME');
              gameAudio.playCrispClick();
            }}
            className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border transition-colors shrink-0 whitespace-nowrap ${
              activeVaultDeck === 'HALL_OF_FAME'
                ? 'bg-amber-400 border-white text-slate-950 shadow'
                : 'bg-slate-900 border-emerald-500/45 text-slate-200 hover:bg-slate-800'
            }`}>
            👑 4. Hall of Fame ({passedHofCount}/15)
          </button>
        </div>

        <div className="flex flex-nowrap items-center gap-1.5 shrink-0">
          <span className="bg-slate-900 border border-emerald-500/45 text-emerald-300 font-black text-xs px-2.5 py-1 rounded-lg shrink-0 whitespace-nowrap">
            🎟️ Tour Income: +{passiveMuseumTourCr} CR/Match
          </span>
          <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-lg shrink-0 whitespace-nowrap">
            💰 {clubCredits.toLocaleString()} CR
          </span>
        </div>
      </div>

      {/* ROW 2: Universal Fixed Widescreen Live Preview Stage (`46dvh`) */}
      <TrophyVaultStageCanvas
        activeVaultDeck={activeVaultDeck}
        selectedCup={selectedCup}
        selectedCupWinCount={selectedCupWinCount}
        selectedMilestone={selectedMilestone}
        milestoneProgressVal={achCurVal}
        selectedLegacyQuest={selectedLegacyQuest}
        legacyProgressVal={curLegacyVal}
        selectedHallOfFameRank={selectedHallOfFameRank}
        playerDynastyPts={dynastyScore}
        trophiesWonCount={distinctCupsWonCount}
        isItemUnlocked={isItemUnlocked}
        isItemClaimed={isItemClaimed}
        playerClub={userClub}
        coachStyleOverride={coachArchetypeOverride}
        mascotSpec={mascotSpec}
        legendProfile={customLegend}
      />

      {/* ROW 3: Bottom 1-Chunk Action Deck with `◀` / `▶` Steppers */}
      {activeVaultDeck === 'CABINET' && (
        <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setCupIdx((i) => (i - 1 + totalCups) % totalCups);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV CUP
            </button>

            <div className="flex-1 min-w-0 text-center flex items-center justify-center px-1">
              <select
                aria-label="Browse 24 Tournament Trophies"
                value={safeCupIdx}
                onChange={(e) => {
                  setCupIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] flex-1 min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
                {WORLD_TOURNAMENTS_CATALOG.map((cup, idx) => {
                  const cnt = wonTournamentCounts[cup.id]?.count || 0;
                  return (
                    <option
                      key={cup.id}
                      value={idx}
                      className="bg-slate-950 text-white">
                      #{cup.number} / 24 • {cup.icon} {cup.name}{' '}
                      {cnt > 0 ? `👑 WON (${cnt}x)` : '🔒 Locked'}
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
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT CUP ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 my-auto">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <TournamentCupEmblem
                tournamentId={selectedCup.id}
                size={36}
                isLocked={selectedCupWinCount === 0}
              />
              <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
                  #{selectedCup.number}/24: {selectedCup.name}
                </span>
                <span className="text-[11px] font-black bg-slate-950 border border-emerald-500/45 text-amber-300 px-2 py-0.5 rounded-lg whitespace-nowrap">
                  {selectedCup.categoryLabel}
                </span>
              </div>
              <div className="text-xs text-slate-300 whitespace-normal break-words leading-snug">
                {selectedCup.regionLabel} • Champion Prize:{' '}
                <strong className="text-emerald-400">
                  +{selectedCup.prizeCredits.toLocaleString()} CR
                </strong>{' '}
                • Tour Yield: <strong className="text-amber-300">+150 CR/Match</strong>
              </div>
              </div>
            </div>

            <div className="shrink-0">
              {selectedCupWinCount > 0 ? (
                <span className="inline-flex min-h-[36px] items-center bg-amber-400 text-slate-950 font-black text-xs px-3 py-1 rounded-xl shadow whitespace-nowrap">
                  👑 WON {selectedCupWinCount}x •{' '}
                  {cupRecord?.lastWinnerClub || userClub.name}
                </span>
              ) : (
                <span className="inline-flex min-h-[36px] items-center bg-slate-950 border border-slate-700 text-slate-300 font-black text-xs px-3 py-1 rounded-xl whitespace-nowrap">
                  🔒 Select {selectedCup.code} in 09. Tournament to Win!
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {activeVaultDeck === 'MILESTONES' && (
        <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setAchIdx(
                  (i) => (i - 1 + activeAchPool.length) % activeAchPool.length,
                );
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV
            </button>

            <div className="flex-1 min-w-0 flex flex-wrap items-center justify-center gap-1.5 px-1">
              <select
                aria-label="Filter Milestone Status"
                value={achStatusFilter}
                onChange={(e) => {
                  setAchStatusFilter(e.target.value as typeof achStatusFilter);
                  setAchIdx(0);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] w-auto min-w-[155px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-emerald-300 border border-emerald-500/45 rounded-xl text-xs font-black cursor-pointer">
                <option value="ALL">All (100)</option>
                <option value="UNCLAIMED">🎁 Unclaimed ({unclaimedCount})</option>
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
                className="min-h-[36px] w-auto min-w-[180px] pl-3 pr-8 py-1 leading-normal bg-slate-900 text-amber-300 border border-emerald-500/45 rounded-xl text-xs font-black cursor-pointer">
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
                value={selectedMilestone.id}
                onChange={(e) => {
                  const foundIdx = activeAchPool.findIndex(
                    (a) => a.id === e.target.value,
                  );
                  if (foundIdx >= 0) setAchIdx(foundIdx);
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] flex-1 min-w-[260px] sm:min-w-[380px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs font-black cursor-pointer shadow">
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
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 my-auto">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
                  {selectedMilestone.icon} Milestone #{selectedMilestone.number}/100:{' '}
                  {selectedMilestone.title}
                </span>
                <span className="text-xs font-black text-amber-300 whitespace-nowrap">
                  +{selectedMilestone.rewardCredits.toLocaleString()} CR • +
                  {selectedMilestone.rewardScore} PTS
                </span>
              </div>
              <div className="text-xs text-slate-300 whitespace-normal break-words leading-snug">
                {selectedMilestone.subtitle}
              </div>
            </div>

            <div className="shrink-0">
              {isAchUnlocked && !isAchClaimed ? (
                <button
                  type="button"
                  onClick={() =>
                    onClaimAchievementReward(
                      selectedMilestone.id,
                      selectedMilestone.rewardCredits,
                      selectedMilestone.title,
                    )
                  }
                  className="min-h-[38px] px-4 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl border-2 border-white shadow-lg animate-pulse whitespace-nowrap">
                  🎁 Claim +{selectedMilestone.rewardCredits.toLocaleString()} CR
                </button>
              ) : isAchClaimed ? (
                <span className="inline-flex min-h-[36px] items-center px-3.5 py-1 bg-emerald-950 border border-emerald-400 text-emerald-300 font-black text-xs rounded-xl whitespace-nowrap">
                  ✓ Minted (+{selectedMilestone.rewardCredits.toLocaleString()} CR)
                </span>
              ) : (
                <span className="inline-flex min-h-[36px] items-center px-3.5 py-1 bg-slate-950 border border-slate-700 text-slate-300 font-black text-xs rounded-xl whitespace-nowrap">
                  🔒 Progress: {achCurVal} / {selectedMilestone.targetValue}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {activeVaultDeck === 'LEGACY' && (
        <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setLegacyIdx((i) => (i - 1 + totalLegacies) % totalLegacies);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV QUEST
            </button>

            <div className="flex-1 min-w-0 text-center flex items-center justify-center px-1">
              <select
                aria-label="Select Historic Dynasty Legacy Quest 1 to 12"
                value={safeLegIdx}
                onChange={(e) => {
                  setLegacyIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] flex-1 min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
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
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT QUEST ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 my-auto">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
                  {selectedLegacyQuest.icon} Legacy #{selectedLegacyQuest.number}/12:{' '}
                  {selectedLegacyQuest.title}
                </span>
                <span className="text-[11px] font-black bg-slate-950 border border-emerald-500/45 text-amber-300 px-2 py-0.5 rounded-lg whitespace-nowrap">
                  {selectedLegacyQuest.eraBadge}
                </span>
              </div>
              <div className="text-xs text-emerald-300 font-bold whitespace-normal break-words leading-snug">
                🎯 {selectedLegacyQuest.requirementLabel} • Reward: +
                {selectedLegacyQuest.rewardCredits.toLocaleString()} CR &amp; +
                {selectedLegacyQuest.rewardPts.toLocaleString()} PTS
              </div>
            </div>

            <div className="shrink-0">
              {isLegacyMet && !isLegacyClaimed ? (
                <button
                  type="button"
                  onClick={() => onClaimLegacyReward(selectedLegacyQuest)}
                  className="min-h-[38px] px-4 py-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl border-2 border-white shadow-lg animate-pulse whitespace-nowrap">
                  🎁 Claim +{selectedLegacyQuest.rewardCredits.toLocaleString()} CR
                </button>
              ) : isLegacyClaimed ? (
                <span className="inline-flex min-h-[36px] items-center px-3.5 py-1 bg-emerald-950 border border-emerald-400 text-emerald-300 font-black text-xs rounded-xl whitespace-nowrap">
                  ✓ Legacy Immortalized!
                </span>
              ) : (
                <span className="inline-flex min-h-[36px] items-center px-3.5 py-1 bg-slate-950 border border-slate-700 text-amber-300 font-black text-xs rounded-xl whitespace-nowrap">
                  📜 {curLegacyVal.toLocaleString()} /{' '}
                  {selectedLegacyQuest.targetValue.toLocaleString()}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {activeVaultDeck === 'HALL_OF_FAME' && (
        <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setHofIdx((i) => (i - 1 + totalHof) % totalHof);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
              ◀ PREV RANK
            </button>

            <div className="flex-1 min-w-0 text-center flex flex-wrap items-center justify-center gap-2 px-1">
              <select
                aria-label="Inspect Hall-of-Fame Benchmark Rank 1 to 15"
                value={safeHofIdx}
                onChange={(e) => {
                  setHofIdx(Number(e.target.value));
                  gameAudio.playCrispClick();
                }}
                className="min-h-[38px] flex-1 min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
                {COMPETITIVE_BENCHMARK_MANAGERS.map((bm, idx) => (
                  <option
                    key={bm.rank}
                    value={idx}
                    className="bg-slate-950 text-white">
                    Rank #{bm.rank}/15 • {bm.badgeIcon} {bm.coachAlias} (
                    {bm.targetPts.toLocaleString()} PTS){' '}
                    {dynastyScore >= bm.targetPts ? '👑 Surpassed' : ''}
                  </option>
                ))}
              </select>
              <span className="bg-slate-900 border border-emerald-500/45 text-amber-300 font-black text-xs px-2.5 py-1 rounded-xl whitespace-nowrap">
                🏆 Your PTS: {dynastyScore.toLocaleString()}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setHofIdx((i) => (i + 1) % totalHof);
                gameAudio.playCrispClick();
              }}
              className="shrink-0 min-w-[48px] min-h-[38px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
              NEXT RANK ▶
            </button>
          </div>

          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 my-auto">
            <div className="min-w-0 flex-1">
              <div className="text-sm sm:text-base font-black text-white whitespace-normal break-words leading-snug">
                {selectedHallOfFameRank.badgeIcon} Rank #
                {selectedHallOfFameRank.rank}/15:{' '}
                {selectedHallOfFameRank.coachAlias}
              </div>
              <div className="text-xs font-bold text-emerald-300 whitespace-normal break-words leading-snug">
                {selectedHallOfFameRank.title} • Target:{' '}
                {selectedHallOfFameRank.targetPts.toLocaleString()} Dynasty PTS
              </div>
            </div>

            <span
              className={`inline-flex min-h-[36px] items-center px-3.5 py-1 rounded-xl font-black text-xs border whitespace-nowrap ${
                dynastyScore >= selectedHallOfFameRank.targetPts
                  ? 'bg-emerald-500 border-white text-slate-950 shadow'
                  : 'bg-slate-950 border-emerald-500/45 text-amber-300'
              }`}>
              {dynastyScore >= selectedHallOfFameRank.targetPts
                ? '👑 SURPASSED!'
                : `${(
                    selectedHallOfFameRank.targetPts - dynastyScore
                  ).toLocaleString()} PTS Needed`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 50-PROFILE MULTI-USER DEVICE SAVE SYSTEM:
// 1. LIVE ANIMATED MANAGER & CAPTAIN PASSPORT BANNER (`ProfilePassportBannerCanvas`)
// 2. UPFRONT IN-GAME MANAGER NAME WELCOME PROMPT (`ManagerNameWelcomeModal`)
// 3. SINGLE-CARD `◀` / `▶` PROFILE SPOTLIGHT SWITCHER (`SaveProfilesManagerPanel`)
// ============================================================================

export function ProfilePassportBannerCanvas({
  managerName,
  club,
  mascotLevel = 1,
  stadiumTier = 1,
  effectiveOvr = 78,
  legendName = 'G. Playground',
  legendOvr = 65,
}: {
  managerName: string;
  club: ClubData;
  mascotLevel?: number;
  stadiumTier?: number;
  effectiveOvr?: number;
  legendName?: string;
  legendOvr?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 960, 145);

  useEffect(() => {
    let rafId = 0;
    const mascotSpec = getClubMascotSpec(
      getDefaultMascotForCountry(club.countryCode),
    );

    const renderPassport = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            182,
            680,
          );
          const t = nowMs * 0.001;
          const groundY = h - 50;
          const labelTopY = groundY + 24;

          const bg = ctx.createLinearGradient(0, 0, w, h);
          bg.addColorStop(0, '#020617');
          bg.addColorStop(0.5, '#091526');
          bg.addColorStop(1, '#052e16');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          // Club accent diagonal banner
          ctx.fillStyle = `${club.primaryColor}30`;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(w * 0.44, 0);
          ctx.lineTo(w * 0.34, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fill();

          // Turf strip
          ctx.fillStyle = '#15803d';
          ctx.fillRect(0, groundY, w, h - groundY);
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, groundY);
          ctx.lineTo(w, groundY);
          ctx.stroke();

          // Waving National Flag on Left
          drawCountryFlagOnCanvas(
            ctx,
            club.countryCode,
            24,
            18 + Math.sin(t * 5) * 2,
            56,
            36,
            {borderRadius: 4, borderColor: '#ffffff', borderWidth: 1.5},
          );

          // Animated Stickman Manager in Couture Suit
          const coachX = Math.max(132, w * 0.19);
          ctx.save();
          ctx.translate(coachX, groundY - 41);
          ctx.scale(1.52, 1.52);
          drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, 1, '', {
            hideNameplate: true,
            hideSpeechBubble: true,
          });
          ctx.restore();
          drawWrappedOutlinedLabel(
            ctx,
            `👤 ${sliceGraphemes(managerName || DEFAULT_PROFILE_NAME, 22)}`,
            coachX,
            labelTopY,
            w * 0.19,
            9.5,
            '#FFFFFF',
            2,
          );

          // Center Identity Stamp with Prominent Real-Time Unicode Manager Name Display
          const cx = w * 0.52;
          const passportBoxY = 10;
          const passportBoxH = Math.max(106, groundY - 18);
          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(cx - 164, passportBoxY, 328, passportBoxH, 10);
          ctx.fill();
          ctx.stroke();

          drawOutlinedWhiteText(
            ctx,
            `OFFICIAL MANAGER ID PASSPORT • ${club.code}`,
            cx,
            passportBoxY + 15,
            9.8,
            3.1,
          );

          // Highlighted Center Nameplate inside the Passport Box (Never mangled by uppercase!)
          const displayMgr = (managerName || '').trim();
          const isPlaceholderMgr =
            !displayMgr ||
            displayMgr.toLowerCase() === 'your in-game name' ||
            displayMgr.startsWith('Profile ');
          const badgeText = isPlaceholderMgr
            ? '👤 Edit Your Manager Name Below'
            : `👤 ${sliceGraphemes(displayMgr, 24)}`;

          ctx.fillStyle = isPlaceholderMgr ? '#0f172a' : '#064e3b';
          ctx.strokeStyle = isPlaceholderMgr ? '#38bdf8' : '#fbbf24';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.roundRect(cx - 148, passportBoxY + 27, 296, 28, 7);
          ctx.fill();
          ctx.stroke();

          drawOutlinedWhiteText(
            ctx,
            badgeText,
            cx,
            passportBoxY + 41,
            isPlaceholderMgr ? 10.8 : 13.8,
            3.6,
          );

          drawOutlinedWhiteText(
            ctx,
            `${club.name} • 🔥 ${effectiveOvr} OVR`,
            cx,
            passportBoxY + 71,
            11.2,
            3.4,
          );
          drawOutlinedWhiteText(
            ctx,
            `🏟️ TIER ${stadiumTier}/8 • ★ ${sliceGraphemes(legendName, 20)} (${legendOvr} OVR)`,
            cx,
            passportBoxY + 92,
            9.4,
            3,
          );

          // Right: Club Captain + Guardian Mascot
          const capX = Math.min(w - 155, w * 0.8);
          drawMatchStickmanPlayer(ctx, {
            x: capX,
            y: groundY - 12,
            vx: -12,
            animTime: t,
            countryCode: club.countryCode,
            kitVariant: 'HOME',
            shirtNumber: 10,
            displayName: legendName,
            positionLabel: 'CAPTAIN',
            isCustomLegend: true,
            poseOverride: 'CELEBRATE',
            scale: 1.56,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            '★ CAPTAIN',
            capX,
            labelTopY,
            w * 0.11,
            9.5,
            '#FFFFFF',
            2,
          );

          const mascX = Math.min(w - 62, w * 0.91);
          const bannerMascotEvo = getMascotEvolutionStage(mascotLevel).scaleMult;
          ctx.save();
          ctx.translate(
            mascX,
            groundY - Math.round(25.5 * bannerMascotEvo * 1.45),
          );
          ctx.scale(-1.45, 1.45);
          drawClubMascotCanvas(ctx, 0, 0, mascotSpec, mascotLevel, t, true);
          ctx.restore();
          drawWrappedOutlinedLabel(
            ctx,
            `${mascotSpec.icon} LV.${mascotLevel}`,
            mascX,
            labelTopY,
            w * 0.11,
            9.5,
            '#FFFFFF',
            2,
          );
        }
      }
      rafId = requestAnimationFrame(renderPassport);
    };
    rafId = requestAnimationFrame(renderPassport);
    return () => cancelAnimationFrame(rafId);
  }, [
    club,
    effectiveOvr,
    legendName,
    legendOvr,
    managerName,
    mascotLevel,
    sizeRef,
    stadiumTier,
  ]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[156px] sm:h-[168px] rounded-xl overflow-hidden border border-emerald-500/45 bg-slate-950 relative shrink-0">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

export function ManagerNameWelcomeModal({
  slotId,
  initialName,
  userClub,
  effectiveOvr,
  onCycleClub,
  onConfirmName,
  onOpenAllProfiles,
  onCloseOrSkip,
}: {
  slotId: number;
  initialName: string;
  userClub: ClubData;
  effectiveOvr: number;
  onCycleClub: (delta: number) => void;
  onConfirmName: (inGameName: string) => void;
  onOpenAllProfiles: () => void;
  onCloseOrSkip?: (fallbackName: string) => void;
}) {
  const cleanedInitial =
    initialName &&
    !isLegacyDefaultProfileName(initialName) &&
    !initialName.startsWith('Profile ')
      ? initialName
      : slotId === 1
        ? DEFAULT_PROFILE_NAME
        : '';
  const [draftName, setDraftName] = useState<string>(cleanedInitial);
  const defaultManagerName =
    slotId === 1
      ? DEFAULT_PROFILE_NAME
      : `Manager #${String(slotId).padStart(2, '0')}`;

  const commitNameAndClose = (explicitName?: string) => {
    const resolved =
      (explicitName !== undefined ? explicitName : draftName).trim() ||
      defaultManagerName;
    try {
      gameAudio.playConfirmSelect();
    } catch {
      // Never block confirmation on audio
    }
    onConfirmName(resolved);
  };

  const handleCloseEscapeHatch = () => {
    const resolved = draftName.trim() || defaultManagerName;
    try {
      gameAudio.playCrispClick();
    } catch {
      // Never block dismissal on audio
    }
    if (onCloseOrSkip) {
      onCloseOrSkip(resolved);
    } else {
      onConfirmName(resolved);
    }
  };

  const handleSwitchProfilesClick = () => {
    try {
      gameAudio.playCrispClick();
    } catch {
      // Ignore audio errors
    }
    onOpenAllProfiles();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enter Your In-Game Manager Name"
      data-playground-modal="true"
      data-tv-scope=""
      className="fixed inset-0 z-[1300] bg-slate-950/95 overflow-y-auto touch-auto pointer-events-auto">
      <div className="min-h-full flex flex-col items-center p-2 sm:p-4">
        <div className="m-auto w-full max-w-2xl bg-slate-900 border-2 border-emerald-400 rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col gap-3 pointer-events-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400 leading-normal">
                👤 MULTI-PROFILE CAREER PASSPORT • SLOT #{String(slotId).padStart(2, '0')} OF{' '}
                {MAX_SAVE_PROFILES}
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-amber-300 leading-normal">
                Enter Your In-Game Manager Name
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleSwitchProfilesClick}
                style={{touchAction: 'manipulation'}}
                className="min-h-[44px] px-3 py-1.5 bg-slate-950 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs cursor-pointer transition-colors">
                👥 Switch Profile (Up to 50)
              </button>

              <button
                type="button"
                onClick={handleCloseEscapeHatch}
                aria-label="Close and Continue to Main Menu"
                title="Skip / Continue to Main Menu"
                style={{touchAction: 'manipulation'}}
                className="min-w-[44px] min-h-[44px] px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white border border-rose-300 rounded-xl font-black text-xs flex items-center justify-center gap-1 shadow cursor-pointer transition-colors">
                ✕
              </button>
            </div>
          </div>

          <ProfilePassportBannerCanvas
            managerName={draftName.trim() || 'Your In-Game Name'}
            club={userClub}
            effectiveOvr={effectiveOvr}
          />

          <div className="bg-slate-950 border border-emerald-500/45 rounded-xl p-3 flex flex-col gap-2">
            <label
              htmlFor="manager-ingame-name-input"
              className="text-xs font-black text-emerald-300 uppercase leading-normal">
              ✏️ Your In-Game Manager Name (Auto-Saves Club, Cups, W-D-L, Trophies, CR &amp; Legend):
            </label>
            <input
              id="manager-ingame-name-input"
              type="text"
              autoFocus
              maxLength={32}
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  e.stopPropagation();
                  commitNameAndClose();
                } else if (e.key === 'Escape') {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCloseEscapeHatch();
                }
              }}
              placeholder="Enter your in-game name..."
              className="w-full min-h-[48px] px-3.5 py-2 bg-slate-900 border-2 border-amber-400 focus:border-emerald-400 rounded-xl text-base font-black text-white placeholder-slate-400 leading-normal focus:outline-none"
            />
          </div>

          {/* Quick Starting Club / Nation Selector right inside the Welcome Card */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => onCycleClub(-1)}
              style={{touchAction: 'manipulation'}}
              className="min-h-[44px] px-3 py-1.5 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl text-xs font-black shrink-0 cursor-pointer transition-colors">
              ◀ PREV CLUB
            </button>

            <div className="flex items-center gap-2 min-w-0 py-0.5">
              <ClubLogo club={userClub} size={28} />
              <CountryFlag country={userClub.countryCode} size={18} />
              <KitJersey countryCode={userClub.countryCode} variant="HOME" size={24} />
              <span className="text-xs sm:text-sm font-black text-white leading-normal py-1 truncate">
                {userClub.name} ({userClub.countryName})
              </span>
              <span className="text-[11px] font-black bg-emerald-500 text-slate-950 px-2 py-0.5 rounded leading-normal shrink-0">
                {effectiveOvr} OVR
              </span>
            </div>

            <button
              type="button"
              onClick={() => onCycleClub(1)}
              style={{touchAction: 'manipulation'}}
              className="min-h-[44px] px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-black shrink-0 shadow cursor-pointer transition-colors">
              NEXT CLUB ▶
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => commitNameAndClose(defaultManagerName)}
              style={{touchAction: 'manipulation'}}
              className="min-h-[48px] px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs rounded-xl cursor-pointer transition-colors">
              Use Default Name
            </button>

            <button
              type="button"
              data-tv-primary=""
              data-testid="confirm-manager-name-button"
              onClick={() => commitNameAndClose()}
              style={{touchAction: 'manipulation'}}
              className="flex-1 sm:flex-none min-h-[48px] px-6 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white font-black text-sm rounded-xl shadow-lg cursor-pointer transition-colors">
              ✅ Confirm In-Game Name &amp; Save Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface SaveProfilesManagerPanelProps {
  registry: SaveProfilesRegistry;
  language?: LanguageCode;
  statusBannerText?: string;
  onSwitchToProfile: (slotId: number) => void;
  onSaveCurrentToSlot: (slotId: number, customName?: string) => void;
  onStartFreshProfileInSlot: (slotId: number, profileName: string) => void;
  onRenameProfileSlot: (slotId: number, newName: string) => void;
  onDuplicateSlotToEmpty: (sourceSlotId: number) => number | null;
  onDeleteProfileSlot: (slotId: number) => void;
}

export function SaveProfilesManagerPanel({
  registry,
  language = 'en',
  statusBannerText,
  onSwitchToProfile,
  onSaveCurrentToSlot,
  onStartFreshProfileInSlot,
  onRenameProfileSlot,
  onDuplicateSlotToEmpty,
  onDeleteProfileSlot,
}: SaveProfilesManagerPanelProps) {
  const [selectedSlotId, setSelectedSlotId] = useState<number>(
    clamp(registry.activeSlotId || 1, 1, MAX_SAVE_PROFILES),
  );
  const [cycleMode, setCycleMode] = useState<'SAVED_ONLY' | 'ALL_50'>(
    'SAVED_ONLY',
  );
  const [isRenaming, setIsRenaming] = useState<boolean>(false);
  const [renameDraft, setRenameDraft] = useState<string>('');
  const [newProfileDraftName, setNewProfileDraftName] = useState<string>('');
  const [confirmDeleteSlotId, setConfirmDeleteSlotId] = useState<number | null>(
    null,
  );

  const savedSlotIds = useMemo(
    () =>
      Object.keys(registry.slots || {})
        .map(Number)
        .filter((n) => n >= 1 && n <= MAX_SAVE_PROFILES)
        .sort((a, b) => a - b),
    [registry.slots],
  );
  const usedCount = savedSlotIds.length;
  const activeSlotSummary = registry.slots?.[registry.activeSlotId];
  const inspectedSlot: ProfileSlotSummary | undefined =
    registry.slots?.[selectedSlotId];
  const isActiveSlot = selectedSlotId === registry.activeSlotId;

  useEffect(() => {
    setIsRenaming(false);
    setConfirmDeleteSlotId(null);
    if (inspectedSlot) {
      setRenameDraft(inspectedSlot.profileName);
    } else {
      setNewProfileDraftName('');
    }
  }, [selectedSlotId, inspectedSlot?.profileName]);

  const cycleSlot = (delta: number) => {
    if (cycleMode === 'SAVED_ONLY' && savedSlotIds.length > 0) {
      const curIdx = savedSlotIds.indexOf(selectedSlotId);
      const nextIdx =
        curIdx >= 0
          ? (curIdx + delta + savedSlotIds.length) % savedSlotIds.length
          : 0;
      setSelectedSlotId(savedSlotIds[nextIdx]);
    } else {
      setSelectedSlotId(
        (prev) =>
          ((prev - 1 + delta + MAX_SAVE_PROFILES) % MAX_SAVE_PROFILES) + 1,
      );
    }
    gameAudio.playCrispClick();
  };

  const jumpToFirstEmptySlot = () => {
    for (let s = 1; s <= MAX_SAVE_PROFILES; s++) {
      if (!registry.slots?.[s]) {
        setCycleMode('ALL_50');
        setSelectedSlotId(s);
        gameAudio.playCrispClick();
        return;
      }
    }
    gameAudio.playErrorBuzz();
  };

  const formatSlotPad = (n: number) => String(n).padStart(2, '0');

  const formatSavedTimestamp = (ts?: number) => {
    if (!ts) return 'Ready';
    try {
      const d = new Date(ts);
      return `${d.toLocaleDateString()} • ${d.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })}`;
    } catch {
      return 'Saved';
    }
  };

  return (
    <div className="bg-slate-950 border-2 border-emerald-500/45 rounded-2xl p-2.5 sm:p-3 flex flex-col justify-start gap-2 flex-1 min-h-0 overflow-hidden">
      {/* 1. Upfront 50-Profile Header & Cycle Filter Toggle */}
      <div className="bg-slate-900 border border-amber-400/60 rounded-xl px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs sm:text-sm font-black text-amber-300">
            👥 Save Profiles ({usedCount} / {MAX_SAVE_PROFILES} Slots Used)
          </span>
          {activeSlotSummary && (
            <span className="text-[11px] font-black bg-emerald-500 text-slate-950 px-2.5 py-0.5 rounded-lg whitespace-nowrap">
              ★ Playing As: {activeSlotSummary.profileName} (#
              {formatSlotPad(registry.activeSlotId)})
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              const nextMode =
                cycleMode === 'SAVED_ONLY' ? 'ALL_50' : 'SAVED_ONLY';
              setCycleMode(nextMode);
              if (
                nextMode === 'SAVED_ONLY' &&
                !registry.slots?.[selectedSlotId] &&
                savedSlotIds.length > 0
              ) {
                setSelectedSlotId(registry.activeSlotId || savedSlotIds[0]);
              }
              gameAudio.playCrispClick();
            }}
            className="min-h-[34px] px-2.5 py-1 bg-slate-950 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/45 rounded-lg text-xs font-black">
            {cycleMode === 'SAVED_ONLY'
              ? `🔁 Cycling: Saved Profiles (${usedCount})`
              : `🔁 Cycling: All ${MAX_SAVE_PROFILES} Slots`}
          </button>

          {usedCount < MAX_SAVE_PROFILES && (
            <button
              type="button"
              onClick={jumpToFirstEmptySlot}
              className="min-h-[34px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-lg text-xs font-black shadow">
              ➕ Create New Profile in Next Free Slot
            </button>
          )}
        </div>
      </div>

      {/* 2. Opposite-Side Single-Profile Arrow Switcher: ◀ PREV PROFILE | Jump <select> | NEXT PROFILE ▶ */}
      <div className="bg-slate-900 border border-emerald-500/45 rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-2 shrink-0">
        <button
          type="button"
          onClick={() => cycleSlot(-1)}
          className="shrink-0 min-w-[48px] min-h-[40px] px-3.5 py-1 bg-slate-950 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs whitespace-nowrap transition-colors">
          ◀ PREV PROFILE
        </button>

        <div className="flex-1 min-w-0 flex items-center justify-center gap-1.5 px-1">
          <select
            aria-label="Jump to Save Profile Slot 1 to 50"
            value={selectedSlotId}
            onChange={(e) => {
              setSelectedSlotId(Number(e.target.value));
              gameAudio.playCrispClick();
            }}
            className="min-h-[40px] flex-1 w-full min-w-[260px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
            {Array.from({length: MAX_SAVE_PROFILES}, (_, idx) => {
              const sId = idx + 1;
              const sum = registry.slots?.[sId];
              const pad = formatSlotPad(sId);
              const activeTag =
                sId === registry.activeSlotId ? '★ ACTIVE • ' : '';
              return (
                <option
                  key={sId}
                  value={sId}
                  className="bg-slate-950 text-white">
                  {sum
                    ? `Slot #${pad}/50 • ${activeTag}${sum.profileName} — [${sum.countryCode}] ${sum.clubName} (${sum.credits.toLocaleString()} CR)`
                    : `Slot #${pad}/50 • [Empty Slot — Create New Profile]`}
                </option>
              );
            })}
          </select>
        </div>

        <button
          type="button"
          onClick={() => cycleSlot(1)}
          className="shrink-0 min-w-[48px] min-h-[40px] px-3.5 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs whitespace-nowrap shadow transition-colors">
          NEXT PROFILE ▶
        </button>
      </div>

      {/* 3. STRICTLY ONE SPOTLIGHT PROFILE CARD AT A TIME */}
      {inspectedSlot ? (
        (() => {
          const slotClub = findClubById(inspectedSlot.clubId);
          const tourneySpec = getTournamentSpec(inspectedSlot.activeTournamentId);
          const stageStr =
            inspectedSlot.tournamentStageLabel ||
            `${tourneySpec.shortName} • Active Campaign`;
          const wdlStr = `${inspectedSlot.wins ?? 0}W - ${inspectedSlot.draws ?? 0}D - ${inspectedSlot.losses ?? 0}L`;

          return (
            <div
              className={`flex-1 min-h-0 rounded-2xl p-2.5 sm:p-3 border-2 flex flex-col justify-start gap-2 ${
                isActiveSlot
                  ? 'bg-emerald-950/85 border-amber-400'
                  : 'bg-slate-900 border-emerald-500/45'
              }`}>
              {/* Top Row: In-Game Manager Name + Edit + Last Played */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-lg font-black text-xs whitespace-nowrap ${
                      isActiveSlot
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-950 border border-emerald-500/45 text-emerald-300'
                    }`}>
                    Slot #{formatSlotPad(selectedSlotId)}/50
                  </span>

                  {isRenaming ? (
                    <div className="w-full sm:w-auto min-w-[280px]">
                      <MultilingualNameInput
                        value={renameDraft}
                        onChange={setRenameDraft}
                        language={language}
                        maxGraphemes={24}
                        compact
                        placeholder="Enter manager name in any language..."
                        submitButtonLabel="💾 Save"
                        onSubmit={(val) => {
                          if (val.trim()) {
                            onRenameProfileSlot(selectedSlotId, val.trim());
                          }
                          setIsRenaming(false);
                        }}
                      />
                    </div>
                  ) : (
                    <span
                      dir="auto"
                      className="text-base sm:text-lg font-bold text-white truncate">
                      👤 {inspectedSlot.profileName}
                    </span>
                  )}
                </div>

                <span className="text-[11px] font-bold text-slate-300 bg-slate-950 border border-slate-800 px-2.5 py-0.5 rounded-lg whitespace-nowrap">
                  🕒 Last Played: {formatSavedTimestamp(inspectedSlot.savedAt)}
                </span>
              </div>

              {/* Live Animated Stickman Manager & Captain Passport Banner */}
              <ProfilePassportBannerCanvas
                managerName={inspectedSlot.profileName}
                club={slotClub}
                mascotLevel={inspectedSlot.mascotLevel || 1}
                stadiumTier={inspectedSlot.stadiumTier || 1}
                effectiveOvr={inspectedSlot.effectiveOvr}
                legendName={inspectedSlot.legendFullName}
                legendOvr={inspectedSlot.legendOvr}
              />

              {/* Saved Stats Summary Row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 text-xs">
                <div className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
                  <span className="text-[10px] font-bold text-slate-400 block">
                    Club &amp; Cup Stage
                  </span>
                  <span className="font-black text-emerald-300 truncate block">
                    <CountryFlag
                      country={inspectedSlot.countryCode || slotClub.countryCode}
                      size={12}
                    />{' '}
                    {stageStr}
                  </span>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
                  <span className="text-[10px] font-bold text-slate-400 block">
                    W-D-L Record
                  </span>
                  <span className="font-black text-white truncate block">
                    📊 {wdlStr}
                  </span>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
                  <span className="text-[10px] font-bold text-slate-400 block">
                    Trophies &amp; PTS
                  </span>
                  <span className="font-black text-amber-300 truncate block">
                    🏆 {inspectedSlot.distinctCupsCount ?? inspectedSlot.trophiesCount}/24 •{' '}
                    {inspectedSlot.dynastyScore.toLocaleString()} PTS
                  </span>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
                  <span className="text-[10px] font-bold text-slate-400 block">
                    Treasury &amp; OVR
                  </span>
                  <span className="font-black text-emerald-400 truncate block">
                    💰 {inspectedSlot.credits.toLocaleString()} CR •{' '}
                    {inspectedSlot.effectiveOvr} OVR
                  </span>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
                  <span className="text-[10px] font-bold text-slate-400 block">
                    Mascot &amp; Arena
                  </span>
                  <span className="font-black text-sky-300 truncate block">
                    {inspectedSlot.mascotIcon || '🐉'} Lv.
                    {inspectedSlot.mascotLevel || 1} • 🏟️ T
                    {inspectedSlot.stadiumTier || 1}
                  </span>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5">
                  <span className="text-[10px] font-bold text-slate-400 block">
                    Fans &amp; Legend
                  </span>
                  <span className="font-black text-amber-200 truncate block">
                    📱 {formatCompactFollowers(inspectedSlot.socialFollowers ?? 125000)} • ★{' '}
                    {inspectedSlot.legendOvr}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 border-t border-slate-800">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isActiveSlot}
                    onClick={() => onSwitchToProfile(selectedSlotId)}
                    className={`min-h-[40px] px-4 py-1.5 rounded-xl font-black text-xs transition-all whitespace-nowrap ${
                      isActiveSlot
                        ? 'bg-slate-950 border-2 border-amber-400 text-amber-300 cursor-default'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border border-white shadow-lg'
                    }`}>
                    {isActiveSlot
                      ? `★ Playing As ${inspectedSlot.profileName} (Auto-Saving)`
                      : `✅ Play As ${inspectedSlot.profileName}`}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setRenameDraft(inspectedSlot.profileName);
                      setIsRenaming(true);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[40px] px-3 py-1.5 bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/45 rounded-xl font-black text-xs transition-colors whitespace-nowrap">
                    ✏️ Edit In-Game Name
                  </button>

                  <button
                    type="button"
                    onClick={() => onSaveCurrentToSlot(selectedSlotId)}
                    className="min-h-[40px] px-3 py-1.5 bg-slate-950 hover:bg-emerald-600 text-emerald-300 hover:text-slate-950 border border-emerald-500/50 rounded-xl font-black text-xs transition-colors whitespace-nowrap">
                    💾 Save Current Here
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={usedCount >= MAX_SAVE_PROFILES}
                    onClick={() => {
                      const newSlot = onDuplicateSlotToEmpty(selectedSlotId);
                      if (newSlot) {
                        setSelectedSlotId(newSlot);
                      }
                    }}
                    className="min-h-[40px] px-3 py-1.5 bg-slate-950 hover:bg-sky-500 text-sky-300 hover:text-slate-950 border border-sky-500/45 rounded-xl font-black text-xs whitespace-nowrap">
                    📋 Duplicate
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (confirmDeleteSlotId === selectedSlotId) {
                        onDeleteProfileSlot(selectedSlotId);
                        setConfirmDeleteSlotId(null);
                      } else {
                        setConfirmDeleteSlotId(selectedSlotId);
                        gameAudio.playCrispClick();
                      }
                    }}
                    className={`min-h-[40px] px-3 py-1.5 rounded-xl font-black text-xs border whitespace-nowrap transition-colors ${
                      confirmDeleteSlotId === selectedSlotId
                        ? 'bg-rose-600 border-white text-white animate-pulse shadow-lg'
                        : 'bg-slate-950 hover:bg-rose-900 border-rose-500/45 text-rose-300'
                    }`}>
                    {confirmDeleteSlotId === selectedSlotId
                      ? `⚠️ Confirm Clear #${formatSlotPad(selectedSlotId)}`
                      : '🗑️ Clear Slot'}
                  </button>
                </div>
              </div>
            </div>
          );
        })()
      ) : (
        /* EMPTY SLOT CREATION CARD — ASKS FOR IN-GAME MANAGER NAME UPFRONT */
        <div className="flex-1 min-h-0 bg-slate-900 border-2 border-dashed border-emerald-500/45 rounded-2xl p-4 flex flex-col items-center justify-start gap-3 text-center">
          <div className="flex flex-col items-center gap-1">
            <span className="px-3 py-1 rounded-lg bg-slate-950 border border-emerald-500/45 text-emerald-300 font-black text-xs uppercase">
              New Profile Slot #{formatSlotPad(selectedSlotId)} /{' '}
              {MAX_SAVE_PROFILES}
            </span>
            <h3 className="text-base sm:text-xl font-black text-amber-300 mt-1">
              Enter Your In-Game Manager Name
            </h3>
            <p className="text-xs text-slate-300 max-w-2xl">
              Write down your in-game name below so your chosen club, tournament
              stage, W-D-L record, trophies, CR, Mascot, and Become a Legend
              career save independently in Slot #{formatSlotPad(selectedSlotId)}!
            </p>
          </div>

          <div className="bg-slate-950 border-2 border-amber-400/60 rounded-xl px-3 py-2 w-full max-w-xl text-left">
            <MultilingualNameInput
              id="empty-slot-manager-name"
              value={newProfileDraftName}
              onChange={setNewProfileDraftName}
              language={language}
              maxGraphemes={24}
              placeholder="Type your Manager Name in any language..."
              onSubmit={(val) =>
                onStartFreshProfileInSlot(
                  selectedSlotId,
                  val ||
                    (selectedSlotId === 1
                      ? DEFAULT_PROFILE_NAME
                      : `Manager #${formatSlotPad(selectedSlotId)}`),
                )
              }
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full">
            <button
              type="button"
              onClick={() =>
                onStartFreshProfileInSlot(
                  selectedSlotId,
                  newProfileDraftName.trim() ||
                    (selectedSlotId === 1
                      ? DEFAULT_PROFILE_NAME
                      : `Manager #${formatSlotPad(selectedSlotId)}`),
                )
              }
              className="min-h-[46px] px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white rounded-xl font-black text-xs sm:text-sm shadow-lg transition-colors">
              ➕ Create Profile &amp; Start Fresh Career (0 CR • 65 OVR Legend)
            </button>

            <button
              type="button"
              onClick={() =>
                onSaveCurrentToSlot(
                  selectedSlotId,
                  newProfileDraftName.trim() ||
                    (selectedSlotId === 1
                      ? DEFAULT_PROFILE_NAME
                      : `${activeSlotSummary?.profileName || DEFAULT_PROFILE_NAME} (Slot #${formatSlotPad(selectedSlotId)})`),
                )
              }
              className="min-h-[46px] px-5 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl font-black text-xs sm:text-sm shadow-lg transition-colors">
              📥 Save Current Career Under This Name
            </button>
          </div>
        </div>
      )}

      {statusBannerText && (
        <div className="bg-slate-900 border border-emerald-400/50 rounded-xl px-3 py-1 text-xs font-black text-emerald-300 whitespace-normal break-words leading-snug shrink-0">
          {statusBannerText}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 15-SLIDE INTERACTIVE VISUAL HOW-TO-PLAY MASTER GUIDE (`HelpTutorialStageCanvas`)
// ============================================================================

export interface HelpGuideSlideSpec {
  num: number;
  icon: string;
  title: string;
  subtitle: string;
  bullets: [string, string, string];
}

export const HELP_MASTER_GUIDE_SLIDES: HelpGuideSlideSpec[] = [
  {
    num: 1,
    icon: '⚽',
    title: `Welcome, Genre (${GAME_GENRE_IDENTITY}) & Play Modes`,
    subtitle:
      'Choose any of 214+ World Nations or Flagship Clubs and switch anytime between Stress-Free Casual & High-Score Competitive Mode!',
    bullets: [
      `Genre (${GAME_GENRE_IDENTITY}): Blends 22-stickman tactical football & live World Rankings with Become a Legend RPG progression, Mascots, and arcade Hero Moments.`,
      '🌿 Stress-Free Casual Mode gives relaxed AI pressing, -50% injury risk, generous stamina recovery, and pure trophy-cruising fun.',
      '🏆 High-Score Competitive Mode rewards manual tactical counters, live match speed, Touchline Shouts, and upsets with a 1.00x to 3.50x Score Multiplier!',
    ],
  },
  {
    num: 2,
    icon: '🎮',
    title:
      'Live 22-Stickman Match Controls, Speed (1x/2x/4x), Shouts (Q/W/E), Hero Moments & Shootouts',
    subtitle:
      'Command your squad from the touchline in real time, trigger slow-motion breakaway finishes, and win dramatic penalty shootouts!',
    bullets: [
      'Switch match speed (1x / 2x / 4x), adjust Formation & Mentality on the fly, and fire Touchline Shouts: [Q] Encourage, [W] Demand More, or [E] Tighten Up.',
      '⚡ Freeze-Frame Hero Moments pause 1-on-1 breakaways for 3.5s so you can pick Top-Bins Finesse, Square Pass Tap-In, or Audacious Keeper Chip (+50 CR)!',
      'At 45’ Halftime, deliver a locker-room Team Talk; if a knockout tie finishes level, aim and lock power in the interactive Penalty Shootout!',
    ],
  },
  {
    num: 3,
    icon: '🛡️',
    title:
      '01. Squad & XI: 25-Man Roster, Positional Familiarity, Stamina, Fatigue & Medical Clinic',
    subtitle:
      'Manage 11 Starters, 9 Bench Subs, and 5 Reserves while keeping players in natural roles and protecting fatigued legs!',
    bullets: [
      'Natural positions (GK, DEF, MID, FWD) grant 100% performance; playing out of position applies a slight -8% familiarity penalty.',
      'Dropping below 45% Stamina enters the 🔴 High Strain Risk zone — rotate tired starters onto the Bench/Reserves to restore +35% Stamina & heal -1 MD!',
      'Equip up to 3 specialist PlayStyle Badges (from 50 traits) per player, or tap 💊 Instant Physio Rehab (80 CR/MD) to heal knocks to 100% immediately.',
    ],
  },
  {
    num: 4,
    icon: '📐',
    title:
      '02. Tactics: 24 Formations, 32 Real Tactical Systems, 5-Family Counter Matrix & 50 Coach Styles',
    subtitle:
      'Outsmart rival managers using the 5-Family Tactical Counter Matrix, 1-Click Assistant Advice, and 50 Head Coach Couture looks!',
    bullets: [
      'Combine 24 Formations, 32 Coaching Systems (Positional Play, Gegenpressing, Relationism, Low-Block Counter, Inverted Box & more), and 10 Match Balls.',
      'Hard-countering your rival’s tactical family (POS ➔ LOW ➔ DIR ➔ PRS ➔ INV) grants +18% Possession Break, +20% Interceptions & +15% Shot Creation!',
      'Tap 🧠 Assistant Auto-Tactic Advice for an instant 1-click counter setup, and customize your Head Coach across 50 sideline couture styles (Lv.1–5 Mastery).',
    ],
  },
  {
    num: 5,
    icon: '🎯',
    title:
      '03. Training: 32 Pro Coaching Drills, Stat Boosts vs. Trade-Offs & Cryo Recovery',
    subtitle:
      'Run specialized stickman coaching sessions before kickoff to sharpen match attributes, unlock PlayStyles, or cool squad fatigue!',
    bullets: [
      'Browse 32 animated training drills across Attacking, Midfield Possession, Defense/GK, and Physical Rehab (Rondo Cage, Free-Kicks, Gegenpress Trap & Panenka Lab).',
      'Every drill locks in a Next-Match Stat Boost, a realistic Tactical Trade-Off, +1 permanent attribute point, and a PlayStyle Mastery badge!',
      'Squad tired before a big final? Run Drill #17 (Hydro-Recovery) or Drill #31 (Cryotherapy Clinic) to boost starting stamina and heal minor knocks!',
    ],
  },
  {
    num: 6,
    icon: '🌱',
    title:
      '04. Transfers & Youth: 60-Star Global Market & 24 Multi-Region Youth Wonderkids',
    subtitle:
      'Sign Bargain Gems up to World Superstars across 6 Confederations or promote 96+ POT teenage Wonderkids!',
    bullets: [
      'Explore 60 Global Transfer Market stars spanning 4 tiers: Matchday-1 Bargain Gems (400 CR) up to 94 OVR World Superstars, filterable by position and budget.',
      'Dispatch Global Youth Scouts (1 free scout per matchday!) across 6 Regional Scouting Camps to discover 24 Wonderkids (Ages 16–19, up to 97 POT).',
      'Wonderkids gain +1 OVR Breakthrough Evolution when playing in wins/draws and contribute to Pillar 2 Youth Golden Generation Synergy (+2 OVR max)!',
    ],
  },
  {
    num: 7,
    icon: '🏟️',
    title:
      '05. Stadium: Tiers 1–8 Arena Upgrades, National Flags & 4 Club Facility Wings',
    subtitle:
      'Expand from a 28,000-seat hometown ground to a 125,000-seat Twin-Arch World Cathedral with 4 upgradable campus wings!',
    bullets: [
      'Unlock 8 Architectural Stadium Tiers featuring waving real National Flags, perimeter LED boards, floodlight towers, and up to +3 Home Fortress OVR.',
      'Step through the Stadium Bowl and 4 Facility Wings 1-by-1 using ◀ / ▶ arrows: Stands (+Gate CR), Youth Lab (+Wonderkid POT), Science Wing (-Fatigue), and Analytics Tower.',
      'Every home match pays automatic Stadium Gate Revenue (+CR) plus Dynasty PTS bonuses scaled by your equipped arena tier!',
    ],
  },
  {
    num: 8,
    icon: '👕',
    title:
      '06. Locker Room & Gear Armory: Authentic National Kits, 50 Coach Styles & 75 Gear Items',
    subtitle:
      'Outshine rivals in authentic National Flag Home/Away kits, 50 Head Coach Couture styles, and 75 Armory Shirts, Pro Cleats & Accessories!',
    bullets: [
      'Switch between Home & Away National Kits, toggle Short vs. Long Sleeves, and recite your nation’s Poet Laureate verse for a 5/5 Morale boost!',
      'Unlock 75 Armory items across 3 slots: 25 Kit Cuts (Sleeveless, 3/4 Raglan, Padded, Turtleneck & 24K Trim), 25 Pro Boots (Laceless, Fold-Tongue, Speed-Blades & 24K Mythic), and 25 Accessories (Face-Masks, Aero-Visors, GPS Vests, GK Gloves & Crown-Halo).',
      'Once owned, tap ✨ Equip to Entire Starting XI to outfit all 11 starters with +OVR bonuses, stamina savings, and up to -30% injury protection!',
    ],
  },
  {
    num: 9,
    icon: '🎵',
    title:
      '07. Celebrations & 08. Stadium Jukebox: 100 Goal Dances, 20 Songs & 50v50 Dance Battles',
    subtitle:
      'Direct 100 physics-grounded goal celebrations, jam to 20 Stadium Anthems & EDM tracks, and mix BGM volume anytime!',
    bullets: [
      'Mode 07 lets you preview and equip any of 100 Stickman Goal Celebrations (Acrobatic Flips, Knee-Slides, Cultural Dances & Team Routines).',
      'Mode 08 plays 20 studio tracks led by #1 Official Theme "United Under The Lights (128 BPM)" while partitioning all 100 dances 50 vs. 50 in a live Home vs. Rival Dance Battle!',
      'Listening to your own external music? Use the 🎵 BGM Volume Slider (0–100%) or 1-tap 🔉 15% External Music preset right inside the Jukebox, Match Options, or Settings!',
    ],
  },
  {
    num: 10,
    icon: '🏆',
    title:
      '09. Tournaments: 24 Real-Format World/Regional/Domestic Cups, Groups & Knockouts',
    subtitle:
      'Compete in authentic 48, 36, 32, 24, 20, 18, 16 & 10-team competitions with Group Stages, Swiss Tables & Knockout Brackets!',
    bullets: [
      'Choose from 24 competitions including the 48-Nation Global World Nations Cup (Groups A–L + Best 3rd), 36-Club European Elite Swiss Phase, ASEAN Cup, and Top-Flight Leagues.',
      'Track every concurrent AI group table, qualification zone, Best 3rd-Place ranking, Golden Boot race (+500 CR), and R32 ➔ R16 ➔ QF ➔ SF ➔ Final bracket!',
      'Win up to +45,000 CR in Championship Prize Money and unlock that competition’s bespoke gleaming silverware in your Museum Vault!',
    ],
  },
  {
    num: 11,
    icon: '📱',
    title:
      '10. Social & Viral Studio: 55+ FootyFeed Posts, 50 Drama Scenarios & 32 Heat Talk Face-Offs',
    subtitle:
      'Grow your fanbase past 10M+ followers, monetize viral clips for +CR, and win Pre-Match Press Mind Games for real pitch buffs!',
    bullets: [
      'Reply to 55+ trending FootyFeed posts with Spicy Clap Backs (+Followers), Classy PR Salutes (+Press/Investor Approval), or Creator Clip Monetization (+CR).',
      'Resolve 50 hilarious Viral Football Drama Scenarios (drone stunts, crossbar challenges & locker-room leaks) with 3 strategic choices each.',
      'Step up to the 🎙️ Pre-Match Heat Talk mic across 32 Rival Face-Offs to lock in real next-match buffs (+8% Shot Power, -5% Rival Defense, or +1,500 CR Win Bet)!',
    ],
  },
  {
    num: 12,
    icon: '🦁',
    title:
      '11. Club Mascot: 50 Non-Humanoid Animals, Mythic Beasts & Spirits (Lv.1–10 Evolution)',
    subtitle:
      'Adopt, feed, train, and evolve 50 global heritage Mascots across 3 stages that roar touchline buffs for your team!',
    bullets: [
      'Browse 50 non-humanoid species across 13 rigs: Golden Imperial Dragon, Royal Lion, Samba Jaguar, Celestial Kitsune, Siam War-Elephant, Starball Chimera & more.',
      'Feed Power Feasts (50 CR) to keep Energy at 100% and activate the Pre-Match Roar Buff (+0.5 OVR at Lv.1 scaling to +2.0 OVR max at Lv.10!).',
      'Evolve your Mascot from Rookie Cub ➔ Stadium Guardian ➔ Mythic Legend to cut muscle injury risk by up to -22% and earn extra match hype CR!',
    ],
  },
  {
    num: 13,
    icon: '⭐',
    title:
      '12. Become a Legend: Custom 65 ➔ 99 OVR Career, 4x Pass Priority & Call for Pass [C / Space]',
    subtitle:
      'Star on the pitch as your custom footballer ("Google Playground" or your own name) with 4x teammate pass priority!',
    bullets: [
      'Customize your Legend’s Name, Nationality, Team (any of 214+ nations/clubs), Position (FWD/MID/DEF/GK), Shirt #, Hair/Headband, Kit Cut, Boots & PlayStyles.',
      'CPU teammates actively scan for ★ YOU with 4x Pass Priority — and pressing [Spacebar] or [C] (or tapping 🙋 Call Pass) makes teammates pass to your feet immediately!',
      'Grind from a 65 OVR Rookie up to a 99 OVR World Legend using Skill Points (SP) & CR, unlocking PlayStyle Slots 2 (75 OVR) and 3 (85 OVR)!',
    ],
  },
  {
    num: 14,
    icon: '🌍',
    title:
      '13. Sponsors & 14. World Atlas: 10 Performance Sponsors, 24 Dilemmas & 214 Ranked Nations',
    subtitle:
      'Sign lucrative stadium LED ad-board brands, balance 3 Stakeholder Meters, and explore all 214 live-ranked football nations!',
    bullets: [
      'Mode 13 manages Press, Investors & Nation Holders (70%+ unlocks +35% Ad Mult, -15% Upgrade Discount & +1 Team OVR), 24 Boardroom Dilemmas & 10 Sponsor Brands.',
      'Signed Sponsors display live on your 2D pitch LED boards and pay Signing Advances, Per-Match CR, plus Full-Time Performance Clauses (Clean Sheets, 3+ Goals & Upsets)!',
      'Mode 14 (World Atlas) lets you inspect and manage all 214 Nations with Elo-calibrated Men’s World Rankings (#1–#214), national flags, kits, Mascots & Poets!',
    ],
  },
  {
    num: 15,
    icon: '💾',
    title:
      '15. Trophies & Vault, 12-Metric Broadcast Stats & 50 In-Game Name Save Profiles (⚙️ Settings)',
    subtitle:
      'Enter your In-Game Manager Name so your club, progress, W-D-L, trophies & Legend save across up to 50 switchable profiles!',
    bullets: [
      'Mode 15 houses the 24-Cup Museum (+150 CR/Match passive tour income per cup!), 100 Claimable Milestones (+500–5,000 CR), 12 Legacy Quests & 15-Rank Hall of Fame.',
      'After every match (Live or Instant Sim), inspect 12 Head-to-Head Broadcast Statistics (Possession, xG, Shots on Target, Big Chances, Pass %, Distance & Goal Timeline).',
      'Open Mode 16. PASSPORT or ⚙️ Settings anytime to manage 50 save profiles, switch across all 398 Clubs & Nations, and mix 0–100% BGM, SFX & Voice Sliders!',
    ],
  },
  {
    num: 16,
    icon: '🪪',
    title:
      '16. Career Passport: 50 Save Profiles, All 398 Clubs & Nations & Multilingual Native Keyboards',
    subtitle:
      'Manage up to 50 independent careers, pick from 184 Domestic/Continental Clubs + 214 World Nations, and type in 22 native scripts!',
    bullets: [
      'Mode 16 (PASSPORT) announces 50 independent save slots upfront — cycle 1-by-1 with ◀ / ▶ arrows, create fresh 0 CR careers, duplicate, or switch profiles with zero progress bleed!',
      'Every team picker in the game unlocks all 398 playable teams: 184 Named Domestic & Continental Clubs (English 20, Spanish 20, Italian 20, German 18, French 18, Brazilian 20, South America, Asia & Africa) + all 214 World Nations!',
      'Full OS IME composition safety (Japanese, Korean, Chinese, Vietnamese Telex, Arabic RTL & more) PLUS a built-in ⌨️ Native Script Pad with Live Romaji➔Kana & Telex helpers!',
    ],
  },
  {
    num: 17,
    icon: '🎯',
    title:
      '17. Live Delivery [T / X], Behind-Shooter Set Pieces, Offside Linesman & 📺 VAR',
    subtitle:
      'Command Through Balls, Whipped Crosses, Behind-the-Shooter Free Kicks & Penalties, Swinging Corners, and VAR Reviews!',
    bullets: [
      'During live play, tap ⚡ Through (T) to thread weighted lead passes behind the backline, or 🎯 Cross (X) to whip curved aerial deliveries into the 6-yard box.',
      'True second-last-defender Offside tracking raises the touchline checkered flag & dashed Offside Laser Line—while Free Kicks & Penalties shift into a 3D Behind-the-Shooter camera!',
      'Configure Set-Piece Specialists (FK, PK, L/R Corners & Captain) in Mode 02. Tactics, and adjust 📺 VAR Frequency (Realistic / High Drama / Off) in ⚙️ Settings!',
    ],
  },
];

// ============================================================================
// 16. CAREER PASSPORT — FULL-WIDESCREEN LIVE PASSPORT STUDIO & 3-SUBDECK PANEL
// ============================================================================

export function PassportStudioStageCanvas({
  slotId,
  usedSlotsCount,
  managerName,
  club,
  coachStyleOverride,
  mascotSpec,
  mascotLevel = 1,
  stadiumTier = 1,
  effectiveOvr = 80,
  tournamentStageLabel,
  wins = 0,
  draws = 0,
  losses = 0,
  trophiesCount = 0,
  credits = 0,
  dynastyScore = 0,
  legendName = 'Google Playground',
  legendOvr = 65,
}: {
  slotId: number;
  usedSlotsCount: number;
  managerName: string;
  club: ClubData;
  coachStyleOverride?: CoachArchetype;
  mascotSpec?: ClubMascotSpec;
  mascotLevel?: number;
  stadiumTier?: number;
  effectiveOvr?: number;
  tournamentStageLabel: string;
  wins?: number;
  draws?: number;
  losses?: number;
  trophiesCount?: number;
  credits?: number;
  dynastyScore?: number;
  legendName?: string;
  legendOvr?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 360);

  useEffect(() => {
    let rafId = 0;
    const activeMascot =
      mascotSpec ||
      getClubMascotSpec(getDefaultMascotForCountry(club.countryCode));

    const renderPassportStudio = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            368,
            940,
          );
          const t = nowMs * 0.001;
          const groundY = h - 74;
          const labelTopY = groundY + 36;
          const cx = w * 0.5;

          // 1. Grand Press & Passport Gala Backdrop
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, '#020617');
          bg.addColorStop(0.58, '#091526');
          bg.addColorStop(1, '#052e16');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          // Sweeping Emerald & Gold Press Spotlights
          [w * 0.18, cx, w * 0.82].forEach((lx, idx) => {
            const sway = Math.sin(t * 1.9 + idx) * 28;
            const beam = ctx.createLinearGradient(lx, 0, lx + sway, groundY);
            beam.addColorStop(
              0,
              idx === 1
                ? 'rgba(251, 191, 36, 0.30)'
                : `${club.primaryColor}38`,
            );
            beam.addColorStop(1, 'rgba(2, 6, 23, 0)');
            ctx.fillStyle = beam;
            ctx.beginPath();
            ctx.moveTo(lx - 18, 0);
            ctx.lineTo(lx + 18, 0);
            ctx.lineTo(lx + sway + 110, groundY);
            ctx.lineTo(lx + sway - 110, groundY);
            ctx.closePath();
            ctx.fill();
          });

          // Mowed Pitch Carpet Floor
          for (let i = 0; i < 20; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 20) * i, groundY, w / 20 + 1, h - groundY);
          }
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(0, groundY);
          ctx.lineTo(w, groundY);
          ctx.stroke();

          // 2. LEFT ZONE: Waving Flag Mast + Head Coach in Couture
          const mastX = Math.max(32, cx - 420);
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(mastX, groundY);
          ctx.lineTo(mastX, 54);
          ctx.stroke();
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath();
          ctx.arc(mastX, 50, 4.5, 0, Math.PI * 2);
          ctx.fill();

          for (let s = 0; s < 6; s++) {
            const wy = Math.sin(t * 5.4 + s * 0.7) * (1.6 + s * 0.6);
            ctx.save();
            ctx.beginPath();
            ctx.rect(mastX + 2 + s * 10.5, 56 + wy - 3, 11.2, 48);
            ctx.clip();
            drawCountryFlagOnCanvas(
              ctx,
              club.countryCode,
              mastX + 2,
              56 + wy,
              63,
              42,
              {borderColor: '#ffffff', borderWidth: 1.2},
            );
            ctx.restore();
          }

          const coachX = Math.max(155, w * 0.17);
          ctx.save();
          ctx.translate(coachX, groundY - 57);
          ctx.scale(2.14, 2.14);
          drawStickmanCoachCanvas(ctx, 0, 0, club, 'POINTING', t, 1, '', {
            hideNameplate: true,
            hideSpeechBubble: true,
            archetypeOverride: coachStyleOverride,
          });
          ctx.restore();
          drawWrappedOutlinedLabel(
            ctx,
            `👔 ${sliceGraphemes(managerName || DEFAULT_PROFILE_NAME, 24)}`,
            coachX,
            labelTopY,
            w * 0.18,
            11,
            '#FFFFFF',
            2,
          );

          // 3. CENTER HERO: Official Golden Manager Career Passport Dossier Card
          const cardW = 410;
          const cardH = groundY - 20;
          const cardX = cx - cardW / 2;
          const cardY = 12;

          ctx.fillStyle = '#090d16';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(cardX, cardY, cardW, cardH, 14);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.roundRect(cardX + 6, cardY + 6, cardW - 12, cardH - 12, 10);
          ctx.stroke();

          const padSlot = String(slotId).padStart(2, '0');
          drawOutlinedWhiteText(
            ctx,
            `🪪 OFFICIAL CAREER PASSPORT • SLOT #${padSlot} / ${MAX_SAVE_PROFILES} (${usedSlotsCount} SAVED)`,
            cx,
            cardY + 24,
            10.5,
            3.3,
          );

          // Crisp Native-Unicode Manager Nameplate inside Passport
          ctx.fillStyle = '#064e3b';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(cardX + 20, cardY + 40, cardW - 40, 42, 9);
          ctx.fill();
          ctx.stroke();

          const cleanMgr = sliceGraphemes(
            (managerName || '').trim() ||
              (slotId === 1 ? DEFAULT_PROFILE_NAME : `Manager #${padSlot}`),
            24,
          );
          drawOutlinedWhiteText(
            ctx,
            `👤 ${cleanMgr}`,
            cx,
            cardY + 61,
            15.5,
            3.8,
          );

          // Club / Nation Flag + Identity Row
          drawCountryFlagOnCanvas(
            ctx,
            club.countryCode,
            cardX + 24,
            cardY + 94,
            38,
            25,
            {borderRadius: 4, borderColor: '#ffffff', borderWidth: 1.3},
          );
          const teamTypeTag =
            club.isNationalTeam === false ? '🛡️ CLUB' : '🏳️ NATION';
          drawWrappedOutlinedLabel(
            ctx,
            `${teamTypeTag}: ${club.name} (${club.countryCode}) • 🔥 ${effectiveOvr} OVR`,
            cx + 18,
            cardY + 95,
            cardW - 86,
            10.8,
            '#FFFFFF',
            2,
          );

          // 4 Key Career Telemetry Badges inside Passport
          const statBoxes = [
            {
              lbl: '🏆 STAGE & CUPS',
              val: `${trophiesCount}/24 Won • ${sliceGraphemes(tournamentStageLabel, 20)}`,
            },
            {
              lbl: '📊 W - D - L RECORD',
              val: `${wins}W - ${draws}D - ${losses}L • Arena T${stadiumTier}/8`,
            },
            {
              lbl: '💰 CLUB TREASURY',
              val: `${credits.toLocaleString()} CR`,
            },
            {
              lbl: '👑 DYNASTY SCORE',
              val: `${dynastyScore.toLocaleString()} PTS`,
            },
          ];

          statBoxes.forEach((sb, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const bx = cardX + 18 + col * ((cardW - 44) / 2 + 8);
            const by = cardY + 132 + row * 56;
            const bw = (cardW - 44) / 2;
            const bh = 48;
            ctx.fillStyle = '#0f172a';
            ctx.strokeStyle = col === 0 ? '#10b981' : '#f59e0b';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.roundRect(bx, by, bw, bh, 8);
            ctx.fill();
            ctx.stroke();

            drawOutlinedWhiteText(ctx, sb.lbl, bx + bw / 2, by + 15, 9.0, 3.0);
            drawOutlinedWhiteText(ctx, sb.val, bx + bw / 2, by + 34, 10.5, 3.2);
          });

          // Rising Golden Verification Stamp Seal
          const sealPulse = 1 + Math.sin(t * 4.5) * 0.05;
          ctx.save();
          ctx.translate(cardX + cardW - 38, cardY + 61);
          ctx.scale(sealPulse, sealPulse);
          ctx.fillStyle = '#fbbf24';
          ctx.strokeStyle = '#020617';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.arc(0, 0, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          drawOutlinedWhiteText(ctx, '★ ID', 0, 0.5, 8.5, 2.8);
          ctx.restore();

          drawWrappedOutlinedLabel(
            ctx,
            `398 TEAMS UNLOCKED (${ALL_DOMESTIC_CLUBS.length} CLUBS + ${ALL_WORLD_NATION_SUPER_CLUBS.length} NATIONS) • 22 SCRIPTS`,
            cx,
            labelTopY,
            w * 0.34,
            10.2,
            '#FFFFFF',
            2,
          );

          // 4. RIGHT ZONE: Custom Legend Star + Guardian Club Mascot
          const capX = Math.min(w - 215, w * 0.76);
          drawMatchStickmanPlayer(ctx, {
            x: capX,
            y: groundY - 15,
            vx: -14,
            animTime: t * 0.95,
            countryCode: club.countryCode,
            kitVariant: 'HOME',
            shirtNumber: 10,
            displayName: sliceGraphemes(legendName, 16),
            positionLabel: 'LEGEND',
            isCustomLegend: true,
            poseOverride: Math.sin(t * 4) > 0 ? 'CELEBRATE' : 'CHEST_TRAP',
            scale: 2.1,
            hideLabel: true,
          });
          drawWrappedOutlinedLabel(
            ctx,
            `★ ${sliceGraphemes(legendName, 20)} • ${legendOvr} OVR`,
            capX,
            labelTopY,
            w * 0.145,
            10.8,
            '#FFFFFF',
            2,
          );

          const mascX = Math.min(w - 82, w * 0.9);
          const studioMascotEvo = getMascotEvolutionStage(mascotLevel).scaleMult;
          ctx.save();
          ctx.translate(
            mascX,
            groundY - Math.round(25.5 * studioMascotEvo * 1.95),
          );
          ctx.scale(-1.95, 1.95);
          drawClubMascotCanvas(ctx, 0, 0, activeMascot, mascotLevel, t, true);
          ctx.restore();
          drawWrappedOutlinedLabel(
            ctx,
            `${activeMascot.icon} ${activeMascot.shortName.toUpperCase()} • LV.${mascotLevel}`,
            mascX,
            labelTopY,
            w * 0.115,
            10.2,
            '#FFFFFF',
            2,
          );
        }
      }
      rafId = requestAnimationFrame(renderPassportStudio);
    };

    rafId = requestAnimationFrame(renderPassportStudio);
    return () => cancelAnimationFrame(rafId);
  }, [
    club,
    coachStyleOverride,
    credits,
    draws,
    dynastyScore,
    effectiveOvr,
    legendName,
    legendOvr,
    losses,
    managerName,
    mascotLevel,
    mascotSpec,
    sizeRef,
    slotId,
    stadiumTier,
    tournamentStageLabel,
    trophiesCount,
    usedSlotsCount,
    wins,
  ]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

export interface PassportModePanelProps {
  registry: SaveProfilesRegistry;
  userClub: ClubData;
  language: LanguageCode;
  effectiveOvr: number;
  clubCredits: number;
  dynastyScore: number;
  trophiesCount: number;
  tournamentStageLabel: string;
  coachArchetypeOverride?: CoachArchetype;
  mascotSpec: ClubMascotSpec;
  mascotLevel: number;
  stadiumTier: number;
  customLegend: CustomLegendProfile;
  legendOvr: number;
  statusBannerText?: string;
  onSwitchToProfile: (slotId: number) => void;
  onSaveCurrentToSlot: (slotId: number, customName?: string) => void;
  onStartFreshProfileInSlot: (slotId: number, profileName: string) => void;
  onRenameProfileSlot: (slotId: number, newName: string) => void;
  onDuplicateSlotToEmpty: (sourceSlotId: number) => number | null;
  onDeleteProfileSlot: (slotId: number) => void;
  onSelectClubOrNation: (club: ClubData) => void;
}

export function PassportModePanel({
  registry,
  userClub,
  language,
  effectiveOvr,
  clubCredits,
  dynastyScore,
  trophiesCount,
  tournamentStageLabel,
  coachArchetypeOverride,
  mascotSpec,
  mascotLevel,
  stadiumTier,
  customLegend,
  legendOvr,
  statusBannerText,
  onSwitchToProfile,
  onSaveCurrentToSlot,
  onStartFreshProfileInSlot,
  onRenameProfileSlot,
  onDuplicateSlotToEmpty,
  onDeleteProfileSlot,
  onSelectClubOrNation,
}: PassportModePanelProps) {
  const [subDeck, setSubDeck] = useState<'PROFILES' | 'EDIT_NAME' | 'TEAM_POOL'>(
    'PROFILES',
  );
  const [selectedSlotId, setSelectedSlotId] = useState<number>(
    clamp(registry.activeSlotId || 1, 1, MAX_SAVE_PROFILES),
  );
  const [confirmDeleteSlotId, setConfirmDeleteSlotId] = useState<number | null>(
    null,
  );

  const activeSlotId = clamp(registry.activeSlotId || 1, 1, MAX_SAVE_PROFILES);
  const activeSlotMeta = registry.slots?.[activeSlotId];
  const inspectedSlot = registry.slots?.[selectedSlotId];
  const isInspectingActive = selectedSlotId === activeSlotId;

  const usedCount = useMemo(
    () =>
      Math.max(
        1,
        Object.keys(registry.slots || {}).filter((k) => {
          const n = Number(k);
          return n >= 1 && n <= MAX_SAVE_PROFILES;
        }).length,
      ),
    [registry.slots],
  );

  const [nameDraft, setNameDraft] = useState<string>(
    activeSlotMeta?.profileName || DEFAULT_PROFILE_NAME,
  );
  const [emptySlotDraft, setEmptySlotDraft] = useState<string>('');

  useEffect(() => {
    setSelectedSlotId(activeSlotId);
  }, [activeSlotId]);

  useEffect(() => {
    const targetMeta = registry.slots?.[selectedSlotId];
    if (targetMeta) {
      setNameDraft(targetMeta.profileName);
    }
    setConfirmDeleteSlotId(null);
  }, [selectedSlotId, registry.slots]);

  // Sub-Deck 3: Full 398-Team Pool (184 Clubs + 214 Nations) State
  const [teamScope, setTeamScope] = useState<TeamPickerScopeId>('ALL_TEAMS');
  const [teamSearch, setTeamSearch] = useState<string>('');
  const filteredTeams = useMemo(
    () => filterSelectableTeams(teamScope, teamSearch),
    [teamScope, teamSearch],
  );
  const [previewTeamId, setPreviewTeamId] = useState<string>(userClub.id);

  useEffect(() => {
    setPreviewTeamId(userClub.id);
  }, [userClub.id]);

  const activeTeamIdx = useMemo(() => {
    const idx = filteredTeams.findIndex((c) => c.id === previewTeamId);
    return idx >= 0 ? idx : 0;
  }, [filteredTeams, previewTeamId]);

  const previewTeam = filteredTeams[activeTeamIdx] || userClub;

  const cycleSlot = (delta: number) => {
    setSelectedSlotId(
      (prev) =>
        ((prev - 1 + delta + MAX_SAVE_PROFILES) % MAX_SAVE_PROFILES) + 1,
    );
    gameAudio.playCrispClick();
  };

  const jumpToNextEmptySlot = () => {
    for (let s = 1; s <= MAX_SAVE_PROFILES; s++) {
      if (!registry.slots?.[s]) {
        setSelectedSlotId(s);
        setSubDeck('PROFILES');
        setEmptySlotDraft('');
        gameAudio.playCrispClick();
        return;
      }
    }
    gameAudio.playErrorBuzz();
  };

  const cycleTeam = (delta: number) => {
    if (filteredTeams.length === 0) return;
    const nextIdx =
      (activeTeamIdx + delta + filteredTeams.length) % filteredTeams.length;
    const nextClub = filteredTeams[nextIdx];
    if (nextClub) {
      setPreviewTeamId(nextClub.id);
      onSelectClubOrNation(nextClub);
    }
  };

  const formatPad = (n: number) => String(n).padStart(2, '0');

  const stageClub =
    subDeck === 'TEAM_POOL'
      ? previewTeam
      : isInspectingActive || !inspectedSlot
        ? userClub
        : findClubById(inspectedSlot.clubId);

  const stageMgrName =
    subDeck === 'EDIT_NAME'
      ? nameDraft
      : inspectedSlot?.profileName ||
        emptySlotDraft ||
        (selectedSlotId === 1
          ? DEFAULT_PROFILE_NAME
          : `Empty Slot #${formatPad(selectedSlotId)}`);

  const legendFullName = `${customLegend.firstName} ${customLegend.lastName}`.trim();

  return (
    <div className="h-full flex-1 min-h-0 bg-slate-900 border-2 border-emerald-500/45 rounded-2xl p-2 sm:p-2.5 flex flex-col justify-start gap-2 overflow-hidden">
      {/* ROW 1: Top Selector Bar (`h-12 shrink-0`) */}
      <div className="min-h-[46px] bg-slate-950 border border-emerald-500/45 rounded-xl px-2.5 py-1 flex flex-nowrap items-center justify-between gap-2 shrink-0 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => cycleSlot(-1)}
          className="shrink-0 min-h-[36px] px-3 py-1 bg-slate-900 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs transition-colors">
          ◀ PREV PROFILE
        </button>

        <div className="flex items-center gap-1.5 min-w-0">
          {(
            [
              {
                id: 'PROFILES' as const,
                lbl: `👥 1. 50 Save Profiles (${usedCount}/50)`,
              },
              {
                id: 'EDIT_NAME' as const,
                lbl: '✏️ 2. Manager Name & Native Pad',
              },
              {
                id: 'TEAM_POOL' as const,
                lbl: `🌍 3. All ${ALL_SELECTABLE_TEAMS.length} Clubs & Nations`,
              },
            ]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setSubDeck(t.id);
                gameAudio.playCrispClick();
              }}
              className={`min-h-[34px] px-2.5 py-1 rounded-lg font-black text-xs border transition-colors ${
                subDeck === t.id
                  ? 'bg-amber-400 border-white text-slate-950 shadow'
                  : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}>
              {t.lbl}
            </button>
          ))}

          <select
            aria-label="Jump to Save Profile Slot 1 to 50"
            value={selectedSlotId}
            onChange={(e) => {
              setSelectedSlotId(Number(e.target.value));
              gameAudio.playCrispClick();
            }}
            className="min-h-[36px] w-auto min-w-[260px] sm:min-w-[380px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-lg text-xs font-black cursor-pointer shadow">
            {Array.from({length: MAX_SAVE_PROFILES}, (_, idx) => {
              const sId = idx + 1;
              const sum = registry.slots?.[sId];
              const act = sId === activeSlotId ? '★ ACTIVE • ' : '';
              return (
                <option key={sId} value={sId} className="bg-slate-950 text-white">
                  {sum
                    ? `Slot #${formatPad(sId)}/50 • ${act}${sum.profileName} (${sum.clubName})`
                    : `Slot #${formatPad(sId)}/50 • [Empty — Ready]`}
                </option>
              );
            })}
          </select>
        </div>

        <button
          type="button"
          onClick={() => cycleSlot(1)}
          className="shrink-0 min-h-[36px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs shadow transition-colors">
          NEXT PROFILE ▶
        </button>
      </div>

      {/* ROW 2: Universal Fixed 46dvh Live Preview Stage (`PassportStudioStageCanvas`) */}
      <PassportStudioStageCanvas
        slotId={selectedSlotId}
        usedSlotsCount={usedCount}
        managerName={stageMgrName}
        club={stageClub}
        coachStyleOverride={coachArchetypeOverride}
        mascotSpec={mascotSpec}
        mascotLevel={
          isInspectingActive
            ? mascotLevel
            : inspectedSlot?.mascotLevel || 1
        }
        stadiumTier={
          isInspectingActive
            ? stadiumTier
            : inspectedSlot?.stadiumTier || 1
        }
        effectiveOvr={
          isInspectingActive
            ? effectiveOvr
            : inspectedSlot?.effectiveOvr || stageClub.baseOvr
        }
        tournamentStageLabel={
          isInspectingActive
            ? tournamentStageLabel
            : inspectedSlot?.tournamentStageLabel || stageClub.tournamentName
        }
        wins={inspectedSlot?.wins ?? 0}
        draws={inspectedSlot?.draws ?? 0}
        losses={inspectedSlot?.losses ?? 0}
        trophiesCount={
          isInspectingActive
            ? trophiesCount
            : inspectedSlot?.distinctCupsCount ?? inspectedSlot?.trophiesCount ?? 0
        }
        credits={
          isInspectingActive ? clubCredits : inspectedSlot?.credits ?? 0
        }
        dynastyScore={
          isInspectingActive ? dynastyScore : inspectedSlot?.dynastyScore ?? 0
        }
        legendName={
          isInspectingActive
            ? legendFullName
            : inspectedSlot?.legendFullName || legendFullName
        }
        legendOvr={
          isInspectingActive ? legendOvr : inspectedSlot?.legendOvr || 65
        }
      />

      {/* ROW 3: Zero-Scroll 1-Chunk-At-A-Time Sub-Deck */}
      <div className="flex-1 min-h-[145px] bg-slate-950 border-2 border-emerald-500/45 rounded-xl p-2 sm:p-2.5 flex flex-col justify-start gap-1.5 shrink-0 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {subDeck === 'PROFILES' &&
          (inspectedSlot ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2 min-w-0">
                  <span
                    className={`px-2.5 py-0.5 rounded-lg font-black ${
                      isInspectingActive
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-900 border border-emerald-500/45 text-emerald-300'
                    }`}>
                    Slot #{formatPad(selectedSlotId)} / {MAX_SAVE_PROFILES}
                  </span>
                  <span dir="auto" className="text-sm sm:text-base font-bold text-white whitespace-normal break-words leading-snug">
                    👤 {inspectedSlot.profileName}
                  </span>
                  <span className="text-emerald-300 font-bold whitespace-normal break-words leading-snug">
                    • <CountryFlag country={inspectedSlot.countryCode} size={13} />{' '}
                    {inspectedSlot.clubName} ({inspectedSlot.effectiveOvr} OVR)
                  </span>
                </div>

                {statusBannerText && (
                  <span className="text-[11px] font-black text-amber-300 whitespace-normal break-words leading-snug">
                    {statusBannerText}
                  </span>
                )}
              </div>

              <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 flex flex-wrap items-center justify-between gap-1.5 my-auto text-xs">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isInspectingActive}
                    onClick={() => onSwitchToProfile(selectedSlotId)}
                    className={`min-h-[38px] px-3.5 py-1 rounded-xl font-black transition-all whitespace-nowrap ${
                      isInspectingActive
                        ? 'bg-emerald-950 border-2 border-amber-400 text-amber-300 cursor-default'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-2 border-white shadow'
                    }`}>
                    {isInspectingActive
                      ? '★ Active Career Profile (Auto-Saving)'
                      : `✅ Load / Play As ${sliceGraphemes(inspectedSlot.profileName, 16)}`}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setNameDraft(inspectedSlot.profileName);
                      setSubDeck('EDIT_NAME');
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[38px] px-3 py-1 bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/45 rounded-xl font-black whitespace-nowrap">
                    ✏️ Edit Name / ⌨️ Script Pad
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSubDeck('TEAM_POOL');
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[38px] px-3 py-1 bg-slate-950 hover:bg-emerald-500 text-emerald-300 hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black whitespace-nowrap">
                    🌍 Switch Club/Nation ({ALL_SELECTABLE_TEAMS.length})
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {usedCount < MAX_SAVE_PROFILES && (
                    <button
                      type="button"
                      onClick={jumpToNextEmptySlot}
                      className="min-h-[38px] px-3 py-1 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl font-black whitespace-nowrap shadow">
                      ➕ Fresh Career Slot
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={usedCount >= MAX_SAVE_PROFILES}
                    onClick={() => {
                      const copied = onDuplicateSlotToEmpty(selectedSlotId);
                      if (copied) setSelectedSlotId(copied);
                    }}
                    className="min-h-[38px] px-2.5 py-1 bg-slate-950 hover:bg-sky-400 text-sky-300 hover:text-slate-950 border border-sky-500/45 rounded-xl font-black whitespace-nowrap">
                    📋 Duplicate
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (confirmDeleteSlotId === selectedSlotId) {
                        onDeleteProfileSlot(selectedSlotId);
                        setConfirmDeleteSlotId(null);
                      } else {
                        setConfirmDeleteSlotId(selectedSlotId);
                        gameAudio.playCrispClick();
                      }
                    }}
                    className={`min-h-[38px] px-2.5 py-1 rounded-xl font-black border whitespace-nowrap ${
                      confirmDeleteSlotId === selectedSlotId
                        ? 'bg-rose-600 border-white text-white animate-pulse'
                        : 'bg-slate-950 hover:bg-rose-900 border-rose-500/45 text-rose-300'
                    }`}>
                    {confirmDeleteSlotId === selectedSlotId
                      ? `⚠️ Confirm Clear #${formatPad(selectedSlotId)}`
                      : '🗑️ Clear'}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-2 my-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-black text-amber-300">
                  ➕ Empty Slot #{formatPad(selectedSlotId)} / {MAX_SAVE_PROFILES} — Type Manager Name &amp; Launch Independent Career:
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onSaveCurrentToSlot(
                      selectedSlotId,
                      emptySlotDraft.trim() ||
                        (selectedSlotId === 1
                          ? DEFAULT_PROFILE_NAME
                          : `Manager #${formatPad(selectedSlotId)}`),
                    )
                  }
                  className="min-h-[32px] px-3 py-0.5 bg-slate-950 hover:bg-amber-400 text-amber-300 hover:text-slate-950 border border-amber-500/45 rounded-lg font-black">
                  📥 Copy Current Career Here
                </button>
              </div>
              <MultilingualNameInput
                value={emptySlotDraft}
                onChange={setEmptySlotDraft}
                language={language}
                maxGraphemes={24}
                compact
                placeholder={
                  selectedSlotId === 1
                    ? `${DEFAULT_PROFILE_NAME} (Type in any language...)`
                    : `Manager #${formatPad(selectedSlotId)} (Type in any language...)`
                }
                submitButtonLabel="➕ Create Fresh Career (0 CR)"
                onSubmit={(val) =>
                  onStartFreshProfileInSlot(
                    selectedSlotId,
                    val ||
                      (selectedSlotId === 1
                        ? DEFAULT_PROFILE_NAME
                        : `Manager #${formatPad(selectedSlotId)}`),
                  )
                }
              />
            </div>
          ))}

        {subDeck === 'EDIT_NAME' && (
          <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col gap-1.5 my-auto">
            <MultilingualNameInput
              id="passport-manager-name-input"
              label={`✏️ Edit In-Game Manager Name for Slot #${formatPad(selectedSlotId)} (Supports OS IME + ⌨️ Built-In 22-Language Pad):`}
              value={nameDraft}
              onChange={setNameDraft}
              language={language}
              maxGraphemes={24}
              compact
              placeholder="Type your Manager Name in English, 日本語, Tiếng Việt, 한국어, 中文, العربية..."
              submitButtonLabel="💾 Save Name"
              onSubmit={(val) => {
                const clean =
                  val ||
                  (selectedSlotId === 1
                    ? DEFAULT_PROFILE_NAME
                    : `Manager #${formatPad(selectedSlotId)}`);
                if (inspectedSlot) {
                  onRenameProfileSlot(selectedSlotId, clean);
                } else {
                  onSaveCurrentToSlot(selectedSlotId, clean);
                }
              }}
            />
          </div>
        )}

        {subDeck === 'TEAM_POOL' && (
          <div className="flex flex-col justify-start gap-2 my-auto">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <select
                aria-label="Filter All 398 Clubs and Nations"
                value={teamScope}
                onChange={(e) => {
                  const nextScope = e.target.value as TeamPickerScopeId;
                  setTeamScope(nextScope);
                  const nextList = filterSelectableTeams(nextScope, teamSearch);
                  if (nextList[0]) {
                    setPreviewTeamId(nextList[0].id);
                  }
                  gameAudio.playCrispClick();
                }}
                className="min-h-[36px] w-auto min-w-[260px] sm:min-w-[380px] max-w-full pl-3.5 pr-8 py-1 leading-normal bg-amber-400 text-slate-950 border border-white rounded-lg text-xs font-black cursor-pointer">
                {TEAM_PICKER_SCOPE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id} className="bg-slate-950 text-white">
                    {opt.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                dir="auto"
                value={teamSearch}
                onChange={(e) => setTeamSearch(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                onKeyUp={(e) => e.stopPropagation()}
                placeholder={`🔍 Quick search all ${ALL_SELECTABLE_TEAMS.length} clubs & nations...`}
                className="flex-1 min-w-[180px] min-h-[36px] px-3 py-1 bg-slate-900 border border-emerald-500/45 focus:border-amber-400 rounded-lg text-xs font-bold text-white placeholder-slate-400 focus:outline-none"
              />

              <span className="text-[11px] font-black text-emerald-300 bg-slate-900 border border-emerald-500/45 px-2.5 py-1 rounded-lg whitespace-nowrap">
                Showing {filteredTeams.length} Teams
              </span>
            </div>

            <div className="bg-slate-900 border border-emerald-500/45 rounded-xl p-2 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => cycleTeam(-1)}
                className="shrink-0 min-h-[38px] px-3 py-1 bg-slate-950 hover:bg-emerald-500 text-white hover:text-slate-950 border border-emerald-500/45 rounded-xl font-black text-xs">
                ◀ PREV TEAM
              </button>

              <select
                aria-label="Select Any Club or Nation from Filtered Pool"
                value={previewTeam.id}
                onChange={(e) => {
                  const found = filteredTeams.find(
                    (c) => c.id === e.target.value,
                  );
                  if (found) {
                    setPreviewTeamId(found.id);
                    onSelectClubOrNation(found);
                  }
                }}
                className="flex-1 min-w-[260px] max-w-full min-h-[38px] pl-3.5 pr-8 py-1 leading-normal bg-emerald-500 text-slate-950 border-2 border-white rounded-xl text-xs sm:text-sm font-black cursor-pointer shadow">
                {filteredTeams.map((c, idx) => (
                  <option key={c.id} value={c.id} className="bg-slate-950 text-white">
                    {idx + 1}/{filteredTeams.length} •{' '}
                    {c.isNationalTeam === false ? '🛡️ Club' : '🏳️ Nation'} [
                    {c.countryCode}] {c.name} ({c.baseOvr} OVR • {c.city})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => cycleTeam(1)}
                className="shrink-0 min-h-[38px] px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-black text-xs shadow">
                NEXT TEAM ▶
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function HelpTutorialStageCanvas({
  slideNumber,
  userClub,
}: {
  slideNumber: number;
  userClub: ClubData;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 1280, 340);

  useEffect(() => {
    let rafId = 0;
    const rivalCode = userClub.countryCode === 'BRA' ? 'ARG' : 'BRA';
    const rivalClub = findClubById(userClub.id === 'c01' ? 'c02' : 'c01');
    const mascotSpec = getClubMascotSpec(
      getDefaultMascotForCountry(userClub.countryCode),
    );

    const renderTutorial = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            340,
            1020,
          );
          const t = nowMs * 0.001;
          const groundY = h - 74;
          const labelTopY = groundY + 36;
          const cx = w / 2;

          ctx.fillStyle = '#020617';
          ctx.fillRect(0, 0, w, h);

          const drawTurfFloor = () => {
            for (let i = 0; i < 18; i++) {
              ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
              ctx.fillRect((w / 18) * i, groundY - 8, w / 18 + 1, h - groundY + 8);
            }
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(0, groundY - 6);
            ctx.lineTo(w, groundY - 6);
            ctx.stroke();
          };

          const drawSlateFloor = (accent = '#10b981') => {
            ctx.fillStyle = '#0f172a';
            ctx.fillRect(0, groundY, w, h - groundY);
            ctx.strokeStyle = accent;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(0, groundY);
            ctx.lineTo(w, groundY);
            ctx.stroke();
          };

          const drawPill = (
            px: number,
            py: number,
            pw: number,
            ph: number,
            bg: string,
            border: string,
            txt: string,
            fontPx = 11,
          ) => {
            ctx.fillStyle = bg;
            ctx.strokeStyle = border;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(px - pw / 2, py - ph / 2, pw, ph, 8);
            ctx.fill();
            ctx.stroke();
            drawWrappedOutlinedLabel(
              ctx,
              txt,
              px,
              py - ph / 2 + 5,
              pw - 24,
              fontPx,
              '#FFFFFF',
              2,
            );
          };

          switch (slideNumber) {
            case 1: {
              ctx.fillStyle = '#071f18';
              ctx.fillRect(0, 0, cx, groundY);
              ctx.fillStyle = '#171124';
              ctx.fillRect(cx, 0, cx, groundY);
              drawTurfFloor();
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.moveTo(cx, 12);
              ctx.lineTo(cx, groundY);
              ctx.stroke();

              drawPill(
                cx * 0.5,
                28,
                380,
                32,
                '#064e3b',
                '#34d399',
                '🌿 STRESS-FREE CASUAL • -50% INJURIES & RELAXED FUN',
              );
              drawMatchStickmanPlayer(ctx, {
                x: cx * 0.34,
                y: groundY - 15,
                vx: 10,
                animTime: t * 0.85,
                countryCode: userClub.countryCode,
                kitVariant: 'HOME',
                shirtNumber: 10,
                displayName: 'Casual',
                positionLabel: 'RELAXED',
                poseOverride: 'CELEBRATE',
                scale: 2.02,
                hideLabel: true,
              });
              ctx.fillStyle = '#090d16';
              ctx.strokeStyle = '#fbbf24';
              ctx.lineWidth = 2.2;
              ctx.beginPath();
              ctx.roundRect(cx * 0.66 - 42, groundY - 156, 84, 144, 10);
              ctx.fill();
              ctx.stroke();
              drawLuxuryTournamentCup(
                ctx,
                cx * 0.66,
                groundY - 26 + Math.sin(t * 3.5) * 2,
                1.92,
                'GWC',
                false,
                t,
                [userClub.primaryColor, userClub.secondaryColor],
              );
              drawExteriorCupShowcaseStars(
                ctx,
                cx * 0.66 - 42,
                groundY - 156,
                84,
                138,
                t,
                {
                  compact: true,
                  primaryColor: '#fbbf24',
                  secondaryColor: '#34d399',
                },
              );
              drawWrappedOutlinedLabel(
                ctx,
                '100% STAMINA • PURE TROPHY JOY',
                cx * 0.5,
                labelTopY,
                cx * 0.85,
                11.2,
                '#FFFFFF',
                2,
              );

              drawPill(
                cx * 1.5,
                28,
                420,
                32,
                '#78350f',
                '#fbbf24',
                '🏆 COMPETITIVE MODE • 1.00x ➔ 3.50x SCORE MULTIPLIER',
              );
              drawMatchStickmanPlayer(ctx, {
                x: cx * 1.45,
                y: groundY - 15,
                vx: 24,
                animTime: t * 1.2,
                countryCode: userClub.countryCode,
                kitVariant: 'AWAY',
                shirtNumber: 9,
                displayName: 'Tactician',
                positionLabel: '3.50x',
                isCustomLegend: true,
                poseOverride: 'KICK',
                scale: 2.02,
                hideLabel: true,
              });
              drawWrappedOutlinedLabel(
                ctx,
                'LIVE COUNTERS + SHOUTS = 3.50x PTS!',
                cx * 1.5,
                labelTopY,
                cx * 0.85,
                11.2,
                '#FFFFFF',
                2,
              );
              break;
            }
            case 9: {
              drawSlateFloor('#ec4899');
              ['#ec4899', '#22d3ee', '#10b981', '#fbbf24'].forEach((lc, li) => {
                const lx = w * (0.18 + li * 0.21);
                const sway = Math.sin(t * 2.5 + li) * 95;
                const g = ctx.createLinearGradient(lx, 0, lx + sway, groundY);
                g.addColorStop(0, `${lc}66`);
                g.addColorStop(1, 'rgba(2,6,23,0)');
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.moveTo(lx - 8, 0);
                ctx.lineTo(lx + 8, 0);
                ctx.lineTo(lx + sway + 55, groundY);
                ctx.lineTo(lx + sway - 55, groundY);
                ctx.closePath();
                ctx.fill();
              });
              const celA = `CEL_${String((Math.floor(t * 0.5) % 50) + 1).padStart(3, '0')}`;
              const celB = `CEL_${String((Math.floor(t * 0.5) % 50) + 51).padStart(3, '0')}`;
              renderGoalCelebrationStickman(
                ctx,
                celA,
                0,
                t * 1.05,
                w * 0.28,
                groundY - 12,
                1.38,
                {
                  countryCode: userClub.countryCode,
                  kitVariant: 'HOME',
                  primaryColor: userClub.primaryColor,
                  secondaryColor: userClub.secondaryColor,
                  shortsColor: '#0f172a',
                  shirtNumber: 10,
                  isStarScorer: true,
                  jukeboxDanceMode: true,
                },
                '#fde68a',
                `${userClub.code} [50 POOL]`,
                '100 GOAL DANCES',
                w * 0.34,
              );
              renderGoalCelebrationStickman(
                ctx,
                celB,
                0,
                t * 1.05 + 0.4,
                w * 0.68,
                groundY - 12,
                1.38,
                {
                  countryCode: rivalClub.countryCode,
                  kitVariant: 'AWAY',
                  primaryColor: rivalClub.awayColor,
                  secondaryColor: rivalClub.primaryColor,
                  shortsColor: '#0f172a',
                  shirtNumber: 9,
                  isStarScorer: true,
                  jukeboxDanceMode: true,
                },
                '#fcd34d',
                `${rivalClub.code} [50 POOL]`,
                '20 SONGS JUKEBOX',
                w * 0.34,
              );
              break;
            }
            default: {
              drawTurfFloor();
              const meta =
                HELP_MASTER_GUIDE_SLIDES[(slideNumber - 1) % HELP_MASTER_GUIDE_SLIDES.length] ||
                HELP_MASTER_GUIDE_SLIDES[0];
              drawPill(
                cx,
                27,
                Math.min(w - 48, 860),
                36,
                '#090d16',
                '#fbbf24',
                `${meta.icon} GUIDE #${meta.num}/${HELP_MASTER_GUIDE_SLIDES.length} • ${meta.title.toUpperCase()}`,
              );

              ctx.save();
              ctx.translate(w * 0.18, groundY - 55);
              ctx.scale(2.08, 2.08);
              drawStickmanCoachCanvas(ctx, 0, 0, userClub, 'POINTING', t, 1, '', {
                hideNameplate: true,
                hideSpeechBubble: true,
              });
              ctx.restore();
              drawWrappedOutlinedLabel(
                ctx,
                `COACH • ${userClub.coach.name.toUpperCase()}`,
                w * 0.18,
                labelTopY,
                w * 0.24,
                11,
                '#FFFFFF',
                2,
              );

              drawMatchStickmanPlayer(ctx, {
                x: cx - 55,
                y: groundY - 20,
                vx: 22,
                animTime: t,
                countryCode: userClub.countryCode,
                kitVariant: 'HOME',
                shirtNumber: 10,
                displayName: 'Legend',
                positionLabel: '★ YOU',
                isCustomLegend: true,
                isCallingForPass: slideNumber === 13,
                poseOverride: Math.sin(t * 4) > 0 ? 'KICK' : 'RUN',
                scale: 2.12,
                hideLabel: true,
              });
              drawMatchBallCanvas(
                ctx,
                cx + 12 + Math.sin(t * 4) * 55,
                groundY - 40 - Math.abs(Math.cos(t * 4)) * 34,
                10.5,
                t * 14,
                MATCH_BALL_CATALOG[slideNumber % MATCH_BALL_CATALOG.length] ||
                  MATCH_BALL_CATALOG[0],
                420,
                -80,
              );
              drawWrappedOutlinedLabel(
                ctx,
                `${userClub.name.toUpperCase()} (${userClub.countryCode})`,
                cx,
                labelTopY,
                w * 0.28,
                11.2,
                '#FFFFFF',
                2,
              );

              ctx.save();
              ctx.translate(w * 0.8, groundY - 62);
              ctx.scale(-1.98, 1.98);
              drawClubMascotCanvas(ctx, 0, 0, mascotSpec, 8, t, true);
              ctx.restore();
              drawCountryFlagOnCanvas(
                ctx,
                rivalCode,
                w * 0.86,
                72 + Math.sin(t * 5) * 3,
                48,
                32,
                {borderRadius: 4, borderColor: '#ffffff', borderWidth: 1.2},
              );
              drawWrappedOutlinedLabel(
                ctx,
                `${mascotSpec.icon} ${mascotSpec.shortName.toUpperCase()}`,
                w * 0.81,
                labelTopY,
                w * 0.24,
                11,
                '#FFFFFF',
                2,
              );
              break;
            }
          }
        }
      }
      rafId = requestAnimationFrame(renderTutorial);
    };

    rafId = requestAnimationFrame(renderTutorial);
    return () => cancelAnimationFrame(rafId);
  }, [sizeRef, slideNumber, userClub]);

  return (
    <ModeLivePreviewFrame containerRef={containerRef}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </ModeLivePreviewFrame>
  );
}

// ============================================================================
// CLUB TACTICAL & BUDGET AI ADVISOR CHATBOT (`<ClubAdvisorChatbotModal />`)
// ============================================================================

export function AdvisorAnalystAvatarCanvas({
  telemetry,
}: {
  telemetry: AdvisorLiveTelemetryContext;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sizeRef = useLivePreviewSize(containerRef, 440, 196);

  useEffect(() => {
    let rafId = 0;
    const renderAnalyst = (nowMs: number) => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const {w, h} = prepareResponsiveStage(
            ctx,
            sizeRef.current.width,
            sizeRef.current.height,
            210,
            400,
          );
          const t = nowMs * 0.001;
          const groundY = h - 56;

          const sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, '#020617');
          sky.addColorStop(0.68, '#091526');
          sky.addColorStop(1, '#064e3b');
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);

          // Turf Floor
          for (let i = 0; i < 12; i++) {
            ctx.fillStyle = i % 2 === 0 ? '#16a34a' : '#15803d';
            ctx.fillRect((w / 12) * i, groundY, w / 12 + 1, h - groundY);
          }
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, groundY);
          ctx.lineTo(w, groundY);
          ctx.stroke();

          // Left: Clipboard & AR-Specs Tactical Analyst Stickman
          const analystX = Math.max(66, w * 0.21);
          drawCountryFlagOnCanvas(
            ctx,
            telemetry.userClub.countryCode,
            14,
            12 + Math.sin(t * 4) * 1.5,
            34,
            22,
            {borderRadius: 3, borderColor: '#ffffff', borderWidth: 1.2},
          );

          ctx.save();
          ctx.translate(analystX, groundY - 40);
          ctx.scale(1.66, 1.66);
          drawStickmanCoachCanvas(
            ctx,
            0,
            0,
            telemetry.userClub,
            'POINTING',
            t,
            1,
            '',
            {
              hideNameplate: true,
              hideSpeechBubble: true,
              archetypeOverride: 'olive_tactical_anorak',
            },
          );
          ctx.restore();

          drawWrappedOutlinedLabel(
            ctx,
            '🤖 CLUB ANALYST • LIVE',
            analystX,
            groundY + 26,
            w * 0.36,
            9.2,
            '#FFFFFF',
            2,
          );

          // Right: Live Treasury & Tactical Holoscreen Board
          const boardX = Math.max(138, w * 0.40);
          const boardW = Math.max(170, w - boardX - 14);
          const boardY = 12;
          const boardH = Math.max(96, groundY - 22);

          ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.roundRect(boardX, boardY, boardW, boardH, 10);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = 'rgba(6, 78, 59, 0.72)';
          ctx.beginPath();
          ctx.roundRect(boardX + 4, boardY + 4, boardW - 8, 22, 6);
          ctx.fill();

          const crHeader = `🪙 ${telemetry.credits.toLocaleString()} CR TREASURY`;
          fitCanvasText(ctx, crHeader, boardW - 18, 11.2, 8.2, '900');
          ctx.fillStyle = '#fde047';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(crHeader, boardX + boardW / 2, boardY + 15.5);

          const ovrLine = `🔥 ${telemetry.homeSynergy.effectiveMatchOvr} EFF OVR • ${telemetry.formation}`;
          fitCanvasText(ctx, ovrLine, boardW - 18, 9.8, 7.6, '800');
          ctx.fillStyle = '#a7f3d0';
          ctx.fillText(ovrLine, boardX + boardW / 2, boardY + 40);

          const rivalLine = `⚔️ NEXT: VS ${telemetry.awayClub.code} (${telemetry.awayClub.baseOvr} OVR)`;
          fitCanvasText(ctx, rivalLine, boardW - 18, 9.5, 7.4, '800');
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(rivalLine, boardX + boardW / 2, boardY + 58);

          // Animated ROI / Telemetry Bars at bottom of holoscreen
          const barCount = 8;
          const barGap = (boardW - 32) / barCount;
          for (let b = 0; b < barCount; b++) {
            const pulseH =
              8 + Math.abs(Math.sin(t * 3.8 + b * 0.7)) * Math.max(8, boardH - 86);
            ctx.fillStyle = b % 2 === 0 ? '#10b981' : '#fbbf24';
            ctx.beginPath();
            ctx.roundRect(
              boardX + 16 + b * barGap,
              boardY + boardH - 8 - pulseH,
              Math.max(5, barGap - 5),
              pulseH,
              2,
            );
            ctx.fill();
          }
        }
      }
      rafId = requestAnimationFrame(renderAnalyst);
    };
    rafId = requestAnimationFrame(renderAnalyst);
    return () => cancelAnimationFrame(rafId);
  }, [sizeRef, telemetry]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[168px] sm:h-[186px] shrink-0 rounded-xl border border-emerald-500/50 bg-slate-950 overflow-hidden relative shadow-inner">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

export function ClubAdvisorChatbotModal({
  telemetry,
  language = 'en',
  onExecuteAction,
  onClose,
}: {
  telemetry: AdvisorLiveTelemetryContext;
  language?: LanguageCode;
  onExecuteAction: (btn: AdvisorActionButton) => void;
  onClose: () => void;
}) {
  const {t: ui} = useI18n();
  const [messages, setMessages] = useState<AdvisorChatMessage[]>(() => [
    buildAdvisorWelcomeGreeting(telemetry, language),
  ]);
  const [inputDraft, setInputDraft] = useState<string>('');
  const threadEndRef = useRef<HTMLDivElement>(null);

  const diag = useMemo(() => inspectLiveTelemetry(telemetry), [telemetry]);

  useEffect(() => {
    setMessages((prev) =>
      prev.length <= 1 ? [buildAdvisorWelcomeGreeting(telemetry, language)] : prev,
    );
  }, [language, telemetry]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({behavior: 'smooth', block: 'end'});
  }, [messages.length]);

  const handleSelectTopicChip = (topic: AdvisorTopicId, chipLabel: string) => {
    gameAudio.playCrispClick();
    const userMsg: AdvisorChatMessage = {
      id: `usr_${Date.now()}_chip`,
      sender: 'USER',
      bullets: [],
      userText: chipLabel,
      timestampLabel: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    const reply = generateAdvisorTopicReply(topic, telemetry, language);
    setMessages((prev) => [...prev.slice(-14), userMsg, reply]);
  };

  const handleSubmitFreeText = (rawText: string) => {
    const clean = (rawText || '').trim();
    if (!clean) return;
    gameAudio.playConfirmSelect();
    const userMsg: AdvisorChatMessage = {
      id: `usr_${Date.now()}_txt`,
      sender: 'USER',
      bullets: [],
      userText: clean,
      timestampLabel: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    const reply = answerAdvisorFreeTextQuestion(clean, telemetry, language);
    setMessages((prev) => [...prev.slice(-14), userMsg, reply]);
    setInputDraft('');
  };

  const topicChips: Array<{id: AdvisorTopicId; label: string}> = [
    {
      id: 'ROOKIE_START_GUIDE',
      label: '🧭 New Player Guide',
    },
    {
      id: 'CONTROLS_AND_SET_PIECES',
      label: '🎮 Controls & Set Pieces',
    },
    {
      id: 'OFFSIDE_AND_VAR',
      label: '🚩 Offside & VAR',
    },
    {
      id: 'BEST_CR_NOW',
      label: `🪙 ${ui.chipBestCr} (${telemetry.credits.toLocaleString()} CR)`,
    },
    {
      id: 'SQUAD_CHARACTER',
      label: `⚡ ${ui.chipSquadChar}`,
    },
    {
      id: 'STADIUM_ROI',
      label: `🏟️ ${ui.chipStadiumRoi}`,
    },
    {
      id: 'MASCOT_ADVICE',
      label: `🐉 ${ui.chipMascot}`,
    },
    {
      id: 'SPONSOR_FAST_CR',
      label: `💼 ${ui.chipSponsorFastCr}`,
    },
    {
      id: 'BEAT_NEXT_RIVAL',
      label: `🧠 ${ui.chipBeatRival} (${telemetry.awayClub.code})`,
    },
    {
      id: 'LEGEND_TIPS',
      label: `🌟 ${ui.chipLegendTips}`,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Club Tactical and Budget Assistant Chatbot"
      data-playground-modal="true"
      className="fixed inset-0 z-[1185] bg-slate-950/95 overflow-y-auto touch-auto">
      <div className="min-h-full flex flex-col items-center px-8 py-2 sm:p-2.5">
        <div className="m-auto w-full md:w-[96vw] max-w-[1460px] md:h-[94dvh] md:max-h-[920px] bg-slate-900 border-2 border-emerald-500/55 rounded-2xl p-2.5 sm:p-3.5 shadow-2xl flex flex-col justify-start gap-2.5 md:overflow-hidden">
          {/* Top Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 border border-emerald-500/45 rounded-xl px-3 py-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <ClubLogo club={telemetry.userClub} size={28} />
              <CountryFlag country={telemetry.userClub.countryCode} size={17} />
              <div className="min-w-0">
                <div className="text-[10px] font-black uppercase tracking-wider text-emerald-400 leading-none">
                  {ui.advisorSubheader}
                </div>
                <h2 className="text-sm sm:text-base font-black text-amber-300 truncate leading-tight">
                  💬 {ui.advisorTitle} — {telemetry.userClub.name}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              <span className="min-h-[38px] px-3 rounded-lg bg-slate-900 border border-amber-400/55 text-amber-300 text-xs font-black flex items-center gap-1.5 whitespace-nowrap">
                <span>🪙 {telemetry.credits.toLocaleString()} CR</span>
                <span className="text-amber-400/40">|</span>
                <span className="text-emerald-300">
                  🔥 {telemetry.homeSynergy.effectiveMatchOvr} OVR
                </span>
              </span>

              <InstantLanguageSelect className="min-h-[42px] w-[138px] px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-emerald-500/45 text-slate-100 text-xs font-black cursor-pointer shrink-0" />

              {diag.unclaimedMilestonesCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    onExecuteAction({
                      id: 'hdr_claim_cr',
                      label: 'Claim Unclaimed Milestones',
                      actionType: 'NAVIGATE',
                      targetTab: 'TROPHY_VAULT',
                      tone: 'amber',
                    })
                  }
                  className="min-h-[42px] px-3 py-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black border border-white shadow whitespace-nowrap">
                  🎁 +{diag.unclaimedMilestonesCr.toLocaleString()} {ui.freeCrReady}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  onClose();
                }}
                aria-label="Close Advisor Chatbot"
                className="min-w-[48px] min-h-[42px] px-3.5 py-1 bg-rose-600 hover:bg-rose-500 text-white border border-rose-300 rounded-xl font-black text-xs shadow">
                ✕ {ui.close}
              </button>
            </div>
          </div>

          {/* Main Split Workspace: Left Analyst Avatar + Instant Topic Chips | Right Chat Thread + Input */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2.5 md:overflow-hidden">
            {/* Left Column: Live Animated Analyst Stickman + 7 Instant Topic Chips */}
            <div className="lg:col-span-4 flex flex-col justify-start gap-2 min-h-0 md:overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <AdvisorAnalystAvatarCanvas telemetry={telemetry} />

              <div className="flex-1 bg-slate-950 border border-emerald-500/40 rounded-xl p-2 flex flex-col justify-start gap-1.5">
                <div className="text-[10.5px] font-black uppercase tracking-wider text-emerald-300 px-1">
                  ⚡ {ui.instantTopicsLabel}
                </div>

                <div className="flex lg:flex-col gap-1.5 overflow-x-auto touch-auto lg:overflow-x-visible pb-0.5 lg:pb-0">
                  {topicChips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      onClick={() => handleSelectTopicChip(chip.id, chip.label)}
                      className="min-h-[44px] lg:min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-emerald-500 text-slate-100 hover:text-slate-950 border border-emerald-500/40 hover:border-white text-xs font-black text-left whitespace-nowrap lg:whitespace-normal transition-colors shrink-0">
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Live Conversation Thread + IME-Safe Free-Text Question Input */}
            <div className="lg:col-span-8 bg-slate-950 border border-emerald-500/45 rounded-xl p-2.5 flex flex-col justify-start gap-2 min-h-[340px] lg:min-h-0 md:overflow-hidden">
              <div className="flex-1 min-h-[220px] lg:min-h-0 overflow-y-auto pr-1 space-y-2.5 touch-auto">
                {messages.map((msg) =>
                  msg.sender === 'USER' ? (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[85%] bg-emerald-500 text-slate-950 border border-emerald-200 rounded-2xl rounded-tr-sm px-3.5 py-2 shadow">
                        <div className="text-xs sm:text-sm font-black break-words">
                          {msg.userText}
                        </div>
                        <div className="text-[9.5px] font-bold text-slate-900/80 text-right mt-0.5">
                          {ui.youLabel} • {msg.timestampLabel}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="flex justify-start">
                      <div className="w-full sm:max-w-[94%] bg-slate-900 border border-emerald-500/45 rounded-2xl rounded-tl-sm p-3 shadow-lg flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <span className="text-[10px] font-black uppercase tracking-wider bg-slate-950 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded">
                            {msg.topicBadge || `🤖 ${ui.advisorBadgeLive}`}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">
                            {msg.timestampLabel}
                          </span>
                        </div>

                        {msg.headline && (
                          <div className="text-xs sm:text-sm font-black text-amber-300 leading-snug">
                            {msg.headline}
                          </div>
                        )}

                        <ul className="space-y-1 text-xs text-slate-100 leading-relaxed">
                          {msg.bullets.map((b, bIdx) => (
                            <li
                              key={bIdx}
                              className="bg-slate-950/75 border border-slate-800 rounded-lg px-2.5 py-1.5 font-semibold break-words">
                              {b}
                            </li>
                          ))}
                        </ul>

                        {msg.actions && msg.actions.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            {msg.actions.map((act) => {
                              const toneClass =
                                act.tone === 'amber'
                                  ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 border-white'
                                  : act.tone === 'sky'
                                    ? 'bg-sky-400 hover:bg-sky-300 text-slate-950 border-white'
                                    : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 border-white';
                              return (
                                <button
                                  key={act.id}
                                  type="button"
                                  onClick={() => onExecuteAction(act)}
                                  className={`min-h-[42px] px-3 py-1 rounded-xl border font-black text-xs shadow transition-transform active:scale-95 ${toneClass}`}>
                                  {act.label}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </div>
                  ),
                )}
                <div ref={threadEndRef} />
              </div>

              {/* Clean Native Chat Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmitFreeText(inputDraft);
                }}
                className="pt-1.5 border-t border-slate-800 shrink-0 flex items-center gap-2">
                <input
                  id="club-advisor-chat-input"
                  type="text"
                  dir="auto"
                  maxLength={140}
                  value={inputDraft}
                  onChange={(e) => setInputDraft(e.target.value)}
                  onKeyDown={(e) => e.stopPropagation()}
                  onKeyUp={(e) => e.stopPropagation()}
                  placeholder={ui.advisorPlaceholder}
                  className="flex-1 min-w-0 min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-950 border border-emerald-500/45 focus:border-emerald-400 focus:outline-none text-xs sm:text-sm text-white placeholder-slate-400"
                />
                <button
                  type="submit"
                  className="min-h-[40px] px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs border border-emerald-300 shadow shrink-0 whitespace-nowrap">
                  💬 {ui.advisorSubmitBtn}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
