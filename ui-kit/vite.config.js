// SPDX-License-Identifier: Apache-2.0
// One ES module (agrhub-ui.js) and one stylesheet (agrhub-ui.css) with everything an item page needs: Vue (with the
// template compiler, so items keep `template:` strings and need no build), vue-router, vue-i18n, Element Plus, its
// icons, the AgrHub kit (.cache/kit, the master's ui/ checked out by build.sh) and the item layer (src/item).
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const here = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      { find: '@kit', replacement: here('./.cache/kit') },
      // the full build of Vue: the runtime template compiler of `template:` strings
      { find: /^vue$/, replacement: here('./node_modules/vue/dist/vue.esm-bundler.js') }
    ]
  },
  define: {
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
    __VUE_I18N_FULL_INSTALL__: 'true',
    __VUE_I18N_LEGACY_API__: 'true',
    __INTLIFY_PROD_DEVTOOLS__: 'false',
    __INTLIFY_JIT_COMPILATION__: 'true',
    __INTLIFY_DROP_MESSAGE_COMPILER__: 'false',
    'process.env.NODE_ENV': '"production"'
  },
  build: {
    outDir: process.env.KIT_OUT || here('./dist'),
    emptyOutDir: true,
    target: 'es2020',
    cssCodeSplit: false,
    sourcemap: false,
    reportCompressedSize: false,
    chunkSizeWarningLimit: 4000,
    lib: {
      entry: here('./src/entry.js'),
      formats: ['es'],
      fileName: () => 'agrhub-ui.js',
      cssFileName: 'agrhub-ui'
    },
    rollupOptions: {
      output: { inlineDynamicImports: true, banner: '/* AgrHub UI kit for StreamOS marketplace items: prebuilt by ui-kit/build.sh, do not edit (LICENSES.md) */' }
    }
  }
})
