/* Shared Home Hub menu drag: pointer input, including mobile implicit capture. */
(() => {
 if(window.hubMenuDragInstalled)return;window.hubMenuDragInstalled=true;
 const capture=document.body;
 let drag=null,suppressClick=false;
 const home=()=>capture.dataset.activeView==='home';
 const clamp=value=>Math.max(-1,Math.min(1,value));
 const move=(x,y)=>HubMelee.setPointer(clamp(x),clamp(y));
 function reset(){
  const previous=drag;drag=null;
  capture.classList.remove('menu-dragging');move(0,0);
  if(previous&&capture.hasPointerCapture(previous.id))capture.releasePointerCapture(previous.id);
 }
 document.addEventListener('pointerdown',event=>{
  if(drag||event.isPrimary===false||
     (event.pointerType!=='touch'&&event.button!==0)||
     (event.composedPath?.()[0]||event.target).closest?.('input,textarea,select,button,summary,[contenteditable=true],[role=button],[role=slider],.portfolio-chart,.business-explorer,audio,video'))return;
  suppressClick=false;drag={id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
 });
 document.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
  if(!drag.moved&&Math.hypot(dx,dy)<7)return;
  // Feature pages reserve vertical touch gestures for their lists and forms.
  if(!drag.moved&&!home()&&event.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)){reset();return;}
  drag.moved=true;capture.classList.add('menu-dragging');
  // A touch starts with implicit capture on its original target. Transferring it
  // emits lostpointercapture there; only loss from our owner cancels the drag.
  if(!capture.hasPointerCapture(event.pointerId))capture.setPointerCapture(event.pointerId);
  if(event.pointerType==='touch'&&event.cancelable)event.preventDefault();
  move(dx/Math.min(230,innerWidth*.5),dy/Math.min(200,innerHeight*.35));
 },{passive:false});
 document.addEventListener('pointerup',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  suppressClick=drag.moved;reset();
 });
 document.addEventListener('pointercancel',event=>{if(drag?.id===event.pointerId)reset();});
 document.addEventListener('lostpointercapture',event=>{
  if(event.target===capture&&drag?.id===event.pointerId)reset();
 });
 document.addEventListener('click',event=>{
  if(suppressClick&&event.detail!==0){event.preventDefault();event.stopImmediatePropagation();suppressClick=false;}
 },true);
 document.addEventListener('dragstart',event=>{if(drag)event.preventDefault();});
 window.addEventListener('blur',reset);window.addEventListener('hashchange',reset);
})();
