import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('..',import.meta.url));
const read=(name,dir=root)=>readFile(resolve(dir,name),'utf8');
async function theme(name){
 try{return await read('theme/'+name+'.js')}
 catch(error){
  if(error.code==='ENOENT'&&['scene-tracks','melee-start-assets'].includes(name))return '';
  throw error;
 }
}
const join=async names=>(await Promise.all(names.map(theme))).join('\n;\n');
function factory(id,code,controller='controller'){
 if(!/^[A-Za-z_$][\w$]*$/.test(controller))throw Error('Invalid controller binding');
 return '\nwindow.HubFeatures.register('+JSON.stringify(id)+',function(document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,'+controller+',MutationObserver,ResizeObserver,IntersectionObserver){\n'+code+'\n});\n';
}
export async function compose(adapters){
 const views=adapters.map(a=>a.view);
 const markup=await read('core/shell.html');
 const cards=await Promise.all(adapters.map(a=>read('card.html',a.folder)));
 const previews=await Promise.all(adapters.map(a=>a.preview?read(a.preview,a.folder):'<g/>'));
 const html=markup.replace('<!-- integrations -->',()=>cards.join('\n')).replace('<!-- previews -->',()=>previews.join(''));
 const css=[await read('core/compiled.css')];
 const features=[];
 for(const a of adapters){
  if(a.styles)css.push(await read(a.styles,a.folder));
  const init=await Promise.all([a.infrastructure,a.scene].filter(Boolean).map(file=>read(file,a.folder)));
  const source=await read(a.entry,a.folder);
  const code=source.replace(/^\/\* Shared Home Hub labels:[\s\S]*?End shared Home Hub labels \*\//,'').split('/* Shared Home Hub motion:')[0].split('/* Shared Home Hub controls:')[0];
  init.push(a.transform?await a.transform(code):code);
  features.push(factory(a.view.id,init.join('\n;\n'),a.view.controller));
 }
 const common=await join(['feature-scenes','controls','back-navigation','composer','transitions','playtest-start']);
 const infrastructure=await theme('family-navigation');
 const js=[
  'const hubViews='+JSON.stringify(views)+';',
  await theme('control-labels'),await read('core/menu.js'),
  await join(['style-guides','motion','menu-drag']),infrastructure,
  await join(['feature-scenes','scene-tracks','controls','back-navigation','composer','transitions','readiness','melee-start-assets','playtest-start','app-routes','persistent-app']),
  factory('infrastructure',infrastructure),factory('shared',common),...features,
  factory('chat',await read('public/chat.js'))
 ].join('\n;\n');
 return {'index.html':html,'app.js':js,'style.css':css.join('\n')};
}
