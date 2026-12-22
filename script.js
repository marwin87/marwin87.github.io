const rootElement = document.documentElement,
  queryOne = (selector, parent = document) => parent.querySelector(selector),
  queryAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];
rootElement.classList.add("js-enabled");

// Which questions belong to which topic tab, in the order their chips appear.
const questionIdsByTopic = {
  "about-me": ["built", "who", "stack", "tests", "aicode", "mail", "work", "bot", "why"],
  compass: [
    "compass",
    "compass-trust",
    "compass-how-it-works",
    "compass-no-vector-database",
    "compass-privacy",
    "compass-more-features",
    "compass-self-hosting",
    "compass-models",
    "compass-testing",
    "compass-project-status",
    "compass-screenshots",
    "compass-readme",
  ],
  agentichire: [
    "agentichire",
    "agentichire-job-matching",
    "agentichire-no-results",
    "agentichire-mistakes",
    "agentichire-cv-reading",
    "agentichire-requirements",
    "agentichire-privacy",
    "agentichire-screenshots",
    "agentichire-readme",
  ],
  olibilo: [
    "olibilo",
    "olibilo-vs-spreadsheet",
    "olibilo-installation",
    "olibilo-privacy",
    "olibilo-reminders",
    "olibilo-ending-and-pausing",
    "olibilo-export-and-undo",
    "olibilo-languages",
    "olibilo-screenshots",
    "olibilo-readme",
  ],
};
const conversationLog = queryOne("#conversation-log"),
  mainElement = queryOne("main"),
  questionChips = queryOne(".question-chips"),
  questionInput = queryOne("input"),
  questionBank = queryOne(".question-bank"),
  prefersReducedMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;

// localStorage can throw (private mode, blocked storage), so every access is guarded.
const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {}
  },
};

// Elements with data-pl / data-en carry a translated aria-label (or placeholder for the input).
function applyTranslatedAttributes(container) {
  queryAll("[data-pl]", container).forEach((element) => {
    const translatedText = element.dataset[rootElement.lang];
    if (element === questionInput) element.placeholder = translatedText;
    else {
      element.setAttribute("aria-label", translatedText);
      if (element.title) element.title = translatedText;
    }
  });
  queryAll(".gallery", container).forEach(updateGalleryCounter);
}
function setLanguage(language) {
  rootElement.lang = language;
  questionInput.setAttribute("aria-label", language === "pl" ? "Twoje pytanie" : "Your question");
  applyTranslatedAttributes(document);
  storage.set("lang", language);
}
function setTheme(theme) {
  rootElement.dataset.theme = theme;
}
// Shows "caption + 2 / 5" for the screenshot currently scrolled into view; a single image has no counter.
function updateGalleryCounter(gallery) {
  const captions = JSON.parse(gallery.dataset.captions),
    strip = queryOne(".gallery-strip", gallery),
    imageCount = captions.length;
  if (imageCount < 2) return;
  const visibleIndex = Math.min(imageCount - 1, Math.round(strip.scrollLeft / (strip.clientWidth || 1)));
  queryOne(".gallery-caption", gallery).textContent = captions[visibleIndex][rootElement.lang === "pl" ? 0 : 1];
  queryOne(".gallery-counter", gallery).textContent = visibleIndex + 1 + " / " + imageCount;
  queryOne(".gallery-previous-button", gallery).disabled = visibleIndex === 0;
  queryOne(".gallery-next-button", gallery).disabled = visibleIndex === imageCount - 1;
}

// Incremented on "start over" so answers still waiting for their typing animation are dropped.
let restartCount = 0;
let currentTopic = "about-me",
  currentQuestionId = "";
const topicOfQuestion = (questionId) =>
  Object.keys(questionIdsByTopic).find((topic) => questionIdsByTopic[topic].includes(questionId));
// Questions the visitor has already opened in this conversation; their chips are dimmed.
const askedQuestionIds = new Set();
const cloneChip = (questionId) => {
  const chip = queryOne("#question-chip-template").content.querySelector(`[data-question-id="${questionId}"]`).cloneNode(true);
  chip.classList.toggle("already-asked", askedQuestionIds.has(questionId));
  return chip;
};

