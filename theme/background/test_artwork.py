import unittest
import string,json
from pathlib import Path
from PIL import Image
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont
from smooth_outline import contours,draw_smooth_glyph

class ArtworkTests(unittest.TestCase):
 def test_full_ring_has_four_matching_quadrants(self):
  image=Image.open(Path(__file__).parent.parent/'melee-assets/ring-full.png').getchannel('A')
  self.assertEqual(image.size,(128,128))
  self.assertEqual(list(image.getdata()),list(image.transpose(Image.FLIP_LEFT_RIGHT).getdata()))
  self.assertEqual(list(image.getdata()),list(image.transpose(Image.FLIP_TOP_BOTTOM).getdata()))
  for left,top,right,bottom in [(0,0,64,64),(64,0,128,64),(0,64,64,128),(64,64,128,128)]:
   self.assertGreater(sum(image.crop((left,top,right,bottom)).getdata()),0)
 def test_capitals_share_baseline_and_straight_stems(self):
  font=TTFont(Path(__file__).parent.parent/'melee-assets/menu-lettering.ttf'); cmap=font.getBestCmap();glyf=font['glyf']
  for c in 'EFH':
   g=glyf[cmap[ord(c)]];self.assertEqual((g.yMin,g.yMax),(0,750));self.assertTrue(all(flag&1 for flag in g.flags))
  g=glyf[cmap[ord('O')]];self.assertEqual((g.yMin,g.yMax),(-8,758));self.assertEqual(g.numberOfContours,2)
  self.assertLess(glyf[cmap[ord('p')]].yMin,0)
 def test_smoothing_preserves_counter_and_disconnected_accent(self):
  ring={(x,y)for x in range(12)for y in range(18)if x<3 or x>8 or y<3 or y>14}
  shape=ring|{(x,y)for x in range(3,7)for y in range(-4,-2)}
  pen=TTGlyphPen(None);draw_smooth_glyph(pen,shape,35,18)
  self.assertEqual(pen.glyph().numberOfContours,len(contours(shape)))
 def test_both_alphabets_have_safe_advances_and_source_topology(self):
  root=Path(__file__).parent;assets=root.parent/'melee-assets'
  for family in ['menu','sis']:
   font=TTFont(assets/(family+'-lettering.ttf'));cmap=font.getBestCmap()
   provenance=json.loads((root/'local-artwork'/('lettering-provenance.json' if family=='menu' else 'sis-provenance.json')).read_text())
   for c in string.ascii_letters+string.digits+'.,:;!?-+()/':
    with self.subTest(family=family,letter=c):
     self.assertIn(ord(c),cmap);g=font['glyf'][cmap[ord(c)]]
     advance,bearing=font['hmtx'][cmap[ord(c)]]
     self.assertGreaterEqual(bearing,0);self.assertGreater(advance,g.xMax-g.xMin+bearing)
     source=provenance[c]
     if 'sisIndex' in source:
      image=Image.open(root/'local-artwork/sis'/(str(source.get('sourceCodepoint',ord(c)))+'.png'))
      shape={(x,y) for x in range(32) for y in range(32) if image.getpixel((x,y))>128}
     else:
      image=Image.open(root/'local-artwork'/(str(source['texture'])+'.png'));left,right=source['x']
      shape={(x,y) for x in range(left,right) for y in range(image.height) if image.getpixel((x,y))[0]*image.getpixel((x,y))[3]/255>150}
     self.assertEqual(g.numberOfContours,len(contours(shape)), 'source counters/dots changed')
 def test_reconstructed_lowercase_preserves_horizontal_crossbars(self):
  for family in ['menu','sis']:
   font=TTFont(Path(__file__).parent.parent/'melee-assets'/(family+'-lettering.ttf'));cmap=font.getBestCmap()
   for c,y in [('e',225),('f',411),('t',421)]:
    with self.subTest(family=family,letter=c):
     g=font['glyf'][cmap[ord(c)]]
     self.assertTrue(any(a[1]==b[1]==y and abs(a[0]-b[0])>70 and g.flags[i-1]&1 and g.flags[i]&1
                         for i,(a,b) in enumerate(zip(g.coordinates,g.coordinates[1:]),1)))
 def test_straight_letter_edges_and_shared_vertical_metrics(self):
  for family in ['menu','sis']:
   font=TTFont(Path(__file__).parent.parent/'melee-assets'/(family+'-lettering.ttf'));cmap=font.getBestCmap();glyphs=font.getGlyphSet()
   for c in 'EFHILT il'.replace(' ',''):
    g=font['glyf'][cmap[ord(c)]]
    self.assertTrue(all(flag&1 for flag in g.flags),(family,c))
    self.assertEqual((g.yMin,g.yMax),(0,750),(family,c))
    start=0
    for end in g.endPtsOfContours:
     points=list(g.coordinates[start:end+1]);start=end+1
     for a,b in zip(points,points[1:]+points[:1]):
      self.assertTrue(a[0]==b[0] or a[1]==b[1],(family,c,a,b))
   for c in 'AKMNVWXYZkvwxyz':
    self.assertTrue(all(flag&1 for flag in font['glyf'][cmap[ord(c)]].flags),(family,c))
   for c in string.ascii_uppercase+string.digits:
    pen=BoundsPen(glyphs);glyphs[cmap[ord(c)]].draw(pen)
    expected=(-8,758) if c in 'OCGQS' else (0,750)
    self.assertAlmostEqual(pen.bounds[1],expected[0],delta=1,msg=(family,c))
    self.assertAlmostEqual(pen.bounds[3],expected[1],delta=1,msg=(family,c))
   for c in 'gpqy':
    g=font['glyf'][cmap[ord(c)]];self.assertLess(g.yMin,-100)
   for c in 'ij':self.assertEqual(font['glyf'][cmap[ord(c)]].numberOfContours,2)
if __name__=='__main__':unittest.main()
