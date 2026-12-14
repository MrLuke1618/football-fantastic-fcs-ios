import React, { useEffect, useRef, useState } from 'react';
import type { SquadPlayer } from './clubsData';
import { CANVAS_UNICODE_FONT_FAMILY } from './constants';
import type {
  InMatchSpecialSituationChoiceSpec,
  InMatchSpecialSituationSpec,
} from './scenariosBank';
import { gameAudio } from './utils/helper';
import {
  hapticGoal,
  hapticMenuTap,
  hapticShot,
  hapticTackle,
  hapticWhistle,
} from './utils/nativeHaptics';

export type VarFrequencyMode = 'REALISTIC' | 'HIGH_DRAMA' | 'OFF';

const VAR_FREQ_STORAGE_KEY = 'fffc_var_frequency';
const SPECIALISTS_STORAGE_KEY = 'fffc_set_piece_specialists';

export function getVarFrequencySetting(): VarFrequencyMode {
  if (typeof window === 'undefined' || !window.localStorage) return 'REALISTIC';
  const raw = window.localStorage.getItem(VAR_FREQ_STORAGE_KEY);
  if (raw === 'HIGH_DRAMA' || raw === 'OFF' || raw === 'REALISTIC') return raw;
  return 'REALISTIC';
}

export function setVarFrequencySetting(mode: VarFrequencyMode): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(VAR_FREQ_STORAGE_KEY, mode);
  } catch {
    // Ignore storage quota errors
  }
}

export interface SetPieceSpecialists {
  freeKickTakerId: string;
  penaltyTakerId: string;
  leftCornerTakerId: string;
  rightCornerTakerId: string;
  captainId: string;
}

export function resolveDefaultSetPieceSpecialists(
  squad: SquadPlayer[],
): SetPieceSpecialists {
  const outfield = squad.filter((p) => p.position !== 'GK');
  const pool = outfield.length > 0 ? outfield : squad;
  const byShot = [...pool].sort(
    (a, b) => b.shooting + b.rating * 0.5 - (a.shooting + a.rating * 0.5),
  );
  const byPass = [...pool].sort(
    (a, b) => b.passing + b.rating * 0.5 - (a.passing + a.rating * 0.5),
  );
  const byOvr = [...pool].sort((a, b) => b.rating - a.rating);
  return {
    freeKickTakerId: byShot[0]?.id || squad[0]?.id || '',
    penaltyTakerId:
      byShot.find((p) => p.isCustomLegend)?.id ||
      byShot[0]?.id ||
      squad[0]?.id ||
      '',
    leftCornerTakerId: byPass[0]?.id || squad[0]?.id || '',
    rightCornerTakerId: byPass[1]?.id || byPass[0]?.id || squad[0]?.id || '',
    captainId: byOvr[0]?.id || squad[0]?.id || '',
  };
}

export function loadSetPieceSpecialists(
  squad: SquadPlayer[],
): SetPieceSpecialists {
  const defaults = resolveDefaultSetPieceSpecialists(squad);
  if (typeof window === 'undefined' || !window.localStorage) return defaults;
  try {
    const raw = window.localStorage.getItem(SPECIALISTS_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<SetPieceSpecialists>;
    const hasId = (id?: string) =>
      Boolean(id && squad.some((p) => p.id === id));
    return {
      freeKickTakerId: hasId(parsed.freeKickTakerId)
        ? parsed.freeKickTakerId!
        : defaults.freeKickTakerId,
      penaltyTakerId: hasId(parsed.penaltyTakerId)
        ? parsed.penaltyTakerId!
        : defaults.penaltyTakerId,
      leftCornerTakerId: hasId(parsed.leftCornerTakerId)
        ? parsed.leftCornerTakerId!
        : defaults.leftCornerTakerId,
      rightCornerTakerId: hasId(parsed.rightCornerTakerId)
        ? parsed.rightCornerTakerId!
        : defaults.rightCornerTakerId,
      captainId: hasId(parsed.captainId)
        ? parsed.captainId!
        : defaults.captainId,
    };
  } catch {
    return defaults;
  }
}

export function saveSetPieceSpecialists(spec: SetPieceSpecialists): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(SPECIALISTS_STORAGE_KEY, JSON.stringify(spec));
  } catch {
    // Ignore storage errors
  }
}

export interface ActiveSetPieceEvent {
  type: 'FREE_KICK' | 'PENALTY' | 'CORNER';
  attackingTeam: 'HOME' | 'AWAY';
  distanceMeters: number;
  takerName: string;
  takerShirt: number;
  takerShooting: number;
  takerPassing: number;
  takerPrimaryColor: string;
  takerSecondaryColor: string;
  gkPrimaryColor: string;
  defPrimaryColor: string;
  cornerSide?: 'LEFT' | 'RIGHT';
  minute: number;
}

export interface SetPieceOutcome {
  scored: boolean;
  scoringTeam: 'HOME' | 'AWAY' | null;
  summary: string;
  cardIssued?: 'YELLOW' | 'RED' | null;
}

