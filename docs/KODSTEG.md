# Nitton kodsteg i fyra veckor

| Vecka | Innehåll |
| --- | --- |
| **1 – Sidstruktur, innehåll och grundstil** | Tre sidor, header, navigation, main, footer, korta texter och enkel CSS. |
| **2 – Bilder, maskinkort och formgivning** | Hårdkodade maskiner, lokala bilder, kort, status, färger och avstånd. |
| **3 – Flexbox, Grid och mobilanpassning** | Navigationens layout, kortens rutnät, media queries och olika skärmbredder. |
| **4 – JavaScript och hela API-flödet** | Klick, DOM, array, sökning, moduler, JSON, GET, POST, PUT, PATCH, DELETE och kvalitet. |

| Kodsteg | Moment |
| --- | --- |
| v1-01 | Skapa rena HTML-sidor med en gemensam CSS-fil. |
| v1-02 | Fyll sidstommen med meny text och grundstil. |
| v2-01 | Ge maskinsidan ett bildkort och enkel kortstil. |
| v2-02 | Bygg tre maskinkort och kontaktformulärets HTML och CSS. |
| v3-01 | Ordna sidhuvud meny och maskinkort med Flexbox och Grid. |
| v3-02 | Gör den statiska webbplatsen tydlig på mobil och dator. |
| v4-01 | Aktivera statusknappar och räkna maskiner. |
| v4-02 | Bygg kort från objekt och en array. |
| v4-03 | Filtrera maskinlistan och dela JavaScript i moduler. |
| v4-04 | Undersök lärarens API och JSON-svar. |
| v4-05 | Hämta maskiner med GET från det färdiga API:t. |
| v4-06 | Spara nya maskiner med formulär och POST. |
| v4-07 | Visa validering väntan och sparfel. |
| v4-08 | Redigera maskiner via formuläret och PUT. |
| v4-09 | Återställ redigeringsläget med Avbryt. |
| v4-10 | Spara maskinstatus med PATCH. |
| v4-11 | Bekräfta och ta bort med DELETE. |
| v4-12 | Kontrollera hämtade uppgifter och säkra bildval. |
| v4-13 | Granska och prova hela projektets flöden. |

Manifestet ligger i lärarstödets gren `lararstod`. `commitSubject` pekar entydigt på stegets commit i elevgrenen. `files` är relativa sökvägar till elevens kod i samma commit. För API-introduktionen `v4-04` och kvalitetsgenomgången `v4-13` är elevkoden oförändrad; lärarhandledningen finns i manifestets separata `teacherFiles` i lärarstödet.

Vecka 1 slutar med text, meny och grundstil. Vecka 2 bygger hårdkodade bildkort och vecka 3 deras responsiva layout. Inga JavaScript-filer finns före vecka 4. I vecka 4 kommer statusknappar, array/DOM och moduler före API-kopplingen. Läraren står för server och databas.

Kontaktformuläret introduceras i `v2-02` med HTML/CSS, får responsiv layout i `v3-02` och validering och återkoppling från `v4-01` via `kontakt.js`. Ingen leverans sker i övningsformuläret.
