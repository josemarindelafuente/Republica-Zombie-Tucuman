from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
files=['index.html','plano.js','juego.js','three.min.js','frentes.js','arquitectura.js','visita.js','sonido.js','mapas.js','voces.js','equipamiento.js','LICENSE-three.txt','LEEME.txt','Frentes.csv','pack.py']
with ZipFile('Republica-Zombie.zip','w',ZIP_DEFLATED) as z:
 for f in files:z.write(f)
with ZipFile('Republica-Zombie.zip') as z:assert not z.testzip()
html=Path('index.html').read_text(encoding='utf-8-sig')
for f in files[1:11]:
 s=Path(f).read_text(encoding='utf-8-sig')
 assert '</script>' not in s
 html=html.replace('<script src="'+f+'"></script>','<script>\n'+s+'\n</script>')
Path('Republica-Zombie.html').write_text(html+'\n<!--'+Path(files[11]).read_text()+'-->\n',encoding='utf8')

