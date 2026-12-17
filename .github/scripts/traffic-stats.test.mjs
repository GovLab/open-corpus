// node --test .github/scripts/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FILES, buildFiles, commitFiles, mergeDaily, parseCsv, replaceCapture, toCsv } from './traffic-stats.mjs';

const day = (d, count, uniques) => ({ timestamp: `${d}T00:00:00Z`, count, uniques });

test('CSV: cells with commas, quotes and line breaks survive a round trip', () => {
  const rows = [['2026-12-17', '/a,b', 'He said "hi"\nthere', '3', '1']];
  assert.deepEqual(parseCsv(toCsv(FILES.paths.header, rows)), rows);
});

test('CSV: a cell from outside that a spreadsheet would run as a formula is defused; numbers are not', () => {
  const text = toCsv(['a', 'b'], [['=HYPERLINK("http://x")', -5], ['@cmd', '+1']]);
  assert.deepEqual(parseCsv(text), [[`'=HYPERLINK("http://x")`, '-5'], [`'@cmd`, `'+1`]]);
});

test('daily: GitHub\'s numbers replace ours, days it leaves out inside its span get zeros, older rows stay', () => {
  const existing = [['2026-12-01', '9', '4', '20', '10'], ['2026-12-03', '1', '1', '50', '24']];
  const rows = mergeDaily(existing, [day('2026-12-03', 1, 1), day('2026-12-06', 4, 2)], [day('2026-12-03', 52, 25), day('2026-12-05', 33, 17)]);
  assert.deepEqual(rows, [
    ['2026-12-01', 9, 4, 20, 10],
    ['2026-12-03', 1, 1, 52, 25],
    ['2026-12-04', 0, 0, 0, 0],
    ['2026-12-05', 0, 0, 33, 17],
    ['2026-12-06', 4, 2, 0, 0],
  ]);
});

test('daily: a row we hold is not emptied when GitHub no longer lists that day', () => {
  const rows = mergeDaily([['2026-12-04', '4', '2', '72', '34']], [day('2026-12-03', 1, 1)], [day('2026-12-05', 33, 17)]);
  assert.deepEqual(rows[1], ['2026-12-04', 4, 2, 72, 34]);
});

test('daily: nothing from GitHub leaves the rows as they are', () => {
  assert.deepEqual(mergeDaily([['2026-12-04', '4', '2', '72', '34']]), [['2026-12-04', 4, 2, 72, 34]]);
});

test('a second capture on one day replaces the first', () => {
  const rows = replaceCapture([['2026-12-16', 'a', '1', '1'], ['2026-12-17', 'old', '1', '1']], '2026-12-17', [['2026-12-17', 'github.com', 4, 1]]);
  assert.deepEqual(rows, [['2026-12-16', 'a', '1', '1'], ['2026-12-17', 'github.com', 4, 1]]);
});

const traffic = {
  capturedOn: '2026-12-17',
  views: { count: 5, uniques: 3, views: [day('2026-12-15', 5, 3)] },
  clones: { count: 75, uniques: 39, clones: [day('2026-12-15', 36, 19), day('2026-12-16', 39, 20)] },
  referrers: [{ referrer: 'github.com', count: 4, uniques: 1 }],
  paths: [{ path: '/GovLab/open-corpus', title: 'GovLab/open-corpus: a, b', count: 9, uniques: 5 }],
  repo: { stargazers_count: 2, forks_count: 1, subscribers_count: 3 },
};

test('files: built from nothing, and unchanged when the same capture runs again', () => {
  const first = buildFiles({}, traffic);
  assert.equal(first['daily.csv'], 'date,views,unique_visitors,clones,unique_cloners\n2026-12-15,5,3,36,19\n2026-12-16,0,0,39,20\n');
  assert.equal(first['totals.csv'].split('\n')[1], '2026-12-17,5,3,75,39,2,1,3');
  assert.equal(first['paths.csv'].split('\n')[1], '2026-12-17,/GovLab/open-corpus,"GovLab/open-corpus: a, b",9,5');
  assert.deepEqual(buildFiles(first, traffic), first);
});

// A stand-in for GitHub's git API that records the calls.
function fakeGit({ head = null, baseTree = null, newTree = 'tree2' } = {}) {
  const calls = [];
  const call = async (path, opts = {}) => {
    calls.push([opts.method ?? 'GET', path, opts.body]);
    if (path.includes('/git/ref/heads/')) return head ? { object: { sha: head } } : null;
    if (path.includes(`/git/commits/${head}`)) return { tree: { sha: baseTree } };
    if (path.endsWith('/git/trees')) return { sha: newTree };
    if (path.endsWith('/git/commits')) return { sha: 'commit2' };
    return {};
  };
  return { calls, call };
}

test('commit: the first run makes the branch from a commit without parents', async () => {
  const git = fakeGit();
  assert.equal(await commitFiles('o/r', 'stats', { 'a.csv': 'x\n' }, { token: 't', message: 'm', call: git.call }), 'commit2');
  const [, , tree] = git.calls.find(([m, p]) => m === 'POST' && p.endsWith('/git/trees'));
  assert.equal('base_tree' in tree, false);
  assert.deepEqual(git.calls.find(([, p]) => p.endsWith('/git/commits'))[2].parents, []);
  assert.deepEqual(git.calls.at(-1), ['POST', '/repos/o/r/git/refs', { ref: 'refs/heads/stats', sha: 'commit2' }]);
});

test('commit: later runs add to the branch without forcing', async () => {
  const git = fakeGit({ head: 'c1', baseTree: 'tree1' });
  await commitFiles('o/r', 'stats', { 'a.csv': 'x\n' }, { token: 't', message: 'm', call: git.call });
  assert.equal(git.calls.find(([m, p]) => m === 'POST' && p.endsWith('/git/trees'))[2].base_tree, 'tree1');
  assert.deepEqual(git.calls.at(-1), ['PATCH', '/repos/o/r/git/refs/heads/stats', { sha: 'commit2', force: false }]);
});

test('commit: nothing is committed when the files are as they were', async () => {
  const git = fakeGit({ head: 'c1', baseTree: 'tree1', newTree: 'tree1' });
  assert.equal(await commitFiles('o/r', 'stats', { 'a.csv': 'x\n' }, { token: 't', message: 'm', call: git.call }), null);
  assert.equal(git.calls.some(([, p]) => p.endsWith('/git/commits')), false);
});
