(window.portfolioTopics = window.portfolioTopics || []).push({
  id: "agentichire",
  project: {
    name: "AgenticHire AI",
    tagline: ["agenci od ofert pracy", "agents that hunt for jobs"],
    fact: [
      "Agenci szukają ofert i oceniają dopasowanie do CV w skali <b class=\"no-wrap\">0–100%</b>, a walidacja odrzuca wygasłe",
      "Agents search for jobs and score the match to your CV from <b class=\"no-wrap\">0–100%</b>, while a validation step drops expired ones",
    ],
    tags: ["LangGraph", "FastAPI", "PostgreSQL"],
    card: {
      image: "img/cards/agentichire.webp",
      width: 420,
      height: 280,
    },
    shortName: "AgenticHire",
    screenshots: {
      folder: "img/agentichire",
      width: 1280,
      height: 853,
    },
  },
  questions: [
    {
      id: "agentichire",
      text: ["Co robi AgenticHire?", "What does AgenticHire do?"],
      keywords: "agent agenci oferty praca job jobs scout",
      answer: [
        [
          "To cały zespół agentów, który szuka ofert pracy.",
          "It is a whole team of agents that hunts for jobs.",
        ],
        [
          "Scout szuka ofert, walidacja odrzuca wygasłe, Orchestrator ocenia dopasowanie do CV, a Tailor pisze krótkie podsumowanie każdej oferty.",
          "Scout searches for jobs, a validation step throws out expired postings, the Orchestrator scores the match with your CV, and the Tailor writes a short summary of each job.",
        ],
        {
          link: [
            "https://github.com/marwin87/agentic-hire-ai",
            "Zajrzyj do kodu",
            "Look at the code",
          ],
        },
      ],
      screenshots: [
        [
          "agents-at-work.webp",
          "agenci przy pracy",
          "agents at work",
          {
            width: 1270,
            height: 853,
          },
        ],
        [
          "start-screen.webp",
          "ekran startowy",
          "start screen",
          {
            width: 1280,
            height: 860,
          },
        ],
      ],
    },
    {
      id: "agentichire-job-matching",
      text: [
        "Skąd wie, że oferta pasuje?",
        "How does it know a job fits?",
      ],
      keywords: "oferta dopasowanie cv match",
      answer: [
        [
          "Czyta Twoje CV, wyciąga z niego fragmenty ważne dla danej oferty i wystawia ocenę od 0 do 100% z uzasadnieniem.",
          "It reads your CV, picks the parts that matter for a given job and gives a score from 0 to 100% with a reason.",
        ],
        [
          "Próg ustawiasz po swojemu. Wszystko poniżej odpada.",
          "You set the threshold. Everything below it is out.",
        ],
      ],
    },
    {
      id: "agentichire-no-results",
      text: ["A jak nic nie znajdzie?", "What if it finds nothing?"],
      keywords: "nic petla",
      answer: [
        [
          "Szuka dalej i pomija oferty, które już widział. Po kilku próbach kończy, żeby nie krążyć w kółko i nie palić Twoich pieniędzy na model.",
          "It keeps looking and skips the jobs it has already seen. After a few attempts it stops, so it does not run in circles and burn your money on the model.",
        ],
      ],
    },
    {
      id: "agentichire-mistakes",
      text: ["A jak się pomyli?", "What if it gets it wrong?"],
      keywords: "blad mylic pomyli error wrong",
      answer: [
        [
          "Zdarza się, to dalej AI. Dlatego każda ocena ma uzasadnienie i link do ogłoszenia, a to, czy aplikować, i tak decydujesz Ty.",
          "It happens, it is still AI. That is why every score comes with a reason and a link to the posting, and whether to apply is still your decision.",
        ],
      ],
    },
    {
      id: "agentichire-cv-reading",
      text: ["Jak czyta moje CV?", "How does it read my CV?"],
      keywords: "cv resume zyciorys życiorys pdf docx word plik czyta czytanie wizja vision ocr wektory pgvector",
      answer: [
        [
          "Nie wyciąga tekstu z PDF-a na siłę, bo to kruche. Zamienia strony na obrazy, a model wizyjny czyta je i oddaje czysty tekst. Potem tekst jest dzielony na fragmenty i zapisywany jako wektory w PostgreSQL (pgvector).",
          "It does not pull text out of the PDF by force, because that is fragile. It turns the pages into images, and a vision model reads them and returns clean text. The text is then split into chunks and stored as vectors in PostgreSQL (pgvector).",
        ],
        [
          "Działa też z plikami Word (<code>.docx</code>): tam tekst i nagłówki czyta wprost z dokumentu, bez kroku z obrazami. Starego formatu <code>.doc</code> nie obsługuje.",
          "It also works with Word files (<code>.docx</code>): there it reads the text and headings straight from the document, with no image step. The old <code>.doc</code> format is not supported.",
        ],
      ],
    },
    {
      id: "agentichire-requirements",
      text: [
        "Co muszę mieć, żeby to uruchomić?",
        "What do I need to run it?",
      ],
      keywords: "uruchomic uruchomić instalacja zainstalowac docker wymagania openrouter oriosearch klucz jwt install run requirements",
      answer: [
        [
          "Trzy rzeczy: klucz do OpenRouter (dostęp do modeli), działający lokalnie OrioSearch na porcie 8000 (wyszukiwanie ofert) i sekret JWT do logowania.",
          "Three things: an OpenRouter key (access to the models), OrioSearch running locally on port 8000 (job search) and a JWT secret for sign-in.",
        ],
        [
          "Resztę załatwia <code>docker compose up</code>: stawia bazę, API i interfejs, a aplikacja jest wtedy pod <code>localhost:3000</code>. Bez Dockera potrzebujesz Pythona 3.13, Node.js 20, PostgreSQL 17 z pgvector i <code>uv</code>.",
          "The rest is handled by <code>docker compose up</code>: it starts the database, the API and the interface, and the app is then at <code>localhost:3000</code>. Without Docker you need Python 3.13, Node.js 20, PostgreSQL 17 with pgvector and <code>uv</code>.",
        ],
      ],
    },
    {
      id: "agentichire-privacy",
      text: ["Dokąd trafia moje CV?", "Where does my CV go?"],
      keywords: "prywatnosc prywatność dane cv trafia openrouter model wysyla wysyła privacy data",
      answer: [
        [
          "Do modeli przez OpenRouter. Strona CV w PDF-ie jest czytana modelem wizyjnym, więc trafia tam jako obraz, a przy ocenie ofert do modelu idą pasujące fragmenty CV.",
          "To models through OpenRouter. A PDF CV is read by a vision model, so each page goes there as an image, and when jobs are scored the matching parts of the CV are sent to the model.",
        ],
        [
          "Same pliki i wektory zostają w Twojej bazie PostgreSQL, bo aplikację stawiasz u siebie.",
          "The files and the vectors themselves stay in your PostgreSQL database, because you run the app yourself.",
        ],
      ],
    },
    {
      id: "agentichire-screenshots",
      text: ["Pokaż mi zrzuty ekranu", "Show me the screenshots"],
      keywords: "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda agentichire agentic",
      answer: [
        [
          "Wszystkie 5 z README. Przewijaj palcem, jeśli oglądasz na ekranie dotykowym, albo strzałkami.",
          "All 5 from the README. Swipe if you are on a touch screen, or use the arrows.",
        ],
      ],
      screenshots: [
        [
          "preview-start.webp",
          "ekran startowy: CV i opis roli",
          "start screen: CV and role description",
        ],
        ["preview-my-jobs.webp", "znalezione oferty", "discovered jobs"],
        ["preview-results-cyber.webp", "wyniki w motywie cyber", "results in the cyber theme"],
        ["preview-results-dark.webp", "wyniki w ciemnym motywie", "results in the dark theme"],
        ["preview-results-light.webp", "wyniki w jasnym motywie", "results in the light theme"],
      ],
    },
    {
      id: "agentichire-readme",
      text: ["Pokaż README · AgenticHire", "Show the README · AgenticHire"],
      keywords: "readme dokumentacja documentation docs instrukcja agentichire agentic",
      answer: [
        [
          "W repozytorium. Znajdziesz tam stack, architekturę, strukturę projektu i uruchomienie w Dockerze.",
          "In the repository. It covers the stack, the architecture, the project structure and running it in Docker.",
        ],
        {
          link: [
            "https://github.com/marwin87/agentic-hire-ai/blob/master/README.md",
            "Otwórz README",
            "Open the README",
          ],
        },
      ],
    },
  ],
});
