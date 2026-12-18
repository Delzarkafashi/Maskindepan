# Kodsteg i Maskindepån

Varje veckogren `v1`–`v9` slutar med en enkel version för veckans lärandemål. Varje vecka har två små kodsteg. HTML, CSS och JavaScript byggs tillsammans från början, med samma få maskiner genom hela kursen.

Vi börjar med filerna och en tom sidstomme. `<head>` innehåller sidinformation. I `<body>` förbereds tre synliga områden: `<header>`, `<main>` och `<footer>`. Först märker vi ut områdena med rubriker och enkel CSS. Sedan fyller vi dem med innehåll och funktion.

```plaintext
Maskindepan/
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

Alla tre filer skapas och kopplas i `v1-01`. JavaScript-filen innehåller först en förberedande kommentar och får sin första funktion, en statusknapp, i `v2-02`.

`kodstegen.json` beskriver stegen. Varje `commitSubject` pekar på en egen commit. Visa filerna från den committen och jämför med föregående steg för att följa hur koden och sidan växer.

| Vecka | Det vi bygger vidare med |
| --- | --- |
| 1 | Filer och tom semantisk stomme, sedan rubriker för de tre områdena och små CSS-avstånd och kanter. |
| 2 | Beskrivning och navigation i header, kontakt i footer och ett hårdkodat bildkort i main, sedan en statusknapp. |
| 3 | Tre kort, räknare, responsivt rutnät och statusloop, sedan samma maskiner i en array och kort som skapas med DOM. |
| 4 | Synligt sökfält och statusfilter, sedan moduler och `fetch` av samma exempeldata från en JSON-fil. |
| 5 | Läs från utbildarens färdiga mock-API med GET och spara status med PATCH. |
| 6 | Bygg formuläret och spara nya maskiner med POST. |
| 7 | Redigera med PUT och ta bort med DELETE. |
| 8 | Förbättra formulärvalidering, vänteläge och felmeddelanden. |
| 9 | Kontrollera extern data, prova flödena och granska ett litet AI-förslag. |

Vecka 1–3 och steg `v4-01` använder vanliga script och kan öppnas direkt i webbläsaren. I `v4-02` delas JavaScript upp i moduler och den hårdkodade listan ersätts av `assets/data/machines.json`. Det steget öppnas med Live Server. I vecka 5 ersätts JSON-filen av API-anrop; serverns exempeldata finns i `mock-api/db.json`.

Servern och testverktygen tillhandahålls av utbildaren. Eleverna arbetar med frontend och behöver inte skriva backendkod, sköta en databas eller använda ett frontendramverk. Lägg bara till det som behövs för veckans moment.
