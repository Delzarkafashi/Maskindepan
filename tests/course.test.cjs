// Utbildarens kontroll av elevprojektets progression och koppling till Git.
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { readFileSync } = require('node:fs');
const path = require('node:path');

const teacherRoot = path.resolve(__dirname, '..');
const repo = path.resolve(process.env.COURSE_ROOT || path.join(teacherRoot, '..', 'Maskinportalen'));
const manifest = JSON.parse(readFileSync(path.join(teacherRoot, 'kodstegen.json'), 'utf8'));
const pages = ['index.html', 'maskiner.html', 'kontakt.html'];

function git(...args) {
  return execFileSync('git', ['-c', `safe.directory=${repo}`, ...args], {
    cwd: repo,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  }).trim();
}

// Ett vanligt clone har veckorna som origin/vN i stället för lokala grenar.
function branchRef(name) {
  for (const ref of [`refs/heads/${name}`, `refs/remotes/origin/${name}`]) {
    try {
      git('rev-parse', '--verify', `${ref}^{commit}`);
      return ref;
    } catch { /* Prova fjärrgrenen om en lokal gren ännu inte skapats. */ }
  }
  assert.fail(`Branchen ${name} saknas. Hämta alla veckogrenar med git fetch origin.`);
}

function commits(ref) {
  return git('log', '--format=%H%x09%s', ref).split('\n').map(line => {
    const separator = line.indexOf('\t');
    return { hash: line.slice(0, separator), subject: line.slice(separator + 1) };
  });
}

function assertText(value, label) {
  assert.equal(typeof value, 'string', `${label} ska vara text`);
  assert.ok(value.trim(), `${label} får inte vara tomt`);
}

function sourceFiles(ref) {
  return git('ls-tree', '-r', '--name-only', ref).split('\n').filter(Boolean);
}

function assertStudentFiles(files, label, hasJavaScript) {
  const rootFiles = ['.gitignore', ...pages, 'style.css'];
  if (hasJavaScript) rootFiles.push('app.js', 'api.js', 'machines.js', 'kontakt.js');
  for (const file of files) {
    assert.ok(rootFiles.includes(file) || /^bilder\/[^/]+\.svg$/i.test(file),
      `${label}: elevfilen ${file} ligger utanför den enkla projektstrukturen`);
  }
  for (const file of [...pages, 'style.css']) assert.ok(files.includes(file), `${label}: ${file} saknas`);
  if (!hasJavaScript) assert.ok(!files.some(file => file.endsWith('.js')), 'JavaScript-filer börjar först i v4');
}

test('Kursmanifestet innehåller fyra ordnade veckor och nitton unika steg', () => {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.title, 'Maskindepån');
  assert.equal(manifest.language, 'sv');
  assert.equal(manifest.weeks.length, 4);
  const ids = new Set();
  const subjects = new Set();

  for (const [index, week] of manifest.weeks.entries()) {
    assert.equal(week.week, index + 1);
    assert.equal(week.id, `v${index + 1}`);
    assertText(week.title, `${week.id}.title`);
    assertText(week.description, `${week.id}.description`);
    assert.equal(week.steps.length, index < 3 ? 2 : 13);
    for (const [stepIndex, step] of week.steps.entries()) {
      assert.equal(step.id, `${week.id}-${String(stepIndex + 1).padStart(2, '0')}`);
      assert.ok(!ids.has(step.id), `${step.id} är duplicerat`);
      assertText(step.title, `${step.id}.title`);
      assertText(step.description, `${step.id}.description`);
      assertText(step.commitSubject, `${step.id}.commitSubject`);
      assert.ok(step.commitSubject.startsWith(`${step.id}: `));
      assert.ok(!subjects.has(step.commitSubject), `${step.id} har duplicerat commitämne`);
      assert.ok(Array.isArray(step.files) && step.files.length > 0);
      assert.equal(new Set(step.files).size, step.files.length);
      for (const file of step.files) {
        assertText(file, `${step.id}.files`);
        assert.ok(!path.isAbsolute(file), `${file} måste vara relativ till elevrepot`);
        assert.ok(!file.includes('\\') && !file.split('/').includes('..'), `${file} har ogiltig sökväg`);
      }
      ids.add(step.id);
      subjects.add(step.commitSubject);
    }
  }
  assert.equal(ids.size, 19);
  assert.equal(subjects.size, 19);
});

