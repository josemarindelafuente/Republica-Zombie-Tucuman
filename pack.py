from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
scripts=['three.min.js','plano.js','plaza.js','frentes.js','arquitectura.js','barrioSur.js','voces.js','risas.js','sonido.js','equipamiento.js','juego.js','mapas.js','visita.js']
files=['index.html',*scripts,'LICENSE-three.txt','LEEME.txt','Frentes.csv','pack.py']
with ZipFile('Republica-Zombie.zip','w',ZIP_DEFLATED) as z:
 for f in files:z.write(f)
with ZipFile('Republica-Zombie.zip') as z:assert not z.testzip()
html=Path('index.html').read_text(encoding='utf-8-sig')
for f in scripts:
 s=Path(f).read_text(encoding='utf-8-sig')
 assert '</script>' not in s
 html=html.replace('<script src="'+f+'"></script>','<script>\n'+s+'\n</script>')
Path('Republica-Zombie.html').write_text(html+'\n<!--'+Path('LICENSE-three.txt').read_text()+'-->\n',encoding='utf8')

