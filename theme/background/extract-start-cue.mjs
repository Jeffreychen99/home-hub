import {build} from 'esbuild';import fs from 'node:fs/promises';import {fileURLToPath} from 'node:url';import {spawnSync} from 'node:child_process';
const folder=fileURLToPath(new URL('./',import.meta.url));
await build({entryPoints:[folder+'extract-start-cue.ts'],bundle:true,platform:'node',format:'esm',outfile:folder+'.start-cue-extractor.mjs',nodePaths:[folder+'node_modules'],plugins:[{name:'offline-original-assets',setup(b){b.onResolve({filter:/rustlib\.js$/},()=>({path:folder+'rust-stub.ts'}));}}]});
const result=spawnSync(process.execPath,[folder+'.start-cue-extractor.mjs',...process.argv.slice(2)],{cwd:folder,stdio:'inherit'});process.exitCode=result.status??1;
