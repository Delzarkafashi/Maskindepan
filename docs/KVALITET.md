# Vecka 9: kontrollera det vi har byggt

## Prova sidan

- Öppna på mobil och dator och prova att använda Tab och Enter.
- Sök efter en maskin, välj status och prova en sökning utan träffar.
- Lägg till, redigera, byt status och ta bort en maskin. Ladda om sidan och kontrollera att ändringarna finns kvar.
- Prova ett tomt namn och ett namn med bara blanksteg. Det ska inte gå att spara.
- Stoppa API-servern och prova att spara. Ett fel ska visas och texten i formuläret ska finnas kvar.
- Skriv `<b>Testmaskin</b>` som namn. Det ska visas som vanlig text, utan fet stil. Text från användare och API sätts med `textContent`.

API-data kontrolleras innan listan visas. Bilder väljs ur vår egen lista över maskintyper.

## Granska ett AI-förslag

Be AI föreslå en liten förbättring. Läs ändringen, förklara vad den gör och kontrollera om den behövs för kursens mål. Prova sedan sidan före och efter ändringen. Behåll bara förslag du förstår och som fungerar.

## Vad kommer efter kursen?

React och Vue är exempel på frontendramverk som hjälper till att strukturera större gränssnitt. Här har vi använt vanlig JavaScript för att lära oss grunderna som ramverken bygger vidare på.

## Utbildarens automatiska kontroller

Kör `npm install` och sedan `npm test`. API-testerna använder en egen tillfällig databas. Webbläsartesterna använder Playwright med Google Chrome. Om Chrome inte finns på den vanliga Windows-sökvägen kan utbildaren ange `CHROME_PATH` eller köra `npx playwright install chromium`.
