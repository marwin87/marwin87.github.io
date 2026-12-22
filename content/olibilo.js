(window.portfolioTopics = window.portfolioTopics || []).push({
  id: "olibilo",
  project: {
    name: "Olibilo",
    tagline: ["pilnuje rachunków", "keeps track of bills"],
    fact: [
      "Wpisujesz rachunek raz, kolejne miesiące tworzą się same",
      "Enter a bill once, later months create themselves",
    ],
    tags: ["Next.js", "FastAPI", "SQLite"],
    card: {
      image: "img/cards/olibilo.webp",
      width: 420,
      height: 281,
    },
    screenshots: {
      folder: "img/olibilo",
      width: 1208,
      height: 812,
    },
  },
  questions: [
    {
      id: "olibilo",
      text: ["Co robi Olibilo?", "What does Olibilo do?"],
      keywords: "rachunki platnosci wydatki budzet calendar bills payments",
      answer: [
        [
          "Pamięta o rachunkach za Ciebie. Wpisujesz rachunek raz, kolejne miesiące tworzą się same, a jeśli włączysz przypomnienia, o terminie przypomni Ci mail albo Telegram.",
          "It remembers your bills for you. Enter a bill once, the next months create themselves, and if you switch reminders on, an email or Telegram message reminds you when it is due.",
        ],
        {
          link: [
            "https://github.com/marwin87/olibilo",
            "Zajrzyj do kodu",
            "Look at the code",
          ],
        },
      ],
      screenshots: [
        ["monthly-overview.webp", "podsumowanie miesiąca", "monthly overview"],
        ["calendar-and-payments.webp", "kalendarz i płatności", "calendar and payments"],
      ],
    },
    {
      id: "olibilo-vs-spreadsheet",
      text: ["Po co, skoro jest Excel?", "Why not just use Excel?"],
      keywords: "arkusz spreadsheet",
      answer: [
        [
          "Bo Excel sam Ci nie przypomni, że jutro mija termin. I nie dopisze sobie rachunków na kolejny miesiąc.",
          "Because Excel will not remind you that a bill is due tomorrow. And it will not add next month’s bills by itself.",
        ],
        [
          "A jeśli i tak go kochasz, historię płatności wyeksportujesz do niego jednym kliknięciem, za miesiąc albo za cały rok.",
          "And if you love it anyway, you can export your payment history to it with one click, for a month or a whole year.",
        ],
      ],
    },
    {
      id: "olibilo-installation",
      text: ["Mogę to sobie zainstalować?", "Can I install it?"],
      keywords: "instalacja pobranie download ios android",
      answer: [
        [
          "Jasne. Potrzebujesz Dockera, dwóch plików, własnego tajnego klucza w <code>.env</code> i jednego polecenia. Do użytku prywatnego jest za darmo, a do komercyjnego potrzebna jest moja zgoda.",
          "Sure. You need Docker, two files, your own secret key in <code>.env</code> and one command. It is free for personal use, and commercial use needs my permission.",
        ],
        [
          "Możesz też odpalić go z przykładowymi danymi, żeby zobaczyć, jak działa. Potem dodajesz Olibilo do ekranu telefonu i działa jak zwykła aplikacja (na serwerze potrzebny jest do tego HTTPS).",
          "You can also start it with sample data to see how it works. Then you add Olibilo to your phone’s home screen and it works like a regular app (on a server that needs HTTPS).",
        ],
        {
          link: [
            "https://github.com/marwin87/olibilo",
            "Instrukcja jest w repo",
            "Instructions are in the repo",
          ],
        },
      ],
    },
    {
      id: "olibilo-privacy",
      text: ["Kto widzi moje wydatki?", "Who can see my spending?"],
      keywords: "prywatnosc dane privacy",
      answer: [
        [
          "Ja na pewno nie. Olibilo działa u Ciebie, a rachunki leżą w jednym pliku bazy na Twoim serwerze.",
          "Not me, for sure. Olibilo runs on your side, and your bills sit in a single database file on your server.",
        ],
        [
          "Na zewnątrz wychodzi tylko to, co włączysz: przypomnienia i podsumowania na maila albo Telegrama.",
          "Only what you switch on goes out: reminders and summaries by email or Telegram.",
        ],
        [
          "Każde konto jest odizolowane, więc każdy z rodziny rejestruje się osobno i widzi tylko swoje rachunki.",
          "Each account is isolated, so every family member registers separately and sees only their own bills.",
        ],
      ],
    },
    {
      id: "olibilo-reminders",
      text: [
        "Jak przypomina o rachunkach?",
        "How does it remind me about bills?",
      ],
      keywords: "przypomnienia przypomnienie powiadomienia mail email telegram smtp reminders notifications",
      answer: [
        [
          "Trzema drogami: mailem, Telegramem albo powiadomieniem w przeglądarce. Wszystkie są opcjonalne, a mail jest domyślnie wyłączony.",
          "In three ways: by email, by Telegram or with a browser notification. All of them are optional, and email is off by default.",
        ],
        [
          "Mail możesz ustawić na 2 dni przed terminem, dzień przed, w dniu płatności i dzień po, o wybranej godzinie. Do maila potrzebny jest serwer SMTP, a Telegram ma własnego bota i własny harmonogram.",
          "You can set the email for 2 days before the due date, 1 day before, on the day and 1 day after, at a time you choose. Email needs an SMTP server, and Telegram has its own bot and its own schedule.",
        ],
        [
          "Na koniec miesiąca może przyjść też podsumowanie: co zapłacone, a co pominięte.",
          "At the end of the month you can also get a summary: what was paid and what was missed.",
        ],
      ],
    },
    {
      id: "olibilo-ending-and-pausing",
      text: [
        "A jak rachunek się kończy albo robię przerwę?",
        "What if a bill ends or I take a break?",
      ],
      keywords: "koniec konczy kończy przerwa pauza zakonczyc zakończyć wstrzymac wstrzymać rata end pause break",
      answer: [
        [
          "W formularzu rachunku ustawiasz ostatni miesiąc płatności, więc rachunek kończy się sam po ostatniej racie.",
          "In the bill form you set the last payment month, so the bill ends by itself after its last installment.",
        ],
        [
          "Możesz też dodać miesiąc powrotu i zrobić przerwę, na przykład stop po listopadzie i powrót w marcu. Historia płatności zostaje nietknięta, a miesiące pomiędzy są puste.",
          "You can also add a return month and take a break, for example stop after November and come back in March. The payment history stays intact, and the months in between stay empty.",
        ],
      ],
    },
    {
      id: "olibilo-export-and-undo",
      text: [
        "Mogę wyeksportować dane i cofnąć pomyłkę?",
        "Can I export my data and undo a mistake?",
      ],
      keywords: "eksport import kopia zapasowa backup przywrocic przywrócić cofnac cofnąć excel xlsx pdf bak export restore undo",
      answer: [
        [
          "Tak. Historię płatności pobierzesz jako Excel albo PDF (miesiąc lub cały rok), a całość jako plik kopii zapasowej, w którym wybierasz, co zapisać.",
          "Yes. You can download the payment history as Excel or PDF (a month or a whole year), and everything as a backup file where you choose what to include.",
        ],
        [
          "Przed przywróceniem kopii widzisz porównanie z aktualnymi danymi i ostrzeżenie, jeśli kopia je zmniejszy. Serwer zapisuje też migawkę sprzed przywrócenia, więc pomyłkę da się cofnąć, domyślnie przez 7 dni.",
          "Before a restore you see a comparison with your current data and a warning if the backup would shrink it. The server also saves a snapshot from just before the restore, so a mistake can be undone, by default for 7 days.",
        ],
        [
          "Jedna uwaga: jeśli do kopii dodasz Telegram, token bota zapisze się jawnym tekstem, więc taki plik trzymaj prywatnie.",
          "One note: if you include Telegram in a backup, the bot token is written in plain text, so keep that file private.",
        ],
      ],
    },
    {
      id: "olibilo-languages",
      text: [
        "W jakich językach działa?",
        "Which languages does it support?",
      ],
      keywords: "jezyk język jezyki języki motyw motywy wersja angielski niemiecki language languages theme themes",
      answer: [
        [
          "W dziewięciu: angielskim, polskim, niemieckim, hiszpańskim, włoskim, francuskim, chińskim, niderlandzkim i portugalskim. Język zapisuje się przy koncie, a za nim idą eksport do Excela, maile i wiadomości z Telegrama.",
          "In nine: English, Polish, German, Spanish, Italian, French, Chinese, Dutch and Portuguese. The language is saved per account, and the Excel export, emails and Telegram messages follow it.",
        ],
        [
          "Są też trzy motywy: jasny, ciemny i Vesperfall, czyli ciepły, złoto-skórzany ciemny.",
          "There are also three themes: light, dark and Vesperfall, a warm gold-and-leather dark one.",
        ],
      ],
    },
    {
      id: "olibilo-screenshots",
      text: ["Pokaż mi zrzuty ekranu", "Show me the screenshots"],
      keywords: "zrzuty zrzut ekranu ekrany screenshot screenshots galeria gallery obrazki zdjecia zdjęcia obrazy images pictures wyglada wygląda olibilo",
      answer: [
        [
          "Wszystkie 6 z README. Przewijaj palcem albo strzałkami.",
          "All 6 from the README. Swipe or use the arrows.",
        ],
      ],
      screenshots: [
        [
          "dashboard.webp",
          "przegląd miesiąca z wykresami",
          "monthly overview with charts",
        ],
        ["bills.webp", "rachunki: lista i edycja", "bills: list and editing"],
        ["settings.webp", "ustawienia", "settings"],
        [
          "payments-light.webp",
          "do zapłaty: kalendarz i płatności, jasny motyw",
          "to pay: calendar and payments, light theme",
        ],
        ["payments-dark.webp", "do zapłaty, ciemny motyw", "to pay, dark theme"],
        [
          "payments-vesperfall.webp",
          "do zapłaty, motyw Vesperfall",
          "to pay, the Vesperfall theme",
        ],
      ],
    },
    {
      id: "olibilo-readme",
      text: ["Pokaż README Olibilo", "Show the Olibilo README"],
      keywords: "readme dokumentacja documentation docs instrukcja olibilo",
      answer: [
        [
          "W repozytorium. Znajdziesz tam, co robi aplikacja, szybki start bez klonowania, zmienne środowiskowe, instalację jako PWA i kopię zapasową.",
          "In the repository. It covers what the app does, a quick start without cloning, environment variables, installing as a PWA and backup.",
        ],
        {
          link: [
            "https://github.com/marwin87/olibilo/blob/main/README.md",
            "Otwórz README",
            "Open the README",
          ],
        },
      ],
    },
  ],
});
