// All distances are compressed game metres. Cross streets connect to the Build 13 grid.
export const routes=[
 [[-475,91],[-475,330],[-475,444],[-456,560],[-456,725]],
 [[-558,146],[-558,330],[-475,330],[-330,330],[-330,146],[-558,146]],
 [[-558,252],[-197,252]], [[-558,490],[-197,490]],
 [[-550,490],[-550,725],[-252,725],[-252,490]],
 [[-355,490],[-355,725]],[[-550,600],[-180,600]],
 [[-330,146],[-330,91]]
]
export const diners=[[-512,212,'BLUE WATER BURGER'],[-387,212,'MOTOR CITY CONEY'],[-302,553,'SOUTH PARK MARKET']]
export function city({T,box,label,strip,tree,lamp,cyl,roads,grass,asphalt,roadMat,walls,cream,gold,steel,glass,mint,black,masonry,scene,mesh}){
 let brick=masonry(0xa05c42),red=0xb53828
 function sign(x,z,title){
 box(x,1.63,z,.09,3.3,.09,steel)
 for(let a of [0,Math.PI])label(x,3.1,z+(a?-.04:.04),title,4.3,a)
 }
 function hall(x,z,w,h,d,paint,name){
 box(x,h/2,z,w,h,d,paint);walls.push([x,z,w/2,d/2])
 box(x,h,z,w+.9,.58,d+.9,cream)
 for(let k=2;k<h;k+=3.3)for(let j=2;j<w-1;j+=3.4){
 let u=x-w/2+j
 for(let s of [-1,1]){box(u,k,z+s*d/2,1.92,1.86,.16,(Math.round(j+k)%4)?glass:gold);box(u,k-1,z+s*d/2,2.17,.13,.34,cream)}
 }
 box(x,1.64,z+d/2+.15,4,3.28,.22,glass)
 box(x,3.5,z+d/2+1,7,.23,2.4,steel)
 if(name)label(x,4.65,z+d/2+.26,name,Math.min(12,w*.75))
 }
 for(let [z,d] of [[241,238],[579,342]])box(-391,-.21,z,420,.31,d,grass)
 for(let z=130;z<750;z+=14)if(z<360||z>410)tree(-592,z)
 for(let x=-586;x<-230;x+=15)for(let z of [351,417])tree(x,z)
 roads.push(...routes)
 for(let path of routes)for(let i=1;i<path.length;i++){
 let [x,z]=path[i-1],[u,w]=path[i],d=Math.hypot(u-x,w-z)
 strip(x,z,u,w,16,.016,roadMat)
 for(let s of [-1,1]){
 let dx=s*(w-z)/d*9,dz=-s*(u-x)/d*9
 strip(x+dx,z+dz,u+dx,w+dz,1.9,.022,0xb3a89b)
 }
 for(let k=0;k<d;k+=6){
 let a=x+(u-x)*k/d,b=z+(w-z)*k/d
 box(a,.05,b,u===x||Math.abs(w-z)>Math.abs(u-x)?.15:3,.02,u===x||Math.abs(w-z)>Math.abs(u-x)?3:.15,0xffbf55)
 if(k%36===12)lamp(a+(w-z)*8.4/d,b-(u-x)*8.4/d)
 }}
 for(let s of [-1,1]){
 box(-475+s*7.6,.8,384,.35,1.6,51,steel)
 for(let z=361;z<410;z+=8)box(-475+s*7.6,2,z,.3,3,.3,gold)
 }
 for(let [x,z,t] of [[-465,241,'24TH ST'],[-465,479,'24TH ST'],[-345,589,'SOUTH PARK'],[-446,714,'SOUTH PARK'],[-40,242,'HURON AVE'],[-40,336,'QUAY ST'],[-40,432,'MILITARY ST'],[-91,31,'POPLAR ST'],[-9,132,'PINE GROVE'],[-10,-49,'EDISON PKWY']])sign(x,z,t)
 for(let [x,z,title] of diners){
 box(x,.01,z+22,48,.042,32,asphalt)
 for(let j=-5;j<=5;j++)if(Math.abs(j)>1)box(x+j*4,.04,z+23,.12,.014,7,cream)
 const wall=(u,v,w,d,c)=>{box(x+u,2,z+v,w,4,d,c);walls.push([x+u,z+v,w/2,d/2])}
 wall(0,-8,24,.4,brick)
 for(let s of [-1,1]){
 wall(s*12,0,.4,16,brick);wall(s*7,8,10,.25,glass)
 box(x+s*7,1,z+8,10,1.98,.32,brick)
 for(let j=2;j<=12;j+=2)box(x+s*j,2,z+8,.14,4,.4,cream)
 for(let j=-4;j<=5;j+=3){
 box(x+s*9,1,z+j,3,.16,1.4,cream)
 box(x+s*10,.56,z+j,1.1,1.12,2,red)
 }}
 box(x,.02,z,24,.09,16,cream);box(x,4.2,z,25,.4,17,red)
 box(x,4,z+9,25,.17,2,gold);label(x,5.3,z+8.6,title,12)
 box(x,1,z-3,12,2,1.2,steel);walls.push([x,z-3,6,.6])
 label(x,2.8,z-7.72,'MEAL     $15      +35 HP',9)
 for(let u of [-6,0,6])box(x+u,3.89,z,3,.12,.6,gold)
 }
 hall(-395,295,79,10,33,brick,'PORT HURON HIGH')
 hall(-350,295,18,13,34,0xb2a894,'GYM')
 for(let i=-3;i<=3;i++)box(-395+i*2,4,313,.36,8,1,cream)
 for(let x of [-509,-408,-292])for(let z of [530,645,690]){
 if(z===530&&x===-292)continue
 hall(x,z,47,11,17,brick,'')
 for(let s of [-1,1]){tree(x+s*26,z+9);box(x+s*13,1,z+11,7,.14,2,steel)}
 box(x,.01,z+18,2,.08,19,cream)
 }
 for(let x of [-510,-416,-290])for(let i=0;i<6;i++)tree(x+i*5-13,573)
 // Park court and shade shelters
 box(-509,.01,561,27,.08,15,0x376a63)
 for(let s of [-1,1]){box(-509+12*s,1.8,561,.2,3.6,.2,steel);box(-509+12*s,3.5,561,.1,1.3,2,cream);box(-509+11.4*s,3,561,1,.1,.75,red)}
 // Depot, platform and preserved rail coach
 hall(-25,-62,24,5.6,11,brick,'EDISON DEPOT')
 for(let i=0;i<11;i++)box(-25,5.9+i*.25,-62,27-i*.28,.29,14-i*1.23,0x31443e)
 for(let s of [-1,1])box(-25,.16,-50+s,31,.17,.14,steel)
 for(let i=-14;i<15;i++)box(-25+i,.08,-50,.33,.13,3,0x654734)
 box(-25,2,-50,18,3,3,0x23483b);box(-25,3.6,-50,18.6,.35,3.3,black);walls.push([-25,-50,9,1.5])
 for(let i=-7;i<=7;i+=2)box(-25+i,2.4,-48.48,1.27,1.46,.07,gold)
 for(let x of [-32,-30,-20,-18])box(x,.55,-48.55,1,1,.36,black)
 hall(-25,-12,28,22,31,0xc9b89c,'DOUBLETREE')
 for(let i=0;i<9;i++)box(-10.9,11,-24+i*3, .3,20,2.55,i%4?glass:gold)
 box(-25,4,6,17,.5,7,steel)
 for(let s of [-1,1])box(-25+s*7,2,8,.3,4,.3,cream)
 for(let z=-108;z<=106;z+=4){
 for(let x=6.9;x<12;x+=.32)box(x,.081,z,.305,.035,3.98,Math.floor(x*4)%3?0xa78765:0x927454)
 for(let j=0;j<8;j++)box(12,.6,z+j*.5,.04,1.1,.04,steel)
 if(z%20===0){lamp(11.6,z);box(10.8,.55,z+2,1,.22,3,0x844c32);box(11.2,1,z+2,.16,.84,3,0x844c32)}
 }
 // Pine Grove diamond
 box(-76,.058,175,33,.05,67,0x54834d)
 cyl(-76,.096,184,13,13,.034,0xc78e61,48)
 const bases=[[-76,197],[-64,185],[-76,173],[-88,185],[-76,197]]
 for(let i=0;i<4;i++){
 let [x,z]=bases[i];box(x,.17,z,.86,.11,.86,cream)
 strip(x,z,...bases[i+1],.15,.12,cream)
 }
 cyl(-76,.16,185,1.65,1.8,.13,0xa16b42,24)
 for(let i=-16;i<=16;i+=2){
 let z=145+i*i*.034;box(-76+i,1.1,z,2.05,2.2,.18,0x184336);box(-76+i,2.28,z,2.1,.15,.22,0xffbe39)
 }
 label(-76,5,146,'PINE GROVE    0   •   0',12)
 for(let i=-4;i<=4;i++)box(-76+i,2.1,201,.065,4.2,.08,steel)
 for(let i=0;i<12;i++)box(-76,.36+i*.33,201,8,.04,.04,steel)
 for(let i=0;i<5;i++)box(-76,.56+i*.45,205+i,18,.26,.89,cream)
 label(15.9,1.3,204,'H U R O N',9,-Math.PI/2)
}
