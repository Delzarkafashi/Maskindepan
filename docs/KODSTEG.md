# Kodsteg i Maskindepån

Varje veckogren `v1`–`v9` slutar med en enkel version för veckans lärandemål. Varje vecka har två små kodsteg. HTML, CSS och JavaScript utvecklas tillsammans, med samma få maskiner genom kursen.

Först skapas och kopplas `index.html`, `css/style.css` och `js/app.js`. `<head>` innehåller sidinformation. I `<body>` byggs de synliga områdena `<header>`, `<main>` och `<footer>`. Redan i veckans andra steg fylls de med verklig text, grundstil och ett första statusklick.

`kodstegen.json` beskriver stegen. Varje `commitSubject` pekar på en egen commit. Visa filerna från den committen och jämför med föregående steg för att följa förändringen i koden och på sidan.

| Vecka | Första steget | Andra steget |
| --- | --- | --- |
| 1 | Filer, sidstomme och rubriker. | Beskrivning, en textmaskin, kontakt, grundstil och statusklick. |
| 2 | Bild, kortstil och navigation. | Tre staplade HTML-kort, statusloop och räknare. |
| 3 | Responsivt Grid och navigationens layout. | Array med objekt och kort som skapas med DOM. |
| 4 | Sökfält och statusfilter. | Moduler med fortsatt hårdkodad data. |
| 5 | Starta lärarens mockserver och läs GET/JSON i webbläsaren. | Koppla listan till fetch/GET och visa laddfel. |
| 6 | POST-formulär och grundskydd vid laddning och sparning. | Trimning, validering, vänteläge och felåterkoppling. |
| 7 | Redigering med PUT i samma formulär. | Avbryt, återställning och fokus. |
| 8 | Spara status med PATCH. | Bekräfta borttagning och skicka DELETE. |
| 9 | Validera extern data och välj säkra bilder och text. | Prova hela flödet, granska ett AI-förslag och orientera om ramverk. |

Vecka 1–3 och `v4-01` använder vanliga script och kan öppnas direkt. Från `v4-02` används moduler och Live Server. Datan är hårdkodad till och med `v5-01`; i det steget undersöks API:ts JSON-svar separat i webbläsaren. Frontend kopplas till GET i `v5-02`.

JSON lärs med mock-API:ts svar. Statusknappen ändrar listan lokalt fram till PATCH i `v8-01`. Nya maskiner sparas med POST från vecka 6 och redigering med PUT från vecka 7.

Servern och testverktygen tillhandahålls av utbildaren. Eleverna arbetar med frontend och behöver inte skriva backendkod, sköta en databas eller installera något frontendramverk. Lägg bara till det som behövs för veckans moment.
