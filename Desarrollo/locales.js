 function particulares(k){
  const id=actual.id,ambos=[-1,1],crema=0xf1e8da;
  if(k==='continental'||k==='contCh'){
   pared(h,crema);
   for(let j=0;j<7;j++){
    let y=4.29+j*3.06;
    if(k==='contCh'){ventana(0,y+.54,w*.74,1.92,j);faja(y,C,.16,.25);continue}
    for(let s of ambos){
     let x=s*w*.337;
     obj(x,y+1.51,.06,w*.316,3.02,.15,0xa34d34);
     ventana(x,y+.4,w*.233,2.3,j+(s+1),.18);
     obj(x,y,.64,w*.328,.24,1.54,M);
     obj(x,y+.47,1.31,w*.327,.91,.24,crema);
     obj(x,y+.98,1.31,w*.33,.12,.31,C);
     obj(s*w*.175,y+1.52,.6,.27,3.06,1.34,C);
     ventana(s*w*.071,y+.72,w*.096,1.48,3+j+s);
     if((j+s+1)%3===0)aire(s*w*.24,y+1.39,.72)
    }
   }
   tienda(0,w,'Casapan','#723525','#ffe3b0',3,'',0x734132);faja(h,crema,.27,.63);return true
  }
  if(k==='esquina'||id==='esquina'&&actual.s==='E'&&k==='comercio'){
   pared(h,crema);faja(h,C,.27,.37);
   serie(Math.ceil(w/10),w,x=>{
    const a=w/Math.ceil(w/10);
    tienda(x,a,'DEL PUEBLO','#f6701f','#fff6e8',2,'F A R M A C I A S');
    persiana(x-a*.33,.05,.32,a*.31,3,0xd9d4bd);
    obj(x,3.01,.88,a,.13,1.85,F);
    for(let s of ambos)obj(x+s*a*.4,3.56,1.1,.04,.04,1.9,F).rotation.x=.59
   });return true
  }
  if(id==='PH1B'||k==='oficinas'&&id==='esquina'){
   pared(h,0xa35945);ladrillo(0,4,.024,w,h-4,0xc27053);
   let n=Math.max(1,Math.round(w/3.58));
   for(let i=0;i<3;i++)serie(n,w,(x,j)=>{
    let y=4.3+i*3.1;
    if(j===1||j===n-1&&n>2){ventana(x,y+.28,2.55,2.5,i+j);balcon(x,y+.19,3.08,.68);if(!i)toldo(x,y+2.68,3.01,0x285447,.84)}
    else ventana(x,y+.94,1.38,1.43,(j+i)*2)
   });
   cornisa(h);tienda(-w*.12,w*.76,'Tuculandia','#f5ba34','#833423',2,'',0x205348);portal(w*.38,.12,Math.min(w*.17,2.05),3.8,0,0,W);return true
  }
  if(['9705','PH5698'].includes(id)||id==='esquina'&&actual.s==='B'){
   pared(h,0xe8cf98);
   const canto=id==='9705';
   for(let j=0;j<7;j++){
    let y=4.3+j*3.19,x=canto?1:0,a=w-(canto?2.2:.19);
    if(canto)ventana(-w*.38,y+.94,1.11,1.46,j);
    persiana(x,y,.16,a,1.05,0x765340);
    serie(Math.ceil(a/1.6),a,t=>ventana(t,y+1.13,a/Math.ceil(a/1.6)-.14,1.89,j+2,.09),x)
   }
   tienda(0,w,canto?'HOTEL':'REGIONALES','#3a2f26','#e4c79e',canto?0:4);return true
  }
  if(['9443','10223'].includes(id)||id==='esquina'&&actual.s==='D'){
   pared(h,0xbcbfc0);faja(h,C,.15,.22);
   serie(Math.round(w/1.16),w,x=>{obj(x,6,.07,.026,4,.08,H);vidrio(x,5.45,.13,w/Math.round(w/1.16)-.044,1.54)});
   tienda(0,w,'','#d9d8d2','#165544',4,'',0xd9c796);
   cartel(0,6.98,.19,w*.91,1.35,'Paco García','#c9c9c7','#236446','','italic bold 1em Georgia');return true
  }
  switch(id){
  case '3665':
   pared(h,0xd1d2ce);cornisa(h);faja(4.41,crema,.27,.47);
   serie(3,w,x=>{vano(x,4.8,2.47,3.27,1.18,0,C,G,0);vidrio(x,5.91,.28,2.27,1.96,1);rayos(x,6.89,.34,1.1,F);balcon(x,4.75,2.68,.36)});
   tienda(-3.82,2.55,'Milka','#764496','#fff3fb',2);tienda(0,5.09,'La Empanada','#b4251b','#ffcf49',3,'',0xa72e20);
   tienda(3.82,2.55,'Postres','#29272a','#f3bf25',3);break;
  case '3318':
   pared(h,0xc7c3b9);
   serie(3,w,x=>{obj(x,7.84,.05,w/3-.21,4.81,.15,0xe6e2d9);obj(x,7.84,.136,w/3-.5,4.46,.05,0xd2cdc1)});
   obj(0,7.64,.28,7.35,3.92,.21,0xb62d25,cube,.096);
   cartel(0,7.61,.41,6.85,2.83,'YO','#c53328','#fff7ed','H E L A D E R Í A S').rotation.z=.096;
   tienda(-2.18,4.43,'Mc Kyo','#526677','#f7ece6',2);
   tienda(2.19,4.36,'Pago Fácil','#ffdc37','#6d3d6f',2);
   cartel(0,4.83,.57,8.64,1.16,'WU    Western Union','#201f21','#ffd334');
   for(let s of ambos)serie(5,.66,(x,i)=>obj(x,2.17,.57,.13,4.28,.14,[0xfca936,0x92b84e,0xe95043,0x56b1c9,0x96579a][i]),s*4.06);break;
  case '3319':
   pared(h,0xdbc8ac);cornisa(h);lineas(5.5,7.75);
   tienda(0,w,'HIPER REGALOS','#385c86','#ffdf50',2);
   cartel(0,5.35,.47,w-.12,1.77,'Alianza','#214478','#ffeb7c','','italic bold 1em Georgia');
   for(let i of ambos)persiana(w*.416*i,0,.34,w*.155,3.14);break;
  case '3847':
   pared(6,0xa79980,7,-18);obj(0,0,-9,w,.13,18,0x6b6860);
   for(let s of ambos)obj(s*(w/2-.18),4.3,-9,.34,8.62,18,0xc4b69f);
   obj(0,.24,0,w,.48,.33,H);reja(0,.38,.04,w,2.65,0x595f62,89);
   serie(89,w,x=>obj(x,3.12,.04,.097,.26,.097,0x53565b,cone));
   serie(7,w,x=>obj(x,1.68,.051,.14,3.28,.14,F));
   for(let x of [-5.4,-2.31])obj(x,1.51,.49,.12,3.01,.12,0x2877a5);
   obj(-3.86,3,.85,3.52,.14,1.79,0x23699b);
   cartel(-3.86,2.79,1.78,3.58,.56,'BUS TURÍSTICO','#2467a3');cartel(-4.83,1.67,.62,.87,1.7,'i','#0075a8');break;
  case '3187':
   pared(h,0xdac7a8);cornisa(h-.91);balaustres(0,h-.89,.11,w);
   obj(0,h-.91,.3,5.4,1.47,.34,L,fronton);obj(0,h-.72,.65,4.39,.98,.15,C,fronton);
   portal(0,0,2.84,4.06,0,.08,D);faja(5.61);faja(.48,M,.92,.19);
   for(let s of ambos){
    pil(s*1.94,.1,5.46,.49);bandera(2.16*s,6.66,.81,3.37);
    for(let [x,a] of [[3.72,2.58],[5.97,1.21]]){vano(s*x,1,a,3.43,0,0,C,D,2);persiana(x*s,2.47,.4,a,2,F)}
   }
   cartel(0,4.67,.59,4.07,.98,'Ministerio de Obras','#164b73','#fff','Infraestructura y Transporte Público');break;
  case '3901':
   pared(h,0xa54e38,14,-1.86);ladrillo(0,5.54,-1.84,w,h-5.54,0xc25f43);
   serie(5,w-.68,(x,j)=>{
    obj(x,20.58,-1.73,2.42,30.18,.31,D);
    for(let i=0;i<10;i++){
     let y=5.55+i*3;vidrio(x,y+1.64,-1.545,2.27,2.53,(i+j)%7?0:1);
     obj(x+.34,y+1.64,-1.48,.061,2.61,.098,M);
     obj(x,y+.24,-1.52,2.42,.42,.15,H);
     if((j*3+i)%4)aire(x-.61,y+.36,-1.23)
    }
   });
   pared(4.36,G,6,-.83);serie(10,w,x=>vidrio(x,2.08,-.79,w/10-.09,4));
   obj(0,4.33,.04,w,.32,2.51,L);reja(0,4.47,1.18,w,.98,0x85989a,15);
   for(let s of ambos)serie(23,4.3,(x,j)=>obj(x,4.74-.36*Math.cos(j*5),1.26,.53,.93+.43*Math.cos(j*4),.41,0x45542e,ball),s*6.94);
   cartel(0,4.78,1.32,8.67,1.63,'RAMADA PLAZA','#ad1f30','#fff5ed','','bold 1em Georgia');break;

