from pathlib import Path
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1180,'height':690})
 p.on('pageerror',lambda e: print('ERROR',e))
 p.on('console',lambda m: print(m.text[:550]) if m.type=='error' else None)
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.click('#tour',timeout=7000)
 indices=p.evaluate("fotos.map((f,i)=>[i,f.k||f.s])")
 print(indices)
 for i,k in indices:
  if k in ['N','E','W','S','A','B','C','D','teatro','catedral','padilla','gobierno','plaza','banco','casa','jockey','rouges','lateral','avellaneda','turismo']:
   p.evaluate('vista('+str(i)+')')
   p.screenshot(path='Desarrollo/vista_'+k+'.jpg',quality=90)
 p.click('#volver')
 p.screenshot(path='menu.jpg',quality=95)
 p.click('#play')
 p.wait_for_timeout(500)
 p.screenshot(path='game.jpg',quality=95)
 b.close()
