# Maskindepån – lärarstöd för fyra veckor

Elevens projekt är en ren, platt mapp. Lärarstöd, mock-API, dokumentation och tester ligger separat i `Maskinportalen-lararstod`. Git-grenen `lararstod` innehåller dessa lärarfiler; `v1`–`v4` och `main` innehåller enbart webbplatsen.

| Vecka | Innehåll |
| --- | --- |
| **1 – Sidstruktur, text, bild och grundstil** | Tre sidor, navigation, header/main/footer, korta texter, en enkel bild med src och alt samt grundläggande CSS. |
| **2 – Maskinkort, kontaktformulär och formgivning** | Använd bilder i hårdkodade maskinkort. Bygg kontaktformulärets HTML och CSS och utveckla färger, kanter och avstånd. |
| **3 – Färdigt gränssnitt och responsiv layout** | Färdigställ maskinsidans statiska sökfält, filter, räknare, knappar och formulär. Arbeta med Flexbox, Grid och mobilanpassning. |
| **4 – JavaScript och hela API-flödet** | Klick, DOM, array, sökning, moduler, JSON, GET, POST, PUT, PATCH, DELETE och kvalitet. |

## Elevens filer

```plaintext
Maskinportalen/
├── index.html
├── maskiner.html
├── kontakt.html
├── style.css
└── bilder/
    └── excavator.svg
```

Vecka 1 slutar med verklig text, navigation, kontaktuppgifter, en enkel bild i `bilder/` och grundstil. Bilden introducerar `<img>`, `src` och `alt`. Vecka 2 använder bilderna i hårdkodade maskinkort och bygger kontaktformuläret. Vecka 3 färdigställer det statiska gränssnittet med sökning, filter, räknare, knappar och maskinformulär samt Flexbox, Grid och mobilanpassning. Kontrollerna är inaktiva tills JavaScript aktiverar dem i vecka 4. Inga nya CSS-regler behövs i vecka 4; samma `style.css` används som i slutet av vecka 3.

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
