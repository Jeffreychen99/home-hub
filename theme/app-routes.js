/* Shared, pure route mapping: paths, query and section state travel together. */
(()=>{
 function parse(value,{base,financeOrigin}={}){
  const u=new URL(value,base),current=new URL(base),same=u.origin===current.origin;
  if(!same&&u.origin!==financeOrigin)return null;
  let result=null;
  if(!same)return {feature:'finances',path:u.pathname+u.search+u.hash};
  if(u.pathname==='/endless')result={feature:'endless',path:'/endless'+u.search+u.hash};
  else if(['/music','/music/'].includes(u.pathname))result={feature:'music',path:'/music/'+u.search+u.hash};
  else if(u.pathname.startsWith('/finances/'))result={feature:'finances',path:u.pathname.slice(9)+u.search+u.hash};
  else if(u.pathname==='/'){
   const hash=u.hash.slice(1);
   if(['finance','everyday'].includes(hash))result={feature:'finances',path:'/investments/#screen/overview'};
   const m=hash.match(/^app\/(music|endless|finances)\/(.*)$/);
   if(m){try{result={feature:m[1],path:decodeURIComponent(m[2])}}catch{return null}}
  }
  if(result){const virtual=new URL(result.path,current.origin);if(!result.path.startsWith('/')||result.path.startsWith('//')||virtual.origin!==current.origin)return null;}
  return result;
 }
 const encode=r=>'/#app/'+r.feature+'/'+encodeURIComponent(r.path);
 globalThis.HubAppRoutes={parse,encode};
})();