const projectNames = { compass: "Compass", agentichire: "AgenticHire", olibilo: "Olibilo" };
// Questions from different projects can read the same ("Where is the README?"), so those chips get the project name.
function nameProjectOnDuplicateChips(chips, questionIds) {
  const labels = chips.map((chip) => chip.textContent.replace(/\s+/g, " ").trim());
  chips.forEach((chip, index) => {
    if (labels.indexOf(labels[index]) !== labels.lastIndexOf(labels[index])) {
      chip.append(" · " + projectNames[topicOfQuestion(questionIds[index])]);
    }
  });
}

// Shows the chips of one topic, leaving out the question that was just opened.
function showChipsForTopic(topic = currentTopic, openedQuestionId = currentQuestionId) {
  currentTopic = topic;
  currentQuestionId = openedQuestionId;
  const questionIds = questionIdsByTopic[topic].filter((questionId) => questionId !== openedQuestionId);
  queryAll(".topic-tabs button").forEach((tab) => tab.setAttribute("aria-pressed", tab.dataset.topic === topic));
  questionChips.replaceChildren(...questionIds.map(cloneChip));
}

// Reveals an answer word by word. Paragraphs with links or buttons fade in whole, after the last word.
function streamAnswerWords(turn) {
  const paragraphs = queryAll(".bubble-stack .bubble > p", turn),
    activeLanguageSpans = paragraphs.map((paragraph) =>
      paragraph.querySelector("a,button") ? null : queryOne(`:scope > [lang=${rootElement.lang}]`, paragraph),
    ),
    wordsPerParagraph = activeLanguageSpans.map((span) => (span ? span.textContent.split(/(\s+)/) : [])),
    delayPerWordMs = Math.min(30, 1800 / (wordsPerParagraph.flat().length || 1));
  let wordIndex = 0;
  activeLanguageSpans.forEach((span, paragraphIndex) => {
    if (!span) return;
    span.replaceChildren(
      ...wordsPerParagraph[paragraphIndex].map((word) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "streamed-word";
        wordSpan.textContent = word;
        wordSpan.style.animationDelay = wordIndex++ * delayPerWordMs + "ms";
        return wordSpan;
      }),
    );
  });
  const endDelay = wordIndex * delayPerWordMs + "ms";
  paragraphs.forEach(
    (paragraph, paragraphIndex) =>
      activeLanguageSpans[paragraphIndex] ||
      (paragraph.classList.add("streamed-word"), (paragraph.style.animationDelay = endDelay)),
  );
  queryAll(".bubble-stack .gallery", turn).forEach((gallery) => (gallery.style.animationDelay = endDelay));
}
function syncMainHeight() {
  rootElement.style.setProperty("--main-height", mainElement.clientHeight + "px");
}

