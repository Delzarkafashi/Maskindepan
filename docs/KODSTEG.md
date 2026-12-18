# Kodsteg i Maskindepån

Varje veckogren `v1`–`v9` slutar med en enkel version för veckans lärandemål. Varje vecka har två små kodsteg. HTML, CSS och JavaScript byggs tillsammans från början, med samma få maskiner genom hela kursen.

Sidans visuella delar kommer stegvis under de första fyra veckorna. Vi börjar med text och status, lägger till bilder och kort, bygger navigation och rutnät och lägger sedan till synliga sökfält. Varje vecka visar en tydlig förändring på sidan.

`kodstegen.json` beskriver stegen. Varje `commitSubject` pekar på en egen commit. Visa filerna från den committen och jämför med föregående steg för att följa hur koden och sidan växer.

| Vecka | Det vi bygger vidare med |
| --- | --- |
| 1 | En enkel textsida med grundläggande stil och en statusknapp. |
| 2 | Bilder och tre staplade kort i HTML, sedan en räknare för tillgängliga maskiner. |
| 3 | Navigation och responsivt rutnät, sedan samma maskiner i en array och kort som skapas med DOM. |
| 4 | Synligt sökfält och statusfilter, sedan moduler och `fetch` av samma exempeldata från en JSON-fil. |
| 5 | Läs från utbildarens färdiga mock-API med GET och spara status med PATCH. |
| 6 | Bygg formuläret och spara nya maskiner med POST. |
| 7 | Redigera med PUT och ta bort med DELETE. |
| 8 | Förbättra formulärvalidering, vänteläge och felmeddelanden. |
| 9 | Kontrollera extern data, prova flödena och granska ett litet AI-förslag. |

Vecka 1–3 och steg `v4-01` använder vanliga script och kan öppnas direkt i webbläsaren. I `v4-02` delas JavaScript upp i moduler och den hårdkodade listan ersätts av `assets/data/machines.json`. Det steget öppnas med Live Server. I vecka 5 ersätts JSON-filen av API-anrop; serverns exempeldata finns i `mock-api/db.json`.

Servern och testverktygen tillhandahålls av utbildaren. Eleverna arbetar med frontend och behöver inte skriva backendkod, sköta en databas eller använda ett frontendramverk. Lägg bara till det som behövs för veckans moment.
