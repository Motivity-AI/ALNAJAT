/* ALNAJAT CINEMATIC DIRECTOR v1
   Additive presentation layer. Does not alter canonical story data, choices,
   effects, endings, save keys, analytics, or network behavior. */
(function () {
  "use strict";
  if (window.__ALNAJAT_CINEMATIC_DIRECTOR_V1__) return;
  window.__ALNAJAT_CINEMATIC_DIRECTOR_V1__ = true;

  const KEY = "alnajat_cinematic_v1";
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  const state = { enabled: true, intensity: "balanced", scene: "", chapter: "", chapterTimer: null };
  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && typeof saved.enabled === "boolean") state.enabled = saved.enabled;
      if (saved && ["subtle", "balanced"].includes(saved.intensity)) state.intensity = saved.intensity;
    } catch (_) {}
  };
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify({ enabled: state.enabled, intensity: state.intensity })); } catch (_) {} };
  const language = () => document.documentElement.lang === "en" ? "en" : "ar";
  const t = (ar, en) => language() === "en" ? en : ar;

  const style = document.createElement("style");
  style.textContent = `
    #app.alnajat-cinema { position:relative; isolation:isolate; }
    #app.alnajat-cinema::before { content:""; position:fixed; inset:0; z-index:-1; pointer-events:none;
      background:radial-gradient(ellipse at 50% 38%,transparent 42%,rgba(20,13,8,.10) 100%);
      opacity:.65; transition:opacity .5s ease; }
    #app.alnajat-cinema::after { content:""; position:fixed; inset:0; z-index:4; pointer-events:none;
      background:linear-gradient(180deg,rgba(16,12,9,.08),transparent 18%,transparent 82%,rgba(16,12,9,.09));
      opacity:.5; }
    #app.alnajat-cinema.cinema-subtle::before,#app.alnajat-cinema.cinema-subtle::after { opacity:.22; }
    #app.alnajat-cinema.cinema-off::before,#app.alnajat-cinema.cinema-off::after { opacity:0; }
    #app.alnajat-cinema .art { transform-origin:50% 50%; will-change:transform; transition:transform 1.2s cubic-bezier(.2,.7,.2,1),filter .8s ease; }
    #app.alnajat-cinema.cinema-live .art { animation:alnajat-camera-drift 12s ease-in-out both; }
    #app.alnajat-cinema.cinema-live .tx { animation:alnajat-text-arrive .65s ease both; }
    #app.alnajat-cinema .ch { position:relative; }
    #app.alnajat-cinema .ch::after { content:""; display:block; width:44px; height:2px; margin-top:7px;
      background:var(--ac); transform-origin:right; animation:alnajat-line-in .8s ease both; }
    #app.alnajat-cinema[dir="ltr"] .ch::after { transform-origin:left; }
    #alnajat-cinema-bar { display:flex; align-items:center; justify-content:space-between; gap:8px;
      margin:6px 0 12px; padding:7px 10px; border:1px solid var(--bd); border-radius:10px;
      background:color-mix(in srgb,var(--card) 88%,transparent); color:var(--mut); font-size:var(--fs-small); }
    #alnajat-cinema-bar .cinema-state { display:flex; align-items:center; gap:7px; min-width:0; }
    #alnajat-cinema-bar .cinema-dot { width:7px; height:7px; flex:0 0 7px; border-radius:50%; background:var(--ac); }
    #alnajat-cinema-bar button { font:inherit; border:1px solid var(--bd); border-radius:7px; padding:5px 9px;
      color:var(--fg); background:var(--card); min-height:34px; cursor:pointer; }
    #alnajat-cinema-bar button:focus-visible { outline:2px solid var(--ac); outline-offset:2px; }

    #alnajat-chapter-card { position:fixed; inset:0; z-index:99980; display:grid; place-items:center; padding:24px;
      pointer-events:none; opacity:0; visibility:hidden; background:radial-gradient(ellipse at center,rgba(17,13,10,.76),rgba(10,8,7,.94));
      -webkit-backdrop-filter:blur(3px); backdrop-filter:blur(3px); transition:opacity .38s ease,visibility .38s ease; }
    #alnajat-chapter-card.show { opacity:1; visibility:visible; }
    #alnajat-chapter-card .ac-chapter-frame { width:min(620px,100%); text-align:center; padding:clamp(28px,7vw,54px) 18px;
      border-block:1px solid rgba(224,129,63,.55); transform:translateY(14px) scale(.985); transition:transform .65s cubic-bezier(.2,.7,.2,1); }
    #alnajat-chapter-card.show .ac-chapter-frame { transform:none; }
    #alnajat-chapter-card .ac-chapter-kicker { color:#e5b27f; font:600 11px/1.5 system-ui,sans-serif; letter-spacing:.22em; margin-bottom:14px; }
    #alnajat-chapter-card .ac-chapter-title { color:#fff5e8; font:700 clamp(24px,6vw,42px)/1.45 "Segoe UI",Tahoma,Arial,sans-serif; text-wrap:balance; }
    #alnajat-chapter-card .ac-chapter-rule { width:46px; height:2px; margin:20px auto 0; background:#d17b42; }
    @keyframes alnajat-camera-drift { 0%{transform:scale(1) translate3d(0,0,0);filter:saturate(.92)} 100%{transform:scale(1.035) translate3d(0,-1px,0);filter:saturate(1.04)} }
    @keyframes alnajat-text-arrive { from{opacity:.35;transform:translateY(9px)} to{opacity:1;transform:none} }
    @keyframes alnajat-line-in { from{transform:scaleX(0);opacity:0} to{transform:scaleX(1);opacity:1} }
    @media (prefers-reduced-motion:reduce) {
      #app.alnajat-cinema *,#app.alnajat-cinema *::before,#app.alnajat-cinema *::after {
        animation-duration:.01ms !important; animation-iteration-count:1 !important; scroll-behavior:auto !important;
        transition-duration:.01ms !important;
      }
      #app.alnajat-cinema .art { transform:none !important; }
    }
    @media (max-width:380px) { #alnajat-cinema-bar { padding:6px 8px; } }
  `;
  document.head.appendChild(style);

  function app() { return document.getElementById("app"); }
  function showChapterCard(title) {
    const root = app();
    if (root) root.setAttribute("data-cinema-chapter", title);
    if (!state.enabled) return;
    const motionAllowed = !(reduced && reduced.matches);
    let card = document.getElementById("alnajat-chapter-card");
    if (!card) {
      card = document.createElement("div");
      card.id = "alnajat-chapter-card";
      card.setAttribute("aria-hidden", "true");
      card.innerHTML = '<div class="ac-chapter-frame"><div class="ac-chapter-kicker"></div><div class="ac-chapter-title"></div><div class="ac-chapter-rule"></div></div>';
      document.body.appendChild(card);
    }
    const titleNode = card.querySelector(".ac-chapter-title");
    const kicker = card.querySelector(".ac-chapter-kicker");
    if (titleNode) titleNode.textContent = title;
    if (kicker) kicker.textContent = t("النجاة · رحلة لا تُنسى", "ALNAJAT · THE JOURNEY");
    card.classList.remove("show");
    if (!motionAllowed) return;
    void card.offsetWidth;
    card.classList.add("show");
    if (state.chapterTimer) clearTimeout(state.chapterTimer);
    state.chapterTimer = setTimeout(function () { card.classList.remove("show"); }, state.intensity === "subtle" ? 1100 : 1850);
  }
  function sync() {
    const root = app();
    if (!root) return;
    root.classList.add("alnajat-cinema");
    root.classList.toggle("cinema-off", !state.enabled);
    root.classList.toggle("cinema-subtle", state.enabled && state.intensity === "subtle");
    root.classList.toggle("cinema-live", state.enabled && !(reduced && reduced.matches));
    root.setAttribute("data-cinematic", state.enabled ? state.intensity : "off");
    const chapterCard = document.getElementById("alnajat-chapter-card");
    if (chapterCard && (!state.enabled || (reduced && reduced.matches))) chapterCard.classList.remove("show");
    const bar = document.getElementById("alnajat-cinema-bar");
    if (bar) {
      const label = bar.querySelector("[data-cinema-label]");
      const button = bar.querySelector("button");
      if (label) label.textContent = state.enabled
        ? t("الإخراج السينمائي مفعّل", "Cinematic direction on")
        : t("الإخراج السينمائي متوقف", "Cinematic direction off");
      if (button) {
        button.textContent = state.enabled ? t("إيقاف الحركة", "Reduce motion") : t("تشغيل الحركة", "Enable motion");
        button.setAttribute("aria-pressed", state.enabled ? "true" : "false");
      }
    }
  }
  function ensureBar() {
    const root = app();
    if (!root || root.querySelector("#alnajat-cinema-bar") || !root.querySelector(".tx")) return;
    const bar = document.createElement("div");
    bar.id = "alnajat-cinema-bar";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", t("إعدادات الحركة السينمائية", "Cinematic motion settings"));
    bar.innerHTML = '<span class="cinema-state"><i class="cinema-dot" aria-hidden="true"></i><span data-cinema-label></span></span><button type="button"></button>';
    bar.querySelector("button").addEventListener("click", function () {
      state.enabled = !state.enabled;
      persist(); sync();
    });
    const heading = root.querySelector(".ch");
    const art = root.querySelector(".art");
    if (heading) heading.insertAdjacentElement("afterend", bar);
    else if (art) art.insertAdjacentElement("beforebegin", bar);
    else {
      const text = root.querySelector(".tx");
      if (text) text.insertAdjacentElement("beforebegin", bar);
    }
    sync();
  }
  function markScene() {
    const root = app();
    if (!root) return;
    const heading = root.querySelector(".ch");
    const text = root.querySelector(".tx");
    const id = (typeof window.id !== "undefined" && window.id) ? String(window.id) : "";
    const chapterTitle = heading ? heading.textContent.trim() : "";
    if (chapterTitle && chapterTitle !== state.chapter) {
      state.chapter = chapterTitle;
      showChapterCard(chapterTitle);
    }
    const signature = id + "|" + (heading ? heading.textContent : "") + "|" + (text ? text.textContent.slice(0, 80) : "");
    if (signature !== state.scene) {
      state.scene = signature;
      root.classList.remove("cinema-live");
      void root.offsetWidth;
      ensureBar();
      sync();
    } else ensureBar();
  }
  function wrap(name, after) {
    const original = window[name];
    if (typeof original !== "function" || original.__cinemaWrapped) return;
    const wrapped = function () {
      const result = original.apply(this, arguments);
      try { after(); } catch (error) { console.warn("ALNAJAT cinematic layer:", error); }
      return result;
    };
    wrapped.__cinemaWrapped = true;
    window[name] = wrapped;
  }

  read();
  wrap("renderNode", function () { requestAnimationFrame(markScene); });
  wrap("renderEnding", function () { requestAnimationFrame(markScene); });
  wrap("showMenu", function () {
    const root = app();
    if (root) root.classList.remove("cinema-live");
  });
  document.addEventListener("DOMContentLoaded", function () { requestAnimationFrame(markScene); });
  window.addEventListener("pageshow", function () { requestAnimationFrame(markScene); });
  if (reduced) reduced.addEventListener && reduced.addEventListener("change", sync);
  const observer = new MutationObserver(function () {
    const root = app();
    if (root && root.querySelector(".tx")) ensureBar();
  });
  if (document.documentElement) observer.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(function () { requestAnimationFrame(markScene); }, 0);
  console.log("ALNAJAT Cinematic Director v1 ready — additive, reduced-motion aware.");
})();
