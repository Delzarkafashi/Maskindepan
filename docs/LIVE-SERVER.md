# Öppna veckans version

## Vecka 1–3 och v4-01–v4-02

Öppna `index.html` direkt eller med Live Server. Menyn länkar till `maskiner.html` och `kontakt.html`. Vecka 1 bygger sidstommen, vecka 2 fyller den med hårdkodat innehåll och vecka 3 utvecklar layouten. JavaScript börjar i `v4-01`. Lokala statusändringar gäller tills sidan laddas om.

## v4-03: moduler med lokal data

Öppna med Live Server. Moduler behöver HTTP. De tre maskinerna ligger fortfarande i en lokal JavaScript-array.

## Från v4-04: utbildarens mockserver

1. Kör `npm start` i projektmappen med Node.js 22 eller senare.
2. Öppna http://localhost:3000 och navigera till Maskiner.
3. Öppna http://localhost:3000/api/machines för JSON-svaret.

Servern visar både webbplatsens tre sidor och API:t. Inga npm-paket behöver installeras för att starta den. Den tillhandahålls av utbildaren; eleverna arbetar med frontend.

I `v4-04` läser vi API-svaret separat. Från `v4-05` hämtas listan med GET. POST kommer i `v4-06`, PUT i `v4-08`, PATCH i `v4-10` och DELETE i `v4-11`.

Live Server kan också användas om mockservern körs. Projektets VS Code-inställning skickar `/api` vidare till port 3000. Starta om Live Server när inställningen tillkommer. Behåll API-adressen relativ till sidan för samma ursprung.
