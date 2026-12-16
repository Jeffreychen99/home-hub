from pathlib import Path
import json,sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from PIL import Image
from smooth_outline import draw_smooth_glyph, draw_pixel_glyph, draw_straight_letter, aligned_vertical_bounds, draw_shoulder_letter, draw_label_letter
from statistics import median
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.cu2quPen import Cu2QuPen
p=Path(__file__).parent/'local-artwork';labels=json.loads((p/'labels.json').read_text());labels['193']='Stock';glyphs={};provenance={}
reference={'65','66','68','69'};records=[]
for key,label in labels.items():
 im=Image.open(p/(key+'.png'));pix=im.load();mask={(x,y)for x in range(im.width)for y in range(im.height)if pix[x,y][0]*pix[x,y][3]/255>150}
 cols=[any((x,y)in mask for y in range(im.height))for x in range(im.width)];runs=[];start=None
 for x,v in enumerate(cols+[False]):
  if v and start is None:start=x
  if not v and start is not None:runs.append((start,x));start=None
 chars=label.replace(' ','')
 if len(chars)!=len(runs):continue
 samples=[(ch,left,right,{(x-left,y)for x,y in mask if left<=x<right})for ch,(left,right)in zip(chars,runs)]
 # Textures are fitted labels, not a font atlas: infer their baseline without descenders.
 bottoms=[max(y for x,y in shape)for ch,left,right,shape in samples if ch.isalpha()and ch not in 'gjpqyQ']
 tops=[min(y for x,y in shape)for ch,left,right,shape in samples if ch.isupper()and ch!='Q']
 if not bottoms or not tops:continue
 baseline=median(bottoms);cap=baseline-median(tops)+1
 if cap<=0:continue
 scale=750/cap
 for ch,left,right,shape in samples:records.append(dict(ch=ch,key=key,label=label,left=left,right=right,shape=shape,scale=scale,baseline=baseline,cap=cap))
# Undo per-label horizontal fitting using characters shared with the actual 1-P labels.
widths={}
for row in records:
 if row['key']in reference:widths.setdefault(row['ch'],[]).append((row['right']-row['left'])*row['scale'])
targets={ch:median(values)for ch,values in widths.items()}
factors={}
for key in labels:
 ratios=[targets[row['ch']]/((row['right']-row['left'])*row['scale'])for row in records if row['key']==key and row['ch']in targets and row['ch'].isalpha()]
 factors[key]=median(ratios)if ratios else 1
for row in records:
 ch=row['ch'];rank=(row['key']in reference,row['cap'],row['right']-row['left'])
 if ch not in glyphs or rank>glyphs[ch][2]:
  glyphs[ch]=(row['shape'],row['scale'],rank,row['baseline'],row['right']-row['left'])
  provenance[ch]={'texture':int(row['key']),'label':row['label'],'x':[row['left'],row['right']],'baseline':row['baseline'],'capPixels':row['cap'],'widthCorrection':factors[row['key']]}
# Complete the display alphabet with original SIS glyphs when no menu-label sample exists.
sis=json.loads((p/'sis/mapping.json').read_text())
for ch in sis:
 if ch in glyphs or not 32<ord(ch)<127:continue
 im=Image.open(p/'sis'/(str(ord(ch))+'.png'));mask={(x,y)for y in range(32)for x in range(32)if im.getpixel((x,y))>128}
 if not mask:continue
 left=min(x for x,y in mask);right=max(x for x,y in mask)+1
 glyphs[ch]=({(x-left,y)for x,y in mask},750/26,(right-left)*750/26,26,right-left);provenance[ch]={'sisIndex':sis[ch]['index']}
