import {connect} from './firebase-driver.js?v=6';
import {createPlan,retryDelay} from './sync-plan.js?v=1';
import {linkUI} from './link-ui.js?v=1';
import {firebaseConfig} from './firebase-config.js?v=1';

const store=window.studyStore;
const link=store.link;
let linking,stopAccess,ending=false;
function endSession(message){
  if(ending)return;
  ending=true;
  stopAccess?.();unsubscribe?.();
  store.endLink(message);
}
const google=`<svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.56c2.08-1.92 3.28-4.74 3.28-8.1Z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.56-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.84 14.11a6.64 6.64 0 0 1 0-4.22V7.05H2.16a11 11 0 0 0 0 9.9l3.68-2.84Z"/><path fill="#EA4335" d="M12 5.36c1.62 0 3.07.56 4.21 1.65l3.15-3.15A10.56 10.56 0 0 0 12 1a11 11 0 0 0-9.84 6.05l3.68 2.84C6.71 7.29 9.14 5.36 12 5.36Z"/></svg>`;
const home=!!document.querySelector('.mast');
const account=document.createElement('button');
account.className='cloud-user';
account.type='button';
account.hidden=true;
const panel=document.createElement('dialog');
panel.id='cloud-panel';
panel.setAttribute('aria-labelledby','cloud-title');
panel.innerHTML=`<div class="cloud-top"><h2 id="cloud-title">Đồng bộ tiến độ</h2><button type="button" id="cloud-close" aria-label="Đóng">×</button></div>
  <div id="cloud-main"><p id="cloud-email"></p>
  <p id="cloud-state" role="status"></p>
  <div id="cloud-import" hidden>
    <h3>Tiến độ trên máy này</h3>
    <p>Nhập bài làm, dấu trang và nét vẽ từ chế độ khách. Nếu cùng một mục đã có trên tài khoản, bản trên tài khoản được giữ lại. Bản khách vẫn còn trên máy.</p>
    <button type="button" id="cloud-copy">Nhập tiến độ từ máy này</button>
  </div>
  <p id="cloud-info">Dùng cùng một tài khoản Google trên máy tính và điện thoại. Bạn vẫn có thể ôn bài khi chưa đăng nhập.</p>
  <p id="cloud-report">Khi đăng nhập Google, chủ quản có thể xem tên, email, lần truy cập và thống kê ôn tập. Báo cáo không chứa bài tự luận hoặc hình vẽ.</p>
  <div class="cloud-buttons">
    <button type="button" id="cloud-login">${google}Đăng nhập bằng Google</button>
    <button type="button" id="cloud-now">Đồng bộ ngay</button>
    <button type="button" id="cloud-logout">Đăng xuất</button>
  </div></div>`;
