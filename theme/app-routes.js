/* Use only registered paths. Query strings and section state travel together. */
(()=>{
 function parse(value,{base,views=hubViews,origins={}}={}){
  const u=new URL(value,base),current=new URL(base);
  const full=u.pathname+u.search+u.hash;
  if(u.origin!==current.origin){
   const v=views.find(v=>v.originKey&&origins[v.id]===u.origin);
   return v?checked(v,full):null;
  }
  if(u.pathname==='/'){
   const hash=u.hash.slice(1);
   const alias=views.find(v=>v.aliases?.includes(hash));
   if(alias)return checked(alias,alias.home);
   const match=hash.match(/^app\/([a-z0-9-]+)\/(.*)$/);
   if(!match)return null;
   const v=views.find(v=>v.id===match[1]);
   try{return checked(v,decodeURIComponent(match[2]))}catch{return null}
  }
  for(const v of views){
   if(v.prefix&&u.pathname.startsWith(v.prefix+'/'))return checked(v,full.slice(v.prefix.length));
   if(v.paths.includes(u.pathname))return checked(v,v.home.split('#')[0]+u.search+u.hash);
  }
  return null;
  function checked(v,path){
   if(!v||!path.startsWith('/')||path.startsWith('//')||new URL(path,current.origin).origin!==current.origin)return null;
   return {feature:v.id,path};
  }
 }
 const encode=r=>'/#app/'+r.feature+'/'+encodeURIComponent(r.path);
 globalThis.HubAppRoutes={parse,encode};
})();
