exec(open('test.py').read().split(' b.close()')[0]+"""
 print(p.evaluate('''()=>{
 let res=[],pos=cam.position;
 for(let a of [[81,70],[-81,70],[81,-70],[-81,-70],[-70,-81],[70,-81],[-70,81],[72,81]])res.push(free(...a));
 for(let n=0;n<3;n++){
  for(let i=0;mobs.length&&i<60;i++){
   let m=mobs[0];m.p.updateMatrixWorld();cam.lookAt(m.head.localToWorld(new V(0,.12,0)));shoot();
   if(!energy){update(1.2)}
  }
  res.push([wave,kills,mobs.length]);if(delay)for(let j=0;j<62;j++)update(.05)
 }
 pos.set(72,1.77,69);yaw=PI;keys={KeyW:true,ShiftLeft:true};
 for(let j=0;j<480&&mode=='run';j++)update(.05);
 res.push([pos.x,pos.z]);keys={KeyD:true};
 for(let j=0;j<30&&mode=='run';j++)update(.05);
 res.push(mode);mode='run';pos.set(77,1.77,280);keys={KeyD:true};for(let i=0;i<30&&mode=='run';i++)update(.05);res.push(mode);return res;
 }'''))
 p.evaluate('''()=>{mode='run';cam.position.set(77,1.77,280);yaw=Math.PI/2;pitch=.12;keys={};$('menu').hidden=true;tool.visible=false;}''')
 p.wait_for_timeout(350)
 p.screenshot(path='museo.jpg')
 b.close()""")

