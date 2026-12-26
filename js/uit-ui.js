// Shared presentation for the study hub, subject overviews and navigation.
const UIT = (() => {
  const paths = {
paper:'M6 3h8l5 5v13H5V3h1M14 3v6h5M8 13h8M8 17h5',
book:'M12 6v15M12 6Q7 2 2 4v15q5-2 10 2 5-4 10-2V4q-5-2-10 2Z',
cards:'M7 6V4q0-2 2-2h10q2 0 2 2v12q0 2-2 2h-1M5 6h10q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V8q0-2 2-2Zm2 5h6m-6 4h4',
history:'M3 5v5h5M3 10a9 9 0 1 1 1.5 7M12 7v5l3 2',
moon:'M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10Z',
sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',
shuffle:'M3 5h2q3 0 5 4l4 7q2 3 5 3h2m-3-3 3 3-3 3M3 19h2q3 0 5-4M14 8q2-3 5-3h2m-3-3 3 3-3 3',
zap:'M13 2 4 14h7l-1 8 10-13h-8l1-7Z',
go:'M9 5l7 7-7 7',prev:'m15 5-7 7 7 7',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 7v5l3 2',
check:'M4 12l5 5L20 6',x:'M6 6l12 12M18 6 6 18',
mc:'M10 6h11M10 12h11M10 18h11M2 5l2 2 3-4M2 12l2 2 3-4M2 19l2 2 3-4',
pen:'M4 16 17 3a1.6 1.6 0 0 1 2 0l2 2a1.6 1.6 0 0 1 0 2L8 20l-5 1 1-5ZM15 5l4 4M4 16l4 4',
save:'M6 3h12q1 0 1 1v17l-7-5-7 5V4q0-1 1-1Z',
wrong:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M9 9l6 6m0-6-6 6',
calc:'M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2ZM8 6h8v2H8zM8 12h.1m3.9 0h.1m3.9 0h.1M8 15h.1m3.9 0h.1m3.9 0v3M8 18h.1m3.9 0h.1',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 11v5m0-9v.1',
chart:'M4 20v-6m6 6V9m6 11V4m5 16H2',flag:'M5 22V4q3-3 7-1t8 0v11q-4 2-8 0t-7 1',
repeat:'M3 11a9 9 0 1 1 2 7M3 4v7h6',
cap:'M1 9l11-6 11 6-11 6zM5 11v6q7 6 14 0v-6M22 10v7',layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5'
}
  paths.home = 'M3 10L12 3L21 10V21H15V14H9V21H3Z'
  const colors=['#3766f7','#8a59e6','#00a384','#ec8b27','#dd588c','#378bce']
  const icon=name=>`<svg class="u-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`
  const escape=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  const number=n=>String(n).padStart(2,'0')
  const count=n=>`<span class="u-count">${escape(n)}</span>`
  const link=(action,style,contents)=> {
    const tag=action.startsWith('href=')?'a':'button'
    return `<${tag} class="${style}" ${action}>${contents}</${tag}>`
  }
  function cover(code,name,title,subtitle,actions){
    const artwork=document.getElementById('art').innerHTML
    return `<section class="u-cover">
      <div class="u-art">${artwork}</div>
      <div class="u-brow"><strong>${code}</strong><span>${name}</span></div>
      <h1>${title}</h1><p>${subtitle}</p>
      <div class="u-actions">${actions.map(([label,symbol,action],i)=>
        link(action,i?'u-btn':'u-btn primary',icon(symbol)+label)).join('')}</div>
    </section>`
  }
  function panel(title,body,graphic=''){
    return `<section class="u-panel"><div class="u-between"><h3>${title}</h3>${graphic}</div>${body}</section>`
  }
  function quick(label,symbol,color,action,value){
    return link(action,'u-shortcut',`<span class="u-square" style="--uc:${colors[color]}">${icon(symbol)}</span><span>${label}</span>${value==null?'':count(value)}${icon('go')}`)
  }
  function progress(n,total,unit,detail,value,links='',caption='Hoàn thành'){
    const pct=total?Math.min(100,Math.round(n*100/total)):0
    return panel('Tiến độ của bạn',`<div class="u-stat">
      <div class="u-ring" style="--pct:${pct}%"><div>${pct}%<small>${caption}</small></div></div>
      <div class="u-metrics"><span>${unit}</span><b>${n} / ${total}</b><span>${detail}</span><b>${value}</b></div>
    </div>${links?'<div class="u-links">'+links+'</div>':''}`,icon('chart'))
  }
  function entry({i,title,meta,status,kind='new',action,label,extra='',style=''}) {
    const file=`<span aria-hidden="true" class="u-file" style="--uc:${colors[i%6]}"><svg viewBox="0 0 40 44">
      <path d="M7 7Q7 3 11 3H25L34 12V37Q34 41 30 41H11Q7 41 7 37Z" fill="currentColor"/>
      <path d="M24 3V10Q24 13 27 13H34Z" fill="white" opacity=".62"/>
      <path d="M14 20h13m-13 6h13m-13 6h8" fill="none" stroke="white" stroke-linecap="round" stroke-width="2.4"/></svg></span>`
    const info=meta.map(([symbol,text])=>`<span>${icon(symbol)}${escape(text)}</span>`).join('')
    return `<div class="u-entry" data-state="${kind}">
      ${link(action,'u-open '+style,`${file}<span class="u-content">
        <span class="u-name"><strong>${escape(title)}</strong><span class="u-status">${escape(status)}</span></span>
        <span class="u-meta">${info}</span></span>
        <span class="u-start">${label}${icon('go')}</span>`)}
      ${extra}
    </div>`
  }
  function heading(title,n,filter){
    return `<div class="u-between u-list-title"><h2>${title} ${count(n)}</h2>${filter}</div>`
  }
  const options=[['all','Tất cả trạng thái'],['new','Chưa làm'],['active','Đang làm'],['done','Hoàn thành']]
  function selector(choices=options,current='all',id='u-state'){
    return `<select aria-label="Lọc danh sách" id="${id}" class="u-select">${choices.map(([v,t])=>`<option value="${v}" ${current===v?'selected':''}>${t}</option>`).join('')}</select>`
  }
  function overview(title,rows,side,choices){
    return `<div class="u-columns"><section>${heading(title,rows.length,selector(choices))}
      <div class="u-entries">${rows.join('')}</div>
      <div class="u-panel u-empty" hidden>Chưa có bài phù hợp. <button data-reset-list type="button">Xem tất cả</button></div></section>
      <div class="u-sidebar">${side}</div></div>`
  }
  function applyFilter(select){
    const container=select.closest('.u-columns')
    let n=0
    for(const row of container.querySelectorAll('.u-entry')){
      row.hidden=select.value!=='all'&&row.dataset.state!==select.value
      if(!row.hidden)n++
    }
    container.querySelector('.u-list-title .u-count').textContent=n
    container.querySelector('.u-empty').hidden=!!n
  }
  document.addEventListener('change',e=>{if(e.target.id==='u-state')applyFilter(e.target)})
  document.addEventListener('click',e=>{
    if(e.target.closest('[data-reset-list]')){
      const select=document.getElementById('u-state')
      select.value='all'
      applyFilter(select)
      select.focus()
    }
  })

  // Keep appearance on this device. Fall back to the previous subject setting.
  const themeKey='uit.theme'
  const dark=()=>document.documentElement.classList.contains('dark')
  function modeButton(custom='data-ui-theme'){
    return `<button type="button" class="u-mode icon" aria-label="Đổi giao diện sáng tối" title="Đổi giao diện sáng tối" aria-pressed="${dark()}" ${custom}>${icon(dark()?'sun':'moon')}</button>`
  }
  function theme(fallback=false){
    let value
    try{value=localStorage.getItem(themeKey)}catch{}
    document.documentElement.classList.toggle('dark',value?value==='dark':!!fallback)
    document.querySelectorAll('.u-mode').forEach(el=>{
      el.innerHTML=icon(dark()?'sun':'moon')
      el.setAttribute('aria-pressed',String(dark()))
    })
  }
  function flip(){
    const next=!dark()
    try{localStorage.setItem(themeKey,next?'dark':'light')}catch{}
    theme(next)
    return next
  }
  theme()
  addEventListener('storage',event=>{if(event.key===themeKey)theme()})
  addEventListener('pageshow',event=>{if(event.persisted)theme(dark())})
  document.addEventListener('click',e=>{if(e.target.closest('[data-ui-theme]'))flip()})
  const host=document.querySelector('[data-theme-slot]')
  if(host)host.innerHTML=modeButton()
  return Object.freeze({icon,number,cover,panel,quick,progress,entry,heading,selector,overview,theme,flip,modeButton})
})()