test('v1–v4 bygger vidare i ordning och main visar samma elevprojekt', () => {
  const finalWeek = branchRef('v4');
  let previous;
  for (const week of manifest.weeks) {
    const current = branchRef(week.id);
    assert.doesNotThrow(() => git('merge-base', '--is-ancestor', current, finalWeek), `${week.id} måste ingå i v4`);
    if (previous) {
      assert.notEqual(git('rev-parse', previous), git('rev-parse', current));
      assert.doesNotThrow(() => git('merge-base', '--is-ancestor', previous, current), `${week.id} måste bygga på föregående vecka`);
    }
    assertStudentFiles(sourceFiles(current), week.id, week.week === 4);
    previous = current;
  }
  const main = branchRef('main');
  assert.doesNotThrow(() => git('merge-base', '--is-ancestor', finalWeek, main), 'v4 måste ingå i main');
  assert.equal(git('diff', '--name-only', finalWeek, main), '', 'main ska ha samma elevfiler som v4');
});

for (const week of manifest.weeks) {
  test(`${week.id}: stegen hittar unika commits i rätt ordning med sina elevfiler`, () => {
    const history = commits(branchRef(week.id));
    const finalHistory = commits(branchRef('v4'));
    let previous;
    for (const step of week.steps) {
      const matches = history.filter(commit => commit.subject === step.commitSubject);
      assert.equal(matches.length, 1, `${step.id}: exakt en commit ska matcha`);
      assert.equal(finalHistory.filter(commit => commit.subject === step.commitSubject).length, 1, `${step.id}: commitämnet ska vara unikt i v4`);
      const { hash } = matches[0];
      if (previous) {
        assert.notEqual(previous, hash, `${step.id} behöver en egen commit`);
        assert.doesNotThrow(() => git('merge-base', '--is-ancestor', previous, hash));
      }
      for (const file of step.files) assert.equal(git('cat-file', '-t', `${hash}:${file}`), 'blob', `${step.id}: ${file} saknas`);
      assertStudentFiles(sourceFiles(hash), step.id, week.week === 4);
      previous = hash;
    }
  });
}

