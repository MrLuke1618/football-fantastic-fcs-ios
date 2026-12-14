export type StickmanEmotionId =
  | 'FOCUSED'
  | 'ECSTATIC'
  | 'FURIOUS'
  | 'SHOCKED'
  | 'EXHAUSTED'
  | 'INJURED'
  | 'SMUG'
  | 'HEARTBROKEN'
  | 'HYPED'
  | 'PANIC'
  | 'COOL_SHADES'
  | 'DETERMINED';

export interface StickmanEmotionSpec {
  id: StickmanEmotionId;
  icon: string;
  label: string;
  contextNote: string;
}

export const STICKMAN_EMOTION_SHEET: Record<StickmanEmotionId, StickmanEmotionSpec> = {
  FOCUSED: { id: 'FOCUSED', icon: '😐', label: 'Focused', contextNote: 'Standard match focus' },
  ECSTATIC: { id: 'ECSTATIC', icon: '😄', label: 'Ecstatic', contextNote: 'Goal celebration / Trophy' },
  FURIOUS: { id: 'FURIOUS', icon: '😡', label: 'Furious', contextNote: 'Yellow card / Player beef / Ratio war' },
  SHOCKED: { id: 'SHOCKED', icon: '😱', label: 'Shocked', contextNote: 'VAR drama / Crowd chaos / Flare' },
  EXHAUSTED: { id: 'EXHAUSTED', icon: '🥵', label: 'Exhausted', contextNote: 'Low stamina (<40%)' },
  INJURED: { id: 'INJURED', icon: '🤕', label: 'Injured', contextNote: 'Playing with knock / injury' },
  SMUG: { id: 'SMUG', icon: '😏', label: 'Smug', contextNote: 'Viral nutmeg / Spicy clapback' },
  HEARTBROKEN: { id: 'HEARTBROKEN', icon: '😢', label: 'Heartbroken', contextNote: 'Dropped to bench / Defeat' },
  HYPED: { id: 'HYPED', icon: '🤩', label: 'Hyped', contextNote: 'Heat talk / Sprint boost' },
  PANIC: { id: 'PANIC', icon: '😰', label: 'Panic', contextNote: 'Penalty pressure / Mutiny' },
  COOL_SHADES: { id: 'COOL_SHADES', icon: '😎', label: 'Cool Shades', contextNote: 'Legend swagger / Why Always Me' },
  DETERMINED: { id: 'DETERMINED', icon: '😤', label: 'Determined', contextNote: 'Solo grind / Underdog siege' },
};

/**
 * Renders crisp, clean facial expressions directly on the stick-figure's head.
 */
