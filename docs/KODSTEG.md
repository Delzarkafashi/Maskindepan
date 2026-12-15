# Maskindepån i Kodstegen

Maskindepån är ett kursrepo för HTML, CSS och Vanilla JavaScript. **Kodstegen är en separat, återanvändbar modul i Lärverket.** Det här repot innehåller kurskoden och manifestet `kodstegen.json`; det implementerar inte Lärverkets editor, förhandsvisning eller Git-adapter.

## Versioner och steg

Varje veckobranch innehåller föregående veckas arbete och veckans två nya kodsteg. `v1` innehåller HTML, `v2` lägger till CSS och så vidare till `v9`. `main` innehåller det färdiga projektet.

| Branch | Steg             | Undervisningsfokus                                          |
| ------ | ---------------- | ----------------------------------------------------------- |
| `v1`   | `v1-01`, `v1-02` | Semantisk HTML, innehåll och maskinbilder.                  |
| `v2`   | `v2-01`, `v2-02` | Färg, typografi, boxmodellen och Flexbox.                   |
| `v3`   | `v3-01`, `v3-02` | CSS Grid, media queries och olika skärmbredder.             |
| `v4`   | `v4-01`, `v4-02` | Arrayer, objekt, funktioner, loopar och villkor.            |
| `v5`   | `v5-01`, `v5-02` | DOM, dynamiska kort och händelser.                          |
| `v6`   | `v6-01`, `v6-02` | JavaScript-moduler, sökning, filter och lokalt formulär.    |
| `v7`   | `v7-01`, `v7-02` | Färdigt mock-API, JSON, fetch, async/await och HTTP.        |
| `v8`   | `v8-01`, `v8-02` | POST, PUT, PATCH, DELETE, validering och fel.               |
| `v9`   | `v9-01`, `v9-02` | Säker presentation, tillgänglighet, test och AI-granskning. |

I vecka 4 undersöks data i webbläsarens konsol. Resultatet på sidan behöver därför inte förändras vid varje JavaScript-steg. Från vecka 5 uppdateras sidan med DOM. Lokala ändringar i vecka 5–6 försvinner vid omladdning. Från vecka 7 är API:t datakällan och vecka 8 tillför skrivoperationerna.

## Manifestets kontrakt

`kodstegen.json` använder `schemaVersion: 1` och svenska (`language: "sv"`). Varje element i `weeks` beskriver en branch med `id`, veckonummer, rubrik, förklaring och en ordnad lista `steps`.

Varje steg innehåller:

- `id`: stabilt steg-id, till exempel `v3-02`.
- `title` och `description`: rubrik och kort pedagogisk förklaring till vänster om resultatet.
- `files`: filer som är relevanta att visa för steget, relativt repots rot.
- `commitSubject`: den exakta första raden i stegets Git-commit.

Filreferenserna anger vad utbildaren kan visa. De är inte en lista över allt som behövs för att köra sidan. Förhandsvisningen behöver repots fullständiga filstruktur vid det aktuella steget, inklusive bilder, CSS och importerade moduler.

## Så kan Lärverket läsa ett kursrepo

1. Konfigurera kursen med dess eget repo och läs manifestet från `main`.
2. Läs veckans branch, till exempel `v3`, och hitta committen vars subject exakt motsvarar stegets `commitSubject`.
3. Kräv en entydig matchning inom veckobranchen. Spara sedan commit-hashen i Lärverket så att ett publicerat steg kan låsas till en bestämd version.
4. Läs filerna vid den committen till den befintliga kodeditorn och visa stegets förklaring.
5. Förhandsvisa hela projektversionen med korrekta relativa adresser och byt version när användaren väljer **Nästa/Föregående**.

Exempel på hur en adapter kan läsa commits och filer lokalt:

```sh
git log v3 --format="%H%x09%s"
git show <commit-hash>:index.html
git show <commit-hash>:css/style.css
```

Adaptern ska jämföra hela subject-strängen, inte bara söka efter en del av den. Den ska ge ett tydligt fel om ett steg saknas eller om flera commits har samma subject. Om historiken ändras behöver utbildaren kontrollera kopplingen innan kursen publiceras igen.

Detta är ett integrationsförslag och manifest för kursrepot. Lärverkets adapter behöver fortfarande implementera hämtning, versionsval och förhandsvisning. Samma flöde ska kunna användas för en annan kurs med ett annat repo och manifest.

## Köra respektive version

För `v1`–`v6` räcker en lokal statisk HTTP-server från repots rot. Använd HTTP även när HTML kan öppnas direkt, eftersom JavaScript-moduler i vecka 6 behöver en webborigin. Ingen byggprocess behövs.

För `v7`–`v9` och `main` startas utbildarens medföljande mock-API enligt README. Det serverar både frontend och `/api/machines`, så att sidan och API:t använder samma origin. API:t är redan konfigurerat; studenterna ska använda det från frontend och behöver inte utveckla backend eller hantera en databas.

När Kodstegen visar API-stegen behöver förhandsvisningen tillgång till ett API. En isolerad övningsinstans per session eller en lokal testinstans ger förutsägbara resultat vid CRUD. Att bara visa HTML i en `srcdoc`-iframe räcker inte för dessa steg om relativa moduler, resurser och API-adresser inte kan lösas. Val av förhandsvisningsmiljö hör till Lärverkets integration.

## Praktisk kvalitet i vecka 9

Kontrollera följande tillsammans med studenterna i det färdiga projektet:

- Sökning och filter fungerar tillsammans, även när inga maskiner matchar.
- Lägg till, redigera, ändra status och ta bort uppdaterar rätt maskin och kan kontrolleras efter omladdning.
- Tomma och ogiltiga värden ger begripliga fel utan att användarens inmatning försvinner.
- Ett misslyckat API-anrop ger återkoppling och lämnar sidan i ett användbart läge.
- Maskinnamn som innehåller `<`, `>` eller citattecken presenteras som text. Externa data ska inte sammanfogas till körbar HTML.
- Formulär, knappar och dialoger kan användas med tangentbord. Fokus och felmeddelanden går att uppfatta.
- Layouten fungerar på smal och bred skärm utan att innehåll eller viktiga knappar försvinner.

Använd ett AI-förslag som ett konkret granskningsmoment: be studenten förklara vad ändringen gör, jämföra med kursens krav, undersöka eventuella risker och testa beteendet före och efter. Acceptera bara ändringar som studenten kan förstå och kontrollera. Kursmål 17 följs upp i detta praktiska arbete och när studenten presenterar sin lösning; separata reflektionsuppgifter behövs inte.

Avsluta med en orientering om hur komponenter, tillstånd och rendering kan organiseras i frontendramverk. Maskindepån fortsätter använda Vanilla JavaScript och kräver inget ramverk.

## Teknikreferenser för utbildaren

- [MDN: använda Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) förklarar varför HTTP-fel behöver kontrolleras med `response.ok`.
- [MDN: textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) beskriver skillnaden mellan att presentera text och att tolka en sträng som HTML.
- [MDN: AbortSignal.timeout](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static) beskriver tidsgränser för API-anrop och `TimeoutError`.
