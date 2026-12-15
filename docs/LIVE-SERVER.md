# Live Server och mock-API (v7 och framåt)

Från vecka 7 behöver sidan utbildarens färdigkonfigurerade API. En vanlig statisk server kan visa HTML, CSS och JavaScript men saknar `/api/machines`. Därför ger enbart Live Server tidigare HTTP 404.

## Starta

1. Kör `npm start` i projektmappen. API:t och sidan körs på **http://localhost:3000**.
2. Öppna den adressen direkt, eller använd **Go Live** i VS Code.
3. Om Live Server redan kördes när du hämtade den här ändringen: stoppa och starta Live Server en gång så att de nya inställningarna läses in. Ladda sedan om sidan.

Repots `.vscode/settings.json` skickar Live Servers anrop till `/api` vidare till övningsservern på `http://127.0.0.1:3000/api`. Frontenden använder fortfarande vanliga Fetch-anrop och samma riktiga mock-API. Sökning, status och skrivoperationer fungerar enligt den aktuella veckans innehåll.

Detta gäller tillägget **Live Server** av Ritwick Dey. Andra statiska servrar och Live Preview kan öppna sidan direkt på port 3000. Om API-serverns port ändras med `PORT` behöver även `proxyUri` uppdateras.

## Kontrollera anslutningen

- **http://localhost:3000/api/machines** ska visa maskinernas JSON-data.
- Med Live Server och proxy aktiverad ska **http://localhost:5500/api/machines** också visa samma data (använd din aktuella Live Server-port).
- Fungerar port 3000 men Live Server ger 404 behöver Live Server startas om och projektmappen vara öppnad som workspace i VS Code.
- Om `npm start` rapporterar att port 3000 redan används: kontrollera API-adressen. Om rätt maskindata redan visas körs servern redan.

Vecka 1–6 använder lokal data och behöver inget API. Lärverkets egen förhandsvisning behöver en separat API-koppling i plattformen; VS Code-inställningen gäller bara lokal Live Server.

Proxyinställningen följer [Live Servers officiella inställningsdokumentation](https://github.com/ritwickdey/vscode-live-server/blob/master/docs/settings.md#settings).
