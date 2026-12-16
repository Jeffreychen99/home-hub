import {readFile} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';

// Only load explicitly trusted local modules. Never discover code from a request.
const defaultConfig=fileURLToPath(new URL('../integrations.local.json',import.meta.url));
export async function loadAdapters(config=process.env.HUB_CONFIG||defaultConfig){
 let source;
 try{source=await readFile(config,'utf8')}
 catch(error){if(error.code==='ENOENT'&&config===defaultConfig)return [];throw error}
 const {adapters}=JSON.parse(source);
 if(!Array.isArray(adapters))throw Error('Expected an adapters array');
 const ids=new Set(['chat','shared','infrastructure']),paths=new Set(['/']);
 const result=[];
 for(const dir of adapters){
  const folder=resolve(dirname(config),dir);
  const manifest=JSON.parse(await readFile(resolve(folder,'view.json'),'utf8'));
  const {id,paths:routes,prefix}=manifest;
  if(!/^[a-z][a-z0-9-]*$/.test(id)||ids.has(id))throw Error('Invalid or duplicate adapter ID');
  ids.add(id);
  if(!Array.isArray(routes)||(!routes.length&&!prefix))throw Error('Adapter needs a route');
  for(const route of [...routes,...(prefix?[prefix]:[])]){
   if(!/^\/[a-z0-9-]+\/?$/.test(route)||paths.has(route))throw Error('Invalid or duplicate route');
   paths.add(route);
  }
  const {entry,infrastructure,styles,scene,preview}=manifest;
  const {title,home,script,shortcuts=[],aliases,warm,originKey,controller,events}=manifest;
  const view={id,title,paths:routes,prefix,home,script,shortcuts,aliases,warm,originKey,controller,events};
  if(typeof entry!=='string'||typeof title!=='string'||typeof home!=='string'||!/^\/(?![\\/])/.test(home))throw Error('Invalid adapter entry or home');
  const module=await import(pathToFileURL(resolve(folder,'adapter.mjs')));
  if(typeof module.create!=='function')throw Error('Missing adapter factory');
  result.push({...module,folder,entry,infrastructure,styles,scene,preview,view});
 }
 return result;
}
