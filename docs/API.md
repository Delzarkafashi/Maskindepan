# Utbildarens färdiga mock-API – vecka 4

Utbildaren förbereder server och låtsasdatabas. Eleverna bygger webbplatsens frontend och anropar ett färdigt API. De behöver inte implementera backend eller installera en databas. Servern i `mock-api/` är ett medföljande lärarverktyg.

## Koppla frontend steg för steg

| Kodsteg | Ny funktion |
| --- | --- |
| v4-01–v4-03 | Lokal interaktion, array, DOM, sökning, filter och moduler. |
| v4-04 | Starta det färdiga API:t och läs GET-svarets JSON i webbläsaren. Frontend använder ännu lokal data. |
| v4-05 | Hämta listan med fetch/GET, async/await och try/catch. |
| v4-06–v4-07 | Formulär med POST, validering, vänteläge och felåterkoppling. |
| v4-08–v4-09 | Redigering med PUT och återställning med Avbryt. |
| v4-10 | Statusknappen sparar med PATCH. |
| v4-11 | Bekräfta borttagning och skicka DELETE. |
| v4-12–v4-13 | Kontroll av extern data, säker text, bilder och kvalitet. |

Fram till `v4-10` ändrar statusknappen bara den lokala listan. PUT skickar maskinens aktuella uppgifter inklusive status. Alla API-funktioner ingår i vecka 4.

## Starta

Kör `npm start` med Node.js 22 eller senare. Inga npm-paket behövs för servern. Öppna http://localhost:3000 för Hem, http://localhost:3000/maskiner.html för maskinlistan och http://localhost:3000/api/machines för JSON.

Exempeldata finns i `mock-api/db.json`. Egna ändringar sparas i `mock-api/.local-db.json`. För att börja om: stoppa servern och ta bort just `.local-db.json` innan nästa start. Webbläsaren anropar API:t och läser inte serverns datafiler direkt.

## Kontrakt för ett eget förberett API

| Metod | Adress | Svar |
| --- | --- | --- |
| GET | `/api/machines` | 200 och en array med maskiner. |
| GET | `/api/machines/:id` | 200 och en maskin, eller 404. |
| POST | `/api/machines` | 201 och den skapade maskinen. |
| PUT | `/api/machines/:id` | 200 och den ersatta maskinen. |
| PATCH | `/api/machines/:id` | 200 och den uppdaterade maskinen. |
| DELETE | `/api/machines/:id` | 204 utan body. |

POST och PUT skickar `name`, `type` och `status` som JSON med `Content-Type: application/json`. PATCH kan exempelvis skicka `{ "status": "rented" }`. Svaret innehåller även ett unikt sträng-id. Namn ska vara 2–80 tecken. Typerna är `Grävmaskin`, `Hjullastare` och `Dumper`; status är `available`, `rented` eller `service`. Fel svarar med HTTP-felkod och `{ "message": "Beskrivning" }`.

Frontend väljer lokala bilder från maskintypen. Basadressen finns i `js/api.js`. Servera eget API via samma ursprung eller konfigurera motsvarande proxy, som i den medföljande Live Server-inställningen.
