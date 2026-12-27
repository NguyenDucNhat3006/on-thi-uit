import assert from 'node:assert/strict';
import {createPlan,retryDelay} from '../js/sync-plan.js';

let time=0,id=0;
const timers=new Map();
const original={setTimeout,clearTimeout};
globalThis.setTimeout=(callback,delay)=>{
  timers.set(++id,{callback,at:time+delay});
  return id;
};
globalThis.clearTimeout=key=>timers.delete(key);
function advance(ms){
  const until=time+ms;
  while(timers.size){
    const [key,task]=[...timers.entries()].sort((a,b)=>a[1].at-b[1].at)[0];
    if(task.at>until)break;
    timers.delete(key);
    time=task.at;
    task.callback();
  }
  time=until;
}
try{
  for(const temporary of [true,false]){
    let sends=0;
    const plan=createPlan({temporary,now:()=>time,random:()=>1,send(){sends++;plan.saved()}});
    plan.pending('start');
    advance(1500);
    assert.equal(sends,1);
    const period=temporary?45000:120000;
    // Navigation noise and nonstop typing should not postpone the checkpoint.
    for(let n=0;n<period-200;n+=100){
      plan.pending('work');
      plan.pending('normal');
      advance(100);
    }
    assert.equal(sends,1);
    advance(100);
    assert.equal(sends,2);
    plan.pending('normal');
    plan.pending('work');
    advance(26000);
    assert.equal(sends,2);
    plan.pending('finish');
    plan.pending('work');
    advance(200);
    assert.equal(sends,3);
    plan.pending('work');
    plan.reset();advance(200000);
    assert.equal(sends,3);
    assert.equal(timers.size,0);
  }
  assert(retryDelay(2,'unavailable',()=>0)>retryDelay(1,'unavailable',()=>1));
  assert(retryDelay(0,'resource-exhausted',()=>0)>120000);
  assert(retryDelay(50,'resource-exhausted',()=>1)<2200000);
  console.log('Checkpoint timing, submit, cancellation and backoff OK');
}finally{Object.assign(globalThis,original)}