export function drawStickmanFaceEmotion(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  headR: number,
  facing: 1 | -1,
  emotion: StickmanEmotionId = 'FOCUSED',
): void {
  const ox = cx + facing * (headR * 0.22);
  const eyeY = cy - headR * 0.1;
  const eyeSep = headR * 0.28;
  const lx = ox - eyeSep;
  const rx = ox + eyeSep;
  const mouthY = cy + headR * 0.36;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#0f172a';
  ctx.fillStyle = '#0f172a';

  switch (emotion) {
    case 'ECSTATIC': {
      // Happy ^ ^ eyes + wide beaming smile
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(lx, eyeY + 0.6, 1.3, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(rx, eyeY + 0.6, 1.3, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ox, mouthY - 0.5, 2.3, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }
    case 'FURIOUS': {
      // Angled V-brows + fierce eyes + gritted teeth
      ctx.lineWidth = 1.35;
      ctx.beginPath();
      ctx.moveTo(lx - 1.3, eyeY - 2.1);
      ctx.lineTo(lx + 1.2, eyeY - 0.9);
      ctx.moveTo(rx + 1.3, eyeY - 2.1);
      ctx.lineTo(rx - 1.2, eyeY - 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx, eyeY, 0.95, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 0.95, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ox - 2.1, mouthY - 0.8, 4.2, 1.7);
      ctx.lineWidth = 0.95;
      ctx.strokeRect(ox - 2.1, mouthY - 0.8, 4.2, 1.7);
      break;
    }
    case 'SHOCKED': {
      // Wide white eyes + open O mouth
      ctx.fillStyle = '#ffffff';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(lx, eyeY, 1.45, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 1.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(lx, eyeY, 0.55, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(ox, mouthY + 0.3, 1.3, 1.7, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'EXHAUSTED': {
      // Half-shut eyes + wavy panting mouth + tiny sweat drop
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(lx - 1.2, eyeY);
      ctx.lineTo(lx + 1.1, eyeY + 0.3);
      ctx.moveTo(rx - 1.1, eyeY + 0.3);
      ctx.lineTo(rx + 1.2, eyeY);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ox - 1.9, mouthY + 0.2);
      ctx.quadraticCurveTo(ox - 0.8, mouthY - 0.8, ox, mouthY + 0.2);
      ctx.quadraticCurveTo(ox + 0.8, mouthY + 1.2, ox + 1.9, mouthY + 0.2);
      ctx.stroke();
      // Tiny sweat drop on temple
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(cx - facing * (headR * 0.58), cy - headR * 0.25, 1.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'INJURED': {
      // X_X eyes + grimace
      ctx.lineWidth = 1.2;
      const drawX = (ex: number, ey: number) => {
        ctx.beginPath();
        ctx.moveTo(ex - 1.0, ey - 1.0);
        ctx.lineTo(ex + 1.0, ey + 1.0);
        ctx.moveTo(ex + 1.0, ey - 1.0);
        ctx.lineTo(ex - 1.0, ey + 1.0);
        ctx.stroke();
      };
      drawX(lx, eyeY);
      drawX(rx, eyeY);
      ctx.beginPath();
      ctx.arc(ox, mouthY + 1.2, 1.8, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      break;
    }
    case 'SMUG': {
      // Half-lidded eyes + side smirk
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(lx - 1.2, eyeY - 0.5);
      ctx.lineTo(lx + 1.2, eyeY - 0.5);
      ctx.moveTo(rx - 1.2, eyeY - 0.5);
      ctx.lineTo(rx + 1.2, eyeY - 0.5);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx, eyeY + 0.2, 0.75, 0, Math.PI * 2);
      ctx.arc(rx, eyeY + 0.2, 0.75, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ox - 1.3, mouthY + 0.3);
      ctx.quadraticCurveTo(ox + 0.6, mouthY + 0.7, ox + 2.0, mouthY - 0.6);
      ctx.stroke();
      break;
    }
    case 'HEARTBROKEN': {
      // Sad brows + frown
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(lx - 1.2, eyeY - 1.1);
      ctx.lineTo(lx + 1.1, eyeY - 2.0);
      ctx.moveTo(rx - 1.1, eyeY - 2.0);
      ctx.lineTo(rx + 1.2, eyeY - 1.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx, eyeY, 0.9, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox, mouthY + 1.4, 1.8, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
      break;
    }
    case 'HYPED': {
      // Bright amber star eyes + cheer smile
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(lx, eyeY, 1.35, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 0.85;
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(ox, mouthY - 0.3, 1.9, 0, Math.PI);
      ctx.fill();
      break;
    }
    case 'PANIC': {
      // Jittery eyes + zigzag mouth
      ctx.fillStyle = '#ffffff';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(lx, eyeY, 1.35, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(lx + 0.3, eyeY, 0.5, 0, Math.PI * 2);
      ctx.arc(rx - 0.3, eyeY, 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ox - 2.0, mouthY + 0.4);
      ctx.lineTo(ox - 0.7, mouthY - 0.4);
      ctx.lineTo(ox + 0.7, mouthY + 0.4);
      ctx.lineTo(ox + 2.0, mouthY - 0.4);
      ctx.stroke();
      break;
    }
    case 'COOL_SHADES': {
      // Sleek dark sunglasses + cool grin
      ctx.fillStyle = '#020617';
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 0.8;
      ctx.fillRect(lx - 1.7, eyeY - 1.2, 3.1, 2.2);
      ctx.fillRect(rx - 1.4, eyeY - 1.2, 3.1, 2.2);
      ctx.beginPath();
      ctx.moveTo(lx + 1.4, eyeY - 0.4);
      ctx.lineTo(rx - 1.4, eyeY - 0.4);
      ctx.stroke();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(ox, mouthY - 0.2, 1.6, 0.15, Math.PI - 0.15);
      ctx.stroke();
      break;
    }
    case 'DETERMINED': {
      // Determined brows + tight mouth
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(lx - 1.1, eyeY - 1.8);
      ctx.lineTo(lx + 1.1, eyeY - 1.1);
      ctx.moveTo(rx + 1.1, eyeY - 1.8);
      ctx.lineTo(rx - 1.1, eyeY - 1.1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx, eyeY, 1.0, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(ox - 1.6, mouthY);
      ctx.lineTo(ox + 1.6, mouthY);
      ctx.stroke();
      break;
    }
    case 'FOCUSED':
    default: {
      // Crisp eyes + subtle confident mouth
      ctx.beginPath();
      ctx.arc(lx, eyeY, 1.0, 0, Math.PI * 2);
      ctx.arc(rx, eyeY, 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(ox - 1.3, mouthY);
      ctx.lineTo(ox + 1.3, mouthY - 0.2);
      ctx.stroke();
      break;
    }
  }

  ctx.restore();
}
