(() => {
  const ID = 'alwaysOnClock';
  const DEFAULTS = {
    enabled: true,
    position: 'bottom-left', // top-left, top-right, bottom-left, bottom-right, top-center, bottom-center
    color: '#ffffff',
    fontFamily: 'monospace',
    fontSize: 16,
    blur: true,
    backgroundOpacity: 0.3,
    showSeconds: true,
    offsetX: 10,
    offsetY: 10,
    pointerEvents: false
  };

  let currentSettings = Object.assign({}, DEFAULTS);
  let clock = null;
  let timer = null;

  function createClock() {
    if (clock) return;
    clock = document.createElement('div');
    clock.id = ID;
    document.body.appendChild(clock);
  }

  function removeClock() {
    if (timer) { clearInterval(timer); timer = null; }
    if (clock && clock.parentNode) clock.parentNode.removeChild(clock);
    clock = null;
  }

  function applySettings(settings) {
    currentSettings = Object.assign({}, DEFAULTS, settings);
    if (!currentSettings.enabled) {
      removeClock();
      return;
    }
    createClock();
    const s = clock.style;
    s.position = 'fixed';
    s.zIndex = '2147483647';
    s.padding = '6px 10px';
    s.borderRadius = '8px';
    s.fontFamily = currentSettings.fontFamily;
    s.fontSize = currentSettings.fontSize + 'px';
    s.color = currentSettings.color;
    s.pointerEvents = currentSettings.pointerEvents ? 'auto' : 'none';
    s.boxShadow = '0 2px 6px rgba(0,0,0,0.3)';
    // background + blur
    s.backdropFilter = currentSettings.blur ? 'blur(6px)' : '';
    s.background = `rgba(0,0,0,${currentSettings.backgroundOpacity})`;

    // reset transform (so center works)
    s.transform = '';

    // position with offsets
    const ox = (currentSettings.offsetX || 0) + 'px';
    const oy = (currentSettings.offsetY || 0) + 'px';
    s.top = s.bottom = s.left = s.right = '';

    switch (currentSettings.position) {
      case 'top-left':
        s.top = oy; s.left = ox; break;
      case 'top-right':
        s.top = oy; s.right = ox; break;
      case 'bottom-left':
        s.bottom = oy; s.left = ox; break;
      case 'bottom-right':
        s.bottom = oy; s.right = ox; break;
      case 'top-center':
        s.top = oy; s.left = '50%'; s.transform = 'translateX(-50%)'; break;
      case 'bottom-center':
        s.bottom = oy; s.left = '50%'; s.transform = 'translateX(-50%)'; break;
      default:
        s.bottom = oy; s.left = ox; break;
    }

    updateTime();
    if (timer) clearInterval(timer);
    timer = setInterval(updateTime, 1000);
  }

  function updateTime() {
    if (!clock) return;
    const now = new Date();
    const timeOptions = { hour: '2-digit', minute: '2-digit' };
    if (currentSettings.showSeconds) timeOptions.second = '2-digit';
    const time = now.toLocaleTimeString([], timeOptions);
    const date = now.toLocaleDateString();
    clock.textContent = `${time}  |  ${date}`;
  }

  // Load settings initially
  chrome.storage.sync.get(DEFAULTS, (res) => {
    applySettings(res);
  });

  // React to changes from popup
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    const newSettings = {};
    for (const k in changes) newSettings[k] = changes[k].newValue;
    applySettings(Object.assign({}, currentSettings, newSettings));
  });

})();
