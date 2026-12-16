from pathlib import Path
p=Path('visita.js')
s=p.read_text(encoding='utf-8-sig').replace('let [x,z]=f.a','if(s=="S"||s=="W")zona.reverse();\n let [x,z]=f.a').replace("ciudad[k].visible=k==s","ciudad[k].visible=k==s||s==='A'&&k==='S'||s==='S'&&k==='A'").replace('alto=f.h||','alto=f.k==="lateral"?35:f.h||').replace('let d=Math.max((an+8)/cam.aspect,alto+5)*1.04;','let d=Math.max((an+8)/cam.aspect,alto*1.25+4)*(f.a?1.01:.92);')
s=s.replace("ambiente.intensity=2.08","ambiente.intensity=1.94")
p.write_text(s,encoding='utf8')
p=Path('arquitectura.js')
s=p.read_text(encoding='utf-8-sig')
s=s.replace('pared(h,color,13,z);faja(.35,M,.71,.16,z);faja(h,C,.25,.27,z);','''let tope=['sol','torre','balcon','modernos','oficinas'].includes(actual.k)?4.22:h;
  pared(tope,color,13,z);faja(.35,M,.71,.16,z);faja(tope,C,.25,.27,z);''')
s=s.replace('faja(4.24,C,.41,.55);','faja(4.24,C,.41,.55);').replace('serie(7,w-.95,x=>{','serie(7,w-.95,x=>{')
s=s.replace('faja(14.95,C,.24,.22);break;', '''faja(14.95,C,.24,.22);
  for(let i=0;i<8;i++)obj((i-3.5)*2.65,9.96,.19,.19,9.92,.24,C);
  for(let i of [-2,-1,0,1,2]){obj(i*3.64,2,.39,2.88,3.81,.13,G);for(let j of [-1,0,1])obj(i*3.64+j*1.36,2,.48,.066,3.81,.07,M)}
  break;''')
s=s.replace("faja(10,C,.22,.6,1,5.1);","""for(let x of [-2.3,-.83,.83,2.3]){
   for(let y of [5.1,9.8,14.23])obj(x,y,1.71,.49,.29,.41,C);
   for(let y of [15,16,17])medalla(x,y,1.34,.42,.58,C)
  }
  balcon(0,10.03,5.46,1,1.31,C);
  for(let s of [-1,1])for(let y of [4.44,9.71,15.2]){obj(5.5*s,y,.32,5.49,.39,.64,L);serie(8,5,t=>obj(t,y-.32,.35,.19,.34,.36,C),5.5*s)}
  faja(10,C,.22,.6,1,5.1);""")
s=s.replace("letrero('JOCKEY CLUB'", """for(let x of [-7.83,-2.74,2.74,7.83])for(let j=0;j<12;j++){
   let a=PI*j/6;medalla(x+Math.sin(a)*.55,9.53+.82*Math.cos(a),.73,.17,.18,L)
  }
  for(let x of [-3,3]){column(p,x,10.64,1.16,4.35,.4);column(p,x+Math.sign(x)*.45,10.64,1.16,4.35,.4)}
  letrero('JOCKEY CLUB'""")
s=s.replace('obj(0,h+.78,-1.8,4.39,3.28,3.8,0xe4bf7b);','''obj(0,h+.78,-1.8,4.39,3.28,3.8,0xe4bf7b);
  for(let y of [h,h+2.4])serie(y==h?23:7,y==h?w:4.37,x=>{obj(x,y+.36,.09,.12,.69,.16,W);medalla(x,y+.72,.11,.22,.25,M)});
  for(let i of [-1,1]){obj(i*3.71,6,.98,.046,4.24,.08,F,cube,-i*.55);for(let j of [-1,0,1])obj(i*4.61+j*.27,5.06,.99,.27,3.49,.09,j?0x589fbb:C)}
  ''')
s=s.replace('obj(x,al+6.12,-1,a*.46,.31,5,F);', '''obj(x,al+.39,-1,a*.92,.81,10.5,M);
   obj(x,al+6.12,-1,a*.46,.31,5,F);
   for(let j of [-.29,-.145,0,.145,.29]){
    let u=x+j*a;
    obj(u,al+1.16,3.96,.97,1.45,.67,L);
    medalla(u,al+1.92,4.28,1.15,.89,C);medalla(u,al+1.47,4.36,.62,.89,H);
    for(let r=0;r<7;r++){
     let t=r*.16;obj(u,al+1.65+t*4.29,4.03-3.3*t*t,.13,.98,.15,0x857469).rotation.x=-t*.86
    }
   }
   if(!x){
    for(let i of [-1,1]){
     for(let j=0;j<7;j++)medalla(i*(1.15+j*.42),al-.55-.64*Math.sin(j*.55),3.93,.46,.41,C);
     obj(i*2.51,al-.36,3.74,.82,1.74,.69,L,ball,.3*i);
     medalla(i*2.62,al+.55,3.86,.47,.54,C);
     for(let j=0;j<3;j++)obj(i*5.5,15.82+j*.51,3.47,1.48,.33,.38,C)
    }
   }''')
s=s.replace('for(let s of [-1,1])for(let j=0;j<17;j++){','''for(let s of [-1,1]){
   reja(34*s,0,1.22,6.35,2.9);
   for(let k=0;k<6;k++)obj(s*(32.2+k*.76),1.41,1.17,.78,2.65,1.81,0x515c34,ball)
  }
  for(let s of [-1,1])for(let j=0;j<17;j++){''')
s=s.replace("obj(x,13.94,-.83,7.38,28,7.75,0xceb997);","""obj(x,13.94,-.83,7.38,28,7.75,0xceb997);
   for(let q of [-1,1]){
    pil(x+q*3.18,0,11.7,.61,3.14);
    for(let j=0;j<15;j++)obj(x+q*3.18,.44+j*.72,3.46,.73,.07,.16,L)
   }
   hueco(x,.38,4.34,9.91,L,2.13,3.09);hueco(x,.42,3.96,9.65,0xc7b290,1.97,3.18);
   for(let j=0;j<8;j++)obj(x,.88+j*.46,3.24,4,.038,.086,0xaa987b);""")
s=s.replace('dome(p,x,28,-1,3.11,0xa84f30)','''obj(x,28.37,-.87,6.44,1.32,6.44,0x803d29,disco);
   for(let j=0;j<12;j++){let r=j/12,a=6.23*(1-.91*r*r);obj(x,28.98+r*3,-.87,a,.27,a,0xa54a2a,disco)}
   obj(x,32.14,-.87,1.64,.62,1.64,L,round);obj(x,32.81,-.87,.83,.85,.83,W,cone);cross(p,x,34,-.87)''')
s=s.replace('for(let y of [13.31,20.99])','''for(let y of [13.31,20.99])''')
s=s.replace("['N',[-68.11,-83.46],[-63.76,-79.25],9,'portada']","['N',[-68.11,-83.46],[-63.76,-79.25],9,'patio']")
p.write_text(s,encoding='utf8')
p=Path('juego.js')
s=p.read_text(encoding='utf8').replace('cam.position.set(-11,1.77,-14);yaw=.20','cam.position.set(-21,1.77,-45);yaw=.03').replace('x=-14.4;z=-30','x=-21.55;z=-61')
s=s.replace('if(z<78||z>306-r)','if(z<78||z>306-r)').replace('if(z>220+r&&z<236-r)','if(z>221+r&&z<236-r)')
p.write_text(s,encoding='utf8')

