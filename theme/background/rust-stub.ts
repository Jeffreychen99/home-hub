const PixelFormat={I4:0,I8:1,IA4:2,IA8:3,RGB565:4,RGB5A3:5,RGBA8:6,C4:8,C8:9,C14X2:10,CMPR:14};
const PaletteFormat={IA8:0,RGB565:1,RGB5A3:2};
function decode_texture(fmt:number,pfmt:number,src:Uint8Array,pal:Uint8Array|undefined,w:number,h:number){
 const out=new Uint8Array(w*h*4);let at=0;
 const dims:{[key:number]:number[]}={0:[8,8],1:[8,4],2:[8,4],3:[4,4],4:[4,4],5:[4,4],6:[4,4],8:[8,8],9:[8,4],10:[4,4]};
 if(fmt===14){
  const rgb=(v:number)=>[((v>>>11)&31)*255/31,((v>>>5)&63)*255/63,(v&31)*255/31,255];
  for(let by=0;by<h;by+=8)for(let bx=0;bx<w;bx+=8)for(let block=0;block<4;block++){
   const a=(src[at]<<8)|src[at+1],b=(src[at+2]<<8)|src[at+3],ca=rgb(a),cb=rgb(b),colors=[ca,cb];
   if(a>b){colors.push(ca.map((v,i)=>i===3?255:(2*v+cb[i])/3),ca.map((v,i)=>i===3?255:(v+2*cb[i])/3));}
   else{colors.push(ca.map((v,i)=>i===3?255:(v+cb[i])/2),[0,0,0,0]);}
   for(let y=0;y<4;y++)for(let x=0;x<4;x++){const px=bx+(block%2)*4+x,py=by+(block>>1)*4+y;if(px<w&&py<h)out.set(colors[(src[at+4+y]>>((3-x)*2))&3],(py*w+px)*4);}at+=8;
  }return out;
 }
 const [bw,bh]=dims[fmt]||[];if(!bw)throw Error('Unsupported menu texture '+fmt);
 function color(v:number,f:number):number[]{if(f===0)return[v&255,v&255,v&255,v>>>8];if(f===1)return[((v>>>11)&31)*255/31,((v>>>5)&63)*255/63,(v&31)*255/31,255];if(v&0x8000)return[((v>>>10)&31)*255/31,((v>>>5)&31)*255/31,(v&31)*255/31,255];return[((v>>>8)&15)*17,((v>>>4)&15)*17,(v&15)*17,((v>>>12)&7)*255/7]}
 for(let by=0;by<h;by+=bh)for(let bx=0;bx<w;bx+=bw){
  const base=at;
  for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){
   const n=y*bw+x;let rgba:number[];
   if(fmt===0||fmt===8){const v=(src[base+(n>>>1)]>>>((1-(n&1))*4))&15;if(fmt===0)rgba=[v*17,v*17,v*17,v*17];else{const p=v*2;rgba=color((pal![p]<<8)|pal![p+1],pfmt)}}
   else if(fmt===1){const v=src[base+n];rgba=[v,v,v,v]}
   else if(fmt===2){const v=src[base+n];rgba=[(v&15)*17,(v&15)*17,(v&15)*17,(v>>>4)*17]}
   else if(fmt===9||fmt===10){const index=fmt===9?src[base+n]:((src[base+n*2]<<8)|src[base+n*2+1])&16383;rgba=color((pal![index*2]<<8)|pal![index*2+1],pfmt)}
   else if(fmt===6){rgba=[src[base+n*2+1],src[base+32+n*2],src[base+33+n*2],src[base+n*2]]}
   else rgba=color((src[base+n*2]<<8)|src[base+n*2+1],fmt===3?0:fmt===4?1:2);
   if(bx+x<w&&by+y<h)out.set(rgba,((by+y)*w+bx+x)*4);
  }
  at+=fmt===0||fmt===8?bw*bh/2:fmt===1||fmt===2||fmt===9?bw*bh:fmt===6?bw*bh*4:bw*bh*2;
 }
 return out;
}
class ConvexHull{
 planes:number[][]=[];clear(){this.planes=[]}push_plane(a:number,b:number,c:number,d:number){this.planes.push([a,b,c,d])}free(){}copy(){const h=new ConvexHull();h.planes=this.planes.map(p=>p.slice());return h}
 js_contains_point(v:Float32Array){return this.planes.every(p=>p[0]*v[0]+p[1]*v[1]+p[2]*v[2]+p[3]>=0)}
}
export const rust={PixelFormat,PaletteFormat,decode_texture,ConvexHull};export async function loadRustLib(){}
