const api = globalThis.browser || globalThis.chrome;
const LEVELS = [
  ["Off", "A plain old website."],
  ["Gold-plated", "A tasteful gilding."],
  ["Solid gold", "24 karats, every pixel."],
  ["Gaudy", "Gold, sheen and sparkles. More is more."]
];
const box = document.getElementById("lv");
const get = (d) => new Promise((res) => { const p = api.storage.sync.get(d, res); if (p && p.then) p.then(res); });
const set = (o) => new Promise((res) => { const p = api.storage.sync.set(o, res); if (p && p.then) p.then(res); });

const draw = (cur) => {
  box.textContent = "";
  LEVELS.forEach(([name, desc], i) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.l = i; b.setAttribute("aria-pressed", String(i === cur));
    const n = document.createElement("b"); n.textContent = name;
    const d = document.createElement("span"); d.textContent = desc;
    b.append(n, d); box.appendChild(b);
  });
};
box.addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b) return;
  const l = +b.dataset.l; await set({ level: l }); draw(l);
});
get({ level: 2 }).then((r) => draw(r.level));
