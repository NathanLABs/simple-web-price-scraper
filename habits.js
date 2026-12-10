/* habits.js — data kebiasaan harian: tambah, centang, hapus, dan hitung rentetan (streak). */
const Habits = (() => {
  const KEY = 'pht.habits';
  let list = Store.get(KEY, []); // [{ id, name, done: ['2026-12-10', ...] }]
  const save = () => Store.set(KEY, list);

  return {
    all: () => list,
    isDone: (h) => h.done.includes(Store.today()),
    add(name) {
      name = name.trim().slice(0, 40);
      if (!name) return false;
      list.push({ id: Date.now().toString(36), name, done: [] });
      save();
      return true;
    },
    toggle(id) {
      const h = list.find((x) => x.id === id);
      if (!h) return;
      const t = Store.today();
      h.done = h.done.includes(t) ? h.done.filter((d) => d !== t) : [...h.done, t];
      save();
    },
    remove(id) { list = list.filter((h) => h.id !== id); save(); },
    // Jumlah hari beruntun hingga hari ini (atau kemarin bila hari ini belum dicentang)
    streak(h) {
      const d = new Date();
      if (!h.done.includes(Store.dateKey(d))) d.setDate(d.getDate() - 1);
      let n = 0;
      while (h.done.includes(Store.dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
      return n;
    }
  };
})();
