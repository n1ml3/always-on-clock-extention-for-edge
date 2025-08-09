const DEFAULTS = {
  enabled: true,
  position: 'bottom-left',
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

const $ = id => document.getElementById(id);

document.addEventListener('DOMContentLoaded', () => {
  const controls = {
    enabled: $('enabled'),
    color: $('color'),
    position: $('position'),
    fontFamily: $('fontFamily'),
    fontSize: $('fontSize'),
    fontSizeVal: $('fontSizeVal'),
    blur: $('blur'),
    backgroundOpacity: $('backgroundOpacity'),
    showSeconds: $('showSeconds'),
    offsetX: $('offsetX'),
    offsetY: $('offsetY'),
    pointerEvents: $('pointerEvents'),
    reset: $('reset'),
    close: $('close')
  };

  // load current settings
  chrome.storage.sync.get(DEFAULTS, (res) => {
    controls.enabled.checked = !!res.enabled;
    controls.color.value = res.color || DEFAULTS.color;
    controls.position.value = res.position || DEFAULTS.position;
    controls.fontFamily.value = res.fontFamily || DEFAULTS.fontFamily;
    controls.fontSize.value = res.fontSize || DEFAULTS.fontSize;
    controls.fontSizeVal.textContent = `${controls.fontSize.value}px`;
    controls.blur.checked = !!res.blur;
    controls.backgroundOpacity.value = (res.backgroundOpacity === undefined ? DEFAULTS.backgroundOpacity : res.backgroundOpacity);
    controls.showSeconds.checked = !!res.showSeconds;
    controls.offsetX.value = res.offsetX || DEFAULTS.offsetX;
    controls.offsetY.value = res.offsetY || DEFAULTS.offsetY;
    controls.pointerEvents.checked = !!res.pointerEvents;
  });

  function save(key, value) {
    const obj = {};
    obj[key] = value;
    chrome.storage.sync.set(obj);
  }

  // listeners
  controls.enabled.addEventListener('change', () => save('enabled', controls.enabled.checked));
  controls.color.addEventListener('input', () => save('color', controls.color.value));
  controls.position.addEventListener('change', () => save('position', controls.position.value));
  controls.fontFamily.addEventListener('change', () => save('fontFamily', controls.fontFamily.value));
  controls.fontSize.addEventListener('input', () => {
    controls.fontSizeVal.textContent = `${controls.fontSize.value}px`;
    save('fontSize', Number(controls.fontSize.value));
  });
  controls.blur.addEventListener('change', () => save('blur', controls.blur.checked));
  controls.backgroundOpacity.addEventListener('input', () => save('backgroundOpacity', Number(controls.backgroundOpacity.value)));
  controls.showSeconds.addEventListener('change', () => save('showSeconds', controls.showSeconds.checked));
  controls.offsetX.addEventListener('change', () => save('offsetX', Number(controls.offsetX.value)));
  controls.offsetY.addEventListener('change', () => save('offsetY', Number(controls.offsetY.value)));
  controls.pointerEvents.addEventListener('change', () => save('pointerEvents', controls.pointerEvents.checked));

  controls.reset.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.storage.sync.set(DEFAULTS, () => {
      // reload popup so controls update
      location.reload();
    });
  });

  controls.close.addEventListener('click', () => window.close());
});
