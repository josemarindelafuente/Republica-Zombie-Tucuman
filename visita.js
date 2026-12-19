// El visor emplea las mismas mallas que la partida. Oculta las capas que tapan la fachada.
const recorrido=['N','E','S','W','A','B','C','D'];
let visor=false,actualVista=0,anterior=null;
const fotos=recorrido.flatMap(s=>[{s,n:'Vista de la cuadra'},...frentes.filter(f=>f.s===s)]);
fotos.splice(fotos.findIndex(f=>f.k==='gobierno')+1,0,temploSanFrancisco);
for(let [i,f] of fotos.entries()){
 let opt=document.createElement('option');opt.value=i;opt.textContent=f.n;
 if(!f.a){let g=document.createElement('optgroup');g.label=calles[f.s];$('elegir').append(g)}
 $('elegir').lastChild.append(opt)
}
function vista(i){
 actualVista=(i+fotos.length)%fotos.length;
 let f=fotos[actualVista],s=f.s,zona=frentes.filter(q=>q.s===s);
 if(s=="S"||s=="W")zona.reverse();
 let [x,z]=f.a||zona[0].a,[u,v]=f.b||zona.at(-1).b;
 let alto=f.k==="lateral"?35:f.h||Math.max(...zona.map(d=>d.h)),an=f.w||Math.hypot(x-u,z-v);
 let d=Math.max((an+8)/cam.aspect,alto*1.25+4)*(f.a?1.01:.92);
 let centro=new V((x+u)/2,alto*.45,(z+v)/2),dir=new V(z-v,0,u-x).normalize();
 if('SWAC'.includes(s))dir.negate();
 if(f.k==='gobierno'){centro.addScaledVector(dir,-10);centro.y=13.45;d=Math.max(d,54)}
 $('street').href=f.sv||zona[Math.floor(zona.length/2)].sv;
 $('pie').hidden=!f.a;
 const pie=f.a&&$('pie').getAttribute('aria-pressed')==='true';
 $('medir').disabled=!!pie;
 if(pie){
  d=Math.max(8.25,Math.min(17,(an+3)/cam.aspect));
  centro.y=Math.min(5.7,alto*.5,d*.32);
 }
 if(f===temploSanFrancisco&&!pie){
  centro.x-=6;centro.y=13.3;
  dir.set(.84,0,.543).normalize();
  d=Math.max(d,47)
 }
 cam.position.copy(centro).addScaledVector(dir,d);cam.position.y=pie?1.72:alto*.34+1.5;
 cam.lookAt(centro);sky.position.copy(cam.position);
 for(let k in ciudad)ciudad[k].visible=k==s||s==='A'&&k==='S'||s==='S'&&k==='A';
 $('elegir').value=actualVista;
 $('via').textContent=calles[s];
 $('detalle').textContent=f.a?'Frente parcelario ≈ '+f.w.toFixed(1).replace('.',',')+' m   ·   Altura de referencia ≈ '+String(f.h).replace('.',',')+' m   ·   Padrón '+f.id:zona.length+' frentes   ·   '+(an.toFixed(1).replace('.',','))+' m entre extremos';
 if(f===temploSanFrancisco)$('detalle').textContent='25 de Mayo y San Martín · Frente este · Dimensiones estimadas';
 $('pos').textContent=String(actualVista+1).padStart(2,'0')+' / '+fotos.length;
 renderer.render(scene,cam);mapas.visor(f);
 $('cotas').replaceChildren();
 if(!pie&&$('medir').getAttribute('aria-pressed')==='true'){
  let prev=-Infinity,top=0;
  const regs=(f.a?[f]:zona).map(d=>{
   let pts=[d.a,d.b].map(([x,z])=>new V(x,.1,z).project(cam));
   top=Math.max(top,...pts.map(t=>(1-t.y)*innerHeight/2));
   return [d,...pts.map(t=>(t.x+1)*innerWidth/2).sort((a,b)=>a-b)]
  }).sort((a,b)=>a[1]-b[1]);
  let nivel=Math.min(innerHeight-174,top+8);
  for(let [d,iz,de] of regs){
   const caja=document.createElement('div'),valor=document.createElement('span');
   caja.className='cota';caja.style.left=iz+'px';caja.style.width=(de-iz)+'px';caja.style.top=nivel+'px';
   valor.textContent=d.w.toFixed(1).replace('.',',')+' m';valor.title=d.n;
   if((iz+de)/2-prev<60){valor.style.transform='translateY(29px)'}else prev=(iz+de)/2;
   valor.onclick=()=>vista(fotos.indexOf(d));
   caja.append(valor);$('cotas').append(caja)
  }
 }
}
function salirVisita(){
 if(!visor)return;
 visor=false;
 cam.position.copy(anterior.pos);cam.quaternion.copy(anterior.rot);cam.fov=70;cam.updateProjectionMatrix();
 for(let k in ciudad)ciudad[k].visible=true;
 for(let m of mobs)m.p.visible=true;
 restosZombie.visible=true;
 premiosMilanesa.visible=true;
 entorno.visible=embers.visible=dust.visible=sky.visible=true;
 scene.background=null;scene.fog=anterior.niebla;light.color.set(0xffbc78);
 ambiente.color.set(0xffebda);ambiente.intensity=1.45;renderer.shadowMap.enabled=true;
 $('visita').hidden=true;$('menu').hidden=false;sky.position.copy(cam.position);renderer.render(scene,cam)
}
$('tour').onclick=()=>{
 anterior={pos:cam.position.clone(),rot:cam.quaternion.clone(),niebla:scene.fog};
 visor=true;$('visita').hidden=false;$('menu').hidden=true;
 for(let m of mobs)m.p.visible=false;
 restosZombie.visible=false;
 premiosMilanesa.visible=false;
 entorno.visible=embers.visible=dust.visible=sky.visible=false;
 scene.background=new T.Color(0x9ab6c1);scene.fog=new T.FogExp2(0xdbe0dd,.0018);
 light.color.set(0xffdfaa);ambiente.color.set(0xffffff);ambiente.intensity=1.94;renderer.shadowMap.enabled=false;
 cam.fov=60;cam.updateProjectionMatrix();vista(actualVista)
};
$('volver').onclick=salirVisita;
$('prev').onclick=()=>vista(actualVista-1);
$('next').onclick=()=>vista(actualVista+1);
$('elegir').onchange=e=>vista(+e.target.value);
addEventListener('keydown',e=>{
 if(!visor)return;
 if(e.key==='Escape')salirVisita();
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();vista(actualVista+(e.key==='ArrowLeft'?-1:1))}
});
addEventListener('resize',()=>{if(visor)vista(actualVista)});


$('medir').onclick=()=>{$('medir').setAttribute('aria-pressed',$('medir').getAttribute('aria-pressed')!=='true');vista(actualVista)};

$('pie').onclick=()=>{$('pie').setAttribute('aria-pressed',$('pie').getAttribute('aria-pressed')!=='true');vista(actualVista)};
