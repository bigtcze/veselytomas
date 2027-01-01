import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, describe, it } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../.github/scripts/check-release-notes.sh', import.meta.url));
const dir = mkdtempSync(join(tmpdir(), 'release-notes-'));
after(() => rmSync(dir, { recursive: true, force: true }));

function check(tag, notes) {
  const file = join(dir, `notes-${Math.random().toString(36).slice(2)}.md`);
  writeFileSync(file, notes);
  return run(tag, file);
}

function run(tag, file) {
  return spawnSync('bash', [script, tag, file], { encoding: 'utf8' });
}

const v130 = `# v1.3.0

Version 1.3.0 is mainly about how veselytomas.com is checked and built.

## More controlled release builds

The required checks now run in a pinned image.

## Dependency updates

- Astro is updated from 7.5.3 to 7.5.4 (#28).

## Verification and documentation

CI on the main branch passed.
`;

const v120 = `# v1.2.0

Release summary.

## Highlights

**Verifiable releases.** Checksums are written.

## Upgrade notes

Visitors do not need to do anything.
`;

function assertAccepted(result) {
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stderr, '');
}

function assertRejected(result) {
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stderr, /^::error::Release notes for v1\.3\.0 /);
}

describe('check-release-notes.sh', () => {
  it('accepts the descriptive section titles of the v1.3.0 notes', () => {
    assertAccepted(check('v1.3.0', v130));
  });

  it('accepts the previous standard section titles', () => {
    assertAccepted(check('v1.2.0', v120));
  });

  it('rejects notes whose first line is another version or missing', () => {
    assertRejected(check('v1.3.0', v130.replace('# v1.3.0', '# v1.2.0')));
    assertRejected(check('v1.3.0', v130.replace('# v1.3.0\n', '')));
    assertRejected(check('v1.3.0', `\n${v130}`));
  });

  it('rejects notes without a titled ## section', () => {
    assertRejected(check('v1.3.0', '# v1.3.0\n\nProse only, no sections.\n'));
    assertRejected(check('v1.3.0', '# v1.3.0\n\n### Only a level-three heading\n'));
    assertRejected(check('v1.3.0', '# v1.3.0\n\n## \n\nText.\n'));
  });

  it('fails closed on a missing notes file or a usage error', () => {
    assert.equal(run('v1.3.0', join(dir, 'absent.md')).status, 2);
    assert.equal(spawnSync('bash', [script], { encoding: 'utf8' }).status, 2);
  });
});
