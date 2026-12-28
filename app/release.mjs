// Pages serves the root of main. Stage only compiler outputs, keeping source files intact.
import { cp, readdir, readFile, unlink } from 'node:fs/promises'
const files = await readdir('dist')
const built = new Set(await readdir('dist/ui'))
const previous = await readdir('ui').catch((error) => {
  if (error.code === 'ENOENT') return []
  throw error
})
for (const page of files.filter((name) => name.endsWith('.html'))) {
  const content = await readFile('dist/' + page, 'utf8')
  if (!content.includes('./ui/') || content.includes('<!-- uit-'))
    throw new Error('Invalid output ' + page)
}
await cp('dist/ui', 'ui', { recursive: true })
for (const page of files.filter((name) => name.endsWith('.html'))) await cp('dist/' + page, page)
for (const name of previous) {
  if (!built.has(name) && /^[\w-]+-[\w-]{8}\.(?:js|css)$/.test(name)) await unlink('ui/' + name)
}
