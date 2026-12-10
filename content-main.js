(() => {
  'use strict';

  function isCopyFreeActive() {
    const root = document.documentElement;
    return !root || !root.classList.contains('copyfree-disabled');
  }

  const ALWAYS_ALLOW_EVENTS = new Set([
    'copy',
    'cut',
    'selectstart',
    'contextmenu',
    'dragstart'
  ]);

  const origPreventDefault = Event.prototype.preventDefault;

  Event.prototype.preventDefault = function (...args) {
    if (isCopyFreeActive()) {
      const type = this.type;
      if (ALWAYS_ALLOW_EVENTS.has(type)) {
        return;
      }
      if (type === 'mousedown' || type === 'pointerdown') {
        const target = this.target;
        const isFormControl =
          target instanceof Element &&
          target.closest('input, textarea, select, option, [contenteditable="true"], [role="slider"]');
        if (!isFormControl) {
          return;
        }
      }
    }
    return origPreventDefault.apply(this, args);
  };
})();
