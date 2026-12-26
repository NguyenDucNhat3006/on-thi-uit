import {
  getFirestore, collection, doc, onSnapshot, runTransaction, serverTimestamp,
  connectFirestoreEmulator
} from 'firebase/firestore';

import {devices} from './device-link.js';
const live=new WeakSet();
export function connectProgress(app,auth,link) {
  const db = getFirestore(app);
  if (__EMULATOR__ && !live.has(db)) {
    connectFirestoreEmulator(db, '127.0.0.1', 18080);
    live.add(db);
  }
  const parts = uid => collection(db, 'students', uid, 'progress');
  const unpack = snapshot => {
    if (!snapshot.exists()) return {};
    const data = snapshot.data();
    if (data.version !== 1) throw new Error('unsupported progress version');
    return JSON.parse(data.contents);
  };
  return {
    pair: devices(db,auth.currentUser,link),
    watch(uid, received, failed) {
      return onSnapshot(parts(uid), {includeMetadataChanges:true}, snap => {
        if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
        try {
          const all = new Map();
          for (const row of snap.docs) all.set(row.id, unpack(row));
          received(all);
        } catch (error) { failed(error); }
      }, failed);
    },
    save(uid, part, combine) {
      const ref = doc(parts(uid), part);
      return runTransaction(db, async tx => {
        if (auth.currentUser?.uid !== (link?.device||uid)) throw new Error('account changed');
        const old = unpack(await tx.get(ref));
        const next = combine(old);
        const contents = JSON.stringify(next);
        if (new TextEncoder().encode(contents).length > 945000) throw new Error('part too large');
        if (JSON.stringify(old) !== contents) {
          tx.set(ref, {contents, version:1, savedAt: serverTimestamp()});
        }
        return next;
      });
    }
  };
}
