from pathlib import Path
import runpy,shutil
root=Path(__file__).parent
for name in ['build-menu-font.py','build-sis-font.py']:runpy.run_path(str(root/name),run_name='__main__')
for name in ['menu-lettering.ttf','sis-lettering.ttf']:shutil.copy2(root/'local-artwork'/name,root.parent/'melee-assets'/name)
