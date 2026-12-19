# Vecka 4: prova hela fyraveckorsprojektet

Vecka 1 gav sidstomme, navigation, första texterna och enkel CSS. Vecka 2 tillförde bilder, maskinkort och formgivning och vecka 3 responsiv layout. Under vecka 4 har samma maskinsida fått JavaScript och hela API-flödet. Server och låtsasdatabas är utbildarens färdiga hjälpmedel.

## Prova som användare

- Navigera mellan Hem, Maskiner och Kontakt och tillbaka. Prova mobil, dator, Tab och Enter.
- Sök efter namn, välj status och prova en sökning utan träffar.
- Lägg till, redigera, byt status och ta bort en maskin. Ladda om och kontrollera att ändringarna finns kvar.
- Börja redigera och avbryt. Kontrollera fält, rubrik, knapptext och fokus.
- Prova tomt namn och bara blanksteg. Uppgifterna ska valideras före sparande.
- Stoppa API-servern och prova sparning. Visa fel och behåll inmatningen så att användaren kan försöka igen.
- Prova `<b>Testmaskin</b>` som namn. Det ska visas som vanlig text. Använd `textContent` för användarens och API:ts text.

Kontrollera API-data före visning och välj bilder ur den egna listan. Skydda formuläret mot nya sparförsök under väntan. Återställ först efter lyckat anrop.

## Granska ett litet AI-förslag

Läs förslaget, förklara ändringen och kontrollera om den behövs. Prova före och efter och behåll bara kod du förstår. Granskningen följs upp i praktiskt arbete och presentationen. En kort orientering om React och Vue kan avsluta kursen; inget ramverk behöver installeras.

## Utbildarens kontroller

Välj elevprojektets `v4` eller `main`. Kör sedan `npm ci` och `npm test` från den separata mappen `Maskinportalen-lararstod`. `npm run test:api`, `npm run test:course` och `npm run test:ui` kan köras var för sig. Tester och serverkod är lärarverktyg, inte elevuppgifter.

API- och webbläsartesterna använder tillfälliga data. Kurskontrollerna granskar fyra veckogrenar och nitton kodsteg. UI-testerna använder Playwright med Google Chrome. Om Chrome inte finns på den vanliga Windows-sökvägen kan utbildaren ange `CHROME_PATH` eller installera Playwright Chromium.

Kurstesterna läser manifestet i lärarstödet och Git-grenarna i syskonmappen `../Maskinportalen`. Vid annan placering kan utbildaren sätta `COURSE_ROOT` för Git-repot och `FRONTEND_ROOT` för elevfilerna.

## Kontaktformuläret

Kontrollera att Skicka är inaktiv i vecka 2–3 och att Enter inte navigerar eller lägger uppgifter i URL:en. Från vecka 4: prova tomma fält, blanksteg, felaktig e-post och för kort meddelande. Giltiga uppgifter ska ge lokal återkoppling som tydligt säger att inget meddelande skickats. Inmatningen ska finnas kvar och tidigare återkoppling rensas vid ändring. Prova tangentbord och 320 px utan horisontell skroll.
