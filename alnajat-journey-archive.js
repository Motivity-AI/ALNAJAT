/* ALNAJAT — COMPLETE JOURNEY ARCHIVE
   Additive, local-first companion layer. Preserves canonical story text, choices,
   endings and existing save keys. No analytics, network calls or player profiling. */
(function () {
  "use strict";
  if (window.__ALNAJAT_COMPLETE_JOURNEY__) return;
  window.__ALNAJAT_COMPLETE_JOURNEY__ = true;

  const KEY = "alnajat_complete_journeys_v1";
  const MAX_RUNS = 40, MAX_SCENES = 240;
  const $ = (s, r) => (r || document).querySelector(s);
  const lang = () => document.documentElement.lang === "en" ? "en" : "ar";
  const tr = (ar, en) => lang() === "en" ? en : ar;
  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
  const toast = msg => {
    if (typeof window.toast === "function") window.toast(msg);
    else { const n=$("#tt"); if(n){n.textContent=msg;n.classList.add("on");setTimeout(()=>n.classList.remove("on"),2400);} }
  };
  const fresh = () => ({ version:1, runs:[], current:{startedAt:Date.now(),events:[],scenes:[],ending:null} });
  let data = fresh(), lastSceneKey = "";
  function read() {
    try {
      const x=JSON.parse(localStorage.getItem(KEY)||"null");
      if(x&&x.version===1&&Array.isArray(x.runs)&&x.current&&Array.isArray(x.current.events)&&Array.isArray(x.current.scenes)) {
        data={version:1,runs:x.runs.slice(0,MAX_RUNS),current:x.current};
      }
    } catch (_) { data=fresh(); }
  }
  function write() {
    try { localStorage.setItem(KEY,JSON.stringify(data)); return true; }
    catch(e){ toast(tr("تعذّر حفظ سجل الرحلة. صدّر نسخة احتياطية لتجنب فقدانه.","Journey storage is full. Export a backup to avoid losing it.")); return false; }
  }
  function sceneId() { try { return typeof id!=="undefined" && id ? String(id) : ""; } catch (_) { return ""; } }
  function captureScene(nid) {
    const app=$("#app"), title=app&&$(".ch",app), body=app&&$(".tx",app);
    if(!body)return;
    const sid=String(nid||sceneId()||"");
    const text=(body.innerText||body.textContent||"").trim();
    const heading=(title&&title.textContent||sid).trim();
    if(!sid||!text)return;
    const key=sid+"|"+text.slice(0,100);
    if(lastSceneKey===key)return;
    lastSceneKey=key;
    const existing=data.current.scenes.find(x=>x.id===sid&&x.text===text);
    if(!existing)data.current.scenes.push({id:sid,title:heading,text,language:lang(),at:Date.now()});
    if(data.current.scenes.length>MAX_SCENES)data.current.scenes=data.current.scenes.slice(-MAX_SCENES);
    write();
  }
  function choiceInfo(index) {
    try {
      const sid=sceneId(), c=typeof curChoices!=="undefined"&&curChoices[index]?curChoices[index]:null;
      const label=typeof choiceLabel==="function"?choiceLabel(sid,index):(c?c[0]:"");
      return {scene:sid,label:String(label||""),target:""};
    } catch (_) { return {scene:sceneId(),label:"",target:""}; }
  }
  function usedChoice(scene,label) {
    return data.runs.some(run=>(run.events||[]).some(e=>e.scene===scene&&e.choice===label));
  }
  const originalChoose=window.choose;
  if(typeof originalChoose==="function") {
    window.choose=function(index) {
      const info=choiceInfo(index);
      const options=typeof curChoices!=="undefined"&&Array.isArray(curChoices)?curChoices:[];
      const already=info.scene&&info.label&&usedChoice(info.scene,info.label);
      const alternatives=options.filter((c,i)=>i!==index&&!usedChoice(info.scene,String(typeof choiceLabel==="function"?choiceLabel(info.scene,i):(c&&c[0])||"")));
      // Never trap a player at a mandatory or fully explored decision point.
      if(already&&options.length>1&&alternatives.length) {
        toast(tr("لقد خضت هذا الاختيار في رحلة مكتملة. جرّب اختياراً بديلاً لاكتشاف طريق جديد.","You have taken this choice in a completed journey. Try an unexplored alternative."));
        return false;
      }
      const result=originalChoose.apply(this,arguments);
      info.target=sceneId();
      if(info.scene&&info.label) {
        data.current.events.push({scene:info.scene,choice:info.label,target:info.target,at:Date.now()});
        if(data.current.events.length>MAX_SCENES)data.current.events=data.current.events.slice(-MAX_SCENES);
        write();
      }
      return result;
    };
  }
  const originalRender=window.renderNode;
  if(typeof originalRender==="function") {
    window.renderNode=function(nid) {
      const result=originalRender.apply(this,arguments);
      setTimeout(()=>captureScene(nid),0);
      return result;
    };
  }
  // Capture scenes rendered by alternate transitions and after reload/continue.
  document.addEventListener("click",e=>{
    if(e.target&&e.target.closest&&e.target.closest("#app"))setTimeout(()=>captureScene(sceneId()),80);
  },true);

  function completeRun(ending) {
    const cur=data.current;
    if(!cur.events.length&&!cur.scenes.length)return;
    cur.ending=String(ending||"");
    cur.completedAt=Date.now();
    cur.id="journey-"+cur.completedAt+"-"+Math.random().toString(36).slice(2,7);
    data.runs.unshift(JSON.parse(JSON.stringify(cur)));
    data.runs=data.runs.slice(0,MAX_RUNS);
    data.current={startedAt:Date.now(),events:[],scenes:[],ending:null};
    lastSceneKey="";
    write();
  }
  const originalEnding=window.renderEnding;
  if(typeof originalEnding==="function") {
    window.renderEnding=function(key) {
      const result=originalEnding.apply(this,arguments);
      setTimeout(()=>{
        captureScene(sceneId());
        const ending=String(key||window._currentEndingKey||"");
        if(!data.current.ending)completeRun(ending);
        injectEndingTools();
      },180);
      return result;
    };
  }
  function currentOrLatest() { return data.runs[0] || data.current; }
  function storyMarkdown(run) {
    const en=lang()==="en", title=en?"ALNAJAT — My complete journey":"النجاة — قصتي الكاملة";
    const lines=["# "+title,"", (en?"Completed: ":"تاريخ الإكمال: ")+new Date(run.completedAt||run.startedAt||Date.now()).toLocaleString(en?"en":"ar"),""];
    const scenes=run.scenes||[], events=run.events||[];
    if(scenes.length) {
      lines.push(en?"## The story, scene by scene":"## القصة كاملة، مشهداً بعد مشهد","");
      scenes.forEach((s,i)=>{
        lines.push("### "+(i+1)+". "+(s.title||s.id),"",s.text||"","");
        const related=events.filter(e=>e.scene===s.id);
        related.forEach(e=>lines.push((en?"**Your choice:** ":"**اختيارك:** ")+e.choice));
        lines.push("");
      });
    }
    lines.push("---","",en?"## Your decisions":"## قراراتك","");
    events.forEach((e,i)=>lines.push((i+1)+". "+e.scene+" — "+e.choice+(e.target?" → "+e.target:"")));
    if(run.ending)lines.push("","---","",en?"## Ending":"## النهاية", "",run.ending);
    lines.push("","---","",en?"A personal journey generated by ALNAJAT.":"رحلة شخصية صُنعت داخل لعبة النجاة.");
    return lines.join("\n");
  }
  function download(run,ext,mime,body) {
    const blob=new Blob(["\uFEFF"+body],{type:mime}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download="alnajat-my-story-"+new Date(run.completedAt||Date.now()).toISOString().slice(0,10)+"."+ext;
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1800);
  }
  function exportText(run) { download(run,"md","text/markdown;charset=utf-8",storyMarkdown(run)); }
  function exportHtml(run) {
    const md=storyMarkdown(run);
    const html="<!doctype html><html lang='"+lang()+"' dir='"+(lang()==="ar"?"rtl":"ltr")+"'><meta charset='utf-8'><meta name='viewport' content='width=device-width'><title>ALNAJAT — My Story</title><style>body{max-width:850px;margin:40px auto;padding:24px;font:18px/2 system-ui;color:#222}h1,h2{color:#8c6424}pre{white-space:pre-wrap}</style><article><pre>"+esc(md)+"</pre></article></html>";
    download(run,"html","text/html;charset=utf-8",html);
  }
  function printStory(run) {
    const w=window.open("","_blank");
    if(!w){toast(tr("اسمح بفتح نافذة الطباعة لحفظ القصة PDF.","Allow the print window to save your story as PDF."));return;}
    const body=storyMarkdown(run).split("\n").map(line=>{
      if(line.startsWith("# "))return "<h1>"+esc(line.slice(2))+"</h1>";
      if(line.startsWith("## "))return "<h2>"+esc(line.slice(3))+"</h2>";
      if(line.startsWith("### "))return "<h3>"+esc(line.slice(4))+"</h3>";
      if(line==="---")return "<hr>";
      return line?"<p>"+esc(line)+"</p>":"";
    }).join("");
    w.document.write("<!doctype html><html lang='"+lang()+"' dir='"+(lang()==="ar"?"rtl":"ltr")+"'><meta charset='utf-8'><title>ALNAJAT Story</title><style>body{font:16px/2.1 system-ui;max-width:850px;margin:35px auto;padding:24px;color:#222}h1,h2{color:#98702d;break-after:avoid}p{white-space:pre-wrap}hr{margin:24px 0}@media print{body{margin:0}}</style><body>"+body+"<script>window.onload=()=>window.print()<\/script></body></html>");
    w.document.close();
  }
  function openArchive() {
    const p=$("#pn");if(!p)return;
    const runs=data.runs;
    let html="<section class='acj'><h3>📖 "+tr("رحلاتي الكاملة","My complete journeys")+"</h3><p>"+tr("كل رحلة تحفظ مشاهدها وقراراتها ونهايتها على هذا الجهاز. صدّر نسخة احتياطية للاحتفاظ بها خارج المتصفح.","Each journey stores its scenes, decisions and ending on this device. Export a backup to keep it outside this browser.")+"</p>";
    html+="<div class='acj-stat'>"+tr("رحلات مكتملة: ","Completed journeys: ")+runs.length+" · "+tr("مشاهد الرحلة الحالية: ","Current journey scenes: ")+(data.current.scenes||[]).length+"</div>";
    runs.forEach((r,i)=>{
      html+="<article><b>"+tr("رحلة ","Journey ")+(runs.length-i)+"</b><small>"+new Date(r.completedAt||r.startedAt).toLocaleString()+" · "+(r.scenes||[]).length+" "+tr("مشهد","scenes")+" · "+(r.events||[]).length+" "+tr("قرار","decisions")+"</small><p>"+esc((r.ending||"").slice(0,160))+"</p><button class='btn' data-export='"+i+"'>⬇ "+tr("القصة كاملة","Full story")+"</button><button class='btn' data-print='"+i+"'>PDF / "+tr("طباعة","Print")+"</button></article>";
    });
    html+="<div class='acj-actions'><button class='btn' data-current='1'>"+tr("تصدير الرحلة الحالية","Export current journey")+"</button><button class='btn' data-backup='1'>"+tr("نسخة احتياطية لكل الرحلات","Backup all journeys")+"</button><button class='btn' data-close='1'>"+tr("إغلاق","Close")+"</button></div></section>";
    p.innerHTML=html;p.classList.add("on");
    p.querySelectorAll("[data-export]").forEach(b=>b.onclick=()=>exportText(runs[Number(b.dataset.export)]));
    p.querySelectorAll("[data-print]").forEach(b=>b.onclick=()=>printStory(runs[Number(b.dataset.print)]));
    p.querySelector("[data-current]").onclick=()=>exportText(data.current);
    p.querySelector("[data-backup]").onclick=()=>download({completedAt:Date.now()},"json","application/json",JSON.stringify(data,null,2));
    p.querySelector("[data-close]").onclick=()=>p.classList.remove("on");
  }
  function injectEndingTools() {
    const end=$(".end");if(!end||end.querySelector("[data-acj-tools]"))return;
    const run=data.runs[0];if(!run)return;
    const row=document.createElement("div");row.dataset.acjTools="1";row.className="acj-actions";
    const add=(label,fn)=>{const b=document.createElement("button");b.className="btn";b.type="button";b.textContent=label;b.onclick=fn;row.appendChild(b);};
    add(tr("📖 اقرأ قصتي كاملة","📖 Read my complete story"),()=>openArchive());
    add(tr("⬇ احفظ قصتي","⬇ Save my story"),()=>exportText(run));
    add(tr("PDF / اطبع قصتي","PDF / Print my story"),()=>printStory(run));
    const tx=end.querySelector(".tx")||end;tx.appendChild(row);
  }
  function addMenu() {
    const app=$("#app");if(!app||app.querySelector("[data-acj-menu]"))return;
    const anchor=Array.from(app.querySelectorAll("button")).find(b=>/الإعدادات|Settings/.test(b.textContent||""))||app.querySelector("button:last-of-type");
    if(!anchor)return;
    const b=document.createElement("button");b.type="button";b.className="btn";b.dataset.acjMenu="1";b.textContent="📚 "+tr("مكتبة رحلاتي","My journey library");b.onclick=openArchive;
    anchor.insertAdjacentElement("afterend",b);
  }
  const originalMenu=window.showMenu;
  if(typeof originalMenu==="function")window.showMenu=function(){const r=originalMenu.apply(this,arguments);addMenu();return r;};
  const originalTop=window.topBar;
  if(typeof originalTop==="function")window.topBar=function(){let h=originalTop.apply(this,arguments)||"";return h.replace("</div>",'<button type="button" onclick="window.openAlnajatJourneyArchive()">📚 '+tr("رحلاتي","My journeys")+'</button></div>');};

  const style=document.createElement("style");
  style.textContent=".acj{color:var(--fg);line-height:1.8}.acj h3{margin:0 0 8px}.acj>article{border:1px solid var(--bd);border-radius:13px;padding:12px;margin:10px 0;background:var(--card)}.acj small{display:block;color:var(--mut);font-size:11px;margin:4px 0}.acj-stat{color:var(--mut);font-size:12px;padding:8px 0}.acj-actions{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.acj-actions .btn{flex:1;min-width:130px}.acj p{white-space:pre-wrap}@media print{.acj-actions{display:none!important}}";
  document.head.appendChild(style);
  window.openAlnajatJourneyArchive=openArchive;
  read();
  try{captureScene(sceneId());}catch(_){}
  console.info("ALNAJAT Complete Journey Archive ready");
})();