/* Shared message composers grow with drafts, then scroll within a bounded height. */
(()=>{
 if(window.HubComposer)return;
 const selector='#chat-input,.llm-form textarea,.chat-prompt textarea';
 const widths=new WeakMap();let queued=false;
 function resize(input){
  if(!input?.isConnected||!input.getClientRects().length)return;
  const style=getComputedStyle(input),border=parseFloat(style.borderTopWidth)+parseFloat(style.borderBottomWidth);
  const minimum=parseFloat(style.minHeight)||64;
  const viewport=window.visualViewport?.height||window.innerHeight;
  const maximum=Math.max(minimum,Math.min(280,viewport*.32));
  const messages=document.getElementById('chat-messages');
  const pinned=messages&&messages.scrollHeight-messages.scrollTop-messages.clientHeight<100;
  const oldHeight=input.style.height;
  input.style.height='0px';
  const natural=input.scrollHeight+border;
  const height=Math.max(minimum,Math.min(maximum,natural));
  input.style.height=height+'px';input.style.overflowY=natural>height+1?'auto':'hidden';
  if(pinned&&oldHeight!==input.style.height)messages.scrollTop=messages.scrollHeight;
 }
 const observer=new ResizeObserver(entries=>{for(const {target,contentRect}of entries){if(widths.get(target)!==contentRect.width){widths.set(target,contentRect.width);resize(target);}}});
 const seen=new WeakSet();
 function refresh(){queued=false;for(const input of document.querySelectorAll(selector)){if(!seen.has(input)){seen.add(input);observer.observe(input);}resize(input);}}
 function schedule(){if(!queued){queued=true;requestAnimationFrame(refresh);}}
 document.addEventListener('input',e=>{if(e.target.matches(selector))resize(e.target);});
 document.addEventListener('reset',schedule);
 window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);
 window.addEventListener('hub:scene',schedule);window.addEventListener('hashchange',schedule);
 document.fonts?.ready.then(schedule);
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'||[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches(selector)||n.querySelector(selector)))))schedule();}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 window.HubComposer={resize};refresh();
})();
