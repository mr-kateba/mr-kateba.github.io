// The hero: a broken PC you repair with keys 1 to 7. app.js calls NakhlaGame(lang, launcherUrl).
(function () {
  "use strict";
  var $ = function (i) { return document.getElementById(i); };
  var K = ["ai", "boost", "tweak", "get", "cyber", "task", "motion"];
  var NAME = { ai: "AI", boost: "Boost", tweak: "Tweak", get: "Get", cyber: "Cyber", task: "Task", motion: "Motion" };
  var S = {
    ar: {
      h: ["جهازك تعبان.", "بدأ يتحسن.", "أحسن شوي.", "نص الطريق.", "عدّينا النص.", "قرّبنا.", "باقي وحدة.", "خلصت، صار نظيف."],
      p0: "صلّحه بنفسك. اضغط من 1 إلى 7 على كيبوردك، أو على الأزرار تحت.", left: "باقي {n} من 7", p7: "هذي سبع أدوات مجانية. اضغط مسافة وحمّلها كلها.",
      tip: "سبع أدوات لويندوز 10 و11، مجانية وبدون حسابات.", back: "رجعت المشكلة. اضغط مرة ثانية وصلّحها.", all: "حمّل الكل",
      ai: ["سؤال", "وش مشكلة جهازي؟", "ما فيه إنترنت، ما أقدر أجاوب.", "برنامج واحد يأكل المعالج. اضغط 6.", "يجاوبك من جهازك نفسه، بدون إنترنت وبدون اشتراك."],
      boost: ["لعبة", "", "تقطيع بكل حركة", "سلسة", "يخفف ويندوز ويجهّزه للألعاب، ويثبّت لك أكثر من 200 برنامج."],
      tweak: ["إعدادات", ["إيقاف الإعلانات", "إيقاف التتبع", "تنظيف الرام"], "", "", "100 تحسين لويندوز، وكل واحد يرجع بضغطة."],
      get: ["تحميل", "", "واقف، باقي 9 ساعات", "اكتمل", "يقسّم الملف ويحمّله أسرع، ويكمل لو انقطع النت."],
      cyber: ["free_iphone.exe", "مبروك! ربحت آيفون<br>اضغط هنا الآن", "", "ملف خبيث، انحجر", "يفحص الملف قبل ما تفتحه، ويعطيك حكم واضح."],
      task: ["المعالج", "", "برنامج مجهول يستهلك كل شي", "انقفل، والمعالج ارتاح", "يوريك مين يأكل جهازك، وتقفله من مكانه."],
      motion: ["شخصية", "", "واقفة وما تتحرك", "ترقص", "ياخذ حركتك من فيديو عادي، ويركّبها على شخصية 3D."]
    },
    en: {
      h: ["Your PC is sick.", "It's waking up.", "A bit better.", "Getting there.", "Past halfway.", "Almost.", "One to go.", "Done. All clean."],
      p0: "Fix it yourself. Press 1 to 7 on your keyboard, or the keys below.", left: "{n} of 7 to go", p7: "Those were seven free tools. Press Space to get them all.",
      tip: "Seven tools for Windows 10 and 11. Free, no accounts.", back: "The problem is back. Press again to fix it.", all: "Get them all",
      ai: ["Question", "What's wrong with my PC?", "No internet, can't answer.", "One program is eating the CPU. Press 6.", "Answers from your own PC, with no internet and no subscription."],
      boost: ["Game", "", "Stutters on every move", "Smooth", "Lightens Windows for gaming and installs 200+ apps for you."],
      tweak: ["Settings", ["Turn off ads", "Turn off tracking", "Clean up RAM"], "", "", "100 Windows tweaks, each undone in one click."],
      get: ["Download", "", "Stuck, 9 hours left", "Complete", "Splits the file to download faster, and resumes after a drop."],
      cyber: ["free_iphone.exe", "Congrats! You won an iPhone<br>Click here now", "", "Malware, quarantined", "Checks a file before you open it and gives a clear verdict."],
      task: ["CPU", "", "Unknown program is using it all", "Closed. The CPU can rest", "Shows what is eating your PC, and closes it on the spot."],
      motion: ["Character", "", "Just standing there", "Dancing", "Takes your moves from a normal video and puts them on a 3D character."]
    }
  };
  var done = {}, tm = {}, L = "ar", ctx = {}, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function n() { return K.filter(function (k) { return done[k]; }).length; }
  function win(k) {
    var s = S[L][k], st = (s[2] ? '<div class="no">' + s[2] + "</div>" : "") + (s[3] ? '<div class="ok">' + s[3] + "</div>" : ""), b = "<b>" + s[0] + "</b>";
    if (k === "tweak") return b + '<div class="in">' + s[1].map(function (x) { return '<div class="tg">' + x + "<u></u></div>"; }).join("") + "</div>";
    if (k === "cyber") return b + '<div class="ad">' + s[1] + '</div><div class="x">' + s[3] + "</div>";
    if (k === "get") return b + '<div class="in">' + st + '<div class="tr"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>';
    var cv = { boost: [640, 300], task: [580, 170], motion: [400, 300] }[k];
    return b + (cv ? '<canvas id="c-' + k + '" width="' + cv[0] + '" height="' + cv[1] + '"></canvas>' : "") + '<div class="in">' + s[1] + st + "</div>";
  }
  function text() {
    var c = n(), h = S[L].h[c], p = c === 7 ? S[L].p7 : c ? S[L].left.replace("{n}", 7 - c) : S[L].p0;
    [1, 2].forEach(function (i) { $("h" + i).textContent = h; $("p" + i).textContent = p; });
    $("pc").style.setProperty("--f", c / 7 * 100 + "%"); $("sp").classList.toggle("hot", c === 7);
  }
  function hit(k) {
    var w = $("w-" + k), b = $("k-" + k); clearTimeout(tm[k]);
    if (done[k]) { done[k] = false; w.classList.remove("fix", "gone"); $("tip").textContent = S[L].back; }
    else {
      done[k] = true; w.style.zIndex = 9; w.classList.add("fix");
      tm[k] = setTimeout(function () { w.classList.add("gone"); w.style.zIndex = ""; }, 1900);
      $("tip").innerHTML = '<b><bdi>' + NAME[k] + "</bdi></b> " + S[L][k][4];
    }
    b.setAttribute("aria-pressed", String(!!done[k])); text(); if (calm) still();
  }
  function build(url) {
    $("ws").innerHTML = K.map(function (k) { return '<div class="w' + (done[k] ? " fix gone" : "") + '" id="w-' + k + '">' + win(k) + "</div>"; }).join("");
    K.forEach(function (k) { var c = $("c-" + k); if (c) ctx[k] = c.getContext("2d"); });
    $("sp").href = url; $("sp").firstChild.textContent = S[L].all; $("tip").textContent = S[L].tip; text(); if (calm) still();
  }
  window.NakhlaGame = function (lang, url) {
    if (window.NakhlaGame.key === lang) { $("sp").href = url; return; }
    window.NakhlaGame.key = lang; L = lang; build(url);
  };

  // keys: the SVG files are inlined so the cap can move
  $("keys").innerHTML = K.map(function (k, i) { return '<button class="k" type="button" id="k-' + k + '" data-k="' + k + '" aria-pressed="false"><span class="art"></span><small><bdi>' + (i + 1) + " " + NAME[k] + "</bdi></small></button>"; }).join("") + '<a class="sp" id="sp" target="_blank" rel="noopener"><span></span></a>';
  K.forEach(function (k) {
    var a = $("k-" + k).firstChild;
    fetch("logos/" + k + ".svg?v=4").then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (t) { a.innerHTML = t; a.firstChild.setAttribute("aria-hidden", "true"); }).catch(function () { a.innerHTML = '<img src="logos/' + k + '.svg?v=4" alt="">'; });
  });
  $("keys").onclick = function (e) { var b = e.target.closest("[data-k]"); if (b) hit(b.dataset.k); };
  var seen = true;
  function down(e, f) { var b = e.code === "Space" ? $("sp") : $("k-" + K[+e.key - 1]); if (b) b.classList.toggle("dn", f); }
  addEventListener("keydown", function (e) {
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || !seen || /^(input|textarea|select)$/i.test(e.target.tagName)) return;
    if (/^[1-7]$/.test(e.key)) { hit(K[e.key - 1]); down(e, true); }
    // Space keeps scrolling the page until everything is repaired and the page offers it.
    else if (e.code === "Space" && n() === 7 && !e.target.closest("button,a,summary")) { e.preventDefault(); down(e, true); $("sp").click(); }
  });
  addEventListener("keyup", function (e) { down(e, false); });

  // live windows: the game stutters, the graph boils, the figure stands still, until each is fixed
  var lg = -1e4, lc = -1e4, cpu = []; for (var q = 0; q < 40; q++) cpu.push(.9);
  function game(g, t) {
    var x = t * .32, i, a; g.fillStyle = "#2B1A3A"; g.fillRect(0, 0, 640, 300); g.fillStyle = "#FFB300"; g.beginPath(); g.arc(470, 95, 42, 0, 7); g.fill();
    g.fillStyle = "#7A2A2A"; for (i = -1; i < 6; i++) { a = i * 170 - (x * .3) % 170; g.beginPath(); g.moveTo(a, 240); g.lineTo(a + 95, 110); g.lineTo(a + 190, 240); g.fill(); }
    g.fillStyle = "#FF6D00"; g.fillRect(0, 240, 640, 60); g.fillStyle = "#17120E"; var s = 640 - (x % 640); g.fillRect(s, 200, 34, 40);
    var r = (s - 110) / 150, j = Math.abs(r) < 1 ? (1 - r * r) * 105 : 0; g.save(); g.translate(140, 215 - j); g.rotate(j ? 1.57 - r * 1.57 : 0); g.fillStyle = "#F6EBDA"; g.fillRect(-25, -25, 50, 50); g.restore();
  }
  function graph(c) {
    var f = done.task; cpu.push(f ? .1 + Math.random() * .08 : .82 + Math.random() * .16); cpu.shift(); c.fillStyle = "#17120E"; c.fillRect(0, 0, 580, 170);
    c.beginPath(); c.moveTo(0, 170); cpu.forEach(function (v, i) { c.lineTo(i * 580 / 39, 165 - v * 150); }); c.lineTo(580, 170); c.fillStyle = f ? "#FFB300" : "#D93A00"; c.fill();
  }
  function man(m, t) {
    var f = done.motion, s = f ? t / 170 : 0, o = f ? 1 : 0, y = Math.abs(Math.sin(s)) * -22 * o, h = Math.sin(s) * 24 * o, a = Math.sin(s) * 62 * o, b = Math.cos(s) * 30 * o;
    function li(p) { m.beginPath(); p.forEach(function (v, i) { m[i ? "lineTo" : "moveTo"](v[0], v[1] + y); }); m.stroke(); }
    m.fillStyle = "#3B2F27"; m.fillRect(0, 0, 400, 300); m.fillStyle = "#574539"; m.beginPath(); m.ellipse(200, 268, 90, 14, 0, 0, 7); m.fill();
    m.strokeStyle = m.fillStyle = f ? "#FFB300" : "#B7A68E"; m.lineWidth = 19; m.lineCap = m.lineJoin = "round"; var hip = [200 + h, 182], nk = [200 - h * .3, 104];
    li([hip, nk]); li([nk, [150 - h * .3, 106 + a * .4], [104 + b * .6, 106 - a - o * 16]]); li([nk, [250 - h * .3, 106 - a * .4], [296 + b * .6, 106 + a - o * 16]]);
    li([hip, [180 - o * 12, 222], [180, 264 - y]]); li([hip, [220 + o * 12, 222], [220, 264 - y]]); m.beginPath(); m.arc(200 - h * .5, 68 + y, 25, 0, 7); m.fill();
  }
  function still() { game(ctx.boost, 300); graph(ctx.task); man(ctx.motion, 120); }
  var raf = 0;
  function run(t) {
    raf = 0; if (ctx.boost) { if (done.boost || t - lg > 420) { game(ctx.boost, t); lg = t; } if (t - lc > 75) { graph(ctx.task); lc = t; } man(ctx.motion, t); }
    if (seen) raf = requestAnimationFrame(run);
  }
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; if (seen && !raf && !calm) raf = requestAnimationFrame(run); }).observe($("pc"));
})();
