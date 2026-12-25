import test from 'node:test';
import assert from 'node:assert/strict';
import { readTokens, outputs } from '../scripts/build.mjs';
import { runChecks, loadDist, ratio, compareWithReference, loadReference } from '../scripts/check.mjs';

const clone = () => structuredClone(readTokens());

test('the repository passes its own check', () => {
  assert.deepEqual(runChecks(readTokens(), loadDist()), []);
});
test('drift: a token changed without rebuilding is reported', () => {
  const t = clone(); t.color.brand.$value = '#3ecf8f';
  assert.ok(runChecks(t, loadDist()).some((p) => /out of sync/.test(p)));
});
test('contrast: a bad pair is reported in the theme where it fails', () => {
  const t = clone(); t.color['text-secondary'].$value = '#c0c4c1';
  const p = runChecks(t, outputsAsFiles(t));
  assert.ok(p.some((x) => /contrast text-secondary .* in light/.test(x)), p.join('\n'));
});
test('fonts: an unregistered family in a stack is reported', () => {
  const t = clone(); t.font.sans.$value = '"Poppins", "Inter", sans-serif';
  assert.ok(runChecks(t, outputsAsFiles(t)).some((x) => /"Poppins" is not a registered/.test(x)));
});
test('external hosts are reported', () => {
  const t = clone(); const f = outputsAsFiles(t); f['fonts.css'] += '@import url(https://fonts.googleapis.com/css2?family=Inter);';
  assert.ok(runChecks(t, f).some((x) => /external reference/.test(x)));
});
test('ratio sanity: black on white is 21:1', () => assert.equal(Math.round(ratio('#000000', '#ffffff')), 21));

const ref = loadReference();
test('reference: tokens agree with docs/design/flybot/tokens.json', { skip: !ref }, () => {
  assert.deepEqual(compareWithReference(readTokens(), ref), []);
});
test('reference: a changed colour (light and dark) is reported', { skip: !ref }, () => {
  const t = clone(); t.color.brand.$value = '#3ecf8f'; t.color['page-bg'].$extensions.flybot.dark = '#121415';
  const p = compareWithReference(t, ref);
  assert.ok(p.some((x) => /--fb-brand \(light\)/.test(x)) && p.some((x) => /--fb-page-bg \(dark\)/.test(x)), p.join('\n'));
});
test('reference: the allow-list silences a named deviation only', { skip: !ref }, () => {
  const t = clone(); t.color.brand.$value = '#3ecf8f';
  assert.deepEqual(compareWithReference(t, ref, { '--fb-brand|light': 'test', '--fb-brand|dark': 'test' }), []);
});

function outputsAsFiles(t) { return outputs(t); }
