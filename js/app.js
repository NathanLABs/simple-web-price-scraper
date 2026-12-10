/* app.js — menghubungkan Timer & Habits dengan tampilan (DOM). */
(() => {
  const $ = (id) => document.getElementById(id);
  const RING = 2 * Math.PI * 100;      // keliling lingkaran (r = 100)
  const SESSIONS_KEY = 'pht.sessions'; // { 'YYYY-MM-DD': jumlah sesi }

  const el = {
    time: $('time'), ring: $('ring'), modeLabel: $('mode-label'),
    toggle: $('toggle'), reset: $('reset'), sessions: $('sessions'),
    tabs: document.querySelectorAll('.tab'),
    form: $('habit-form'), input: $('habit-input'),
    list: $('habit-list'), summary: $('habit-summary')
  };
  el.ring.style.strokeDasharray = RING;

  const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  /* ---------- Timer ---------- */
  function renderTimer(s) {
    el.time.textContent = fmt(s.remaining);
    el.modeLabel.textContent = s.label;
    el.ring.style.strokeDashoffset = RING * (1 - s.remaining / s.total);
    el.toggle.textContent = s.running ? 'Jeda' : 'Mulai';
    document.body.dataset.mode = s.mode;
    document.title = `${fmt(s.remaining)} · ${s.label}`;
    el.tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.mode === s.mode)));
  }

  const sessionsToday = () => Store.get(SESSIONS_KEY, {})[Store.today()] || 0;
  const renderSessions = () => { el.sessions.textContent = sessionsToday(); };

  function beep() { // bunyi pendek dari Web Audio, tanpa file audio
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      osc.frequency.value = 880;
      osc.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch { /* browser tidak mendukung */ }
  }

  function onFinish(mode) {
    beep();
    if (mode !== 'focus') return Timer.setMode('focus');
    const all = Store.get(SESSIONS_KEY, {});
    all[Store.today()] = sessionsToday() + 1;
    Store.set(SESSIONS_KEY, all);
    renderSessions();
    Timer.setMode(sessionsToday() % 4 === 0 ? 'long' : 'short'); // istirahat panjang tiap 4 sesi
  }

  Timer.init({ onTick: renderTimer, onFinish });
  el.toggle.addEventListener('click', () => Timer.toggle());
  el.reset.addEventListener('click', () => Timer.reset());
  el.tabs.forEach((t) => t.addEventListener('click', () => Timer.setMode(t.dataset.mode)));

  /* ---------- Kebiasaan ---------- */
  function renderHabits() {
    const items = Habits.all();
    el.list.replaceChildren();
    items.forEach((h) => {
      const li = document.createElement('li');
      li.className = 'habit';

      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = Habits.isDone(h);
      box.addEventListener('change', () => { Habits.toggle(h.id); renderHabits(); });
      const name = document.createElement('span');
      name.textContent = h.name; // textContent (bukan innerHTML) agar aman dari injeksi HTML
      label.append(box, name);

      const n = Habits.streak(h);
      const streak = document.createElement('small');
      streak.textContent = n ? `${n} hari beruntun` : 'Belum ada rentetan';

      const del = document.createElement('button');
      del.className = 'icon-btn';
      del.textContent = 'Hapus';
      del.setAttribute('aria-label', `Hapus kebiasaan ${h.name}`);
      del.addEventListener('click', () => { Habits.remove(h.id); renderHabits(); });

      li.append(label, streak, del);
      el.list.append(li);
    });
    const done = items.filter((h) => Habits.isDone(h)).length;
    el.summary.textContent = items.length
      ? `${done} dari ${items.length} kebiasaan selesai hari ini.`
      : 'Belum ada kebiasaan. Tambahkan satu di atas untuk mulai.';
  }

  el.form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (Habits.add(el.input.value)) { el.input.value = ''; renderHabits(); }
  });

  /* ---------- Mulai ---------- */
  renderTimer(Timer.state());
  renderSessions();
  renderHabits();
})();
