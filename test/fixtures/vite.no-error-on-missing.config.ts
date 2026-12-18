import { defineConfig } from 'vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'

export default defineConfig({
  appType: 'custom', // disable SPA/MPA fallback
  build: {
    outDir: './dist-no-error-on-missing',
  },
  plugins: [
    viteStaticCopy({
      targets: [
        {
          src: 'does-not-exist.txt',
          dest: 'missing',
          noErrorOnMissing: true,
        },
        {
          src: 'foo.txt',
          dest: 'fixture1',
        },
      ],
    }),
  ],
})
