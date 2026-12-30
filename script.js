const rootElement = document.documentElement,
  queryOne = (selector, parent = document) => parent.querySelector(selector),
  queryAll = (selector, parent = document) => [...parent.querySelectorAll(selector)];
rootElement.classList.add("js-enabled");

// The content lives in content/*.js: one file per topic, each pushing its topic onto window.portfolioTopics.
// Tabs, start-screen cards, chips and answers are all built from it.
const topics = window.portfolioTopics,
  ownerEmail = "mariusz.winiarz@gmail.com",
  topicsById = {},
  questionsById = {},
  questionIdsByTopic = {},
  topicIdByQuestionId = {};
topics.forEach((topic) => {
  topicsById[topic.id] = topic;
  questionIdsByTopic[topic.id] = topic.questions.filter((question) => !question.onlyTyped).map((question) => question.id);
  topic.questions.forEach((question) => {
    questionsById[question.id] = question;
    topicIdByQuestionId[question.id] = topic.id;
  });
});
const topicsWithProject = topics.filter((topic) => topic.project),
  shortProjectName = (topicId) => topicsById[topicId].project.shortName || topicsById[topicId].project.name;

const conversationLog = queryOne("#conversation-log"),
  mainElement = queryOne("main"),
  questionChips = queryOne(".question-chips"),
  questionInput = queryOne("input"),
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

// Markup for the content. Texts are [Polish, English] pairs and may contain inline HTML such as <code>.
const bilingual = ([polish, english]) =>
  `<span class="pl" lang="pl">${polish}</span><span class="en" lang="en">${english}</span>`;
const escapeAttribute = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

function projectCardMarkup(topic, { compact = false, questionId = topic.id } = {}) {
  const { name, tagline, fact, tags, card } = topic.project,
    details = compact
      ? ""
      : `<span class="card-fact">${bilingual(fact)}</span><span class="card-tags">${tags
          .map((tag) => `<span class="card-tag">${tag}</span>`)
          .join("")}</span>`;
  const button = `<button type="button" class="project-card" data-question-id="${questionId}"><img src="${card.image}" width="${card.width}" height="${card.height}" alt=""><span><b>${name}</b>${bilingual(tagline)}${details}</span></button>`;
  // The link sits next to the button, not inside it: a link inside a button is invalid and unreachable by keyboard.
  return `<div class="project-card-tile">${button}<a class="project-page-link" href="${topic.project.page}" target="_blank" rel="noopener noreferrer">${bilingual(["Strona projektu", "Project page"])}</a></div>`;
}

function galleryMarkup(project, screenshots) {
  const { folder, width, height } = project.screenshots,
    captions = screenshots.map(([, polishCaption, englishCaption]) => [polishCaption, englishCaption]),
    screenshotButtons = screenshots.map(([fileName, polishCaption, englishCaption, ownSize], index) => {
      const polishLabel = escapeAttribute(`Powiększ. ${project.name}: ${polishCaption}`),
        englishLabel = escapeAttribute(`Enlarge. ${project.name}: ${englishCaption}`),
        lazyLoading = index >= 2 ? ' loading="lazy"' : "";
      return `<button type="button" class="screenshot-button" data-pl="${polishLabel}" data-en="${englishLabel}" aria-label="${polishLabel}"><img src="${folder}/${fileName}" width="${ownSize?.width ?? width}" height="${ownSize?.height ?? height}" alt=""${lazyLoading}></button>`;
    }),
    controls =
      screenshots.length > 1
        ? '<div class="gallery-controls"><span class="gallery-caption"></span><span class="gallery-counter"></span>' +
          '<button type="button" class="icon-button gallery-previous-button" data-pl="Poprzedni zrzut" data-en="Previous screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
          '<button type="button" class="icon-button gallery-next-button" data-pl="Następny zrzut" data-en="Next screenshot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>'
        : "";
  return `<div class="bubble gallery" data-captions="${escapeAttribute(JSON.stringify(captions))}"><div class="gallery-strip">${screenshotButtons.join("")}</div>${controls}</div>`;
}

