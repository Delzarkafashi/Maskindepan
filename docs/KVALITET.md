# Vecka 9: kontrollera det vi har byggt

De visuella delarna byggdes stegvis under vecka 1–4: filer och tom sidstomme, rubriker för header/main/footer, innehåll och ett bildkort, en statusknapp, tre kort med räknare och rutnät samt sökfält och filter. JavaScript-filen kopplades redan i vecka 1 och fick sin första funktion i `v2-02`. Nu provar vi samma sida med API-funktionerna som har tillkommit sedan vecka 5.

## Prova sidan

- Öppna på mobil och dator och prova att använda Tab och Enter.
- Sök efter en maskin, välj status och prova en sökning utan träffar.
- Lägg till, redigera, byt status och ta bort en maskin. Ladda om sidan och kontrollera att ändringarna finns kvar.
- Prova ett tomt namn och ett namn med bara blanksteg. Det ska inte gå att spara.
- Stoppa API-servern och prova att spara. Ett fel ska visas och texten i formuläret ska finnas kvar.
- Skriv `<b>Testmaskin</b>` som namn. Det ska visas som vanlig text, utan fet stil. Text från användare och API sätts med `textContent`.

API-data kontrolleras innan listan visas. Bilder väljs ur vår egen lista över maskintyper. Vi provar samma funktioner som har byggts i små steg: API-status från vecka 5, nya maskiner från vecka 6, redigering och borttagning från vecka 7 samt validering och vänteläge från vecka 8.

## Granska ett AI-förslag

Be AI föreslå en liten förbättring. Läs ändringen, förklara vad den gör och kontrollera om den behövs för kursens mål. Prova sedan sidan före och efter ändringen. Behåll bara förslag du förstår och som fungerar.

## Vad kommer efter kursen?

React och Vue är exempel på frontendramverk som hjälper till att strukturera större gränssnitt. Här har vi använt vanlig JavaScript för att lära oss grunderna som ramverken bygger vidare på. Inget frontendramverk behöver installeras eller byggas in i kursprojektet. Backend och databas tillhandahålls av utbildarens färdiga mock-API.

## Utbildarens automatiska kontroller

Testverktygen tillhandahålls av utbildaren och är inga nya elevuppgifter. Kör `npm ci` och sedan `npm test` i vecka 9. `npm run test:api`, `npm run test:course` och `npm run test:ui` kan köras var för sig.

API-testerna använder en egen tillfällig databas. Kurskontrollerna granskar de nio veckogrenarna och de arton kodstegen. Webbläsartesterna använder Playwright med Google Chrome. Om Chrome inte finns på den vanliga Windows-sökvägen kan utbildaren ange `CHROME_PATH` eller köra `npx playwright install chromium`.
