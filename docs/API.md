# Utbildarens färdiga API

Serverkoden är ett färdigt hjälpmedel. Eleverna arbetar med HTML, CSS och JavaScript i webbläsaren och behöver inte bygga backend eller sköta en databas.

## Från lokal data till API

- Vecka 1 börjar med filer och head/header/main/footer, sedan verkligt textinnehåll, enkel CSS och ett statusklick.
- Vecka 2 lägger till bild, navigation och tre staplade kort med räknare. Vecka 3 utvecklar layouten och skapar samma kort från en array med DOM.
- Vecka 4 lägger till sökning och statusfilter och delar sedan JavaScript i moduler. Datan är fortfarande hårdkodad.
- I `v5-01` startar vi mockservern och öppnar `/api/machines` i webbläsaren för att läsa GET-svaret och dess JSON. Frontend använder ännu lokal data.
- I `v5-02` kopplas frontend till GET med fetch, async/await och try/catch. JSON lärs med API:ts svar; frontend har ingen separat statisk JSON-fil.
- Vecka 6 lägger till formulär och POST. Därefter förbättras trimning, validering, vänteläge och återkoppling vid fel.
- Vecka 7 använder samma formulär för PUT och lägger sedan till Avbryt, återställning och fokus.
- I `v8-01` ersätts statusknappens lokala ändring med PATCH. I `v8-02` tillkommer DELETE efter bekräftelse.
- Vecka 9 kontrollerar extern data, säkra bilder och säker text och provar hela flödet.

Statusknappen ändrar alltså den lokala listan fram till vecka 8. POST sparar nya maskiner från vecka 6 och PUT sparar redigering från vecka 7.

PUT skickar den aktuella maskinens fält och kan därmed också spara dess status. PATCH i vecka 8 gör själva statusknappen till ett sparande API-anrop.

## Starta från vecka 5

Node.js 22 eller senare behövs. Inga npm-paket behöver installeras för att starta servern.

1. Kör `npm start` i projektmappen.
2. Öppna http://localhost:3000 för sidan.
3. Öppna http://localhost:3000/api/machines för JSON-svaret.

Servern visar både sidan och API:t. Live Server kan också användas om API-servern körs. Den medföljande VS Code-inställningen skickar `/api` vidare till port 3000. Starta om Live Server efter byte till `v5`.

Exempeldata finns i `mock-api/db.json`. Egna API-ändringar sparas i `mock-api/.local-db.json`. För att börja om med exempeldata: stoppa servern och ta bort just `.local-db.json` innan du startar igen. Webbläsaren läser API-svaret och hämtar inte serverns datafiler direkt.
