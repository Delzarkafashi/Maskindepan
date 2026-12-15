# Maskindepån – Veckoplanering (9 veckor)

Detta repo ska innehålla kursprojektet **Maskindepån**, en webbplats med grävmaskiner och andra maskiner. Projektet byggs successivt med HTML, CSS och Vanilla JavaScript. Varje vecka bygger vidare på föregående veckas kod och delas upp i mindre kodsteg i **Kodstegen i Lärverket**.

Det här dokumentet är den sparade planen som vi utgår från när projektet byggs och återanvänds.

## Starta projektet

**Vecka 7 och framåt:** installera Node.js 22 eller senare och kör:

```sh
npm start
```

Öppna **http://localhost:3000**. Samma färdigkonfigurerade server levererar webbsidan och API:t på `/api/machines`. Inga npm-paket behövs för att köra projektet. Om porten är upptagen kan utbildaren ange en annan port med miljövariabeln `PORT`.

Utbildaren tillhandahåller `mock-api/` färdigt. Studenterna arbetar med frontend och anropar API:t. Egna ändringar sparas lokalt i `mock-api/.local-db.json`, som inte skickas till GitHub. För att återställa övningsdatan: stoppa servern, radera just den lokala filen och starta igen. `mock-api/db.json` är oförändrad startdata.

**Vecka 1–6:** kör en vanlig statisk HTTP-server i repots rot, exempelvis `python -m http.server 5500`, och öppna http://localhost:5500. Vecka 1–3 fungerar även genom att öppna `index.html` direkt. ES-moduler från vecka 6 behöver HTTP. I vecka 4 visas JavaScript-resultaten i webbläsarens konsol, medan sidan fortfarande visar statiska kort. Ändringar vecka 5–6 finns bara i minnet och återställs vid omladdning.

Byt vecka med exempelvis `git switch v3`. Varje `vN` innehåller föregående veckas kod och nästa veckas förbättringar. `main` ska innehålla slutversionen.

## Veckoplanering

| Vecka | Tekniskt innehåll | Vad vi bygger i Maskindepån |
| --- | --- | --- |
| **1 – HTML** | Dokumentstruktur, semantik, rubriker, listor, länkar och bilder. | En statisk webbsida som presenterar Maskindepån och dess maskiner. |
| **2 – CSS** | Selektorer, färger, typsnitt, boxmodellen och Flexbox. | Navigation, maskinkort, statusmarkeringar och visuell design. |
| **3 – Responsiv design** | CSS Grid, media queries och responsiv layout. | En maskinöversikt som fungerar på mobil, surfplatta och dator. |
| **4 – JavaScript grunder** | Variabler, funktioner, villkor, loopar, arrayer och objekt. | Lokal testdata med maskinernas namn, typ och status. |
| **5 – DOM och händelser** | DOM-manipulation, event listeners och dynamiskt innehåll. | Dynamiska maskinkort, interaktiva knappar och ändring av maskinstatus. |
| **6 – Interaktivitet och moduler** | Filtrering, sökning, formulär, användarinmatning och JavaScript-moduler. | Sökfunktion, filtrering och formulär för att lägga till maskiner lokalt. |
| **7 – REST API** | Fetch, JSON, async/await, HTTP-metoder och statuskoder. | Ersätta lokal testdata med information från ett färdigt mock-API. |
| **8 – CRUD och felhantering** | GET, POST, PUT, PATCH, DELETE, formulärvalidering och felhantering. | Lägga till, redigera, uppdatera och ta bort maskiner via API. |
| **9 – Säkerhet och kvalitet** | Frontendsäkerhet, säker presentation av extern data, testning, AI-stödd kodgranskning och orientering om frontendramverk. | Förbättra, testa och färdigställa Maskindepån samt kritiskt granska AI:s förbättringsförslag. |

## Projektets utveckling

| Period | Resultat | Teknik |
| --- | --- | --- |
| **Vecka 1–3** | Statisk och responsiv webbplats. | HTML + CSS |
| **Vecka 4–6** | Interaktiv webbplats med lokal data. | HTML + CSS + JavaScript |
| **Vecka 7–9** | Komplett frontend med API-kommunikation. | HTML + CSS + JavaScript + REST API |

## Planerad filstruktur

```plaintext
Maskindepan/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── api.js
│   └── machines.js
├── assets/
│   └── images/
├── mock-api/
│   └── db.json
└── README.md
```

Filer och mappar introduceras successivt när de behövs i undervisningen.

## Planerade Git-grenar

| Branch | Innehåll |
| --- | --- |
| `main` | Färdiga projektet |
| `v1` | Vecka 1 – HTML |
| `v2` | Vecka 2 – HTML + CSS |
| `v3` | Vecka 3 – Responsiv design |
| `v4` | Vecka 4 – JavaScript och lokal data |
| `v5` | Vecka 5 – DOM och händelser |
| `v6` | Vecka 6 – Interaktivitet och moduler |
| `v7` | Vecka 7 – API-kommunikation |
| `v8` | Vecka 8 – CRUD och felhantering |
| `v9` | Vecka 9 – Färdigställande |

## Gemensamma principer

- Varje vecka delas upp i mindre, pedagogiska kodsteg.
- Varje kodsteg visar förändringen i koden och det visuella resultatet.
- Kursmål 17 är inbakat i de praktiska momenten och följs upp när studenterna presenterar sina lösningar. Inga separata reflektionsuppgifter behövs.
- Mock-API:t tillhandahålls färdigkonfigurerat av utbildaren.
- Ingen backendutveckling, databashantering eller användning av frontendramverk krävs av studenterna.

## Koppling till Kodstegen i Lärverket

- Kodstegen byggs som en återanvändbar modul i en egen mapp, `kodsteg/`, i Lärverket, ungefär som LAAI.
- Modulen återanvänder den befintliga kodeditorn och liveförhandsvisningen.
- Vänster sida visar kod och en kort förklaring för det aktuella steget.
- Höger sida visar resultatet, som uppdateras när användaren går mellan stegen med **Nästa/Föregående**.
- Utbildaren ska kunna lägga upp stegen och visa hur lösningen byggs upp.
- Varje kurs ska kunna kopplas till sitt eget repo, där koden utvecklas vecka för vecka.
- Samma modul ska fungera för flera kurser och olika repon, utan att vara låst till Maskindepån.

Maskindepån är kursprojektet i detta repo. Kodstegen är den återanvändbara modulen i Lärverket som visar projektets utveckling under de nio veckorna.