// Appends a question and its answer to the conversation.
// questionId "no-match" is the fallback answer for a typed question nothing matched.
function showQuestion(questionId, typedText, suggestedQuestionIds = []) {
  const restartCountAtStart = restartCount,
    sourceTurn =
      questionId === "no-match"
        ? queryOne("#no-match-turn-template").content.firstElementChild
        : queryOne(`.turn[data-question-id="${questionId}"]`, questionBank),
    turn = sourceTurn.cloneNode(true),
    bubbleStack = queryOne(".bubble-stack", turn),
    answerBubbles = [...bubbleStack.childNodes];
  if (typedText) queryOne(".visitor-question", turn).textContent = typedText;
  if (questionId === "no-match") {
    const askByEmailLink = queryOne(".ask-by-email", turn);
    askByEmailLink.href +=
      "?subject=" +
      encodeURIComponent(
        (rootElement.lang === "pl" ? "Pytanie ze strony" : "A question from your site") +
          ({ compass: ": Compass", agentichire: ": AgenticHire AI", olibilo: ": Olibilo" }[currentTopic] || ""),
      ) +
      "&body=" +
      encodeURIComponent(typedText);
    if (suggestedQuestionIds.length) {
      const leadParagraph = queryOne(".bubble-stack .bubble > p", turn),
        suggestionsParagraph = document.createElement("p");
      leadParagraph.innerHTML =
        '<span class="pl" lang="pl">Nie mam na to gotowej odpowiedzi. Może jedno z tych?</span><span class="en" lang="en">I don’t have a ready answer to that. Maybe one of these?</span>';
      suggestionsParagraph.className = "suggested-questions";
      const suggestionChips = suggestedQuestionIds.map(cloneChip);
      nameProjectOnDuplicateChips(suggestionChips, suggestedQuestionIds);
      suggestionsParagraph.append(...suggestionChips);
      leadParagraph.after(suggestionsParagraph);
    }
  }
  const revealAnswer = () => {
    if (restartCountAtStart !== restartCount) return;
    bubbleStack.replaceChildren(...answerBubbles);
    applyTranslatedAttributes(turn);
    if (!prefersReducedMotion) streamAnswerWords(turn);
    queryAll(".gallery-strip", turn).forEach((strip) =>
      strip.addEventListener("scroll", () => updateGalleryCounter(strip.parentElement), { passive: true }),
    );
  };
  if (!prefersReducedMotion) {
    const typingDots = document.createElement("div");
    typingDots.className = "bubble typing-dots";
    typingDots.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    typingDots.setAttribute("aria-hidden", "true");
    bubbleStack.replaceChildren(typingDots);
  }
  conversationLog.append(turn);
  if (questionId !== "no-match") askedQuestionIds.add(questionId);
  showChipsForTopic(topicOfQuestion(questionId) || currentTopic, questionId);
  syncMainHeight();
  mainElement.scrollTo({
    top: turn.offsetTop - mainElement.offsetTop + 10,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
  prefersReducedMotion ? revealAnswer() : setTimeout(revealAnswer, 650);
}

// The glow that follows the pointer over a project card.
document.addEventListener("pointermove", (event) => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  const cardBounds = card.getBoundingClientRect();
  card.style.setProperty("--pointer-x", event.clientX - cardBounds.left + "px");
  card.style.setProperty("--pointer-y", event.clientY - cardBounds.top + "px");
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.questionId) {
    showQuestion(button.dataset.questionId);
    mainElement.focus({ preventScroll: true });
  } else if (button.dataset.topic) showChipsForTopic(button.dataset.topic);
  else if (button.matches(".gallery-previous-button,.gallery-next-button")) {
    const strip = queryOne(".gallery-strip", button.closest(".gallery"));
    strip.scrollBy({
      left: (button.matches(".gallery-next-button") ? 1 : -1) * (strip.clientWidth + 8),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  } else if (button.matches(".copy-email-button")) {
    const showCopiedLabel = () => {
      button.textContent = rootElement.lang === "pl" ? "Skopiowane" : "Copied";
    };
    navigator.clipboard ? navigator.clipboard.writeText("mariusz.winiarz@gmail.com").then(showCopiedLabel, () => {}) : 0;
  } else if (button.matches(".screenshot-button")) openZoom(queryOne("img", button));
  else if (button.matches(".language-toggle")) setLanguage(rootElement.lang === "pl" ? "en" : "pl");
  else if (button.matches(".theme-toggle")) {
    const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    storage.set("theme", nextTheme);
  } else if (button.matches(".restart-conversation")) {
    restartCount++;
    askedQuestionIds.clear();
    conversationLog.replaceChildren();
    showChipsForTopic("about-me", "");
    mainElement.scrollTo({ top: 0 });
    questionInput.value = "";
  }
});

// Extra words (Polish and English, no diacritics) that should lead to a question, on top of its chip text.
const extraKeywordsByQuestion = {
  built: "projekt aplikacja stworzyl zrobil portfolio project app made created",
  who: "ty kim czlowiek developer programista inzynier engineer mariusz doswiadczenie experience",
  stack: "technologia technologie jezyk framework typescript python react narzedzia tech tools language",
  tests: "testy testowanie jakosc quality tdd e2e playwright",
  aicode: "ai sztuczna inteligencja copilot cursor claude llm chatgpt model",
  compass: "notatki notatnik notes",
  "compass-trust": "halucynacje zmysla klamie hallucination accuracy zrodla sources",
  "compass-how-it-works": "architektura dziala rag embeddingi architecture",
  "compass-no-vector-database": "wektor wektorowa baza sqlite embeddings vector",
  "compass-privacy": "prywatnosc dane privacy private bezpieczenstwo security",
  "compass-more-features": "funkcje features nauka study",
  agentichire: "agent agenci oferty praca job jobs scout",
  "agentichire-job-matching": "oferta dopasowanie cv match",
  "agentichire-no-results": "nic petla",
  "agentichire-mistakes": "blad mylic pomyli error wrong",
  olibilo: "rachunki platnosci wydatki budzet calendar bills payments",
  "olibilo-vs-spreadsheet": "arkusz spreadsheet",
  "olibilo-installation": "instalacja pobranie download ios android",
  "olibilo-privacy": "prywatnosc dane privacy",
  mail: "kontakt mail email wspolpraca zlecenie contact collaboration offer",
  work: "praca etat zatrudnienie hire hiring freelance rekrutacja job available dostepny",
  bot: "bot czlowiek human real prawdziwy",
  why: "czat chat portfolio strona website",
  "compass-self-hosting": "uruchomic uruchomić instalacja zainstalować docker install run self-host lokalnie uv demo",
  "compass-models": "model modele llm openrouter ollama lm studio klucz key api lokalny local embedding",
  "compass-testing": "testy testowanie test tests coverage pokrycie ruff mypy playwright ci",
  "compass-project-status": "etap status stan development rozwoj rozwój roadmap plan gotowy ready",
  "compass-screenshots":
    "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda compass",
  "agentichire-cv-reading":
    "cv resume zyciorys życiorys pdf docx word plik czyta czytanie wizja vision ocr wektory pgvector",
  "agentichire-requirements":
    "uruchomic uruchomić instalacja zainstalowac docker wymagania openrouter oriosearch klucz jwt install run requirements",
  "agentichire-privacy": "prywatnosc prywatność dane cv trafia openrouter model wysyla wysyła privacy data",
  "agentichire-screenshots":
    "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda agentichire agentic",
  "olibilo-reminders":
    "przypomnienia przypomnienie powiadomienia mail email telegram smtp reminders notifications",
  "olibilo-ending-and-pausing":
    "koniec konczy kończy przerwa pauza zakonczyc zakończyć wstrzymac wstrzymać rata end pause break",
  "olibilo-export-and-undo":
    "eksport import kopia zapasowa backup przywrocic przywrócić cofnac cofnąć excel xlsx pdf bak export restore undo",
  "olibilo-languages":
    "jezyk język jezyki języki motyw motywy wersja angielski niemiecki language languages theme themes",
  "olibilo-screenshots":
    "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda olibilo",
  "compass-readme": "readme dokumentacja documentation docs instrukcja compass",
  "agentichire-readme": "readme dokumentacja documentation docs instrukcja agentichire agentic",
  "olibilo-readme": "readme dokumentacja documentation docs instrukcja olibilo",
};
const stopWords = new Set(
  "co to do na z i a o u czy jak po za ma je sie nie ale bo ze od przez dla jest kto czemu the and for you are with what how does can why who have use this that from about your is it of in on at be my me or so if as by an we".split(
    " ",
  ),
);
// Lowercase, strip diacritics, drop stop words, and keep the first 5 letters of each word so inflections match.
const toKeywordSet = (text) =>
  new Set(
    text
      .toLowerCase()
      .replace(/ł/g, "l")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length > 1 && !stopWords.has(word))
      .map((word) => word.slice(0, 5)),
  );
// A project name in a typed question counts triple (keys are the first 5 letters, like the keywords).
const projectNameWeights = { compa: 3, olibi: 3, agent: 3 };
let questionKeywordIndex;
// Ranks questions by shared keywords. directMatchId is set only when one question clearly wins.
function findMatchingQuestions(typedText) {
  questionKeywordIndex ||= queryAll("button[data-question-id]", queryOne("#question-chip-template").content).map(
    (chip) => ({
      questionId: chip.dataset.questionId,
      keywords: toKeywordSet(chip.textContent + " " + extraKeywordsByQuestion[chip.dataset.questionId]),
    }),
  );
  const typedKeywords = toKeywordSet(typedText),
    questionsPerKeyword = {};
  questionKeywordIndex.forEach((question) =>
    question.keywords.forEach((word) => (questionsPerKeyword[word] = (questionsPerKeyword[word] || 0) + 1)),
  );
  const rankedQuestions = questionKeywordIndex
    .map((question) => {
      const sharedKeywords = [...typedKeywords].filter((word) => question.keywords.has(word));
      return {
        questionId: question.questionId,
        matchScore: sharedKeywords.reduce((total, word) => total + (projectNameWeights[word] || 1), 0),
        rarityScore: sharedKeywords.reduce((total, word) => total + 1 / questionsPerKeyword[word], 0),
      };
    })
    .filter((question) => question.matchScore)
    .sort((first, second) => second.matchScore - first.matchScore || second.rarityScore - first.rarityScore);
  const hasClearWinner =
    rankedQuestions[0] &&
    rankedQuestions[0].matchScore > (rankedQuestions[1] ? rankedQuestions[1].matchScore : 0) &&
    (rankedQuestions[0].matchScore >= 2 || typedKeywords.size === 1);
  return {
    directMatchId: hasClearWinner ? rankedQuestions[0].questionId : null,
    suggestedQuestionIds: rankedQuestions.slice(0, 3).map((question) => question.questionId),
  };
}
queryOne("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const typedText = questionInput.value.trim();
  if (!typedText) {
    questionInput.focus();
    return;
  }
  questionInput.value = "";
  const matchResult = findMatchingQuestions(typedText);
  matchResult.directMatchId
    ? showQuestion(matchResult.directMatchId, typedText)
    : showQuestion("no-match", typedText, matchResult.suggestedQuestionIds);
});

