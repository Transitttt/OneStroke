// Offline smoke test. No local web server or Internet requested.
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {strict as assert} from 'node:assert'
const {chromium}=createRequire(import.meta.url)('playwright-core')
const url=pathToFileURL(process.argv[2]||'OneStroke_Player.html')
const b=await chromium.launch({channel:process.env.CHANNEL||'chrome',headless:true,args:['--ignore-gpu-blocklist','--enable-gpu']})
try{
 const p=await b.newPage({offline:true})
 const errors=[];p.on('pageerror',e=>errors.push(String(e)))
 await p.goto(url.href+'?w=960&t=21.75')
 await p.waitForFunction(()=>window.stage&&document.querySelector('#a').readyState>=1)
 const test=await p.evaluate(()=>{
  const a=$('a'),snap=()=>view.toDataURL('image/png')
  const base=snap()
  $('next').click()
  const next=snap(),s=$('time').textContent
  $('selector').value=45;$('selector').dispatchEvent(new Event('change'))
  const trigger=Number($('time').textContent)
  $('slider').value=1305;$('slider').dispatchEvent(new Event('input'))
  const identical=base===snap()
  return {next:s,trigger,identical,newFrame:next!==base,count:stage.scenes.length,mp3:a.duration,paths:measured(inking).lines.length+measured(looseLines).lines.length+measured(gestureLines).lines.length}
 })
 console.log(test)
 assert(test.identical && test.newFrame && test.trigger>153 && test.count===83 && test.paths>100)
 await p.waitForFunction(()=>stage.ready)
 const bad=await p.evaluate(()=>/[\u3400-\u9fff]/u.test(document.body.innerText))
 assert.equal(bad,false)
 await p.evaluate(()=>{$('selector').value=0;$('selector').dispatchEvent(new Event('change'))})
 await p.click('#go')
 await p.waitForFunction(()=>stage.clock().seconds>.6)
 assert(await p.evaluate(()=>stage.clock().songTime<0))
 await p.waitForFunction(()=>stage.clock().seconds>5.2)
 assert(await p.evaluate(()=>stage.clock().songTime>0))
 await p.click('#go');assert.deepEqual(errors,[])
 console.log('Offline checks passed')
}finally{await b.close()}
