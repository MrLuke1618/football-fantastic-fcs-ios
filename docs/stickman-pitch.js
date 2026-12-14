(function () {
  'use strict';

  function drawStickman(ctx, x, y, jersey, trim, phase, pose) {
    ctx.save();
    ctx.translate(x, y);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 22, 10, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    const legSwing = pose === 'dance' ? Math.sin(phase * 2) * 7 : Math.sin(phase) * 6;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3, 7);
    ctx.lineTo(-5 - legSwing, 21);
    ctx.moveTo(3, 7);
    ctx.lineTo(5 + legSwing, 21);
    ctx.stroke();

    ctx.fillStyle = jersey;
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-6.5, -9, 13, 17, 4);
    ctx.fill();
    ctx.stroke();

    const armLift = pose === 'dance' ? -9 - Math.abs(Math.cos(phase * 2)) * 8 : Math.cos(phase) * 4.5;
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6.5, -5);
    ctx.lineTo(-13, armLift);
    ctx.moveTo(6.5, -5);
    ctx.lineTo(13, pose === 'dance' ? armLift : -armLift);
    ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.strokeStyle = '#020617';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -15, 6, 0, Math.PI * 2);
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

    const sceneAttr = canvas.getAttribute('data-scene') || 'showcase';
    const sceneToMode = { showcase: 'freekick', support: 'tactics', privacy: 'dance' };
    let mode = sceneToMode[sceneAttr] || 'freekick';
    let t = 0;

    const statusMap = {
      freekick: '⚡ Curl Free Kick: Top-bins curve over a 4-man wall!',
      tactics: '📋 Training & Tactics: Coach directing passing triangles & cones!',
      dance: '💃 50/50 Jukebox & Vault: 50 Local Save Slots • Zero Cloud Tracking!',
    };

    function syncActiveBtn() {
      document.querySelectorAll('[data-pitch-mode]').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-pitch-mode') === mode);
      });
      if (statusEl) statusEl.textContent = statusMap[mode] || '';
    }
    syncActiveBtn();

    document.querySelectorAll('[data-pitch-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-pitch-mode');
        syncActiveBtn();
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
      const h = canvas.clientHeight || 152;

      ctx.fillStyle = '#050a14';
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < 3; i++) {
        const lx = (w * (i + 1)) / 4;
        const grad = ctx.createRadialGradient(lx, 0, 4, lx, 45, 130);
        grad.addColorStop(0, 'rgba(251, 191, 36, 0.2)');
        grad.addColorStop(1, 'rgba(5, 10, 20, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      const turfY = h * 0.48;
      const sw = w / 12;
      for (let i = 0; i < 12; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#0f764a' : '#10b981';
        ctx.fillRect(i * sw, turfY, sw + 1, h - turfY);
      }
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, turfY);
      ctx.lineTo(w, turfY);
      ctx.stroke();

      if (mode === 'freekick') {
        const gx = w - 92;
        ctx.strokeStyle = '#f8fafc';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(gx, turfY - 48, 50, 48);

        drawStickman(ctx, w * 0.18, turfY + 10, '#dc2626', '#fbbf24', t, 'kick');
        for (let i = 0; i < 4; i++) {
          drawStickman(ctx, w * 0.48 + i * 22, turfY + 6, '#10b981', '#38bdf8', t + i * 0.4, 'wall');
        }
        drawStickman(ctx, gx + 12, turfY + 4, '#fbbf24', '#020617', t * 1.4, 'gk');

        const p = (t * 0.35) % 1;
        const bx = w * 0.21 + (gx + 26 - w * 0.21) * p;
        const by = turfY + 22 - Math.sin(p * Math.PI) * 58 - p * 32;
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(w * 0.21, turfY + 22);
        ctx.quadraticCurveTo(w * 0.55, turfY - 58, gx + 26, turfY - 32);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx, by, 5.5, 0, Math.PI * 2);
        ctx.fill();

        if (p > 0.84) {
          for (let c = 0; c < 10; c++) {
            ctx.fillStyle = c % 2 === 0 ? '#fbbf24' : '#38bdf8';
            ctx.fillRect(gx + 10 + Math.cos(c + t * 5) * 26, turfY - 34 + Math.sin(c * 2 + t * 5) * 18, 4, 4);
          }
        }
      } else if (mode === 'tactics') {
        // Coach at tactical board + 3 players dribbling cones & passing triangle
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(w * 0.06, 14, 118, 50, 8);
        ctx.fill();
        ctx.stroke();
        ctx.strokeStyle = '#fbbf24';
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(w * 0.06 + 14, 48);
        ctx.lineTo(w * 0.06 + 56, 26);
        ctx.lineTo(w * 0.06 + 102, 42);
        ctx.stroke();
        ctx.setLineDash([]);
        drawStickman(ctx, w * 0.22, turfY + 6, '#f97316', '#020617', t * 0.6, 'coach');

        // Cones
        for (let i = 0; i < 3; i++) {
          const cx = w * 0.36 + i * 38;
          ctx.fillStyle = i % 2 === 0 ? '#fbbf24' : '#f97316';
          ctx.beginPath();
          ctx.moveTo(cx, turfY + 18);
          ctx.lineTo(cx - 6, turfY + 30);
          ctx.lineTo(cx + 6, turfY + 30);
          ctx.closePath();
          ctx.fill();
        }

        const tri = [
          [w * 0.56, turfY + 16],
          [w * 0.72, turfY - 4],
          [w * 0.86, turfY + 16],
        ];
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.75)';
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(tri[0][0], tri[0][1]);
        ctx.lineTo(tri[1][0], tri[1][1]);
        ctx.lineTo(tri[2][0], tri[2][1]);
        ctx.closePath();
        ctx.stroke();
        ctx.setLineDash([]);
        tri.forEach((pt, idx) => drawStickman(ctx, pt[0], pt[1], '#dc2626', '#fbbf24', t + idx, 'drill'));
      } else {
        // 50/50 Stadium Jukebox & Local Vault Shield
        for (let b = 0; b < 8; b++) {
          const bh = 16 + Math.abs(Math.sin(t * 2 + b * 0.7)) * 34;
          ctx.fillStyle = b % 2 === 0 ? '#10b981' : '#38bdf8';
          ctx.fillRect(26 + b * 14, turfY - bh - 4, 9, bh);
          ctx.fillRect(w - 134 + b * 14, turfY - bh - 4, 9, bh);
        }

        for (let i = 0; i < 3; i++) {
          drawStickman(ctx, w * 0.22 + i * 52, turfY + 12, '#dc2626', '#fbbf24', t + i * 0.5, 'dance');
          drawStickman(ctx, w * 0.65 + i * 52, turfY + 12, '#10b981', '#38bdf8', t + i * 0.5, 'dance');
        }

        // Glowing Emerald Shield Lock Emblem in Center
        const cx = w * 0.5;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(cx - 88, 12, 176, 44, 12);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#fbbf24';
        ctx.font = '800 11px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🛡️ 50 LOCAL SAVE SLOTS', cx, 31);
        ctx.fillStyle = '#38bdf8';
        ctx.font = '700 10px system-ui, sans-serif';
        ctx.fillText('ZERO CLOUD TRACKING', cx, 46);
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  document.addEventListener('DOMContentLoaded', initPitch);
})();
