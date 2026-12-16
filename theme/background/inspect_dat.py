from pathlib import Path
import struct,json
class Dat:
 def __init__(self,p):
  self.raw=Path(p).read_bytes();size,self.size,self.rel,self.pub,self.ext=struct.unpack_from('>5I',self.raw);self.d=self.raw[32:32+self.size];o=32+self.size+self.rel*4;strings=o+(self.pub+self.ext)*8
  self.symbols={}
  for i in range(self.pub):
   at,name=struct.unpack_from('>II',self.raw,o+i*8);pos=strings+name;self.symbols[self.raw[pos:self.raw.index(b'\0',pos)].decode()]=at
 def u(self,o):return struct.unpack_from('>I',self.d,o)[0]
 def f(self,o,n=1):return struct.unpack_from('>'+str(n)+'f',self.d,o)
 def joints(self,at,depth=0):
  while at:
   yield at,depth
   if self.u(at+8):yield from self.joints(self.u(at+8),depth+1)
   at=self.u(at+12)
if __name__=='__main__':
 d=Dat('work/melee-reference/MnMaAll.usd');print({k:v for k,v in d.symbols.items() if 'Back' in k or k in ['MenMain_cam','MenMain_fog']})
 for j,depth in d.joints(d.symbols['MenMainBack_Top_joint']):
  meshes=[];o=d.u(j+16)
  while o:
   mat=d.u(o+8);tex=d.u(mat+8);poly=d.u(o+12);ts=[]
   while tex:
    image=d.u(tex+76);ts.append(dict(at=tex,image=image,head=d.d[image:image+24].hex(),uv=d.f(tex+16,9),flags=hex(d.u(tex+64))))
    tex=d.u(tex+4)
   meshes.append(dict(mat=mat,poly=poly,textures=ts));o=d.u(o+4)
  print(dict(joint=j,depth=depth,flags=hex(d.u(j+4)),srt=d.f(j+20,9),meshes=meshes))
