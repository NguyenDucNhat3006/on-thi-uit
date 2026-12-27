// One timer per page. A burst has a fixed deadline, even during nonstop typing.
// The outbox stays in studyStore. Only timing information lives here.
export function createPlan({temporary,send,now=()=>performance.now(),random=Math.random}) {
  let timer, due=Infinity, last=-Infinity, intensity=0;
  const interval=temporary ? 45000 : 120000;
  function reset(){
    clearTimeout(timer);
    timer=undefined;due=Infinity;intensity=0;
  }
  function at(time){
    if(time>=due)return;
    clearTimeout(timer);
    due=time;
    timer=setTimeout(()=>{reset();send()},Math.max(0,time-now()));
  }
  return {
    reset,
    saved(){last=now()},
    pending(kind='normal'){
      if(kind==='finish')return at(now()+150);
      if(kind==='start')return at(now()+1400);
      // A change of question or a route change must not shorten an exam timer.
      const weight=kind==='work'?2:1;
      if(intensity>=weight)return;
      const delay=weight===2?interval:25000;
      const next=Math.max(now()+1400,last+delay*(0.88+0.12*random()));
      if(due!==Infinity && weight===2 && due>now()+1600){
        clearTimeout(timer);due=Infinity;
      }
      intensity=weight;
      at(next);
    }
  };
}

// Randomize retries when many clients come online together. A quota error
// waits substantially longer than a brief network interruption.
export function retryDelay(attempt,code,random=Math.random){
  const quota=code==='resource-exhausted';
  return Math.round(Math.min(quota?1800000:300000,(quota?180000:5000)*2**Math.min(8,attempt))*(.8+.4*random()));
}
