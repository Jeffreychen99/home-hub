"""Decode menu01.hps from the user's own ISO; no external game data.
Format references: vgmstream/src/meta/halpst.c, layout/blocked_halpst.c,
and coding/ngc_dsp_decoder.c (https://github.com/vgmstream/vgmstream).
"""
from pathlib import Path
import struct,sys,wave,array,json
track=sys.argv[3] if len(sys.argv)>3 else 'menu01.hps'
iso=Path(sys.argv[1]);output=Path(sys.argv[2]);output.parent.mkdir(parents=True,exist_ok=True)
u=lambda b,o:struct.unpack_from('>I',b,o)[0]
with iso.open('rb')as f:
 f.seek(0x424);at,size=struct.unpack('>II',f.read(8));f.seek(at);fst=f.read(size);count=u(fst,8);names=fst[count*12:]
 for i in range(1,count):
  tag,at,size=struct.unpack_from('>III',fst,12*i)
  if tag>>24:continue
  name=names[tag&0xffffff:names.index(b'\0',tag&0xffffff)].decode()
  if name==track:f.seek(at);data=f.read(size);break
 else:raise ValueError('menu01.hps not present')
assert data[:8]==b' HALPST\0'
rate,channels=u(data,8),u(data,12);assert channels==2
coefs=[struct.unpack_from('>16h',data,0x20+0x38*ch)for ch in range(channels)];hist=[[0,0]for ch in range(channels)]
def samples(n):return n//16*14+max(0,n%16-2)
offset=0x80;seen={};total=0
with wave.open(str(output),'wb')as out:
 out.setnchannels(channels);out.setsampwidth(2);out.setframerate(rate)
 while offset not in seen and 0<=offset<len(data):
  seen[offset]=total;block=u(data,offset)//channels;size=samples(u(data,offset+4)+1);next_offset=u(data,offset+8);decoded=[]
  for ch in range(channels):
   raw=data[offset+0x20+ch*block:offset+0x20+(ch+1)*block];values=array.array('h');h1,h2=hist[ch]
   for at in range(0,len(raw)-7,8):
    frame=raw[at:at+8];scale=1<<(frame[0]&15);predictor=min(frame[0]>>4,7);a,b=coefs[ch][predictor*2:predictor*2+2]
    for j in range(14):
     value=(frame[1+j//2]>>(4 if j%2==0 else 0))&15
     if value>=8:value-=16
     value=max(-32768,min(32767,((value*scale<<11)+1024+a*h1+b*h2)>>11));values.append(value);h2,h1=h1,value
   decoded.append(values[:size]);hist[ch]=[h1,h2]
  n=min(map(len,decoded));pcm=array.array('h',(decoded[ch][i]for i in range(n)for ch in range(channels)))
  if sys.byteorder!='little':pcm.byteswap()
  out.writeframes(pcm.tobytes());total+=n;offset=next_offset
metadata=dict(source=track,sampleRate=rate,loopStart=seen.get(offset,0)/rate,loopEnd=total/rate)
output.with_suffix('.json').write_text(json.dumps(metadata,indent=2));print(metadata)
