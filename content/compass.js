(window.portfolioTopics = window.portfolioTopics || []).push({
  id: "compass",
  project: {
    name: "Compass",
    page: "https://marwin87.github.io/compass/",
    tagline: ["odpowiada z Twoich notatek", "answers from your notes"],
    fact: [
      "Wszystkie Twoje notatki w jednym miejscu, z AI, które z nich odpowiada",
      "All your notes in one place, with AI that answers from them",
    ],
    tags: ["Python", "FastAPI", "SQLite"],
    card: {
      image: "img/cards/compass.webp",
      width: 420,
      height: 220,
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
          "Pytasz zwyczajnie, tak jak drugą osobę, a Compass odpowiada na podstawie Twoich notatek i pokazuje, z której skorzystał.",
          "Ask it the way you would ask a person. It answers from your notes and shows you which one it used.",
        ],
        {
          link: [
            "https://github.com/marwin87/compass",
            "Zajrzyj do kodu",
            "Look at the code",
          ],
        },
        {
          link: [
            "https://marwin87.github.io/compass/",
            "Strona projektu",
            "Project page",
          ],
        },
      ],
      screenshots: [
        ["chat-with-your-notes.webp", "czat z notatkami", "chat with your notes"],
        ["note-list-and-reader.webp", "lista notatek i podgląd", "note list and reader"],
      ],
    },
    {
      id: "compass-demo",
      text: ["Pokaż demo · Compass", "Show the demo · Compass"],
      keywords: "demo video wideo film nagranie strona projektu project page recording compass",
      answer: [
        [
          "Krótkie nagranie pokazuje aplikację w działaniu. Więcej o niej znajdziesz na stronie projektu.",
          "A short recording shows the app in action. You will find more about it on the project page.",
        ],
        { video: ["video/compass-demo.mp4", "img/compass/demo-poster.webp", 1728, 1200] },
        {
          link: [
            "https://marwin87.github.io/compass/",
            "Strona projektu",
            "Project page",
          ],
        },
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
          "Nie musisz wierzyć mu na słowo, łatwo to sprawdzić.",
          "You do not have to take its word for it, it is easy to check.",
        ],
        [
          "Odpowiada tylko na podstawie Twoich notatek, a gdy nie ma w nich odpowiedzi, mówi o tym, zamiast zgadywać.",
          "It answers only from your notes, and when the answer is not there, it says so instead of guessing.",
        ],
        [
          "Przy odpowiedzi jest numer notatki, więc wystarczy kliknąć i sprawdzić. Jeśli model powoła się na źródło, którego nie ma, serwer usuwa taki odnośnik.",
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
        "Jak to działa od środka?",
        "How does it work under the hood?",
      ],
      keywords: "architektura dziala rag embeddingi architecture",
      answer: [
        [
          "Dzieli notatki na fragmenty i przeszukuje je na dwa sposoby: po znaczeniu i po słowach. Potem łączy wyniki i przekazuje modelowi tylko najlepsze fragmenty.",
          "It splits notes into chunks and searches them in two ways: by meaning and by words. Then it merges the results and gives the model only the best excerpts.",
        ],
        [
          "Nie ma tu osobnej bazy wektorowej ani frameworka do RAG, wystarczą Python i SQLite.",
          "There is no separate vector database or RAG framework, just Python and SQLite.",
        ],
      ],
    },
    {
      id: "compass-no-vector-database",
      text: ["Dlaczego bez bazy wektorowej?", "Why no vector database?"],
      keywords: "wektor wektorowa baza sqlite embeddings vector",
      answer: [
        [
          "Przy tej skali nie jest potrzebna. Porównanie pytania z każdym fragmentem wystarcza do około 50 000 fragmentów, a to mnóstwo notatek jak na jedną osobę.",
          "It is not needed at this scale. Simply comparing the question with every chunk is fine up to about 50,000 chunks, and that is a lot of notes for one person.",
        ],
        [
          "Wektory są w SQLite, obok notatek. Im mniej elementów, tym mniej może się zepsuć.",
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
          "Uruchamiasz go u siebie. Z lokalnym modelem treść notatek nie opuszcza Twojego komputera.",
          "You host it yourself. With a local model, your note content never leaves your computer.",
        ],
        [
          "Z modelem w chmurze pasujące fragmenty trafiają do jego dostawcy. Compass mówi o tym wprost w ustawieniach.",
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
          "Potrafi przepytać Cię z Twoich notatek, zamienić PDF, plik Worda albo zdjęcie w notatki, a także je streścić i przetłumaczyć.",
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
          "Możesz wczytać przykładowe notatki i od razu jest co przeglądać. Aplikacja nie uruchomi się bez hasła i klucza sesji, więc nie zostanie bez zabezpieczenia.",
          "You can load sample notes, so you have something to browse right away. The app will not start without a password and a session key, so it never runs unprotected.",
        ],
      ],
    },
    {
      id: "compass-models",
      text: ["Jakiego modelu używa?", "Which model does it use?"],
      keywords: "model modele llm openrouter ollama lm studio klucz key api lokalny local embedding",
      answer: [
        [
          "Dowolnego zgodnego z API OpenAI: przez OpenRouter albo z własnego serwera, np. Ollama czy LM Studio. Osobno wybierasz model do tekstu, do wyszukiwania po znaczeniu i do obrazów. Przy modelu lokalnym można włączyć „myślenie” modelu, ale odpowiedzi są wtedy dużo wolniejsze.",
          "Any model compatible with the OpenAI API: through OpenRouter or from your own server, like Ollama or LM Studio. You pick one model for text, one for search by meaning and one for images. With a local model you can switch model thinking on, but answers are then much slower.",
        ],
        [
          "Klucz API jest przechowywany tylko na serwerze. Nie widać go w ustawieniach ani w odpowiedziach API.",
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
          "Testy muszą pokrywać co najmniej 80% kodu, inaczej CI nie przechodzi. Do tego <code>ruff</code> pilnuje stylu, a <code>mypy</code> typów.",
          "Tests must cover at least 80% of the code, or CI fails. On top of that, <code>ruff</code> checks the style and <code>mypy</code> the types.",
        ],
        [
          "Najważniejsze funkcje sprawdzam też testami w przeglądarce (Playwright). Uruchamiam je lokalnie, nie w CI.",
          "The main flows also have browser tests (Playwright). I run them locally, not in CI.",
        ],
      ],
    },
    {
      id: "compass-project-status",
      text: [
        "Co już działa?",
        "What already works?",
      ],
      keywords: "etap status stan development rozwoj rozwój roadmap plan gotowy ready",
      answer: [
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
          "Na ekranie dotykowym przesuwaj palcem, a na komputerze klikaj strzałki.",
          "Swipe on a touch screen, or click the arrows on a computer.",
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
        ["ai-import.webp", "notatki z pliku, do zatwierdzenia", "notes from a file, waiting for your approval"],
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
      text: ["Pokaż README · Compass", "Show the README · Compass"],
      keywords: "readme dokumentacja documentation docs instrukcja compass github repo",
      answer: [
        [
          "Jasne. Zajrzyj, jeśli chcesz wiedzieć, jak działa w nim AI albo jak go uruchomić w Dockerze.",
          "Sure. Have a look if you want to know how the AI works in it or how to run it in Docker.",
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
