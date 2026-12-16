import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {Music,Endless,musicText,spectatorPort,sameOrigin} from './projects.mjs';
import {ChatBridge} from './chat.mjs';

test('spectator is selected only from the named checkout and is ambiguous-safe',()=>{
 const root='/projects/endless-apple';const process=p=>`dotnet ${root}/tools/playtest/host/bin/Debug/net8.0/Endless.Probe.dll --spectator ${p} --session-minutes 0`;
 assert.equal(spectatorPort(process(8123),root),8123);
 assert.equal(spectatorPort(process(8123)+'\n'+process(8124),root),null);
 assert.equal(spectatorPort('other-app --spectator 8123',root),null);
 assert.equal(spectatorPort(process(8123),'/unrelated'),null);
});
test('launcher validates configured targets and maps before spawning',async()=>{
 const eo=new Endless('/projects/home-hub');eo.catalog=async()=>({farm:[{id:'53:123',name:'Test',maps:[{id:53}]}],mine:[]});
 let args;eo.launch=(kind,target,argv)=>{args=argv;return {started:true};};
 await assert.rejects(()=>eo.start('shell','anything',53));
 await assert.rejects(()=>eo.start('farm',';rm something',53));
 await assert.rejects(()=>eo.start('farm','53:123','53;echo test'));
 await eo.start('farm','53:123','53');assert.equal(args.at(-1),'53');assert.equal(args.at(-3),'53:123');
 eo.job={status:'running'};await assert.rejects(()=>eo.start('farm','53:123',53),/Stop/);
});
test('Hall hunts use owned Magician Hats by default without enabling purchases',async()=>{
 const eo=new Endless('/projects/home-hub');
 eo.catalog=async()=>({farm:[{id:'666:888',name:'Puppet Master',maps:[{id:666}]}],mine:[{id:'ore',maps:[{id:666}]}]});
 eo.launch=(kind,target,args)=>args;
 assert.equal((await eo.start('farm','666:888','666',false)).at(-1),'666');
 const args=await eo.start('farm','666:888','666');
 assert.deepEqual(args.slice(2),['--monster','666:888','--map','666','--use-hall-hats']);
 await assert.rejects(()=>eo.start('farm','666:888','666','true'),/Hall of Pain/);
 await assert.rejects(()=>eo.start('mine','ore','666',true),/Hall of Pain/);
});
test('game chat has isolated history and workspace',()=>{
 const chat=new ChatBridge('/projects/home-hub');const game=new ChatBridge('/projects/home-hub',{workspace:'/projects/endless-apple',fileName:'endless-chat.json'});
 assert.notEqual(chat.file,game.file);assert.equal(game.cwd,'/projects/endless-apple');
});
test('music prefix transforms preserve token and media links',()=>{
 assert.equal(musicText('fetch("/api/jobs/" + id);const media="/media/";','text/javascript'),'fetch("/music/api/jobs/" + id);const media="/music/media/";');
 assert.match(musicText('<script src="/app.js"></script><a href="/">Home</a>','text/html'),/\/music\/app.js/);
 assert.equal(sameOrigin({headers:{host:'hub.test',origin:'https://evil.test'}}),false);
 assert.equal(sameOrigin({headers:{host:'hub.test',origin:'null'}}),false);
});
test('music proxy preserves POST and byte ranges, blocks foreign origins',async()=>{
 const upstream=http.createServer((req,res)=>{
  if(req.url==='/?job=resume'){res.writeHead(200,{'Content-Type':'text/html'});res.end('<main>Resume editor</main>');}
  else if(req.url==='/app.js'){res.writeHead(200,{'Content-Type':'text/javascript'});res.end('fetch("/api/jobs/1")');}
  else if(req.url==='/media/1/preview.mp3?token=test'){assert.equal(req.headers.range,'bytes=1-3');res.writeHead(206,{'Content-Type':'audio/mpeg','Content-Range':'bytes 1-3/4'});res.end('bcd');}
  else{assert.equal(req.method,'POST');assert.equal(req.headers.origin,'http://127.0.0.1:'+upstream.address().port);let body='';req.on('data',c=>body+=c);req.on('end',()=>{res.writeHead(202,{'Content-Type':'application/json'});res.end(body);});}
 });await new Promise(r=>upstream.listen(0,'127.0.0.1',r));
 const music=new Music('/tmp');music.ready=async()=>upstream.address().port;
 const proxy=http.createServer((req,res)=>music.handle(req,res,new URL(req.url,'http://localhost')));await new Promise(r=>proxy.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+proxy.address().port;
 try{
  assert.equal(await (await fetch(base+'/music/?job=resume')).text(),'<main>Resume editor</main>');
  assert.equal((await fetch(base+'/music/private-file?job=resume')).status,404);
  assert.equal(await (await fetch(base+'/music/app.js')).text(),'fetch("/music/api/jobs/1")');
  const range=await fetch(base+'/music/media/1/preview.mp3?token=test',{headers:{Range:'bytes=1-3'}});assert.equal(range.status,206);assert.equal(await range.text(),'bcd');
  const post=await fetch(base+'/music/api/render',{method:'POST',headers:{Origin:base,'Content-Type':'application/json'},body:'{"preview":true}'});assert.equal(post.status,202);assert.deepEqual(await post.json(),{preview:true});
  assert.equal((await fetch(base+'/music/api/render',{method:'POST',headers:{Origin:'https://evil.test'}})).status,403);
 }finally{proxy.closeAllConnections();upstream.closeAllConnections();await Promise.all([new Promise(r=>proxy.close(r)),new Promise(r=>upstream.close(r))]);}
});

test('slow stats keep an existing playtest reconnecting, only absent process is inactive',async(t)=>{
 const eo=new Endless('/projects/home-hub');eo.port=async()=>8123;
 t.mock.method(globalThis,'fetch',async()=>{throw new Error('Stats timed out');});
 let status=await eo.status();assert.equal(status.viewer,true);assert.equal(status.state,'reconnecting');assert.equal(status.stats,null);
 eo.port=async()=>null;
 status=await eo.status();assert.equal(status.viewer,false);assert.equal(status.state,'inactive');
 eo.discoveryUncertain=true;
 status=await eo.status();assert.equal(status.state,'reconnecting');
});

test('a failed spectator frame body returns one error and the next frame succeeds',async(t)=>{
 const eo=new Endless('/projects/home-hub');eo.port=async()=>8123;
 const request={method:'GET',headers:{'x-hub-token':'test'}};
 const url=new URL('http://127.0.0.1/api/endless/frame');
 let fail=true;
 t.mock.method(globalThis,'fetch',async()=>({
  ok:true,headers:new Headers({'content-type':'image/png'}),
  async arrayBuffer(){if(fail)throw Error('Frame transfer interrupted');return Uint8Array.of(137,80,78,71).buffer;}
 }));
 for(const expected of [400,200]){
  let status,body;
  const response={writeHead(code){assert.equal(status,undefined);status=code;this.headersSent=true;},end(value){body=value;}};
  assert.equal(await eo.handle(request,response,url,'test'),true);
  assert.equal(status,expected);
  if(fail)assert.equal(JSON.parse(body).error,'Frame transfer interrupted');
  else assert.deepEqual(body,Buffer.from([137,80,78,71]));
  fail=false;
 }
});
