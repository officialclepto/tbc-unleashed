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
 if(!alertLevel)raise(1);const c=patrol[0];let waiting=c.o.position.clone();chaseTick(.05,p);ok(!c.a.visible&&!c.b.visible&&c.o.position.equals(waiting),'dispatch holds cruisers');time+=6.1;c.o.position.copy(p);c.o.position.z-=3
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
 $('#continue').click();clearHeat();travel(8);action('KeyE')
 for(let i=0;i<105;i++)airTick(.05,0,0,false,false)
 for(let i=0;i<85&&flying;i++)airTick(.05,0,0,false,true)
 ok(!flying&&gap(player.position,heli.position)<7,'land and disembark')
 action('KeyE');ok(lift,'reboard after touchdown');park()
 ok(!landingClear(40,20),'water landing blocked')
 ok(Math.abs(delta(pi,pi))<1e-8,'no turn after reaching target yaw')
 let sedan=traffic[12].o.position
 ok(nearVehicle(sedan.x,sedan.z+2),'parked bumper collision')
 travel(12);drive=false;p.set(-545,0,-130);incident()
 ok(!reportDue&&!alertLevel,'unseen incident')
 npc.o.position.copy(p);npc.ready=0;incident()
 ok(reportDue>time&&!alertLevel,'delayed witness call')
 time+=5;processReports();ok(!alertLevel,'call still pending');time+=3.1;processReports();ok(alertLevel===1,'reported incident')
 clearHeat();ok(rig.getObjectByName('mixamorigRightHand')&&rig.getObjectByName('mixamorigLeftArm'),'avatar hand and arm bindings')
 ok(westRoads.every(path=>path.every(([x,z])=>!blocked(x,z,2.3))),'west street endpoints')
 // Living City chapter and neighborhood checks
 ok(!blocked(-475,384,2.3)&&blocked(-435,384,2.3),'24th bridge and channel')
 ok(diners.every(([x,z])=>Array.from({length:15},(_,i)=>!blocked(x,z+i,.31)).every(Boolean)),'all three shop doors clear')
 travel(13);drive=false;p.set(-512,0,214);life=42;service(p)
 let costBefore=bank;$('#meal').click()
 ok(life===77&&bank===costBefore-15,'counter purchase')
 showChart();$('#districts').children[13].click()
 ok(!active&&marker[0]==='24th Street'&&!atlas.hidden,'chart pause and waypoint')
 $('#resumeMap').click();ok(active&&atlas.hidden,'return from chart')
 chapter=2;chooseJob(8);ok(!job,'second chapter gated')
 chapter=3
 for(let i of [8,9,10,11,12,13]){
 chooseJob(i);$('#continue').click()
 for(let [x,z,title,op] of jobs[i].steps){
 drive=!op;here().set(x,0,z);mission(.03,here());if(op)useGoal()
 if(code.length){time+=4;for(let n of [...code])pressSignal(n)}
 }
 ok(!job&&(completed&(1<<i)),jobs[i].title)
 $('#continue').click()
 }
 ok(chapter===6,'story complete')
 clearHeat(); travel(17);drive=false;p.set(-268,0,221);bank=3000;owned=gear=0
 shop();$('#slot1').click();ok(bank===3000&&gear===0&&marker[1]===-268,'outdoor gear directs to Volt')
 for(let z=221;z>210;z--)ok(!blocked(-268,z,.4),'Volt entrance '+z)
 p.z=212;shop();$('#slot4').click();ok(gear===0&&bank===3000,'tier lock');closeShop()
 for(let i=1;i<=4;i++){shop();$('#slot'+i).click();ok(owned===i&&gear===i,'Volt purchase '+i)}
 ok(bank===650,'shop balance')
 for(let q of [...traffic,...patrol])q.o.position.z=510
 for(let i of [4,18,19]){
 travel(i);let x=car.position.x
 bridgeTick(.01);ok(!$('#lift').hidden&&!blocked(x,384,1),'approach '+x)
 $('#lift').click();traffic[0].o.position.set(x,0,384);bridgeTick(.25)
 ok(!blocked(x,384,1),'occupied deck stays level '+x)
 traffic[0].o.position.z=510;bridgeTick(.5);ok(blocked(x,384,1),'opening '+x)
 time+=12;bridgeTick(1);ok(!blocked(x,384,1),'reopen '+x)
 }
 showChart();$('#surveyToggle').click();ok(surveyMode,'street overlay');$('#resumeMap').click()
 clearHeat();travel(22);drive=false;p.set(-57,0,274);gear=0;drillTick();document.getElementById("drill").click();ok(drillEnd>time,'arena session');let before16=bank;for(let i=0;i<10;i++){time=beat16;attack();time+=.16;guardPose();ok(restoreBones.size>=4,'guard blend '+i);cleanPose()}time=drillEnd+.1;drillBeat();ok(!alertLevel&&bank===before16+120&&record16>=10,'arena reward and no heat')
 ok(infill>0,'infill '+infill);owned=0;gear=0;saveGame();return tests
}
