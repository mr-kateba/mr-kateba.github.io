// mr-kateba.github.io — the Nakhla tools family. Arabic + English.
// Content lives here (TOOLS, TEXT). Versions and download counts come from assets/stats.json,
// which a daily GitHub Action (.github/workflows/stats.yml) rebuilds from the releases.
(function () {
  "use strict";

  var RELEASES = "https://github.com/mr-kateba/nakhla-launcher-releases/releases/latest";
  var LAUNCHER_API = "https://api.github.com/repos/mr-kateba/nakhla-launcher-releases/releases/latest";

  // needs: which "what do you want to do" chips select this tool.
  var TOOLS = [
    { id: "boost", name: "Nakhla Boost", repo: "nakhla-boost", needs: ["speed", "games"], kind: "script",
      copy: "irm mr-kateba.github.io/boost | iex",
      ar: { s: "تحسين ويندوز والألعاب، وأكثر من 200 برنامج بضغطة.", l: "كل اللي يحتاجه جهاز جديد أو بطيء في مكان واحد: تحسينات جاهزة، وتثبيت برامجك دفعة وحدة.",
        f: ["تحسينات ويندوز والألعاب جاهزة، تختار اللي تبيه.", "تثبيت أكثر من 200 برنامج دفعة وحدة، وتحديثها كلها.", "إصلاحات ويندوز وتحديثاته بضغطة."] },
      en: { s: "Windows and gaming tweaks, and 200+ apps in one click.", l: "Everything a new or slow PC needs in one place: ready-made tweaks and all your apps installed at once.",
        f: ["Ready Windows and gaming tweaks; pick the ones you want.", "Install 200+ apps in one go, and update them all.", "Windows repairs and updates in one click."] } },
    { id: "tweak", name: "Nakhla Tweak", repo: "nakhla-tweak", needs: ["speed", "games"], kind: "script",
      copy: "irm mr-kateba.github.io/tweak | iex",
      ar: { s: "100 تحسين لويندوز والرام والألعاب، وكل تعديل يرجع.", l: "يفحص جهازك ويقترح التحسينات المناسبة له، وكل تعديل يرجع بضغطة لو ما عجبك.",
        f: ["100 تحسين للأداء والرام والألعاب والخصوصية.", "حذف تطبيقات ويندوز الزايدة وبرامج بدء التشغيل.", "نسخة من القيم الأصلية، فترجع أي تعديل متى ما تبي."] },
      en: { s: "100 reversible tweaks for Windows, RAM and games.", l: "Checks your PC, suggests the tweaks that suit it, and undoes any of them in one click.",
        f: ["100 tweaks for speed, RAM, games and privacy.", "Remove Windows bloat and startup programs.", "Keeps the original values, so any change can be undone."] } },
    { id: "task", name: "Nakhla Task", repo: "nakhla-task", needs: ["watch", "speed"],
      ar: { s: "مدير مهام خفيف، يوريك وش يستهلك جهازك.", l: "بديل عربي لمدير مهام ويندوز: يوريك أي برنامج يستهلك المعالج والرام والنت، وتقفله أو تتحكم فيه من مكانه.",
        f: ["العمليات والخدمات وبرامج بدء التشغيل والاتصالات في مكان واحد.", "رسوم حيّة للمعالج والرام والأقراص والشبكة وكرت الشاشة.", "سجل ترجع له وتعرف وش كان يستهلك جهازك."] },
      en: { s: "A light task manager that shows what your PC is doing.", l: "An alternative to the Windows Task Manager: see which program uses your CPU, memory and network, and close or control it on the spot.",
        f: ["Processes, services, startup apps and connections in one place.", "Live charts for CPU, memory, disks, network and GPU.", "A history you can go back to, to see what was using your PC."] } },
    { id: "cyber", name: "Nakhla Cyber", repo: "nakhla-cyber", needs: ["protect"],
      ar: { s: "يفحص ملفاتك وتنزيلاتك ويعطيك حكم واضح.", l: "حماية دفاعية بلغة بسيطة: هل هذا الملف آمن؟ وش اللي يشتغل مع ويندوز؟ مين متصل بشبكتك؟",
        f: ["فحص أي ملف أو تنزيل، بحكم واضح بدل الأرقام.", "مراجعة برامج بدء التشغيل والأجهزة على شبكتك.", "فحص أسبوعي تلقائي، ووضع بسيط لأي أحد."] },
      en: { s: "Checks your files and downloads and gives a clear verdict.", l: "Defensive security in plain words: is this file safe, what starts with Windows, who is on your network?",
        f: ["Check any file or download, with a clear verdict instead of numbers.", "Review startup programs and the devices on your network.", "A weekly automatic check, and a simple mode for anyone."] } },
    { id: "get", name: "Nakhla Get", repo: "nakhla-get", needs: ["download"],
      ar: { s: "مدير تحميل عربي مجاني، بديل لـ IDM.", l: "يقسم الملف ويحمّل أسرع، ويلقط التحميلات من المتصفح لحاله.",
        f: ["تحميل أسرع بتقسيم الملف، ويكمل لو انقطع النت.", "إضافة لكروم وفايرفوكس تلقط أي تحميل.", "يحمّل الفيديو بالجودة اللي تختارها."] },
      en: { s: "A free download manager, an IDM alternative.", l: "Splits files to download faster and catches downloads from your browser on its own.",
        f: ["Faster downloads by splitting files; resumes after a drop.", "Chrome and Firefox extensions catch every download.", "Saves videos at the quality you pick."] } },
    { id: "ai", name: "Nakhla AI", repo: "nakhla-ai", needs: ["ai"],
      ar: { s: "ذكاء اصطناعي يشتغل على جهازك، بدون اشتراك.", l: "محادثة مع نماذج مفتوحة تشتغل على جهازك، فكلامك وملفاتك ما تطلع منه.",
        f: ["يشتغل بدون إنترنت وبدون اشتراك.", "تسأله عن ملفاتك، وتكلّمه بالصوت.", "يساعدك في البرمجة داخل VS Code."] },
      en: { s: "AI that runs on your own PC, no subscription.", l: "Chat with open models running on your PC, so your words and files never leave it.",
        f: ["Works offline, with no subscription.", "Ask about your files, and talk to it by voice.", "Helps you code inside VS Code."] } },
    { id: "motion", name: "Nakhla Motion", repo: "nakhla-motion-releases", needs: ["anim"],
      ar: { s: "حركة من فيديو على شخصية ثلاثية الأبعاد.", l: "نخلة موشن يستخرج حركة الإنسان من فيديو عادي، ويطبّقها على شخصية ثلاثية الأبعاد، وتعدّلها وتصدّرها لبرامج الأنيميشن ومحركات الألعاب. يحتاج كرت NVIDIA.",
        f: ["التقاط الحركة من فيديو عادي، بدون بدلة ولا حساسات.", "تعديل الحركة على شخصيتك، وتصدير GLB وBVH وFBX لـ Unity وUnreal وBlender.", "المحرك يتجهّز عند أول تشغيل (حوالي 35 جيجابايت)."] },
      en: { s: "Motion from a video onto a 3D character.", l: "Nakhla Motion captures human motion from an ordinary video, puts it on a 3D character, and lets you edit and export it for animation tools and game engines. Needs an NVIDIA GPU.",
        f: ["Motion capture from a normal video, no suit or sensors.", "Edit the motion on your character; export GLB, BVH and FBX for Unity, Unreal and Blender.", "The engine is set up on first run (about 35 GB)."] } }
  ];

  var NEEDS = ["all", "speed", "games", "watch", "protect", "download", "ai", "anim"];

  var TEXT = {
    ar: {
      brand: "نخلة", lang: "English",
      "nav.start": "ابدأ", "nav.tools": "الأدوات", "nav.about": "عني",
      "hero.eyebrow": "عائلة أدوات ويندوز من kateba",
      "hero.title": "أدوات ويندوز <em>بالعربي</em>، مجانية ومفتوحة المصدر.",
      "hero.lead": "سبع أدوات تسرّع جهازك وتراقبه وتحميه، وتحمّل أسرع، وتشغّل الذكاء الاصطناعي عندك، وتحرّك شخصيات ثلاثية الأبعاد. بدون حسابات ولا إعلانات ولا تتبع.",
      "hero.get": "حمّل نخلة", "hero.browse": "وش الأدوات؟", "bar.get": "حمّل",
      note: "لويندوز 10 و11 · مجاني", noteV: "الإصدار",
      "demo.title": "المكتبة", "demo.sub": "7 أدوات",
      demoCap: { idle: "هذا نخلة: تختار الأداة وتضغط تثبيت.", busy: "ينزّل {t} ويتأكد من بصمته قبل التثبيت…", done: "جاهز. ويتحدّث لحاله بعدين." },
      btn: { install: "تثبيت", run: "تشغيل", done: "مثبّت" },
      f: [["7", "أدوات"], ["+{d}", "تحميل"], ["100%", "مفتوحة المصدر"], ["0", "تكلفة، كلها مجانية"]],
      "start.title": "تبدأ في دقيقة", "start.sub": "ثلاث خطوات، وما تحتاج حساب.",
      steps: [
        ["حمّل نخلة", "برنامج صغير تثبّت منه كل الأدوات."],
        ["اختر أدواتك", "اضغط «تثبيت» على اللي تحتاجه، وهو ينزّلها ويتأكد إنها سليمة."],
        ["وانساها", "الأدوات تتحدّث لحالها، وإعداداتك تنحفظ قبل كل تحديث."]
      ],
      alt: "<b>تبي تسرّع جهازك الحين بدون تثبيت؟</b> افتح PowerShell كمسؤول والصق هذا الأمر:",
      "tools.title": "وش تبي تسوي؟", "tools.sub": "اختر اللي تحتاجه ونقول لك أي أداة تناسبك.",
      need: { all: "كل الأدوات", speed: "أسرّع جهازي", games: "أحسّن الألعاب", watch: "أراقب جهازي", protect: "أحمي جهازي", download: "أحمّل ملفات وفيديو", ai: "ذكاء اصطناعي", anim: "أحرّك شخصيات 3D" },
      viaLauncher: "ثبّتها من نخلة", direct: "تحميل مباشر", page: "صفحة GitHub", copy: "نسخ",
      scriptHint: "ما تحتاج تثبيت: تشتغل من الأمر، أو من نخلة بضغطة.",
      appHint: "أو ثبّتها من نخلة وتتحدّث لحالها.",
      copied: "انتسخ. الصقه في PowerShell كمسؤول", version: "الإصدار", downloads: "تحميل",
      "l.title": "ليش تثبّت من نخلة؟", "l.sub": "لانشر واحد بدل ما تدوّر على كل أداة لحالها.",
      points: [
        ["آمن", "ينزّل من GitHub الرسمي بس، ويطابق بصمة الملف قبل ما يثبّته."],
        ["تحديثات لحالها", "يحدّث الأدوات المقفلة في الوقت اللي تختاره."],
        ["نسخة احتياطية", "يحفظ إعدادات الأداة قبل كل تحديث، وترجعها بضغطة."],
        ["يصلح الخربان", "يكشف الأداة اللي ملفاتها ناقصة ويعيد تثبيتها."]
      ],
      "about.title": "عني", "faq.title": "أسئلة شائعة",
      foot: "تطوير \u2068kateba\u2069",
      about: [
        "أنا <b>kateba</b>، مطوّر من ليبيا. أصنع أدوات ويندوز عربية مجانية تحت اسم <b>نخلة</b>.",
        "كل الأدوات مجانية بالكامل ومفتوحة المصدر على GitHub: تقدر تقرأ الكود، وتحمّل من الإصدارات الرسمية بس، وما في حسابات ولا إعلانات ولا تتبع.",
        "الهدف بسيط: أدوات بواجهة عربية حقيقية، بنفس جودة البرامج العالمية، ومتاحة للجميع."
      ],
      faq: [
        ["هل الأدوات مجانية فعلاً؟", "نعم، كلها مجانية بالكامل، بدون نسخة مدفوعة ولا اشتراك ولا إعلانات."],
        ["هل الأدوات آمنة؟", "الكود كله مفتوح على GitHub وتقدر تراجعه. حمّل دائماً من هذا الموقع أو من صفحة الإصدارات في GitHub، ولا تحمّل نسخ من مواقع ثانية."],
        ["كانت الأدوات اسمها بلازما؟", "نعم. بلازما صار اسمها نخلة. الأدوات نفسها، والنسخ المثبّتة تتحدّث عادي وإعداداتك تبقى."],
        ["ليش ويندوز يطلع تحذير SmartScreen؟", "لأن البرامج الجديدة غير الموقّعة بشهادة مدفوعة يطلع لها هذا التحذير. اضغط «معلومات إضافية» ثم «تشغيل على أي حال»."],
        ["كيف أشغّل Nakhla Boost؟", "افتح PowerShell كمسؤول، والصق الأمر <code>irm mr-kateba.github.io/boost | iex</code>، أو شغّله من نخلة."],
        ["هل تجمع الأدوات بياناتي؟", "لا. الأدوات تشتغل على جهازك، وما ترسل بيانات لأي سيرفر."],
        ["لقيت مشكلة أو عندي اقتراح، وين أكتبه؟", "افتح صفحة الأداة في GitHub واكتبه في قسم Issues."]
      ]
    },
    en: {
      brand: "Nakhla", lang: "العربية",
      "nav.start": "Start", "nav.tools": "Tools", "nav.about": "About",
      "hero.eyebrow": "A family of Windows tools by kateba",
      "hero.title": "Windows tools in <em>Arabic</em>, free and open source.",
      "hero.lead": "Seven tools to speed up, monitor and protect your PC, download faster, run AI on your own machine, and animate 3D characters. No accounts, ads or tracking.",
      "hero.get": "Get Nakhla", "hero.browse": "See the tools", "bar.get": "Download",
      note: "Windows 10 and 11 · free", noteV: "version",
      "demo.title": "Library", "demo.sub": "7 tools",
      demoCap: { idle: "This is Nakhla: pick a tool and press Install.", busy: "Downloading {t} and checking its fingerprint…", done: "Ready. It keeps itself up to date." },
      btn: { install: "Install", run: "Run", done: "Installed" },
      f: [["7", "tools"], ["{d}+", "downloads"], ["100%", "open source"], ["0", "cost, all free"]],
      "start.title": "Start in a minute", "start.sub": "Three steps, no account.",
      steps: [
        ["Get Nakhla", "A small app you install every tool from."],
        ["Pick your tools", "Press Install on what you need; it downloads and checks each one."],
        ["Forget about it", "The tools update themselves, and your settings are saved before every update."]
      ],
      alt: "<b>Want a faster PC right now, without installing anything?</b> Open PowerShell as admin and paste:",
      "tools.title": "What do you want to do?", "tools.sub": "Pick what you need and we'll show the tool for it.",
      need: { all: "All tools", speed: "Speed up my PC", games: "Better gaming", watch: "Watch my PC", protect: "Protect my PC", download: "Download files and video", ai: "AI", anim: "Animate 3D characters" },
      viaLauncher: "Install with Nakhla", direct: "Direct download", page: "GitHub page", copy: "Copy",
      scriptHint: "Nothing to install: run it from the command, or from Nakhla in one click.",
      appHint: "Or install it from Nakhla and it updates itself.",
      copied: "Copied. Paste it into PowerShell as admin", version: "version", downloads: "downloads",
      "l.title": "Why install from Nakhla?", "l.sub": "One launcher instead of hunting for each tool.",
      points: [
        ["Safe", "Downloads only from the official GitHub releases and checks each file's fingerprint."],
        ["Updates itself", "Updates closed tools at the hour you choose."],
        ["Backups", "Saves a tool's settings before every update, restored in one click."],
        ["Fixes what breaks", "Spots a tool with missing files and reinstalls it."]
      ],
      "about.title": "About", "faq.title": "Questions",
      foot: "Made by kateba",
      about: [
        "I'm <b>kateba</b>, a developer from Libya. I make free Arabic Windows tools under the name <b>Nakhla</b>.",
        "Every tool is completely free and open source on GitHub: you can read the code, download only from the official releases, and there are no accounts, ads or tracking.",
        "The goal is simple: tools with a real Arabic interface, built to the same standard as the best software, available to everyone."
      ],
      faq: [
        ["Are the tools really free?", "Yes, all of them, with no paid edition, subscription or ads."],
        ["Are the tools safe?", "All the code is open on GitHub for anyone to review. Always download from this site or the GitHub releases page, never from other sites."],
        ["Weren't these called Blazma?", "Yes. Blazma is now Nakhla. Same tools; installed copies keep updating and keep your settings."],
        ["Why does Windows show a SmartScreen warning?", "New programs that aren't signed with a paid certificate get this warning. Click \"More info\" then \"Run anyway\"."],
        ["How do I run Nakhla Boost?", "Open PowerShell as administrator and paste <code>irm mr-kateba.github.io/boost | iex</code>, or start it from Nakhla."],
        ["Do the tools collect my data?", "No. They run on your PC and don't send data to any server."],
        ["Found a bug or have an idea?", "Open the tool's GitHub page and post it under Issues."]
      ]
    }
  };

  var ICON = {
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11"/><path d="M5 15V4h11"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    sync: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 11a8 8 0 0 0-14.5-4.5M4 4v3h3M4 13a8 8 0 0 0 14.5 4.5M20 20v-3h-3"/></svg>',
    box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7l8-4 8 4v10l-8 4-8-4z"/><path d="M4 7l8 4 8-4M12 11v10"/></svg>',
    wrench: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.5 6.5a4 4 0 0 0 5 5L13 18l-3 3-4-4 3-3 6.5-6.5a4 4 0 0 1-1-1z"/></svg>'
  };
  var POINT_ICONS = ["shield", "sync", "box", "wrench"];

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(cls, html, href, title) { var e = el("a", cls, html); e.href = href; e.target = "_blank"; e.rel = "noopener"; if (title) { e.title = title; e.setAttribute("aria-label", title); } return e; }
  function toast(msg) {
    var t = document.querySelector(".toast") || document.body.appendChild(el("div", "toast"));
    t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function cmdBox(cmd) {
    var box = el("div", "cmd", "<code><i>PS&gt;</i>" + esc(cmd) + "</code>");
    var b = el("button", "btn sm", ICON.copy + "<span>" + T("copy") + "</span>"); b.type = "button";
    b.onclick = function () {
      navigator.clipboard.writeText(cmd).then(function () {
        toast(T("copied")); b.innerHTML = ICON.ok + "<span>" + T("copy") + "</span>";
        setTimeout(function () { b.innerHTML = ICON.copy + "<span>" + T("copy") + "</span>"; }, 1600);
      });
    };
    box.appendChild(b);
    return box;
  }

  var lang = "ar";
  try { lang = localStorage.getItem("kateba.lang") || ((navigator.language || "ar").slice(0, 2) === "en" ? "en" : "ar"); } catch (_) {}
  var stats = null, launcher = null, need = "all", picked = "boost";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function T(k) { return TEXT[lang][k]; }
  function num(n) { return new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-latn" : "en").format(n); }
  function st(id) { return (stats && stats.tools && stats.tools[id]) || {}; }
  function tool(id) { return TOOLS.filter(function (t) { return t.id === id; })[0]; }
  function dl(t) { return "https://mr-kateba.github.io/" + t.id + "/"; }
  function gh(t) { return "https://github.com/mr-kateba/" + t.repo; }
  function ver(s) { return s.version ? esc(s.version.replace(/^v/, "")) : ""; }
  function launcherUrl() { return (launcher && launcher.url) || RELEASES; }

  /* ---------- the launcher demo in the hero ---------- */
  var demo = { state: { ai: "done", boost: "run", tweak: "run", get: "install", cyber: "install", task: "install", motion: "install" }, busy: null, pct: 0, cap: "idle", timer: 0 };
  function btnHtml(id) {
    var s = demo.state[id], b = T("btn");
    if (s === "busy") return '<span class="fill" style="width:' + demo.pct + '%"></span><span class="pct">' + demo.pct + "%</span>";
    if (s === "done") return ICON.ok + "<span>" + b.done + "</span>";
    if (s === "run") return ICON.play + "<span>" + b.run + "</span>";
    return ICON.down + "<span>" + b.install + "</span>";
  }
  function drawDemo() {
    $("demo-title").textContent = T("demo.title"); $("demo-sub").textContent = T("demo.sub");
    var ul = $("demo-list");
    if (!ul.children.length) {
      ["ai", "boost", "tweak", "get", "cyber", "task", "motion"].forEach(function (id) {
        var li = el("li"); li.dataset.id = id;
        li.innerHTML = '<img src="logos/' + id + '.svg?v=2" alt=""><div><div class="wn"></div><div class="wd"></div></div><div class="wb"></div>';
        li.onclick = function () { pick(id, true); };
        ul.appendChild(li);
      });
    }
    Array.prototype.forEach.call(ul.children, function (li) {
      var t = tool(li.dataset.id), s = demo.state[t.id];
      li.querySelector(".wn").textContent = t.name; li.querySelector(".wd").textContent = t[lang].s;
      var wb = li.querySelector(".wb"); wb.className = "wb" + (s === "done" ? " done" : s === "busy" ? " busy" : ""); wb.innerHTML = btnHtml(t.id);
    });
    var c = T("demoCap")[demo.cap];
    $("demo-cap").textContent = demo.busy ? c.replace("{t}", tool(demo.busy).name) : c;
  }
  function runDemo() {
    if (reduce) return;
    var order = ["cyber", "get"], i = 0;
    function next() {
      if (i >= order.length) {
        demo.cap = "done"; drawDemo();
        demo.timer = setTimeout(function () { order.forEach(function (id) { demo.state[id] = "install"; }); demo.cap = "idle"; drawDemo(); i = 0; demo.timer = setTimeout(next, 2600); }, 3800);
        return;
      }
      var id = order[i++]; demo.busy = id; demo.state[id] = "busy"; demo.pct = 0; demo.cap = "busy"; drawDemo();
      var iv = setInterval(function () {
        demo.pct = Math.min(100, demo.pct + 3 + Math.round(Math.random() * 5)); drawDemo();
        if (demo.pct >= 100) { clearInterval(iv); demo.state[id] = "done"; demo.busy = null; demo.cap = "done"; drawDemo(); demo.timer = setTimeout(next, 1400); }
      }, 70);
    }
    demo.timer = setTimeout(next, 1800);
  }

  /* ---------- the tool chooser ---------- */
  function fits(t) { return need === "all" || t.needs.indexOf(need) >= 0; }
  function pick(id, scroll) {
    picked = id; drawTools();
    if (scroll) $("tools").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  function drawTools() {
    var nb = $("needs"); nb.textContent = "";
    NEEDS.forEach(function (n) {
      var b = el("button", "need", esc(T("need")[n])); b.type = "button"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(n === need));
      b.onclick = function () {
        need = n; var first = TOOLS.filter(fits)[0];
        if (first && !fits(tool(picked))) picked = first.id; else if (first && n !== "all") picked = first.id;
        drawTools();
      };
      nb.appendChild(b);
    });

    var ul = $("tlist"); ul.textContent = "";
    TOOLS.forEach(function (t) {
      var s = st(t.id), li = el("li", (t.id === picked ? "on" : "") + (fits(t) ? "" : " dim"));
      li.innerHTML = '<img src="logos/' + t.id + '.svg?v=2" alt="" loading="lazy"><div><div class="tl-name">' + esc(t.name) +
        '</div><div class="tl-desc">' + esc(t[lang].s) + '</div></div><span class="tl-v">' + (s.version ? "v" + ver(s) : "") + "</span>";
      li.tabIndex = 0; li.setAttribute("role", "button");
      li.onclick = function () { picked = t.id; drawTools(); if (innerWidth < 1000) $("detail").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); };
      li.onkeydown = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); li.onclick(); } };
      ul.appendChild(li);
    });

    var t = tool(picked), s = st(t.id), d = $("detail"); d.textContent = "";
    var meta = [];
    if (s.version) meta.push(T("version") + ' <b class="ltr">' + ver(s) + "</b>");
    if (s.downloads >= 50) meta.push(num(s.downloads) + " " + T("downloads"));
    d.appendChild(el("div", "d-head", '<img src="logos/' + t.id + '.svg?v=2" alt=""><div><h3>' + esc(t.name) + '</h3><div class="d-meta">' + meta.join(" · ") + "</div></div>"));
    d.appendChild(el("p", "d-lead", esc(t[lang].l)));
    d.appendChild(el("ul", "d-list", t[lang].f.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("")));
    var get = el("div", "d-get");
    if (t.kind === "script") {
      get.appendChild(cmdBox(t.copy));
      var r = el("div", "row");
      r.appendChild(link("btn", ICON.down + "<span>" + T("viaLauncher") + "</span>", launcherUrl()));
      r.appendChild(link("btn sq", ICON.gh, gh(t), T("page")));
      get.appendChild(r);
      get.appendChild(el("p", "hint", T("scriptHint")));
    } else {
      var r2 = el("div", "row");
      r2.appendChild(link("btn", ICON.down + "<span>" + T("direct") + "</span>", dl(t)));
      r2.appendChild(link("btn sq", ICON.gh, gh(t), T("page")));
      get.appendChild(r2);
      get.appendChild(el("p", "hint", T("appHint")));
    }
    d.appendChild(get);
  }

  /* ---------- page ---------- */
  function render() {
    var ar = lang === "ar";
    document.documentElement.lang = lang; document.documentElement.dir = ar ? "rtl" : "ltr";
    document.title = ar ? "نخلة — أدوات ويندوز عربية مجانية" : "Nakhla — free Arabic Windows tools";
    $("lang").textContent = T("lang");
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.innerHTML = T(n.dataset.i18n); });

    var gl = $("get-launcher"); gl.href = launcherUrl(); gl.innerHTML = ICON.down + "<span>" + T("hero.get") + "</span>";
    var bg = $("bar-get"); bg.href = launcherUrl(); bg.innerHTML = ICON.down + "<span>" + T("bar.get") + "</span>";
    var note = T("note");
    if (launcher && launcher.version) note += " · " + T("noteV") + ' <b class="ltr">' + esc(launcher.version) + "</b>";
    if (launcher && launcher.size) note += ' · <span class="ltr">' + Math.max(1, Math.round(launcher.size / 1048576)) + " MB</span>";
    $("cta-note").innerHTML = note;

    var total = 0; TOOLS.forEach(function (t) { total += st(t.id).downloads || 0; });
    var dTxt = total >= 100 ? num(Math.floor(total / 50) * 50) : "";
    $("facts").innerHTML = T("f").filter(function (f) { return f[0].indexOf("{d}") < 0 || dTxt; })
      .map(function (f) { return "<li><b>" + f[0].replace("{d}", dTxt) + "</b><span>" + f[1] + "</span></li>"; }).join("");

    var steps = $("steps"); steps.textContent = "";
    T("steps").forEach(function (s, i) {
      var li = el("li", null, '<span class="sn">' + String(i + 1) + "</span><b>" + s[0] + "</b><p>" + s[1] + "</p>");
      if (i === 0) li.appendChild(link("btn", ICON.down + "<span>" + T("hero.get") + "</span>", launcherUrl()));
      steps.appendChild(li);
    });
    var alt = document.querySelector(".alt") || $("start").appendChild(el("div", "alt"));
    alt.textContent = ""; alt.appendChild(el("p", null, T("alt"))); alt.appendChild(cmdBox(tool("boost").copy));
    alt.lastChild.style.flex = "1 1 340px";

    $("l-points").innerHTML = T("points").map(function (p, i) { return "<li>" + ICON[POINT_ICONS[i]] + "<b>" + p[0] + "</b><span>" + p[1] + "</span></li>"; }).join("");
    $("about-text").innerHTML = T("about").map(function (p) { return "<p>" + p + "</p>"; }).join("");
    $("faq").innerHTML = T("faq").map(function (q) { return "<details><summary>" + q[0] + "</summary><p>" + q[1] + "</p></details>"; }).join("");

    drawDemo(); drawTools();
  }

  var links = document.querySelectorAll(".links a");
  function onScroll() {
    var cur = null;
    ["start", "tools", "about"].forEach(function (id) { var s = $(id); if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = id; });
    links.forEach(function (l) { l.classList.toggle("on", l.getAttribute("href") === "#" + cur); });
  }
  addEventListener("scroll", onScroll, { passive: true });

  $("lang").onclick = function () { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("kateba.lang", lang); } catch (_) {} render(); };
  render(); onScroll(); runDemo();
  fetch("assets/stats.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) { stats = d; render(); }).catch(function () {});
  // A direct link to the newest launcher installer (falls back to the releases page).
  fetch(LAUNCHER_API).then(function (r) { return r.ok ? r.json() : null; }).then(function (r) {
    if (!r) return;
    var a = (r.assets || []).filter(function (x) { return /setup\.exe$/i.test(x.name); })[0];
    if (a) { launcher = { url: a.browser_download_url, size: a.size, version: String(r.tag_name || "").replace(/^v/, "") }; render(); }
  }).catch(function () {});
})();
