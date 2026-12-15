const fs=require('fs'),vm=require('vm')
for (const [file,key,count] of [['model.js','models',5],['flight.js','airAssets',2],['cast.js','locals',3]]) {
 const window={}
 vm.runInNewContext(fs.readFileSync(file,'utf8'),{window})
 if(window[key].length!==count) throw Error(file)
 for(const s of window[key]){
  const b=Buffer.from(s,'base64')
  if(b.toString('ascii',0,4)!=='glTF'||b.readUInt32LE(8)!==b.length)throw Error('Invalid GLB in '+file)
 }
}
for(const f of ['icons/TBC-1024.png','ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png']) if(fs.readFileSync(f).subarray(-8,-4).toString()!=='IEND')throw Error(f)

