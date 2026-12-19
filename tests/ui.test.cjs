// Utbildarens kontroller. Dessa är inte elevuppgifter.
const { test, before, after, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { chromium, expect } = require('playwright/test');
const { createServer } = require('../mock-api/server');

let browser;
let context;
let page;
let server;
let origin;
let directory;
let dataFile;
let scriptErrors;

before(async () => {
  const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  browser = await chromium.launch({
    headless: true,
    executablePath: fs.existsSync(chrome) ? chrome : undefined,
  });
});

after(async () => { if (browser) await browser.close(); });

beforeEach(async () => {
  directory = fs.mkdtempSync(path.join(os.tmpdir(), 'maskindepan-ui-'));
  dataFile = path.join(directory, 'db.json');
  server = createServer({ dataFile });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  origin = `http://127.0.0.1:${server.address().port}`;
  context = await browser.newContext();
  page = await context.newPage();
  scriptErrors = [];
  page.on('pageerror', error => scriptErrors.push(error.message));
});

afterEach(async () => {
  if (context) await context.close();
  if (server) await new Promise(resolve => server.close(resolve));
  if (dataFile && fs.existsSync(dataFile)) fs.unlinkSync(dataFile);
  if (directory && fs.existsSync(directory)) fs.rmdirSync(directory);
  assert.deepEqual(scriptErrors, [], 'Inga JavaScript-fel på någon sida');
});

function card(name) {
  return page.locator('.machine-card').filter({ has: page.getByRole('heading', { name, exact: true }) });
}

async function openPage() {
  await page.goto(origin + '/maskiner.html');
  await expect(page.locator('.machine-card')).toHaveCount(3);
  await page.waitForFunction(() => [...document.images].every(image => image.complete));
}

test('tre kort fungerar på mobil, surfplatta och dator med sökning och statusfilter', async () => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await openPage();
    const layout = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      brokenImages: [...document.images].filter(image => !image.complete || image.naturalWidth === 0).length,
    }));
    assert.equal(layout.width, width);
    assert.equal(layout.brokenImages, 0);
    await page.locator('#search').fill('L120');
    await expect(page.locator('.machine-card')).toHaveCount(1);
    await expect(card('Volvo L120H')).toBeVisible();
    await page.locator('#status-filter').selectOption('available');
    await expect(page.locator('.machine-card')).toHaveCount(0);
    await expect(page.locator('#machine-list')).toContainText('Inga maskiner');
    await page.locator('#search').fill('');
    await expect(page.locator('.machine-card')).toHaveCount(1);
  }
});

test('POST, PUT, PATCH och DELETE fungerar och finns kvar efter omladdning', async () => {
  await openPage();
  await page.locator('#machine-name').fill('Testmaskin');
  await page.locator('#machine-type').selectOption('Hjullastare');
  await page.locator('#save-machine').click();
  await expect(page.locator('.machine-card')).toHaveCount(4);
  await page.reload();
  await expect(card('Testmaskin')).toBeVisible();

  await card('Testmaskin').getByRole('button', { name: 'Redigera', exact: true }).click();
  await expect(page.locator('#machine-name')).toBeFocused();
  await page.locator('#machine-name').fill('Ändrad maskin');
  await page.locator('#machine-type').selectOption('Dumper');
  await page.locator('#save-machine').click();
  await expect(card('Ändrad maskin').locator('img')).toHaveAttribute('src', 'bilder/dumper.svg');
  await card('Ändrad maskin').getByRole('button', { name: 'Byt status', exact: true }).click();
  await expect(card('Ändrad maskin').locator('p.rented')).toHaveText('Uthyrd');
  await page.reload();
  await expect(card('Ändrad maskin').locator('p.rented')).toHaveText('Uthyrd');

  page.once('dialog', dialog => dialog.dismiss());
  await card('Ändrad maskin').getByRole('button', { name: 'Ta bort', exact: true }).click();
  await expect(card('Ändrad maskin')).toBeVisible();
  page.once('dialog', dialog => dialog.accept());
  await card('Ändrad maskin').getByRole('button', { name: 'Ta bort', exact: true }).click();
  await expect(page.locator('.machine-card')).toHaveCount(3);
  await page.reload();
  await expect(page.locator('.machine-card')).toHaveCount(3);
  await expect(card('Ändrad maskin')).toHaveCount(0);
});

