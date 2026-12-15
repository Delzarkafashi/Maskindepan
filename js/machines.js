// Vecka 4: en array av objekt ersätter upprepade fakta i HTML.
export const machines = [
  {
    id: "m1",
    name: "Volvo EC220 E",
    type: "Grävmaskin",
    status: "available",
    weight: "22 ton",
    year: 2022,
    price: 2400,
    image: "assets/images/excavator.svg",
  },
  {
    id: "m2",
    name: "Caterpillar 320",
    type: "Grävmaskin",
    status: "rented",
    weight: "21 ton",
    year: 2021,
    price: 2200,
    image: "assets/images/excavator.svg",
  },
  {
    id: "m3",
    name: "Volvo L120H",
    type: "Hjullastare",
    status: "available",
    weight: "20 ton",
    year: 2023,
    price: 1900,
    image: "assets/images/loader.svg",
  },
  {
    id: "m4",
    name: "Volvo A30G",
    type: "Dumper",
    status: "service",
    weight: "23 ton",
    year: 2020,
    price: 2800,
    image: "assets/images/dumper.svg",
  },
  {
    id: "m5",
    name: "JCB 540-140",
    type: "Teleskoplastare",
    status: "rented",
    weight: "11 ton",
    year: 2022,
    price: 1600,
    image: "assets/images/telehandler.svg",
  },
  {
    id: "m6",
    name: "Komatsu PC138US",
    type: "Grävmaskin",
    status: "available",
    weight: "14 ton",
    year: 2023,
    price: 1700,
    image: "assets/images/excavator.svg",
  },
];

export const statusLabels = {
  available: "Tillgänglig",
  rented: "Uthyrd",
  service: "På service",
};
export const machineImages = {
  Grävmaskin: "assets/images/excavator.svg",
  Hjullastare: "assets/images/loader.svg",
  Dumper: "assets/images/dumper.svg",
  Teleskoplastare: "assets/images/telehandler.svg",
};

// Vecka 9: kontrollera extern data innan den används i gränssnittet.
// Bildadressen väljs från vår egen lista, aldrig från godtycklig extern data.
export function validateMachine(value) {
  const valid =
    value &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    /^[a-zA-Z0-9_-]{1,100}$/.test(value.id) &&
    typeof value.name === "string" &&
    value.name.trim().length >= 2 &&
    value.name.length <= 80 &&
    typeof value.type === "string" &&
    Object.hasOwn(machineImages, value.type) &&
    typeof value.status === "string" &&
    Object.hasOwn(statusLabels, value.status) &&
    typeof value.weight === "string" &&
    value.weight.trim().length > 0 &&
    value.weight.length <= 30 &&
    Number.isInteger(value.year) &&
    value.year >= 1990 &&
    value.year <= new Date().getFullYear() + 1 &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price >= 0 &&
    value.price <= 100000;
  if (!valid) throw new Error("API:t skickade ogiltiga maskinuppgifter.");
  return {
    id: value.id,
    name: value.name,
    type: value.type,
    status: value.status,
    weight: value.weight,
    year: value.year,
    price: value.price,
    image: machineImages[value.type],
  };
}

export function validateMachines(value) {
  if (!Array.isArray(value))
    throw new Error("API:t skickade ingen maskinlista.");
  const result = value.map(validateMachine);
  if (new Set(result.map((machine) => machine.id)).size !== result.length) {
    throw new Error("API:t skickade maskiner med samma id.");
  }
  return result;
}
