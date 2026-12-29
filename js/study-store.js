// Guest data retains the keys used by the original HTML pages.
// A signed-in browser keeps an independent cache and an outbox for each UID.
(() => {
  'use strict';
  const active = 'uit.cloud.uid.v1';
  const marker='uit.link.v1';
  function clearLink() {
    for(const k of Object.keys(sessionStorage)){
      if(k===marker || k===active || k.startsWith('uit.cloud.v1:') || k.endsWith(':uit-temporary'))
        sessionStorage.removeItem(k);
    }
  }
  function beginLink(data) {
    sessionStorage.setItem(marker,JSON.stringify(data));
    sessionStorage.setItem(active,data.uid);
    location.reload();
  }
  function endLink(reason) {
    clearLink();
    if(reason)sessionStorage.setItem('uit.link.notice',reason);
    location.reload();
  }
  let link=null;
  try {
    const data=JSON.parse(sessionStorage.getItem(marker));
    if(data && data.uid===sessionStorage.getItem(active) && data.device && data.key && data.until>Date.now()){
      link=Object.freeze(data);
      setTimeout(()=>endLink('Phiên tạm đã hết 8 giờ. Hãy liên kết lại để tiếp tục.'),Math.min(28800000,data.until-Date.now()));
    }else if(data)clearLink();
  }catch{}
  const storage=link?sessionStorage:localStorage;
  let uid = '';
  try { uid = storage.getItem(active) || ''; } catch {}
  const root = 'uit.cloud.v1:' + uid + ':';
  const groups = {
    'ec204.final.v1': 'ec204',
    'ec229-r11-study-v1': 'ec229',
    'uit.ec229.practice': 'ec229',
    'IS336-full-24': 'is336',
    'uit.is336.practice': 'is336',
    'uit.cs114.bookmarks': 'cs114',
    'ec312.r12.final.3': 'ec312',
    'ec213.crm.final.75.v1': 'ec213',
    'ec213.crm.study.1': 'ec213',
    'uit.library':'resume',
    'uit.last-subject': 'resume'
  };
  const isCrm=key=>groups[key]==='ec213'
  const crmSets=['known','saved','errors']
  const sections = {
    'ec204.final.v1': ['known','draft','answers','saved'],
    'uit.library':['runs','known'],
    'ec213.crm.final.75.v1': ['active','pairs','situations'],
    'ec213.crm.study.1': ['active','pairs','situations'],
    'ec229-r11-study-v1': ['known','saved','q','runs','draft','math'],
    'IS336-full-24': ['seen','wrong','notes','stars','essay','case','known'],
    'ec312.r12.final.3': ['marks','done','draft','exam']
  };
  function group(key) {
    if (Object.hasOwn(groups,key)) return groups[key];
    if (/^essay114\.\d-[01]-\d+$/.test(key)) return 'cs114';
    const m = /^ec312\.r12\.final\.3\.([A-Za-z0-9_-]{1,60})$/.exec(key);
    return m && 'board-' + m[1];
  }
  const known = part => /^(ec229|is336|cs114|ec312|ec213|ec204|resume|board-[A-Za-z0-9_-]{1,60})$/.test(part);
  const page = location.pathname.split('/').pop().split('.')[0];
  const emit = (event,detail) => dispatchEvent(new CustomEvent('uit-'+event,{detail}));
  const readPart = part => JSON.parse(storage.getItem(root+part) || '{}');
  const partNames = () => Object.keys(storage)
    .filter(k=>k.startsWith(root)).map(k=>k.slice(root.length)).filter(known);
  const changesPage = part => (page==='library'&&part==='resume') || page===part || (page==='ec312' && part.startsWith('board-'));
  const safe = name => typeof name==='string' && !['__proto__','prototype','constructor'].includes(name);
  const same = (a,b) => JSON.stringify(a)===JSON.stringify(b);
  const cached = new Map();
  const tab = globalThis.crypto?.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2);
  let clock = 0;

  // Each map entry, e.g. one bookmark, gets its own version. null is a deletion.
  function flatten(key, raw) {
    const result = {};
    if (raw===null || raw===undefined) return result;
    const add = (path,value) => {result[JSON.stringify([key,...path])] = value;};
    if (key.startsWith('essay114.')) {add([], raw);return result;}
    const obj = JSON.parse(raw);
    if (key==='uit.cs114.bookmarks') {
      for (const [id,marked] of Object.entries(obj)) add([id],marked);
    } else if (Object.hasOwn(sections,key)) {
      for (const [name,value] of Object.entries(obj)) {
        if(isCrm(key) && crmSets.includes(name)) {
          for(const id of value)add([name,String(id)],true);
        } else if(isCrm(key) && name==='done') {
          for(const run of value)add([name,String(run.start)],run);
        } else if (sections[key].includes(name)) {
          for (const [id,item] of Object.entries(value)) add([name,id],item);
        } else if (name==='history') {
          for (const exam of value) add(['history',String(exam.end)],exam);
        } else add([name],value);
      }
    } else add([],obj);
    return result;
  }
  function toRaw(key,entries) {
    const obj = {};
    let found=false;
    for (const [path,record] of Object.entries(entries)) {
      const [k,name,id] = JSON.parse(path);
      if (k!==key || record[2]===null) continue;
      const value=record[2];
      if (name===undefined) return k.startsWith('essay114.') ? value : JSON.stringify(value);
      if (!safe(name)) continue;
      if (id===undefined) obj[name]=value;
      else if(safe(id)) (obj[name]??={})[id]=value;
      found=true;
    }
    if(isCrm(key)){
      for(const name of crmSets)if(obj[name])obj[name]=Object.keys(obj[name]).map(Number);
      if(obj.done)obj.done=Object.values(obj.done).sort((a,b)=>b.date-a.date);
    }
    if (key==='IS336-full-24' && obj.history)
      obj.history=Object.values(obj.history).sort((a,b)=>b.end-a.end).slice(0,15);
    return found?JSON.stringify(obj):null;
  }
  function read(key) {
    const part=group(key);
    if (!part) return null;
    const value=uid ? toRaw(key,readPart(part)) : storage.getItem(key);
    cached.set(key,value);
    return value;
  }
  // Changes to timed exams have a longer batching window. Detect real
  // submissions (including timer expiry) directly from the saved records.
  function urgency(key,path,prev,next) {
    const [,field]=JSON.parse(path);
    if(isCrm(key) && field==='done' && !prev && next)return 'finish';
    if(key==='IS336-full-24' && field==='history' && !prev && next)return 'finish';
    if((key==='ec312.r12.final.3' || key==='ec204.final.v1') && field==='draft')return 'work';
    if(key.startsWith('ec312.r12.final.3.') || key.startsWith('essay114.'))return 'work';
    const run=(isCrm(key) && field==='active') ||
      (key==='ec229-r11-study-v1' && field==='runs') ||
      (key==='IS336-full-24' && field==='live') ||
      (key==='ec312.r12.final.3' && field==='exam');
    if(!run)return 'normal';
    if(!next || (!prev?.closed && next.closed) ||
       (field==='runs' && !prev?.end && next.end))return 'finish';
    if(!prev || prev.start!==next.start || prev.due!==next.due ||
        (field!=='runs' && prev.end!==next.end))return 'start';
    return 'work';
  }
  const priority={normal:0,work:1,start:2,finish:3};
  function write(key,value,importing=false) {
    const part=group(key);
    if (!part) throw Error('Unknown study key');
    if(!uid) {
      if(value===null) storage.removeItem(key);
      else storage.setItem(key,value);
      return;
    }
    if (storage.getItem(active)!==uid) throw Error('Account changed');
    const entries=readPart(part);
    const before=flatten(key,importing?null:cached.has(key)?cached.get(key):toRaw(key,entries));
    const after=flatten(key,value);
    let changed=false, kind='normal';
    for (const path of new Set([...Object.keys(before),...Object.keys(after)])) {
      const next=after[path]??null;
      if (same(before[path],next) || (importing && entries[path])) continue;
      if (same(entries[path]?.[2],next)) continue;
      clock=Math.max(clock+1,Date.now(),(entries[path]?.[0]||0)+1);
      // An import always loses to existing cloud data, even on first connection.
      const speed=importing?'normal':urgency(key,path,before[path],next);
      if(priority[speed]>priority[kind])kind=speed;
      entries[path]=[importing?0:clock,tab,next,true];
      changed=true;
    }
    if (changed) {
      storage.setItem(root+part,JSON.stringify(entries));
      emit('pending',{part,kind});
    }
    if(!importing)cached.set(key,value);
  }
  const dirtyRows=part=>Object.fromEntries(Object.entries(readPart(part))
    .filter(([,r])=>r[3]).map(([key,r])=>[key,r.slice(0,3)]));
  // Avoid parsing every old drawing and essay on each input event.
  const dirtyCache=new Map();
  function dirty(part){
    const raw=storage.getItem(root+part);
    let known=dirtyCache.get(part);
    if(!known || known.raw!==raw){
      known={raw,dirty:!!raw && Object.values(JSON.parse(raw)).some(row=>row[3])};
      dirtyCache.set(part,known);
    }
    return known.dirty;
  }
  const pending=()=>uid?partNames().filter(dirty):[];
  function newer(a,b) {
    return !b || a[0]>b[0] || (a[0]===b[0] && a[1]>b[1]);
  }
  function combine(remote,updates) {
    const out={...remote};
    for(const [path,row] of Object.entries(updates)) {
      if ((row[0]===0 && out[path]) || !newer(row,out[path])) continue;
      out[path]=row;
    }
    return out;
  }
  function receive(part,incoming,confirmed) {
    if(!uid || !known(part) || storage.getItem(active)!==uid)return;
    const rows=readPart(part);
    let changed=false, stored=false;
    for (const [path,r] of Object.entries(incoming)) {
      if(!Array.isArray(r)||r.length!==3||!Number.isSafeInteger(r[0])||typeof r[1]!=='string')continue;
      const keys=JSON.parse(path);
      if(!Array.isArray(keys)||keys.length>3||!keys.every(safe)||group(keys[0])!==part)continue;
      const old=rows[path];
      const ack=old?.[3] && same(old.slice(0,3),r);
      if(!newer(r,old) && !ack && !(confirmed && old?.[0]===0 && old[3]))continue;
      changed ||= !same(old?.[2],r[2]);
      stored=true;
      rows[path]=r;
    }
    if(stored)storage.setItem(root+part,JSON.stringify(rows));
    if(changed)emit('progress',{part,refresh:changesPage(part)});
  }
  const guestKeys=()=>Object.keys(storage).filter(k=>group(k)&&storage.getItem(k));
  const imported='uit.cloud.imported.v1';
  function offerImport(){
    return !link && !!uid && !storage.getItem(imported) && guestKeys().some(k=>k!=='uit.last-subject');
  }
  function importGuest() {
    if(!uid||link)return;
    for(const key of guestKeys())write(key,storage.getItem(key),true);
    storage.setItem(imported,'yes');
    emit('progress',{part:'import',refresh:false});
  }
  function switchTo(next) {
    if(link)return endLink();
    if(next)storage.setItem(active,next);
    else storage.removeItem(active);
    // Signed-out users return to the untouched guest namespace. Discard only
    // account records already confirmed by Firestore, never offline changes.
    if(uid && uid!==next) {
      for(const part of partNames()) {
        if(!Object.keys(dirtyRows(part)).length)storage.removeItem(root+part);
      }
    }
    location.reload();
  }
  addEventListener('storage',event=>{
    if(event.storageArea!==storage)return;
    if(event.key===active || event.key===null) {location.reload();return;}
    if(!uid || storage.getItem(active)!==uid || !event.key?.startsWith(root))return;
    const part=event.key.slice(root.length);
    if(!known(part))return;
    // The tab which made the edit schedules its upload. Other tabs are
    // a fallback if it disappears, not additional immediate writers.
    if(Object.keys(dirtyRows(part)).length)emit('pending',{part,kind:'other'});
    if(event.newValue && event.oldValue) {
      const prior=JSON.parse(event.oldValue);
      const after=JSON.parse(event.newValue);
      if(Object.keys(after).every(k=>same(after[k]?.[2],prior[k]?.[2])))return;
    }
    emit('progress',{part,refresh:changesPage(part)});
  });
  addEventListener('pageshow',event=>{
    if(!event.persisted)return;
    try {
      if (link || sessionStorage.getItem(marker) || (storage.getItem(active)||'')!==uid) location.reload();
      else if (uid)emit('progress',{part:page,refresh:changesPage(page)});
    }catch{}
  });
  window.studyStore=Object.freeze({
    uid, link, beginLink, endLink, getItem:read, setItem:write, removeItem:key=>write(key,null),
    switchTo, pending, dirtyRows, combine, receive, offerImport, importGuest
  });
})();
