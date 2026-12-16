import './settings.mjs';
import {handleFeatureBackground} from './feature-background-assets.mjs';
import http from 'node:http';
import {handleItemIcon} from './item-icons.mjs';
import {Music,Endless} from './projects.mjs';
import {ChatBridge,handleChat} from './chat.mjs';
import {EO_PLAYTEST_INSTRUCTIONS} from './eo-scope.mjs';
import {readFinance} from './finance.mjs';
import os from 'node:os';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {randomUUID,randomBytes} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
await mkdir(root+'data',{recursive:true});
const token=randomBytes(32).toString('hex');
const chat=new ChatBridge(root);
const music=new Music(root),endless=new Endless(root);
const eoChat=new ChatBridge(root,{workspace:endless.project,fileName:'endless-chat.json',developerInstructions:EO_PLAYTEST_INSTRUCTIONS,unattendedPlaytest:true});
endless.beforeStop=()=>eoChat.stop();
for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>{chat.close();eoChat.close();music.close();server.close();setTimeout(()=>process.exit(0),300).unref();});
let jobs=[];
try {jobs=JSON.parse(await readFile(root+'data/jobs.json','utf8'));} catch(e) {if(e.code!=='ENOENT') throw e;}
const port=Number(process.env.PORT||8787);
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webmanifest':'application/manifest+json','.ttf':'font/ttf','.dat':'application/octet-stream','.png':'image/png','.m4a':'audio/mp4'};
const files={'/melee-assets/character-tray.png':'melee-assets/character-tray.png','/melee-assets/stage-light.png':'melee-assets/stage-light.png','/melee-assets/stage-frame.png':'melee-assets/stage-frame.png','/melee-assets/stage-tile.png':'melee-assets/stage-tile.png','/melee-assets/menu-music.m4a':'melee-assets/menu-music.m4a','/melee-assets/frame.png':'melee-assets/frame.png','/melee-assets/menu-lettering.ttf':'melee-assets/menu-lettering.ttf','/melee-assets/sis-lettering.ttf':'melee-assets/sis-lettering.ttf','/melee-assets/ring.png':'melee-assets/ring.png','/melee-background.js':'melee-background.js','/melee-assets/menu.dat':'melee-assets/menu.dat','/':'index.html','/app.js':'app.js','/style.css':'style.css','/icon.svg':'icon.svg','/manifest.webmanifest':'manifest.webmanifest','/finance.js':'finance.js','/chat.js':'chat.js','/endless':'endless.html','/endless.js':'endless.js'};
const server=http.createServer(async(req,res)=>{
 const send=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(value));};
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
 const host=(req.headers.host||'').split(':')[0];
 const allowed=['127.0.0.1','localhost',process.env.HUB_HOST].filter(Boolean);
 if(!allowed.includes(host))return send(403,{error:'Host not configured'});
 try{
  const url=new URL(req.url,'http://localhost');
  if(await handleFeatureBackground(req,res,url))return;
 if(await handleItemIcon(req,res,url))return;
  if(await music.handle(req,res,url))return;
  if(await endless.handle(req,res,url,token))return;
  if(await handleChat(req,res,url,eoChat,token,'/api/eo-chat/'))return;
  if(await handleChat(req,res,url,chat,token))return;
  if(req.method==='GET'&&url.pathname==='/api/finance'){
   const month=url.searchParams.get('month')||'';
   if(month&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(month))return send(400,{error:'Choose a valid month.'});
   try{return send(200,await readFinance(root,month));}
   catch{return send(503,{error:'Finance data is unavailable. Check the tracker setup on your Mac, then retry.'});}
  }
  if(req.method==='GET'&&req.url==='/api/status')return send(200,{token,financeURL:process.env.FINANCE_URL||'http://127.0.0.1:8766',hostname:os.hostname(),platform:os.platform(),uptime:os.uptime(),memoryTotal:os.totalmem(),memoryFree:os.freemem(),jobs});
  if(req.method==='POST'&&req.url==='/api/jobs/diagnostics'){
   if(req.headers['x-hub-token']!==token)return send(403,{error:'Refresh the page before running a task'});
   const job={id:randomUUID(),name:'System check',startedAt:new Date().toISOString(),status:'completed',output:`Host: ${os.hostname()}\nSystem: ${os.type()} ${os.release()}\nUptime: ${Math.floor(os.uptime()/3600)} hours\nMemory: ${(os.totalmem()/2**30).toFixed(1)} GB total\nHome Hub is responding. This request reached the computer successfully.`};
   jobs=[job,...jobs].slice(0,50);await writeFile(root+'data/jobs.json',JSON.stringify(jobs,null,2));return send(201,job);
  }
  if(req.method==='GET'&&files[req.url]){
   const name=files[req.url];const ext=name.slice(name.lastIndexOf('.'));
   const asset=await readFile(root+'public/'+name);
   res.writeHead(200,{'Content-Type':types[ext],'Cache-Control':'no-cache'});return res.end(asset);
  }
  send(404,{error:'Not found'});
 }catch(e){
  console.error(e);
  if(res.destroyed||res.writableEnded)return;
  if(res.headersSent)res.destroy();
  else send(500,{error:'The request could not be completed'});
 }
});
server.listen(port,'127.0.0.1',()=>console.log(`Home Hub: http://127.0.0.1:${port}`));
