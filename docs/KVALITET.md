# Vecka 9: kontrollera det vi har byggt

Kursen började med filer och sidstomme, följt av innehåll, stil och ett första klick. Nu provar vi samma sida med alla funktioner som har byggts i små steg: POST och formulärvalidering från vecka 6, PUT och Avbryt från vecka 7 samt PATCH och DELETE från vecka 8.

## Prova sidan

- Öppna på mobil och dator och prova att använda Tab och Enter.
- Sök efter en maskin, välj status och prova en sökning utan träffar.
- Lägg till, redigera, byt status och ta bort en maskin. Ladda om sidan och kontrollera att ändringarna finns kvar.
- Börja redigera och avbryt. Kontrollera formulärets rubrik, fält, knapptext och fokus.
- Prova ett tomt namn och ett namn med bara blanksteg. Det ska inte gå att spara.
- Stoppa API-servern och prova att spara. Ett fel ska visas och texten i formuläret ska finnas kvar.
- Skriv `<b>Testmaskin</b>` som namn. Det ska visas som vanlig text, utan fet stil. Text från användare och API sätts med `textContent`.

API-data kontrolleras innan listan visas. Bilder väljs ur vår egen lista över maskintyper. Under väntan skyddas formuläret mot nya sparförsök och uppgifterna återställs först efter ett lyckat anrop.

## Granska ett AI-förslag

Be AI föreslå en liten förbättring. Läs ändringen, förklara vad den gör och kontrollera om den behövs för kursens mål. Prova sidan före och efter ändringen. Behåll bara förslag du förstår och som fungerar. Granskningen följs upp i det praktiska arbetet och presentationen.

## Vad kommer efter kursen?

React och Vue är exempel på frontendramverk som hjälper till att strukturera större gränssnitt. Här har vi använt vanlig JavaScript för att lära oss grunderna som ramverken bygger vidare på. Inget frontendramverk behöver installeras eller byggas in i kursprojektet. Backend tillhandahålls av utbildarens färdiga mock-API.

## Utbildarens automatiska kontroller

Testverktygen är färdiga lärarverktyg och inga nya backenduppgifter. Kör `npm ci` och sedan `npm test` i veckans slutläge. `npm run test:api`, `npm run test:course` och `npm run test:ui` kan köras var för sig.

API-testerna använder en egen tillfällig databas. Kurskontrollerna granskar de nio veckogrenarna och de arton kodstegen. Webbläsartesterna använder Playwright med Google Chrome. Om Chrome inte finns på den vanliga Windows-sökvägen kan utbildaren ange `CHROME_PATH` eller köra `npx playwright install chromium`.
