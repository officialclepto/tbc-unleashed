// Run with node tests/check.cjs from the game root after npm ci.
const fs=require('node:fs'),esbuild=require('esbuild')
const code=fs.readFileSync('src.js','utf8')+'\n'+fs.readFileSync('tests/scenarios.js','utf8')
esbuild.buildSync({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,outfile:'scenario-bundle.js'})
fs.writeFileSync('scenario.html',fs.readFileSync('index.html','utf8').replace('game.js','scenario-bundle.js').replace('</body>',`<script>
let timer=setInterval(()=>{
 if(document.getElementById('flight').disabled)return
 clearInterval(timer)
 let result=document.createElement('pre')
 try{result.textContent=check10().map(x=>'PASS  '+x).join('\\n')}
 catch(e){result.textContent='FAIL  '+e.message}
 result.style='position:fixed;inset:0;background:#081421;color:#7feada;z-index:100;padding:18px;overflow:auto'
 document.body.appendChild(result)
},200)
</script></body>`))
