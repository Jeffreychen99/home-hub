import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs/promises';
import {spawnSync} from 'node:child_process';
const folder=fileURLToPath(new URL('./',import.meta.url));
await build({entryPoints:[folder+'inspect-backgrounds.ts'],bundle:true,platform:'node',format:'esm',outfile:folder+'.background-inspector.mjs',nodePaths:[folder+'node_modules'],plugins:[{name:'local-textures',setup(b){b.onResolve({filter:/rustlib\.js$/},()=>({path:folder+'rust-stub.ts'}));b.onLoad({filter:/gx_displaylist\.ts$/},async a=>({loader:'ts',contents:(await fs.readFile(a.path,'utf8')).replace('const generator = new Function(fullSource);','(globalThis.__vtxSources ||= []).push(fullSource); const generator = new Function(fullSource);')}));}}]});
const result=spawnSync(process.execPath,[folder+'.background-inspector.mjs'],{cwd:folder,stdio:'inherit'});process.exitCode=result.status??1;
