// SPDX-License-Identifier: Apache-2.0
// Vite keeps the whitespace of an ES library; the items load the bundle as is, so it is minified here (esbuild, with vite)
import { transform } from 'esbuild'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
const file = join(process.argv[2], 'agrhub-ui.js')
const src = readFileSync(file, 'utf8')
const out = await transform(src, { minify: true, format: 'esm', target: 'es2020', legalComments: 'none', charset: 'utf8' })
writeFileSync(file, '/* AgrHub UI kit for StreamOS marketplace items: prebuilt by ui-kit/build.sh, do not edit (LICENSES.md, BUILD.json) */\n' + out.code)
