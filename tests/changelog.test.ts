import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

// CHANGELOG.md is merged with git's union driver (.gitattributes), so a rebase never stops on
// it, not even when two PRs cut the same version. That used to be the conflict that flagged the
// collision. These tests catch what such a merge leaves behind when the two cuts carried
// different dates: the version heading twice. publish.yml lifts a release's notes from the
// first copy only, so the second copy's entries would also go missing from the GitHub release.
// Two cuts with the SAME date merge into one heading, which nothing here can see; CLAUDE.md
// asks for a version check after every rebase for that reason.
//
// Run from the repo root (npm test).
const headings = readFileSync(resolve(process.cwd(), 'CHANGELOG.md'), 'utf8')
  .split('\n')
  .filter((line) => line.startsWith('## '));

// "## [0.37.0] - 2026-11-27" or a prerelease "## [0.26.0-rc.1] - …"
const VERSION_HEADING = /^## \[(\d+)\.(\d+)\.(\d+)(-[0-9A-Za-z.-]+)?\]/;

test('CHANGELOG.md opens with a single ## [Unreleased]', () => {
  assert.equal(headings[0], '## [Unreleased]', `the first section is "${headings[0]}"`);
  assert.equal(headings.filter((h) => h === '## [Unreleased]').length, 1, 'more than one ## [Unreleased] heading');
});

test('CHANGELOG.md has every version heading once, newest first', () => {
  const seen = new Set<string>();
  let previous: { name: string; core: number[] } | undefined;
  for (const heading of headings.slice(1)) {
    const match = VERSION_HEADING.exec(heading);
    assert.ok(match, `"${heading}" is not a version heading; publish.yml finds a release's notes by "## [X.Y.Z]"`);
    const [, major, minor, patch, pre = ''] = match;
    const name = `${major}.${minor}.${patch}${pre}`;
    assert.ok(
      !seen.has(name),
      `## [${name}] appears twice: two PRs cut the same version (CLAUDE.md, "Versioning, changelog & docs")`,
    );
    seen.add(name);
    const core = [Number(major), Number(minor), Number(patch)];
    if (previous) {
      const order = previous.core[0] - core[0] || previous.core[1] - core[1] || previous.core[2] - core[2];
      assert.ok(order >= 0, `## [${previous.name}] sits above the newer ## [${name}]`);
    }
    previous = { name, core };
  }
});
