// Local Firestore only. Synthetic accounts, no Google sign-in or live project.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {initializeApp,deleteApp} from 'firebase/app';
import {getFirestore,connectFirestoreEmulator} from 'firebase/firestore';
import {connectProgress} from './firebase-progress.js';

const size=Number(process.argv[2]||50);
assert(Number.isInteger(size) && size>0 && size<=300);
const batch=randomUUID();
const clients=[];
const projectId='demo-uit-study';
globalThis.__EMULATOR__=false; // Attach the local mock identity before the driver starts.
globalThis.location={pathname:'/ec213.html'};
function create(i){
  const uid=batch+'-'+i;
  const app=initializeApp({projectId,apiKey:'demo-key'},uid);
  const db=getFirestore(app);
  connectFirestoreEmulator(db,'127.0.0.1',18080,{
    mockUserToken:{sub:uid,email_verified:true,firebase:{sign_in_provider:'google.com',identities:{}}}
  });
  const progress=connectProgress(app,{currentUser:{uid}},null);
  const client={app,uid,progress};
  clients.push(client);
  return client;
}
function observe(client){
  let first=true;
  return new Promise((resolve,reject)=>{
    client.stop=client.progress.watch(client.uid,parts=>{
      // Each user starts with a blank CRM and has unrelated progress elsewhere.
      if(first){
        first=false;
        if(parts.size!==0)return reject(Error('Unexpected initial data'));
        resolve();
      }else if(parts.has('ec213')){
        client.updated?.(parts.get('ec213'));
      }
    },e=>{reject(e);client.failed?.(e)});
  });
}
async function save(client,round){
  const {uid,progress}=client;
  const next={uid,round,answers:Array.from({length:38},(_,i)=>i%4),text:'x'.repeat(1000)};
  const notification=new Promise((resolve,reject)=>{
    client.updated=resolve;client.failed=reject;
  });
  const write=progress.save(uid,'ec213',old=>{
    assert.equal(old.round??0,round-1);
    return next;
  });
  const [confirmed,observed]=await Promise.all([write,notification]);
  assert.deepEqual(confirmed,next);
  assert.deepEqual(observed,next);
}
async function run(){
  for(let i=0;i<size;i++)create(i);
  const start=performance.now();
  await Promise.all(clients.map(c=>c.progress.save(c.uid,'is336',()=>({owner:c.uid}))));
  await Promise.all(clients.map(observe));
  console.log(size,'concurrent subscriptions, all excluded unrelated records',Math.round(performance.now()-start),'ms');
  for(let round=1;round<=3;round++){
    const begin=performance.now();
    await Promise.all(clients.map(c=>save(c,round)));
    console.log('round',round,':',size,'transactions and matching notifications',Math.round(performance.now()-begin),'ms');
  }
}
let timer;
try {
  await Promise.race([run(),new Promise((_,reject)=>{
    timer=setTimeout(()=>reject(Error('Local test timed out')),120000);
  })]);
} finally {
  clearTimeout(timer);
  for(const c of clients)c.stop?.();
  await Promise.allSettled(clients.map(c=>deleteApp(c.app)));
}
