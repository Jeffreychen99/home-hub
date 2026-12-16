from pathlib import Path
import json,sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from PIL import Image
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.cu2quPen import Cu2QuPen
from smooth_outline import draw_smooth_glyph, draw_pixel_glyph, draw_straight_letter, aligned_vertical_bounds, draw_shoulder_letter, draw_label_letter
p=Path(__file__).parent/'local-artwork';labels=json.loads((p/'labels.json').read_text());labels['193']='Stock';glyphs={};provenance={}
for key,label in labels.items():
 im=Image.open(p/(key+'.png')); pix=im.load(); mask={(x,y) for x in range(im.width)for y in range(im.height)if pix[x,y][0]*pix[x,y][3]/255>150};cols=[any((x,y)in mask for y in range(im.height))for x in range(im.width)];runs=[];start=None
 for x,v in enumerate(cols+[False]):
  if v and start is None:start=x
  if not v and start is not None:runs.append((start,x));start=None
 chars=label.replace(' ','')
 if len(chars)!=len(runs):continue
 ys=[y for x,y in mask];top,bottom=min(ys),max(ys);scale=750/(bottom-top+1)
 for ch,(left,right)in zip(chars,runs):
  shape={(x-left,y)for x,y in mask if left<=x<right};score=(right-left)*scale
  if ch not in glyphs or score>glyphs[ch][2]:glyphs[ch]=(shape,scale,score,bottom,right-left);provenance[ch]={'texture':int(key),'label':label,'x':[left,right]}
glyphs={};provenance={}
# Complete the display alphabet with original SIS glyphs when no menu-label sample exists.
sis=json.loads((p/'sis/mapping.json').read_text())
for ch in sis:
 if ch in glyphs or ord(ch)<=32:continue
 im=Image.open(p/'sis'/(str(ord(ch))+'.png'));mask={(x,y)for y in range(32)for x in range(32)if im.getpixel((x,y))>128}
 if not mask:continue
 left=min(x for x,y in mask);right=max(x for x,y in mask)+1
 glyphs[ch]=({(x-left,y)for x,y in mask},750/26,(right-left)*750/26,26,right-left);provenance[ch]={'sisIndex':sis[ch]['index']}
# SIS stores its hyphen-like source as U+2212; expose it for ASCII labels too.
if '−' in glyphs:
 glyphs['-']=glyphs['−'];provenance['-']={**provenance['−'],'sourceCodepoint':0x2212}
fb=FontBuilder(1000,isTTF=True);order=['.notdef','space']+['uni%04X'%ord(c)for c in sorted(glyphs)];fb.setupGlyphOrder(order);fb.setupCharacterMap({32:'space',**{ord(c):'uni%04X'%ord(c)for c in glyphs}});out={};metrics={}
for name in ['.notdef','space']:out[name]=TTGlyphPen(None).glyph();metrics[name]=(300,0)
for c,(shape,scale,score,bottom,width)in glyphs.items():
 pen=TTGlyphPen(None);recording=RecordingPen()
 if ord(c)<128:draw_smooth_glyph(recording,shape,scale,bottom,linear=c in 'AKMNVWXYZkvwxyz-')
 else:draw_pixel_glyph(recording,shape,scale,bottom)
 if c in 'Mtefbd':
  draw_label_letter(Cu2QuPen(pen,max_err=.5,reverse_direction=False),c,.5*scale,width*scale)
  provenance[c]['construction']='Source-proportioned flat terminals and continuous bowls'
 elif c in 'hmn':
  draw_shoulder_letter(Cu2QuPen(pen,max_err=.5,reverse_direction=False),c,.5*scale,width*scale,5*scale)
  provenance[c]['construction']='Source-proportioned continuous shoulders and parallel stems'
 elif c in 'EFHILT il'.replace(' ',''):
  stem=(7 if c in 'IT' else 5 if c in 'il' else 6)*scale
  draw_straight_letter(pen,c,.5*scale,width*scale,stem,2*scale,17/18)
  provenance[c]['construction']='Source-proportioned straight stem and rails'
 else:
  bounds=BoundsPen(None);recording.replay(bounds);vertical=aligned_vertical_bounds(c)
  if vertical and bounds.bounds:
   xmin,ymin,xmax,ymax=bounds.bounds;low,high=vertical;sy=(high-low)/(ymax-ymin)
   recording.replay(TransformPen(pen,(1,0,0,sy,0,low-ymin*sy)))
   provenance[c]['verticalBounds']=list(vertical)
  else:recording.replay(pen)
 name='uni%04X'%ord(c);out[name]=pen.glyph();out[name].recalcBounds(None)
 bearing=round(.5*scale);advance=max(round((width+1.5)*scale),round(out[name].xMax-out[name].xMin+bearing+.5*scale))
 metrics[name]=(advance,bearing)
fb.setupGlyf(out);fb.setupHorizontalMetrics(metrics);fb.setupHorizontalHeader(ascent=900,descent=-200);fb.setupNameTable({'familyName':'Melee SIS Artwork','styleName':'Regular','uniqueFontIdentifier':'LocalMeleeSISArtwork-1','fullName':'Melee SIS Artwork','psName':'MeleeSISArtwork'});fb.setupOS2(sTypoAscender=900,sTypoDescender=-200,usWinAscent=950,usWinDescent=250,sCapHeight=750);fb.setupPost();fb.setupMaxp();fb.save(p/'sis-lettering.ttf');(p/'sis-provenance.json').write_text(json.dumps(provenance,indent=2));print('Built',len(glyphs),'original letterforms')
