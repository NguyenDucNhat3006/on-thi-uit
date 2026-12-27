import {
  getFirestore, collection, doc, onSnapshot, runTransaction, serverTimestamp,
  query, documentId, where, or, and, connectFirestoreEmulator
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
  const scope = uid => {
    const ref=parts(uid),id=documentId();
    const course=location.pathname.split('/').pop().replace(/\.html$/,'');
    const subjects=['ec213','ec229','ec312','is336','cs114'];
    if(!subjects.includes(course))return query(ref,where(id,'in',[...subjects,'resume']));
    if(course==='ec312')return query(ref,or(
      where(id,'==',course),and(where(id,'>=','board-'),where(id,'<','board.'))
    ));
    return query(ref,where(id,'==',course));
  };
  const unpack = snapshot => {
    if (!snapshot.exists()) return {};
    const data = snapshot.data();
    if (data.version !== 1) throw new Error('unsupported progress version');
    return JSON.parse(data.contents);
  };
  return {
    pair: devices(db,auth.currentUser,link),
    watch(uid, received, failed) {
      // The first server response may be metadata-only. Compare committed
      // contents, not docChanges(), which can skip a previously cached row.
      const last = new Map();
      return onSnapshot(scope(uid), {includeMetadataChanges:true}, snap => {
        if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) return;
        try {
          const all = new Map();
          for (const row of snap.docs) {
            const contents=row.data().contents;
            if(last.has(row.id) && last.get(row.id)===contents)continue;
            all.set(row.id,unpack(row));
            last.set(row.id,contents);
          }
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
