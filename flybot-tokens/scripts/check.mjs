#!/usr/bin/env node
// Verifies the package: generated CSS in sync with the JSON, font stacks registered, WCAG AA contrast, no external font hosts.
import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { root, readTokens, outputs, flatten } from './build.mjs';

const GENERIC = new Set(['serif', 'sans-serif', 'monospace', 'system-ui', 'ui-monospace', 'ui-sans-serif', 'ui-serif', '-apple-system', 'blinkmacsystemfont', 'cursive', 'fantasy', 'math']);
// installed system fonts that may be named in a stack without a @font-face
const SYSTEM_FONTS = new Set(['sfmono-regular', 'menlo', 'consolas', 'segoe ui', 'helvetica neue', 'arial', 'roboto']);

export const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

export function splitStack(stack) {
  return stack.split(',').map((s) => s.trim().replace(/^["']|["']$/g, ''));
}

/** files: { 'flybot.css': text, 'sos-aliases.css': text, 'fonts.css': text } as found in dist/. exists(path) -> bool */
export function runChecks(tokens, files, exists = (p) => existsSync(join(root, p))) {
  const problems = [];

  // 1. drift
  for (const [name, expected] of Object.entries(outputs(tokens))) {
    if (files[name] === undefined) problems.push(`dist/${name} is missing (npm run build)`);
    else if (files[name] !== expected) problems.push(`dist/${name} is out of sync with tokens/flybot.tokens.json (npm run build)`);
  }

  // 2. every family in the font stacks is a registered @font-face family (or generic / known system font)
  const fontsCss = files['fonts.css'] ?? '';
  const registered = new Set([...fontsCss.matchAll(/font-family:\s*"([^"]+)"/g)].map((m) => m[1]));
  for (const [key, t] of Object.entries(tokens.font)) {
    if (key.startsWith('$')) continue;
    for (const fam of splitStack(t.$value)) {
      const l = fam.toLowerCase();
      if (GENERIC.has(l) || SYSTEM_FONTS.has(l) || registered.has(fam)) continue;
      problems.push(`font.${key}: family "${fam}" is not a registered @font-face family`);
    }
  }
  for (const m of fontsCss.matchAll(/url\(([^)]+)\)/g)) {
    const u = m[1].replace(/["']/g, '');
    if (!u.startsWith('../fonts/')) problems.push(`fonts.css: url(${u}) is not a relative ../fonts/ path`);
    else if (!exists(u.replace('../', ''))) problems.push(`fonts.css: file ${u} does not exist`);
  }
  for (const fam of ['Outfit', 'Inter']) {
    if (!registered.has(fam)) problems.push(`fonts.css does not register "${fam}"`);
    if (!exists(`fonts/OFL-${fam}.txt`)) problems.push(`fonts/OFL-${fam}.txt is missing`);
  }
  if (!/font-display:\s*swap/.test(fontsCss)) problems.push('fonts.css: font-display: swap missing');

  // 3. contrast, both themes
  const byName = Object.fromEntries(flatten(tokens).map((t) => [t.name, t]));
  const { minimum, pairs } = tokens.$extensions.flybot.contrast;
  for (const [fg, bg, min = minimum] of pairs) {
    for (const theme of ['light', 'dark']) {
      const f = byName[`--fb-${fg}`]?.[theme], b = byName[`--fb-${bg}`]?.[theme];
      if (!/^#[0-9a-f]{6}$/i.test(f ?? '') || !/^#[0-9a-f]{6}$/i.test(b ?? '')) { problems.push(`contrast ${fg} on ${bg} (${theme}): not a #rrggbb colour`); continue; }
      const r = ratio(f, b);
      if (r < min) problems.push(`contrast ${fg} (${f}) on ${bg} (${b}) in ${theme}: ${r.toFixed(2)}:1 < ${min}:1`);
    }
  }

  // 4. no external hosts anywhere in what ships as CSS or JSON; aliases reference existing --fb-* vars
  const external = /(https?:)?\/\/[a-z0-9.-]+\.[a-z]{2,}|@import|fonts\.(googleapis|gstatic)\.com/i;
  for (const [name, text] of [...Object.entries(files), ['tokens/flybot.tokens.json', JSON.stringify(tokens)]]) {
    const m = text.replace(/\/\*[\s\S]*?\*\//g, '').match(external);
    if (m) problems.push(`${name}: external reference "${m[0]}"`);
  }
  for (const [name, v] of Object.entries(tokens.$extensions.flybot.sosAliases)) {
    for (const ref of JSON.stringify(v).matchAll(/var\((--[\w-]+)\)/g)) {
      if (!byName[ref[1]]) problems.push(`alias ${name} references unknown ${ref[1]}`);
    }
  }
  return problems;
}

// Known, deliberate deviations from the repo's design reference (docs/design/flybot/tokens.json), keyed "name|theme" -> reason.
// Empty on purpose: today every colour agrees. Add an entry (with a reason) rather than loosening the check.
export const COLOUR_ALLOWLIST = {};

export const referencePath = resolve(root, '..', 'docs', 'design', 'flybot', 'tokens.json');

/** Compare colours (by token name + theme), then spacing, radius, shadows and font stacks, with the design reference.
 *  ref: parsed docs/design/flybot/tokens.json. Reference token "x" maps to "--fb-x"; its light/dark pair maps to our $value / dark. */
export function compareWithReference(tokens, ref, allow = COLOUR_ALLOWLIST) {
  const problems = [];
  const mine = Object.fromEntries(flatten(tokens).map((t) => [t.name, t]));
  const norm = (v) => String(v).replace(/\s+/g, '').toLowerCase();
  const cmp = (kind, name, theme, ours, theirs) => {
    if (norm(ours) === norm(theirs) || allow[`${name}|${theme}`]) return;
    problems.push(`${kind} ${name} (${theme}): ${ours} differs from docs/design/flybot/tokens.json ${theirs}`);
  };
  for (const t of ref.color.tokens) {
    const m = mine[`--fb-${t.name}`];
    if (!m) { problems.push(`colour ${t.name}: in docs/design/flybot/tokens.json but missing from flybot.tokens.json`); continue; }
    for (const theme of ['light', 'dark']) cmp('colour', `--fb-${t.name}`, theme, m[theme], t.value[theme]);
  }
  const refNames = new Set(ref.color.tokens.map((t) => `--fb-${t.name}`));
  for (const t of Object.values(mine)) {
    if (t.group === 'color' && !refNames.has(t.name)) problems.push(`colour ${t.name}: in flybot.tokens.json but not in docs/design/flybot/tokens.json`);
  }
  for (const t of ref.spacing.tokens) { const m = mine[`--fb-${t.name}`]; m ? cmp('spacing', m.name, 'all', m.light, t.value) : problems.push(`spacing ${t.name} missing`); }
  for (const t of ref.radius.tokens) { const m = mine[`--fb-${t.name}`]; m ? cmp('radius', m.name, 'all', m.light, t.value) : problems.push(`radius ${t.name} missing`); }
  for (const t of ref.shadow.tokens) {
    const m = mine[`--fb-${t.name}`];
    if (!m) { problems.push(`shadow ${t.name} missing`); continue; }
    const v = typeof t.value === 'object' ? t.value : { light: t.value, dark: t.value };
    for (const theme of ['light', 'dark']) cmp('shadow', m.name, theme, m[theme], v[theme]);
  }
  for (const [k, v] of Object.entries(ref.type.families)) cmp('font', FONT_VAR[k], 'all', mine[FONT_VAR[k]].light, v);
  return problems;
}
const FONT_VAR = { sans: '--fb-font', ui: '--fb-font-ui', mono: '--fb-mono' };

export function loadReference(path = referencePath) {
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
}

export function loadDist() {
  const files = {};
  for (const f of ['flybot.css', 'sos-aliases.css', 'fonts.css']) {
    const p = join(root, 'dist', f);
    if (existsSync(p)) files[f] = readFileSync(p, 'utf8');
  }
  return files;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tokens = readTokens();
  const problems = runChecks(tokens, loadDist());
  const ref = loadReference();
  if (ref) problems.push(...compareWithReference(tokens, ref));
  else console.warn('note: ../docs/design/flybot/tokens.json not found, reference comparison skipped');
  if (problems.length) {
    console.error(problems.map((p) => 'FAIL ' + p).join('\n'));
    console.error(`${problems.length} problem(s)`);
    process.exit(1);
  }
  console.log('check ok: dist in sync, font stacks registered, contrast >= 4.5:1 in light and dark, no external hosts, colours/spacing/radius/shadow/fonts equal docs/design/flybot/tokens.json');
}
