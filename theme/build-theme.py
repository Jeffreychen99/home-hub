"""Rebuild shared theme outputs for the locally enabled adapters."""
from pathlib import Path
import json, os, re, subprocess, sys

root = Path(__file__).resolve().parent
hub = root.parent
config = Path(os.environ.get("HUB_CONFIG", hub / "integrations.local.json")).resolve()
adapters = json.loads(config.read_text())["adapters"] if config.exists() else []
destinations = [hub / "public"]
marker = '/* Shared Home Hub theme:'
shared = (root / 'theme.css').read_text()
utilities = (root / 'utility-controls.css').read_text()
utilities += '\n@media(max-width:700px){\n' + utilities.replace('.hub-utility-tool','.hub-nav-tab') + '\nhtml body .hub-nav-tab{font-size:16px!important;padding-inline:10px!important}\nhtml body .hub-control.hub-nav-tab:not(.hub-compact):not(.melee-row)>.hub-control-label{transform:none!important}\n}\n'

def text(name):
    return (root / name).read_text()

def render(base, layout, extra=""):
    return (base + shared + layout + text("controls.css") + text("feature-scenes.css")
            + text("feature-layouts.css") + utilities + text("back-navigation.css")
            + extra + text("readiness.css") + text("playtest-start.css"))

(hub / "core/compiled.css").write_text(render(text("base.css"), text("hub.css")))
for directory in adapters:
    folder = config.parent / directory
    spec = json.loads((folder / "view.json").read_text())
    build = spec.get("build", {})
    if build.get("prepare"):
        subprocess.run([sys.executable, str(folder / build["prepare"])],check=True)
    if "css" not in build:
        continue
    target = folder / build["css"]
    base = target.read_text().split(marker)[0]
    extra = (folder / build["extra"]).read_text() if build.get("extra") else ""
    css = render(base, (folder / build["theme"]).read_text(), extra)
    target.write_text(css + (folder / spec["styles"]).read_text())
    destinations.append(target.parent)

# Local, user-supplied Melee menu scene and self-contained WebGL player.
import shutil
for directory in destinations:
    if not directory.is_dir(): continue
    shutil.copy2(root / 'melee-background.js',directory / 'melee-background.js')
    if not (root / 'melee-assets/menu.dat').exists(): continue
    (directory / 'melee-assets').mkdir(exist_ok=True)
    shutil.copy2(root / 'melee-assets/menu.dat',directory / 'melee-assets/menu.dat')
    for name in ['character-background.dat','stage-background.dat']:
        shutil.copy2(root / 'melee-assets' / name,directory / 'melee-assets' / name)
        import gzip
        (directory / 'melee-assets' / (name+'.gz')).write_bytes(gzip.compress((root / 'melee-assets' / name).read_bytes(),mtime=0))
    shutil.copy2(root / 'melee-assets/ring-full.png',directory / 'melee-assets/ring.png')
    shutil.copy2(root / 'melee-assets/ring-full.png',directory / 'melee-assets/ring-full.png')

for directory in destinations:
    if not directory.is_dir() or not (root / "melee-assets/menu.dat").exists(): continue
    for name in ["menu-lettering.ttf", "sis-lettering.ttf", "frame.png"]:
        shutil.copy2(root / "melee-assets" / name,directory / "melee-assets" / name)

for directory in destinations:
    if not directory.is_dir() or not (root / 'melee-assets/menu.dat').exists(): continue
    for name in ['character-tray.png', 'stage-light.png', 'stage-frame.png', 'stage-tile.png']:
        shutil.copy2(root / 'melee-assets' / name,directory / 'melee-assets' / name)


# Refresh local compatibility files for a running API, without restarting it.
subprocess.run(["node", str(hub / "core/export.mjs")], cwd=hub, check=True)
