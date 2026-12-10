(() => {
  'use strict';

  const DEFAULT_SETTINGS = {
    globalEnabled: true,
    disabledHosts: [],
    enabledHosts: [],
    unlockShortcuts: true
  };

  const logoBox = document.getElementById('logoBox');
  const statusText = document.getElementById('statusText');
  const statusBadge = document.getElementById('statusBadge');
  const siteCard = document.getElementById('siteCard');
  const currentHostEl = document.getElementById('currentHost');
  const siteToggle = document.getElementById('siteToggle');
  const globalToggle = document.getElementById('globalToggle');
  const shortcutsToggle = document.getElementById('shortcutsToggle');
  const resetBtn = document.getElementById('resetBtn');

  let currentHost = '';
  let currentSettings = { ...DEFAULT_SETTINGS };

  function isSiteEnabled(host, settings) {
    if (!host) return settings.globalEnabled !== false;
    if (settings.disabledHosts.includes(host)) return false;
    if (settings.enabledHosts.includes(host)) return true;
    return settings.globalEnabled !== false;
  }

  function render() {
    const active = isSiteEnabled(currentHost, currentSettings);

    globalToggle.checked = currentSettings.globalEnabled !== false;
    shortcutsToggle.checked = currentSettings.unlockShortcuts !== false;
    siteToggle.checked = active;

    if (!currentHost) {
      currentHostEl.textContent = 'Unavailable here';
      siteCard.classList.add('disabled');
    } else {
      currentHostEl.textContent = currentHost;
      siteCard.classList.remove('disabled');
    }

    if (active) {
      logoBox.classList.remove('off');
      statusBadge.classList.remove('off');
      statusBadge.textContent = 'ON';
      statusText.textContent = currentHost ? 'Copy Anything Sweetheart' : 'Copy Anything Sweetheart';
    } else {
      logoBox.classList.add('off');
      statusBadge.classList.add('off');
      statusBadge.textContent = 'OFF';
      statusText.textContent = currentHost ? 'PAUSED ON THIS SITE' : 'PAUSED GLOBALLY';
    }
  }

  function saveSettings(next) {
    currentSettings = next;
    chrome.storage.local.set(next, render);
  }

  siteToggle.addEventListener('change', () => {
    if (!currentHost) return;
    const wantEnabled = siteToggle.checked;
    const disabledHosts = currentSettings.disabledHosts.filter((h) => h !== currentHost);
    const enabledHosts = currentSettings.enabledHosts.filter((h) => h !== currentHost);

    if (wantEnabled && !currentSettings.globalEnabled) {
      enabledHosts.push(currentHost);
    } else if (!wantEnabled && currentSettings.globalEnabled) {
      disabledHosts.push(currentHost);
    }

    saveSettings({
      ...currentSettings,
      disabledHosts,
      enabledHosts
    });
  });

  globalToggle.addEventListener('change', () => {
    saveSettings({
      ...currentSettings,
      globalEnabled: globalToggle.checked
    });
  });

  shortcutsToggle.addEventListener('change', () => {
    saveSettings({
      ...currentSettings,
      unlockShortcuts: shortcutsToggle.checked
    });
  });

  resetBtn.addEventListener('click', () => {
    saveSettings({
      ...currentSettings,
      disabledHosts: [],
      enabledHosts: []
    });
  });

  function init() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (tab && tab.url) {
        try {
          const url = new URL(tab.url);
          if (url.protocol === 'http:' || url.protocol === 'https:') {
            currentHost = url.hostname;
          }
        } catch {
          currentHost = '';
        }
      }

      chrome.storage.local.get(DEFAULT_SETTINGS, (settings) => {
        currentSettings = {
          globalEnabled: settings.globalEnabled !== false,
          disabledHosts: Array.isArray(settings.disabledHosts) ? settings.disabledHosts : [],
          enabledHosts: Array.isArray(settings.enabledHosts) ? settings.enabledHosts : [],
          unlockShortcuts: settings.unlockShortcuts !== false
        };
        render();
      });
    });
  }

  init();

  const techTitleMount = document.getElementById('techTitleMount');
  if (techTitleMount && typeof window.mountTechText === 'function') {
    window.mountTechText(techTitleMount, {
      text: 'IDC RESTRICTION',
      fontWeight: 900,
      fontSize: 17,
      letterSpacing: -0.02,
      align: 'left',
      reveal: 'letter',
      dashLength: 2,
      dashGap: 2,
      strokeWidth: 1.1,
      specks: 6,
      clickKick: true,
      draggable: true,
      sweep: true,
      guides: false
    });
  }
})();
