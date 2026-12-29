// Exercise the production TS packer with a library larger than the previous 790 KB limit.
import assert from 'node:assert/strict'
import { build } from 'esbuild'
import { initializeTestEnvironment } from '@firebase/rules-unit-testing'
import { doc, writeBatch, getDoc, setDoc, deleteDoc } from 'firebase/firestore'
import { readFileSync } from 'node:fs'
const bundle = await build({
  entryPoints: ['../app/portal/catalog.ts'],
  format: 'esm',
  bundle: true,
  write: false,
})
const { partition, assemble, readCatalog } = await import(
  'data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].contents).toString('base64')
)
const codes = ['CS114', 'EC229', 'EC213', 'EC312', 'IS336']
const data = {
  courses: Object.fromEntries(codes.map((k) => [k, {}])),
  library: {
    papers: [
      { course: 'EC213', id: '01' },
      { course: 'CS114', id: '02' },
      { course: 'EC213', id: '03' },
    ],
    resources: codes.map((course) => ({
      course,
      id: course + '-abc',
      body: 'Tự luận và sơ đồ. 📚 '.repeat(course === 'CS114' ? 38000 : 1000),
    })),
    edits: { 'EC213.bank.0': ['a', 'b'], 'CS114.essay.2-1-0': ['Chương 3', 'Đáp án'] },
  },
}
const { catalog, pages } = await partition(data)
assert.ok(Buffer.byteLength(JSON.stringify(data.library)) > 1_000_000)
assert.ok(
  pages.size > codes.length && [...pages.values()].every((x) => Buffer.byteLength(x) <= 300000),
)
const parsed = readCatalog(JSON.stringify(catalog))
const reads = []
const course = await assemble(
  parsed,
  (key) => {
    reads.push(key)
    return pages.get(key)
  },
  'EC213',
)
assert.deepEqual(reads, ['EC213.00'])
assert.deepEqual(
  course.papers.map((p) => p.id),
  ['01', '03'],
)
await assert.rejects(
  assemble(parsed, () => ''),
  /Học liệu/,
)
const changed = structuredClone(data)
changed.library.resources[2].body += 'changed'
const next = await partition(changed)
assert.deepEqual(
  [...pages.keys()].filter((k) => pages.get(k) !== next.pages.get(k)),
  ['EC213.00'],
)
const env = await initializeTestEnvironment({
  projectId: 'demo-uit-study',
  firestore: { host: '127.0.0.1', port: 18080, rules: readFileSync('../firestore.rules', 'utf8') },
})
const root = 'publication/live',
  prefix = root + '/content/'
const author = env
  .authenticatedContext('test-editor', {
    email_verified: true,
    firebase: { sign_in_provider: 'google.com' },
  })
  .firestore()
const guest = env.unauthenticatedContext().firestore()
try {
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore()
    await setDoc(doc(db, 'control/owners'), { emails: [] })
    await setDoc(doc(db, 'editors/test-editor'), { role: 'editor' })
    await setDoc(doc(db, root), { site: '{}', courses: '{}', library: '{}' })
  })
  const batch = writeBatch(author)
  batch.set(doc(author, root), { site: '{}', courses: '{}', catalog: JSON.stringify(catalog) })
  for (const [k, contents] of pages) batch.set(doc(author, prefix + k), { contents })
  await batch.commit()
  const published = readCatalog((await getDoc(doc(guest, root))).data().catalog)
  assert.deepEqual(
    await assemble(
      published,
      async (key) => (await getDoc(doc(guest, prefix + key))).data().contents,
    ),
    data.library,
  )
  console.log(
    '5-course publication, >1 MB, v1 conversion, ordering, isolated updates, integrity and access OK',
  )
} finally {
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore()
    for (const k of [
      'control/owners',
      'editors/test-editor',
      root,
      ...[...pages.keys()].map((k) => prefix + k),
    ])
      await deleteDoc(doc(db, k))
  })
  await env.cleanup()
}
