# Maskindepån – steg för steg (4 veckor)

En liten webbplats för maskiner, byggd med HTML, CSS och vanlig JavaScript. Samma tre sidor växer fram under fyra veckor: först struktur, sedan hårdkodat innehåll, därefter layout och sist JavaScript med hela API-flödet.

## Den här grenen: main – Det färdiga fyraveckorsprojektet

Aktuellt kodsteg: **v4-13 – Prova fyraveckorsprojektets flöden och granska kvalitet**.

Prova navigation, mobil, formulär och hela API-flödet. Granska ett litet AI-förslag och kör utbildarens färdiga kontroller.

Starta utbildarens förberedda server med `npm start` och öppna http://localhost:3000. Använd menyn för att gå till Maskiner, eller öppna http://localhost:3000/maskiner.html. Inga npm-paket behöver installeras för att starta servern. Node.js 22 eller senare behövs.

## Veckoplanering

| Vecka | Fokus | Synligt resultat |
| --- | --- | --- |
| **1 – Struktur och navigation** | Skapa sidor, koppla filer och länka mellan sidornas tomma områden. | Hem, Maskiner och Kontakt har header, navigation, main och footer. Menyn fungerar. |
| **2 – Hårdkodat innehåll och enkel CSS** | Rubriker, text, bilder, maskinkort, färger, typsnitt och avstånd. | Sidorna har verkligt innehåll och tre staplade maskinkort skrivna direkt i HTML. |
| **3 – Layout med Flexbox Grid och mobilanpassning** | Placering, rutnät, flexibla bilder, media queries och olika skärmstorlekar. | Samma hårdkodade sidor har en layout som fungerar på mobil och dator. |
| **4 – JavaScript och hela API-flödet** | DOM, händelser, lokal data, sökning, moduler, JSON, GET, POST, PUT, PATCH, DELETE och kvalitet. | JavaScript hämtar, visar, lägger till, redigerar, ändrar status och tar bort maskiner via lärarens färdiga mock-API. |

## Börja med sidornas struktur

```plaintext
Maskindepan/
├── index.html          Hem
├── maskiner.html       Maskinlista
├── kontakt.html        Kontakt
├── css/
│   └── style.css
└── js/
    └── app.js
```

Vecka 1 skapas `head` med sidinformation och `body` med `header`, `nav`, `main` och `footer` på alla tre sidor. Områdena kan vara tomma; menyn kopplar ihop sidorna. CSS och JavaScript kopplas från början, men JavaScript-filen innehåller bara en kommentar till och med vecka 3.

Vecka 2 skrivs text, bilder och tre maskinkort direkt i HTML. Korten är statiska och statusknapparna är inaktiva. Vecka 3 utvecklar samma sidor med Flexbox, Grid och mobilanpassning. Det är först i vecka 4 som knappar, lokal data och API-funktioner kopplas med JavaScript. Maskinsidans kod körs bara där dess element finns.

## Små kodsteg

Vecka 1–3 har två kodsteg vardera. Vecka 4 har tretton kodsteg som börjar med klick och slutar med hela API-flödet och kvalitet. Varje steg har en egen commit och en kort beskrivning i `kodstegen.json`.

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

Visa en liten ändring åt gången: förklara vad vi bygger, skriv koden, titta på resultatet och låt eleven prova själv. Samma maskiner och sidor används genom hela kursen.

## JavaScript och utbildarens mock-API

Utbildaren förbereder mock-API och låtsasdatabas. Eleverna bygger frontend och behöver inte skriva serverkod eller sköta databas. Den medföljande servern är ett färdigt lärarverktyg som kan användas direkt eller ersättas med utbildarens API med samma kontrakt.

I `v4-01` och `v4-02` ändras status lokalt. I `v4-03` tillkommer sökning, filter och moduler. I `v4-04` läser vi API:ts JSON separat; i `v4-05` hämtar frontend med GET. POST kommer i `v4-06`, PUT i `v4-08`, PATCH i `v4-10` och DELETE i `v4-11`. Statusknappen ändrar bara den lokala listan fram till PATCH; PUT sparar samtidigt maskinens aktuella uppgifter och status. Validering, vänteläge och felåterkoppling utvecklas tillsammans med formuläret.

## Git-grenar och Kodstegen

`v1`, `v2`, `v3` och `v4` visar de fyra veckornas slutlägen. Varje vecka bygger på föregående, och `main` visar slutprojektet. De tidigare nio veckornas versioner finns kvar under taggarna `backup/2026-12-19/fore-fyraveckorskurs/main` och `backup/2026-12-19/fore-fyraveckorskurs/v1` till `backup/2026-12-19/fore-fyraveckorskurs/v9`. De gamla lokala grenarna `v5`–`v9` är arkiverade där. Fjärrgrenarna ändras först när utbildaren väljer att publicera det nya upplägget.

Manifestets `commitSubject` identifierar varje kodsteg entydigt. Filsökvägarna är relativa till repot så att Kodstegen i Lärverket kan visa kod och förhandsvisning för varje steg. Kursmål 17 följs upp i praktiskt arbete och presentationer. Inget frontendramverk behövs.
