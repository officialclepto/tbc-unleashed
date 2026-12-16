import {south} from './survey.js'
export const lifts=[]
export const spans=[[-50,'MILITARY'],[-197,'7TH / ERIE'],[-330,'10TH ST']]
export function shore({T,box,strip,label,mesh,cyl,lamp,roads,roadMat,grass,steel,glass,gold,black,mint,cream,tree,walls,masonry,scene,group}){
 const green=0x183f36,red=0xb3493f,metal=0x82969d,stone=0xbfb5a4
 const block=(x,z,w,d)=>walls.push([x,z,w/2,d/2])
 function gable(x,z,y,w,d,c){
 for(let j=0;j<18;j++)box(x,y+j*w/90,z,w*(18-j)/18,w/80,d,c)
 for(let s of [-1,1])box(x+s*w*.25,y+w*.1,z,w*.59,.22,d+1,0x26333c,null,-s*.38)
 }
 function disk(x,y,z,r,c){
 let m=mesh(new T.CircleGeometry(r,20),c);m.position.set(x,y,z)
 }
 function shrub(x,z,h=1){cyl(x,h/2,z,.24,h*.45,h,0x325138,7)}
 // Red timber depot, covered platform and coach
 box(-28,2.2,-65,11,4.4,20,red);block(-28,-65,11,20)
 for(let j=0;j<33;j++)box(-28,j*.135,-55,11,.022,.08,0x702e29)
 gable(-28,-65,4.4,13,21,red)
 box(-26,6,-68,.65,3,.8,0x893b2b)
 disk(-28,5.26,-54.43,.51,green);disk(-28,5.26,-54.42,.34,black)
 for(let x of [-31,-28,-25]){
 box(x,1.52,-54.87,1.52,3,.18,green);disk(x,3,-54.77,.76,green);disk(x,3,-54.76,.59,glass)
 box(x,1.91,-54.73,1.2,2.1,.08,glass)
 for(let y of [1.5,2.2,2.94])box(x,y,-54.65,1.3,.07,.07,metal)
 box(x,2.13,-54.64,.07,2.77,.07,metal)
 }
 for(let z=-75;z<=-55;z+=5){box(-21,2,z,.18,4,.2,green);box(-21.6,3.42,z,.18,1.8,.18,green,null,.74)}
 box(-21.6,4,-65,3.8,.22,21,green,null,-.25)
 for(let j=0;j<60;j++){
 let z=-99+j,x=-16+Math.pow(Math.max(0,j-36)/24,2)*6
 box(x,.16,z,3.2,.11,.28,0x644833)
 for(let s of [-1,1])box(x+s,.26,z,.12,.16,1.15,metal)
 }
 box(-16,2.05,-67,3.4,3.25,18,green);box(-16,3.76,-67,3.8,.43,18.5,black);block(-16,-67,3.4,18)
 for(let s of [-1,1])for(let z=-74;z<-58;z+=2)box(-16+s*1.71,2.46,z,.13,1.29,1.4,glass)
 box(-16,2,-57.9,1,2.7,.15,black)
 for(let x of [-34,-28])box(x,1,-49,.26,2,.21,green)
 box(-31,2,-49,6.5,1.52,.24,red);label(-31,2,-48.85,'THOMAS EDISON DEPOT',6.2)
 for(let x of [-34,-32,-24,-22])shrub(x,-53,1.4)
 // Riverfront hotel
 function wing(x,z,w,d){
 box(x,3,z,w,6,d,masonry(0x984d34));box(x,8,z,w,4,d,cream);block(x,z,w,d)
 gable(x,z,10,w,d,cream)
 for(let y of [1.8,5,8.3])for(let j=2;j<d;j+=3.5){
 let u=x+w/2,a=z-d/2+j
 box(u,y,a,.15,2,2.2,j%3===0?gold:glass)
 box(u+1,y-1,a,2.2,.14,3.3,stone)
 box(u+2,y,a,.09,.08,3.35,steel)
 for(let q=-3;q<=3;q++)box(u+2,y-.5,a+q*.48,.05,1,.04,steel)
 }
 for(let y of [2,5,8])for(let j=-1;j<=1;j++)box(x+j*3,y,z+d/2,1.76,1.7,.2,j?glass:gold)
 }
 wing(-34,-15,11,33);wing(-23,-26,11,11);wing(-14,-26,7,11)
 for(let j=0;j<12;j++)box(-33,4+j*.24,6,12-j,.27,10-j*.8,steel)
 for(let x of [-38,-28])for(let z of [3,9])box(x,2,z,.48,4,.48,stone)
 label(-34,10.6,1.65,'DoubleTree',8)
 box(-19,5,-9,.1,10,.1,metal)
 for(let j=0;j<9;j++)box(-17.4,9.8-j*.17,-9,3.2,.17,.07,j%2?cream:red)
 box(-18.23,9.52,-8.91,1.51,.81,.08,0x233a6c)
 for(let i=0;i<15;i++)shrub(-19+Math.cos(i*.42)*4,-9+Math.sin(i*.42)*2,.75)
 // Concrete promenade, stainless rails and swan-neck lights
 for(let z=-108;z<110;z+=3){
 box(9.4,.079,z,5.14,.046,2.96,stone)
 for(let y of [.32,.75,1.19])box(12,y,z,.084,.071,3.04,metal)
 box(12,.62,z,.13,1.24,.12,metal)
 if((z+108)%18===0){
 box(11.5,2,z,.1,4,.11,black)
 for(let j=0;j<=10;j++)box(11+.5*Math.cos(j*.31),4+.48*Math.sin(j*.31),z,.17,.17,.12,black)
 cyl(10.5,4,z,.12,.4,.28,black,10);cyl(10.5,3.8,z,.27,.13,.2,gold,10)
 box(11,.5,z+3,1,.14,3,0x805537);box(11.48,.88,z+3,.16,.86,3,0x805537)
 }}
 // Bronze placeholder on stone plinth
 box(9,.74,-58,2,1.42,2,stone);box(9,1.5,-58,2.24,.18,2.24,cream)
 label(9,1,-56.98,'THOMAS EDISON',1.95)
 const bronze=0x315349
 for(let s of [-1,1]){
 box(9+s*.16,2.1,-58+s*.13,.22,1.1,.25,bronze,null,s*.09)
 box(9+s*.37,2.79,-58,.15,.85,.18,bronze,null,s*.22)
 }
 cyl(9,2.91,-58,.34,.28,.86,bronze,10)
 let head=mesh(new T.SphereGeometry(.22,14,10),bronze);head.position.set(9,3.53,-58)
 cyl(9,3.74,-58,.27,.33,.16,bronze,12);box(8.48,2.28,-57.9,.21,.68,.45,bronze,null,-.4)
 // Michigan Street, Prospect Place and diamond paths
 strip(-49,123,-3,194,8,.068,roadMat)
 strip(-46,123,-47,245,1.4,.076,cream)
 strip(-47,216,-16,199,2,.084,stone)
 for(let j=0;j<18;j++)tree(-91+j*2.13,221+Math.sin(j*2)*6)
 for(let i=0;i<6;i++)for(let j=0;j<10;j++)box(-89+i*5,.088,148+j*5,5,.016,5,(i+j)%2?0x4a8044:0x518c49)
 label(-37,2,133,'MICHIGAN ST',5)
 label(-71,2,129,'PROSPECT PL',6)
 // Third opening bridge and approaches
 roads.push([[-330,330],[-330,490]])
 for(let z of [345,449])box(-330,.015,z,15,.05,z===345?30:82,roadMat)
 for(let [x,name] of spans){
 let pair=[]
 for(let s of [-1,1]){
 let pivot=group();pivot.position.set(x,.065,384+s*24)
 box(0,-.23,-12*s,14,.46,24,steel,pivot)
 for(let side of [-1,1]){
 box(side*6.9,.72,-12*s,.15,.17,24,cream,pivot)
 for(let j=1;j<24;j+=4)box(side*6.9,.4,-j*s,.1,.83,.12,metal,pivot)
 box(side*.16,.02,-12*s,.09,.03,24,0xffc752,pivot)
 box(x+side*7.6,2,384+s*27,.28,4,.28,steel)
 }
 let lamp=box(x+7.6*s,4.2,384+27*s,.48,.48,.48,mint,scene)
 pair.push({pivot,s,lamp})
 label(x,5,384+27*s,name,8,s>0?0:Math.PI)
 }
 lifts.push({x,name,pair,angle:0,until:0})
 }
 // Licensed fictional gear counter
 const X=-268,Z=210
 function partition(x,z,w,d,c){box(X+x,2,Z+z,w,4,d,c);block(X+x,Z+z,w,d)}
 partition(0,-8,22,.4,steel)
 for(let s of [-1,1]){
 partition(s*11,0,.35,16,steel);partition(s*6.65,8,8.7,.22,glass)
 for(let j=0;j<5;j++)box(X+s*(2.5+j*2),2,218.15,.09,4,.09,metal)
 box(X+s*2.2,2,218.2,.11,4,.1,mint)
 }
 box(X,.03,Z,22,.09,16,stone);box(X,4.1,Z,23,.25,17,black)
 box(X,4,219,23,.12,.22,mint);label(X,5,219,'VOLT    /    ARCADE ARMORY',14)
 box(X,1,207,13,2,1.3,steel);block(X,207,13,1.3)
 for(let i=-2;i<=2;i++){box(X+i*3,3.85,Z,.2,.12,9,mint);box(X+i*3,2.3,207,1.8,.25,.42,i%2?gold:mint)}
 label(X,2.75,202.3,'VOLT    /    SHOP',9)
 strip(-268,219,-268,250,14,.04,roadMat)
 // Southern street grid, simplified directly from TIGER polylines
 box(-295,-.23,939,610,.28,380,grass)
 const links=[[[-456,725],[-501,845]],[[-355,725],[-321,845]],[[-146,789],[-140,845]],[[-51,804],[-99,845]]]
 let paths=[...links,...south.map(t=>t[1])]
 roads.push(...paths)
 const sections=[]
 for(let path of paths)for(let i=1;i<path.length;i++){
 let [x,z]=path[i-1],[u,v]=path[i]
 if(Math.hypot(x-u,z-v)<.1)continue
 strip(x,z,u,v,10,.012,roadMat);sections.push([x,z,u-x,v-z])
 }
 function clear(x,z){return sections.every(([a,b,u,v])=>{
 let t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v)))
 return Math.hypot(x-a-t*u,z-b-t*v)>16})}
 for(let x=-565;x<-34;x+=28)for(let z=852;z<1112;z+=32){
 if(!clear(x,z))continue
 if(Math.sin(x*z)>-.2){tree(x,z);tree(x+5,z+3);continue}
 box(x,3,z,15,6,13,masonry(0x9a6047));block(x,z,15,13)
 box(x,6,z,16,.4,14,steel)
 for(let j=-1;j<=1;j++)box(x+j*4,3,z+6.52,2.5,2.7,.2,j?glass:gold)
 }
 let seen=new Set()
 for(let [name,path] of south)if(!seen.has(name)&&path.length>1&&Math.hypot(path[0][0]-path.at(-1)[0],path[0][1]-path.at(-1)[1])>75){
 seen.add(name);let [x,z]=path[Math.floor(path.length/2)]
 box(x+6,1.6,z,.11,3.2,.11,steel);label(x+6,3.4,z,name.toUpperCase(),5)
 }
}
