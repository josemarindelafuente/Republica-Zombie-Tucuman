from pathlib import Path
p=Path('arquitectura.js')
s=p.read_text(encoding='utf8').replace("pared(11,0xc4b28e,12,-.39);faja(.69,M,1.36,.18,-.38);cornisa(8,C,-.33);cornisa(11,C,-.32);","""pared(11,0xc4b28e,12,-.39,w-7.6,-3.8);faja(.69,M,1.36,.18,-.38,w-7.6,-3.8);cornisa(8,C,-.33,w-7.6,-3.8);cornisa(11,C,-.32,w-7.6,-3.8);""").replace("[-31,-19,-13,-5,3,16,29]","[-31,-19,-13,-5,3,16,25]").replace('vano(30.12,y,2.04,5.36,1.04,-.38','vano(28.39,y,2.04,5.36,1.04,-.03').replace('[27.3,28.25,32,33]','[25.7,26.53,30.35,31.28]').replace('column(p,x,y,-.19,5.7,.49)','column(p,x,y,.08,5.7,.49)')
s=s.replace("for(let y of [13.31,20.99])","""for(let i of [-26,-15,-6,5,14,21]){
   obj(i,4.05,-.02,.095,.24,.93,F);obj(i,4.51,.44,.41,.67,.41,0xc2ad78,round);
   obj(i,4.97,.44,.56,.37,.56,F,cone)
  }
  for(let y of [13.31,20.99])""")
s=s.replace("obj(0,16,-31,14,11,14,C,disco);","""obj(0,16,-31,14,11,14,C,disco);
  for(let i=0;i<8;i++){
   let t=i*PI/4;
   let q=group(p,6.8*Math.sin(t),0,-31+6.8*Math.cos(t),t);
   arch(q,0,14.85,.23,1.7,4.92,G);
   for(let j of [-1,1])column(q,1.67*j,14.38,-.06,5.94,.42)
  }
  obj(0,20.63,-31,14.62,.28,14.62,L,disco);
  obj(0,21.14,-31,14.91,.28,14.91,C,disco);""")
p.write_text(s,encoding='utf8')
p=Path('juego.js')
s=p.read_text(encoding='utf8').replace('cam.position.set(-21,1.77,-45);yaw=.03','cam.position.set(-16,1.77,-44);yaw=.125').replace('x=-21.55;z=-61','x=-18.3;z=-61')
s=s.replace('cam.rotation.set(.18,PI+.31','cam.rotation.set(.18,PI+.31')
s=s.replace("let goal;","let goal;")
p.write_text(s,encoding='utf8')
p=Path('index.html')
s=p.read_text(encoding='utf8').replace('</style>','''#cotas{position:absolute;inset:0;pointer-events:none}#medir{padding:11px 15px;font-size:12px;background:#112127bf;color:white;border:1px solid #ffffff80}
#medir[aria-pressed=true]{background:#ff602c;color:#17110e}
.cota{position:absolute;border-top:2px solid #ffc692;border-inline:2px solid #ffc692;height:8px;text-align:center;filter:drop-shadow(0 1px 2px #0009)}
.cota span{display:inline-block;background:#191b1ce6;color:#ffddb4;font:600 12px Consolas,monospace;white-space:nowrap;padding:3px 6px;transform:translateY(6px);cursor:pointer;pointer-events:auto}
.cota span:hover{color:white;background:#bd4110}
#visita>section,#visita>div:last-child{position:relative}
</style>''').replace('<div id="visita" hidden>','<div id="visita" hidden><div id="cotas"></div>').replace('<button id="volver">','<button id="medir" aria-pressed="true">Medidas</button><button id="volver">')
p.write_text(s,encoding='utf8')
p=Path('visita.js')
s=p.read_text(encoding='utf8').replace('renderer.render(scene,cam)\n}', 'renderer.render(scene,cam)\n}',1)
s=s.replace('renderer.render(scene,cam)\n}', '''renderer.render(scene,cam);
 $('cotas').replaceChildren();
 if($('medir').getAttribute('aria-pressed')==='true'){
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
}''',1)
s+="""
$('medir').onclick=()=>{$('medir').setAttribute('aria-pressed',$('medir').getAttribute('aria-pressed')!=='true');vista(actualVista)};
"""
p.write_text(s,encoding='utf8')