test('validering avvisar blanksteg och inmatad HTML visas som text', async () => {
  await openPage();
  await page.locator('#machine-name').fill('   ');
  await page.locator('#save-machine').click();
  assert.equal(await page.locator('#machine-name').evaluate(input => input.checkValidity()), false);
  await expect(page.locator('.machine-card')).toHaveCount(3);

  const name = '<img src=x onerror=alert(1)>';
  let dialogs = 0;
  page.on('dialog', async dialog => { dialogs++; await dialog.dismiss(); });
  await page.locator('#machine-name').fill(name);
  await page.locator('#save-machine').click();
  await expect(card(name).getByRole('heading')).toHaveText(name);
  await expect(card(name).locator('img')).toHaveCount(1);
  assert.equal(dialogs, 0);
  await page.reload();
  await expect(card(name).getByRole('heading')).toHaveText(name);
  assert.equal(dialogs, 0);
});

test('misslyckad skrivning behåller formuläret och ändrar inte den visade listan', async () => {
  await openPage();
  await page.route('**/api/machines', async route => {
    if (route.request().method() === 'POST') {
      await route.fulfill({ status: 503, json: { message: 'Tillfälligt serverfel.' } });
    } else await route.continue();
  });
  await page.locator('#machine-name').fill('Spara senare');
  await page.locator('#save-machine').click();
  await expect(page.locator('#message')).toHaveText('Tillfälligt serverfel.');
  await expect(page.locator('#machine-name')).toHaveValue('Spara senare');
  await expect(page.locator('#save-machine')).toBeEnabled();
  await expect(page.locator('.machine-card')).toHaveCount(3);
  await page.unroute('**/api/machines');
  await page.locator('#save-machine').click();
  await expect(page.locator('.machine-card')).toHaveCount(4);
});

test('väntande anrop spärrar dubbelklick och det går att söka under tiden', async () => {
  await openPage();
  let release;
  let received;
  const waiting = new Promise(resolve => { received = resolve; });
  const pending = new Promise(resolve => { release = resolve; });
  let posts = 0;
  await page.route('**/api/machines', async route => {
    if (route.request().method() === 'POST') {
      posts++;
      received();
      await pending;
    }
    await route.continue();
  });
  await page.locator('#machine-name').fill('En enda maskin');
  await page.locator('#save-machine').click();
  await waiting;
  try {
    await expect(page.locator('#save-machine')).toBeDisabled();
    await page.locator('#search').fill('Volvo');
    assert.equal(await page.getByRole('button', { name: 'Redigera', exact: true }).first().isEnabled(), false);
    assert.equal(posts, 1);
  } finally {
    release();
  }
  await expect(card('En enda maskin')).toBeVisible();
  await expect(page.locator('.machine-card')).toHaveCount(4);
});

test('laddfel visar fel och spärrar skrivning tills sidan har laddats', async () => {
  await page.route('**/api/machines', route => route.fulfill({ status: 503, json: { message: 'API:t svarar inte.' } }));
  await page.goto(origin + '/maskiner.html');
  await expect(page.locator('#message')).toContainText('API:t svarar inte.');
  await expect(page.locator('#save-machine')).toBeDisabled();
  await expect(page.locator('.machine-card')).toHaveCount(0);
  await page.unroute('**/api/machines');
  await page.reload();
  await expect(page.locator('.machine-card')).toHaveCount(3);
  await expect(page.locator('#save-machine')).toBeEnabled();
});

