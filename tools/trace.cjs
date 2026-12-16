// Extract short pencil trajectories from the registered native cels. Run from OneStroke/.
const {chromium}=require('playwright-core'),fs=require('node:fs');
async function trace(key){
 const im=A[key],w=key==='reach'?1114:im.width,h=im.height,Z=w*h;
 const src=im.getContext('2d').getImageData(0,0,w,h).data;
 const pixels=()=>new Float32Array(Z), raw=pixels(), occupied=new Uint8Array(Z);
 const isPortrait=key==='reach',flying=key.startsWith('flight')||key==='wings0'||key.startsWith('faces')||key==='hand0';
 for(let i=0;i<Z;i++) raw[i]=src[4*i+3]*(1-src[4*i+1]/255);
 // Smooth with Pascal kernels at two physical scales; interpolate at subpixel pen positions.
 function sample(buf,x,y){
  let u=x|0,v=y|0,j=v*w+u,a=x-u,b=y-v;
  return (buf[j]*(1-a)+buf[j+1]*a)*(1-b)+(buf[j+w]*(1-a)+buf[j+w+1]*a)*b
 }
 function blur(buf,cycles){
  let a=buf.slice(),b=pixels();
  for(let pass=0;pass<cycles;pass++){
   for(let y=0;y<h;y++)for(let x=0,i=y*w;x<w;x++,i++)
    b[i]=(a[max(i-x,i-2)]+a[min(i+w-1-x,i+2)]+4*(a[max(i-x,i-1)]+a[min(i+w-1-x,i+1)])+6*a[i])/16
   for(let y=0;y<h;y++)for(let x=0,i=y*w;x<w;x++,i++)
    a[i]=(b[y<2?x:i-2*w]+b[y>=h-2?Z-w+x:i+2*w]+4*(b[y===0?x:i-w]+b[y===h-1?Z-w+x:i+w])+6*b[i])/16
  }return a
 }
 const finished=[];
 function pass(coarse){
  const smooth=blur(raw,coarse?4:1),grain=blur(smooth,coarse?10:3);
  let U=pixels(),V=pixels(),R=pixels(),W0=pixels(),picks=[];
  // Tensor field keeps the pen tangent to both sides of a narrow stroke.
  for(let y=2;y<h-2;y++)for(let x=2,i=y*w+x;x<w-2;x++,i++){
   let dx=(smooth[i+1]-smooth[i-1])*.5,dy=(smooth[i+w]-smooth[i-w])*.5;
   U[i]=dx*dx-dy*dy;V[i]=2*dx*dy;W0[i]=dx*dx+dy*dy;
   R[i]=.72*sqrt(W0[i])+max(0,smooth[i]-grain[i])*.79;
  }
  U=blur(U,coarse?6:2);V=blur(V,coarse?6:2);W0=blur(W0,coarse?6:2)
  const scale=coarse?2:1;
  for(let y=3;y<h-3;y++)for(let x=3,i=y*w+x;x<w-3;x++,i++){
   if(isPortrait&&((y<40&&x>490)||(x>732&&y<461)||(x>780&&y>690&&x>y+164)||(x>747&&x<935&&y<510)))R[i]=0;
   let amp=Math.hypot(U[i],V[i]),c=amp/(W0[i]+.001);
   R[i]*=sat((c-.075)*1.37);
   if(R[i]>(coarse?4:6.4))picks.push(i)
  }
  picks.sort((a,b)=>R[b]-R[a]);
  const step=coarse?2.15:1.52;
  function follow(x,y,vx,vy){
   let path=[];
   for(let j=0;j<(coarse?170:66);j++){
    let a=.5*Math.atan2(sample(V,x,y),sample(U,x,y)),tx=-sin(a),ty=cos(a);
    if(tx*vx+ty*vy<0){tx=-tx;ty=-ty}
    if(tx*vx+ty*vy<.60)break;
    vx=tx*.75+vx*.25;vy=ty*.75+vy*.25;
    let u=x+step*vx,v=y+step*vy;
    if(u<4||v<4||u>w-5||v>h-5)break;
    let best=0,q=0;
    for(let k=-3;k<=3;k++){
     const z=k*(coarse?.46:.36);
     let rating=sample(R,u-z*ty,v+z*tx)*(1-.038*k*k);
     if(rating>best){best=rating;q=z}
    }
    x=u-q*ty;y=v+q*tx;
    if(best<(coarse?2.4:4.1)||occupied[round(y)*w+round(x)])break;
    if(j>8&&Math.hypot(x-path[0][0],y-path[0][1])<step*1.15)break;
    path.push([x,y,best])
   }
   return path
  }
  const maxLines=coarse?(flying?260:isPortrait?370:160):(flying?930:isPortrait?1030:490);
  let count=0;
  for(let i of picks){
   if(occupied[i])continue;
   let x=i%w,y=floor(i/w),a=.5*Math.atan2(V[i],U[i]),nx=cos(a),ny=sin(a);
   if(R[i]<max(sample(R,x+nx,y+ny),sample(R,x-nx,y-ny)))continue;
   let left=follow(x,y,-ny,nx),right=follow(x,y,ny,-nx);
   let line=left.reverse().concat([[x,y,R[i]]],right);
   if(line.length<(coarse?8:6))continue;
   let strength=line.reduce((s,p)=>s+p[2],0)/line.length;
   if(strength<(coarse?4.1:6.0))continue;
   let gap=coarse?(flying?3.05:isPortrait?4.6:4.05):(flying?2.08:isPortrait?2.95:2.65);
   for(let [xx,yy] of line){
    for(let j=max(0,ceil(yy-gap));j<=min(h-1,floor(yy+gap));j++)
     for(let k=max(0,ceil(xx-gap));k<=min(w-1,floor(xx+gap));k++)
      if((xx-k)**2+(yy-j)**2<=gap**2)occupied[j*w+k]=1
   }
   // Keep the turn of short lashes and whiskers while relaxing pixel-grid chatter.
   let points=[coarse?1:0,round(min(40,strength))];
   for(let j=0;j<line.length;j++){
    if(j%2===1&&j!==line.length-1)continue;
    for(let k=0;k<2;k++){
     let val=(line[max(0,j-1)][k]+2*line[j][k]+line[min(line.length-1,j+1)][k])*.25;
     points.push(round(val*4))
    }
   }
   finished.push(points);
   if(++count>=maxLines)break
  }
 }
 // A very light third pass follows the grain of the actual paper drawing.
 // The field gives direction only. Stroke spacing, length and taper vary,
 // and the tip lifts before crossing the edge of an inked region.
 function hatch(){
  const smooth=blur(raw,1),mask=blur(raw,5);
  let U=pixels(),V=pixels(),J=pixels();
  for(let y=2;y<h-2;y++)for(let i=y*w+2;i<(y+1)*w-2;i++){
   let dx=smooth[i+1]-smooth[i-1],dy=smooth[i+w]-smooth[i-w];
   U[i]=dx*dx-dy*dy;V[i]=2*dx*dy;J[i]=dx*dx+dy*dy;
  }
  U=blur(U,8);V=blur(V,8);J=blur(J,8)
  const used=new Uint8Array(Z),count=flying?2040:isPortrait?2100:key==='life3'?1460:800;
  let drawn=0;
  for(let s=0;s<count*92&&drawn<count;s++){
   let x=round(7+(w-14)*rand(s*42.18+20)),y=round(7+(h-14)*rand(s*42.18+12));
   const i=y*w+x,tone=mask[i];
   if(tone<35+rand(s+424)*85||used[i]||Math.hypot(U[i],V[i])<.38*(J[i]+1))continue;
   let a=.5*Math.atan2(V[i],U[i]),vx=-sin(a),vy=cos(a);
   const pen=[2,round(4+21*sat(tone/175))],cap=5+round(rand(s+333)*(isPortrait?17:11));
   for(let j=0;j<=cap;j++){
    if(x<4||y<4||x>w-5||y>h-5||sample(mask,x,y)<tone*.34||used[w*round(y)+round(x)])break;
    pen.push(round(x*4),round(y*4));
    let angle=.5*Math.atan2(sample(V,x,y),sample(U,x,y)),tx=-sin(angle),ty=cos(angle);
    if(tx*vx+ty*vy<0){tx=-tx;ty=-ty}
    if(tx*vx+ty*vy<.48)break;
    vx=vx*.55+tx*.45;vy=vy*.55+ty*.45;
    x+=2.07*vx;y+=2.07*vy
   }
   if(pen.length<14)continue;
   for(let k=2;k<pen.length;k+=2){
    let pos=round(pen[k]/4)+w*round(pen[k+1]/4);
    for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++)if(dx*dx+dy*dy<=5)used[pos+dx+dy*w]=1
   }
   finished.push(pen);drawn++
  }
 }
 pass(true);pass(false);hatch();return finished;
}
;(async()=>{
 const {startServer}=await import('../export/server.mjs')
 const {server,port}=await startServer({port:5762})
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-gpu','--ignore-gpu-blocklist']})
 try{
 const p=await b.newPage();p.on('pageerror',console.error)
 await p.goto('http://127.0.0.1:'+port+'/?mode=export&w=960');
 await p.waitForFunction(()=>window.stage)
 if(process.argv.includes('--male')){
   const paths=await p.evaluate(trace,'facesM');
   fs.writeFileSync('malelines.js','fibres.facesM='+JSON.stringify(paths)+';');
   console.log('male strokes',paths.length);return
 }
 if(process.argv.includes('--paper')){
  let out='// White-paper studies from the registered cels. Generated by tools/trace.cjs --paper.\n'
  for(const key of ['faces0','faces2','faces3','flight2','hand0']){
   const paths=await p.evaluate(trace,key)
   console.log(key,paths.length,[0,1,2].map(n=>paths.filter(x=>x[0]===n).length))
   out+='fibres.'+key+'='+JSON.stringify(paths)+';\n'
  }
  fs.writeFileSync('paperlines.js',out)
  return
 }
 if(process.argv.includes('--flight')){
  let out='// Generated with node tools/trace.cjs --flight, quarter pixels.\n';
  for(const key of ['flight1','flight0','wings0']){
   const paths=await p.evaluate(trace,key);
   console.log(key,paths.length,[0,1,2].map(n=>paths.filter(x=>x[0]===n).length));
   out+='fibres.'+key+'='+JSON.stringify(paths)+';\n';
  }
  fs.writeFileSync('plumes.js',out);
  return
 }
 let data={}
 for(let name of ['life0','life1','life3','reach']){
  const strokes=await p.evaluate(trace,name)
  console.log(name,strokes.length,strokes.filter(s=>s[0]===1).length,'contours')
  data[name]=strokes
 }
 fs.writeFileSync('fibres.js','// Generated by tools/trace.cjs from the original eight-plate project. XY in quarter pixels.\nconst fibres='+JSON.stringify(data)+';\n')
 }finally{await b.close();server.close()}
})()
