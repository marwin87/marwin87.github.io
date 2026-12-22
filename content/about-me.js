(window.portfolioTopics = window.portfolioTopics || []).push({
  id: "about-me",
  tab: ["O mnie", "About me"],
  questions: [
    {
      id: "built",
      text: ["Co zbudowałeś?", "What have you built?"],
      keywords: "projekt aplikacja stworzyl zrobil portfolio project app made created",
      answer: [
        [
          "Trzy rzeczy, każda na inny ból głowy. Wybierz, która Cię ciekawi:",
          "Three things, each for a different headache. Pick the one you like:",
        ],
        { projectCards: true },
      ],
    },
    {
      id: "who",
      text: ["Kim jesteś?", "Who are you?"],
      keywords: "ty kim czlowiek developer programista inzynier engineer mariusz doswiadczenie experience",
      answer: [
        [
          "Mariusz. Ponad 10 lat robiłem duże systemy, głównie w Javie. Teraz buduję aplikacje z AI w Pythonie i widać, że mnie wciągnęło.",
          "Mariusz. I spent over 10 years on large systems, mostly in Java. Now I build AI applications in Python, and as you can see, I am hooked.",
        ],
      ],
    },
    {
      id: "stack",
      text: ["W czym to piszesz?", "What do you build with?"],
      keywords: "technologia technologie jezyk framework typescript python react narzedzia tech tools language",
      answer: [
        [
          "Backend: Python i FastAPI. Agenci (AgenticHire): LangGraph. Interfejs: Next.js i TypeScript w AgenticHire i Olibilo, zwykły JavaScript w Compass. Baza: SQLite w Compass i Olibilo, PostgreSQL z pgvector w AgenticHire. Wszystko odpalasz Dockerem.",
          "Backend: Python and FastAPI. Agents (AgenticHire): LangGraph. Interface: Next.js and TypeScript in AgenticHire and Olibilo, plain JavaScript in Compass. Database: SQLite in Compass and Olibilo, PostgreSQL with pgvector in AgenticHire. It all runs with Docker.",
        ],
        {
          link: [
            "https://github.com/marwin87/",
            "Wszystko jest na GitHubie",
            "It is all on GitHub",
          ],
        },
      ],
    },
    {
      id: "tests",
      text: ["Testujesz to, co piszesz?", "Do you test what you write?"],
      keywords: "testy testowanie jakosc quality tdd e2e playwright",
      answer: [
        [
          "Tak, i to nie na słowo honoru. W każdym z trzech projektów testy muszą pokryć co najmniej 80% kodu backendu. Inaczej nie przechodzą.",
          "Yes, and you don’t have to take my word for it. In all three projects the tests must cover at least 80% of the backend code. Otherwise they fail.",
        ],
      ],
    },
    {
      id: "aicode",
      text: ["Piszesz kod z AI?", "Do you code with AI?"],
      keywords: "ai sztuczna inteligencja copilot cursor claude llm chatgpt model",
      answer: [
        [
          "Tak, i nie robię z tego tajemnicy. W każdym repo leży plik AGENTS.md z zasadami, których AI ma się trzymać.",
          "Yes, and I make no secret of it. Every repo has an AGENTS.md file with the rules the AI has to follow.",
        ],
      ],
    },
    {
      id: "mail",
      text: ["Mam dla Ciebie temat", "I have something for you"],
      keywords: "kontakt mail email wspolpraca zlecenie contact collaboration offer",
      answer: [
        [
          "Lubię takie wiadomości. Pisz:",
          "My favourite kind of message. Write to me:",
        ],
        { email: true },
      ],
    },
    {
      id: "work",
      text: ["Szukasz pracy?", "Are you looking for a job?"],
      keywords: "praca etat zatrudnienie hire hiring freelance rekrutacja job available dostepny",
      answer: [
        [
          "Tak. Najchętniej przy AI, które rozwiązuje czyjś prawdziwy problem. Napisz, co budujecie:",
          "Yes. Ideally on AI that solves somebody’s real problem. Tell me what you are building:",
        ],
        { email: true },
      ],
    },
    {
      id: "bot",
      text: ["Jesteś botem?", "Are you a bot?"],
      keywords: "bot czlowiek human real prawdziwy",
      answer: [
        [
          "Nie. Klikasz pytanie i dostajesz gotową odpowiedź, więc żadnych halucynacji. A gdy wpiszesz własne, odpiszę Ci mailem.",
          "No. You click a question and get a ready-made answer, so no hallucinations. If you type your own, I will reply by email.",
        ],
      ],
    },
    {
      id: "why",
      text: [
        "Czemu czat, a nie portfolio?",
        "Why a chat, not a portfolio?",
      ],
      keywords: "czat chat portfolio strona website",
      answer: [
        [
          "Bo portfolio się przewija, a z czatem się rozmawia. Tu wybierasz to, co Cię ciekawi, a resztę pomijasz.",
          "Because people scroll through portfolios but talk to a chat. Here you pick what interests you and skip the rest.",
        ],
      ],
    },
  ],
});
