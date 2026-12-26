import {connect} from './firebase-driver.js?v=3';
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
let error='',connected=false,retry,timer,refresh,changed=false;
function draw(){
  const signed=!!active();
  const count=signed?store.pending().length:0;
  const short=!navigator.onLine?'Ngoại tuyến':error?'Cần kiểm tra':writing||count?'Đang lưu…':connected?'Đã đồng bộ':'Đang kết nối…';
  const state=error||(!signed?'Đăng nhập để lưu tiến độ của cả năm môn và học tiếp trên thiết bị khác.':
    !navigator.onLine?'Đang ngoại tuyến. Bài làm sẽ được đồng bộ khi có mạng.':
    writing||count?'Đang lưu thay đổi lên tài khoản…':connected?'Tiến độ trên máy này đã được đồng bộ.':'Đang tải tiến độ từ tài khoản…');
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
  if(link) {
    el('email').textContent='Máy tạm · '+link.device.slice(-4);
    el('info').textContent='Hết hạn lúc '+new Date(link.until).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})+'. Trước khi rời máy, chờ đồng bộ xong rồi ngắt kết nối để xóa dữ liệu phiên.';
    el('logout').textContent='Ngắt kết nối';
  }
  el('login').hidden=signed;
  el('login').disabled=!ready||busy;
  el('now').hidden=!signed;
  el('now').disabled=writing||busy;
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
function failure(e){
  if(!active())return;
  if(link && e?.code==='permission-denied')return endSession('Máy này đã bị ngắt kết nối.');
  error=e?.code==='permission-denied'?'Tài khoản không có quyền truy cập dữ liệu này.':
    e?.message==='part too large'?'Một phần bài làm quá lớn để đồng bộ. Bản trên máy vẫn được giữ.':
    'Chưa kết nối được với dịch vụ đồng bộ. Bài làm vẫn được lưu trên máy.';
  draw();
  clearTimeout(retry);
  if(navigator.onLine && e?.message!=='part too large')retry=setTimeout(listen,25000);
}
function listen(){
  if(!active())return;
  clearTimeout(retry);
  unsubscribe?.();
  connected=false;error='';draw();
  unsubscribe=backend.watch(store.uid,all=>{
    if(!active())return;
    for(const [part,rows] of all)store.receive(part,rows,false);
    connected=true;
    if(!writing)error='';
    draw();
    if(first&&store.offerImport()&&!panel.open)showPanel();
    first=false;
    if(store.pending().length)schedule(220);
  },failure);
}
function schedule(delay=900){
  clearTimeout(timer);
  timer=setTimeout(flush,delay);
}
async function flush(){
  if(!active()||writing||!navigator.onLine||!store.pending().length)return;
  writing=true;draw();
  try{
    for(const part of store.pending()){
      if(!active())return;
      const batch=store.dirtyRows(part);
      if(!Object.keys(batch).length)continue;
      const result=await backend.save(store.uid,part,old=>store.combine(old,batch));
      if(active())store.receive(part,result,true);
    }
    error='';
    if(store.pending().length)schedule();
  }catch(e){failure(e)}
  finally{writing=false;draw()}
}
el('now').onclick=()=>{listen();flush()};
el('copy').onclick=async()=>{
  if(!active()||!connected)return;
  try{
    store.importGuest();
    draw();
    await flush();
    if(!error) {
      panel.close();
      if(!home)location.reload();
    }
  }catch(e){failure(e)}
};
el('logout').onclick=async()=>{
  if(!active()||busy)return;
  if((store.pending().length||writing)&&!confirm(link?'Bài chưa đồng bộ sẽ mất khi ngắt kết nối. Vẫn tiếp tục?':'Một số thay đổi chưa đồng bộ. Chúng sẽ được gửi khi bạn đăng nhập lại trên máy này. Vẫn đăng xuất?'))return;
  busy=true;
  draw();
  try{
    stopAccess?.();unsubscribe?.();
    await backend.logout();
    if(link)endSession();
  }catch(e){
    if(link)return endSession();
    busy=false;listen();error='Đăng xuất chưa thành công. Hãy thử lại.';draw();
  }
};
addEventListener('uit-pending',()=>{if(active()){draw();schedule()}});
addEventListener('offline',()=>{connected=false;draw()});
addEventListener('online',()=>{if(active()){listen();flush()}});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){flush();return}
  if(active() && !connected)listen();
  if(changed)refreshIfSafe();
});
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
    if(active()){
      if(link){
        backend.pairing().then(service=>{
          stopAccess=service.watchAccess(ok=>{
            if(!ok)endSession('Liên kết đã kết thúc. Dữ liệu phiên đã được xóa.');
            else if(!connected && !ending)listen();
          },failure);
        }).catch(failure);
        draw();
      }else listen();
    } else draw();
    linking.ready();
  });
}catch(e){
  error='Trình duyệt không thể khởi tạo đồng bộ. Hãy kiểm tra quyền lưu dữ liệu.';
  draw();
}
