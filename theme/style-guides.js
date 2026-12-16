/* Rules displays the authoritative Markdown; no duplicate summaries. */
(()=>{
 const host=document.getElementById('style-guide-documents'),status=document.getElementById('style-guide-status');if(!host)return;
 let revision='',pending=false,timer;
 const visible=()=>!document.hidden&&location.hash==='#style/rules';
 function markdown(source){
  const body=document.createElement('div');body.className='style-guide-body';let code=null;
  for(const line of source.split('\n')){
   if(line.startsWith('```')){if(code)code=null;else{code=document.createElement('pre');body.append(code);}continue;}
   if(code){code.textContent+=line+'\n';continue;}
   if(!line.trim())continue;
   const heading=line.match(/^(#{1,6})\s+(.+)$/),node=document.createElement(heading?'h'+Math.min(6,heading[1].length+2):'p');
   node.textContent=heading?heading[2]:line;body.append(node);
  }
  return body;
 }
 async function refresh(){
  if(!visible()||pending)return;pending=true;
  try{
   const response=await fetch('/api/style-guides',{cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.ok)throw Error();
   const data=await response.json();
   if(data.revision!==revision){
    for(const guide of data.guides){
     let details=[...host.children].find(node=>node.dataset.guide===guide.name);
     if(!details){details=document.createElement('details');details.dataset.guide=guide.name;const title=document.createElement('summary');title.textContent=guide.name;details.append(title);host.append(details);}
     if(details.dataset.source!==guide.markdown){details.querySelector('.style-guide-body')?.remove();details.append(markdown(guide.markdown));details.dataset.source=guide.markdown;}
    }
    revision=data.revision;
   }
   status.textContent='Up to date · checks for changes every 15 seconds while open';
  }catch{status.textContent=revision?'Could not check for updates. Showing the last loaded guides.':'Could not load the guides. Retrying while this page is open.';}
  finally{pending=false;}
 }
 function sync(){clearInterval(timer);if(visible()){refresh();timer=setInterval(refresh,15000);}}
 window.addEventListener('hashchange',sync);document.addEventListener('visibilitychange',sync);window.addEventListener('focus',refresh);sync();
})();
