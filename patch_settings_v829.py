"""Patch the user's CURRENT v8.28 index.html without replacing unrelated app files.
Usage: python patch_settings_v829.py /path/to/repository
"""
from pathlib import Path
import sys,re
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path('.')
index=root/'index.html'
if not index.is_file():raise SystemExit('index.html niet gevonden in opgegeven map')
s=index.read_text(encoding='utf-8')
if 'settings-menu-layout.js' in s:raise SystemExit('De menuwijziging is al aanwezig')
for key in ['id="settingsCategory2"','id="settingsCategory4"','id="adminBtn"','id="usernameSettings"']:
 if key not in s:raise SystemExit('Vereist element ontbreekt: '+key)
# Include script AFTER existing module and classic scripts, before closing body.
s=s.replace('</body>','<script defer src="./settings-menu-layout.js?v=8.29"></script>\n</body>',1)
s=s.replace('8.28','8.29')
index.write_text(s,encoding='utf-8')
source=Path(__file__).with_name('settings-menu-layout.js')
(root/'settings-menu-layout.js').write_bytes(source.read_bytes())
for name in ['sw.js','README.md','help.html','HELP_GEBRUIKERS.md','HELP_NL.md','HELP_EN.md','HELP_ES.md']:
 p=root/name
 if not p.is_file():continue
 text=p.read_text(encoding='utf-8').replace('8.28','8.29').replace('8-28','8-29')
 if name=='sw.js':
  # Best effort: cache new script next to the existing app.js entry if listed.
  for anchor in ["'./app.js'","'app.js'",'"./app.js"','"app.js"']:
   if anchor in text:
    text=text.replace(anchor,anchor+", './settings-menu-layout.js'",1);break
 if name=='README.md':text='## v8.29\n- Contact met beheerder en Admin zijn zelfstandige hoofdmenu-opties onder Instellingen.\n- Mijn gebruikersnaam staat onder Onderhoud en informatie.\n- De lege categorie Account en beheer is verwijderd.\n- Bestaande ID’s, knoppen en rechten zijn behouden.\n\n'+text
 p.write_text(text,encoding='utf-8')
print('Aangepast:',index,'en settings-menu-layout.js; geen Firebase-regels gewijzigd.')
