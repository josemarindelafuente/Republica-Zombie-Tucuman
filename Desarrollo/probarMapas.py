from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 c=b.new_context(viewport={'width':1190,'height':675})
 c.route('https://www.google.com/maps/**',lambda route:route.fulfill(body='Maps',content_type='text/html'))
 p=c.new_page();p.set_default_timeout(6000)
 p.on('pageerror',lambda e:print('ERROR',e))
 p.goto(Path('Republica-Zombie.html').resolve().as_uri());p.click('#tour')
 print(p.evaluate("""()=>{let n=0,m=0;for(let f of fotos){mapas.visor(f);for(let a of $('pines').children){
 if(a.target!=='_blank'||!a.href.startsWith('https://www.google.com/maps/search/')||!a.rel.includes('noopener'))throw Error(a.href);
 n++;if(a.title.includes('aproximada'))m++}}return [n,m]}"""))
 p.select_option('#elegir','7')
 p.locator('#pines a').first.hover()
 p.screenshot(path='Desarrollo/mapas.jpg',quality=92)
 with p.expect_popup() as win:p.locator('#pines a').first.click()
 print(win.value.url);win.value.close()
 p.click('#volver');p.click('#play')
 p.evaluate("()=>{clear();cam.position.set(-25.56,1.77,-68);yaw=0;pitch=.1;update(.01)}")
 print(p.inner_text('#mapaCerca'))
 with p.expect_popup() as win:p.keyboard.press('g')
 print(win.value.url,p.evaluate('mode'));assert p.evaluate('mode')=='pause'
 b.close()
