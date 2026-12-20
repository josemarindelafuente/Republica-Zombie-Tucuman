// Audio procedural de República Zombie. No se carga ninguna pista externa.
const audioJuego=(()=>{
 let comp,musica;
 let ctx,master,amb,fx,eco,calle,viento,fuego,panFuego,ruido,activo=false;
 let paso=0,izq=1,crujido=0,voz=0,campana=0,latido=0;
 const azar=Math.random,control=id=>document.getElementById(id);
 const opciones={volumen:72,ambiente:58,silencio:false};
 let fraseEnCurso=null,intentoFrase=0;
 let risaEnCurso=null;
 const clipsZombie=new Map();
 function cortarFrase(){
  intentoFrase++;
  if(!fraseEnCurso)return;
  // Fundido breve para evitar chasquidos en bajas consecutivas.
  const {linea,nivelVoz}=fraseEnCurso,ahora=ctx.currentTime;
  nivelVoz.gain.setTargetAtTime(0,ahora,.009);
  linea.stop(ahora+.045);fraseEnCurso=null
 }
 try{Object.assign(opciones,JSON.parse(localStorage.getItem('astra.audio')))}catch{}
 function nivel(n,v){n.gain.setTargetAtTime(v,ctx.currentTime,.025)}
 function mezclar(){
  if(opciones.silencio||opciones.volumen===0){cortarFrase();cortarRisa()}
  for(const id of ['volumen','ambiente']){
   control(id).value=opciones[id];control(id+'Valor').textContent=opciones[id]+'%'
  }
  control('mute').textContent=opciones.silencio?'Activar audio · M':'Silenciar · M';
  control('mute').setAttribute('aria-pressed',String(opciones.silencio));
  control('sinAudio').hidden=!opciones.silencio&&opciones.volumen>0;
  if(ctx){
   nivel(master,activo&&!opciones.silencio?opciones.volumen/100:0);
   if(musica)nivel(musica,opciones.silencio?0:opciones.volumen/100);
   nivel(amb,opciones.ambiente/100)
  }
  try{localStorage.setItem('astra.audio',JSON.stringify(opciones))}catch{}
 }
 for(const id of ['volumen','ambiente'])control(id).oninput=e=>{opciones[id]=+e.target.value;mezclar()};
 control('mute').onclick=()=>{opciones.silencio=!opciones.silencio;mezclar()};
 addEventListener('keydown',e=>{if(e.code==='KeyM'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)control('mute').click()});
 mezclar();
 function ganancia(dest,v){
  const g=ctx.createGain();g.gain.value=v;g.connect(dest);return g
 }
 function filtro(f,q=1,tipo='bandpass'){
  let n=ctx.createBiquadFilter();n.type=tipo;n.frequency.value=f;n.Q.value=q;return n
 }
 function fuente(){
  let n=ctx.createBufferSource();n.buffer=ruido;n.loop=true;return n
 }
 function stereo(dest,pos){
  let n=ctx.createStereoPanner();n.pan.value=pos;n.connect(dest);return n
 }
 function modular(param,hz,v){
  let o=ctx.createOscillator();o.frequency.value=hz;o.connect(ganancia(param,v));o.start()
 }
 function fondo(dest,f,v,hz){
  const g=ganancia(dest,v),b=filtro(f,.78,'lowpass'),s=fuente();
  s.connect(b).connect(g);s.start(0,azar()*3);
  modular(b.frequency,hz,f*.39);modular(g.gain,hz*1.7,v*.33);return g
 }
 function iniciar(){
  ctx=new AudioContext();
  for(const pcm of risasPayasos)clipsRisa.push(cargarRisa(pcm));
  comp=ctx.createDynamicsCompressor();
  comp.threshold.value=-12;comp.knee.value=9;comp.ratio.value=6;comp.attack.value=.003;comp.release.value=.16;
  comp.connect(ctx.destination);master=ganancia(comp,0);
  fx=ganancia(master,1);amb=ganancia(master,0);
  ruido=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate);
  for(const [frase,clip] of Object.entries(vocesZombie)){
   const datos=Uint8Array.from(atob(clip),caracter=>caracter.charCodeAt(0));
   clipsZombie.set(frase,ctx.decodeAudioData(datos.buffer).catch(()=>null))
  }
  let d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=azar()*2-1;
  // Reflexiones cortas entre fachadas y cola más abierta en la plaza.
  eco=ganancia(master,1);calle=ganancia(master,0);
  for(let [tiempo,pos,bus] of [[.142,-.62,eco],[.221,.55,eco],[.057,.6,calle],[.093,-.45,calle]]){
   let delay=ctx.createDelay(.4);delay.delayTime.value=tiempo;
   let pasoBajo=filtro(1950,.55,'lowpass');
   fx.connect(delay).connect(pasoBajo).connect(ganancia(stereo(bus,pos),.19));
   pasoBajo.connect(ganancia(delay,.23))
  }
  viento=ganancia(amb,1);
  fondo(stereo(viento,-.79),460,.32,.081);fondo(stereo(viento,.79),640,.24,.059);
  fondo(viento,153,.53,.12);
  for(let f of [55,82.31,110.43]){
   let o=ctx.createOscillator(),g=ganancia(viento,.016);
   o.frequency.value=f;modular(g.gain,.0009*f,.012);o.connect(g);o.start()
  }
  panFuego=stereo(amb,0);fuego=ganancia(panFuego,0);
  fondo(fuego,970,.61,.47);fondo(fuego,3400,.137,1.64)
 }
 // Canal independiente para que la pausa del combate no silencie la fanfarria.
 function victoria(){
  if(!ctx||musica)return;
  musica=ganancia(comp,opciones.silencio?0:opciones.volumen/100);
  const pulso=.42;
  const hz=n=>440*2**((n-69)/12);
  function nota(n,inicio,largo,vol,tipo,pos){
   const f=hz(n);
   emitir(tipo,f,f,largo*pulso,vol,pos,inicio*pulso,.025,musica)
  }
  // Cuatro compases en re mayor con bajo, acordes y melodía doblada a la octava.
  const acordes=[[50,57,62,66],[43,55,59,62],[45,52,61,64],[38,57,62,66]];
  acordes.forEach(([bajo,...acorde],i)=>{
   const t=i*4;
   nota(bajo,t,6,.24,'sine',0);
   acorde.forEach((n,j)=>nota(n,t+j*.1,7,.09,'triangle',(j-1)*.45));
   emitir('sine',145,48,.52,.21,0,t*pulso,.01,musica)
  });
  for(const [t,n,d] of [[0,69,1],[.75,74,1],[1.5,78,1],[2,81,3],[4,83,2],[5.5,81,1],[6,79,3],[8,76,1],[9,78,1],[10,79,1],[11,81,1],[12,86,7]]){
   nota(n,t,d*1.55,.17,'triangle',0);
   nota(n+12,t,d,.045,'sine',.2)
  }
 }
 function reanudar(){
  if(ctx&&ctx.state!=="running")ctx.resume().catch(()=>{})
 }
 function play(){
  if(musica){musica.disconnect();musica=null}
  if(!ctx){
   if(!window.AudioContext)return;
   try{iniciar()}catch(e){ctx=null;console.warn('Audio no disponible',e);return}
  }
  reanudar();activo=true;mezclar();
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setValueAtTime(opciones.silencio?0:opciones.volumen/100,ctx.currentTime)
 }
 function pausa(){activo=false;if(ctx)nivel(master,0);cortarFrase();cortarRisa()}
 async function frase(texto,distancia=0){
  if(!activo||opciones.silencio||opciones.volumen<=0)return;
  cortarFrase();
  const intento=intentoFrase,clip=await clipsZombie.get(texto);
  if(!clip||intento!==intentoFrase)return;
  // Volumen pleno hasta 2 m, la mitad a 8 m y un cuarto a 20 m.
  const volumen=1/(1+Math.max(0,distancia-2)/6);
  const linea=ctx.createBufferSource(),nivelVoz=ganancia(fx,volumen);
  linea.buffer=clip;linea.playbackRate.value=.96+azar()*.08;
  linea.connect(nivelVoz);
  linea.onended=()=>{if(fraseEnCurso?.linea===linea)fraseEnCurso=null};
  // Dejar pasar el golpe inicial del disparo para que se entienda la primera sílaba.
  fraseEnCurso={linea,nivelVoz};linea.start(ctx.currentTime+.065)
 }
 // Envolventes programadas en el reloj de audio y variaciones independientes de la simulación.
 function emitir(tipo,f,fin,dur,v,pos=0,ret=0,ataque=.003,bus=fx,q=.8){
  if(!bus||(!activo&&bus!==musica)||v<.0001)return;
  const t=ctx.currentTime+ret,esRuido=tipo==='ruido';
  const s=esRuido?fuente():ctx.createOscillator();
  let nodo=s;
  if(esRuido){nodo=filtro(f,q);s.connect(nodo)}else s.type=tipo;
  nodo.frequency.setValueAtTime(f,t);nodo.frequency.exponentialRampToValueAtTime(fin,t+dur*.72);
  const g=ganancia(stereo(bus,pos),0);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+ataque);
  g.gain.exponentialRampToValueAtTime(.00001,t+dur);
  nodo.connect(g);if(esRuido)s.start(t,azar()*4);else s.start(t);s.stop(t+dur+.01)
 }
 // Ataque seco, cuerpo de banda ancha y golpe grave de cada arma.
 const timbres={
  pulso:{ataque:3800,cuerpo:1050,grave:145,cola:.19},
  rifle:{ataque:5600,cuerpo:1800,grave:168,cola:.32},
  prisma:{ataque:4450,cuerpo:1360,grave:126,cola:.15},
  volcan:{ataque:2850,cuerpo:810,grave:104,cola:.45}
 };
 function disparo(arma='pulso'){
  if(!activo||!ctx||opciones.silencio||opciones.volumen<=0)return;
  const {ataque,cuerpo,grave,cola}=timbres[arma]||timbres.pulso;
  const r=.96+azar()*.08;
  emitir('ruido',ataque*r,2100,.034,.98,0,0,.001,fx,.62);
  emitir('ruido',cuerpo*r,240,cola,.95,0,.002,.002,fx,.55);
  emitir('sine',grave*r,44,cola*.85,.56,0,.003,.004);
  if(arma==='rifle'){
   emitir('ruido',2850,670,.17,.42,-.28,.065);
   emitir('ruido',1720,410,.19,.26,.33,.113)
  }else if(arma==='prisma'){
   emitir('ruido',3300,930,.072,.64,.14,.021);
   emitir('triangle',780,290,.085,.12,-.12,.012)
  }else if(arma==='volcan'){
   emitir('ruido',1250,140,.39,.73,-.13,.032,.006);
   emitir('ruido',740,110,.31,.41,.24,.092)
  }
 }
 function teletransporte(){
  emitir('ruido',330,3800,.48,.35,0,0,.08);
  emitir('sine',160,820,.35,.23,-.2,0,.04);
  emitir('sine',990,220,.53,.18,.2,.14,.03)
 }
 function mejora(){
  for(const [i,f] of [392,494,587,784].entries()){
   emitir('triangle',f,f*1.015,.22,.27,0,i*.065,.01)
  }
 }
 function impacto(critico,baja){
  emitir('ruido',970,212,.22,.54,0,.038);
  emitir('sine',120,49,.24,.24,0,.042);
  if(critico)emitir('sine',1470,1350,.27,.092,0,.051);
  if(baja){emitir('triangle',348,62,.49,.17,0,.08);emitir('ruido',410,99,.62,.39,0,.093)}
 }
 function recarga(){
  emitir('ruido',1700,480,.27,.35,.3);
  emitir('sine',108,675,1.08,.135,.12,.03,.68);
  emitir('triangle',232,997,1,.058,.16,.05,.71)
 }
 function listo(){
  emitir('ruido',2960,1450,.13,.3,.27);
  emitir('sine',802,845,.19,.085,.22);emitir('sine',1260,1280,.25,.06,.17,.06)
 }
 const clipsRisa=[];
 function cargarRisa(pcm){
  // PCM mono de 24 kHz. Disponible desde el primer cuadro de la partida.
  const datos=atob(pcm);
  const clip=ctx.createBuffer(1,datos.length/2,24000);
  const muestras=clip.getChannelData(0);
  for(let i=0;i<muestras.length;i++){
   const valor=datos.charCodeAt(2*i) | (datos.charCodeAt(2*i+1)<<8);
   muestras[i]=(valor>=32768?valor-65536:valor)/32768
  }
  return clip
 }
 function cortarRisa(){
  if(!risaEnCurso)return;
  risaEnCurso.stop();risaEnCurso=null
 }
 function risaPayaso(numero){
  cortarRisa();
  if(!activo||!ctx||opciones.silencio||opciones.volumen<=0)return;
  const risa=ctx.createBufferSource();
  risa.buffer=clipsRisa[numero-1];
  risa.playbackRate.value=[1.03,.98,.96][numero-1];
  risa.connect(ganancia(fx,.69));
  risa.onended=()=>{if(risaEnCurso===risa)risaEnCurso=null};
  risaEnCurso=risa;
  voz=risa.buffer.duration/risa.playbackRate.value-.4;
  risa.start()
 }
 function aperturaPortal(){
  // Barrido ascendente seguido por un acorde que sobresale del último disparo.
  emitir('ruido',180,3400,1.45,.38,0,.08,.48);
  emitir('sine',65,196,1.3,.24,0,.1,.28);
  for(const [i,f] of [392,494,587.33,784].entries()){
   const inicio=.38+i*.14;
   emitir('sine',f*.98,f,2.4,.13,i%2?.26:-.26,inicio,.045);
   emitir('sine',2*f,2*f,1.6,.035,0,inicio+.24,.06)
  }
 }
 function oleada(numero=1){
  paso=0;voz=.6;campana=3+azar()*6;
  for(let f of [98,103,146.8])emitir('triangle',f,f*.58,1.87,.044,0,0,.11);
  emitir('ruido',148,396,1.1,.16,0,0,.15);
  risaPayaso(numero)
 }
 function herida(){
  emitir('sine',104,27,.45,.34);emitir('ruido',590,143,.56,.73);
  emitir('ruido',1250,422,.23,.25,-.13,.035)
 }
 function direccion(x,z){
  let dx=x-cam.position.x,dz=z-cam.position.z,d=Math.hypot(dx,dz);
  return [d,.91*(dx*Math.cos(yaw)-dz*Math.sin(yaw))/Math.max(.1,d)]
 }
 function gemido(m){
  let [d,pos]=direccion(m.p.position.x,m.p.position.z);
  let v=.21/(1+d*.11),f=73+azar()*47,t=.61+azar()*.64;
  emitir('triangle',f,f*.56,t,v,pos,0,.14);
  emitir('triangle',f*1.47,f*.97,t*.88,v*.43,pos,.04,.16);
  emitir('ruido',483,242,t,v*3.6,pos,0,.16,fx,3);
  emitir('ruido',1190,480,t*.81,v*1.9,pos,.078,.095,fx,5)
 }
 function entorno(dt,distancia){
  if(!activo)return;
  let callejon=T.MathUtils.smoothstep(cam.position.z,68,94);
  nivel(calle,callejon);nivel(eco,1-.73*callejon);nivel(viento,1-.41*callejon);
  let min=Infinity,pan=0;
  for(let [x,z] of flames){let [d,p]=direccion(x,z);if(d<min){min=d;pan=p}}
  let intensidad=Math.max(0,1-min/34)**2;
  nivel(fuego,intensidad);panFuego.pan.setTargetAtTime(pan,ctx.currentTime,.09);
  if((crujido-=dt)<=0){
   crujido=.054+azar()*.37;
   emitir('ruido',2000+azar()*3200,670,.082,intensidad*.49,pan,0,.001,amb)
  }
  if((campana-=dt)<=0){
   campana=17+azar()*19;
   let [d,p]=direccion(52,81);
   for(let [f,v] of [[221,1],[443,.68],[530,.28],[664,.34],[895,.23],[1216,.14]]){
    emitir('sine',f,f*.996,4.71,v*.073/(1+d/86),p,0,.027,amb)
   }
  }
  if((voz-=dt)<=0&&mobs.length){
   let cercanos=mobs.slice().sort((a,b)=>a.p.position.distanceToSquared(cam.position)-b.p.position.distanceToSquared(cam.position));
   gemido(cercanos[azar()<.68?0:Math.min(1,cercanos.length-1)]);voz=.63+azar()*1.72
  }
  paso+=distancia;
  if(paso>1.94){
   paso%=1.94;izq*=-1;
   emitir('ruido',245+azar()*85,83,.23,.34,.16*izq);
   emitir('ruido',callejon>.5?2130:1200,630,.14,.14,.14*izq,.022)
  }
  if((latido-=dt)<=0&&health<=30){
   latido=.62+health*.006;for(let t of [0,.16])emitir('sine',78,43,.24,.155,0,t,.015)
  }
 }
 return {play,reanudar,pausa,victoria,disparo,mejora,teletransporte,impacto,recarga,listo,aperturaPortal,oleada,herida,entorno,frase}
})();
