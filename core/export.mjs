import {writeFile,rename} from 'node:fs/promises';
import {loadAdapters} from '../integrations/registry.mjs';
import {compose} from './compose.mjs';
const output=await compose(await loadAdapters());
for(const name of ['index.html','app.js','style.css']){
 const dest=new URL('../public/'+name,import.meta.url);
 const tmp=new URL(dest.href+'.tmp');
 await writeFile(tmp,output[name]);await rename(tmp,dest);
}
