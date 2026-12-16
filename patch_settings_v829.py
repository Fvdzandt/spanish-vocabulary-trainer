"""Update a local v8.28 Spanish A1 repository to v8.29, including all guides.
Usage: python patch_settings_v829.py /path/to/spanish-vocabulary-trainer
"""
from pathlib import Path
import sys,re,html
root=Path(sys.argv[1]) if len(sys.argv)>1 else Path('.')
index=root/'index.html'
if not index.is_file():raise SystemExit('index.html niet gevonden')
s=index.read_text(encoding='utf-8')
if 'settings-menu-layout.js' in s:raise SystemExit('v8.29 menupatch lijkt al toegepast')
for key in ['id="settingsCategory2"','id="settingsCategory4"','id="adminBtn"','id="usernameSettings"']:
 if key not in s:raise SystemExit('Vereist element ontbreekt: '+key)
notes={
'nl':('19. Nieuwe indeling van Instellingen (v8.29)','Instellingen bevat achtereenvolgens Oefenen, Weergave en geluid, Onderhoud en informatie, Contact met beheerder en Admin. Mijn gebruikersnaam staat nu onder Onderhoud en informatie. De lege groep Account en beheer is verwijderd. Contact met beheerder is een eigen knop direct boven Admin. Admin staat onderaan en is alleen zichtbaar voor bevoegde beheerders. De functies, gebruikersrechten en berichten blijven ongewijzigd.'),
'en':('19. New Settings layout (v8.29)','Settings now contains Practice, Appearance and sound, Maintenance and information, Contact administrator and Admin, in that order. My username is under Maintenance and information. The empty Account and administration group has been removed. Contact administrator is a separate button directly above Admin. Admin is at the bottom and visible only to authorized administrators. Existing functions, permissions and messages are unchanged.'),
'es':('19. Nueva organización de Configuración (v8.29)','Configuración contiene Practicar, Apariencia y sonido, Mantenimiento e información, Contactar con administración y Administración, en ese orden. Mi nombre de usuario está en Mantenimiento e información. Se ha eliminado la sección vacía Cuenta y administración. Contactar con administración es un botón independiente justo encima de Administración. Administración está al final y solo es visible para administradores autorizados. Las funciones, los permisos y los mensajes existentes no cambian.')}

def update_html_guides(content):
 for lang,(heading,body) in notes.items():
  # Append within each language guide without disturbing existing chapters.
  pattern=r'(<div\b[^>]*\bdata-guide-lang="'+lang+r'"[^>]*>)(.*?)(</div>)'
  m=re.search(pattern,content,re.S)
  if m and heading not in m.group(2):
   addition='<h2>'+html.escape(heading)+'</h2><p>'+html.escape(body)+'</p>'
   content=content[:m.end(2)]+addition+content[m.end(2):]
 return content

s=update_html_guides(s)
s=s.replace('</body>','<script defer src="./settings-menu-layout.js?v=8.29"></script>\n</body>',1)
s=s.replace('8.28','8.29')
index.write_text(s,encoding='utf-8')
(root/'settings-menu-layout.js').write_bytes(Path(__file__).with_name('settings-menu-layout.js').read_bytes())
for name in ['sw.js','README.md','help.html','HELP_GEBRUIKERS.md','HELP_NL.md','HELP_EN.md','HELP_ES.md','HELP_NL.html','HELP_EN.html','HELP_ES.html']:
 path=root/name
 if not path.is_file():continue
 text=path.read_text(encoding='utf-8')
 if name=='sw.js':
  for anchor in ["'./app.js'","'app.js'",'"./app.js"','"app.js"']:
   if anchor in text:
    text=text.replace(anchor,anchor+", './settings-menu-layout.js'",1);break
 elif name=='README.md':
  text='## Versie 8.29: Settings-menu en documentatie\n- Mijn gebruikersnaam verplaatst naar Onderhoud en informatie.\n- Contact met beheerder is een zelfstandige knop direct boven Admin.\n- Admin staat als eigen categorie onderaan en blijft alleen voor beheerders zichtbaar.\n- De lege categorie Account en beheer is verwijderd.\n- Geïntegreerde en losse handleidingen in NL, EN en ES bijgewerkt.\n- Geen wijzigingen in Firebase-regels, rechten of berichtenopslag.\n\n'+text
 elif name=='help.html' or name.endswith('.html'):
  text=update_html_guides(text)
 elif name.endswith('.md'):
  lang={'HELP_NL.md':'nl','HELP_GEBRUIKERS.md':'nl','HELP_EN.md':'en','HELP_ES.md':'es'}.get(name)
  if lang and notes[lang][0] not in text:
   title,body=notes[lang];text+='\n## '+title+'\n\n'+body+'\n'
 text=text.replace('8.28','8.29').replace('8-28','8-29')
 path.write_text(text,encoding='utf-8')
print('v8.29 verwerkt: menu, versie, README en aanwezige NL/EN/ES-handleidingen.')
