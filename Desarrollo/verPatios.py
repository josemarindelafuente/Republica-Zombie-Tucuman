from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1120,'height':660})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.click('#tour',timeout=30000)
 p.evaluate("vista(fotos.findIndex(f=>f.k==='casa'))")
 p.click('#medir')
 for i in range(4):
  p.select_option('#vistaCasa',index=i,timeout=5000)
  p.screenshot(path=f'Desarrollo/casaNueva{i}.jpg',quality=92)
 p.select_option('#vistaCasa',index=0)
 p.click('#pie')
 p.screenshot(path='Desarrollo/casaNueva4.jpg',quality=92)
 p.click('#volver')
 p.click('#play')
 p.wait_for_function("mode==='run'")
 assert not errors,errors
 result=p.evaluate("""()=>{
 const bloqueos=[];
 for(let x=77;x>-8;x-=.1)if(!free(x,casaHistorica.eje))bloqueos.push(x);
 return [bloqueos.length,bloqueos.slice(0,3),habitantesCasa.map(m=>free(m.p.position.x,m.p.position.z)),entorno.visible]
 }""")
 print(result)
 assert result[0]==0 and all(result[2]) and result[3]
 # Simular el trayecto una vez terminadas las oleadas, sin daño de enemigos.
 estado=p.evaluate("""()=>{
  wave=oleadas.length;mobs.length=0;habitantesCasa.length=0;
  cam.position.set(76,1.77,casaHistorica.eje);yaw=Math.PI/2;keys={KeyW:true};
  for(let i=0;i<350&&mode==='run';i++)update(.05);
  return [mode,cam.position.x]
 }""")
 print(estado)
 assert estado[0]=='won',estado
