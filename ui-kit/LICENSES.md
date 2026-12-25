# Licences of the AgrHub UI kit bundle (agrhub-ui.js, agrhub-ui.css)

Made by `ui-kit/scripts/licenses.mjs` from `ui-kit/package-lock.json`; only Apache-2.0, MIT, BSD and ISC are allowed (PLAN §6).

| part | version | licence | source |
|---|---|---|---|
| AgrHub UI kit (agrhub-media-core/ui) | see BUILD.json | AgrHub, first party | https://github.com/agrhub/agrhub-media-core |
| item layer (streamos-marketplace/ui-kit/src) | 1.0.0 | Apache-2.0 | ui-kit/src |
| @babel/helper-string-parser | 7.29.20 | MIT | https://github.com/babel/babel |
| @babel/helper-validator-identifier | 7.29.20 | MIT | https://github.com/babel/babel |
| @babel/parser | 7.29.21 | MIT | https://github.com/babel/babel |
| @babel/types | 7.29.20 | MIT | https://github.com/babel/babel |
| @ctrl/tinycolor | 4.3.2 | MIT | scttcper/tinycolor |
| @element-plus/icons-vue | 2.3.2 | MIT | https://github.com/element-plus/element-plus-icons |
| @floating-ui/core | 1.8.1 | MIT | https://github.com/floating-ui/floating-ui |
| @floating-ui/dom | 1.8.1 | MIT | https://github.com/floating-ui/floating-ui |
| @floating-ui/utils | 0.2.13 | MIT | https://github.com/floating-ui/floating-ui |
| @intlify/core-base | 9.14.5 | MIT | https://github.com/intlify/vue-i18n |
| @intlify/message-compiler | 9.14.5 | MIT | https://github.com/intlify/vue-i18n |
| @intlify/shared | 9.14.5 | MIT | https://github.com/intlify/vue-i18n |
| @jridgewell/sourcemap-codec | 1.6.0 | MIT | https://github.com/jridgewell/sourcemaps |
| @popperjs/core | 2.11.8 | MIT | github:popperjs/popper-core |
| @vue/compiler-core | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/compiler-dom | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/compiler-sfc | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/compiler-ssr | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/devtools-api | 6.6.4 | MIT | https://github.com/vuejs/vue-devtools |
| @vue/reactivity | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/runtime-core | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/runtime-dom | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/server-renderer | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vue/shared | 3.5.48 | MIT | https://github.com/vuejs/core |
| @vueuse/core | 15.0.0 | MIT | https://github.com/vueuse/vueuse |
| @vueuse/metadata | 15.0.0 | MIT | https://github.com/vueuse/vueuse |
| @vueuse/shared | 15.0.0 | MIT | https://github.com/vueuse/vueuse |
| async-validator | 4.2.5 | MIT | git@github.com:yiminghe/async-validator |
| csstype | 3.2.4 | MIT | https://github.com/frenic/csstype |
| dayjs | 1.11.23 | MIT | https://github.com/iamkun/dayjs |
| element-plus | 2.14.10 | MIT | https://github.com/element-plus/element-plus |
| entities | 7.0.1 | BSD-2-Clause | https://github.com/fb55/entities |
| estree-walker | 2.0.2 | MIT | https://github.com/Rich-Harris/estree-walker |
| lodash | 4.18.1 | MIT | lodash/lodash |
| lodash-es | 4.18.1 | MIT | lodash/lodash |
| lodash-unified | 1.0.3 | MIT |  |
| magic-string | 0.30.21 | MIT | https://github.com/Rich-Harris/magic-string |
| memoize-one | 6.0.0 | MIT | https://github.com/alexreardon/memoize-one |
| nanoid | 3.3.20 | MIT | ai/nanoid |
| normalize-wheel-es | 1.2.0 | BSD-3-Clause | https://github.com/sxzz/normalize-wheel-es |
| picocolors | 1.1.1 | ISC | alexeyraspopov/picocolors |
| postcss | 8.5.35 | MIT | postcss/postcss |
| source-map-js | 1.3.0 | BSD-3-Clause | 7rulnik/source-map-js |
| vue | 3.5.48 | MIT | https://github.com/vuejs/core |
| vue-component-type-helpers | 3.4.4 | MIT | https://github.com/vuejs/language-tools |
| vue-i18n | 9.14.5 | MIT | https://github.com/intlify/vue-i18n |
| vue-router | 4.6.5 | MIT | https://github.com/vuejs/router |

No font files are bundled: the design's Outfit and Inter (SIL OFL) are not in the allowed list, so the pages use the
system font stack (`system-ui`, Segoe UI, Roboto…), which the kit's `--agrhub-font-family` already falls back to.
Test-only tools (vite, vitest, happy-dom, Playwright, axe-core) are not bundled and not shipped with an item.
