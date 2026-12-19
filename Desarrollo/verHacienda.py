from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1180,'height':690})
 p.on('pageerror',lambda e:print('ERROR',e))
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.click('#tour',timeout=30000)
 p.evaluate("vista(fotos.findIndex(f=>f.k==='banco'))")
 p.click('#medir')
 p.screenshot(path='Desarrollo/hacienda.jpg',quality=94)
 p.evaluate("cam.position.set(55,2,-48);cam.lookAt(80,7,-48);renderer.render(scene,cam)")
 p.screenshot(path='Desarrollo/haciendaLaprida.jpg',quality=94)
 p.click('#pie')
 p.screenshot(path='Desarrollo/haciendaPie.jpg',quality=94)

 p.click('#volver')
 p.click('#play')
 p.wait_for_function("mode==='run'")
 print(p.evaluate("()=>[renderer.info.render.calls,renderer.info.render.triangles]"))
