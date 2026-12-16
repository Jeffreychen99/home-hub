// Start the API independently: frontend reloads never own its runner pipes.
import {spawn} from 'node:child_process';
import {openSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('.',import.meta.url));
mkdirSync(root+'.runtime',{recursive:true,mode:0o700});
const out=openSync(root+'.runtime/api.log','a',0o600);
const child=spawn(process.execPath,['server.mjs'],{cwd:root,detached:true,stdio:['ignore',out,out],env:process.env});child.unref();
