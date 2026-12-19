const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const http = require("node:http");
const { once } = require("node:events");
const { createServer } = require("./server");

let server;
let base;
let temporaryDirectory;
let dataFile;
let frontendRoot;

before(async () => {
  temporaryDirectory = fs.mkdtempSync(
    path.join(os.tmpdir(), "maskindepan-api-"),
  );
  dataFile = path.join(temporaryDirectory, "data.json");
  const studentRoot = path.resolve(process.env.FRONTEND_ROOT ||
    path.join(__dirname, "..", "..", "Maskinportalen"));
  frontendRoot = path.join(temporaryDirectory, "frontend");
  fs.mkdirSync(frontendRoot);
  for (const name of ["index.html", "maskiner.html", "kontakt.html", "style.css",
    "app.js", "api.js", "machines.js", "kontakt.js", "bilder"]) {
    const filename = path.join(studentRoot, name);
    if (fs.existsSync(filename)) fs.cpSync(filename, path.join(frontendRoot, name), { recursive: true });
  }
  server = createServer({ dataFile, frontendRoot });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  base = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  if (fs.existsSync(dataFile)) fs.unlinkSync(dataFile);
  const resolvedFrontend = path.resolve(frontendRoot);
  assert.ok(resolvedFrontend.startsWith(path.resolve(temporaryDirectory) + path.sep));
  fs.rmSync(resolvedFrontend, { recursive: true });
  fs.rmdirSync(temporaryDirectory);
});

function send(endpoint, method, body) {
  return fetch(base + endpoint, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const values = {
  name: "Testmaskin",
  type: "Grävmaskin",
  status: "available",
};

test("GET läser tre maskiner och enskild maskin utan att ändra frödata", async () => {
  const list = await fetch(base + "/api/machines");
  assert.equal(list.status, 200);
  assert.equal(list.headers.get("cache-control"), "no-store");
  const machines = await list.json();
  assert.equal(machines.length, 3);
  assert.equal(machines[0].name, "Volvo EC220 E");
  const item = await fetch(base + "/api/machines/m1");
  assert.equal((await item.json()).id, "m1");
  assert.equal(
    JSON.parse(fs.readFileSync(path.join(__dirname, "db.json"))).machines
      .length,
    3,
  );
});

test("POST, PUT, PATCH och DELETE följer HTTP och sparar ändringar", async () => {
  const created = await send("/api/machines", "POST", {
    ...values,
    image: "https://untrusted.example/image.svg",
  });
  assert.equal(created.status, 201);
  const machine = await created.json();
  assert.ok(machine.id);
  assert.equal(created.headers.get("location"), `/api/machines/${machine.id}`);
  assert.equal(machine.image, "bilder/excavator.svg");

  const replaced = await send(`/api/machines/${machine.id}`, "PUT", {
    ...values,
    name: "Ny maskin",
    type: "Dumper",
  });
  assert.equal(replaced.status, 200);
  assert.equal((await replaced.json()).image, "bilder/dumper.svg");

  const changed = await send(`/api/machines/${machine.id}`, "PATCH", {
    status: "service",
  });
  assert.equal(changed.status, 200);
  const updated = await changed.json();
  assert.equal(updated.name, "Ny maskin");
  assert.equal(updated.status, "service");
  assert.equal(
    JSON.parse(fs.readFileSync(dataFile)).machines.find(
      (item) => item.id === machine.id,
    ).status,
    "service",
  );

  const deleted = await fetch(base + `/api/machines/${machine.id}`, {
    method: "DELETE",
  });
  assert.equal(deleted.status, 204);
  assert.equal(await deleted.text(), "");
  assert.equal((await fetch(base + `/api/machines/${machine.id}`)).status, 404);
});

test(
  "långsam PUT och PATCH uppdaterar rätt id även när listan ändras samtidigt",
  { timeout: 10000 },
  async (t) => {
    for (const method of ["PUT", "PATCH"]) {
      for (const removeTarget of [false, true]) {
        await t.test(
          `${method}: ${removeTarget ? "målet tas bort och svaret blir 404" : "föregående maskin tas bort utan att uppdatera fel maskin"}`,
          async () => {
            const created = [];
            let pending;
            try {
              for (const name of ["Före målet", "Målmaskinen", "Efter målet"]) {
                const response = await send("/api/machines", "POST", {
                  ...values,
                  name,
                });
                assert.equal(response.status, 201);
                created.push(await response.json());
              }
              const [before, target, after] = created;
              const body = JSON.stringify(
                method === "PUT"
                  ? {
                      ...values,
                      name: "Uppdaterad målmaskin",
                      status: "service",
                    }
                  : { status: "service" },
              );
              const received = once(server, "request");
              const result = new Promise((resolve, reject) => {
                pending = http.request(
                  base + `/api/machines/${target.id}`,
                  {
                    method,
                    headers: { "Content-Type": "application/json" },
                  },
                  (response) => {
                    let text = "";
                    response.setEncoding("utf8");
                    response.on("data", (chunk) => {
                      text += chunk;
                    });
                    response.on("end", () =>
                      resolve({
                        status: response.statusCode,
                        data: JSON.parse(text),
                      }),
                    );
                    response.on("error", reject);
                  },
                );
                pending.on("error", reject);
                // Skicka body utom sista tecknet så servern väntar på mer data.
                pending.write(body.slice(0, -1));
              });
              await received;
              const deleted = await fetch(
                base + `/api/machines/${removeTarget ? target.id : before.id}`,
                { method: "DELETE" },
              );
              assert.equal(deleted.status, 204);
              pending.end(body.slice(-1));
              const response = await result;

              if (removeTarget) {
                assert.equal(response.status, 404);
                assert.equal(
                  (await fetch(base + `/api/machines/${target.id}`)).status,
                  404,
                );
              } else {
                assert.equal(response.status, 200);
                assert.equal(response.data.id, target.id);
                assert.equal(response.data.status, "service");
                const saved = await (
                  await fetch(base + `/api/machines/${target.id}`)
                ).json();
                assert.equal(saved.status, "service");
              }
              const unchanged = await (
                await fetch(base + `/api/machines/${after.id}`)
              ).json();
              assert.deepEqual(
                unchanged,
                after,
                "Maskinen efter målet ska förbli oförändrad.",
              );
            } finally {
              pending?.destroy();
              for (const machine of created) {
                await fetch(base + `/api/machines/${machine.id}`, {
                  method: "DELETE",
                });
              }
            }
          },
        );
      }
    }
  },
);

test("validering avvisar tomma och felaktiga fält samt ofullständig PUT", async () => {
  for (const invalid of [
    { ...values, name: " " },
    { ...values, type: "__proto__" },
    { ...values, status: "unknown" },
  ]) {
    const response = await send("/api/machines", "POST", invalid);
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).message, "string");
  }
  assert.equal(
    (await send("/api/machines/m1", "PUT", { status: "available" })).status,
    400,
  );
  assert.equal((await send("/api/machines/m1", "PATCH", {})).status, 400);
  assert.equal((await send("/api/machines", "POST", [])).status, 400);
});

