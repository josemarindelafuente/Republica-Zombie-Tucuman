from pathlib import Path
from zipfile import ZipFile
z=ZipFile('Desarrollo/antes-de-catastro.zip')
s=z.read('juego.js').decode('utf-8-sig').replace('\r','')
s=s.replace('p.updateMatrixWorld(true);let sets={};','let layer=new T.Group();scene.add(layer);p.updateMatrixWorld(true);let sets={};').replace('arr[0].material===mat;scene.add(obj)}scene.remove(p)','arr[0].material.isMeshLambertMaterial===true;layer.add(obj)}scene.remove(p);p.clear();return layer')
s=s[:s.index('function building(')]+'''const ciudad=construirCiudad();
// Veredas, sendas y pavimento peatonal. Las líneas municipales no son paralelas perfectas.
for(let [x,z,w,d] of [[0,-76,132,7],[0,77.2,134,7],[-76,-3,7,124],[76,-4,7,124],[-60,82,19,8]]){
 ground(x,z,w,d,.011,'#978c7b',true)
}
for(let i of [-1,1])for(let j of [-1,1])for(let k=0;k<9;k++){
 b(root,i*55,.013,j*(61.6+k*1.25),3.9,.012,.59,0xcac2a7);
 b(root,i*(61.6+k*1.25),j<0?.018:.017,j*53,.57,.012,3.8,0xcac2a7)
}
for(let i=0;i<55;i++)for(let s of [-1,1])b(root,76+s*3.15,.013,85+i*4,1.13,.012,1.13,0x664e43).rotation.y=.785;
for(let [x,z,lab,a] of [[-49,-75,'SAN MARTÍN',0],[75,-29,'LAPRIDA',-PI/2],[-76,36,'25 DE MAYO',PI/2],[26,76,'24 DE SEPTIEMBRE',PI],[74,218,'CRISÓSTOMO ÁLVAREZ',PI]]){
 let q=group(root,x,0,z,a);b(q,0,1.54,0,.11,3.12,.11,iron,round);sign(q,0,3.09,.1,3.15,.59,lab,'#16404a')
}
''' +s[s.index('// Monumento'):]
s=s.replace('ground(0,0,124,124','ground(0,0,119,119').replace("ground(72,189,16,222,0,'#947966',true);","ground(77,149,21,144,0,'#b89880',true);ground(79,273,19,74,0,'#b89880',true);")
s=s.replace('for(let i=0;i<11;i++){lamp(77,91+i*19);if(i<9)tree(66,88+i*20,true)}',"""for(let i of [96,132,167,201,248,271,302])lamp(i>240?83:79.34,i);
for(let i of [104,144,199,244,273]){let x=i>220?74:73.67;b(root,x,.43,i,.98,.86,.98,0x924932,round);b(root,x,1.08,i,1.63,1.12,1.47,0x374329,ball);block(x,i,1,1)}
""")
s=s.replace('barricade(81*s,71*t,PI/2)','barricade(81*s,69*t,PI/2)').replace('barricade(71*s,-81,0)','barricade(71*s,-80,0)').replace('barricade(-71,81,0);','barricade(-71,81,0);barricade(61,229,PI/2);barricade(93,230,PI/2);')
s=s.replace('sign(root,73,4.1,81,9,1.5','sign(root,75.5,4.1,81,7.7,1.18').replace('for(let x of [68,78])','for(let x of [71.5,79.5])')
s=s.replace('[-70,-22,1.3,1]','[-69,-46,1.3,1]').replace('[76,172,1.6,1],[68,228,1.3]','[86,228,1.3,1],[66,229,1.3]')
s=s[:s.index('for(let sx of [-1,1])')]+'''// Volúmenes de fondo fuera del perímetro
for(let [x,z,a,width,alto] of [[-104,83,PI,45,30],[105,-80,0,50,18],[102,221,0,29,18],[51,221,0,34,14],[51,237,PI,35,10],[104,238,PI,33,9],[94,315,-PI/2,22,13],[68,317,PI/2,20,12]]){
 let f=group(root,x,0,z,a);
 b(f,0,alto/2,-6,width,alto,12,stone);
 for(let j=0;j<alto-2;j+=3.51){b(f,0,j+.1,.2,width,.29,.48,cream);for(let i=1;i<width/3.3;i++)b(f,-width/2+i*3.3,j+1.83,0,1.73,2.15,.23,dark)}
}
const entorno=batch(root);
''' +s[s.index('let embers='):]
s=s[:s.index('function free(')]+'''// Límites interpolados por frente. El lateral de la Catedral también delimita Congreso.
function limite(calle,v,signo){
 const f=frentes.find(f=>f.s===calle&&v>=f.a[1]-.04&&v<=f.b[1]+.04);
 return f?f.a[0]+(f.b[0]-f.a[0])*(v-f.a[1])/(f.b[1]-f.a[1])+signo*.7:signo>0?71.8:80.1
}
function free(x,z,r=.41){
 let dentro=x>-78.25+r&&x<78.45-r&&z>-77.49+r&&z<79.72-r;
 if(!dentro){
  if(z<78||z>306-r)return false;
  if(z>220+r&&z<236-r){if(x<62+r||x>92-r)return false}
  else{
   let oeste=z<236?limite('A',z,1):limite('C',z,1),este=z<236?limite('B',z,-1):limite('D',z,-1);
   if(x<oeste+r||x>este-r)return false
  }
 }
 for(let a of blocks)if(x>a[0]-r&&x<a[2]+r&&z>a[1]-r&&z<a[3]+r)return false;return true
}
''' +s[s.index('function move('):]
s=s.replace('Math.round(x)+82+165*','Math.round(x)+99+200*').replace('165*390','200*394').replace('1,-1,165,-165','1,-1,200,-200').replace('z<=304','z<=306').replace('x<=80;x++','x<=93;x++').replace('best%165-82','best%200-99').replace('best/165','best/200').replace('x=72;z=p.z-15','x=76;z=p.z-15')
s=s.replace('new V(72,0,75)','new V(76,0,75)').replace('new V(66,0,280)','new V(74.4,0,291.65)').replace('p.x>64','p.x>72').replace('near<7.5','near<5.2').replace('66-p.x,280-p.z','74.4-p.x,291.65-p.z')
s=s.replace('cam.position.set(33,1.55,34);cam.rotation.set(.18,PI+.31','cam.position.set(52,1.55,34);cam.rotation.set(.18,PI+.31').replace('31.95,38.75','50.95,38.75').replace('[35,51,0],[26,55,2],[39,59,3],[22,61,4]','[54,51,0],[45,55,2],[58,59,3],[41,61,4]').replace('x==31||x==25||x==16','x==31||x==25||x==16||x==49||x==38').replace('z>=38&&t','z>=29&&t')
s=s.replace('scene.fog=new T.FogExp2(0xca8661,.010)','scene.fog=new T.FogExp2(0xca8661,.0074)')
Path('juego.js').write_text(s,encoding='utf8')
html=z.read('index.html').decode('utf-8-sig').replace('\r','').replace('<script src="juego.js">','<script src="frentes.js"></script><script src="arquitectura.js"></script><script src="juego.js">')
Path('index.html').write_text(html,encoding='utf8')