// One answer block is a [Polish, English] paragraph, { link: [href, Polish, English] }, { email: true },
// { video: [file, posterImage, width, height] }, { projectCards: true } or { projectChoice: "demo" }.
function answerBlockMarkup(block) {
  if (Array.isArray(block)) return `<p>${bilingual(block)}</p>`;
  if (block.email) return `<p><a class="email-link" href="mailto:${ownerEmail}">${ownerEmail}</a></p>`;
  if (block.link) {
    const [href, polishText, englishText] = block.link;
    return `<p><a class="repository-link" href="${href}" target="_blank" rel="noopener noreferrer">${bilingual([polishText, englishText])}</a></p>`;
  }
  if (block.video) {
    const [source, poster, width, height] = block.video;
    // preload="none": the file is fetched only after the visitor presses play.
    return `<video class="answer-video" src="${source}" poster="${poster}" width="${width}" height="${height}" controls playsinline preload="none" data-pl="Nagranie demo" data-en="Demo recording" aria-label="Nagranie demo"></video>`;
  }
  if (block.projectCards)
    return `<div class="project-cards compact">${topicsWithProject.map((topic) => projectCardMarkup(topic, { compact: true })).join("")}</div>`;
  // Project cards that open each project's "<project id>-<suffix>" question.
  if (block.projectChoice)
    return `<div class="project-cards compact">${topicsWithProject.map((topic) => projectCardMarkup(topic, { compact: true, questionId: `${topic.id}-${block.projectChoice}` })).join("")}</div>`;
  throw new Error("Unknown answer block: " + JSON.stringify(block));
}
function createAnswerBubbles(question) {
  const project = topicsById[topicIdByQuestionId[question.id]].project,
    container = document.createElement("template");
  container.innerHTML =
    `<div class="bubble">${question.answer.map(answerBlockMarkup).join("")}</div>` +
    (question.screenshots ? galleryMarkup(project, question.screenshots) : "");
  return [...container.content.children];
}

