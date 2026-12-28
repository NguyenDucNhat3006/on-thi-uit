// From src, with the demo-uit-study Firestore emulator on 18080.
const {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} = require('@firebase/rules-unit-testing')
const {
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  collection,
  serverTimestamp,
} = require('firebase/firestore')
const fs = require('node:fs')
;(async () => {
  const env = await initializeTestEnvironment({
    projectId: 'demo-uit-study',
    firestore: { host: '127.0.0.1', port: 18080, rules: fs.readFileSync('../firestore.rules', 'utf8') },
  })
  try {
    const auth = (uid, email, verified = true, source = 'google.com') =>
      env
        .authenticatedContext(uid, {
          email,
          email_verified: verified,
          firebase: { sign_in_provider: source },
        })
        .firestore()
    const emails = ['admin@example.org', 'second@example.org']
    const [a, b] = emails.map((email, i) => auth('owner' + i, email))
    const student = auth('learner', 'student@example.org')
    const publicDoc = (db) => doc(db, 'publication/live')
    const owners = (db) => doc(db, 'control/owners')
    const role = (db) => doc(db, 'editors/learner')
    const member = (db) => doc(db, 'members/learner')
    const data = { site: '{}', courses: '{}', library: '{}' }
    await env.withSecurityRulesDisabled(async (c) => {
      const db = c.firestore()
      await Promise.all([
        deleteDoc(role(db)),
        deleteDoc(member(db)),
        deleteDoc(publicDoc(db)),
        setDoc(owners(db), { emails }),
      ])
    })
    const profile = {
      email: 'student@example.org',
      name: 'Learner',
      summary: '{}',
      visits: 1,
      seen: serverTimestamp(),
    }
    await assertFails(setDoc(member(student), { ...profile, email: emails[0] }))
    await assertSucceeds(setDoc(member(student), profile))
    await assertFails(setDoc(member(student), { ...profile, visits: 5 }))
    await assertFails(setDoc(publicDoc(student), data))
    await assertSucceeds(setDoc(publicDoc(a), data))
    for (const db of [a, b]) {
      await assertSucceeds(getDoc(owners(db)))
      await assertFails(setDoc(owners(db), { emails: [] }))
      await assertSucceeds(getDocs(collection(db, 'members')))
      await assertSucceeds(updateDoc(publicDoc(db), { site: '{"name":"Updated"}' }))
      await assertFails(getDoc(doc(db, 'students/learner/progress/ec213')))
      await assertFails(deleteDoc(publicDoc(db)))
    }
    for (const db of [
      env.unauthenticatedContext().firestore(),
      auth('device', emails[0], true, 'anonymous'),
      auth('fake', emails[0], false),
      auth('other', emails[0], true, 'password'),
      student,
    ]) {
      await assertSucceeds(getDoc(publicDoc(db)))
      await assertFails(getDoc(owners(db)))
      await assertFails(getDocs(collection(db, 'members')))
      await assertFails(setDoc(role(db), { role: 'editor' }))
      await assertFails(updateDoc(publicDoc(db), { library: 'abc' }))
    }
    await assertFails(setDoc(role(a), { role: 'owner' }))
    await assertSucceeds(setDoc(role(b), { role: 'editor' }))
    await assertSucceeds(updateDoc(publicDoc(student), { library: '{"papers":[]}' }))
    await assertFails(updateDoc(publicDoc(student), { courses: 'abc' }))
    await assertFails(updateDoc(publicDoc(student), { site: 'abc' }))
    await assertFails(getDocs(collection(student, 'members')))
    await assertSucceeds(deleteDoc(role(a)))
    await assertFails(updateDoc(publicDoc(student), { library: 'abc' }))
    console.log(
      'Verified owners, editor grant/revocation, profiles, guest access and progress isolation OK',
    )
  } finally {
    await env.withSecurityRulesDisabled(async (c) => {
      const db = c.firestore()
      await Promise.all(
        ['editors/learner', 'members/learner', 'publication/live', 'control/owners'].map((k) =>
          deleteDoc(doc(db, k)),
        ),
      )
    })
    await env.cleanup()
  }
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
