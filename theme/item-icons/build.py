#!/usr/bin/env python3
"""Export original inventory artwork offline using the shared engine."""
from pathlib import Path
import subprocess,json
hub=Path(__file__).resolve().parents[2]
endless=hub.parent/'endless-apple'
subprocess.run([str(endless/'client/scripts/dotnet-local.sh'),'run','--project',str(Path(__file__).with_name('ItemIcons.csproj')),'--',str(endless/'.local/official-0460'),str(hub/'public/eo-item-icons')],cwd=endless,check=True)

hunts=json.loads((endless/'playthrough/scripts/hunts.json').read_text())['hunts']
ids=sorted({hunt.get('monsterDefinitionId') or hunt['primaryMonsters'][0]['id'] for hunt in hunts})
subprocess.run([str(endless/'client/scripts/dotnet-local.sh'),'run','--project',str(Path(__file__).with_name('ItemIcons.csproj')),'--','--npcs',str(endless/'.local/official-0460'),str(hub/'public/eo-npc-icons'),','.join(map(str,ids))],cwd=endless,check=True)
