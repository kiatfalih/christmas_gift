/*
  Background music (Daniel Caesar - Get You).
  Plays softly through the story, gets a little louder on the song chapter
  (page 6), then drops back down for the final letter.
  Browsers only allow audio after a tap, so it starts when the gift is opened.
*/
const MUSIC_SRC = "assets/get-you.mp3";
const MUSIC_VOL = { quiet: 0.12, song: 0.3 }; // 0 - 1, keep these low

const bgm = new Audio(MUSIC_SRC);
bgm.loop = true;
bgm.preload = "auto";

const musicBtn = document.getElementById("musicBtn");
let musicOn = false;
let musicMuted = false;
let musicLevel = 0;
let musicRaf = 0;
let musicGain = null;

/* iPhones ignore audio.volume, so use a Web Audio gain node there instead. */
const isIOS =
  /iP(hone|ad|od)/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

function applyLevel(v) {
  if (musicGain) musicGain.gain.value = v;
  else bgm.volume = Math.max(0, Math.min(1, v));
}

function fadeMusic(target, ms, done) {
  cancelAnimationFrame(musicRaf);
  const from = musicLevel;
  const t0 = performance.now();
  (function step(now) {
    const u = Math.min(1, (now - t0) / ms);
    musicLevel = from + (target - from) * u;
    applyLevel(musicMuted ? 0 : musicLevel);
    if (u < 1) musicRaf = requestAnimationFrame(step);
    else if (done) done();
  })(t0);
}

function startMusic() {
  if (musicOn) return;
  musicOn = true;
  if (isIOS && !musicGain) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      const src = ctx.createMediaElementSource(bgm);
      musicGain = ctx.createGain();
      src.connect(musicGain);
      musicGain.connect(ctx.destination);
      ctx.resume();
    } catch (e) {
      musicGain = null;
    }
  }
  musicLevel = 0;
  applyLevel(0);
  const p = bgm.play();
  if (p && p.catch) p.catch(() => (musicOn = false));
  musicBtn.classList.remove("hidden");
  fadeMusic(MUSIC_VOL.quiet, 3000);
}

function setMusicForPage(n) {
  if (!musicOn) return;
  if (n === 0) {
    // back to the start: fade out and reset
    fadeMusic(0, 700, () => {
      if (page !== 0) return;
      bgm.pause();
      bgm.currentTime = 0;
      musicOn = false;
      musicBtn.classList.add("hidden");
    });
    return;
  }
  fadeMusic(n === 6 ? MUSIC_VOL.song : MUSIC_VOL.quiet, 1800);
}

musicBtn.addEventListener("click", () => {
  musicMuted = !musicMuted;
  musicBtn.classList.toggle("muted", musicMuted);
  musicBtn.setAttribute("aria-pressed", String(musicMuted));
  applyLevel(musicMuted ? 0 : musicLevel);
});

/* pause when the tab is hidden, resume when it comes back */
document.addEventListener("visibilitychange", () => {
  if (!musicOn) return;
  if (document.hidden) bgm.pause();
  else bgm.play().catch(() => {});
});
