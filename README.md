# Maskindepån – Veckoplanering (9 veckor)

En liten webbplats för maskiner, byggd för nybörjare. HTML, CSS och JavaScript utvecklas tillsammans i små steg. Vi behåller samma tre exempelmaskiner och bygger bara det som behövs för kursens moment.

## Den här grenen: main – Det färdiga kursprojektet

Kör `npm start` och öppna http://localhost:3000. API-ändringar sparas lokalt i `mock-api/.local-db.json`. Följ `docs/KVALITET.md`. Utbildaren kan köra `npm ci` och sedan `npm test` i veckans slutläge.

Två små steg denna vecka:

1. **Validera maskinlistan och välj lokala bilder** – Kontrollera API-data före visning. Visa text med textContent och välj bilder ur en egen lista.
2. **Prova hela kursflödet och granska ett AI-förslag** – Använd den korta testlistan och bedöm en liten AI-förbättring. Utbildaren kör de automatiska kontrollerna.

Aktuellt kodsteg: **v9-02**.

## Veckoplanering

HTML, CSS och JavaScript byggs gradvis tillsammans. Vi använder samma maskiner och lägger till lite i taget. Filerna är separata, men undervisningen följer funktionerna på sidan.

| Vecka | Fokus | Vad vi bygger |
| --- | --- | --- |
| **1 – En första maskin** | HTML-struktur, grundläggande CSS och ett enkelt klick med JavaScript. | Ett maskinkort med enkel stil och en statusknapp. |
| **2 – Tre maskiner och lokal data** | Listor, boxmodellen, arrayer, objekt, loopar och DOM. | Tre maskiner, en räknare och kort från hårdkodad JavaScript-data. |
| **3 – Responsivitet och sökning** | Flexbox, Grid, media queries, funktioner, händelser och filtrering. | Responsiv lista, sökfält och statusfilter. Datan är fortfarande lokal. |
| **4 – Från hårdkodad data till JSON** | JavaScript-moduler, JSON, fetch, async/await och enkla laddfel. | Små JavaScript-moduler och fetch av en statisk JSON-fil med samma mockdata. |
| **5 – Mock-API och status** | REST, GET, PATCH, HTTP-statuskoder och väntan på svar. | GET från utbildarens färdiga mock-API och status som sparas med PATCH. |
| **6 – Lägga till med formulär** | Formulär, användarinmatning, POST och återkoppling. | Ett enkelt formulär som sparar nya maskiner med POST. |
| **7 – Redigera och ta bort** | PUT, DELETE och återanvändning av formulär. | Redigering med PUT, avbryt och borttagning med DELETE. |
| **8 – Validering och felhantering** | Formulärvalidering, vänteläge och misslyckade API-anrop. | Validering av namn, vänteläge och tydliga API-fel. |
| **9 – Säkerhet och kvalitet** | Kontroll av extern data, säker text, testning, AI-granskning och orientering om ramverk. | Kontroll av API-data, säkra bilder och text samt testning och AI-granskning. |

## Gemensamma principer

- Två små kodsteg per vecka. Varje steg har en egen commit och en kort förklaring i `kodstegen.json`.
- Samma enkla HTML, CSS och Vanilla JavaScript som tidigare. Inga extra produktfunktioner.
- Vecka 1–3 använder hårdkodad data. Vecka 4 introducerar JSON och fetch; vecka 5 använder ett färdigt mock-API.
- Mock-API:t och testverktygen tillhandahålls av utbildaren. Eleverna bygger ingen backend eller databas.
- Ingen installation av frontendramverk krävs. Vecka 9 ger endast en kort orientering om ramverk.
- Kursmål 17 följs upp i de praktiska momenten och studenternas presentationer. Inga separata reflektionsuppgifter behövs.

## Git-grenar och kodsteg

`v1`–`v9` visar respektive veckas slutläge. Varje vecka bygger på föregående vecka, och `main` visar slutprojektet. Stegens exakta commitämnen finns i `kodstegen.json`.

Den tidigare kursen finns kvar i historiken och under taggarna `backup/2026-12-18/main` och `backup/2026-12-18/v1`–`v9`. De nya stegen har egna, unika commitämnen.

## Koppling till Kodstegen i Lärverket

Kodstegen är en återanvändbar modul i mappen `kodsteg/` i Lärverket och använder den befintliga kodeditorn och liveförhandsvisningen. Vänster sida visar kod och en kort förklaring; höger sida visar resultatet för valt steg. Utbildaren kan visa förändringen med Nästa/Föregående.

Varje kurs kan kopplas till sitt eget repo. Manifestet innehåller relativa filsökvägar och stegens commitämnen, så modulen kan återanvändas för andra kurser.
