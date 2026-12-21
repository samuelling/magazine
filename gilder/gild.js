// Gild-er: tints the whole page gold, at the level picked in the popup.
// 0 Off · 1 Gold-plated · 2 Solid gold · 3 Gaudy (sheen + sparkles)
(() => {
  const api = globalThis.browser || globalThis.chrome;
  const STYLE = "gilder-style", FX = "gilder-fx";
  const FILTERS = [
    "",
    "sepia(.7) saturate(1.7) hue-rotate(-8deg)",
    "sepia(1) saturate(3.2) hue-rotate(-10deg) contrast(1.08) brightness(1.03)",
    "sepia(1) saturate(4.2) hue-rotate(-12deg) contrast(1.15) brightness(1.06)"
  ];

  const css = (l) => !l ? "" : `
    html { filter: ${FILTERS[l]} !important; }
    #${FX} .k { position: fixed; right: 14px; bottom: 14px; z-index: 2147483647; pointer-events: none;
      font: 700 13px/1 Georgia, serif; letter-spacing: .08em; padding: 8px 10px; border-radius: 999px;
      background: radial-gradient(circle at 35% 30%, #fff4b8, #d8a83a 55%, #7a5512); color: #3f2a06;
      box-shadow: 0 2px 6px rgba(0,0,0,.35); }
    #${FX} .sh { position: fixed; inset: 0; z-index: 2147483646; pointer-events: none;
      background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.5) 50%, transparent 65%);
      background-size: 300% 100%; mix-blend-mode: overlay; animation: gilder-sheen 4s linear infinite; }
    #${FX} .st { position: fixed; z-index: 2147483646; pointer-events: none; width: 14px; height: 14px; background: #fff8d0;
      clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
      animation: gilder-tw 2.4s ease-in-out infinite; opacity: 0; }
    @keyframes gilder-sheen { from { background-position: 150% 0; } to { background-position: -50% 0; } }
    @keyframes gilder-tw { 0%, 100% { opacity: 0; transform: scale(.3); } 50% { opacity: 1; transform: scale(1) rotate(45deg); } }
    @media (prefers-reduced-motion: reduce) { #${FX} * { animation: none !important; } #${FX} .st { opacity: .8; } }`;

  const apply = (l) => {
    l = Math.max(0, Math.min(3, l | 0));
    const root = document.documentElement;
    if (!root) return;
    let st = document.getElementById(STYLE);
    if (!st) { st = document.createElement("style"); st.id = STYLE; root.appendChild(st); }
    st.textContent = css(l);
    let fx = document.getElementById(FX);
    if (!fx) { fx = document.createElement("div"); fx.id = FX; fx.setAttribute("aria-hidden", "true"); root.appendChild(fx); }
    fx.textContent = "";
    if (l >= 2) { const k = document.createElement("div"); k.className = "k"; k.textContent = "24K"; fx.appendChild(k); }
    if (l >= 3) {
      const sh = document.createElement("div"); sh.className = "sh"; fx.appendChild(sh);
      for (let i = 0; i < 16; i++) {
        const s = document.createElement("div"); s.className = "st";
        s.style.left = (Math.random() * 96) + "vw"; s.style.top = (Math.random() * 94) + "vh";
        s.style.animationDelay = (Math.random() * 2.4).toFixed(2) + "s";
        const z = 8 + Math.random() * 14; s.style.width = s.style.height = z + "px";
        fx.appendChild(s);
      }
    }
  };

  const get = (d) => new Promise((res) => { const p = api.storage.sync.get(d, res); if (p && p.then) p.then(res); });
  get({ level: 2 }).then((r) => apply(r.level));
  api.storage.onChanged.addListener((ch) => { if (ch.level) apply(ch.level.newValue); });
})();
