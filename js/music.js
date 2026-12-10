/**
 * AMARAS TOUR - Ambient Atmosphere Music Player (Komitas Jazz)
 * - Gently fades in from barely audible (0.01) to soft ambient volume (0.18)
 * - Remembers if the user muted music so subsequent visits stay silent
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
  let fadeTimer = null;
  let lastToggleAt = 0;

  try {
    audio.volume = START_VOLUME;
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

  const unlockEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];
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
      try {
        audio.volume = Math.min(target, Math.max(START_VOLUME, vol));
      } catch (e) {}
      if (progress >= 1) {
        try {
          audio.volume = target;
        } catch (e) {}
        clearFadeTimer();
      }
    }, FADE_TICK_MS);
  }

  function fadeInAudio(target = TARGET_VOLUME, durationMs = ENTRY_FADE_MS) {
    if (!audio) return;
    clearFadeTimer();

    if (isIOS) {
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

    try {
      audio.volume = START_VOLUME;
    } catch (e) {}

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

    if (isIOS) {
      stopAudioImmediately();
      return;
    }

    let currentVol = typeof audio.volume === 'number' ? audio.volume : TARGET_VOLUME;
    const steps = Math.max(1, Math.round(durationMs / 25));
    const stepTime = durationMs / steps;
    const volStep = currentVol / steps;

    fadeTimer = setInterval(() => {
      currentVol -= volStep;
      if (currentVol > 0.015) {
        try {
          audio.volume = Math.max(0, currentVol);
        } catch (e) {}
      } else {
        try {
          audio.volume = 0;
        } catch (e) {}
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

  btn.addEventListener('touchend', function (e) {
    e.preventDefault();
    e.stopPropagation();
    window.toggleAmarasMusic(e);
  }, { passive: false });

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