fb=FontBuilder(1000,isTTF=True);order=['.notdef','space']+['uni%04X'%ord(c)for c in sorted(glyphs)];fb.setupGlyphOrder(order);fb.setupCharacterMap({32:'space',**{ord(c):'uni%04X'%ord(c)for c in glyphs}});out={};metrics={}
for name in ['.notdef','space']:out[name]=TTGlyphPen(None).glyph();metrics[name]=(300,0)
for c,(shape,scale,score,bottom,width)in glyphs.items():
 recording=RecordingPen()
 if ord(c)<128:draw_smooth_glyph(recording,shape,scale,bottom,tolerance=.2,linear=c in "AKMNVWXYZkvwxyz")
 else:draw_pixel_glyph(recording,shape,scale,bottom)
 bounds=BoundsPen(None);recording.replay(bounds);xmin,ymin,xmax,ymax=bounds.bounds
 factor=provenance[c].get('widthCorrection',1)
 # Align capitals independently of the descenders in the sampled source word.
 vertical=aligned_vertical_bounds(c)
 low,high=vertical or (ymin,ymax)
 sy=(high-low)/(ymax-ymin);dy=low-ymin*sy
 pen=TTGlyphPen(None)
 if c in 'Mtefbd':
  bearing=round(.5*scale*factor)
  w=(xmax-xmin)*factor
  draw_label_letter(Cu2QuPen(pen,max_err=.5,reverse_direction=False),c,bearing,w)
  advance=round((width+1.5)*scale*factor)
  provenance[c]['construction']='Source-proportioned flat terminals and continuous bowls'
 elif c in 'hmn':
  x=round(.5*scale*factor);w=round((xmax-xmin)*factor)
  draw_shoulder_letter(Cu2QuPen(pen,max_err=.5,reverse_direction=False),c,x,w,125)
  advance=round(w+1.5*scale*factor);bearing=x
  provenance[c]['construction']='Source-proportioned continuous shoulders and parallel stems'
 elif c=='O':
  # Match the source oval's proportions with continuous, uniform curves.
  width_o=(xmax-xmin)*factor;cx=width_o/2+round(.5*scale*factor);cy=375;rx=width_o/2;ry=383;k=.5522847498
  curve=Cu2QuPen(pen,max_err=.5,reverse_direction=False)
  for xr,yr,direction in [(rx,ry,1),(rx-125,ry-100,-1)]:
   curve.moveTo((cx+xr,cy))
   curve.curveTo((cx+xr,cy+direction*k*yr),(cx+k*xr,cy+direction*yr),(cx,cy+direction*yr))
   curve.curveTo((cx-k*xr,cy+direction*yr),(cx-xr,cy+direction*k*yr),(cx-xr,cy))
   curve.curveTo((cx-xr,cy-direction*k*yr),(cx-k*xr,cy-direction*yr),(cx,cy-direction*yr))
   curve.curveTo((cx+k*xr,cy-direction*yr),(cx+xr,cy-direction*k*yr),(cx+xr,cy));curve.closePath()
  advance=round((width+1.5)*scale*factor);bearing=round(.5*scale*factor);provenance[c]['construction']='Source-proportioned oval with common cap and baseline'
 elif c in 'ILTil':
  x=round(.5*scale*factor);w=round((xmax-xmin)*factor);stem=125
  draw_straight_letter(pen,c,x,w,stem,100)
  w=stem if c in 'Iil' else w
  advance=round(w+1.5*scale*factor);bearing=x
  provenance[c]['construction']='Source-proportioned straight rails/stem with aligned cap or x-height'
 elif c=='H':
  # Keep both long stems and the crossbar straight; bitmap corner smoothing
  # must not bow the thin rails of the Home Hub label.
  x=round(.5*scale*factor);w=round((xmax-xmin)*factor);stem=125
  points=[(x,0),(x+stem,0),(x+stem,325),(x+w-stem,325),(x+w-stem,0),(x+w,0),(x+w,750),(x+w-stem,750),(x+w-stem,425),(x+stem,425),(x+stem,750),(x,750)]
  pen.moveTo(points[0])
  for point in points[1:]:pen.lineTo(point)
  pen.closePath();advance=round(w+1.5*scale*factor);bearing=x
  provenance[c]['construction']='Source-proportioned straight stems and crossbar; common cap and baseline'
 elif c in 'EF':
  # The reference has flat rails and a straight stem, not rounded bitmap bumps.
  ew=(glyphs['E'][4])*glyphs['E'][1]*provenance['E'].get('widthCorrection',1)
  x=round(.5*scale);w=round(ew);stem=125;rail=100;mid=round(w*.83)
  points=[(x,0),(x+stem,0)] if c=='F' else [(x,0),(x+w,0),(x+w,rail),(x+stem,rail)]
  points += [(x+stem,325),(x+mid,325),(x+mid,425),(x+stem,425),(x+stem,650),(x+w,650),(x+w,750),(x,750)]
  pen.moveTo(points[0])
  for point in points[1:]:pen.lineTo(point)
  pen.closePath();advance=round(ew+1.5*scale);bearing=x
  provenance[c]['construction']='Reference-aligned straight stem and arms'
 else:
  if vertical:provenance[c]['verticalBounds']=list(vertical)
  recording.replay(TransformPen(pen,(factor,0,0,sy,0,dy)))
  advance=round((width+1.5)*scale*factor);bearing=round(.5*scale*factor)
 name='uni%04X'%ord(c);out[name]=pen.glyph();out[name].recalcBounds(None)
 # Sidebearings must include actual contour bounds, including curve extrema.
 advance=max(advance,round(out[name].xMax-out[name].xMin+bearing+.5*scale))
 metrics[name]=(advance,bearing)
fb.setupGlyf(out);fb.setupHorizontalMetrics(metrics);fb.setupHorizontalHeader(ascent=900,descent=-200);fb.setupNameTable({'familyName':'Melee Menu Artwork','styleName':'Regular','uniqueFontIdentifier':'LocalMeleeMenuArtwork-1','fullName':'Melee Menu Artwork','psName':'MeleeMenuArtwork'});fb.setupOS2(sTypoAscender=900,sTypoDescender=-200,usWinAscent=950,usWinDescent=250,sCapHeight=750);fb.setupPost();fb.setupMaxp();fb.save(p/'menu-lettering.ttf');(p/'lettering-provenance.json').write_text(json.dumps(provenance,indent=2));print('Built',len(glyphs),'original letterforms')
