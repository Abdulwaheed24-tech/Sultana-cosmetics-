/* minimal service worker - app install ke liye. Kuch cache nahi karta, is liye purana data kabhi nahi atakta. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
