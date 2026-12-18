# Maskindepån – Veckoplanering (9 veckor)

En liten webbplats för maskiner, byggd för nybörjare. Vi börjar med filer och en tom semantisk sidstomme och fyller sedan sidans delar gradvis. HTML, CSS och JavaScript utvecklas tillsammans i små steg. Vi bygger bara det som behövs för kursens moment.

## Börja med filerna och sidans delar

```plaintext
Maskindepan/
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

`index.html` innehåller sidans struktur, `css/style.css` dess utseende och `js/app.js` dess funktioner. Alla tre filer skapas och kopplas i första steget. JavaScript-filen innehåller först en förberedande kommentar och får sin första funktion, en statusknapp, i `v2-02`.

`<head>` innehåller sidinformation, till exempel teckenkodning, sidtitel och kopplingen till CSS. Det är en annan del än sidans synliga `<header>`.

I `<body>` förbereds tre synliga områden: `<header>` för sidhuvudet, `<main>` för huvudinnehållet och `<footer>` för sidfoten. I `v1-01` är områdena tomma. I `v1-02` får de rubriker och lite CSS. Därefter fylls de gradvis: beskrivning och navigation i header, ett maskinkort i main och kontakt i footer.

## Den här grenen: v1 – Filer och sidans stomme

Öppna `index.html` direkt i webbläsaren eller med Live Server. CSS och JavaScript är kopplade från början. JavaScript-filen innehåller en förberedande kommentar; dess första funktion kommer i `v2-02`. Börja med sidans stomme och märk sedan ut de tre synliga områdena.

Två små steg denna vecka:

1. **Skapa filerna och en tom semantisk sidstomme** – Skapa index.html, css/style.css och js/app.js. Koppla filerna, lägg sidinformation i head och förbered tomma header, main och footer.
2. **Märk ut header main och footer med rubriker** – Lägg rubriker i de tre områdena och visa deras avstånd och kanter med lite CSS. JavaScript-filen är fortfarande förberedd med en kommentar.

Aktuellt kodsteg: **v1-02**.

## Veckoplanering

Vi börjar med filerna och sidans stomme. Sedan fyller vi header, main och footer gradvis med innehåll, stil och funktion. HTML, CSS och JavaScript utvecklas tillsammans, med en liten förändring i taget. Filerna är separata, men undervisningen följer funktionerna på sidan.

| Vecka | Fokus | Synligt resultat |
| --- | --- | --- |
| **1 – Filer och sidans stomme** | Filstruktur, head, header, main, footer och grundläggande CSS. | Först skapas filerna och en tom sidstomme. Sedan får de tre synliga områdena rubriker, avstånd och kanter. |
| **2 – Fyll sidans delar** | Beskrivning, navigation, kontakt, bilder, kortstil, variabler, villkor och en klickhändelse. | Sidhuvudet får beskrivning och navigation, sidfoten kontakt och main ett bildkort. Sedan kopplas den första statusknappen. |
| **3 – Tre maskiner och lokal data** | Loopar, räknare, Grid, media queries, arrayer, objekt, funktioner och DOM. | Ett responsivt rutnät visar tre maskiner med statusknappar och en räknare. Samma kort skapas sedan från en lokal array. |
| **4 – Sökfält, statusfilter och JSON** | Inmatningsfält, filtrering, JavaScript-moduler, JSON, fetch, async/await och laddfel. | Synliga sökfält och statusfilter tillkommer. Därefter behålls sidan när datan flyttas till JSON. |
| **5 – Mock-API och status** | REST, GET, PATCH, HTTP-statuskoder och väntan på svar. | Listan hämtas från det färdiga mock-API:t och statusbyten sparas mellan omladdningar. |
| **6 – Lägga till med formulär** | Formulär, användarinmatning, POST och återkoppling. | Ett litet formulär lägger till maskiner. Sparresultat visas och inmatningen finns kvar vid fel. |
| **7 – Redigera och ta bort** | PUT, DELETE och återanvändning av formulär. | Korten får Redigera och Ta bort. Samma formulär kan spara en ändring eller avbryta redigering. |
| **8 – Validering och felhantering** | Formulärvalidering, vänteläge och misslyckade API-anrop. | Felaktiga namn stoppas och formulärets fält spärras medan API-anrop pågår. |
| **9 – Säkerhet och kvalitet** | Kontroll av extern data, säker text, testning, AI-granskning och orientering om ramverk. | API-data kontrolleras, bilder väljs lokalt och hela sidans flöden granskas med en kort testlista. |

## Gemensamma principer

- Två små kodsteg per vecka. Varje steg har en egen commit och en kort förklaring i `kodstegen.json`.
- Samma enkla HTML, CSS och Vanilla JavaScript som tidigare. Lägg bara till det som behövs för kursens moment.
- Vecka 1 skapar filerna och märker ut sidans tre områden. Vecka 2 fyller dem med navigation, kontakt, ett bildkort och den första statusknappen.
- Vecka 3 utökar listan till tre maskiner med räknare och responsivt rutnät. Vecka 4 lägger till sökfält och statusfilter.
- JavaScript-filen kopplas redan i vecka 1 och innehåller först en förberedande kommentar. Den får sin första funktion i `v2-02`.
- Vecka 1–3 och `v4-01` använder vanliga script och hårdkodad data. Moduler och fetch av JSON kommer först i `v4-02`.
- Vecka 5 kopplar in utbildarens färdiga mock-API. Servern och testverktygen tillhandahålls av utbildaren; eleverna bygger ingen backend eller databas.
- Inget frontendramverk behövs. Vecka 9 ger endast en kort orientering om ramverk.
- Kursmål 17 följs upp i de praktiska momenten och studenternas presentationer. Inga separata reflektionsuppgifter behövs.

## Git-grenar och kodsteg

`v1`–`v9` visar respektive veckas slutläge. Varje vecka bygger på föregående vecka, och `main` visar slutprojektet. Stegens exakta commitämnen finns i `kodstegen.json`.

Versionerna före upplägget med en tom sidstomme finns kvar i historiken och under taggarna `backup/2026-12-18/fore-stomme/main` samt `backup/2026-12-18/fore-stomme/v1` till `backup/2026-12-18/fore-stomme/v9`. Alla arton nya steg har egna, unika commitämnen.

## Koppling till Kodstegen i Lärverket

Kodstegen är en återanvändbar modul i mappen `kodsteg/` i Lärverket och använder den befintliga kodeditorn och liveförhandsvisningen. Vänster sida visar kod och en kort förklaring; höger sida visar resultatet för valt steg. Utbildaren kan visa förändringen med Nästa/Föregående.

Varje kurs kan kopplas till sitt eget repo. Manifestet innehåller relativa filsökvägar och stegens commitämnen, så modulen kan återanvändas för andra kurser.
