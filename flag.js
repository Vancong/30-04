/* Vietnamese Flag — Full-screen smooth wave animation */
(function () {
  'use strict';
  const canvas = document.getElementById('flag-canvas');
  const ctx = canvas.getContext('2d');
  let W, H, flatCanvas, time = 0;
  const PAD_R = 0.08; // vertical padding ratio on source

  /* ── Draw 5-pointed star ── */
  function drawStar(c, cx, cy, R, r) {
    c.save();
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? R : r;
      const fn = i === 0 ? 'moveTo' : 'lineTo';
      c[fn](cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    c.closePath();
    c.fillStyle = '#FFD700';
    c.shadowBlur  = 30;
    c.shadowColor = '#FFD700';
    c.fill();
    c.restore();
  }

  /* ── Build flat flag source (with extra padding top/bottom) ── */
  function buildFlat() {
    const PAD = Math.ceil(H * PAD_R);
    const FH  = H + PAD * 2;
    flatCanvas        = document.createElement('canvas');
    flatCanvas.width  = W;
    flatCanvas.height = FH;
    const fc = flatCanvas.getContext('2d');

    /* Red background */
    fc.fillStyle = '#C8001A';
    fc.fillRect(0, 0, W, FH);

    /* Subtle vertical sheen to break up flat red */
    const sheen = fc.createLinearGradient(0, 0, W, 0);
    sheen.addColorStop(0,   'rgba(0,0,0,0.12)');
    sheen.addColorStop(0.3, 'rgba(255,80,80,0.06)');
    sheen.addColorStop(0.6, 'rgba(255,80,80,0.08)');
    sheen.addColorStop(1,   'rgba(0,0,0,0.14)');
    fc.fillStyle = sheen;
    fc.fillRect(0, 0, W, FH);

    /* Star — centered vertically in the SCREEN area (PAD + H/2) */
    const R = Math.min(W, H) * 0.20;
    drawStar(fc, W / 2, PAD + H / 2, R, R * 0.38);
  }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
    buildFlat();
  }

  /* ── Render loop ── */
  function render() {
    time += 0.018;
    ctx.clearRect(0, 0, W, H);

    const PAD  = Math.ceil(H * PAD_R);
    const amp  = PAD * 0.80;                         // wave amplitude
    const freq = (Math.PI * 2 / W) * 1.6;           // ~1.6 full waves across width
    const SW   = 6;                                  // strip width in px (wider = smoother)

    /* Draw strip by strip */
    for (let x = 0; x < W; x += SW) {
      const phase = x / W;                           // 0=pole(no movement) → 1=free edge(max)
      const yOff  = Math.round(amp * phase * Math.sin(freq * x - time * 2.2));

      /* Sample from padded source, always fill full H on destination */
      ctx.drawImage(flatCanvas,
        x, PAD + yOff, SW, H,   // source rect (shifted)
        x, 0,         SW, H    // destination rect (full height)
      );

      /* Smooth cloth shading — use wide-sample slope */
      const yOffB = amp * Math.min(1, (x + SW) / W) * Math.sin(freq * (x + SW) - time * 2.2);
      const slope = (yOffB - yOff) / SW;           // slope per pixel
      const shade = Math.max(-1, Math.min(1, slope * 14));

      if (Math.abs(shade) > 0.015) {
        ctx.fillStyle = shade > 0
          ? `rgba(255,210,140,${(shade * 0.15).toFixed(3)})`  // warm highlight
          : `rgba(0,0,0,${(-shade * 0.20).toFixed(3)})`;      // cool shadow
        ctx.fillRect(x, 0, SW, H);
      }
    }

    /* Cinematic dark edges left/right (simulate flag depth) */
    const edgeL = ctx.createLinearGradient(0, 0, W * 0.08, 0);
    edgeL.addColorStop(0, 'rgba(0,0,0,0.35)');
    edgeL.addColorStop(1, 'transparent');
    ctx.fillStyle = edgeL; ctx.fillRect(0, 0, W * 0.08, H);

    const edgeR = ctx.createLinearGradient(W * 0.92, 0, W, 0);
    edgeR.addColorStop(0, 'transparent');
    edgeR.addColorStop(1, 'rgba(0,0,0,0.35)');
    ctx.fillStyle = edgeR; ctx.fillRect(W * 0.92, 0, W * 0.08, H);

    requestAnimationFrame(render);
  }

  window.addEventListener('resize', resize);
  resize();
  render();
})();