test("felaktig JSON, datatyp och för stor body ger begripliga fel", async () => {
  const malformed = await fetch(base + "/api/machines", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{broken",
  });
  assert.equal(malformed.status, 400);
  assert.match((await malformed.json()).message, /JSON/);
  const wrongType = await fetch(base + "/api/machines", {
    method: "POST",
    body: "name=test",
  });
  assert.equal(wrongType.status, 415);
  const oversized = await send("/api/machines", "POST", {
    ...values,
    name: "x".repeat(33000),
  });
  assert.equal(oversized.status, 413);
});

test("okända API-adresser och fel HTTP-metoder får korrekta statuskoder", async () => {
  assert.equal((await fetch(base + "/api/unknown")).status, 404);
  assert.equal((await fetch(base + "/api/machines/missing")).status, 404);
  const response = await send("/api/machines", "PATCH", { status: "service" });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET, POST");
});

test("alla tre HTML-sidor serveras med rätt MIME och HEAD utan innehåll", async () => {
  for (const endpoint of ['/', '/index.html', '/maskiner.html', '/kontakt.html']) {
    const response = await fetch(base + endpoint);
    assert.equal(response.status, 200, endpoint);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.match(await response.text(), /<!doctype html>/i);
    const head = await fetch(base + endpoint, { method: 'HEAD' });
    assert.equal(head.status, 200, endpoint);
    assert.equal(await head.text(), '');
  }
});

test('en annan befintlig HTML-fil exponeras inte av sidornas allowlist', async () => {
  const name = `private-server-test-${process.pid}-${Date.now()}.html`;
  const filename = path.join(frontendRoot, name);
  fs.writeFileSync(filename, '<!doctype html><title>Privat</title>', { flag: 'wx' });
  try {
    for (const method of ['GET', 'HEAD']) {
      const response = await fetch(base + '/' + name, { method });
      assert.equal(response.status, 404);
    }
  } finally {
    fs.unlinkSync(filename);
  }
});

test("privata filer, källkod för API och traversal exponeras inte", async () => {
  for (const endpoint of [
    "/mock-api/db.json",
    "/mock-api/.local-db.json",
    "/mock-api/server.js",
    "/.git/config",
    "/README.md",
    "/bilder/../mock-api/db.json",
    "/bilder/%2e%2e%2fmock-api/server.js",
    "/bilder/%5c..%5cREADME.md",
    "/bilder/.secret.svg",
    "/docs/API.md",
    "/package.json",
    "/node_modules/playwright/package.json",
  ]) {
    assert.equal((await fetch(base + endpoint)).status, 404, endpoint);
  }
});


test("elevens platta CSS JavaScript och bilder serveras från en separat mapp", async () => {
  for (const [filename, mime] of [
    ['style.css', /text\/css/],
    ['app.js', /text\/javascript/],
    ['api.js', /text\/javascript/],
    ['machines.js', /text\/javascript/],
    ['kontakt.js', /text\/javascript/],
    ['bilder/excavator.svg', /image\/svg\+xml/],
  ]) {
    if (!fs.existsSync(path.join(frontendRoot, filename))) continue;
    const response = await fetch(base + '/' + filename);
    assert.equal(response.status, 200, filename);
    assert.match(response.headers.get('content-type'), mime, filename);
  }
});
