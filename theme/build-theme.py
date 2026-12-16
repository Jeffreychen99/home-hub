#!/usr/bin/env python3
"""Rebuild the shared theme in existing CSS files, preserving their layout CSS.

Run from any directory. No npm dependencies or server restart required.
"""
from pathlib import Path
from html import escape
from subprocess import run, TimeoutExpired
from sys import executable
import json
import re
root = Path(__file__).resolve().parent
hub = root.parent
projects = hub.parent
marker = '/* Shared Home Hub theme:'
shared = (root / 'theme.css').read_text()
utilities = (root / 'utility-controls.css').read_text()
utilities += '\n@media(max-width:700px){\n' + utilities.replace('.hub-utility-tool','.hub-nav-tab') + '\nhtml body .hub-nav-tab{font-size:16px!important;padding-inline:10px!important}\nhtml body .hub-control.hub-nav-tab:not(.hub-compact):not(.melee-row)>.hub-control-label{transform:none!important}\n}\n'
for target, adapter in [
    (hub / 'public/style.css', 'hub.css'),
    (projects / 'music-add/music_add/static/app.css', 'music.css'),
    (projects / 'finance-tracker/static/ui.css', 'finance.css'),
]:
    if not target.is_file(): continue
    original = target.read_text().split(marker)[0]
    target.write_text(original + shared + (root / adapter).read_text() + (root / 'controls.css').read_text() + (root / 'feature-scenes.css').read_text() + (root / 'feature-layouts.css').read_text() + utilities + (root / 'back-navigation.css').read_text() + ((root / 'finance-shell.css').read_text() if adapter == 'finance.css' else '') + (root / 'readiness.css').read_text() + (root / 'playtest-start.css').read_text())
    print(target)

# Publish membership from the same hunt definitions used by the launcher.
# A source-only UI build avoids restarting a Hub that may own an active runner.
hunts = projects / 'endless-apple/playthrough/scripts/hunts.json'
hunt_rows = json.loads(hunts.read_text())['hunts'] if hunts.is_file() else []
def optional_source(name):
    path = root / name
    return path.read_text() if path.exists() else ''
hunt_membership = {}
for hunt in hunt_rows:
    primary = hunt.get('primaryMonsters', [{'id':hunt['monsterDefinitionId'], 'name':hunt['monsterName']}])
    identity = str(hunt['mapId']) + ':' + ','.join(str(m['id']) for m in sorted(primary, key=lambda m:m['id']))
    names = lambda rows: list(dict.fromkeys(m['name'] for m in rows))
    hunt_membership[identity] = {'primary':names(primary), 'secondary':names(hunt.get('secondaryMonsters', [])), 'iconNpcId':hunt.get('monsterDefinitionId') or primary[0]['id']}
hunt_script = '\n;window.HubHuntMembership=' + json.dumps(hunt_membership, ensure_ascii=True) + ';\n'

# Distribute the same enhancement through existing permitted script routes.
controls_marker = '/* Shared Home Hub controls:'
motion_marker = '/* Shared Home Hub motion:'
labels = (root / 'control-labels.js').read_text()
def without_labels(code):
    return code.split('/* End shared Home Hub labels */\n',1)[1] if code.startswith('/* Shared Home Hub labels:') else code
for target in [hub / 'public/app.js', hub / 'public/endless.js', projects / 'music-add/music_add/static/app.js', projects / 'finance-tracker/static/tabs.js']:
    if not target.is_file(): continue
    original = without_labels(target.read_text()).split(motion_marker)[0].split(controls_marker)[0].rstrip()
    while original.endswith('\n;'):
        original = original[:-2].rstrip()
    menu_drag = (root / 'menu-drag.js').read_text()
    target.write_text(labels + original + '\n;\n' + ((root / 'style-guides.js').read_text() if target == hub / 'public/app.js' else '') + '\n' + (root / 'motion.js').read_text() + '\n' + menu_drag + '\n' + (root / 'family-navigation.js').read_text() + '\n' + (root / 'finance-shell.js').read_text() + '\n' + (root / 'feature-scenes.js').read_text() + '\n' + optional_source('scene-tracks.js') + '\n' + (root / 'controls.js').read_text() + '\n' + (root / 'back-navigation.js').read_text() + '\n' + (root / 'composer.js').read_text() + '\n' + (root / 'transitions.js').read_text() + '\n' + (root / 'readiness.js').read_text() + ('\n' + optional_source('melee-start-assets.js') + '\n' + (root / 'playtest-start.js').read_text() if target.parent == hub / 'public' else '') + (hunt_script if target.name == 'endless.js' else ''))
    print(target)

