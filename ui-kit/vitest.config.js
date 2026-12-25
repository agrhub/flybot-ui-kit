import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'
export default defineConfig({
  plugins: [vue()],
  resolve: { alias: [{ find: '@kit', replacement: fileURLToPath(new URL('./.cache/kit', import.meta.url)) }] },
  test: { environment: 'happy-dom', include: ['tests/**/*.test.js'] }
})
