# Utbildarens färdiga API

Serverkoden är ett färdigt hjälpmedel. Eleverna arbetar med HTML, CSS och JavaScript i webbläsaren och behöver inte bygga en backend.

## Från lokal data till API

- Vecka 1–3 använder hårdkodad data medan struktur, utseende och interaktion byggs tillsammans.
- Vecka 4 introducerar moduler och `fetch`. Live Server visar sidan och `assets/data/machines.json` innehåller samma exempeldata som tidigare. Filen är statisk; statusändringar gäller tills sidan laddas om.
- Vecka 5 ersätts JSON-filen med GET från `/api/machines`. `assets/data/machines.json` tas bort. Servern har sina exempeldata i `mock-api/db.json`. PATCH sparar maskinens status.
- Vecka 6 lägger till formulär och POST för nya maskiner.
- Vecka 7 använder PUT för redigering och DELETE för borttagning.
- Vecka 8 fördjupar validering, vänteläge och felhantering. Vecka 9 kontrollerar extern data och att text visas säkert.

## Starta från vecka 5

Node.js 22 eller senare behövs. Inga npm-paket behöver installeras för att starta servern.

1. Kör `npm start` i projektmappen.
2. Öppna http://localhost:3000 i webbläsaren.
3. Öppna http://localhost:3000/api/machines för att se JSON-data.

Servern visar både sidan och API:t. Live Server kan också användas om API-servern körs. Den medföljande VS Code-inställningen skickar `/api` vidare till port 3000. Starta om Live Server efter byte till `v5`.

Egna API-ändringar sparas i `mock-api/.local-db.json`. För att börja om med exempeldata: stoppa servern och ta bort just den filen innan du startar igen. `mock-api/db.json` är oförändrad startdata och hämtas inte direkt av webbläsaren.
