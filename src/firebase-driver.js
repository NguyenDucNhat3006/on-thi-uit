import {initializeApp} from 'firebase/app';
import {
  getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut,
  connectAuthEmulator
} from 'firebase/auth';

export function connect(config) {
  const app = initializeApp(config, 'on-thi-uit');
  const auth = getAuth(app);
  if (__EMULATOR__) {
    connectAuthEmulator(auth, 'http://127.0.0.1:19099', {disableWarnings:true});
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  // Keep authentication ready for a single tap, load Firestore only for signed-in users.
  let pending;
  function progress() {
    return pending ??= import('./firebase-progress.js')
      .then(module => module.connectProgress(app, auth))
      .catch(error => { pending = undefined; throw error; });
  }
  return {
    watchUser: fn => onAuthStateChanged(auth, fn),
    login: () => signInWithPopup(auth, provider),
    logout: () => signOut(auth),
    watch(uid, received, failed) {
      let cancelled = false, unsubscribe;
      progress().then(store => {
        if (!cancelled && auth.currentUser?.uid === uid) {
          unsubscribe = store.watch(uid, received, failed);
        }
      }).catch(error => { if (!cancelled) failed(error); });
      return () => { cancelled = true; unsubscribe?.(); };
    },
    async save(uid, part, combine) {
      return (await progress()).save(uid, part, combine);
    }
  };
}
