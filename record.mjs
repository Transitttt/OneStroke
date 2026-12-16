// Fast headless 60p export. Keep graphics on the GPU between WebGL2 and H.264.
import {createRequire} from 'node:module';
import {soundtrack} from './sync.mjs';
import fs from 'node:fs';
import {startServer} from './export/server.mjs';
import {spawnSync} from 'node:child_process';
const {chromium}=createRequire(import.meta.url)('playwright-core');
const [w='1920',a='0',b='13015',prefix='print',mbps='9']=process.argv.slice(2);
const width=Number(w),height=width*9/16,from=Number(a),end=Number(b),base=prefix+'.h264';
if(!Number.isInteger(from)||!Number.isInteger(end)||end<=from||from<0||end>13015||![960,1280,1920,3840].includes(width))throw Error('usage: node record.mjs [1920|3840] [from] [end_exclusive] [prefix] [Mbps]');
const serial=process.env.SERIAL==='1', joinsOnly=process.argv.includes('--joins');
const {server,port}=await startServer({port:5731});
const browser=await chromium.launch({channel:process.env.CHANNEL||'chrome',headless:true,args:[...(serial?['--disable-accelerated-2d-canvas','--disable-gpu-rasterization']:[]),'--ignore-gpu-blocklist','--enable-gpu','--use-angle=d3d11','--force_high_performance_gpu','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']});
try{
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 page.on('pageerror',e=>console.error(e));page.on('console',m=>{if(!m.text().includes('ReadPixels'))console.log(m.text().slice(0,450))});
 await page.goto('http://127.0.0.1:'+port+'/?mode=export&direct=1&w='+width+'&h='+height+(serial?'&exact=1':''));
 await page.waitForFunction(()=>!!window.stage?.renderFrame,null,{timeout:60000});
 const blocks=joinsOnly?await page.evaluate(()=>{
   const selected=new Set();
   function include(a,b){
     for(let i=Math.floor(a/120)*120;i<b;i+=120)selected.add(i)
   }
   for(const [i,before,after] of joins)include(i-before,i+after);
   include(5404,5614);
   const result=[...selected].sort((a,b)=>a-b);
   if(result.some(n=>n>=9120&&n<10080))throw Error('Protected execution section');
   return result
 }):null;
 if(blocks){
   if(width!==1920||from!==0||end!==13015)throw Error('Target 1920 0 13015');
   fs.writeFileSync(prefix+'.json',JSON.stringify(blocks));
   console.log(blocks.length,'groups /',blocks.length*120,'frames')
 }
 const f=fs.openSync(base,'w');
 await page.exposeFunction('chunks',s=>fs.writeSync(f,Buffer.from(s,'base64')));
 console.log(await page.evaluate(async ({width,height,from,end,bitrate,blocks})=>{
 if(blocks)end=blocks.length*120;
 const c=document.getElementById('view'),g=c.getContext('webgl2');
 console.log(stage.rendererInfo(),stage.scenes.length);
 if(stage.scenes.some(s=>s.id.startsWith('todo-')))throw Error('Missing shot');
 const cfg={codec:width===3840?'avc1.640034':'avc1.64002a',width,height,framerate:60,bitrate,bitrateMode:'variable',latencyMode:'quality',avc:{format:'annexb'},hardwareAcceleration:'prefer-hardware'};
 if(!(await VideoEncoder.isConfigSupported(cfg)).supported){cfg.hardwareAcceleration='no-preference';console.log('fallback')}
 let fail=null,frames=0,parts=[],length=0,tail=Promise.resolve(),t=performance.now();
 function flushChunks(){
   const batch=new Uint8Array(length);
   let o=0;for(const p of parts){batch.set(p,o);o+=p.length}
   parts=[];length=0;
   let b='';for(let i=0;i<o;i+=16384)b+=String.fromCharCode(...batch.subarray(i,i+16384));
   tail=tail.then(()=>chunks(btoa(b)));
 }
 const enc=new VideoEncoder({error:e=>fail=e,output(chunk){
   const p=new Uint8Array(chunk.byteLength);chunk.copyTo(p);
   parts.push(p);length+=p.length;frames++;if(length>1048576)flushChunks()
 }});
 enc.configure(cfg);
 const sleep=()=>new Promise(r=>setTimeout(r,3));
 for(let i=from;i<end;i++){
    while(!fail&&enc.encodeQueueSize>6)await sleep();
    if(fail)throw fail;
    if(g.isContextLost())throw Error('device lost');
    stage.renderFrame((blocks?blocks[Math.floor(i/120)]+i%120:i)/60);
    const frame=new VideoFrame(c,{timestamp:Math.round((i-from)*1e6/60),duration:Math.round(1e6/60)});
    enc.encode(frame,{keyFrame:(i-from)%120===0});frame.close();
    if((i+1-from)%300===0){console.log((i+1)+' / '+end+'  '+((i+1-from)*1000/(performance.now()-t)).toFixed(2)+' fps');await tail}
 }
 await enc.flush();enc.close();flushChunks();await tail;
 if(frames!==end-from)throw Error('Frame count '+frames+' instead of '+(end-from));
 return [frames,(performance.now()-t)/1000]
 },{width,height,from,end,bitrate:Number(mbps)*1e6,blocks}));fs.closeSync(f);
 if(!joinsOnly){
 const full=from===0&&end===13015;
 const audio=full?soundtrack():
 ['-i','song.mp3','-af','adelay=5000:all=1,atrim=start='+from/60+':end='+end/60+',asetpts=PTS-STARTPTS','-map','0:v','-map','1:a','-c:a','aac','-b:a','320k'];
 if(spawnSync('ffmpeg',['-v','error','-y','-fflags','+genpts','-r','60','-f','h264','-i',base,...audio,'-c:v','copy','-bsf:v','h264_metadata=level='+(width===3840?'5.2':'4.2'),'-video_track_timescale','60000','-metadata','title=GPT — world.execute(me); / One Stroke Each • Pencil & Wash','-metadata','artist=Mili','-metadata','comment=mv_start='+(from/60-5)+' ; Unofficial fan work. AI-generated art and code. Music timing based on Nyankomint v4.','-movie_timescale','8820000','-movflags','+faststart',prefix+'.mp4'],{stdio:'inherit'}).status)throw Error('mux')

 }
}finally{await browser.close();server.close()}
