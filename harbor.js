// South Works extends the playable shoreline with a warehouse lane, industrial spine and venue.
export const avenues=[
 [[-50,535],[-50,593],[-74,638],[-74,704],[-51,758],[-51,804]],
 [[-101,535],[-158,594],[-180,648],[-180,735],[-146,789],[-51,804]],
 [[-158,594],[-50,593],[0,587],[0,535]],
 [[-180,648],[-74,638],[-14,653],[-14,753],[-51,758]],
 [[-180,735],[-128,704],[-74,704],[-14,696]]
]
export function buildHarbor(T,{scene,box,mesh,strip,label,cyl,roadMat,masonry,walls,tree,lamp,grass,cream,steel,gold,mint,black,glass}){
 const panel=document.createElement('canvas')
 panel.width=panel.height=512
 const ctx=panel.getContext('2d')
 for(let y=0;y<512;y+=32){
 const g=ctx.createLinearGradient(0,y,0,y+32)
 for(const [k,c] of [[0,'#171d24'],[.1,'#9aa4ac'],[.21,'#637281'],[1,'#384958']])g.addColorStop(k,c)
 ctx.fillStyle=g;ctx.fillRect(0,y,512,32)
 }
 for(let i=0;i<1100;i++){ctx.fillStyle=i%3?'#14141c10':'#ca763415';ctx.fillRect(i*129.73%512,i*i%511,1+i%3,i%69)}
 for(let x of [14,490])for(let y=18;y<512;y+=32){ctx.fillStyle='#292f34';ctx.fillRect(x,y,5,5)}
 const metal=new T.CanvasTexture(panel);metal.colorSpace=T.SRGBColorSpace
 const shutter=new T.MeshStandardMaterial({map:metal,metalness:.26,roughness:.56})
 const edge=new T.Shape();edge.moveTo(-115,-529);edge.lineTo(14,-529)
 for(let z=550;z<=850;z+=10)edge.lineTo(22+6*Math.cos(z*.063),-z)
 edge.lineTo(-170,-850);edge.lineTo(-227,-785);edge.lineTo(-234,-538);edge.closePath()
 let geo=new T.ShapeGeometry(edge),uv=geo.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/140,uv.getY(i)/190)
 let shore=mesh(geo,grass);shore.rotation.x=-Math.PI/2;shore.position.y=-.056
 for(let path of avenues)for(let i=1;i<path.length;i++){
 let [x,z]=path[i-1],[X,Z]=path[i],n=Math.ceil(Math.hypot(X-x,Z-z)/6)
 strip(x,z,X,Z,15,.018,roadMat);cyl(x,.01,z,7.5,7.5,.05,roadMat)
 for(let j=0;j<n;j++){
 let u=x+(X-x)*j/n,w=z+(Z-z)*j/n
 strip(u,w,u+(X-x)*.45/n,w+(Z-z)*.45/n,.15,.052,0xf8c754)
 if(j%4===1)lamp(u+(Z-z)*1.52/n,w-(X-x)*1.52/n)
 }}
 for(let [x,z,w,d,h,name] of [[-98,561,37,26,11,'NORTHLINE PRESS'],[-121,612,42,22,10,'FREIGHT  04'],[-124,668,42,29,15,'ECHO STORAGE'],[-44,671,28,22,9,'QUAY   FM'],[-116,747,37,32,13,'THE LOFT'],[-39,729,21,18,8,'VINYL  LAB'],[-196,571,38,27,12,'IRON WORKS']]){
 let f=z+d/2
 walls.push([x,z,w/2,d/2])
 box(x,h/2,z,w,h,d,masonry(0x995743));box(x,h,z,w+.9,.47,d+.9,steel)
 for(let j=-1;j<=1;j++){
 let a=x+j*w*.3
 box(a,2.3,f+.05,w*.23,4.6,.19,shutter)

 box(a,4.86,f+.4,w*.22,.12,.26,j?gold:mint)
 box(a,h+.8,z,3,1.4,3.4,glass)
 for(let y=7;y<h-1;y+=3)for(let k=-1;k<=1;k++)box(a+k*1.75,y,f+.1,1.48,1.74,.19,(j+k)%3?glass:gold)
 }
 label(x,5.98,f+.28,name,Math.min(14,w*.62))
 for(let s of [-1,1]){
 box(x+s*w*.49,h*.5,f+.21,.48,h,.62,cream)
 for(let k=-2;k<=2;k++)box(x+s*w*.5,h*.61,z+k*d*.16,.17,1.69,d*.12,glass)}
 }
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
 let x=-208+i*10,z=675+j*13;cyl(x,11,z,4.8,4.8,22,cream);cyl(x,23,z,.5,5,2,steel);cyl(x,17,z,4.9,4.9,.72,steel);walls.push([x,z,5,5])}
 for(let z=568;z<822;z+=4){
 box(10,.46,z,.21,1.15,.22,steel);box(10,1,z,.12,.11,4,steel)
 if(z%16===0){lamp(7,z);tree(-218,z)}}
 for(let z of [617,716,788]){
 box(24,.08,z,32,.37,15,steel)
 for(let s of [-1,1]){box(16,9,z+5*s,1,18,1,0xbd6123);box(24,18,z+5*s,24,1,1,0xf1a745);box(35,17,z+5*s,.32,1,.34,gold)}
 box(33,14,z,.23,8,.23,black);box(33,10,z,5,2.6,9,0x96392b)}
 for(let j=0;j<3;j++)for(let k=0;k<4;k++){
 let x=-151+j*8,z=765+k*4,c=[0x155666,0x9d422b,0x4e687a][(k+j)%3]
 box(x,1.5,z,7.75,3,3.6,c);walls.push([x,z,3.85,1.8])
 for(let i=-6;i<=6;i++)box(x+i*.55,1.48,z+1.83,.09,2.73,.1,steel)}
 label(-51,6,568,'SOUTH WORKS',13,Math.PI)
 for(let s of [-1,1])box(-50+8*s,3,568,.2,6,.2,steel)
}
