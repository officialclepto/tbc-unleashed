// River Lights • compressed Huron Avenue, hand-built landmarks
export function district({T,box,mesh,scene,walls,tree,leaf,steel,black,gold,mint,cream,glass,masonry,roads,roadMat,grass,strip,avenues,goals}){
 const pi=Math.PI,red=0x992238,bronze=0xa7763f,ice=new T.MeshBasicMaterial({color:0x8ddaff}),ruby=new T.MeshBasicMaterial({color:0xff3955})
 const cache=new Map()
 function sign(x,y,z,text,w,h,yaw=0,bg='#09543f',fg='white'){
 let key=[text,bg,fg].join('|')
 if(!cache.has(key)){
 let a=document.createElement('canvas');a.width=512;a.height=128
 let c=a.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,128)
 c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(6,6,500,116);c.lineWidth=1;c.strokeRect(13,13,486,102)
 c.fillStyle=fg;c.textAlign='center';c.font='bold 76px Arial';c.fillText(text,256,90,454)
 let tex=new T.CanvasTexture(a);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 cache.set(key,new T.MeshBasicMaterial({map:tex}))
 }
 let m=mesh(new T.PlaneGeometry(w,h),cache.get(key));m.position.set(x,y,z);m.rotation.y=yaw;m.castShadow=false
 }
 let cv=document.createElement('canvas');cv.width=cv.height=128
 let ctx=cv.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 for(let [i,c] of [[0,'#fff6da'],[.18,'#ffbc5f80'],[.5,'#ff7a2733'],[1,'#ff881100']])g.addColorStop(i,c)
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 let halo=new T.CanvasTexture(cv),shine=new T.SpriteMaterial({map:halo,depthWrite:false,blending:T.AdditiveBlending,opacity:.8})
 function light(x,y,z,size){let sp=new T.Sprite(shine);sp.position.set(x,y,z);sp.scale.setScalar(size);scene.add(sp)}
 const pool=new T.MeshBasicMaterial({map:halo,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.48})
 let flat=new T.PlaneGeometry().rotateX(-pi/2)
 function glint(x,z,w,d,y=.145){box(x,y,z,w,1,d,pool,null,0,flat)}
 // Geometric clock and illuminated arena colonnade
 let face=pi/2
 box(-74,5.6,274.5,24,11.2,29.6,masonry(0x99543e));walls.push([-74,274.5,12,14.8])
 box(-74,11.2,274.5,25,.65,30,cream)
 for(let i=-6;i<=6;i++){
 let z=274.5+i*2.15
 box(-61.9,4.2,z,.45,7.8,2.11,i%3?glass:ice)
 box(-61.58,4.2,z-1,.34,8,.19,cream)
 box(-61.6,3,z,.16,.14,2,steel)
 box(-60,2.07,z,.29,4.14,.35,cream)
 box(-60.1,4.05,z,.8,.12,1.85,gold)
 }
 box(-61,4.39,274.5,3.7,.46,29,steel)
 sign(-61.43,9.1,274.5,'McMORRAN  ARENA',21,2.55,face,'#112739','#fff9d8')
 sign(-59.1,4.55,274.5,'PORT HURON    ★    HOME ICE',13,1,face,'#162637','#72f9ff')
 box(-60,8,262,2.3,16,2.3,cream)
 for(let a of [-1,1])box(-60+a*1.24,8.7,262,.27,17.4,2.65,steel)
 for(let i=0;i<12;i++)box(-58.45,13+1.48*Math.cos(i*pi/6),262+1.48*Math.sin(i*pi/6),.15,.21,.18,gold)
 box(-58.5,13,262,.1,3.5,3.5,black)
 box(-58.36,13.57,262,.14,1.14,.08,cream);box(-58.36,13,262.4,.14,.09,.88,cream)
 for(let z of [265,272,280,287]){light(-59.3,4,z,2.8);glint(-59,z,6,3)}
 // Sperry’s department-store windows, blade and wrapped marquee
 box(-74,8.7,312,24,17.4,14.8,cream);walls.push([-74,312,12,7.4])
 for(let j=-2;j<=2;j++){
 for(let k=0;k<4;k++){
 let z=312+2.79*j,y=2.1+k*3.7
 box(-61.9,y,z,.27,3.05,2.34,(j+k)%3?glass:gold)
 for(let s of [-1,1])box(-61.7,y,z+s*.56,.13,3.11,.07,steel)
 box(-61.7,y+.71,z,.16,.095,2.38,steel)
 }
 }
 for(let y of [16.2,16.8,17.5])box(-74,y,312,24.9,.29,15,red)
 box(-60.5,4.5,312,4,1.72,13,red)
 for(let s of [-1,1]){
 sign(-60.5,4.5,312+s*6.54,'SPERRY’S',3.93,1.21,s>0?0:pi,'#741628','#ffecaa')
 for(let y of [3.7,5.29])for(let i=0;i<12;i++)box(-62.25+i*.33,y,312+s*6.54,.13,.13,.13,gold)
 }
 sign(-58.43,4.5,312,'SPERRY’S   •   MOVIEHOUSE',12.8,1.3,face,'#fff4ce','#521b22')
 for(let y of [3.71,5.28])for(let i=-22;i<=22;i++)box(-58.42,y,312+i*.286,.11,.13,.13,gold)
 box(-60.49,10.9,316,2.5,11,.5,red)
 for(let s of [-1,1]){
 for(let j=0;j<7;j++)sign(-60.49,15.37-j*1.48,316+s*.27,'SPERRYS'[j],1.93,1.46,s>0?0:pi,'#991b31','#fff3ce')
 box(-59.19,10.9,316+s*.26,.13,11,.09,ruby)
 }
 for(let z of [306,309,312,315,318]){light(-58.28,3.7,z,2);glint(-59,z,8,4)}
 // Festoon strings, pavers, curb paint and parking bays
 for(let z=261;z<339;z+=8){
 for(let i=-19;i<=19;i++){
 let x=-50+i*.52,y=7.7+.005*i*i
 box(x,y,z,.55,.037,.04,black,null,i*.019)
 box(x,y-.12,z,.105,.16,.11,gold)
 if(!(i%5))light(x,y-.12,z,.84)
 }
 for(let s of [-1,1])box(-50+s*9.97,4.84,z,.11,9.68,.11,steel)
 }
 for(let s of [-1,1]){
 let x=-50+s*8.55
 box(x,.089,298,.23,.13,80,cream)
 for(let i=0;i<40;i++)box(x+s*1.57,.048,259+2*i,2.91,.115,1.965,i%2?0xa89b8a:0xb8a799)
 for(let i=0;i<10;i++){
 let z=261+i*8
 box(x-1.4*s,.055,z,2.6,.015,.12,cream)
 box(x-2.7*s,.055,z+1,.1,.015,2,cream)
 glint(x-s*1.9,z,1.25,13,.08)
 }
 }
 function corner(x,z,a,b){
 box(x,1.94,z,.12,3.88,.12,steel)
 for(let s of [-1,1]){
 sign(x,3.75,z+s*.09,a,4,.78,s>0?0:pi)
 sign(x+s*.09,2.91,z,b,4,.78,s*pi/2)
 }
 box(x,4.23,z,.24,.15,.24,gold)
 }
 for(let [x,z,a,b] of [[-75,80,'POPLAR ST','20TH ST'],[-91,92,'POPLAR ST','19TH ST'],[-41,257,'HURON AVE','McMORRAN'],[-59,337,'QUAY ST','HURON AVE'],[-41,431,'MILITARY ST','WATER ST'],[-465,261,'24TH ST','LAPEER AVE'],[-466,589,'24TH ST','SOUTH PARK'],[-187,338,'7TH ST','ERIE ST'],[-321,338,'10TH ST','BLACK RIVER'],[-9,139,'MICHIGAN ST','PROSPECT PL']])corner(x,z,a,b)
 // Poplar entry view
 // Leaf clusters with transparent gaps at the silhouette
 let sheet=document.createElement('canvas');sheet.width=sheet.height=256
 let brush=sheet.getContext('2d'),seed=35467
 function rng(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<630;i++){
 let u=rng()*6.283,d=Math.sqrt(rng())*115
 brush.fillStyle=['#45652b','#829833','#b9a348','#314929','#607b26'][i%5]
 brush.beginPath();brush.ellipse(128+Math.sin(u)*d,128+Math.cos(u)*d,3+rng()*6,2+rng()*2,u,0,6.29);brush.fill()
 }
 let leaves=new T.CanvasTexture(sheet);leaves.colorSpace=T.SRGBColorSpace
 let twigs=new T.MeshStandardMaterial({map:leaves,side:T.DoubleSide,alphaTest:.45})
 let cards=[0,1,2].map(i=>new T.PlaneGeometry().rotateY(i*pi/3))
 for(let [x,z] of [[-88,76],[-65,78],[-86,62],[-70,57],[-90,82]]){
 box(x,3.1,z,.41,6.2,.4,0x453327)
 for(let j=-2;j<=2;j++)box(x+j*.49,4.7,z,.18,3,.21,0x543a29,null,-j*.39)
 for(let i=0;i<88;i++){
 let a=i*2.399,r=Math.sqrt(rng())*3.95
 box(x+r*Math.cos(a),5.45+3*rng()+.36*(4-r),z+r*Math.sin(a),2,2,2,twigs,null,.42*Math.sin(i),cards[i%3])
 }
 }
 for(let i=0;i<220;i++){
 let x=-79+rng()*12,z=79+rng()*12
 if(Math.abs(x+71.75)<1)continue
 box(x,.156,z,.11,.009,.055,i%3?0xae6f2b:0xdba44a)
 }
 for(let i=0;i<45;i++)box(-76+rng()*3.64,.72+rng()*.53,79.2+rng()*.55,.75,.65,.65,twigs,null,rng(),cards[i%3])
 // Broken bands of warm reflections on damp Huron pavement
 for(let i=0;i<180;i++){
 let s=i%2?-1:1
 glint(-50+s*(2.7+rng()*5),259+rng()*78,.16+.68*rng(),1+7*rng(),.066)
 }
 for(let z of [274,312]){
 let lamp=new T.PointLight(0xffad65,79,14);lamp.position.set(-58.3,3.5,z);scene.add(lamp)
 }
 for(let x of [-86,-66]){
 box(x,4.3,79,.18,8.6,.18,black);box(x,8.35,79,1.65,.11,.14,black)
 for(let i=-2;i<=2;i++)box(x+i*.34,8.48,79,.08,.25,.1,cream)
 }
 for(let k of [-1,0,1])for(let i=0;i<40;i++)box(-85.75+i*.5+k*.34,7.6+.0022*(i-20)**2,79,.53,.021,.023,black,null,(i-20)*.0088)
 for(let x of [-75.6,-68.6]){
 box(x,2.2,75.36,.26,.6,.23,gold);light(x,2.2,75.56,2.05)
 glint(x,77,1.95,6,.188)
 }
 for(let z of [80,82.5,85,87.5,90]){glint(-82,z,3.5,5,.153);glint(-71.75,z,1.75,5,.166)}
 for(let x of [-76.3,-69]){
 box(x,.61,81,.1,1.22,.12,black);box(x,1.28,81,.38,.32,.61,steel)
 box(x,1.28,81.32,.33,.26,.03,red)
 }
 for(let i=0;i<74;i++)box(-66,.85,63+i*.4,.09,1.7,.37,0x8e5b38)
 // Keep all new infill away from existing walls, street centerlines and objectives.
 const lines=[]
 for(let path of [...roads,...avenues])for(let i=1;i<path.length;i++){
 let [x,z]=path[i-1],[a,b]=path[i];lines.push([x,z,a-x,b-z])
 }
 function available(x,z){
 return walls.every(([a,b,w,d])=>Math.abs(x-a)>w+10||Math.abs(z-b)>d+10)&&goals.every(([a,b])=>Math.hypot(x-a,z-b)>17)&&lines.every(([a,b,u,v])=>{
 let t=Math.min(1,Math.max(0,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
 return Math.hypot(x-a-u*t,z-b-v*t)>23})
 }
 let paint=[0x976452,0xad9d82,0x7d8887,0x6a5050].map(masonry),count=0
 for(let [x0,x1,z0,z1] of [[-574,-248,-291,79],[-575,-245,163,317],[-569,-232,447,736],[-150,-117,280,318]]){
 for(let x=x0;x<x1;x+=32)for(let z=z0;z<z1;z+=32){
 if(!available(x,z))continue
 let k=Math.abs(x*13+z*17)%4,h=5+(Math.abs(x+z)%3)*3.1
 if(count++%5===1){for(let j=-2;j<=2;j++)tree(x+j*3,z+6*Math.sin(j*9));continue}
 box(x,h/2,z,15,h,13,paint[(k+count)%4]);walls.push([x,z,7.5,6.5])
 box(x,h,z,15.8,.5,13.8,steel)
 for(let s of [-1,1])for(let i=-2;i<=2;i++){
 for(let y=2.2;y<h;y+=3.1)box(x+i*2.85,y,z+s*6.51,1.8,1.9,.1,(count+i+Math.round(y))%5?glass:gold)
 box(x+s*7.53,2.3,z+i*2.4,.1,2,1.7,glass)
 }
 tree(x+9,z+7)
 }
 }
 return count
}
