import './settings.mjs';
import {FinanceService} from './finance-service.mjs';
import {readActiveTelemetry} from './telemetry.mjs';
import {readChatTimings} from './chat-timing.mjs';
import {AuctionAccess} from './auction-access.mjs';
import {readGuides} from './style-guides.mjs';
import {readFile} from 'node:fs/promises';
import {handleFeatureBackground} from './feature-background-assets.mjs';
import http from 'node:http';
import {handleItemIcon} from './item-icons.mjs';
import {randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
async function shell(path){const r=await fetch('http://127.0.0.1:'+hubPort+path,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error('Hub shell unavailable');return r.text();}
const port=Number(process.env.GATEWAY_PORT||8788),hubPort=Number(process.env.HUB_API_PORT||8787),financePort=Number(process.env.FINANCE_INTERNAL_PORT||8766);
const host=process.env.HUB_HOST||'localhost';
const csp="default-src 'self'; script-src 'self' https://cdn.plaid.com; style-src 'self'; img-src 'self' blob: https://i.ytimg.com; media-src 'self' blob:; connect-src 'self'; frame-src https://www.youtube.com https://cdn.plaid.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'";
const auctionAccess=new AuctionAccess();
const financeService=new FinanceService(financePort);
const snapshots=new Map();let snapshotBytes=0;
function prune(){for(const [id,s]of snapshots)if(Date.now()-s.time>60000||snapshots.size>12||snapshotBytes>8*1024*1024){snapshots.delete(id);snapshotBytes-=Buffer.byteLength(s.html);}}
export function scripts(html){return [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)].filter(m=>!(/type=["'](?!text\/javascript)/i.test(m[1]))).map(m=>({src:m[1].match(/src=["']([^"']+)["']/i)?.[1]?.replaceAll('&amp;','&'),code:m[2]})).filter(s=>!s.src?.includes('/tabs.js')&&!s.src?.includes('melee-background.js'));}
async function bundle(snapshot,id,req){const rows=await Promise.all(scripts(snapshot.html).map(async s=>{if(!s.src)return s.code;const u=new URL(s.src,'http://127.0.0.1:'+financePort);if(u.hostname!=='127.0.0.1'||Number(u.port)!==financePort||!u.pathname.startsWith('/static/'))throw Error('Unsupported page script');const r=await fetch(u,{headers:{cookie:req.headers.cookie||''}});if(!r.ok)throw Error('Page code unavailable');return r.text();}));return 'window.HubFeatures.receivePage('+JSON.stringify(id)+',['+rows.map(code=>'function(document,window,fetch,location,history,Finance,setInterval,setTimeout,requestAnimationFrame,MutationObserver,ResizeObserver,IntersectionObserver){\n'+code+'\n}').join(',')+']);';}
function headers(reply){const out={...reply.headers,'content-security-policy':csp};for(const key of ['connection','transfer-encoding','content-length','content-encoding'])delete out[key];return out;}
const server=http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Content-Security-Policy',csp);
 const hostname=(req.headers.host||'').split(':')[0];if(!['127.0.0.1','localhost',host].includes(hostname)){res.writeHead(403);res.end();return;}
 const url=new URL(req.url,'http://localhost');
 try{
 if(req.method==='GET'&&/^\/api\/(?:eo-chat|chat)\/timing$/.test(url.pathname)){
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){res.writeHead(403);res.end();return;}
  // Scope timing reads to this authenticated bridge's selected conversation.
  const source=await fetch('http://127.0.0.1:'+hubPort+url.pathname.replace(/timing$/,'state'),{headers:{'x-hub-token':req.headers['x-hub-token']||''},signal:AbortSignal.timeout(8000)});
  if(!source.ok){res.writeHead(source.status);res.end();return;}
  const state=await source.json();let timings={};try{timings=await readChatTimings(state);}catch{}
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({threadId:state.threadId,timings}));return;
 }
 if(req.method==='GET'&&url.pathname==='/api/endless/status'){
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){res.writeHead(403);res.end();return;}
  const source=await fetch('http://127.0.0.1:'+hubPort+url.pathname,{headers:{'x-hub-token':req.headers['x-hub-token']||''},signal:AbortSignal.timeout(10000)});
  if(!source.ok){res.writeHead(source.status);res.end();return;}
  const state=await source.json();
  if(state.viewer&&state.telemetry&&!Object.hasOwn(state.telemetry,'deaths')){
   try{const live=await readActiveTelemetry(auctionAccess.project,await auctionAccess.processes());
    if(live){state.telemetry.deaths=live.deaths;state.telemetry.reconnects=live.reconnects;}
   }catch{}
  }
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(state));return;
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
 if(await handleItemIcon(req,res,url))return;
 if(url.pathname==='/api/endless/playtest/start'&&req.method==='POST'){
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){res.writeHead(403);res.end();return;}
  const auth=await fetch('http://127.0.0.1:'+hubPort+'/api/endless/catalog',{headers:{'x-hub-token':req.headers['x-hub-token']||''},signal:AbortSignal.timeout(8000)});
  if(!auth.ok){res.writeHead(auth.status);res.end();return;}
  let size=0;for await(const chunk of req){size+=chunk.length;if(size>32768)throw Error('Request too large');}
  const started=await auctionAccess.ready();
  res.writeHead(started?202:409,{'Content-Type':'application/json','Cache-Control':'no-store'});
  res.end(JSON.stringify(started?{started:true}:{error:'A playtest is already running or could not connect. Existing sessions were preserved.'}));return;
 }
 if(url.pathname==='/api/endless/auction'&&['GET','POST'].includes(req.method)){
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){res.writeHead(403);res.end();return;}
  // Keep the existing API's token authority; this frontend never invents an auth bypass.
  const auth=await fetch('http://127.0.0.1:'+hubPort+'/api/endless/catalog',{headers:{'x-hub-token':req.headers['x-hub-token']||''},signal:AbortSignal.timeout(8000)});
  if(!auth.ok){res.writeHead(auth.status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({error:'Reload the hub to reconnect.'}));return;}
  let data;if(req.method==='POST'){let raw='';for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>32768)throw Error('Request too large');}try{data=JSON.parse(raw);if(!data||typeof data!=='object')throw Error();}catch{res.writeHead(400);res.end();return;}}
  const result=await auctionAccess.request(data);res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(result));return;
 }

 if(url.pathname==='/finances/_bundle'){
  if(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host){res.writeHead(403);res.end();return;}
  prune();const id=url.searchParams.get('id'),snapshot=snapshots.get(id);if(!snapshot){res.writeHead(410);res.end('Page preparation expired');return;}
  const code=await bundle(snapshot,id,req);res.writeHead(200,{'Content-Type':'text/javascript; charset=utf-8','Cache-Control':'no-store'});res.end(code);return;
 }
 if(req.method==='GET'&&(['/endless','/music/','/music'].includes(url.pathname)||url.pathname.startsWith('/finances/')&&req.headers['sec-fetch-dest']==='document')&&!url.searchParams.has('hub-fragment')){
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(await shell('/'));return;
 }
 if(req.method==='GET'&&url.pathname==='/endless'&&url.searchParams.has('hub-fragment')){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});res.end(await shell('/endless'));return;}
 const finance=url.pathname.startsWith('/finances/');
 if(finance&&(req.headers['sec-fetch-site']==='cross-site'||req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)){res.writeHead(403);res.end();return;}
 if(finance)await financeService.ensure();
 const target=finance?url.pathname.slice('/finances'.length)+url.search:req.url;
 const requestHeaders={...req.headers};delete requestHeaders.connection;delete requestHeaders['accept-encoding'];
 if(finance){requestHeaders.host='127.0.0.1:'+financePort;delete requestHeaders['x-hub-token'];if(requestHeaders.origin)requestHeaders.origin='http://127.0.0.1:'+financePort;if(requestHeaders.referer)requestHeaders.referer='http://127.0.0.1:'+financePort+'/';}
 const upstream=http.request({host:'127.0.0.1',port:finance?financePort:hubPort,path:target,method:req.method,headers:requestHeaders},reply=>{
  const out=headers(reply);if(finance){out['cache-control']='no-store';if(out.location){const destination=new URL(out.location,'http://127.0.0.1:'+financePort);if(destination.hostname==='127.0.0.1'&&Number(destination.port)===financePort)out.location='/finances'+destination.pathname+destination.search+destination.hash;}if(out['set-cookie'])out['set-cookie']=out['set-cookie'].map(c=>c.replace(/Path=\//i,'Path=/finances/'));}
  if(finance&&String(reply.headers['content-type']).includes('text/html')){
   const chunks=[];let length=0;reply.on('data',c=>{length+=c.length;if(length>2*1024*1024){reply.destroy();res.destroy();return;}chunks.push(c)});reply.on('end',()=>{const html=Buffer.concat(chunks).toString(),id=randomBytes(18).toString('hex');snapshots.set(id,{html,time:Date.now()});snapshotBytes+=Buffer.byteLength(html);prune();out['x-hub-view']=id;res.writeHead(reply.statusCode,out);res.end(html);});
  }else{res.writeHead(reply.statusCode,out);reply.pipe(res);}
 });upstream.on('error',()=>{if(finance)financeService.invalidate();if(!res.headersSent){res.writeHead(502,{'Content-Type':'application/json'});res.end(JSON.stringify({error:'Feature service is unavailable. Your existing session is preserved.'}));}else res.destroy();});upstream.setTimeout(30000,()=>upstream.destroy());req.pipe(upstream);
 }catch(error){console.error('Feature gateway:',error.message);if(!res.headersSent){res.writeHead(502,{'Content-Type':'text/plain'});res.end('Could not prepare this page. Retry from Home Hub.');}else res.destroy();}
});
if(process.argv[1]===fileURLToPath(import.meta.url))server.listen(port,'127.0.0.1',()=>console.log('Persistent Hub gateway: http://127.0.0.1:'+port));
export {server};