test('externa bildadresser ignoreras och ogiltig API-data avvisas', async () => {
  const machines = JSON.parse(fs.readFileSync(path.join(__dirname, '../mock-api/db.json'), 'utf8')).machines;
  machines[0].image = 'https://untrusted.example/test.svg';
  let externalRequests = 0;
  await page.route('https://untrusted.example/**', route => { externalRequests++; return route.abort(); });
  await page.route('**/api/machines', route => route.fulfill({ json: machines }));
  await openPage();
  await expect(card('Volvo EC220 E').locator('img')).toHaveAttribute('src', 'bilder/excavator.svg');
  assert.equal(externalRequests, 0);

  for (const invalid of [
    { type: '__proto__', status: 'available' },
    { type: ['Dumper'], status: 'available' },
    { type: 'Dumper', status: ['available'] },
  ]) {
    await page.unroute('**/api/machines');
    Object.assign(machines[0], invalid);
    await page.route('**/api/machines', route => route.fulfill({ json: machines }));
    await page.reload();
    await expect(page.locator('#message')).toContainText('ogiltiga maskinuppgifter');
    await expect(page.locator('.machine-card')).toHaveCount(0);
    await expect(page.locator('#save-machine')).toBeDisabled();
  }
});


test('Hem, Våra maskiner och Kontakt fungerar via samma navigation utan scriptfel', async () => {
  await page.goto(origin + '/index.html');
  for (const [filename, heading] of [
    ['maskiner.html', 'Våra maskiner'],
    ['kontakt.html', 'Kontakt'],
    ['index.html', 'Välkommen till Maskindepån'],
  ]) {
    await page.locator(`nav a[href="${filename}"]`).click();
    await expect(page).toHaveURL(origin + '/' + filename);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('nav a[aria-current="page"]')).toHaveAttribute('href', filename);
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
  }
  assert.deepEqual(scriptErrors, []);
});

