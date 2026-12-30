// Which typed words lead where. The list below is both the map and the test.
//   node scripts/check-search.js        checks the examples and that scripts/search-map.md is current
//   node scripts/check-search.js --map  rewrites scripts/search-map.md: every word and what typing it shows
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// [typed text, id of the question that must answer it, or a list: the choices of "what do you mean?"]
const examples = [
  // Questions that exist only for typing ("onlyTyped" in content/about-me.js).
  ["demo", "demos"],
  ["pokaż dema", "demos"],
  ["video", "demos"],
  ["screenshots", "screenshots"],
  ["zrzuty ekranu", "screenshots"],
  ["readme", "readmes"],
  ["github", "github"],
  ["kod", "github"],
  ["repo", "github"],
  // The same words with a project name lead to that project.
  ["compass demo", "compass-demo"],
  ["demo agentichire", "agentichire-demo"],
  ["demo olibilo", "olibilo-demo"],
  ["compass zrzuty", "compass-screenshots"],
  ["compass readme", "compass-readme"],
  ["github compass", "compass-readme"],
  // General questions.
  ["co zbudowałeś", "built"],
  ["companies", ["career", "agentichire-job-portals"]],
  ["zbudowałeś", "built"],
  // One word, several contexts: the chat asks which one is meant (one question per context).
  ["baza", ["stack", "compass-no-vector-database", "agentichire-cv-reading"]],
  ["testy", ["tests", "compass-testing"]],
  // The word is also looked for in the answers.
  ["python", ["stack", "compass-how-it-works", "agentichire-requirements"]],
  // A project name settles the context.
  ["compass baza", "compass-no-vector-database"],
];

const repositoryRoot = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(repositoryRoot, file), "utf8");
const page = vm.createContext({ window: {} });
// In the order of index.html: the page lists the choices in that order.
[...read("index.html").matchAll(/<script src="(content\/[^"]+)"/g)].forEach(([, file]) => vm.runInContext(read(file), page));

// Runs the search code of script.js itself: everything from the stop words to the form handler.
const script = read("script.js");
const searchStart = script.indexOf("const stopWords");
const searchEnd = script.indexOf('queryOne("form")');
if (searchStart < 0 || searchEnd < searchStart) throw new Error("check-search: cannot find the search code in script.js");
vm.runInContext(
  `const topics = window.portfolioTopics,
    topicsWithProject = topics.filter((topic) => topic.project),
    questionsById = Object.fromEntries(topics.flatMap((topic) => topic.questions).map((question) => [question.id, question]));
  ${script.slice(searchStart, searchEnd)}
  this.findMatchingQuestions = findMatchingQuestions;
  this.toKeywordSet = toKeywordSet;
  this.questions = Object.values(questionsById);`,
  page,
);

// Every word of every question text and keyword list, typed alone into the real search.
const mapFile = path.join(repositoryRoot, "scripts", "search-map.md");
function buildSearchMap() {
  const withoutDiacritics = (word) => word.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/ł/g, "l");
  const spellingByWord = {};
  page.questions.forEach((question) =>
    `${question.text.join(" ")} ${question.keywords}`.toLowerCase().match(/[\p{L}\p{N}]+/gu).forEach((word) => {
      if (page.toKeywordSet(word).size) spellingByWord[withoutDiacritics(word)] ||= word;
    }),
  );
  const textById = Object.fromEntries(page.questions.map((question) => [question.id, question.text[0]]));
  const describe = (questionId) => `${textById[questionId]} (\`${questionId}\`)`;
  const rows = Object.keys(spellingByWord).sort().map((word) => {
    const { directMatchId, suggestedQuestionIds, asksForContext } = page.findMatchingQuestions(spellingByWord[word]);
    const result = directMatchId
      ? describe(directMatchId)
      : suggestedQuestionIds.length
        ? (asksForContext ? "dopytuje: " : "podpowiedzi: ") + suggestedQuestionIds.map(describe).join("; ")
        : "brak odpowiedzi";
    return `| ${spellingByWord[word]} | ${result} |`;
  });
  return [
    "# Mapa wyszukiwania: słowo → co się pokazuje",
    "",
    "Plik generowany, nie edytuj ręcznie: `node scripts/check-search.js --map`.",
    "",
    "| Wpisane słowo | Co się pokazuje |",
    "| --- | --- |",
    ...rows,
    "",
  ].join("\n");
}

if (process.argv.includes("--map")) {
  fs.writeFileSync(mapFile, buildSearchMap());
  console.log("written: scripts/search-map.md");
} else {
  const failures = examples.flatMap(([typedText, expectedId]) => {
    const { directMatchId, suggestedQuestionIds, asksForContext } = page.findMatchingQuestions(typedText);
    const answer = asksForContext ? suggestedQuestionIds : directMatchId;
    if (String(answer) === String(expectedId)) return [];
    return [`✗ "${typedText}" should answer "${expectedId}", got ${directMatchId || "suggestions: " + suggestedQuestionIds.join(", ")}`];
  });
  if (!fs.existsSync(mapFile) || fs.readFileSync(mapFile, "utf8") !== buildSearchMap())
    failures.push("✗ scripts/search-map.md is out of date: run node scripts/check-search.js --map");
  if (failures.length) {
    console.error(failures.join("\n"));
    process.exit(1);
  }
  console.log(`ok: ${examples.length} search examples`);
}