// The question field is too narrow on small phones for the full placeholder.
const narrowScreen = matchMedia("(max-width: 410px)");
narrowScreen.addEventListener("change", () => applyTranslatedAttributes(document));
// Elements with data-pl / data-en carry a translated aria-label (or placeholder for the input).
function applyTranslatedAttributes(container) {
  queryAll("[data-pl]", container).forEach((element) => {
    const translatedText = element.dataset[rootElement.lang];
    if (element === questionInput) element.placeholder = narrowScreen.matches ? element.dataset[rootElement.lang + "Short"] : translatedText;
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
let currentTopic = "about-me";
const topicOfQuestion = (questionId) => topicIdByQuestionId[questionId];
// Questions the visitor has already opened in this conversation; their chips are dimmed.
const askedQuestionIds = new Set();
const createChip = (questionId) => {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.dataset.questionId = questionId;
  chip.innerHTML = bilingual(questionsById[questionId].text);
  chip.classList.toggle("already-asked", askedQuestionIds.has(questionId));
  return chip;
};

// Questions from different projects can read the same ("Where is the README?"), so those chips get the project name.
function nameProjectOnDuplicateChips(chips, questionIds) {
  const labels = chips.map((chip) => chip.textContent.replace(/\s+/g, " ").trim());
  chips.forEach((chip, index) => {
    if (labels.indexOf(labels[index]) !== labels.lastIndexOf(labels[index])) {
      chip.append(" · " + shortProjectName(topicOfQuestion(questionIds[index])));
    }
  });
}

// Shows every question of one topic, always in the same order. Questions already asked are dimmed, never removed.
function showChipsForTopic(topic) {
  currentTopic = topic;
  queryAll(".topic-tabs button").forEach((tab) => tab.setAttribute("aria-pressed", tab.dataset.topic === topic));
  const questionIds = questionIdsByTopic[topic];
  questionChips.replaceChildren(...questionIds.map(createChip), createAllQuestionsButton(questionIds.length));
  if (isQuestionsPanelOpen()) fillQuestionsPanel();
}
// Shown only on narrow or short screens, where the chips are cut down to two questions; it opens the panel with every question.
function createAllQuestionsButton(questionCount) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "all-questions-button";
  button.setAttribute("aria-controls", "questions-panel");
  button.innerHTML = bilingual([`Wszystkie (${questionCount})`, `All (${questionCount})`]);
  return button;
}
// The panel is part of the bottom dock (never on top of the conversation), at most half the screen high, and scrolls.
const bottomDock = queryOne(".bottom-dock"),
  questionsPanelList = queryOne(".questions-panel-list");
const isQuestionsPanelOpen = () => bottomDock.classList.contains("questions-open");
function fillQuestionsPanel() {
  questionsPanelList.replaceChildren(...questionIdsByTopic[currentTopic].map(createChip));
}
function setQuestionsPanelOpen(isOpen) {
  if (isOpen === isQuestionsPanelOpen()) return;
  bottomDock.classList.toggle("questions-open", isOpen);
  if (isOpen) fillQuestionsPanel();
  syncMainHeight();
  (isOpen ? questionsPanelList.firstElementChild : queryOne(".all-questions-button"))?.focus({ preventScroll: true });
}

// Reveals one bubble word by word and returns how long that takes. Paragraphs with links or buttons fade in whole, after the last word.
function streamBubbleWords(bubble) {
  const paragraphs = queryAll(":scope > p", bubble),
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
  const durationMs = wordIndex * delayPerWordMs;
  paragraphs.forEach(
    (paragraph, paragraphIndex) =>
      activeLanguageSpans[paragraphIndex] || fadeInAfter(paragraph, durationMs),
  );
  return durationMs;
}
function fadeInAfter(element, delayMs) {
  element.classList.add("streamed-word");
  element.style.animationDelay = delayMs + "ms";
}
// Shows at once whatever the previous answer has not revealed yet, so it cannot grow above a newer question.
let finishPendingAnswer = () => {};
function syncMainHeight() {
  rootElement.style.setProperty("--main-height", mainElement.clientHeight + "px");
}

// "What do you mean?": one choice per context, the project name above the question.
function createContextChoice(typedText, questionIds) {
  const bubble = document.createElement("div"),
    leadParagraph = document.createElement("p"),
    choices = document.createElement("div"),
    quotedText = typedText.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  bubble.className = "bubble";
  choices.className = "suggested-questions context-choices";
  leadParagraph.innerHTML = bilingual([`Co masz na myśli, pisząc „${quotedText}”?`, `What do you mean by “${quotedText}”?`]);
  choices.append(
    ...questionIds.map((questionId) => {
      const chip = createChip(questionId),
        context = contextOfQuestion(questionId);
      const contextName = context ? shortProjectName(context) : bilingual(["Ogólnie", "General"]);
      chip.innerHTML = `<small class="choice-context">${contextName}</small><span>${chip.innerHTML}</span>`;
      return chip;
    }),
  );
  bubble.append(leadParagraph, choices);
  return bubble;
}

// Appends a question and its answer to the conversation.
// questionId "no-match" is the fallback answer for a typed question nothing matched.
function showQuestion(questionId, typedText, suggestedQuestionIds = [], elementAfterAnswer) {
  finishPendingAnswer();
  const restartCountAtStart = restartCount,
    // importNode, not cloneNode: a <video> put into the template's inert document refuses to load its file.
    turn = document.importNode(queryOne("#turn-template").content.firstElementChild, true),
    bubbleStack = queryOne(".bubble-stack", turn),
    visitorQuestion = queryOne(".visitor-question", turn),
    answerBubbles =
      questionId === "no-match"
        ? [queryOne("#no-match-answer-template").content.firstElementChild.cloneNode(true)]
        : questionId === "which-context"
          ? [createContextChoice(typedText, suggestedQuestionIds)]
          : createAnswerBubbles(questionsById[questionId]);
  turn.dataset.questionId = questionId;
  bubbleStack.replaceChildren(...answerBubbles);
  if (typedText) visitorQuestion.textContent = typedText;
  else visitorQuestion.innerHTML = bilingual(questionsById[questionId].text);
  if (questionId === "no-match") {
    const askByEmailLink = queryOne(".ask-by-email", turn);
    const currentProject = topicsById[currentTopic].project;
    askByEmailLink.href +=
      "?subject=" +
      encodeURIComponent(
        (rootElement.lang === "pl" ? "Pytanie ze strony" : "A question from your site") +
          (currentProject ? ": " + currentProject.name : ""),
      ) +
      "&body=" +
      encodeURIComponent(typedText);
    if (suggestedQuestionIds.length) {
      const leadParagraph = queryOne(".bubble-stack .bubble > p", turn),
        suggestionsParagraph = document.createElement("p");
      leadParagraph.innerHTML =
        '<span class="pl" lang="pl">Nie mam na to gotowej odpowiedzi. Może jedno z tych?</span><span class="en" lang="en">I don’t have a ready answer to that. Maybe one of these?</span>';
      suggestionsParagraph.className = "suggested-questions";
      const suggestionChips = suggestedQuestionIds.map(createChip);
      nameProjectOnDuplicateChips(suggestionChips, suggestedQuestionIds);
      suggestionsParagraph.append(...suggestionChips);
      leadParagraph.after(suggestionsParagraph);
    }
  }
  // Bubbles arrive one after another, so nothing takes up space before it can be seen.
  const waitingBubbles = [...answerBubbles];
  let revealTimer,
    isAnimated = !prefersReducedMotion;
  const revealNextBubble = () => {
    if (restartCountAtStart !== restartCount) return;
    queryOne(".typing-dots", turn)?.remove();
    const bubble = waitingBubbles.shift();
    bubbleStack.append(bubble);
    applyTranslatedAttributes(turn);
    queryAll(".gallery-strip", bubble).forEach((strip) =>
      strip.addEventListener("scroll", () => updateGalleryCounter(strip.parentElement), { passive: true }),
    );
    const durationMs = isAnimated ? streamBubbleWords(bubble) : 0;
    if (waitingBubbles.length) {
      if (isAnimated) revealTimer = setTimeout(revealNextBubble, durationMs + 300);
      else revealNextBubble();
    } else if (elementAfterAnswer) {
      turn.append(elementAfterAnswer);
      applyTranslatedAttributes(turn);
      if (isAnimated) fadeInAfter(elementAfterAnswer, durationMs);
    }
  };
  finishPendingAnswer = () => {
    clearTimeout(revealTimer);
    isAnimated = false;
    if (waitingBubbles.length) revealNextBubble();
  };
  if (!prefersReducedMotion) {
    const typingDots = document.createElement("div");
    typingDots.className = "bubble typing-dots";
    typingDots.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
    typingDots.setAttribute("aria-hidden", "true");
    bubbleStack.replaceChildren(typingDots);
  } else bubbleStack.replaceChildren();
  conversationLog.append(turn);
  stopInviting();
  if (questionsById[questionId]) askedQuestionIds.add(questionId);
  showChipsForTopic(topicOfQuestion(questionId) || currentTopic);
  syncMainHeight();
  mainElement.scrollTo({
    top: turn.offsetTop - mainElement.offsetTop + 10,
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
  if (prefersReducedMotion) revealNextBubble();
  else revealTimer = setTimeout(revealNextBubble, 650);
}

// The guided tour: a handful of questions the visitor walks through with a "Next" button, at their own pace.
const tourQuestionIds = ["who", "agentichire", "compass", "olibilo", "work"];
function showTourStep(stepIndex) {
  const questionId = tourQuestionIds[stepIndex],
    nextStepIndex = stepIndex + 1;
  if (nextStepIndex === tourQuestionIds.length) return showQuestion(questionId);
  const nextButton = document.createElement("button");
  nextButton.type = "button";
  nextButton.className = "primary-button tour-button";
  nextButton.dataset.tourStep = nextStepIndex;
  const progress = `(${nextStepIndex + 1}/${tourQuestionIds.length})`;
  nextButton.innerHTML = bilingual([`Dalej ${progress}`, `Next ${progress}`]);
  showQuestion(questionId, undefined, [], nextButton);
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
    setQuestionsPanelOpen(false);
    showQuestion(button.dataset.questionId);
    mainElement.focus({ preventScroll: true });
  } else if (button.dataset.tourStep) {
    setQuestionsPanelOpen(false);
    // A "Next" button is used up once clicked; the start button stays.
    if (conversationLog.contains(button)) button.remove();
    showTourStep(Number(button.dataset.tourStep));
    mainElement.focus({ preventScroll: true });
  } else if (button.dataset.topic) showChipsForTopic(button.dataset.topic);
  else if (button.matches(".all-questions-button")) setQuestionsPanelOpen(true);
  else if (button.matches(".questions-panel-close")) setQuestionsPanelOpen(false);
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
    navigator.clipboard ? navigator.clipboard.writeText(ownerEmail).then(showCopiedLabel, () => {}) : 0;
  } else if (button.matches(".screenshot-button")) openZoom(queryOne("img", button));
  else if (button.matches(".language-toggle")) setLanguage(rootElement.lang === "pl" ? "en" : "pl");
  else if (button.matches(".theme-toggle")) {
    const nextTheme = rootElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    storage.set("theme", nextTheme);
  } else if (button.matches(".restart-conversation")) {
    restartCount++;
    setQuestionsPanelOpen(false);
    askedQuestionIds.clear();
    conversationLog.replaceChildren();
    showChipsForTopic("about-me");
    mainElement.scrollTo({ top: 0 });
    questionInput.value = "";
    stopInviting();
  }
});

const stopWords = new Set(
  "co to do na z i a o u czy jak po za ma je sie nie ale bo ze od przez dla jest kto czemu albo bez ci ciebie czym gdzie jesli zwykle go which not know where get no take up like need show just something the and for you are with what how does can why who have use this that from about your is it of in on at be my me or so if as by an we mi masz swoje jakie".split(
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
      // "company" and "companies" share their first 5 letters with "compass", so they keep 6.
      .map((word) => word.slice(0, word.startsWith("compan") ? 6 : 5)),
  );
// A project name in a typed question counts triple (keys are the first 5 letters, like the keywords).
const projectNameWeights = Object.fromEntries(
  topicsWithProject.map((topic) => [topic.project.name.split(" ")[0].toLowerCase().slice(0, 5), 3]),
);
// Words that may accompany the keywords of an "onlyTyped" question without changing what is asked.
const fillerKeywords = toKeywordSet("pokaż show projekt projekty project projects");
// The "onlyTyped" question whose keywords, with filler words, cover everything that was typed.
function findOnlyTypedQuestion(typedKeywords) {
  return Object.values(questionsById).find((question) => {
    if (!question.onlyTyped) return false;
    const ownKeywords = toKeywordSet(question.keywords);
    return (
      [...typedKeywords].some((word) => ownKeywords.has(word)) &&
      [...typedKeywords].every((word) => ownKeywords.has(word) || fillerKeywords.has(word))
    );
  });
}
// The project a question belongs to, or "" for the questions about the author.
const contextOfQuestion = (questionId) =>
  topics.find((topic) => topic.project && topic.questions.some((question) => question.id === questionId))?.id || "";
let questionKeywordIndex;
// Ranks questions by shared keywords. directMatchId is set only when one question clearly wins.
function findMatchingQuestions(typedText) {
  // A question is found by its own text (Polish and English, joined as the chip text was) plus its extra keywords.
  questionKeywordIndex ||= Object.values(questionsById).filter((question) => !question.onlyTyped).map((question) => ({
    questionId: question.id,
    // Every question of a project is also found by the project name, so "compass baza" stays in Compass.
    keywords: toKeywordSet(
      `${question.text.join("")} ${question.keywords} ${contextOfQuestion(question.id)}`,
    ),
    textKeywords: toKeywordSet(question.text.join(" ")),
    answerKeywords: toKeywordSet(question.answer.filter(Array.isArray).flat().join(" ").replace(/<[^>]+>/g, " ")),
  }));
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
  const onlyTypedQuestion = findOnlyTypedQuestion(typedKeywords);
  if (onlyTypedQuestion) return { directMatchId: onlyTypedQuestion.id, suggestedQuestionIds: [] };
  // Equally good matches from different contexts (a project, or "about me") mean the visitor has to say which one.
  // For a single word the answer texts count too: "python" is mentioned in more places than its keywords say.
  const [onlyWord] = typedKeywords.size === 1 ? typedKeywords : [],
    bestMatches = rankedQuestions.filter((question) => question.matchScore === rankedQuestions[0].matchScore),
    // A word from the very text of one question about the author ("zbudowałeś") already says which one is meant.
    namesOneQuestion =
      bestMatches.length === 1 &&
      !contextOfQuestion(bestMatches[0].questionId) &&
      questionKeywordIndex.some(
        (question) => question.questionId === bestMatches[0].questionId && question.textKeywords.has(onlyWord),
      ),
    mentioningQuestions = projectNameWeights[onlyWord] || namesOneQuestion
      ? []
      : questionKeywordIndex.filter((question) => question.answerKeywords.has(onlyWord));
  const questionIdByContext = new Map();
  [
    ...bestMatches,
    ...mentioningQuestions,
  ].forEach(({ questionId }) => {
    const context = contextOfQuestion(questionId);
    if (!questionIdByContext.has(context)) questionIdByContext.set(context, questionId);
  });
  if (questionIdByContext.size > 1)
    return {
      directMatchId: null,
      suggestedQuestionIds: topics
        .map((topic) => questionIdByContext.get(topic.project ? topic.id : ""))
        .filter((questionId, index, questionIds) => questionId && questionIds.indexOf(questionId) === index),
      asksForContext: true,
    };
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
  if (matchResult.directMatchId) showQuestion(matchResult.directMatchId, typedText);
  else showQuestion(matchResult.asksForContext ? "which-context" : "no-match", typedText, matchResult.suggestedQuestionIds);
});

// Clicking any of the author's avatars opens a card with a larger photo next to it.
const authorCard = queryOne("#author-card");
// The photos in the conversation, and the header photo once the conversation has started, suggest three questions not asked yet: two from the current topic and one
// that a recruiter is likely to want. Other topics fill the gaps.
const recruiterQuestionIds = ["career", "skills", "cv"];
function fillAuthorCard(photoButton) {
  const hasSuggestions = conversationLog.children.length > 0 || Boolean(photoButton.closest("main"));
  authorCard.classList.toggle("with-suggestions", hasSuggestions);
  const notAsked = (questionIds) => questionIds.filter((questionId) => !askedQuestionIds.has(questionId));
  const recruiterPick = notAsked(recruiterQuestionIds).slice(0, 1),
    topicPicks = notAsked(questionIdsByTopic[currentTopic])
      .filter((questionId) => !recruiterPick.includes(questionId))
      .slice(0, 2);
  const suggestedIds = hasSuggestions
    ? [...new Set([...topicPicks, ...recruiterPick, ...notAsked(Object.keys(questionsById))])].slice(0, 3)
    : [];
  const chips = suggestedIds.map(createChip);
  nameProjectOnDuplicateChips(chips, suggestedIds);
  queryOne(".suggested-questions", authorCard).replaceChildren(...chips);
}
authorCard.addEventListener("click", (event) => {
  if (event.target.closest("[data-question-id]")) authorCard.hidePopover();
});
document.addEventListener("click", (event) => {
  const photoButton = event.target.closest(".author-photo-button");
  if (!photoButton) return;
  fillAuthorCard(photoButton);
  authorCard.showPopover();
  const buttonBox = photoButton.getBoundingClientRect(),
    gap = 8,
    // A card opened from the header goes below the whole header, so it does not cover the name and role.
    anchorBox = (photoButton.closest("header") || photoButton).getBoundingClientRect(),
    fitsBelow = anchorBox.bottom + gap + authorCard.offsetHeight <= window.innerHeight;
  authorCard.style.top = Math.max(gap, fitsBelow ? anchorBox.bottom + gap : buttonBox.top - gap - authorCard.offsetHeight) + "px";
  authorCard.style.left = Math.min(buttonBox.left, window.innerWidth - authorCard.offsetWidth - gap) + "px";
});

// 10 seconds after the last question or typing, the last photo in the conversation starts pulsing, to invite a click.
// Moving the mouse and scrolling do not count, so someone who is just reading still gets the hint.
// Once started, it pulses until the visitor asks the next question or starts typing one.
const idleDelayMs = 10000;
let idleTimer;
function restartIdleTimer() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (authorCard.matches(":popover-open") || questionInput.value) return restartIdleTimer();
    [...document.querySelectorAll("main .author-photo-button")].at(-1)?.classList.add("inviting");
  }, idleDelayMs);
}
function stopInviting() {
  queryOne(".author-photo-button.inviting")?.classList.remove("inviting");
  restartIdleTimer();
}
questionInput.addEventListener("input", stopInviting);
restartIdleTimer();

// Full-size screenshot dialog, animated from the thumbnail with a view transition where supported.
const zoomDialog = queryOne("#zoom-dialog"),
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
addEventListener("keydown", (event) => event.key === "Escape" && setQuestionsPanelOpen(false));

const savedLanguage = storage.get("lang");
setLanguage(
  savedLanguage === "pl" || savedLanguage === "en"
    ? savedLanguage
    : (navigator.language || "en").startsWith("pl")
      ? "pl"
      : "en",
);
setTheme(storage.get("theme") || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light"));
queryOne(".project-cards").innerHTML = topicsWithProject.map((topic) => projectCardMarkup(topic)).join("");
queryOne(".topic-tabs").innerHTML = topics
  .map(
    (topic) =>
      `<button type="button" data-topic="${topic.id}">${topic.tab ? bilingual(topic.tab) : shortProjectName(topic.id)}</button>`,
  )
  .join("");
showChipsForTopic("about-me");
syncMainHeight();
// A link like /#compass-privacy opens that question straight away.
const questionIdFromUrl = location.hash.slice(1);
if (topicOfQuestion(questionIdFromUrl)) showQuestion(questionIdFromUrl);
