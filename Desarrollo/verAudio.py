from playwright.sync_api import sync_playwright
from pathlib import Path
import wave,array,math,base64
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1190,'height':675})
 errs=[]
 p.on('pageerror',lambda e:errs.append(str(e)))
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.screenshot(path='menu.jpg',quality=93)
 p.click('#play')
 p.evaluate("()=>{mode='quiet';clear();let m=zombie(-16, -51,1);pitch=.045;yaw=0;firing=true;update(.016);renderer.render(scene,cam)}")
 p.screenshot(path='Desarrollo/pulso.jpg',quality=93)
 p.keyboard.press('m');assert p.is_visible('#sinAudio')
 p.keyboard.press('m');assert not p.is_visible('#sinAudio')
 p.evaluate("menu('pause')")
 p.locator('#ambiente').fill('36')
 p.reload()
 assert p.input_value('#ambiente')=='36'
 p.locator('#ambiente').fill('58')
 data=p.evaluate("""async()=>{
 let c=new OfflineAudioContext(2,44100*11,44100);
 window.AudioContext=function(){return c};
 const reanudar=c.resume.bind(c);c.resume=()=>Promise.resolve();
 cam.position.set(-16,1.7,-44);yaw=0;health=100;
 clear();zombie(-11,-49,1);
 const a=audioJuego;
 const eventos=[[.5,()=>a.oleada()],[1.8,()=>a.entorno(1,2)],[2.4,()=>a.entorno(.5,2)],[3.1,()=>a.disparo()],[3.6,()=>{a.disparo();a.impacto(false,false)}],[3.8,()=>a.disparo()],[4,()=>{a.disparo();a.impacto(true,true)}],[4.7,()=>a.recarga()],[5.85,()=>a.listo()],[6.1,()=>{clear();a.entorno(20,0)}],[7.8,()=>{cam.position.z=120;a.entorno(.1,2);a.disparo()}],[8.15,()=>a.disparo()],[8.35,()=>a.disparo()],[9.7,()=>a.pausa()]];
 a.play();a.entorno(.1,0);
 for(let [t,fn] of eventos)c.suspend(t).then(()=>{fn();reanudar()});
 let audio=await c.startRendering(),ch=[audio.getChannelData(0),audio.getChannelData(1)],bin='';
 for(let i=0;i<audio.length;i++)for(let j=0;j<2;j++){
 let v=Math.round(ch[j][i]*32767);if(!Number.isFinite(v)||Math.abs(v)>32767)throw Error('clip '+v);
 bin+=String.fromCharCode(v&255,(v>>8)&255)}
 return btoa(bin)
 }""")
 raw=base64.b64decode(data);samples=array.array('h',raw)
 print('peak',max(map(abs,samples))/32768,'rms', [round(math.sqrt(sum(v*v for v in samples[i:i+44100])/44100)/32768,4) for i in range(0,len(samples),44100)],errs)
 assert max(map(abs,samples[-40000:]))<2 and not errs
 with wave.open('Desarrollo/Audio-Republica-Zombie.wav','wb') as wav:
  wav.setparams((2,2,44100,0,'NONE','not compressed'));wav.writeframes(raw)
 b.close()
