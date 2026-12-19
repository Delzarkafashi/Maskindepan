# Maskindepån – lärarstöd för fyra veckor

Elevens projekt är en ren, platt mapp. Lärarstöd, mock-API, dokumentation och tester ligger separat i `Maskinportalen-lararstod`. Git-grenen `lararstod` innehåller dessa lärarfiler; `v1`–`v4` och `main` innehåller enbart webbplatsen.

| Vecka | Innehåll |
| --- | --- |
| **1 – Sidstruktur, innehåll och grundstil** | Tre sidor, header, navigation, main, footer, korta texter och enkel CSS. |
| **2 – Bilder, maskinkort och formgivning** | Hårdkodade maskiner, lokala bilder, kort, kontaktformulär, färger och avstånd. |
| **3 – Flexbox, Grid och mobilanpassning** | Navigationens layout, kortens rutnät, media queries och olika skärmbredder. |
| **4 – JavaScript och hela API-flödet** | Klick, DOM, array, sökning, moduler, JSON, GET, POST, PUT, PATCH, DELETE och kvalitet. |

## Elevens filer

```plaintext
Maskinportalen/
├── index.html
├── maskiner.html
├── kontakt.html
└── style.css
```

Vecka 1 slutar med verklig text på alla tre sidor, navigation, kontaktuppgifter och grundläggande färg, typsnitt och avstånd. Vecka 2 lägger till hårdkodade maskinkort, formgivning och `bilder/`. Vecka 3 utvecklar samma sidor med Flexbox, Grid och mobilanpassning. JavaScript-filer skapas först vecka 4: först `app.js`, sedan `machines.js` och `api.js` när de behövs.

## Öppna och jämför veckorna

Öppna `index.html` i elevmappen direkt eller med Live Server under vecka 1–3. Byt elevens Git-gren till `v1`, `v2`, `v3` eller `v4` för respektive veckas slutläge. `main` visar samma färdiga webbplats som `v4`.

Varje moment har en egen commit och en förklaring i `kodstegen.json` här i lärarstödet. Vecka 1–3 har två kodsteg vardera och vecka 4 har tretton. Visa en liten ändring, prova resultatet och låt eleven förklara eller ändra något själv.

## Vecka 4: läraren startar färdigt API

Kör `npm start` i **lärarstödets mapp**, med Node.js 22 eller senare. Inga npm-paket behöver installeras för att starta servern. Öppna http://localhost:3000 för den aktuella elevversionen och http://localhost:3000/api/machines för JSON.

Standardplatsen för frontend är syskonmappen `../Maskinportalen`. Ange miljövariabeln `FRONTEND_ROOT` om elevmappen ligger någon annanstans. Servern visar bara elevens tillåtna webbplatsfiler; databas och lärarfiler exponeras inte.

Eleverna bygger frontend. Mock-API och låtsasdatabas är förberedda av utbildaren. Först kopplas lokal interaktion, sedan GET, POST, PUT, PATCH och DELETE. Allt ingår i vecka 4. Läs [API-handledningen](docs/API.md).

## Kontroller och historik

Kör `npm ci` och sedan `npm test` här i lärarstödet med elevmappen på `v4` eller `main`. Testerna använder tillfälliga data. `COURSE_ROOT` kan ange elevrepots plats för Git-kontrollerna och `FRONTEND_ROOT` platsen för webbläsartesterna.

Tidigare lokala versioner är bevarade under taggarna `backup/2026-12-19/fore-ren-elevmapp/main` och `backup/2026-12-19/fore-ren-elevmapp/v1`–`backup/2026-12-19/fore-ren-elevmapp/v4`. Äldre stödverktyg, tidigare lokala API-data och VS Code-inställningen finns sparade i lärarstödet. Inga ändringar har skickats till GitHub.

## Kontaktformuläret

I `v2-02` byggs formuläret på kontaktsidan med namn, e-post, meddelande och grundstil. Skicka-knappen är inaktiv i vecka 2–3. I `v3-02` anpassas fälten för mobil och dator. Från `v4-01` tillkommer `kontakt.js` med submit-händelse, trimning, validering och återkoppling. Formuläret är en lokal övning och skickar inga meddelanden. Riktig leverans kräver ett separat förberett kontakt-API.
