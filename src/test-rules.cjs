const {initializeTestEnvironment,assertSucceeds,assertFails} = require('@firebase/rules-unit-testing');
const {doc,setDoc,getDoc,deleteDoc,serverTimestamp,collection,getDocs}=require('firebase/firestore');
const fs=require('node:fs');
(async()=>{
 const env=await initializeTestEnvironment({projectId:'demo-uit-study',firestore:{host:'127.0.0.1',port:18080,rules:fs.readFileSync('../firestore.rules','utf8')}});
 try{
  const auth=(uid,provider='google.com',verified=true)=>env.authenticatedContext(uid,{email_verified:verified,firebase:{sign_in_provider:provider}}).firestore();
  const alice=auth('studentA'),bob=auth('studentB'),anon=env.unauthenticatedContext().firestore();
  const row=(db,s='ec229')=>doc(db,'students/studentA/progress/'+s);
  const base={version:1,contents:'{}',savedAt:serverTimestamp()};
  await assertSucceeds(setDoc(row(alice),base));
  await assertSucceeds(setDoc(row(alice,'board-x1-1'),base));
  await assertSucceeds(setDoc(row(alice,'ec204'),base));
  await assertFails(getDoc(row(bob,'ec204')));
  await assertFails(setDoc(row(bob,'ec204'),base));
  await assertSucceeds(setDoc(row(alice,'ec213'),base));
  await assertFails(getDoc(row(bob,'ec213')));
  await assertFails(setDoc(row(bob,'ec213'),base));
  await assertSucceeds(getDoc(row(alice)));
  await assertSucceeds(getDocs(collection(alice,'students/studentA/progress')));
  for(const db of [anon,bob,auth('studentA','password'),auth('studentA','google.com',false)]){
    await assertFails(getDoc(row(db)));
    await assertFails(getDocs(collection(db,'students/studentA/progress')));
    await assertFails(setDoc(row(db),base));
  }
  await assertFails(setDoc(row(alice,'unknown'),base));
  await assertFails(setDoc(row(alice),{...base,other:1}));
  await assertFails(deleteDoc(row(alice)));
  console.log("25 checks passed for Google-only database rules and per-user isolation");
 }finally{await env.cleanup()}
})().catch(e=>{console.error(e.message);process.exitCode=1});
