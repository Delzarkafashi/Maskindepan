# Öppna veckans version

## Vecka 1–3

Öppna `index.html` i webbläsaren eller använd Live Server. Dessa veckor använder vanliga script. Från vecka 2 finns en statusknapp; lokala statusändringar försvinner när sidan laddas om.

HTML, CSS och JavaScript byggs gradvis tillsammans. I vecka 1 skapas och kopplas `index.html`, `css/style.css` och `js/app.js`. `<head>` innehåller sidinformation, medan header, main och footer förbereds som synliga områden och sedan får rubriker och lite CSS. JavaScript-filen innehåller först en kommentar.

I vecka 2 fylls områdena med beskrivning och navigation, kontakt och ett bildkort. JavaScript får sin första funktion i `v2-02`. Vecka 3 lägger till tre kort, räknare och responsivt rutnät och flyttar därefter maskinerna till en array som skapar kort med DOM.

## Vecka 4

Steg `v4-01` lägger till synligt sökfält och statusfilter. Det använder ett vanligt script och kan fortfarande öppnas direkt i webbläsaren.

Från steg `v4-02` öppnar du projektet med Live Server. JavaScript använder nu moduler och `fetch` för att läsa `assets/data/machines.json`, så sidan behöver visas via HTTP. Den visuella listan och filtren behålls när datakällan byts.

## Vecka 5–9

1. Kör `npm start` i projektmappen med Node.js 22 eller senare.
2. Öppna http://localhost:3000 i webbläsaren.

Servern är utbildarens färdiga verktyg och visar både sidan och API:t. Inga npm-paket behöver installeras för att starta den. Eleverna behöver inte bygga backend eller installera något frontendramverk.

Använder du Live Server i VS Code behöver övningsservern fortfarande köras. Projektets inställning skickar `/api` vidare till port 3000. Starta om Live Server efter byte till `v5`.

JSON-filen från `v4-02` tas bort i vecka 5. Frontend hämtar nu maskiner från API:t. Status sparas från vecka 5, nya maskiner från vecka 6 och redigering och borttagning från vecka 7.
