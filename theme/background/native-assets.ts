import {decodeTexture} from '../vendor/noclip/src/gx/gx_texture.ts';
import {mat4} from 'gl-matrix';
import {Camera} from '../vendor/noclip/src/Camera.ts';
import {GfxPlatformWebGL2Config,createSwapChainForWebGL2} from '../vendor/noclip/src/gfx/platform/GfxPlatformWebGL2.ts';
import {BasicGXRendererHelper,fillSceneParamsDataOnTemplate} from '../vendor/noclip/src/gx/gx_render.ts';
import * as H from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN.ts';
import {HSD_JObjRoot_Data,HSD_JObjRoot_Instance} from '../vendor/noclip/src/SYSDOLPHIN/SYSDOLPHIN_Render.ts';
export function seek(node:any,frame:number){const set=(a:any)=>{if(a){a.currFrame=frame;a.flags=0;}};set(node.aobj);for(const d of node.dobj||[]){set(d.mobj?.aobj);for(const t of d.mobj?.tobj||[])set(t.aobj);}for(const c of node.children||[])seek(c,frame);}
export class MenuAssetScene extends BasicGXRendererHelper{
 data:HSD_JObjRoot_Data;root:HSD_JObjRoot_Instance;
 constructor(device:any,ctx:any,name:string){super(device);const m=H.HSD_JObjLoadJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,name+'_joint'))!;// A transparent export path uses the original mesh, vertex colors, texture
