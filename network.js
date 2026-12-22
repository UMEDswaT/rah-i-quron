/* Пайвасти интернет, дархостҳои бо маҳдудияти вақт ва кэши IndexedDB. */
(function(){
 "use strict";
 const PREFIX="rqNet:",DB_NAME="rahi-quron-cache",STORE="items";
 const status=document.getElementById("networkStatus");
 let dbPromise=null;
 function show(state,message){
  if(!status)return;
  status.textContent=message;status.dataset.state=state;status.setAttribute("aria-label",message);
 }
 function online(){return typeof navigator!=="undefined"&&navigator.onLine!==false;}
 function openDB(){
  if(!("indexedDB" in window))return Promise.reject(new Error("IndexedDB дастрас нест"));
  if(dbPromise)return dbPromise;
  dbPromise=new Promise((resolve,reject)=>{
   const request=indexedDB.open(DB_NAME,1);
   request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(STORE))db.createObjectStore(STORE,{keyPath:"key"});};
   request.onsuccess=()=>resolve(request.result);
   request.onerror=()=>reject(request.error||new Error("IndexedDB кушода нашуд"));
   request.onblocked=()=>reject(new Error("IndexedDB баста шудааст"));
  }).catch(error=>{dbPromise=null;throw error;});
  return dbPromise;
 }
 function validAge(item,maxAge){return item&&(!Number.isFinite(maxAge)||Date.now()-Number(item.savedAt||0)<=maxAge);}
 function localGet(key,maxAge){
  try{const item=JSON.parse(localStorage.getItem(PREFIX+key)||"null");return validAge(item,maxAge)?item.data:null;}catch(_){return null;}
 }
 async function getPersistent(key,maxAge){
  try{
   const db=await openDB();
   const item=await new Promise((resolve,reject)=>{
    const request=db.transaction(STORE,"readonly").objectStore(STORE).get(key);
    request.onsuccess=()=>resolve(request.result||null);request.onerror=()=>reject(request.error);
   });
   if(validAge(item,maxAge))return item.data;
  }catch(_){}
  return localGet(key,maxAge);
 }
 async function setPersistent(key,data){
  const item={key,savedAt:Date.now(),data};
  try{
   const db=await openDB();
   await new Promise((resolve,reject)=>{
    const tx=db.transaction(STORE,"readwrite");tx.objectStore(STORE).put(item);
    tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
   });
   return true;
  }catch(_){
   try{localStorage.setItem(PREFIX+key,JSON.stringify({savedAt:item.savedAt,data}));return true;}catch(__){return false;}
  }
 }
 function cacheGet(key,maxAge){return localGet(key,maxAge);}
 function cacheSet(key,data){try{localStorage.setItem(PREFIX+key,JSON.stringify({savedAt:Date.now(),data}));return true;}catch(_){return false;}}
 async function fetchResponse(url,options){
  const opts=options||{},timeout=Number(opts.timeout)||14000,retries=Number.isInteger(opts.retries)?opts.retries:1;
  const init={...opts};delete init.timeout;delete init.retries;
  let last;
  for(let attempt=0;attempt<=retries;attempt++){
   const controller=typeof AbortController!=="undefined"?new AbortController():null;
   const timer=controller?setTimeout(()=>controller.abort(),timeout):null;
   try{
    const response=await fetch(url,{...init,signal:controller?controller.signal:init.signal});
    if(!response.ok)throw new Error("HTTP "+response.status);
    show("online","Интернет дастрас");return response;
   }catch(error){last=error;if(attempt<retries)await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));}
   finally{if(timer)clearTimeout(timer);}
  }
  show(online()?"error":"offline",online()?"Хидматрасон ҷавоб намедиҳад":"Интернет пайваст нест");
  throw last||new Error("Network request failed");
 }
 async function fetchJson(url,options){const response=await fetchResponse(url,options);return response.json();}
 function refresh(){show(online()?"online":"offline",online()?"Интернет дастрас":"Офлайн · маълумоти нигоҳдошташуда истифода мешавад");}
 window.RQNetwork={online,cacheGet,cacheSet,getPersistent,setPersistent,fetchResponse,fetchJson,setStatus:show};
 window.addEventListener("online",refresh);window.addEventListener("offline",refresh);refresh();
})();