import {featureBackgrounds} from './feature-background-config';
import {nativeButtons,seek} from './native-assets';
import {mat4,vec3} from 'gl-matrix';
import ArrayBufferSlice from '../vendor/noclip/src/ArrayBufferSlice.ts';
import {Camera} from '../vendor/noclip/src/Camera.ts';
import {GfxPlatformWebGL2Config,createSwapChainForWebGL2} from '../vendor/noclip/src/gfx/platform/GfxPlatformWebGL2.ts';
import {BasicGXRendererHelper,fillSceneParamsDataOnTemplate} from '../vendor/noclip/src/gx/gx_render.ts';
import * as H from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts';
import {HSD_JObjRoot_Data,HSD_JObjRoot_Instance,setBackgroundFog} from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN_Render.ts';
class BackgroundScene extends BasicGXRendererHelper{
 panelClock=99;previewClock=49;lastFeature=-1;artAlpha=new WeakMap<object,number>();
 preview:HSD_JObjRoot_Instance;previewData:HSD_JObjRoot_Data;panel:HSD_JObjRoot_Instance;panelData:HSD_JObjRoot_Data;root:HSD_JObjRoot_Instance;data:HSD_JObjRoot_Data;grid:HSD_JObjRoot_Instance;gridData:HSD_JObjRoot_Data;
 constructor(device:any,ctx:any){super(device);const asset=H.HSD_JObjLoadJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainBack_Top_joint'))!;this.data=new HSD_JObjRoot_Data(device,this.getCache(),asset);this.root=new HSD_JObjRoot_Instance(this.data);this.root.addAnimAll(H.HSD_AObjLoadAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainBack_Top_animjoint')),H.HSD_AObjLoadMatAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainBack_Top_matanim_joint')),null);const full=H.HSD_JObjLoadJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainPanel_Top_joint'))!;this.panelData=new HSD_JObjRoot_Data(device,this.getCache(),full);this.panel=new HSD_JObjRoot_Instance(this.panelData);this.panel.addAnimAll(H.HSD_AObjLoadAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainPanel_Top_animjoint')),H.HSD_AObjLoadMatAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainPanel_Top_matanim_joint')),null);const preview=H.HSD_JObjLoadJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainConTop_Top_joint'))!;this.previewData=new HSD_JObjRoot_Data(device,this.getCache(),preview);this.preview=new HSD_JObjRoot_Instance(this.previewData);this.preview.addAnimAll(H.HSD_AObjLoadAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainConTop_Top_animjoint')),H.HSD_AObjLoadMatAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainConTop_Top_matanim_joint')),null);const panel=H.HSD_JObjLoadJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,'MenMainPanel_Top_joint'))!;panel.jobj.children=[{...panel.jobj.children[0],children:[]}];this.gridData=new HSD_JObjRoot_Data(device,this.getCache(),panel);this.grid=new HSD_JObjRoot_Instance(this.gridData);this.clearRenderPassDescriptor={...this.clearRenderPassDescriptor,clearColor:{r:0,g:0,b:25/255,a:1}};}
 prepareToRender(device:any,input:any){const manager=this.renderHelper.renderInstManager,template=this.renderHelper.pushTemplateRenderInst();fillSceneParamsDataOnTemplate(template,input);this.root.calcAnim(input.deltaTime*.06);this.root.calcMtx(input);this.root.draw(device,manager,input);this.grid.calcMtx(input);this.grid.draw(device,manager,input);if(document.body.dataset.activeView==='home'){seek(this.panel.allJObjs[0],0);seek(this.panel.allJObjs[4],input.time*.06%799);if(matchMedia('(prefers-reduced-motion: reduce)').matches)this.panelClock=99;else this.panelClock+=input.deltaTime*.06;seek(this.panel.allJObjs[41],this.panelClock<99?300+this.panelClock:320+(this.panelClock-99)%79);this.panel.calcAnim(0);for(const i of [1,82,83,84,85,86])this.panel.allJObjs[i].visible=false;for(const d of (this.panel.allJObjs[43] as any).dobj){d.mobj.diffuse.r=90/255;d.mobj.diffuse.g=115/255;d.mobj.diffuse.b=1;}
const element=document.querySelector('main')!;const r={width:element.clientWidth,height:element.clientHeight,top:element.offsetTop};this.panel.modelMatrix[0]=.832*r.width/innerHeight;this.panel.modelMatrix[5]=.9*r.height/(.808*innerHeight);this.panel.modelMatrix[13]=-(r.top+r.height/2-innerHeight/2)*25.8/innerHeight;this.panel.allJObjs[59].visible=true;this.panel.calcMtx(input);this.panel.draw(device,manager,input);
const selected=Number(document.querySelector<HTMLElement>('.menu-preview')?.dataset.feature)||0;if(selected!==this.lastFeature){this.previewClock=this.lastFeature<0?49:0;this.lastFeature=selected;}if(matchMedia('(prefers-reduced-motion: reduce)').matches)this.previewClock=49;else this.previewClock+=input.deltaTime*.06;seek(this.preview.allJObjs[0],0);seek(this.preview.allJObjs[14],400+selected*50+(this.previewClock<49?this.previewClock:20+(this.previewClock-49)%29));this.preview.calcAnim(0);this.preview.allJObjs[22].visible=false;
for(const i of [28,30,31,32,33,34,35,36,37,38,39,40])for(const d of (this.preview.allJObjs[i] as any).dobj){const m=d.mobj;if(!m)continue;if(!this.artAlpha.has(m))this.artAlpha.set(m,m.alpha);const animated=m.aobj?.aobj.fobj.some((f:any)=>f.type===10);m.alpha=(animated?m.alpha:this.artAlpha.get(m)!)*.24;}
this.preview.modelMatrix.set(this.panel.modelMatrix);this.preview.calcMtx(input);this.preview.draw(device,manager,input);if(!document.body.classList.contains('melee-native-frame'))document.body.classList.add('melee-native-frame');}manager.popTemplate();this.renderHelper.prepareToRender();}
 destroy(device:any){this.data.destroy(device);this.gridData.destroy(device);this.panelData.destroy(device);this.previewData.destroy(device);super.destroy(device)}
}
// Same GPU/context and frame scheduler as Home; only the visible source scene draws.
class FeatureBackground extends BasicGXRendererHelper{
 data:HSD_JObjRoot_Data;root:HSD_JObjRoot_Instance;clock=0;
 constructor(device:any,ctx:any,public config:any){super(device);const v=H.HSD_Archive_FindPublic(ctx.archive,config.table)!.createDataView(),part=(at:number)=>{const p=v.getUint32(at);return p?ctx.archive.dataBuffer.subarray(p):null;};
 const model=H.HSD_JObjLoadJoint(ctx,part(config.offset))!;this.data=new HSD_JObjRoot_Data(device,this.getCache(),model);this.root=new HSD_JObjRoot_Instance(this.data);
 this.root.addAnimAll(H.HSD_AObjLoadAnimJoint(ctx,part(config.offset+4)),H.HSD_AObjLoadMatAnimJoint(ctx,part(config.offset+8)),null);
 const [r,g,b,a]=config.fog.color;this.clearRenderPassDescriptor={...this.clearRenderPassDescriptor,clearColor:{r,g,b,a}};}
 prepareToRender(device:any,input:any){const manager=this.renderHelper.renderInstManager,template=this.renderHelper.pushTemplateRenderInst();fillSceneParamsDataOnTemplate(template,input);
 this.clock=(this.clock+input.deltaTime*.06)%this.config.period;seek(this.root.allJObjs[0],this.clock);this.root.calcAnim(0);this.root.calcMtx(input);this.root.draw(device,manager,input);manager.popTemplate();this.renderHelper.prepareToRender();}
 destroy(device:any){this.data.destroy(device);super.destroy(device);}
}
const script=document.currentScript as HTMLScriptElement;
const assetURL=new URL('melee-assets/menu.dat',script.src);
(async()=>{
 const canvas=document.createElement('canvas');canvas.className='melee-background';canvas.setAttribute('aria-hidden','true');canvas.dataset.source='MenMainBack_Top';document.body.prepend(canvas);
 const features=new Map<string,FeatureBackground>(),pending=new Map<string,Promise<void>>();
 let scene:BackgroundScene|undefined;let device:any;let frame=0;let failed=false;
 function fail(error?:any){if(failed)return;failed=true;cancelAnimationFrame(frame);canvas.remove();document.body.classList.remove('melee-background-ready','melee-native-frame','melee-feature-background-ready');document.body.dataset.meleeBackground='fallback';if(document.body.dataset.meleeButtons!=='ready')document.body.dataset.meleeButtons='fallback';(window as any).HubUIReady?.settle();if(error)console.warn('Melee background unavailable; using CSS fallback.',error);try{scene?.destroy(device);for(const f of features.values())f.destroy(device);features.clear();}catch{}}
 window.addEventListener('hub:presentation-fallback',()=>fail());
 try{
 if(document.body.dataset.meleePresentation==='fallback'){fail();return;}
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,powerPreference:'low-power'});if(!gl)throw Error('WebGL2 unavailable');
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fail('Graphics context lost')});
 const response=await fetch(assetURL);if(!response.ok)throw Error('Menu asset '+response.status);const bytes=await response.arrayBuffer();
 if(failed||document.body.dataset.meleePresentation==='fallback'){fail();return;}
 const archive=H.HSD_ArchiveParse(new ArrayBufferSlice(bytes)),ctx=new H.HSD_LoadContext(archive);
 const swap=createSwapChainForWebGL2(gl,new GfxPlatformWebGL2Config());device=swap.getDevice();scene=new BackgroundScene(device,ctx);
 const camera=new Camera();camera.clipSpaceNearZ=device.queryVendorInfo().clipSpaceNearZ;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const phone=matchMedia('(max-width: 700px) and (pointer: coarse)');
 const eye=vec3.create();let last=performance.now(),elapsed=0,drawn=false;
 const featureKind=()=>['character','stage'].includes(document.body.dataset.meleeScene||'')?document.body.dataset.meleeScene!:null;
 function ensureFeature(){const kind=featureKind();if(document.hidden||!kind||pending.has(kind)||features.has(kind)||failed)return;
 const config=featureBackgrounds[kind as keyof typeof featureBackgrounds];
 pending.set(kind,(async()=>{try{const r=await fetch(new URL('melee-assets/'+kind+'-background.dat',script.src));if(!r.ok)throw Error('Feature background '+r.status);const bytes=await r.arrayBuffer();if(failed)return;const arc=H.HSD_ArchiveParse(new ArrayBufferSlice(bytes));features.set(kind,new FeatureBackground(device,new H.HSD_LoadContext(arc),config));invalidate();}catch(error){console.warn('Original '+kind+' background unavailable; retaining CSS fallback.',error);}})());}
 const visible=()=>!document.hidden&&document.body.dataset.meleeScene!=='gallery'&&(!featureKind()||features.has(featureKind()!));
 const animated=()=>!reduced.matches;
 function schedule(){ensureFeature();if(!failed&&!frame&&visible()&&(!drawn||animated()))frame=requestAnimationFrame(render);}
 function invalidate(){if(canvas.dataset.source!==featureKind())document.body.classList.remove('melee-feature-background-ready');drawn=false;last=performance.now();schedule();}
 function render(now:number){
 frame=0;if(failed||!visible())return;
 const delta=now-last;
 if(drawn&&delta<1000/(phone.matches?20:30)){schedule();return;}
 last=now;
 try{
 const ratio=Math.min(devicePixelRatio||1,phone.matches?1.25:1.5);const width=Math.max(1,Math.round(innerWidth*ratio)),height=Math.max(1,Math.round(innerHeight*ratio));if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
 const rig=(window as any).HubMelee?.camera||{pitch:0,yaw:0};const pitch=rig.pitch*Math.PI/180,yaw=rig.yaw*Math.PI/180;
 const kind=featureKind(),feature=kind?features.get(kind):null,config=feature?.config;const distance=config?config.eye[2]:51;
 vec3.set(eye,distance*Math.sin(yaw)*Math.cos(pitch),distance*Math.sin(pitch),distance*Math.cos(yaw)*Math.cos(pitch));mat4.targetTo(camera.worldMatrix,eye,[0,0,0],[0,1,0]);const fov=config?2*Math.atan(Math.tan(config.fov*Math.PI/360)*Math.max(1,(4/3)/(width/height))):41.53899765*Math.PI/180;camera.setPerspective(fov,width/height,config?config.near:1,config?config.far:5000);camera.worldMatrixUpdated();
 const dt=animated()?Math.min(delta,100):0;elapsed+=dt;swap.configureSwapChain(width,height);device.beginFrame();setBackgroundFog(config?{...config.fog,near:config.near,far:config.far,color:{r:config.fog.color[0],g:config.fog.color[1],b:config.fog.color[2],a:1}}:{start:60,end:250,near:1,far:5000,color:{r:0,g:0,b:25/255,a:1}});(feature||scene!).render(device,{camera,time:elapsed,deltaTime:dt,backbufferWidth:width,backbufferHeight:height,onscreenTexture:swap.getOnscreenTexture(),antialiasingMode:0,mouseLocation:{mouseX:0,mouseY:0},debugConsole:{addInfoLine(){}}});device.endFrame();drawn=true;if(feature){canvas.dataset.source=kind!;if(!document.body.classList.contains('melee-feature-background-ready'))document.body.classList.add('melee-feature-background-ready');}else canvas.dataset.source='MenMainBack_Top';if(document.body.dataset.meleeBackground!=='ready'){document.body.classList.add('melee-background-ready');document.body.dataset.meleeBackground='ready';(window as any).HubUIReady?.settle();}
 }catch(error){fail(error)}
 schedule();
 }
 new ResizeObserver(invalidate).observe(document.documentElement);
 reduced.addEventListener('change',invalidate);phone.addEventListener('change',invalidate);
 document.addEventListener('visibilitychange',invalidate);
 window.addEventListener('hub:scene',invalidate);
 // Retained feature panes update these attributes without necessarily emitting hub:scene.
 // Home also returns early from scene decoration, so observe the actual render state.
 new MutationObserver(invalidate).observe(document.body,{attributes:true,attributeFilter:['data-melee-scene','data-active-view']});
 const preview=document.querySelector('.menu-preview');
 if(preview)new MutationObserver(()=>{if(reduced.matches)invalidate();}).observe(preview,{attributes:true,attributeFilter:['data-feature']});
 schedule();nativeButtons(ctx).catch(error=>{document.body.dataset.meleeButtons='fallback';(window as any).HubUIReady?.settle();console.warn('Original menu controls unavailable',error);});
 }catch(error){fail(error)}
})();