const update=document.createElement('button');
update.type='button';
update.id='cloud-update';
update.textContent='Có bài mới từ thiết bị khác · Cập nhật';
update.hidden=true;
document.body.append(panel,update);
const el=id=>panel.querySelector('#cloud-'+id);
const footer=document.querySelector('#storage');
const active=()=>user && user.uid===store.uid;
let backend,user,unsubscribe,ready=false,busy=false,first=true,writing=false;
let error='',connected=false,retry,refresh,changed=false;
function draw(){
  const signed=!!active();
  const count=signed?store.pending().length:0;
  const short=!navigator.onLine?'Ngoại tuyến':error?'Cần kiểm tra':writing?'Đang lưu…':count?'Đã lưu tạm':connected?'Đã đồng bộ':'Đang kết nối…';
  const state=error||(!signed?'Đăng nhập để lưu tiến độ của cả năm môn và học tiếp trên thiết bị khác.':
    !navigator.onLine?(link?'Đang ngoại tuyến. Giữ thẻ này mở để đồng bộ khi có mạng.':'Đang ngoại tuyến. Bài làm sẽ được đồng bộ khi có mạng.'):
    writing?'Đang lưu thay đổi lên tài khoản…':count?
      'Đã lưu trên máy. Trang tự đồng bộ theo đợt, tối đa '+(link?'45 giây.':'2 phút.')+' Bấm “Đồng bộ ngay” trước khi chuyển thiết bị.':
      connected?'Tiến độ trên máy này đã được đồng bộ.':'Đang tải tiến độ từ tài khoản…');
  account.hidden=false;
  account.disabled=!ready||busy;
  account.classList.toggle('signed',signed);
  account.classList.toggle('problem',!!error);
  if(signed){
    account.innerHTML='<span class="cloud-initial"></span><span class="cloud-profile"><b></b><small></small></span>';
    account.querySelector('.cloud-initial').textContent=(user.displayName || user.email || 'G').trim().charAt(0).toUpperCase();
    account.querySelector('b').textContent=user.displayName||user.email;
    account.querySelector('small').textContent=short;
    account.setAttribute('aria-label','Tài khoản và đồng bộ · '+short);
  } else {
    account.innerHTML=`<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></svg>`+'<span>'+(busy?'Đang đăng nhập…':'Đăng nhập')+'</span>';
    account.setAttribute('aria-label','Đăng nhập');
  }
  if(footer) footer.textContent=signed?state:'Đăng nhập để đồng bộ tiến độ giữa các thiết bị.';
  el('state').textContent=state;
  el('email').textContent=signed?user.email:'';
  el('email').hidden=!signed;
  el('state').classList.toggle('problem',!!error);
  el('info').textContent=signed?'Dùng cùng tài khoản Google trên các thiết bị. Khi đăng xuất, bạn sẽ trở lại tiến độ riêng của chế độ khách.':'Bạn vẫn có thể học ở chế độ khách. Nếu trình duyệt chặn cửa sổ Google, hãy cho phép cửa sổ bật lên rồi thử lại.';
  el('info').hidden=!signed;
  el('report').hidden=!!link;
  if(link) {
    el('email').textContent='Máy tạm · '+link.device.slice(-4);
    el('info').textContent='Hết hạn lúc '+new Date(link.until).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+'. Trước khi rời máy, chờ đồng bộ xong rồi ngắt kết nối để xóa dữ liệu phiên.';
    el('logout').textContent='Ngắt kết nối';
  }
  el('login').hidden=signed;
  el('login').disabled=!ready||busy;
  el('now').hidden=!signed;
  el('now').disabled=writing||busy||!navigator.onLine;
  el('logout').hidden=!signed;
  el('logout').disabled=busy;
  el('import').hidden=!signed||!store.offerImport();
  el('copy').disabled=!connected||busy||writing;
}
function mount(){
  const slot=document.querySelector(home?'.mast .bar':'.uit-list');
  if(slot&&!slot.contains(account))slot.append(account);
}
mount();
if(!home){
  const header=document.querySelector('.uit-head');
  if(header)new MutationObserver(mount).observe(header,{subtree:true,childList:true});
}
function showPanel(){
  const picker=account.closest('details');
  if(picker)picker.open=false;
  if(!panel.open){linking.open();panel.showModal();}
}
el('close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel && (e.clientX<panel.getBoundingClientRect().left||e.clientX>panel.getBoundingClientRect().right))panel.close()};
linking=linkUI({panel,account,show:showPanel,backend:()=>backend,signed:()=>!!active(),link});
el('login').onclick=login;
async function login(){
  if(busy||!ready||!backend)return;
  busy=true;error='';draw();
  try {
    await backend.login();
  } catch(e){
    const messages={
      'auth/popup-blocked':'Trình duyệt đã chặn cửa sổ Google. Hãy bật cửa sổ bật lên cho trang này và thử lại.',
      'auth/network-request-failed':'Không kết nối được với Google. Kiểm tra mạng rồi thử lại.',
      'auth/unauthorized-domain':'Tên miền này chưa được cấp quyền đăng nhập Google.',
      'auth/operation-not-allowed':'Dự án chưa bật phương thức đăng nhập Google.',
      'auth/web-storage-unsupported':'Hãy cho phép trang lưu dữ liệu trong trình duyệt này.'
    };
    if(!['auth/popup-closed-by-user','auth/cancelled-popup-request'].includes(e.code)){
      error=messages[e.code]||'Chưa thể đăng nhập. Hãy mở trang bằng Chrome hoặc Safari và thử lại.';
      showPanel();
    }
  }finally{busy=false;draw()}
}
// Reuse the live query across saves and retries. The SDK reconnects transient
// listeners itself. A terminal listener error needs an explicit new subscription.
let failures=0,blocked=false,watching=false,job,forceAgain=false;
let retryAt=0,siblingTimer,pendingDraw,listenerId=0,checking=false;
const plan=createPlan({temporary:!!link,send:()=>flush()});
const current=()=>active()&&!ending;
function report(e){
  if(!current())return;
  if(link && e?.code==='permission-denied')return endSession('Máy này đã bị ngắt kết nối.');
  const quota=e?.code==='resource-exhausted';
  blocked=e?.code==='permission-denied'||e?.message==='part too large';
  error=e?.code==='permission-denied'?'Tài khoản không có quyền truy cập dữ liệu này.':
    e?.message==='part too large'?'Một phần bài làm quá lớn để đồng bộ. Bản trên máy vẫn được giữ.':
    quota?'Đã chạm hạn mức đồng bộ. Bài đang lưu trên máy. Trang sẽ tự thử lại.':
    'Chưa thể đồng bộ. Bài làm đang lưu trên máy và sẽ được gửi lại.';
  if(link)error+=' Giữ thẻ mở cho đến khi đã đồng bộ.';
  plan.reset();
  clearTimeout(retry);
  retryAt=0;
  if(!blocked && navigator.onLine){
    const pause=retryDelay(failures++,e?.code);
    retryAt=Date.now()+pause;
    retry=setTimeout(()=>{retryAt=0;retrySync()},pause);
  }
  draw();
}
function retrySync(manual=false){
  if(!current()||!navigator.onLine)return;
  if(!manual && (blocked||Date.now()<retryAt))return;
  clearTimeout(retry);
  retryAt=0;blocked=false;
  if(!watching||(link&&!stopAccess))listen();
  if(store.pending().length)return flush(true);
  draw();
}
function verifyAccess(){
  if(checking||stopAccess||!current())return;
  checking=true;
  const fail=e=>{
    checking=false;
    stopAccess?.();stopAccess=undefined;
    report(e);
  };
  backend.pairing().then(service=>{
    if(!current())return;
    stopAccess=service.watchAccess(ok=>queueMicrotask(()=>{
      checking=false;
      if(!ok)endSession('Liên kết đã kết thúc. Dữ liệu phiên đã được xóa.');
      else if(current()&&!watching)listen();
      else if(current()&&store.pending().length)plan.pending();
    }),fail);
  }).catch(fail);
}
function listen(){
  if(!current())return;
  if(link&&(!stopAccess||checking))return verifyAccess();
  if(watching)return;
  const id=++listenerId;
  watching=true;connected=false;draw();
  const failure=e=>{
    if(id!==listenerId)return;
    watching=false;connected=false;
    unsubscribe?.();
    report(e);
  };
  unsubscribe=backend.watch(store.uid,all=>{
    if(id!==listenerId||!current())return;
    try{
      const initial=!connected;
      for(const [part,rows] of all)store.receive(part,rows,false);
      connected=true;
      const dirty=store.pending().length>0;
      if(!dirty&&!writing&&(!link||stopAccess)){error='';failures=0;blocked=false;retryAt=0;clearTimeout(retry);plan.reset()}
      draw();
      if(first&&store.offerImport()&&!panel.open)showPanel();
      first=false;
      // On navigation recover unsent edits, including other subjects. A
      // remote update must not flush an unrelated local draft early.
      if(initial&&dirty&&!writing&&!blocked)plan.pending();
    }catch(e){failure(e)}
  },failure);
}
async function sendParts(){
  const pending=store.pending();
  for(const part of pending.sort((a,b)=>Number(a==='resume')-Number(b==='resume'))){
    if(!current()||!navigator.onLine)return;
    const batch=store.dirtyRows(part);
    if(!Object.keys(batch).length)continue;
    const result=await backend.save(store.uid,part,old=>store.combine(old,batch));
    if(current())store.receive(part,result,true);
  }
}
async function drain(){
  writing=true;
  draw();
  try{
    do{
      forceAgain=false;
      if(!link && navigator.locks?.request){
        // All regular tabs use the same outbox. Check it again inside the lock.
        await navigator.locks.request('uit.progress.'+store.uid,sendParts);
      }else await sendParts();
      plan.saved();
    }while(forceAgain&&current()&&navigator.onLine&&store.pending().length);
    if(watching&&!retryAt){error='';failures=0}
  }catch(e){report(e)}
  finally{
    writing=false;job=undefined;
    if(current()&&navigator.onLine&&!blocked&&!retryAt&&store.pending().length)plan.pending('work');
    draw();
  }
}
function flush(force=false){
  if(!current()||!navigator.onLine||blocked||retryAt>Date.now())return;
  if(link && (checking||!stopAccess))return;
  if(job){if(force)forceAgain=true;return job}
  if(!store.pending().length)return;
  plan.reset();
  job=drain();
  return job;
}
el('now').onclick=()=>retrySync(true);
el('copy').onclick=async()=>{
  if(!current()||!connected||busy||writing)return;
  try{
    store.importGuest();
    draw();
    await retrySync(true);
    if(!error&&!store.pending().length){
      panel.close();
      if(!home)location.reload();
    }
  }catch(e){report(e)}
};
el('logout').onclick=async()=>{
  if(!current()||busy)return;
  busy=true;draw();
  if((store.pending().length||writing)&&navigator.onLine){
    // Bound the wait so a shared computer can still be disconnected offline.
    await Promise.race([flush(true),new Promise(resolve=>setTimeout(resolve,8000))]);
  }
  if(!current())return;
  if((store.pending().length||writing)&&!confirm(link?'Bài chưa đồng bộ sẽ mất khi ngắt kết nối. Vẫn tiếp tục?':'Một số thay đổi chưa đồng bộ. Chúng sẽ được gửi khi bạn đăng nhập lại trên máy này. Vẫn đăng xuất?')){
    busy=false;draw();return;
  }
  try{
    plan.reset();clearTimeout(retry);clearTimeout(siblingTimer);
    stopAccess?.();unsubscribe?.();watching=false;listenerId++;
    await backend.logout();
    if(link)endSession();
  }catch(e){
    if(link)return endSession();
    busy=false;listen();error='Đăng xuất chưa thành công. Hãy thử lại.';draw();
  }
};
addEventListener('uit-pending',e=>{
  if(!current())return;
  const kind=e.detail?.kind;
  if(!pendingDraw){
    draw();
    pendingDraw=setTimeout(()=>{pendingDraw=undefined},100);
  }
  if(!navigator.onLine||blocked||retryAt)return;
  if(kind==='other'){
    siblingTimer??=setTimeout(()=>{siblingTimer=undefined;flush()},130000);
    return;
  }
  if(kind==='finish'&&writing)forceAgain=true;
  if(!writing||kind==='finish'||kind==='start')plan.pending(kind);
});
addEventListener('offline',()=>{connected=false;plan.reset();draw()});
addEventListener('online',()=>{
  if(!current())return;
  if(!blocked&&!retryAt)retry=setTimeout(()=>retrySync(),200+Math.random()*1800);
});
function leaving(){if(current())flush(true)}
addEventListener('pagehide',leaving);
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){leaving();return}
  if(current()&&!watching)retrySync();
  if(changed)refreshIfSafe();
});
// A linked tab has no persistent outbox after it is closed. Warn if the
// server has not confirmed the last batch. Same-tab links keep sessionStorage.
let navigating=false;
if(link){
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if(!a || a.origin!==location.origin || a.target || e.defaultPrevented ||
        e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || a.pathname===location.pathname)return;
    if(!/\/(?:index|library|admin|ec204|ec213|ec229|ec312|cs114|is336)\.html$/.test(a.pathname))return;
    navigating=true;
    setTimeout(()=>{navigating=false},750);
  });
  addEventListener('beforeunload',e=>{
    if(navigating||ending||!current()||!store.pending().length)return;
    leaving();e.preventDefault();e.returnValue=true;
  });
}

