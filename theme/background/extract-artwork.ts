import fs from 'node:fs';
import ArrayBufferSlice from '../vendor/noclip/src/ArrayBufferSlice.ts';
import * as H from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts';
import {decodeTexture} from '../vendor/noclip/src/gx/gx_texture.ts';
const dir='local-artwork';fs.mkdirSync(dir,{recursive:true});
const buf=fs.readFileSync('../melee-assets/menu.dat');const arc=H.HSD_ArchiveParse(new ArrayBufferSlice(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength)));const ctx=new H.HSD_LoadContext(arc);
const textures:any[]=[];const seen=new Map();async function tex(image:any,palette:any,label:string){if(!image)return;if([8,9,10].includes(image.format)&&!palette){console.log("missing palette",label);return;}const id=image.data.byteOffset;let n=seen.get(id);if(n!==undefined){textures[n].labels.push(label);return;}n=textures.length;seen.set(id,n);const t=await decodeTexture({data:image.data,format:image.format,width:image.width,height:image.height,paletteData:palette?.paletteData,paletteFormat:palette?.paletteFormat});fs.writeFileSync(`${dir}/${n}.rgba`,t.pixels);textures.push({n,width:image.width,height:image.height,format:image.format,labels:[label]});}
for(const name of ['MenMainConTop_Top','MenMainCursor_Top','MenMainPanel_Top','MenMainCursorRl_Top','MenMainBack_Top','MenMainConEv_Top','MenMainConGa_Top','MenMainConRl_Top','MenMainCursorRl_Top','MenMainConSo_Top']){
 const model=H.HSD_JObjLoadJoint(ctx,H.HSD_Archive_FindPublic(arc,name+'_joint'))!;let index=0;const nodes:any[]=[];
 async function walk(j:any,depth:number){const i=index++;nodes.push({i,depth,flags:j.flags,translation:j.translation,rotation:j.rotation,scale:j.scale,meshes:j.dobj?.map((d:any)=>({flags:d.mobj.renderMode,material:d.mobj.material,pobj:d.pobj.map((p:any)=>({keys:Object.keys(p),vertex:p.loadedVertexData?.vertexBuffers?.map((b:any)=>b.byteLength)}))}))});for(const [di,d] of (j.dobj||[]).entries())for(const [ti,t] of d.mobj.tobj.entries())await tex(t.imageDesc,t.tlutDesc,`${name} joint${i} mesh${di} tex${ti}`);for(const c of j.children)await walk(c,depth+1)}await walk(model.jobj,0);
 fs.writeFileSync(`${dir}/${name}.json`,JSON.stringify(nodes,null,2));
 const anim=H.HSD_AObjLoadAnimJoint(ctx,H.HSD_Archive_FindPublic(arc,name+'_animjoint'));fs.writeFileSync(`${dir}/${name}-tracks.json`,JSON.stringify(anim,null,2));
 const mat=H.HSD_AObjLoadMatAnimJoint(ctx,H.HSD_Archive_FindPublic(arc,name+'_matanim_joint'));let mi=0;async function mw(j:any){const i=mi++;for(const [di,d]of j.matAnim.entries())for(const [ti,t]of d.texAnim.entries())for(const [ii,img]of t.imageDescs.entries())await tex(img,t.tlutDescs[ii]||null,`${name} animjoint${i} mesh${di} tex${ti} frame${ii}`);for(const c of j.children)await mw(c)}if(mat)await mw(mat.root);
}
fs.writeFileSync(dir+'/textures.json',JSON.stringify(textures,null,2));fs.writeFileSync('local-artwork/vtx-sources.json',JSON.stringify([...new Set((globalThis as any).__vtxSources)]));console.log(textures.length,'textures');
