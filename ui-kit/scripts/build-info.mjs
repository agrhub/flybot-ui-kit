// SPDX-License-Identifier: Apache-2.0
// dist/BUILD.json: what the bundle was built from (no time stamp: a rebuild of the same sources gives the same file)
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [out, repo, ref, commit, ...picks] = process.argv.slice(2)
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)))
const lock = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)))
const version = (name) => lock.packages['node_modules/' + name].version
const sha = (f) => createHash('sha256').update(readFileSync(join(out, f))).digest('hex')
const info = {
  version: pkg.version,
  kit: { repo, ref, commit, picks },
  bundled: Object.fromEntries(Object.keys(pkg.dependencies).map((n) => [n, version(n)])),
  files: Object.fromEntries(['agrhub-ui.js', 'agrhub-ui.css', 'LICENSES.md'].map((f) => [f, sha(f)]))
}
writeFileSync(join(out, 'BUILD.json'), JSON.stringify(info, null, 2) + '\n')
