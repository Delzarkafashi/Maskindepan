// Utbildarens färdigkonfigurerade övningsserver. Inga npm-paket behövs.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const SEED_FILE = path.join(__dirname, "db.json");
const LOCAL_FILE = path.join(__dirname, ".local-db.json");
const MAX_BODY_BYTES = 32 * 1024;
const FIELDS = ["name", "type", "status", "weight", "year", "price"];
const IMAGES = {
  Grävmaskin: "assets/images/excavator.svg",
  Hjullastare: "assets/images/loader.svg",
  Dumper: "assets/images/dumper.svg",
  Teleskoplastare: "assets/images/telehandler.svg",
};
const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

function fail(status, message) {
  return Object.assign(new Error(message), { status });
}

function json(response, status, value) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  response.end(value === undefined ? undefined : JSON.stringify(value));
}

async function readBody(request) {
  if (
    !request.headers["content-type"]
      ?.split(";")[0]
      .trim()
      .match(/^application\/json$/i)
  ) {
    throw fail(415, "Skicka formulärdata som application/json.");
  }
  const chunks = [];
  let bytes = 0;
  for await (const chunk of request) {
    bytes += chunk.length;
    if (bytes <= MAX_BODY_BYTES) chunks.push(chunk);
  }
  if (bytes > MAX_BODY_BYTES) throw fail(413, "Förfrågan är för stor.");
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw fail(400, "Förfrågan innehåller ogiltig JSON.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw fail(400, "Skicka ett JSON-objekt med maskinens fält.");
  }
  return body;
}

function validate(body, partial = false) {
  const result = {};
  for (const field of FIELDS) {
    if (!Object.hasOwn(body, field)) {
      if (!partial) throw fail(400, `Fältet ${field} krävs.`);
      continue;
    }
    const value =
      typeof body[field] === "string" ? body[field].trim() : body[field];
    if (
      field === "name" &&
      (typeof value !== "string" || value.length < 2 || value.length > 80)
    ) {
      throw fail(400, "Maskinens namn ska vara 2–80 tecken.");
    }
    if (
      field === "type" &&
      (typeof value !== "string" || !Object.hasOwn(IMAGES, value))
    ) {
      throw fail(400, "Välj en giltig maskintyp.");
    }
    if (
      field === "status" &&
      !["available", "rented", "service"].includes(value)
    ) {
      throw fail(400, "Välj status available, rented eller service.");
    }
    if (
      field === "weight" &&
      (typeof value !== "string" || !value || value.length > 30)
    ) {
      throw fail(400, "Vikt ska anges med 1–30 tecken, exempelvis 22 ton.");
    }
    if (
      field === "year" &&
      (!Number.isInteger(value) ||
        value < 1990 ||
        value > new Date().getFullYear() + 1)
    ) {
      throw fail(400, "Ange ett giltigt tillverkningsår, tidigast 1990.");
    }
    if (
      field === "price" &&
      (typeof value !== "number" ||
        !Number.isFinite(value) ||
        value < 0 ||
        value > 100000)
    ) {
      throw fail(400, "Dygnspriset ska vara ett tal mellan 0 och 100 000 kr.");
    }
    result[field] = value;
  }
  if (!Object.keys(result).length)
    throw fail(400, "Ange minst ett maskinfält att uppdatera.");
  return result;
}

