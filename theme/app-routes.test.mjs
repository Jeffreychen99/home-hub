import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const context=vm.createContext({URL});vm.runInContext(readFileSync(new URL('./app-routes.js',import.meta.url),'utf8'),context);
const routes=context.HubAppRoutes,options={base:'https://hub.example/',financeOrigin:'https://finance.example:8443'};
const plain=v=>v&&JSON.parse(JSON.stringify(v));
test('feature URLs preserve query and section state through one-document route encoding',()=>{
 for(const [feature,path] of [['music','/music/?job=abc#editor'],['endless','/endless#tasks'],['finances','/?month=2026-10#screen/spending-overview'],['finances','/investments/#screen/overview']]){
  const expected={feature,path};assert.deepEqual(plain(routes.parse(routes.encode(expected),options)),expected);
 }
});
test('legacy entrypoints and Finance default normalize to persistent destinations',()=>{
 assert.deepEqual(plain(routes.parse('/music/#discover',options)),{feature:'music',path:'/music/#discover'});
 assert.deepEqual(plain(routes.parse('/endless#codex',options)),{feature:'endless',path:'/endless#codex'});
 assert.deepEqual(plain(routes.parse('/#finance',options)),{feature:'finances',path:'/investments/#screen/overview'});
 assert.deepEqual(plain(routes.parse('https://finance.example:8443/?month=2026-10',options)),{feature:'finances',path:'/?month=2026-10'});
});
test('ordinary links, assets, downloads and unrelated sites do not become feature navigation',()=>{
 for(const path of ['/#home','/#codex','/music/static/app.css','/music/media/abc','/music-video','https://other.ts.net/endless','https://finance.example:9999/'])assert.equal(routes.parse(path,options),null,path);
});
test('malformed and cross-origin virtual routes are rejected',()=>{
 for(const path of ['/#app/music/%ZZ','/#app/finances/https%3A%2F%2Fevil.example%2F','/#app/finances/%2F%2Fevil.example','/#app/endless/%2F%5Cevil.example'])assert.equal(routes.parse(path,options),null,path);
});
