/* MathGame · Liquid Glass pointer ambience
   No animation loop, no WebGL, and no changes to game state. */
(function () {
  'use strict';
  var root = document.documentElement;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;
  root.classList.add('lg-pointer');
  var queued = false;
  var lastX = 0;
  var lastY = 0;
  function applyPointer() {
    queued = false;
    root.style.setProperty('--lg-x', ((lastX / Math.max(window.innerWidth, 1)) - .5) * 34 + 'px');
    root.style.setProperty('--lg-y', ((lastY / Math.max(window.innerHeight, 1)) - .5) * 34 + 'px');
  }
  window.addEventListener('pointermove', function (event) {
    lastX = event.clientX;
    lastY = event.clientY;
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(applyPointer);
    }
  }, { passive: true });
}());
