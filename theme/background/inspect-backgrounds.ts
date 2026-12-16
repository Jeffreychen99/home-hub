import fs from 'node:fs';
import ArrayBufferSlice from '../vendor/noclip/src/ArrayBufferSlice.ts';
import * as H from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts';
const metadata:any={};
for(const [kind,file,table,offset] of [['character','MnSlChr.usd','MnSelectChrDataTable',0x10],['stage','MnSlMap.usd','MnSelectStageDataTable',0xb0]] as const){
 const b=fs.readFileSync('local-artwork/'+file),arc=H.HSD_ArchiveParse(new ArrayBufferSlice(b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength))),ctx=new H.HSD_LoadContext(arc),v=H.HSD_Archive_FindPublic(arc,table)!.createDataView();
 const at=(n:number)=>arc.dataBuffer.subarray(v.getUint32(n)),model=H.HSD_JObjLoadJoint(ctx,at(offset))!,anim=H.HSD_AObjLoadAnimJoint(ctx,at(offset+4)),mat=v.getUint32(offset+8)?H.HSD_AObjLoadMatAnimJoint(ctx,at(offset+8)):null;
 const c=at(0).createDataView(),data=arc.dataBuffer.createDataView();const pos=(p:number)=>[4,8,12].map(n=>data.getFloat32(p+n));
 const frames:number[]=[];function walk(x:any){if(!x||typeof x!=='object')return;if(x.endFrame)frames.push(x.endFrame);for(const y of Object.values(x))walk(y);}walk(anim);walk(mat);
 const fog=at(0xc).createDataView();
 metadata[kind]={fog:{type:fog.getUint32(0),start:fog.getFloat32(8),end:fog.getFloat32(12),color:[16,17,18,19].map(n=>fog.getUint8(n)/255)},table,offset,eye:pos(c.getUint32(0x18)),interest:pos(c.getUint32(0x1c)),near:c.getFloat32(0x28),far:c.getFloat32(0x2c),fov:c.getFloat32(0x30),period:Math.max(0,...frames),anim,mat};
 fs.copyFileSync('local-artwork/'+file,'../melee-assets/'+kind+'-background.dat');
}
fs.writeFileSync('local-artwork/background-metadata.json',JSON.stringify(metadata,null,2));
const config=Object.fromEntries(Object.entries(metadata).map(([k,v]:any)=>{const {anim,mat,...rest}=v;return [k,rest]}));
fs.writeFileSync('feature-background-config.ts','/* Extracted from the locally supplied scene descriptors. */\nexport const featureBackgrounds='+JSON.stringify(config)+';\n');
const sources=[...new Set((globalThis as any).__vtxSources||[])] as string[];
fs.writeFileSync('feature-precompiled-loaders.ts','export const featureLoaders:Record<string,()=>any>={'+sources.map(s=>JSON.stringify(s)+':function(){'+s+'}').join(',')+'};');
console.log(Object.fromEntries(Object.entries(metadata).map(([k,v]:any)=>[k,{eye:v.eye,interest:v.interest,near:v.near,far:v.far,fov:v.fov,period:v.period}])),'vertex formats',sources.length);