# Local, user-supplied Melee menu scene and self-contained WebGL player.
import shutil
for directory in [hub / 'public', projects / 'music-add/music_add/static', projects / 'finance-tracker/static']:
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

for directory in [hub / "public", projects / "music-add/music_add/static", projects / "finance-tracker/static"]:
    if not directory.is_dir() or not (root / "melee-assets/menu.dat").exists(): continue
    for name in ["menu-lettering.ttf", "sis-lettering.ttf", "frame.png"]:
        shutil.copy2(root / "melee-assets" / name,directory / "melee-assets" / name)

for directory in [hub / 'public', projects / 'music-add/music_add/static', projects / 'finance-tracker/static']:
    if not directory.is_dir() or not (root / 'melee-assets/menu.dat').exists(): continue
    for name in ['character-tray.png', 'stage-light.png', 'stage-frame.png', 'stage-tile.png']:
        shutil.copy2(root / 'melee-assets' / name,directory / 'melee-assets' / name)

# Publish only the name and ID from the existing local publication catalog.
# Keep it in the EO fragment and parse it when a name search is first used.
try:
    completed = run([executable, '-B', '-c', """
import json
from playthrough.automation.common.paths import map_assets
from playthrough.automation.lookup import bridge
assets = map_assets()
catalog = bridge.load_catalog(assets, bridge.catalog_fingerprint(assets))
print(json.dumps([[item['id'], item['name']] for item in catalog['items']
                  if item['id'] > 1 and item['name'].strip() and item['name'] != 'Unknown item'],
                 ensure_ascii=False, separators=(',', ':')))
"""], cwd=projects / 'endless-apple', check=False, capture_output=True, text=True, timeout=30)
    data = json.loads(completed.stdout) if completed.returncode == 0 else []
except (OSError, ValueError, TimeoutExpired):
    data = []
source = hub / 'public/endless.html'
catalog = escape(json.dumps(data, ensure_ascii=False, separators=(',', ':')), quote=False)
rendered, replacements = re.subn(r'(<template id="eo-auction-catalog">).*?(</template>)',
    lambda match: match[1] + catalog + match[2], source.read_text(), flags=re.DOTALL)
if replacements and not data and re.search(r'id="eo-auction-catalog">\s*\[\[', source.read_text()):
    raise RuntimeError("Auction catalog unavailable. Keeping the previous catalog.")
if replacements:
    source.write_text(rendered)
    print(f'Auction catalog: {len(data)} local names')

# Use the same Home Hub defaults as the chat bridge.
chat_defaults = json.loads((hub / 'chat-defaults.json').read_text())
model_label = f"{chat_defaults['model']} · {chat_defaults['effort'].capitalize()}"
for source in (hub / 'public/index.html', hub / 'public/endless.html'):
    html = source.read_text()
    rendered = re.sub(r'(<span id="chat-model"[^>]*>)[^<]*', lambda match: match[1] + escape(model_label), html)
    source.write_text(rendered)

# The dynamically loaded chat also owns safe labels when tested/loaded on its own.
chat_source=hub / 'public/chat.js'
chat_source.write_text(labels + without_labels(chat_source.read_text()))

# Compile feature entrypoints as lexical modules; never eval fetched page strings.
def entry(path):
    if not path.is_file(): return ''
    return without_labels(path.read_text()).split(motion_marker)[0].split(controls_marker)[0].rstrip().rstrip(';')
params='document,window,fetch,location,history,setInterval,setTimeout,requestAnimationFrame,Finance,MutationObserver,ResizeObserver,IntersectionObserver'
shared_runtime='\n'.join((root/name).read_text() for name in ['feature-scenes.js','controls.js','back-navigation.js','composer.js','transitions.js','playtest-start.js'])
finance_entry=entry(projects/'finance-tracker/static/tabs.js').replace('window.Finance={','Finance=window.Finance={')
music_entry=entry(projects/'music-add/music_add/static/app.js').replace('"/api/','"/music/api/').replace('"/media/','"/music/media/')
features={'infrastructure':'\n'.join((root/name).read_text() for name in ['family-navigation.js','finance-shell.js']),'shared':shared_runtime,'endless':entry(hub/'public/endless.js')+hunt_script,'music':music_entry,'finances':finance_entry,'chat':(hub/'public/chat.js').read_text()}
parent=hub/'public/app.js'
with parent.open('a') as output:
    output.write('\n'+(root/'app-routes.js').read_text()+'\n'+(root/'persistent-app.js').read_text())
    for name,code in features.items():
        output.write('\nwindow.HubFeatures.register('+json.dumps(name)+',function('+params+'){\n'+code+'\n});\n')

