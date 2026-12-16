from concurrent.futures import ThreadPoolExecutor
import json,sys,urllib.request as u,io
from PIL import Image,ImageDraw
from pathlib import Path
L=json.load(open('lista'+sys.argv[1]+'.json',encoding='utf-8-sig'))
Path('vistas').mkdir(exist_ok=True)
def get(k):
 try:
  p=Path('vistas/'+k+'.jpg')
  if not p.exists():
   im=Image.open(io.BytesIO(u.urlopen(u.Request(L[k],headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'}),timeout=10).read())).convert('RGB')
   im.thumbnail((900,720));im.save(p,quality=92)
  return Image.open(p)
 except Exception as e:print(k,str(e)[:60])
sheet=Image.new('RGB',(1200,170*((len(L)+4)//5)));d=ImageDraw.Draw(sheet)
with ThreadPoolExecutor(6) as ex:
 for i,(k,im) in enumerate(zip(L,ex.map(get,L))):
  x=i%5*240;y=i//5*170
  if im:im.thumbnail((239,151));sheet.paste(im,(x,y))
  d.text((x,y+151),k)
sheet.save('vistas'+sys.argv[1]+'.jpg',quality=90)