// descriptors and animated values; the full-scene backend assumes opaque output.
this.data=new HSD_JObjRoot_Data(device,this.getCache(),m);this.root=new HSD_JObjRoot_Instance(this.data);this.root.addAnimAll(H.HSD_AObjLoadAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,name+'_animjoint')),H.HSD_AObjLoadMatAnimJoint(ctx,H.HSD_Archive_FindPublic(ctx.archive,name+'_matanim_joint')),null);this.clearRenderPassDescriptor={...this.clearRenderPassDescriptor,clearColor:{r:0,g:0,b:0,a:0}};}
 prepareToRender(device:any,input:any){const m=this.renderHelper.renderInstManager;this.renderHelper.pushTemplateRenderInst().setAllowSkippingIfPipelineNotReady(false);fillSceneParamsDataOnTemplate(m.getCurrentTemplate(),input);this.root.calcMtx(input);this.root.draw(device,m,input);m.popTemplate();this.renderHelper.prepareToRender();}
 destroy(device:any){this.data.destroy(device);super.destroy(device);}
}
function installButtonPainter(image:HTMLImageElement,colorSpace:string){
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=512;
 const gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:false,antialias:false,preserveDrawingBuffer:true});if(!gl){document.body.dataset.meleeButtons='fallback';return;}
 try{if('drawingBufferColorSpace'in gl)gl.drawingBufferColorSpace=colorSpace;if('unpackColorSpace'in gl)(gl as any).unpackColorSpace=colorSpace;}catch{}
 const shader=(type:number,code:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Menu resampling shader');return s;};
 const program=gl.createProgram()!;gl.attachShader(program,shader(gl.VERTEX_SHADER,`#version 300 es
 in vec2 point;out vec2 uv;void main(){uv=(point+1.)*.5;gl_Position=vec4(point,0.,1.);}`));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec2 uv;uniform sampler2D sheet;uniform vec2 size;uniform float frame;out vec4 result;
 void main(){float scale=min(size.y/150.,size.x/360.);float left=140.*scale;float right=188.*scale;float x=uv.x*size.x;float sx;
 if(x<left)sx=x/left*140.;else if(x>size.x-right)sx=580.+(x-size.x+right)/right*188.;else sx=140.+(x-left)/(size.x-left-right)*440.;
 vec2 cell=vec2(mod(frame,10.),floor(frame/10.));result=texture(sheet,(cell+vec2(sx/768.,1.-uv.y))/vec2(10.,5.));}`));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Menu resampling link');
 const buffer=gl.createBuffer()!;gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);gl.useProgram(program);const location=gl.getAttribLocation(program,'point');gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,2,gl.FLOAT,false,0,0);
 if(gl.getParameter(gl.MAX_TEXTURE_SIZE)<7680)throw Error('Using canvas resizing for this texture limit');
 const texture=gl.createTexture()!;gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(gl.getUniformLocation(program,'sheet'),0);
 const size=gl.getUniformLocation(program,'size'),frame=gl.getUniformLocation(program,'frame');gl.disable(gl.BLEND);gl.enable(gl.SCISSOR_TEST);
 (window as any).HubMelee.paintButton=(ctx:CanvasRenderingContext2D,w:number,h:number,index:number)=>{if(gl.isContextLost()||w>2048||h>512)return false;gl.viewport(0,0,w,h);gl.scissor(0,0,w,h);gl.uniform2f(size,w,h);gl.uniform1f(frame,index);gl.drawArrays(gl.TRIANGLES,0,6);ctx.drawImage(canvas,0,512-h,w,h,0,0,w,h);return true;};
}

export async function nativeButtons(ctx:any){
 if(document.body.dataset.meleePresentation==='fallback')return;
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=150;
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl){document.body.dataset.meleeButtons='fallback';return;}
 try{if('drawingBufferColorSpace' in gl)gl.drawingBufferColorSpace='display-p3';}catch{}
 const colorSpace=gl.drawingBufferColorSpace==='display-p3'?'display-p3':'srgb';
 const swap=createSwapChainForWebGL2(gl,new GfxPlatformWebGL2Config()),device=swap.getDevice();
 const scene=new MenuAssetScene(device,ctx,'MenMainCursor_Top');
 const shader=(type:number,code:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,code);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s)||'Menu shader');return s;};
 const program=gl.createProgram()!;
 gl.attachShader(program,shader(gl.VERTEX_SHADER,`#version 300 es
 in vec3 position;in vec4 color;in vec2 uv;uniform mat4 joint;uniform float aspect;out vec4 vColor;out vec2 vUV;
 void main(){vec4 p=joint*vec4(position,1.);float perspective=4.22/(4.22-p.z);gl_Position=vec4(p.x/8.192*perspective,p.y/1.6*perspective,0.,1.);vColor=color;vUV=uv;}`));
 gl.attachShader(program,shader(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;in vec4 vColor;in vec2 vUV;uniform sampler2D artwork;uniform vec4 tint;uniform mat4 uvMatrix;out vec4 result;
 void main(){vec4 t=texture(artwork,(uvMatrix*vec4(vUV,0.,1.)).xy);result=vec4(t.rgb*vColor.rgb*tint.rgb,t.a*vColor.a*tint.a);}`));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program)||'Menu link');
 const textureCache=new Map<any,WebGLTexture>(),buffers=new Map<any,any>();
 async function draw(j:any){
  for(const d of j.dobj||[]){const material=d.mobj;for(const p of d.data.dobj.pobj){
   const t=material.tobj[0];if(!t)continue;const image=t.imageDesc;let texture=textureCache.get(image);
   if(!texture){const decoded=await decodeTexture({data:image.data,format:image.format,width:image.width,height:image.height,paletteData:t.tlutDesc?.paletteData,paletteFormat:t.tlutDesc?.paletteFormat});texture=gl.createTexture()!;gl.bindTexture(gl.TEXTURE_2D,texture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,image.width,image.height,0,gl.RGBA,gl.UNSIGNED_BYTE,decoded.pixels);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,[gl.CLAMP_TO_EDGE,gl.REPEAT,gl.MIRRORED_REPEAT][t.data.tobj.wrapS]);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,[gl.CLAMP_TO_EDGE,gl.REPEAT,gl.MIRRORED_REPEAT][t.data.tobj.wrapT]);textureCache.set(image,texture);}
   let mesh=buffers.get(p);if(!mesh){const vao=gl.createVertexArray()!;gl.bindVertexArray(vao);const v=gl.createBuffer()!;gl.bindBuffer(gl.ARRAY_BUFFER,v);gl.bufferData(gl.ARRAY_BUFFER,p.loadedVertexData.vertexBuffers[0],gl.STATIC_DRAW);const index=gl.createBuffer()!;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.loadedVertexData.indexData,gl.STATIC_DRAW);const stride=p.loadedVertexLayout.vertexBufferStrides[0],offsets=p.loadedVertexLayout.vertexAttributeOffsets;
    for(const [name,attr,size,type,normalized]of [['position',9,3,gl.FLOAT,false],['color',11,4,gl.UNSIGNED_BYTE,true],['uv',13,2,gl.FLOAT,false]] as any[]){const loc=gl.getAttribLocation(program,name);if(offsets[attr]!==undefined){gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,type,normalized,stride,offsets[attr]);}else{gl.disableVertexAttribArray(loc);gl.vertexAttrib4f(loc,1,1,1,1);}}
    mesh={vao,count:p.loadedVertexData.totalIndexCount};buffers.set(p,mesh);
   }
   gl.useProgram(program);gl.bindVertexArray(mesh.vao);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.uniform1i(gl.getUniformLocation(program,'artwork'),0);gl.uniformMatrix4fv(gl.getUniformLocation(program,'joint'),false,j.jointMtx);
   const c=t.constant||material.diffuse;gl.uniform4f(gl.getUniformLocation(program,'tint'),c.r,c.g,c.b,material.alpha*((t.data.tobj.tevDesc?.active&8)?c.a:1));
   gl.uniformMatrix4fv(gl.getUniformLocation(program,'uvMatrix'),false,t.textureMatrix);gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_SHORT,0);
  }}
 }
 const sheet=document.createElement('canvas');sheet.width=7680;sheet.height=750;const paint=sheet.getContext('2d',{colorSpace} as any)!;
 try{for(let i=0;i<50;i++){
  const f=i<25?i*2:50+(i-25)*2;
  seek(scene.root.allJObjs[0],0);scene.root.calcAnim(0);seek(scene.root.allJObjs[2],f);scene.root.allJObjs[2].calcAnim(0);seek(scene.root.allJObjs[4],f<50?49:50);scene.root.allJObjs[4].calcAnim(0);scene.root.calcMtx({} as any);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,768,150);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.colorMask(true,true,true,true);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
  await draw(scene.root.allJObjs[2]);if(f>=50)await draw(scene.root.allJObjs[8]);paint.drawImage(canvas,(i%10)*768,Math.floor(i/10)*150);
  if(i%8===7)await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
 }
 const probe=paint.getImageData(0,0,768,150).data;if(!probe.some((value,index)=>index%4===3&&value>0))throw Error('Original menu sprite contains no visible pixels');
 if(document.body.dataset.meleePresentation==='fallback')return;
 const blob=await new Promise<Blob|null>(r=>sheet.toBlob(r));if(!blob)throw Error('Menu sprite export failed');const url=URL.createObjectURL(blob);const image=new Image();image.src=url;await image.decode();URL.revokeObjectURL(url);if(document.body.dataset.meleePresentation==='fallback')return;(window as any).HubMelee.buttonSheet=image;(window as any).HubMelee.buttonFrames=25;(window as any).HubMelee.buttonColorSpace=colorSpace;try{installButtonPainter(image,colorSpace);}catch(error){console.warn('Using canvas menu resizing fallback',error);}document.body.classList.add('melee-native-controls');document.body.dataset.meleeButtons='ready';(window as any).HubUIReady?.settle();
 }finally{scene.destroy(device);gl.getExtension('WEBGL_lose_context')?.loseContext();}
}
