'use strict';
async function init(){
 await loadCels();
 const scenes=[[0,'Countdown'],...chapters.map(([a,b])=>[a+LEAD,b])];
 const stage=window.stage={renderFrame:present,scenes:scenes.map(([t,id])=>({id,t})),rendererInfo:()=>gl.getParameter(gl.RENDERER)};
 if(params.has('mode'))return;
 let a=$('a'),num=0,s=$('selector'),go=$('go'),epoch=0,source=null,playing=false,id=0;
 const audio=new AudioContext({sampleRate:44100});
 const buf=fetch(a.src).then(r=>r.arrayBuffer()).then(b=>audio.decodeAudioData(b));
 scenes.forEach(([v,n],i)=>s.add(new Option(String(i+1).padStart(2,'0')+'  '+n,i)));
 function display(n){
  num=min(END_FRAME-1,max(0,n));present(num/60);$('time').textContent=(num/60).toFixed(3);
  $('slider').value=num;s.value=max(0,indexOf(scenes,num/60))
 }
 function pause(){
  id++;playing=false;
  if(source){source.stop();source.disconnect();source=null}
  go.textContent='Play'
 }
 function seek(n){pause();display(n)}
 function tick(n){
  if(!playing||n!==id)return;
  let current=audio.currentTime-epoch,frameNumber=max(0,floor(current*60));
  if(frameNumber!==num)display(frameNumber);
  if(frameNumber>=END_FRAME){pause();return}
  requestAnimationFrame(()=>tick(n))
 }
 async function toggle(){
  if(playing){pause();return}
  if(num===END_FRAME-1)display(0);
  playing=true;let n=++id;
  go.textContent='Pause';
  await audio.resume();let decoded=await buf;
  if(!playing||n!==id)return;
  let pos=num/60;
  source=audio.createBufferSource();source.buffer=decoded;source.connect(audio.destination);
  epoch=audio.currentTime-pos;
  source.start(epoch+max(LEAD,pos),max(0,pos-LEAD));
  tick(n)
 }
 s.onchange=()=>seek(ceil(60*scenes[s.value][0]-1e-8));
 $('slider').oninput=e=>seek(+e.target.value);$('prev').onclick=()=>seek(num-1);$('next').onclick=()=>seek(num+1);
 go.onclick=view.onclick=toggle;$('fs').onclick=view.requestFullscreen.bind(view);
 document.addEventListener('keydown',e=>{let k=e.key;if(k===' '){e.preventDefault();go.click()}let d={',':-1,'.':1,ArrowRight:60,ArrowLeft:-60}[k];if(d){e.preventDefault();seek(num+d)}});
 stage.clock=()=>({seconds:num/60,playing,songTime:audio.currentTime-epoch-LEAD});
 display(round(60*(+params.get('t')||0)));
 await buf;
 stage.ready=true;
}
init().catch(e=>{console.error(e);document.querySelector('p').innerText='Could not load the movie. Open the standalone player in Chrome, or run node export/server.mjs. '+e.message})
