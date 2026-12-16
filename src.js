import {district} from './district.js'
import {shore,lifts} from './shore.js'
import {base,banks} from './survey.js'
import {city,diners} from './city.js'
import {jobs} from './jobs.js'
import {buildHarbor,avenues} from './harbor.js'
import {loadLocals,localPose} from './locals.js'
import {person,pose} from './people.js'
import {clone as duplicate} from 'three/addons/utils/SkeletonUtils.js'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const $=q=>document.querySelector(q),touch=matchMedia('(pointer:coarse)').matches,pi=Math.PI,{sin,cos,abs,min,max,hypot}=Math,clamp=T.MathUtils.clamp
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.055,530),r=new T.WebGLRenderer({canvas:$('#view'),antialias:!touch})
let high=!touch
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setPixelRatio(high?min(devicePixelRatio,1.5):min(1,1000/innerWidth));r.setSize(innerWidth,innerHeight);r.shadowMap.enabled=true;$('#quality span').textContent=high?'High':'Light'}
onresize=resize;resize();$('#quality').onclick=()=>{high=!high;resize()}
scene.fog=new T.FogExp2(0xfbc69f,.005)
let sky=new T.Mesh(new T.SphereGeometry(440,48,30),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',uniforms:{dusk:{value:1}},fragmentShader:`uniform float dusk;varying vec3 v;void main(){vec3 n=normalize(v);float d=distance(n,normalize(vec3(.59,.17,-1.)));vec3 c=mix(vec3(1.,.46,.19),vec3(.045,.12,.29),smoothstep(.0,.46,n.y));
vec2 uv=n.xz/max(.07,n.y+.15);
float cloud=0.,amp=.55;
for(int i=0;i<5;i++){vec2 b=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);vec4 v=fract(sin(dot(b,vec2(17.3,43.1))+vec4(0.,17.3,43.1,60.4))*812.35);cloud+=amp*mix(mix(v.x,v.y,f.x),mix(v.z,v.w,f.x),f.y);uv=uv*2.08+7.;amp*=.52;}
c=mix(c,mix(vec3(.95,.255,.13),vec3(.18,.135,.22),smoothstep(.48,.82,cloud)),smoothstep(.38,.69,cloud)*smoothstep(.02,.16,n.y));c+=vec3(1.,.49,.14)*exp(-4.*d)+vec3(1.)*(1.-smoothstep(.029,.032,d));gl_FragColor=vec4(c*dusk,1.);
#include <colorspace_fragment>
}`}))
scene.add(sky,new T.HemisphereLight(0xfff4ef,0x877780,1.27))
let sun=new T.DirectionalLight(0xffcc93,2.45);scene.add(sun,sun.target);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-36,right:36,top:36,bottom:-36,far:165});sun.shadow.mapSize.set(touch?1024:1536,touch?1024:1536);sun.shadow.normalBias=.035;r.shadowMap.type=T.PCFSoftShadowMap
let seed=17;function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
const mat=c=>c.isMaterial?c:cache[c]??=new T.MeshStandardMaterial({color:c}),cache={},cube=new T.BoxGeometry(),round=new RoundedBoxGeometry(1,1,1,3,.105),batches=new Map(),walls=[],steel=0x24435a,glass=0x213546,cream=0xe3d6b5,black=0x101820,gold=new T.MeshBasicMaterial({color:0xffdc87}),mint=new T.MeshBasicMaterial({color:0x67ffea})
function mesh(g,c,p=scene){let m=new T.Mesh(g,mat(c));m.castShadow=m.receiveShadow=true;p.add(m);return m}
function group(p=scene){let g=new T.Group;p.add(g);return g}
function box(x,y,z,w,h,d,c,p=null,rot=0,g=cube){
 if(p){let m=mesh(g,c,p);m.position.set(x,y,z);m.scale.set(w,h,d);m.rotation.z=rot;return m}
 let m=mat(c),k=g.id+' '+m.id
 if(!batches.has(k))batches.set(k,{g,m,a:[]})
 let o=new T.Object3D();o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=rot;o.updateMatrix();batches.get(k).a.push(o.matrix)
}
function label(x,y,z,str,w,angle=0){
 let a=document.createElement('canvas');a.width=768;a.height=128;let b=a.getContext('2d');b.fillStyle='#112033';b.fillRect(0,0,768,128);b.textAlign='center';b.fillStyle='#83ffe4';b.font='900 78px Arial';b.fillText(str,384,92,710)
 let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace
 let m=mesh(new T.PlaneGeometry(w,w/6),new T.MeshBasicMaterial({map:t}));m.position.set(x,y,z);m.rotation.y=angle
}
function noise(color,a,b){let el=document.createElement('canvas');el.width=el.height=512;let c=el.getContext('2d');c.fillStyle=color;c.fillRect(0,0,512,512);for(let i=0;i<60000;i++){c.fillStyle=rand()<.5?'#ffffff18':'#00000022';c.fillRect(rand()*512,rand()*512,2,1.5)}
if(color==='#42464c'||color==='#414349'){
 for(let i=0;i<34;i++){c.strokeStyle=i%2?'#1d15142d':'#cdccbc12';c.lineWidth=.5+i%3;c.beginPath();let x=i*173%512,y=i*353%512;c.moveTo(x,y);for(let j=0;j<12;j++){x+=Math.sin(j*83+i)*8;y+=6;c.lineTo(x,y)}c.stroke()}
}else if(color==='#72814c'){
 for(let j=0;j<260;j++){
 let x=j*73%512,y=j*j*31%512,r=8+j%53,g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,j%3?'#14271055':'#efce7833');g.addColorStop(1,'#28351100');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
}
for(let i=0;i<34000;i++){let x=i*372.13%512,y=i*i*.817%512;c.fillStyle=['#c2cc5240','#143d1855','#e8ad5844'][i%3];c.fillRect(x,y,1,2+i%5)}
}
let t=new T.CanvasTexture(el);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(a,b);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return new T.MeshStandardMaterial({map:t,roughness:.68})}
let asphalt=noise('#42464c',19,30),grass=noise('#72814c',16,29)
box(-54,-.24,0,140,.42,242,grass);box(-54,-.13,0,134,.22,224,asphalt)
for(let x of [-101,-50,0])for(let z=-111;z<112;z+=6)box(x,.005,z,.115,.009,2.9,0xf2be54)
for(let z of [-102,-40,21,101])for(let x=-98;x<2;x+=6)box(x,0,z,2.8,.01,.12,cream)
for(let x of [-6,6])box(x,.005,0,.1,.01,222,cream)
for(let z of [-40,21])for(let k=-5;k<=5;k++)box(k*1.05,.014,z+7,.58,.014,3.3,cream)
const leaf=new T.DodecahedronGeometry(.5,0)
const leafPaint=[0x294931,0x637537,0x986335].map(color=>{
 let t=grass.map.clone();t.repeat.set(1,1)
 return new T.MeshStandardMaterial({map:t,color:new T.Color(color).multiplyScalar(2.1),flatShading:true})})
// Irregular clumps share three instanced materials across the neighborhood.
const foliage=new T.IcosahedronGeometry(.5,1)
{
 let pos=foliage.attributes.position
 for(let i=0;i<pos.count;i++){
 let v=new T.Vector3().fromBufferAttribute(pos,i)
 v.multiplyScalar(1+.22*Math.sin(v.x*57+v.y*19+v.z*31))
 pos.setXYZ(i,v.x,v.y,v.z)
 }
 foliage.computeVertexNormals()
}
function tree(x,z){
 if(x>-131&&x<0&&z>10&&z<114)for(let i=0;i<92;i++){
 let y=(i+.5)/46-1,r=2.12*Math.sqrt(1-y*y),a=i*2.4,d=.7+.35*Math.sin(i*61)
 box(x+r*Math.sin(a),4.93+y*2.22,z+r*Math.cos(a),d,.68,d,leafPaint[i%7===0?2:i%2],null,a,leaf)
 }
box(x,1.9,z,.27,3.8,.26,0x584034);for(let j=0;j<7;j++)box(x+rand()*2.8-1.4,3.5+rand()*2.6,z+rand()*2-1,3,3,3,leafPaint[j%3],null,rand(),foliage)}
for(let x of [-75,-25])for(let [z,d] of [[-71,48],[-9.5,47],[61,66]]){
 box(x,.025,z,36,.1,d,0xa69f92);box(x,.085,z,33,.055,d-3,grass)
 if(x===-75&&z===61||x===-25&&z<0)continue
 for(let side of [-1,1])for(let j=0;j<3;j++){
 let X=x+side*8,Z=z+(j-1)*(d-6)/3,D=(d-6)/3-1,H=3.9+3.1*Math.floor(rand()*3),c=[0xab6045,0xc6ad83,0x975b4c,0x617080][Math.floor(rand()*4)]
 walls.push([X,Z,7,D/2]);box(X,H/2,Z,14,H,D,c);box(X,H,Z,14.4,.35,D+.35,steel)
 for(let y=1.7;y<H;y+=3.1)for(let k=-1;k<=1;k++){
 let wx=X+side*7.03,wz=Z+k*D*.29
 box(wx,y,wz,.12,1.86,D*.22,rand()<.2?gold:glass);box(wx,y-.98,wz,.32,.12,D*.24,cream)
 box(wx+side*.08,y,wz,.09,1.86,.08,steel)
 box(X+k*4,y,Z+D*.5,.0+2.8,1.76,.1,glass)
 }
 box(X+side*7.44,2.94,Z,1.28,.2,D-.3,side>0?steel:0x993422)
 if(side===1&&x===-25)label(X+7.18,3.66,Z,['HARBOR AUTO','TBC SOUND','EDISON MARKET'][j],8,pi/2)
 tree(X+side*8.5,Z+D*.41)
 }}
box(9,.005,0,5.5,.12,224,0xc8bda7)
let water=mesh(new T.PlaneGeometry(1800,2500),new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',fragmentShader:`varying vec3 w;uniform float time;void main(){vec3 d=normalize(w-cameraPosition);float f=sin(w.z*14.+sin(w.x*3.+time)*2.+time*1.6)+sin(w.z*24.+w.x*1.4-time);float g=exp(-abs(d.x-.51+f*.065)*14.);gl_FragColor=vec4(mix(vec3(.032,.135,.195),vec3(.55,.38,.29),pow(1.-abs(d.y),9.))+.035*f+vec3(1.,.56,.18)*g*max(.1,f),1.);
#include <colorspace_fragment>
}`}))
water.rotation.x=-pi/2;water.position.set(135,-.73,0);water.castShadow=false
function beam(x,y,X,Y,z,t){box((x+X)/2,(y+Y)/2,z,hypot(X-x,Y-y),t,t,steel,null,Math.atan2(Y-y,X-x))}
for(let z of [-82,-67]){
 box(64,12,z,365,1.1,10,steel)
 for(let x of [-93,-53,-15,19,170,211]){box(x,5,z,3,14,9,0x978f80);box(x,10,z,5,3,10,0x948881)}
 for(let side of [-4.8,4.8])for(let i=0;i<36;i++){
 let x=19+i*4.2,h=k=>12.65+sin(pi*k/36)*(z===-67?25:19),b=z+side
 beam(x,h(i),x+4.2,h(i+1),b,.69);beam(x,12,x,h(i),b,.15)
 if(z===-82)beam(x,i%2?h(i):12,x+4.2,i%2?12:h(i+1),b,.32)
 if(i%3===0)box(x,12.88,b,.46,.24,.24,gold)
 if(side>0&&i%2===0)box(x,h(i),z,.27,.28,10,steel)
 }}
for(let j=0;j<65;j++)box(198+rand()*19,0,rand()*400-200,9,7+rand()*35,9,0x607081)
// Poplar, looking north from the street
const garageX=-82, siding=0x827576,cedar=0xb17649,trim=0xffe3ba
function bungalow(x,z,c,main=false){
 const b=(a,y,d,w,h,l,col,t=0,geo=cube)=>box(x+a,y,z+d,w,h,l,col,null,t,geo)
 walls.push([x,z,5,6]);b(0,2.5,0,10,5,12,c)
 for(let j=0;j<55;j++){
 let y=j*.16,w=y<5?10:10-(y-5)*2.58
 if(w>0)b(0,y+.08,6,w,.147,.09,y<.63?steel:y>7?cedar:c)
 }
 function roof(y,d,w,l){
 for(let s of [-1,1]){
 b(s*w*.5,y+w*.39,d,w*1.27,.22,l,black,-s*.66)
 b(s*w*.5,y+w*.39,d+l/2,w*1.28,.19,.16,trim,-s*.66)
 }}
 roof(4.67,0,5.45,12.86)
 function windowAt(a,y,h){
 b(a,y,6.09,1.42,h,.15,trim);b(a,y,6.18,1.21,h-.18,.04,rand()<(main?.85:.4)?gold:glass)
 b(a,y,6.22,.055,h,.04,cream);b(a,y,6.22,1.3,.07,.04,cream)
 }
 for(let a of [-1.54,0,1.54])windowAt(a,5.82,1.62)
 for(let a of [-3,3])windowAt(a,2.12,2)
 b(0,1.5,6.12,1.45,2.9,.15,cream);b(0,1.52,6.23,1.2,2.7,.1,cedar);b(0,2,6.3,.85,1.25,.06,glass)
 b(.47,1.3,6.33,.1,.1,.13,gold)
 b(-1,.14,7.2,5.65,.28,2.5,steel)
 for(let s of [-1,1])b(-1+s*2.55,1.75,8.3,.16,3.4,.16,black)
 for(let j=0;j<13;j++)b(-1,3.4+j*.16,8.53,5.6-j*.43,.16,.13,cedar)
 roof(3.27,7.3,2.95,2.65);b(-1,3.25,8.55,5.5,.28,.2,trim)
 b(-2,1.22,8.32,3.05,.1,.12,black)
 for(let j=0;j<18;j++)b(-3.48+j*.17,.73,8.32,.056,.98,.06,steel)
 for(let j=0;j<12;j++)b(-3.6+rand()*3,.62,9.12+rand()*.6,1.1,1.18,1.2,j%2?0x496334:0x647537,rand(),leaf)
 b(.26,.133,16,1.85,.04,15,0xc1b6a5)
 if(main){
 for(let i=0;i<210;i++){
 let a=i*2.4,u=i/210
 box(x-4+u*3.95,.63+.55*Math.sin(a),z+9.4+.6*Math.cos(a),.47,.42,.43,leafPaint[i%11===0?2:i%2],null,a,leaf)
 }
 for(let j=1;j<32;j++)b(0,j*.155,6.053,10,.014,.014,0x382c26)
 for(let j=0;j<11;j++)b(.26,.156,9+j*1.33,1.85,.006,.015,0x62574c)
 for(let s of [-1,1]){
 box(x+2.5*s,2.8,z+8.68,.23,.49,.24,gold)
 box(x+2.5*s,3.08,z+8.68,.38,.09,.38,black)
 }
 let light=new T.PointLight(0xffad51,26,7);light.position.set(x-1,2.6,z+8);scene.add(light)
 for(let i=0;i<1350;i++){
 let a=x-7+((i*77.61)%19),b=z+10+((i*i*.731)%14)
 if((a<x-2||a>x+1)&&a<x+10)box(a,.125,b,.013,.031+i%5*.009,.011,[0x657539,0x384725,0x916731][i%3],null,sin(i)*.68)
 }

 label(x-1,3.26,z+8.67,'2025',1.7)
 b(0,7.65,6.15,.68,.8,.15,black)
 for(let j=0;j<6;j++)b(0,7.36+j*.11,6.25,.61,.035,.025,steel)
 for(let s of [-1,1]){let m=box(x+2+s*.38,3.15,z+7.25,.072,6.55,.08,steel,scene);m.rotation.x=-.32}
 for(let j=0;j<16;j++)b(2,.36+j*.37,8.18-j*.122,.76,.065,.08,cream)
 }}
bungalow(-72,69,siding,true);bungalow(-62,40,0x82969b);bungalow(-85,37,0xab8465)
const paving=noise("#998978",1,1)
for(let j=0;j<14;j++)for(let s of [-1,1])box(-82+s*1.36,.127,60+j*2.65,2.68,.042,2.61,paving)
for(let s of [-1,1]){
 box(-82+s*3.18,1.66,56,.26,3.32,8,siding)
 box(-82+s*1.8,4,56,4,.2,8.8,black,null,-s*.43)
 walls.push([-82+s*3.18,56,.13,4])}
box(-82,1.7,52,6.6,3.4,.25,steel);walls.push([-82,52,3.3,.12])
box(-82,.135,56,6.3,.085,8,0x50555c)
for(let j=0;j<10;j++)box(-82,3.29+j*.15,60,6.6-j*.65,.16,.18,siding)
label(-82,3.47,60.19,'POPLAR   /   MOTOR CO.',4)
box(-82,4.28,60.2,1.35,.8,.12,cream);box(-82,4.2,60.29,.55,.34,.1,black)
let hoop=mesh(new T.TorusGeometry(.31,.033,6,24),0xff4722);hoop.rotation.x=pi/2;hoop.position.set(-82,4,60.61)
const door=box(-82,1.64,59.95,6,3.25,.16,cream,scene)
for(let j=0;j<5;j++)box(0,j*.2-.4,.52,.99,.012,.09,steel,door)
for(let x of [-84.6,-79.4])box(x,.2,56,.07,.04,7,mint)
for(let [x,z] of [[-89,84],[-60,86],[-64,63],[-90,64],[-74,47],[-59,54]])tree(x,z)
label(-76,1.5,91,'POPLAR ST',2.5);box(-76,.7,91,.06,1.5,.06,steel)

// North follows the sampled Edison alignment, tapered into the existing grid.
const line=[[0.06, -110.11], [-0.36, -114.18], [-0.91, -116.88], [-1.27, -118.19], [-3.22, -123.9], [-8.05, -137.92], [-10.43, -145.7], [-12.17, -152.28], [-14.32, -161.62], [-15.6, -168.34], [-17.52, -179.54], [-17.92, -183.86], [-18.69, -189.28], [-19.21, -195.26], [-21.12, -216.4], [-24.11, -250.05], [-25.8, -273.14], [-26.12, -278.33], [-26.18, -284.66], [-25.77, -303.33], [-25.43, -309.92], [-24.92, -315.06], [-23.45, -325.14], [-21.9, -335.16], [-20.06, -344.96], [-18.43, -352.08], [-16.54, -359.02], [-15.43, -362.27], [-14.59, -364.29], [-11.81, -368.25], [-9.88, -371.95], [-8.55, -374.93], [-7.81, -377.08], [-7.55, -378.3], [-7.42, -379.45], [-7.26, -380.89], [-7.25, -383.57], [-7.52, -388.16], [-7.85, -391.96], [-6.69, -399.61], [-6.34, -402.83], [-4.04, -415.62], [-2.58, -422.51], [-2.4, -423.77], [-2.31, -426.39], [-2.61, -434.53], [-2.37, -437.12]],roadMat=noise('#414349',2,4),sand=noise('#dbc298',6,8)
function strip(x,z,u,w,width,y,color){
 const m=box((x+u)/2,y,(z+w)/2,width,.042,hypot(u-x,w-z)+.18,color,scene)
 m.rotation.y=Math.atan2(u-x,w-z)
}
function lamp(x,z){
 box(x,2,z,.115,4,.115,steel);box(x,4,z,.45,.69,.45,gold);box(x,4.4,z,.67,.14,.67,black)
}
function pine(x,z){
 box(x,1.5,z,.28,3,.28,0x573a2e)
 for(let j=0;j<3;j++)box(x,3+j*1.55,z,4.3-j,4.7,4.3-j,[0x183f39,0x29594a,0x467254][j],null,0,cone)
}
const cone=new T.ConeGeometry(.5,1,10)
box(-54,-.23,-286,138,.4,350,grass)
box(-54,-.23,235,138,.4,250,grass)
box(-54,-.23,486,138,.4,156,grass)
box(-54,-.24,-500,138,.38,80,sand)
box(-54,-.24,-458,138,.39,10,sand)
for(let j=1;j<line.length;j++){
 const [x,z]=line[j-1],[u,w]=line[j]
 strip(x,z,u,w,13,0,roadMat)
 for(let s of [-6,6])strip(x+s,z,u+s,w,.14,.029,cream)
 strip(x,z,(x+u)/2,(z+w)/2,.14,.031,0xf4b74c)
 if(j%4===0)lamp(x+8,z)
}
for(let j=0;j<72;j++)pine(-115+rand()*40,-125-rand()*319)
for(let z of [-190,-279,-370]){bungalow(-50,z,0xb28e73);bungalow(-64,z,0x8d9081)}
box(-51,0,-444,112,.05,14,roadMat)
box(-101,0,-278,13,.05,335,asphalt)
for(let z=-433;z<-110;z+=7)box(-101,.036,z,.14,.008,3,cream)
function cyl(x,y,z,top,base,h,c,n=24){
 let m=mesh(new T.CylinderGeometry(top,base,h,n),c);m.position.set(x,y,z);return m
}
const lx=-30,lz=-469
walls.push([lx,lz,4,4])
cyl(lx,14,lz,2.15,4,28,0xfff5e1,44)
for(let j=0;j<5;j++)box(lx,4+j*5,lz+3.96-j*.32,.66,1.25,.3,glass)
for(let y of [27,27.6,28.1,31.6])cyl(lx,y,lz,3.13,3.12,.21,black)
cyl(lx,29.8,lz,2,2,3.45,gold)
for(let j=0;j<14;j++){let a=j*pi/7;box(lx+2*sin(a),29.8,lz+2*cos(a),.15,3.55,.15,black)}
cyl(lx,32.6,lz,.24,2.83,2.1,black);cyl(lx,34,lz,.11,.11,1,black)
const lantern=group();lantern.position.set(lx,30,lz)
let flare=mesh(new T.ConeGeometry(5,74,20,1,true),new T.MeshBasicMaterial({color:0xffe6ac,transparent:true,opacity:.075,depthWrite:false,side:T.DoubleSide}),lantern);flare.position.z=37;flare.rotation.x=-pi/2
bungalow(-47,-472,0xffedce)
for(let j=0;j<8;j++){
 let x=-98+j*13,z=-505+rand()*12
 cyl(x,1,z,.045,.05,2,steel);cyl(x,2,z,.14,1.65,.67,j%2?0xdd6040:0x278791,10)
 box(x+1,.16,z+1,1,.27,2.15,cream)
}
label(-31,2,-454,'LIGHTHOUSE BEACH',8)
for(let z of [-454,121,252,346,422,535]){
 if(z>0)box(-54,.006,z,119,.042,14,roadMat)
}
for(let [z,d] of [[235,250],[482,148]])for(let x of [-101,-50,0]){
 box(x,0,z,14,.04,d,asphalt)
 for(let k=z-d/2;k<z+d/2;k+=7)box(x,.037,k,.13,.013,3,0xffca65)
 for(let s of [-1,1])box(x+s*8,.055,z,2,.12,d,0xbab0a1)
}
// Riverwalk, pavilion, baseball field and moored lightship
for(let j=0;j<19;j++){
 let z=133+j*6
 if(j%3===0){lamp(9,z);box(11,.57,z,1,.24,2.5,cedar);box(10.55,.98,z,.12,.8,2.5,cedar)}
 tree(-39+rand()*4,z);if(j%3===0)pine(-12,z)
}
box(11,.04,230,6,.12,240,cream)
box(-25,.012,179,3,.055,122,cream)
box(-25,.042,174,34,.07,3,cream)
label(-25,2,137,'PINE GROVE PARK',9,pi)
label(-25,2,137,'PINE GROVE PARK',9)
cyl(-25,.19,174,6,6,.32,cream,8)
for(let i=0;i<8;i++)box(-25+5*sin(i*pi/4),2,174+5*cos(i*pi/4),.25,4,.25,cream)
cyl(-25,5,174,.1,7,2.6,0x277068,8)
box(-25,1.9,174,.25,4,.25,steel)
/*cyl(-77,.03,182,21,21,.06,0xb88358,32)
for(let i of [-1,1])for(let j of [-1,1])box(-77+i*9,.095,182+j*9,.75,.13,.75,cream)
for(let j=0;j<5;j++)box(-77,.28+j*.35,206+j,22,.34,1,steel)
*/
function vessel(x,z,c){
 let o=group();o.position.set(x,0,z)
 const b=(a,y,d,w,h,l,k)=>box(a,y,d,w,h,l,k,o,0,round)
 b(0,.65,0,7,3.25,38,c);b(0,2.14,0,7.2,.23,37,cream);b(0,3.45,-5,5.6,3,14,cream);b(0,5.38,-8,6,1.22,5,glass);b(0,6.16,-8,6.3,.32,6,cream)
 for(let k of [-13,11]){b(0,6,k,.34,9,.34,steel);b(0,10,k,2,1,2,c);b(0,10.8,k,.8,.67,.8,gold)}
 return o
}
vessel(20,204,0x201d27);const ship=vessel(84,0,0x344455)
// Black River and Military Street
for(let [x,z] of [[-62,355],[-38,413]]){
 box(x,3,z,5,6,5,0x955438);box(x,6,z,5.6,2,5.6,glass);cyl(x,8,z,.1,5,2.1,steel,4);walls.push([x,z,2.6,2.6])
 label(x,3,z+2.56,'BLACK RIVER',4.8);label(x,3,z-2.56,'BLACK RIVER',4.8,pi)
}
let brickSeed=1
const brickwork=new Map()
function masonry(color){
 if(brickwork.has(color))return brickwork.get(color)
 let tile=document.createElement('canvas');tile.width=tile.height=512
 let g=tile.getContext('2d');g.fillStyle='#97877b';g.fillRect(0,0,512,512)
 for(let i=0;i<32;i++)for(let j=-1;j<13;j++){
 let x=j*42.667+(i%2)*21.333
 g.fillStyle=new T.Color(color).multiplyScalar(.68+((brickSeed=brickSeed*16807%2147483647)/2147483647)*.54).getStyle();g.fillRect(x,i*16,41.5,14.75)}
 let map=new T.CanvasTexture(tile);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(3.6,3.8);map.colorSpace=T.SRGBColorSpace
 let m=new T.MeshStandardMaterial({map});brickwork.set(color,m);return m
}
for(let side of [-1,1])for(let [begin,end] of [[265,333],[434,524]]){
 for(let z=begin;z<end;z+=3){
 box(-50+side*7.67,.06,z,.21,.13,2.95,cream)
 box(-50+side*9.8,.033,z,4,.025,2.96,0xb4a495)}
}
const shops=['HURON  •  RECORDS','MALT SHOP','RIVER CINEMA','BLUEWATER','THE FOUNDRY','PORT HOTEL','CEDAR CAFE','GROVE PRINT']
for(let s of [-1,1])for(let [start,n] of [[267,5],[437,7]])for(let j=0;j<n;j++){
 let x=-50+s*24,z=start+j*15,h=10+3*Math.floor(rand()*5),front=x-s*12,c=[0x9f5140,0xc19872,0x687887,0x8c4938][j%4]
 if(s===-1&&start===267&&[0,1,3].includes(j))continue
 box(x,h/2,z,24,h,14.7,masonry(c));walls.push([x,z,12,7.35])
 for(let y of [h,h-.52,4])box(x,y,z,24.72,.24,15,cream)
 for(let y=6;y<h-1;y+=3)for(let k=-2;k<=2;k++){
 box(front,y,z+k*2.7,.22,2.23,1.69,cream);box(front-s*.13,y,z+k*2.7,.18,2,1.43,rand()<.21?gold:glass)}
 for(let k of [-1,1])box(front,1.7,z+k*3.94,.33,3.33,5.45,glass)
 box(front,1.46,z,.34,2.92,2.04,steel)
 box(front-s*.72,3.41,z,1.85,.29,14,j%2?0x20615d:0xaa3430)
 label(front-s*.4,4.52,z,shops[(j+2+s)%8],8,-s*pi/2)
 for(let k of [-1,1]){
 for(let q=-2;q<=2;q++)box(front-s*.21,1.68,z+k*3.94+q*1.16,.13,3.15,.055,steel)
 box(front-s*.24,2.67,z+k*3.94,.09,.07,5.4,cream)
 box(front-s*.23,2.97,z+k*3.94,.06,.08,5.23,gold)
 box(front-s*.27,.3,z+k*6.8,.51,.6,.66,steel)
 box(front-s*.27,.87,z+k*6.8,.8,1,.84,0x395642,null,0,leaf)
 for(let q=0;q<6;q++)box(front-s*.28,h-.23,z+k*(q+1)*1.12,.61,.43,.42,cream)
 }
 for(let q=-8;q<=8;q++)box(front-s*1.61,3.22,z+q*.8,.09,.26,.79,q%2?cream:j%2?0x20615d:0xaa3430)
 lamp(-50+9.75*s,z+6.2)
}
for(let z of [263,337,433,528])for(let j=-5;j<=5;j++)box(-50+j*1.1,.06,z,.65,.02,2.8,cream)
for(let j=0;j<90;j++)if(j>51&&j<86&&abs(-460+j*11.5-242)>50&&abs(-460+j*11.5-475)>50)pine(-134-rand()*18,-460+j*11.5)

// Break up the horizon, with an industrial shoreline opposite downtown.
box(231,-.24,65,119,.68,1000,grass)
function bankEdge(z){
 if(z>122)return -594
 if(z>=-310&&z<=122)return -594
 if(z< -400)return -119
 if(z<=145)return -182-105*sin(pi*(z+400)/545)
 return z<=530?-219-14*sin((z-145)*pi/385):z<780?-216:-164
}
for(let [lo,hi] of [[-400,360],[408,530]]){
 let outline=new T.Shape();outline.moveTo(-119,-lo)
 for(let z=lo;z<=hi;z+=2){
 let x=(z>122?-216:bankEdge(z))-9-5*sin(z*.045)-2*cos(z*.13)
 outline.lineTo(x,-z)
 if(z%8===0){box(x,.04,z,5.3,1.1,8,0x827a6d,null,.08,leaf);pine(x+5,z)}
 }
 outline.lineTo(-119,-hi);outline.closePath()
 let geo=new T.ShapeGeometry(outline),uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/150,uv.getY(i)/180)
 let shore=mesh(geo,grass);shore.rotation.x=-pi/2;shore.position.y=-.04
}
for(let i=0;i<8;i++){
 let x=-246+i*6
 box(x,.16,-175,4,.28,2,cream);box(x,1,-175,.9,1.8,.9,steel)
}
for(let [x,z] of [[-131,-65],[-135,-25],[-226,-195],[-185,-175],[-162,80],[-160,126],[-138,135],[-227,-28]]){
 tree(x,z);tree(x+4,z+2);pine(x-4,z+4)
}

for(let j=0;j<66;j++){
 let z=-410+j*14
 if(z< -100||z> -48){
 box(200,5,z,32,10,13,0x7e817d)
 if(j%4===0)cyl(186,10,z,4,4,20,cream)
 if(j%7===0)cyl(209,17,z,1,2,34,0x86554b)
 }
 pine(176,z);tree(180,z+5)
}
for(let z of [259.58,334.42,429.58,534.42])for(let s of [-1,1])for(let y of [2.4,6,9])for(let j=0;j<6;j++){
 let x=-50+s*(14+j*3.85)
 box(x,y,z,2.25,2,.09,glass);box(x,y-1,z,2.52,.14,.22,cream)
}
for(let z of [354,414])for(let x of [-93,-80,-22,-12])lamp(x,z)
for(let z of [140,237,330,445,522])for(let x of [-101,0])for(let j=0;j<10;j++)box(x+j-4.5,.054,z,.48,.014,2.6,cream)
for(let j=0;j<15;j++){let z=-129-j*20;tree(-38,z);if(j%2)tree(9,z)}
for(let j=0;j<28;j++){
 let x=-117+j*4
 box(x,.24,-536,4,.52,3,0xdac596,null,rand()*.1,leaf)
}
for(let j=0;j<8;j++){
 box(-35+j*.4,.12,-488,1,.22,23,cedar)
}
for(let s of [-1,1])for(let j=0;j<7;j++)box(-33.6+s*1.84,.5,-477-j*3.6,.18,1.1,.18,steel)

for(let z of [252,490]){
 let med=z===252,x=-166,b=z-35,h=med?16:8
 box(-147,0,z,102,.038,14,roadMat);box(x,.01,z-14,71,.04,27,asphalt)
 for(let i=-8;i<=8;i++){if(abs(i)>2)box(x+i*4,.04,z-16,.12,.02,7,cream);box(-147+6*i,.034,z,.14,.01,.18,gold)}
 box(x,h/2,b,58,h,18,0x985d47);box(x,h,b,58.3,1.3,18.4,cream)
 walls.push([x,b,29,9],[x,b+10,6,3])
 for(let i=-6;i<=6;i++)for(let j=2;j<h;j+=4){
 box(x+i*4.4,j,b+9.04,2.2,med?2.5:1.2,.1,(j+i)%4?glass:gold)
 box(x+i*4.4,j+1.35,b+9.1,2.5,.18,.24,cream)}
 box(x,h/2+1,b+9,11,h+2,6,med?gold:glass)
 for(let i=-5;i<=5;i++)box(x+i,h/2+1,b+12.1,.12,h+2,.15,steel)
 for(let j=0;j<h+2;j+=2)box(x,j,b+12.12,11,.13,.16,steel)
 if(!med)cyl(x,h+4,b+9,.1,7.9,4,steel,4)
 box(x,4,b+14,14,.32,6,cream);box(x,2,b+12.4,4,4,.2,glass)
 label(x,5,b+17,med?'RIVER   +   MEDICAL':'COUNTY   /   JAIL',11)
 for(let s of [-1,1]){lamp(x+31*s,z-6);tree(x+s*34,b)}
}
for(let z=268;z<=525;z+=9)if(z<335||z>430)for(let i=-12;i<=12;i++){
 let y=7+i*i*.016
 beam(i-50,y,i-49,7+(i+1)**2*.016,z,.042)
 box(i-50,y-.12,z,.15,.21,.15,gold)
}
label(16.35,1.2,204,'H U R O N',12,-pi/2)
const heli=group(),rotors=[],officers=[],hoops=[],course=[[32,190],[45,93],[59,5],[59,-126],[35,-219],[13,-328],[-15,-448]]
let flying=false,leg=0,weather=0
for(let [x,z] of course){let m=mesh(new T.TorusGeometry(13,.45,7,48),mint);m.position.set(x,60,z);m.visible=false;hoops.push(m)}
const drops=new T.BufferGeometry(),coords=Float32Array.from({length:4500},()=>rand()*40-20)
drops.setAttribute('position',new T.BufferAttribute(coords,3))
const mist=new T.Points(drops,new T.PointsMaterial({size:.09,transparent:true,opacity:.69,depthWrite:false}))
scene.add(mist);mist.visible=false
$('#weather').onclick=()=>{
 weather=(weather+1)%3;$('#weather').textContent=['Clear','Rain','Snow'][weather]
 mist.visible=!!weather;mist.material.size=weather===1?.052:.14
 for(let m of [roadMat,asphalt]){m.roughness=weather===1?.14:.68;m.color.set(weather===1?0x959fc2:0xffffff)}
 grass.color.set(weather===2?0xc7d7ff:0xffffff);if(weather===2){grass.map=null;grass.needsUpdate=true}else{grass.map=turf;grass.needsUpdate=true}
 scene.fog.density=weather?.008:.005
}
const turf=grass.map
async function aviation(){
 let [cop,ch]=await Promise.all(airAssets.map(s=>new GLTFLoader().parseAsync(Uint8Array.from(atob(s),v=>v.charCodeAt(0)).buffer,'')))
 window.airAssets=null
 for(let [x,z] of [[-162,472],[-170,472],[-60,306],[-40,458]]){
 let o=duplicate(cop.scene),m=new T.AnimationMixer(o);scene.add(o);o.position.set(x,0,z)
 o.scale.setScalar(1.07)
 if(cop.animations.length)m.clipAction(cop.animations[0]).play()
 officers.push({m,o})}
 let body=ch.scene;heli.add(body);body.rotation.y=-pi/2;body.scale.setScalar(6.7)
 body.traverse(o=>{if(/Rotor/i.test(o.name)){rotors.push(o)}})
 park()
}
function landingClear(x,z){
 return !blocked(x,z,5.9)&&![car,...traffic.map(t=>t.o),...patrol.map(t=>t.o)].some(o=>hypot(x-o.position.x,z-o.position.z)<8)
}
function airTick(dt,a,f,fast,brake){
 $('#hud').className='air';$('#meal').hidden=true
 if(lift&&brake)lift=false
 if(lift){heli.position.y=min(52,heli.position.y+dt*11);lift=heli.position.y<52;f=a=0}
 angle+=a*dt*1.55
 let p=heli.position,prevX=p.x,prevZ=p.z;p.x=clamp(p.x+sin(angle)*f*39*dt,-590,151);p.z=clamp(p.z-cos(angle)*f*39*dt,-526,1118);let safe=landingClear(p.x,p.z)
 let next=p.y+(Number(!!fast)-Number(!!brake))*17*dt
 if(!safe&&p.y<25){p.x=prevX;p.z=prevZ;safe=landingClear(p.x,p.z)}
 p.y=clamp(next,safe?2.34:25,100)
 if(brake&&safe&&p.y<=2.35){
 flying=lift=false;heli.rotation.set(0,-angle,0);drive=false;clear()
 player.position.set(p.x+5.5,0,p.z);player.visible=true;vy=0
 hoops.forEach(m=>m.visible=false);$('#look').hidden=false
 tell('Landed  /  Fly to board again');return
 }
  heli.rotation.set(-f*.1,-angle,-a*.24,'YXZ');for(let o of rotors)o.rotateY(25*dt)
 player.visible=false;car.visible=true;heli.visible=true;lantern.rotation.y=time
 cam.position.set(p.x-18*sin(angle),p.y+5,p.z+18*cos(angle));cam.lookAt(p.x+14*sin(angle),p.y-1,p.z-14*cos(angle));sky.position.copy(cam.position)
 let dest=hoops[leg]?.position
 if(dest&&p.distanceTo(dest)<13){leg++;if(leg===course.length){bank+=400;saveGame()}dest=hoops[leg]?.position}
 hoops.forEach((m,i)=>m.visible=i===leg)
 for(let q of ['#fight','#cross','#swap','#vitals','#look'])$(q).hidden=true
 $('#enter').textContent=lift?'Lifting':'Bail out';$('#boost').textContent='Climb';$('#jump').textContent='Descend'
 $('#info').innerHTML=(leg<0?'<b>FREE FLIGHT</b><br>':'<b>SKYLINE   /   '+leg+' of 7</b><br>')+Math.round(p.y)+' m altitude'
 $('#score').textContent='$'+bank
 $('#tip').textContent=lift?'Taking off':!safe?'Move over open ground to land':leg<0?'Hold Descend to land  /  E to parachute':dest?'Gate '+Math.round(p.distanceTo(dest))+' m  ·  Target altitude 60 m':'+$400  •  E to parachute'
 refresh15();$('#arrow').hidden=!dest;if(dest)$('#arrow').style.transform='rotate('+delta(Math.atan2(dest.x-p.x,p.z-dest.z)-angle)+'rad)'
 map(p);compass(p);r.render(scene,cam)
}

// West loop, airport and a second Black River crossing
const padX=-192,padZ=-122
const loop=[[-102,-40],[-164,-40],[-211,-57],[-248,-98],[-259,-163],[-242,-222],[-205,-272],[-156,-292],[-101,-292],[-101,-102],[-169,-102],[-199,-84],[-211,-57],[-207,2],[-180,61],[-134,101],[-101,101]]
const roads=[loop,[[-164,-40],[-164,-180],[-205,-272]],[[-259,-163],[-164,-163],[-101,-163]],[[-180,61],[-197,136],[-197,252],[-197,346],[-197,360]],[[-197,408],[-197,422],[-197,490]],[[-197,346],[-101,346]],[[-197,422],[-101,422]]]
// Edison UTM study, compressed west grid. Local road envelopes in metres relative to 383000 / 4762000.
const westPoint=(x,y)=>[-594+x*.68,-310+(y-350)*.39]
const spines=[[80,46],[161,186],[241,275],[325,312],[429,409]]
const westRoads=spines.map(([a,b])=>[westPoint(a,383),westPoint(b,1420)])
const crosses=[['HARKER',421],['MANSFIELD',546],['SCOTT',678],['LYON',809],['McPHERSON',939],['WHIPPLE',1072],['THOMAS',1193],['SEDGWICK',1316]]
for(let [name,y] of crosses){
 let [x,z]=westPoint(40,y)
 westRoads.push([[x,z],westPoint(449,y-8)])
 label(-454,3.9,z+8,name+' ST',7)
 box(-454,1.8,z+8,.18,3.6,.18,steel)
}
westRoads.push([[-289,-183],[-259,-163]],[[-289,64],[-235,61],[-180,61]])
roads.push(...westRoads)
for(let path of roads)for(let i=1;i<path.length;i++){
 let [x,z]=path[i-1],[X,Z]=path[i],n=Math.ceil(hypot(X-x,Z-z)/6)
 strip(x,z,X,Z,14,.015,roadMat)
 cyl(x,.012,z,7,7,.05,asphalt)
 for(let j=0;j<n;j++){
 let u=x+(X-x)*j/n,w=z+(Z-z)*j/n
 strip(u,w,u+(X-x)*.43/n,w+(Z-z)*.43/n,.15,.048,0xffc557)
 if(j%4===1)lamp(u+(Z-z)*8.7/n/6,w-(X-x)*8.7/n/6)
 }}
for(let j=0;j<7;j++)for(let i=0;i<4;i++){
 let z=westPoint(0,crosses[j][1])[1]+21
 let x=[-518,-456,-393,-341][i]
 bungalow(x,z,[0xb66a4d,0x73908c,0xcfb383,0x858ba3,0xab615b][(j*3+i)%5])
 box(x,.009,z+14,1.7,.025,16,cream)
 tree(x-10,z+4)
 box(x,1,z-8,21,1.9,.2,cedar)
}
for(let [x,title] of [[-552,'10TH AVE'],[-476,'POPLAR'],[-418,'ELK'],[-377,'STONE'],[-308,'WILLOW']])label(x,5,-175,title,8)
for(let [x,z] of [[-137,-202],[-185,-209],[-218,-174],[-222,-132],[-131,-131],[-185,13],[-154,34],[-135,66],[-233,24],[-248,-12],[-120,-245]]){
 bungalow(x,z,rand()>.45?0xa75f49:0x71879b);tree(x+9,z+2)
}
box(-192,.01,-131,39,.05,42,asphalt)
box(-207,4,-145,22,8,14,steel);walls.push([-207,-145,11,7])
box(-207,3,-137.9,17,6,.22,glass);label(-207,7,-137.7,'BLUE WATER   /   AIR',13)
cyl(padX,.06,padZ,10,10,.04,black,48)
for(let i=0;i<40;i++){
 let a=i*pi/20;box(padX+9*sin(a),.12,padZ+9*cos(a),.35,.1,.35,i%5?mint:gold)
}
for(let s of [-1,1])box(padX+2*s,.1,padZ,.86,.03,7,cream)
box(padX,.1,padZ,4,.03,.88,cream)
const chute=group()
for(let i=-5;i<=5;i++){
 let b=mesh(new T.SphereGeometry(1,12,8),i%2?0xff7326:0x094355,chute)
 b.scale.set(.47,.53,1.62);b.position.set(i*.76,5.7-i*i*.047,0);b.rotation.z=-i*.12
 if(i%2)for(let s of [-1,1]){
 let end=new T.Vector3(b.position.x,b.position.y,s*.95),start=new T.Vector3(Math.sign(i)*.24,1.37,0)
 let cord=mesh(new T.CylinderGeometry(.017,.017,end.distanceTo(start),5),cream,chute)
 cord.position.lerpVectors(end,start,.5);cord.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(start).normalize())}}
let falling=false,lift=false,fallTime=0,deploy=0,canopy=false
function park(){
 $('#boost').hidden=false;falling=flying=lift=chute.visible=false;heli.visible=true;heli.position.set(padX,2.34,padZ);heli.rotation.set(0,0,0)
 hoops.forEach(m=>m.visible=false);$('#look').hidden=false
}
function launch(){
 clear();flying=lift=true;leg=-1;angle=0;pitch=.16;first=false
}
function leap(){
 if(lift||heli.position.y<8)return
 falling=true;flying=false;canopy=false;deploy=fallTime=0;clear()
 player.position.copy(heli.position);player.visible=true;shade.visible=false;hoops.forEach(m=>m.visible=false)
}
function drop(dt,a,f){
 let p=player.position;fallTime+=dt
 if(p.y<30||fallTime>4)canopy=true
 if(canopy&&!deploy)cue("open");deploy=min(1,deploy+(canopy?3*dt:0));angle+=a*dt*1.95
 let speed=(4+deploy*6)*f
 p.x+=sin(angle)*dt*speed;p.z-=cos(angle)*dt*speed;p.y=max(0,p.y-dt*(min(24,5+fallTime*10)*(1-deploy)+5*deploy))
 animateHero('Jump_with_Arms_Open',dt);player.rotation.set((1-deploy)*.84,pi-angle,-a*.25,'YXZ')
 chute.visible=deploy>0;chute.scale.set(max(.01,deploy),.3+.7*deploy,max(.01,deploy));chute.position.copy(p);chute.rotation.set(0,-angle,-a*.18,'YXZ')
 heli.position.y+=dt*9;heli.position.z-=dt*16;rotors.forEach(o=>o.rotateY(dt*25))
 cam.position.set(p.x-sin(angle)*11,p.y+6,p.z+cos(angle)*11);cam.lookAt(p.x,p.y+1,p.z);sky.position.copy(cam.position)
 refresh15();$('#arrow').hidden=true;$('#enter').textContent=canopy?'Glide':'Open';$('#jump').textContent=canopy?'Glide':'Open';$('#boost').hidden=true
 $('#info').innerHTML='<b>'+(canopy?'PARACHUTE':'FREE FALL')+'</b><br>'+Math.round(p.y)+' m';$('#tip').textContent=canopy?'Steer to clear ground':'E / Open chute · Auto at 30 m'
 map(p);compass(p)
 if(!p.y){
 let found=false
 for(let radius=0;radius<350&&!found;radius+=2)for(let j=0;j<48;j++){
 let x=p.x+sin(j*pi/24)*radius,z=p.z+cos(j*pi/24)*radius
 if(!blocked(x,z,1)&&hypot(x-car.position.x,z-car.position.z)>3&&hypot(x-heli.position.x,z-heli.position.z)>6){p.set(x,0,z);found=true;break}}
 player.rotation.set(0,pi-angle,0);pitch=.13;vy=0;park();tell('Touchdown  /  Helicopter returned to base')
 }
 r.render(scene,cam)
}

city({T,box,label,strip,tree,lamp,cyl,roads,grass,asphalt,roadMat,walls,cream,gold,steel,glass,mint,black,masonry,scene,mesh})
shore({T,box,strip,label,mesh,cyl,lamp,roads,roadMat,grass,steel,glass,gold,black,mint,cream,tree,walls,masonry,scene,group})
roads.push([[-197,360],[-197,408]])
buildHarbor(T,{scene,box,mesh,strip,label,cyl,roadMat,masonry,walls,tree,lamp,grass,cream,steel,gold,mint,black,glass})
const infill=district({T,box,mesh,scene,walls,tree,leaf,steel,black,gold,mint,cream,glass,masonry,roads,roadMat,grass,strip,avenues,goals:jobs.flatMap(j=>j.steps)})
// Spatial batches keep far neighborhoods out of the shadow pass.
for(let {g,m,a:all} of batches.values()){
 let zones=new Map()
 for(let v of all){
 let k=all.length>260?Math.floor(v.elements[12]/155)+','+Math.floor(v.elements[14]/155):'all'
 if(!zones.has(k))zones.set(k,[])
 zones.get(k).push(v)
 }
 for(let a of zones.values()){let inst=new T.InstancedMesh(g,m,a.length);a.forEach((v,i)=>inst.setMatrixAt(i,v));inst.castShadow=inst.receiveShadow=true;scene.add(inst)}}
batches.clear()
let car=group(),tires=[],fleet=[],choice=0,clips={},motion
const names=['Crimson GT','Port Huron SUV','Rustline pickup','Muscle sedan']
try{choice=Number(localStorage.poplarCar)||0;if(!names[choice])choice=0}catch{}
function equip(i){
 choice=i;fleet.forEach((o,j)=>o.visible=i===j);tires=fleet[i].userData.axles
 try{localStorage.poplarCar=i}catch{}
}
function buildCar(g,i){
 let shell=group(car),body=group(shell),axles=shell.userData.axles=[]
 fleet.push(shell)
 function fit(id,w,h,d,x,y,z,rot=0,spin=false){
 let m=id===null?g.scene:g.scene.getObjectByName('model_part'+id)
 let obj=group(spin?shell:body),pivot=group(obj);pivot.add(m);if(i===2&&!spin)m.rotation.z=-pi/2;else m.rotation.x=rot
 let bounds=new T.Box3().setFromObject(pivot),sz=bounds.getSize(new T.Vector3())
 pivot.position.copy(bounds.getCenter(new T.Vector3())).negate()
 obj.scale.set(w/sz.x,h/sz.y,d/sz.z);obj.position.set(x,y,z)
 if(spin)axles.push(obj)
 }
 if(i===1)fit(null,5.05,2.08,2.28,0,1.06,0)
 else{
 if(i===0)fit(1,4.68,1.26,2.06,0,.79,0)
 if(i===2){fit(0,5.32,2,2.02,0,1.1,0,-pi/2);body.rotation.y=pi}
 if(i===3){fit(12,4.99,1.39,1.39,0,.91,.3,-pi/2);let side=body.children[0].clone();side.scale.z*=-1;side.position.z=-.3;body.add(side);fit(11,4.9,.59,1.92,0,.47,0);box(.17,1.2,0,1.98,.5,1.45,glass,body,0,round);box(-1.53,.92,0,1.53,.17,1.72,black,body,0,round)}
 let diam=[.77,0,.89,.84][i],ids=[[0,2,3,4],[],[1,2,3,4],[3,4,5,6]][i]
 ids.forEach((id,j)=>fit(id,diam,diam,.315,[-1.47,-1.47,1.5,1.5][j]*(i===2?1.16:i===3?1.1:1),diam/2,j%2?.882:-.882,pi/2,true))
 }
 shell.rotation.y=-pi/2
 shell.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}})
}
function animateHero(name,dt){
 let next=clips[name]
 if(next!==motion){motion?.fadeOut(.19);next.reset().fadeIn(.19).play();motion=next}
 mix.update(dt)
}

let player=group(),rig,mix,legs=[],phase=0,foot=0,drive=false,first=false,angle=.26,heading=0,pitch=.17,v=0,vy=0,active=false,paused=false,mode=false,gate=0,elapsed=0,time=0,keys={},joy=[0,0],pointer,finished='',padWas=[],best=0
try{best=Number(localStorage.tbcRiver)||0}catch{}
let sharedShadow
function contact(parent,w,l){
 if(sharedShadow){let s=sharedShadow.clone();s.scale.set(w,l,1);parent.add(s);return s}
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64)
 g.addColorStop(0,'#000c');g.addColorStop(.55,'#0008');g.addColorStop(1,'#0000')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128)
 let shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));parent.add(shadow);shadow.rotation.x=-pi/2;shadow.position.y=.064;sharedShadow=shadow;shadow.scale.set(w,l,1);return shadow
}
contact(car,3.55,7.45);let shade=contact(player,1.15,1.25)

const route=[[3,-33],[0,-100],[-49,-102],[-51,-40],[-51,21],[-50,99],[0,100],[2.9,42]]
let ring=mesh(new T.TorusGeometry(4,.135,8,56),gold);ring.castShadow=false
function checkpoint(){ring.visible=mode;let [x,z]=route[gate];ring.position.set(x,.16,z);ring.rotation.x=pi/2}
function reset(){clearJob();park();hoops.forEach(m=>m.visible=false);$("#look").hidden=false;tour=-1;player.position.set(1,0,46.2);player.rotation.y=Math.PI-.26;car.position.set(2.9,0,43);drive=first=false;angle=.26;heading=v=vy=gate=elapsed=0;pitch=.17;finished='';if(!mode){player.position.set(-79,0,86);car.position.set(-82,0,84);heading=pi;angle=.035;player.rotation.y=pi-.035;pitch=-.043}car.rotation.y=-heading;checkpoint()}
const beacon=group(),halo=mesh(new T.TorusGeometry(3,.095,7,48),mint,beacon)
halo.rotation.x=pi/2;halo.position.y=.16
let gem=mesh(new T.OctahedronGeometry(.52),mint,beacon);gem.position.y=3
let shaft=mesh(new T.CylinderGeometry(.9,2.85,8,24,1,true),new T.MeshBasicMaterial({color:0x57f9ef,transparent:true,opacity:.12,depthWrite:false,side:T.DoubleSide}),beacon);shaft.position.y=4
beacon.visible=false
let drillEnd=0,job=null,step=0,chapter=0,completed=0,remaining=0,code=[],beat=0,reveal=0,jobId=-1
try{let d=JSON.parse(localStorage.harbor12);chapter=clamp(d.chapter|0,0,6);completed=d.done|0}catch{}
const storyOrder=[0,1,2,8,9,10]
const goal=()=>job?.steps[step]
const jobPanel=$('#dispatch'),signal=$('#signal')
function clearJob(){
 $('#drill').hidden=true;drillEnd=0
 job=null;jobId=-1;step=0;beacon.visible=false;$('#task').hidden=$('#use').hidden=signal.hidden=true;code=[]
}
function openBoard(){
 if(alertLevel||reportDue)return
 jobPanel.hidden=false;$('#jobs').replaceChildren()
 jobs.forEach((j,i)=>{
 let b=document.createElement('button');b.disabled=storyOrder.indexOf(i)>chapter
 b.textContent=(b.disabled?'LOCKED   ':completed&(1<<i)?'✓   ':'')+j.title
 let cost=document.createElement('span');cost.textContent='$'+j.pay;b.append(cost)
 b.onclick=()=>{chooseJob(i)};$('#jobs').append(b)
 })
 $('#chapter').textContent='LOST FREQUENCY   /   '+chapter+' OF 6'
}
function chooseJob(i){
 if(alertLevel||reportDue||storyOrder.indexOf(i)>chapter)return
 let j=jobs[i];travel(j.start);job=j;jobId=i;step=0;remaining=j.limit||0
 if(i===0){drive=false;player.position.set(-57,0,286);car.position.set(-54,0,288);angle=0;pitch=.1}
 jobPanel.hidden=true
 showLine(j.voice,j.intro,'Start job')
}
function showLine(who,line,btn){
 clear();active=false;$('#hud').hidden=true;$('#dialogue').hidden=false
 $('#speaker').textContent=who;$('#line').textContent=line;$('#continue').textContent=btn
 if(volume)volume.gain.value=0
}
$('#continue').onclick=()=>{clear();$('#dialogue').hidden=true;$('#hud').hidden=false;active=true;cue('check')}
$('#board').onclick=openBoard;$('#dismiss').onclick=()=>jobPanel.hidden=true
function advance(){
 if(!job)return
 cue('check');step++
 if(!goal()){
 let j=job;bank+=j.pay;saveGame();if(storyOrder.includes(jobId))chapter=max(chapter,storyOrder.indexOf(jobId)+1)
 completed|=1<<jobId;try{localStorage.harbor12=JSON.stringify({chapter,done:completed})}catch{}
 clearJob();showLine('JOB COMPLETE    /    +$'+j.pay,j.end,'Back to the city')
 }}
function openSignal(){
 code=Array.from({length:goal()[3]==='Heist'?5:4},()=>1+Math.floor(Math.random()*3))
 beat=0;reveal=time+2.8;signal.hidden=false;clear()
}
function pressSignal(n){
 if(!code.length||time<reveal)return
 if(code[beat]!==n){beat=0;reveal=time+2;cue('bump');return}
 cue('check');if(++beat===code.length){
 signal.hidden=true;code=[];if(goal()[3]==='Heist')raise(2);advance()
 }}
function useGoal(){
 if(!job||drive||flying||falling||code.length)return
 let [x,z,,op]=goal()
 if(hypot(player.position.x-x,player.position.z-z)>5)return
 if(op==='Sync'||op==='Heist')openSignal()
 else if(op&&!['Air','Fly','Drop','Clear'].includes(op))advance()
}
$('#use').onclick=useGoal
for(let b of signal.querySelectorAll('button'))b.onclick=()=>pressSignal(Number(b.textContent))
function mission(dt,p){
 if(!job)return
 if(job.limit&&(remaining-=dt)<=0){clearJob();showLine('TIME UP','The window closed. Pick the job again from Story & jobs.','Return');return}
 let [x,z,title,op]=goal(),d=hypot(p.x-x,p.z-z)
 beacon.visible=true;beacon.position.set(x,op==='Air'?52:0,z);gem.rotation.y=time*2;gem.position.y=2.9+sin(time*3)*.22
 $('#task').hidden=false;$('#task').textContent=(step+1)+'/'+job.steps.length+'   '+title+' · '+Math.round(d)+'m'+(job.limit?' / '+Math.ceil(remaining)+'s':'')
 $('#use').hidden=true
 if(code.length){$('#pattern').textContent=time<reveal?code.join('   •   '):'REPEAT   '+beat+' / '+code.length;return}
 if(op==='Air'){if(flying&&d<44)advance();return}
 if(op==='Fly'){if(flying)advance();return}
 if(flying||falling)return
 if(!op&&d<10&&drive){advance();return}
 if(op==='Drop'&&!drive&&d<12){advance();return}
 if(op==='Clear'&&d<15&&!alertLevel){advance();return}
 if(op&&op!=='Drop'&&op!=='Clear'&&d<5&&!drive){$('#use').hidden=false;$('#use').textContent='X · '+op}
 if(d<9&&drive&&op&&op!=='Clear')$('#task').textContent+=' · Exit car'
}
function compass(p){
 if(!job){
 if(marker&&!mode&&tour<0&&time>=until){
 let [,x,z]=marker,d=hypot(x-p.x,z-p.z)
 if(d<7){marker=null;tell('Destination reached');return}
 $('#arrow').hidden=false;$('#arrow').style.transform='rotate('+delta(Math.atan2(x-p.x,p.z-z)-angle)+'rad)'
 $('#tip').textContent=marker[0]+'  •  '+Math.round(d)+' m'
 }
 return}
 let [x,z]=goal();$('#arrow').hidden=false;$('#arrow').style.transform='rotate('+delta(Math.atan2(x-p.x,p.z-z)-angle)+'rad)'
}

reset()
const buttons=['#start','#race']
async function init(){
 for(let i=0;i<5;i++){
 let g=await new GLTFLoader().parseAsync(Uint8Array.from(atob(window.models[i]),x=>x.charCodeAt(0)).buffer,'')
 window.models[i]=null
 if(i)buildCar(g,i-1)
 else{
 rig=g.scene;player.add(rig);rig.traverse(m=>{if(m.isMesh){m.castShadow=true;m.frustumCulled=false}})
 mix=new T.AnimationMixer(rig)
 for(let a of g.animations){
 for(let t of a.tracks)if(t.name.endsWith('.position')&&/Hips|Armature/.test(t.name))for(let j=3;j<t.values.length;j+=3){t.values[j]=t.values[0];t.values[j+2]=t.values[2]}
 clips[a.name]=mix.clipAction(a)
 }
 animateHero('Idle_3',.2);portrait()
 }
 $('#start').textContent='Opening Poplar  ·  '+(i+1)+' / 5'
 }
 await Promise.all([aviation(),loadLocals(crowd)]);$('#board').disabled=$('#flight').disabled=false;makePolice();populateCars();equip(choice);$("#street").disabled=false;$('#tour').disabled=$('#toggle').disabled=false;buttons.forEach(q=>$(q).disabled=false);$('#start').innerHTML='Free roam <span>Poplar</span>'
}
init().catch(e=>{$('#help').textContent='Load failed. Extract every file before opening.';console.error(e)})
const atHome=()=>hypot(player.position.x+72,player.position.z-78)<3.4
const atShop=()=>!mode&&abs(car.position.x+82)<3.1&&car.position.z>=54&&car.position.z<=87&&(drive||player.position.distanceTo(car.position)<5)
$('#swap').onclick=()=>action('KeyG')
$('#home').onclick=()=>action('KeyH')

const crowd=[],traffic=[]
for(let i=0;i<71;i++){
 let o=person(i),z=i<6?183:i<16?300:i<26?480:i<30?79:i<34?241:i<36?479:i<39?-429:-125
 scene.add(o);contact(o,1,1.12)
 if(i>=42)z=[582,632,690,772][i%4]
 o.position.set(i<6?9:i<26?-50+(i%2?8.7:-8.7):i<30?-95+(i%2?1:-1):i<36?-150-(i%2?9:0):i<39?-42:-181,0,z)
 if(i>=42)o.position.x=[-98,-121,-44,-116][i%4]+(i%3-1)*6
 if(i>=51){z=[-253,-203,-151,-99,-47,6,58,103][i-51];o.position.set(-485+(i%3)*80,0,z)}
 if(i>=59){z=[242,261,321,480,590,611][i%6];o.position.set(-535+(i%4)*51,0,z)}
 crowd.push({o,z,i,hp:100,ready:0,civilian:true,phase:i*1.76,curb:o.position.x,pauseAt:time+3+(i*7)%22,wait:0,offset:0})
}
function populateCars(){
 for(let i=0;i<18;i++){
 let o=group(),s=i%2?1:-1,type=[0,2,3,0,3,2,0][i%7],shell=fleet[type].clone()
 shell.visible=true;o.add(shell);contact(o,3.5,7.1)
 let paint=[0xffffff,0xbbdadf,0x748dce,0x723044,0xedc494,0xc3a98b][i%6]
 shell.children[0].traverse(m=>{if(m.isMesh){m.material=m.material.clone();m.material.color.multiply(new T.Color(paint));m.material.roughness=.5}})
 o.rotation.y=s>0?pi:0
 let parked=i>=12
 if(parked)o.position.set(-50+s*6.3,0,[273,292,319,460,476,514][i-12])
 let route=i<6?0:1,span=route?365:660
 let rear=new T.MeshBasicMaterial({color:0x9d1725})
 for(let sign of [-1,1]){
 let y=type===2?.83:.64
 if(!parked){box(.69*sign,y,-2.36,.34,.075,.12,gold,o);box(.69*sign,y,2.34,.31,.095,.14,rear,o)}}
 traffic.push({o,s,i,route,span,parked,rear,axles:shell.children.slice(1),speed:8,dist:(i%6)*span/6+(route?4:14)})
 }}
let tour=-1,night=false,sound,osc,volume
const stops=[...line.slice().reverse().filter((_,i)=>i%6===0),[0,-106],[0,-42],[0,21],[0,101],[0,173],[0,251],[-50,252],[-50,304],[-50,381],[-50,460],[-50,524]]
const places=[['Lighthouse Beach',-7.55,-394,0],['Edison Parkway',0,27,0],['Pine Grove Park',0,144,pi],['Huron Avenue',-50,259,pi],['Military Street Bridge',-50,338,pi],['South bank',-50,509,0],['River Medical',-166,252,0],['County Jail',-166,490,0],['Blue Water Airfield',-192,-109,0],['West Loop',-259,-163,0],['South Works',-50,575,pi],['Quay FM',-53,697,0],['Scott Street',-445,-184,pi/2],['24th Street',-475,246,pi],['South Park',-456,600,pi],['Bridge walk',0,-43,0],['Ball field',-50,191,0],['Volt Armory',-268,225,0],['7th / Erie',-197,342,pi],['10th Street',-330,342,pi],['Dove Street',-498,946,pi],['Edison statue',0,-58,pi/2],['McMorran Arena',-50,288,-.77],["Sperry’s Moviehouse",-51,322,-.82]]
function travel(i,run=false){if(alertLevel||reportDue)return;$('#spots').hidden=true;
 mode=false;reset();clear();paused=false;active=true;$('main').hidden=true;$('#hud').hidden=false
 let [,x,z,h]=places[i];drive=true;car.position.set(x,0,z);heading=angle=h;car.rotation.y=-h;pitch=i===0?-.063:.105
 if(i===22||i===23){pitch=-.18;until=0}
 if(i===8){drive=false;player.position.set(padX,0,padZ+6);player.rotation.y=pi;car.position.set(-181,0,-110)}
 if(run){pitch=.11;car.position.set(line.at(-1)[0],0,-453);angle=heading=pi;car.rotation.y=-pi;tour=0;target()}
}
function target(){
 if(tour<0)return
 if(tour>=stops.length){tour=-1;ring.visible=false;finished='Coast complete  •  '+elapsed.toFixed(1)+' s';try{localStorage.coast=finished}catch{}return}
 ring.visible=true;ring.position.set(stops[tour][0],.16,stops[tour][1])
}
places.forEach(([name],i)=>{let el=document.createElement('button');el.textContent=name;el.onclick=()=>travel(i);$('#spots').append(el)})
$('#tour').onclick=()=>travel(0,true)
$('#toggle').onclick=()=>{$('#spots').hidden=!$('#spots').hidden}
$('#night').onclick=()=>{
 night=!night;sun.intensity=night?.39:2.15;scene.fog.color.set(night?0x263759:0xfbc69f)
 sky.material.uniforms.dusk.value=night?.13:1;scene.children.find(o=>o.isHemisphereLight).intensity=night?.52:1.65
 $('#night').textContent=night?'Twilight':'Sunset'
}
let muted=false,nextStep=0,nextMotor=0,nextAlert=0,noiseBed
function audioOn(){
 if(muted)return
 try{
 if(!sound){
 sound=new AudioContext();osc=sound.createOscillator();volume=sound.createGain();volume.gain.value=0;osc.type='triangle';osc.connect(volume).connect(sound.destination);osc.start()
 noiseBed=sound.createBuffer(1,sound.sampleRate,sound.sampleRate)
 let data=noiseBed.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 }
 if(sound.state==='suspended')sound.resume()
 }catch{}
}
window.addEventListener('pointerdown',audioOn,{once:true});window.addEventListener('keydown',audioOn,{once:true})
$('#audio').onclick=()=>{muted=!muted;if(muted)sound?.suspend();else audioOn();$('#audio').textContent=muted?'Sound off':'Sound on'}
function noteFX(f,end,length,vol,type='sine',delay=0){
 if(!sound||muted||sound.state!=='running')return
 let src=type==='dust'?sound.createBufferSource():sound.createOscillator(),g=sound.createGain(),t=sound.currentTime+delay
 if(type==='dust'){src.buffer=noiseBed;let filter=sound.createBiquadFilter();filter.frequency.value=f;src.connect(filter);filter.connect(g)}
 else{src.type=type;src.frequency.setValueAtTime(f,t);src.frequency.exponentialRampToValueAtTime(end,t+length);src.connect(g)}
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+length)
 g.connect(sound.destination);src.start(t);src.stop(t+length+.01)
}
function cue(id){
 if(id==='check'){[392,494,587].forEach((n,i)=>noteFX(n,n,.31,.063,'sine',i*.08));return}
 if(id==='pulse'){noteFX(gear===1?750:340,52,.23,.13,'triangle');noteFX(4400,100,.14,.12,'dust');noteFX(103,41,.28,.15);return}
 if(id==='draw'){noteFX(1400,2800,.13,.045,'dust');noteFX(330,590,.16,.05,'triangle',.085);return}
 if(id==='open'){noteFX(1800,80,.85,.23,'dust');noteFX(130,37,.54,.12);return}
 noteFX(125,32,.21,.21);noteFX(930,120,.28,.2,'dust')
}
function ambience(walk,fast){
 if(!sound||muted)return
 if(flying||falling)volume.gain.value=0
 if(time>nextMotor){nextMotor=time+(flying?.109:.39)
 if(flying)noteFX(75,33,.109,.118,'triangle')
 if(weather||falling||flying)noteFX(falling?1700:weather===1?3600:550,100,.65,falling?.085:.025,'dust')}
 if(!flying&&!falling&&!drive&&walk&&player.position.y<.17&&time>nextStep){nextStep=time+(fast?.24:.36);noteFX(720,160,.135,.082,'dust');noteFX(88,43,.095,.054)}
 if(alertLevel&&time>=dispatchAt&&time>nextAlert){nextAlert=time+1.28;noteFX(490,830,.64,.032);noteFX(830,490,.64,.032,'sine',.64)}
}
function updateTown(p,dt){
 if(sound){osc.frequency.value=53+abs(v)*4;volume.gain.value=drive?.062:0}
 lantern.rotation.y=time*.72;ship.position.z=480-(time*5)%960
 for(let npc of crowd){
 let {o,i,z}=npc
 if(npc.ready>time)continue
 if(npc.ready){npc.ready=0;npc.hp=100;o.rotation.z=0;o.position.y=0}
 if(npc.stun>time){o.rotation.z=.32;continue}
 o.rotation.z=0
 let danger=drive&&abs(v)>4&&p.distanceTo(o.position)<8
 if(time>npc.pauseAt){npc.wait=time+1.2+(i%4)*.53;npc.pauseAt=time+13+(i%11)}
 let idle=npc.wait>time&&!danger
 let t=npc.phase+=idle?0:dt*(danger?.128:i<6?.041:.052)
 let length=i<26?31:i<30?15:7
 if(i>=30){o.position.x=npc.curb+sin(t)*length;if(!idle)o.rotation.y+=delta(cos(t)>0?pi/2:-pi/2,o.rotation.y)*min(1,dt*6)}
 else{o.position.z=z+sin(t)*length;if(!idle)o.rotation.y+=delta(cos(t)>0?0:pi,o.rotation.y)*min(1,dt*6)}
 if(i<30){
 let side=i<6?-1:i<26?(i%2?1:-1):1
 npc.offset+=((danger?1.28:0)-npc.offset)*min(1,dt*6)
 o.position.x=npc.curb+side*npc.offset
 }
 if(idle)o.rotation.y+=delta(i%2?-pi/2:pi/2,o.rotation.y)*min(1,dt*12)
 let dist=p.distanceTo(o.position);o.visible=dist<(high?78:50);o.children[0].castShadow=high&&dist<28
 if(o.visible)localPose(npc,dist,dt,idle,danger,high,abs(cos(t))*length*(danger?.128:.052))
 if(o.visible&&o.children[0].visible)pose(o,time,(i>=30?o.position.x:o.position.z)*4+(cos(t)<0?pi:0),idle?0:min(1,abs(cos(t))*length*.12))
 }
 for(let t of traffic){
 let {o,s,i,route,span,parked,axles}=t
 if(!parked){
 let x=(route?-50:-101)-s*2.8,z=(route?350:-33)+s*(t.dist-span*.5)
 let hazard=u=>abs(u.x-x)<1.94&&(u.z-z)*s>0&&(u.z-z)*s<8.4
 let wait=(route&&(lifts[0].until>time||lifts[0].angle>.005)&&(384-z)*s>27&&(384-z)*s<33)||hazard(p)||hazard(car.position)||patrol.some(q=>hazard(q.o.position))||traffic.some(q=>q!==t&&!q.parked&&hazard(q.o.position))
 t.speed=clamp(t.speed+(wait?-19:4)*dt,0,8+i%3)
 t.dist=(t.dist+dt*(wait?0:t.speed))%span;t.rear.color.set(wait?0xff2727:0x94172b)
 o.position.set(x,0,z)
 if(o.visible)for(let axle of axles)axle.rotation.z+=t.speed*dt/.39
 }
 o.visible=p.distanceTo(o.position)<(high?108:70)
 }
 if(tour>=0&&drive){
 elapsed+=dt
 if(hypot(p.x-stops[tour][0],p.z-stops[tour][1])<8){tour++;target()}
 }
}

// Night Shift • arcade encounters
const $id=id=>document.getElementById(id)
let bank=300,gear=0,owned=0,life=100,alertLevel=0,escapeTime=0,pin=0,hitAt=0,flashAt=0,hurtAt=0,note='',until=0,unpaid=0,freeze=0,opening=0,openStore=null,trail=[],effectTime=0
const kit=['Fists','Neon pulse','Nova burst','Star flare','Orbit'],prices=[0,150,400,700,1100]
try{let d=JSON.parse(localStorage.tbc08);if(Number.isFinite(d?.cash)&&d.cash>=0&&[0,1,2,3,4].includes(d.owned)){bank=d.cash;owned=d.owned;gear=Number.isInteger(d.gear)&&d.gear>=0&&d.gear<=owned?d.gear:owned}}catch{}
function saveGame(){try{localStorage.tbc08=JSON.stringify({cash:bank,owned,gear})}catch{}}
function tell(t,n=2.4){note=t;until=time+n}
const here=()=>drive?car.position:player.position
const gap=(a,b)=>hypot(a.x-b.x,a.z-b.z)
const markets=[282,312,452,497].map((z,i)=>{
 let x=i%2?-39.5:-60.5
 let sign=mesh(new T.OctahedronGeometry(.39),gold);sign.position.set(x,2.46,z)
 let pad=mesh(new T.RingGeometry(1.04,1.14,36),gold);pad.rotation.x=-pi/2;pad.position.set(x,.16,z)
 return {x,z,sign,pad,ready:0}
})
let rivals=[]
for(let [x,z] of [[-57,282],[-52,266],[-43,312],[-57,451],[-44,494],[-3,172],[-75,94]]){
 const o=person(40+rivals.length,'rival');contact(o,1,1.12)
 o.position.set(x,0,z);scene.add(o)
 
 let badge=mesh(new T.OctahedronGeometry(.137),new T.MeshBasicMaterial({color:0xff485b}),o);badge.position.y=2.07
 rivals.push({o,x,z,hp:100,angry:0,ready:0,punch:0})
}
const patrol=[],glow=new T.MeshBasicMaterial({color:0x66ffff}),red=new T.MeshBasicMaterial({color:0xff2043}),blue=new T.MeshBasicMaterial({color:0x379aff})
function makePolice(){
 for(let [x,z] of [[-48,320],[-52,467],[-101,226],[-101,59],[-101,-147],[-101,-400],[-191,489],[-177,690],[-50,609]]){
 let o=group(),shell=fleet[1].clone();shell.visible=true;o.add(shell);o.position.set(x,0,z)
 let a=box(-.42,2.14,0,.83,.2,.27,red,o),b=box(.42,2.14,0,.83,.2,.27,blue,o)
 let foot=person(50+patrol.length,'unit');contact(foot,1,1.12);scene.add(foot);foot.visible=false
 patrol.push({o,a,b,foot,yaw:0,speed:0,stop:0,next:0,path:[]})
 }}
function pathTo(u,p){
 // Local grid search only when a building blocks a direct approach.
 let x0=u.x,z0=u.z,queue=[{x:x0,z:z0}],seen=new Set(),best=queue[0]
 for(let i=0;i<queue.length&&i<1100;i++){
 let n=queue[i];if(gap(n,p)<gap(best,p))best=n
 if(gap(best,p)<5)break
 for(let [dx,dz] of [[4,0],[-4,0],[0,4],[0,-4]]){
 let x=n.x+dx,z=n.z+dz,id=Math.round(x)*2000+Math.round(z)
 if(seen.has(id)||blocked(x,z,1.55)||blocked(x-dx/2,z-dz/2,1.55))continue
 seen.add(id);queue.push({x,z,parent:n})
 }}
 let out=[];while(best.parent){out.unshift(best);best=best.parent}return out
}
function chaseTick(dt,p){
 let nearest=Infinity,contact=false
 for(let [i,c] of patrol.entries()){
 let u=c.o.position,d=gap(u,p),called=i<alertLevel&&time>=dispatchAt+i*4
 c.a.visible=called&&sin(time*14)>0;c.b.visible=called&&!c.a.visible
 if(!called&&!c.foot.visible)continue
 let h=c.foot.position
 if(c.foot.visible){
 let q=called&&d<22?p:u,dist=gap(h,q)
 if(q===u&&dist<1.9){c.foot.visible=false;c.stop=0;continue}
 let yaw=Math.atan2(q.x-h.x,q.z-h.z);c.foot.rotation.y=yaw
 if(dist>.86){
 for(let off of [0,.65,-.65,1.4,-1.4]){
 let x=h.x+sin(yaw+off)*dt*4.1,z=h.z+cos(yaw+off)*dt*4.1
 if(!blocked(x,z,.32)){h.set(x,0,z);break}}
 }
 pose(c.foot,time,time*11,dist>.86?1:0)
 if(!called)continue
 let range=gap(h,p);nearest=min(nearest,range,d)
 if(range<(drive?2.45:1.28)&&(!drive||abs(v)<.7)&&p.y<.55&&!obstruct(h,p))contact=true
 continue
 }
 nearest=min(nearest,d)
 if(time>c.next){c.next=time+.8;c.path=obstruct(u,p)?pathTo(u,p):[]}
 while(c.path.length&&gap(u,c.path[0])<2.4)c.path.shift()
 let q=c.path[0]||p,turn=delta(Math.atan2(q.x-u.x,u.z-q.z)-c.yaw)
 c.yaw+=clamp(turn,-dt*2.45,dt*2.45);c.o.rotation.y=-c.yaw
 let goal=d<5.6?0:min(19,d*.85)*max(0,cos(turn))
 c.speed+=clamp(goal-c.speed,-dt*23,dt*9)
 let x=u.x+sin(c.yaw)*dt*c.speed,z=u.z-cos(c.yaw)*dt*c.speed
 if(!blocked(x,z,1.45)&&hypot(x-p.x,z-p.z)>3.5)u.set(x,0,z);else c.speed=0
 c.stop=d<8&&c.speed<.6?c.stop+dt:0
 if(c.stop>.55){h.set(u.x+cos(c.yaw)*1.65,0,u.z+sin(c.yaw)*1.65);if(blocked(h.x,h.z,.35))h.copy(u);c.foot.visible=true}
 }
 if(!alertLevel||time<dispatchAt)return
 pin=contact?pin+dt:0
 if(pin>2.4){recover('Busted');return}
 escapeTime=nearest>25?escapeTime+dt:0
 if(escapeTime>12){bank+=unpaid;saveGame();tell('Clear  /  +$'+unpaid,3);clearHeat()}
}
let integrity=100,crashAt=0
const smoke=Array.from({length:7},()=>mesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0x394254,transparent:true,opacity:.42,depthWrite:false}),car))
function dent(force){
 if(time<crashAt||force<3)return
 cue("bump");crashAt=time+.65;integrity=max(0,integrity-Math.round(force*1.65));tell('Impact  /  '+integrity+'% condition',1)
}
function nearVehicle(x,z,extra=.3){
 return [...traffic,...patrol].some(({o})=>{
 let u=x-o.position.x,w=z-o.position.z,a=-o.rotation.y
 return abs(u*cos(a)+w*sin(a))<1.05+extra&&abs(w*cos(a)-u*sin(a))<2.44+extra
 })
}
function contacts(p){
 for(let r of [...crowd,...rivals,...officers,...patrol.filter(c=>c.foot.visible).map(c=>({o:c.foot}))]){
 let u=r.o.position
 if(!r.o.visible||time<r.ready||p.y>1.25)continue
 let dx=u.x-p.x,dz=u.z-p.z,d=hypot(dx,dz)
 if(!drive){
 if(d<.78){let x=u.x-(d?dx/d:1)*.79,z=u.z-(d?dz/d:0)*.79;if(!blocked(x,z,.28)&&!nearVehicle(x,z))p.set(x,p.y,z)}
 continue}
 let side=dx*cos(heading)+dz*sin(heading),along=dx*sin(heading)-dz*cos(heading)
 if(abs(side)>1.39||abs(along)>2.73)continue
 let impact=abs(v)
 if(impact>3&&r.hp!=null){
 r.ready=time+9;r.o.rotation.z=1.52;r.o.position.y=.26;r.angry=0;v*=.67;dent(impact*.5);if(!alertLevel&&!mode&&tour<0)incident();tell('Pedestrian collision')
 }else{p.x-=sin(heading)*Math.sign(along||1)*(2.75-abs(along));p.z+=cos(heading)*Math.sign(along||1)*(2.75-abs(along));v=0}
 }
}
function street(){
 if(alertLevel||reportDue)return
 travel(3);drive=false;car.position.set(-55,0,313);player.position.set(-57.8,0,326);angle=-.39;pitch=-.085;player.rotation.y=pi-angle
 if(!night)$('#night').click()
 tell('RIVER LIGHTS   /   Sperry’s  •  Huron Ave',3)
}
function shop(){
 if(drive||alertLevel||mode||tour>=0)return tell('Gear available on foot in clear free roam')
 clear();active=false;$('#shop').hidden=false
 $('#account').textContent='$'+bank+'   /   Equipped  ·  '+kit[gear]
 for(let i=0;i<5;i++)$('#slot'+i).textContent=kit[i]+(i<=owned?'   •   Equip':!inVolt()?'   •   Locate store':i>owned+1?'   •   Locked':'   •   $'+prices[i])
}
function closeShop(){$('#shop').hidden=true;active=true;clear()}
for(let i=0;i<5;i++)$('#slot'+i).onclick=()=>{
 if(i>owned){if(!inVolt()){closeShop();guide('Volt Armory',-268,221);return}if(i>owned+1){$('#account').textContent='Unlock '+kit[owned+1]+' first';return}if(bank<prices[i]){$('#account').textContent='Need $'+(prices[i]-bank)+' more';return}
 bank-=prices[i];owned=i}
 gear=i;saveGame();closeShop();tell(kit[i]+' equipped')
}
$('#back').onclick=closeShop;$('#street').onclick=street
for(let [id,key] of [['buy','KeyB'],['fire','KeyF'],['take','KeyT'],['cycle','KeyQ']]){
 let el=$id(id);el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);keys[key]=true;action(key)};el.onlostpointercapture=()=>keys[key]=false
}
let dispatchAt=0,reportDue=0
function processReports(){if(reportDue&&time>=reportDue)raise(1)}
function incident(){
 if(alertLevel)return
 let p=here()
 const sees=(o,r)=>gap(o.position,p)<r&&!obstruct(o.position,p)
 if(officers.some(q=>sees(q.o,25))||patrol.some(c=>sees(c.foot.visible?c.foot:c.o,24))){raise(1);return}
 if(!reportDue&&crowd.some(q=>time>=q.ready&&sees(q.o,17))){
 reportDue=time+8;tell('Witness calling  /  ID reported',3)
 }
}
function raise(n){
 reportDue=0
 let p=here()
 if(!alertLevel)dispatchAt=time+6
 if(!alertLevel)patrol.sort((a,b)=>gap(a.o.position,p)-gap(b.o.position,p))
 alertLevel=min(3,alertLevel+n);escapeTime=0
}
function obstruct(a,b){
 let d=gap(a,b)
 for(let i=.5;i<d;i+=.5)if(blocked(a.x+(b.x-a.x)*i/d,a.z+(b.z-a.z)*i/d,.06))return true
 return false
}
function clearHeat(){
 dispatchAt=0
 reportDue=0
 alertLevel=pin=escapeTime=unpaid=opening=0;trail=[];patrol.forEach(c=>{c.speed=c.stop=0;c.path=[]})
}
function recover(kind){
 clearHeat();clear();mode=false;reset();life=100;bank=max(0,bank-50);saveGame()
 let z=kind==='Busted'?490:252
 player.position.set(-166,0,z);car.position.set(-169,0,z+2);angle=heading=car.rotation.y=0;pitch=.12
 freeze=time+1.7;rivals.forEach(r=>r.angry=0);tell(kind+'  /  '+(z===490?'Jail':'Hospital')+'  •  $'+bank+' left',4)
}
const ray=mesh(new T.CylinderGeometry(.042,.042,1,8),glow),pop=mesh(new T.IcosahedronGeometry(.25,1),glow)
ray.visible=pop.visible=false;ray.castShadow=pop.castShadow=false
const wave=mesh(new T.TorusGeometry(1,.044,6,24),new T.MeshBasicMaterial({transparent:true,depthWrite:false}),player)
wave.visible=false
let bolt=mesh(new T.IcosahedronGeometry(.13,1),glow,player);bolt.visible=false
const pulse=group(player)
for(let s of [-1,1]){
 box(s*.087,0,0,.045,.165,.45,steel,pulse,0,round)
 box(s*.114,.025,.05,.016,.048,.32,glow,pulse)
 box(s*.073,.1,-.1,.032,.05,.19,black,pulse)}
box(0,0,0,.14,.17,.55,black,pulse,0,round)
box(0,-.1,-.12,.12,.28,.14,steel,pulse,0,round)
for(let i=0;i<3;i++)box(0,.09,.05+i*.055,.12,.016,.027,glow,pulse)
// Cosmetic camera-space props, drawn separately to keep them clear of world geometry.
const hands=new T.Scene(),eyes=new T.PerspectiveCamera(57,1,.02,4),arms=group(hands)
hands.add(new T.HemisphereLight(0xf8faff,0x998f80,2.2))
const rim=new T.DirectionalLight(0xffdfbb,3.4);rim.position.set(-1,2,-1);hands.add(rim)
const alloy=new T.MeshStandardMaterial({color:0x495564,metalness:.43,roughness:.35}),carbon=mat(0x171e28)
const prop=(x,y,z,w,h,d,c,p)=>box(x,y,z,w,h,d,c,p,0,round)
let lastGear=-1,draw=0,confirmAt=0,flash=new T.PointLight(0x66eeff,0,2)
hands.add(flash);flash.position.set(.11,-.13,-.76)
const props=[null]
for(let i=1;i<=4;i++){
 let obj=group(arms),long=i%2===0,color=[0,0x49e6ff,0xff9e34,0xff42bc,0x83fc74][i],light=new T.MeshBasicMaterial({color})
 props.push(obj)
 if(i>=3)for(let j=0;j<i;j++){let ring=mesh(new T.TorusGeometry(.093,.006,6,22),light,obj);ring.position.set(0,0,-.09-j*.034)}
 prop(0,0,0,.119,.13,long?.52:.33,carbon,obj)
 prop(0,.038,-.012,.124,.069,long?.49:.32,alloy,obj)
 prop(0,-.074,.032,.09,.18,.112,carbon,obj)
 for(let side of [-1,1]){
 prop(.062*side,.008,-.016,.009,.019,long?.31:.21,light,obj)
 for(let j=0;j<6;j++)prop(.064*side,.043,.054-j*.014,.009,.044,.007,carbon,obj)
 prop(.045*side,.077,.117,.019,.026,.054,carbon,obj)}
 prop(0,.039,long?.246:.166,.071,.022,.009,light,obj)
 for(let j=0;j<4;j++)prop(0,.074,-.066-j*.019,.096,.009,.009,carbon,obj)
 if(long){
 prop(.077,-.026,-.09,.043,.08,.24,alloy,obj)
 for(let j=0;j<3;j++)prop(.078,-.01,-.07-j*.038,.046,.061,.012,light,obj)
 let circ=mesh(new T.TorusGeometry(.057,.013,9,34),carbon,obj);circ.position.set(0,.128,.027)
 }
 for(let s of long?[-1,1]:[1]){
 let hand=group(obj);hand.position.set(s===1?.017:-.014,-.111,s===1?.066:-.17)
 let glove=mesh(new T.SphereGeometry(1,15,11),carbon,hand);glove.scale.set(.067,.069,.095)
 for(let j=0;j<4;j++)prop(-.027*s,.032-.021*j,-.048,.073,.021,.047,alloy,hand)
 let arm=group(hand);arm.rotation.y=s*.39;arm.rotation.x=.44
 prop(0,0,.194,.124,.122,.315,0x20232c,arm);prop(0,0,.09,.134,.132,.052,black,arm)
 }
}
function overlay(dt,walk){
 if(lastGear!==gear){lastGear=gear;draw=0;if(gear)cue('draw')}
 draw=min(1,draw+dt*3.8)
 if(!first||drive||!gear||mode||tour>=0)return
 let kick=max(0,1-(time-flashAt+.24)*6.4),bob=walk?.012:.002
 for(let i=1;i<=4;i++)props[i].visible=i===gear
 arms.position.set(.183+sin(time*7)*bob,-.17-(1-draw)**2*.52+cos(time*14)*bob+.026*kick,-.52+.07*kick)
 arms.rotation.set(.16*kick-(1-draw)*.68,.212,-.046-(1-draw)*.48)
 flash.color.copy(glow.color);flash.intensity=kick*1.2
 eyes.aspect=cam.aspect;eyes.updateProjectionMatrix()
 r.autoClear=false;r.clearDepth();r.render(hands,eyes);r.autoClear=true
}

function targetNPC(){
 let best=null,rank=1e6,p=player.position
 for(let r of [...rivals,...crowd]){
 if(!r.o.visible||r.ready>time)continue
 let u=r.o.position,d=gap(p,u),a=abs(delta(Math.atan2(u.x-p.x,p.z-u.z)-angle))
 if(first&&gear&&(a>Math.atan2(.5,d)||abs(1.64-p.y-Math.tan(pitch)*d-.98)>.95))continue
 if(d>(gear?27:2.6)||a>(gear?.43:1.6)||obstruct(p,u))continue
 if(d*.02+a<rank){best=r;rank=d*.02+a}
 }
 return best
}
let combo=0,lastSwing=-5,guardStart=-5
const restoreBones=new Map()
let chain=0,score16=0,record16=0,beat16=0,lastBeep=0
try{record16=Number(localStorage.arena16)||0}catch{}
function atArena(){return !job&&!gear&&!drive&&!alertLevel&&!reportDue&&!mode&&!falling&&!flying&&tour<0&&gap(here(),{x:-57,z:274})<7}
function finishDrill(){
 if(!drillEnd)return
 drillEnd=0
 if(score16>record16){record16=score16;try{localStorage.arena16=record16}catch{}}
 let reward=score16>=10?120:0
 bank+=reward;saveGame();tell('Arena  •  '+score16+' pts  /  Best '+record16+(reward?'   +$120':''),4)
}
function drillTick(){
 if(drillEnd&&(time>=drillEnd||!atArena()))finishDrill()
 let button=$('#drill')
 button.hidden=!atArena()
 if(!button.hidden)button.textContent=drillEnd?'⚡ '+score16+'  ·  '+Math.ceil(drillEnd-time)+'s  /  '+(Math.abs(time-beat16)<.19?'TAP!':'Wait'):'Arena   /   Combo challenge'
}
$('#drill').onclick=()=>{
 if(drillEnd||!atArena())return
 drillEnd=time+20;beat16=time+.9;score16=chain=0
 tell('Tap the fist on each beat   /   10 points earns $120',3)
}
function drillBeat(){
 if(!drillEnd)return
 if(time>=drillEnd||!atArena()){finishDrill();return}
 if(time>beat16+.19){beat16+=.84;chain=0}
 if(time>=beat16-.19&&beat16!==lastBeep){lastBeep=beat16;cue('check')}
}
function cleanPose(){for(let [bone,q] of restoreBones)bone.quaternion.copy(q);restoreBones.clear()}
function articulated(name){
 let bone=rig.getObjectByName('mixamorig'+name)
 if(bone&&!restoreBones.has(bone))restoreBones.set(bone,bone.quaternion.clone())
 return bone
}
function guardPose(){
 let age=time-lastSwing
 if(drive||gear||age>1.24)return
 const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
 let strength=ease((time-guardStart)/.10)*ease((1.24-age)/.42)
 let u=age/[.37,.41,.46,.62][combo],driveArm=ease((u-.09)/.34)*(1-ease((u-.44)/.56))
 let turn=(combo%2?-1:1)*(driveArm-.26*Math.sin(pi*min(1,u*2)))
 for(let [name,amount] of [['Spine',.22],['Spine1',.19],['Spine2',.17],['Neck',-.26]]){
 let bone=articulated(name);if(bone){bone.rotateY(strength*turn*amount);bone.rotateX(strength*(.045+.06*driveArm))}
 }
 for(let side of ['Right','Left']){
 let sign=side==='Right'?-1:1,v=(sign===-1)===(combo%2===0)?driveArm:0
 let arc=combo===2?Math.sin(pi*v)*.87:0,lift=combo===3?.48*v:0
 let arm=articulated(side+'Arm'),fore=articulated(side+'ForeArm')
 if(!arm||!fore)continue
 for(let b of [arm,fore]){
 let local=b.children[0].position.clone().normalize().applyQuaternion(b.quaternion)
 let dir=b===arm?new T.Vector3(sign*(.19+arc),-.81+.7*v,.54+.52*v):new T.Vector3(-sign*(.24+arc),.96-1.02*v+lift,.38+.71*v)
 dir.normalize().applyQuaternion(player.quaternion).applyQuaternion(b.parent.getWorldQuaternion(new T.Quaternion()).invert())
 let q=new T.Quaternion().setFromUnitVectors(local,dir).multiply(b.quaternion)
 b.quaternion.slerp(q,strength)
 }
 }
}
function attack(){
 if(!active||drive||mode||tour>=0||time<hitAt||time<freeze)return
 if(!gear){
 if(time-lastSwing>.86)guardStart=time
 combo=time-lastSwing<.86?(combo+1)%4:0;lastSwing=time
 }
 if(drillEnd){
 if(Math.abs(time-beat16)<=.19){chain++;score16+=chain%4?1:3;cue('check');beat16+=.84}
 else{chain=0;cue('bump')}
 hitAt=time+.33
 return
 }
 let r=targetNPC(),p=player.position
 cue(gear?"pulse":"bump");if(r)confirmAt=time+.16;hitAt=time+[[.37,.41,.46,.62][combo],.32,.56,.43,.65][gear];flashAt=time+.24
 if(!gear&&!r)return
 player.rotation.y=pi-angle
 if(gear){
 let a=p.clone().add(new T.Vector3(cos(angle)*.36,1.23,sin(angle)*.36)),b=r?r.o.position.clone().add(new T.Vector3(0,1.1,0)):a.clone().add(new T.Vector3(sin(angle)*24,-sin(pitch)*16,-cos(angle)*24))
 if(first){a.set(p.x+cos(angle)*.17,1.5+p.y,p.z+sin(angle)*.17)
 if(!r)b.set(p.x+sin(angle)*24,1.64+p.y-Math.tan(pitch)*24,p.z-cos(angle)*24)}
 glow.color.set(gear===1?0x5affff:0xff9d27);ray.position.lerpVectors(a,b,.5);ray.scale.y=a.distanceTo(b)
 ray.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize());pop.position.copy(b);effectTime=time+.14
 }
 if(r){
 r.hp-=[27,38,75,64,96][gear];r.angry=time+10;r.stun=time+.24
 if(!alertLevel)incident()
 if(r.civilian){if(r.hp<=0){r.ready=time+12;r.o.rotation.z=1.52;r.o.position.y=.25}tell('Civilian hit');return}
 if(r.hp<=0){r.o.visible=false;r.ready=time+22;r.angry=0;bank+=35;saveGame();tell('Rival down  +$35')}
 else tell('Rival  /  '+r.hp+' HP',.55)
 }else if(gear&&!alertLevel)incident()
}
function encounters(dt,p){
 const free=!mode&&tour<0
 ray.visible=pop.visible=time<effectTime;pop.scale.setScalar(1+max(0,effectTime-time)*8)
 pulse.visible=!!gear&&free&&!drive
 let kick=clamp((flashAt-time)/.24,0,1)
 pulse.scale.setScalar(gear===2?1.23:1);pulse.position.set(-.36,1.31+.07*kick,.68-.16*kick);pulse.rotation.x=-.32*kick
 glow.color.set([0,0x5affff,0xff9d27,0xff42bc,0x83fc74][gear])
 wave.visible=pulse.visible&&kick>.06;wave.material.color.copy(glow.color);wave.material.opacity=kick
 wave.scale.setScalar(.06+(1-kick)*(gear===2?.43:.22));wave.position.set(-.36,1.36,1.07+(1-kick)*1.35)
 bolt.visible=pulse.visible&&kick>.6;bolt.scale.setScalar(kick);bolt.position.set(-.36,1.4,1.05)
 if(pulse.visible){player.rotation.y=pi-angle;pulse.position.y+=sin(time*5)*.015;pulse.rotation.x+=pitch*.65}
 if(free&&!drillEnd&&down('KeyF'))attack()
 for(let r of rivals){
 let u=r.o.position,d=gap(u,p)
 if(r.ready>time)continue
 if(r.ready){r.o.rotation.z=0;u.y=0}
 if(!r.o.visible&&time>=r.ready){r.o.visible=true;r.hp=100;u.set(r.x,0,r.z)}
 r.ready=0;if(!r.o.visible)continue
 r.o.rotation.y+=delta(Math.atan2(p.x-u.x,p.z-u.z)-r.o.rotation.y)*min(1,dt*9)
 let recoil=clamp(((r.stun||0)-time)/.24,0,1)
 r.o.rotation.x=-.31*sin(pi*recoil);r.o.rotation.z=.13*sin(pi*recoil)*(combo%2?1:-1)
 let chase=free&&!drive&&r.angry>time&&d<17&&!recoil
 let goal=chase?p:r
 if(gap(goal,u)>(chase?1.38:.12)){
 let a=Math.atan2(goal.x-u.x,goal.z-u.z),x=u.x+sin(a)*dt*2.7,z=u.z+cos(a)*dt*2.7
 if(!blocked(x,z,.3))u.set(x,0,z)
 }
 if(chase&&d<1.65&&time>=r.punch&&time>=freeze&&time>=hurtAt&&!obstruct(u,p)){
 life-=14;hurtAt=time+.46;r.punch=time+.97;if(life<=0){recover('Knocked out');return}
 }
 pose(r.o,time,time*10,gap(goal,u)>(chase?1.38:.12)?1:0,max(0,(r.punch-time-.46)/.51))
 }
 for(let m of markets){m.sign.rotation.y=time*2;m.sign.visible=m.pad.visible=m.ready<=time}
 openStore=free&&!drive&&markets.find(m=>gap(m,p)<2.7&&m.ready<=time)
 if(openStore&&down('KeyT')){
 opening+=dt
 if(opening>=1.6){openStore.ready=time+65;opening=0;unpaid+=225;raise(2);tell('Get clear to bank $'+unpaid)}
 }else opening=0
 chaseTick(dt,p)
}
const down=k=>!!keys[k]
function clear(){keys={};joy=[0,0];pointer=null;$('#pad i').style.transform=''}
function pause(){if(code.length)return;$('#board').disabled=!!alertLevel||!fleet.length;$('#flight').disabled=!!alertLevel||!heli.children.length;$('#race').disabled=$('#tour').disabled=$('#toggle').disabled=$('#street').disabled=!!alertLevel;if(!active)return;if(volume)volume.gain.value=0;clear();active=false;paused=true;$('main').hidden=false;$('#hud').hidden=true;$('#start').textContent='Resume';$('#race').textContent=mode?'Leave trial · Free roam':'Start River Run'}
function start(trial){if(alertLevel&&trial)return;if(fleet.length<4)return;$('#spots').hidden=true;if(!paused||trial){mode=trial?!mode:false;reset()}active=true;paused=false;$('main').hidden=true;$('#hud').hidden=false}
$('#start').onclick=()=>start(false);$('#race').onclick=()=>start(true);$('#pause').onclick=pause
if(touch)$('#help').textContent='Left thumb to move · Drag right to look · Landscape recommended'
function blocked(x,z,radius){return (z>360-radius&&z<408+radius&&lifts.some(b=>b.angle>.005&&abs(x-b.x)<8+radius))|| x< bankEdge(z)+radius||x>11.9-radius||z< -532+radius||z>1120-radius||(z>360-radius&&z<408+radius&&abs(x+50)>8-radius&&abs(x+197)>6.9-radius&&abs(x+475)>7-radius&&abs(x+330)>7-radius)||walls.some(([a,b,w,d])=>abs(x-a)<w+radius&&abs(z-b)<d+radius)}
$('#flight').onclick=()=>{if(alertLevel||reportDue)return;travel(2);drive=false;flying=true;leg=0;angle=0;heli.position.set(32,60,262)}
function action(k){
 if(!atlas.hidden){if(k==='Escape'||k==='KeyM')$('#resumeMap').click();return}
 if(active&&k==='KeyM')return showChart()
 if(!jobPanel.hidden){if(k==='Escape')jobPanel.hidden=true;return}
 if(!$('#dialogue').hidden){if(k==='Enter')$('#continue').click();return}
 if(code.length){if(/^Digit[123]$/.test(k))pressSignal(+k.at(-1));return}
 if(active&&k==='KeyX')return useGoal()

 if((flying||falling)&&active){if(k==='Escape')pause();if(k==='KeyH'||k==='KeyR')reset();if(k==='KeyE'||falling&&k==='Space'){if(falling)canopy=true;else leap()}return}
 if(active&&k==='KeyE'&&!drive&&!mode&&tour<0&&!alertLevel&&heli.children.length&&gap(player.position,heli.position)<7)return launch()
 if(!$('#shop').hidden){if(k==='Escape'||k==='KeyB')closeShop();return}
 if(active){
 if(k==='KeyJ'&&atArena())return $('#drill').click()
 if(k==='KeyB')return shop()
 if(k==='KeyF')return attack()
 if(k==='KeyQ'){gear=(gear+1)%(owned+1);saveGame();tell(kit[gear]);return}
 if(alertLevel&&(k==='KeyH'||k==='KeyR'||k==='KeyG'||(k==='KeyE'&&!drive&&atHome())))return tell('Wanted  /  Travel locked')
 }
 if(!active){if(k==='Enter')start(false);return}
 if(k==='Escape')pause()
 if(k==='KeyH'){mode=false;reset()}
 if(k==='KeyG'&&atShop()&&abs(v)<.8)equip((choice+1)%4)
 if(k==='KeyE'&&!drive&&!mode&&atHome()){reset();return}
 if(k==='KeyR'){if(tour>=0)travel(0,true);else reset()}
 if(k==='KeyV'){first=!first;lastGear=-1}
 if(k==='Space'&&!drive&&player.position.y<=.15)vy=5
 if(k==='KeyE'){
 if(!drive&&player.position.distanceTo(car.position)<3.8){drive=true;angle=heading;pitch=.16;vy=0}
 else if(drive&&abs(v)<.8)for(let s of [-1,1]){let x=car.position.x+s*2*cos(heading),z=car.position.z+s*2*sin(heading);if(!blocked(x,z,.35)&&!nearVehicle(x,z)){player.position.set(x,0,z);drive=false;v=0;break}}
 }}
onkeydown=e=>{if(!e.repeat)action(e.code);keys[e.code]=true;if(e.code==='Space')e.preventDefault()};onkeyup=e=>keys[e.code]=false;onblur=pause
for(let [q,k] of [['#enter','KeyE'],['#look','KeyV'],['#boost','ShiftLeft'],['#jump','Space']]){
 let b=$(q);b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys[k]=true;action(k)};b.onlostpointercapture=()=>keys[k]=false}
let pad=$('#pad')
function stick(e){let b=pad.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,d=max(38,hypot(x,y));joy=[x/d,-y/d];$('#pad i').style.transform='translate('+joy[0]*36+'px,'+-joy[1]*36+'px)'}
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);stick(e)};pad.onpointermove=e=>{if(pad.hasPointerCapture(e.pointerId))stick(e)};pad.onlostpointercapture=()=>{joy=[0,0];$('#pad i').style.transform=''}
let screen=$('#view')
screen.onpointerdown=e=>{screen.setPointerCapture(e.pointerId);pointer=e}
screen.onpointermove=e=>{if(pointer&&pointer.pointerId===e.pointerId){angle-=(e.clientX-pointer.clientX)*.005;pitch=clamp(pitch+(e.clientY-pointer.clientY)*.004,-.34,.7);pointer=e}}
screen.onlostpointercapture=()=>pointer=null
function delta(a,b=0){return Math.atan2(sin(a-b),cos(a-b))}
const glyphs={
 fist:'M3 9Q2 6 6 6L7 14L7 5Q8 3 10 5L11 14V4Q13 2 15 5L15 14L16 6Q19 4 20 7L21 15L18 20H9L4 17Z',
 run:'M13 6L8 7L5 11M13 6L16 10L21 9M13 7L10 13L16 15L14 21M10 13L7 17H2M17 3a1 1 0 1 0 .1 0',
 car:'M3 18V11L6 5H18L21 11V18ZM3 11H21M6 15H8M16 15H18M5 18V20M19 18V20',
 eye:'M2 12Q12 -2 22 12Q12 26 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',
 jump:'M4 4L11 9L20 3M11 9V14L5 20M11 14L18 12L21 17M11 4a1 1 0 1 0 .1 0',
 bag:'M5 20V9Q5 5 12 5Q19 5 19 9V20ZM9 5V2H15V5M8 19V13H16V19M10 9H14',
 phone:'M6 2H18V22H6ZM10 5H14M11 19H13',
 sound:'M2 9H6L12 4V20L6 15H2ZM16 8Q20 12 16 16M19 4Q26 12 19 20',
 lock:'M6 10H18V20H6ZM8 10V7C8 1 16 1 16 7V10M12 14V16',
 neon:'M3 8H18V13H11L9 19H5L7 13H3ZM19 10H22',
 nova:'M2 8H16L18 10H23M2 8V14L6 12H16V8M10 13L12 18M7 12L6 17',
 burst:'M12 1L10 9L2 12L10 14L12 23L14 14L22 12L14 9Z',
 orb:'M12 3A9 9 0 1 1 11.99 3M2 12H22M12 2V22'
}
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>'}
function decorate(b,k,title){
 if(b.dataset.ico===k&&b.querySelector('svg'))return
 b.dataset.ico=k;b.title=title;b.setAttribute('aria-label',title);b.innerHTML=icon(k)
}
const inVolt=()=>!drive&&!flying&&!falling&&abs(player.position.x+268)<10&&abs(player.position.z-210)<7
function guide(name,x,z){marker=[name,x,z];tell(name+' marked',1)}
function chooseKit(i){
 if(i<=owned){gear=i;saveGame();lastGear=-1;tell(kit[i])}
 else if(inVolt())shop()
 else guide('Volt • 24th east',-268,221)
}
for(let i=-1;i<6;i++){
 let b=document.createElement('button')
 if(i<0||i===5){b.className='end';b.textContent=i<0?'‹':'›';b.onclick=()=>chooseKit((gear+(i<0?owned:1))%(owned+1))}
 else b.onclick=()=>chooseKit(i)
 $('#belt').append(b)
}
for(let [name,k,title,fn] of [
 ['phone','phone','City map',()=>showChart()],
 ['locker','bag','Gear locker',()=>shop()],
 ['locate','car','Find my car',()=>atShop()&&!alertLevel&&abs(v)<.8?action('KeyG'):guide('My car',car.position.x,car.position.z)],
 ['speaker','sound','Toggle audio',()=>{$('#audio').click();$('#speakerBtn').style.color=muted?'#d47373':'white'}]]){
 let b=document.createElement('button');b.id=name+'Btn';decorate(b,k,title);b.onclick=()=>{if(active)fn()};$('#rail').append(b)
}
for(let i=0;i<4;i++)$('#pad').insertAdjacentHTML('beforeend','<span style="--rot:'+i*90+'deg">▲</span>')
function refresh15(){
 const onFoot=!drive&&!flying&&!falling
 $('#belt').hidden=!onFoot||mode||tour>=0
 $('#counter').hidden=!inVolt()||alertLevel||mode
 if(onFoot){
 for(let [id,k] of [['look','eye'],['fire',gear?'orb':'fist'],['jump','jump'],['boost','run'],['enter','car']]){
 let b=$('#'+id);if(id==='enter'&&['Fly','Rest'].includes(b.textContent))continue;decorate(b,k,b.textContent||b.title)
 }
 for(let i=0;i<5;i++){
 let b=$('#belt').children[i+1];decorate(b,i<=owned?['fist','neon','nova','burst','orb'][i]:'lock',kit[i]);b.className=i===gear?'selected':''
 }
 }
}
$('#counter').onclick=()=>shop()
function portrait(){
 let head=rig.getObjectByName('mixamorigHead')
 if(!head)return
 let t=head.getWorldPosition(new T.Vector3());t.y+=.085
 let eye=new T.PerspectiveCamera(34,1,.02,2),d=new T.Vector3(0,0,.83).applyQuaternion(player.quaternion)
 eye.position.copy(t).add(d);eye.lookAt(t)
 let side=Math.min(innerHeight,innerWidth,192)
 let fill=new T.DirectionalLight(0xffeee2,3.7)
 fill.position.copy(eye.position);fill.position.y+=.25;fill.target.position.copy(t)
 scene.add(fill,fill.target)
 r.setViewport(0,0,side,side);r.render(scene,eye)
 scene.remove(fill,fill.target)
 let c=$('#portrait'),g=c.getContext('2d'),size=Math.round(side*r.getPixelRatio())
 g.drawImage(r.domElement,0,r.domElement.height-size,size,size,0,0,128,128)
 r.setViewport(0,0,innerWidth,innerHeight)
}
function bridgeTick(dt){
 const p=here()
 let near=null
 for(let b of lifts){
 let busy=[p,car.position,...traffic.map(t=>t.o.position),...patrol.map(q=>q.o.position)].some(u=>abs(u.x-b.x)<9&&abs(u.z-384)<27)
 if(busy&&b.until>time&&b.angle>0)b.until=0
 b.angle=clamp(b.angle+(!busy&&time<b.until?1:-1)*dt*.55,0,1.08)
 for(let {pivot,lamp,s} of b.pair){pivot.rotation.x=s*b.angle;lamp.material=b.angle>.005?gold:mint}
 if(!flying&&!falling&&abs(b.x-p.x)<15&&abs(p.z-384)>27&&abs(p.z-384)<55)near=b
 }
 let b=$('#lift');b.hidden=!near||!!job||mode||tour>=0
 if(near){b.textContent=near.name+(near.angle>0?' • Lower bridge':near.until>time?' • Waiting for traffic':' • Lift bridge');b.onclick=()=>{near.until=near.angle>0?0:time+9}}
}
let surveyMode=false
$('#surveyToggle').onclick=()=>{surveyMode=!surveyMode;drawChart()}
function surveyChart(c,w,h){
 const s=Math.min(w/4550,h/7600)
 c.translate((w-4293*s)/2,75*s)
 c.scale(s,s);c.strokeStyle='#728799';c.lineWidth=8
 function path(points){c.beginPath();for(let [x,y] of points)c.lineTo(x,y);c.stroke()}
 for(let [,a] of base)path(a)
 c.strokeStyle='#3dcafa';c.lineWidth=15;banks.forEach(path)
 c.strokeStyle='#ffc564';c.lineWidth=17
 for(let [name,a] of base)if(['Military St','Huron Ave','Erie St','7th St','10th St','24th St','Thomas Edison Pkwy','Poplar St'].includes(name))path(a)
 c.fillStyle='#a2fff9';c.font='bold 145px Arial'
 for(let [x,y,t] of [[610,2300,'24th'],[2260,1650,'Poplar'],[1740,3320,'10th'],[3140,3800,'Erie'],[3460,4270,'Military'],[3170,1330,'Edison']])c.fillText(t,x,y)
 $('#pinInfo').textContent='Real streets • North up • 2024 Census TIGER/Line. Switch back to place a game pin.'
}

const atlas=$('#atlas'),chart=$('#cityMap'),dots=[...places,['Poplar home',-79,86],['Edison Depot',-25,-44],['DoubleTree',-25,12],['Pine Grove diamond',-76,197],['Blue Water Burger',-512,224],['Coney',-387,224],['South Park Market',-302,565],['Port Huron High',-395,321]]
let marker=null,scaleMap=1
function location14(){return flying?heli.position:here()}
function drawChart(){
 const w=chart.width=chart.clientWidth*2,h=chart.height=chart.clientHeight*2,c=chart.getContext('2d'),s=scaleMap=Math.min(w/690,h/1730)
 $('#surveyToggle').textContent=surveyMode?'Back to game map':'Real street map'
 $('#districts').hidden=surveyMode;$('#erase').hidden=surveyMode
 if(surveyMode)return surveyChart(c,w,h)
 c.translate(w/2+290*s,h/2-294*s);c.scale(s,s)
 c.fillStyle='#0c3547';c.fillRect(-640,-553,790,1740)
 c.fillStyle='#1d303a'
 for(let z=-532;z<1120;z+=2)if(z<360||z>=408)c.fillRect(bankEdge(z),z,12-bankEdge(z),2)
 c.fillStyle='#225346';c.fillRect(-93,131,83,111)
 c.lineCap='round'
 for(let path of [...roads,...avenues,line,...[-101,-50,0].map(x=>[[x,x===-101?-445:-110],[x,540]]),...[-102,-40,21,101,121,252,346,422,490,535].map(z=>[[z===252||z===490?-197:-101,z],[0,z]])]){
 c.beginPath();for(let [x,z] of path)c.lineTo(x,z);c.strokeStyle='#70909e';c.lineWidth=9;c.stroke()}
 function point(x,z,color,size){c.beginPath();c.arc(x,z,size,0,7);c.fillStyle=color;c.fill();c.lineWidth=3;c.strokeStyle='#05131d';c.stroke()}
 for(let [,x,z] of dots)point(x,z,'#ffcb5d',9)
 let p=location14()
 if(marker){let [name,x,z]=marker;point(x,z,'#ff7474',19);$('#pinInfo').textContent=name+'   /   '+Math.round(hypot(x-p.x,z-p.z))+' m  •  Direct bearing'}
 else $('#pinInfo').textContent='Tap to pin • Cyan is you • Gold marks places'
 if(job)point(...goal().slice(0,2),'white',16)
 point(p.x,p.z,'#52ffe1',15)
 c.fillStyle='#b1d5e4';c.font='bold 23px Arial'
 for(let [x,z,t] of [[-555,-360,'WEST SIDE'],[-554,393,'BLACK RIVER'],[-533,764,'SOUTH PARK'],[-197,-495,'LAKE HURON'],[-257,822,'SOUTH WORKS']])c.fillText(t,x,z)
}
function showChart(){
 if(!active||code.length)return
 active=false;clear();if(volume)volume.gain.value=0
 atlas.hidden=false;surveyMode=false;drawChart();$('#districts').replaceChildren()
 for(let d of dots){let button=document.createElement('button');button.textContent=d[0];button.onclick=()=>{marker=d;drawChart()};$('#districts').append(button)}
}
$('#map').onclick=showChart
$('#resumeMap').onclick=()=>{atlas.hidden=true;active=true;clear()}
$('#erase').onclick=()=>{marker=null;drawChart()}
addEventListener('resize',()=>{if(!atlas.hidden)drawChart()})
chart.onclick=e=>{
 if(surveyMode)return
 let x=(e.offsetX*2-chart.width/2)/scaleMap-290,z=(e.offsetY*2-chart.height/2)/scaleMap+294
 if(x< -615||x>30||z< -540||z>1120)return
 marker=dots.find(([,a,b])=>hypot(a-x,b-z)<18)||['Custom pin',x,z];drawChart()
}
function service(p){
 let d=diners.find(([x,z])=>abs(x-p.x)<10&&abs(z-p.z)<7)
 $('#meal').hidden=!d||drive||!!job||flying||falling
 if(!$('#meal').hidden)$('#meal').textContent=d[2]+'  •  $15  +35 HP'
}
$('#meal').onclick=()=>{
 if(!active||$('#meal').hidden)return
 if(life>=100||bank<15)return tell(life>=100?'Already at full health':'Need $15')
 bank-=15;life=min(100,life+35);saveGame();cue('check');tell('Meal  /  '+life+' HP')
}

const radar=$('#map').getContext('2d')
function map(p){
 let c=radar;c.fillStyle='#112938';c.fillRect(0,0,300,300);c.save();c.translate(150-p.x*1.5,150-p.z*1.5);c.scale(1.5,1.5);c.fillStyle='#1b586c';c.fillRect(13,-230,260,500);c.fillStyle='#5b7280'
 for(let road of [...roads,...avenues]){c.beginPath();for(let [x,z] of road)c.lineTo(x,z);c.strokeStyle='#738c96';c.lineWidth=10;c.stroke()}
 c.fillStyle='#60ffe2';c.font='bold 15px Arial';c.fillText('H',heli.position.x-5,heli.position.z+4);c.fillStyle='#5b7280'
 for(let z of [252,490])c.fillRect(-195,z-5,97,10);for(let x of [-101,-50,0])c.fillRect(x-4,-110,8,220)
 for(let z of [-102,-40,21,101])c.fillRect(-106,z-4,114,8)
 c.fillRect(-105,-445,8,340);c.fillRect(-105,-449,110,9)
 c.beginPath();for(let [x,z] of line)c.lineTo(x,z);c.strokeStyle='#5b7280';c.lineWidth=10;c.stroke()
 for(let x of [-101,-50,0])c.fillRect(x-5,110,10,444)
 for(let z of [121,252,346,422,535])c.fillRect(-110,z-5,120,10)
 c.fillStyle='#1b586c';c.fillRect(-610,360,640,48);c.fillStyle="#829aa6";c.fillRect(-482,360,14,48);c.fillStyle="#1b586c";c.fillRect(-250,-740,300,200);c.fillStyle='#829aa6';c.fillRect(-58,360,16,48);c.fillRect(-203,360,12,48);c.fillRect(-337,360,14,48)
 for(let z of [-82,-67])c.fillRect(-30,z,240,3)
 c.fillStyle='#ffc75e';c.font='bold 24px Arial';for(let [,x,z] of dots)if(hypot(x-p.x,z-p.z)<92)c.fillText(z===86?'⌂':z===225?'✦':'◆',x-8,z+5)
 c.fillStyle='#ffcb66';if(mode||tour>=0){let [x,z]=tour>=0?stops[tour]:route[gate];c.beginPath();c.arc(x,z,5,0,7);c.fill()}
 if(!drive){
 c.save();c.translate(car.position.x,car.position.z);c.rotate(car.rotation.y)
 c.fillStyle='#3eedfa';c.fillRect(-6,-9,12,18);c.fillStyle='#082133';c.fillRect(-5,-5,10,4);c.fillRect(-5,3,10,3);c.restore()
 }
 for(let m of markets)if(m.ready<=time){c.fillStyle='#ffc356';c.fillRect(m.x-2,m.z-2,4,4)}
 for(let r of rivals)if(r.o.visible){c.fillStyle='#ff4969';c.fillRect(r.o.position.x-1.5,r.o.position.z-1.5,3,3)}
 for(let r of patrol)if(r.o.visible&&patrol.indexOf(r)<alertLevel&&time>=dispatchAt+4*patrol.indexOf(r)){c.fillStyle=sin(time*12)>0?'#4aaaff':'#ff405e';c.fillRect(r.o.position.x-3,r.o.position.z-3,6,6)}
 if(job){let [jx,jz]=goal();c.fillStyle='#66ffdb';c.beginPath();c.arc(jx,jz,5,0,7);c.fill()}
 if(marker){c.fillStyle='#ff6969';c.beginPath();c.arc(marker[1],marker[2],6,0,7);c.fill()}
 c.fillStyle='#62ffdb';c.fillRect(-75,66,7,8);c.fillStyle='#fcca69';c.fillRect(-85,53,6,7);c.restore();c.save();c.translate(150,150);c.rotate(angle);c.fillStyle='#65ffde';c.beginPath();c.moveTo(0,-17);c.lineTo(12,13);c.lineTo(0,8);c.lineTo(-12,13);c.fill();c.restore();c.fillStyle='white';c.font='bold 19px Arial';c.fillText('N',143,25)
}
let prev=0,lastHud=0
function tick(now){
 requestAnimationFrame(tick);let dt=min(.055,(now-prev)/1000);prev=now
 let gp;try{gp=navigator.getGamepads?.()[0]}catch{} let axis=n=>gp&&abs(gp.axes[n])>.15?gp.axes[n]:0,btn=n=>gp?.buttons[n]?.pressed
 for(let [n,k] of [[0,'Space'],[2,'KeyE'],[3,'KeyV'],[9,active?'Escape':'Enter']]){if(btn(n)&&!padWas[n])action(k);padWas[n]=btn(n)}
 if(!active)return
 cleanPose();time+=dt;drillBeat();bridgeTick(dt);water.material.uniforms.time.value=time
 let a=clamp(+down('KeyD')-down('KeyA')+joy[0]+axis(0),-1,1),f=clamp(+down('KeyW')-down('KeyS')+joy[1]-axis(1),-1,1),brake=down('Space')||btn(0),fast=down('ShiftLeft')||down('ShiftRight')||btn(1)
 angle+=axis(2)*dt*2.5;pitch=clamp(pitch+axis(3)*dt,-.34,.7)
 if(weather){mist.position.copy(cam.position);for(let j=1;j<coords.length;j+=3){coords[j]-=dt*(weather===1?23:3);if(coords[j]<-20)coords[j]+=40}drops.attributes.position.needsUpdate=true}
 ambience(abs(a)+abs(f)>.14,fast)
 if(job)mission(dt,flying?heli.position:here())
 if(!active||code.length){if(volume)volume.gain.value=0;return}
 processReports()
 if(flying||falling){wave.visible=pulse.visible=bolt.visible=false;ray.visible=pop.visible=false}
 if(falling)return drop(dt,a,f)
 if(flying)return airTick(dt,a,f,fast,brake)
 let p=drive?car.position:player.position;updateTown(p,dt)
 for(let {m,o} of officers){o.visible=p.distanceTo(o.position)<65;if(o.visible)m.update(dt)}
 if(drive){
 v=clamp(v+f*dt*(f*v<0?18:10),-8,10+.17*integrity);v=Math.sign(v)*max(0,abs(v)-dt*(brake?32:f?.35:5))
 heading+=a*clamp(v*.27,-1.75,1.75)*dt;car.rotation.y=-heading
 let x=p.x+sin(heading)*v*dt,z=p.z-cos(heading)*v*dt
 if(!blocked(x,z,2.3)&&!nearVehicle(x,z,1.18)&&hypot(x-heli.position.x,z-heli.position.z)>5&&![...traffic,...patrol].some(c=>c.o.visible&&hypot(x-c.o.position.x,z-c.o.position.z)<min(3.25,gap(p,c.o.position))))p.set(x,0,z);else{dent(abs(v));v*=-.2}
 if(atShop()&&abs(v)<.8&&integrity<100){integrity=min(100,integrity+dt*28);tell('Garage  /  Repairing',.3)}
 tires.forEach(m=>m.rotation.z+=v*dt/.375)
 if(!pointer&&!axis(2))angle+=delta(heading-angle)*min(1,dt*5)
 if(mode){elapsed+=dt;let [u,w]=route[gate];if(hypot(u-p.x,w-p.z)<5.8){
 if(++gate===route.length){mode=false;gate=0;finished='Finished in '+elapsed.toFixed(1)+' s';best=best?min(best,elapsed):elapsed;try{localStorage.tbcRiver=best}catch{}}
 checkpoint()}}
 }else{
 let speed=fast?6.9:3.7,m=max(1,hypot(a,f)),dx=(a*cos(angle)+f*sin(angle))*dt*speed/m,dz=(a*sin(angle)-f*cos(angle))*dt*speed/m
 function can(x,z){let u=x-car.position.x,w=z-car.position.z;return !nearVehicle(x,z)&&hypot(x-heli.position.x,z-heli.position.z)>2.3&&!blocked(x,z,.3)&&(abs(u*cos(heading)+w*sin(heading))>1.33||abs(w*cos(heading)-u*sin(heading))>2.64)}
 if(can(p.x+dx,p.z))p.x+=dx;if(can(p.x,p.z+dz))p.z+=dz
 vy-=dt*13;p.y=max(0,p.y+vy*dt)
 let walk=min(1,hypot(a,f));if(walk>.04)player.rotation.y+=delta(Math.atan2(dx,dz)-player.rotation.y)*min(1,dt*14)
 phase+=dt*(fast?12:9)*walk;foot+=(walk-foot)*min(1,dt*12)
 animateHero(p.y>.17?'Jump_with_Arms_Open':walk<.08?'Idle_3':fast?'Running':'Walking',dt)
 }
 contacts(p)
 encounters(dt,p)
 guardPose()
 fleet[choice].children[0].scale.x=.94+.0006*integrity
 car.rotation.z=max(0,crashAt-time)*.055*sin(time*33)
 smoke.forEach((m,i)=>{m.visible=integrity<65;let t=(time*.8+i/7)%1;m.position.set(.3*sin(i),1+t*2,-1.5+t);m.scale.setScalar((.13+t*.4)*(100-integrity)/85);m.material.opacity=(1-t)*.64})
 if(!drive&&pulse.visible){
 const swing=Math.sin(pi*clamp((time-lastSwing)/.24,0,1))
 for(let side of ['Right','Left']){
 let arm=rig.getObjectByName('mixamorig'+side+'Arm'),hand=rig.getObjectByName('mixamorig'+side+'Hand')
 if(!arm||!hand)continue
 let right=side==='Right',strike=right===(combo%2===0)
 if(pulse.visible&&!right)continue
 let stretch=pulse.visible?1:strike?swing:0
 for(let bone of [arm,arm.children[0]]){
 let axis=bone.children[0].position.clone().normalize().applyQuaternion(bone.quaternion)
 let dir=new T.Vector3((right?1:-1)*(combo>=2&&!gear?.36:.1),bone===arm?-.7*(1-stretch)-.13:1.2*(1-stretch),.55+.45*stretch).normalize()
 dir.applyQuaternion(player.getWorldQuaternion(new T.Quaternion())).applyQuaternion(bone.parent.getWorldQuaternion(new T.Quaternion()).invert())
 bone.quaternion.premultiply(new T.Quaternion().setFromUnitVectors(axis,dir))
 }
 if(pulse.visible&&right){
 pulse.position.copy(player.worldToLocal(hand.getWorldPosition(new T.Vector3())))
 pulse.position.y+=.085;pulse.position.z+=.12
 bolt.position.copy(pulse.position);bolt.position.z+=.35
 wave.position.x=pulse.position.x;wave.position.y=pulse.position.y
 }
 }
 }
 door.position.y+=((hypot(p.x+82,p.z-59)<10?5:1.64)-door.position.y)*min(1,dt*6)
 car.position.y=car.position.x< -57&&car.position.x> -93&&car.position.z>28&&car.position.z<95?.14:0;player.position.y=max(player.position.y,player.position.x< -57&&player.position.x> -93&&player.position.z>28&&player.position.z<95?.14:0);
 shade.visible=player.position.y<.17;
 player.visible=!drive&&!first;car.visible=!(drive&&first)
 let dist=first?0:drive?7:4.5,ht=first?1.64:drive?1.3:1.23
 if(!first)for(let l=.35;l<dist;l+=.18){let x=p.x-sin(angle)*l,z=p.z+cos(angle)*l;if(walls.some(([u,w,b,d])=>abs(x-u)<b+.18&&abs(z-w)<d+.18)){dist=l-.2;break}}
 cam.position.set(p.x-sin(angle)*dist,p.y+max(.34,ht+dist*sin(pitch)),p.z+cos(angle)*dist)
 if(!drive&&!gear&&!first&&time-lastSwing<.42){let t=time-lastSwing;cam.position.y+=.052*sin(t*19)*(1-t/.42)}
 if(!drive&&!first&&!mode&&tour<0){cam.position.x+=cos(angle)*.79;cam.position.z+=sin(angle)*.79}
 cam.rotation.set(-pitch,-angle,0,'YXZ');sky.position.copy(cam.position);sun.position.copy(p).add(new T.Vector3(39,22,-54));sun.target.position.copy(p)
 if(now-lastHud>70){
 lastHud=now;map(p);service(p);drillTick();$('#hud').className=drive?'drive':''
 let near=!drive&&p.distanceTo(car.position)<3.8
 $('#info').innerHTML='<b>'+ (mode?'RIVER RUN   /   '+(gate+1)+' of 8':'FREE ROAM')+'</b><br>'+(mode?'Checkpoint · '+Math.round(hypot(p.x-route[gate][0],p.z-route[gate][1]))+' m':p.z>830?'South end':abs(p.z-384)<53&&abs(p.x+197)<12?'7th / Erie':abs(p.z-384)<53&&abs(p.x+330)<12?'10th Street':p.x< -225&&p.z>408?'South Park':p.x< -245&&p.z>122?'24th Street':p.x< -288?'Scott Street district':p.z>555?'South Works':p.x<-120&&p.z<150?(gap(p,heli.position)<40?'Blue Water Airfield':'West Loop'):p.x<-120?(p.z>408?'County Jail':'River Medical'):p.z<-391?'Lighthouse Beach':p.z<-110?'Edison Parkway':p.z>408?'Military Street':p.z>=336?'Black River':p.z>252?'Huron Avenue':p.z>111?'Pine Grove Park':p.x<-55&&p.z>27?'Poplar':p.x< -22?'West district':'Edison Parkway')
 $('#score').innerHTML='<b>'+(drive?Math.round(abs(v)*2.237)+' MPH · '+Math.round(integrity)+'%':'CLEPTO')+'</b><br>'+(mode?elapsed.toFixed(1)+' s':best?'Best '+best.toFixed(1)+' s':'Port Huron')
 $('#swap').hidden=!drive||!!alertLevel||!atShop()||abs(v)>=.8
 if(tour>=0)$('#info').innerHTML='<b>COAST RUN  /  '+(tour+1)+' of '+stops.length+'</b><br>'+elapsed.toFixed(1)+' s'
 $('#tip').textContent=finished&&drive?finished:tour>=0&&drive?'Next ring  ·  '+Math.round(hypot(stops[tour][0]-p.x,stops[tour][1]-p.z))+' m':!mode&&!drive&&atHome()?'E / Rest & recover car':drive?mode?'Drive through the gold rings':abs(v)<.8?names[choice]+'  ·  E / Exit':'Brake to exit  ·  V / View':near?'E / Enter '+names[choice]:finished||'Find your ride  ·  '+Math.round(p.distanceTo(car.position))+' m'
 $('#enter').textContent=drive?'Exit':atHome()?'Rest':'Enter';$('#jump').textContent=drive?'Brake':'Jump';$('#boost').textContent=drive?'Reset':'Sprint'
 let free=!mode&&tour<0
 $('#fight').hidden=!free||drive
 $('#vitals').hidden=!free
 $('#vitals').innerHTML='<span><mark>$</mark>$'+bank+'</span><span><em>♥</em>'+life+' HP</span><span>'+icon(gear?'burst':'fist')+kit[gear]+'</span><strong>'+(reportDue?'Call '+Math.ceil(reportDue-time)+'s':alertLevel&&time<dispatchAt?'Dispatch '+Math.ceil(dispatchAt-time)+'s':'★'.repeat(alertLevel))+'</strong>'
 $('#cross').hidden=!free||drive||!gear
 $('#cross').style.transform='translate(-50%,-50%) scale('+(time<confirmAt?1.48:1)+')';$('#cross').style.color=targetNPC()?'#ff5268':'#fff'
 $('#fire').textContent=gear?'Fire':'Punch'
 $('#take').hidden=!openStore
 $('#hud').style.boxShadow=time<hurtAt?'inset 0 0 70px #ff335a99':'none'
 if(free){
 if(time<until)$('#tip').textContent=note
 else if(!drive&&targetNPC())$('#tip').textContent='F  /  '+(gear?'Fire':'Punch')+' • '+targetNPC().hp+' HP'
 if(!drive&&heli.children.length&&gap(player.position,heli.position)<7&&!alertLevel){$('#enter').textContent='Fly';$('#tip').textContent='E / Fly helicopter'}
 if(openStore)$('#tip').textContent=opening?'Robbing '+Math.floor(opening/1.6*100)+'%':'Hold T / Rob  •  $225'
 if(alertLevel&&time>=dispatchAt&&time>=until&&!opening)$('#tip').textContent=pin?'Arrest '+Math.floor(pin/2.4*100)+'%':'Wanted  •  Clear '+Math.floor(escapeTime)+'/12s  •  $'+unpaid
 }
 let [x,z]=tour>=0&&drive?stops[tour]:mode&&drive?route[gate]:[car.position.x,car.position.z];$('#arrow').hidden=(free&&!drive&&gap(player.position,car.position)<12)||drive&&!mode&&tour<0||near;$('#arrow').style.transform='rotate('+delta(Math.atan2(x-p.x,p.z-z)-angle)+'rad)'
 }
 refresh15();compass(p);r.render(scene,cam);overlay(dt,abs(a)+abs(f)>.14)
}
$('#boost').onclick=()=>{if(drive)action('KeyR')}
requestAnimationFrame(tick)
