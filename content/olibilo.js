(window.portfolioTopics = window.portfolioTopics || []).push({
  id: "olibilo",
  project: {
    name: "Olibilo",
    page: "https://marwin87.github.io/olibilo/",
    tagline: ["pilnuje rachunków", "keeps track of bills"],
    fact: [
      "Wpisujesz rachunek raz, a w kolejnych miesiącach pojawia się sam",
      "Enter a bill once and it shows up in later months by itself",
    ],
    tags: ["Next.js", "FastAPI", "SQLite"],
    card: {
      image: "img/cards/olibilo.webp",
      width: 420,
      height: 220,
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
          "Pamięta o rachunkach za Ciebie. Wpisujesz rachunek raz, a w kolejnych miesiącach pojawia się sam. Po włączeniu przypomnień o terminie napisze mail albo Telegram.",
          "It remembers your bills for you. Enter a bill once and it shows up in the following months by itself. Switch reminders on and an email or Telegram message tells you when it is due.",
        ],
        {
          link: [
            "https://github.com/marwin87/olibilo",
            "Zajrzyj do kodu",
            "Look at the code",
          ],
        },
        {
          link: [
            "https://marwin87.github.io/olibilo/",
            "Strona projektu",
            "Project page",
          ],
        },
      ],
      screenshots: [
        ["dashboard.webp", "podsumowanie miesiąca", "monthly overview"],
        ["payments-light.webp", "kalendarz i płatności", "calendar and payments"],
      ],
    },
    {
      id: "olibilo-demo",
      text: ["Pokaż demo · Olibilo", "Show the demo · Olibilo"],
      keywords: "demo video wideo film nagranie strona projektu project page recording olibilo",
      answer: [
        [
          "Krótkie nagranie pokazuje aplikację w działaniu. Więcej o niej znajdziesz na stronie projektu.",
          "A short recording shows the app in action. You will find more about it on the project page.",
        ],
        { video: ["video/olibilo-demo.mp4", "img/olibilo/dashboard.webp", 1280, 800] },
        {
          link: [
            "https://marwin87.github.io/olibilo/",
            "Strona projektu",
            "Project page",
          ],
        },
      ],
    },
    {
      id: "olibilo-vs-spreadsheet",
      text: ["Po co, skoro jest Excel?", "Why not just use Excel?"],
      keywords: "arkusz spreadsheet",
      answer: [
        [
          "Excel sam Ci nie przypomni, że jutro mija termin. Nie dopisze też rachunków na kolejny miesiąc.",
          "Excel will not remind you that a bill is due tomorrow. It will not add next month’s bills either.",
        ],
        [
          "A jeśli wolisz mieć dane w Excelu, historię płatności z miesiąca lub całego roku wyeksportujesz jednym kliknięciem.",
          "And if you prefer to have the data in Excel, you can export a month or a whole year of payment history with one click.",
        ],
      ],
    },
    {
      id: "olibilo-installation",
      text: ["Mogę to zainstalować u siebie?", "Can I install it?"],
      keywords: "instalacja pobranie download ios android mac macos docker",
      answer: [
        [
          "Jasne. Potrzebujesz Dockera, dwóch plików, własnego tajnego klucza w <code>.env</code> i jednego polecenia. Do użytku prywatnego jest za darmo, a do komercyjnego potrzebna jest moja zgoda.",
          "Sure. You need Docker, two files, your own secret key in <code>.env</code> and one command. It is free for personal use, and commercial use needs my permission.",
        ],
        [
          "Możesz też uruchomić go z przykładowymi danymi, żeby zobaczyć, jak działa. Potem dodajesz Olibilo do ekranu telefonu i działa jak zwykła aplikacja (na serwerze potrzebny jest do tego HTTPS).",
          "You can also start it with sample data to see how it works. Then you add Olibilo to your phone’s home screen and it works like a regular app (on a server that needs HTTPS).",
        ],
        [
          "Na Macu z procesorem Apple Silicon (macOS 14 lub nowszy) Docker nie jest potrzebny, bo jest osobna aplikacja. Przypomina o rachunkach tylko wtedy, gdy komputer i Olibilo działają. Aplikacja nie jest podpisana, więc przy pierwszym uruchomieniu trzeba ją zatwierdzić w Ustawieniach systemowych przyciskiem <code>Open Anyway</code>.",
          "On a Mac with Apple Silicon (macOS 14 or newer) you do not need Docker, because there is a separate app. It sends reminders only while the computer is on and Olibilo is running. The app is not signed, so on first launch you approve it in System Settings with the <code>Open Anyway</code> button.",
        ],
        {
          link: [
            "https://github.com/marwin87/olibilo/releases/latest/download/Olibilo-macos-arm64.dmg",
            "Pobierz Olibilo na Maca",
            "Download Olibilo for macOS",
          ],
        },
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
          "Ja na pewno nie. Olibilo działa u Ciebie, a rachunki zostają na Twoim serwerze albo Macu.",
          "Not me, for sure. Olibilo runs on your side, and your bills stay on your server or your Mac.",
        ],
        [
          "Na zewnątrz wychodzi tylko to, co włączysz: przypomnienia i podsumowania na maila albo Telegrama.",
          "Only what you switch on goes out: reminders and summaries by email or Telegram.",
        ],
        [
          "Każdy domownik zakłada własne konto i widzi tylko swoje rachunki.",
          "Everyone at home creates their own account and sees only their own bills.",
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
          "Na trzy sposoby: mailem, Telegramem albo powiadomieniem w przeglądarce. Wszystkie są opcjonalne, a mail jest domyślnie wyłączony.",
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
      screenshots: [
        ["notifications.webp", "ustawienia przypomnień", "reminder settings"],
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
          "Możesz też zrobić przerwę i ustawić miesiąc powrotu, na przykład ostatnia płatność w listopadzie, a kolejna w marcu. Historia płatności zostaje, a w miesiącach przerwy rachunek się nie pojawia.",
          "You can also take a break and set a return month, for example last payment in November and the next one in March. The payment history stays, and the bill does not show up during the break.",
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
          "Tak. Historię płatności pobierzesz jako Excel albo PDF (miesiąc lub cały rok). Możesz też zrobić kopię zapasową i wybrać, co ma w niej być.",
          "Yes. You can download the payment history as Excel or PDF (a month or a whole year). You can also make a backup and choose what goes into it.",
        ],
        [
          "Przed przywróceniem kopii widzisz, czym różni się od obecnych danych, i dostajesz ostrzeżenie, jeśli ma ich mniej. Serwer zapisuje też stan sprzed przywrócenia, więc pomyłkę da się cofnąć, domyślnie przez 7 dni.",
          "Before a restore you see how the backup differs from your current data, and you get a warning if it holds less. The server also saves the state from before the restore, so you can undo a mistake, by default for 7 days.",
        ],
        [
          "Podsumowanie miesiąca możesz też wysłać mailem na dowolny adres, jeśli masz ustawiony serwer pocztowy.",
          "You can also email a month’s summary to any address, once your mail server is set up.",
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
          "W dziewięciu: angielskim, polskim, niemieckim, hiszpańskim, włoskim, francuskim, chińskim, niderlandzkim i portugalskim. Język zapisuje się przy koncie i w tym samym dostajesz eksport do Excela, maile i wiadomości na Telegramie.",
          "In nine: English, Polish, German, Spanish, Italian, French, Chinese, Dutch and Portuguese. The language is saved per account, and your Excel export, emails and Telegram messages use it too.",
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
          "Na ekranie dotykowym przesuwaj palcem, a na komputerze klikaj strzałki.",
          "Swipe on a touch screen, or click the arrows on a computer.",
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
        ["notifications.webp", "ustawienia przypomnień", "reminder settings"],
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
      text: ["Pokaż README · Olibilo", "Show the README · Olibilo"],
      keywords: "readme dokumentacja documentation docs instrukcja olibilo github repo",
      answer: [
        [
          "Jasne. Zajrzyj, jeśli chcesz wiedzieć, co potrafi aplikacja albo jak ją szybko uruchomić u siebie.",
          "Sure. Have a look if you want to know what the app can do or how to get it running quickly on your own machine.",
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
