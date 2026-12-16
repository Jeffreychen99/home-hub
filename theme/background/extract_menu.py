from pathlib import Path
import struct,json,sys
iso=Path(sys.argv[1]);output=Path(sys.argv[2]);output.mkdir(parents=True,exist_ok=True)
u=lambda b,o=0:struct.unpack_from('>I',b,o)[0]
with iso.open('rb') as f:
 f.seek(0x424);offset,size=struct.unpack('>II',f.read(8));f.seek(offset);fst=f.read(size)
 count=u(fst,8);strings=fst[count*12:];found=[]
 for i in range(1,count):
  tag,at,length=struct.unpack_from('>III',fst,i*12)
  if tag>>24:continue
  p=tag&0xffffff;name=strings[p:strings.index(b'\0',p)].decode()
  if name.startswith(('MnMa','SdMenu')):
   f.seek(at);data=f.read(length);(output/name).write_bytes(data);found.append((name,length))
print(found)
