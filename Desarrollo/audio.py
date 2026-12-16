from pathlib import Path
def read(f):return Path(f).read_text(encoding='utf-8-sig')
def save(f,s):Path(f).write_text(s,encoding='utf8')
s=read('pack.py').replace("'visita.js','LICENSE","'visita.js','sonido.js','LICENSE").replace('files[1:7]','files[1:8]').replace('files[7]','files[8]')
save('pack.py',s)
s=read('index.html').replace('<script src="juego.js">','<script src="sonido.js"></script><script src="juego.js">')
s=s.replace('</style>','''#mezcla{display:flex;align-items:center;gap:17px;flex-wrap:wrap;margin-top:2.4vh;font:600 13px "Segoe UI";color:#fff2e3}
#mezcla label{display:grid;grid-template-columns:auto auto;gap:4px;align-items:center}
#mezcla output{text-align:right;font:12px Consolas;color:#ffbb8b}
#mezcla input{grid-column:1/3;width:138px;margin:0;accent-color:#ff703a;cursor:pointer}
#mute{font-size:11px;padding:10px;background:#10181bbf;color:#fff2e3;border:1px solid #fff5}
#mute:hover,#mute[aria-pressed=true]{border-color:coral;color:coral}
#sinAudio{position:absolute;top:16%;left:4%;color:#ffc6a6}
@media(max-height:590px){#menu{padding:3vh 5vw;overflow:auto}#mezcla{margin:10px 0}h1{font-size:13vh}p{margin:1vh 0}}
</style>''')
s=s.replace('Ver fachadas</button></div></main>','''Ver fachadas</button></div>
<div id="mezcla"><label>Volumen <output id="volumenValor"></output><input id="volumen" type="range" min="0" max="100" aria-label="Volumen general"></label>
<label>Ambiente <output id="ambienteValor"></output><input id="ambiente" type="range" min="0" max="100" aria-label="Volumen ambiental"></label>
<button id="mute" aria-pressed="false">Silenciar · M</button></div></main>''')
s=s.replace('<div id="blood">','<div id="sinAudio" class="mono" hidden>Sin audio · M</div><div id="blood">').replace('Esc para pausar.','Esc para pausar. M para silenciar.')
save('index.html',s)
s=read('juego.js').replace('clock=0,ctx,step','clock=0,step')
s=s[:s.index('function sound(')]+"""// Trazo breve del pulso y partículas de contacto reutilizables.
const haloTex=texture(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'white');g.addColorStop(.16,'#adffffbf');g.addColorStop(.51,'#3ebaff3a');g.addColorStop(1,'#007bff00');
 c.fillStyle=g;c.fillRect(0,0,128,128)
});
let brillo=new T.Sprite(new T.SpriteMaterial({map:haloTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
flash.add(brillo);brillo.scale.set(3.7,3.7,1);
const trazo=new T.Mesh(cube,new T.MeshBasicMaterial({color:0x8eeeff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
scene.add(trazo);trazo.visible=false;
const chispas=Array.from({length:32},()=>{
 let o=new T.Mesh(ball,new T.MeshBasicMaterial({color:0x98faff}));
 scene.add(o);o.visible=false;return {o,v:new V(),vida:0}
});
let siguiente=0,tiempoPulso=0;
function pulso(dist,acierto,critico){
 const inicio=flash.getWorldPosition(new V()),fin=ray.ray.at(Math.min(34,dist),new V());
 tiempoPulso=.075;trazo.position.lerpVectors(inicio,fin,.5);trazo.lookAt(fin);
 trazo.scale.set(.024,.024,inicio.distanceTo(fin));
 if(!acierto)return;
 for(let j=0;j<11;j++){
  let a=chispas[siguiente++%chispas.length],t=j*2.4;
  a.o.position.copy(fin);a.vida=.12+Math.random()*.18;
  a.o.material.color.set(critico?0xffaf57:0x8eefff);
  a.v.set(Math.cos(t)*2,Math.random()*3.4-1,Math.sin(t)*2).addScaledVector(ray.ray.direction,-1.4)
 }
}
function efectos(dt){
 trazo.visible=tiempoPulso>0;trazo.material.opacity=tiempoPulso*9;
 flash.visible=tiempoPulso>0;flash.scale.setScalar(.38+tiempoPulso*9);tiempoPulso=Math.max(0,tiempoPulso-dt);
 for(let a of chispas){
  a.o.visible=a.vida>0;if(!a.o.visible)continue;
  a.o.scale.setScalar(a.vida*.26);a.o.position.addScaledVector(a.v,dt);a.v.y-=8*dt;a.vida-=dt
 }
}
"""+s[s.index('// Límites interpolados'):]
for a,b in [('sound(115,.68,.15)','audioJuego.oleada()'),('mode=state;firing','audioJuego.pausa();trazo.visible=flash.visible=false;tiempoPulso=0;for(let a of chispas){a.vida=0;a.o.visible=false}\n mode=state;firing'),('ctx??=new AudioContext();ctx.resume();','audioJuego.play();'),('sound(120,1,.06,850)','audioJuego.recarga()'),('sound(540,.19,.19)','audioJuego.disparo()'),(' if(target){',' pulso(nearest,!!target,critical);\n if(target){'),(' if(target.life<=0){',' audioJuego.impacto(critical,target.life<=0);\n if(target.life<=0){'),('sound(145,.35,.12);',''),('sound(88,.37,.29,24)','audioJuego.herida()'),(' move(p,(Math.cos(yaw)',' const px=p.x,pz=p.z;\n move(p,(Math.cos(yaw)'),(' if(dx||dz)step',' audioJuego.entorno(dt,Math.hypot(px-p.x,pz-p.z));\n if(dx||dz)step'),('if(!reload)energy=24','if(!reload){energy=24;audioJuego.listo()}'),('flash.visible=cd>.09;','efectos(dt);')]:
 assert a in s,a
 s=s.replace(a,b)
save('juego.js',s)
save('LEEME.txt',read('LEEME.txt').replace('VER FACHADAS','''SONIDO
El audio se genera localmente al jugar. M silencia o reactiva la mezcla. En el menú y en pausa se pueden ajustar Volumen y Ambiente. El segundo control regula el viento, el fondo grave, las campanas y el fuego. Con auriculares se aprecia la ubicación de los infectados y los incendios. El navegador guarda los ajustes si permite almacenamiento local.

VER FACHADAS''').replace('juego.js contiene','sonido.js genera el audio. juego.js contiene'))

