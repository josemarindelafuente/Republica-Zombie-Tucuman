from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,subprocess,imageio_ffmpeg,time
D=Path('Desarrollo')
F=imageio_ffmpeg.get_ffmpeg_exe()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1080,'height':1920})
 p.on('pageerror',lambda e: print('ERROR',e))
 p.goto(Path('index.html').resolve().as_uri())
 p.wait_for_selector('#play')
 p.evaluate("""()=>{
 mode='film';tool.visible=true;health=100;wave=3;
 let c=new OfflineAudioContext(2,48000*15+256,48000),resume=c.resume.bind(c);
 window.AudioContext=function(){return c};c.resume=()=>Promise.resolve();
 audioJuego.play();
 let cn=document.createElement('canvas');cn.width=1080;cn.height=1920;
 let g=cn.getContext('2d'),next,rendered;
 window.take=async n=>{
 let i=Math.floor(n/60),k=n%60,t=k/24,dt=1/24;
 const [x,z,a]=[[52,34,PI+.31],[-43,-56,.03],[-57,-25,PI/2],[-62,15,1.78],[77,130,PI],[83,292,PI/2]][i];
 if(!k){
 clear();limpiarEfectos();equipar(armas[[0,1,3,2,1,3][i]]);energy=24;cd=0;
 let j=0;
 for(let [s,d] of [[0,4.6],[-1.1,6.7],[1.25,8],[-.3,10],[2,12],[-2,13]]){
 let m=zombie(x+s*Math.cos(a)-d*Math.sin(a),z-s*Math.sin(a)-d*Math.cos(a),(i+j)%5,!j&&i%2===0?oleadas[i/2].tipo:zombieComun);
 m.p.rotation.y=a-Math.atan2(s,d);j++}
 if(!i)audioJuego.oleada()
 }
 let side=.51*Math.sin(t*2+i),push=.65*t;
 cam.position.set(x+side*Math.cos(a)-push*Math.sin(a),1.62+.035*Math.sin(t*12),z-side*Math.sin(a)-push*Math.cos(a));
 for(let m of mobs){let u=m.p.position,dx=cam.position.x-u.x,dz=cam.position.z-u.z,d=Math.hypot(dx,dz);
 u.addScaledVector(new V(dx,0,dz),Math.min(Math.max(0,d-1.7),dt*1.65)/d);
 m.p.rotation.y=Math.atan2(dx,dz);animateMob(m,n*.29+m.n,1)}
 let u=mobs[0]?.p.position||new V(x-10*Math.sin(a),0,z-10*Math.cos(a));
 let dx=cam.position.x-u.x,dz=cam.position.z-u.z;
 let aim=a+Math.atan2(dx*Math.cos(a)-dz*Math.sin(a),dz*Math.cos(a)+dx*Math.sin(a));
 if(!k){yaw=a-.13;pitch=[.23,.26,.45,.17,.12,.18][i]}
 yaw+=(aim-yaw)*.29;pitch+=((mobs[0]?.tipo!==zombieComun?.088:-.035)-pitch)*.24;
 cd-=dt;hit-=dt;
 cam.rotation.set(pitch+Math.max(0,cd-armaActual.intervalo+.1)*.23,yaw,0,'YXZ');
 tool.position.set(.215+.014*Math.sin(t*6),-.29+.011*Math.cos(t*12),-.59+Math.max(0,cd-armaActual.intervalo+.14)*.76);
 tool.rotation.x=Math.max(0,cd-armaActual.intervalo+.14);
 sky.position.copy(cam.position);dust.position.copy(cam.position);fireFX(n/24);scene.updateMatrixWorld(true);
 audioJuego.entorno(dt,dt*3.8);actualizarMuertes(dt);
 if(k>=9&&k<54&&cd<=0&&mobs.length)shoot();
 efectos(dt);renderer.render(scene,cam);
 g.drawImage(renderer.domElement,0,0);
 g.fillStyle=hit>0?'#ffcb32':'white';
 for(let s of [-1,1]){g.fillRect(538+s*18,958,8,4);g.fillRect(538,958+s*18,4,8)}
 let wait=c.suspend((n+1)/24-.0003);
 if(!n)rendered=c.startRendering();else resume();
 await wait;
 return cn.toDataURL('image/jpeg',.94).split(',')[1]
 };
 window.finish=async()=>{resume();let v=await rendered,arr=new Int16Array(v.length*2);
 for(let j=0;j<2;j++){let ch=v.getChannelData(j);for(let h=0;h<v.length;h++)arr[2*h+j]=Math.max(-32767,Math.min(32767,ch[h]*32767))}
 let bytes=new Uint8Array(arr.buffer),str='';for(let h=0;h<bytes.length;h+=8192)str+=String.fromCharCode(...bytes.subarray(h,h+8192));return btoa(str)}
 }""")
 start=time.time()
 for n in range(360):
  (D/f'hd{n:03}.jpg').write_bytes(base64.b64decode(p.evaluate('n=>take(n)',n)))
  if n%24==0:print(n,time.time()-start,flush=True)
 (D/'rz.pcm').write_bytes(base64.b64decode(p.evaluate('finish()')))

