/* Install as an app: registers the service worker and wires any #installBtn on the page. */
(function () {
  'use strict';
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  let deferred = null;
  const installed = () => matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function refresh() {
    const b = document.getElementById('installBtn'); if (!b) return;
    b.hidden = installed() || (!deferred && !isIOS);
    b.onclick = async () => {
      if (deferred) { deferred.prompt(); await deferred.userChoice.catch(() => {}); deferred = null; refresh(); return; }
      if (isIOS) alert('כדי להתקין באייפד/אייפון: לוחצים על כפתור השיתוף (ריבוע עם חץ למעלה) ← "הוסף למסך הבית".');
    };
  }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; refresh(); });
  window.addEventListener('appinstalled', () => { deferred = null; refresh(); });
  window.LB_INSTALL = { refresh };
  document.addEventListener('DOMContentLoaded', refresh); refresh();
})();
