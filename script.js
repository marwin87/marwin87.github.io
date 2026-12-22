const root = document.documentElement,
  $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
root.classList.add("js");
const M = {
    ogolne: ["built", "who", "stack", "tests", "aicode"],
    compass: ["compass", "trust", "how", "cvec", "cprivacy", "cmore"],
    agent: ["agent", "afit", "aloop", "aerr"],
    olibilo: ["olibilo", "oexcel", "oinstall", "oprivacy"],
    inne: ["mail", "work", "bot", "why"],
  },
  log = $("#log"),
  main = $("main"),
  chips = $(".chips"),
  inp = $("input"),
  bank = $(".bank"),
  still = matchMedia("(prefers-reduced-motion:reduce)").matches;
const mem = {
  get(k) {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  },
};
function lab(e) {
  $$("[data-pl]", e).forEach((x) => {
    const t = x.dataset[root.lang];
    if (x === inp) x.placeholder = t;
    else {
      x.setAttribute("aria-label", t);
      if (x.title) x.title = t;
    }
  });
  $$(".pic", e).forEach(gal);
}
function setLang(l) {
  root.lang = l;
  inp.setAttribute("aria-label", l === "pl" ? "Twoje pytanie" : "Your question");
  lab(document);
  mem.set("lang", l);
}
function setTheme(t) {
  root.dataset.theme = t;
}
function gal(p) {
  const c = JSON.parse(p.dataset.caps),
    g = $(".gal", p),
    n = c.length;
  if (n < 2) return;
  const i = Math.min(n - 1, Math.round(g.scrollLeft / (g.clientWidth || 1)));
  $(".cap", p).textContent = c[i][root.lang === "pl" ? 0 : 1];
  $(".ct", p).textContent = i + 1 + " / " + n;
  $(".gp", p).disabled = i === 0;
  $(".gx", p).disabled = i === n - 1;
}
let seen = new Set(),
  run = 0;
let ctx = "ogolne",
  cur = "",
  lastRoom = 0;
const of = (i) => Object.keys(M).find((g) => M[g].includes(i));
const room = () =>
  innerHeight < 660 || (innerHeight < 740 && innerWidth < 640)
    ? 2
    : innerWidth < 640 || innerHeight < 800
      ? 3
      : 4;
function setChips(g = ctx, now = cur) {
  ctx = g;
  cur = now;
  lastRoom = room();
  const all = M[g].filter((i) => i !== now),
    l = [...all.filter((i) => !seen.has(i)), ...all.filter((i) => seen.has(i))].slice(0, lastRoom);
  $$(".tabs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g));
  chips.replaceChildren(...l.map((i) => $("#cb").content.querySelector(`[data-q=${i}]`).cloneNode(true)));
}
function stream(t) {
  $$(".ms .b > p", t).forEach((p) => {
    const s = p.querySelector("a,button") ? null : $(`:scope > [lang=${root.lang}]`, p);
    if (!s) return;
    const w = s.textContent.split(/(\s+)/),
      step = Math.min(30, 1400 / w.length);
    s.replaceChildren(
      ...w.map((x, i) => {
        const e = document.createElement("span");
        e.className = "w";
        e.textContent = x;
        e.style.animationDelay = i * step + "ms";
        return e;
      }),
    );
  });
}
function fit() {
  root.style.setProperty("--mh", main.clientHeight + "px");
}
function show(id, text) {
  const my = run,
    src = id === "none" ? $("#none").content.firstElementChild : $(`[data-id=${id}]`, bank),
    t = src.cloneNode(true),
    ms = $(".ms", t),
    real = [...ms.childNodes];
  if (text) $(".me2", t).textContent = text;
  if (id === "none") {
    const am = $(".ask-mail", t);
    am.href +=
      "?subject=" +
      encodeURIComponent(
        (root.lang === "pl" ? "Pytanie ze strony" : "A question from your site") +
          ({ compass: ": Compass", agent: ": AgenticHire AI", olibilo: ": Olibilo" }[ctx] || ""),
      ) +
      "&body=" +
      encodeURIComponent(text);
    if (!window.noMail)
      setTimeout(
        () => {
          location.href = am.href;
        },
        still ? 0 : 900,
      );
  }
  seen.add(id);
  const done = () => {
    if (my !== run) return;
    ms.replaceChildren(...real);
    lab(t);
    if (!still) stream(t);
    $$(".gal", t).forEach((g) => g.addEventListener("scroll", () => gal(g.parentElement), { passive: true }));
  };
  if (!still) {
    const d = document.createElement("div");
    d.className = "b dots";
    d.innerHTML = "<i></i><i></i><i></i>";
    d.setAttribute("aria-hidden", "true");
    ms.replaceChildren(d);
  }
  log.append(t);
  setChips(of(id) || ctx, id);
  fit();
  main.scrollTo({ top: t.offsetTop - main.offsetTop + 10, behavior: still ? "auto" : "smooth" });
  still ? done() : setTimeout(done, 650);
}
document.addEventListener("pointermove", (e) => {
  const c = e.target.closest(".card");
  if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty("--x", e.clientX - r.left + "px");
  c.style.setProperty("--y", e.clientY - r.top + "px");
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.q) {
    show(b.dataset.q);
    main.focus({ preventScroll: true });
  } else if (b.dataset.g) setChips(b.dataset.g);
  else if (b.matches(".gp,.gx")) {
    const g = $(".gal", b.closest(".pic"));
    g.scrollBy({
      left: (b.matches(".gx") ? 1 : -1) * (g.clientWidth + 8),
      behavior: still ? "auto" : "smooth",
    });
  } else if (b.matches(".copy")) {
    const ok = () => {
      b.textContent = root.lang === "pl" ? "Skopiowane" : "Copied";
    };
    navigator.clipboard ? navigator.clipboard.writeText("mariusz.winiarz@gmail.com").then(ok, () => {}) : 0;
  } else if (b.matches(".shot")) zoom($("img", b));
  else if (b.matches(".lang")) setLang(root.lang === "pl" ? "en" : "pl");
  else if (b.matches(".theme")) {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(t);
    mem.set("theme", t);
  } else if (b.matches(".again")) {
    run++;
    seen.clear();
    log.replaceChildren();
    setChips("ogolne", "");
    main.scrollTo({ top: 0 });
    inp.value = "";
  }
});
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = inp.value.trim();
  if (!v) {
    inp.focus();
    return;
  }
  inp.value = "";
  show("none", v);
});
const d = $("dialog"),
  di = $("img", d);
let from = null;
function vt(a, b, f) {
  if (!document.startViewTransition || still) return f();
  a.style.viewTransitionName = "zoom";
  const t = document.startViewTransition(() => {
    a.style.viewTransitionName = "";
    f();
    b.style.viewTransitionName = "zoom";
  });
  t.finished.finally(() => (b.style.viewTransitionName = ""));
}
function zoom(i) {
  from = i;
  di.src = i.src;
  di.alt = i.parentElement.getAttribute("aria-label").replace(/^\S+ /, "");
  vt(i, di, () => d.showModal());
}
function shut() {
  vt(di, from, () => d.close());
}
d.addEventListener("click", shut);
d.addEventListener("cancel", (e) => {
  e.preventDefault();
  shut();
});
addEventListener("resize", () => {
  if (room() !== lastRoom) setChips();
  fit();
});
const L = mem.get("lang");
setLang(L === "pl" || L === "en" ? L : (navigator.language || "pl").startsWith("pl") ? "pl" : "en");
setTheme(mem.get("theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
setChips("ogolne", "");
fit();
const h = location.hash.slice(1);
if (of(h)) show(h);
