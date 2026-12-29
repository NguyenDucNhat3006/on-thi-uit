import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { entries } from '../app/portal/native.ts'

for (const code of ['EC204', 'EC213', 'EC229', 'EC312', 'CS114', 'IS336']) {
  const location = code === 'CS114' ? 'ml/chapters' : 'content/' + code.toLowerCase()
  const data = JSON.parse(readFileSync(new URL('../app/' + location + '.json', import.meta.url)))
  const original = structuredClone(data)
  const list = entries(code, data)
  const patches = {}
  for (const row of list) {
    assert.equal(row.fields.length, row.values.length, row.key)
    assert.ok(
      row.values.every((x) => typeof x === 'string'),
      row.key,
    )
    assert.ok(!Object.hasOwn(patches, row.key), row.key)
    patches[row.key] = row.values
  }
  entries(code, data, patches)
  assert.deepEqual(data, original)
  console.log(code, list.length, 'original items preserved on round trip')
}
