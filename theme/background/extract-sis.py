from pathlib import Path
import struct,unicodedata,json,sys
from PIL import Image
iso=Path(sys.argv[1]);u=lambda b,o=0:struct.unpack_from('>I',b,o)[0]
with iso.open('rb')as f:
 f.seek(0x420);offset=u(f.read(4));f.seek(offset);header=f.read(0x100);sections=[]
 for i in range(18):
  at=u(header,i*4);address=u(header,0x48+i*4);size=u(header,0x90+i*4)
  if size:sections.append((address,at,size))
 def read(address,size):
  for addr,at,length in sections:
   if addr<=address<addr+length:f.seek(offset+at+address-addr);return f.read(size)
  raise ValueError(hex(address))
 codes=read(0x8040c680,576);sjis=read(0x8040c8c0,576);metrics=read(0x8040cb00,576);atlas=read(0x8040cd40,287*512);out=Path(sys.argv[2]);out.mkdir(exist_ok=True);mapping={}
 for i in range(288):
  try:ch=unicodedata.normalize('NFKC',sjis[i*2:i*2+2].decode('shift_jis'))
  except:continue
  code=int.from_bytes(codes[i*2:i*2+2],'big')-0x2000
  if len(ch)!=1 or not 0<=code<287:continue
  raw=atlas[code*512:(code+1)*512];pixels=bytearray(1024);at=0
  for by in range(0,32,8):
   for bx in range(0,32,8):
    for y in range(8):
     for x in range(8):pixels[(by+y)*32+bx+x]=((raw[at+(y*8+x)//2]>>(4 if x%2==0 else 0))&15)*17
    at+=32
  im=Image.frombytes('L',(32,32),bytes(pixels));im.save(out/(str(ord(ch))+'.png'));mapping[ch]={'index':code,'margins':list(metrics[i*2:i*2+2])}
 (out/'mapping.json').write_text(json.dumps(mapping));print('SIS glyphs',len(mapping))
