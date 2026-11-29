/* ALNAJAT — AFTER THE ROAD: THE BLUE NOTEBOOK
   Optional bilingual story campaign. Additive only: separate save, archive and scene graph.
   No analytics, network calls, player profiling or changes to canonical story state. */
(function () {
  "use strict";
  if (window.__ALNAJAT_AFTER_ROAD__) return;
  window.__ALNAJAT_AFTER_ROAD__ = true;

  const SAVE_KEY = "alnajat_after_road_v1";
  const ARCHIVE_KEY = "alnajat_after_road_archive_v1";
  const $ = (s, root) => (root || document).querySelector(s);
  const lang = () => document.documentElement.lang === "en" ? "en" : "ar";
  const t = (ar, en) => lang() === "en" ? en : ar;
  const esc = value => String(value == null ? "" : value).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
  const panel = () => $("#pn");
  const clamp = n => Math.max(-6, Math.min(12, Number(n) || 0));

  const scenes = {
    opening: {
      act:1, title:["الفصل الأول: الدفتر الأزرق","Chapter One: The Blue Notebook"],
      text:[
        "لم تكن المدينة هادئة تماماً، لكنها تعلّمت أن تترك للضحك مكاناً بين أصوات المولدات وباعة الشاي. في آخر زقاق السوق، كان استوديو إذاعة صغير يفتح بابه ساعتين كل مساء. لا يبث أخباراً كبيرة؛ يقرأ رسائل الناس ويعلن عن الأشياء التي ضاعت أو عُثر عليها.",
        "أنت آدم، متدرب صوتي يحب إصلاح الأجهزة أكثر من الظهور أمام الميكروفون. ذات مساء، وجدت دفتراً أزرق خلف جهاز تسجيل قديم. على غلافه عبارة بخط مرتجف: «لا تبثوا الشريط الأخير قبل أن تعرفوا لمن يعود»."
      ],
      choices:[
        {label:["افتح الدفتر مع مريم، مقدمة البرنامج، وسجّل كل ما تجدانه.","Open the notebook with Mariam, the presenter, and record what you find."],to:"studio",fx:{care:1,trust:1},flag:"mariam"},
        {label:["افحص جهاز التسجيل أولاً؛ ربما يحمل الشريط أثراً يفسر العبارة.","Inspect the recorder first; the tape may hold a clue to the note."],to:"workshop",fx:{craft:2,truth:1},flag:"recorder"}
      ]
    },
    studio:{
      act:1,title:["الفصل الأول: أصوات لا تشبه بعضها","Chapter One: Voices That Do Not Sound Alike"],
      text:[
        "جلست مريم أمام الدفتر. بين صفحاته مواعيد بث قديمة، ورسومات أطفال، وثلاثة رموز: جرس، وصفير قطار، وخرير ماء. قالت: «هذه ليست قائمة أشياء مفقودة. إنها علامات لأماكن كان الناس يرسلون منها رسائلهم».",
        "دخل عم بشير، فني الأجهزة، وهو يحمل إبريق شاي وقطعة سلك. نظر إلى الدفتر وقال: «يا أولادي، الجهاز ده لو اشتغل من أول ضغطة، أقلقوا!». ضحكت مريم. ثم تذكرتما التحذير على الغلاف."
      ],
      choices:[
        {label:["اطلب من عم بشير فحص الشريط قبل تشغيله.","Ask Uncle Bashir to inspect the tape before playing it."],to:"workshop",fx:{craft:2,trust:1},flag:"bashir"},
        {label:["استمع إلى التسجيل بصوت منخفض، وسجّل ما يمكن تمييزه فقط.","Listen at low volume and write down only what can be distinguished."],to:"listening",fx:{truth:2,care:1},flag:"careful-listen"}
      ]
    },
    workshop:{
      act:1,title:["الفصل الأول: ورشة عم بشير","Chapter One: Uncle Bashir's Workshop"],
      text:[
        "رفع عم بشير غطاء الجهاز، ونفخ الغبار عن رأس القراءة. وجد الشريط ملفوفاً بعناية، لكن طرفه متآكل. قال: «لو استعجلنا، نكسر الشيء الوحيد الذي بقي. ولو انتظرنا طويلاً، قد لا نسمع شيئاً».",
        "على الطاولة مفك صغير، وقطعة شريط نظيفة، وملاحظة تقول إن التسجيل يبدأ بصوت جرس بعيد. لم يكن أمامكم وقت أو معدات كثيرة؛ كان عليكم اختيار طريقة الإصلاح."
      ],
      choices:[
        {label:["أصلح الطرف ببطء، ولو تأخر البث.","Repair the tape slowly, even if the broadcast is delayed."],to:"listening",fx:{craft:2,care:1},flag:"slow-repair"},
        {label:["اصنع نسخة رقمية قصيرة أولاً، واترك الأصل محفوظاً.","Make a short digital copy first and keep the original protected."],to:"listening",fx:{truth:2,craft:1},flag:"preserve-original"}
      ]
    },
    listening:{
      act:2,title:["الفصل الثاني: ثلاثة أصوات","Chapter Two: Three Sounds"],
      text:[
        "خرج من السماعة صوت متقطع: جرس معدني، ثم صفير طويل، ثم ماء يتحرك في قناة ضيقة. بعد ذلك ضحكة طفل وجملة غير مكتملة: «إذا وصلت الرسالة، أخبروا…».",
        "قالت مريم إن الأصوات قد تقود إلى ثلاثة أماكن مختلفة. أشار عم بشير إلى أن الصوت وحده لا يكفي؛ فالجرس قد يكون في مدرسة أو سوق، والصفير قد يأتي من قطار أو ورشة. تحتاجون إلى مقارنة التسجيل بدفتر المواعيد."
      ],
      choices:[
        {label:["قارن الأصوات بمواعيد الدفتر قبل تحديد المكان.","Compare the sounds with the notebook schedule before choosing a place."],to:"market",fx:{truth:2,care:1},flag:"cross-check"},
        {label:["اذهب إلى المكان الأقرب واسأل الناس عمّا يتذكرونه.","Visit the nearest place and ask people what they remember."],to:"market",fx:{boldness:2,trust:-1},flag:"field-search"}
      ]
    },
    market:{
      act:2,title:["الفصل الثاني: الجرس الذي ضحك","Chapter Two: The Bell That Made People Laugh"],
      text:[
        "قادكم الدفتر إلى سوق قديم. كان الجرس المرسوم يشبه جرس ميزان الخضار، لا جرس مدرسة كما ظنت مريم. صاحب الميزان، الحاجّة نفيسة، تذكرت أن مجموعة أطفال كانت تسجل رسائل قصيرة هنا قبل سنوات.",
        "قالت نفيسة: «كانوا يرسلون أخباراً طيبة أيضاً. مرة سجلوا اعتذاراً من ولد كسر ميزان أبيه، ومرة أغنية اخترعوها عن بائع الليمون». ثم خفضت صوتها: «لكن لا أعرف إن كان أصحاب الأصوات يريدون سماعها اليوم»."
      ],
      choices:[
        {label:["اطلب إذناً قبل تشغيل أي مقطع أمام الناس.","Ask permission before playing any recording in public."],to:"rooftop",fx:{care:2,trust:1},flag:"permission"},
        {label:["دوّن أسماء الأماكن فقط، ولا تشغّل التسجيلات في السوق.","Write down locations only; do not play recordings in the market."],to:"rooftop",fx:{truth:1,care:2},flag:"quiet-search"}
      ]
    },
    rooftop:{
      act:2,title:["الفصل الثاني: فوق السطح","Chapter Two: Above the Rooftops"],
      text:[
        "قادكم صفير القطار إلى سطح بناية تطل على السكة القديمة. هناك قابلتم جود، طالبة هندسة تحب جمع الأصوات اليومية. تعرفت إلى الصفير: كان إشارة بداية برنامج أطفال، لا إعلاناً عن قطار.",
        "وجدت جود في هاتفها نسخة من جدول البث، لكنها لم تحتفظ بأسماء المشاركين. قالت: «تعلمت أن الصوت قد يكشف صاحبه حتى لو حذفنا اسمه. لا أريد أن يصبح أرشيفنا باباً للخطر»."
      ],
      choices:[
        {label:["اطلب من جود مقارنة التوقيتات دون نسخ ملفاتها أو بيانات أصحابها.","Ask Joud to compare timestamps without copying her files or people's details."],to:"message",fx:{truth:2,care:1},flag:"privacy"},
        {label:["اطلب منها وصف ما تتذكره، واترك الهاتف معها.","Ask her to describe what she remembers and leave her phone with her."],to:"message",fx:{trust:2,care:1},flag:"consent"}
      ]
    },
    message:{
      act:3,title:["الفصل الثالث: لمن تعود الرسالة؟","Chapter Three: Who Owns the Message?"],
      text:[
        "تطابقت المواعيد. الشريط الأخير رسالة من مجموعة أطفال كانت تشارك في برنامج «دقيقة للغد». لم يكن فيها سر سياسي ولا اعتراف؛ كانت وعداً بسيطاً: أن يفتحوا الاستوديو يوماً ليقرأ كل طفل حكاية كتبها بنفسه.",
        "لكن أسماء الأطفال لم تكن في الدفتر. بعضهم صار بالغاً، وبعضهم غادر المدينة، ولا تعرفون من يرغب في إعادة صوته إلى الهواء. قالت مريم: «قد تكون الرسالة جميلة، لكن جمالها لا يمنحنا حق نشرها»."
      ],
      choices:[
        {label:["ابحثوا عن أصحاب الرسالة عبر دعوة عامة لا تكشف أسماءهم.","Invite the message's owners to contact you through a public notice that reveals no names."],to:"broadcast",fx:{care:2,trust:2},flag:"seek-consent"},
        {label:["حوّلوا الفكرة إلى حلقة جديدة بأصوات ممثلين، دون استخدام التسجيل الأصلي.","Create a new episode with volunteer voices, without using the original recording."],to:"broadcast",fx:{craft:1,care:2,truth:1},flag:"recreate"}
      ]
    },
    broadcast:{
      act:3,title:["الفصل الثالث: ليلة البث","Chapter Three: Broadcast Night"],
      text:[
        "امتلأ الاستوديو بأكواب الشاي وأوراق صغيرة كتب عليها المستمعون أمنياتهم. حضر بعض أصحاب الرسائل، واختاروا ما يريدون مشاركته. لم يحضر الجميع، ولم تحاولوا تخمين أسباب غيابهم.",
        "قبل البث بدقيقة، انقطع التيار. أضاءت لمبة الطوارئ، وبقي جهاز صغير يعمل بالبطارية. أمامكم خيار أخير: بث قصير الآن، أو حفظ الحلقة حتى تتأكدوا من كل تفصيل. في الخارج، كان الناس ينتظرون."
      ],
      choices:[
        {label:["ابثوا الحلقة القصيرة بما وافق عليه أصحابها فقط.","Broadcast a short episode containing only material its owners approved."],to:"finale",fx:{care:2,truth:1,trust:1},flag:"approved-broadcast"},
        {label:["أجّلوا البث، وأعلنوا موعداً جديداً دون كشف أي تفاصيل شخصية.","Delay the broadcast and announce a new time without revealing personal details."],to:"finale",fx:{truth:2,care:1,craft:1},flag:"delay"}
      ]
    },
    finale:{
      act:3,title:["الخاتمة: تردد جديد","Finale: A New Frequency"],
      text:[
        "لم تتحول الإذاعة إلى محطة ضخمة، ولم تختفِ مشكلات الحي. لكنها صارت مكاناً يعرف فيه الناس أن رسائلهم لن تُنشر بلا إذن، وأن الخطأ يمكن تصحيحه، وأن الضحكة الصغيرة تستحق وقتاً على الهواء.",
        "في آخر الصفحة كتب آدم: «لم نعثر على كل أصحاب الأصوات. لكننا لم نملأ صمتهم بالتخمين». ثم أغلق الدفتر الأزرق، وترك الصفحة الأخيرة فارغة لرسالة لم تصل بعد."
      ],
      choices:[
        {label:["اكتبوا في الصفحة التالية دعوة لحكايات جديدة من كل السودان.","Write an invitation on the next page for new stories from across Sudan."],to:"ending",fx:{care:1,trust:1},flag:"open-door"},
        {label:["احتفظوا بالصفحة فارغة؛ فبعض الحكايات تحتاج وقتاً.","Leave the page blank; some stories need time."],to:"ending",fx:{truth:1,care:1},flag:"patient"}
      ]
    }
  };

  const endings = {
    shared:{
      ar:["نهاية: موجة تجمع الناس","صار الاستوديو مساحة صغيرة يتناوب فيها أهل الحي على تقديم رسائل الخدمة والقصص والضحكات. لم يسمع الجميع أصواتهم، لكن من شاركوا اختاروا كيف يظهرون. بقي الدفتر مفتوحاً، لا بوصفه سجلاً للمفقودين فقط، بل مساحة لما يمكن أن يبدأ."],
      en:["Ending: A Frequency That Brings People Together","The studio became a small space where neighbours took turns sharing service notices, stories and laughter. Not every voice returned, but those who joined chose how they would be heard. The notebook stayed open—not only as a record of what was lost, but as room for what could begin."]
    },
    careful:{
      ar:["نهاية: الأرشيف الأمين","لم يُبث الشريط الأصلي. حُفظ في مكان آمن، وصنع الفريق حلقة جديدة عن الذاكرة والحق في الاختيار. لم يكن ذلك فشلاً؛ كان اعترافاً بأن الثقة أهم من الحصول على لحظة إذاعية مؤثرة."],
      en:["Ending: The Careful Archive","The original tape was not broadcast. It was stored safely, and the team made a new episode about memory and the right to choose. This was not failure; it was recognition that trust matters more than a dramatic moment on air."]
    },
    unfinished:{
      ar:["نهاية: صوت ينتظر","تأجل البث مرة أخرى. لم يتفق الفريق على كل شيء، وبعض أصحاب الرسائل لم يظهروا. لكنكم تركتم قناة آمنة للتواصل، وكتبتم ما تعرفونه وما لا تعرفونه بوضوح. أحياناً تكون النهاية الصادقة هي أن نعرف أين يجب أن نتوقف."],
      en:["Ending: A Voice Still Waiting","The broadcast was postponed again. The team did not agree on everything, and some message owners never appeared. But you left a safe way to make contact and clearly recorded what you knew—and what you did not. Sometimes an honest ending is knowing where to stop."]
    }
  };

  function fresh(){return {v:1,scene:"opening",stats:{care:0,truth:0,trust:0,craft:0,boldness:0},flags:[],log:[],ended:false,ending:"",updated:Date.now()};}
  function validState(x){
    if(!x||x.v!==1||!scenes[x.scene]&&!x.ended||!x.stats||!Array.isArray(x.log)||!Array.isArray(x.flags))return false;
    if(x.log.length>80||x.flags.length>40)return false;
    return ["care","truth","trust","craft","boldness"].every(k=>Number.isFinite(x.stats[k])&&Math.abs(x.stats[k])<=12);
  }
  function load(){try{const x=JSON.parse(localStorage.getItem(SAVE_KEY)||"null");return validState(x)?x:fresh();}catch(_){return fresh();}}
  let state=load(),lastFocus=null;
  function save(){state.updated=Date.now();try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));}catch(e){console.warn("After the Road save unavailable",e);}}
  function archive(){try{const old=JSON.parse(localStorage.getItem(ARCHIVE_KEY)||"[]");const list=Array.isArray(old)?old:[];list.unshift({ending:state.ending,stats:state.stats,log:state.log.slice(-40),at:Date.now()});localStorage.setItem(ARCHIVE_KEY,JSON.stringify(list.slice(0,10)));}catch(_){}}
  function close(){const p=panel();if(p){p.classList.remove("on");p.innerHTML="";}document.removeEventListener("keydown",onKey);if(lastFocus&&lastFocus.focus)lastFocus.focus();lastFocus=null;}
  function onKey(e){if(e.key==="Escape"){e.preventDefault();close();return;}if(e.key==="Tab"){const p=panel(),items=p?Array.from(p.querySelectorAll("button:not([disabled]),a[href],input,select,textarea,[tabindex]:not([tabindex=\"-1\"])")).filter(x=>x.offsetParent!==null):[];if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}
  function show(html){const p=panel();if(!p)return;if(!p.classList.contains("on"))lastFocus=document.activeElement;p.onclick=e=>{if(e.target===p)close();};p.innerHTML='<section class="aar-dialog" role="dialog" aria-modal="true" aria-labelledby="aar-title">'+html+'</section>';p.classList.add("on");document.addEventListener("keydown",onKey);const first=p.querySelector("button");if(first)first.focus();}
  function styles(){if($("#aar-style"))return;const s=document.createElement("style");s.id="aar-style";s.textContent=".aar-dialog{width:100%;max-width:560px;color:var(--fg);line-height:1.85}.aar-kicker{font-size:.76rem;letter-spacing:.08em;color:var(--ac);margin-bottom:8px}.aar-dialog h3{font-size:1.2rem;margin:0 0 12px}.aar-copy{white-space:pre-line;line-height:1.95;margin:14px 0}.aar-choice{display:block;width:100%;text-align:start;margin:9px 0;padding:12px 14px;border:1px solid var(--bd);border-radius:12px;background:var(--card);color:var(--fg);font:inherit;cursor:pointer;min-height:48px}.aar-choice:focus-visible,.aar-dialog button:focus-visible{outline:3px solid var(--ac);outline-offset:3px}.aar-note{padding:10px 12px;background:var(--card);border-inline-start:3px solid var(--ac);border-radius:8px;color:var(--mut);font-size:.88rem;margin:14px 0}.aar-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}.aar-actions .btn{flex:1;min-width:130px}.aar-progress{height:5px;background:var(--bd);border-radius:8px;overflow:hidden;margin:8px 0 14px}.aar-progress i{display:block;height:100%;background:var(--ac)}.aar-log{border-bottom:1px solid var(--bd);padding:9px 0;font-size:.9rem}.aar-dialog button{font:inherit}";document.head.appendChild(s);}
  function progress(){const order=Object.keys(scenes),i=Math.max(0,order.indexOf(state.scene));return Math.round((i+1)/order.length*100);}
  function renderMenu(){
    const l=lang(),done=state.ended;
    let html='<div class="aar-kicker">ALNAJAT · OPTIONAL STORY</div><h3 id="aar-title">📘 '+t("الدفتر الأزرق: حكاية ما بعد الطريق","The Blue Notebook: A Story After the Road")+'</h3>';
    html+='<p>'+t("مغامرة قصصية من ثلاثة فصول عن إذاعة حي صغيرة، وشريط قديم، وحق الناس في أن يختاروا كيف تُروى حكاياتهم. فيها ألغاز أصوات وشخصيات تعود وتؤثر في ما يحدث.","A three-act narrative adventure about a neighbourhood radio, an old tape, and people's right to choose how their stories are told. Sound clues and returning characters shape what happens next.")+'</p>';
    html+='<div class="aar-note">'+t("حفظ مستقل تماماً عن القصة الأصلية والفصول الأخرى. لا توجد نقاط يومية أو ضغط للعودة؛ تقدمك ينتظرك عندما ترغب.","Saved separately from the original story and other chapters. No daily streaks or pressure to return—your progress waits for you.")+'</div>';
    if(!done){html+='<button class="btn pri" type="button" data-start="1">'+(state.log.length?t("تابع من حيث توقفت","Continue where you left off"):t("ابدأ الحكاية","Begin the story"))+'</button>';}
    else{html+='<button class="btn pri" type="button" data-replay="1">'+t("أعد الرحلة بنهاية مختلفة","Replay for a different ending")+'</button>';}
    html+='<div class="aar-actions"><button class="btn" type="button" data-journal="1">'+t("دفتر قراراتي","My journey journal")+'</button><button class="btn" type="button" data-close="1">'+t("إغلاق","Close")+'</button></div>';
    if(state.log.length)html+='<p class="aar-note">'+t("عدد القرارات المحفوظة: ","Saved decisions: ")+state.log.length+' · '+t("آخر تحديث: ","Last saved: ")+new Date(state.updated).toLocaleString(l==="en"?"en":"ar")+'</p>';
    show(html);const p=panel();
    $("[data-start]",p)?.addEventListener("click",renderScene);
    $("[data-replay]",p)?.addEventListener("click",()=>{archive();state=fresh();save();renderScene();});
    $("[data-journal]",p)?.addEventListener("click",renderJournal);
    $("[data-close]",p)?.addEventListener("click",close);
  }
  function renderScene(){
    if(state.ended){renderEnding();return;}
    const scene=scenes[state.scene];if(!scene){state=fresh();save();renderMenu();return;}
    const l=lang(),title=scene.title[l==="en"?1:0],copy=scene.text[l==="en"?1:0];
    let html='<div class="aar-kicker">'+t("الدفتر الأزرق · الفصل ","THE BLUE NOTEBOOK · ACT ")+scene.act+'</div><div class="aar-progress" aria-label="'+t("تقدم الحكاية","Story progress")+'"><i style="width:'+progress()+'%"></i></div>';
    html+='<h3 id="aar-title">'+esc(title)+'</h3><div class="aar-copy" aria-live="polite">'+esc(copy)+'</div>';
    scene.choices.forEach((c,i)=>{html+='<button class="aar-choice" type="button" data-choice="'+i+'">'+esc(c.label[l==="en"?1:0])+'</button>';});
    html+='<div class="aar-note">'+t("اختياراتك تغيّر الثقة وطريقة حفظ الرسالة والنهاية. لا يوجد مسار مثالي واحد.","Your choices shape trust, how the message is preserved, and the ending. There is no single perfect path.")+'</div>';
    html+='<div class="aar-actions"><button class="btn" type="button" data-journal="1">'+t("دفتر القرارات","Decision journal")+'</button><button class="btn" type="button" data-menu="1">'+t("قائمة الحكاية","Story menu")+'</button></div>';
    show(html);const p=panel();
    p.querySelectorAll("[data-choice]").forEach(b=>b.addEventListener("click",()=>choose(Number(b.dataset.choice))));
    $("[data-journal]",p)?.addEventListener("click",renderJournal);
    $("[data-menu]",p)?.addEventListener("click",renderMenu);
  }
  function choose(index){
    const scene=scenes[state.scene],choice=scene&&scene.choices[index];if(!choice||!scenes[choice.to]&&choice.to!=="ending")return;
    Object.keys(choice.fx||{}).forEach(k=>{if(Object.prototype.hasOwnProperty.call(state.stats,k))state.stats[k]=clamp(state.stats[k]+choice.fx[k]);});
    if(choice.flag&&!state.flags.includes(choice.flag))state.flags.push(choice.flag);
    state.log.push({scene:state.scene,title:scene.title,choice:choice.label,to:choice.to,at:Date.now()});state.log=state.log.slice(-80);
    if(choice.to==="ending"){state.ended=true;state.ending=resolveEnding();}else state.scene=choice.to;
    save();renderScene();
  }
  function resolveEnding(){
    const s=state.stats;
    if(s.care>=6&&s.trust>=3)return "shared";
    if(s.truth>=5&&s.craft>=2)return "careful";
    return "unfinished";
  }
  function renderEnding(){
    const l=lang(),e=endings[state.ending]||endings.unfinished,copy=e[l==="en"?"en":"ar"];
    let html='<div class="aar-kicker">'+t("الدفتر الأزرق · الخاتمة","THE BLUE NOTEBOOK · ENDING")+'</div><h3 id="aar-title">'+esc(copy[0])+'</h3><div class="aar-copy">'+esc(copy[1])+'</div>';
    html+='<div class="aar-note">'+t("هذه النهاية تخص هذه الرحلة الإضافية وحدها، ولا تؤثر في نهايات النجاة الأصلية.","This ending belongs only to this optional journey and does not affect any original ALNAJAT ending.")+'</div>';
    html+='<div class="aar-actions"><button class="btn pri" type="button" data-journal="1">'+t("راجع قراراتك","Review decisions")+'</button><button class="btn" type="button" data-menu="1">'+t("قائمة الحكاية","Story menu")+'</button></div>';
    show(html);const p=panel();$("[data-journal]",p)?.addEventListener("click",renderJournal);$("[data-menu]",p)?.addEventListener("click",renderMenu);
  }
  function renderJournal(){
    const l=lang();let html='<div class="aar-kicker">ALNAJAT · JOURNAL</div><h3 id="aar-title">'+t("دفتر قراراتي","My Journey Journal")+'</h3>';
    if(!state.log.length)html+='<p>'+t("لم تبدأ الحكاية بعد.","The story has not started yet.")+'</p>';
    state.log.slice().reverse().forEach((x,i)=>html+='<div class="aar-log"><b>'+(state.log.length-i)+'. '+esc(x.title[l==="en"?1:0])+'</b><br>'+esc(x.choice[l==="en"?1:0])+'</div>');
    html+='<div class="aar-actions"><button class="btn" type="button" data-back="1">'+t("عودة","Back")+'</button><button class="btn" type="button" data-close="1">'+t("إغلاق","Close")+'</button></div>';
    show(html);const p=panel();$("[data-back]",p)?.addEventListener("click",renderMenu);$("[data-close]",p)?.addEventListener("click",close);
  }
  function validateGraph(){for(const [id,scene] of Object.entries(scenes)){if(!Array.isArray(scene.title)||scene.title.length!==2||!Array.isArray(scene.text)||scene.text.length!==2||!Array.isArray(scene.choices)||!scene.choices.length)throw new Error("Incomplete bilingual scene: "+id);for(const c of scene.choices){if(!Array.isArray(c.label)||c.label.length!==2)throw new Error("Choice translation mismatch: "+id);if(c.to!=="ending"&&!scenes[c.to])throw new Error("Unknown story target: "+id+" -> "+c.to);}}}
  try{validateGraph();}catch(error){console.error("ALNAJAT After the Road integrity check failed:",error);return;}
  function open(){
    styles();if(!panel())return;state=load();renderMenu();
  }
  const previous=window.showMenu;
  if(typeof previous==="function"){
    window.showMenu=function(){
      const result=previous.apply(this,arguments);
      try{
        const app=$("#app");if(!app||app.querySelector("[data-after-road]"))return result;
        const buttons=Array.from(app.querySelectorAll("button"));
        const anchor=buttons.find(b=>/الإعدادات|Settings/.test(b.textContent||""))||buttons[buttons.length-1];
        if(anchor){const wrap=document.createElement("div");wrap.dataset.afterRoad="1";const b=document.createElement("button");b.className="btn";b.type="button";b.textContent="📘 "+t("الدفتر الأزرق: حكاية جديدة","The Blue Notebook: A New Story");b.addEventListener("click",open);wrap.appendChild(b);anchor.insertAdjacentElement("afterend",wrap);}
      }catch(e){console.error("ALNAJAT After the Road menu:",e);}
      return result;
    };
  }
  window.openAlnajatAfterRoad=open;
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>{if(typeof window.showMenu==="function")window.showMenu();},{once:true});
  else if(typeof window.showMenu==="function")window.showMenu();
  console.log("ALNAJAT After the Road story ready — separate bilingual campaign");
})();