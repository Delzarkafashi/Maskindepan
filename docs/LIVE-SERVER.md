# Öppna veckans version

## Vecka 1–3

Öppna `index.html` i webbläsaren eller använd Live Server. HTML, CSS och JavaScript byggs gradvis tillsammans med hårdkodad data. Lokala ändringar i listan försvinner när sidan laddas om.

## Vecka 4

Öppna projektet med Live Server. JavaScript använder nu moduler, så sidan behöver visas via HTTP. Från steg `v4-02` används också `fetch` för att läsa `assets/data/machines.json`.

## Vecka 5–9

1. Kör `npm start` i projektmappen med Node.js 22 eller senare.
2. Öppna http://localhost:3000 i webbläsaren.

Servern är utbildarens färdiga verktyg och visar både sidan och API:t. Inga npm-paket behöver installeras för att starta den.

Använder du Live Server i VS Code behöver övningsservern fortfarande köras. Projektets inställning skickar `/api` vidare till port 3000. Starta om Live Server efter byte till `v5`.

JSON-filen från vecka 4 tas bort i vecka 5. Frontend hämtar nu maskiner från API:t. Status sparas från vecka 5, nya maskiner från vecka 6 och redigering och borttagning från vecka 7.
