(window.portfolioTopics = window.portfolioTopics || []).push({
  id: "compass",
  project: {
    name: "Compass",
    tagline: ["odpowiada z Twoich notatek", "answers from your notes"],
    fact: [
      "Osobista baza wiedzy z AI, która trzyma wszystkie Twoje notatki w jednym miejscu",
      "An AI-powered personal knowledge base that keeps all your notes in one place",
    ],
    tags: ["Python", "FastAPI", "SQLite"],
    card: {
      image: "img/cards/compass.webp",
      width: 420,
      height: 282,
    },
    screenshots: {
      folder: "img/compass",
      width: 1280,
      height: 860,
    },
  },
  questions: [
    {
      id: "compass",
      text: ["Co robi Compass?", "What does Compass do?"],
      keywords: "notatki notatnik notes",
      answer: [
        [
          "Pytasz go normalnie, jak człowieka, a on odpowiada z Twoich notatek i pokazuje, z której to wziął.",
          "Ask it the way you would ask a person. It answers from your notes and shows you which one it used.",
        ],
        {
          link: [
            "https://github.com/marwin87/compass",
            "Zajrzyj do kodu",
            "Look at the code",
          ],
        },
      ],
      screenshots: [
        ["chat-with-your-notes.webp", "czat z notatkami", "chat with your notes"],
        ["note-list-and-reader.webp", "lista notatek i podgląd", "note list and reader"],
      ],
    },
    {
      id: "compass-trust",
      text: [
        "Skąd wiem, że nie zmyśla?",
        "How do I know it is not making things up?",
      ],
      keywords: "halucynacje zmysla klamie hallucination accuracy zrodla sources",
      answer: [
        [
          "Nie wierz mu na słowo. Ja też nie wierzę.",
          "Do not take its word for it. I don’t.",
        ],
        [
          "Odpowiada tylko z Twoich notatek, a gdy w nich nie ma odpowiedzi, mówi to zamiast zgadywać.",
          "It answers only from your notes, and when the answer is not there, it says so instead of guessing.",
        ],
        [
          "Przy odpowiedzi jest numer notatki, więc klikasz i sprawdzasz. Jeśli model powoła się na źródło, którego nie ma, serwer usuwa taki cytat.",
          "There is a note number next to the answer, so you can click and check. If the model cites a source that does not exist, the server removes that citation.",
        ],
      ],
      screenshots: [
        [
          "an-answer-with-numbered-sources.webp",
          "odpowiedź z numerami źródeł",
          "an answer with numbered sources",
          {
            width: 504,
            height: 334,
          },
        ],
      ],
    },
    {
      id: "compass-how-it-works",
      text: [
        "Jak działa pod spodem?",
        "How does it work under the hood?",
      ],
      keywords: "architektura dziala rag embeddingi architecture",
      answer: [
        [
          "Tnie notatki na kawałki i szuka na dwa sposoby: po znaczeniu i po słowach. Potem łączy obie listy i daje modelowi tylko najlepsze fragmenty.",
          "It cuts notes into chunks and searches in two ways: by meaning and by words. Then it merges both lists and gives the model only the best excerpts.",
        ],
        [
          "Bez osobnej bazy wektorowej i bez frameworka do RAG. Zwykły Python i SQLite.",
          "No separate vector database and no RAG framework. Plain Python and SQLite.",
        ],
      ],
    },
    {
      id: "compass-no-vector-database",
      text: ["Czemu bez bazy wektorowej?", "Why no vector database?"],
      keywords: "wektor wektorowa baza sqlite embeddings vector",
      answer: [
        [
          "Bo tu nie jest potrzebna. Zwykłe porównanie pytania ze wszystkimi kawałkami wystarcza do około 50 000 kawałków, a to masa notatek jak na jedną osobę.",
          "Because it is not needed here. Simply comparing the question with every chunk is fine up to about 50,000 chunks, and that is a lot of notes for one person.",
        ],
        [
          "Wektory leżą w SQLite, obok notatek. Mniej klocków, mniej rzeczy do zepsucia.",
          "The vectors sit in SQLite, next to the notes. Fewer parts, fewer things to break.",
        ],
      ],
    },
    {
      id: "compass-privacy",
      text: ["Kto widzi moje notatki?", "Who can see my notes?"],
      keywords: "prywatnosc dane privacy private bezpieczenstwo security",
      answer: [
        [
          "Tylko Ty. Compass jest dla jednej osoby, a dostęp do notatek wymaga logowania.",
          "Only you. Compass is built for one person, and access to the notes needs a login.",
        ],
        [
          "Stawiasz go u siebie. Z lokalnym modelem treść notatek nie wychodzi z Twojego komputera.",
          "You host it yourself. With a local model, your note content never leaves your computer.",
        ],
        [
          "Z modelem w chmurze pasujące fragmenty trafiają do dostawcy. Compass mówi o tym wprost w ustawieniach.",
          "With a cloud model, the matching excerpts go to the provider. Compass says so plainly in its settings.",
        ],
      ],
      screenshots: [
        [
          "trash.webp",
          "kosz: AI go nie widzi",
          "the Trash, which AI never sees",
        ],
      ],
    },
    {
      id: "compass-more-features",
      text: ["Co jeszcze potrafi?", "What else can it do?"],
      keywords: "funkcje features nauka study",
      answer: [
        [
          "Przepyta Cię z Twoich własnych notatek. Zamieni PDF, Worda albo zdjęcie w notatki. Streści i przetłumaczy.",
          "It quizzes you on your own notes. It turns a PDF, a Word file or a photo into notes. It summarizes and translates.",
        ],
        [
          "AI jest opcjonalne i domyślnie wyłączone. Bez niego Compass działa jak zwykła aplikacja do notatek, z szybką wyszukiwarką, która wybacza literówki i brak polskich liter.",
          "AI is optional and off by default. Without it, Compass works like a plain notes app, with fast search that forgives typos and missing Polish letters.",
        ],
      ],
      screenshots: [
        [
          "study-mode-with-an-ai-hint.webp",
          "tryb nauki z podpowiedzią AI",
          "study mode with an AI hint",
        ],
        ["summary-above-a-note.webp", "streszczenie nad notatką", "summary above a note"],
        ["related-notes.webp", "powiązane notatki", "related notes"],
        [
          "study-question.webp",
          "pytanie w trybie nauki z wyjaśnieniem",
          "a study-mode question with the explanation",
        ],
        ["translate-pl-en.webp", "tłumaczenie PL↔EN", "translation PL↔EN"],
        [
          "search-forgives-typos.webp",
          "wyszukiwarka wybacza literówki",
          "search forgives typos",
        ],
      ],
    },
    {
      id: "compass-self-hosting",
      text: ["Mogę to uruchomić u siebie?", "Can I run it myself?"],
      keywords: "uruchomic uruchomić instalacja zainstalować docker install run self-host lokalnie uv demo",
      answer: [
        [
          "Tak. Jedno polecenie w Dockerze (<code>docker compose up --build</code>) i działa u Ciebie na komputerze. Możesz też uruchomić go lokalnie przez <code>uv</code>.",
          "Yes. One Docker command (<code>docker compose up --build</code>) and it runs on your machine. You can also run it locally with <code>uv</code>.",
        ],
        [
          "Są 54 przykładowe notatki do wczytania, więc od razu masz co przeglądać. Aplikacja nie wystartuje bez hasła i klucza sesji, więc nie stoi otwarta.",
          "There are 54 sample notes to load, so you have something to browse right away. The app will not start without a password and a session key, so it never runs unprotected.",
        ],
      ],
    },
    {
      id: "compass-models",
      text: ["Jakiego modelu używa?", "Which model does it use?"],
      keywords: "model modele llm openrouter ollama lm studio klucz key api lokalny local embedding",
      answer: [
        [
          "Dowolnego, który mówi językiem API OpenAI: przez OpenRouter albo z własnego serwera, jak Ollama czy LM Studio. Osobno wybierasz model do tekstu, do szukania po znaczeniu i do obrazów.",
          "Any model that speaks the OpenAI API: through OpenRouter or from your own server, like Ollama or LM Studio. You pick one model for text, one for search by meaning and one for images.",
        ],
        [
          "Klucz API jest tylko w środowisku serwera. Nie ma go w ustawieniach ani w odpowiedziach API.",
          "The API key lives only in the server’s environment. It is not in the settings or in any API response.",
        ],
      ],
      screenshots: [
        ["ai-settings.webp", "ustawienia funkcji AI", "AI feature settings"],
      ],
    },
    {
      id: "compass-testing",
      text: ["Jak go testujesz?", "How do you test it?"],
      keywords: "testy testowanie test tests coverage pokrycie ruff mypy playwright ci",
      answer: [
        [
          "Testy mają próg 80% pokrycia kodu: poniżej niego CI nie przechodzi. Do tego <code>ruff</code> pilnuje stylu, a <code>mypy</code> typów.",
          "The tests have an 80% coverage threshold: below it, CI fails. On top of that, <code>ruff</code> checks the style and <code>mypy</code> the types.",
        ],
        [
          "Główne ścieżki sprawdzają też testy w przeglądarce (Playwright). Uruchamiam je lokalnie, nie w CI.",
          "The main flows also have browser tests (Playwright). I run them locally, not in CI.",
        ],
      ],
    },
    {
      id: "compass-project-status",
      text: [
        "Na jakim etapie jest projekt?",
        "How far along is it?",
      ],
      keywords: "etap status stan development rozwoj rozwój roadmap plan gotowy ready",
      answer: [
        [
          "Na wczesnym. README mówi to wprost: early development.",
          "An early one. The README says so plainly: early development.",
        ],
        [
          "Działa już czat ze źródłami, tryb nauki, import plików, kosz i eksport danych. Plan dalszych prac jest w repozytorium.",
          "Already working: chat with sources, study mode, file import, the Trash and data export. The plan for what comes next is in the repository.",
        ],
      ],
    },
    {
      id: "compass-screenshots",
      text: ["Pokaż mi zrzuty ekranu", "Show me the screenshots"],
      keywords: "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda compass",
      answer: [
        [
          "Wszystkie 17 z README. Przewijaj palcem albo strzałkami.",
          "All 17 from the README. Swipe or use the arrows.",
        ],
      ],
      screenshots: [
        ["chat-with-your-notes.webp", "czat z notatkami", "chat with your notes"],
        ["note-list-and-reader.webp", "lista notatek i podgląd", "note list and reader"],
        ["manage-conversations.webp", "zarządzanie rozmowami", "managing conversations"],
        ["related-notes.webp", "powiązane notatki", "related notes"],
        [
          "trash.webp",
          "kosz, którego AI nie widzi",
          "the Trash, which AI never sees",
        ],
        ["summary-above-a-note.webp", "streszczenie nad notatką", "summary above a note"],
        [
          "study-overview.webp",
          "tryb nauki: przegląd kategorii",
          "study mode: categories overview",
        ],
        [
          "study-question.webp",
          "pytanie w trybie nauki z wyjaśnieniem",
          "a study-mode question with the explanation",
        ],
        [
          "study-mode-with-an-ai-hint.webp",
          "tryb nauki z podpowiedzią AI",
          "study mode with an AI hint",
        ],
        [
          "study-source-note.webp",
          "notatka źródłowa obok pytania",
          "the source note beside the question",
        ],
        [
          "study-ask-ai.webp",
          "pytanie do AI o odpowiedź",
          "asking the AI about an answer",
        ],
        ["translate-pl-en.webp", "tłumaczenie PL↔EN", "translation PL↔EN"],
        [
          "search-forgives-typos.webp",
          "wyszukiwarka wybacza literówki",
          "search forgives typos",
        ],
        [
          "markdown-editor.webp",
          "edytor Markdown z podglądem",
          "Markdown editor with preview",
        ],
        ["settings.webp", "ustawienia", "settings"],
        ["ai-settings.webp", "ustawienia funkcji AI", "AI feature settings"],
        ["keyboard-shortcuts.webp", "skróty klawiaturowe", "keyboard shortcuts"],
      ],
    },
    {
      id: "compass-readme",
      text: ["Pokaż README Compass", "Show the Compass README"],
      keywords: "readme dokumentacja documentation docs instrukcja compass",
      answer: [
        [
          "W repozytorium. Znajdziesz tam, jak działa AI (z diagramem), konfigurację, uruchomienie w Dockerze i testy.",
          "In the repository. It covers how the AI works (with a diagram), configuration, running it in Docker and the tests.",
        ],
        {
          link: [
            "https://github.com/marwin87/compass/blob/main/README.md",
            "Otwórz README",
            "Open the README",
          ],
        },
      ],
    },
  ],
});
