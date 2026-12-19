# Förberett mock-API – vecka 4

Utbildaren startar servern och förbereder låtsasdatabasen. Eleverna arbetar bara med webbplatsens HTML, CSS och JavaScript. Mockserver och npm-filer finns i lärarstödet, inte i elevmappen.

## Starta lärarens server

Kör `npm start` i `Maskinportalen-lararstod` med Node.js 22 eller senare. Öppna http://localhost:3000 för elevens webbplats eller http://localhost:3000/maskiner.html för listan. JSON finns på http://localhost:3000/api/machines. Standardplatsen för frontend är `../Maskinportalen`; välj annan plats med `FRONTEND_ROOT`.

I `v4-04` läser vi API-svaret separat. Frontend kopplas till GET i `v4-05`. POST kommer i `v4-06`, PUT i `v4-08`, PATCH i `v4-10` och DELETE i `v4-11`. Formulärvalidering och återkoppling utvecklas från `v4-07`. Fram till PATCH ändrar statusknappen bara lokal data; PUT sparar samtidigt maskinens aktuella fält och status.

| Metod | Adress | Svar |
| --- | --- | --- |
| GET | `/api/machines` | 200 och en array med maskiner. |
| GET | `/api/machines/:id` | 200 och en maskin, eller 404. |
| POST | `/api/machines` | 201 och den skapade maskinen. |
| PUT | `/api/machines/:id` | 200 och den ersatta maskinen. |
| PATCH | `/api/machines/:id` | 200 och den uppdaterade maskinen. |
| DELETE | `/api/machines/:id` | 204 utan body. |

POST och PUT skickar `name`, `type` och `status` som JSON med `Content-Type: application/json`. PATCH kan exempelvis skicka `{ "status": "rented" }`. Svaret innehåller även unikt sträng-id och lokal bildsökväg under `bilder/`. Namn är 2–80 tecken; typerna är Grävmaskin, Hjullastare och Dumper; status är available, rented eller service. Fel har HTTP-felkod och `{ "message": "Beskrivning" }`.

Exempeldata finns i `mock-api/db.json` här i lärarstödet. API-ändringar sparas i `mock-api/.local-db.json`. Stoppa servern och ta bort just den lokala datafilen för att börja om med exempeldata. Serverns filer exponeras aldrig som statiska webbplatsfiler. Ett eget API kan användas med samma kontrakt och samma ursprung/proxy som frontend.

Bildgrunderna kommer i vecka 1. Slutet av vecka 3 har redan sökfält, statusfilter och maskinformulär som statisk HTML med inaktiva kontroller. Vecka 4 aktiverar dem med JavaScript och kopplar API-anropen.