export interface ActiveVarReviewEvent {
  type: 'OFFSIDE_GOAL' | 'PENALTY_CHECK' | 'RED_CARD_CHECK';
  attackingTeam: 'HOME' | 'AWAY';
  marginCm: number;
  verdict:
    | 'GOAL_STANDS'
    | 'OFFSIDE_NO_GOAL'
    | 'PENALTY_AWARDED'
    | 'PLAY_ON'
    | 'RED_CARD'
    | 'YELLOW_STANDS';
  headline: string;
  detail: string;
  minute: number;
}

export interface BehindShooterRenderOptions {
  mode: 'FREE_KICK' | 'PENALTY';
  phase: 'AIMING' | 'POWER' | 'FLIGHT' | 'RESULT';
  aimX: number; // -1 (left post) .. +1 (right post)
  aimY: number; // 0 (bottom) .. 1 (top-bins)
  curlSpin: number; // -1.0 (left bend) .. 0 (straight) .. +1.0 (right bend)
  swipeTrail?: Array<{ x: number; y: number }>;
  flightProgress: number; // 0 .. 1
  ballHeightArc: number; // 0 .. 1
  keeperDiveX: number; // -1 .. +1
  keeperDiveY: number; // 0 .. 1
  wallCount: number; // 0 for penalty, 3..5 for free kick
  wallJumpProgress: number; // 0 .. 1
  takerName: string;
  takerShirt: number;
  takerPrimaryColor: string;
  takerSecondaryColor: string;
  gkPrimaryColor: string;
  defPrimaryColor: string;
  animTime: number;
  showReticle: boolean;
  bannerText?: string;
}

/**
 * Renders a 3D-perspective behind-the-shooter camera looking past the kicker
 * (and defensive wall for free kicks) directly toward the goalframe and diving GK.
 */
export function drawBehindShooterSetPieceCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: BehindShooterRenderOptions,
): void {
  ctx.save();
  ctx.clearRect(0, 0, w, h);

  const horizonY = h * 0.34;
  const cx = w * 0.5;

  // 1. Night Stadium Sky + Floodlights
  const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
  skyGrad.addColorStop(0, '#020617');
  skyGrad.addColorStop(1, '#0f172a');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, horizonY);

  // Floodlight beams
  for (const fx of [w * 0.16, w * 0.84]) {
    const beam = ctx.createRadialGradient(fx, h * 0.07, 4, fx, h * 0.07, w * 0.28);
    beam.addColorStop(0, 'rgba(255,255,255,0.85)');
    beam.addColorStop(0.2, 'rgba(16,185,129,0.22)');
    beam.addColorStop(1, 'rgba(2,6,23,0)');
    ctx.fillStyle = beam;
    ctx.fillRect(0, 0, w, horizonY + 40);
  }

  // Tiered stadium stands behind the goal
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, h * 0.14, w, horizonY - h * 0.14);
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, h * 0.22, w, horizonY - h * 0.22);

  // Crowd dots + camera flashes
  for (let i = 0; i < 65; i++) {
    const sx = ((i * 73) % w);
    const sy = h * 0.15 + ((i * 31) % (horizonY - h * 0.17));
    const bob = Math.sin(opts.animTime * 5 + i) * 1.5;
    ctx.fillStyle =
      i % 5 === 0
        ? '#10b981'
        : i % 4 === 0
          ? '#f59e0b'
          : i % 3 === 0
            ? '#e2e8f0'
            : '#64748b';
    ctx.beginPath();
    ctx.arc(sx, sy + bob, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // LED perimeter ad board
  ctx.fillStyle = '#020617';
  ctx.fillRect(0, horizonY - 12, w, 12);
  ctx.fillStyle = '#10b981';
  ctx.fillRect(0, horizonY - 3, w, 3);

  // 2. Perspective Turf
  const turfGrad = ctx.createLinearGradient(0, horizonY, 0, h);
  turfGrad.addColorStop(0, '#14532d');
  turfGrad.addColorStop(0.45, '#15803d');
  turfGrad.addColorStop(1, '#166534');
  ctx.fillStyle = turfGrad;
  ctx.fillRect(0, horizonY, w, h - horizonY);

  // Perspective mowed horizontal bands
  for (let row = 0; row < 7; row++) {
    const t0 = row / 7;
    const t1 = (row + 0.5) / 7;
    const y0 = horizonY + Math.pow(t0, 1.45) * (h - horizonY);
    const y1 = horizonY + Math.pow(t1, 1.45) * (h - horizonY);
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    ctx.fillRect(0, y0, w, y1 - y0);
  }

  // Perspective 18-yard box & 6-yard box lines
  const goalW = Math.min(w * 0.44, 340);
  const goalH = Math.min(h * 0.24, 138);
  const goalLeft = cx - goalW / 2;
  const goalRight = cx + goalW / 2;
  const goalBottom = horizonY + h * 0.07;
  const goalTop = goalBottom - goalH;

  ctx.strokeStyle = 'rgba(255,255,255,0.72)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  // Goal line
  ctx.moveTo(w * 0.06, goalBottom);
  ctx.lineTo(w * 0.94, goalBottom);
  // 18-yard box perspective trapezoid
  const boxTopW = goalW * 1.95;
  const boxBotW = w * 0.92;
  const boxBotY = opts.mode === 'PENALTY' ? h * 0.78 : h * 0.58;
  ctx.moveTo(cx - boxTopW / 2, goalBottom);
  ctx.lineTo(cx - boxBotW / 2, boxBotY);
  ctx.lineTo(cx + boxBotW / 2, boxBotY);
  ctx.lineTo(cx + boxTopW / 2, goalBottom);
  ctx.stroke();

  // 3. Goal Net & Frame
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.fillRect(goalLeft, goalTop, goalW, goalH);
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 1;
  for (let gx = goalLeft + 14; gx < goalRight; gx += 16) {
    ctx.beginPath();
    ctx.moveTo(gx, goalTop);
    ctx.lineTo(gx, goalBottom);
    ctx.stroke();
  }
  for (let gy = goalTop + 14; gy < goalBottom; gy += 16) {
    ctx.beginPath();
    ctx.moveTo(goalLeft, gy);
    ctx.lineTo(goalRight, gy);
    ctx.stroke();
  }
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.strokeRect(goalLeft, goalTop, goalW, goalH);

  // 4. Goalkeeper on Goal Line
  const gkX = cx + opts.keeperDiveX * (goalW * 0.38);
  const gkY = goalBottom - 8 - opts.keeperDiveY * (goalH * 0.42);
  ctx.save();
  ctx.translate(gkX, gkY);
  if (Math.abs(opts.keeperDiveX) > 0.2 && (opts.phase === 'FLIGHT' || opts.phase === 'RESULT')) {
    ctx.rotate(opts.keeperDiveX * 0.65);
  }
  // GK Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 12, 16, 5, 0, 0, Math.PI * 2);
  ctx.fill();
  // GK Body
  ctx.fillStyle = opts.gkPrimaryColor || '#f59e0b';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(-10, -24, 20, 22, 5);
  ctx.fill();
  ctx.stroke();
  // GK Head
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(0, -32, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // GK Gloves
  ctx.fillStyle = '#10b981';
  ctx.beginPath();
  ctx.arc(-16, -20, 4.5, 0, Math.PI * 2);
  ctx.arc(16, -20, 4.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 5. Defensive Wall (Free Kick only, between shooter and goal)
  if (opts.mode === 'FREE_KICK' && opts.wallCount > 0) {
    const wallY = h * 0.57 - opts.wallJumpProgress * 22;
    const spacing = 26;
    const startX = cx - ((opts.wallCount - 1) * spacing) / 2;
    for (let i = 0; i < opts.wallCount; i++) {
      const wx = startX + i * spacing;
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(wx, h * 0.59, 11, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = opts.defPrimaryColor || '#ef4444';
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(wx - 9, wallY - 34, 18, 24, 5);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#fcd34d';
      ctx.beginPath();
      ctx.arc(wx, wallY - 43, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Legs
      ctx.beginPath();
      ctx.moveTo(wx - 4, wallY - 10);
      ctx.lineTo(wx - 5, wallY + 4);
      ctx.moveTo(wx + 4, wallY - 10);
      ctx.lineTo(wx + 5, wallY + 4);
      ctx.stroke();
      ctx.restore();
    }
  }

  // 6. Aim Reticle & Curl Trajectory Preview inside Goalmouth
  const targetX = cx + opts.aimX * (goalW * 0.44);
  const targetY = goalBottom - 10 - opts.aimY * (goalH - 18);
  const ballStartX = cx;
  const ballStartY = h * 0.78;

  if (opts.showReticle) {
    ctx.save();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(ballStartX, ballStartY);
    const ctrlX =
      (ballStartX + targetX) / 2 + opts.curlSpin * (opts.mode === 'FREE_KICK' ? 75 : 28);
    const ctrlY = (ballStartY + targetY) / 2 - 48;
    ctx.quadraticCurveTo(ctrlX, ctrlY, targetX, targetY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(targetX, targetY, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(16,185,129,0.28)';
    ctx.fill();
    ctx.restore();
  }

  // 7. 3D-Projected Soccer Ball
  const t = Math.max(0, Math.min(1, opts.flightProgress));
  const curveOffset =
    4 * t * (1 - t) * opts.curlSpin * (opts.mode === 'FREE_KICK' ? 62 : 22);
  const arcOffset = 4 * t * (1 - t) * (opts.mode === 'FREE_KICK' ? 56 : 24) * (0.6 + opts.ballHeightArc * 0.6);
  const bx = ballStartX + (targetX - ballStartX) * t + curveOffset;
  const byGround = ballStartY + (targetY - ballStartY) * t;
  const by = byGround - arcOffset;
  const ballRadius = 15 * (1 - t * 0.56);

  // Ball ground shadow
  ctx.fillStyle = 'rgba(0,0,0,0.42)';
  ctx.beginPath();
  ctx.ellipse(bx, byGround + 4, ballRadius * 1.1, ballRadius * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ball sphere
  ctx.save();
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bx, by, ballRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(bx - ballRadius * 0.2, by - ballRadius * 0.15, ballRadius * 0.34, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 8. Foreground Kicker Stickman (Viewed From Behind!)
  const kickerOffset =
    opts.phase === 'FLIGHT' || opts.phase === 'RESULT' ? 18 : 0;
  const kx = cx - 44 + kickerOffset * 0.8;
  const ky = h * 0.88 - kickerOffset;
  ctx.save();
  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.ellipse(kx, ky + 14, 22, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Back of jersey
  ctx.fillStyle = opts.takerPrimaryColor || '#10b981';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(kx - 17, ky - 56, 34, 42, 8);
  ctx.fill();
  ctx.stroke();
  // Back collar trim
  ctx.fillStyle = opts.takerSecondaryColor || '#ffffff';
  ctx.fillRect(kx - 8, ky - 56, 16, 5);
  // Shirt number on back
  ctx.font = `900 15px ${CANVAS_UNICODE_FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 3;
  ctx.strokeText(String(opts.takerShirt), kx, ky - 35);
  ctx.fillText(String(opts.takerShirt), kx, ky - 35);
  // Head (back of head)
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(kx, ky - 69, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Legs
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(kx - 7, ky - 14);
  ctx.lineTo(kx - 10, ky + 10);
  ctx.moveTo(kx + 7, ky - 14);
  ctx.lineTo(kx + 14, ky + (opts.phase === 'FLIGHT' ? 2 : 10));
  ctx.stroke();
  ctx.restore();

  // Draw user's swipe-to-curve trail if active
  if (opts.swipeTrail && opts.swipeTrail.length >= 2 && opts.phase === 'AIMING') {
    ctx.save();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([7, 5]);
    ctx.lineCap = 'round';
    ctx.beginPath();
    opts.swipeTrail.forEach((pt, idx) => {
      const px = pt.x * w;
      const py = pt.y * h;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();
  }

  // Optional banner label
  if (opts.bannerText) {
    ctx.save();
    ctx.font = `900 13px ${CANVAS_UNICODE_FONT_FAMILY}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3.5;
    ctx.strokeText(opts.bannerText, cx, 22);
    ctx.fillText(opts.bannerText, cx, 22);
    ctx.restore();
  }

  ctx.restore();
}

export function InteractiveSetPieceModal({
  event,
  onResolve,
}: {
  event: ActiveSetPieceEvent;
  onResolve: (outcome: SetPieceOutcome) => void;
}): React.ReactElement {
  const isUserAttacking = event.attackingTeam === 'HOME';
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [aimX, setAimX] = useState(0.35);
  const [aimY, setAimY] = useState(0.72);
  const [curlSpin, setCurlSpin] = useState<number>(0.65);
  const [power, setPower] = useState(55);
  const [cornerType, setCornerType] = useState<'IN_SWINGER' | 'OUT_SWINGER' | 'SHORT'>('IN_SWINGER');
  const [phase, setPhase] = useState<'SETUP' | 'FLIGHT' | 'DONE'>('SETUP');
  const [resultText, setResultText] = useState<string>('');
  const [gkChoice, setGkChoice] = useState<'LEFT' | 'CENTER' | 'RIGHT'>('CENTER');

  const powerDirRef = useRef(1);
  const animTimeRef = useRef(0);
  const flightRef = useRef(0);
  const gkDiveRef = useRef({ x: 0, y: 0.2 });
  const isSwipingRef = useRef(false);
  const swipeTrailRef = useRef<Array<{ x: number; y: number }>>([]);

  // Oscillate power bar when attacking in Free Kick or Penalty
  useEffect(() => {
    if (phase !== 'SETUP' || !isUserAttacking || event.type === 'CORNER') return;
    const id = window.setInterval(() => {
      setPower((prev) => {
        let next = prev + powerDirRef.current * 4;
        if (next >= 100) {
          next = 100;
          powerDirRef.current = -1;
        } else if (next <= 20) {
          next = 20;
          powerDirRef.current = 1;
        }
        return next;
      });
    }, 32);
    return () => window.clearInterval(id);
  }, [phase, isUserAttacking, event.type]);

  // Arrow key aiming
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase !== 'SETUP') return;
      if (e.key === 'ArrowLeft') setAimX((v) => Math.max(-0.92, v - 0.14));
      else if (e.key === 'ArrowRight') setAimX((v) => Math.min(0.92, v + 0.14));
      else if (e.key === 'ArrowUp') setAimY((v) => Math.min(0.95, v + 0.12));
      else if (e.key === 'ArrowDown') setAimY((v) => Math.max(0.08, v - 0.12));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase]);

  // Canvas animation loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      animTimeRef.current += dt;
      if (phase === 'FLIGHT') {
        flightRef.current = Math.min(1, flightRef.current + dt * 1.65);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          if (event.type === 'CORNER') {
            drawCornerScrambleCanvas(
              ctx,
              canvas.width,
              canvas.height,
              event,
              cornerType,
              flightRef.current,
              animTimeRef.current,
            );
          } else {
            drawBehindShooterSetPieceCanvas(ctx, canvas.width, canvas.height, {
              mode: event.type === 'FREE_KICK' ? 'FREE_KICK' : 'PENALTY',
              phase: phase === 'SETUP' ? 'AIMING' : phase === 'FLIGHT' ? 'FLIGHT' : 'RESULT',
              aimX,
              aimY,
              curlSpin,
              swipeTrail: swipeTrailRef.current,
              flightProgress: flightRef.current,
              ballHeightArc: power / 100,
              keeperDiveX: phase === 'SETUP' ? 0 : gkDiveRef.current.x,
              keeperDiveY: phase === 'SETUP' ? 0.1 : gkDiveRef.current.y,
              wallCount: event.type === 'FREE_KICK' ? 4 : 0,
              wallJumpProgress: phase === 'FLIGHT' ? Math.sin(flightRef.current * Math.PI) : 0,
              takerName: event.takerName,
              takerShirt: event.takerShirt,
              takerPrimaryColor: event.takerPrimaryColor,
              takerSecondaryColor: event.takerSecondaryColor,
              gkPrimaryColor: event.gkPrimaryColor,
              defPrimaryColor: event.defPrimaryColor,
              animTime: animTimeRef.current,
              showReticle: isUserAttacking && phase === 'SETUP',
              bannerText:
                event.type === 'FREE_KICK'
                  ? `DIRECT FREE KICK • ${event.distanceMeters}m • BEHIND-SHOOTER CAM`
                  : `REGULATION PENALTY (${event.minute}') • BEHIND-SHOOTER CAM`,
            });
          }
        }
      }
      raf = window.requestAnimationFrame(render);
    };
    raf = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(raf);
  }, [phase, aimX, aimY, curlSpin, power, cornerType, event, isUserAttacking]);

  const executeStrike = (overrideGkChoice?: 'LEFT' | 'CENTER' | 'RIGHT', quickSim = false) => {
    if (phase !== 'SETUP') return;
    hapticShot();
    gameAudio.playBallShotStrike();
    setPhase('FLIGHT');
    flightRef.current = quickSim ? 0.92 : 0;

    let scored = false;
    let summary = '';

    if (event.type === 'CORNER') {
      const bonus = cornerType === 'IN_SWINGER' ? 0.08 : cornerType === 'OUT_SWINGER' ? 0.05 : 0.04;
      const prob = Math.min(0.42, 0.18 + (event.takerPassing - 70) * 0.005 + bonus);
      scored = Math.random() < prob;
      summary = scored
        ? `🎯 ${event.takerName} whips a ${cornerType.replace('_', '-')} corner — THUNDEROUS HEADER GOAL!`
        : `🧤 Corner cleared from the 6-yard box after a fierce aerial duel!`;
    } else if (!isUserAttacking && event.type === 'PENALTY') {
      const dive = overrideGkChoice || gkChoice;
      const aiAim = (['LEFT', 'CENTER', 'RIGHT'] as const)[Math.floor(Math.random() * 3)];
      gkDiveRef.current = {
        x: dive === 'LEFT' ? -0.78 : dive === 'RIGHT' ? 0.78 : 0,
        y: 0.55,
      };
      const saved = dive === aiAim && Math.random() < 0.72;
      scored = !saved;
      summary = saved
        ? `🧤 WHAT A SAVE! Your goalkeeper guesses ${dive} and palms away the penalty!`
        : `⚽ ${event.takerName} buries the regulation penalty into the corner!`;
    } else {
      const gkGuess = (Math.random() - 0.5) * 1.5;
      gkDiveRef.current = { x: gkGuess, y: Math.random() * 0.75 };
      const distToGk = Math.hypot(aimX - gkGuess, (aimY - 0.45) * 0.7);
      const statBoost = (event.takerShooting - 72) * 0.006;
      const absCurl = Math.abs(curlSpin);
      // Trade-off: High curve bends around wall (-65% wall block) but trims velocity (-15% power);
      // Over-swiped extreme curl (>0.85) adds slight wide-miss scatter.
      const effectivePower = power * (1 - absCurl * 0.15);
      const powerSweetSpot = effectivePower >= 54 && effectivePower <= 90 ? 0.14 : -0.10;
      const curlDeceptionBonus = absCurl >= 0.45 ? 0.07 : 0;
      const overCurlRisk = absCurl > 0.88 ? -0.07 : 0;
      const wallBlockBase = absCurl >= 0.5 ? 0.16 : 0.45;
      const wallHit =
        event.type === 'FREE_KICK' &&
        Math.abs(aimX) < 0.25 &&
        aimY < 0.42 &&
        Math.random() < wallBlockBase;
      if (wallHit) {
        scored = false;
        summary = `🧱 ${event.takerName}'s free kick smashes into the jumping defensive wall!`;
      } else {
        const goalProb = Math.max(
          0.12,
          Math.min(
            0.84,
            (event.type === 'PENALTY' ? 0.62 : 0.34) +
              statBoost +
              powerSweetSpot +
              curlDeceptionBonus +
              overCurlRisk +
              distToGk * 0.18,
          ),
        );
        scored = Math.random() < goalProb;
        summary = scored
          ? event.type === 'FREE_KICK'
            ? `⚡ UNSTOPPABLE TOP-BINS FREE KICK! ${event.takerName} bends it over the wall!`
            : `⚽ CLINICAL PENALTY! ${event.takerName} sends the keeper the wrong way!`
          : `🧤 AGONIZINGLY CLOSE! Keeper fingertips push it around the post!`;
      }
    }

    window.setTimeout(() => {
      setPhase('DONE');
      setResultText(summary);
      if (scored) {
        hapticGoal();
        gameAudio.playCrowdGoalRoarAndCelebration();
      } else {
        hapticTackle();
        gameAudio.playCrowdNearMissGasp();
      }
      window.setTimeout(() => {
        onResolve({
          scored,
          scoringTeam: scored ? event.attackingTeam : null,
          summary,
        });
      }, 950);
    }, quickSim ? 240 : 680);
  };

  const updateAimFromPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2.4;
    const ny = 1 - (e.clientY - rect.top) / (rect.height * 0.45);
    setAimX(Math.max(-0.92, Math.min(0.92, nx)));
    setAimY(Math.max(0.08, Math.min(0.95, ny)));
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (phase !== 'SETUP' || !isUserAttacking || event.type === 'CORNER') return;
    isSwipingRef.current = true;
    const pt = updateAimFromPointer(e);
    swipeTrailRef.current = [pt];
    hapticMenuTap();
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isSwipingRef.current || phase !== 'SETUP' || !isUserAttacking || event.type === 'CORNER') return;
    const pt = updateAimFromPointer(e);
    const trail = swipeTrailRef.current;
    if (trail.length < 48) {
      trail.push(pt);
    }
    if (trail.length >= 4) {
      const start = trail[0];
      const end = trail[trail.length - 1];
      const mid = trail[Math.floor(trail.length / 2)];
      const chordMidX = (start.x + end.x) * 0.5;
      // Lateral bend of swipe midpoint relative to straight chord -> continuous curl (-1..+1)
      const bend = (mid.x - chordMidX) * 6.5;
      setCurlSpin(Math.max(-1, Math.min(1, Number(bend.toFixed(2)))));
    }
  };

  const handleCanvasPointerUp = () => {
    if (!isSwipingRef.current) return;
    isSwipingRef.current = false;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1250] bg-slate-950/90 flex items-center justify-center p-3">
      <div className="w-full max-w-2xl bg-slate-900 border-2 border-emerald-500/60 rounded-2xl p-3 shadow-2xl flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-black uppercase tracking-widest text-amber-300">
              {event.type === 'FREE_KICK'
                ? `🎯 DIRECT FREE KICK (${event.distanceMeters}m) • ${event.minute}'`
                : event.type === 'PENALTY'
                  ? `⚠️ REGULATION PENALTY KICK • ${event.minute}'`
                  : `🚩 SWINGING CORNER KICK (${event.cornerSide || 'RIGHT'}) • ${event.minute}'`}
            </div>
            <div className="text-sm font-black text-white">
              Taker: #{event.takerShirt} {event.takerName} (SHO {event.takerShooting} • PAS {event.takerPassing})
            </div>
          </div>
          {phase === 'SETUP' && (
            <button
              type="button"
              onClick={() => executeStrike(undefined, true)}
              className="min-h-[36px] px-3 py-1 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 rounded-lg text-xs font-black">
              ⚡ Quick Sim
            </button>
          )}
        </div>

        <canvas
          ref={canvasRef}
          width={640}
          height={340}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerLeave={handleCanvasPointerUp}
          className="w-full h-56 sm:h-64 rounded-xl border border-slate-700 bg-slate-950 cursor-crosshair touch-none"
        />
        {phase === 'SETUP' && isUserAttacking && event.type !== 'CORNER' && (
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold px-2 py-1 rounded-lg bg-slate-950/90 border border-slate-800 text-slate-300">
            <span>👆 Swipe or drag an arc on pitch to bend curve around wall</span>
            <span className="text-amber-300">
              Curl: {curlSpin > 0 ? `+${curlSpin.toFixed(2)}` : curlSpin.toFixed(2)} •{' '}
              {Math.abs(curlSpin) >= 0.5
                ? 'Wall Dodge (+65%) / -15% Speed'
                : 'Power Drive / Full Wall Risk'}
            </span>
          </div>
        )}

        {resultText ? (
          <div className="p-2.5 rounded-xl bg-slate-950 border border-emerald-500/60 text-center text-sm font-black text-emerald-300">
            {resultText}
          </div>
        ) : event.type === 'CORNER' ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(['IN_SWINGER', 'OUT_SWINGER', 'SHORT'] as const).map((ct) => (
                <button
                  key={ct}
                  type="button"
                  onClick={() => {
                    setCornerType(ct);
                    hapticMenuTap();
                  }}
                  className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-black border ${
                    cornerType === ct
                      ? 'bg-amber-400 text-slate-950 border-white'
                      : 'bg-slate-950 text-slate-200 border-slate-700'
                  }`}>
                  {ct === 'IN_SWINGER'
                    ? '↺ In-Swinger'
                    : ct === 'OUT_SWINGER'
                      ? '↻ Out-Swinger'
                      : '⚡ Short Corner'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => executeStrike()}
              className="min-h-[42px] px-5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow-lg">
              🚀 WHIP CORNER IN!
            </button>
          </div>
        ) : !isUserAttacking && event.type === 'PENALTY' ? (
          <div className="flex items-center justify-center gap-2">
            {(['LEFT', 'CENTER', 'RIGHT'] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => {
                  setGkChoice(dir);
                  executeStrike(dir);
                }}
                className="min-h-[44px] flex-1 px-3 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-xl shadow">
                {dir === 'LEFT' ? '⬅ Dive Left' : dir === 'RIGHT' ? '➡ Dive Right' : '⬆ Stay Center'}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {(
                [
                  { spin: -1 as const, label: '↺ Left Curl' },
                  { spin: 0 as const, label: '⚡ Knuckle' },
                  { spin: 1 as const, label: '↻ Right Curl' },
                ] as const
              ).map((item) => (
                <button
                  key={item.spin}
                  type="button"
                  onClick={() => {
                    setCurlSpin(item.spin);
                    hapticMenuTap();
                  }}
                  className={`min-h-[38px] px-2.5 py-1 rounded-xl text-xs font-black border ${
                    curlSpin === item.spin
                      ? 'bg-amber-400 text-slate-950 border-white'
                      : 'bg-slate-950 text-slate-200 border-slate-700'
                  }`}>
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 flex-1 min-w-[180px]">
              <div className="flex-1 h-4 bg-slate-950 border border-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 transition-all duration-75"
                  style={{ width: `${power}%` }}
                />
              </div>
              <button
                type="button"
                onClick={() => executeStrike()}
                className="min-h-[42px] px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs rounded-xl shadow-lg">
                ⚡ STRIKE! ({power}%)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function drawCornerScrambleCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  event: ActiveSetPieceEvent,
  cornerType: 'IN_SWINGER' | 'OUT_SWINGER' | 'SHORT',
  flightProgress: number,
  animTime: number,
): void {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#15803d';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 3;
  ctx.strokeRect(w * 0.18, 22, w * 0.64, h - 48);
  ctx.strokeRect(w * 0.34, 22, w * 0.32, 68);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 5;
  ctx.strokeRect(w * 0.39, 6, w * 0.22, 16);

  // 10-man penalty box header scramble
  for (let i = 0; i < 10; i++) {
    const isAtk = i % 2 === 0;
    const px = w * 0.28 + ((i * 53) % (w * 0.44));
    const py = 72 + ((i * 29) % 140) - Math.abs(Math.sin(animTime * 4 + i)) * (flightProgress > 0.4 ? 14 : 3);
    ctx.fillStyle = isAtk ? event.takerPrimaryColor : event.defPrimaryColor;
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Ball arc from corner quadrant
  const startX = event.cornerSide === 'LEFT' ? 22 : w - 22;
  const startY = 22;
  const endX = cornerType === 'SHORT' ? startX + (event.cornerSide === 'LEFT' ? 95 : -95) : w * 0.5;
  const endY = cornerType === 'SHORT' ? 95 : 108;
  const t = Math.max(0, Math.min(1, flightProgress));
  const bx = startX + (endX - startX) * t;
  const by = startY + (endY - startY) * t - Math.sin(t * Math.PI) * 44;

  ctx.strokeStyle = '#fbbf24';
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(startX, startY);
  ctx.quadraticCurveTo(w * 0.5, 40, endX, endY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#020617';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(bx, by, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

export function VarReviewOverlayModal({
  event,
  onComplete,
}: {
  event: ActiveVarReviewEvent;
  onComplete: (reaction: 'NONE' | 'APPEAL' | 'CALM') => void;
}): React.ReactElement {
  const [scanProgress, setScanProgress] = useState(0);
  const [reaction, setReaction] = useState<'NONE' | 'APPEAL' | 'CALM'>('NONE');
  const [showVerdict, setShowVerdict] = useState(false);

  useEffect(() => {
    hapticWhistle();
    const start = performance.now();
    const duration = 2200;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setScanProgress(p);
      if (p < 1) {
        raf = window.requestAnimationFrame(tick);
      } else {
        setShowVerdict(true);
        hapticWhistle();
        window.setTimeout(() => onComplete(reaction), 1100);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [onComplete, reaction]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[1260] bg-slate-950/90 flex items-center justify-center p-3">
      <div className="w-full max-w-lg bg-slate-900 border-2 border-amber-400 rounded-2xl p-4 shadow-2xl flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-black text-xs tracking-wider">
            📺 VAR CHECK IN PROGRESS ({event.minute}')
          </span>
          <span className="text-xs font-bold text-slate-300">
            {event.type === 'OFFSIDE_GOAL'
              ? 'Semi-Automated Offside'
              : event.type === 'PENALTY_CHECK'
                ? 'Penalty Box Monitor'
                : 'Serious Foul Check'}
          </span>
        </div>

        {/* Visual VAR Scan Box */}
        <div className="relative h-36 rounded-xl bg-emerald-950 border border-emerald-500/45 overflow-hidden flex items-center justify-center">
          {event.type === 'OFFSIDE_GOAL' ? (
            <>
              <div
                className="absolute inset-y-0 w-1 bg-sky-400 shadow-[0_0_12px_#38bdf8]"
                style={{ left: `${48 + scanProgress * 6}%` }}
              />
              <div
                className="absolute inset-y-0 w-1 bg-rose-500 shadow-[0_0_12px_#f43f5e]"
                style={{
                  left:
                    event.verdict === 'OFFSIDE_NO_GOAL'
                      ? `${53 + scanProgress * 6}%`
                      : `${46 + scanProgress * 6}%`,
                }}
              />
              <div className="z-10 px-3 py-1.5 rounded-lg bg-slate-950/90 border border-slate-700 text-xs font-black text-white">
                {showVerdict
                  ? event.headline
                  : `CALIBRATING SHOULDER / BOOT LINES (${event.marginCm}cm)...`}
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-1.5">
              <div className="px-3 py-1 rounded border-2 border-amber-400 text-amber-300 font-black text-sm animate-pulse">
                [ 📺 VAR MONITOR ]
              </div>
              <div className="text-xs font-bold text-slate-200 text-center px-4">
                {showVerdict ? event.headline : event.detail}
              </div>
            </div>
          )}
        </div>

        {!showVerdict && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setReaction('APPEAL');
                hapticMenuTap();
              }}
              className={`min-h-[42px] flex-1 px-3 py-1.5 rounded-xl font-black text-xs border ${
                reaction === 'APPEAL'
                  ? 'bg-amber-400 text-slate-950 border-white'
                  : 'bg-slate-950 text-amber-300 border-amber-400/50'
              }`}>
              🙌 Appeal to Ref
            </button>
            <button
              type="button"
              onClick={() => {
                setReaction('CALM');
                hapticMenuTap();
              }}
              className={`min-h-[42px] flex-1 px-3 py-1.5 rounded-xl font-black text-xs border ${
                reaction === 'CALM'
                  ? 'bg-emerald-500 text-slate-950 border-white'
                  : 'bg-slate-950 text-emerald-300 border-emerald-400/50'
              }`}>
              🧊 Calm Squad
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Clock-Paused In-Match Special Situation Modal (3 Choices with Trade-Offs)
 */
export function InMatchSpecialSituationModal({
  situation,
  minute,
  onSelectChoice,
}: {
  situation: InMatchSpecialSituationSpec;
  minute: number;
  onSelectChoice: (choice: InMatchSpecialSituationChoiceSpec) => void;
}): React.ReactElement {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="In-Match Special Situation"
      className="fixed inset-0 z-[1280] bg-slate-950/90 flex items-center justify-center p-3">
      <div className="w-full max-w-2xl bg-slate-900 border-2 border-amber-400/75 rounded-2xl p-3.5 shadow-2xl flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{situation.icon}</span>
            <div>
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                ⏸️ CLOCK PAUSED ({minute}&apos;) • {situation.categoryTag}
              </div>
              <h3 className="text-sm sm:text-base font-black text-white leading-snug">
                {situation.title}
              </h3>
            </div>
          </div>
          <span className="text-[10px] font-black bg-rose-500/20 border border-rose-400/60 text-rose-300 px-2 py-1 rounded-lg">
            CHOOSE 1 OF 3 TO RESUME
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
          {situation.description}
        </p>

        <div className="grid grid-cols-1 gap-2">
          {situation.choices.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                hapticMenuTap();
                gameAudio.playConfirmSelect();
                onSelectChoice(ch);
              }}
              className="min-h-[56px] w-full px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 border-2 border-emerald-500/45 hover:border-amber-400 text-left flex flex-col justify-center gap-0.5 transition-all">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-black text-white leading-snug">
                  {ch.icon} {ch.id}. {ch.label}
                </span>
              </div>
              <span className="text-[11px] font-bold text-amber-300 leading-snug">
                ⚖️ Trade-Off: {ch.tradeoffText}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
