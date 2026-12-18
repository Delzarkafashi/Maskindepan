# Maskindepån – Veckoplanering (9 veckor)

En liten webbplats för maskiner, byggd för nybörjare. HTML, CSS och JavaScript utvecklas tillsammans i små steg. Sidans visuella uppbyggnad fördelas över de första fyra veckorna. Vi behåller samma exempelmaskiner och bygger bara det som behövs för kursens moment.

## Den här grenen: main – Det färdiga kursprojektet

Kör `npm start` och öppna http://localhost:3000. API-ändringar sparas lokalt i `mock-api/.local-db.json`. Följ `docs/KVALITET.md` i veckans slutläge. Utbildaren kan då köra `npm ci` och sedan `npm test`.

Två små steg denna vecka:

1. **Kontrollera hämtade maskiner och använd godkända bilder** – Validera API-listan före visning och välj bilder från den egna listan. Visa inmatad och extern text med textContent.
2. **Gå igenom testflöden och bedöm en AI-förbättring** – Prova hela sidan och granska ett litet AI-förslag. Utbildaren kör tester för API, veckogrenar och webbläsare.

Aktuellt kodsteg: **v9-02**.

## Veckoplanering

HTML, CSS och JavaScript byggs gradvis tillsammans. Sidans synliga delar fördelas över de första fyra veckorna: text, bildkort, navigation och rutnät samt sökfält och filter. Vi behåller samma exempelmaskiner och lägger till lite i taget. Filerna är separata, men undervisningen följer funktionerna på sidan.

| Vecka | Fokus | Synligt resultat |
| --- | --- | --- |
| **1 – Text och en första statusknapp** | HTML-struktur, enkel CSS, variabler, villkor och en klickhändelse. | En enkel textsida får en knapp som ändrar den första maskinens status och färg. |
| **2 – Bilder och tre staplade kort** | Bilder, länkar, boxmodellen, HTML-kort, loopar och en enkel räknare. | Den första maskinen får bild och kortstil. Sedan visas tre staplade kort och en räknare. |
| **3 – Navigation, rutnät och lokal data** | Navigation, Flexbox, Grid, media queries, arrayer, objekt, funktioner och DOM. | Navigationen och ett responsivt rutnät kommer till. Samma kort skapas sedan från en lokal array. |
| **4 – Sökfält, statusfilter och JSON** | Inmatningsfält, filtrering, JavaScript-moduler, JSON, fetch, async/await och laddfel. | Synliga sökfält och statusfilter tillkommer. Därefter behålls sidan när datan flyttas till JSON. |
| **5 – Mock-API och status** | REST, GET, PATCH, HTTP-statuskoder och väntan på svar. | Listan hämtas från det färdiga mock-API:t och statusbyten sparas mellan omladdningar. |
| **6 – Lägga till med formulär** | Formulär, användarinmatning, POST och återkoppling. | Ett litet formulär lägger till maskiner. Sparresultat visas och inmatningen finns kvar vid fel. |
| **7 – Redigera och ta bort** | PUT, DELETE och återanvändning av formulär. | Korten får Redigera och Ta bort. Samma formulär kan spara en ändring eller avbryta redigering. |
| **8 – Validering och felhantering** | Formulärvalidering, vänteläge och misslyckade API-anrop. | Felaktiga namn stoppas och formulärets fält spärras medan API-anrop pågår. |
| **9 – Säkerhet och kvalitet** | Kontroll av extern data, säker text, testning, AI-granskning och orientering om ramverk. | API-data kontrolleras, bilder väljs lokalt och hela sidans flöden granskas med en kort testlista. |

## Gemensamma principer

- Två små kodsteg per vecka. Varje steg har en egen commit och en kort förklaring i `kodstegen.json`.
- Samma enkla HTML, CSS och Vanilla JavaScript som tidigare. Lägg bara till det som behövs för kursens moment.
- Vecka 1 börjar med text och status. Bilder och kort kommer i vecka 2, navigation och rutnät i vecka 3 och sökfält och filter i vecka 4.
- Vecka 1–3 och `v4-01` använder vanliga script och hårdkodad data. Moduler och fetch av JSON kommer först i `v4-02`.
- Vecka 5 kopplar in utbildarens färdiga mock-API. Servern och testverktygen tillhandahålls av utbildaren; eleverna bygger ingen backend eller databas.
- Inget frontendramverk behövs. Vecka 9 ger endast en kort orientering om ramverk.
- Kursmål 17 följs upp i de praktiska momenten och studenternas presentationer. Inga separata reflektionsuppgifter behövs.

## Git-grenar och kodsteg

`v1`–`v9` visar respektive veckas slutläge. Varje vecka bygger på föregående vecka, och `main` visar slutprojektet. Stegens exakta commitämnen finns i `kodstegen.json`.

Versionerna före fördelningen över fyra veckor finns kvar i historiken och under taggarna `backup/2026-12-18/fore-fyra-veckor/main` samt `backup/2026-12-18/fore-fyra-veckor/v1` till `backup/2026-12-18/fore-fyra-veckor/v9`. Alla arton nya steg har egna, unika commitämnen.

## Koppling till Kodstegen i Lärverket

Kodstegen är en återanvändbar modul i mappen `kodsteg/` i Lärverket och använder den befintliga kodeditorn och liveförhandsvisningen. Vänster sida visar kod och en kort förklaring; höger sida visar resultatet för valt steg. Utbildaren kan visa förändringen med Nästa/Föregående.

Varje kurs kan kopplas till sitt eget repo. Manifestet innehåller relativa filsökvägar och stegens commitämnen, så modulen kan återanvändas för andra kurser.
