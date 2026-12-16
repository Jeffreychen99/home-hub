/* Reveal one settled presentation, including Home's visible native artwork. */
(()=>{
 if(window.HubUIReady)return;
 let revealed=false,fontsReady=false,homeTimer=0,queued=false;
 const root=document.documentElement,body=document.body;
 root.setAttribute('data-ui-controller','');
 function fallback(){
  body.dataset.meleePresentation='fallback';body.dataset.homePresentation='fallback';
  body.classList.remove('melee-native-controls','melee-native-frame','melee-background-ready');
  document.querySelectorAll('.native-art-ready').forEach(e=>e.classList.remove('native-art-ready'));
  window.dispatchEvent(new Event('hub:presentation-fallback'));
 }
 function reveal(){if(revealed)return;revealed=true;clearTimeout(failsafe);root.setAttribute('data-ui-ready','');}
 const home=()=>body.dataset.activeView==='home';
 function homeReady(){
  if(body.dataset.meleePresentation==='fallback'||body.dataset.meleeBackground==='fallback')return true;
  if(body.dataset.meleeBackground!=='ready'||!body.classList.contains('melee-native-frame'))return false;
  if(body.dataset.meleeButtons==='fallback')return true;
  if(body.dataset.meleeButtons!=='ready')return false;
  return [...document.querySelectorAll('.feature-card')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.bottom>0&&r.top<innerHeight;}).every(e=>e.classList.contains('native-art-ready'));
 }
 function deadline(){if(home()&&!homeReady())fallback();reveal();}
 const failsafe=setTimeout(deadline,2500);
 const laidOut=()=>!document.querySelector('#app-content')||!!document.querySelector('.finance-body')||document.querySelector('.navigation-status')?.dataset.state==='error';
 function settle(){
  if(!home()&&homeTimer){clearTimeout(homeTimer);homeTimer=0;}
  if(home()&&!body.dataset.homePresentation){
   if(!homeTimer)homeTimer=setTimeout(()=>{if(home()&&!homeReady())fallback();settle();},2500);
   if(!homeReady())return;
  }
  if(!fontsReady||!laidOut()||queued)return;
  if(revealed&&(!home()||body.dataset.homePresentation))return;
  queued=true;window.HubScenes?.refresh();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   queued=false;if(home()&&!homeReady())return;
   if(home()){body.dataset.homePresentation=body.dataset.meleePresentation==='fallback'||body.dataset.meleeBackground==='fallback'?'fallback':'native';clearTimeout(homeTimer);}
   reveal();
  }));
 }
 const fonts=document.fonts;
 const loaded=fonts?Promise.allSettled([fonts.load('20px MeleeMenu'),fonts.load('16px MeleeSIS')]).then(()=>fonts.ready):Promise.resolve();
 loaded.then(()=>{fontsReady=true;settle();},()=>{fontsReady=true;settle();});
 new MutationObserver(settle).observe(body,{subtree:true,attributes:true,attributeFilter:['class','data-active-view','data-melee-background','data-melee-buttons']});
 window.addEventListener('finance:page-ready',settle);window.addEventListener('hashchange',settle);
 window.addEventListener('pageshow',event=>{if(event.persisted){settle();if(!home()||homeReady())reveal();}});
 window.HubUIReady={settle};
})();
