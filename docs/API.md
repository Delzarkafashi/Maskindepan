# Utbildarens färdiga API

Serverkoden är ett färdigt hjälpmedel. Eleverna arbetar med HTML, CSS och JavaScript i webbläsaren.

1. Kör `npm start` i projektmappen.
2. Öppna http://localhost:3000 i webbläsaren.
3. Öppna http://localhost:3000/api/machines för att se JSON-data.

Vecka 7 använder GET för att hämta startdata. Formuläret och statusknapparna ändrar fortfarande bara den lokala listan. Från vecka 8 sparas ändringarna via API:t.

Live Server kan också användas om API-servern körs. Den medföljande VS Code-inställningen skickar API-anrop vidare till port 3000. Starta om Live Server efter att inställningen har hämtats.

Egna API-ändringar sparas i `mock-api/.local-db.json`. Vill du börja om med exempeldata: stoppa servern och ta bort just den filen innan du startar igen.
