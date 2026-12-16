/* Character/Stage-style BACK is the only shared return control. */
(()=>{
 if(window.hubBackNavigation)return;window.hubBackNavigation=true;
 let link,host,queued=false;
 const sources=()=>[...document.querySelectorAll('body>header a.brand,.topbar a.brand,.app-tabs>.hub-return,.codex-toolbar>a[aria-label="Home Hub main menu"]')];
 function sync(){
  queued=false;if(document.body.dataset.activeView==='app'){link?.remove();host?.classList.remove('hub-has-back');host=null;return;}const scene=window.HubScenes?.resolve();if(!scene?.root)return;
  const originals=sources();for(const source of originals)source.classList.add('hub-back-source');
  if(scene.kind==='home'){link?.remove();host?.classList.remove('hub-has-back');host=null;return;}
  const codex=document.body.dataset.activeView==='codex';
  const next=codex?document.querySelector('.codex-toolbar'):(scene.root.querySelector(':scope>.finance-shell-header')||scene.root);
  const source=(codex?originals.find(e=>e.closest('.codex-toolbar')):null)||originals[0];if(!next||!source)return;
  if(!link){link=document.createElement('a');link.id='hub-back';link.className='melee-back';link.setAttribute('aria-label','Back to main menu');
   link.innerHTML='<svg class="melee-back-art" viewBox="0 0 140 48" preserveAspectRatio="none" aria-hidden="true"><path class="back-edge" d="M36 2H140V46H3Z"/><path class="back-face" d="M38 5H140V43H9Z"/><path class="back-chevron" d="M29 5H35L7 43H1Z"/></svg><span>BACK</span>';
  }
  link.href=source.href;
  if(host!==next){host?.classList.remove('hub-has-back');host=next;host.classList.add('hub-has-back');host.append(link);}
  else if(link.parentElement!==host)host.append(link);
 }
 const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(sync);}};
 window.addEventListener('hub:scene',schedule);window.addEventListener('hashchange',schedule);window.addEventListener('finance:page-ready',schedule);sync();
})();
