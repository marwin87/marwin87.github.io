const root = document.documentElement,
  $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
root.classList.add("js");
const M = {
    ogolne: ["built", "who", "stack", "tests", "aicode", "mail", "work", "bot", "why"],
    compass: ["compass", "trust", "how", "cvec", "cprivacy", "cmore", "crun", "cmodel", "ctests", "cstatus", "cshots", "creadme"],
    agent: ["agent", "afit", "aloop", "aerr", "acv", "arun", "apriv", "ashots", "areadme"],
    olibilo: ["olibilo", "oexcel", "oinstall", "oprivacy", "orem", "opause", "obackup", "olang", "oshots", "oreadme"],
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
let run = 0;
let ctx = "ogolne",
  cur = "";
const of = (i) => Object.keys(M).find((g) => M[g].includes(i));
function setChips(g = ctx, now = cur) {
  ctx = g;
  cur = now;
  const l = M[g].filter((i) => i !== now);
  $$(".tabs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.g === g));
  chips.replaceChildren(...l.map((i) => $("#cb").content.querySelector(`[data-q=${i}]`).cloneNode(true)));
}
function stream(t) {
  const ps = $$(".ms .b > p", t),
    live = ps.map((p) => (p.querySelector("a,button") ? null : $(`:scope > [lang=${root.lang}]`, p))),
    words = live.map((s) => (s ? s.textContent.split(/(\s+)/) : [])),
    step = Math.min(30, 1800 / (words.flat().length || 1));
  let n = 0;
  live.forEach((s, k) => {
    if (!s) return;
    s.replaceChildren(
      ...words[k].map((x) => {
        const e = document.createElement("span");
        e.className = "w";
        e.textContent = x;
        e.style.animationDelay = n++ * step + "ms";
        return e;
      }),
    );
  });
  const end = n * step + "ms";
  ps.forEach((p, k) => live[k] || (p.classList.add("w"), (p.style.animationDelay = end)));
  $$(".ms .pic", t).forEach((e) => (e.style.animationDelay = end));
}
function fit() {
  root.style.setProperty("--mh", main.clientHeight + "px");
}
function show(id, text, sugg = []) {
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
    if (sugg.length) {
      const lead = $(".ms .b > p", t),
        p = document.createElement("p");
      lead.innerHTML =
        '<span class="pl" lang="pl">Nie mam na to gotowej odpowiedzi. Może jedno z tych?</span><span class="en" lang="en">I don’t have a ready answer to that. Maybe one of these?</span>';
      p.className = "sugg";
      p.append(...sugg.map((q) => $("#cb").content.querySelector(`[data-q=${q}]`).cloneNode(true)));
      lead.after(p);
    }
  }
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
    log.replaceChildren();
    setChips("ogolne", "");
    main.scrollTo({ top: 0 });
    inp.value = "";
  }
});
const EXTRA = {
  built: "projekt aplikacja stworzyl zrobil portfolio project app made created",
  who: "ty kim czlowiek developer programista inzynier engineer mariusz doswiadczenie experience",
  stack: "technologia technologie jezyk framework typescript python react narzedzia tech tools language",
  tests: "testy testowanie jakosc quality tdd e2e playwright",
  aicode: "ai sztuczna inteligencja copilot cursor claude llm chatgpt model",
  compass: "notatki notatnik notes",
  trust: "halucynacje zmysla klamie hallucination accuracy zrodla sources",
  how: "architektura dziala rag embeddingi architecture",
  cvec: "wektor wektorowa baza sqlite embeddings vector",
  cprivacy: "prywatnosc dane privacy private bezpieczenstwo security",
  cmore: "funkcje features nauka study",
  agent: "agent agenci oferty praca job jobs scout",
  afit: "oferta dopasowanie cv match",
  aloop: "nic petla",
  aerr: "blad mylic pomyli error wrong",
  olibilo: "rachunki platnosci wydatki budzet calendar bills payments",
  oexcel: "arkusz spreadsheet",
  oinstall: "instalacja pobranie download ios android",
  oprivacy: "prywatnosc dane privacy",
  mail: "kontakt mail email wspolpraca zlecenie contact collaboration offer",
  work: "praca etat zatrudnienie hire hiring freelance rekrutacja job available dostepny",
  bot: "bot czlowiek human real prawdziwy",
  why: "czat chat portfolio strona website",
  crun: "uruchomic uruchomić instalacja zainstalować docker install run self-host lokalnie uv demo",
  cmodel: "model modele llm openrouter ollama lm studio klucz key api lokalny local embedding",
  ctests: "testy testowanie test tests coverage pokrycie ruff mypy playwright ci",
  cstatus: "etap status stan development rozwoj rozwój roadmap plan gotowy ready",
  cshots: "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda compass",
  acv: "cv resume zyciorys życiorys pdf docx word plik czyta czytanie wizja vision ocr wektory pgvector",
  arun: "uruchomic uruchomić instalacja zainstalowac docker wymagania openrouter oriosearch klucz jwt install run requirements",
  apriv: "prywatnosc prywatność dane cv trafia openrouter model wysyla wysyła privacy data",
  ashots: "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda agentichire agentic",
  orem: "przypomnienia przypomnienie powiadomienia mail email telegram smtp reminders notifications",
  opause: "koniec konczy kończy przerwa pauza zakonczyc zakończyć wstrzymac wstrzymać rata end pause break",
  obackup: "eksport import kopia zapasowa backup przywrocic przywrócić cofnac cofnąć excel xlsx pdf bak export restore undo",
  olang: "jezyk język jezyki języki motyw motywy wersja angielski niemiecki language languages theme themes",
  oshots: "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda olibilo",
  creadme: "readme dokumentacja documentation docs instrukcja compass",
  areadme: "readme dokumentacja documentation docs instrukcja agentichire agentic",
  oreadme: "readme dokumentacja documentation docs instrukcja olibilo",
};
const STOP = new Set(
  "co to do na z i a o u czy jak po za ma je sie nie ale bo ze od przez dla jest kto czemu the and for you are with what how does can why who have use this that from about your is it of in on at be my me or so if as by an we".split(
    " ",
  ),
);
const tok = (s) =>
  new Set(
    s
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 1 && !STOP.has(w))
      .map((w) => w.slice(0, 5)),
  );
