// Några enkla värden som programmet använder.
const projektNamn = "Maskindepån";
const hyresDagar = 2;
let antalVal = 0;

const startMeddelande = document.querySelector("#start-meddelande");

if (startMeddelande !== null) {
  if (hyresDagar > 0) {
    startMeddelande.textContent = projektNamn + " visar prisexempel för " + hyresDagar + " dagar.";
  } else {
    startMeddelande.textContent = "Välj minst en hyresdag.";
  }
}

// Funktioner tar emot värden och lämnar tillbaka resultat.
function beraknaHyra(prisPerDag, dagar) {
  return prisPerDag * dagar;
}

function statusText(status) {
  if (status === "ledig") {
    return "Ledig";
  }

  return "Uthyrd";
}

// En liten loop räknar utan att ändra maskinobjekten.
function raknaLediga(lista) {
  let antal = 0;

  for (const maskin of lista) {
    if (maskin.status === "ledig") {
      antal = antal + 1;
    }
  }

  return antal;
}

// En array innehåller tre objekt med samma slags egenskaper.
const maskiner = [
  {
    id: 1,
    namn: "Lilla grävaren",
    typ: "Grävmaskin",
    prisPerDag: 950,
    status: "ledig",
    bild: "assets/images/gravmaskin.svg",
    alt: "Gul grävmaskin med skopa och larvband."
  },
  {
    id: 2,
    namn: "Stadiga hjullastaren",
    typ: "Hjullastare",
    prisPerDag: 1200,
    status: "uthyrd",
    bild: "assets/images/hjullastare.svg",
    alt: "Blå hjullastare med stor skopa."
  },
  {
    id: 3,
    namn: "Smidiga dumpern",
    typ: "Dumper",
    prisPerDag: 800,
    status: "ledig",
    bild: "assets/images/dumper.svg",
    alt: "Orange dumper med öppet lastflak."
  }
];

const lagerMeddelande = document.querySelector("#lager-meddelande");

if (lagerMeddelande !== null) {
  lagerMeddelande.textContent = "Det finns " + raknaLediga(maskiner) + " lediga maskiner i vårt exempel.";
}

// Element kan saknas eftersom samma JavaScript används på tre sidor.
const maskinLista = document.querySelector("#maskinlista");
const antalMeddelande = document.querySelector("#antal-meddelande");
const resultatMeddelande = document.querySelector("#resultat-meddelande");
const tipsKnapp = document.querySelector("#tips-knapp");
const tipsText = document.querySelector("#tips-text");

// Ett klick ändrar texten på startsidan.
if (tipsKnapp !== null && tipsText !== null) {
  tipsKnapp.addEventListener("click", function () {
    const forstaMaskinen = maskiner[0];
    const exempelPris = beraknaHyra(forstaMaskinen.prisPerDag, hyresDagar);

    tipsText.textContent = projektNamn + " tipsar om " + forstaMaskinen.namn +
      ". Ett prisexempel för " + hyresDagar + " dagar är " + exempelPris + " kr.";
  });
}

// Vi bygger ett kort med vanliga DOM-metoder.
function skapaMaskinkort(maskin) {
  const kort = document.createElement("li");
  kort.className = "maskinkort";

  const bild = document.createElement("img");
  bild.src = maskin.bild;
  bild.alt = maskin.alt;
  bild.width = 320;
  bild.height = 200;

  const rubrik = document.createElement("h3");
  rubrik.textContent = maskin.namn;

  const typ = document.createElement("p");
  typ.textContent = maskin.typ;

  const pris = document.createElement("p");
  pris.textContent = maskin.prisPerDag + " kr per dag";

  const status = document.createElement("p");
  status.className = "status status-" + maskin.status;
  status.textContent = statusText(maskin.status);

  const knapp = document.createElement("button");
  knapp.type = "button";
  knapp.className = "knapp";
  knapp.textContent = "Visa prisexempel";

  knapp.addEventListener("click", function () {
    antalVal = antalVal + 1;

    if (resultatMeddelande !== null) {
      const totalPris = beraknaHyra(maskin.prisPerDag, hyresDagar);
      resultatMeddelande.textContent = maskin.namn + " kostar " + totalPris +
        " kr i vårt exempel med " + hyresDagar + " dagar. Du har provat " +
        antalVal + " prisexempel.";
    }
  });

  kort.append(bild, rubrik, typ, pris, status, knapp);
  return kort;
}

// Samma funktion kan visa hela listan eller ett urval.
function visaMaskiner(lista) {
  if (maskinLista === null) {
    return;
  }

  maskinLista.replaceChildren();

  for (const maskin of lista) {
    const kort = skapaMaskinkort(maskin);
    maskinLista.append(kort);
  }

  if (antalMeddelande !== null) {
    antalMeddelande.textContent = "Visar " + lista.length + " maskiner.";
  }
}

if (maskinLista !== null) {
  visaMaskiner(maskiner);
}
