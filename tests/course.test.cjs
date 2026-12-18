const test = require("node:test");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const repo = path.resolve(__dirname, "..");
const manifest = JSON.parse(
  readFileSync(path.join(repo, "kodstegen.json"), "utf8"),
);

function git(...args) {
  return execFileSync("git", ["-c", `safe.directory=${repo}`, ...args], {
    cwd: repo,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    windowsHide: true,
  }).trim();
}

// Ett vanligt git clone har veckorna som origin/vN, inte som lokala grenar.
function branchRef(name) {
  for (const ref of [`refs/heads/${name}`, `refs/remotes/origin/${name}`]) {
    try {
      git("rev-parse", "--verify", `${ref}^{commit}`);
      return ref;
    } catch {
      // Prova fjärrgrenen om en lokal gren ännu inte skapats.
    }
  }
  assert.fail(
    `Branchen ${name} saknas. Hämta alla veckogrenar med git fetch origin.`,
  );
}

function commits(ref) {
  return git("log", "--format=%H%x09%s", ref)
    .split("\n")
    .map((line) => {
      const separator = line.indexOf("\t");
      return {
        hash: line.slice(0, separator),
        subject: line.slice(separator + 1),
      };
    });
}

function assertText(value, label) {
  assert.equal(typeof value, "string", `${label} ska vara text`);
  assert.ok(value.trim().length > 0, `${label} får inte vara tomt`);
}

test("Kursmanifestet innehåller nio ordnade veckor och arton unika steg", () => {
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.title, "Maskindepån");
  assert.equal(manifest.language, "sv");
  assert.equal(manifest.weeks.length, 9);

  const ids = new Set();
  const subjects = new Set();
  for (const [index, week] of manifest.weeks.entries()) {
    assert.equal(week.week, index + 1);
    assert.equal(week.id, `v${index + 1}`);
    assertText(week.title, `${week.id}.title`);
    assertText(week.description, `${week.id}.description`);
    assert.equal(week.steps.length, 2, `${week.id} ska ha två steg`);

    for (const [stepIndex, step] of week.steps.entries()) {
      assert.equal(
        step.id,
        `${week.id}-${String(stepIndex + 1).padStart(2, "0")}`,
      );
      assert.ok(!ids.has(step.id), `Steg-id ${step.id} är duplicerat`);
      assertText(step.title, `${step.id}.title`);
      assertText(step.description, `${step.id}.description`);
      assertText(step.commitSubject, `${step.id}.commitSubject`);
      assert.ok(step.commitSubject.startsWith(`${step.id}: `));
      assert.ok(
        !subjects.has(step.commitSubject),
        `Commit subject för ${step.id} är duplicerat`,
      );
      assert.ok(Array.isArray(step.files) && step.files.length > 0);
      assert.equal(new Set(step.files).size, step.files.length);

      for (const file of step.files) {
        assertText(file, `${step.id}.files`);
        assert.ok(
          !path.isAbsolute(file),
          `${file} måste vara relativ till repot`,
        );
        assert.ok(
          !file.includes("\\") && !file.split("/").includes(".."),
          `${file} ska vara en säker sökväg i repot`,
        );
      }
      ids.add(step.id);
      subjects.add(step.commitSubject);
    }
  }
  assert.equal(ids.size, 18);
  assert.equal(subjects.size, 18);
});

test("v1–v9 bygger vidare i ordning och ingår i slutversionen", () => {
  const finalWeek = branchRef("v9");
  let previous;

  for (const week of manifest.weeks) {
    const current = branchRef(week.id);
    assert.doesNotThrow(
      () => git("merge-base", "--is-ancestor", current, finalWeek),
      `${week.id} måste ingå i v9`,
    );
    if (previous) {
      assert.notEqual(
        git("rev-parse", previous),
        git("rev-parse", current),
        `${week.id} behöver nya commits`,
      );
      assert.doesNotThrow(
        () => git("merge-base", "--is-ancestor", previous, current),
        `${week.id} måste bygga på föregående vecka`,
      );
    }
    previous = current;
  }
});

for (const week of manifest.weeks) {
  test(`${week.id}: varje steg hittar en unik commit och dess filer`, () => {
    const history = commits(branchRef(week.id));
    const finalHistory = commits(branchRef("v9"));
    let previous;

    for (const step of week.steps) {
      const matches = history.filter(
        (commit) => commit.subject === step.commitSubject,
      );
      assert.equal(
        matches.length,
        1,
        `${step.id}: förväntade en exakt subject-match i ${week.id}`,
      );
      assert.equal(
        finalHistory.filter((commit) => commit.subject === step.commitSubject)
          .length,
        1,
        `${step.id}: subject måste vara entydigt även på v9`,
      );
      const { hash } = matches[0];

      if (previous) {
        assert.notEqual(previous, hash, `${step.id} behöver en egen commit`);
        assert.doesNotThrow(
          () => git("merge-base", "--is-ancestor", previous, hash),
          `${step.id} måste följa veckans föregående steg`,
        );
      }
      for (const file of step.files) {
        assert.equal(
          git("cat-file", "-t", `${hash}:${file}`),
          "blob",
          `${step.id}: ${file} måste finnas som fil vid stegets commit`,
        );
      }
      previous = hash;
    }
  });
}
