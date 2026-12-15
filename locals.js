import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
export async function loadLocals(crowd){
 for(let i=0;i<3;i++){
 let glb=await new GLTFLoader().parseAsync(Uint8Array.from(atob(window.locals[i]),c=>c.charCodeAt(0)).buffer,'')
 window.locals[i]=null
 for(let clip of glb.animations)for(let t of clip.tracks)if(t.name.endsWith('.position')&&/hips|armature|root/i.test(t.name))for(let j=3;j<t.values.length;j+=3){t.values[j]=t.values[0];t.values[j+2]=t.values[2]}
 for(let n of crowd.filter(n=>n.i%3===i)){
 let body=clone(glb.scene),mixer=new T.AnimationMixer(body)
 body.scale.multiplyScalar([.88,.91,.97][i]);body.visible=false
 body.traverse(m=>{if(m.isMesh)m.frustumCulled=false})
 n.o.add(body)
 n.cast={body,mixer,clips:glb.animations.map(c=>mixer.clipAction(c))}
 }}
}
export function localPose(n,dist,dt,idle,running,high,rate){
 if(!n.cast)return
 const c=n.cast,show=dist<(high?33:19)
 c.body.visible=show;n.o.children[0].visible=!show
 if(!show)return
 let action=c.clips.find(a=>a.getClip().name.toLowerCase().startsWith(idle?'idle':running?'run':'walk'))||c.clips[0]
 if(action!==c.current){c.current?.fadeOut(.21);action.reset().fadeIn(.21).play();c.current=action}
 action.timeScale=idle?1:Math.max(.51,Math.min(1.48,rate/(running?3.8:1.45)))
 c.mixer.update(dt)
}
