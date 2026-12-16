import fs from 'node:fs';
import ArrayBufferSlice from '../vendor/noclip/src/ArrayBufferSlice.ts';
import * as H from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts';
import {decodeTexture} from '../vendor/noclip/src/gx/gx_texture.ts';
const folder='local-artwork';const manifest:any={};
for(const [file,table,models]of [['MnSlChr.usd','MnSelectChrDataTable',[['character-background',0x10],['character-tray',0x90]]],['MnSlMap.usd','MnSelectStageDataTable',[['stage-background',0xb0],['stage-frame',0x60],['stage-tile',0x10]]]]as any){
 const b=fs.readFileSync(folder+'/'+file),arc=H.HSD_ArchiveParse(new ArrayBufferSlice(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))),ctx=new H.HSD_LoadContext(arc);const view=H.HSD_Archive_FindPublic(arc,table)!.createDataView();
 for(const [name,at]of models){const pointer=view.getUint32(at);const buf=arc.dataBuffer.subarray(pointer);const model=H.HSD_JObjLoadJoint(ctx,buf)!;const rows:any[]=[];const textures:any[]=[];
 async function walk(j:any){const i=rows.length;rows.push({i,translation:j.translation,rotation:j.rotation,scale:j.scale,meshes:j.dobj?.length||0});for(const d of j.dobj||[])for(const t of d.mobj.tobj||[]){if(!t.imageDesc)continue;const im=t.imageDesc;const decoded=await decodeTexture({data:im.data,format:im.format,width:im.width,height:im.height,paletteData:t.tlutDesc?.paletteData,paletteFormat:t.tlutDesc?.paletteFormat});const n=textures.length;fs.writeFileSync(`${folder}/${name}-${n}.rgba`,decoded.pixels);textures.push({n,width:im.width,height:im.height});}for(const c of j.children)await walk(c);}
 await walk(model.jobj);const ap=view.getUint32(at+4);const anim=ap?H.HSD_AObjLoadAnimJoint(ctx,arc.dataBuffer.subarray(ap)):null;manifest[name]={file,pointer,rows,textures,anim};
 }
}
fs.writeFileSync(folder+'/feature-assets.json',JSON.stringify(manifest,null,2));console.log(Object.keys(manifest));
