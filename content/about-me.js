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
          "Kilka projektów, każdy rozwiązuje inny problem. Który Cię ciekawi?",
          "A few projects, each solving a different problem. Which one interests you?",
        ],
        { projectCards: true },
      ],
    },
    {
      id: "demos",
      onlyTyped: true,
      text: ["Pokaż dema projektów", "Show me the project demos"],
      keywords: "demo dema demos video videos wideo film filmy nagranie nagrania recording",
      answer: [
        ["Który projekt chcesz zobaczyć?", "Which project would you like to see?"],
        { projectChoice: "demo" },
      ],
    },
    {
      id: "screenshots",
      onlyTyped: true,
      text: ["Pokaż zrzuty ekranu projektów", "Show me the project screenshots"],
      keywords: "screenshot screenshots zrzut zrzuty ekran ekranu galeria gallery",
      answer: [
        ["Który projekt chcesz zobaczyć?", "Which project would you like to see?"],
        { projectChoice: "screenshots" },
      ],
    },
    {
      id: "readmes",
      onlyTyped: true,
      text: ["Pokaż README projektów", "Show me the project READMEs"],
      keywords: "readme dokumentacja documentation",
      answer: [
        ["Który projekt chcesz zobaczyć?", "Which project would you like to see?"],
        { projectChoice: "readme" },
      ],
    },
    {
      id: "github",
      onlyTyped: true,
      text: ["Gdzie jest kod?", "Where is the code?"],
      keywords: "github git repo repos repozytorium repozytoria repository repositories kod code zrodla source",
      answer: [
        ["Cały kod jest na GitHubie:", "All the code is on GitHub:"],
        { link: ["https://github.com/marwin87/compass", "Compass", "Compass"] },
        { link: ["https://github.com/marwin87/agentic-hire-ai", "AgenticHire AI", "AgenticHire AI"] },
        { link: ["https://github.com/marwin87/olibilo", "Olibilo", "Olibilo"] },
        { link: ["https://github.com/marwin87/", "Mój profil na GitHubie", "My GitHub profile"] },
      ],
    },
    {
      id: "who",
      text: ["Kim jesteś?", "Who are you?"],
      keywords: "ty kim czlowiek developer programista inzynier engineer mariusz doswiadczenie experience",
      answer: [
        [
          "Mam na imię Mariusz. Przez ponad 10 lat tworzyłem duże systemy, głównie w Javie. Teraz buduję aplikacje z AI w Pythonie i mocno mnie to wciągnęło.",
          "I am Mariusz. I spent over 10 years building large systems, mostly in Java. Now I build AI applications in Python, and I am hooked.",
        ],
      ],
    },
    {
      id: "stack",
      text: ["W czym to piszesz?", "What do you build with?"],
      keywords: "baza bazy baze bazie database technologia technologie jezyk framework typescript python react narzedzia tech tools language",
      answer: [
        [
          "Backend piszę w Pythonie i FastAPI, a agentów w AgenticHire w LangGraph. Interfejs w AgenticHire i Olibilo to Next.js i TypeScript, a w Compass zwykły JavaScript. Dane trzymam w SQLite (Compass i Olibilo) oraz w PostgreSQL z pgvector (AgenticHire). Wszystko uruchomisz w Dockerze.",
          "I write the backend in Python and FastAPI, and the agents in AgenticHire with LangGraph. The interface is Next.js and TypeScript in AgenticHire and Olibilo, and plain JavaScript in Compass. Data lives in SQLite (Compass and Olibilo) and in PostgreSQL with pgvector (AgenticHire). It all runs in Docker.",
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
      id: "skills",
      text: ["Co umiesz?", "What are your skills?"],
      keywords: "umiejetnosci skille skills kompetencje jave javy javie rag mcp langchain langfuse java spring docker sap",
      answer: [
        [
          "Najbliżej mi teraz do AI: systemy wieloagentowe, RAG, context engineering, function calling i MCP. Na co dzień sięgam po LangGraph, LangChain, Langfuse i FastAPI.",
          "These days I am mostly into AI: multi-agent systems, RAG, context engineering, function calling and MCP. My usual tools are LangGraph, LangChain, Langfuse and FastAPI.",
        ],
        [
          "Programuję w Pythonie i Javie (ze Springiem), znam też JavaScript, HTML i CSS.",
          "I code in Python and Java (with Spring), and I also know JavaScript, HTML and CSS.",
        ],
        [
          "Do tego mikroserwisy, integracje systemów, SAP Commerce Cloud, bazy danych (PostgreSQL, Oracle, MySQL) i Docker.",
          "On top of that: microservices, system integrations, SAP Commerce Cloud, databases (PostgreSQL, Oracle, MySQL) and Docker.",
        ],
      ],
    },
    {
      id: "career",
      text: ["Gdzie pracowałeś?", "Where have you worked?"],
      keywords: "praca kariera firmy doswiadczenie career companies experience unic vincit bosch orange sap",
      answer: [
        [
          "Między innymi w Unic, Vincit, Boschu, Orange i SAP. Moje dwa języki to Java i Python: w Javie budowałem duże systemy, a w Pythonie buduję dziś aplikacje z AI.",
          "At Unic, Vincit, Bosch, Orange and SAP, among others. My two languages are Java and Python: I built large systems in Java, and today I build AI applications in Python.",
        ],
      ],
    },
    {
      id: "certificates",
      text: ["Studia i certyfikaty?", "Degree and certificates?"],
      keywords: "certyfikat certyfikaty kursy szkolenia certificate certificates courses training 10xdevs devs coursera google sap wyksztalcenie studia education magister",
      answer: [
        [
          "Jestem magistrem inżynierem informatyki. Posiadam też kilka certyfikatów. Każdy link prowadzi do potwierdzenia:",
          "I hold a master’s degree in computer science. I also have a few certificates. Each link leads to the proof:",
        ],
        {
          link: [
            "https://credsverse.com/credentials/4277af19-5c28-4bfe-b029-d773101e6b28",
            "10xDevs 3.0",
            "10xDevs 3.0",
          ],
        },
        {
          link: [
            "https://credsverse.com/credentials/e2172506-edff-4e38-8e77-d2634c12f38f",
            "AI_DEVS 4 Builders",
            "AI_DEVS 4 Builders",
          ],
        },
        {
          link: [
            "https://www.coursera.org/account/accomplishments/verify/H2AQVPZ47JA0",
            "Agentic AI with LangChain and LangGraph (Coursera)",
            "Agentic AI with LangChain and LangGraph (Coursera)",
          ],
        },
        {
          link: [
            "https://www.coursera.org/account/accomplishments/verify/SAS3HUV6CNRL",
            "Generative AI with Python (Coursera)",
            "Generative AI with Python (Coursera)",
          ],
        },
        {
          link: [
            "https://www.coursera.org/account/accomplishments/certificate/GHX16RCFTGSG",
            "Python for Data Science, AI &amp; Development (Coursera)",
            "Python for Data Science, AI &amp; Development (Coursera)",
          ],
        },
        {
          link: [
            "https://www.coursera.org/account/accomplishments/specialization/certificate/FQQV6LQIF3UH",
            "Google AI (Coursera)",
            "Google AI (Coursera)",
          ],
        },
        {
          link: [
            "https://www.credly.com/badges/792b8236-183b-425e-963c-ae9503d67f16",
            "SAP Certified Development Professional, SAP Commerce Cloud Developer",
            "SAP Certified Development Professional, SAP Commerce Cloud Developer",
          ],
        },
        [
          "Do tego szkolenie Spring Core 4.2 (Pivotal).",
          "Plus Spring Core 4.2 training (Pivotal).",
        ],
      ],
    },
    {
      id: "linkedin",
      text: ["Jesteś na LinkedInie?", "Are you on LinkedIn?"],
      keywords: "linkedin profil profile siec network",
      answer: [
        [
          "Jestem. Zapraszam:",
          "I am, come say hi:",
        ],
        {
          link: [
            "https://www.linkedin.com/in/mariusz-w-13aa8b8b",
            "Mój profil na LinkedInie",
            "My LinkedIn profile",
          ],
        },
      ],
    },
    {
      id: "cv",
      text: ["Mogę dostać CV?", "Can I get your CV?"],
      keywords: "cv resume zyciorys send wyslij przeslij podeslij",
      answer: [
        [
          "Jasne, podeślę mailem. Napisz do mnie:",
          "Sure, I will send it by email. Write to me:",
        ],
        { email: true },
      ],
    },
    {
      id: "tests",
      text: ["Testujesz to, co piszesz?", "Do you test what you write?"],
      keywords: "testy testowanie jakosc quality tdd e2e playwright",
      answer: [
        [
          "Tak. Kod sprawdzają testy, od jednostkowych po e2e w przeglądarce (Playwright), typów w Pythonie pilnuje <code>mypy</code>, a CI mierzy pokrycie testami.",
          "Yes. Tests cover the code, from unit tests to e2e in the browser (Playwright), <code>mypy</code> checks the Python types, and CI measures test coverage.",
        ],
      ],
    },
    {
      id: "aicode",
      text: ["Piszesz kod z AI?", "Do you code with AI?"],
      keywords: "ai sztuczna inteligencja copilot cursor claude llm chatgpt model",
      answer: [
        [
          "Tak, i nie robię z tego tajemnicy. W każdym repozytorium jest plik AGENTS.md z zasadami, których AI ma się trzymać.",
          "Yes, and I make no secret of it. Every repo has an AGENTS.md file with the rules the AI has to follow.",
        ],
      ],
    },
    {
      id: "mail",
      text: ["Mam dla Ciebie propozycję", "I have something for you"],
      keywords: "kontakt mail email wspolpraca zlecenie contact collaboration offer",
      answer: [
        [
          "Chętnie posłucham. Napisz do mnie:",
          "I would love to hear it. Write to me:",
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
          "Dobry projekt z AI trudno mi zignorować. Napisz, co budujecie:",
          "A good AI project is hard for me to ignore. Tell me what you are building:",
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
          "Nie jestem. Po kliknięciu pytania dostajesz gotową odpowiedź, więc nie ma mowy o halucynacjach. A własne pytanie możesz mi wysłać mailem.",
          "No, I am not. You click a question and get a ready-made answer, so no hallucinations. You can also email me your own question.",
        ],
      ],
    },
    {
      id: "why",
      text: [
        "Dlaczego czat, a nie zwykłe portfolio?",
        "Why a chat and not a regular portfolio?",
      ],
      keywords: "czat chat portfolio strona website",
      answer: [
        [
          "Ponieważ Twój czas jest cenny. Zamiast przekopywać się przez całą stronę, pytasz o to, co Cię ciekawi, a resztę pomijasz.",
          "Because your time matters. Instead of digging through a whole page, you ask about what interests you and skip the rest.",
        ],
      ],
    },
  ],
});