async function serveFile(request, response) {
  if (!["GET", "HEAD"].includes(request.method)) {
    response.setHeader("Allow", "GET, HEAD");
    throw fail(405, "Metoden stöds inte för denna fil.");
  }
  let pathname;
  try {
    pathname = decodeURIComponent(request.url.split("?")[0]);
  } catch {
    throw fail(400, "Ogiltig sökväg.");
  }
  if (pathname === "/") pathname = "/index.html";
  const segments = pathname.split("/");
  const allowed =
    pathname === "/index.html" || /^\/(css|js|assets)\//.test(pathname);
  const extension = path.extname(pathname).toLowerCase();
  if (
    !allowed ||
    pathname.includes("\\") ||
    pathname.includes("\0") ||
    segments.some((segment) => segment.startsWith(".")) ||
    !MIME_TYPES[extension]
  ) {
    throw fail(404, "Filen hittades inte.");
  }
  const filename = path.resolve(ROOT, `.${pathname}`);
  if (!filename.startsWith(ROOT + path.sep))
    throw fail(404, "Filen hittades inte.");
  let content;
  try {
    const realPath = await fs.promises.realpath(filename);
    if (!realPath.startsWith(ROOT + path.sep))
      throw fail(404, "Filen hittades inte.");
    const realRelative = path
      .relative(ROOT, realPath)
      .split(path.sep)
      .join("/");
    if (
      realRelative !== "index.html" &&
      !/^(css|js|assets)\//.test(realRelative)
    ) {
      throw fail(404, "Filen hittades inte.");
    }
    content = await fs.promises.readFile(realPath);
  } catch (error) {
    if (
      error.code === "ENOENT" ||
      error.code === "EISDIR" ||
      error.code === "ENOTDIR"
    ) {
      throw fail(404, "Filen hittades inte.");
    }
    throw error;
  }
  response.writeHead(200, {
    "Content-Type": MIME_TYPES[extension],
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-cache",
  });
  response.end(request.method === "HEAD" ? undefined : content);
}

function createServer({ dataFile = LOCAL_FILE } = {}) {
  if (!fs.existsSync(dataFile)) fs.copyFileSync(SEED_FILE, dataFile);
  const database = JSON.parse(fs.readFileSync(dataFile, "utf8"));
  if (!Array.isArray(database.machines))
    throw new Error("Datafilen måste innehålla machines som en array.");
  const machines = database.machines;

  // Små lokala övningsdata sparas i samma ordning som ändringarna behandlas.
  const save = () =>
    fs.writeFileSync(dataFile, JSON.stringify({ machines }, null, 2) + "\n");

  return http.createServer(async (request, response) => {
    try {
      const pathname = new URL(request.url, "http://localhost").pathname;
      if (!pathname.startsWith("/api/")) {
        await serveFile(request, response);
        return;
      }
      const match = pathname.match(/^\/api\/machines(?:\/([^/]+))?\/?$/);
      if (!match) throw fail(404, "API-adressen hittades inte.");
      const id = match[1];
      let index = id ? machines.findIndex((machine) => machine.id === id) : -1;
      if (id && index === -1) throw fail(404, "Maskinen hittades inte.");

      if (request.method === "GET") {
        json(response, 200, id ? machines[index] : machines);
      } else if (request.method === "POST" && !id) {
        const values = validate(await readBody(request));
        const machine = {
          id: randomUUID(),
          ...values,
          image: IMAGES[values.type],
        };
        machines.push(machine);
        save();
        response.setHeader("Location", `/api/machines/${machine.id}`);
        json(response, 201, machine);
      } else if (["PUT", "PATCH"].includes(request.method) && id) {
        const values = validate(
          await readBody(request),
          request.method === "PATCH",
        );
        // En annan förfrågan kan ha tagit bort en maskin medan body lästes.
        index = machines.findIndex((machine) => machine.id === id);
        if (index === -1) throw fail(404, "Maskinen hittades inte.");
        const machine = { ...machines[index], ...values };
        machine.image = IMAGES[machine.type];
        machines[index] = machine;
        save();
        json(response, 200, machine);
      } else if (request.method === "DELETE" && id) {
        machines.splice(index, 1);
        save();
        response.writeHead(204);
        response.end();
      } else {
        response.setHeader(
          "Allow",
          id ? "GET, PUT, PATCH, DELETE" : "GET, POST",
        );
        throw fail(405, "HTTP-metoden stöds inte för denna adress.");
      }
    } catch (error) {
      const status = error.status || 500;
      if (status === 500) console.error("Mock-API:", error.message);
      if (!response.headersSent)
        json(response, status, {
          message:
            status === 500
              ? "Ett serverfel inträffade. Försök igen."
              : error.message,
        });
    }
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT || 3000);
  const server = createServer();
  server.on("error", (error) => {
    console.error(`Kunde inte starta övningsservern: ${error.message}`);
    process.exitCode = 1;
  });
  server.listen(port, "127.0.0.1", () => {
    console.log(`Maskindepån: http://localhost:${port}`);
    console.log(
      "Mock-API: /api/machines. Egna ändringar sparas i mock-api/.local-db.json.",
    );
  });
}

module.exports = { createServer };
