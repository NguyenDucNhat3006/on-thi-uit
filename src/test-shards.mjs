// Only a local emulator and synthetic identities. Run from src/ using Node 24.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { initializeApp, deleteApp } from 'firebase/app'
import {
  connectFirestoreEmulator,
  getFirestore,
  getDoc,
  getDocs,
  doc,
  collection,
  deleteDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { connectProgress } from './firebase-progress.js'
import { splitText } from './chunks.ts'
const projectId = 'demo-uit-study',
  uid = randomUUID(),
  device = randomUUID()
globalThis.__EMULATOR__ = false
globalThis.location = { pathname: '/cs114.html' }
const apps = []
function client(id, guest = false) {
  const app = initializeApp({ projectId, apiKey: 'local' }, randomUUID())
  apps.push(app)
  const db = getFirestore(app)
  connectFirestoreEmulator(db, '127.0.0.1', 18080, {
    mockUserToken: {
      sub: id,
      email_verified: !guest,
      firebase: { sign_in_provider: guest ? 'anonymous' : 'google.com', identities: {} },
    },
  })
  return {
    db,
    api: connectProgress(app, { currentUser: { uid: id } }, guest ? { device: id, uid } : null),
  }
}
const phone = client(uid),
  second = client(uid),
  temporary = client(device, true)
const progress = 'students/' + uid + '/progress/'
const ref = (key, db = phone.db) => doc(db, progress + key)
async function read(page, client = second) {
  globalThis.location.pathname = '/' + page + '.html'
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      stop()
      reject(Error('subscribe timeout'))
    }, 20000)
    const stop = client.api.watch(
      uid,
      (map) => {
        clearTimeout(timer)
        stop()
        resolve(map)
      },
      (e) => {
        clearTimeout(timer)
        stop()
        reject(e)
      },
    )
  })
}
const denied = (e) => e.code === 'permission-denied'
try {
  const big = '🧑‍🎓 Việt Nam '.repeat(51000)
  assert.ok(Buffer.byteLength(big) > 945000)
  for (const size of [5, 113, 225000]) {
    const pieces = splitText(big, size)
    assert.ok(pieces.every((s) => Buffer.byteLength(s) <= size))
    assert.equal(pieces.join(''), big)
  }
  await phone.api.save(uid, 'cs114', () => ({ small: 1 }))
  assert.equal((await getDoc(ref('cs114'))).data().version, 1)
  await phone.api.save(uid, 'cs114', (old) => ({ ...old, big }))
  assert.equal((await getDoc(ref('cs114'))).data().version, 2)
  const before = await getDoc(ref('cs114.01'))
  assert.ok(before.exists())
  assert.equal((await read('cs114')).get('cs114').big, big)
  await assert.rejects(deleteDoc(ref('cs114.01')), denied)
  await assert.rejects(getDoc(ref('cs114.01', temporary.db)), denied)
  const grant = await fetch(
    'http://127.0.0.1:18080/v1/projects/demo-uit-study/databases/(default)/documents/students/' +
      uid +
      '/devices/' +
      device,
    {
      method: 'PATCH',
      headers: { Authorization: 'Bearer owner', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          started: { timestampValue: new Date().toISOString() },
          key: { stringValue: randomUUID() },
        },
      }),
    },
  )
  assert.equal(grant.status, 200)
  await Promise.all([
    phone.api.save(uid, 'cs114', (old) => ({ ...old, phone: true })),
    temporary.api.save(uid, 'cs114', (old) => ({ ...old, linked: true })),
  ])
  const after = await getDoc(ref('cs114.01'))
  assert.ok(before.data().savedAt.isEqual(after.data().savedAt))
  assert.deepEqual((await read('index', temporary)).get('cs114'), {
    big,
    small: 1,
    phone: true,
    linked: true,
  })
  await phone.api.save(uid, 'ec204', () => ({ draft: 'Lịch đã xác nhận', saved: ['brand/14'] }))
  await temporary.api.save(uid, 'ec204', (old) => ({ ...old, quiz: 0 }))
  const study = await read('ec204')
  assert.deepEqual([...study.keys()], ['ec204'])
  assert.deepEqual(study.get('ec204'), { draft: 'Lịch đã xác nhận', saved: ['brand/14'], quiz: 0 })
  assert.deepEqual((await read('index', temporary)).get('ec204'), study.get('ec204'))
  await phone.api.save(uid, 'board-q1', () => ({ drawing: big }))
  await phone.api.save(uid, 'ec312', () => ({ exam: 1 }))
  await phone.api.save(uid, 'resume', () => ({ resume: 1 }))
  assert.deepEqual([...(await read('ec312')).keys()].sort(), ['board-q1', 'ec312'])
  assert.deepEqual([...(await read('index')).keys()].sort(), ['cs114', 'ec204', 'ec312', 'resume'])
  assert.deepEqual([...(await read('cs114')).keys()], ['cs114'])
  await phone.api.save(uid, 'cs114', () => ({ small: 2 }))
  assert.equal((await getDoc(ref('cs114'))).data().version, 1)
  assert.ok(!(await getDoc(ref('cs114.01'))).exists())
  await assert.rejects(
    setDoc(ref('cs114.01'), { version: 2, contents: 'x', savedAt: serverTimestamp() }),
    denied,
  )
  await setDoc(ref('board-q1.01'), { version: 2, contents: 'x', savedAt: serverTimestamp() })
  await assert.rejects(
    phone.api.save(uid, 'board-q1', () => ({})),
    /inconsistent progress/,
  )
  await assert.rejects(read('ec312'), /inconsistent progress/)
  const longText = 'a'.repeat(4_300_000)
  await temporary.api.save(uid, 'ec229', () => ({ longText }))
  assert.equal((await getDoc(ref('ec229'))).data().parts, 20)
  await assert.rejects(
    temporary.api.save(uid, 'ec229', () => ({ longText: 'a'.repeat(4_500_001) })),
    /part too large/,
  )
  assert.equal((await read('ec229')).get('ec229').longText.length, longText.length)
  await temporary.api.save(uid, 'ec229', () => ({ small: true }))
  assert.ok(!(await getDoc(ref('ec229.19'))).exists())
  console.log(
    'OK: v1/v2 transition and shrink, Unicode > 945 KB, concurrent linked devices, scopes, integrity checks.',
  )
} finally {
  await Promise.all(apps.map((a) => deleteApp(a)))
}
