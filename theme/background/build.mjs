import {build} from 'esbuild';
import fs from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
const folder=fileURLToPath(new URL('./',import.meta.url));
const result=await build({entryPoints:[folder+'background.ts'],loader:{'.png':'dataurl'},bundle:true,format:'iife',platform:'browser',target:'es2022',outfile:folder+'../melee-background.js',minify:true,metafile:true,define:{'process.env.NODE_ENV':'"production"'},nodePaths:[folder+'node_modules'],plugins:[{name:'local-menu-build',setup(b){
 b.onResolve({filter:/rustlib\.js$/},()=>({path:folder+'rust-stub.ts'}));
 b.onLoad({filter:/gx_displaylist\.ts$/},async a=>({loader:'ts',contents:'import {loaders} from "'+folder+'precompiled-loaders.ts"; import {featureLoaders} from "'+folder+'feature-precompiled-loaders.ts"; Object.assign(loaders,featureLoaders);\n'+(await fs.readFile(a.path,'utf8')).replace('const generator = new Function(fullSource);','const generator = loaders[fullSource]; if(!generator) throw Error("Uncompiled menu vertex format");')}));
 b.onLoad({filter:/SYSDOLPHIN_Render\.ts$/},async a=>({loader:'ts',contents:(await fs.readFile(a.path,'utf8')).replace('import { getPointHermite }','import {fogBlockSet} from "../gx/gx_material.js";\nimport { getPointHermite }').replace('const materialParams = new MaterialParams();','const materialParams = new MaterialParams(); fogBlockSet(materialParams.u_FogBlock, GX.FogType.PERSP_LIN,60,250,1,5000); materialParams.u_FogBlock.Color={r:0,g:0,b:25/255,a:1}; export function setBackgroundFog(f:any){fogBlockSet(materialParams.u_FogBlock,GX.FogType.PERSP_LIN,f.start,f.end,f.near,f.far); materialParams.u_FogBlock.Color=f.color;}').replace('mb.setZMode(!!(mobj.peFlags', 'mb.setFog(GX.FogType.PERSP_LIN,false);\n        mb.setZMode(!!(mobj.peFlags')}));
 }}]});
await fs.writeFile(folder+'bundle-inputs.json',JSON.stringify(result.metafile.inputs,null,2));console.log('Background bundle', (await fs.stat(folder+'../melee-background.js')).size,'bytes');
