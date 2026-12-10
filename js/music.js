/**
 * AMARAS TOUR - Ambient Atmosphere Music Player (Komitas Jazz)
 * - Gently fades in from barely audible (0.01) to soft ambient volume (0.18)
 * - Uses Web Audio GainNode on iOS Safari so volume ramps smoothly on iPhone/iPad
 * - Remembers if the user muted music so subsequent visits stay silent
 * - Guards against accidental scroll-taps and pauses cleanly when mobile browser hides
 */
(function () {
  const audio = document.getElementById('amarasAtmosphereAudio');
  const btn = document.getElementById('amarasMusicBtn');
  if (!audio || !btn) return;

  const STORAGE_KEY = 'amaras_music_pref';
  const START_VOLUME = 0.01;
  const TARGET_VOLUME = 0.18;
  const ENTRY_FADE_MS = 4500;
  const MANUAL_FADE_MS = 1200;
  const FADE_OUT_MS = 300;
  const FADE_TICK_MS = 40;
  const TOUCH_DRAG_THRESHOLD_PX = 10;

  function getSavedPref() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function savePref(val) {
    try {
      localStorage.setItem(STORAGE_KEY, val);
    } catch (e) {}
  }

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  const savedPref = getSavedPref();
  let manuallyPaused = savedPref === 'off';
  let pausedByVisibility = false;
  let fadeTimer = null;
  let lastToggleAt = 0;
  let touchStartX = 0;
  let touchStartY = 0;

  // Web Audio GainNode for iOS Safari (where audio.volume is read-only)
  let iosAudioCtx = null;
  let iosGainNode = null;
  let iosSourceConnected = false;

  function ensureIOSGainNode() {
    if (!isIOS || iosSourceConnected) return Boolean(iosGainNode && iosAudioCtx);
    const isHttp = typeof window.location === 'object' && /^https?:$/i.test(window.location.protocol);
    if (!isHttp) return false;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (typeof AudioCtx !== 'function') return false;

    try {
      iosAudioCtx = new AudioCtx();
      const source = iosAudioCtx.createMediaElementSource(audio);
      iosGainNode = iosAudioCtx.createGain();
      iosGainNode.gain.setValueAtTime(START_VOLUME, iosAudioCtx.currentTime);
      source.connect(iosGainNode);
      iosGainNode.connect(iosAudioCtx.destination);
      iosSourceConnected = true;
      return true;
    } catch (e) {
      iosAudioCtx = null;
      iosGainNode = null;
      iosSourceConnected = false;
      return false;
    }
  }

  function setCurrentVolume(val) {
    const clamped = Math.min(1, Math.max(0, val));
    if (iosGainNode && iosAudioCtx) {
      try {
        iosGainNode.gain.value = clamped;
      } catch (e) {}
    } else if (!isIOS) {
      try {
        audio.volume = clamped;
      } catch (e) {}
    }
  }

  function getCurrentVolume() {
    if (iosGainNode && iosAudioCtx) {
      return typeof iosGainNode.gain.value === 'number' ? iosGainNode.gain.value : TARGET_VOLUME;
    }
    return typeof audio.volume === 'number' ? audio.volume : TARGET_VOLUME;
  }

  try {
    if (!isIOS) audio.volume = START_VOLUME;
  } catch (e) {}

  function getTitles() {
    const lang = (
      window.currentLang ||
      (function () {
        try {
          return localStorage.getItem('amaras_preferred_lang') || localStorage.getItem('amaras_lang');
        } catch (e) {
          return null;
        }
      })() ||
      'RU'
    ).toUpperCase();

    if (lang === 'HY') {
      return {
        on: 'Անջատել ֆոնային երաժշտությունը (Կոմիտաս — Jazz)',
        off: 'Միացնել ֆոնային երաժշտությունը (Կոմիտաս — Jazz)'
      };
    }
    if (lang === 'ENG') {
      return {
        on: 'Mute ambient background music (Komitas — Jazz)',
        off: 'Play ambient background music (Komitas — Jazz)'
      };
    }
    return {
      on: 'Отключить атмосферную музыку (Комитас — Jazz)',
      off: 'Включить атмосферную музыку (Комитас — Jazz)'
    };
  }

  function updateBtnUI(isPlaying) {
    const titles = getTitles();
    if (isPlaying) {
      btn.classList.remove('is-muted');
      btn.classList.add('is-playing');
      btn.setAttribute('title', titles.on);
      btn.setAttribute('aria-label', titles.on);
    } else {
      btn.classList.remove('is-playing');
      btn.classList.add('is-muted');
      btn.setAttribute('title', titles.off);
      btn.setAttribute('aria-label', titles.off);
    }
  }

  audio.addEventListener('play', () => updateBtnUI(true));
  audio.addEventListener('pause', () => updateBtnUI(false));
  audio.addEventListener('ended', () => updateBtnUI(false));

  const unlockEvents = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown'];
  const preloader = document.getElementById('amarasPreloader');

  function removeUnlockListeners() {
    unlockEvents.forEach(evt => window.removeEventListener(evt, unlockAudio, { capture: true }));
    if (preloader) {
      preloader.removeEventListener('click', unlockAudio);
    }
  }

  function clearFadeTimer() {
    if (fadeTimer !== null) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  function stopAudioImmediately() {
    clearFadeTimer();
    try {
      audio.pause();
    } catch (e) {}
    updateBtnUI(false);
  }

  function startEaseInLoop(target, durationMs) {
    clearFadeTimer();
    const startTime = Date.now();
    fadeTimer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = progress * progress; // Quadratic ease-in: very gentle start
      const vol = START_VOLUME + (target - START_VOLUME) * eased;
      setCurrentVolume(Math.min(target, Math.max(START_VOLUME, vol)));
      if (progress >= 1) {
        setCurrentVolume(target);
        clearFadeTimer();
      }
    }, FADE_TICK_MS);
  }

  function fadeInAudio(target = TARGET_VOLUME, durationMs = ENTRY_FADE_MS) {
    if (!audio) return;
    clearFadeTimer();

    if (isIOS) {
      const hasGain = ensureIOSGainNode();
      if (hasGain && iosGainNode && iosAudioCtx) {
        try {
          if (iosAudioCtx.state === 'suspended' && typeof iosAudioCtx.resume === 'function') {
            iosAudioCtx.resume().catch(() => {});
          }
          iosGainNode.gain.setValueAtTime(START_VOLUME, iosAudioCtx.currentTime);
        } catch (e) {}

        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            removeUnlockListeners();
            startEaseInLoop(target, durationMs);
          }).catch(() => {
            updateBtnUI(false);
          });
        } else {
          removeUnlockListeners();
          startEaseInLoop(target, durationMs);
        }
        return;
      }

      // Fallback on iOS when Web Audio is unavailable (e.g. file://)
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          removeUnlockListeners();
        }).catch(() => {
          updateBtnUI(false);
        });
      } else {
        removeUnlockListeners();
      }
      return;
    }

    setCurrentVolume(START_VOLUME);

    const playPromise = audio.play();
    if (playPromise !== undefined && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        removeUnlockListeners();
        startEaseInLoop(target, durationMs);
      }).catch(() => {
        updateBtnUI(false);
      });
    } else {
      removeUnlockListeners();
      startEaseInLoop(target, durationMs);
    }
  }

  function fadeOutAndPause(durationMs = FADE_OUT_MS) {
    if (!audio) return;
    clearFadeTimer();

    if (isIOS && !(iosGainNode && iosAudioCtx)) {
      stopAudioImmediately();
      return;
    }

    let currentVol = getCurrentVolume();
    const steps = Math.max(1, Math.round(durationMs / 25));
    const stepTime = durationMs / steps;
    const volStep = currentVol / steps;

    fadeTimer = setInterval(() => {
      currentVol -= volStep;
      if (currentVol > 0.015) {
        setCurrentVolume(Math.max(0, currentVol));
      } else {
        setCurrentVolume(0);
        stopAudioImmediately();
      }
    }, stepTime);

    setTimeout(() => {
      if (!audio.paused && manuallyPaused) {
        stopAudioImmediately();
      }
    }, durationMs + 80);
  }

  function unlockAudio(e) {
    if (manuallyPaused) return;
    if (e && e.target && e.target.closest && e.target.closest('#amarasMusicBtn')) {
      return;
    }
    if (audio.paused) {
      fadeInAudio(TARGET_VOLUME, ENTRY_FADE_MS);
    } else {
      removeUnlockListeners();
    }
  }

  window.toggleAmarasMusic = function (e) {
    const now = Date.now();
    if (now - lastToggleAt < 250) {
      if (e) {
        if (e.stopPropagation) e.stopPropagation();
        if (e.preventDefault) e.preventDefault();
      }
      return;
    }
    lastToggleAt = now;

    if (e) {
      if (e.stopPropagation) e.stopPropagation();
      if (e.preventDefault) e.preventDefault();
    }

    removeUnlockListeners();
    pausedByVisibility = false;

    if (audio.paused) {
      manuallyPaused = false;
      savePref('on');
      fadeInAudio(TARGET_VOLUME, MANUAL_FADE_MS);
    } else {
      manuallyPaused = true;
      savePref('off');
      fadeOutAndPause(FADE_OUT_MS);
    }
  };

  // Scroll-safe touch handling for Android & iOS
  btn.addEventListener('touchstart', function (e) {
    if (e.touches && e.touches.length > 0) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  btn.addEventListener('touchend', function (e) {
    if (e.changedTouches && e.changedTouches.length > 0) {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > TOUCH_DRAG_THRESHOLD_PX || Math.abs(dy) > TOUCH_DRAG_THRESHOLD_PX) {
        return;
      }
    }
    e.preventDefault();
    e.stopPropagation();
    window.toggleAmarasMusic(e);
  }, { passive: false });

  // Pause cleanly when mobile browser goes to background; resume if it wasn't muted
  if (typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (!audio.paused) {
          pausedByVisibility = true;
          stopAudioImmediately();
        }
      } else {
        if (pausedByVisibility && !manuallyPaused) {
          pausedByVisibility = false;
          fadeInAudio(TARGET_VOLUME, MANUAL_FADE_MS);
        }
      }
    });
  }

  if (manuallyPaused) {
    try {
      audio.pause();
    } catch (e) {}
    updateBtnUI(false);
  } else {
    unlockEvents.forEach(evt => window.addEventListener(evt, unlockAudio, { capture: true }));
    if (preloader) {
      preloader.addEventListener('click', unlockAudio);
    }
    fadeInAudio(TARGET_VOLUME, ENTRY_FADE_MS);
  }
})();
