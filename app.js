{
  const $ = (i) => document.getElementById(i), root = document.documentElement, { S, P, days, pre } = JSON.parse($("data").textContent);
  const load = (k, d) => {
    var _a;
    try {
      return (_a = JSON.parse(localStorage.getItem(k))) != null ? _a : d;
    } catch (e) {
      return d;
    }
  }, save = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {
    }
  };
  const ud = (n) => String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]), ld = (s) => String(s).replace(/[۰-۹]/g, (c) => "۰۱۲۳۴۵۶۷۸۹".indexOf(c)).replace(/[٠-٩]/g, (c) => "٠١٢٣٤٥٦٧٨٩".indexOf(c)), esc = (s) => String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt() + ";");
  const plain = (s) => s.replace(/\s*\(([۰-۹]+|\*)\)/g, "").replace(/ {2,}/g, " ");
  const fold = (s) => s.replace(/\u0670/g, "ا").replace(/[\u0610-\u061a\u064b-\u065f\u06d6-\u06ed\u0890-\u089f\u08d3-\u08ff\u200c-\u200f\u034f]/g, "").replace(/[يىے]/g, "ی").replace(/[هھ]/g, "ہ").replace(/ك/g, "ک").replace(/[ةۃ]/g, "ہ").replace(/[أإآٱ]/g, "ا").replace(/ؤ/g, "و").replace(/[“”‘’'"،۔؟!():؛,]/g, " ").replace(/\s+/g, " ").trim();
  document.body.style.setProperty("--stars", 'url("data:image/svg+xml,'.concat(encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none" stroke="#fff" stroke-width="1.5"><path d="M40 0 51.7 11.7H68.3V28.3L80 40 68.3 51.7V68.3H51.7L40 80 28.3 68.3H11.7V51.7L0 40 11.7 28.3V11.7H28.3z"/><path d="M40 20 45.9 25.9H54.1V34.1L60 40 54.1 45.9V54.1H45.9L40 60 34.1 54.1H25.9V45.9L20 40 25.9 34.1V25.9H34.1z"/></svg>'), '")'));
  const cache = {}, get = (u) => {
    var _a;
    return (_a = cache[u]) != null ? _a : cache[u] = fetch(u).then((r) => {
      if (!r.ok) throw r.status;
      return r.json();
    }).catch((e) => {
      delete cache[u];
      throw e;
    });
  };
  const surah = async (i) => {
    const d = (await get("data/".concat(S[i - 1].g, ".json")))[i];
    if (!d.at) {
      d.at = {};
      d.b.forEach((b) => b.v.forEach(([n, a, t]) => d.at[n] = { i: +i, n, a, t: plain(t), id: "a".concat(i, "-").concat(n) }));
    }
    return d;
  };
  const isDark = () => root.dataset.theme ? root.dataset.theme == "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
  let day = "light";
  const paint = (t, keep) => {
    root.dataset.theme = t;
    if (keep) save("atq-theme", t);
    if (t != "dark") day = t;
    document.querySelectorAll("#set [data-paper]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.paper == t));
  };
  paint(load("atq-theme", null) || (isDark() ? "dark" : "light"));
  $("theme").onclick = () => paint(isDark() ? day : "dark", true);
  document.querySelectorAll("#set [data-paper]").forEach((b) => b.onclick = () => paint(b.dataset.paper, true));
  let size = load("atq-size", 20), face = load("atq-face", "nastaliq");
  const look = () => {
    size = Math.min(30, Math.max(14, size));
    root.style.setProperty("--size", size + "px");
    root.dataset.face = face;
    document.querySelectorAll("#set [data-face]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.face == face));
  };
  const gear = (o) => {
    $("set").hidden = !o;
    $("gear").setAttribute("aria-expanded", o);
  };
  $("gear").onclick = () => gear($("set").hidden);
  $("less").onclick = () => {
    size -= 2;
    look();
    save("atq-size", size);
  };
  $("more-size").onclick = () => {
    size += 2;
    look();
    save("atq-size", size);
  };
  document.querySelectorAll("#set [data-face]").forEach((b) => b.onclick = () => {
    face = b.dataset.face;
    look();
    save("atq-face", face);
  });
  look();
  const side = $("side"), menu = (o) => {
    side.classList.toggle("open", o);
    $("menu").setAttribute("aria-expanded", o);
  };
  $("menu").onclick = () => menu(!side.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#menu") && (!e.target.closest("#side") || e.target.closest("a"))) menu(false);
    if (!e.target.closest("#set,#gear")) gear(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key == "Escape") {
      menu(false);
      gear(false);
    }
  });
  const name = (i) => "سورۃ " + S[i - 1].n, ref = (x) => "".concat(name(x.i), "، آیت ").concat(ud(x.n));
  $("toc").innerHTML = S.map((s) => '<div class="row"><a href="#s'.concat(s.i, '"><span>').concat(ud(s.i), "۔ ").concat(esc(s.n), "</span><small>").concat(esc(s.e), "</small></a></div>")).join("");
  $("paras").innerHTML = P.map((p, k) => '<div class="row"><a href="#p'.concat(k + 1, '"><span>پارہ ').concat(ud(k + 1), '</span><small dir="rtl">').concat(esc(S[p[0] - 1].n), " ").concat(ud(p[1]), "</small></a></div>")).join("");
  const latin = (s) => s.toLowerCase().replace(/[^a-z]/g, "").replace(/ee/g, "i").replace(/oo/g, "u").replace(/y/g, "i").replace(/(.)\1+/g, "$1").replace(/h$/, "");
  const keys = S.map((s) => [fold(s.n), fold(s.k), latin(s.e), String(s.i)]);
  const sift = () => {
    const q = $("sift").value.trim(), f = fold(q), l = latin(q), d = ld(q);
    let c = 0;
    [...$("toc").children].forEach((r, k) => {
      const [a, b, e, i] = keys[k], ok = !q || (/^\d+$/.test(d) ? i == d : l ? e.includes(l) : a.includes(f) || b.includes(f));
      r.hidden = !ok;
      c += ok;
    });
    $("none").hidden = c > 0;
  };
  $("sift").oninput = sift;
  const tab = (p) => {
    $("toc").hidden = $("sift").hidden = p;
    $("paras").hidden = !p;
    $("none").hidden = true;
    $("t-s").setAttribute("aria-pressed", !p);
    $("t-p").setAttribute("aria-pressed", p);
    if (!p) sift();
  };
  $("t-s").onclick = () => tab(false);
  $("t-p").onclick = () => tab(true);
  tab(false);
  $("cards").innerHTML = S.map((s) => '<a href="#s'.concat(s.i, '"><span class="n">').concat(ud(s.i), "</span><span>").concat(esc(s.n), "</span><small>").concat(ud(s.c), " آیات</small></a>")).join("");
  const pic = (d) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'.concat(d, '"/></svg>');
  const KEEP = pic("M7 4h10a1 1 0 0 1 1 1v15l-6-4.200L6 20V5a1 1 0 0 1 1-1z"), SEND = pic("M8.700 10.700l6.600-3.800M8.700 13.300l6.600 3.800M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 5.500a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 18.500a3 3 0 1 1-6 0 3 3 0 0 1 6 0z");
  const kept = () => {
    const k = load("atq-kept", []);
    return Array.isArray(k) ? k : [];
  };
  let hush;
  const say = (t) => {
    let e = $("toast");
    if (!e) {
      e = document.createElement("div");
      e.id = "toast";
      e.setAttribute("role", "status");
      document.body.append(e);
    }
    e.textContent = t;
    e.className = "on";
    clearTimeout(hush);
    hush = setTimeout(() => e.className = "", 2500);
  };
  const share = (x) => {
    let d = $("share");
    if (!d) {
      d = document.createElement("dialog");
      d.id = "share";
      document.body.append(d);
      d.onclick = (e) => {
        if (e.target == d) d.close();
      };
    }
    const s = "".concat(x.a, "\n\n").concat(x.t, "\n\n(").concat(ref(x), ")\nآسان ترجمۂ قرآن، مفتی محمد تقی عثمانی\nhttps://mbilalpk.github.io/asan-tarjuma-quran/#").concat(x.id);
    d.innerHTML = "<h2>".concat(esc(ref(x)), '</h2><a class="btn" target="_blank" rel="noopener" href="https://wa.me/?text=').concat(encodeURIComponent(s), '">واٹس ایپ پر بھیجیں</a><button class="btn">متن کاپی کریں</button><button class="shut">بند کریں</button>');
    const [c, z] = d.querySelectorAll("button");
    c.onclick = async () => {
      try {
        await navigator.clipboard.writeText(s);
        say("کاپی ہو گیا");
      } catch (e) {
        say("کاپی نہیں ہو سکا");
      }
      d.close();
    };
    z.onclick = () => d.close();
    d.showModal();
  };
  const pair = (x) => {
    const s = document.createElement("span");
    s.className = "mk";
    s.innerHTML = '<button class="keep" aria-label="محفوظ کریں">'.concat(KEEP, '</button><button aria-label="شیئر کریں">').concat(SEND, "</button>");
    const [k, t] = s.children, p = () => k.setAttribute("aria-pressed", kept().includes(x.id));
    p();
    k.onclick = () => {
      const l = kept(), on = l.includes(x.id);
      save("atq-kept", on ? l.filter((i) => i != x.id) : [x.id, ...l]);
      say(on ? "فہرست سے ہٹا دیا گیا" : "محفوظ ہو گیا");
      p();
      if (location.hash == "#saved") saved();
    };
    t.onclick = () => share(x);
    return s;
  };
  {
    const d = /* @__PURE__ */ new Date(), [i, n, a, t] = days[Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) % days.length], x = { i, n, a, t, id: "a".concat(i, "-").concat(n) };
    let w = "";
    try {
      w = ud(new Intl.DateTimeFormat("ur-PK-u-ca-gregory-nu-latn", { weekday: "long", day: "numeric", month: "long" }).format(d));
    } catch (e) {
    }
    $("today").innerHTML = '<div class="day"><div class="top"><h2>آج کی آیت</h2><time>'.concat(esc(w), '</time></div><div class="txt"><p class="ayah" lang="ar">').concat(esc(x.a), "</p><p>").concat(esc(x.t), '</p></div><div class="end"><a href="#').concat(x.id, '"><b>').concat(esc(ref(x)), "</b></a></div></div>");
    $("today").querySelector(".end").append(pair(x));
  }
  const last = () => {
    const l = load("atq-last", null), ok = Array.isArray(l) && S[l[0] - 1];
    $("last").hidden = !ok;
    if (ok) $("last").innerHTML = '<div class="go"><span>آپ یہاں تک پڑھ چکے ہیں: <b>'.concat(esc(ref({ i: l[0], n: l[1] })), '</b></span><a class="btn main" href="#a').concat(+l[0], "-").concat(+l[1], '">وہیں سے پڑھیں</a></div>');
  };
  const paraAt = {};
  P.forEach((p, k) => paraAt[p.join("-")] = k + 1);
  const notes = (b, i) => b.n.map(([k, t]) => "<p".concat(k ? ' data-k="'.concat(k, '"') : "", ">").concat(k ? "<b>(".concat(k, ")</b> ") : "").concat(esc(t), "</p>")).join("");
  const marks = (t, b) => esc(t).replace(/\s*\(([۰-۹]+|\*)\)/g, (m, k) => b.n.some((x) => x[0] == k) ? '<sup><button data-to="'.concat(k, '" aria-label="حاشیہ ').concat(k, '">').concat(k, "</button></sup>") : "<sup>".concat(k, "</sup>"));
  let shown = 0, now = 0;
  const read = async (i, n) => {
    var _a;
    const me = ++now, s = S[i - 1];
    if (shown != i) {
      $("text").innerHTML = '<p class="wait">کھل رہا ہے…</p>';
      $("turn").innerHTML = "";
      scrollTo(0, 0);
      let d;
      try {
        d = await surah(i);
      } catch (e2) {
        if (me == now) {
          shown = 0;
          $("text").innerHTML = '<p class="wait">یہ سورت نہیں کھل سکی۔ انٹرنیٹ دیکھ کر صفحہ دوبارہ کھولیں۔</p>';
        }
        return;
      }
      if (me != now) return;
      shown = i;
      $("text").innerHTML = "<h1>".concat(esc(name(i)), '</h1><p class="facts">').concat(s.m ? "مدنی" : "مکی", " سورت، ").concat(ud(s.c), " آیات</p>") + (s.c > 15 ? '<form class="jump"><input id="to" inputmode="numeric" autocomplete="off" aria-label="آیت نمبر" placeholder="آیت نمبر"><button>آیت پر جائیں</button></form>' : "") + (d.intro.length ? '<details class="taf"><summary>تعارف</summary>'.concat(d.intro.map((p2) => "<p>".concat(esc(p2), "</p>")).join(""), "</details>") : "") + (i != 9 ? '<p class="ayah bis" lang="ar">'.concat(esc(d.bis[0]), "</p>") + (d.bis[1] ? '<p class="bist">'.concat(esc(d.bis[1]), '</p><details class="taf"><summary>بسم اللہ کی تشریح</summary>').concat(notes({ n: d.bis[2] }), "</details>") : "") : "") + d.b.map((b) => "<section>" + b.v.map(([n2, a, t]) => (i > 1 && paraAt[i + "-" + n2] ? '<p class="para">پارہ '.concat(ud(paraAt[i + "-" + n2]), "</p>") : "") + '<div class="v" id="a'.concat(i, "-").concat(n2, '"><span class="no">').concat(ud(n2), '</span><div><p class="ayah" lang="ar">').concat(esc(a), "</p><p>").concat(marks(t, b), "</p></div></div>")).join("") + (b.n.length ? '<details class="taf"><summary>تشریح، آیت '.concat(ud(b.v[0][0])).concat(b.v.length > 1 ? " تا " + ud(b.v[b.v.length - 1][0]) : "", "</summary>").concat(notes(b), "</details>") : "") + "</section>").join("");
      $("text").querySelectorAll(".v").forEach((e2) => e2.append(pair(d.at[e2.id.split("-")[1]])));
      const f = $("text").querySelector(".jump");
      if (f) f.onsubmit = (e2) => {
        e2.preventDefault();
        const v = +ld($("to").value);
        if (v >= 1 && v <= s.c) {
          const h = "#a".concat(i, "-").concat(v);
          if (location.hash == h) go();
          else location.hash = h;
        } else say("۱ سے ".concat(ud(s.c), " تک کوئی نمبر لکھیں"));
      };
      const p = S[i - 2], x = S[i];
      $("turn").innerHTML = (p ? '<a href="#s'.concat(p.i, '"><small>پچھلی</small>').concat(esc(name(p.i)), "</a>") : "") + (x ? '<a class="nx" href="#s'.concat(x.i, '"><span><small>اگلی</small>').concat(esc(name(x.i)), "</span></a>") : "");
    }
    document.querySelectorAll(".lit").forEach((e2) => e2.classList.remove("lit"));
    const e = n && $("a".concat(i, "-").concat(n));
    if (e) {
      e.classList.add("lit");
      e.scrollIntoView();
      (_a = document.fonts) == null ? void 0 : _a.ready.then(() => {
        if (me == now) e.scrollIntoView();
      });
    } else scrollTo(0, 0);
  };
  $("text").addEventListener("click", (e) => {
    const b = e.target.closest("[data-to]");
    if (!b) return;
    const d = b.closest("section").querySelector("details"), p = d.querySelector('[data-k="'.concat(b.dataset.to, '"]'));
    d.open = true;
    d.querySelectorAll(".hot").forEach((x) => x.classList.remove("hot"));
    p.classList.add("hot");
    p.scrollIntoView({ block: "center" });
  });
  const item = (x) => {
    const d = document.createElement("div");
    d.className = "item";
    d.innerHTML = '<a href="#'.concat(x.id, '"><b>').concat(esc(ref(x)), '</b><span class="ayah" lang="ar">').concat(esc(x.a), '</span><span class="ur">').concat(esc(x.t), "</span></a>");
    d.append(pair(x));
    return d;
  };
  const saved = async () => {
    const l = kept().map((k) => /^a(\d+)-(\d+)$/.exec(k)).filter((m) => m && S[m[1] - 1]);
    if (!l.length) {
      $("kept").innerHTML = "<p>ابھی کچھ محفوظ نہیں۔ کسی آیت کے نیچے محفوظ کا نشان دبائیں۔</p>";
      return;
    }
    try {
      const x = await Promise.all(l.map(async (m) => (await surah(+m[1])).at[m[2]]));
      $("kept").innerHTML = "";
      $("kept").append(...x.filter(Boolean).map(item));
    } catch (e) {
      $("kept").innerHTML = "<p>محفوظ آیات نہیں کھل سکیں۔ انٹرنیٹ دیکھ کر صفحہ دوبارہ کھولیں۔</p>";
    }
  };
  let all, lim = 40, wait;
  const lit = (t, w) => t.split(" ").map((x) => {
    const f = fold(x);
    return f && w.some((k) => f.includes(k)) ? "<mark>".concat(esc(x), "</mark>") : esc(x);
  }).join(" ");
  const run = async (more) => {
    const q = $("q").value, k = fold(q), c = $("count"), h = $("hits");
    if (!more) lim = 40;
    const m = ld(q).trim().match(/^(\d{1,3})\s*[:\-\s]\s*(\d{1,3})$/);
    if (m && S[m[1] - 1] && +m[2] >= 1 && +m[2] <= S[m[1] - 1].c) {
      const x = { i: +m[1], n: +m[2] };
      c.textContent = "";
      h.innerHTML = '<a class="hit" href="#a'.concat(x.i, "-").concat(x.n, '"><b>').concat(esc(ref(x)), "</b> کھولیں</a>");
      return;
    }
    if (k.length < 2) {
      h.innerHTML = "";
      c.textContent = "کم از کم دو حرف لکھیں، یا سورت اور آیت کا نمبر، مثلاً ۲:۲۵۵";
      return;
    }
    if (!all) {
      c.textContent = "تلاش تیار ہو رہی ہے…";
      try {
        const d = await get("data/search.json");
        all != null ? all : all = d.map(([i, n, a, t]) => ({ i, n, a, t, id: "a".concat(i, "-").concat(n), f: " " + fold(t) + " ", g: fold(a), j: fold(a.replace(/\u0670/g, "")) }));
      } catch (e) {
        c.textContent = "تلاش نہیں کھل سکی۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔";
        return;
      }
      if ($("q").value != q) return run();
    }
    const w = k.split(" "), has = (x) => [x.f, x.g, x.j].some((s) => w.every((y) => s.includes(y))), r = all.filter(has), p = (x) => x.f.includes(" " + k + " ") ? 0 : x.f.includes(k) || x.g.includes(k) || x.j.includes(k) ? 1 : 2;
    r.sort((a, b) => p(a) - p(b));
    c.textContent = r.length ? ud(r.length) + " آیات ملیں۔" : "کچھ نہیں ملا۔ کوئی اور لفظ لکھ کر دیکھیں۔";
    h.innerHTML = r.slice(0, lim).map((x) => '<a class="hit" href="#'.concat(x.id, '"><b>').concat(esc(ref(x)), '</b><span class="ayah" lang="ar">').concat(esc(x.a), "</span>").concat(lit(x.t, w), "</a>")).join("") + (r.length > lim ? '<button id="more">مزید دکھائیں</button>' : "");
    if ($("more")) $("more").onclick = () => {
      lim += 40;
      run(true);
    };
  };
  $("q").oninput = () => {
    clearTimeout(wait);
    wait = setTimeout(run, 150);
  };
  run();
  $("preface").innerHTML = pre.map((p) => "<p>".concat(esc(p), "</p>")).join("");
  const go = () => {
    let h = location.hash.slice(1), m = h.match(/^p(\d+)$/);
    if (m && P[m[1] - 1]) h = "a" + P[m[1] - 1].join("-");
    m = h.match(/^[sa](\d+)(?:-(\d+))?$/);
    const s = m && S[m[1] - 1], v = s ? "read" : ["search", "saved", "book", "privacy"].includes(h) ? h : "home";
    document.querySelectorAll("#views>main").forEach((e) => e.classList.toggle("on", e.id == "v-" + v));
    side.querySelectorAll("a").forEach((a) => [location.hash, "#" + (s ? "s" + s.i : h)].includes(a.getAttribute("href")) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    document.title = (s ? name(s.i) + " | " : "") + "آسان ترجمۂ قرآن";
    if (s) read(s.i, m[2] ? +m[2] : 0);
    else {
      now++;
      scrollTo(0, 0);
    }
    if (v == "home") last();
    if (v == "saved") saved();
    if (v == "search") $("q").focus({ preventScroll: true });
  };
  addEventListener("hashchange", go);
  go();
  let tick;
  addEventListener("scroll", () => {
    const h = root.scrollHeight - innerHeight;
    $("bar").style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + "%";
    clearTimeout(tick);
    tick = setTimeout(() => {
      if (!shown || !$("v-read").classList.contains("on") || scrollY < 200) return;
      const e = [...$("text").querySelectorAll(".v")].find((e2) => e2.getBoundingClientRect().bottom > 140);
      if (e) save("atq-last", e.id.slice(1).split("-").map(Number));
    }, 400);
  }, { passive: true });
}
