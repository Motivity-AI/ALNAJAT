/* ALNAJAT THEATRE MODE v1
   Optional immersive reading layout. Presentation only: no story, choice, ending,
   analytics, or original-save mutations. Preference is isolated in its own key. */
(function () {
  "use strict";
  if (window.__ALNAJAT_THEATRE_MODE_V1__) return;
  window.__ALNAJAT_THEATRE_MODE_V1__ = true;

  const KEY = "alnajat_theatre_v1";
  const state = { enabled: false };
  const isEnglish = () => document.documentElement.lang === "en";
  const tr = (ar, en) => isEnglish() ? en : ar;

  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    state.enabled = !!(saved && saved.enabled === true);
  } catch (_) {}

  const style = document.createElement("style");
  style.id = "alnajat-theatre-style";
  style.textContent = `
    body.alnajat-theatre {
      --bg:#100e0c; --fg:#f3eadc; --card:#211a14; --mut:#b8a58e;
      --ac:#e0a05e; --bd:#4a392a; background:var(--bg); color:var(--fg);
      color-scheme:dark;
    }
    body.alnajat-theatre::before {
      content:""; position:fixed; inset:0; z-index:0; pointer-events:none;
      background:radial-gradient(ellipse at 50% 24%,rgba(125,75,37,.15),transparent 58%),
        linear-gradient(180deg,#090807 0%,#17110c 52%,#090807 100%);
    }
    body.alnajat-theatre #app {
      position:relative; z-index:1; max-width:min(920px,100%);
      padding-top:clamp(22px,5vh,54px); padding-bottom:clamp(40px,8vh,76px);
    }
    body.alnajat-theatre #app .art {
      /* Story artwork is an inline SVG, not an external image. Keep it visible
         when theatre mode overrides the cinematic reveal animation. */
      display:block !important; visibility:visible !important; opacity:1 !important;
      animation:none !important; transform:none !important; filter:none !important;
      width:100%; height:auto; min-height:120px; aspect-ratio:16/9;
      max-height:52vh; object-fit:contain; overflow:visible;
      border:1px solid #b9865555; border-radius:16px;
      box-shadow:0 22px 70px #0009,0 0 0 1px #fff08;
    }
    body.alnajat-theatre #app .ch {
      margin-top:clamp(20px,4vh,36px); font-size:clamp(.9rem,2vw,1.02rem);
      letter-spacing:.035em;
    }
    body.alnajat-theatre #app .tx {
      max-width:68ch; margin:clamp(22px,4vh,34px) auto;
      font-size:clamp(1.06rem,2.2vw,1.28rem); line-height:2.05;
      letter-spacing:.005em;
    }
    body.alnajat-theatre #app .st {
      background:#211a14dd; border-color:#4a392a;
      box-shadow:0 10px 32px #0003;
    }
    body.alnajat-theatre #app .btn {
      background:#211a14; border-color:#574431; color:#f3eadc;
    }
    body.alnajat-theatre #app .btn.pri { background:#a95b2b; border-color:transparent; }
    body.alnajat-theatre #mb { background:#211a14; color:#f3eadc; border-color:#574431; }
    #alnajat-cinema-bar {
      position:relative; z-index:20; flex-wrap:wrap; row-gap:8px;
      overflow:visible; isolation:isolate;
    }
    #alnajat-cinema-bar .cinema-state { flex:1 1 100%; }
    #alnajat-cinema-bar button {
      display:inline-flex; align-items:center; justify-content:center;
      flex:1 1 calc(50% - 8px); min-width:0; min-height:44px;
      font:inherit; font-size:var(--fs-small); font-weight:700;
      border:1px solid var(--bd); border-radius:9px;
      padding:8px 10px; color:var(--fg); background:var(--card);
      cursor:pointer; white-space:normal; line-height:1.35;
      touch-action:manipulation; pointer-events:auto;
    }
    #alnajat-cinema-bar [data-theatre-toggle] {
      border-color:#b98655; background:#3a281b; color:#fff0dc;
      box-shadow:0 2px 10px #0002;
    }
    body.alnajat-theatre #alnajat-cinema-bar [data-theatre-toggle] {
      background:#a95b2b; border-color:#d69a6c; color:#fff;
    }
    #alnajat-cinema-bar [data-theatre-toggle]:focus-visible {
      outline:2px solid var(--ac); outline-offset:2px;
    }
    body.alnajat-theatre #alnajat-cinema-bar {
      background:#211a14e8; border-color:#574431; color:#d7c5ae;
    }
    @media(max-width:600px) {
      body.alnajat-theatre #app { padding-top:18px; }
      body.alnajat-theatre #app .art { aspect-ratio:16/10; max-height:34vh; border-radius:12px; }
      body.alnajat-theatre #app .tx { margin:18px 2px; font-size:1.04rem; line-height:1.95; }
    }
    @media(prefers-reduced-motion:reduce) {
      body.alnajat-theatre::before { scroll-behavior:auto; }
    }
  `;
  document.head.appendChild(style);

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify({ enabled: state.enabled })); } catch (_) {}
  }
  function sync() {
    document.body.classList.toggle("alnajat-theatre", state.enabled);
    const bar = document.getElementById("alnajat-cinema-bar");
    const button = bar && bar.querySelector("[data-theatre-toggle]");
    if (button) {
      button.textContent = state.enabled
        ? tr("إغلاق المسرح","Exit theatre")
        : tr("وضع سينمائي","Theatre mode");
      button.setAttribute("aria-pressed", state.enabled ? "true" : "false");
      button.setAttribute("aria-label", state.enabled
        ? tr("إيقاف وضع المشاهدة السينمائي","Exit immersive theatre mode")
        : tr("تفعيل وضع المشاهدة السينمائي","Enable immersive theatre mode"));
    }
  }
  function ensureControl() {
    const root = document.getElementById("app");
    if (!root || !root.querySelector(".tx")) return;
    let bar = document.getElementById("alnajat-cinema-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "alnajat-cinema-bar";
      bar.setAttribute("role", "group");
      bar.setAttribute("aria-label", tr("إعدادات المشاهدة السينمائية", "Cinematic viewing settings"));
      bar.innerHTML = '<span class="cinema-state"><i class="cinema-dot" aria-hidden="true"></i><span data-cinema-label></span></span>';
      const heading = root.querySelector(".ch");
      if (heading) heading.insertAdjacentElement("afterend", bar);
      else root.querySelector(".tx").insertAdjacentElement("beforebegin", bar);
    }
    if (bar.querySelector("[data-theatre-toggle]")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("data-theatre-toggle", "1");
    button.addEventListener("click", function () {
      state.enabled = !state.enabled;
      persist();
      sync();
    });
    const motionButton = bar.querySelector("button");
    if (motionButton) motionButton.insertAdjacentElement("afterend", button);
    else bar.appendChild(button);
    sync();
  }
  function refresh() { ensureControl(); sync(); }

  const previousLanguageToggle = window.toggleLang;
  if (typeof previousLanguageToggle === "function" && !previousLanguageToggle.__theatreWrapped) {
    const wrapped = function () {
      const result = previousLanguageToggle.apply(this, arguments);
      refresh();
      return result;
    };
    wrapped.__theatreWrapped = true;
    window.toggleLang = wrapped;
  }
  const observer = new MutationObserver(function () {
    const root = document.getElementById("app");
    if (root && root.querySelector(".tx")) ensureControl();
  });
  observer.observe(document.documentElement, { childList:true, subtree:true });
  document.addEventListener("DOMContentLoaded", refresh);
  window.addEventListener("pageshow", refresh);
  setTimeout(refresh, 0);
  console.info("ALNAJAT Theatre Mode v1 ready");
})();
