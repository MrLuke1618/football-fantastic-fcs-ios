(function () {
  'use strict';

  function drawStickman(ctx, x, y, jersey, trim, phase, pose) {
    ctx.save();
    ctx.translate(x, y);

    // Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 24, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    const legSwing = pose === 'dance' ? Math.sin(phase * 2) * 8 : Math.sin(phase) * 7;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3, 8);
    ctx.lineTo(-5 - legSwing, 23);
    ctx.moveTo(3, 8);
    ctx.lineTo(5 + legSwing, 23);
    ctx.stroke();

    // Jersey Torso
    ctx.fillStyle = jersey;
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-7, -10, 14, 19, 4);
    ctx.fill();
    ctx.stroke();

    // Arms
    const armLift = pose === 'dance' ? -10 - Math.abs(Math.cos(phase * 2)) * 9 : Math.cos(phase) * 5;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-7, -6);
    ctx.lineTo(-14, armLift);
    ctx.moveTo(7, -6);
    ctx.lineTo(14, pose === 'dance' ? armLift : -armLift);
    ctx.stroke();

    // Head
    ctx.fillStyle = '#fde68a';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -17, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function initPitch() {
    const canvas = document.getElementById('stadium-pitch-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const statusEl = document.getElementById('pitch-status-text');
    const guideEl = document.getElementById('console-guide-text');
    let mode = 'freekick';
    let t = 0;

    const statusMap = {
      freekick: '⚡ Curl Free Kick: Top-bins curve over a 4-man wall!',
      dance: '💃 50/50 Jukebox Dance: 100 Goal Celebrations & 20 Anthems!',
      tactics: '📋 Cycle Tactics: 4-3-3 Juego de Posición • 32 Systems Active!',
    };

    document.querySelectorAll('[data-pitch-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-pitch-mode');
        document.querySelectorAll('[data-pitch-mode]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        if (statusEl) statusEl.textContent = statusMap[mode] || '';
      });
    });

    if (guideEl) {
      const defaultGuide = guideEl.textContent;
      document.querySelectorAll('[data-guide-tip]').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          guideEl.textContent = el.getAttribute('data-guide-tip');
        });
        el.addEventListener('mouseleave', () => {
          guideEl.textContent = defaultGuide;
        });
      });
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        canvas.width = Math.round(rect.width * dpr);
        canvas.height = Math.round(rect.height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    }
    resize();
    window.addEventListener('resize', resize);

    function frame() {
      t += 0.045;
      const w = canvas.clientWidth || 900;
      const h = canvas.clientHeight || 200;

      // Sky & Stadium Floodlights
      ctx.fillStyle = '#050a14';
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 3; i++) {
        const lx = (w * (i + 1)) / 4;
        const grad = ctx.createRadialGradient(lx, 0, 4, lx, 60, 150);
        grad.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
        grad.addColorStop(1, 'rgba(5, 10, 20, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Emerald Striped Pitch
      const turfY = h * 0.48;
      const stripeCount = 12;
      const sw = w / stripeCount;
      for (let i = 0; i < stripeCount; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#0f764a' : '#10b981';
        ctx.fillRect(i * sw, turfY, sw + 1, h - turfY);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, turfY);
      ctx.lineTo(w, turfY);
      ctx.stroke();

      // Goal Net
      const gx = w - 95;
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(gx, turfY - 56, 54, 56);

      if (mode === 'freekick') {
        drawStickman(ctx, w * 0.18, turfY + 12, '#dc2626', '#fbbf24', t, 'kick');
        for (let i = 0; i < 4; i++) {
          drawStickman(ctx, w * 0.48 + i * 22, turfY + 8, '#10b981', '#38bdf8', t + i * 0.4, 'wall');
        }
        drawStickman(ctx, gx + 12, turfY + 6, '#fbbf24', '#020617', t * 1.4, 'gk');

        // Curving ball arc
        const p = (t * 0.35) % 1;
        const bx = w * 0.21 + (gx + 28 - w * 0.21) * p;
        const by = turfY + 26 - Math.sin(p * Math.PI) * 72 - p * 36;
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(w * 0.21, turfY + 26);
        ctx.quadraticCurveTo(w * 0.55, turfY - 68, gx + 28, turfY - 36);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx, by, 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (mode === 'dance') {
        for (let i = 0; i < 4; i++) {
          drawStickman(ctx, w * 0.16 + i * 56, turfY + 14, '#dc2626', '#fbbf24', t + i * 0.5, 'dance');
          drawStickman(ctx, w * 0.56 + i * 56, turfY + 14, '#10b981', '#38bdf8', t + i * 0.5, 'dance');
        }
      } else {
        // Tactics board pass lines
        const pts = [
          [w * 0.18, turfY + 18],
          [w * 0.36, turfY - 6],
          [w * 0.55, turfY + 22],
          [w * 0.72, turfY - 4],
        ];
        ctx.strokeStyle = '#fbbf24';
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt[0], pt[1]) : ctx.lineTo(pt[0], pt[1])));
        ctx.stroke();
        ctx.setLineDash([]);
        pts.forEach((pt, idx) => {
          drawStickman(ctx, pt[0], pt[1], idx % 2 === 0 ? '#dc2626' : '#10b981', '#fbbf24', t + idx, 'tactic');
        });
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  document.addEventListener('DOMContentLoaded', initPitch);
})();
