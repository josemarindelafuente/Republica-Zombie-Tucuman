 case 'feria':{
  // Retiro de los puestos detrás de los jardines de la cuadra del museo.
  let fondo=actual.id==='9590'?17:14;
  obj(0,-.04,-10,w+.02,.15,20,0xc5ad88);
  pared(3.3,0x9f7152,4,-fondo-2);
  serie(3,w,x=>{
   let a=w/3;
   obj(x,1.11,-fondo,a-.2,2.13,3.55,W);vidrio(x,1.58,-fondo+1.82,a-.5,1.18,4);
   for(let s of [-1,1]){
    obj(x+s*(a/2-.21),1.58,-fondo+1.87,.11,3.2,.11,W);
    obj(x,3.37,-fondo+s*1.15,a,.14,2.58,R).rotation.x=s*.25
   }
  });
  for(let s of [-1,1]){
   let x=s*w*.263;
   obj(x,.09,-5.8,w*.39,.21,9.93,0x697341);
   for(let z of [-.91,-10.78])obj(x,.18,z,w*.4,.27,.19,L);
   for(let j of [-1,1])obj(x+j*w*.19,.17,-5.8,.15,.23,9.89,L);
   obj(x,1.88,-6,.28,3.47,.29,W,cone);
   for(let j=0;j<12;j++){
    let t=j*2.4,u=x+1.46*Math.sin(t),z=-6+1.2*Math.cos(t);
    obj(u,3.7+Math.cos(j)*.69,z,2.31,2.63,2.67,[0x646f38,0x465831,0x586634][j%3],ball,t);
    obj(u,3.26,z+1.17,.17,.18,.15,0xe8872e,ball)
   }
   obj(x,.71,-1.89,.98,.85,.98,0xb46a42,cone,PI);obj(x,1.16,-1.89,1.1,.15,1.1,R,round);
   obj(x,1.39,-1.89,1.34,.68,1.33,0x505e34,ball);
   for(let j=0;j<12;j++)obj(x+1.24*Math.cos(j*3.99),.4,-3.25+j*.11,.64,.43,.58,j%4?0x667330:0xb24535,ball)
  }
  reja(0,.07,-.06,w,.51,F);serie(6,w,t=>obj(t,.37,-.07,.081,.67,.08,F));
  let x=w*.39;
  obj(x,2.27,-.84,.12,4.54,.12,F,round);obj(x,4.26,-.84,1.63,.09,.1,F);obj(x,.44,-.84,.29,.87,.29,F,cone);
  for(let s of [-1,1]){obj(x+.76*s,4.63,-.84,.46,.68,.46,0xf2d19c,round);obj(x+.76*s,5,-.84,.66,.33,.68,F,cone)}
  if(actual.id==='9591')for(let j=-1;j<=1;j++){
   obj(j*2.2,4.4,-10,.093,8.8,.093,M,round);
   for(let i=-1;i<=1;i++)obj(j*2.2+.92,7.96+i*.34,-10,1.82,.34,.08,i?0x7abde4:C)
  }
  break}
 case 'casa':{
  let cx=.76;
  for(let s of [-1,1]){
   let a=w/2-cx*s-1.55,x=cx+s*(1.55+a*.5);
   pared(4.48,0xfffbf3,7.53,0,a,x);faja(.36,0xd6cabc,.74,.13,0,a,x);
   obj(cx+s*3.37,3.05,-.69,3.65,6.1,2,0xfff9ec);
   obj(cx+s*1.49,2.08,-.73,.19,4.16,2.07,0x174673);
   obj(cx+s*1.36,2.04,-1.04,.14,4.05,2.81,0x224880);
   for(let j=0;j<4;j++)obj(cx+s*1.27,.59+j*.91,-.97,.09,.74,2.35,0x143453)
  }
  obj(cx,5.21,-.72,3.13,1.78,2.08,0xfff9ec);faja(4.53,C,.25,.27);
  obj(cx,4.21,-2.78,3.13,.21,6.5,0x654428);
  for(let i=0;i<7;i++)obj(cx,4.02,-i*.94,3.14,.14,.15,W);
  obj(cx,.02,-6,3.21,.09,12.54,0xaa805c);obj(cx,2.41,-11,5,4.84,.43,C);
  for(let j=-1;j<=1;j++){obj(cx+j,1.62,-8,.17,3.2,.17,C);obj(cx+j,.93,-7,1.1,1.55,1,0x48532e,ball)}
  for(let i=0;i<145;i++)obj(-w/2+i*.21,4.71,-1.53,.21,3.56,.21,0x754437,round).rotation.x=1.31;
  faja(6.14,C,.22,.61,0,10.63,cx);
  obj(cx,6.51,0,5.91,.94,1,0xfff9ec);faja(7,C,.22,.71,0,6.17,cx);
  for(let s of [-1,1]){
   let x=cx+s*4;
   vano(x,1.05,1.52,2.27,.25,.37,C,0x183868,0);reja(x,1.06,.79,1.51,2.19,F,9);
   for(let i=0;i<12;i++)obj(x,1.13+i*.18,.77,1.59,.034,.06,F);
   for(let j of [1.89,2.43]){
    column(p,cx+j*s,.14,.67,5.54,.41);
    for(let i=0;i<43;i++){
     let a=i*.82;obj(cx+j*s+.147*Math.cos(a),.43+i*.117,.67+.147*Math.sin(a),.27,.26,.27,C,ball)
    }
   }
   for(let i of [0,.28])obj(cx+s*.89,5.81+i,.74,2.1,.19,.31,C,cube,-s*.52);
   obj(cx+s*6.32,3.51,.71,.047,3.17,.06,F,cube,-s*.39);
   bandera(cx+s*6.94,4.96,.83,2.48);
   for(let i=0;i<6;i++)flor(cx+s*(.61+.2*i),5.22+.22*Math.sin(i*.96),.64,.11,C)
  }
  medalla(cx,5.26,.75,.73,.82,D);medalla(cx,5.27,.85,.34,.45,M);break}

