/* رابطة الكتّاب v2
   حسابات (Firebase سحابيًا لو المفاتيح مملية، أو وضع محلي على الجهاز) +
   كتابة بعدّ كلمات ووقت لحظي + حضور مباشر + ترتيب يومي/شهري/سنوي */
(function () {
  "use strict";

  /* ---------------- الأنواع ---------------- */
  var TYPES = [
    { key: "novel",        icon: "📖", name: "رواية" },
    { key: "play",         icon: "🎭", name: "مسرحية" },
    { key: "feature-film", icon: "🎬", name: "فيلم طويل" },
    { key: "short-film",   icon: "🎞️", name: "فيلم قصير" },
    { key: "series",       icon: "📺", name: "مسلسل" },
    { key: "short-story",  icon: "📚", name: "قصة قصيرة" },
    { key: "scenario",     icon: "✒️", name: "سيناريو" },
    { key: "poetry",       icon: "📜", name: "شعر" },
    { key: "article",      icon: "📝", name: "مقال / بحث" },
    { key: "other",        icon: "✨", name: "حاجة تانية" }
  ];
  var typeByKey = {};
  TYPES.forEach(function (t) { typeByKey[t.key] = t; });
  // نوع العمل نص حر يكتبه الكاتب بنفسه؛ والمفاتيح القديمة تُعرض بأسمائها المعروفة
  function typeInfo(typeVal) {
    if (typeByKey[typeVal]) return typeByKey[typeVal];
    return { key: "custom", icon: "📝", name: String(typeVal || "عمل") };
  }

  /* ---------------- اللغة والثيم (الإعدادات) ---------------- */
  var LANG = "ar";
  var STR = {
    ar: {
      nav_home: "الرئيسية", nav_works: "أعمالي", nav_people: "الأشخاص", nav_rankings: "الترتيب", nav_settings: "الإعدادات",
      live_now: "بيكتبوا دلوقتي", live_none: "🟢 مفيش حد بيكتب دلوقتي", logout: "خروج",
      choice_new: "بدء كتابة جديدة", choice_cont: "أكمّل اللي بدأته",
      new_work_title: "كتابة جديدة", work_type: "نوع العمل", work_name: "اسم العمل",
      cancel: "إلغاء", start_writing: "ابدأ الكتابة ✍️", latest_works: "آخر أعمالك", see_all: "الكل ←",
      back_works: "← أعمالي", pause: "⏸️ إيقاف", resume: "▶️ استئناف", end_btn: "🏁 إنهاء",
      pick_folder: "📂 اختر مجلد ملف الوورد وابدأ العدّ",
      st_time: "الوقت", st_session: "الجلسة", st_doc: "النص", st_speed: "/د", st_total: "الإجمالي",
      myworks_title: "📚 أعمالي", new_work_btn: "✍️ عمل جديد", people_title: "👥 الأشخاص",
      rank_day: "اليوم", rank_month: "الشهر", rank_year: "السنة",
      settings_lang: "اللغة", settings_dark: "الوضع الليلي", theme_on: "☀️ الوضع النهاري", theme_off: "🌙 الوضع الليلي",
      auth_login_tab: "دخول", auth_signup_tab: "حساب جديد",
      auth_first: "الاسم الأول", auth_last: "الاسم الثاني", auth_email: "البريد الإلكتروني",
      auth_password: "كلمة المرور", auth_confirm: "تأكيد كلمة المرور",
      auth_login_btn: "دخول", auth_signup_btn: "اعمل الحساب وادخل",
      auth_forgot: "نسيت كلمة المرور؟", auth_reset_send: "ابعت رابط الاستعادة",
      brand_tag: "اكتب في وورد، ونافس أصحابك — كلمة كلمة لحد القمة.",
      brand_f1: "حساب خاص — كلماتك ووقتك متسجلين باسمك", brand_f2: "كتابة حقيقية داخل Microsoft Word",
      brand_f3: "شوف مين بيكتب الآن، وفي أنهي عمل", brand_f4: "ترتيب يومي وشهري وسنوي بينكم",
      footer_text: "✒️ رابطة الكتّاب",
      home_today: "📝 كلماتي النهاردة", home_rank: "🏆 ترتيبي الشهر ده", home_all: "📚 أعمالي كلها",
      empty_works: '<span class="e-icon">📭</span>لسه مفيش أعمال.<br>دوّس «بدء كتابة جديدة» وابدأ أول عمل ليك ✒️',
      work_continue: "✍️ أكمّل كتابة", work_delete: "🗑️ حذف", work_last_edit: "آخر تعديل:", unit_words: "كلمة", work_time: "⏱️ وقت كتابة:",
      people_now: "بيكتب دلوقتي في", people_idle: "⚪ مش بيكتب دلوقتي", people_works: "عمل", people_joined: "انضم", me_tag: "ده أنت",
      unit_per_min: "كلمة/دقيقة", rank_empty: "لسه مفيش كتابة."
    },
    en: {
      nav_home: "Home", nav_works: "My Works", nav_people: "People", nav_rankings: "Rankings", nav_settings: "Settings",
      live_now: "writing now", live_none: "🟢 Nobody is writing right now", logout: "Log out",
      choice_new: "Start a new writing", choice_cont: "Continue what I started",
      new_work_title: "New writing", work_type: "Work type", work_name: "Work title",
      cancel: "Cancel", start_writing: "Start writing ✍️", latest_works: "Your latest works", see_all: "All →",
      back_works: "← My works", pause: "⏸️ Pause", resume: "▶️ Resume", end_btn: "🏁 End",
      pick_folder: "📂 Choose the Word folder & start counting",
      st_time: "Time", st_session: "Session", st_doc: "Text", st_speed: "/min", st_total: "Total",
      myworks_title: "📚 My Works", new_work_btn: "✍️ New work", people_title: "👥 People",
      rank_day: "Day", rank_month: "Month", rank_year: "Year",
      settings_lang: "Language", settings_dark: "Dark mode", theme_on: "☀️ Light mode", theme_off: "🌙 Dark mode",
      auth_login_tab: "Log in", auth_signup_tab: "Sign up",
      auth_first: "First name", auth_last: "Last name", auth_email: "Email",
      auth_password: "Password", auth_confirm: "Confirm password",
      auth_login_btn: "Log in", auth_signup_btn: "Create account & enter",
      auth_forgot: "Forgot your password?", auth_reset_send: "Send reset link",
      brand_tag: "Write in Word, and compete with your friends — word by word to the top.",
      brand_f1: "Your own account — your words and time under your name", brand_f2: "Real writing inside Microsoft Word",
      brand_f3: "See who is writing now, and on what", brand_f4: "Daily, monthly and yearly rankings among you",
      footer_text: "✒️ Writers League",
      home_today: "📝 My words today", home_rank: "🏆 My rank this month", home_all: "📚 All my works",
      empty_works: '<span class="e-icon">📭</span>No works yet.<br>Tap "Start a new writing" to begin ✒️',
      work_continue: "✍️ Continue", work_delete: "🗑️ Delete", work_last_edit: "Last edit:", unit_words: "words", work_time: "⏱️ Writing time:",
      people_now: "writing now in", people_idle: "⚪ Not writing now", people_works: "works", people_joined: "Joined", me_tag: "You",
      unit_per_min: "words/min", rank_empty: "No writing yet."
    }
  };
  function t(key) { return (STR[LANG] && STR[LANG][key]) || STR.ar[key] || key; }
  var STATIC_I18N = [
    ["label[for='authFirst']", "auth_first"], ["label[for='authLast']", "auth_last"],
    ["label[for='authEmail']", "auth_email"], ["label[for='authPassword']", "auth_password"],
    ["label[for='authPassword2']", "auth_confirm"], ["label[for='resetEmail']", "auth_email"],
    ["#authTabLogin", "auth_login_tab"], ["#authTabSignup", "auth_signup_tab"],
    ["#resetToggleBtn", "auth_forgot"], ["#resetBtn", "auth_reset_send"],
    [".brand-tag", "brand_tag"],
    [".brand-feats li:nth-child(1)", "brand_f1"], [".brand-feats li:nth-child(2)", "brand_f2"],
    [".brand-feats li:nth-child(3)", "brand_f3"], [".brand-feats li:nth-child(4)", "brand_f4"],
    [".main-nav button[data-page='home']", "nav_home"], [".main-nav button[data-page='myworks']", "nav_works"],
    [".main-nav button[data-page='people']", "nav_people"], [".main-nav button[data-page='rankings']", "nav_rankings"],
    [".main-nav button[data-page='settings']", "nav_settings"], ["#logoutBtn", "logout"],
    ["#goNewBtn .choice-title", "choice_new"], ["#goWorksBtn .choice-title", "choice_cont"],
    ["#newWorkCard h3", "new_work_title"], ["label[for='workType']", "work_type"], ["label[for='workTitle']", "work_name"],
    ["#cancelNewBtn", "cancel"], ["#createWorkBtn", "start_writing"],
    ["#seeAllWorksBtn", "see_all"], ["#page-home .section-row h3", "latest_works"],
    ["#backFromEditorBtn", "back_works"], ["#endBtn", "end_btn"], ["#pickWordBtn", "pick_folder"],
    ["#myWorksNewBtn", "new_work_btn"], ["#page-myworks .section-row h2", "myworks_title"],
    ["#page-people h2", "people_title"], ["footer", "footer_text"]
  ];
  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    STATIC_I18N.forEach(function (pair) {
      document.querySelectorAll(pair[0]).forEach(function (el) { el.textContent = t(pair[1]); });
    });
    document.documentElement.lang = LANG;
    document.documentElement.dir = LANG === "en" ? "ltr" : "rtl";
    document.querySelectorAll("#langSeg button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === LANG);
    });
    updateThemeBtn();
    updatePauseBtn();
  }
  function setLang(l) {
    LANG = (l === "en") ? "en" : "ar";
    lsSet("wl.lang", LANG);
    applyI18n();
    setAuthMode(authMode);
    renderAll();
  }
  function updateThemeBtn() {
    var b = $("themeToggleBtn");
    if (!b) return;
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    b.textContent = dark ? t("theme_on") : t("theme_off");
  }
  function applyTheme(th) {
    document.documentElement.setAttribute("data-theme", th === "dark" ? "dark" : "light");
    lsSet("wl.theme", th === "dark" ? "dark" : "light");
    updateThemeBtn();
  }

  var COLORS = ["#0e7c66", "#2563eb", "#b45309", "#7c3aed", "#db2777", "#0891b2", "#475569", "#c2410c"];
  var LS_USERS = "wl2.users.v1", LS_DATA = "wl2.data.v1", LS_SESSION = "wl2.session.v1";
  var IDLE_LIMIT_MS = 60000, PRESENCE_FRESH_MS = 45000;

  /* ---------------- أدوات ---------------- */
  function $(id) { return document.getElementById(id); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 9); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function normUser(s) { return String(s || "").trim().toLowerCase(); }
  function countWords(text) {
    var t = String(text || "").trim();
    return t ? t.split(/\s+/).filter(Boolean).length : 0;
  }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function fmtNum(n) { return Number(n || 0).toLocaleString("en-US"); }
  function fmtClock(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    return pad2(Math.floor(sec / 3600)) + ":" + pad2(Math.floor((sec % 3600) / 60)) + ":" + pad2(sec % 60);
  }
  function fmtDuration(sec) {
    sec = Math.floor(sec || 0);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    if (h > 0) return h + " س " + m + " د";
    if (m > 0) return m + " د";
    return s + " ث";
  }
  function speedPerMin(words, seconds) {
    if (!words || !seconds) return 0;
    return Math.round(words / (Math.max(seconds, 60) / 60));
  }
  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  function fmtDate(ts) {
    var d = new Date(ts);
    if (isNaN(d)) return "";
    try { return d.toLocaleDateString(LANG === "en" ? "en-US" : "ar-EG-u-nu-latn", { day: "numeric", month: "short", year: "numeric" }); }
    catch (e) { return dateKey(d); }
  }
  function colorFor(username) {
    var h = 0, s = String(username || "");
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return COLORS[h % COLORS.length];
  }
  function initialOf(username) {
    var s = String(username || "?").trim();
    return s ? s.charAt(0).toUpperCase() : "?";
  }
  function displayNameOf(u) {
    if (!u) return "مستخدم";
    return u.name || u.username || "مستخدم";
  }
  function profileToUser(uidv, p, email) {
    p = p || {};
    var name = p.name || p.username || (email ? String(email).split("@")[0] : "مستخدم");
    return {
      id: uidv, name: name,
      firstName: p.firstName || String(name).split(" ")[0],
      lastName: p.lastName || "",
      email: p.email || email || "",
      color: p.color || colorFor(name)
    };
  }
  function sanitizeFileName(s) {
    return String(s || "عمل").trim().replace(/[\\/:*?"<>|]/g, "-") || "عمل";
  }
  function toast(msg) {
    var el = $("toast");
    el.textContent = msg; el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 3600);
  }
  async function sha256(text) {
    if (window.crypto && crypto.subtle) {
      var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return b.toString(16).padStart(2, "0"); }).join("");
    }
    var h1 = 0x811c9dc5, h2 = 5381, out = "";
    for (var r = 0; r < 4; r++) {
      for (var i = 0; i < text.length; i++) {
        h1 = Math.imul(h1 ^ text.charCodeAt(i), 0x01000193) >>> 0;
        h2 = (Math.imul(h2, 33) ^ text.charCodeAt(i)) >>> 0;
      }
      out += h1.toString(16) + h2.toString(16);
    }
    return out; // بديل بسيط للوضع المحلي التجريبي فقط
  }

  /* ---------------- وضع التشغيل: سحابي ولا محلي ---------------- */
  var cfg = window.FIREBASE_CONFIG || {};
  var MODE = (cfg.apiKey && cfg.projectId) ? "firebase" : "local";
  var fb = null;             // {auth, db}
  var unsubscribes = [];

  /* ---------------- حالة التطبيق ---------------- */
  var currentUser = null;    // {id, username, color}
  var allUsers = [];         // {id, username, color}
  var allWorks = [];         // كل الأعمال {id, ownerId, ownerName, type, title, content, updatedAt, totalActiveSeconds}
  var allDaily = [];         // {uid, date, wordsAdded, activeSeconds}
  var allDailyWorks = [];    // {uid, date, workId, wordsAdded, activeSeconds} لكل عمل على حدة (للحذف من الترتيب)
  var presenceByUid = {};    // uid -> {writingNow, workTitle, workType, updatedAt}
  /* نوع العمل يُكتَب حرًّا في فورم العمل الجديد */
  var authMode = "login";
  /* الترتيب يعرض الفترات الحالية والسابقة معًا (أقسام) */
  var session = null;        // جلسة الكتابة الحالية (mode: "word" | "site")
  var currentWork = null;    // العمل المفتوح في صفحة الكتابة حاليًا
  var lastSummary = null;

  /* ---------------- تخزين محلي (الوضع التجريبي) ---------------- */
  function lsGet(key, fallback) {
    try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  }
  function lsSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function localLoadData() {
    var d = lsGet(LS_DATA, null);
    if (!d || !Array.isArray(d.works)) d = { works: [], daily: {}, dailyWorks: {}, presence: {} };
    if (!d.dailyWorks) d.dailyWorks = {};
    return d;
  }
  function localSaveData(d) { lsSet(LS_DATA, d); }
  function refreshLocalCaches() {
    var users = lsGet(LS_USERS, []);
    allUsers = users.map(function (u) {
      return {
        id: u.id, name: u.name || u.username, firstName: u.firstName || "", lastName: u.lastName || "",
        email: u.email || "", color: u.color, createdAt: u.createdAt
      };
    });
    var d = localLoadData();
    allWorks = d.works;
    allDaily = Object.values(d.daily || {});
    allDailyWorks = Object.values(d.dailyWorks || {});
    presenceByUid = d.presence || {};
  }

  /* ---------------- طبقة البيانات (موحدة محلي/سحابي) ---------------- */
  function dbCreateWork(data) {
    if (MODE === "firebase") {
      // النص في مستند منفصل (worksContent) عشان قوائم الأعمال والترتيب تبقى خفيفة وسريعة
      var meta = Object.assign({}, data);
      delete meta.content;
      meta.wordsNow = 0;
      return fb.db.collection("works").add(meta).then(async function (ref) {
        try { await fb.db.collection("worksContent").doc(ref.id).set({ content: "", updatedAt: Date.now() }); } catch (e) {}
        return ref.id;
      });
    }
    var d = localLoadData();
    var id = uid();
    d.works.push(Object.assign({ id: id }, data));
    localSaveData(d); refreshLocalCaches(); renderAll();
    return Promise.resolve(id);
  }
  function dbSaveWorkContent(workId, content) {
    var wc = countWords(content);
    if (MODE === "firebase") {
      return fb.db.collection("worksContent").doc(workId)
        .set({ content: content, updatedAt: Date.now() }, { merge: true })
        .then(function () {
          return fb.db.collection("works").doc(workId)
            .update({ wordsNow: wc, updatedAt: Date.now() }).catch(function () {});
        })
        .catch(function () {
          // لو قواعد worksContent لسه مش منشورة: احفظ في مستند العمل كاحتياطي
          return fb.db.collection("works").doc(workId)
            .update({ content: content, wordsNow: wc, updatedAt: Date.now() }).catch(function () {});
        });
    }
    var d = localLoadData();
    var w = d.works.find(function (x) { return x.id === workId; });
    if (w) { w.content = content; w.wordsNow = wc; w.updatedAt = Date.now(); localSaveData(d); refreshLocalCaches(); }
    return Promise.resolve();
  }
  async function dbLoadWorkContent(work) {
    if (!work) return "";
    if (MODE === "firebase") {
      try {
        var snap = await fb.db.collection("worksContent").doc(work.id).get();
        if (snap.exists && typeof snap.data().content === "string" && snap.data().content) return snap.data().content;
        if (snap.exists && typeof snap.data().content === "string" && !work.content) return snap.data().content;
      } catch (e) {}
      return work.content || "";
    }
    return work.content || "";
  }
  function dbAddDaily(words, seconds, workId) {
    if (!words && !seconds) return Promise.resolve();
    var date = dateKey();
    if (MODE === "firebase") {
      var inc = firebase.firestore.FieldValue.increment;
      var ops = [fb.db.collection("daily").doc(currentUser.id + "_" + date).set({
        uid: currentUser.id, date: date,
        wordsAdded: inc(words || 0), activeSeconds: inc(seconds || 0)
      }, { merge: true }).catch(function () {})];
      if (workId) {
        // سجل منفصل لكل عمل: هو اللي يسمح بمسح كلمات ووقت العمل من الترتيب عند حذفه
        ops.push(fb.db.collection("dailyWorks").doc(currentUser.id + "_" + date + "_" + workId).set({
          uid: currentUser.id, date: date, workId: workId,
          wordsAdded: inc(words || 0), activeSeconds: inc(seconds || 0)
        }, { merge: true }).catch(function () {}));
      }
      return Promise.all(ops).then(function () {});
    }
    var d = localLoadData();
    var k = currentUser.id + "|" + date;
    if (!d.daily[k]) d.daily[k] = { uid: currentUser.id, date: date, wordsAdded: 0, activeSeconds: 0 };
    d.daily[k].wordsAdded += words || 0;
    d.daily[k].activeSeconds += seconds || 0;
    if (workId) {
      if (!d.dailyWorks) d.dailyWorks = {};
      var kw = currentUser.id + "|" + date + "|" + workId;
      if (!d.dailyWorks[kw]) d.dailyWorks[kw] = { uid: currentUser.id, date: date, workId: workId, wordsAdded: 0, activeSeconds: 0 };
      d.dailyWorks[kw].wordsAdded += words || 0;
      d.dailyWorks[kw].activeSeconds += seconds || 0;
    }
    localSaveData(d); refreshLocalCaches();
    return Promise.resolve();
  }
  function dbAddWorkSeconds(workId, seconds) {
    if (!seconds) return Promise.resolve();
    if (MODE === "firebase") {
      return fb.db.collection("works").doc(workId)
        .update({ totalActiveSeconds: firebase.firestore.FieldValue.increment(seconds) }).catch(function () {});
    }
    var d = localLoadData();
    var w = d.works.find(function (x) { return x.id === workId; });
    if (w) { w.totalActiveSeconds = (w.totalActiveSeconds || 0) + seconds; localSaveData(d); refreshLocalCaches(); }
    return Promise.resolve();
  }
  async function dbDeleteWork(workId) {
    // أولًا: مسح كلمات ووقت العمل من الترتيب (سجلات اليوميات المرتبطة بيه)
    if (MODE === "firebase") {
      var recs = allDailyWorks.filter(function (r) { return r.workId === workId; });
      try {
        var q = await fb.db.collection("dailyWorks").where("workId", "==", workId).get();
        recs = q.docs.map(function (doc) { var x = doc.data(); x._id = doc.id; return x; });
      } catch (e) {}
      var incF = firebase.firestore.FieldValue.increment;
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        try {
          await fb.db.collection("daily").doc(r.uid + "_" + r.date).set({
            uid: r.uid, date: r.date,
            wordsAdded: incF(-(r.wordsAdded || 0)), activeSeconds: incF(-(r.activeSeconds || 0))
          }, { merge: true });
        } catch (e) {}
        try { await fb.db.collection("dailyWorks").doc(r._id || (r.uid + "_" + r.date + "_" + workId)).delete(); } catch (e) {}
      }
      await fb.db.collection("worksContent").doc(workId).delete().catch(function () {});
      return fb.db.collection("works").doc(workId).delete();
    }
    var d = localLoadData();
    if (!d.dailyWorks) d.dailyWorks = {};
    Object.keys(d.dailyWorks).forEach(function (k) {
      var r = d.dailyWorks[k];
      if (r.workId !== workId) return;
      var kd = r.uid + "|" + r.date;
      if (d.daily[kd]) {
        d.daily[kd].wordsAdded = Math.max(0, (d.daily[kd].wordsAdded || 0) - (r.wordsAdded || 0));
        d.daily[kd].activeSeconds = Math.max(0, (d.daily[kd].activeSeconds || 0) - (r.activeSeconds || 0));
      }
      delete d.dailyWorks[k];
    });
    d.works = d.works.filter(function (x) { return x.id !== workId; });
    localSaveData(d); refreshLocalCaches(); renderAll();
  }
  function dbSetPresence(patch) {
    var payload = Object.assign({
      uid: currentUser ? currentUser.id : "",
      name: currentUser ? currentUser.name : "",
      username: currentUser ? currentUser.name : "",
      writingNow: false, workId: null, workTitle: "", workType: "",
      updatedAt: Date.now()
    }, patch || {});
    if (!currentUser) return Promise.resolve();
    if (MODE === "firebase") {
      return fb.db.collection("presence").doc(currentUser.id).set(payload, { merge: true }).catch(function () {});
    }
    var d = localLoadData();
    d.presence[currentUser.id] = payload;
    localSaveData(d); refreshLocalCaches();
    $("liveCount").textContent = liveNowUsers().length;
    if ($("page-people").classList.contains("active")) renderPeople();
    if ($("page-home").classList.contains("active") && !session) renderHome();
    return Promise.resolve();
  }

  function subscribeFirebase() {
    unsubscribes.forEach(function (u) { try { u(); } catch (e) {} });
    unsubscribes = [];
    unsubscribes.push(fb.db.collection("users").onSnapshot(function (snap) {
      allUsers = snap.docs.map(function (doc) {
        var x = doc.data(); x.id = doc.id; return x;
      });
      renderAll();
    }, function () {}));
    unsubscribes.push(fb.db.collection("works").onSnapshot(function (snap) {
      allWorks = snap.docs.map(function (doc) {
        var x = doc.data(); x.id = doc.id; return x;
      });
      renderAll();
    }, function () {}));
    unsubscribes.push(fb.db.collection("daily").onSnapshot(function (snap) {
      allDaily = snap.docs.map(function (doc) { return doc.data(); });
      renderAll();
    }, function () {}));
    unsubscribes.push(fb.db.collection("dailyWorks").onSnapshot(function (snap) {
      allDailyWorks = snap.docs.map(function (doc) { return doc.data(); });
      renderAll();
    }, function () {}));
    unsubscribes.push(fb.db.collection("presence").onSnapshot(function (snap) {
      presenceByUid = {};
      snap.docs.forEach(function (doc) { presenceByUid[doc.id] = doc.data(); });
      renderAll();
    }, function () {}));
  }

  /* ---------------- Firebase: البريد الداخلي من اسم المستخدم ---------------- */
  /* البريد الإلكتروني الحقيقي هو هوية حساب Firebase (عشان استعادة كلمة المرور توصل للإيميل) */
  function fbErrorMessage(err) {
    var code = (err && err.code) || "";
    if (code.indexOf("email-already-in-use") >= 0 || code.indexOf("credential-already") >= 0) return "البريد الإلكتروني ده مسجل قبل كده. سجّل دخول بيه.";
    if (code.indexOf("invalid-credential") >= 0 || code.indexOf("wrong-password") >= 0 || code.indexOf("user-not-found") >= 0) return "اسم المستخدم أو كلمة المرور غلط.";
    if (code.indexOf("weak-password") >= 0) return "كلمة المرور ضعيفة. خليها 6 حروف على الأقل.";
    if (code.indexOf("too-many-requests") >= 0) return "محاولات كتير أوي. استنى دقيقة وجرّب تاني.";
    if (code.indexOf("network") >= 0 || code.indexOf("unavailable") >= 0) return "مفيش اتصال بالإنترنت. اتأكد من النت وجرّب تاني.";
    if (code.indexOf("permission-denied") >= 0) return "مشكلة في صلاحيات قاعدة البيانات. اتأكد إن قواعد Firestore منشورة، وجرّب تاني.";
    return "حصلت مشكلة (" + (code || "غير معروفة") + "). جرّب تاني ولو فضلت ابعت لنا الرسالة دي زي ما هي.";
  }
  async function initFirebase() {
    if (typeof firebase === "undefined") throw new Error("firebase-cdn-missing");
    var app = firebase.initializeApp(cfg);
    fb = { auth: firebase.auth(), db: firebase.firestore() };
    return new Promise(function (resolve) {
      var done = false;
      var timer = setTimeout(function () { if (!done) { done = true; resolve(null); } }, 6000);
      fb.auth.onAuthStateChanged(async function (user) {
        if (done) return;
        done = true; clearTimeout(timer);
        if (!user) return resolve(null);
        try {
          var snap = await fb.db.collection("users").doc(user.uid).get();
          var p = snap.exists ? snap.data() : {};
          resolve(profileToUser(user.uid, p, user.email));
        } catch (e) { resolve(null); }
      });
    });
  }

  /* ---------------- الدخول والحسابات ---------------- */
  function setAuthMode(m) {
    authMode = m;
    $("authTabLogin").classList.toggle("active", m === "login");
    $("authTabSignup").classList.toggle("active", m === "signup");
    $("authConfirmWrap").hidden = m !== "signup";
    $("authFirstWrap").hidden = m !== "signup";
    $("authLastWrap").hidden = m !== "signup";
    $("resetToggleBtn").hidden = m !== "login";
    if (m === "login") $("resetBox").hidden = true;
    $("authSubmitBtn").textContent = m === "signup" ? t("auth_signup_btn") : t("auth_login_btn");
    hideAuthError();
  }
  function showAuthError(msg) {
    var el = $("authError"); el.textContent = msg; el.hidden = false;
  }
  function hideAuthError() { $("authError").hidden = true; }
  $("authTabLogin").addEventListener("click", function () { setAuthMode("login"); });
  $("authTabSignup").addEventListener("click", function () { setAuthMode("signup"); });

  /* التحقق من الاسم الأول والثاني والبريد داخل معالجة فورم الدخول */

  async function handleLocalAuth(email, password, isSignup, firstName, lastName) {
    var users = lsGet(LS_USERS, []);
    var key = String(email || "").trim().toLowerCase();
    if (isSignup) {
      if (users.some(function (x) { return normUser(x.email) === key; })) {
        throw new Error("البريد الإلكتروني مسجل قبل كده. جرّب تسجيل الدخول.");
      }
      var salt = uid();
      var hash = await sha256(salt + ":" + password);
      var name = (firstName + " " + lastName).trim();
      var user = {
        id: uid(), firstName: firstName, lastName: lastName, name: name, email: key,
        salt: salt, passHash: hash,
        color: colorFor(name), createdAt: Date.now()
      };
      users.push(user); lsSet(LS_USERS, users);
      lsSet(LS_SESSION, user.id);
      return { id: user.id, name: user.name, firstName: user.firstName, lastName: user.lastName, email: key, color: user.color };
    }
    var found = null;
    for (var i = 0; i < users.length; i++) {
      if (normUser(users[i].email) === key) { found = users[i]; break; }
    }
    if (!found) throw new Error("البريد الإلكتروني أو كلمة المرور غلط.");
    var check = await sha256(found.salt + ":" + password);
    if (check !== found.passHash) throw new Error("البريد الإلكتروني أو كلمة المرور غلط.");
    lsSet(LS_SESSION, found.id);
    var foundName = found.name || found.username || key.split("@")[0];
    return {
      id: found.id, name: foundName, firstName: found.firstName || foundName.split(" ")[0],
      lastName: found.lastName || "", email: key, color: found.color
    };
  }

  async function handleFirebaseAuth(email, password, isSignup, firstName, lastName) {
    email = String(email || "").trim().toLowerCase();
    if (isSignup) {
      // البريد هو هوية الحساب: الدخول والاستعادة بيه علطول، من غير بحث ولا وسطاء
      var cred = await fb.auth.createUserWithEmailAndPassword(email, password);
      var name = (firstName + " " + lastName).trim();
      var color = colorFor(name);
      await fb.db.collection("users").doc(cred.user.uid).set({
        firstName: firstName, lastName: lastName, name: name, email: email, color: color, createdAt: Date.now()
      });
      return { id: cred.user.uid, name: name, firstName: firstName, lastName: lastName, email: email, color: color };
    }
    var cred2 = await fb.auth.signInWithEmailAndPassword(email, password);
    var snap = await fb.db.collection("users").doc(cred2.user.uid).get();
    if (!snap.exists) {
      var healName = email.split("@")[0];
      var healColor = colorFor(healName);
      await fb.db.collection("users").doc(cred2.user.uid).set({
        firstName: healName, lastName: "", name: healName, email: email, color: healColor, createdAt: Date.now()
      });
      return { id: cred2.user.uid, name: healName, firstName: healName, lastName: "", email: email, color: healColor };
    }
    var p = snap.data();
    var user = profileToUser(cred2.user.uid, p, email);
    if (!p.name && p.username) {
      // ترحيل حساب قديم: الاسم كان محفوظ كـ username
      fb.db.collection("users").doc(cred2.user.uid)
        .set({ name: p.username, firstName: p.username, lastName: "" }, { merge: true }).catch(function () {});
    }
    return user;
  }
  function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e || "").trim()); }

  $("authForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    hideAuthError();
    var email = $("authEmail").value.trim().toLowerCase();
    var password = $("authPassword").value;
    var isSignup = authMode === "signup";
    var firstName = $("authFirst").value.trim();
    var lastName = $("authLast").value.trim();
    if (!validEmail(email)) return showAuthError("اكتب بريدًا إلكترونيًا صحيحًا.");
    if (isSignup) {
      if (!firstName || !lastName) return showAuthError("اكتب الاسم الأول والثاني.");
      if ($("authPassword2").value !== password) return showAuthError("كلمتا المرور مش زي بعض.");
    }
    if (!password) return showAuthError("اكتب كلمة المرور.");
    if (isSignup && password.length < 6) return showAuthError("كلمة المرور لازم تكون 6 حروف على الأقل.");
    var btn = $("authSubmitBtn");
    btn.disabled = true; btn.textContent = "لحظة...";
    try {
      var user = MODE === "firebase"
        ? await handleFirebaseAuth(email, password, isSignup, firstName, lastName)
        : await handleLocalAuth(email, password, isSignup, firstName, lastName);
      enterApp(user);
      toast(isSignup ? "أهلًا بيك في رابطة الكتّاب ✒️" : "أهلًا بعودتك يا " + (user.firstName || user.name) + " 👋");
    } catch (err) {
      showAuthError(MODE === "firebase" ? fbErrorMessage(err) : (err.message || fbErrorMessage(err)));
    } finally {
      btn.disabled = false;
      btn.textContent = isSignup ? t("auth_signup_btn") : t("auth_login_btn");
    }
  });

  // إظهار / إخفاء كلمة المرور بأيقونة SVG
  var EYE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 4.24A9.5 9.5 0 0 1 12 4c6.5 0 10 8 10 8a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.5 13.5 0 0 0 2 12s3.5 8 10 8a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/></svg>';
  document.querySelectorAll(".pass-toggle").forEach(function (btn) {
    btn.innerHTML = EYE_SVG;
    btn.addEventListener("click", function () {
      var input = $(btn.dataset.target);
      if (!input) return;
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.innerHTML = show ? EYE_OFF_SVG : EYE_SVG;
      btn.setAttribute("aria-pressed", show ? "true" : "false");
      input.focus();
    });
  });
  // استعادة كلمة المرور بالإيميل
  if ($("resetToggleBtn")) $("resetToggleBtn").addEventListener("click", function () {
    var box = $("resetBox");
    box.hidden = !box.hidden;
    if (!box.hidden) {
      if ($("authEmail").value.trim()) $("resetEmail").value = $("authEmail").value.trim();
      $("resetEmail").focus();
    }
  });
  if ($("resetBtn")) $("resetBtn").addEventListener("click", async function () {
    var msg = $("resetMsg");
    var email = $("resetEmail").value.trim().toLowerCase();
    if (!validEmail(email)) { msg.textContent = "اكتب بريدًا صحيحًا."; return; }
    if (MODE !== "firebase" || !fb) { msg.textContent = "استعادة كلمة المرور بالإيميل متاحة في الوضع السحابي فقط."; return; }
    msg.textContent = "بنبعت الرابط...";
    try {
      await fb.auth.sendPasswordResetEmail(email);
      msg.textContent = "لو البريد مسجل عندنا، هتوصلك رسالة فيها رابط تغيير كلمة المرور.";
    } catch (e) {
      msg.textContent = fbErrorMessage(e);
    }
  });

  async function enterApp(user) {
    currentUser = user;
    if (MODE === "local") refreshLocalCaches();
    else subscribeFirebase();
    if (!allUsers.some(function (x) { return x.id === user.id; })) {
      allUsers.push({
        id: user.id, name: user.name, firstName: user.firstName, lastName: user.lastName,
        email: user.email, color: user.color
      });
    }
    $("authScreen").hidden = true;
    $("appScreen").hidden = false;
    $("authForm").reset();
    await dbSetPresence({ writingNow: false });
    showPage("home");
    renderAll();
    window.scrollTo(0, 0);
  }

  $("logoutBtn").addEventListener("click", async function () {
    if (session) await finalizeSession(false);
    unsubscribes.forEach(function (u) { try { u(); } catch (e) {} });
    unsubscribes = [];
    if (MODE === "firebase" && fb) {
      await dbSetPresence({ writingNow: false }).catch(function () {});
      await fb.auth.signOut().catch(function () {});
    } else {
      try { localStorage.removeItem(LS_SESSION); } catch (e) {}
    }
    currentUser = null; session = null;
    allUsers = []; allWorks = []; allDaily = []; presenceByUid = {};
    $("appScreen").hidden = true;
    $("authScreen").hidden = false;
    setAuthMode("login");
    window.scrollTo(0, 0);
  });

  /* ---------------- التنقل بين الصفحات ---------------- */
  function showPage(name) {
    ["home", "myworks", "people", "rankings", "editor", "settings"].forEach(function (p) {
      $("page-" + p).classList.toggle("active", p === name);
    });
    document.querySelectorAll("#mainNav button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.page === name);
    });
    if (name === "home") renderHome();
    if (name === "myworks") { renderMyWorks(); renderLastSummary(); }
    if (name === "people") renderPeople();
    if (name === "rankings") renderRankings();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  $("mainNav").addEventListener("click", async function (e) {
    var btn = e.target.closest("button[data-page]");
    if (!btn) return;
    if (session && btn.dataset.page !== "editor") await finalizeSession(false);
    showPage(btn.dataset.page);
  });
  $("livePill").addEventListener("click", async function () {
    if (session) await finalizeSession(false);
    showPage("people");
  });

  /* ---------------- الحضور المباشر ---------------- */
  function isWritingNow(u) {
    var p = presenceByUid[u.id];
    return !!(p && p.writingNow && (Date.now() - (p.updatedAt || 0)) < PRESENCE_FRESH_MS);
  }
  function liveNowUsers() {
    return allUsers.filter(isWritingNow);
  }

  /* ---------------- الرئيسية ---------------- */
  function myWorks() {
    if (!currentUser) return [];
    return allWorks.filter(function (w) { return w.ownerId === currentUser.id; })
      .slice().sort(function (a, b) { return (b.updatedAt || 0) - (a.updatedAt || 0); });
  }
  function workCard(w, compact) {
    var tInfo = typeInfo(w.type);
    var wordsNow = (w.wordsNow != null ? w.wordsNow : countWords(w.content));
    var card = document.createElement("article");
    card.className = "work-card";
    card.innerHTML =
      '<span class="badge">' + tInfo.icon + " " + esc(tInfo.name) + "</span>" +
      "<h3>" + esc(w.title) + "</h3>" +
      '<div class="work-meta">' + t("work_last_edit") + " " + fmtDate(w.updatedAt) + "</div>" +
      '<div class="work-nums"><span>📄 <strong>' + fmtNum(wordsNow) + "</strong> " + t("unit_words") + "</span>" +
      "<span>" + t("work_time") + " <strong>" + fmtDuration(w.totalActiveSeconds || 0) + "</strong></span></div>" +
      '<div class="work-actions"></div>';
    var actions = card.querySelector(".work-actions");
    var cont = document.createElement("button");
    cont.type = "button"; cont.className = "btn primary"; cont.textContent = t("work_continue");
    cont.addEventListener("click", function () { openWork(w.id); });
    actions.appendChild(cont);
    if (!compact) {
      var del = document.createElement("button");
      del.type = "button"; del.className = "btn danger"; del.textContent = t("work_delete");
      del.addEventListener("click", function () { deleteWork(w.id); });
      actions.appendChild(del);
    }
    return card;
  }
  function emptyWorksState() {
    var d = document.createElement("div");
    d.className = "empty-state";
    d.innerHTML = t("empty_works");
    return d;
  }
  function renderHome() {
    if (!currentUser) return;
    $("welcomeTitle").textContent = "أهلًا، " + (currentUser.firstName || currentUser.name) + " 👋";
    var live = liveNowUsers();
    var strip = $("liveStrip");
    if (!live.length) {
      strip.textContent = t("live_none");
    } else if (LANG === "en") {
      strip.innerHTML = "🟢 <strong>" + live.length + "</strong> writing now: " +
        live.map(function (u) {
          var p = presenceByUid[u.id] || {};
          return "<strong>" + esc(displayNameOf(u)) + "</strong> in «" + esc(p.workTitle || "a work") + "»";
        }).join(" • ");
    } else {
      strip.innerHTML = "🟢 <strong>" + live.length + "</strong> بيكتبوا دلوقتي: " +
        live.map(function (u) {
          var p = presenceByUid[u.id] || {};
          return "<strong>" + esc(displayNameOf(u)) + "</strong> في «" + esc(p.workTitle || "عمل") + "»";
        }).join(" • ");
    }
    // بطاقات إحصائياتي النهاردة
    var today = dateKey();
    var mine = allDaily.filter(function (d) { return d.uid === currentUser.id && d.date === today; })[0] || { wordsAdded: 0, activeSeconds: 0 };
    var monthRows = aggregate("month");
    var myRank = monthRows.findIndex(function (r) { return r.user && r.user.id === currentUser.id; });
    $("homeStats").innerHTML =
      '<div class="stat-card"><div class="s-label">' + t("home_today") + '</div><div class="s-value">' + fmtNum(mine.wordsAdded) + '</div><div class="s-sub">' + (LANG === "en" ? "and " + fmtDuration(mine.activeSeconds) + " writing time" : "ووقت كتابة " + fmtDuration(mine.activeSeconds)) + "</div></div>" +
      '<div class="stat-card"><div class="s-label">' + t("home_rank") + '</div><div class="s-value">' + (myRank >= 0 && (mine.wordsAdded > 0 || monthRows[0].words > 0) ? "#" + (myRank + 1) : "—") + '</div><div class="s-sub">' + (LANG === "en" ? "of " + allUsers.length + " writers" : "من " + allUsers.length + " كاتب") + "</div></div>" +
      '<div class="stat-card"><div class="s-label">' + t("home_all") + '</div><div class="s-value">' + myWorks().length + '</div><div class="s-sub">' + (LANG === "en" ? "works written so far" : "عمل كتبته لحد دلوقتي") + "</div></div>";

    var latest = $("latestWorks");
    latest.innerHTML = "";
    var mine2 = myWorks().slice(0, 3);
    if (!mine2.length) latest.appendChild(emptyWorksState());
    else mine2.forEach(function (w) { latest.appendChild(workCard(w, true)); });

    // زرارا الاختيار
    $("goNewBtn").onclick = function () { openNewWorkForm(); };
    $("goWorksBtn").onclick = function () { showPage("myworks"); };
    $("seeAllWorksBtn").onclick = function () { showPage("myworks"); };
  }
  function openNewWorkForm() {
    $("newWorkCard").hidden = false;
    hideNewWorkError();
    setTimeout(function () { $("workTitle").focus(); }, 50);
    $("newWorkCard").scrollIntoView({ behavior: "smooth", block: "center" });
  }
  function hideNewWorkError() { $("newWorkError").hidden = true; }
  function showNewWorkError(msg) {
    var el = $("newWorkError"); el.textContent = msg; el.hidden = false;
  }
  $("cancelNewBtn").addEventListener("click", function () { $("newWorkCard").hidden = true; });
  $("myWorksNewBtn").addEventListener("click", function () { showPage("home"); openNewWorkForm(); });

  /* نوع العمل خانة نص حرة — الكاتب هو اللي بيكتبه */

  $("createWorkBtn").addEventListener("click", async function () {
    hideNewWorkError();
    var workType = $("workType").value.trim();
    var title = $("workTitle").value.trim();
    if (!workType) return showNewWorkError("اكتب نوع العمل الأول ✍️");
    if (!title) return showNewWorkError("اكتب اسم العمل ✍️");
    var btn = $("createWorkBtn");
    btn.disabled = true; btn.textContent = "لحظة...";
    try {
      var id = await dbCreateWork({
        ownerId: currentUser.id, ownerName: currentUser.name,
        type: workType, title: title, content: "",
        createdAt: Date.now(), updatedAt: Date.now(), totalActiveSeconds: 0
      });
      $("workTitle").value = "";
      $("workType").value = "";
      $("newWorkCard").hidden = true;
      await openWork(id);
      try { await downloadWordFile(); } catch (e) {}
      toast("بدأنا! ✒️ «" + title + "»");
    } catch (e) {
      showNewWorkError("حصلت مشكلة في إنشاء العمل. جرّب تاني.");
    } finally {
      btn.disabled = false; btn.textContent = "ابدأ الكتابة ✍️";
    }
  });

  /* ---------------- أعمالي ---------------- */
  function renderMyWorks() {
    var wrap = $("myWorksList");
    wrap.innerHTML = "";
    var mine = myWorks();
    if (!mine.length) wrap.appendChild(emptyWorksState());
    else mine.forEach(function (w) { wrap.appendChild(workCard(w, false)); });
  }
  function renderLastSummary() {
    var card = $("lastSessionCard");
    if (!lastSummary) { card.hidden = true; return; }
    card.hidden = false;
    card.innerHTML = "🎉 آخر جلسة: كتبت <strong>" + fmtNum(lastSummary.words) + " كلمة</strong> في «" +
      esc(lastSummary.title) + "» في <strong>" + fmtDuration(lastSummary.seconds) +
      "</strong> — سرعتك " + fmtNum(speedPerMin(lastSummary.words, lastSummary.seconds)) + " كلمة/دقيقة. 🏆";
  }
  /* زرار تنزيل النص اتشال من البطاقات حسب الطلب */
  async function deleteWork(workId) {
    var w = allWorks.find(function (x) { return x.id === workId; });
    if (!w) return;
    var ok = confirm("حذف «" + w.title + "»؟\n\nالنص هيتمسح، لكن كلماتك ووقتك اللي اتحسبوا في الترتيب هيفضلوا (لأنهم اتكتبوا فعلًا).");
    if (!ok) return;
    if (session && session.workId === workId) await finalizeSession(false);
    await dbDeleteWork(workId);
    toast("اتحذف العمل 🗑️");
  }

  /* ---------------- المحرر ---------------- */
  async function openWork(workId) {
    var w = allWorks.find(function (x) { return x.id === workId; });
    if (!w) { toast("العمل مش موجود. حدّث الصفحة وجرّب تاني."); return; }
    if (session && session.workId === workId) { showPage("editor"); return; }
    if (session) await finalizeSession(false);
    currentWork = allWorks.find(function (x) { return x.id === workId; }) || w;
    var loadedContent = await dbLoadWorkContent(currentWork);
    currentWork = Object.assign({}, currentWork, { content: loadedContent });
    fillEditorHead(currentWork);
    $("siteEditorWrap").hidden = true;
    $("editor").value = loadedContent || "";
    setWordStatus("لسه مخترتش ملف وورد.");
    if (!("showDirectoryPicker" in window) && !("showOpenFilePicker" in window)) {
      $("pickWordBtn").disabled = true;
    } else {
      $("pickWordBtn").disabled = false;
    }
    updatePauseBtn();
    showPage("editor");
    updateStatsUI();
  }
  function fillEditorHead(work) {
    var tInfo = typeInfo(work.type);
    $("edType").textContent = tInfo.icon + " " + tInfo.name;
    $("edTitle").textContent = work.title;
    $("edMeta").textContent = "منذ " + fmtDate(work.createdAt);
  }
  function setWordStatus(msg, live) {
    var el = $("wordFileStatus");
    el.textContent = msg;
    el.classList.toggle("live", !!live);
  }
  function newSessionBase(workId, mode) {
    return {
      workId: workId, mode: mode,
      wordsAdded: 0, activeSeconds: 0,
      lastWordCount: 0, running: true,
      lastActivityAt: Date.now(), lastChangeAt: Date.now(), lastCreditAt: Date.now(),
      pendingWords: 0, pendingSeconds: 0,
      lastCounting: null, heartbeatTick: 0, pollTimer: null
    };
  }
  function startSiteSession() {
    if (!currentWork) return;
    session = newSessionBase(currentWork.id, "site");
    session.lastWordCount = countWords(currentWork.content);
    $("editor").value = currentWork.content || "";
    $("siteEditorWrap").hidden = false;
    setWordStatus("وضع الموقع البديل شغال — كل كلمة وكل ثانية كتابة بتتحسب هنا.", true);
    updatePauseBtn();
    showPage("editor");
    updateStatsUI();
    dbSetPresence({ writingNow: true, workId: currentWork.id, workTitle: currentWork.title, workType: currentWork.type });
    setTimeout(function () { $("editor").focus(); }, 60);
  }
  function startWordSession(handle, dirHandle, fileName) {
    if (!currentWork) return;
    session = newSessionBase(currentWork.id, "word");
    session.handle = handle || null;
    session.dirHandle = dirHandle || null;
    session.wordFileName = fileName || (handle && handle.name) || "ملف الوورد";
    session.lastText = null;
    session.lastModified = 0;
    session.lastSize = -1;
    session.lastSaveAt = 0;
    updatePauseBtn();
    showPage("editor");
    setWordStatus("📄 " + session.wordFileName + " — بنقرأ الملف دلوقتي.. اكتب في وورد واحفظ (Ctrl+S) والعدّ هيشتغل.");
    session.pollTimer = setInterval(pollWordFile, 1500);
    pollWordFile();
    dbSetPresence({ writingNow: true, workId: currentWork.id, workTitle: currentWork.title, workType: currentWork.type });
  }
  /* ---------------- وضع الوورد: تنزيل .docx وقراءة الملف ---------------- */
  function xmlEscape(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }
  function docxParagraphs(work) {
    var tInfo = typeInfo(work.type);
    function para(text, bold, size, color) {
      var rPr = "<w:rPr>" + (bold ? "<w:b/>" : "") + '<w:sz w:val="' + size + '"/>' +
        (color ? '<w:color w:val="' + color + '"/>' : "") + "</w:rPr>";
      return "<w:p><w:r>" + rPr + '<w:t xml:space="preserve">' + xmlEscape(text) + "</w:t></w:r></w:p>";
    }
    var out = "";
    out += para(work.title, true, 36, "16202B");
    out += para(tInfo.name + " — رابطة الكتّاب", false, 20, "68727F");
    out += para("", false, 24, null);
    String(work.content || "").split("\n").forEach(function (line) {
      out += para(line || " ", false, 24, null);
    });
    return out;
  }
  async function buildDocxBlob(work) {
    if (typeof JSZip === "undefined") throw new Error("jszip-missing");
    var zip = new JSZip();
    zip.file("[Content_Types].xml",
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://www.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.metadata.core-properties+xml"/>' +
      "</Types>");
    zip.folder("_rels").file(".rels",
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://www.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>' +
      "</Relationships>");
    zip.folder("word").file("document.xml",
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
      docxParagraphs(work) +
      '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134"/></w:sectPr>' +
      "</w:body></w:document>");
    zip.folder("docProps").file("core.xml",
      '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" ' +
      'xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>' + xmlEscape(work.title) + "</dc:title>" +
      "<dc:creator>" + xmlEscape(work.ownerName || "") + "</dc:creator></cp:coreProperties>");
    return zip.generateAsync({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
  }
  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  }
  async function downloadWordFile() {
    if (!currentWork) return;
    var fresh = allWorks.find(function (x) { return x.id === currentWork.id; }) || currentWork;
    var loadedForDocx = await dbLoadWorkContent(fresh);
    fresh = Object.assign({}, fresh, { content: loadedForDocx });
    currentWork = fresh;
    try {
      var blob = await buildDocxBlob(fresh);
      triggerDownload(blob, sanitizeFileName(fresh.title) + ".docx");
      toast("اتنزّل ملف الوورد ✓ افتحه في Word واكتب فيه");
      setWordStatus("اتنزّل: " + fresh.title + ".docx — افتحه في وورد، اكتب واحفظ (Ctrl+S)، وبعدين اختر الملف هنا.");
    } catch (e) {
      var txt = (fresh.title || "") + "\n\n" + (fresh.content || "");
      triggerDownload(new Blob([txt], { type: "text/plain;charset=utf-8" }), sanitizeFileName(fresh.title) + ".txt");
      toast("اتنزّل نسخة نصية — افتحها في وورد واكتب فيها");
    }
  }
  function decodeXmlEntities(s) {
    return String(s)
      .replace(/&#x([0-9a-fA-F]+);/g, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
      .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(parseInt(d, 10)); })
      .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
      .replace(/&apos;/g, "'").replace(/&amp;/g, "&");
  }
  async function readDocxManually(file) {
    if (typeof JSZip === "undefined") throw new Error("jszip-missing");
    var zip = await JSZip.loadAsync(await file.arrayBuffer());
    var xmlFile = zip.file("word/document.xml");
    if (!xmlFile) throw new Error("document.xml missing");
    var xml = await xmlFile.async("string");
    var paras = xml.split(/<\/w:p\s*>/);
    var out = paras.map(function (chunk) {
      var texts = [], m, re = /<w:t[^>]*>([^<]*)<\/w:t>/g;
      while ((m = re.exec(chunk)) !== null) texts.push(m[1]);
      return decodeXmlEntities(texts.join(""));
    });
    return out.join("\n").trim();
  }
  async function readWordFileText(file) {
    if (/\.docx$/i.test(file.name)) {
      try {
        if (typeof mammoth === "undefined") throw new Error("mammoth-missing");
        var buf = await file.arrayBuffer();
        var res = await mammoth.extractRawText({ arrayBuffer: buf });
        return res.value || "";
      } catch (e) {
        return readDocxManually(file);
      }
    }
    return await file.text();
  }
  async function pollWordFile(force) {
    if (!session || session.mode !== "word" || (!session.handle && !session.dirHandle) || session.polling) return;
    session.polling = true;
    try {
      var file;
      if (session.dirHandle) {
        // مقبض جديد كل قراءة من المجلد: بيعدّي استبدال وورد للملف عند الحفظ
        var freshHandle = await session.dirHandle.getFileHandle(session.wordFileName);
        file = await freshHandle.getFile();
      } else {
        file = await session.handle.getFile();
      }
      var checkedAt = new Date().toLocaleTimeString("ar-EG-u-nu-latn", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      var diag = $("wordDiag");
      if (diag) {
        diag.textContent = "الملف: " + file.name + " • آخر حفظ محفوظ فيه: " +
          new Date(file.lastModified).toLocaleTimeString("ar-EG-u-nu-latn", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) +
          " • آخر فحص: " + checkedAt;
      }
      if (!force && session.lastText !== null && file.lastModified === session.lastModified && file.size === session.lastSize) {
        if (session.running && !session.staleWarned && (Date.now() - session.lastChangeAt > 60000)) {
          session.staleWarned = true;
          setWordStatus("⏳ لم يصل حفظ جديد منذ أكثر من دقيقة — احفظ في وورد (Ctrl+S). لو حفظت فعلًا ولم يتغير شيء، اختر مجلد الملف تاني.", false);
        }
        return;
      }
      var text = await readWordFileText(file);
      var wc = countWords(text);
      var timeNow = checkedAt;
      if (session.lastText === null) {
        session.lastWordCount = wc; // أول قراءة: النص الموجود أساس، لا يُحتسب ككتابة جديدة
        setWordStatus("📄 " + file.name + " — " + fmtNum(wc) + " كلمة. اكتب واحفظ (Ctrl+S)", true);
      } else {
        if (wc > session.lastWordCount && session.running) {
          var delta = wc - session.lastWordCount;
          session.wordsAdded += delta;
          session.pendingWords += delta;
        }
        setWordStatus("📄 " + file.name + " — " + fmtNum(wc) + " كلمة • آخر حفظ " + timeNow, true);
      }
      session.lastWordCount = wc;
      session.lastText = text;
      session.lastModified = file.lastModified;
      session.lastSize = file.size;
      session.lastChangeAt = Date.now();
      session.staleWarned = false;
      setSaveStatus("📄 آخر حفظ مقروء من الوورد: " + timeNow);
      var now = Date.now();
      if (now - (session.lastSaveAt || 0) > 6000) {
        session.lastSaveAt = now;
        await dbSaveWorkContent(session.workId, text);
        await flushPending();
        setSaveStatus("💾 اتحفظ ✓ " + timeNow);
      }
      updateStatsUI();
    } catch (e) {
      var detail = (e && e.message) ? e.message : ((e && e.name) || "خطأ غير معروف");
      setWordStatus("⚠️ تعذرت قراءة الملف (" + detail + ") — تأكد إنه محفوظ، وجرّب «اقرأ الملف».", false);
    } finally {
      if (session) session.polling = false;
    }
  }
  function renderWordFileList(dirHandle, names) {
    var wrap = $("wordFileList");
    if (!wrap) return;
    wrap.innerHTML = "";
    if (!names.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    names.forEach(function (name) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "btn small"; b.textContent = "📄 " + name;
      b.addEventListener("click", function () {
        wrap.hidden = true;
        startWordSession(null, dirHandle, name);
      });
      wrap.appendChild(b);
    });
  }
  async function pickWordFileDirect() {
    if (!("showOpenFilePicker" in window)) {
      toast("المتصفح ده لا يدعم وضع الوورد — استخدم Chrome أو Edge، أو وضع الموقع البديل تحت.");
      return;
    }
    try {
      var picked = await window.showOpenFilePicker({
        multiple: false,
        types: [{
          description: "ملفات وورد ونصوص",
          accept: {
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
            "text/plain": [".txt"]
          }
        }]
      });
      var handle = picked && picked[0];
      if (!handle) return;
      if (handle.requestPermission) { try { await handle.requestPermission({ mode: "read" }); } catch (e) {} }
      if (handle.queryPermission) {
        try {
          var perm = await handle.queryPermission({ mode: "read" });
          if (perm === "denied") { setWordStatus("⚠️ إذن قراءة الملف مرفوض. اختر الملف تاني ووافق على الإذن.", false); return; }
        } catch (e) {}
      }
      startWordSession(handle, null, handle.name);
    } catch (e) {
      if (!e || e.name !== "AbortError") toast("حصلت مشكلة في اختيار الملف. جرّب تاني.");
    }
  }
  // الوضع الأساسي: اختيار مجلد — كل قراءة بتطلب الملف من المجلد من جديد،
  // فتعديل/حفظ وورد (اللي بيستبدل الملف) بيتشاف فورًا بدل ما المقبض القديم يقرأ نسخة قديمة
  if ($("pickWordBtn")) $("pickWordBtn").addEventListener("click", async function () {
    if (!currentWork) return;
    if (session && session.mode === "word") { toast("العدّ شغال بالفعل ✅"); return; }
    if (session) await finalizeSession(false);
    if (!window.showDirectoryPicker) { await pickWordFileDirect(); return; }
    try {
      var dir = await window.showDirectoryPicker({ mode: "read" });
      if (dir.requestPermission) { try { await dir.requestPermission({ mode: "read" }); } catch (e) {} }
      var expected = sanitizeFileName(currentWork.title) + ".docx";
      var expectedFound = false;
      try { await dir.getFileHandle(expected); expectedFound = true; } catch (e) {}
      if (expectedFound) { startWordSession(null, dir, expected); return; }
      var names = [];
      for await (var entry of dir.values()) {
        if (entry.kind === "file" && /\.(docx|txt)$/i.test(entry.name)) names.push(entry.name);
        if (names.length >= 25) break;
      }
      renderWordFileList(dir, names);
      setWordStatus(names.length
        ? "المجلد اتفتح — اختر ملف العمل من القايمة:"
        : "مفيش ملفات وورد في المجلد ده. جرّب مجلد التنزيلات (Downloads).", false);
    } catch (e) {
      if (!e || e.name !== "AbortError") toast("حصلت مشكلة في اختيار المجلد. جرّب تاني.");
    }
  });
  if ($("pickFileDirectBtn")) $("pickFileDirectBtn").addEventListener("click", async function () {
    if (!currentWork) return;
    if (session && session.mode === "word") { toast("العدّ شغال بالفعل ✅"); return; }
    if (session) await finalizeSession(false);
    await pickWordFileDirect();
  });
  if ($("forceReadBtn")) $("forceReadBtn").addEventListener("click", async function () {
    if (!session || session.mode !== "word") { toast("اختر ملف الوورد الأول 📄"); return; }
    // الكليك ده إيماءة من المستخدم، فهو الوقت المناسب لتجديد إذن القراءة لو ضاع
    var permTarget = session.dirHandle || session.handle;
    if (permTarget && permTarget.requestPermission) {
      try { await permTarget.requestPermission({ mode: "read" }); } catch (e) {}
    }
    pollWordFile(true);
  });
  if ($("siteFallbackBtn")) $("siteFallbackBtn").addEventListener("click", async function () {
    if (session && session.mode === "site") { $("siteEditorWrap").hidden = false; return; }
    if (session) await finalizeSession(false);
    startSiteSession();
  });

  function updatePauseBtn() {
    var b = $("pauseBtn");
    if (!session) { b.textContent = t("pause"); b.disabled = true; return; }
    b.disabled = false;
    b.textContent = session.running ? t("pause") : t("resume");
  }
  function setSaveStatus(msg) { $("saveStatus").textContent = msg; }
  function markActivity() { if (session) session.lastActivityAt = Date.now(); }

  var saveTimer = null;
  async function flushPending() {
    if (!session) return;
    var w = session.pendingWords, s = session.pendingSeconds;
    session.pendingWords = 0; session.pendingSeconds = 0;
    if (w) await dbAddDaily(w, 0, session.workId);
    if (s) {
      await dbAddDaily(0, s, session.workId);
      await dbAddWorkSeconds(session.workId, s);
    }
  }
  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(async function () {
      if (!session || session.mode !== "site") return;
      await dbSaveWorkContent(session.workId, $("editor").value);
      await flushPending();
      setSaveStatus("💾 اتحفظ ✓ " + new Date().toLocaleTimeString("ar-EG-u-nu-latn", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    }, 900);
  }

  $("editor").addEventListener("input", function () {
    if (!session || session.mode !== "site") return;
    markActivity();
    if (!session.running) { session.running = true; updatePauseBtn(); }
    var wc = countWords($("editor").value);
    if (wc > session.lastWordCount) {
      var delta = wc - session.lastWordCount;
      session.wordsAdded += delta;
      session.pendingWords += delta;
    }
    session.lastWordCount = wc;
    updateStatsUI();
    setSaveStatus("💾 بيتحفظ...");
    scheduleSave();
  });
  $("editor").addEventListener("keydown", function (e) {
    markActivity();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      scheduleSave();
      toast("اتحفظ ✓");
    }
  });
  $("editor").addEventListener("click", markActivity);
  $("editor").addEventListener("focus", markActivity);

  async function finalizeSession(showSummary) {
    if (!session) return;
    clearTimeout(saveTimer);
    if (session.pollTimer) clearInterval(session.pollTimer);
    var work = allWorks.find(function (x) { return x.id === session.workId; });
    var summary = {
      title: work ? work.title : "",
      words: session.wordsAdded,
      seconds: session.activeSeconds
    };
    var finalContent = session.mode === "word"
      ? (session.lastText != null ? session.lastText : (work ? work.content : ""))
      : $("editor").value;
    await dbSaveWorkContent(session.workId, finalContent);
    await flushPending();
    await dbSetPresence({ writingNow: false, workId: null, workTitle: "", workType: "" });
    session = null;
    if (showSummary) {
      lastSummary = summary;
      toast("خلصت الجلسة 🎉 كتبت " + fmtNum(summary.words) + " كلمة في " + fmtDuration(summary.seconds));
    }
    renderAll();
  }
  $("endBtn").addEventListener("click", async function () {
    await finalizeSession(true);
    showPage("myworks");
  });
  $("backFromEditorBtn").addEventListener("click", async function () {
    await finalizeSession(true);
    showPage("myworks");
  });
  $("pauseBtn").addEventListener("click", async function () {
    if (!session) { toast("اختر ملف الوورد الأول عشان العدّ يبدأ 📄"); return; }
    session.running = !session.running;
    if (session.running) { session.lastActivityAt = Date.now(); session.lastChangeAt = Date.now(); }
    updatePauseBtn();
    updateTimerStatus();
    var w = allWorks.find(function (x) { return x.id === session.workId; });
    await dbSetPresence({
      writingNow: session.running, workTitle: w ? w.title : "",
      workType: w ? w.type : "", workId: session.workId
    });
  });

  function updateStatsUI() {
    if (!session) {
      $("edTime").textContent = "00:00:00";
      $("edSessionWords").textContent = "0";
      $("edDocWords").textContent = fmtNum(currentWork ? countWords(currentWork.content) : 0);
      $("edSpeed").textContent = "0";
      $("edTotalTime").textContent = fmtDuration(currentWork ? currentWork.totalActiveSeconds || 0 : 0);
      updateTimerStatus();
      return;
    }
    var work = allWorks.find(function (x) { return x.id === session.workId; });
    var docText = session.mode === "word" ? (session.lastText || "") : $("editor").value;
    $("edTime").textContent = fmtClock(session.activeSeconds);
    $("edSessionWords").textContent = fmtNum(session.wordsAdded);
    $("edDocWords").textContent = fmtNum(countWords(docText));
    $("edSpeed").textContent = fmtNum(speedPerMin(session.wordsAdded, session.activeSeconds));
    $("edTotalTime").textContent = fmtDuration((work ? work.totalActiveSeconds || 0 : 0) + session.pendingSeconds);
    updateTimerStatus();
  }
  function isCounting() {
    if (!session || !session.running) return false;
    if (session.mode === "word") {
      // في وضع الوورد العدّ يعتمد على حفظ الملف في وورد، مش على ظهور تبويب الموقع
      return (Date.now() - session.lastChangeAt <= 90000);
    }
    return !document.hidden && (Date.now() - session.lastActivityAt <= IDLE_LIMIT_MS);
  }
  function updateTimerStatus() {
    var el = $("timerStatus");
    if (!session) {
      el.className = "timer-status idle";
      el.textContent = currentWork ? "⏸️ اختر مجلد ملف الوورد فوق عشان العدّ يبدأ." : "";
      return;
    }
    if (!session.running) {
      el.className = "timer-status paused";
      el.textContent = "⏸️ المؤقت متوقف يدويًا — الوقت مش بيتحسب لحد ما تدوس استئناف.";
    } else if (session.mode === "word" && !isCounting()) {
      el.className = "timer-status idle";
      el.textContent = "⏸️ مفيش حفظ جديد من وورد — احفظ (Ctrl+S)";
    } else if (session.mode !== "word" && document.hidden) {
      el.className = "timer-status idle";
      el.textContent = "⏸️ الصفحة مش ظاهرة قدامك — المؤقت واقف لحد ما ترجع.";
    } else if (!isCounting()) {
      el.className = "timer-status idle";
      el.textContent = "⏸️ وقفت الكتابة من شوية فالمؤقت وقف لوحده — اكتب تاني وهيشتغل على طول.";
    } else {
      el.className = "timer-status live";
      el.textContent = session.mode === "word"
        ? "● بيعدّ من ملف الوورد دلوقتي طول ما أنت بتحفظ فيه ⏱️"
        : "● المؤقت بيتحسب دلوقتي طول ما أنت بتكتب ⏱️";
    }
  }
  setInterval(function () {
    if (!session) return;
    var counting = isCounting();
    var nowMs = Date.now();
    if (session.mode === "word") {
      // التبويب ورا وورد بيتبطأ من كروم، فبنحسب بالوقت الحقيقي المنقضي مش بعدد التكات
      if (counting) {
        var credit = Math.min(120, Math.max(1, Math.round((nowMs - (session.lastCreditAt || nowMs)) / 1000)));
        session.activeSeconds += credit;
        session.pendingSeconds += credit;
        session.heartbeatTick += credit;
        if (session.pendingSeconds >= 10) flushPending();
        if (session.heartbeatTick >= 20) {
          session.heartbeatTick = 0;
          var w = allWorks.find(function (x) { return x.id === session.workId; });
          dbSetPresence({ writingNow: true, workId: session.workId, workTitle: w ? w.title : "", workType: w ? w.type : "" });
        }
      }
      session.lastCreditAt = nowMs;
    } else if (counting) {
      session.activeSeconds++;
      session.pendingSeconds++;
      session.heartbeatTick++;
      session.lastCreditAt = nowMs;
      if (session.pendingSeconds >= 10) flushPending();
      if (session.heartbeatTick >= 20) {
        session.heartbeatTick = 0;
        var w = allWorks.find(function (x) { return x.id === session.workId; });
        dbSetPresence({ writingNow: true, workId: session.workId, workTitle: w ? w.title : "", workType: w ? w.type : "" });
      }
    }
    if (session.lastCounting !== counting) {
      var wasFirst = session.lastCounting === null;
      session.lastCounting = counting;
      if (!wasFirst) {
        var w2 = allWorks.find(function (x) { return x.id === session.workId; });
        dbSetPresence({ writingNow: counting, workId: session.workId, workTitle: w2 ? w2.title : "", workType: w2 ? w2.type : "" });
      }
    }
    updateStatsUI();
  }, 1000);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && session) { scheduleSave(); }
    if (!document.hidden && session && session.mode === "word") pollWordFile(true);
    updateTimerStatus();
  });
  window.addEventListener("focus", function () {
    if (session && session.mode === "word") pollWordFile(true);
  });
  window.addEventListener("beforeunload", function () {
    if (!session) return;
    var w = session.pendingWords, s = session.pendingSeconds;
    if (MODE === "local") {
      var d = localLoadData();
      var date = dateKey(), k = currentUser.id + "|" + date;
      if (!d.daily[k]) d.daily[k] = { uid: currentUser.id, date: date, wordsAdded: 0, activeSeconds: 0 };
      d.daily[k].wordsAdded += w; d.daily[k].activeSeconds += s;
      if (session.workId && (w || s)) {
        if (!d.dailyWorks) d.dailyWorks = {};
        var kw2 = currentUser.id + "|" + date + "|" + session.workId;
        if (!d.dailyWorks[kw2]) d.dailyWorks[kw2] = { uid: currentUser.id, date: date, workId: session.workId, wordsAdded: 0, activeSeconds: 0 };
        d.dailyWorks[kw2].wordsAdded += w; d.dailyWorks[kw2].activeSeconds += s;
      }
      var wk = d.works.find(function (x) { return x.id === session.workId; });
      if (wk) { wk.content = session.mode === "word" ? (session.lastText != null ? session.lastText : wk.content) : $("editor").value; wk.totalActiveSeconds = (wk.totalActiveSeconds || 0) + s; }
      localSaveData(d);
    }
    // في السحابي: الحفظ الدوري كل 5 ثواني لاحق بما اتكتب
  });
  // تحديث دوري لعدّاد «بيكتبوا دلوقتي» حتى بدون ما حد يتحرك
  setInterval(function () {
    if (!currentUser) return;
    $("liveCount").textContent = liveNowUsers().length;
    if ($("page-people").classList.contains("active")) renderPeople();
    if ($("page-home").classList.contains("active") && !session) renderHome();
  }, 15000);

  /* ---------------- الأشخاص ---------------- */
  function renderPeople() {
    if (!currentUser) return;
    var live = liveNowUsers();
    $("liveCount").textContent = live.length;
    $("peopleLiveSummary").textContent = live.length
      ? (LANG === "en"
          ? "🟢 Writing now: " + live.length + " — " + live.map(function (u) { return displayNameOf(u); }).join(", ")
          : "🟢 بيكتب دلوقتي: " + live.length + " — " + live.map(function (u) { return displayNameOf(u); }).join("، "))
      : t("live_none");
    var wrap = $("peopleList");
    wrap.innerHTML = "";
    if (!allUsers.length) {
      wrap.innerHTML = '<div class="empty-state"><span class="e-icon">👥</span>لسه مفيش أشخاص مسجلين.</div>';
      return;
    }
    var sorted = allUsers.slice().sort(function (a, b) {
      var aw = isWritingNow(a) ? 0 : 1, bw = isWritingNow(b) ? 0 : 1;
      if (aw !== bw) return aw - bw;
      return String(displayNameOf(a)).localeCompare(String(displayNameOf(b)), "ar");
    });
    sorted.forEach(function (u) {
      var worksCount = allWorks.filter(function (w) { return w.ownerId === u.id; }).length;
      var writing = isWritingNow(u);
      var p = presenceByUid[u.id] || {};
      var tInfo = typeInfo(p.workType);
      var row = document.createElement("div");
      row.className = "person-row" + (writing ? " writing-now" : "");
      var statusHtml = writing
        ? '<span class="now">🟢 ' + t("people_now") + ' «' + esc(p.workTitle || "—") + "» (" + esc(tInfo.name) + ")</span>"
        : '<span class="idle">' + t("people_idle") + "</span>";
      row.innerHTML =
        '<span class="avatar" style="background:' + esc(u.color || colorFor(displayNameOf(u))) + '">' + esc(initialOf(displayNameOf(u))) + "</span>" +
        '<div class="person-main"><div class="person-name">' + esc(displayNameOf(u)) +
        (u.id === currentUser.id ? ' <span class="me-tag">' + t("me_tag") + "</span>" : "") + "</div>" +
        '<div class="person-status">' + statusHtml + "</div></div>" +
        '<div class="person-meta">📚 <strong>' + worksCount + "</strong> " + t("people_works") + "<br>" + t("people_joined") + " " + fmtDate(u.createdAt || Date.now()) + "</div>";
      wrap.appendChild(row);
    });
  }

  /* ---------------- الترتيب ---------------- */
  /* الترتيب: أقسام للفترة الحالية والتي قبلها (يوم/شهر/سنة) */
  function effectiveDailyRecords() {
    // لكل يوم: لو فيه سجلات مرتبطة بأعمال (من بعد إضافة التتبع) هي المرجع — ودي اللي بتتمسح مع حذف العمل.
    // غير كده بنستخدم الإجمالي القديم (daily).
    var map = new Map();
    allDaily.forEach(function (d) {
      map.set(d.uid + "|" + d.date, { uid: d.uid, date: d.date, wordsAdded: d.wordsAdded || 0, activeSeconds: d.activeSeconds || 0 });
    });
    var byWork = {};
    allDailyWorks.forEach(function (r) {
      var k = r.uid + "|" + r.date;
      if (!byWork[k]) byWork[k] = { uid: r.uid, date: r.date, wordsAdded: 0, activeSeconds: 0 };
      byWork[k].wordsAdded += r.wordsAdded || 0;
      byWork[k].activeSeconds += r.activeSeconds || 0;
    });
    Object.keys(byWork).forEach(function (k) { map.set(k, byWork[k]); });
    return Array.from(map.values());
  }
  function aggregateFor(predicate) {
    var map = new Map();
    allUsers.forEach(function (u) {
      map.set(u.id, { user: u, words: 0, seconds: 0 });
    });
    effectiveDailyRecords().forEach(function (d) {
      if (!predicate(d.date)) return;
      var row = map.get(d.uid);
      if (!row) {
        row = { user: { id: d.uid, name: "مستخدم", color: colorFor(d.uid) }, words: 0, seconds: 0 };
        map.set(d.uid, row);
      }
      row.words += d.wordsAdded || 0;
      row.seconds += d.activeSeconds || 0;
    });
    return Array.from(map.values()).sort(function (a, b) {
      return b.words - a.words || b.seconds - a.seconds ||
        String(displayNameOf(a.user)).localeCompare(String(displayNameOf(b.user)), "ar");
    });
  }
  function aggregate(range) {
    var today = dateKey();
    if (range === "today") return aggregateFor(function (d) { return d === today; });
    if (range === "year") return aggregateFor(function (d) { return String(d).slice(0, 4) === today.slice(0, 4); });
    return aggregateFor(function (d) { return String(d).slice(0, 7) === today.slice(0, 7); });
  }
  function rankRowsHtml(rows) {
    var hasData = rows.some(function (r) { return r.words > 0 || r.seconds > 0; });
    if (!hasData) return '<p class="hint small" style="margin:.2rem 0 .3rem">' + t("rank_empty") + "</p>";
    var medals = ["🥇", "🥈", "🥉"];
    var maxWords = Math.max(1, Math.max.apply(null, rows.map(function (r) { return r.words; })));
    return rows.map(function (r, i) {
      var pct = r.words > 0 ? Math.max(3, Math.round(r.words / maxWords * 100)) : 0;
      return '<div class="rank-row' + (i === 0 ? " top1" : "") + '">' +
        '<div class="rank-pos">' + (i < 3 ? medals[i] : "#" + (i + 1)) + "</div>" +
        '<span class="avatar" style="width:44px;height:44px;background:' + esc(r.user.color || colorFor(displayNameOf(r.user))) + '">' + esc(initialOf(displayNameOf(r.user))) + "</span>" +
        '<div><div class="rank-name">' + esc(displayNameOf(r.user)) +
        (r.user.id === currentUser.id ? ' <span class="me-tag">ده أنت</span>' : "") + "</div>" +
        '<div class="rank-bar"><div style="width:' + pct + '%"></div></div></div>' +
        '<div class="rank-nums"><strong>' + fmtNum(r.words) + "</strong> " + t("unit_words") + '<span class="r-sub">⏱️ ' +
        fmtDuration(r.seconds) + " • " + fmtNum(speedPerMin(r.words, r.seconds)) + " " + t("unit_per_min") + "</span></div></div>";
    }).join("");
  }
  function populateRankYears() {
    var sel = $("rankYearPicker");
    if (!sel) return;
    var prev = sel.value;
    var years = new Set([new Date().getFullYear()]);
    allDaily.forEach(function (d) { var y = Number(String(d.date).slice(0, 4)); if (y) years.add(y); });
    allDailyWorks.forEach(function (d) { var y = Number(String(d.date).slice(0, 4)); if (y) years.add(y); });
    var sorted = Array.from(years).sort(function (a, b) { return b - a; });
    sel.innerHTML = sorted.map(function (y) { return '<option value="' + y + '">' + y + "</option>"; }).join("");
    sel.value = sorted.map(String).indexOf(prev) >= 0 ? prev : String(new Date().getFullYear());
  }
  function initRankPickers() {
    var nd = $("rankDayPicker"), nm = $("rankMonthPicker");
    if (nd) { nd.value = dateKey(); nd.max = dateKey(); }
    if (nm) nm.value = dateKey().slice(0, 7);
    populateRankYears();
    ["rankDayPicker", "rankMonthPicker", "rankYearPicker"].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener("change", renderRankings);
    });
  }
  function renderRankings() {
    if (!currentUser) return;
    populateRankYears();
    var dayVal = ($("rankDayPicker") && $("rankDayPicker").value) || dateKey();
    var monthVal = ($("rankMonthPicker") && $("rankMonthPicker").value) || dateKey().slice(0, 7);
    var yearVal = ($("rankYearPicker") && $("rankYearPicker").value) || String(new Date().getFullYear());
    $("rankDayList").innerHTML = rankRowsHtml(aggregateFor(function (d) { return d === dayVal; }));
    $("rankMonthList").innerHTML = rankRowsHtml(aggregateFor(function (d) { return String(d).slice(0, 7) === monthVal; }));
    $("rankYearList").innerHTML = rankRowsHtml(aggregateFor(function (d) { return String(d).slice(0, 4) === yearVal; }));
  }

  /* ---------------- رسم عام ---------------- */
  function renderAll() {
    if (!currentUser) return;
    $("sessionUser").textContent = currentUser.name;
    $("liveCount").textContent = liveNowUsers().length;
    // سرعة: نرسم الصفحة الظاهرة بس، والباقي بيتحدث أول ما تتنقل له
    var activeEl = document.querySelector(".page.active");
    var active = activeEl ? activeEl.id : "page-home";
    if (active === "page-editor") { updateStatsUI(); return; }
    if (active === "page-myworks") { renderMyWorks(); renderLastSummary(); }
    else if (active === "page-people") { renderPeople(); }
    else if (active === "page-rankings") { renderRankings(); }
    else if (active === "page-settings") { /* محتوى ثابت */ }
    else { renderHome(); }
  }

  /* ---------------- الإعدادات: اللغة والثيم ---------------- */
  if ($("langSeg")) $("langSeg").addEventListener("click", function (e) {
    var b = e.target.closest("button[data-lang]");
    if (b) setLang(b.dataset.lang);
  });
  if ($("themeToggleBtn")) $("themeToggleBtn").addEventListener("click", function () {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    applyTheme(dark ? "light" : "dark");
  });

  /* ---------------- بداية ---------------- */
  async function init() {
    try { LANG = lsGet("wl.lang", "ar") === "en" ? "en" : "ar"; } catch (e) {}
    applyTheme(lsGet("wl.theme", "light") === "dark" ? "dark" : "light");
    applyI18n();
    initRankPickers();
    setAuthMode("login");
    if (MODE === "firebase") {
      try {
        var restored = await initFirebase();
        if (restored) { await enterApp(restored); return; }
        if (fb && !fb.auth.currentUser) { /* لسه على شاشة الدخول */ }
      } catch (e) {
        MODE = "local";
      }
      if (MODE === "firebase" && fb) {
        fb.auth.onAuthStateChanged(async function (user) {
          if (user && !currentUser) {
            try {
              var snap = await fb.db.collection("users").doc(user.uid).get();
              var p = snap.exists ? snap.data() : {};
              await enterApp(profileToUser(user.uid, p, user.email));
            } catch (e) {}
          }
        });
      }
    } else {
      var savedId = null;
      try { savedId = JSON.parse(localStorage.getItem(LS_SESSION) || "null"); } catch (e) {}
      if (savedId) {
        refreshLocalCaches();
        var me = allUsers.find(function (u) { return u.id === savedId; });
        if (me) { enterApp(me); return; }
      }
    }
  }
  init();
})();
