(function () {
  'use strict';

  const drawer = document.getElementById('life-drawer');
  const toggle = document.getElementById('life-toggle');
  const page = document.querySelector('.page-shell');
  if (!drawer || !toggle || !page) return;

  const root = document.documentElement;
  const closeButton = drawer.querySelector('.life-drawer-close');
  const narrow = window.matchMedia('(max-width: 1280px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let closing = false;
  let closeTimer;
  let modal = false;
  let pointerStart = null;
  let dragged = false;

  function geometry() {
    const styles = getComputedStyle(root);
    const gutter = parseFloat(styles.getPropertyValue('--page-side-space')) || 20;
    const maxWidth = parseFloat(styles.getPropertyValue('--page-max-width')) || 1360;
    const viewport = root.clientWidth;
    const panelWidth = drawer.getBoundingClientRect().width;
    const normalWidth = Math.min(maxWidth, viewport - gutter * 2);
    const handleSpace = normalWidth > viewport - panelWidth - gutter * 2 - 44 ? 44 : 0;
    const pageWidth = modal ? normalWidth : Math.min(normalWidth, viewport - panelWidth - gutter * 2 - handleSpace);
    root.style.setProperty('--life-open-width', panelWidth + 'px');
    root.style.setProperty('--life-page-width', pageWidth + 'px');
    root.style.setProperty('--life-page-shift', (modal ? Math.min(12, gutter / 2) : (panelWidth + handleSpace) / 2) + 'px');
  }

  function expanded(value) {
    toggle.setAttribute('aria-expanded', String(value));
    toggle.setAttribute('aria-label', value ? 'Close Life album' : 'Open Life album');
    toggle.title = value ? 'Close Life album' : 'Open Life album';
  }

  function openDrawer() {
    if (drawer.open && !closing) return;
    clearTimeout(closeTimer);
    closing = false;
    document.body.classList.add('life-active');
    if (!drawer.open) {
      modal = narrow.matches;
      if (modal) drawer.showModal();
      else drawer.show();
    }
    document.body.classList.toggle('life-drawer-modal', modal);
    geometry();
    expanded(true);
    drawer.getBoundingClientRect();
    requestAnimationFrame(function () {
      if (!drawer.open || closing) return;
      document.body.classList.add('life-open');
      closeButton.focus({ preventScroll: true });
    });
  }

  function closeDrawer() {
    if (!drawer.open || closing) return;
    const viewer = document.getElementById('life-viewer');
    if (viewer && viewer.open) viewer.close();
    closing = true;
    document.body.classList.remove('life-open');
    expanded(false);
    closeTimer = setTimeout(function () { drawer.close(); }, reducedMotion.matches ? 0 : 320);
  }

  toggle.addEventListener('click', function () {
    if (dragged) { dragged = false; return; }
    if (drawer.open && !closing) closeDrawer();
    else openDrawer();
  });
  toggle.addEventListener('pointerdown', function (event) {
    if (event.button !== 0) return;
    pointerStart = event.clientX;
    toggle.setPointerCapture(event.pointerId);
  });
  toggle.addEventListener('pointerup', function (event) {
    if (pointerStart === null) return;
    const distance = event.clientX - pointerStart;
    pointerStart = null;
    if (Math.abs(distance) < 32) return;
    dragged = true;
    if (distance < 0) openDrawer();
    else closeDrawer();
    setTimeout(function () { dragged = false; }, 0);
  });
  toggle.addEventListener('pointercancel', function () { pointerStart = null; dragged = false; });
  closeButton.addEventListener('click', closeDrawer);
  drawer.addEventListener('cancel', function (event) { event.preventDefault(); closeDrawer(); });
  drawer.addEventListener('click', function (event) {
    if (modal && event.target === drawer) closeDrawer();
  });
  drawer.addEventListener('close', function () {
    clearTimeout(closeTimer);
    closing = false;
    document.body.classList.remove('life-open', 'life-active', 'life-drawer-modal');
    expanded(false);
    toggle.focus({ preventScroll: true });
  });
  document.addEventListener('keydown', function (event) {
    const viewer = document.getElementById('life-viewer');
    if (event.key === 'Escape' && drawer.open && !(viewer && viewer.open)) {
      event.preventDefault();
      closeDrawer();
    }
  });
  window.addEventListener('resize', function () {
    if (!drawer.open) return;
    if (narrow.matches !== modal) closeDrawer();
    else geometry();
  });
})();
