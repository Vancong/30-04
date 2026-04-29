/* Main — particles only, no external deps */
(function () {
  'use strict';

  const particleContainer = document.getElementById('particles');

  function spawnParticles() {
    if (!particleContainer) return;
    for (let i = 0; i < 38; i++) {
      const p = document.createElement('div');
      p.className = 'ptcl';
      const size  = Math.random() * 3.5 + 1;
      const isGold = Math.random() > 0.45;
      p.style.cssText = `
        left:${Math.random() * 100}%;
        bottom:${Math.random() * -5}%;
        width:${size}px; height:${size}px;
        background:${isGold ? '#FFD700' : '#FF6060'};
        --d:${(Math.random() * 9 + 6).toFixed(1)}s;
        --delay:${(Math.random() * 7).toFixed(1)}s;
        --dx:${(Math.random() * 80 - 40).toFixed(0)}px;
        --op:${(Math.random() * 0.45 + 0.25).toFixed(2)};
      `;
      particleContainer.appendChild(p);
    }
  }

  spawnParticles();
})();