// Full-size screenshot dialog, animated from the thumbnail with a view transition where supported.
const zoomDialog = queryOne("dialog"),
  zoomedImage = queryOne("img", zoomDialog);
let zoomSourceImage = null;
function withViewTransition(fromElement, toElement, applyChange) {
  if (!document.startViewTransition || prefersReducedMotion) return applyChange();
  fromElement.style.viewTransitionName = "zoom";
  const transition = document.startViewTransition(() => {
    fromElement.style.viewTransitionName = "";
    applyChange();
    toElement.style.viewTransitionName = "zoom";
  });
  transition.finished.finally(() => (toElement.style.viewTransitionName = ""));
}
function openZoom(thumbnailImage) {
  zoomSourceImage = thumbnailImage;
  zoomedImage.src = thumbnailImage.src;
  zoomedImage.alt = thumbnailImage.parentElement.getAttribute("aria-label").replace(/^\S+ /, "");
  withViewTransition(thumbnailImage, zoomedImage, () => zoomDialog.showModal());
}
function closeZoom() {
  withViewTransition(zoomedImage, zoomSourceImage, () => zoomDialog.close());
}
zoomDialog.addEventListener("click", closeZoom);
zoomDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeZoom();
});
addEventListener("resize", syncMainHeight);

const savedLanguage = storage.get("lang");
setLanguage(
  savedLanguage === "pl" || savedLanguage === "en"
    ? savedLanguage
    : (navigator.language || "en").startsWith("pl")
      ? "pl"
      : "en",
);
setTheme(storage.get("theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
showChipsForTopic("about-me", "");
syncMainHeight();
// A link like /#compass-privacy opens that question straight away.
const questionIdFromUrl = location.hash.slice(1);
if (topicOfQuestion(questionIdFromUrl)) showQuestion(questionIdFromUrl);
