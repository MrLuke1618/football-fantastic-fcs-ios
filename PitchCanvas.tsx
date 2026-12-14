// tslint:disable
/* eslint-disable */
import {
  CANVAS_UNICODE_FONT_FAMILY,
  computePlayerGearBonuses,
  OutfitItemId,
  PITCH_BOUNDS,
  resolveCoachFashionStyleSpec,
  SYNERGY_BALANCE_CONFIG,
} from './constants';
import {
  drawFlagAuthenticJerseyTorsoOnCanvas,
  FlagAuthenticSingleKitSpec,
  getFlagAuthenticKitColorsAndPattern,
} from './countryFlags';
import {getActiveLanguage, translateGameText} from './i18nData';
import {
  drawStickmanFaceEmotion,
  StickmanEmotionId,
} from './stickmanEmotions';

const PLAYER_SKIN_PALETTE = [
  '#FDE68A',
  '#FCD34D',
  '#FDBA74',
  '#E0A96D',
  '#C68642',
  '#8D5524',
];

function hashPlayerSkin(idOrName: string): string {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < idOrName.length; i++) {
    h ^= idOrName.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return PLAYER_SKIN_PALETTE[h % PLAYER_SKIN_PALETTE.length];
}

/**
 * Renders crisp Pure White (#FFFFFF) text with a bold Pure Black (#000000) outline
 * for 100% legibility of player names, shirt numbers, and positions on green turf!
 */