for (const week of manifest.weeks.slice(0, 3)) {
  for (const step of week.steps) {
    test(`${step.id}: tre HTML-sidor med kopplad CSS och ingen JavaScript-fil`, () => {
      const commit = commits(branchRef(week.id)).find(item => item.subject === step.commitSubject).hash;
      for (const filename of pages) {
        const html = git('show', `${commit}:${filename}`);
        for (const element of ['header', 'nav', 'main', 'footer']) {
          assert.equal((html.match(new RegExp(`<${element}(?:\\s|>)`, 'g')) || []).length, 1, `${filename} ska ha en ${element}`);
        }
        assert.match(html, /href="style\.css"/);
        assert.doesNotMatch(html, /<script\b/i, 'JavaScript börjar först i v4');
        assert.doesNotMatch(html, /\son\w+\s*=/i, 'Inga inlinehändelser före v4');
        const navigation = html.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/i)[1];
        if (step.id !== 'v1-01') {
          for (const page of pages) assert.ok(navigation.includes(`href="${page}"`), `${filename} ska länka till ${page}`);
          assert.match(html, /<main\b[^>]*>[\s\S]*?<h1>/i, 'Alla sidor får rubrik och första innehåll vecka 1');
        }
        for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
          const target = match[1];
          if (/^(?:[a-z][a-z\d+.-]*:|#)/i.test(target)) continue;
          const resource = target.split(/[?#]/)[0];
          assert.equal(git('cat-file', '-t', `${commit}:${resource}`), 'blob', `${filename}: resursen ${resource} saknas`);
        }
      }
      const machines = git('show', `${commit}:maskiner.html`);
      assert.equal((machines.match(/<article\b/g) || []).length, week.week === 1 ? 0 : step.id === 'v2-01' ? 1 : 3);
    });
  }
}

test('v1 innehåller första texterna och grundstil och v3 avslutar mobilanpassningen', () => {
  const firstCss = git('show', `${branchRef('v1')}:style.css`);
  assert.match(firstCss, /font-family/);
  assert.match(firstCss, /(?:padding|margin):/);
  const finalCss = git('show', `${branchRef('v3')}:style.css`);
  assert.match(finalCss, /display:\s*flex/);
  assert.match(finalCss, /display:\s*grid/);
  assert.match(finalCss, /@media/);
});

test('v1 introducerar en lokal bild med beskrivande alternativtext', () => {
  const ref = branchRef('v1');
  const html = git('show', `${ref}:index.html`);
  const image = (html.match(/<img\b[^>]*>/gi) || []).find(tag => /src="bilder\//.test(tag));
  assert.ok(image, 'Vecka 1 ska visa en enkel lokal bild på startsidan');
  assert.match(image, /alt="[^"\s][^"]*"/, 'Bilden behöver en beskrivande alt-text');
  const source = image.match(/src="([^"]+)"/)[1];
  assert.equal(git('cat-file', '-t', `${ref}:${source}`), 'blob', 'Bildfilen ska finnas i samma version');
});

test('v3 har färdig statisk HTML för maskinsidans kontroller före JavaScript', () => {
  const html = git('show', `${branchRef('v3')}:maskiner.html`);
  for (const id of ['search', 'status-filter', 'available-count', 'form-title', 'machine-form',
                    'machine-name', 'machine-type', 'save-machine', 'cancel-edit', 'message']) {
    assert.ok(html.includes(`id="${id}"`), `Vecka 3 ska förbereda ${id}`);
  }
  assert.match(html, /Byt status/, 'De statiska korten ska redan ha statusknappar');
  for (const id of ['search', 'status-filter', 'machine-name', 'machine-type', 'save-machine']) {
    const control = html.match(new RegExp(`<[^>]+\\bid="${id}"[^>]*>`));
    assert.ok(control, `${id} saknas`);
    assert.ok(/\bdisabled(?:\s|>|=)/.test(control[0]) || /<fieldset\b[^>]*\bdisabled/.test(html),
      `${id} ska vara inaktiv innan dess JavaScript kopplas`);
  }
  assert.doesNotMatch(html, /<script\b/i, 'V3 visar gränssnittet utan JavaScript');
});

test('hela CSS-grunden är färdig i v3 och bevaras i alla v4-steg', () => {
  const css = git('rev-parse', `${branchRef('v3')}:style.css`);
  const history = commits(branchRef('v4'));
  for (const step of manifest.weeks[3].steps) {
    const match = history.find(commit => commit.subject === step.commitSubject);
    assert.ok(match, `${step.id} saknar sin commit`);
    assert.equal(git('rev-parse', `${match.hash}:style.css`), css,
      `${step.id}: CSS ska vara färdig i vecka 3 så vecka 4 kan fokusera på JavaScript`);
  }
});

test('v4 har API-anrop för att hämta, skapa, redigera, byta status och ta bort', () => {
  const ref = branchRef('v4');
  const api = git('show', `${ref}:api.js`);
  const app = git('show', `${ref}:app.js`);
  for (const name of ['getMachines', 'createMachine', 'updateMachine', 'changeMachineStatus', 'deleteMachine']) {
    assert.ok(api.includes(name), `API-funktionen ${name} saknas`);
    assert.ok(app.includes(name), `Gränssnittet använder inte ${name}`);
  }
  for (const method of ['POST', 'PUT', 'PATCH', 'DELETE']) assert.match(api, new RegExp(`method:\\s*['"]${method}['"]`));
  assert.match(app, /validateMachines/);
  for (const page of ['index.html', 'kontakt.html']) {
    const html = git('show', `${ref}:${page}`);
    assert.doesNotMatch(html, /src="app\.js"/, `${page} ska inte köra maskinlistans JavaScript`);
  }
});
