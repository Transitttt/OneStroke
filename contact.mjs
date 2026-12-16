import {startServer} from './export/server.mjs'
import {createRequire} from 'module'
import fs from 'fs'
const {chromium}=createRequire(import.meta.url)('playwright-core')
const [w='480',n='3',path='qa/check',arg]=process.argv.slice(2),width=+w,h=width*9/16,cols=+n,times=arg.split(',').map(Number);
const {server,url}=await startServer();
const b=await chromium.launch({channel:'chrome',headless:true,args:['--ignore-gpu-blocklist','--enable-gpu','--use-angle=d3d11']})
try{
 const p=await b.newPage();p.on('pageerror',console.error);p.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 await p.goto(url+'?mode=export&w='+width*2)
 await p.waitForFunction(()=>window.stage!=null,null,{timeout:14000})
 let str=await p.evaluate(({width,h,cols,times})=>{
 const c=document.createElement('canvas');c.width=cols*(width+4);c.height=(h+24)*Math.ceil(times.length/cols);const g=c.getContext('2d')
 g.fillStyle='#252628';g.fillRect(0,0,c.width,c.height);
 times.forEach((v,i)=>{stage.renderFrame(v);let x=i%cols*(width+4),y=Math.floor(i/cols)*(h+24);g.drawImage(view,x,y,width,h);g.font='15px monospace';g.fillStyle='white';g.fillText(v.toFixed(3),x+2,y+h+17)})
 return c.toDataURL('image/jpeg',.89).split(',')[1]
 },{width,h,cols,times});fs.writeFileSync(path+'.jpg',Buffer.from(str,'base64'))
}finally{await b.close();server.close()}
