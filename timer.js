/* timer.js — logika timer Pomodoro (tidak menyentuh tampilan). */
const Timer = (() => {
  // Ubah durasi (menit) di sini
  const MODES = {
    focus: { label: 'Fokus', min: 25 },
    short: { label: 'Istirahat', min: 5 },
    long:  { label: 'Istirahat panjang', min: 15 }
  };
  let mode = 'focus';
  let remaining = MODES.focus.min * 60; // sisa detik
  let endAt = 0;                        // waktu selesai (ms), agar tetap akurat saat tab di latar belakang
  let intervalId = null;
  let cb = { onTick() {}, onFinish() {} };

  const total = () => MODES[mode].min * 60;
  const state = () => ({ mode, remaining, total: total(), running: intervalId !== null, label: MODES[mode].label });
  const secondsLeft = () => Math.max(0, Math.ceil((endAt - Date.now()) / 1000));

  function stop() { clearInterval(intervalId); intervalId = null; }

  function tick() {
    remaining = secondsLeft();
    if (remaining === 0) { stop(); cb.onFinish(mode); }
    cb.onTick(state());
  }

  return {
    init(callbacks) { cb = { ...cb, ...callbacks }; },
    state,
    toggle() {
      if (intervalId !== null) { remaining = secondsLeft(); stop(); }          // jeda
      else { endAt = Date.now() + remaining * 1000; intervalId = setInterval(tick, 250); } // mulai
      cb.onTick(state());
    },
    reset() { stop(); remaining = total(); cb.onTick(state()); },
    setMode(m) { if (!MODES[m]) return; stop(); mode = m; remaining = total(); cb.onTick(state()); }
  };
})();
