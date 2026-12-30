// Checks the content files in content/ against the rules the page relies on.
// Run from the repository root: node scripts/check-content.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repositoryRoot = path.join(__dirname, "..");
const problems = [];
const report = (message) => problems.push(message);
const isText = (value) => typeof value === "string" && value.trim() !== "";
const isTextPair = (value) => Array.isArray(value) && value.length === 2 && value.every(isText);

// The files in content/ and the <script> tags in index.html must be the same list.
const contentFiles = fs.readdirSync(path.join(repositoryRoot, "content")).filter((name) => name.endsWith(".js")).sort();
const indexHtml = fs.readFileSync(path.join(repositoryRoot, "index.html"), "utf8");
const linkedFiles = [...indexHtml.matchAll(/<script src="content\/([^"]+)"/g)].map((match) => match[1]).sort();
contentFiles.filter((name) => !linkedFiles.includes(name)).forEach((name) => report(`content/${name} has no <script> tag in index.html`));
linkedFiles.filter((name) => !contentFiles.includes(name)).forEach((name) => report(`index.html loads content/${name}, which does not exist`));

const sandbox = { window: {} };
vm.createContext(sandbox);
contentFiles.forEach((name) => vm.runInContext(fs.readFileSync(path.join(repositoryRoot, "content", name), "utf8"), sandbox, { filename: name }));
const topics = sandbox.window.portfolioTopics || [];

const seenTopicIds = new Set();
const seenQuestionIds = new Set();
let questionCount = 0;
topics.forEach((topic) => {
  const where = `topic "${topic.id}"`;
  if (seenTopicIds.has(topic.id)) report(`${where}: id used twice`);
  seenTopicIds.add(topic.id);
  const { project } = topic;
  if (project) {
    if (topic.tab) report(`${where}: a project topic takes its tab label from the project, remove "tab"`);
    if (!isText(project.name)) report(`${where}: project.name missing`);
    if (!isText(project.page) || !project.page.startsWith("https://")) report(`${where}: project.page must be the https address of the project page`);
    if (!isTextPair(project.tagline)) report(`${where}: project.tagline must be [Polish, English]`);
    if (!isTextPair(project.fact)) report(`${where}: project.fact must be [Polish, English]`);
    if (!Array.isArray(project.tags) || !project.tags.length) report(`${where}: project.tags missing`);
    const { card, screenshots } = project;
    if (!card || !fs.existsSync(path.join(repositoryRoot, card.image || "")) || !card.width || !card.height)
      report(`${where}: project.card needs an existing image plus width and height`);
    if (!screenshots || !fs.existsSync(path.join(repositoryRoot, screenshots.folder || "")) || !screenshots.width || !screenshots.height)
      report(`${where}: project.screenshots needs an existing folder plus the usual width and height`);
    if (!topic.questions.length || topic.questions[0].id !== topic.id)
      report(`${where}: the first question must have the id "${topic.id}" (the start-screen card opens it)`);
  } else if (!isTextPair(topic.tab)) report(`${where}: a topic without a project needs tab: [Polish, English]`);

  const chipTexts = new Set();
  topic.questions.forEach((question) => {
    questionCount++;
    const label = `question "${question.id}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(question.id || "")) report(`${label}: id must be lowercase words joined by hyphens`);
    if (seenQuestionIds.has(question.id)) report(`${label}: id used twice`);
    seenQuestionIds.add(question.id);
    if (!isTextPair(question.text)) report(`${label}: text must be [Polish, English]`);
    else if (chipTexts.has(question.text[0])) report(`${label}: another question in "${topic.id}" has the same text`);
    else chipTexts.add(question.text[0]);
    if (typeof question.keywords !== "string") report(`${label}: keywords must be a string (may be empty)`);
    if (!Array.isArray(question.answer) || !question.answer.length) report(`${label}: answer needs at least one block`);
    (question.answer || []).forEach((block, index) => {
      const isKnownBlock =
        isTextPair(block) ||
        block.email === true ||
        block.projectCards === true ||
        isText(block.projectChoice) ||
        (block.video && block.video.length === 4 && block.video.slice(0, 2).every((file) => isText(file) && fs.existsSync(path.join(repositoryRoot, file)))) ||
        (block.link && block.link.length === 3 && block.link.every(isText) && block.link[0].startsWith("https://"));
      if (!isKnownBlock) report(`${label}: answer block ${index + 1} is not a text pair, { link: [https url, Polish, English] }, { email: true }, { video: [file, posterImage, width, height] } with existing files, { projectCards: true } or { projectChoice: "demo" }`);
    });
    if (question.screenshots) {
      if (!project) report(`${label}: screenshots need a topic with a project`);
      else
        question.screenshots.forEach(([fileName, polishCaption, englishCaption], index) => {
          if (!fs.existsSync(path.join(repositoryRoot, project.screenshots.folder, fileName || "")))
            report(`${label}: screenshot ${index + 1} (${fileName}) is not in ${project.screenshots.folder}/`);
          if (!isText(polishCaption) || !isText(englishCaption)) report(`${label}: screenshot ${index + 1} needs a Polish and an English caption`);
        });
    }
  });
});

// Every project needs the question that a { projectChoice } card opens.
topics.flatMap((topic) => topic.questions).forEach((question) =>
  (question.answer || []).filter((block) => block.projectChoice).forEach(({ projectChoice }) =>
    topics.filter((topic) => topic.project && !seenQuestionIds.has(`${topic.id}-${projectChoice}`))
      .forEach((topic) => report(`question "${question.id}": project "${topic.id}" has no question "${topic.id}-${projectChoice}"`))));

// The "github" answer lists the repositories by hand: each project's, as linked from its README question.
const questions = topics.flatMap((topic) => topic.questions);
const repositoryOf = (link) => (link.match(/^https:\/\/github\.com\/[^/]+\/[^/]+/) || [])[0];
const linkedRepositories = (questionId) =>
  (questions.find((question) => question.id === questionId)?.answer || []).map((block) => block.link && repositoryOf(block.link[0])).filter(Boolean);
topics.filter((topic) => topic.project).forEach((topic) => {
  const [repository] = linkedRepositories(`${topic.id}-readme`);
  if (!repository) report(`project "${topic.id}": question "${topic.id}-readme" needs a link to the repository`);
  else if (!linkedRepositories("github").includes(repository))
    report(`question "github": no link to ${repository} (project "${topic.id}")`);
});

if (problems.length) {
  console.error(problems.map((problem) => "✗ " + problem).join("\n"));
  process.exit(1);
}
console.log(`ok: ${topics.length} topics, ${questionCount} questions`);
