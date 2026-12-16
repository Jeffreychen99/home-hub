import fs from 'node:fs';
import ArrayBufferSlice from '../vendor/noclip/src/ArrayBufferSlice.ts';
import * as H from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts';
import {decodeTexture} from '../vendor/noclip/src/gx/gx_texture.ts';
const file=process.argv[2]||'/private/tmp/IfAll.usd',out=process.argv[3]||'local-artwork/start-cue';fs.mkdirSync(out,{recursive:true});
const b=fs.readFileSync(file),arc=H.HSD_ArchiveParse(new ArrayBufferSlice(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))),ctx=new H.HSD_LoadContext(arc);
const table=H.HSD_Archive_FindPublic(arc,'ScInfCnt_scene_models')!.createDataView(),desc=arc.dataBuffer.subarray(table.getUint32(Number(process.argv[4]||3)*4)).createDataView();
const at=(p:number)=>p?arc.dataBuffer.subarray(p):null,first=(p:number)=>p?arc.dataBuffer.createDataView().getUint32(p):0;
const model=H.HSD_JObjLoadJoint(ctx,at(desc.getUint32(0)))!;
const rows:any[]=[],textures:any[]=[];
async function walk(j:any){const i=rows.length;rows.push({i,flags:j.flags,translation:j.translation,rotation:j.rotation,scale:j.scale,children:j.children.length,meshes:j.dobj?.map((d:any)=>({flags:d.mobj.renderMode,material:{ambient:d.mobj.ambient,diffuse:d.mobj.diffuse,alpha:d.mobj.alpha},layout:d.pobj.map((p:any)=>({vertices:Array.from(new Float32Array(p.loadedVertexData.vertexBuffers[0])),layout:p.loadedVertexLayout,indexFormat:p.loadedVertexData.indexFormat,indices:p.loadedVertexData.indexData?.byteLength,buffers:p.loadedVertexData.vertexBuffers?.map((b:any)=>b.byteLength)}))}))});
 for(const [di,d]of(j.dobj||[]).entries())for(const [ti,t]of(d.mobj.tobj||[]).entries()){const im=t.imageDesc;if(!im)continue;const image=await decodeTexture({data:im.data,format:im.format,width:im.width,height:im.height,paletteData:t.tlutDesc?.paletteData,paletteFormat:t.tlutDesc?.paletteFormat});const n=textures.length;fs.writeFileSync(out+'/'+n+'.rgba',image.pixels);textures.push({n,joint:i,mesh:di,width:im.width,height:im.height,format:im.format,uv:{translation:t.translation,rotation:t.rotation,scale:t.scale,wrapS:t.wrapS,wrapT:t.wrapT}})}
 for(const c of j.children)await walk(c);
}
await walk(model.jobj);
const anim=H.HSD_AObjLoadAnimJoint(ctx,at(first(desc.getUint32(4)))),mat=H.HSD_AObjLoadMatAnimJoint(ctx,at(first(desc.getUint32(8))));
const animatedTextures:any[]=[];let mi=0;
async function mw(j:any){const joint=mi++;for(const [mesh,m]of(j.matAnim||[]).entries())for(const [slot,t]of(m.texAnim||[]).entries())for(const [index,im]of t.imageDescs.entries()){const image=await decodeTexture({data:im.data,format:im.format,width:im.width,height:im.height,paletteData:t.tlutDescs[index]?.paletteData,paletteFormat:t.tlutDescs[index]?.paletteFormat});const file='anim-'+joint+'-'+mesh+'-'+slot+'-'+index;fs.writeFileSync(out+'/'+file+'.rgba',image.pixels);animatedTextures.push({file,joint,mesh,slot,index,width:im.width,height:im.height})}for(const c of j.children||[])await mw(c)}if(mat)await mw(mat.root);
fs.writeFileSync(out+'/source.json',JSON.stringify({animatedTextures,source:'IfAll.usd / ScInfCnt_scene_models['+(process.argv[4]||3)+']',rows,textures,anim,mat},null,2));console.log(JSON.stringify({rows:rows.length,textures,animFrames:anim?.root.aobj?.endFrame}));
