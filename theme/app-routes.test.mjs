import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({URL});vm.runInContext(readFileSync(new URL('./app-routes.js',import.meta.url),'utf8'),context);
const routes=context.HubAppRoutes,options={base:'https://hub.example/',origins:{reports:'https://finance.example:8443'},views:[{id:'player',paths:['/player','/player/'],home:'/player/'},{id:'viewer',paths:['/viewer'],home:'/viewer'},{id:'reports',paths:[],prefix:'/reports',aliases:['report'],home:'/investments/#screen/overview',originKey:'url'}]};
const plain=v=>v&&JSON.parse(JSON.stringify(v));
test('feature URLs preserve query and section state through one-document route encoding',()=>{
 for(const [feature,path] of [['player','/player/?job=abc#editor'],['viewer','/viewer#tasks'],['reports','/?month=2026-10#screen/spending-overview'],['reports','/investments/#screen/overview']]){
  const expected={feature,path};assert.deepEqual(plain(routes.parse(routes.encode(expected),options)),expected);
 }
});
test('legacy entrypoints and Report default normalize to persistent destinations',()=>{
 assert.deepEqual(plain(routes.parse('/player/#discover',options)),{feature:'player',path:'/player/#discover'});
 assert.deepEqual(plain(routes.parse('/viewer#codex',options)),{feature:'viewer',path:'/viewer#codex'});
 assert.deepEqual(plain(routes.parse('/#report',options)),{feature:'reports',path:'/investments/#screen/overview'});
 assert.deepEqual(plain(routes.parse('https://finance.example:8443/?month=2026-10',options)),{feature:'reports',path:'/?month=2026-10'});
});
test('ordinary links, assets, downloads and unrelated sites do not become feature navigation',()=>{
 for(const path of ['/#home','/#codex','/player/static/app.css','/player/media/abc','/player-video','https://other.ts.net/viewer','https://finance.example:9999/'])assert.equal(routes.parse(path,options),null,path);
});
test('malformed and cross-origin virtual routes are rejected',()=>{
 for(const path of ['/#app/player/%ZZ','/#app/reports/https%3A%2F%2Fevil.example%2F','/#app/reports/%2F%2Fevil.example','/#app/viewer/%2F%5Cevil.example'])assert.equal(routes.parse(path,options),null,path);
});
