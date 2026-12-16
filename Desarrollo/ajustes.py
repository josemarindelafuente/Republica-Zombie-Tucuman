from pathlib import Path
p=Path('juego.js')
s=p.read_text()
s=s.replace('scene.add(light);','''scene.add(light);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
light.position.multiplyScalar(4);light.castShadow=true;
Object.assign(light.shadow.camera,{left:-108,right:108,top:100,bottom:-100,near:1,far:450});
light.shadow.camera.updateProjectionMatrix();light.shadow.mapSize.set(2048,2048);
light.shadow.bias=-.00035;light.shadow.normalBias=.045;''').replace('scene.add(obj)','obj.receiveShadow=true;obj.castShadow=arr[0].material===mat;scene.add(obj)').replace('o.rotation.x=-PI/2;o.position','o.receiveShadow=true;o.rotation.x=-PI/2;o.position')
s=s.replace('let n=street(x,-81','if(s==1){let n=street(x,-81').replace("'#552623');","'#552623');}")
s=s.replace('for(let i of [9,22,37,48])','for(let i of [9,22,37,48])').replace('tree(x*s,z*t,x==13','if(!(x==31&&z==42&&t*s==1))tree(x*s,z*t,x==13')
s=s.replace('set(32,1.55,41)','set(33,1.55,34)').replace('set(.19,PI+.39','set(.18,PI+.31').replace('30.6,45.3','32.48,38.75')
s=s.replace('-.56,.38,1.', '-.49,.59,1.')
s=s.replace('function lamp(x,z){','function lamp(x,z){block(x,z,.25,.25);')
s=s.replace('batch(root);','''for(let sx of [-1,1])for(let sz of [-1,1]){
 street(103*sx,82*sz,sz>0?PI:0,42,16,0x9d876e);
 street(82*sx,110*sz,-sx*PI/2,56,19,stone);
}
batch(root);''').replace(' street(82*sx,110*sz',' if(sz<0||sx<0)street(82*sx,110*sz')
s=s.replace('scene.updateMatrixWorld();ray','cam.updateMatrixWorld();ray').replace('let h=ray.intersectObject','m.p.updateMatrixWorld();let h=ray.intersectObject')
s=s.replace('p.z<78?new V(72,0,75)','p.z<78?new V(72,0,75)').replace('if(p.z>70&&p.x>64)goal=new V(66,0,280);if(p.z>78&&near<5)','if(p.z>70&&p.x>64)goal=new V(66,0,280);if(p.z>78&&near<5)')
s=s.replace("if(d>2.3&&best!=k)","if(d>2.3&&best!=k)").replace("cam.position.set(0,1.77,13);yaw=PI","cam.position.set(0,1.77,13);yaw=PI+.43")
s=s.replace("zombie(x,z,i)","if(i===0&&wave===1){x=7;z=28}zombie(x,z,i)")
s=s.replace('let p=group(scene,x,0,z),body','let p=group(scene,x,0,z),body')
s=s.replace('part(head,0,-.063', '''for(let j=0;j<4;j++)part(head,-.073+j*.042,-.041,.223,.031,.038,.012,0xc6b892);
 part(head,0,.049,.202,.052,.094,.065,skin,ball);
 part(head,0,-.063''')
s=s.replace('part(body,0,.76','''for(let j=0;j<5;j++)part(body,-.22+j*.112,.04,.022,.108,.12+rand()*.17,.34,shirt,cube,rand()*.28);
 part(body,-.125,.49,.185,.123,.12,.02,0x35282a,cube,.32);
 part(body,0,.76''')
s=s.replace('part(arm,0,-.78','''for(let j=0;j<4;j++)part(arm,-.065+j*.042,-.92,.08,.032,.14+rand()*.045,.049,skin,cube,j*.09-.16);
 part(arm,0,-.78''')
s=s.replace("if(target){","if(target){").replace("if(!mobs.length&&wave<3)","if(!mobs.length&&wave<3)")
p.write_text(s)