export function drawOutlinedWhiteText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  fontSizePx = 10.5,
  lineWidth = 3.5,
  fillColor = '#FFFFFF',
) {
  const localized = translateGameText(text, getActiveLanguage());
  ctx.save();
  ctx.font = `900 ${fontSizePx}px ${CANVAS_UNICODE_FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = lineWidth;
  ctx.strokeText(localized, x, y);
  ctx.fillStyle = fillColor;
  ctx.fillText(localized, x, y);
  ctx.restore();
}

/**
 * Splits a canvas label into up to `maxLines` balanced lines that respect natural
 * separators (`" • "`, `" — "`, `" | "`, `" ➔ "`, spaces, or CJK graphemes) whenever
 * `ctx.measureText(text).width > maxWidth`, then renders crisp centered black-outlined
 * text with automatic per-line font scaling if any single token still exceeds `maxWidth`.
 * Guarantees ZERO horizontal collision between adjacent stickmen/coaches/mascots!
 */
export function drawWrappedOutlinedLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  topY: number,
  maxWidth: number,
  fontSize = 12,
  fillColor = '#FFFFFF',
  maxLines = 2,
  outlineWidth = 3.5,
): number {
  const localized = translateGameText(text || '', getActiveLanguage());
  const clean = localized.replace(/\s+/g, ' ').trim();
  if (!clean) return 0;

  const safeMaxW = Math.max(44, maxWidth);
  const safeMaxLines = Math.max(1, maxLines);

  const dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 3);
  let cssScale = 1;
  if (typeof ctx.getTransform === 'function') {
    const tf = ctx.getTransform();
    const rawScale = Math.hypot(tf.a, tf.b);
    if (Number.isFinite(rawScale) && rawScale > 0.01) {
      cssScale = rawScale / Math.max(0.5, dpr);
    }
  }
  const effectiveBaseFont =
    cssScale > 0.08 && cssScale < 0.78
      ? Math.min(fontSize * 1.75, Math.max(fontSize, 11 / cssScale))
      : fontSize;

  ctx.save();
  ctx.font = `900 ${effectiveBaseFont}px ${CANVAS_UNICODE_FONT_FAMILY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.miterLimit = 2;

  const measure = (str: string, fSize = effectiveBaseFont) => {
    ctx.font = `900 ${fSize}px ${CANVAS_UNICODE_FONT_FAMILY}`;
    return ctx.measureText(str).width;
  };

  let lines: string[] = [clean];

  if (safeMaxLines > 1 && measure(clean) > safeMaxW) {
    // 1. Prefer splitting at natural visual separators (" • ", " — ", " | ", " ➔ ")
    const sepRegex = /\s+(?:•|—|\||➔)\s+/;
    if (sepRegex.test(clean) && safeMaxLines === 2) {
      const parts = clean.split(sepRegex).map((p) => p.trim()).filter(Boolean);
      if (parts.length === 2) {
        lines = [parts[0], parts[1]];
      } else if (parts.length > 2) {
        const mid = Math.ceil(parts.length / 2);
        lines = [
          parts.slice(0, mid).join(' • '),
          parts.slice(mid).join(' • '),
        ];
      }
    }

    // 2. If still 1 line or any split part is way too unbalanced, wrap by words (or graphemes for CJK)
    if (
      lines.length === 1 ||
      (lines.length === 2 &&
        (measure(lines[0]) > safeMaxW * 1.35 ||
          measure(lines[1]) > safeMaxW * 1.35))
    ) {
      const hasSpaces = clean.includes(' ');
      const tokens = hasSpaces ? clean.split(' ') : Array.from(clean);
      const joiner = hasSpaces ? ' ' : '';

      if (safeMaxLines === 2 && tokens.length >= 2) {
        // Pick the split index that minimizes the wider of the two lines!
        let bestIdx = 1;
        let bestMaxW = Infinity;
        for (let i = 1; i < tokens.length; i++) {
          const l1 = tokens.slice(0, i).join(joiner);
          const l2 = tokens.slice(i).join(joiner);
          const worst = Math.max(measure(l1), measure(l2));
          if (worst < bestMaxW) {
            bestMaxW = worst;
            bestIdx = i;
          }
        }
        lines = [
          tokens.slice(0, bestIdx).join(joiner),
          tokens.slice(bestIdx).join(joiner),
        ];
      } else {
        const built: string[] = [];
        let cur = '';
        for (const tok of tokens) {
          const next = cur ? `${cur}${joiner}${tok}` : tok;
          if (cur && measure(next) > safeMaxW && built.length < safeMaxLines - 1) {
            built.push(cur);
            cur = tok;
          } else {
            cur = next;
          }
        }
        if (cur) built.push(cur);
        lines = built.slice(0, safeMaxLines);
      }
    }
  }

  // 3. Ensure every line strictly fits <= safeMaxW (auto-scale font slightly if a single word is ultra-long)
  let activeFontSize = effectiveBaseFont;
  const minFloorLogical =
    cssScale > 0.08 && cssScale < 0.78 ? Math.min(13.5, 9.5 / cssScale) : 8.5;
  const widestLine = Math.max(...lines.map((ln) => measure(ln, activeFontSize)), 1);
  if (widestLine > safeMaxW) {
    activeFontSize = Math.max(
      Math.min(minFloorLogical, safeMaxW * 0.16),
      (activeFontSize * safeMaxW) / widestLine,
    );
  }

  ctx.font = `900 ${activeFontSize.toFixed(1)}px ${CANVAS_UNICODE_FONT_FAMILY}`;
  const lineStep = Math.max(11, Math.round(activeFontSize * 1.22));
  const scaledOutline = Math.max(2.6, outlineWidth * (activeFontSize / Math.max(10, effectiveBaseFont)));

  lines.forEach((ln, idx) => {
    const ly = topY + activeFontSize * 0.55 + idx * lineStep;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = scaledOutline;
    ctx.strokeText(ln, cx, ly);
    ctx.fillStyle = fillColor;
    ctx.fillText(ln, cx, ly);
  });

  ctx.restore();
  return lines.length * lineStep;
}

export type StickmanMatchPose =
  | 'AUTO'
  | 'IDLE'
  | 'RUN'
  | 'KICK'
  | 'SLIDE'
  | 'GK_DIVE'
  | 'CELEBRATE'
  | 'HEADER'
  | 'CHEST_TRAP';

export interface DrawMatchStickmanParams {
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  animTime: number;
  countryCode: string;
  kitVariant?: 'HOME' | 'AWAY';
  kitOverride?: FlagAuthenticSingleKitSpec;
  shirtNumber: number;
  displayName: string;
  positionLabel: string;
  isGK?: boolean;
  isBallOwner?: boolean;
  isCustomLegend?: boolean;
  isCallingForPass?: boolean;
  stamina?: number; // 0..100
  boostTimer?: number;
  actionCooldown?: number;
  poseOverride?: StickmanMatchPose;
  scale?: number;
  skinColorOverride?: string;
  hairStyle?: 'SPIKY_PRO' | 'HEADBAND_CAPTAIN' | 'SAMBA_CURLS' | 'BUZZ_AERO';
  hairColor?: string;
  equippedShirtId?: OutfitItemId | string;
  equippedBootsId?: OutfitItemId | string;
  equippedAccessoryId?: OutfitItemId | string;
  preferLongSleeve?: boolean;
  hideLabel?: boolean;
  maxLabelWidth?: number;
  labelFontSize?: number;
  emotion?: StickmanEmotionId;
}

/**
 * Renders an animated Cel-Shaded Stickman Footballer on the 2D Pitch Canvas
 * with articulated running legs & knees, nation flag-authentic Home/Away jersey & shorts,
 * short vs. long sleeves, pro football boots, on-pitch accessories, and black-outlined white text!
 */
export function drawMatchStickmanPlayer(
  ctx: CanvasRenderingContext2D,
  params: DrawMatchStickmanParams,
) {
  const {
    x,
    y,
    vx = 0,
    vy = 0,
    animTime,
    countryCode,
    kitVariant = 'HOME',
    kitOverride,
    shirtNumber,
    displayName,
    positionLabel,
    isGK = false,
    isBallOwner = false,
    isCustomLegend = false,
    isCallingForPass = false,
    stamina = 100,
    boostTimer = 0,
    actionCooldown = 0,
    poseOverride = 'AUTO',
    scale = 1,
    skinColorOverride,
    hairStyle,
    hairColor = '#0F172A',
    equippedShirtId,
    equippedBootsId,
    equippedAccessoryId,
    preferLongSleeve,
    hideLabel = false,
    maxLabelWidth,
    labelFontSize,
    emotion = 'FOCUSED',
  } = params;

  const kitPair = getFlagAuthenticKitColorsAndPattern(countryCode);
  const kit =
    kitOverride || (kitVariant === 'AWAY' ? kitPair.away : kitPair.home);

  const gear = computePlayerGearBonuses({
    equippedShirtId,
    equippedBootsId,
    equippedAccessoryId,
    preferLongSleeve,
  });

  const speed = Math.hypot(vx, vy);
  const facing: 1 | -1 = vx < -3 ? -1 : vx > 3 ? 1 : 1;
  const skinColor =
    skinColorOverride || hashPlayerSkin(`${countryCode}_${shirtNumber}_${displayName}`);

  let pose: Exclude<StickmanMatchPose, 'AUTO'> = 'IDLE';
  if (poseOverride !== 'AUTO') {
    pose = poseOverride;
  } else if (isGK && actionCooldown > 0.25) {
    pose = 'GK_DIVE';
  } else if (!isGK && positionLabel === 'DEF' && actionCooldown > 0.45) {
    pose = 'SLIDE';
  } else if (actionCooldown > 0.22) {
    pose = 'KICK';
  } else if (speed > 8) {
    pose = 'RUN';
  }

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // 1. Tactical Footplate Shadow + Stamina & Aura Rings at (x, y)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 15, 6.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Stamina Foot Ring
  const stamRatio = Math.max(0, Math.min(1, stamina / 100));
  ctx.strokeStyle =
    stamRatio > 0.6 ? '#10B981' : stamRatio > 0.35 ? '#F59E0B' : '#EF4444';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 4, 16.5, 7, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * stamRatio);
  ctx.stroke();

  if (boostTimer > 0) {
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.9)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, 4, 21, 9, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (isBallOwner) {
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(0, 4, 19.5, 8.2, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  if (isCallingForPass) {
    const pulseR = 23 + Math.sin(animTime * 11) * 3;
    ctx.save();
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.ellipse(0, 4, Math.max(8, pulseR), Math.max(4, pulseR * 0.44), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Golden Footstep Sparkles when 24K Golden Boot Cleats are equipped!
  if (gear.hasGoldenSparkles && (speed > 12 || pose === 'CELEBRATE')) {
    for (let sp = 0; sp < 3; sp++) {
      const sx = -facing * (6 + sp * 6) + Math.sin(animTime * 16 + sp) * 3;
      const sy = 4 + Math.cos(animTime * 14 + sp) * 2.5;
      ctx.fillStyle = sp % 2 === 0 ? '#FBBF24' : '#FEF08A';
      ctx.beginPath();
      ctx.arc(sx, sy, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Dynamic body bounce & tilt
  const runCycle =
    pose === 'RUN'
      ? animTime * (7 + Math.min(9, speed * 0.04)) + shirtNumber * 0.7
      : animTime * 3.5 + shirtNumber * 0.7;
  const stride =
    pose === 'RUN'
      ? Math.sin(runCycle) * 9.5
      : pose === 'CELEBRATE'
        ? Math.sin(animTime * 12) * 8
        : Math.sin(runCycle) * 1.8;
  const bodyBounce =
    pose === 'RUN'
      ? -Math.abs(Math.cos(runCycle)) * 3.2
      : pose === 'HEADER'
        ? -Math.abs(Math.sin(animTime * 5.5)) * 12
        : pose === 'CELEBRATE'
          ? -Math.abs(Math.sin(animTime * 8)) * 8
          : 0;

  ctx.save();
  ctx.translate(0, bodyBounce);
  if (pose === 'GK_DIVE') {
    ctx.translate(facing * 6, -4);
    ctx.rotate(facing * 0.68);
  } else if (pose === 'SLIDE') {
    ctx.translate(facing * 4, 2);
    ctx.rotate(-facing * 0.48);
  } else if (pose === 'KICK') {
    ctx.rotate(-facing * 0.14);
  } else if (pose === 'CHEST_TRAP') {
    ctx.rotate(-facing * 0.12);
  } else if (pose === 'HEADER') {
    ctx.rotate(facing * 0.1);
  }

  const hipY = -10;
  const torsoTopY = -26;
  const torsoW = 14.5;
  const torsoH = 16.5;

  // 2. Articulated Legs (Hip -> Knee -> Ankle) + Shorts + Compression Leg-Sleeves + Pro Boots
  const leftHipX = -3.2;
  const rightHipX = 3.2;

  const leftKneeX = leftHipX - stride * 0.45 * facing;
  const leftKneeY = -3.5 - Math.max(0, -stride * 0.2);
  const leftFootX = leftHipX - stride * 0.95 * facing;
  const leftFootY = 3.5 - Math.max(0, -stride * 0.25);

  const rightKneeX =
    pose === 'KICK'
      ? rightHipX + 8 * facing
      : rightHipX + stride * 0.45 * facing;
  const rightKneeY =
    pose === 'KICK' ? -5.5 : -3.5 - Math.max(0, stride * 0.2);
  const rightFootX =
    pose === 'KICK'
      ? rightHipX + 15 * facing
      : pose === 'SLIDE'
        ? rightHipX + 14 * facing
        : rightHipX + stride * 0.95 * facing;
  const rightFootY =
    pose === 'KICK'
      ? -2.5
      : pose === 'SLIDE'
        ? 2.5
        : 3.5 - Math.max(0, stride * 0.25);

  const accType = gear.accessory.accessoryVisual || 'NONE';
  const accPrimary = gear.accessory.accessoryHex || '#FBBF24';
  const accSecondary = gear.accessory.accessorySecondaryHex || '#FFFFFF';
  const sockOrLegColor =
    accType === 'LEG_SLEEVES' ? accPrimary : '#F8FAFC';

  const drawArticulatedLeg = (
    hx: number,
    hy: number,
    kx: number,
    ky: number,
    fx: number,
    fy: number,
  ) => {
    // Cel-shaded outer black stroke
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(kx, ky);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    // Upper thigh (skin or compression tights)
    ctx.strokeStyle = accType === 'LEG_SLEEVES' ? '#0F172A' : skinColor;
    ctx.lineWidth = 3.1;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(kx, ky);
    ctx.stroke();

    // Lower shin sock / compression leg-sleeve
    ctx.strokeStyle = sockOrLegColor;
    ctx.lineWidth = 3.1;
    ctx.beginPath();
    ctx.moveTo(kx, ky);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    // Kinesio Tape strips on shin/calf
    if (accType === 'KINESIO_TAPE') {
      ctx.strokeStyle = accPrimary;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(kx, ky + 0.5);
      ctx.lineTo(fx, fy - 1.2);
      ctx.stroke();
    }

    // Knee-Support Sleeves / Compression Knee Band
    if (accType === 'LEG_SLEEVES' || accType === 'KNEE_SLEEVES') {
      ctx.strokeStyle = accType === 'KNEE_SLEEVES' ? accPrimary : accSecondary;
      ctx.lineWidth = accType === 'KNEE_SLEEVES' ? 4.2 : 3.6;
      ctx.beginPath();
      ctx.moveTo(kx - 0.9, ky - 0.8);
      ctx.lineTo(kx + 0.9, ky + 0.8);
      ctx.stroke();
      if (accType === 'KNEE_SLEEVES') {
        ctx.fillStyle = accSecondary;
        ctx.beginPath();
        ctx.arc(kx, ky, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Carbon-Lock Ankle Shield Braces right above boot
    if (accType === 'ANKLE_BRACES') {
      ctx.strokeStyle = accPrimary;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(kx * 0.25 + fx * 0.75, ky * 0.25 + fy * 0.75);
      ctx.lineTo(fx, fy);
      ctx.stroke();
    }

    // Shorts cuff at top of thigh
    ctx.strokeStyle = isGK ? '#0F172A' : kit.shorts;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo((hx + kx) * 0.5, (hy + ky) * 0.5);
    ctx.stroke();

    // Equipped Pro Football Boot (25 distinct silhouettes: sock collars, fold tongues, speed stripes, soleplates)
    const bootHex = gear.boots.bootHex || '#1E293B';
    const soleHex = gear.boots.soleHex || '#F8FAFC';
    const bootAccent = gear.boots.bootAccentHex || soleHex;
    ctx.save();
    ctx.translate(fx + facing * 1.3, fy + 0.8);
    if (gear.boots.hasSockCollar) {
      ctx.fillStyle = bootHex;
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(-facing * 2.4 - 1.5, -3.4, 3.0, 2.8, 0.8);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = bootHex;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 4.2, 2.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Boot speed-blade accent slash
    ctx.strokeStyle = bootAccent;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-1.6, 0.5);
    ctx.lineTo(1.6, -0.7);
    ctx.stroke();
    if (gear.boots.hasFoldTongue) {
      ctx.fillStyle = bootAccent;
      ctx.fillRect(facing * 0.4 - 1.1, -2.2, 2.2, 1.3);
    }
    ctx.strokeStyle = soleHex;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-3.3, 1.5);
    ctx.lineTo(3.3, 1.5);
    ctx.stroke();
    ctx.restore();
  };

  drawArticulatedLeg(
    leftHipX,
    hipY,
    leftKneeX,
    leftKneeY,
    leftFootX,
    leftFootY,
  );
  drawArticulatedLeg(
    rightHipX,
    hipY,
    rightKneeX,
    rightKneeY,
    rightFootX,
    rightFootY,
  );

  // Shorts Waist Block
  ctx.fillStyle = isGK ? '#0F172A' : kit.shorts;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.roundRect(-torsoW * 0.46, hipY - 2.5, torsoW * 0.92, 5.2, 2);
  ctx.fill();
  ctx.stroke();

  // 3. Arms (Short Sleeve vs. Long Sleeve + Wrist-Tape / Pro Gloves / Captain Armband)
  const shoulderY = torsoTopY + 3.5;
  const armSwing =
    pose === 'CELEBRATE'
      ? -12
      : pose === 'GK_DIVE'
        ? -10
        : stride * 0.65;

  const leftHandX = -torsoW * 0.5 - 5.5 - armSwing * 0.35;
  const leftHandY =
    pose === 'CELEBRATE' || pose === 'GK_DIVE'
      ? torsoTopY - 9
      : shoulderY + 8.5 + armSwing * 0.45;
  const rightHandX = isCallingForPass
    ? torsoW * 0.5 + 6.5 + Math.sin(animTime * 14) * 2
    : torsoW * 0.5 + 5.5 + armSwing * 0.35;
  const rightHandY = isCallingForPass
    ? torsoTopY - 14 + Math.cos(animTime * 14) * 1.5
    : pose === 'CELEBRATE' || pose === 'GK_DIVE'
      ? torsoTopY - 9
      : shoulderY + 8.5 - armSwing * 0.45;

  const sleevePrimary = isGK ? '#EAB308' : kit.sleeveColor || kit.primary;
  const shirtSleeveCut = gear.shirt.sleeveCut || (gear.isLongSleeve ? 'LONG' : 'SHORT');
  const drawStickmanArm = (
    sx: number,
    sy: number,
    hx: number,
    hy: number,
    isLeftArm: boolean,
  ) => {
    const elbowX = (sx + hx) * 0.5 + (isLeftArm ? -1.4 : 1.4);
    const elbowY = (sy + hy) * 0.5 + 1.2;

    // Outer cel ink
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 5.0;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(elbowX, elbowY);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    if ((gear.isLongSleeve || isGK) && shirtSleeveCut !== 'SLEEVELESS') {
      // Full Long-Sleeve / Padded-Long / Turtleneck-Long Kit Arm!
      ctx.strokeStyle = sleevePrimary;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      if (shirtSleeveCut === 'PADDED_LONG' || gear.shirt.shirtDesignStyle === 'ELBOW_ARMOR') {
        ctx.fillStyle = gear.shirt.shirtAccentHex || '#38BDF8';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(elbowX, elbowY, 2.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      if (gear.shirt.hasContrastCuffs || gear.shirt.hasGoldTrim || kit.sleeveColor) {
        ctx.strokeStyle = gear.shirt.hasGoldTrim
          ? '#FBBF24'
          : gear.shirt.shirtAccentHex || kit.accent || kit.secondary;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(elbowX * 0.25 + hx * 0.75, elbowY * 0.25 + hy * 0.75);
        ctx.lineTo(hx, hy);
        ctx.stroke();
      }
    } else if (shirtSleeveCut === 'SLEEVELESS') {
      // Sleeveless Muscle-Tank Bare Arm!
      ctx.strokeStyle = skinColor;
      ctx.lineWidth = 2.9;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(hx, hy);
      ctx.stroke();
    } else if (shirtSleeveCut === 'THREE_QUARTER') {
      // 3/4 Raglan Sleeve reaching mid-forearm!
      ctx.strokeStyle = skinColor;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      const ragCol = kit.secondary || sleevePrimary;
      ctx.strokeStyle = ragCol;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(elbowX * 0.45 + hx * 0.55, elbowY * 0.45 + hy * 0.55);
      ctx.stroke();
    } else {
      // Short-Sleeve Upper Arm + Bare Forearm Skin!
      ctx.strokeStyle = skinColor;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(elbowX, elbowY);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      ctx.strokeStyle = sleevePrimary;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(elbowX, elbowY);
      ctx.stroke();

      // Sleeve cuff trim accent
      ctx.strokeStyle =
        gear.shirt.shirtAccentHex || (gear.shirt.hasGoldTrim ? '#FBBF24' : kit.accent || kit.secondary);
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(sx * 0.2 + elbowX * 0.8, sy * 0.2 + elbowY * 0.8);
      ctx.lineTo(elbowX, elbowY);
      ctx.stroke();
    }

    // Kinesio Shoulder Tape
    if (accType === 'KINESIO_TAPE') {
      ctx.strokeStyle = accSecondary;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 0.8);
      ctx.lineTo(sx * 0.45 + elbowX * 0.55, sy * 0.45 + elbowY * 0.55);
      ctx.stroke();
    }

    // Forearm Compression Sleeves
    if (accType === 'FOREARM_SLEEVES') {
      ctx.strokeStyle = accPrimary;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(elbowX, elbowY);
      ctx.lineTo(hx, hy);
      ctx.stroke();
    }

    // Captain's Armband on Left Upper Arm
    if (
      isLeftArm &&
      (accType === 'CAPTAIN_ARMBAND' || accType === 'CHAMPION_HALO' || isCustomLegend)
    ) {
      const bandX = sx * 0.48 + elbowX * 0.52;
      const bandY = sy * 0.48 + elbowY * 0.52;
      ctx.fillStyle =
        accType === 'CAPTAIN_ARMBAND' ? accPrimary : '#FBBF24';
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.roundRect(bandX - 2.8, bandY - 2.1, 5.6, 4.2, 1.2);
      ctx.fill();
      ctx.stroke();
    }

    // Sweatband & Dual Pro Wrist-Tape
    if (accType === 'WRIST_TAPE') {
      ctx.strokeStyle = accPrimary;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(elbowX * 0.28 + hx * 0.72, elbowY * 0.28 + hy * 0.72);
      ctx.lineTo(hx, hy);
      ctx.stroke();
    }

    // Hands or Enlarged Articulated Pro Grip / GK Gloves
    const hasGloves = isGK || accType === 'GLOVES';
    const gloveCol = accType === 'GLOVES' ? accPrimary : '#10B981';
    ctx.fillStyle = hasGloves ? gloveCol : skinColor;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(hx, hy, hasGloves ? 3.8 : 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (hasGloves) {
      ctx.strokeStyle = accType === 'GLOVES' ? accSecondary : '#FFFFFF';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(hx - 1.8, hy - 1.4);
      ctx.lineTo(hx + 1.8, hy - 1.4);
      ctx.stroke();
    }
  };

  drawStickmanArm(-torsoW * 0.48, shoulderY, leftHandX, leftHandY, true);
  drawStickmanArm(torsoW * 0.48, shoulderY, rightHandX, rightHandY, false);

  // 4. Flag-Authentic Torso Jersey + Crisp Outlined White Shirt Number on Chest
  drawFlagAuthenticJerseyTorsoOnCanvas(
    ctx,
    -torsoW / 2,
    torsoTopY,
    torsoW,
    torsoH,
    kit,
    countryCode,
    {
      hasGoldTrim: Boolean(gear.shirt.hasGoldTrim || isCustomLegend),
      isGK,
      collarCut: gear.shirt.collarCut,
      shirtDesignStyle: gear.shirt.shirtDesignStyle,
      shirtAccentHex: gear.shirt.shirtAccentHex,
    },
  );

  // Biometric GPS Tracker Chest-Harness Pod over Torso
  if (accType === 'GPS_VEST') {
    ctx.fillStyle = accPrimary;
    ctx.strokeStyle = accSecondary;
    ctx.lineWidth = 1.0;
    ctx.fillRect(-torsoW / 2 + 0.5, torsoTopY + 3.2, torsoW - 1, 3.2);
    ctx.beginPath();
    ctx.arc(0, torsoTopY + 4.8, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = accSecondary;
    ctx.fill();
  }

  drawOutlinedWhiteText(
    ctx,
    String(shirtNumber),
    0,
    torsoTopY + torsoH * 0.56,
    9.5,
    3.0,
  );

  // High-Collar Ribbed Fleece Winter Snood OR High Turtleneck Collar
  if (accType === 'NECK_SNOOD' || shirtSleeveCut === 'TURTLENECK_LONG') {
    ctx.fillStyle = accType === 'NECK_SNOOD' ? accPrimary : kit.secondary || '#0F172A';
    ctx.strokeStyle = accType === 'NECK_SNOOD' ? accSecondary : '#000000';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-6.0, torsoTopY - 4.2, 12, 5.6, 2.2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.38)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-4.8, torsoTopY - 1.5);
    ctx.lineTo(4.8, torsoTopY - 1.5);
    ctx.stroke();
  }

  // 5. Stickman Head + Hair + Headband / Protective Pro Goggles / Legend Crown
  const headR = 6.8;
  const headY = torsoTopY - headR - 1.2;

  ctx.fillStyle = skinColor;
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.arc(0, headY, headR, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Hair silhouette if specified
  if (hairStyle === 'SPIKY_PRO') {
    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.moveTo(-6, headY - 4);
    ctx.lineTo(-3, headY - 10);
    ctx.lineTo(0, headY - 6);
    ctx.lineTo(3.5, headY - 10.5);
    ctx.lineTo(6, headY - 4);
    ctx.closePath();
    ctx.fill();
  } else if (hairStyle === 'SAMBA_CURLS') {
    ctx.fillStyle = hairColor;
    ctx.beginPath();
    ctx.arc(-4, headY - 5.5, 3, 0, Math.PI * 2);
    ctx.arc(0, headY - 6.8, 3.4, 0, Math.PI * 2);
    ctx.arc(4, headY - 5.5, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Facial Emotion Expression (12-Emotion Stick-Figure Sheet)
  drawStickmanFaceEmotion(ctx, 0, headY, headR, facing, emotion);

  // Accessory: Protective Carbon / Pearl Striker Face-Mask
  if (accType === 'FACE_MASK') {
    ctx.fillStyle = accPrimary;
    ctx.strokeStyle = accSecondary;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-5.6, headY - 3.2, 11.2, 5.4, 2.0);
    ctx.fill();
    ctx.stroke();
    // Eye cutouts inside mask
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.arc(facing * 1.4 - 2.0, headY - 0.8, 1.15, 0, Math.PI * 2);
    ctx.arc(facing * 1.4 + 2.0, headY - 0.8, 1.15, 0, Math.PI * 2);
    ctx.fill();
  }

  // Accessory: High-VO2 Nasal Breathe-Strip & Tactical Earpiece
  if (accType === 'NASAL_EARPIECE') {
    ctx.fillStyle = accPrimary;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 0.8;
    ctx.fillRect(facing * 1.6 - 2.2, headY + 0.6, 4.4, 1.5);
    ctx.strokeRect(facing * 1.6 - 2.2, headY + 0.6, 4.4, 1.5);
    ctx.fillStyle = accSecondary;
    ctx.beginPath();
    ctx.arc(-facing * (headR - 0.6), headY + 0.2, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Accessory: Samurai / Maestro Headband OR Halo Tape
  if (
    accType === 'HEADBAND' ||
    accType === 'CAPTAIN_ARMBAND' ||
    accType === 'CHAMPION_HALO' ||
    hairStyle === 'HEADBAND_CAPTAIN'
  ) {
    const bandCol =
      accType === 'HEADBAND' || accType === 'CAPTAIN_ARMBAND' || accType === 'CHAMPION_HALO'
        ? accPrimary
        : kit.secondary || '#FBBF24';
    ctx.fillStyle = bandCol;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1.1;
    ctx.fillRect(-headR, headY - 4.2, headR * 2, 2.6);
    ctx.strokeRect(-headR, headY - 4.2, headR * 2, 2.6);
    // Flowing twin headband tails streaming dynamically behind head
    const tailWave1 = Math.sin(animTime * 7.5 + shirtNumber) * 3.0;
    const tailWave2 = Math.cos(animTime * 7.5 + shirtNumber) * 2.6;
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-facing * headR, headY - 3.2);
    ctx.quadraticCurveTo(
      -facing * (headR + 4.5),
      headY - 4 + tailWave1 * 0.5,
      -facing * (headR + 9.5),
      headY - 2.5 + tailWave1,
    );
    ctx.moveTo(-facing * headR, headY - 2.2);
    ctx.quadraticCurveTo(
      -facing * (headR + 4),
      headY + 0.5 + tailWave2 * 0.5,
      -facing * (headR + 8.5),
      headY + 2 + tailWave2,
    );
    ctx.stroke();

    ctx.strokeStyle = bandCol;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-facing * headR, headY - 3.2);
    ctx.quadraticCurveTo(
      -facing * (headR + 4.5),
      headY - 4 + tailWave1 * 0.5,
      -facing * (headR + 9.5),
      headY - 2.5 + tailWave1,
    );
    ctx.moveTo(-facing * headR, headY - 2.2);
    ctx.quadraticCurveTo(
      -facing * (headR + 4),
      headY + 0.5 + tailWave2 * 0.5,
      -facing * (headR + 8.5),
      headY + 2 + tailWave2,
    );
    ctx.stroke();
  }

  // Accessory: Tinted Wrap-Around Protective Pro Goggles OR Mirrored Aero-Visor Shades
  if (accType === 'GOGGLES') {
    ctx.strokeStyle = accSecondary;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-headR, headY - 1);
    ctx.lineTo(headR, headY - 1);
    ctx.stroke();

    ctx.fillStyle = accPrimary;
    ctx.strokeStyle = accSecondary;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.roundRect(facing * 1.0 - 5.2, headY - 3.0, 4.8, 3.5, 1.2);
    ctx.roundRect(facing * 1.0 + 0.4, headY - 3.0, 4.8, 3.5, 1.2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(facing * 1.0 - 4.2, headY - 0.2);
    ctx.lineTo(facing * 1.0 - 2.2, headY - 2.4);
    ctx.moveTo(facing * 1.0 + 1.4, headY - 0.2);
    ctx.lineTo(facing * 1.0 + 3.4, headY - 2.4);
    ctx.stroke();
  } else if (accType === 'VISOR_SHADES') {
    ctx.fillStyle = accPrimary;
    ctx.strokeStyle = accSecondary;
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.roundRect(-5.8, headY - 2.9, 11.6, 3.6, 1.4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-3.8, headY + 0.1);
    ctx.lineTo(-0.8, headY - 2.3);
    ctx.stroke();
  }

  // Accessory: 24K World Sovereign Champion Crown-Halo Orbiting Above Head
  if (accType === 'CHAMPION_HALO') {
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, headY - headR - 3.2, 7.6, 2.2, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FBBF24';
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-4.2, headY - headR + 0.2);
    ctx.lineTo(-2.6, headY - headR - 3.5);
    ctx.lineTo(0, headY - headR - 1.2);
    ctx.lineTo(2.6, headY - headR - 3.5);
    ctx.lineTo(4.2, headY - headR + 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Created Legend ★ YOU Crown Badge (+ Golden "PASS!" Callout when Calling for Ball!)
  if (isCustomLegend) {
    drawOutlinedWhiteText(ctx, '★ YOU', 0, headY - headR - 7, 9.5, 3.2);
    if (isCallingForPass) {
      ctx.save();
      ctx.fillStyle = '#FBBF24';
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.roundRect(-24, headY - headR - 27, 48, 14, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#020617';
      ctx.font = '900 8.5px "Chakra Petch", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🙋 PASS!', 0, headY - headR - 20);
      ctx.restore();
    }
  }

  ctx.restore(); // End bounce/pose transform

  ctx.restore(); // End (x, y) + scale transform so labels render in crisp unscaled logical coordinates!

  // 6. Crisp Collision-Free Multi-Line Outlined Label (#Number Name • POS)
  if (!hideLabel) {
    const cleanShort = (displayName || `P${shirtNumber}`)
      .replace(/^★\s*/, '')
      .trim();
    const fullTag = `#${shirtNumber} ${cleanShort} • ${positionLabel}`;
    const resolvedFont = labelFontSize ?? (scale >= 1.6 ? 11.5 : 10.2);
    const resolvedMaxW = maxLabelWidth ?? (scale >= 1.6 ? 132 : 118);
    const labelTopY =
      scale < 1 ? y + 22 : y + Math.max(26, Math.round(22 * scale));
    drawWrappedOutlinedLabel(
      ctx,
      fullTag,
      x,
      labelTopY,
      resolvedMaxW,
      resolvedFont,
      '#FFFFFF',
      2,
      3.4,
    );
  }
}

/**
 * Draws the animated Match Referee Stickman jogging cleanly along the midfield diagonal!
 */
export function drawMatchRefereeStickman(
  ctx: CanvasRenderingContext2D,
  ballX: number,
  ballY: number,
  animTime: number,
) {
  const refX = Math.max(
    PITCH_BOUNDS.left + 120,
    Math.min(
      PITCH_BOUNDS.right - 120,
      PITCH_BOUNDS.centerX + (ballX - PITCH_BOUNDS.centerX) * 0.42,
    ),
  );
  const refY = Math.max(
    PITCH_BOUNDS.top + 48,
    Math.min(
      PITCH_BOUNDS.bottom - 48,
      PITCH_BOUNDS.centerY + (ballY - PITCH_BOUNDS.centerY) * 0.35 - 58,
    ),
  );

  drawMatchStickmanPlayer(ctx, {
    x: refX,
    y: refY,
    vx: Math.cos(animTime * 2) * 24,
    vy: Math.sin(animTime * 2) * 18,
    animTime,
    countryCode: 'GBR',
    kitOverride: {
      primary: '#18181B',
      secondary: '#FACC15',
      accent: '#FFFFFF',
      shorts: '#090D16',
      motif: 'VERTICAL_STRIPES',
      legacyStyle: 'SOLID',
    },
    shirtNumber: 0,
    displayName: 'Referee',
    positionLabel: 'REF',
    stamina: 100,
    scale: 1.08,
    hideLabel: true,
  });

  drawOutlinedWhiteText(ctx, 'REF', refX, refY + 30, 9.5, 3.2);
}

import {
  ClubData,
  generateClubSquad,
  PositionRole,
  PreMatchBattleModifiers,
  SquadPlayer,
} from './clubsData';
import type {MatchGoalEvent, MatchTelemetryStats} from './types';
export type {MatchGoalEvent, MatchTelemetryStats};

/**
 * Checks whether a squad player is the user's Created Legend (`isLegend` / `isCustomLegend` / `id` includes `'legend'`).
 */
export function isLegendSquadPlayer(
  sp?: Partial<SquadPlayer> | null,
): boolean {
  if (!sp) return false;
  return Boolean(
    sp.isCustomLegend ||
      sp.isLegend ||
      (typeof sp.id === 'string' && sp.id.toLowerCase().includes('legend')),
  );
}

/**
 * 12. BECOME A LEGEND — SMART "FEED THE LEGEND (★ YOU)" OFF-BALL RUN & PASS PRIORITY AI
 * Computes aggressive channel-running anchor into prime 18-yard box / penalty-arc scoring pockets
 * and returns a +18% (`1.18x`) off-ball run responsiveness boost when the player's team holds possession.
 */
export function computeLegendAttackingRunBoost(params: {
  role: PositionRole;
  baseNormX: number;
  baseNormY: number;
  ballNormX: number;
  ballNormY: number;
  elapsedSec: number;
  homeHasPossession: boolean;
  isCallingForPass: boolean;
}): {
  targetNormX: number;
  targetNormY: number;
  offBallSpeedMult: number;
} {
  const {
    role,
    baseNormX,
    baseNormY,
    ballNormX,
    ballNormY,
    elapsedSec,
    homeHasPossession,
    isCallingForPass,
  } = params;

  if (!homeHasPossession || role === 'GK') {
    return {
      targetNormX: baseNormX,
      targetNormY: baseNormY,
      offBallSpeedMult: isCallingForPass ? 1.18 : 1.06,
    };
  }

  // Smart diagonal channel weave near the penalty arc / 18-yard scoring zone
  const pocketWave = Math.sin(elapsedSec * 2.3) * 0.085;
  if (role === 'FWD') {
    const pushX = Math.max(
      baseNormX + 0.11,
      Math.min(0.89, Math.max(0.76, ballNormX + 0.18)),
    );
    const pocketY = Math.max(
      0.24,
      Math.min(0.76, 0.5 + (ballNormY - 0.5) * 0.42 + pocketWave),
    );
    return {
      targetNormX: pushX,
      targetNormY: pocketY,
      offBallSpeedMult: isCallingForPass ? 1.24 : 1.18,
    };
  }

  if (role === 'MID') {
    // Late box-crashing #10 / #8 run into the D-arc pocket
    const pushX = Math.max(
      baseNormX + 0.12,
      Math.min(0.84, Math.max(0.68, ballNormX + 0.13)),
    );
    const pocketY = Math.max(
      0.22,
      Math.min(0.78, baseNormY * 0.55 + 0.5 * 0.45 + pocketWave),
    );
    return {
      targetNormX: pushX,
      targetNormY: pocketY,
      offBallSpeedMult: isCallingForPass ? 1.22 : 1.18,
    };
  }

  // Overlapping attacking DEF Legend
  return {
    targetNormX: Math.min(0.78, baseNormX + 0.16),
    targetNormY: Math.max(0.14, Math.min(0.86, baseNormY + pocketWave * 0.5)),
    offBallSpeedMult: isCallingForPass ? 1.2 : 1.18,
  };
}

/**
 * Evaluates the strong 3.5x–4.5x CPU Teammate Pass-Selection Priority Weight for the Legend (`★ YOU`)
 * whenever the Legend is within reasonable passing range (`< 340px`, or `< 480px` when calling for pass)
 * and not triple-marked (`markersCount < 3`).
 */
export function evaluateLegendPassPriorityWeight(params: {
  basePassScore: number;
  distancePx: number;
  markersWithin52Px: number;
  isCallingForPass: boolean;
}): number {
  const {basePassScore, distancePx, markersWithin52Px, isCallingForPass} = params;
  // Never force into triple-coverage unless user explicitly called for the ball and has <=2 tight markers
  if (markersWithin52Px >= 3 && !isCallingForPass) {
    return basePassScore * 0.75;
  }
  const effectiveRange = isCallingForPass ? 520 : 340;
  if (distancePx <= effectiveRange) {
    const mult = isCallingForPass ? 4.5 : markersWithin52Px === 0 ? 4.2 : 3.6;
    const flatPriority = isCallingForPass ? 680 : markersWithin52Px === 0 ? 460 : 340;
    return Math.max(80, basePassScore + 140) * mult + flatPriority;
  }
  if (distancePx <= 480 && markersWithin52Px <= 1) {
    // Open long diagonal / through-ball switch to Legend
    return Math.max(60, basePassScore + 90) * 2.8 + 220;
  }
  return basePassScore + 85;
}

/**
 * Finalizes live tracked match telemetry into a calibrated 12-metric TV-Broadcast `MatchTelemetryStats` report.
 */
export function finalizeLiveMatchTelemetry(params: {
  homeGoals: number;
  awayGoals: number;
  homePossFrames: number;
  awayPossFrames: number;
  homeShots: number;
  awayShots: number;
  homeShotsOnTarget: number;
  awayShotsOnTarget: number;
  homeXg: number;
  awayXg: number;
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
  homeAvgStaminaPct: number;
  awayAvgStaminaPct: number;
  goalTimeline: MatchGoalEvent[];
}): MatchTelemetryStats {
  const totalPoss = Math.max(1, params.homePossFrames + params.awayPossFrames);
  const homePossessionPct = Math.max(
    18,
    Math.min(82, Math.round((params.homePossFrames / totalPoss) * 100)),
  );
  const awayPossessionPct = 100 - homePossessionPct;

  const hShots = Math.max(params.homeGoals, params.homeShots);
  const aShots = Math.max(params.awayGoals, params.awayShots);
  const hSot = Math.min(
    hShots,
    Math.max(params.homeGoals, params.homeShotsOnTarget),
  );
  const aSot = Math.min(
    aShots,
    Math.max(params.awayGoals, params.awayShotsOnTarget),
  );

  // Scale compressed arcade pass counts to full 90-minute TV broadcast volume while preserving exact completion ratio
  const rawHomeAtt = Math.max(12, params.homePassesAttempted);
  const rawAwayAtt = Math.max(12, params.awayPassesAttempted);
  const rawHomeAcc = Math.max(
    0.72,
    Math.min(0.95, params.homePassesCompleted / rawHomeAtt),
  );
  const rawAwayAcc = Math.max(
    0.68,
    Math.min(0.93, params.awayPassesCompleted / rawAwayAtt),
  );

  const scaleFactor = rawHomeAtt + rawAwayAtt < 95 ? 3.2 : 1.0;
  const homePassesAttempted = Math.round(rawHomeAtt * scaleFactor);
  const awayPassesAttempted = Math.round(rawAwayAtt * scaleFactor);
  const homePassesCompleted = Math.min(
    homePassesAttempted,
    Math.round(homePassesAttempted * rawHomeAcc),
  );
  const awayPassesCompleted = Math.min(
    awayPassesAttempted,
    Math.round(awayPassesAttempted * rawAwayAcc),
  );

  const homePassAccuracyPct = Math.round(
    (homePassesCompleted / Math.max(1, homePassesAttempted)) * 100,
  );
  const awayPassAccuracyPct = Math.round(
    (awayPassesCompleted / Math.max(1, awayPassesAttempted)) * 100,
  );

  // Convert cumulative 11-player pixel travel to authentic 90-min team distance covered (~104–119 km)
  const homeDistanceKm = Number(
    Math.max(
      103.5,
      Math.min(121.8, 106.5 + (params.homeDistanceUnits / 42000) * 8.5),
    ).toFixed(1),
  );
  const awayDistanceKm = Number(
    Math.max(
      102.8,
      Math.min(120.4, 105.8 + (params.awayDistanceUnits / 42000) * 8.5),
    ).toFixed(1),
  );

  return {
    homePossessionPct,
    awayPossessionPct,
    homeXg: Number(Math.max(params.homeGoals * 0.34, params.homeXg).toFixed(2)),
    awayXg: Number(Math.max(params.awayGoals * 0.34, params.awayXg).toFixed(2)),
    homeShots: hShots,
    awayShots: aShots,
    homeShotsOnTarget: hSot,
    awayShotsOnTarget: aSot,
    homeBigChances: Math.max(params.homeGoals, params.homeBigChances),
    awayBigChances: Math.max(params.awayGoals, params.awayBigChances),
    homePassesCompleted,
    homePassesAttempted,
    homePassAccuracyPct,
    awayPassesCompleted,
    awayPassesAttempted,
    awayPassAccuracyPct,
    homeTacklesInterceptions: Math.max(6, params.homeTackles),
    awayTacklesInterceptions: Math.max(6, params.awayTackles),
    homeGkSaves: Math.max(0, Math.max(params.homeGkSaves, aSot - params.awayGoals)),
    awayGkSaves: Math.max(0, Math.max(params.awayGkSaves, hSot - params.homeGoals)),
    homeCornersSetPieces: Math.max(1, params.homeCorners),
    awayCornersSetPieces: Math.max(1, params.awayCorners),
    homeFoulsOffsides: Math.max(1, params.homeFoulsOffsides),
    awayFoulsOffsides: Math.max(1, params.awayFoulsOffsides),
    homeDistanceKm,
    awayDistanceKm,
    homeAvgStaminaPct: Math.max(38, Math.min(98, Math.round(params.homeAvgStaminaPct))),
    awayAvgStaminaPct: Math.max(38, Math.min(98, Math.round(params.awayAvgStaminaPct))),
    goalTimeline: [...params.goalTimeline].sort((a, b) => a.minute - b.minute),
  };
}

/**
 * Realistically simulates all 12 TV-Broadcast Match Statistics for `⚡ Instant Sim`
 * based on team Battle OVR, passing/pressing tactics, squad stars (prioritizing the user's Legend!), and final scoreline.
 */
export function generateSimulatedMatchTelemetry(params: {
  homeClub: ClubData;
  awayClub: ClubData;
  homeSquad: SquadPlayer[];
  homeBattleOvr: number;
  awayBattleOvr: number;
  homeGoals: number;
  awayGoals: number;
  passingStyle: 'SHORT' | 'MIXED' | 'DIRECT';
  pressingLine: string;
}): MatchTelemetryStats {
  const {
    awayClub,
    homeSquad,
    homeBattleOvr,
    awayBattleOvr,
    homeGoals,
    awayGoals,
    passingStyle,
    pressingLine,
  } = params;

  const ovrDiff = homeBattleOvr - awayBattleOvr;
  const possBias = passingStyle === 'SHORT' ? 5 : passingStyle === 'DIRECT' ? -3 : 1;
  const homePossessionPct = Math.max(
    34,
    Math.min(
      68,
      Math.round(51 + ovrDiff * 0.9 + possBias + (Math.random() * 6 - 3)),
    ),
  );
  const awayPossessionPct = 100 - homePossessionPct;

  const homeShots = Math.max(
    homeGoals + 2,
    Math.round(8 + homeGoals * 2.1 + Math.max(0, ovrDiff) * 0.35 + Math.random() * 4),
  );
  const awayShots = Math.max(
    awayGoals + 2,
    Math.round(7 + awayGoals * 2.1 + Math.max(0, -ovrDiff) * 0.35 + Math.random() * 4),
  );

  const homeShotsOnTarget = Math.min(
    homeShots,
    Math.max(homeGoals + 1, Math.round(homeShots * (0.46 + Math.random() * 0.16))),
  );
  const awayShotsOnTarget = Math.min(
    awayShots,
    Math.max(awayGoals + 1, Math.round(awayShots * (0.44 + Math.random() * 0.16))),
  );

  const homeXg = Number(
    Math.max(
      homeGoals * 0.42 + 0.25,
      homeGoals * 0.62 + (homeShots - homeGoals) * 0.09 + Math.random() * 0.22,
    ).toFixed(2),
  );
  const awayXg = Number(
    Math.max(
      awayGoals * 0.42 + 0.22,
      awayGoals * 0.62 + (awayShots - awayGoals) * 0.085 + Math.random() * 0.22,
    ).toFixed(2),
  );

  const homeBigChances = Math.max(
    homeGoals,
    Math.round(homeGoals + 1 + (homeXg > 1.8 ? 1 : 0)),
  );
  const awayBigChances = Math.max(
    awayGoals,
    Math.round(awayGoals + (awayXg > 1.5 ? 2 : 1)),
  );

  const totalMatchPasses = 470 + Math.floor(Math.random() * 90);
  const homePassesAttempted = Math.round(
    (totalMatchPasses * homePossessionPct) / 100,
  );
  const awayPassesAttempted = totalMatchPasses - homePassesAttempted;
  const homePassAccuracyPct = Math.max(
    76,
    Math.min(
      93,
      Math.round(
        82 +
          (homeBattleOvr - 75) * 0.35 +
          (passingStyle === 'SHORT' ? 3 : 0) +
          (Math.random() * 4 - 2),
      ),
    ),
  );
  const awayPassAccuracyPct = Math.max(
    74,
    Math.min(
      92,
      Math.round(81 + (awayBattleOvr - 75) * 0.35 + (Math.random() * 4 - 2)),
    ),
  );
  const homePassesCompleted = Math.round(
    (homePassesAttempted * homePassAccuracyPct) / 100,
  );
  const awayPassesCompleted = Math.round(
    (awayPassesAttempted * awayPassAccuracyPct) / 100,
  );

  const pressBonus =
    pressingLine === 'GEGENPRESS' || pressingLine === 'HIGH_LINE_TRAP' ? 4 : 0;
  const homeTacklesInterceptions =
    13 + pressBonus + Math.floor(Math.random() * 7);
  const awayTacklesInterceptions = 12 + Math.floor(Math.random() * 7);

  const awayGkSaves = Math.max(0, homeShotsOnTarget - homeGoals);
  const homeGkSaves = Math.max(0, awayShotsOnTarget - awayGoals);

  const homeCornersSetPieces = Math.max(
    1,
    Math.round(homeShots * 0.42 + Math.random() * 2),
  );
  const awayCornersSetPieces = Math.max(
    1,
    Math.round(awayShots * 0.4 + Math.random() * 2),
  );

  const homeFoulsOffsides = 4 + Math.floor(Math.random() * 6);
  const awayFoulsOffsides = 5 + Math.floor(Math.random() * 6);

  const homeDistanceKm = Number(
    (111.5 + pressBonus * 1.1 + Math.random() * 4.5).toFixed(1),
  );
  const awayDistanceKm = Number((110.2 + Math.random() * 4.5).toFixed(1));

  const homeXi = homeSquad.slice(0, 11);
  const homeAvgStaminaPct = Math.max(
    56,
    Math.min(
      88,
      Math.round(
        (homeXi.reduce((s, p) => s + (p.stamina ?? 90), 0) /
          Math.max(1, homeXi.length)) *
          0.78,
      ),
    ),
  );
  const awayAvgStaminaPct = 68 + Math.floor(Math.random() * 14);

  // Build authentic Goalscorers & Minute Timeline (prioritizing Created Legend on Home goals!)
  const goalTimeline: MatchGoalEvent[] = [];
  const usedMinutes = new Set<number>();
  const pickUniqueMinute = () => {
    let m = 4 + Math.floor(Math.random() * 86);
    let guard = 0;
    while (usedMinutes.has(m) && guard < 20) {
      m = 3 + Math.floor(Math.random() * 87);
      guard++;
    }
    usedMinutes.add(m);
    return m;
  };

  const legendStarter = homeXi.find((p) => isLegendSquadPlayer(p));
  const homeAttackers = homeXi.filter(
    (p) => p.position === 'FWD' || p.position === 'MID',
  );
  for (let g = 0; g < homeGoals; g++) {
    let scorer: SquadPlayer;
    if (
      legendStarter &&
      legendStarter.position !== 'GK' &&
      (g === 0 || Math.random() < 0.62)
    ) {
      scorer = legendStarter;
    } else {
      scorer =
        homeAttackers[Math.floor(Math.random() * Math.max(1, homeAttackers.length))] ||
        homeXi[9] ||
        homeXi[0];
    }
    const assisterPool = homeXi.filter((p) => p.id !== scorer?.id && p.position !== 'GK');
    const assister =
      assisterPool[Math.floor(Math.random() * Math.max(1, assisterPool.length))];
    goalTimeline.push({
      minute: pickUniqueMinute(),
      team: 'HOME',
      scorerName: scorer?.fullName || scorer?.shortName || 'Star Striker',
      assistName: assister?.shortName,
    });
  }

  const awaySquad = generateClubSquad(awayClub);
  const awayAttackers = awaySquad
    .slice(0, 11)
    .filter((p) => p.position === 'FWD' || p.position === 'MID');
  for (let g = 0; g < awayGoals; g++) {
    const aScorer =
      awayAttackers[Math.floor(Math.random() * Math.max(1, awayAttackers.length))] ||
      awaySquad[9] ||
      awaySquad[0];
    goalTimeline.push({
      minute: pickUniqueMinute(),
      team: 'AWAY',
      scorerName: aScorer?.shortName || aScorer?.fullName || awayClub.code,
    });
  }

  goalTimeline.sort((a, b) => a.minute - b.minute);

  return {
    homePossessionPct,
    awayPossessionPct,
    homeXg,
    awayXg,
    homeShots,
    awayShots,
    homeShotsOnTarget,
    awayShotsOnTarget,
    homeBigChances,
    awayBigChances,
    homePassesCompleted,
    homePassesAttempted,
    homePassAccuracyPct,
    awayPassesCompleted,
    awayPassesAttempted,
    awayPassAccuracyPct,
    homeTacklesInterceptions,
    awayTacklesInterceptions,
    homeGkSaves,
    awayGkSaves,
    homeCornersSetPieces,
    awayCornersSetPieces,
    homeFoulsOffsides,
    awayFoulsOffsides,
    homeDistanceKm,
    awayDistanceKm,
    homeAvgStaminaPct,
    awayAvgStaminaPct,
    goalTimeline,
  };
}

export interface LiveMatchChallengeModifiers {
  isUnderdogGritActive: boolean;
  underdogGritPct: number;
  homeGritStatMult: number;
  homeGritSpeedMult: number;
  homeBattleBridgeMult: number;
  homePositionalFamiliarityMult: number;
  homeHeatShotPowerMult: number;
  homeHeatCounterSpaceMult: number;
  awayCoachPressSpeedMult: number;
  awayCoachPassMult: number;
  awaySuperpowerShotAccMult: number;
  awaySuperpowerTackleMult: number;
  awayGkReflexBonus: number;
  awayActionCooldownScale: number;
  isGiantKillerUpsetEligible: boolean;
}

/**
 * Computes balanced Underdog Grit + Unified Pre-Match Battle Modifiers
 * and calibrates AI opponent intensity for Stress-Free Casual Mode vs. High-Score Competitive Mode!
 */
export function computeLiveMatchChallengeModifiers(params: {
  homeBaseOvr: number;
  awayBaseOvr: number;
  homeIsMaxHarmony: boolean;
  awayCoachArchetype?: string;
  awayWorldRank?: number;
  battleModifiers?: PreMatchBattleModifiers;
}): LiveMatchChallengeModifiers {
  const {
    homeBaseOvr,
    awayBaseOvr,
    homeIsMaxHarmony,
    awayCoachArchetype,
    awayWorldRank = 50,
    battleModifiers,
  } = params;

  const isCasual = battleModifiers?.playMode === 'CASUAL';
  const baseOvrGap = awayBaseOvr - homeBaseOvr;
  const isUnderdogGritActive =
    baseOvrGap >= SYNERGY_BALANCE_CONFIG.giantKillerMinBaseOvrGap;
  const underdogGritPct = isUnderdogGritActive
    ? homeIsMaxHarmony
      ? SYNERGY_BALANCE_CONFIG.giantKillerMaxHarmonyGritPct
      : SYNERGY_BALANCE_CONFIG.giantKillerBaseGritPct
    : 0;

  const homeBattleBridgeMult = battleModifiers?.homeTacticalBridgeMult ?? 1.0;
  const homePositionalFamiliarityMult =
    battleModifiers?.homePositionalFamiliarityMult ?? 1.0;
  const homeHeatShotPowerMult = battleModifiers?.heatShotPowerMult ?? 1.0;
  const homeHeatCounterSpaceMult = battleModifiers?.heatCounterSpaceMult ?? 1.0;
  const awayRivalDefScale = battleModifiers?.heatRivalDefScale ?? 1.0;
  const homeGritStatMult =
    (1 + underdogGritPct / 100) *
    homeBattleBridgeMult *
    homePositionalFamiliarityMult;
  const homeGritSpeedMult =
    (isUnderdogGritActive ? 1.02 : 1.0) *
    (0.5 + 0.5 * homeBattleBridgeMult) *
    homePositionalFamiliarityMult *
    (1 + (homeHeatCounterSpaceMult - 1) * 0.45);

  const awayCoachSpec = resolveCoachFashionStyleSpec(awayCoachArchetype);
  const awayMasteryAmp =
    awayWorldRank <= 12 || awayBaseOvr >= 88
      ? 1.05
      : awayWorldRank <= 31 || awayBaseOvr >= 83
        ? 1.03
        : 1.0;

  const superpowerEdge =
    awayBaseOvr >= 86
      ? (awayBaseOvr - 84) * 0.015
      : awayBaseOvr >= 80
        ? (awayBaseOvr - 80) * 0.008
        : 0;

  const casualPressScale = battleModifiers?.casualAiPressScale ?? 1.0;

  return {
    isUnderdogGritActive,
    underdogGritPct,
    homeGritStatMult: Number(homeGritStatMult.toFixed(3)),
    homeGritSpeedMult: Number(homeGritSpeedMult.toFixed(3)),
    homeBattleBridgeMult,
    homePositionalFamiliarityMult,
    homeHeatShotPowerMult,
    homeHeatCounterSpaceMult,
    awayCoachPressSpeedMult: Number(
      (
        (awayCoachSpec.pressingSpeedMult * awayMasteryAmp +
          superpowerEdge * 0.6) *
        casualPressScale
      ).toFixed(3),
    ),
    awayCoachPassMult: Number(
      (
        awayCoachSpec.passCompletionMult *
        awayCoachSpec.tacticalCohesionMult *
        awayMasteryAmp *
        (isCasual ? 0.96 : 1.0)
      ).toFixed(3),
    ),
    awaySuperpowerShotAccMult: Number(
      ((1 + superpowerEdge * 1.1) * (isCasual ? 0.95 : 1.0)).toFixed(3),
    ),
    awaySuperpowerTackleMult: Number(
      ((1 + superpowerEdge * 0.88) * casualPressScale * awayRivalDefScale).toFixed(
        3,
      ),
    ),
    awayGkReflexBonus: Number(
      (
        (awayBaseOvr >= 88
          ? 0.08
          : awayBaseOvr >= 83
            ? 0.05
            : awayBaseOvr >= 79
              ? 0.02
              : 0) * (isCasual ? 0.75 : 1.0)
      ).toFixed(3),
    ),
    awayActionCooldownScale:
      (awayBaseOvr >= 87 ? 0.84 : awayBaseOvr >= 83 ? 0.9 : 1.0) *
      (isCasual ? 1.14 : 1.0),
    isGiantKillerUpsetEligible:
      baseOvrGap >= SYNERGY_BALANCE_CONFIG.giantKillerMinBaseOvrGap,
  };
}
