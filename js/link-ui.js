// The short code and QR only identify a pending request. Neither grants access.
const symbols={
  phone:'M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2M11 18h2',
  code:'M5 9h14M5 15h14M10 4 7 20M17 4l-3 16',
  qr:'M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM21 14v3M14 21h3M21 21h-.1',
  pc:'M4 4h16v12H4zM2 20h20',
  back:'M15 6l-6 6 6 6'
};
const icon=id=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${symbols[id]}"/></svg>`;
const format=n=>n.slice(0,3)+' '+n.slice(3);
const at=t=>new Date(t).toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'});
const errorText='Chưa thể kết nối. Hãy kiểm tra mạng và thử lại.';
const expired='Yêu cầu không còn hiệu lực. Hãy tạo mã mới.';
const scanKey='uit.link.scan';
const safely=promise=>promise?.catch(()=>{});
export function linkUI({panel,account,show,backend,signed,link}) {
  const find=id=>panel.querySelector('#'+id);
  const title=find('cloud-title'),main=find('cloud-main');
  const remote=document.createElement('section');
  remote.id='pair-screen';
  remote.hidden=true;
  panel.append(remote);
  main.insertAdjacentHTML('beforeend',`
    <div id="pair-options" hidden>
      <div class="pair-or">Hoặc dùng điện thoại đã đăng nhập</div>
      <div class="pair-choices">
        <button id="pair-enter" type="button">${icon('code')}Nhập mã 6 số</button>
        <button id="pair-qr" type="button">${icon('qr')}Hiện mã QR</button>
      </div>
      <p class="pair-sub">Máy dùng chung chỉ lưu phiên trong thẻ này, tối đa 8 giờ.</p>
    </div>
    <div id="pair-personal" hidden>
      <button id="pair-issue" type="button">${icon('phone')}Liên kết thiết bị</button>
      <div id="pair-devices" hidden></div>
    </div>
    <p id="pair-alert" class="pair-sub" role="status" hidden></p>`);
  const standalone=window.self===window.top;
  let generation=0,stop,cleanup,stopList,clock,inFlight=false;
  const alive=id=>id===generation && panel.open;
  function reset(){
    generation++;
    clearInterval(clock);
    stop?.();stop=undefined;
    cleanup?.();
    cleanup=undefined;
    inFlight=false;
  }
  function note(text=''){
    const field=find('pair-alert');
    field.textContent=text;
    field.hidden=!text;
  }
  function showHome(message=''){
    reset();
    main.hidden=false;remote.hidden=true;remote.replaceChildren();
    const personal=signed()&&!link;
    title.textContent=link?'Phiên liên kết':personal?'Đồng bộ tiến độ':'Đăng nhập';
    find('pair-options').hidden=signed();
    find('pair-personal').hidden=!personal;
    note(message);
    panel.scrollTop=0;
    if(personal)devices(generation);
  }
  function view(heading,contents,back=true){
    main.hidden=true;remote.hidden=false;
    title.textContent=heading;
    remote.innerHTML=contents+`<p role="status" class="pair-msg" id="pair-msg"></p>`+
      (back?`<button type="button" id="pair-back">${icon('back')}Quay lại</button>`:'');
    if(back)find('pair-back').onclick=()=>showHome();
    panel.scrollTop=0;
  }
  function waiting(label='Đang kết nối…'){
    view(label,'<div class="pair-loading" aria-label="Đang tải"></div>');
  }
  function counter(until,id) {
    clearInterval(clock);
    const tick=()=>{
      if(!alive(id))return;
      const remaining=Math.ceil((until-Date.now())/1000);
      if(remaining<=0){showHome(expired);return}
      const slot=find('pair-time');
      if(slot)slot.textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
    };
    clock=setInterval(tick,1000);tick();
  }
  const countdown='<div class="pair-sub pair-count">Mã hết hạn sau <b id="pair-time"></b></div>';
  function display(n){return `<div class="pair-number" dir="ltr">${format(n)}</div>`}
  async function devices(id) {
    stopList?.();
    const box=find('pair-devices');
    box.hidden=true;
    try{
      const service=await backend().pairing();
      if(!alive(id))return;
      const fail=()=>{if(alive(id))note('Chưa tải được danh sách thiết bị.')};
      stopList=service.watchDevices(list=>{
        if(!alive(id))return;
        const active=list.filter(d=>d.until>Date.now());
        for(const d of list)if(d.until<=Date.now())safely(service.revoke(d.id));
        box.hidden=!active.length;
        box.innerHTML='<h3>Thiết bị đã liên kết</h3>';
        for(const d of active){
          const item=document.createElement('div');
          item.className='pair-device';
          item.innerHTML=`${icon('pc')}<div><b></b><small></small></div><button type="button">Ngắt</button>`;
          item.querySelector('b').textContent='Máy tạm · '+at(d.started);
          item.querySelector('small').textContent='Đến '+at(d.until)+' · '+d.id.slice(-4);
          const btn=item.querySelector('button');
          btn.onclick=async()=>{
            btn.disabled=true;
            try{await service.revoke(d.id);note('Đã ngắt kết nối với máy này.')}
            catch{btn.disabled=false;note(errorText)}
          };
          box.append(item);
        }
      },fail);
    }catch{if(alive(id))note(errorText)}
  }
  // A QR carries only a random request ID in the URL fragment.
  function scan() {
    const incoming=location.hash.match(/^#pair=([a-f0-9]{32})$/);
    if(incoming){
      sessionStorage.setItem(scanKey,incoming[1]);
      history.replaceState(null,'',location.pathname+location.search);
    }
    const key=sessionStorage.getItem(scanKey);
    if(!key)return;
    show();
    if(!standalone){
      sessionStorage.removeItem(scanKey);
      note('Hãy mở liên kết trong một thẻ trình duyệt riêng để xác nhận.');
      return;
    }
    if(link){sessionStorage.removeItem(scanKey);note('Hãy quét mã bằng điện thoại đã đăng nhập Google.');return}
    if(!signed()){
      find('pair-options').hidden=true;
      title.textContent='Xác nhận trên điện thoại';
      note('Đăng nhập Google trên điện thoại này để kiểm tra yêu cầu. Máy kia vẫn chưa có quyền truy cập.');
      return;
    }
    sessionStorage.removeItem(scanKey);
    reset();
    review(key,generation);
  }
  async function review(key,id,codeUntil) {
    stop?.();stop=undefined;
    waiting('Kiểm tra yêu cầu');
    try{
      const service=await backend().pairing();
      const req=await service.inspect(key);
      if(!alive(id))return;
      const oldCleanup=cleanup;
      cleanup=()=>{oldCleanup?.();safely(service.dismiss(key))};
      view('Xác nhận liên kết',`
        <p>Kiểm tra số đối chiếu trên máy đang ở trước mặt bạn.</p>
        ${display(req.check)}
        <p class="pair-sub">Chỉ cho phép khi hai số trùng nhau. Máy này sẽ được xem và sửa tiến độ của cả 5 môn trong tối đa 8 giờ.</p>
        ${countdown}
        <button type="button" class="pair-primary" id="pair-confirm">Trùng khớp, cho phép</button>
        <button type="button" id="pair-deny">Từ chối</button>`,false);
      counter(Math.min(req.until,codeUntil||Infinity),id);
      if(!alive(id))return;
      find('pair-deny').onclick=()=>showHome('Đã từ chối yêu cầu.');
      find('pair-confirm').onclick=async()=>{
        if(inFlight)return;
        inFlight=true;
        find('pair-confirm').disabled=find('pair-deny').disabled=true;
        clearInterval(clock);
        try{
          await service.approve(req);
          if(!alive(id))return;
          cleanup=undefined;
          showHome('Đã liên kết. Bạn có thể ngắt máy trong danh sách thiết bị.');
        }catch(e){if(alive(id))showHome(e.code==='unavailable'?errorText:expired)}
      };
    }catch(e){if(alive(id))showHome(e.code==='unavailable'?errorText:expired)}
  }
  async function issue(){
    reset();
    if(!navigator.onLine)return showHome(errorText);
    const id=generation;
    waiting('Tạo mã liên kết');
    try{
      const service=await backend().pairing();
      const ticket=await service.issue();
      const cancel=()=>safely(service.cancelCode(ticket.code));
      if(!alive(id)){cancel();return}
      cleanup=cancel;
      view('Mã liên kết',`
        <p>Trên máy cần liên kết, chọn <b>Đăng nhập → Nhập mã 6 số</b>, rồi nhập mã này.</p>
        ${display(ticket.code)}${countdown}
        <p class="pair-sub">Giữ màn hình này mở. Sau khi nhập mã, bạn sẽ xác nhận số đối chiếu tại đây.</p>`);
      counter(ticket.until,id);
      if(!alive(id))return;
      stop=service.watchCode(ticket.code,key=>{
        if(alive(id))review(key,id,ticket.until);
      },()=>{if(alive(id))showHome(expired)});
    }catch{if(alive(id))showHome(errorText)}
  }
  function enter(message=''){
    reset();
    view('Nhập mã 6 số',`
      <p>Trên điện thoại đã đăng nhập, bấm vào tài khoản và chọn <b>Liên kết thiết bị</b>.</p>
      <input id="pair-digits" type="text" inputmode="numeric" autocomplete="off" autocapitalize="off"
        placeholder="000 000" aria-label="Mã liên kết 6 số" maxlength="12">
      <button id="pair-send" class="pair-primary" type="button" disabled>Tiếp tục</button>`);
    const input=find('pair-digits'),send=find('pair-send');
    find('pair-msg').textContent=message;
    input.oninput=()=>{
      const digits=input.value.replace(/\D/g,'').slice(0,6);
      input.value=digits.length>3?format(digits):digits;
      send.disabled=digits.length!==6;
    };
    input.onkeydown=e=>{if(e.key==='Enter'&&!send.disabled)send.click()};
    send.onclick=()=>request(input.value.replace(/\D/g,''));
    input.focus();
  }
  async function request(code=''){
    reset();
    if(!navigator.onLine)return showHome(errorText);
    const id=generation;
    waiting(code?'Đang kiểm tra mã':'Tạo mã QR');
    try{
      const service=await backend().temporary();
      if(!alive(id))return;
      const ticket=await service.request(code);
      const cancel=()=>safely(service.dismiss(ticket.key));
      if(!alive(id)){cancel();return}
      cleanup=cancel;
      view(code?'Chờ xác nhận':'Quét mã QR',`
        ${code?'':'<p>Dùng camera điện thoại quét mã rồi mở liên kết trong trình duyệt đã đăng nhập.</p><canvas id="pair-canvas" aria-label="Mã QR liên kết thiết bị"></canvas>'}
        <p class="pair-sub">Số đối chiếu trên hai máy phải trùng nhau</p>
        ${display(ticket.check)}
        <p>Nếu hai số trùng nhau, bấm <b>Trùng khớp, cho phép</b> trên điện thoại.</p>${countdown}`);
      if(!code)await service.qr(find('pair-canvas'),ticket.key);
      if(!alive(id))return;
      counter(ticket.until,id);
      if(!alive(id))return;
      stop=service.wait(ticket.key,async owner=>{
        if(!alive(id)||inFlight)return;
        inFlight=true;stop?.();clearInterval(clock);
        waiting('Đang tải tiến độ');
        try{
          const data=await service.session(ticket.key,owner);
          if(alive(id))window.studyStore.beginLink(data);
          else safely(service.dismiss(ticket.key));
        }catch{if(alive(id))showHome(expired)}
      },()=>{if(alive(id))showHome('Yêu cầu đã bị từ chối hoặc đã hết hạn.')});
    }catch(e){
      if(!alive(id))return;
      if(code && e.code==='permission-denied')enter('Mã sai, đã dùng hoặc đã hết hạn. Chờ 5 giây rồi thử lại.');
      else showHome(e.code==='auth/too-many-requests'?'Quá nhiều yêu cầu. Hãy thử lại sau.':errorText);
    }
  }
  find('pair-enter').onclick=()=>enter();
  find('pair-qr').onclick=()=>request();
  find('pair-issue').onclick=()=>standalone?issue():note('Hãy mở trang trong thẻ riêng để cấp quyền.');
  panel.addEventListener('close',()=>{
    sessionStorage.removeItem(scanKey);
    reset();stopList?.();
  });
  account.onclick=show;
  addEventListener('hashchange',()=>{if(location.hash.startsWith('#pair='))scan()});
  return {
    open:()=>showHome(),
    ready(){
      if(sessionStorage.getItem('uit.link.notice')){
        show();
        note(sessionStorage.getItem('uit.link.notice'));
        sessionStorage.removeItem('uit.link.notice');
      }
      if(!link || location.hash.startsWith('#pair='))scan();
    }
  };
}
