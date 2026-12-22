/* Пайвасти интернет, дархостҳои бо маҳдудияти вақт ва кэши маҳаллӣ. */
(function(){
 "use strict";
 const PREFIX="rqNet:";
 const status=document.getElementById("networkStatus");
 function show(state,message){
  if(!status)return;
  status.textContent=message;
  status.dataset.state=state;
  status.setAttribute("aria-label",message);
 }
 function online(){return typeof navigator!=="undefined"&&navigator.onLine!==false;}
 function cacheGet(key,maxAge){
  try{
   const raw=localStorage.getItem(PREFIX+key);if(!raw)return null;
   const item=JSON.parse(raw);
   if(!item||!Object.prototype.hasOwnProperty.call(item,"data"))return null;
   if(Number.isFinite(maxAge)&&Date.now()-Number(item.savedAt||0)>maxAge)return null;
   return item.data;
  }catch(_){return null;}
 }
 function cacheSet(key,data){
  try{localStorage.setItem(PREFIX+key,JSON.stringify({savedAt:Date.now(),data}));return true;}
  catch(_){return false;}
 }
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
    show("online","Интернет дастрас");
    return response;
   }catch(error){
    last=error;
    if(attempt<retries)await new Promise(resolve=>setTimeout(resolve,500*(attempt+1)));
   }finally{if(timer)clearTimeout(timer);}
  }
  show(online()?"error":"offline",online()?"Хидматрасон ҷавоб намедиҳад":"Интернет пайваст нест");
  throw last||new Error("Network request failed");
 }
 async function fetchJson(url,options){const response=await fetchResponse(url,options);return response.json();}
 function refresh(){show(online()?"online":"offline",online()?"Интернет дастрас":"Офлайн · маълумоти нигоҳдошташуда истифода мешавад");}
 window.RQNetwork={online,cacheGet,cacheSet,fetchResponse,fetchJson,setStatus:show};
 window.addEventListener("online",refresh);
 window.addEventListener("offline",refresh);
 refresh();
})();