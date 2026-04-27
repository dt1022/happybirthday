document.addEventListener('DOMContentLoaded', () => {

  /* =========================================================
     1. GENERATE FLOATING PIXEL STARS
     ========================================================= */
  const starsContainer = document.getElementById('pixel-stars');
  for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.classList.add('pixel-star');
    const size = Math.random() < 0.5 ? 6 : (Math.random() < 0.5 ? 8 : 4);
    star.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      --dur: ${2 + Math.random() * 4}s;
      --delay: ${Math.random() * 5}s;
      background: ${['rgba(255,255,255,0.9)', 'rgba(249,168,212,0.8)', 'rgba(192,132,252,0.8)', 'rgba(253,230,138,0.9)'][Math.floor(Math.random() * 4)]};
    `;
    starsContainer.appendChild(star);
  }

  /* =========================================================
     2. INTRO OVERLAY — Start / Cancel / Close
     ========================================================= */
  const startBtn     = document.getElementById('start-btn');
  const cancelBtn    = document.getElementById('cancel-btn');
  const introOverlay = document.getElementById('intro-overlay');
  const mainContent  = document.getElementById('main-content');

  function openDesktop() {
    introOverlay.classList.add('fade-out');
    setTimeout(() => {
      introOverlay.classList.add('hidden');
      mainContent.classList.remove('hidden');
      mainContent.style.animation = 'slideUp 0.8s ease-out forwards';
      applyScatterOffsets();
    }, 600);
  }

  startBtn.addEventListener('click', openDesktop);
  cancelBtn.addEventListener('click', openDesktop);

  /* =========================================================
     3. RANDOM SCATTER — nudge widgets with random offsets
        so they feel "thrown on a desk" rather than grid-aligned
     ========================================================= */
  function applyScatterOffsets() {
    const widgets = document.querySelectorAll('.widget');
    widgets.forEach((w, i) => {
      // Use deterministic-looking but varied offsets per widget
      const xShift = ((i * 37 + 13) % 70) - 35;   // -35 to +35 px
      const yShift = ((i * 53 + 7)  % 50) - 25;   // -25 to +25 px
      const existingRotate = getComputedRotation(w);
      w.style.transform = `rotate(${existingRotate}deg) translate(${xShift}px, ${yShift}px)`;
      w.dataset.baseTransform = w.style.transform;
    });
  }

  function getComputedRotation(el) {
    const cls = [...el.classList].find(c => c.match(/^w\d+$/));
    const rotMap = {
      w1: -2.5, w2: 3, w3: -1.5, w4: 4, w5: -3,
      w6: 2, w7: -4, w8: 1.5, w9: 3.5, w10: -2,
      w11: -5, w12: 2.5, w13: -1, w14: 4.5, w15: -3.5,
      w16: 2, w17: -4.5, w18: 1, w19: -2.5, w20: 0
    };
    return cls ? (rotMap[cls] || 0) : 0;
  }

  /* =========================================================
     4. WIDGET HOVER — bring to front & subtle pop
     ========================================================= */
  const widgets = document.querySelectorAll('.widget');
  widgets.forEach(w => {
    w.addEventListener('mouseenter', () => {
      widgets.forEach(other => { other.style.zIndex = 1; });
      w.style.zIndex = 200;
    });
    w.addEventListener('mouseleave', () => {
      w.style.zIndex = 1;
    });
  });

  /* =========================================================
     5. OK / RETRY BUTTON EFFECTS (error & alert boxes)
     ========================================================= */
  document.querySelectorAll('.ok-btn, .err-ok, .err-cancel').forEach(btn => {
    btn.addEventListener('click', () => {
      const win = btn.closest('.widget');
      if (win) {
        win.style.animation = 'none';
        win.style.transform += ' scale(0.95)';
        setTimeout(() => {
          win.style.transform = win.dataset.baseTransform || '';
        }, 200);
      }
    });
  });

  /* =========================================================
     6. MUSIC PLAY BUTTONS — toggle animation
     ========================================================= */
  document.querySelectorAll('.play-btn').forEach(btn => {
    let playing = false;
    btn.addEventListener('click', () => {
      playing = !playing;
      btn.textContent = playing ? '⏸' : '▶';
      const bar = btn.closest('.win-body')?.querySelector('.music-progress');
      if (bar) {
        bar.style.animation = playing
          ? 'musicGrow 8s linear infinite'
          : 'none';
      }
    });
  });

  // Inject music grow keyframe dynamically
  const styleTag = document.createElement('style');
  styleTag.textContent = `
    @keyframes musicGrow {
      from { width: 0%; }
      to   { width: 100%; }
    }
  `;
  document.head.appendChild(styleTag);

  /* =========================================================
     7. STAGGERED WIDGET ENTRANCE ANIMATION
     ========================================================= */
  function animateWidgetsIn() {
    const allWidgets = document.querySelectorAll('.widget');
    allWidgets.forEach((w, idx) => {
      w.style.opacity = '0';
      w.style.transition = 'none';
      setTimeout(() => {
        w.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
        w.style.opacity = '1';
      }, 200 + idx * 90);
    });
  }

  // Hook into the openDesktop flow
  const origOpen = openDesktop;
  startBtn.removeEventListener('click', openDesktop);
  cancelBtn.removeEventListener('click', openDesktop);

  function openDesktopWithAnim() {
    introOverlay.classList.add('fade-out');
    setTimeout(() => {
      introOverlay.classList.add('hidden');
      mainContent.classList.remove('hidden');
      mainContent.style.animation = 'slideUp 0.8s ease-out forwards';
      applyScatterOffsets();
      animateWidgetsIn();
    }, 600);
  }

  startBtn.addEventListener('click', openDesktopWithAnim);
  cancelBtn.addEventListener('click', openDesktopWithAnim);

});
