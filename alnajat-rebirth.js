/* ALNAJAT REBIRTH — ذاكرة وطن
   Additive visual and optional companion-story layer.
   Never edits canonical scenes, choices, endings, timeline, or original save keys.
   No analytics, remote assets, or network requests. */
(function () {
  "use strict";
  if (window.__ALNAJAT_REBIRTH_V1__) return;
  window.__ALNAJAT_REBIRTH_V1__ = true;

  const PREF_KEY = "alnajat_rebirth_preferences_v1";
  const JOURNAL_KEY = "alnajat_rebirth_journal_v1";
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  const defaults = { enabled: true, palette: "auto" };
  let prefs = Object.assign({}, defaults);
  let journal = [];
  try {
    const saved = JSON.parse(localStorage.getItem(PREF_KEY) || "null");
    if (saved && typeof saved === "object") prefs = Object.assign({}, defaults, saved);
    if (!["auto", "dawn", "night", "earth"].includes(prefs.palette)) prefs.palette = "auto";
    const entries = JSON.parse(localStorage.getItem(JOURNAL_KEY) || "[]");
    if (Array.isArray(entries)) journal = entries.filter(x => typeof x === "string").slice(0, 8);
  } catch (_) { prefs = Object.assign({}, defaults); journal = []; }

  const fragments = [
    {
      id: "key",
      icon: "🗝️",
      arTitle: "المفتاح الذي لم يفتح باباً",
      enTitle: "The key that opened no door",
      ar: "احتفظت مريم بمفتاح بيتها في طرف حقيبتها. لم تكن تعرف إن كان الباب ما زال قائماً، لكنها كانت تعرف شكل المفتاح في الظلام. ذات مساء، أعطته لطفل سألها: لماذا تحملين شيئاً لا يفتح شيئاً؟ قالت: بعض الأشياء لا تفتح الأبواب يا صغيري؛ إنها تذكّرنا بأن لنا باباً نعود إليه، حتى لو تغيّر الطريق.",
      en: "Mariam kept her house key in the corner of her bag. She did not know whether the door still stood, but she knew the key by touch in the dark. One evening a child asked why she carried something that opened nothing. “Some things do not open doors,” she said. “They remind us that we once had a door—and that a road home can still exist, even when it changes.”"
    },
    {
      id: "photo",
      icon: "📷",
      arTitle: "صورة ناقصة",
      enTitle: "A photograph with a missing edge",
      ar: "كانت الصورة مقصوصة من طرفها الأيسر. بقيت فيها ضحكة وكتف وسماء صيفية، وغاب وجه لا يعرف أحد اسمه. لم تحاول الأسرة تخمينه. وضعت الصورة في إطار صغير وكتبت خلفها: «هنا كان شخص يحبنا». أحياناً تكون الذاكرة أمينة حين تعترف بما لا تعرفه.",
      en: "The photograph had been cut along its left edge. A laugh, a shoulder and a summer sky remained; a face whose name nobody knew was gone. The family did not guess. They framed it and wrote: “Someone who loved us was here.” Sometimes memory is most honest when it admits what it cannot know."
    },
    {
      id: "radio",
      icon: "📻",
      arTitle: "الراديو الصغير",
      enTitle: "The little radio",
      ar: "لم يعد الراديو يلتقط المحطات بوضوح. كان يلتقط خشخشة أكثر من الأخبار، لكن الجد ظل يصلحه كل جمعة. قال لحفيده إن الصوت لا يصبح حقيقة لمجرد أنه مرتفع، وإن علينا أن نسأل: من يتكلم؟ وماذا يعرف؟ ومن غاب عن الحكاية؟",
      en: "The radio no longer found stations clearly. It caught more static than news, but Grandfather repaired it every Friday. He told his grandson that a voice does not become true simply because it is loud. Ask who is speaking, what they know, and whose voice is missing."
    },
    {
      id: "recipe",
      icon: "🥣",
      arTitle: "وصفة بلا مقادير",
      enTitle: "A recipe without measurements",
      ar: "كتبت الخالة وصفة العصيدة على ورقة بلا أرقام: «أضيفي الماء حتى يطمئن القلب، وحرّكي كما لو أنك تجمعين أهل البيت». لم تكن وصفة دقيقة، لكنها كانت كافية لتعليم ابنتها شيئاً آخر: أن بعض البيوت تعيش في العادات التي نتقاسمها، لا في الجدران وحدها.",
      en: "Auntie wrote her porridge recipe without numbers: “Add water until the heart settles; stir as if gathering the household.” It was not precise, but it taught her daughter something else: some homes survive in the rituals we share, not only in their walls."
    },
    {
      id: "seed",
      icon: "🌱",
      arTitle: "بذرة في علبة كبريت",
      enTitle: "A seed in a matchbox",
      ar: "وجد الطفل بذرة في جيب معطف قديم. وضعها في علبة كبريت، ثم سأل أمه إن كانت ستنبت. قالت: لا أعرف أين سنكون حين يأتي المطر. لكنه حفر لها مكاناً صغيراً قرب النافذة. لم تكن تلك نهاية الرحلة؛ كانت طريقة لترك احتمال مفتوح.",
      en: "A child found a seed in an old coat pocket and placed it in a matchbox. He asked his mother if it would grow. “I do not know where we will be when the rain comes,” she said. Still, he made a small place for it by the window. It was not the end of the journey—only a way to leave a possibility open."
    }
  ];

  const palettes = {
    dawn: { bg: "#171b24", fg: "#f4eadb", card: "#242b36", mut: "#b7b2aa", ac: "#d9a66f", bd: "#454b54", glow: "rgba(217,166,111,.18)" },
    night: { bg: "#101923", fg: "#e9edf0", card: "#1a2733", mut: "#aab9c4", ac: "#78a9a0", bd: "#344754", glow: "rgba(94,157,151,.17)" },
    earth: { bg: "#201b17", fg: "#f0e4d1", card: "#30271f", mut: "#c0aa91", ac: "#c47d55", bd: "#514033", glow: "rgba(196,125,85,.16)" }
  };
  const style = document.createElement("style");
  style.id = "alnajat-rebirth-style";
  style.textContent = `
    body.alnajat-rebirth { background:var(--rb-bg,var(--bg)); color:var(--rb-fg,var(--fg)); transition:background .7s ease,color .7s ease; }
    body.alnajat-rebirth #app { position:relative; isolation:isolate; max-width:min(920px,100%); padding-top:clamp(18px,4vh,42px); }
    body.alnajat-rebirth #app::before { content:""; position:fixed; inset:0; z-index:-1; pointer-events:none;
      background:radial-gradient(ellipse at 50% 0%,var(--rb-glow,rgba(196,125,85,.16)),transparent 58%),
      linear-gradient(180deg,rgba(5,8,12,.12),transparent 42%,rgba(5,8,12,.2)); }
    body.alnajat-rebirth #app .st { backdrop-filter:blur(12px); background:color-mix(in srgb,var(--rb-card) 88%,transparent); border-color:var(--rb-bd); box-shadow:0 14px 40px #0002; }
    body.alnajat-rebirth #app .tx { max-width:72ch; margin-inline:auto; font-size:clamp(1.04rem,2.2vw,1.23rem); line-height:2.08; letter-spacing:.006em; }
    body.alnajat-rebirth #app .ch { font-size:clamp(.95rem,2.2vw,1.1rem); letter-spacing:.04em; }
    body.alnajat-rebirth #app .art { border:1px solid color-mix(in srgb,var(--rb-ac) 45%,transparent); border-radius:18px; box-shadow:0 22px 65px #0005,0 0 0 1px #ffffff08; max-height:46vh; object-fit:cover; }
    body.alnajat-rebirth #app .btn { border-color:var(--rb-bd); background:var(--rb-card); color:var(--rb-fg); border-radius:14px; min-height:54px; padding:15px 17px; box-shadow:0 5px 18px #0002; }
    body.alnajat-rebirth #app .btn.pri { background:linear-gradient(115deg,var(--rb-ac),color-mix(in srgb,var(--rb-ac) 72%,#70452f)); color:#111; border:0; }
    #alnajat-rebirth-dock { margin-top:calc(12px + var(--tap)); display:flex; align-items:center; justify-content:space-between; gap:10px; margin:0 0 16px; padding:10px 12px; border:1px solid var(--rb-bd); border-radius:16px; background:linear-gradient(110deg,color-mix(in srgb,var(--rb-card) 94%,transparent),color-mix(in srgb,var(--rb-bg) 90%,transparent)); box-shadow:0 10px 35px #0002; color:var(--rb-fg); }
    #alnajat-rebirth-brand { display:flex; align-items:center; gap:10px; min-width:0; }
    #alnajat-rebirth-mark { width:38px;height:38px;display:grid;place-items:center;border:1px solid var(--rb-ac);border-radius:12px;color:var(--rb-ac);font:700 19px Georgia,serif;box-shadow:inset 0 0 20px var(--rb-glow); }
    #alnajat-rebirth-brand strong { display:block;font:700 13px/1.5 system-ui,sans-serif;letter-spacing:.09em; }
    #alnajat-rebirth-brand small { display:block;color:var(--rb-mut);font:11px/1.5 system-ui,sans-serif; }
    #alnajat-rebirth-actions { display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end; }
    #alnajat-rebirth-actions button { border:1px solid var(--rb-bd);border-radius:10px;padding:8px 10px;background:var(--rb-card);color:var(--rb-fg);font:600 12px system-ui,sans-serif;cursor:pointer;min-height:38px; }
    #alnajat-rebirth-actions button:focus-visible,#alnajat-rebirth-dialog button:focus-visible { outline:3px solid var(--rb-ac);outline-offset:3px; }
    #alnajat-rebirth-dialog { position:fixed;inset:0;z-index:99995;display:none;align-items:center;justify-content:center;padding:14px;background:#080b10eF;backdrop-filter:blur(14px); }
    #alnajat-rebirth-dialog.open { display:flex; }
    #alnajat-rebirth-panel { width:min(780px,100%);max-height:min(90dvh,900px);overflow:auto;border:1px solid #c59b6a66;border-radius:22px;background:#151d27;color:#f2eadf;box-shadow:0 30px 100px #000b; }
    #alnajat-rebirth-panel header { position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:17px 19px;background:#151d27ed;border-bottom:1px solid #ffffff1c;backdrop-filter:blur(12px); }
    #alnajat-rebirth-panel h2 { margin:0;font:700 clamp(20px,4vw,28px)/1.4 system-ui,sans-serif;color:#e0b77e; }
    #alnajat-rebirth-panel header p { margin:3px 0 0;color:#aeb8c2;font:12px/1.6 system-ui,sans-serif; }
    #alnajat-rebirth-close { border:1px solid #ffffff35;border-radius:10px;padding:9px 12px;background:#ffffff0d;color:#fff;font:inherit;cursor:pointer; }
    #alnajat-rebirth-body { padding:18px; }
    #alnajat-rebirth-intro { margin:0 0 16px;color:#c8c5bd;font:14px/1.9 system-ui,sans-serif; }
    #alnajat-rebirth-grid { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:11px; }
    .alnajat-rebirth-card { display:flex;gap:12px;align-items:flex-start;text-align:start;width:100%;min-height:104px;padding:15px;border:1px solid #ffffff24;border-radius:16px;background:linear-gradient(145deg,#202c38,#18222d);color:#f3eadf;cursor:pointer;transition:transform .25s,border-color .25s,background .25s; }
    .alnajat-rebirth-card:hover { transform:translateY(-2px);border-color:#c59b6a99;background:linear-gradient(145deg,#2c3540,#1b2732); }
    .alnajat-rebirth-card .icon { font-size:26px;line-height:1.3; }
    .alnajat-rebirth-card strong { display:block;font:700 14px/1.6 system-ui,sans-serif; }
    .alnajat-rebirth-card small { display:block;margin-top:4px;color:#aeb8c2;font:11px/1.6 system-ui,sans-serif; }
    #alnajat-rebirth-reading { display:none;margin-top:14px;padding:18px;border:1px solid #c59b6a55;border-radius:16px;background:linear-gradient(145deg,#242b33,#171e27); }
    #alnajat-rebirth-reading.show { display:block; }
    #alnajat-rebirth-reading .eyebrow { color:#d8ad78;font:700 10px system-ui,sans-serif;letter-spacing:.16em; }
    #alnajat-rebirth-reading h3 { margin:8px 0;font:700 21px/1.5 system-ui,sans-serif; }
    #alnajat-rebirth-reading p { margin:0;color:#e4ded4;font:15px/2 system-ui,sans-serif;white-space:pre-line; }
    #alnajat-rebirth-reading .actions { display:flex;gap:8px;flex-wrap:wrap;margin-top:15px; }
    #alnajat-rebirth-reading button,#alnajat-rebirth-footer button { border:1px solid #ffffff35;border-radius:10px;padding:9px 12px;background:#ffffff0d;color:#f6eee3;font:600 12px system-ui,sans-serif;cursor:pointer; }
    #alnajat-rebirth-footer { display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:18px;padding-top:14px;border-top:1px solid #ffffff20;color:#aeb8c2;font:11px/1.7 system-ui,sans-serif; }
    @media(max-width:520px) { #alnajat-rebirth-grid{grid-template-columns:1fr} #alnajat-rebirth-panel{max-height:94dvh;border-radius:17px} #alnajat-rebirth-body{padding:13px} #alnajat-rebirth-dock{align-items:flex-start} #alnajat-rebirth-brand small{max-width:125px} }
    @media(prefers-reduced-motion:reduce) { #alnajat-rebirth-dialog *,#alnajat-rebirth-dock *{transition:none!important;animation:none!important;scroll-behavior:auto!important} body.alnajat-rebirth #app .btn{transition:none!important} }
  `;
  document.head.appendChild(style);

  function isEn() { return document.documentElement.lang === "en"; }
  function tr(ar, en) { return isEn() ? en : ar; }
  function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (_) {} }
  function saveJournal() { try { localStorage.setItem(JOURNAL_KEY, JSON.stringify(journal.slice(0, 8))); } catch (_) {} }
  function detectMood() {
    const scene = document.body.getAttribute("data-alnajat-scene") || "";
    const title = (document.querySelector("#app .ch")?.textContent || "") + " " + scene;
    const text = (document.querySelector("#app .tx")?.textContent || "").slice(0, 1400);
    const s = (title + " " + text).toLowerCase();
    if (/sd2023|sd2024|sd2025|sd2026|حرب|قصف|اشتباك|نزوح|مخيم|war|displacement|shelling|camp/.test(s)) return "earth";
    if (/ثورة|احتجاج|مظاهرة|اعتصام|revolution|protest|sit.in/.test(s)) return "dawn";
    if (/نيل|نهر|ماء|مطر|river|water|rain/.test(s)) return "night";
    return "auto";
  }
  function applyPalette() {
    const mood = prefs.palette === "auto" ? detectMood() : prefs.palette;
    const selected = palettes[mood] || palettes.dawn;
    const root = document.body;
    root.classList.toggle("alnajat-rebirth", !!prefs.enabled);
    root.style.setProperty("--rb-bg", selected.bg);
    root.style.setProperty("--rb-fg", selected.fg);
    root.style.setProperty("--rb-card", selected.card);
    root.style.setProperty("--rb-mut", selected.mut);
    root.style.setProperty("--rb-ac", selected.ac);
    root.style.setProperty("--rb-bd", selected.bd);
    root.style.setProperty("--rb-glow", selected.glow);
    root.dataset.alnajatRebirthPalette = mood;
    root.classList.toggle("alnajat-rebirth-off", !prefs.enabled);
    const toggle = document.querySelector("[data-rebirth-toggle]");
    if (toggle) {
      toggle.textContent = prefs.enabled ? tr("إيقاف الهوية الجديدة","Disable new look") : tr("تفعيل الهوية الجديدة","Enable new look");
      toggle.setAttribute("aria-pressed", prefs.enabled ? "true" : "false");
    }
  }
  function makeButton(label, action, attrs) {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label;
    Object.keys(attrs || {}).forEach(k => b.setAttribute(k, attrs[k]));
    b.addEventListener("click", action);
    return b;
  }
  function createDock() {
    const app = document.getElementById("app");
    if (!app || document.getElementById("alnajat-rebirth-dock")) return;
    const dock = document.createElement("section");
    dock.id = "alnajat-rebirth-dock";
    dock.setAttribute("aria-label", tr("هوية النجاة الجديدة","ALNAJAT visual identity"));
    const brand = document.createElement("div"); brand.id = "alnajat-rebirth-brand";
    const mark = document.createElement("span"); mark.id = "alnajat-rebirth-mark"; mark.textContent = "ن";
    const words = document.createElement("span");
    const strong = document.createElement("strong"); strong.textContent = "ALNAJAT";
    const small = document.createElement("small"); small.textContent = tr("ذاكرة وطن · حكايات تبقى","A NATION REMEMBERS · STORIES REMAIN");
    words.append(strong, small); brand.append(mark, words);
    const actions = document.createElement("div"); actions.id = "alnajat-rebirth-actions";
    actions.appendChild(makeButton(tr("دفتر الأشياء","Memory objects"), openJournal, {"aria-haspopup":"dialog","aria-controls":"alnajat-rebirth-panel"}));
    actions.appendChild(makeButton(tr("الألوان","Palette"), cyclePalette, {"aria-label":tr("تغيير لوحة الألوان","Change color palette")}));
    const toggle = makeButton("", () => { prefs.enabled = !prefs.enabled; savePrefs(); applyPalette(); }, {"data-rebirth-toggle":"1","aria-pressed":"true"});
    actions.appendChild(toggle);
    dock.append(brand, actions);
    app.insertBefore(dock, app.firstChild);
    applyPalette();
  }
  function createDialog() {
    if (document.getElementById("alnajat-rebirth-dialog")) return;
    const overlay = document.createElement("div"); overlay.id = "alnajat-rebirth-dialog";
    overlay.innerHTML = '<section id="alnajat-rebirth-panel" role="dialog" aria-modal="true" aria-labelledby="alnajat-rebirth-title" tabindex="-1"><header><div><h2 id="alnajat-rebirth-title">دفتر الأشياء التي بقيت</h2><p data-rebirth-subtitle></p></div><button id="alnajat-rebirth-close" type="button">إغلاق ✕</button></header><div id="alnajat-rebirth-body"><p id="alnajat-rebirth-intro"></p><div id="alnajat-rebirth-grid"></div><article id="alnajat-rebirth-reading" aria-live="polite"><div class="eyebrow">A MEMORY, NOT A RECORD</div><h3></h3><p></p><div class="actions"></div></article><footer id="alnajat-rebirth-footer"><span data-rebirth-note></span><button type="button" data-rebirth-reset></button></footer></div></section>';
    document.body.appendChild(overlay);
    const close = () => { overlay.classList.remove("open"); const launch = document.querySelector("#alnajat-rebirth-actions button"); if (launch) launch.focus(); };
    overlay.querySelector("#alnajat-rebirth-close").addEventListener("click", close);
    overlay.addEventListener("click", e => { if (e.target === overlay) close(); });
    overlay.querySelector("[data-rebirth-reset]").addEventListener("click", () => { journal = []; saveJournal(); renderJournal(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && overlay.classList.contains("open")) close(); });
  }
  function renderJournal() {
    const overlay = document.getElementById("alnajat-rebirth-dialog");
    if (!overlay) return;
    const en = isEn();
    overlay.querySelector("#alnajat-rebirth-title").textContent = tr("دفتر الأشياء التي بقيت","The things we carried");
    overlay.querySelector("[data-rebirth-subtitle]").textContent = tr("حكايات قصيرة متخيلة عن الذاكرة والبيت وما نحمله معنا.","Fictional companion vignettes about memory, home and what we carry.");
    overlay.querySelector("#alnajat-rebirth-intro").textContent = tr("هذه حكايات أدبية إضافية، وليست مشاهد تاريخية أو جزءاً من التسلسل الأصلي. اختر غرضاً لتقرأ حكايته، ويمكنك حفظه في دفترك المحلي.","These are optional literary fragments, not historical records or part of the canonical timeline. Choose an object to read its story and keep it in your local journal.");
    overlay.querySelector("[data-rebirth-note]").textContent = tr("حُفظت في هذا الجهاز: " + journal.length + " / 5","Saved on this device: " + journal.length + " / 5");
    overlay.querySelector("[data-rebirth-reset]").textContent = tr("مسح دفتر الإضافات","Clear companion journal");
    const grid = overlay.querySelector("#alnajat-rebirth-grid"); grid.replaceChildren();
    fragments.forEach(item => {
      const b = document.createElement("button"); b.type = "button"; b.className = "alnajat-rebirth-card";
      const icon = document.createElement("span"); icon.className = "icon"; icon.textContent = item.icon;
      const copy = document.createElement("span"); const strong = document.createElement("strong"); strong.textContent = en ? item.enTitle : item.arTitle;
      const small = document.createElement("small"); small.textContent = journal.includes(item.id) ? tr("في دفتر ذاكرتك","Saved in your journal") : tr("حكاية قصيرة · خيال أدبي","Short story · Literary fiction");
      copy.append(strong, small); b.append(icon, copy); b.addEventListener("click", () => showFragment(item)); grid.appendChild(b);
    });
  }
  function showFragment(item) {
    const overlay = document.getElementById("alnajat-rebirth-dialog");
    const article = overlay.querySelector("#alnajat-rebirth-reading");
    article.classList.add("show");
    article.querySelector("h3").textContent = isEn() ? item.enTitle : item.arTitle;
    article.querySelector("p").textContent = isEn() ? item.en : item.ar;
    const actions = article.querySelector(".actions"); actions.replaceChildren();
    const saved = journal.includes(item.id);
    actions.appendChild(makeButton(saved ? tr("إزالة من الدفتر","Remove from journal") : tr("احفظ في دفتري","Keep in my journal"), () => {
      journal = saved ? journal.filter(x => x !== item.id) : [...journal.filter(x => x !== item.id), item.id].slice(-5);
      saveJournal(); renderJournal(); showFragment(item);
    }));
    actions.appendChild(makeButton(tr("إخفاء الحكاية","Close story"), () => article.classList.remove("show")));
    article.scrollIntoView({behavior: reduced && reduced.matches ? "auto" : "smooth", block:"nearest"});
  }
  function openJournal() {
    createDialog(); renderJournal();
    const overlay = document.getElementById("alnajat-rebirth-dialog");
    overlay.classList.add("open");
    overlay.querySelector("#alnajat-rebirth-panel").focus();
  }
  function cyclePalette() {
    const values = ["auto", "dawn", "night", "earth"];
    prefs.palette = values[(values.indexOf(prefs.palette) + 1) % values.length];
    savePrefs(); applyPalette();
  }
  function refresh() { createDock(); applyPalette(); }
  function observe() {
    const app = document.getElementById("app");
    if (!app) return;
    let timer = null;
    const observer = new MutationObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        // The canonical game renderer may replace #app contents after boot.
        // Re-attach the additive dock if that happens; never touch story nodes.
        if (!document.getElementById("alnajat-rebirth-dock")) createDock();
        if (!document.getElementById("alnajat-rebirth-dialog")) createDialog();
        applyPalette();
      }, 80);
    });
    observer.observe(app, {subtree:true, childList:true, characterData:true});
    const bodyObserver = new MutationObserver(() => applyPalette());
    bodyObserver.observe(document.body, {attributes:true, attributeFilter:["data-alnajat-scene"]});
  }
  function start() {
    createDock(); createDialog(); applyPalette(); observe();
    const languageToggle = window.toggleLang;
    if (typeof languageToggle === "function" && !languageToggle.__rebirthWrapped) {
      const wrapped = function () { const result = languageToggle.apply(this, arguments); refresh(); renderJournal(); return result; };
      wrapped.__rebirthWrapped = true; window.toggleLang = wrapped;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();
