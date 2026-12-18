# Öppna veckans version

## Vecka 1–3 och steg v4-01

Öppna `index.html` i webbläsaren eller använd Live Server. Dessa steg använder vanliga script och lokal data. Lokala statusändringar gäller tills sidan laddas om.

I `v1-01` skapas och kopplas HTML-, CSS- och JavaScript-filerna. Head innehåller sidinformation; header, main och footer är de synliga områden som fylls gradvis. I `v1-02` kommer verkligt textinnehåll, grundstil och det första statusklicket. Bilder och navigation tillkommer i vecka 2, layout och DOM i vecka 3 och sökning och statusfilter i `v4-01`.

## Steg v4-02

Öppna projektet med Live Server. JavaScript använder nu moduler och behöver visas via HTTP. Datan är fortfarande hårdkodad och listan fungerar som tidigare.

## Vecka 5–9

1. Kör `npm start` med Node.js 22 eller senare.
2. Öppna http://localhost:3000 för sidan.
3. Öppna http://localhost:3000/api/machines för att läsa JSON.

I `v5-01` undersöker vi API-svaret i webbläsaren medan frontend använder lokal data. I `v5-02` hämtar frontend listan med fetch/GET. Nya maskiner sparas från vecka 6 och redigering från vecka 7. Statusknappen blir ett PATCH-anrop i `v8-01`; DELETE tillkommer i `v8-02`.

Servern är utbildarens färdiga verktyg och visar både sidan och API:t. Inga npm-paket behöver installeras för att starta den. Eleverna bygger ingen backend och behöver inget frontendramverk.

Använder du Live Server i VS Code behöver övningsservern fortfarande köras. Projektets inställning skickar `/api` vidare till port 3000. Starta om Live Server efter byte till `v5`.
