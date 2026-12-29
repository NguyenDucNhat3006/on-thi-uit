import {
  getFirestore,
  collection,
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
  query,
  documentId,
  where,
  or,
  and,
  connectFirestoreEmulator,
} from 'firebase/firestore'
import { devices } from './device-link.js'
import { fingerprint, splitText } from './chunks.ts'

const live = new WeakSet()
const subjects = ['ec204', 'ec213', 'ec229', 'ec312', 'is336', 'cs114']
const maxParts = 20
const pageId = (part, n) => part + '.' + String(n).padStart(2, '0')
function partCount(root) {
  if (!root || root.version === 1) return 1
  if (
    root.version === 2 &&
    Number.isInteger(root.parts) &&
    root.parts >= 2 &&
    root.parts <= maxParts
  )
    return root.parts
  throw Error('unsupported progress version')
}
async function join(root, pages) {
  if (!root) return {}
  if (
    pages.length !== partCount(root) ||
    pages.some((p) => p?.version !== root.version || typeof p.contents !== 'string')
  )
    throw Error('incomplete progress')
  const text = pages.map((p) => p.contents).join('')
  if (root.version === 2 && (await fingerprint(text)) !== root.digest)
    throw Error('inconsistent progress')
  return JSON.parse(text)
}

export function connectProgress(app, auth, link) {
  const db = getFirestore(app)
  if (__EMULATOR__ && !live.has(db)) {
    connectFirestoreEmulator(db, '127.0.0.1', 18080)
    live.add(db)
  }
  const parts = (uid) => collection(db, 'students', uid, 'progress')
  // Keep a single subscription per page. Dot suffixes sort immediately after the root.
  const scope = (uid) => {
    const ref = parts(uid),
      id = documentId()
    const course = location.pathname
      .split('/')
      .pop()
      .replace(/\.html$/, '')
    const range = (name) => and(where(id, '>=', name), where(id, '<=', name + '.99'))
    if (!subjects.includes(course)) return query(ref, or(...subjects.map(range), range('resume')))
    if (course === 'ec312')
      return query(ref, or(range(course), and(where(id, '>=', 'board-'), where(id, '<', 'board.'))))
    return query(ref, range(course))
  }
  return {
    pair: devices(db, auth.currentUser, link),
    watch(uid, received, failed) {
      const last = new Map()
      let pending = Promise.resolve(),
        closed = false
      const stop = onSnapshot(
        scope(uid),
        { includeMetadataChanges: true },
        (snap) => {
          if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return
          // Digest verification is asynchronous. Preserve snapshot ordering across rapid saves.
          pending = pending
            .then(async () => {
              if (closed) return
              const rows = new Map(snap.docs.map((row) => [row.id, row.data()]))
              const all = new Map(),
                seen = new Map()
              for (const [part, root] of rows) {
                if (part.includes('.')) continue
                const count = partCount(root)
                const signature = count === 1 ? root.contents : root.digest
                if (last.has(part) && last.get(part) === signature) continue
                const pages = [root]
                for (let i = 1; i < count; i++) pages.push(rows.get(pageId(part, i)))
                all.set(part, await join(root, pages))
                seen.set(part, signature)
              }
              if (closed) return
              received(all)
              for (const [part, signature] of seen) last.set(part, signature)
            })
            .catch((error) => {
              if (!closed) failed(error)
            })
        },
        failed,
      )
      return () => {
        closed = true
        stop()
      }
    },
    save(uid, part, combine) {
      const ref = doc(parts(uid), part)
      const page = (n) => doc(parts(uid), pageId(part, n))
      return runTransaction(db, async (tx) => {
        if (auth.currentUser?.uid !== (link?.device || uid)) throw Error('account changed')
        const root = (await tx.get(ref)).data()
        const count = partCount(root)
        const tails = await Promise.all(
          Array.from({ length: count - 1 }, (_, i) => tx.get(page(i + 1))),
        )
        const pages = [root, ...tails.map((row) => row.data())]
        const old = await join(root, pages)
        const before = JSON.stringify(old)
        const next = combine(old)
        const text = JSON.stringify(next)
        if (before === text) return next
        // Do not migrate smaller v1 documents or rewrite unaffected chunks.
        const chunks = splitText(text, 225000)
        if (chunks.length > maxParts) throw Error('part too large')
        const meta =
          chunks.length === 1
            ? { version: 1 }
            : { version: 2, parts: chunks.length, digest: await fingerprint(text) }
        tx.set(ref, { ...meta, contents: chunks[0], savedAt: serverTimestamp() })
        for (let i = 1; i < chunks.length; i++) {
          if (pages[i]?.contents !== chunks[i])
            tx.set(page(i), { version: 2, contents: chunks[i], savedAt: serverTimestamp() })
        }
        for (let i = chunks.length; i < count; i++) tx.delete(page(i))
        return next
      })
    },
  }
}
