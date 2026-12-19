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

// Vecka 4: värdena beskriver användarens nuvarande urval.
const valdaFilter = {
  soktext: "",
  status: "alla"
};

// Element kan saknas eftersom samma JavaScript används på tre sidor.
const maskinLista = document.querySelector("#maskinlista");
const antalMeddelande = document.querySelector("#antal-meddelande");
const resultatMeddelande = document.querySelector("#resultat-meddelande");
const tipsKnapp = document.querySelector("#tips-knapp");
const tipsText = document.querySelector("#tips-text");


const tomLista = document.querySelector("#tom-lista");
const sokfalt = document.querySelector("#sokfalt");
const rensaKnapp = document.querySelector("#rensa-sokning");
const statusFilter = document.querySelector("#statusfilter");
const nyMaskinFormular = document.querySelector("#ny-maskin-formular");
const maskinNamn = document.querySelector("#maskin-namn");
const maskinTyp = document.querySelector("#maskin-typ");
const maskinPris = document.querySelector("#maskin-pris");
const nyMaskinFel = document.querySelector("#ny-maskin-fel");
const nyMaskinMeddelande = document.querySelector("#ny-maskin-meddelande");
const kontaktFormular = document.querySelector("#kontaktformular");
const kontaktMeddelande = document.querySelector("#kontakt-meddelande");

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

  if (tomLista !== null) {
    tomLista.hidden = lista.length > 0;
  }
}

// Två enkla villkor avgör om en maskin ska vara med i urvalet.
function filtreraMaskiner() {
  const soktext = valdaFilter.soktext.toLowerCase().trim();

  return maskiner.filter(function (maskin) {
    const beskrivning = (maskin.namn + " " + maskin.typ).toLowerCase();
    const matcharText = beskrivning.includes(soktext);
    const matcharStatus = valdaFilter.status === "alla" ||
      maskin.status === valdaFilter.status;

    return matcharText && matcharStatus;
  });
}

// input körs när texten ändras, utan att formuläret behöver skickas.
if (sokfalt !== null) {
  sokfalt.addEventListener("input", function () {
    valdaFilter.soktext = sokfalt.value;
    visaMaskiner(filtreraMaskiner());
  });
}

// Rensa bara söktexten. Det valda statusfiltret behålls.
if (rensaKnapp !== null && sokfalt !== null) {
  rensaKnapp.addEventListener("click", function () {
    valdaFilter.soktext = "";
    sokfalt.value = "";
    visaMaskiner(filtreraMaskiner());
  });
}

// change passar när användaren väljer ett nytt alternativ.
if (statusFilter !== null) {
  statusFilter.addEventListener("change", function () {
    valdaFilter.status = statusFilter.value;
    visaMaskiner(filtreraMaskiner());
  });
}

function bildForTyp(typ) {
  if (typ === "Grävmaskin") {
    return "assets/images/gravmaskin.svg";
  }

  if (typ === "Dumper") {
    return "assets/images/dumper.svg";
  }

  return "assets/images/hjullastare.svg";
}

// Validering lämnar ett komplett objekt eller null.
function lasNyMaskin() {
  if (nyMaskinFormular === null || maskinNamn === null ||
      maskinTyp === null || maskinPris === null || nyMaskinFel === null) {
    return null;
  }

  nyMaskinFel.textContent = "";

  if (!nyMaskinFormular.checkValidity()) {
    nyMaskinFel.textContent = "Kontrollera namn, maskintyp och pris.";
    nyMaskinFormular.reportValidity();
    return null;
  }

  const namn = maskinNamn.value.trim();
  const typ = maskinTyp.value;
  const pris = Number(maskinPris.value);

  if (namn.length < 2) {
    nyMaskinFel.textContent = "Namnet behöver minst två tecken som inte bara är blanksteg.";
    maskinNamn.focus();
    return null;
  }

  if (!Number.isFinite(pris) || pris < 1) {
    nyMaskinFel.textContent = "Priset behöver vara ett positivt tal.";
    maskinPris.focus();
    return null;
  }

  return {
    id: maskiner.length + 1,
    namn: namn,
    typ: typ,
    prisPerDag: pris,
    status: "ledig",
    bild: bildForTyp(typ),
    alt: "Illustration av en " + typ.toLowerCase() + "."
  };
}

// Vi lägger bara till i sidans array. Omladdning återställer exemplen.
if (nyMaskinFormular !== null) {
  nyMaskinFormular.addEventListener("submit", function (event) {
    event.preventDefault();

    const nyMaskin = lasNyMaskin();

    if (nyMaskin === null) {
      return;
    }

    maskiner.push(nyMaskin);
    nyMaskinFormular.reset();

    valdaFilter.soktext = "";
    valdaFilter.status = "alla";

    if (sokfalt !== null) {
      sokfalt.value = "";
    }

    if (statusFilter !== null) {
      statusFilter.value = "alla";
    }

    visaMaskiner(filtreraMaskiner());

    if (nyMaskinMeddelande !== null) {
      nyMaskinMeddelande.textContent = nyMaskin.namn +
        " har lagts till. Nu visas alla maskiner. Listan återställs vid omladdning.";
    }
  });
}

// Kontaktövningen visar bara lokal återkoppling.
if (kontaktFormular !== null && kontaktMeddelande !== null) {
  kontaktFormular.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!kontaktFormular.checkValidity()) {
      kontaktMeddelande.textContent = "Kontrollera formulärets markerade fält.";
      kontaktFormular.reportValidity();
      return;
    }

    kontaktMeddelande.textContent = "Formuläret är korrekt ifyllt. Det här är en övning, så inget har skickats eller sparats.";
  });
}

if (maskinLista !== null) {
  visaMaskiner(filtreraMaskiner());
}
