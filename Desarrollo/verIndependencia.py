from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':960,'height':600})
 p.on('pageerror',lambda e:print('ERROR',e,flush=True))
 p.on('console',lambda m:print(m.text[:440],flush=True) if m.type=='error' else None)
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.click('#tour',timeout=24000)
 for i in range(5):
  p.evaluate('vista(fotos.length-5+'+str(i)+')')
  p.screenshot(path=f'Desarrollo/vistaPI{i}.jpg',quality=94)
 p.evaluate('salirVisita()')
 p.click('#play')
 p.wait_for_function("mode==='run'")
 p.screenshot(path="Desarrollo/juegoPlaza.jpg",quality=93)
 resultado=p.evaluate("""()=>{
 const res=[free(-16,-44),mobs.length,milanesas.length,renderer.info.render.triangles];
 flow(cam.position);
 for(const [x,z] of [[76,75],[0,17],[0,-34],[-8,0],[8,0],[0,-7],[0,40]])res.push(nav[idx(x,z)]);
 const oleadasPrueba=[];
 for(let i=1;i<=3;i++){
   if(i>1){for(const m of mobs)m.p.removeFromParent();mobs.length=0;spawn()}
   oleadasPrueba.push([mobs.length,mobs.every(m=>free(m.p.position.x,m.p.position.z))])
 }
 for(let i=0;i<3;i++){shoot();update(.016)}
 return [res,oleadasPrueba]
 }""")
 print(resultado)
 res,ondas=resultado
 assert res[:3]==[True,11,3] and min(res[4:])>=0
 assert ondas==[[11,True],[22,True],[33,True]]
