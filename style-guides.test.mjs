import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,writeFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {readGuides,guideNames} from './style-guides.mjs';
test('reads only approved guides and reflects edits without a rebuild',async()=>{
 const dir=await mkdtemp(tmpdir()+'/hub-guides-');const url=pathToFileURL(dir+'/');
 try{
  await Promise.all([...guideNames,'private.md'].map(name=>writeFile(new URL(name,url),'# '+name)));
  const first=await readGuides(url);assert.equal(first.guides.length,10);assert.ok(!first.guides.some(g=>g.name==='private.md'));
  await writeFile(new URL('STYLE.md',url),'# Changed guide');const second=await readGuides(url);
  assert.notEqual(first.revision,second.revision);assert.equal(second.guides.find(g=>g.name==='STYLE.md').markdown,'# Changed guide');
  assert.equal((await readGuides(url)).revision,second.revision);
 }finally{await rm(dir,{recursive:true,force:true});}
});