function refreshIfSafe(){
  clearTimeout(refresh);
  if(!changed||document.hidden)return;
  refresh=setTimeout(()=>{
    const typing=document.activeElement.matches('textarea,input,select,[contenteditable]')||document.querySelector('dialog[open]');
    const answering=document.querySelector('.examBar,.examtop,#main .quizhead,#main .card,body.lock,.drawing canvas,#app .opt,details.essay[open]');
    if(typing||answering||scrollY>85||document.querySelector('details[open]')){update.hidden=false;return}
    location.reload();
  },600);
}
update.onclick=()=>location.reload();
addEventListener('uit-progress',e=>{
  if(home){window.dispatchEvent(new Event('uit-render'));return}
  if(e.detail.refresh||e.detail.part==='import'){
    changed=true;
    refreshIfSafe();
  }
});
try{
  backend=connect(firebaseConfig,link);
  backend.watchUser(current=>{
    if((current?.uid||'')!==store.uid){
      unsubscribe?.();
      store.switchTo(current?.uid||'');
      return;
    }
    user=current;
    ready=true;
    draw();
    if(active())listen();
    linking.ready();
  });
}catch(e){
  error='Trình duyệt không thể khởi tạo đồng bộ. Hãy kiểm tra quyền lưu dữ liệu.';
  draw();
}
