(() => {
  'use strict';

  const BLOCKED_EVENTS = [
    'copy',
    'cut',
    'selectstart',
    'contextmenu',
    'dragstart'
  ];

  const DEFAULT_SETTINGS = {
    globalEnabled: true,
    disabledHosts: [],
    enabledHosts: [],
    unlockShortcuts: true
  };

  let isEnabled = true;
  let unlockShortcuts = true;

  function getHost() {
    try {
      return window.location.hostname || '';
    } catch {
      return '';
    }
  }

  function computeEnabledState(settings) {
    const host = getHost();
    const disabledHosts = Array.isArray(settings.disabledHosts) ? settings.disabledHosts : [];
    const enabledHosts = Array.isArray(settings.enabledHosts) ? settings.enabledHosts : [];

    if (host && disabledHosts.includes(host)) {
      return false;
    }
    if (host && enabledHosts.includes(host)) {
      return true;
    }
    return settings.globalEnabled !== false;
  }

  function applyDomState(enabled) {
    isEnabled = enabled;
    const root = document.documentElement;
    if (!root) return;

    if (enabled) {
      root.classList.remove('copyfree-disabled');
    } else {
      root.classList.add('copyfree-disabled');
    }
  }

  function isEditableElement(el) {
    if (!(el instanceof Element)) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
  }

  function unlockSelectionOnPath(event) {
    const path = typeof event.composedPath === 'function' ? event.composedPath() : [event.target];
    for (const node of path) {
      if (!(node instanceof Element) || !node.style) continue;

      try {
        const computed = window.getComputedStyle(node);
        if (computed.userSelect === 'none' || computed.webkitUserSelect === 'none') {
          node.style.setProperty('user-select', 'text', 'important');
          node.style.setProperty('-webkit-user-select', 'text', 'important');
          node.style.setProperty('-moz-user-select', 'text', 'important');
          node.style.setProperty('-ms-user-select', 'text', 'important');
        }
      } catch {
        // Ignore nodes that cannot be styled or computed
      }
    }
  }

  function handleBlockedEvent(event) {
    if (!isEnabled) return;

    if (event.type === 'selectstart') {
      unlockSelectionOnPath(event);
    }

    // Stop page-level listeners from calling preventDefault() or altering clipboardData
    event.stopImmediatePropagation();
  }

  function handlePointerOrMouseDown(event) {
    if (!isEnabled) return;
    unlockSelectionOnPath(event);
  }

  function handleSelectionChange(event) {
    if (!isEnabled) return;
    if (isEditableElement(document.activeElement)) return;
    event.stopImmediatePropagation();
  }

  function handleKeyDown(event) {
    if (!isEnabled || !unlockShortcuts) return;

    const isModifier = event.ctrlKey || event.metaKey;
    if (!isModifier || event.altKey) return;

    const key = (event.key || '').toLowerCase();
    if (key === 'c' || key === 'x' || key === 'a') {
      event.stopImmediatePropagation();
    }
  }

  // Register capture-phase listeners immediately at document_start
  for (const eventName of BLOCKED_EVENTS) {
    window.addEventListener(eventName, handleBlockedEvent, true);
  }
  window.addEventListener('pointerdown', handlePointerOrMouseDown, true);
  window.addEventListener('mousedown', handlePointerOrMouseDown, true);
  window.addEventListener('selectionchange', handleSelectionChange, true);
  window.addEventListener('keydown', handleKeyDown, true);

  document.addEventListener('DOMContentLoaded', () => {
    applyDomState(isEnabled);
  }, { once: true });

  // Sync settings from chrome.storage
  function loadSettings() {
    if (!chrome?.storage?.local) return;
    chrome.storage.local.get(DEFAULT_SETTINGS, (settings) => {
      if (chrome.runtime.lastError) return;
      unlockShortcuts = settings.unlockShortcuts !== false;
      applyDomState(computeEnabledState(settings));
    });
  }

  loadSettings();

  if (chrome?.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      loadSettings();
    });
  }
})();
