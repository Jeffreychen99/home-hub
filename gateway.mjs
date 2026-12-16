import './settings.mjs';
import {readChatTimings} from './chat-timing.mjs';
import {readGuides} from './style-guides.mjs';
import {readFile} from 'node:fs/promises';
import {handleFeatureBackground} from './feature-background-assets.mjs';
import http from 'node:http';
import {fileURLToPath} from 'node:url';
async function shell(path){const r=await fetch('http://127.0.0.1:'+hubPort+path,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('Hub shell unavailable');return r.text();}
import {loadAdapters} from './integrations/registry.mjs';
const adapters=await loadAdapters();
const views=adapters.map(a=>a.view);
const timingPaths=new Set(['/api/chat/timing',...adapters.map(a=>a.timing).filter(Boolean)]);
const port=Number(process.env.GATEWAY_PORT||8788),hubPort=Number(process.env.HUB_API_PORT||8787);
const host=process.env.HUB_HOST||'localhost';
const csp=["default-src 'self'","script-src 'self'","style-src 'self'","img-src 'self' blob:","media-src 'self' blob:","connect-src 'self'","frame-src 'self'","frame-ancestors 'none'","base-uri 'none'","form-action 'self'"].map(rule=>{
 const extra=adapters.flatMap(a=>a.sources?.[rule.split(' ')[0]]||[]);
 return [rule,...new Set(extra)].join(' ');
}).join('; ');
function headers(reply){const out={...reply.headers,'content-security-policy':csp};for(const key of ['connection','transfer-encoding','content-length','content-encoding'])delete out[key];return out;}
const server=http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Content-Security-Policy',csp);
 const hostname=(req.headers.host||'').split(':')[0];if(!['127.0.0.1','localhost',host].includes(hostname)){res.writeHead(403);res.end();return;}
 const url=new URL(req.url,'http://localhost');
 try{
 if(req.method==='GET'&&timingPaths.has(url.pathname)){
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){res.writeHead(403);res.end();return;}
  // Scope timing reads to this authenticated bridge's selected conversation.
  const source=await fetch('http://127.0.0.1:'+hubPort+url.pathname.replace(/timing$/,'state'),{headers:{'x-hub-token':req.headers['x-hub-token']||''},signal:AbortSignal.timeout(8000)});
  if(!source.ok){res.writeHead(source.status);res.end();return;}
  const state=await source.json();let timings={};try{timings=await readChatTimings(state);}catch{}
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({threadId:state.threadId,timings}));return;
 }
 if(url.pathname==='/api/style-guides'){
  if(req.method!=='GET'){res.writeHead(405);res.end();return;}
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){res.writeHead(403);res.end();return;}
  try{
   let directory=new URL('./docs/design/',import.meta.url);
   try{directory=new URL(JSON.parse(await readFile(new URL('./style-guide-source.json',import.meta.url),'utf8')).directory);}catch(error){if(error.code!=='ENOENT')throw error;}
   const payload=await readGuides(directory);
   res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});res.end(JSON.stringify(payload));
  }catch{res.writeHead(503,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({error:'Style guides could not be read. Please try again.'}));}
  return;
 }
 if(await handleFeatureBackground(req,res,url))return;
 const view=views.find(v=>v.paths.includes(url.pathname)||(v.prefix&&url.pathname.startsWith(v.prefix+'/')&&req.headers['sec-fetch-dest']==='document'));
 if(req.method==='GET'&&view&&!url.searchParams.has('hub-fragment')){
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(await shell('/'));return;
 }
 if(view&&req.method==='GET'&&url.searchParams.has('hub-fragment')&&view.paths.includes(url.pathname)){
  url.searchParams.delete('hub-fragment');req.url=url.pathname+url.search;
 }
 for(const adapter of adapters){
  if(adapter.gateway && await adapter.gateway({req,res,url,headers,hubPort})!==false)return;
 }
 const requestHeaders={...req.headers};delete requestHeaders.connection;delete requestHeaders['accept-encoding'];
 const upstream=http.request({host:'127.0.0.1',port:hubPort,path:req.url,method:req.method,headers:requestHeaders},reply=>{
  res.writeHead(reply.statusCode,headers(reply));reply.pipe(res);
 });
 upstream.on('error',()=>{if(!res.headersSent)res.writeHead(502);res.end('Service unavailable')});
 upstream.setTimeout(30000,()=>upstream.destroy());req.pipe(upstream);
 }catch(error){console.error('Feature gateway:',error.message);if(!res.headersSent){res.writeHead(502,{'Content-Type':'text/plain'});res.end('Could not prepare this page. Retry from Home Hub.');}else res.destroy();}
});
if(process.argv[1]===fileURLToPath(import.meta.url))server.listen(port,'127.0.0.1',()=>console.log('Persistent Hub gateway: http://127.0.0.1:'+port));
export {server};
