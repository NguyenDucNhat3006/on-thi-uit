import {firebaseConfig} from './firebase-config.js?v=1';

// Leave the guest experience available before activation and if the SDK cannot load.
if (firebaseConfig?.projectId && firebaseConfig.apiKey && firebaseConfig.authDomain) {
  import('./sync.js?v=7').catch(()=>{
    const notice=document.getElementById('storage');
    if(notice)notice.textContent='Chưa kết nối được dịch vụ đồng bộ. Bài làm vẫn được lưu trên máy.';
  });
}
