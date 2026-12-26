import {
  collection, doc, onSnapshot, setDoc, deleteDoc, getDocFromServer, writeBatch,
  serverTimestamp, runTransaction
} from 'firebase/firestore';

const fiveMinutes=300000, hours=8*3600000;
function number() {
  const n=new Uint32Array(1);
  do { crypto.getRandomValues(n) } while(n[0]>=4294000000);
  return String(n[0]%1000000).padStart(6,'0');
}
function randomKey() {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
}
function listen(ref,receive,fail) {
  return onSnapshot(ref,{includeMetadataChanges:true},snap=>{
    if(!snap.metadata.fromCache && !snap.metadata.hasPendingWrites)receive(snap);
  },fail);
}
export function devices(db,user,link) {
  const uid=link?.uid||user.uid;
  const grants=collection(db,'students',uid,'devices');
  const codeRef=code=>doc(db,'pairCodes',code);
  const requestRef=key=>doc(db,'pairRequests',key);
  const get=async ref=>{
    const snapshot=await getDocFromServer(ref);
    if(!snapshot.exists())throw Error('Expired');
    return snapshot.data();
  };
  return {
    watchDevices(receive,fail) {
      return listen(grants,snap=>receive(snap.docs.map(d=>({
        id:d.id,started:d.data().started.toMillis(),until:d.data().started.toMillis()+hours
      })).sort((a,b)=>b.started-a.started)),fail);
    },
    watchAccess(done,fail) {
      return listen(doc(grants,link.device),snap=>{
        const data=snap.data();
        done(data?.key===link.key && data.started.toMillis()+hours>Date.now());
      },fail);
    },
    revoke:device=>deleteDoc(doc(grants,device)),
    async issue() {
      for(let tries=0;;tries++){
        const code=number();
        try{
          await setDoc(codeRef(code),{owner:user.uid,key:'',created:serverTimestamp()});
          const row=await get(codeRef(code));
          return {code,until:row.created.toMillis()+fiveMinutes};
        }catch(e){if(tries>=2 || e.code!=='permission-denied')throw e}
      }
    },
    watchCode(code,receive,fail) {
      return listen(codeRef(code),s=>{
        if(!s.exists())return fail();
        if(s.data().key)receive(s.data().key);
      },fail);
    },
    cancelCode:code=>deleteDoc(codeRef(code)),
    async request(code='') {
      const key=randomKey(),check=number();
      const b=writeBatch(db);
      if(code){
        await setDoc(doc(db,'pairAttempts',user.uid),{code,created:serverTimestamp()});
        b.update(codeRef(code),{key});
      }
      b.set(requestRef(key),{device:user.uid,created:serverTimestamp(),check,code,owner:''});
      await b.commit();
      const data=await get(requestRef(key));
      return {key,check,until:data.created.toMillis()+fiveMinutes};
    },
    async inspect(key) {
      const data=await get(requestRef(key));
      const until=data.created.toMillis()+fiveMinutes;
      if(data.owner || Date.now()>=until)throw Error('Expired');
      return {...data,key,until};
    },
    wait(key,receive,fail) {
      return listen(requestRef(key),s=>{
        if(!s.exists())return fail();
        if(s.data().owner)receive(s.data().owner);
      },fail);
    },
    dismiss:key=>deleteDoc(requestRef(key)),
    async approve(request) {
      const ref=requestRef(request.key);
      await runTransaction(db,async tx=>{
        const now=(await tx.get(ref)).data();
        if(!now || now.owner || now.device!==request.device || now.check!==request.check ||
          !now.created.isEqual(request.created))throw Error('Request changed');
        tx.update(ref,{owner:user.uid});
        tx.set(doc(grants,now.device),{key:request.key,started:serverTimestamp()});
        if(now.code)tx.delete(codeRef(now.code));
      });
    },
    async session(key,owner) {
      const ref=doc(db,'students',owner,'devices',user.uid);
      const grant=await get(ref);
      if(grant.key!==key)throw Error('Request changed');
      const until=grant.started.toMillis()+hours;
      await deleteDoc(requestRef(key)).catch(()=>{});
      return {uid:owner,device:user.uid,until,key};
    },
    async qr(canvas,key) {
      const {default:qr}=await import('qrcode-generator');
      const url=new URL('./',location.href);
      url.hash='pair='+key;
      const code=qr(0,'M');
      code.addData(url.href,'Byte');
      code.make();
      const size=code.getModuleCount(),scale=8;
      canvas.width=canvas.height=(size+8)*scale;
      const ctx=canvas.getContext('2d');
      ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#102853';
      for(let y=0;y<size;y++)for(let x=0;x<size;x++)
        if(code.isDark(y,x))ctx.fillRect((x+4)*scale,(y+4)*scale,scale,scale);
    }
  };
}
