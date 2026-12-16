// Procedural street cast. One indexed, vertex-coloured skinned surface per person.
import * as T from 'three'
const {sin,cos,PI}=Math
const cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.83})
const active=new WeakMap()
export function person(id,role='local'){
 const cop=role==='unit',female=!cop&&id%3===1,style=id%7
 const skin=[0x975238,0xe8ad83,0x713c2a,0xbe7951,0x573322,0xd79368,0xf2c39e][id%7]
 const hair=[0x261715,0x382521,0x171315,0x865336,0x191419,0xb07e49,0x534139][(id*3)%7]
 const ink=0x171a21,ivory=0xece6d7
 const coat=cop?0x182c47:role==='rival'?[0x902937,0x652334,0xb53128][id%3]:[0xb34b24,0x31597c,0x34554c,0xd19a39,0x686388,0xacd1c7,0x282631,0x9e5558,0xc2ae8d][id%9]
 const denim=cop?0x16243a:[0x25354b,0x1e2027,0x796247,0x46607c,0x494833][id%5]
 const jacket=cop||id%4!==1,cap=cop||style===0,shoe=id%2||cop?ink:ivory
 const vertices=[],colors=[],joints=[],weights=[],faces=[],bones=[]
 function bone(parent,x,y,z=0){
  let b=new T.Bone();b.position.set(x,y,z);bones.push(b);if(parent)parent.add(b);return b
 }
 const hip=bone(null,0,.92),chest=bone(hip,0,.13),head=bone(chest,0,.48)
 // Each row gives height, lateral and depth radii, and optional forward offset.
 function rings(b,c,x,rows,n=12){
  let color=new T.Color(c),idx=bones.indexOf(b)
  rows.forEach(([y,w,d,z=0],k)=>{
   let start=vertices.length/3
   for(let j=0;j<n;j++){
    let a=2*PI*j/n,l=start+j,r=start+(j+1)%n
    vertices.push(x+sin(a)*w,y,z+d*cos(a))
    colors.push(color.r,color.g,color.b);joints.push(idx,0,0,0);weights.push(1,0,0,0)
    if(k)faces.push(l-n,r-n,l,l,r-n,r)
   }
  })
 }
 function oval(b,c,x,y,z,w,h,d,n=9){
  rings(b,c,x,[-1.57,-.88,-.38,.38,.88,1.57].map(a=>[y+sin(a)*h,w*cos(a),d*cos(a),z]),n)
 }
 const dark=new T.Color(skin).multiplyScalar(.56)
 const waist=female?.142:.176,wide=female?.18:.214
 oval(hip,denim,0,.914,0,.192,.127,.136)
 rings(chest,coat,0,[[.918,0,0],[.93,.19,.148],[.99,.196,.152],[1.08,waist,.126],[1.24,wide,.145],[1.37,wide+.01,.14],[1.433,wide,.109],[1.49,.095,.09],[1.49,.04,.04]],18)
 rings(chest,cop?ink:coat,0,[[.94,.197,.15],[.985,.198,.157]])
 oval(chest,skin,0,1.5,0,.073,.126,.079)
 oval(chest,jacket?coat:ivory,0,1.477,-.029,.123,.045,.117)
 if(jacket){
  oval(chest,cop?ink:denim,0,1.27,.122,.069,.211,.031)
  for(let s of [-1,1])oval(chest,coat,s*.082,1.267,.115,.056,.199,.031)
  if(!cop)oval(chest,coat,0,1.409,-.127,.165,.121,.1)
 }
 if(cop){oval(chest,ink,0,1.255,.097,.197,.194,.071);oval(chest,0xf0be4e,.082,1.347,.165,.03,.038,.009)}
 // Chin, cheeks, brow, ears and hairline
 rings(head,skin,0,[[1.53,.012,.02,.055],[1.537,.05,.061,.049],[1.584,.081,.091,.027],[1.656,.098,.113,.009],[1.709,.096,.111],[1.761,.081,.088],[1.79,.01,.02]],18)
 oval(head,skin,0,1.635,.118,.017,.032,.022)
 oval(head,dark,0,1.587,.115,.031,.005,.005)
 for(let s of [-1,1]){
  oval(head,skin,s*.096,1.639,0,.015,.031,.021)
  oval(head,dark,s*.039,1.666,.111,.024,.01,.008)
  oval(head,hair,s*.04,1.684,.112,.027,.006,.007)
  if(id%4===2||cop)oval(head,ink,s*.043,1.66,.118,.043,.027,.012)
 }
 oval(head,hair,0,1.711,-.034,.106,.097,.101)
 if(!female&&id%2)rings(head,hair,0,[[1.502,.01,.04,.051],[1.54,.072,.085,.04],[1.584,.089,.095,.02],[1.613,.093,.075,.012]])
 if(cap||style===3){
  oval(head,cop?ink:coat,0,1.75,-.004,.119,.088,.134)
  if(cap)oval(head,ink,0,1.72,.126,.109,.012,.094)
  else oval(head,coat,0,1.718,0,.123,.033,.138)
 }else if(female){
  oval(head,hair,0,1.581,-.086,.118,.208,.082)
  if(id%2)oval(head,hair,0,1.79,-.105,.075,.082,.075)
  for(let s of [-1,1])oval(head,hair,s*.096,1.598,.008,.028,.148,.069)
 }else if(style===2||style===4){
  for(let j=0;j<10;j++)oval(head,hair,.073*sin(.63*j),1.772,.084*cos(.63*j),.061,.064,.057)
 }else oval(head,hair,0,1.758,0,.107,.059,.119)
 const limbs=[]
 for(let s of [-1,1]){
  let x=s*.099,u=s*wide
  let thigh=bone(hip,x,-.027),calf=bone(thigh,0,-.431),foot=bone(calf,0,-.36)
  let arm=bone(chest,u,.34),lower=bone(arm,s*.045,-.306)
  limbs.push({s,thigh,calf,foot,arm,lower})
  rings(thigh,denim,x,[[.414,.048,.06],[.46,.077,.081],[.62,.083,.096],[.81,.101,.119],[.911,.093,.106],[.96,.045,.055]])
  rings(calf,denim,x,[[.086,.061,.067],[.159,.064,.064],[.32,.078,.084,-.01],[.441,.072,.077],[.491,.063,.066]])
  oval(calf,denim,x,.46,.026,.075,.07,.066)
  oval(foot,shoe,x,.078,.043,.074,.067,.145)
  oval(foot,cop?ink:ivory,x,.032,.047,.077,.028,.151)
  oval(foot,shoe,x,.112,.002,.071,.047,.08)
  
  oval(arm,coat,u,1.37,0,.079,.097,.089)
  rings(arm,coat,u,[[1.064,.056,.064],[1.22,.069,.073],[1.35,.081,.086],[1.411,.062,.068]])
  oval(lower,jacket?coat:skin,u,1.085,0,.06,.071,.062)
  rings(lower,jacket?coat:skin,u,[[.83,.042,.041,.051],[.94,.051,.052,.033],[1.036,.061,.066,.01],[1.102,.053,.053]])
  oval(lower,skin,u,.77,.059,.042,.088,.045)
  oval(lower,skin,u-s*.028,.785,.091,.02,.048,.019)
  if(id%5===1)oval(lower,ink,u,.857,.05,.051,.022,.053)
 }
 if(!cop&&id%4===0){
 for(let s of [-1,1])oval(chest,ink,s*.129,1.324,.115,.022,.151,.022)
 }
 if(!cop&&id%3===2){
 for(let k=0;k<10;k++)oval(chest,0xb99a60,(k-4.5)*.016,1.344+Math.abs(k-4.5)*.022,.151,.011,.014,.011,6)
 }
 if(!cop&&id%4===0)oval(chest,0x363133,0,1.245,-.164,.157,.213,.092)
 const geo=new T.BufferGeometry()
 for(let [name,array] of [['position',vertices],['color',colors],['skinWeight',weights]])geo.setAttribute(name,new T.Float32BufferAttribute(array,name==='skinWeight'?4:3))
 geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));geo.setIndex(faces);geo.computeVertexNormals()
 const model=new T.SkinnedMesh(geo,cloth);model.add(hip);model.bind(new T.Skeleton(bones));model.castShadow=true;model.frustumCulled=false
 const o=new T.Group();o.add(model);model.scale.set(.91+.055*(id%5),.91+.03*(id%6),.94+(id%4)*.06)
 active.set(o,{limbs,hip,chest,head,id});return o
}
export function pose(o,t,phase,stride,punch=false){
 const {limbs,hip,chest,head,id}=active.get(o)
 hip.position.y=.92+stride*(.022*cos(phase*2)-.012)
 chest.rotation.set(.09*stride+.014*sin(2*t+id),.125*stride*sin(phase),.027*cos(phase)*stride)
 head.rotation.y=.19*sin(t*.94+id)-chest.rotation.y*.6
 for(let {s,thigh,calf,foot,arm,lower} of limbs){
  let swing=s*sin(phase),lift=Math.max(0,s*cos(phase))
  thigh.rotation.x=-stride*(swing*.49+lift*.3)
  calf.rotation.x=.06+stride*(.81*lift+.09)
  foot.rotation.x=-.68*(calf.rotation.x+thigh.rotation.x)
  let blend=punch?Math.sin(Math.PI*punch):0,reach=blend*(s>0?1:.48)
  arm.rotation.z=s*(.106+.26*blend);arm.rotation.x=stride*swing*.4+.09-1.68*reach;chest.rotation.y+=.19*blend
  lower.rotation.x=-.23-stride*(.21+.17*swing)-blend*(s>0?.16:1.8)
 }
}
