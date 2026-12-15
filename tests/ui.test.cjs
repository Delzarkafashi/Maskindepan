const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { once } = require("node:events");
const { chromium } = require("playwright");
const { createServer } = require("../mock-api/server.js");

// Använd en installerad webbläsare på Windows, annars Playwrights Chromium.
function browserExecutable() {
  if (process.env.BROWSER_PATH) return process.env.BROWSER_PATH;
  if (process.platform !== "win32") return undefined;
  const candidates = [
    process.env.PROGRAMFILES &&
      path.join(
        process.env.PROGRAMFILES,
        "Google/Chrome/Application/chrome.exe",
      ),
    process.env["PROGRAMFILES(X86)"] &&
      path.join(
        process.env["PROGRAMFILES(X86)"],
        "Microsoft/Edge/Application/msedge.exe",
      ),
    process.env.PROGRAMFILES &&
      path.join(
        process.env.PROGRAMFILES,
        "Microsoft/Edge/Application/msedge.exe",
      ),
    process.env.LOCALAPPDATA &&
      path.join(
        process.env.LOCALAPPDATA,
        "Google/Chrome/Application/chrome.exe",
      ),
  ];
  return candidates.find((candidate) => candidate && fs.existsSync(candidate));
}

async function waitForCount(page, count) {
  await page.waitForFunction((expected) => {
    return (
      document.querySelector("#stat-total")?.textContent === String(expected) &&
      document.querySelectorAll(".machine-card").length === expected
    );
  }, count);
}

function card(page, name) {
  return page.locator(".machine-card").filter({
    has: page.getByRole("heading", { level: 3, name, exact: true }),
  });
}

async function fillMachine(page, values = {}) {
  const machine = {
    name: "Testmaskin 220",
    type: "Grävmaskin",
    status: "available",
    weight: "18 ton",
    year: "2024",
    price: "1750",
    ...values,
  };
  await page.locator("#machine-name").fill(machine.name);
  await page.locator("#machine-type").selectOption(machine.type);
  await page.locator("#machine-status").selectOption(machine.status);
  await page.locator("#machine-weight").fill(machine.weight);
  await page.locator("#machine-year").fill(machine.year);
  await page.locator("#machine-price").fill(machine.price);
}

