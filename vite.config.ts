import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { cp, readFile } from 'node:fs/promises'
import sirv from 'sirv'

const pages = ['index', 'cs114', 'ec213', 'ec229', 'ec312', 'is336']
const staticDirs = ['js', 'css', 'assets']
const outDir = resolve('dist')
export default defineConfig({
  root: 'app',
  base: './',
  publicDir: false,
  plugins: [
    react(),
    {
      name: 'uit-pages',
      // Keep the existing Firebase module URLs, relative PDF links and stylesheet order.
      configureServer(server) {
        for (const dir of staticDirs)
          server.middlewares.use('/' + dir, sirv(resolve(dir), { dev: true }))
      },
      async transformIndexHtml(html, ctx) {
        const page =
          ctx.path
            .split('/')
            .pop()!
            .replace(/\.html$/, '') || 'index'
        const styles = page === 'index' ? ['index'] : [page + '-base', 'shared', page]
        const links = [...styles, 'sync', 'uit'].map(
          (k) =>
            `<link rel="stylesheet" href="css/${k}.css?v=${k === 'uit' ? 4 : k === 'sync' || k === 'ec312-base' ? 3 : 2}">`,
        )
        links.push(
          '<link rel="modulepreload" href="js/firebase-driver.js?v=4">',
          '<script defer src="js/study-store.js?v=4"></script>',
        )
        // Download the selected subject's classic script alongside React.
        const engine = Object.values(ctx.bundle ?? {}).find(
          (file) => file.type === 'asset' && file.fileName.startsWith('ui/' + page + '-'),
        )
        if (engine) links.push(`<link rel="preload" as="script" href="./${engine.fileName}">`)
        return html
          .replace('<!-- uit-meta -->', await readFile(resolve('app/meta.html'), 'utf8'))
          .replace('<!-- uit-static -->', links.join('\n'))
      },
      async writeBundle() {
        for (const dir of staticDirs) await cp(resolve(dir), resolve(outDir, dir), { recursive: true })
      },
    },
  ],
  build: {
    outDir,
    emptyOutDir: true,
    assetsDir: 'ui',
    assetsInlineLimit: 0,
    rollupOptions: { input: pages.map((p) => resolve('app', p + '.html')) },
  },
})
