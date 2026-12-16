// Painted points selected on each cel in native pixel coordinates.
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const {chromium}=createRequire(import.meta.url)('playwright-core')
const b=await chromium.launch({channel:process.env.CHANNEL||'chrome',headless:true,args:['--ignore-gpu-blocklist','--enable-gpu','--use-angle=d3d11','--force_high_performance_gpu','--disable-accelerated-2d-canvas','--disable-gpu-rasterization']})
try {
 const p=await b.newPage({offline:true})
 p.on('console',m=>{if(!m.text().includes('ReadPixels'))console.error(m.text().substring(0,240))});
 await p.goto(pathToFileURL('OneStroke_Player.html').href+'?mode=export&w='+(process.env.AUDIT_WIDTH||960))
 await p.waitForFunction(()=>window.stage)
 const audit=await p.evaluate(async()=>{
  const regions=[];
  function sample(name,x,y,w,h){
   const pix=A[name].getContext('2d').getImageData(x,y,w,h).data
   let solid=0,n=0,light=0;
   for(let i=0;i<pix.length;i+=4){
    if(pix[i+3]===255)solid++;
    if(pix[i+3]===255 && pix[i]>169)light++;
    n++
   }
   regions.push({name,x,y,w,h,n,solid,light})
  }
  for(let i=0;i<4;i++)sample('wings'+i,369,49,25,53)
  sample('hand0',402,268,104,52);sample('hand0',497,251,78,22)
  sample('hand0',123,248,124,135);sample('hand1',465,234,46,53)
  sample('hand2',487,229,35,38);sample('hand3',469,216,43,39)
  // Hands, central bodice and both folded sleeves in the raised-wing portrait.
  sample('flight0',359,309,69,32);sample('flight0',370,361,46,136)
  sample('flight0',290,409,51,85);sample('flight0',442,411,48,83)
  const holes=[[141,270,35,23],[259,264,15,9],[312,272,17,8],[211,183,18,14],[257,33,12,7],[343,44,9,11]].map(([x,y,w,h])=>{
   const rgba=A.flight1.getContext('2d').getImageData(x,y,w,h).data;
   let maxAlpha=0;for(let i=3;i<rgba.length;i+=4)maxAlpha=Math.max(maxAlpha,rgba[i]);
   return {x,y,w,h,maxAlpha}
  });
  for(const [name,x,y] of [
   ['flight1',468,61],['flight0',254,207],['flight0',230,261],['flight0',554,261],
   ['flight2',643,377],['wings0',489,407],['wings1',490,408],['wings1',319,194],
   ['wings2',251,190],['wings3',311,96]
  ]){
   const maxAlpha=A[name].getContext('2d').getImageData(x,y,1,1).data[3]
   holes.push({name,x,y,maxAlpha})
  }
  for(const id of [0,1,2,3])sample('hand'+id,12,165,14,8)
  sample('flight1',438,60,7,9)
  const strokeCounts=Object.fromEntries(Object.entries(studies).map(([k,s])=>[k,[s.guide,s.strokes,s.marks].map(a=>measured(a).lines.length)]))
  const sets=[gestureLines,looseLines,inking].map(s=>measured(s).lines.length)
  const frames=[12.99,14.95,16.51,17.59,18.87,19.89,20.43,21.12,33.7,35.34,60.55,74.8,86.71,149.46,154.02,171.38,190.47].map(x=>x+5);frames.push(.1,1.74,3.23,4.81,5,90.54,91.43,92.82,65.59,66.78,68.41,69.98,70.43,80.63,84.13,87.89,169.19,170.69,172.12,174.48,176.33,178.55,181.5,183.22,185.34)
  // Seek across both faces of the added transitions and the protected sequence.
  for(const f of [1160,4742,5180,5404,5614,6508,7603,8544,8960,10434,10662]){
    frames.push((f-2)/60,f/60,(f+2)/60)
  }
  frames.push(93.15,153,166,167.9)
  // Test delivered frames, rounding sampled times to actual output timestamps.
  for(let i=0;i<frames.length;i++)frames[i]=Math.round(frames[i]*60)/60;
  const records=new Map(),delta=[];
  const sums=async()=>{let out=[];for(let v of frames){if(out.length%6===0)await new Promise(resolve=>setTimeout(resolve,10));stage.renderFrame(v)
   let a=new Uint8Array(W*H*4),h=2166136261;gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,a)
   if(gl.isContextLost()||!a[3])throw Error('WebGL readback failed at '+v+' code '+gl.getError()+' context lost '+gl.isContextLost());
   for(let j=0;j<a.length;j++)h=Math.imul(h^a[j],16777619)
   if(records.has(v)){let before=records.get(v),dif=0,n=0,pk=0,box=[W,H,0,0];for(let j=0;j<a.length;j++){let x=Math.abs(a[j]-before[j]);if(x){let u=(j>>2)%W,v=H-1-Math.floor((j>>2)/W);box=[Math.min(box[0],u),Math.min(box[1],v),Math.max(box[2],u),Math.max(box[3],v)];dif+=x;n++;pk=Math.max(pk,x)}}if(n)delta.push({v,n,pk,box,mae:dif/(W*H*3)})}else records.set(v,a);out.push(h>>>0)}return out}
  let a=await sums();frames.reverse();let b=(await sums()).reverse();frames.reverse()
  const faceData=[];
  for(let i=0;i<115;i++){
   stage.renderFrame((4170+i)/60)
   const pixels=G.getImageData(40,14,426,158).data;
   let s=0;for(let j=1;j<pixels.length;j+=4)s+=pixels[j];
   faceData.push(s/(pixels.length/4))
  }
  return {regions,holes,strokeCounts,delta,headDelta:Math.max(...faceData)-Math.min(...faceData),sets,frames,repeat:a.map((v,i)=>v===b[i])}
 })
 console.log(JSON.stringify(audit))
 if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(audit,null,2))
 assert(audit.regions.every(r=>r.solid===r.n && r.light>0))
 assert(audit.delta.every(d=>d.pk<=1 && d.n<=6)) // permit sub-LSB GPU rasterisation rounding only
 assert(audit.holes.every(r=>r.maxAlpha===0))
 assert(audit.headDelta<.3)
}finally{await b.close()}
