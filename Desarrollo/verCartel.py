from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1100,'height':650})
 p.on('pageerror',lambda e:print('ERROR',e,flush=True))
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.click('#tour',timeout=24000)
 p.evaluate('vista(fotos.length-6)')
 p.screenshot(path='Desarrollo/cartelTucuman.jpg',quality=95)
 p.evaluate("""()=>{cam.position.set(53,17,-54);cam.up.set(0,0,-1);cam.lookAt(53,0,-54);renderer.render(scene,cam);cam.up.set(0,1,0)}""")
 p.screenshot(path='Desarrollo/cartelArriba.jpg',quality=92)
 p.evaluate('salirVisita()')
 p.click('#play')
 p.wait_for_function("mode==='run'")
 print(p.evaluate("""()=>{
 flow(cam.position);
 return [free(54.34,-55),free(54.34,-58.43),free(54.34,-53.5),free(57.91,-72.9),nav[idx(57.91,-72.9)],nav[idx(54.34,-60)]]
 }"""))
