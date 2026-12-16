from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader','--allow-file-access-from-files'])
 p=b.new_page(viewport={'width':1100,'height':650})
 p.on('pageerror',lambda e:print(e))
 p.on('console',lambda m: print(m.text[:200]))
 p.goto(pathlib.Path('Republica-Zombie.html').resolve().as_uri())
 p.wait_for_timeout(700)
 p.screenshot(path='menu.jpg')
 p.click('#play',timeout=5000)
 p.wait_for_timeout(500)
 p.screenshot(path='game.jpg')
 print(p.evaluate('''()=>[mode,mobs.length,renderer.info.render.calls,renderer.info.render.triangles,free(72,82),free(-71,82)]'''))
 b.close()

