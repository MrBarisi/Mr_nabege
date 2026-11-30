(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fa = function (n) { return Number(n).toLocaleString("fa-IR"); };
  var RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var root = document.documentElement;

  /* ---------- پیام کوتاه و تم ---------- */
  function toast(t) {
    var e = $("toast"); e.textContent = t; e.classList.add("on");
    clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove("on"); }, 1800);
  }
  document.querySelectorAll("[data-toast]").forEach(function (b) { b.addEventListener("click", function () { toast(b.dataset.toast); }); });
  function setTheme(t) { if (t === "light") root.dataset.theme = "light"; else delete root.dataset.theme; $("theme").textContent = t === "light" ? "☀️" : "🌙"; try { localStorage.setItem("nv_theme", t); } catch (e) {} }
  try { setTheme(localStorage.getItem("nv_theme") || "dark"); } catch (e) {}
  $("theme").addEventListener("click", function () { setTheme(root.dataset.theme === "light" ? "dark" : "light"); });

  /* ---------- صفحه‌ها ---------- */
  var pages = ["profile", "courses", "university", "checklist", "ai"], links = document.querySelectorAll(".side [data-p]");
  function route() {
    var h = location.hash.slice(1); if (pages.indexOf(h) < 0) h = "profile";
    pages.forEach(function (p) { $("page-" + p).hidden = p !== h; });
    links.forEach(function (a) { if (a.dataset.p === h) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.title = $("page-" + h).dataset.title + " | آموزش نوین با هوش مصنوعی";
    scrollTo(0, 0); if (h === "profile") enter();
  }
  addEventListener("hashchange", route);

  /* ---------- پروفایل ---------- */
  var B = {
    w: [["آرش احمدی", 9870], ["میترا مقدمی", 9760], ["علی محمدی", 9430], ["رضا کریمی", 8210]],
    m: [["میترا مقدمی", 31200], ["آرش احمدی", 30850], ["سارا نوری", 28900], ["علی محمدی", 27400]],
    a: [["آرش احمدی", 148000], ["سارا نوری", 139500], ["میترا مقدمی", 133200], ["رضا کریمی", 120800]]
  };
  function board(k) {
    $("board").innerHTML = B[k].map(function (r, i) {
      return '<li style="animation-delay:' + i * 70 + 'ms"><b>' + (["🥇", "🥈", "🥉"][i] || fa(i + 1)) + "</b><span>" + r[0] + "</span><em>" + fa(r[1]) + " امتیاز</em></li>";
    }).join("") + '<li class="me"><b>۱۲۳۴</b><span>مانی پاریسی (شما)</span><em>' + fa(2450) + " امتیاز</em></li>";
  }
  var D = { w: [40, 65, 50, 80, 60, 90, 75], m: [30, 45, 40, 60, 55, 70, 65, 85, 80, 95], y: [20, 30, 28, 45, 50, 48, 65, 70, 78, 85, 90, 100] };
  function chart(k) {
    var d = D[k], n = d.length, x = function (i) { return (14 + i * 372 / (n - 1)).toFixed(1); }, y = function (v) { return (112 - v * 0.9).toFixed(1); };
    var p = d.map(function (v, i) { return (i ? "L" : "M") + x(i) + " " + y(v); }).join(" ");
    $("chart").innerHTML = '<defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c5cff" stop-opacity=".45"/><stop offset="1" stop-color="#7c5cff" stop-opacity="0"/></linearGradient></defs>' +
      '<path class="ar" d="' + p + " L" + x(n - 1) + " 120 L" + x(0) + ' 120Z"/><path class="ln" pathLength="1" d="' + p + '"/>' +
      d.map(function (v, i) { return '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4"/>'; }).join("") +
      '<text x="0" y="24">۱۰۰</text><text x="0" y="70">۵۰</text><text x="0" y="118">۰</text>';
  }
  document.querySelectorAll(".tabs").forEach(function (t) {
    t.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      t.querySelectorAll("button").forEach(function (x) { x.classList.toggle("on", x === b); });
      var f = { board: board, chart: chart, todo: function (k) { flt = k; todo(); } }[t.dataset.for]; if (f) f(b.dataset.k);
    });
  });
  function enter() {
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var to = +el.dataset.count, t0 = performance.now();
      (function f(t) { var k = Math.min(1, (t - t0) / 1200); el.textContent = fa(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(f); })(t0);
    });
    var rf = $("rf"); rf.style.strokeDashoffset = 326.7;
    requestAnimationFrame(function () { requestAnimationFrame(function () { rf.style.strokeDashoffset = 326.7 * 0.35; }); });
    board("w"); chart("w");
    document.querySelectorAll("#page-profile .tabs").forEach(function (t) { t.querySelectorAll("button").forEach(function (b, i) { b.classList.toggle("on", i === 0); }); });
  }

  /* ---------- جلوه‌های سه‌بعدی: کج‌شدن کارت‌ها و دکمه‌های مغناطیسی ---------- */
  if (!RM && matchMedia("(hover:hover)").matches) {
    document.querySelectorAll("[data-tilt]").forEach(function (c) {
      c.addEventListener("pointermove", function (e) {
        var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = "perspective(900px) rotateX(" + (-py * 7) + "deg) rotateY(" + (px * 7) + "deg) translateY(-3px)";
        c.style.setProperty("--mx", (px + 0.5) * 100 + "%"); c.style.setProperty("--my", (py + 0.5) * 100 + "%");
      });
      c.addEventListener("pointerleave", function () { c.style.transform = ""; });
    });
    document.querySelectorAll(".mag").forEach(function (b) {
      b.addEventListener("pointermove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + (e.clientX - r.left - r.width / 2) * 0.22 + "px," + (e.clientY - r.top - r.height / 2) * 0.3 + "px)";
      });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- نشان سه‌بعدی سطح (Three.js) ---------- */
  (function () {
    if (!window.THREE) return;
    var c = $("hex"), r = new THREE.WebGLRenderer({ canvas: c, alpha: true, antialias: true });
    r.setPixelRatio(1); r.setSize(400, 400, false);
    var s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(40, 1, 0.1, 50), g = new THREE.Group();
    cam.position.z = 4.4; s.add(g);
    g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: 0x7c5cff, metalness: 0.65, roughness: 0.22, flatShading: true })));
    g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 1), new THREE.MeshBasicMaterial({ color: 0xa78bfa, wireframe: true, transparent: true, opacity: 0.3 })));
    var ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.035, 12, 90), new THREE.MeshBasicMaterial({ color: 0x22d3ee })); ring.rotation.x = 1.15; g.add(ring);
    s.add(new THREE.AmbientLight(0xffffff, 0.55));
    var l = new THREE.PointLight(0xffffff, 1.3); l.position.set(3, 3, 4); s.add(l);
    var mx = 0, my = 0; addEventListener("pointermove", function (e) { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
    (function loop() {
      requestAnimationFrame(loop);
      if ($("page-profile").hidden || RM && g.rotation.y) return;
      g.rotation.y += 0.012; g.rotation.x += (my * 0.9 - g.rotation.x) * 0.06; g.position.x += (mx * 0.4 - g.position.x) * 0.06;
      ring.rotation.z += 0.02; r.render(s, cam);
    })();
  })();

  /* ---------- AI: چت ---------- */
  var SKILLS = ["برنامه‌نویسی", "زبان انگلیسی", "مدیریت زمان", "مهارت‌های ارتباطی", "ایمیل‌نویسی حرفه‌ای", "آمادگی مصاحبه"];
  $("skills").innerHTML = SKILLS.map(function (s, i) { return '<label class="skill"><input type="radio" name="skill" value="' + s + '"' + (i ? "" : " checked") + "><span>" + s + "</span></label>"; }).join("");
  var dlg = $("startDlg"), msgs = $("msgs"), ctx = { skill: "", notes: "" }, history = [];
  function add(text, cls) { var d = document.createElement("div"); d.className = "m " + cls; d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d; }
  function closeDlg() { dlg.close(); }
  $("startBtn").addEventListener("click", function () { dlg.showModal(); });
  $("dlgClose").addEventListener("click", closeDlg); $("dlgCancel").addEventListener("click", closeDlg);
  dlg.addEventListener("click", function (e) { if (e.target === dlg) closeDlg(); });
  $("dlgForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var ch = document.querySelector('input[name="skill"]:checked');
    ctx.skill = ch ? ch.value : ""; ctx.notes = $("notes").value.trim(); history = [];
    $("ctx").textContent = "مهارت: " + ctx.skill;
    add("شروع گفتگو برای «" + ctx.skill + "»" + (ctx.notes ? "\nنکات: " + ctx.notes : ""), "user");
    add("آماده‌ام. اولین سؤالت دربارهٔ «" + ctx.skill + "» چیست؟", "bot");
    closeDlg(); $("chatInput").focus();
  });

  /* کلید API با دکمهٔ «کلید» وارد می‌شود و فقط در مرورگر خودت می‌ماند (برای تست). */
  var KEY = "", MODEL = "gemini-2.5-flash";
  try { KEY = localStorage.getItem("rovaq_key") || ""; } catch (e) {}
  $("keyBtn").addEventListener("click", function () {
    var k = prompt("کلید API را وارد کن (فقط در همین مرورگر ذخیره می‌شود). برای پاک‌کردن، خالی بگذار.", KEY);
    if (k === null) return;
    KEY = k.trim(); try { localStorage.setItem("rovaq_key", KEY); } catch (e) {}
    add(KEY ? "کلید ذخیره شد. می‌توانی چت کنی." : "کلید پاک شد.", "bot");
  });
  function askAI(message) {
    if (!KEY) return Promise.resolve("هنوز کلید وارد نشده؛ دکمهٔ «کلید» بالای صفحه را بزن.");
    var system = "تو یک مربی مهربان و دقیق برای یادگیری و توسعه فردی هستی. همیشه به فارسی و کوتاه و کاربردی جواب بده." +
      (ctx.skill ? " مهارتی که کاربر می‌خواهد تمرین کند: " + ctx.skill + "." : "") + (ctx.notes ? " نکات کاربر: " + ctx.notes : "");
    var contents = history.slice(-20).concat([{ role: "user", text: message }]).map(function (m) { return { role: m.role, parts: [{ text: m.text }] }; });
    return fetch("https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent", {
      method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: contents })
    }).then(function (r) { return r.json(); }).then(function (d) {
      var c = d.candidates && d.candidates[0] && d.candidates[0].content, t = c && c.parts ? c.parts.map(function (p) { return p.text || ""; }).join("") : "";
      if (!t) throw new Error((d.error && d.error.message) || "no reply"); return t;
    });
  }
  $("chatForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var inp = $("chatInput"), text = inp.value.trim(); if (!text) return;
    inp.value = ""; add(text, "user");
    var wait = add("در حال نوشتن...", "bot");
    askAI(text).then(function (reply) {
      history.push({ role: "user", text: text }, { role: "model", text: reply });
      wait.textContent = reply; msgs.scrollTop = msgs.scrollHeight;
    }).catch(function () { wait.textContent = "پاسخی دریافت نشد. چند لحظه بعد دوباره امتحان کن."; });
  });

  /* ---------- نور دنبال‌کنندهٔ ماوس ---------- */
  addEventListener("pointermove", function (e) { root.style.setProperty("--gx", e.clientX + "px"); root.style.setProperty("--gy", e.clientY + "px"); });

  /* ---------- دوره‌ها ---------- */
  var C = [
    ["مقدمه‌ای بر هوش مصنوعی", "هوش مصنوعی", "دکتر سارا نوری", "مبتدی", 8, 4.9, 0, 70, "🧠", 265],
    ["پرامپت‌نویسی حرفه‌ای", "هوش مصنوعی", "آرش احمدی", "متوسط", 6, 4.8, 290, null, "💬", 200],
    ["یادگیری ماشین با پایتون", "هوش مصنوعی", "دکتر کیان رضایی", "پیشرفته", 32, 4.9, 1490, null, "🤖", 285],
    ["پایتون از صفر", "برنامه‌نویسی", "میترا مقدمی", "مبتدی", 20, 4.8, 590, 35, "🐍", 150],
    ["طراحی وب مدرن", "برنامه‌نویسی", "علی محمدی", "متوسط", 24, 4.7, 790, null, "🌐", 190],
    ["مدیریت زمان و تمرکز", "توسعه فردی", "نگار کریمی", "مبتدی", 5, 4.9, 0, 100, "⏱️", 25],
    ["مهارت‌های ارتباطی", "توسعه فردی", "رضا کریمی", "متوسط", 9, 4.7, 390, null, "🗣️", 330],
    ["انگلیسی برای مصاحبه", "زبان", "Emily Carter", "متوسط", 14, 4.8, 490, null, "🇬🇧", 220]
  ];
  var cat = "همه", cq = "";
  function courses() {
    var rows = C.filter(function (c) { return (cat === "همه" || c[1] === cat) && (c[0] + c[2]).indexOf(cq) > -1; });
    $("cg").innerHTML = rows.length ? rows.map(function (c, i) {
      var foot = c[7] !== null ? '<div class="bar"><i style="--w:' + c[7] + '%"></i></div><button class="btn mag" data-toast="ادامهٔ دوره به‌زودی">ادامه</button>'
        : "<strong>" + (c[6] ? fa(c[6] * 1000) + " تومان" : "رایگان") + '</strong><button class="btn mag" data-toast="ثبت‌نام به‌زودی">ثبت‌نام</button>';
      return '<article class="card crs" style="animation-delay:' + i * 50 + 'ms"><div class="cov" style="--c1:hsl(' + c[9] + ',70%,48%);--c2:hsl(' + (c[9] + 50) + ',75%,30%)"><em>' + c[3] + "</em><b>" + c[8] + '</b></div><div class="cb"><small>' + c[1] + "</small><h3>" + c[0] + "</h3><small>" + c[2] + " · ⏱ " + fa(c[4]) + " ساعت · ⭐ " + fa(c[5]) + '</small></div><div class="cf">' + foot + "</div></article>";
    }).join("") : '<p class="empty">دوره‌ای پیدا نشد.</p>';
  }
  var cats = ["همه"].concat(C.map(function (c) { return c[1]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  $("cc").innerHTML = cats.map(function (c, i) { return "<button" + (i ? "" : ' class="on"') + ">" + c + "</button>"; }).join("");
  $("cc").addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { cat = b.textContent; courses(); } });
  $("cq").addEventListener("input", function (e) { cq = e.target.value.trim(); courses(); });
  document.addEventListener("click", function (e) { var b = e.target.closest("#cg [data-toast]"); if (b) toast(b.dataset.toast); });
  courses();

  /* ---------- دانشگاه: مسیرهای یادگیری ---------- */
  var P = [
    ["متخصص هوش مصنوعی", "🧠", "از مفاهیم پایه تا ساخت مدل واقعی", 40, ["مبانی ریاضی و آمار|1", "پایتون برای داده|1", "یادگیری ماشین|0", "یادگیری عمیق|-1", "پروژهٔ نهایی|-1"]],
    ["مهندس پرامپت", "💬", "کنترل مدل‌های زبانی و ساخت دستیار", 65, ["اصول پرامپت‌نویسی|1", "الگوهای پیشرفته|1", "ساخت دستیار|0", "ارزیابی و بهینه‌سازی|-1"]],
    ["مربی توسعه فردی با AI", "🌱", "یادگیری سریع‌تر و عادت‌های ماندگار", 20, ["مدیریت زمان|1", "هدف‌گذاری هوشمند|0", "ساخت برنامهٔ شخصی|-1", "مربی‌گری با AI|-1"]]
  ];
  $("pt").innerHTML = P.map(function (p) {
    return '<article class="card" data-tilt><h2><i class="ico s">' + p[1] + "</i>" + p[0] + "</h2><p>" + p[2] + '</p><ol class="st">' +
      p[4].map(function (s) { var a = s.split("|"); return '<li class="' + (a[1] === "1" ? "d" : a[1] === "0" ? "c" : "l") + '">' + a[0] + "</li>"; }).join("") +
      '</ol><div class="pp"><span>پیشرفت مسیر</span><span>' + fa(p[3]) + '٪</span></div><div class="bar"><i style="--w:' + p[3] + '%"></i></div><button class="btn mag" data-toast="ادامهٔ مسیر به‌زودی">ادامهٔ مسیر</button></article>';
  }).join("");
  $("pt").addEventListener("click", function (e) { var b = e.target.closest("[data-toast]"); if (b) toast(b.dataset.toast); });

  /* ---------- چک لیست ---------- */
  var T = [{ t: "۳۰ دقیقه مطالعهٔ دورهٔ هوش مصنوعی", d: 1 }, { t: "تمرین پرامپت‌نویسی", d: 0 }, { t: "مرور یادداشت‌های هفته", d: 0 }, { t: "گفتگو با دستیار هوشمند", d: 0 }], flt = "all";
  try { T = JSON.parse(localStorage.getItem("nv_todo")) || T; } catch (e) {}
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function todo() {
    try { localStorage.setItem("nv_todo", JSON.stringify(T)); } catch (e) {}
    var done = T.filter(function (x) { return x.d; }).length, pct = T.length ? Math.round(done / T.length * 100) : 0;
    var html = "";
    T.forEach(function (x, i) {
      if (flt !== "all" && (flt === "done") !== !!x.d) return;
      html += '<li class="' + (x.d ? "d" : "") + '"><label><input type="checkbox" data-i="' + i + '"' + (x.d ? " checked" : "") + "><span>" + esc(x.t) + '</span></label><button type="button" data-del="' + i + '" aria-label="حذف">✕</button></li>';
    });
    $("tl").innerHTML = html || '<li class="empty">چیزی برای نمایش نیست.</li>';
    $("cp").textContent = fa(pct) + "٪"; $("cb").style.width = pct + "%"; $("cs").textContent = fa(done) + " از " + fa(T.length) + " کار انجام شد";
  }
  $("tl").addEventListener("click", function (e) {
    var d = e.target.closest("[data-del]"); if (d) { T.splice(+d.dataset.del, 1); todo(); }
  });
  $("tl").addEventListener("change", function (e) { T[+e.target.dataset.i].d = e.target.checked ? 1 : 0; todo(); });
  $("tf").addEventListener("submit", function (e) { e.preventDefault(); var v = $("ti").value.trim(); if (!v) return; T.unshift({ t: v.slice(0, 120), d: 0 }); $("ti").value = ""; todo(); });
  todo();

  route();
})();
