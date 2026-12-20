from playwright.sync_api import sync_playwright
from pathlib import Path
import csv,json,math
from zipfile import ZipFile
with ZipFile('Republica-Zombie.zip') as z:
 assert not z.testzip()
 for n in z.namelist():assert z.read(n)==Path(n).read_bytes()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1152,'height':648})
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('console',lambda m:errors.append(m.text) if m.type=="error" else None)
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.click('#tour',timeout=30000)
 p.evaluate("()=>{for(let j=0;j<fotos.length;j++){vista(j);if(!isFinite(cam.position.z)||!ciudad[fotos[j].s].visible)throw Error('vista '+j)}}")
 p.keyboard.press('Escape');p.click('#play',timeout=10000)
 points=p.evaluate('''()=>{
 let out=[],pos=cam.position;
 for(let f of frentes){if(Math.abs(f.w-Math.hypot(f.b[0]-f.a[0],f.b[1]-f.a[1]))>.00501)throw Error(f.id)}
 for(let a of [[81,70],[-81,70],[81,-70],[-81,-70],[-70,-81],[70,-81],[-70,81],[76,81]])out.push(free(...a));
 flow(pos);out.push(nav[idx(76,292)]);
 const original=audioJuego.frase;
 let ultima=null,frases=0,distanciaEsperada;
 audioJuego.frase=(texto,distancia)=>{
  if(distancia!==distanciaEsperada)throw Error('Distancia incorrecta de la voz');
  if(!Object.hasOwn(vocesZombie,texto)||texto===ultima)throw Error('Frase desconocida o repetida');
  ultima=texto;frases++;
  return original(texto,distancia)
 };
 for(let i=0;i<3;i++){
  for(const m of [...mobs]){
   const antes=frases;
   distanciaEsperada=Math.hypot(pos.x-m.p.position.x,pos.z-m.p.position.z);
   daniarZombie(m,10,true);
   if(frases!==antes+Number(m.tipo.hablaAlMorir))throw Error('Voz incorrecta para el tipo de zombi');
   if(m.tipo.hablaAlMorir&&(subtituloZombie.hidden||subtituloZombie.textContent!==ultima))throw Error('Subtítulo incorrecto')
  }
  out.push([wave,kills,mobs.length]);if(delay>0)for(let u=0;u<62;u++)update(.05)
 }
 audioJuego.frase=original;
 pos.set(76,1.77,69);yaw=PI;keys={KeyW:true,ShiftLeft:true};
 for(let j=0;j<500&&mode=='run'&&pos.z<casaHistorica.eje-.22;j++)update(.05);
 if(mode!=='run'||Math.abs(pos.z-casaHistorica.eje)>.24)throw Error('Acceso a la Casa');
 yaw=PI/2;
 for(let j=0;j<210&&mode=='run';j++)update(.05);
 if(!enUmbral(pos.x-salidaFinal.position.x,pos.z-casaHistorica.eje))throw Error('No llegó al portal de salida');
 out.push([pos.x,pos.z,mode]);return out;
 }''')
 print(points,errors)
 assert points[:8]==[False]*7+[True] and points[8]>0 and points[-1][2]=='won' and points[9:12]==[[1,11,0],[2,33,0],[3,66,0]] and not errors
 b.close()
