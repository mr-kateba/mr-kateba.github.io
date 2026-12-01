// mr-kateba.github.io — the Nakhla tools family. Arabic + English.
// Content lives here (TOOLS, TEXT). Versions and download counts come from assets/stats.json,
// which a daily GitHub Action (.github/workflows/stats.yml) rebuilds from the releases.
(function () {
  "use strict";

  var LAUNCHER = "https://github.com/mr-kateba/blazma-launcher-releases/releases/latest";

  var TOOLS = [
    { id: "boost", name: "Nakhla Boost", repo: "Blazma-Boost", copy: "irm mr-kateba.github.io/win | iex", featured: true,
      ar: "تحسين ويندوز والألعاب، وتثبيت أكثر من 200 برنامج بضغطة.", en: "Windows and gaming tweaks, and 200+ apps installed in one click." },
    { id: "tweak", name: "Nakhla Tweak", repo: "Blazma-Tweak", copy: "irm mr-kateba.github.io/tweak | iex", featured: true, badge: "new",
      file: "https://github.com/mr-kateba/Blazma-Tweak/releases/latest",
      ar: "100 تحسين لويندوز والرام والألعاب، وحذف التطبيقات الزايدة، وبرامج بدء التشغيل. وكل تعديل يرجع بضغطة.", en: "100 reversible Windows, RAM and gaming tweaks, app removal and a startup manager." },
    { id: "ai", name: "Nakhla AI", repo: "blazma-ai",
      ar: "ذكاء اصطناعي يشتغل على جهازك: محادثة وملفات وصوت وVS Code، بدون اشتراك.", en: "Local AI on your own PC: chat, files, voice and VS Code, no subscription." },
    { id: "get", name: "Nakhla Get", repo: "Blazma-Get",
      ar: "مدير تحميل عربي مجاني، بديل لـ IDM، ويحمّل الفيديو بالجودة اللي تختارها.", en: "A free download manager, an IDM alternative that also saves videos." },
    { id: "cyber", name: "Nakhla Cyber", repo: "Blazma-Cyber",
      ar: "حماية دفاعية لجهازك: فحص الملفات والتنزيلات، وبرامج بدء التشغيل، والشبكة.", en: "Defensive security for your PC: files, downloads, startup items and network." },
    { id: "sandbox", name: "Nakhla Sandbox", repo: "Blazma-Sandbox",
      ar: "افحص الملفات والروابط المشبوهة في بيئة معزولة.", en: "Check suspicious files and links in an isolated sandbox." },
    { id: "animation", name: "Nakhla Animation", repo: "blazma-Animation",
      ar: "تحريك الشخصيات ثلاثية الأبعاد، والتصدير لـ Unity وGodot.", en: "3D character animation, exported to Unity and Godot." },
    { id: "nt", name: "Nakhla NT", repo: "blazma-nt",
      ar: "مراقبة الشبكة: مين متصل بالراوتر، ومع مين يتكلم.", en: "Network monitor: who is on your router and who they talk to." },
    { id: "crosshair", name: "Nakhla Crosshair", repo: "blazma-Crosshair",
      ar: "علامة تصويب فوق أي لعبة، آمنة مع أنظمة مكافحة الغش.", en: "A crosshair overlay for any game, anti-cheat safe." }
  ];

  var TEXT = {
    ar: {
      brand: "نخلة", lang: "English",
      "nav.tools": "الأدوات", "nav.launcher": "اللانشر", "nav.about": "عني",
      "hero.eyebrow": "عائلة أدوات ويندوز من kateba",
      "hero.title": "أدوات ويندوز <em>بالعربي</em>، مجانية ومفتوحة المصدر.",
      "hero.lead": "تسع أدوات لتحسين جهازك وحمايته والتحميل والذكاء الاصطناعي. بدون حسابات ولا إعلانات ولا تتبع.",
      "hero.get": "حمّل نخلة", "hero.getSub": "لانشر واحد تثبّت منه كل الأدوات وتحدّثها.", "hero.browse": "تصفّح الأدوات",
      "f.tools": "أدوات", "f.downloads": "تحميل", "f.open": "مفتوحة المصدر", "f.price": "السعر",
      "tools.title": "الأدوات", "tools.sub": "كل أداة تنزل من صفحة إصداراتها الرسمية على GitHub.",
      featured: "الأشهر", "new": "جديد", download: "تحميل", copy: "نسخ", page: "صفحة GitHub",
      copied: "انتسخ. الصقه في PowerShell كمسؤول", version: "الإصدار", downloads: "تحميل",
      "l.title": "نخلة: مكان واحد لكل الأدوات", "l.sub": "ثبّت أي أداة بضغطة، وخلّها تتحدّث لحالها.",
      points: [
        ["تثبيت بضغطة", "ينزّل الأداة ويطابق بصمتها SHA-256 قبل ما يثبّتها."],
        ["تحديثات لحالها", "يحدّث الأدوات المقفلة في الوقت اللي تختاره، ويحتفظ بنسخة من إعداداتها."],
        ["يعرف اللي عندك", "يقرأ البرامج المثبّتة، ويكشف الأداة الخربانة ويصلحها."],
        ["يحدّث نفسه", "تحديثات موقّعة، فما تحتاج تنزّله من جديد."]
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
        ["كيف أشغّل Nakhla Boost؟", "افتح PowerShell كمسؤول، والصق الأمر <code>irm mr-kateba.github.io/win | iex</code>، أو شغّله من لانشر نخلة."],
        ["هل تجمع الأدوات بياناتي؟", "لا. الأدوات تشتغل على جهازك، وما ترسل بيانات لأي سيرفر."],
        ["لقيت مشكلة أو عندي اقتراح، وين أكتبه؟", "افتح صفحة الأداة في GitHub واكتبه في قسم Issues."]
      ]
    },
    en: {
      brand: "Nakhla", lang: "العربية",
      "nav.tools": "Tools", "nav.launcher": "Launcher", "nav.about": "About",
      "hero.eyebrow": "A family of Windows tools by kateba",
      "hero.title": "Windows tools in <em>Arabic</em>, free and open source.",
      "hero.lead": "Nine tools to tune and protect your PC, download, and run AI locally. No accounts, ads or tracking.",
      "hero.get": "Get Nakhla", "hero.getSub": "One launcher to install and update every tool.", "hero.browse": "Browse the tools",
      "f.tools": "tools", "f.downloads": "downloads", "f.open": "open source", "f.price": "price",
      "tools.title": "The tools", "tools.sub": "Every tool downloads from its official GitHub releases page.",
      featured: "Most popular", "new": "New", download: "Download", copy: "Copy", page: "GitHub page",
      copied: "Copied. Paste it into PowerShell as admin", version: "Version", downloads: "downloads",
      "l.title": "Nakhla: one place for every tool", "l.sub": "Install any tool in one click and let it keep itself up to date.",
      points: [
        ["One-click installs", "Downloads the tool and checks its SHA-256 fingerprint before installing."],
        ["Updates on their own", "Updates closed tools at the hour you choose, and keeps a copy of their settings."],
        ["Knows what you have", "Reads your installed apps, and spots and repairs a broken tool."],
        ["Updates itself", "Signed updates, so you never download it again."]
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
        ["How do I run Nakhla Boost?", "Open PowerShell as administrator and paste <code>irm mr-kateba.github.io/win | iex</code>, or start it from the Nakhla launcher."],
        ["Do the tools collect my data?", "No. They run on your PC and don't send data to any server."],
        ["Found a bug or have an idea?", "Open the tool's GitHub page and post it under Issues."]
      ]
    }
  };

  var ICON = {
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="11" height="11"/><path d="M5 15V4h11"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    gh: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>'
  };

  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function link(cls, html, href, title) { var e = el("a", cls, html); e.href = href; e.target = "_blank"; e.rel = "noopener"; if (title) { e.title = title; e.setAttribute("aria-label", title); } return e; }
  function toast(msg) {
    var t = document.querySelector(".toast") || document.body.appendChild(el("div", "toast"));
    t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function copyBtn(cmd, label, cls) {
    var b = el("button", cls, ICON.copy + "<span>" + label + "</span>"); b.type = "button"; b.title = cmd;
    b.onclick = function () {
      navigator.clipboard.writeText(cmd).then(function () {
        toast(T("copied")); b.innerHTML = ICON.ok + "<span>" + label + "</span>";
        setTimeout(function () { b.innerHTML = ICON.copy + "<span>" + label + "</span>"; }, 1600);
      });
    };
    return b;
  }

  var lang = "ar";
  try { lang = localStorage.getItem("kateba.lang") || ((navigator.language || "ar").slice(0, 2) === "en" ? "en" : "ar"); } catch (_) {}
  var stats = null;
  function T(k) { return TEXT[lang][k]; }
  function num(n) { return new Intl.NumberFormat(lang === "ar" ? "ar-u-nu-latn" : "en").format(n); }
  function st(id) { return (stats && stats.tools && stats.tools[id]) || {}; }
  function dl(t) { return t.file || "https://mr-kateba.github.io/" + t.id + "/"; }
  function gh(t) { return "https://github.com/mr-kateba/" + t.repo; }
  function ver(s) { return s.version ? esc(s.version.replace(/^v/, "")) : ""; }

  function render() {
    var ar = lang === "ar";
    document.documentElement.lang = lang; document.documentElement.dir = ar ? "rtl" : "ltr";
    document.title = ar ? "نخلة — أدوات ويندوز عربية مجانية" : "Nakhla — free Arabic Windows tools";
    $("lang").textContent = T("lang");
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.innerHTML = T(n.dataset.i18n); });
    var gl = $("get-launcher"); gl.href = LAUNCHER;
    gl.innerHTML = ICON.down + "<span>" + T("hero.get") + "</span>";
    var note = document.querySelector(".cta-note") || gl.parentNode.appendChild(el("p", "cta-note")); note.textContent = T("hero.getSub");

    var total = 0; TOOLS.forEach(function (t) { total += st(t.id).downloads || 0; });
    var facts = [[num(TOOLS.length), T("f.tools")], [total >= 100 ? "+" + num(Math.floor(total / 50) * 50) : "—", T("f.downloads")], ["100%", T("f.open")], ["0", T("f.price")]];
    $("facts").innerHTML = facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>"; }).join("");

    var fe = $("featured"); fe.textContent = "";
    TOOLS.filter(function (t) { return t.featured; }).forEach(function (t) {
      var s = st(t.id), card = el("article", "feature");
      card.appendChild(el("div", "f-head", "<img src=\"logos/" + t.id + ".svg?v=2\" alt=\"\"><h3>" + esc(t.name) + "</h3><span class=\"tag" + (t.badge ? " new" : "") + "\">" + T(t.badge || "featured") + "</span>"));
      card.appendChild(el("p", "f-desc", esc(t[lang])));
      var cmd = el("div", "cmd", "<code><i>PS&gt;</i>" + esc(t.copy) + "</code>");
      cmd.appendChild(copyBtn(t.copy, T("copy"), "btn sm"));
      card.appendChild(cmd);
      var foot = el("div", "f-foot"), acts = el("div", "f-actions");
      acts.appendChild(link("btn sm", ICON.down + "<span>" + T("download") + "</span>", dl(t)));
      acts.appendChild(link("btn sm sq", ICON.gh, gh(t), T("page")));
      foot.appendChild(acts);
      var meta = [];
      if (s.version) meta.push(T("version") + " <b dir=\"ltr\">" + ver(s) + "</b>");
      if (s.downloads >= 50) meta.push(num(s.downloads) + " " + T("downloads"));
      foot.appendChild(el("div", "meta", meta.join(" · ")));
      card.appendChild(foot);
      fe.appendChild(card);
    });

    var ol = $("index"); ol.textContent = "";
    TOOLS.filter(function (t) { return !t.featured; }).forEach(function (t, i) {
      var s = st(t.id), li = el("li", "row");
      li.appendChild(el("span", "n", String(i + 3).padStart(2, "0")));
      var img = el("img"); img.src = "logos/" + t.id + ".svg?v=2"; img.alt = ""; img.loading = "lazy"; li.appendChild(img);
      li.appendChild(el("div", null, "<div class=\"r-name\">" + esc(t.name) + "</div><p class=\"r-desc\">" + esc(t[lang]) + "</p>"));
      li.appendChild(el("div", "r-meta", (s.version ? "<b dir=\"ltr\">v" + ver(s) + "</b>" : "") + (s.downloads >= 50 ? num(s.downloads) + " " + T("downloads") : "")));
      var go = el("div", "r-go");
      if (s.hasRelease !== false) go.appendChild(link("btn sm", ICON.down + "<span>" + T("download") + "</span>", dl(t)));
      go.appendChild(link("btn sm sq", ICON.gh, gh(t), T("page")));
      li.appendChild(go);
      ol.appendChild(li);
    });

    var pts = $("l-points");
    pts.innerHTML = T("points").map(function (p) { return "<li><b>" + p[0] + "</b><span>" + p[1] + "</span></li>"; }).join("");
    var last = el("li"); last.style.borderBottom = "0";
    last.appendChild(link("btn primary", ICON.down + "<span>" + T("hero.get") + "</span>", LAUNCHER)); pts.appendChild(last);

    $("about-text").innerHTML = T("about").map(function (p) { return "<p>" + p + "</p>"; }).join("");
    $("faq").innerHTML = T("faq").map(function (q) { return "<details><summary>" + q[0] + "</summary><p>" + q[1] + "</p></details>"; }).join("");
  }

  var links = document.querySelectorAll(".links a");
  function onScroll() {
    var cur = null;
    ["tools", "launcher", "about"].forEach(function (id) { var s = $(id); if (s && s.getBoundingClientRect().top < innerHeight * 0.4) cur = id; });
    links.forEach(function (l) { l.classList.toggle("on", l.getAttribute("href") === "#" + cur); });
  }
  addEventListener("scroll", onScroll, { passive: true });

  $("lang").onclick = function () { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("kateba.lang", lang); } catch (_) {} render(); };
  render(); onScroll();
  fetch("assets/stats.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) { stats = d; render(); }).catch(function () {});
})();
