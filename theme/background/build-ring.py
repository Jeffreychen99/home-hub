from pathlib import Path
from PIL import Image
root=Path(__file__).parent.parent/'melee-assets'
quarter=Image.open(root/'ring.png');w,h=quarter.size
ring=Image.new('RGBA',(2*w,2*h));ring.paste(quarter,(0,h));ring.paste(quarter.transpose(Image.FLIP_LEFT_RIGHT),(w,h));ring.paste(quarter.transpose(Image.FLIP_TOP_BOTTOM),(0,0));ring.paste(quarter.transpose(Image.FLIP_LEFT_RIGHT).transpose(Image.FLIP_TOP_BOTTOM),(w,0));ring.save(root/'ring-full.png')
