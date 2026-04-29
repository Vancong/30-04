/* Fireworks system — transparent canvas overlay */
(function () {
  'use strict';
  const canvas = document.getElementById('fw-canvas');
  const ctx    = canvas.getContext('2d');
  let W, H;
  const particles = [];
  let autoTimer = null;

  const COLORS = [
    '#FFD700','#FFC200','#FFEC6E','#FF6B35',
    '#FF3B3B','#FFF5B0','#FFAAAA','#FFFFFF','#FF8C00'
  ];

  function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  class Spark {
    constructor(x, y, big) {
      const a = Math.random() * Math.PI * 2;
      const sp = big ? (Math.random() * 8 + 3) : (Math.random() * 4 + 1);
      this.x = x; this.y = y;
      this.vx = Math.cos(a) * sp;
      this.vy = Math.sin(a) * sp;
      this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.life  = 1;
      this.decay = big ? (Math.random() * 0.018 + 0.012) : (Math.random() * 0.025 + 0.02);
      this.r     = big ? (Math.random() * 2.5 + 1) : (Math.random() * 1.5 + 0.5);
    }
    step() {
      this.vx *= 0.965; this.vy = this.vy * 0.965 + 0.1;
      this.x += this.vx; this.y += this.vy;
      this.life -= this.decay;
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = Math.max(0, this.life * this.life);
      ctx.shadowBlur  = 8; ctx.shadowColor = this.color;
      ctx.fillStyle   = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function burst(x, y, n = 110) {
    for (let i = 0; i < n; i++)     particles.push(new Spark(x, y, true));
    for (let i = 0; i < 35; i++)    particles.push(new Spark(x, y, false));
  }

  function randomBurst() {
    burst(W * (0.15 + Math.random() * 0.7), H * (0.08 + Math.random() * 0.45));
  }

  (function loop() {
    ctx.clearRect(0, 0, W, H);
    for (let i = particles.length - 1; i >= 0; i--) {
      particles[i].step(); particles[i].draw();
      if (particles[i].life <= 0) particles.splice(i, 1);
    }
    requestAnimationFrame(loop);
  })();

  /* Auto on load */
  setTimeout(() => { for (let i = 0; i < 5; i++) setTimeout(randomBurst, i * 380); }, 600);
  autoTimer = setInterval(randomBurst, 3800);
  setTimeout(() => clearInterval(autoTimer), 12000);

  /* Public trigger */
  window.triggerFireworks = function () {
    clearInterval(autoTimer);
    for (let i = 0; i < 7; i++) setTimeout(randomBurst, i * 260);
    autoTimer = setInterval(randomBurst, 1600);
    setTimeout(() => { clearInterval(autoTimer); }, 10000);
  };
})();
