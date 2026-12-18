// Audio procedural de República Zombie. No se carga ninguna pista externa.
const audioJuego=(()=>{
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
  fraseEnCurso.stop();fraseEnCurso=null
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
  const comp=ctx.createDynamicsCompressor();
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
 function play(){
  if(!ctx){
   if(!window.AudioContext)return;
   try{iniciar()}catch(e){ctx=null;console.warn('Audio no disponible',e);return}
  }
  ctx.resume().catch(()=>{});activo=true;mezclar()
 }
 function pausa(){activo=false;if(ctx)nivel(master,0);cortarFrase();cortarRisa()}
 async function frase(texto){
  if(!activo||opciones.silencio||opciones.volumen<=0)return;
  cortarFrase();
  const intento=intentoFrase,clip=await clipsZombie.get(texto);
  if(!clip||intento!==intentoFrase)return;
  const linea=ctx.createBufferSource();
  linea.buffer=clip;linea.playbackRate.value=.85+azar()*.12;
  linea.connect(ganancia(fx,.9));
  linea.onended=()=>{if(fraseEnCurso===linea)fraseEnCurso=null};
  fraseEnCurso=linea;linea.start()
 }
 // Envolventes programadas en el reloj de audio y variaciones independientes de la simulación.
 function emitir(tipo,f,fin,dur,v,pos=0,ret=0,ataque=.003,bus=fx,q=.8){
  if(!activo||!bus||v<.0001)return;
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
 function disparo(arma='pulso'){
  if(arma==='rifle'){
   emitir('ruido',4900,580,.095,.78,.12);
   emitir('triangle',145,47,.13,.47,.08);
   return
  }
  if(arma==='prisma'){
   emitir('triangle',2200,545,.19,.41,-.19);emitir('sine',1820,380,.21,.52,.22);
   emitir('ruido',5400,680,.18,.5,.18);emitir('sine',145,55,.24,.36);
   return
  }
  if(arma==='volcan'){
   emitir('ruido',3030,110,.53,.85,.1);
   emitir('sine',109,31,.65,.89,0,0,.015);
   emitir('triangle',450,38,.37,.34,-.1,.035);
   emitir('ruido',1450,155,.64,.49,.25,.08,.025);
   return
  }
  let r=.93+azar()*.14;
  emitir('ruido',5200*r,1200,.115,.56,.12);
  emitir('ruido',760*r,115,.51,.86,.02,.004);
  emitir('sine',178*r,42,.43,.47,0,0,.005);
  emitir('triangle',1210*r,106,.21,.19,.09,.002);
  emitir('sine',2390*r,462,.119,.062,-.08,.006);
  emitir('ruido',2200,550,.22,.24,.3,.071)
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
 const risas=[
  {tono:242,boca:1.12,pulsos:[.22,.19,.32,.37],duraciones:[.15,.13,.19,.29]},
  {tono:173,boca:.95,pulsos:[.19,.18,.32,.18,.41,.48],duraciones:[.13,.12,.23,.12,.31,.40]},
  {tono:125,boca:.83,pulsos:[.33,.28,.52,.23,.25,.47,.76],duraciones:[.24,.19,.38,.15,.19,.35,.67]}
 ];
 function cortarRisa(){
  if(!risaEnCurso)return;
  risaEnCurso.disconnect();risaEnCurso=null
 }
 function risaPayaso(numero){
  cortarRisa();
  if(!activo||!ctx||opciones.silencio||opciones.volumen<=0)return;
  const {tono,boca,pulsos,duraciones}=risas[numero-1];
  const salida=ganancia(fx,1),vocal=ganancia(salida,0),aire=ganancia(salida,0);
  risaEnCurso=salida;
  // Una exhalación breve seguida de una «a» con tres resonancias vocales.
  const garganta=ctx.createOscillator(),soplo=fuente();
  garganta.type='sawtooth';
  for(const [hz,q,volumen] of [[730,4,1.5],[1160,5,1.1],[2480,8,.52]]){
   garganta.connect(filtro(hz*boca,q)).connect(ganancia(vocal,volumen))
  }
  soplo.connect(filtro(1730*boca,1.1)).connect(aire);
  let sombra;
  if(numero>1){
   sombra=ctx.createOscillator();sombra.type='triangle';
   sombra.connect(ganancia(vocal,numero===3?.36:.13))
  }
  let t=ctx.currentTime;
  garganta.start(t);soplo.start(t,azar()*3);if(sombra)sombra.start(t);
  for(const [i,intervalo] of pulsos.entries()){
   const dur=duraciones[i],base=tono*(.94+azar()*.12)*(1-i*.035);
   const fin=t+dur,caida=i===pulsos.length-1?.59:.76;
   for(const [fuenteVoz,ratio] of [[garganta,1],[sombra,.495]]){
    if(!fuenteVoz)continue;
    const f=fuenteVoz.frequency;
    f.setValueAtTime(base*.83*ratio,t);
    f.exponentialRampToValueAtTime(base*1.12*ratio,t+.05);
    f.exponentialRampToValueAtTime(base*caida*ratio,fin)
   }
   aire.gain.setValueAtTime(0,t);
   aire.gain.linearRampToValueAtTime(.19,t+.016);
   aire.gain.exponentialRampToValueAtTime(.001,t+dur*.73);
   vocal.gain.setValueAtTime(0,t+.016);
   vocal.gain.linearRampToValueAtTime(.70,t+.05);
   vocal.gain.exponentialRampToValueAtTime(.001,fin);
   t+=intervalo
  }
  garganta.onended=()=>{salida.disconnect();if(risaEnCurso===salida)risaEnCurso=null};
  garganta.stop(t);soplo.stop(t);if(sombra)sombra.stop(t)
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
 return {play,pausa,disparo,mejora,teletransporte,impacto,recarga,listo,oleada,herida,entorno,frase}
})();
