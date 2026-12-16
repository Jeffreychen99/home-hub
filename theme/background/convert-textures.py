from pathlib import Path
from PIL import Image
import json
p=Path(__file__).parent/'local-artwork'
for t in json.loads((p/'textures.json').read_text()):Image.frombytes('RGBA',(t['width'],t['height']),(p/(str(t['n'])+'.rgba')).read_bytes()).save(p/(str(t['n'])+'.png'))
