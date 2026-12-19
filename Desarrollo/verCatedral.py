from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1180,'height':690})
 p.on('pageerror',lambda e:print('ERROR',e))
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.click('#tour',timeout=30000)
 p.evaluate("vista(fotos.findIndex(f=>f.k==='catedral'))")
 p.click('#medir')
 p.screenshot(path='Desarrollo/catedralNueva.jpg',quality=94)
 p.evaluate("cam.position.set(52,1.75,4);cam.lookAt(52,15,82);renderer.render(scene,cam)")
 p.screenshot(path='Desarrollo/catedralPlaza.jpg',quality=94)
 p.click('#pie')
 p.screenshot(path='Desarrollo/catedralNuevaPie.jpg',quality=94)

 p.click('#volver')
 p.click('#play')
 p.wait_for_function("mode==='run'")
 print(p.evaluate("()=>[renderer.info.render.calls,renderer.info.render.triangles]"))