test("Maskindepån fungerar i webbläsaren", { timeout: 120000 }, async (t) => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: browserExecutable(),
  });

  // Varje deltest har egen server, datakopia och webbläsarkontext.
  // Det påverkar aldrig utbildarens vanliga .local-db.json.
  async function withPage(run) {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), "maskindepan-ui-"));
    const dataFile = path.join(directory, "db.json");
    const server = createServer({ dataFile });
    let context;
    try {
      server.listen(0, "127.0.0.1");
      await once(server, "listening");
      const base = `http://127.0.0.1:${server.address().port}`;
      context = await browser.newContext({
        viewport: { width: 1440, height: 1000 },
        locale: "sv-SE",
      });
      const page = await context.newPage();
      page.setDefaultTimeout(10000);
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await run(page, base);
      assert.deepEqual(
        errors,
        [],
        "Inga ohanterade JavaScript-fel ska uppstå.",
      );
    } finally {
      if (context) await context.close();
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
      if (fs.existsSync(dataFile)) fs.unlinkSync(dataFile);
      fs.rmdirSync(directory);
    }
  }

  try {
    await t.test(
      "sökning, typ och status kombineras; tomt resultat kan återställas och sorteras",
      async () => {
        await withPage(async (page, base) => {
          await page.goto(base);
          await waitForCount(page, 6);
          assert.equal(
            await page.locator("#stat-available").textContent(),
            "3",
          );
          assert.equal(await page.locator("#stat-rented").textContent(), "2");
          assert.equal(await page.locator("#stat-service").textContent(), "1");
          assert.equal(
            await page.locator(".machine-card h3").first().textContent(),
            "Caterpillar 320",
          );

          await page.locator("#type-filter").selectOption("Grävmaskin");
          await page.locator('[data-status="available"]').click();
          await page.locator("#search").fill("volvo");
          assert.deepEqual(
            await page.locator(".machine-card h3").allTextContents(),
            ["Volvo EC220 E"],
          );
          assert.equal(
            await page.locator("#stat-total").textContent(),
            "6",
            "Statistiken gäller hela maskinparken.",
          );

          await page.locator("#search").fill("komatsu");
          await page.locator("#empty-state").waitFor({ state: "visible" });
          assert.equal(await page.locator(".machine-card").count(), 0);
          await page.locator("#reset-filters").click();
          await waitForCount(page, 6);
          assert.equal(await page.locator("#search").inputValue(), "");
          assert.equal(await page.locator("#type-filter").inputValue(), "all");
          assert.equal(
            await page
              .locator('[data-status="all"]')
              .getAttribute("aria-pressed"),
            "true",
          );
          assert.equal(await page.locator("#empty-state").isVisible(), false);

          await page.locator("#sort").selectOption("price");
          assert.equal(
            await page.locator(".machine-card h3").first().textContent(),
            "JCB 540-140",
          );
          await page.locator("#sort").selectOption("name");
          assert.equal(
            await page.locator(".machine-card h3").first().textContent(),
            "Caterpillar 320",
          );
        });
      },
    );

    await t.test(
      "skapa, redigera, byt status och ta bort; ändringar överlever omladdning",
      async () => {
        await withPage(async (page, base) => {
          await page.goto(base);
          await waitForCount(page, 6);
          await page.locator("#add-machine").click();
          await fillMachine(page);
          await page.locator("#save-machine").click();
          await page.locator("#machine-dialog").waitFor({ state: "hidden" });
          await waitForCount(page, 7);
          assert.equal(await card(page, "Testmaskin 220").count(), 1);

          await page
            .getByRole("button", {
              name: "Redigera Testmaskin 220",
              exact: true,
            })
            .click();
          assert.equal(
            await page.locator("#machine-name").inputValue(),
            "Testmaskin 220",
          );
          await fillMachine(page, {
            name: "Testmaskin 240",
            type: "Dumper",
            price: "2100",
          });
          await page.locator("#save-machine").click();
          await page.locator("#machine-dialog").waitFor({ state: "hidden" });
          await card(page, "Testmaskin 240").waitFor();
          assert.equal(await card(page, "Testmaskin 220").count(), 0);

          await page
            .getByRole("button", {
              name: "Byt status för Testmaskin 240",
              exact: true,
            })
            .click();
          await page.waitForFunction(
            () => document.querySelector("#stat-rented").textContent === "3",
          );
          assert.equal(
            await card(page, "Testmaskin 240")
              .locator(".status-badge")
              .textContent(),
            "Uthyrd",
          );
          await page.reload();
          await waitForCount(page, 7);
          assert.equal(
            await card(page, "Testmaskin 240")
              .locator(".status-badge")
              .textContent(),
            "Uthyrd",
          );
          assert.match(
            await card(page, "Testmaskin 240")
              .locator(".machine-type")
              .textContent(),
            /DUMPER/,
          );

          await page
            .getByRole("button", {
              name: "Ta bort Testmaskin 240",
              exact: true,
            })
            .click();
          await page.locator("#delete-dialog").waitFor({ state: "visible" });
          await page.locator("#cancel-delete").click();
          await page.locator("#delete-dialog").waitFor({ state: "hidden" });
          assert.equal(await card(page, "Testmaskin 240").count(), 1);

          await page
            .getByRole("button", {
              name: "Ta bort Testmaskin 240",
              exact: true,
            })
            .click();
          await page.locator("#confirm-delete").click();
          await page.locator("#delete-dialog").waitFor({ state: "hidden" });
          await waitForCount(page, 6);
          await page.reload();
          await waitForCount(page, 6);
          assert.equal(await card(page, "Testmaskin 240").count(), 0);
        });
      },
    );

    await t.test(
      "misslyckad POST behåller formulär, inmatning och oförändrad lista",
      async () => {
        await withPage(async (page, base) => {
          await page.goto(base);
          await waitForCount(page, 6);
          let attempts = 0;
          await page.route("**/api/machines", async (route) => {
            if (route.request().method() === "POST") {
              attempts += 1;
              await route.fulfill({
                status: 500,
                contentType: "application/json",
                body: JSON.stringify({
                  message: "Test: maskinen kunde inte sparas.",
                }),
              });
            } else {
              await route.continue();
            }
          });
          await page.locator("#add-machine").click();
          await fillMachine(page, { name: "Spara mina uppgifter" });
          await page.locator("#save-machine").click();
          await page.waitForFunction(
            () =>
              document.querySelector("#form-error").textContent.trim().length >
              0,
          );
          assert.equal(await page.locator("#machine-dialog").isVisible(), true);
          assert.equal(
            await page.locator("#machine-name").inputValue(),
            "Spara mina uppgifter",
          );
          assert.equal(
            await page.locator("#machine-weight").inputValue(),
            "18 ton",
          );
          assert.equal(await page.locator("#stat-total").textContent(), "6");
          assert.equal(await page.locator(".machine-card").count(), 6);
          assert.equal(await card(page, "Spara mina uppgifter").count(), 0);
          assert.equal(await page.locator("#save-machine").isEnabled(), true);
          assert.equal(await page.evaluate(() => document.activeElement.id), "save-machine");
          assert.equal(attempts, 1);
        });
      },
    );

    await t.test(
      "misslyckad PUT, PATCH och DELETE ändrar aldrig maskinen lokalt",
      async () => {
        await withPage(async (page, base) => {
          await page.goto(base);
          await waitForCount(page, 6);
          const attemptedMethods = [];
          await page.route("**/api/machines/*", async (route) => {
            const method = route.request().method();
            if (["PUT", "PATCH", "DELETE"].includes(method)) {
              attemptedMethods.push(method);
              await route.fulfill({
                status: 500,
                contentType: "application/json",
                body: JSON.stringify({ message: `Testfel vid ${method}.` }),
              });
            } else {
              await route.continue();
            }
          });

          await page
            .getByRole("button", {
              name: "Redigera Volvo EC220 E",
              exact: true,
            })
            .click();
          await page.locator("#machine-name").fill("Detta ska inte sparas");
          await page.locator("#save-machine").click();
          await page.waitForFunction(() =>
            document.querySelector("#form-error").textContent.includes("PUT"),
          );
          assert.equal(await page.locator("#machine-dialog").isVisible(), true);
          assert.equal(
            await page.locator("#machine-name").inputValue(),
            "Detta ska inte sparas",
          );
          assert.equal(await card(page, "Volvo EC220 E").count(), 1);
          assert.equal(await card(page, "Detta ska inte sparas").count(), 0);
          await page.locator("#cancel-dialog").click();

          await page
            .getByRole("button", {
              name: "Byt status för Volvo EC220 E",
              exact: true,
            })
            .click();
          await page.waitForFunction(() =>
            document.querySelector("#feedback").textContent.includes("PATCH"),
          );
          assert.equal(
            await card(page, "Volvo EC220 E")
              .locator(".status-badge")
              .textContent(),
            "Tillgänglig",
          );
          assert.equal(
            await page.locator("#stat-available").textContent(),
            "3",
          );

          await page
            .getByRole("button", { name: "Ta bort Volvo EC220 E", exact: true })
            .click();
          await page.locator("#confirm-delete").click();
          await page.waitForFunction(() =>
            document
              .querySelector("#delete-error")
              .textContent.includes("DELETE"),
          );
          assert.equal(await page.locator("#delete-dialog").isVisible(), true);
          assert.equal(await page.locator("#confirm-delete").isEnabled(), true);
          assert.equal(await page.evaluate(() => document.activeElement.id), "confirm-delete");
          assert.equal(await card(page, "Volvo EC220 E").count(), 1);
          assert.equal(await page.locator("#stat-total").textContent(), "6");
          await page.locator("#cancel-delete").click();

          assert.deepEqual(attemptedMethods, ["PUT", "PATCH", "DELETE"]);
          await page.reload();
          await waitForCount(page, 6);
          assert.equal(
            await card(page, "Volvo EC220 E")
              .locator(".status-badge")
              .textContent(),
            "Tillgänglig",
          );
        });
      },
    );

    await t.test(
      "misslyckad första GET visar fel och Försök igen hämtar på nytt",
      async () => {
        await withPage(async (page, base) => {
          let shouldFail = true;
          await page.route("**/api/machines", async (route) => {
            if (shouldFail && route.request().method() === "GET") {
              shouldFail = false;
              await route.fulfill({
                status: 503,
                contentType: "application/json",
                body: JSON.stringify({ message: "Tillfälligt avbrott." }),
              });
            } else {
              await route.continue();
            }
          });
          await page.goto(base);
          await page.locator("#retry-load").waitFor({ state: "visible" });
          assert.equal(await page.locator(".machine-card").count(), 0);
          assert.equal(await page.locator("#add-machine").isDisabled(), true, "Vänta med tillägg tills maskinlistan är känd.");
          assert.ok((await page.locator("#feedback").textContent()).trim());
          await page.locator("#retry-load").click();
          await waitForCount(page, 6);
          assert.equal(await page.locator("#retry-load").isVisible(), false);
          assert.equal(await page.locator("#add-machine").isEnabled(), true);
        });
      },
    );

    await t.test(
      "felaktig API-struktur, status, dubbla id och ogiltig JSON ger fel före rendering",
      async () => {
        await withPage(async (page, base) => {
          const seed = await (await fetch(base + "/api/machines")).json();
          const invalidResponses = [
            {
              body: JSON.stringify({ machines: seed }),
              message: /ingen maskinlista/,
            },
            {
              body: JSON.stringify([{ ...seed[0], type: "Okänd maskin" }]),
              message: /ogiltiga maskinuppgifter/,
            },
            {
              body: JSON.stringify([{ ...seed[0], status: "unknown" }]),
              message: /ogiltiga maskinuppgifter/,
            },
            { body: JSON.stringify([seed[0], seed[0]]), message: /samma id/ },
            { body: "{invalid", message: /giltig JSON/ },
          ];
          for (const invalid of invalidResponses) {
            let firstRequest = true;
            await page.route("**/api/machines", async (route) => {
              if (firstRequest && route.request().method() === "GET") {
                firstRequest = false;
                await route.fulfill({
                  status: 200,
                  contentType: "application/json",
                  body: invalid.body,
                });
              } else {
                await route.continue();
              }
            });
            await page.goto(base);
            await page.locator("#retry-load").waitFor({ state: "visible" });
            assert.match(
              await page.locator("#feedback").textContent(),
              invalid.message,
            );
            assert.equal(
              await page.locator(".machine-card").count(),
              0,
              "Ogiltiga svar får inte delvis renderas.",
            );
            await page.locator("#retry-load").click();
            await waitForCount(page, 6);
            assert.equal(await page.locator("#retry-load").isVisible(), false);
            await page.unroute("**/api/machines");
          }
        });
      },
    );

    await t.test(
      "HTML och otillåtna bildadresser direkt från API hanteras säkert i klienten",
      async () => {
        await withPage(async (page, base) => {
          const hostileName = '<img src=x onerror="window.__injected=true">';
          const seed = await (await fetch(base + "/api/machines")).json();
          const untrustedMachines = [
            ...seed,
            {
              ...seed[0],
              id: "hostile-name",
              name: hostileName,
              image: "javascript:window.__imageInjected=true",
            },
            {
              ...seed[0],
              id: "external-image",
              name: "Extern bild",
              type: "Hjullastare",
              image: "https://untrusted.invalid/probe.svg",
            },
          ];
          const externalRequests = [];
          await page.route("https://untrusted.invalid/**", (route) => {
            externalRequests.push(route.request().url());
            return route.abort();
          });
          // Interceptet går runt mock-serverns validering och testar klientens gräns.
          await page.route("**/api/machines", (route) =>
            route.fulfill({
              status: 200,
              contentType: "application/json",
              body: JSON.stringify(untrustedMachines),
            }),
          );
          await page.goto(base);
          await waitForCount(page, 8);
          const heading = card(page, hostileName).locator("h3");
          assert.equal(await heading.textContent(), hostileName);
          assert.equal(await heading.locator("img").count(), 0);
          assert.equal(await page.evaluate(() => window.__injected), undefined);
          assert.equal(
            await page.evaluate(() => window.__imageInjected),
            undefined,
          );
          assert.equal(
            await card(page, "Extern bild").locator("img").getAttribute("src"),
            "assets/images/loader.svg",
          );
          const sources = await page
            .locator(".machine-card img")
            .evaluateAll((images) =>
              images.map((image) => image.getAttribute("src")),
            );
          assert.ok(
            sources.every((source) =>
              /^\/?assets\/images\/[a-z]+\.svg$/.test(source),
            ),
            "Bilder ska väljas från lokala, tillåtna illustrationer.",
          );
          assert.deepEqual(
            externalRequests,
            [],
            "Godtyckliga bildadresser ska aldrig begäras.",
          );
        });
      },
    );

    await t.test(
      "HTML5-valideringen stoppar tomt och negativt pris innan POST",
      async () => {
        await withPage(async (page, base) => {
          await page.goto(base);
          await waitForCount(page, 6);
          let posts = 0;
          await page.route("**/api/machines", (route) => {
            if (route.request().method() === "POST") posts += 1;
            return route.continue();
          });
          await page.locator("#add-machine").click();
          await fillMachine(page);
          await page.locator("#machine-price").fill("");
          await page.locator("#save-machine").click();
          assert.equal(
            await page
              .locator("#machine-price")
              .evaluate((input) => input.validity.valueMissing),
            true,
          );
          assert.equal(posts, 0);
          await page.locator("#machine-price").fill("-1");
          await page.locator("#save-machine").click();
          assert.equal(
            await page
              .locator("#machine-price")
              .evaluate((input) => input.validity.rangeUnderflow),
            true,
          );
          assert.equal(posts, 0);
          assert.equal(await page.locator("#machine-dialog").isVisible(), true);
          assert.equal(await page.locator("#stat-total").textContent(), "6");
        });
      },
    );

    await t.test(
      "mobil 390 och 320 px har ingen horisontell overflow och dialogen fungerar med tangentbord",
      async () => {
        await withPage(async (page, base) => {
          for (const width of [390, 320]) {
            await page.setViewportSize({ width, height: 844 });
            await page.goto(base);
            await waitForCount(page, 6);
            const fits = () =>
              document.documentElement.scrollWidth <=
              document.documentElement.clientWidth;
            assert.equal(
              await page.evaluate(fits),
              true,
              `Sidan ska rymmas vid ${width} px.`,
            );
            await page.locator("#add-machine").click();
            await page
              .getByRole("dialog", { name: "Lägg till maskin", exact: true })
              .waitFor({ state: "visible" });
            assert.equal(
              await page
                .locator("#machine-dialog")
                .getAttribute("aria-labelledby"),
              "dialog-title",
            );
            assert.equal(
              await page.evaluate(() => document.activeElement.id),
              "machine-name",
            );
            assert.equal(
              await page.evaluate(fits),
              true,
              `Dialogen ska rymmas vid ${width} px.`,
            );
            await page.keyboard.press("Shift+Tab");
            assert.equal(
              await page.evaluate(() =>
                document
                  .querySelector("#machine-dialog")
                  .contains(document.activeElement),
              ),
              true,
            );
            await page.keyboard.press("Escape");
            await page.locator("#machine-dialog").waitFor({ state: "hidden" });
            assert.equal(
              await page.evaluate(() => document.activeElement.id),
              "add-machine",
            );
          }
        });
      },
    );

    await t.test(
      "långa giltiga namn och vikter radbryts på mobil även i återkopplingen",
      async () => {
        await withPage(async (page, base) => {
          const longName = "Grävmaskin" + "X".repeat(66);
          const longWeight = "123456789012345678901234567890";
          await page.setViewportSize({ width: 390, height: 844 });
          await page.goto(base);
          await waitForCount(page, 6);
          await page.locator("#add-machine").click();
          await fillMachine(page, { name: longName, weight: longWeight });
          await page.locator("#save-machine").click();
          await page.locator("#machine-dialog").waitFor({ state: "hidden" });
          await waitForCount(page, 7);
          assert.match(
            await page.locator("#feedback").textContent(),
            new RegExp(longName),
          );
          for (const width of [390, 320]) {
            await page.setViewportSize({ width, height: 844 });
            await card(page, longName).scrollIntoViewIfNeeded();
            assert.equal(
              await page.evaluate(
                () =>
                  document.documentElement.scrollWidth <=
                  document.documentElement.clientWidth,
              ),
              true,
              `Lång text ska rymmas vid ${width} px.`,
            );
            assert.equal(
              await page
                .locator("#feedback")
                .evaluate((node) => node.scrollWidth <= node.clientWidth),
              true,
              `Återkopplingen ska radbrytas vid ${width} px.`,
            );
            assert.equal(
              await card(page, longName)
                .locator(".machine-specs dd")
                .evaluateAll((nodes) =>
                  nodes.every((node) => node.scrollWidth <= node.clientWidth),
                ),
              true,
              `Specifikationer får inte klippas vid ${width} px.`,
            );
            assert.equal(
              await card(page, longName).locator("h3").textContent(),
              longName,
            );
          }
        });
      },
    );
  } finally {
    await browser.close();
  }
});
