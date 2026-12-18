# Maskindepån – Veckoplanering (9 veckor)

En liten webbplats för maskiner, byggd för nybörjare. Vi börjar med filer och sidans semantiska stomme och fyller sedan delarna gradvis. Redan första veckan får sidan verkligt textinnehåll, enkel stil och ett första klick. HTML, CSS och JavaScript utvecklas tillsammans i små steg med kursens nödvändiga moment.

## Börja med filerna och sidans delar

```plaintext
Maskindepan/
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

`index.html` innehåller sidans struktur, `css/style.css` dess utseende och `js/app.js` dess funktioner. Alla tre filer skapas och kopplas i `v1-01`. JavaScript-filen får sitt första statusklick i `v1-02`.

`<head>` innehåller sidinformation, till exempel teckenkodning, sidtitel och kopplingen till CSS. Det är en annan del än sidans synliga `<header>`.

I `<body>` förbereds tre synliga områden: `<header>` för sidhuvudet, `<main>` för huvudinnehållet och `<footer>` för sidfoten. I `v1-01` skapas stommen och områdenas rubriker. I `v1-02` fylls header med beskrivning, main med en textmaskin och footer med e-post. Sedan lägger vi till bild och navigation i vecka 2 och utvecklar sidan lite i taget.

## Den här grenen: v5 – Mock-API, JSON och GET

Kör `npm start` och öppna http://localhost:3000. Öppna också http://localhost:3000/api/machines för att läsa JSON-svaret. I steg 1 använder frontend fortsatt den lokala datan; i steg 2 kopplas fetch och GET till listan. Statusknappen ändrar ännu bara den lokala listan. Servern är utbildarens färdiga verktyg.

Två små steg denna vecka:

1. **Utforska GET och JSON på den färdiga API-servern** – Starta utbildarens färdiga server och öppna /api/machines i webbläsaren. Läs JSON-svaret och HTTP-status; frontend använder ännu den lokala datan.
2. **Låt frontend läsa API-listan med fetch** – Koppla GET till listan med fetch, async/await och startfunktion. Visa ett begripligt laddfel med try/catch.

Aktuellt kodsteg: **v5-02**.

## Veckoplanering

Vi börjar med filerna och sidans stomme. Sedan fyller vi header, main och footer gradvis med innehåll, stil och funktion. HTML, CSS och JavaScript utvecklas tillsammans, med en liten förändring i taget. Filerna är separata, men undervisningen följer funktionerna på sidan.

| Vecka | Fokus | Synligt resultat |
| --- | --- | --- |
| **1 – Stomme, innehåll och ett första klick** | Filstruktur, head, header, main, footer, grundläggande CSS och en klickhändelse. | Filer och sidstomme kommer först. Veckan slutar med beskrivning, en maskin i text, kontakt och en fungerande statusknapp. |
| **2 – Bildkort och tre maskiner** | Bilder, navigation, boxmodellen, HTML-kort, loopar och en räknare. | Maskinen får bild och kortstil, header får navigation och sedan visas tre staplade kort med statusknappar och räknare. |
| **3 – Responsivt rutnät och lokal data** | Flexbox, Grid, media queries, arrayer, objekt, funktioner och DOM. | De tre korten får ett responsivt rutnät och en anpassad navigation. Samma kort skapas sedan från en lokal array. |
| **4 – Sökning, filtrering och moduler** | Inmatningsfält, filtrering, händelser och JavaScript-moduler. | Synligt sökfält och statusfilter tillkommer. Därefter delas koden i moduler med fortsatt hårdkodad data. |
| **5 – Mock-API, JSON och GET** | REST, HTTP, GET, JSON, fetch, async/await och laddfel. | Först läses API:ts JSON-svar i webbläsaren. Därefter hämtar frontend samma maskiner med fetch; statusknappen ändrar ännu bara den lokala listan. |
| **6 – Lägga till med formulär** | Formulär, användarinmatning, POST, validering, vänteläge och återkoppling. | Ett litet formulär lägger till maskiner med POST. Namn kontrolleras, väntan visas och inmatningen finns kvar vid fel. |
| **7 – Redigera med samma formulär** | PUT, redigeringstillstånd, återställning och fokus. | Korten får Redigera och samma formulär sparar ändringar. Sedan tillkommer Avbryt med tydlig återställning och fokus. |
| **8 – Spara status och ta bort** | PATCH, DELETE, HTTP-svar och bekräftelse. | Statusknapparna sparar nu med PATCH. Sedan kan en maskin tas bort efter bekräftelse med DELETE. |
| **9 – Säkerhet och kvalitet** | Kontroll av extern data, säker text, testning, AI-granskning och orientering om ramverk. | API-data kontrolleras, bilder väljs lokalt och hela sidans flöden granskas med en kort testlista. |

## Gemensamma principer

- Två små kodsteg per vecka. Varje steg har en egen commit och en kort förklaring i `kodstegen.json`.
- Samma enkla HTML, CSS och Vanilla JavaScript som tidigare. Lägg bara till det som behövs för kursens moment.
- Vecka 1 börjar med filer och sidstomme och slutar med verkligt textinnehåll, grundstil och ett litet JavaScript-klick.
- Vecka 2 lägger till bild, navigation och tre staplade kort med räknare. Vecka 3 förbättrar layouten och skapar samma kort från en array.
- Vecka 4 lägger till sökning och statusfilter och delar sedan koden i moduler. Datan är fortfarande hårdkodad.
- JSON lärs med mock-API:ts svar i vecka 5. Först läser vi svaret i webbläsaren, sedan kopplar vi frontend med fetch och GET.
- POST sparar nya maskiner från vecka 6 och PUT sparar redigering från vecka 7. Statusknappen ändrar listan lokalt fram till PATCH i vecka 8; DELETE kommer i veckans andra steg.
- PUT skickar den aktuella maskinen och kan därför också spara dess status. Det är själva statusknappen som får ett eget API-anrop i vecka 8.
- Validering, vänteläge och felåterkoppling följer formuläret från vecka 6. Vecka 9 kontrollerar extern data och kvaliteten i hela flödet.
- Mockservern och testverktygen tillhandahålls av utbildaren; eleverna bygger ingen backend eller databas.
- Inget frontendramverk behövs. Vecka 9 ger endast en kort orientering om ramverk.
- Kursmål 17 följs upp i de praktiska momenten och studenternas presentationer. Inga separata reflektionsuppgifter behövs.

## Git-grenar och kodsteg

`v1`–`v9` visar respektive veckas slutläge. Varje vecka bygger på föregående vecka, och `main` visar slutprojektet. Stegens exakta commitämnen finns i `kodstegen.json`.

Versionerna före den balanserade veckoplanen finns kvar i historiken och under taggarna `backup/2026-12-18/fore-balansering/main` samt `backup/2026-12-18/fore-balansering/v1` till `backup/2026-12-18/fore-balansering/v9`. Alla arton nya steg har egna, unika commitämnen.

## Koppling till Kodstegen i Lärverket

Kodstegen är en återanvändbar modul i mappen `kodsteg/` i Lärverket och använder den befintliga kodeditorn och liveförhandsvisningen. Vänster sida visar kod och en kort förklaring; höger sida visar resultatet för valt steg. Utbildaren kan visa förändringen med Nästa/Föregående.

Varje kurs kan kopplas till sitt eget repo. Manifestet innehåller relativa filsökvägar och stegens commitämnen, så modulen kan återanvändas för andra kurser.