test('navigation och statusknapp kan användas med tangentbordet', async () => {
  await page.goto(origin + '/index.html');
  await page.locator('nav a[href="index.html"]').focus();
  await page.keyboard.press('Tab');
  await expect(page.locator('nav a[href="maskiner.html"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(origin + '/maskiner.html');
  await expect(page.locator('.machine-card')).toHaveCount(3);
  const statusButton = card('Volvo EC220 E').getByRole('button', { name: 'Byt status', exact: true });
  await statusButton.focus();
  await page.keyboard.press('Enter');
  await expect(card('Volvo EC220 E').locator('p.rented')).toHaveText('Uthyrd');
  await page.reload();
  await expect(card('Volvo EC220 E').locator('p.rented')).toHaveText('Uthyrd');
});

test('Avbryt återställer formuläret och misslyckade PUT, PATCH och DELETE behåller data', async () => {
  await openPage();
  await card('Volvo EC220 E').getByRole('button', { name: 'Redigera', exact: true }).click();
  await page.locator('#machine-name').fill('Sparas inte');
  await page.locator('#cancel-edit').click();
  await expect(page.locator('#machine-name')).toHaveValue('');
  await expect(page.locator('#machine-name')).toBeFocused();
  await expect(page.locator('#cancel-edit')).toBeHidden();
  await expect(page.locator('#form-title')).toHaveText('Lägg till maskin');
  await expect(page.locator('#save-machine')).toHaveText('Lägg till maskin');

  for (const method of ['PUT', 'PATCH', 'DELETE']) {
    await page.route('**/api/machines/m1', async route => {
      if (route.request().method() === method) {
        await route.fulfill({ status: 503, json: { message: 'Testfel för ' + method } });
      } else await route.continue();
    });
    if (method === 'PUT') {
      await card('Volvo EC220 E').getByRole('button', { name: 'Redigera', exact: true }).click();
      await page.locator('#machine-name').fill('Behåll inmatningen');
      await page.locator('#save-machine').click();
    } else if (method === 'PATCH') {
      await card('Volvo EC220 E').getByRole('button', { name: 'Byt status', exact: true }).click();
    } else {
      page.once('dialog', dialog => dialog.accept());
      await card('Volvo EC220 E').getByRole('button', { name: 'Ta bort', exact: true }).click();
    }
    await expect(page.locator('#message')).toHaveText('Testfel för ' + method);
    await expect(card('Volvo EC220 E').locator('p.available')).toHaveText('Tillgänglig');
    await expect(page.locator('.machine-card')).toHaveCount(3);
    await expect(page.locator('#machine-name')).toHaveValue('Behåll inmatningen');
    await expect(page.locator('#save-machine')).toBeEnabled();
    await page.unroute('**/api/machines/m1');
  }
});

test('kontaktformuläret validerar och bevarar uppgifter utan att skicka meddelanden', async () => {
  await page.goto(origin + '/kontakt.html');
  const name = page.getByRole('textbox', { name: 'Namn', exact: true });
  const email = page.getByRole('textbox', { name: 'E-post', exact: true });
  const message = page.getByRole('textbox', { name: 'Meddelande', exact: true });
  const button = page.getByRole('button', { name: 'Skicka', exact: true });
  const feedback = page.locator('#contact-feedback');
  await expect(button).toBeEnabled();
  const submissions = [];
  page.on('request', request => {
    if (request.isNavigationRequest() || ['fetch', 'xhr'].includes(request.resourceType()) || request.method() !== 'GET') {
      submissions.push(request.method() + ' ' + request.url());
    }
  });

  await name.fill('   ');
  await email.fill('anna@example.com');
  await message.fill('Hej, jag vill hyra en maskin.');
  await button.click();
  assert.equal(await name.evaluate(input => input.checkValidity()), false);
  await expect(feedback).toHaveText('');

  await name.fill('Anna Andersson');
  await email.fill('inte-en-adress');
  await button.click();
  assert.equal(await email.evaluate(input => input.checkValidity()), false);
  await expect(feedback).toHaveText('');

  await email.fill('anna@example.com');
  await message.fill('Kort');
  await button.click();
  assert.equal(await message.evaluate(input => input.checkValidity()), false);
  await expect(feedback).toHaveText('');

  await message.fill('            ');
  await button.click();
  assert.equal(await message.evaluate(input => input.checkValidity()), false);
  await expect(feedback).toHaveText('');

  await name.fill('  Anna Andersson  ');
  await message.fill('  Hej, jag vill hyra en maskin.  ');
  await button.click();
  await expect(feedback).toContainText('inget meddelande har skickats');
  await expect(name).toHaveValue('Anna Andersson');
  await expect(email).toHaveValue('anna@example.com');
  await expect(message).toHaveValue('Hej, jag vill hyra en maskin.');
  await expect(page).toHaveURL(origin + '/kontakt.html');
  assert.deepEqual(submissions, [], 'Övningsformuläret får inte skicka data eller navigera');

  await message.fill('Jag har också en fråga om leverans.');
  await expect(feedback).toHaveText('');
  await expect(name).toHaveValue('Anna Andersson');
  await expect(email).toHaveValue('anna@example.com');
  await expect(message).toHaveValue('Jag har också en fråga om leverans.');
});

test('kontaktformuläret fungerar på mobil och med etiketter Tab och Enter', async () => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto(origin + '/kontakt.html');
  const name = page.getByRole('textbox', { name: 'Namn', exact: true });
  const email = page.getByRole('textbox', { name: 'E-post', exact: true });
  const message = page.getByRole('textbox', { name: 'Meddelande', exact: true });
  const button = page.getByRole('button', { name: 'Skicka', exact: true });
  await expect(button).toBeEnabled();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  const mobileName = await name.boundingBox();
  const mobileEmail = await email.boundingBox();
  assert.ok(Math.abs(mobileName.x - mobileEmail.x) <= 1 && mobileEmail.y > mobileName.y);

  await page.locator('label[for="contact-name"]').click();
  await expect(name).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(email).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(message).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();

  await name.fill('Anna Andersson');
  await email.fill('anna@example.com');
  await message.fill('Hej, jag vill hyra en maskin.');
  const submissions = [];
  page.on('request', request => {
    if (request.isNavigationRequest() || ['fetch', 'xhr'].includes(request.resourceType()) || request.method() !== 'GET') {
      submissions.push(request.method() + ' ' + request.url());
    }
  });
  await name.press('Enter');
  await expect(page.locator('#contact-feedback')).toContainText('inget meddelande har skickats');
  await expect(page).toHaveURL(origin + '/kontakt.html');
  assert.deepEqual(submissions, [], 'Enter får inte navigera eller skicka kontaktuppgifter');

  await page.setViewportSize({ width: 1280, height: 900 });
  const desktopName = await name.boundingBox();
  const desktopEmail = await email.boundingBox();
  assert.ok(desktopEmail.x > desktopName.x && Math.abs(desktopName.y - desktopEmail.y) <= 1);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
});
