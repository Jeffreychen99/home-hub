import assert from 'node:assert/strict';
import test from 'node:test';
import {mkdtemp,writeFile,rm,mkdir} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {Script} from 'node:vm';
import {loadAdapters} from './registry.mjs';
import {compose} from '../core/compose.mjs';

async function fixture(t){
 const root=await mkdtemp(join(tmpdir(),'hub-views-'));
 t.after(()=>rm(root,{recursive:true,force:true}));
 const config=join(root,'views.json');
 async function adapter(id){
  const dir=join(root,id);
  await mkdir(dir);
  await writeFile(join(dir,'view.json'),JSON.stringify({id,title:id,paths:['/'+id],home:'/'+id,entry:'main.js',shortcuts:[],privateSetting:'not-for-browser'}));
  await writeFile(join(dir,'card.html'),'<a class="feature-card" href="/'+id+'">'+id+'</a>');
  await writeFile(join(dir,'main.js'),'window.loaded=true;');
  await writeFile(join(dir,'adapter.mjs'),'export const create=()=>({handle:()=>false})');
 }
 return {root,adapter,async load(adapters){
  await writeFile(config,JSON.stringify({adapters}));return loadAdapters(config);
 }};
}

test('the shared dashboard works without any configured views',async()=>{
 const output=await compose([]);
 assert.equal(output['index.html'].match(/class="feature-card/g).length,2);
 new Script(output['app.js']);
});
test('only opted-in views appear, in registry order, without private paths or settings',async t=>{
 const {root,adapter,load}=await fixture(t);
 for(const id of ['one','two','unused'])await adapter(id);
 const output=await compose(await load(['two','one']));
 assert.match(output['index.html'],/href="\/two"[\s\S]*href="\/one"/);
 assert.doesNotMatch(output['index.html'],/href="\/unused"/);
 assert.ok(!output['app.js'].includes(root));
 assert.ok(!output['app.js'].includes('not-for-browser'));
 new Script(output['app.js']);
});
test('duplicate IDs and reserved names fail before startup',async t=>{
 const {adapter,load}=await fixture(t);
 await adapter('sample');await adapter('shared');
 await assert.rejects(load(['sample','sample']),/duplicate/);
 await assert.rejects(load(['shared']),/duplicate/);
});
