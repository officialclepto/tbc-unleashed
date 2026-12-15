window.check10=()=>{
 let tests=[]
 const ok=(x,msg)=>{if(!x)throw Error(msg);tests.push(msg)}
 street()
 const p=player.position,npc=crowd[1];npc.o.position.set(p.x,0,p.z-.3);npc.o.visible=true
 contacts(p);ok(gap(p,npc.o.position)>=.77,'pedestrian collision')
 ok(crowd.every(n=>n.o.children[0].isSkinnedMesh)&&rivals.every(n=>n.o.children[0].isSkinnedMesh),'skinned pedestrian and rival models')
 ok(patrol.every(c=>c.foot.children[0].isSkinnedMesh),'articulated pursuit units')
 ok(traffic.length===18&&traffic.every(t=>t.axles.length===4),'detailed traffic and parked vehicles')
 ok(new Set(traffic.map(t=>t.o.children[0].children[0].children[0].scale.x)).size>=3,'vehicle variety')
 const parked=patrol.map(c=>[c,c.o.position.clone()])
 time=2;attack();ok(npc.hp<100,'civilian hit');ok(parked.every(([c,pos])=>c.o.position.equals(pos)),'no teleport on dispatch')
 const c=patrol[0];c.o.position.copy(p);c.o.position.z-=3
 for(let i=0;i<8;i++)chaseTick(.05,p)
 ok(pin===0,'cruiser alone cannot arrest')
 for(let i=0;i<27;i++)chaseTick(.05,p)
 ok(pin>0&&c.foot.visible,'officer contact')
 drive=true;v=8;chaseTick(.05,p);ok(!pin,'moving clears contact')
 clearHeat();car.position.set(-50,0,290);npc.o.position.set(-50,0,289);heading=0;v=18
 contacts(car.position);ok(integrity<100&&npc.ready>time,'impact, damage and downtime')
 clearHeat()
 car.position.set(-82,0,70);v=0
 const before=integrity;const schedule=window.requestAnimationFrame;window.requestAnimationFrame=()=>0
 tick(prev+50);window.requestAnimationFrame=schedule
 ok(integrity>before,'garage repair')
 travel(8);action('KeyE');ok(lift,'takeoff')
 r.render=()=>{}
 for(let i=0;i<100;i++)airTick(.05,0,0,false,false)
 leap();for(let i=0;i<60;i++)drop(.05,0,0)
 ok(canopy&&falling,'automatic opening')
 for(let i=0;i<200&&falling;i++)drop(.05,0,0)
 ok(!falling&&heli.position.x===padX&&!blocked(player.position.x,player.position.z,.3),'landing and helicopter recovery')
 ok(!blocked(-197,384,2.3)&&!blocked(-259,-163,2.3),'west loop and crossing')
 ok(crowd.every(n=>n.cast?.clips.length===3),'three clips per civilian')
 const blockedGoals=jobs.flatMap(j=>j.steps.filter(([x,z])=>blocked(x,z,.35)))
 ok(!blockedGoals.length,'clear objective locations '+JSON.stringify(blockedGoals))
 clearHeat();chapter=0;chooseJob(1);ok(!job,'chapter gate')
 chooseJob(0);$('#continue').click();let beforePay=bank
 for(let [x,z,,op] of jobs[0].steps){drive=!op;here().set(x,0,z);mission(.03,here());if(op)useGoal()}
 ok(!job&&chapter===1&&bank===beforePay+350,'chapter completion')
 $('#continue').click();chooseJob(1);$('#continue').click();step=1;drive=false;player.position.set(-124,0,687);useGoal();time+=3;for(let n of [...code])pressSignal(n);ok(step===2&&!code.length,'signal lock')
 chooseJob(3);$('#continue').click();mission(106,here());ok(!job,'timer expires')
 return tests
}
