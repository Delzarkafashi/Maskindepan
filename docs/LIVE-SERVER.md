# Visa elevens version

Vecka 1–3: öppna elevmappens `index.html` direkt eller med Live Server. Menyn kopplar ihop alla tre sidor. Vecka 1 har redan korta texter och grundstil; vecka 2 lägger till bilder och maskinkort; vecka 3 anpassar layouten.

JavaScript börjar först i `v4-01`. `v4-01` och `v4-02` fungerar direkt eller med Live Server. Från `v4-03` används moduler och sidan behöver HTTP.

Från `v4-04` startar utbildaren `npm start` i den separata mappen `Maskinportalen-lararstod`. Öppna http://localhost:3000. Den förberedda servern visar både elevens rena frontendmapp och API:t. Frontend hämtar med GET från `v4-05`.

Om Live Server används även för API-delen behövs en proxy för `/api` till port 3000. Enklast är att använda den förberedda servern och samma ursprung. Den tidigare lokala VS Code-portinställningen är sparad bland lärarstödets äldre filer.

Bildgrunderna kommer i vecka 1. Slutet av vecka 3 har redan sökfält, statusfilter och maskinformulär som statisk HTML med inaktiva kontroller. Vecka 4 aktiverar dem med JavaScript och kopplar API-anropen.
