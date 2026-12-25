// SPDX-License-Identifier: Apache-2.0
// LICENSES.md of the bundle: every npm package that ends up in agrhub-ui.js / agrhub-ui.css (the runtime dependency
// tree of package.json "dependencies"), its exact version and licence. Fails when a licence is not Apache-2.0, MIT,
// BSD or ISC (PLAN §6).  node scripts/licenses.mjs > LICENSES.md
import { readFileSync } from 'node:fs'

const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)))
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)))
const ALLOWED = /^(MIT|ISC|Apache-2\.0|BSD-2-Clause|BSD-3-Clause|0BSD)$/
const seen = new Map()
const walk = (name) => {
  if (seen.has(name)) return
  const entry = lock.packages['node_modules/' + name]
  if (!entry) return
  const meta = JSON.parse(readFileSync(new URL('../node_modules/' + name + '/package.json', import.meta.url)))
  seen.set(name, { version: entry.version, license: entry.license || meta.license, repo: (meta.repository && (meta.repository.url || meta.repository)) || meta.homepage || '' })
  for (const dep of Object.keys({ ...(entry.dependencies || {}), ...(entry.peerDependencies || {}) })) {
    if (lock.packages['node_modules/' + dep] && !(entry.peerDependenciesMeta && entry.peerDependenciesMeta[dep] && entry.peerDependenciesMeta[dep].optional)) walk(dep)
  }
}
Object.keys(pkg.dependencies).forEach(walk)
// build-only peers that are never bundled
for (const n of ['typescript', '@types/lodash', '@types/lodash-es', '@types/web-bluetooth']) seen.delete(n)
const bad = [...seen].filter(([, v]) => !ALLOWED.test(String(v.license)))
if (bad.length) {
  console.error('licences not allowed: ' + bad.map(([n, v]) => n + ' ' + v.license).join(', '))
  process.exit(1)
}
const rows = [...seen].sort(([a], [b]) => a.localeCompare(b)).map(([n, v]) => `| ${n} | ${v.version} | ${v.license} | ${String(v.repo).replace(/^git\+/, '').replace(/\.git$/, '')} |`)
console.log(`# Licences of the AgrHub UI kit bundle (agrhub-ui.js, agrhub-ui.css)

Made by \`ui-kit/scripts/licenses.mjs\` from \`ui-kit/package-lock.json\`; only Apache-2.0, MIT, BSD and ISC are allowed (PLAN §6).

| part | version | licence | source |
|---|---|---|---|
| AgrHub UI kit (agrhub-media-core/ui) | see BUILD.json | AgrHub, first party | https://github.com/agrhub/agrhub-media-core |
| item layer (streamos-marketplace/ui-kit/src) | ${pkg.version} | Apache-2.0 | ui-kit/src |
${rows.join('\n')}

No font files are bundled: the design's Outfit and Inter (SIL OFL) are not in the allowed list, so the pages use the
system font stack (\`system-ui\`, Segoe UI, Roboto…), which the kit's \`--agrhub-font-family\` already falls back to.
Test-only tools (vite, vitest, happy-dom, Playwright, axe-core) are not bundled and not shipped with an item.`)