const BIG = { compa: 3, olibi: 3, agent: 3 };
let QX;
function match(text) {
  QX ||= $$("button[data-q]", $("#cb").content).map((b) => ({
    id: b.dataset.q,
    k: tok(b.textContent + " " + EXTRA[b.dataset.q]),
  }));
  const tk = tok(text),
    df = {};
  QX.forEach((q) => q.k.forEach((w) => (df[w] = (df[w] || 0) + 1)));
  const r = QX.map((q) => {
    const m = [...tk].filter((w) => q.k.has(w));
    return { id: q.id, c: m.reduce((a, w) => a + (BIG[w] || 1), 0), w: m.reduce((a, w) => a + 1 / df[w], 0) };
  })
    .filter((x) => x.c)
    .sort((a, b) => b.c - a.c || b.w - a.w);
  const direct = r[0] && r[0].c > (r[1] ? r[1].c : 0) && (r[0].c >= 2 || tk.size === 1);
  return { direct: direct ? r[0].id : null, sugg: r.slice(0, 3).map((x) => x.id) };
}
$("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = inp.value.trim();
  if (!v) {
    inp.focus();
    return;
  }
  inp.value = "";
  const m = match(v);
  m.direct ? show(m.direct, v) : show("none", v, m.sugg);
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
  fit();
});
const L = mem.get("lang");
setLang(L === "pl" || L === "en" ? L : (navigator.language || "pl").startsWith("pl") ? "pl" : "en");
setTheme(mem.get("theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
setChips("ogolne", "");
fit();
const h = location.hash.slice(1);
if (of(h)) show(h);
