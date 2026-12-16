from playwright.sync_api import sync_playwright
from pathlib import Path
import csv,io
from PIL import Image
from urllib.parse import urlparse,parse_qs
rows=list(csv.DictReader(open('Frentes.csv',encoding='utf-8-sig'),delimiter=';'))
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 p=browser.new_page(viewport={'width':1050,'height':650})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
 p.goto(Path('index.html').resolve().as_uri())
 p.click('#tour')
 p.select_option('#elegir','1');p.click('#pie')
 assert not p.is_enabled('#medir')
 assert p.locator('#pie').get_attribute('aria-pressed')=='true'
 p.click('#pie')
 assert p.is_enabled('#medir')
 datos=p.evaluate('''()=>fotos.map((f,i)=>[i,f.s,f.id,f.h,f.w,f.sv]).filter(r=>r[2])''')
 assert len(datos)==len(rows)==58
 panoramas=set()
 out=Image.new('RGB',(1440,1590))
 for j,((index,s,id,h,w,sv),row) in enumerate(zip(datos,rows)):
  assert sv==row['Vista cercana en Google Street View']
  assert id==row['Padrón DGC'] and float(row['Altura artística aprox. (m)'].replace(',','.'))==h and float(row['Frente proyectado (m)'].replace(',','.'))==w
  assert urlparse(sv).hostname=='www.google.com'
  param=parse_qs(urlparse(sv).query);panoramas.add(param['pano'][0])
  assert 0<=float(param['heading'][0])<360 and 0<=float(param['pitch'][0])<90
  p.evaluate('i=>vista(i)',index)
  assert p.get_attribute('#street','href')==sv
  im=Image.open(io.BytesIO(p.screenshot(type='jpeg',quality=87)))
  im.thumbnail((240,160));out.paste(im,(j%6*240,j//6*160))
  if id in ['10467','3318','3847','10717','PH4324','3187','3901','10460','PH2','9591','3326','10260','105290','PH1B','9178','11581','3567','3726']:
   p.click('#pie');p.screenshot(path='Desarrollo/pie_'+id+'.jpg',quality=93);p.click('#pie')
 out.save('Desarrollo/parcelas.jpg',quality=92)
 print(len(rows),len(panoramas),errors)
 assert not errors
 browser.close()

