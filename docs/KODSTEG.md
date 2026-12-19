# Kodsteg i Maskindepån – fyra veckor

Kursen består av `v1`–`v4` och nitton kodsteg: två per vecka under vecka 1–3 och tretton steg under vecka 4. Varje steg har en egen commit, en kort förklaring och relativa filsökvägar i `kodstegen.json`.

| Vecka | Fokus | Synligt resultat |
| --- | --- | --- |
| **1 – Struktur och navigation** | Skapa sidor, koppla filer och länka mellan sidornas tomma områden. | Hem, Maskiner och Kontakt har header, navigation, main och footer. Menyn fungerar. |
| **2 – Hårdkodat innehåll och enkel CSS** | Rubriker, text, bilder, maskinkort, färger, typsnitt och avstånd. | Sidorna har verkligt innehåll och tre staplade maskinkort skrivna direkt i HTML. |
| **3 – Layout med Flexbox Grid och mobilanpassning** | Placering, rutnät, flexibla bilder, media queries och olika skärmstorlekar. | Samma hårdkodade sidor har en layout som fungerar på mobil och dator. |
| **4 – JavaScript och hela API-flödet** | DOM, händelser, lokal data, sökning, moduler, JSON, GET, POST, PUT, PATCH, DELETE och kvalitet. | JavaScript hämtar, visar, lägger till, redigerar, ändrar status och tar bort maskiner via lärarens färdiga mock-API. |

| Kodsteg | Vad vi bygger |
| --- | --- |
| **v1-01** | Skapa tre sidstommar och koppla deras filer. |
| **v1-02** | Koppla ihop sidstommarna med en gemensam meny. |
| **v2-01** | Fyll sidorna med innehåll och ett hårdkodat bildkort. |
| **v2-02** | Utöka HTML-listan till tre statiska maskinkort. |
| **v3-01** | Placera menyn med Flexbox och korten med Grid. |
| **v3-02** | Anpassa sidornas layout för mobil och dator. |
| **v4-01** | Aktivera maskinernas statusknappar med JavaScript. |
| **v4-02** | Skapa samma maskinkort från en lokal array. |
| **v4-03** | Sök och filtrera lokal data i JavaScript-moduler. |
| **v4-04** | Läs JSON från utbildarens färdiga mock-API. |
| **v4-05** | Hämta maskiner från API med fetch och GET. |
| **v4-06** | Lägg till maskiner med formulär och POST. |
| **v4-07** | Validera formuläret och behåll uppgifter vid fel. |
| **v4-08** | Redigera maskiner med samma formulär och PUT. |
| **v4-09** | Avbryt redigering och återställ formulärets fokus. |
| **v4-10** | Spara statusknappens ändringar med PATCH. |
| **v4-11** | Ta bort maskiner med bekräftelse och DELETE. |
| **v4-12** | Kontrollera API-data och visa text och bilder säkert. |
| **v4-13** | Prova fyraveckorsprojektets flöden och granska kvalitet. |

Vecka 1 bygger tre HTML-sidor med tomma sidområden och en fungerande meny. Vecka 2 fyller sidorna med hårdkodad HTML och enkel CSS. Vecka 3 ändrar layouten utan att skapa kort med JavaScript. Den kopplade `js/app.js` är därför enbart en kommentar till och med `v3-02`.

Vecka 4 börjar med lokal interaktion, array, objekt och DOM. Moduler kommer i `v4-03`. I `v4-04` undersöks utbildarens färdiga API separat; först `v4-05` kopplar frontend till GET. POST, PUT, PATCH och DELETE utvecklas därefter i samma vecka. JSON lärs med API:ts svar. Eleverna bygger ingen backend eller databas.

Visa ändringen mellan stegens commits och prova resultatet i webbläsaren. Alla tre sidor ska vara navigerbara genom kursen. `main` visar samma slutprojekt som vecka 4.
