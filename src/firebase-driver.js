import {initializeApp, getApps} from 'firebase/app';
import {
  getAuth, initializeAuth, browserSessionPersistence, onAuthStateChanged,
  GoogleAuthProvider, signInWithPopup, signOut, signInAnonymously, deleteUser, connectAuthEmulator
} from 'firebase/auth';

function identity(config, temporary) {
  const name=temporary?'uit-temporary':'on-thi-uit';
  const existing=getApps().find(a=>a.name===name);
  if(existing)return getAuth(existing);
  const app=initializeApp(config,name);
  const auth=temporary?initializeAuth(app,{persistence:browserSessionPersistence}):getAuth(app);
  if (__EMULATOR__) connectAuthEmulator(auth, 'http://127.0.0.1:19099', {disableWarnings:true});
  return auth;
}

export function connect(config,link) {
  const auth=identity(config,!!link);
  const provider=new GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  let pending;
  function progress() {
    return pending ??= import('./firebase-progress.js')
      .then(module => module.connectProgress(auth.app,auth,link))
      .catch(error => { pending = undefined; throw error; });
  }
  const matches=uid=>link?link.uid===uid && auth.currentUser?.uid===link.device : auth.currentUser?.uid===uid;
  return {
    watchUser: fn => onAuthStateChanged(auth, current=>{
      if(!link)return fn(current);
      if(!current?.isAnonymous || !matches(link.uid))return fn(null);
      fn({uid:link.uid,displayName:'Máy tạm',email:'Phiên liên kết'});
    }),
    login: () => signInWithPopup(auth, provider),
    async logout() {
      if(link && auth.currentUser?.uid===link.device){
        // Close local access even if the network is unavailable.
        const current=auth.currentUser;
        const close=async()=>{
          const store=await progress();
          await store.pair.revoke(link.device);
          await deleteUser(current);
        };
        await Promise.race([close().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,2500))]);
      }
      await signOut(auth);
    },
    async pairing() {
      if(!auth.currentUser)throw Error('Sign in first');
      return (await progress()).pair;
    },
    async temporary() {
      if(link || auth.currentUser)throw Error('Already signed in');
      const temp=identity(config,true);
      await temp.authStateReady();
      if(!temp.currentUser)await signInAnonymously(temp);
      if(!temp.currentUser?.isAnonymous)throw Error('Expected anonymous session');
      const module=await import('./firebase-progress.js');
      return module.connectProgress(temp.app,temp,null).pair;
    },
    watch(uid,received,failed) {
      let cancelled=false,unsubscribe;
      progress().then(store=>{
        if(!cancelled && matches(uid))unsubscribe=store.watch(uid,received,failed);
      }).catch(error=>{if(!cancelled)failed(error)});
      return ()=>{cancelled=true;unsubscribe?.()};
    },
    async save(uid,part,combine) {
      if(!matches(uid))throw Error('Account changed');
      return (await progress()).save(uid,part,combine);
    }
  };
}
