(window.portfolioTopics = window.portfolioTopics || []).push({
  id: "agentichire",
  project: {
    name: "AgenticHire AI",
    page: "https://marwin87.github.io/agentic-hire-ai/",
    tagline: ["agenci od ofert pracy", "agents that hunt for jobs"],
    fact: [
      "Agenci szukają ofert i w skali <b class=\"no-wrap\">0–100%</b> oceniają, jak pasują do CV. Wygasłe odpadają",
      "Agents search for jobs and score from <b class=\"no-wrap\">0–100%</b> how well they match your CV. Expired ones are dropped",
    ],
    tags: ["LangGraph", "FastAPI", "PostgreSQL"],
    card: {
      image: "img/cards/agentichire.webp",
      width: 420,
      height: 220,
    },
    shortName: "AgenticHire",
    screenshots: {
      folder: "img/agentichire",
      width: 1208,
      height: 1000,
    },
  },
  questions: [
    {
      id: "agentichire",
      text: ["Co robi AgenticHire?", "What does AgenticHire do?"],
      keywords: "agent agenci oferty praca job jobs scout",
      answer: [
        [
          "To zespół agentów AI, który szuka ofert pracy i sprawdza, czy pasują do Twojego CV.",
          "It is a team of AI agents that looks for jobs and checks whether they match your CV.",
        ],
        [
          "Każdy ma swoje zadanie: Scout szuka ofert, walidacja odrzuca wygasłe i te bez opisu, Orchestrator ocenia dopasowanie, a Tailor krótko ocenia każdą ofertę, która przeszła próg.",
          "Each has its own job: Scout searches, a validation step drops expired postings and ones without a description, the Orchestrator scores the match, and the Tailor briefly evaluates each job that passes the threshold.",
        ],
        {
          link: [
            "https://github.com/marwin87/agentic-hire-ai",
            "Zajrzyj do kodu",
            "Look at the code",
          ],
        },
        {
          link: [
            "https://marwin87.github.io/agentic-hire-ai/",
            "Strona projektu",
            "Project page",
          ],
        },
      ],
      screenshots: [
        ["agents.webp", "agenci przy pracy", "agents at work"],
        ["search.webp", "ekran szukania", "search screen"],
      ],
    },
    {
      id: "agentichire-demo",
      text: ["Pokaż demo · AgenticHire", "Show the demo · AgenticHire"],
      keywords: "demo video wideo film nagranie strona projektu project page recording agentichire agentic",
      answer: [
        [
          "Krótkie nagranie pokazuje aplikację w działaniu. Więcej o tym, jak jest zbudowana, znajdziesz na stronie projektu.",
          "A short recording shows the app in action. You will find more about how it is built on the project page.",
        ],
        { video: ["video/agentic-hire-ai-demo.mp4", "img/agentichire/agents.webp", 1280, 1080] },
        {
          link: [
            "https://marwin87.github.io/agentic-hire-ai/",
            "Strona projektu",
            "Project page",
          ],
        },
      ],
    },
    {
      id: "agentichire-search",
      text: ["Jak wygląda szukanie?", "What is a search like?"],
      keywords: "szukanie wyszukiwanie formularz kroki preferencje prog agent zatrzymac search form steps preferences stop",
      answer: [
        [
          "Formularz ma trzy kroki: CV, preferencje i próg dopasowania. Widać, który agent właśnie pracuje i nad czym, a wyszukiwanie można zatrzymać.",
          "The form has three steps: your CV, your preferences and how selective to be. You can see which agent is working and on what, and you can stop the search.",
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
          "Czyta Twoje CV, wybiera to, co ważne przy danej ofercie, i wystawia ocenę od 0 do 100% z uzasadnieniem.",
          "It reads your CV, picks what matters for a given job and gives a score from 0 to 100% with a reason.",
        ],
        [
          "W wynikach widać pasujące i brakujące umiejętności oraz werdykt, czy warto.",
          "The results show the matching and missing skills and a verdict on whether it is worth it.",
        ],
        [
          "Minimalną ocenę ustawiasz po swojemu, a słabsze oferty odpadają.",
          "You set the minimum score, and weaker jobs are dropped.",
        ],
      ],
    },
    {
      id: "agentichire-job-portals",
      text: ["Gdzie szuka ofert?", "Where does it look for jobs?"],
      keywords: "portale portal pracuj nofluffjobs justjoin zrodla skad oferty job boards sources",
      answer: [
        [
          "Na pracuj.pl, NoFluffJobs i JustJoin. Z Twoich kryteriów i CV układa zapytanie i korzysta z filtrów każdego portalu.",
          "On pracuj.pl, NoFluffJobs and JustJoin. It turns your criteria and CV into a search query and uses each portal’s own filters.",
        ],
        [
          "Tytuł, firmę i opis czyta prosto ze strony oferty. Żaden model ich nie pisze.",
          "The title, company and description are read straight from the offer page. No model writes them.",
        ],
      ],
    },
    {
      id: "agentichire-mistakes",
      text: ["A co, jeśli się pomyli?", "What if it gets it wrong?"],
      keywords: "blad mylic pomyli error wrong",
      answer: [
        [
          "Może się zdarzyć, to w końcu AI. Dlatego każda ocena ma uzasadnienie i link do ogłoszenia, a decyzja o aplikowaniu należy do Ciebie.",
          "It can happen, it is AI after all. That is why every score comes with a reason and a link to the posting, and you decide whether to apply.",
        ],
      ],
    },
    {
      id: "agentichire-cv-reading",
      text: ["Jak czyta moje CV?", "How does it read my CV?"],
      keywords: "baza bazy baze bazie database cv resume zyciorys życiorys pdf docx word plik czyta czytanie wizja vision ocr wektory pgvector",
      answer: [
        [
          "Zwykłe wyciąganie tekstu z PDF-a łatwo zawodzi, dlatego strony są zamieniane na obrazy, a model AI odczytuje z nich tekst. Potem tekst jest dzielony na fragmenty i zapisywany jako wektory w PostgreSQL (pgvector).",
          "Plain text extraction from a PDF breaks easily, so the pages are turned into images and an AI model reads the text from them. The text is then split into chunks and stored as vectors in PostgreSQL (pgvector).",
        ],
        [
          "Czyta też pliki Word (<code>.docx</code>), prosto z dokumentu, bez zamiany na obrazy. Starszego formatu <code>.doc</code> nie obsługuje.",
          "It reads Word files (<code>.docx</code>) too, straight from the document, without turning them into images. The older <code>.doc</code> format is not supported.",
        ],
      ],
    },
    {
      id: "agentichire-requirements",
      text: [
        "Co muszę mieć, żeby to uruchomić?",
        "What do I need to run it?",
      ],
      keywords: "uruchomic uruchomić instalacja zainstalowac docker wymagania ollama openrouter klucz jwt install run requirements",
      answer: [
        [
          "Zainstalowane modele Ollama i sekret JWT do logowania. Klucz do OpenRouter przydaje się tylko wtedy, gdy wybierasz modele w chmurze.",
          "Installed Ollama models and a JWT secret for sign-in. An OpenRouter key is only needed if you choose cloud models.",
        ],
        [
          "Resztę załatwia <code>docker compose up</code>: uruchamia bazę, API i interfejs, a aplikacja działa pod <code>localhost:3000</code>. Bez Dockera potrzebujesz Pythona 3.13, Node.js 24, PostgreSQL 17 z pgvector, <code>uv</code> i przeglądarki Chromium z Playwrighta (dla pracuj.pl).",
          "The rest is handled by <code>docker compose up</code>: it starts the database, the API and the interface, and the app is then at <code>localhost:3000</code>. Without Docker you need Python 3.13, Node.js 24, PostgreSQL 17 with pgvector, <code>uv</code> and Playwright’s Chromium browser (for pracuj.pl).",
        ],
      ],
    },
    {
      id: "agentichire-privacy",
      text: ["Dokąd trafia moje CV?", "Where does my CV go?"],
      keywords: "prywatnosc prywatność dane cv trafia openrouter ollama lokalnie local model wysyla wysyła privacy data bezpieczenstwo bezpieczne bezpiecznie security secure safe safety",
      answer: [
        [
          "Domyślnie zostaje u Ciebie: modele działają lokalnie przez Ollama, więc CV jest czytane i dopasowywane na Twoim sprzęcie. Portale z ofertami dostają tylko zapytanie (stanowisko, poziom, miasto, praca zdalna), nie CV.",
          "By default it stays with you: the models run locally through Ollama, so your CV is read and matched on your own machine. The job portals only get the search query (job title, seniority, city, remote), not your CV.",
        ],
        [
          "OpenRouter to płatna opcja: wtedy CV i preferencje trafiają do zewnętrznych modeli, a aplikacja przed tym ostrzega.",
          "OpenRouter is a paid option: then your CV and preferences go to external models, and the app warns you about it.",
        ],
      ],
    },
    {
      id: "agentichire-screenshots",
      text: ["Pokaż mi zrzuty ekranu", "Show me the screenshots"],
      keywords: "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda agentichire agentic",
      answer: [
        [
          "Na ekranie dotykowym przesuwaj palcem, a na komputerze klikaj strzałki.",
          "Swipe on a touch screen, or click the arrows on a computer.",
        ],
      ],
      screenshots: [
        ["search.webp", "ekran szukania: zespół agentów i trzy kroki", "search screen: the agent team and the three steps"],
        ["agents.webp", "szukanie w toku", "a search in progress"],
        ["results.webp", "wyniki z oceną dopasowania", "results with match scores"],
        ["jobs.webp", "historia ofert", "job history"],
        ["theme-light.webp", "jasny motyw", "light theme"],
        ["theme-dark.webp", "ciemny motyw", "dark theme"],
      ],
    },
    {
      id: "agentichire-readme",
      text: ["Pokaż README · AgenticHire", "Show the README · AgenticHire"],
      keywords: "readme dokumentacja documentation docs instrukcja agentichire agentic github repo",
      answer: [
        [
          "Jasne. Zajrzyj, jeśli chcesz wiedzieć, jak to jest zbudowane albo jak to uruchomić w Dockerze.",
          "Sure. Have a look if you want to know how it is built or how to run it in Docker.",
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
