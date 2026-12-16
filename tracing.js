'use strict';
// Pencil study. No accumulation between frames. All nib positions, lift points
// and pressure variations are functions of the plate and the absolute clock.
const tracedPlates=new Map();
function prepareStudy(key){
 if(tracedPlates.has(key))return tracedPlates.get(key);
 const plan=studyPlans[key],portrait=key==='reach',strokes=[];
 const easeDistance=v=>.73*v+.27*cubic(v);
 function add(points,width,start,duration,kind,force){
  const st={points,width,start,duration,kind,force};
  st.complete=ribbon(st,1);
  strokes.push(st)
 }
 function lay(set,from,to,width,kind,weight){
  const m=measured(set);
  m.lines.forEach(({points,d,start},j)=>{
   add(points,width*(.88+.23*rand(j+39)),mix(from,to,start/m.duration),(to-from)*d/m.duration,kind,weight*(.88+.18*rand(72+j)))
  })
 }
 // Keep the construction soft enough to lift cleanly under the final contour.
 lay(plan.guides,0,portrait?.15:.12,portrait?.91:.67,'guide',.33);
 if(portrait)lay(looseLines,.105,.265,.85,'draft',.306);
 lay(plan.contours,portrait?.158:.067,portrait?.487:.432,portrait?.982:.73,'edge',.50);
 if(plan.accents)lay(plan.accents,.32,.479,.64,'edge',.41);
 // Return briefly to the rims of the irises. Leave a speck of untouched
 // paper at each catchlight while the surrounding darks are hatched.
 const eyeFleck=(cx,cy,rx,ry,tilt,arrival)=>{
  for(let i=-6;i<=6;i++){
   const u=i/6.5,p=[];
   let v=Math.sqrt(1-u*u);
   for(let j=0;j<=14;j++){
    let z=j/14,dx=u*rx,dy=ry*v*(z*2-1);
    let leave=soft((Math.hypot(dx+.35*rx,dy+.24*ry)-.23*rx)/(.28*rx));
    p.push([cx+dx*cos(tilt)-dy*sin(tilt),cy+dx*sin(tilt)+dy*cos(tilt),leave*pow(sin(PI*z),.47)*(.9+.12*rand(j+i))])
   }
   add(p,.91,arrival+.0021*(i+6),.006,'trace',.54)
  }
 };
 if(key==='life3'){
  eyeFleck(453,172,7,12,-.71,.151);
  eyeFleck(529,138,5,10,-.52,.189)
 }
 if(key==='faces2'){
  eyeFleck(436,261,6,11,.15,.134);eyeFleck(501,298,4,9,.38,.159)
 }
 if(key==='faces3'){
  eyeFleck(433,234,6,9,.2,.137);eyeFleck(511,277,4,7,.32,.165)
 }
 if(portrait)eyeFleck(565,399,5,9,.28,.222);
 // Build a second, finer pass from the paths of individual original marks.
 // Landmarks arrange the marks into local groups. A hand returns to a
 // completed edge to hatch the shadow; it never wipes across the paper.
 let order=[[],[],[]];
 fibres[key].forEach((line,j)=>{
  let [coarse,strength]=line,k=2+2*floor((line.length-2)/4),x=.25*line[k],y=.25*line[k+1];
  let target=0,dist=1e9;
  for(let [cx,cy,rx,ry,when] of plan.anchors){
   let r=((x-cx)/rx)**2+((y-cy)/ry)**2;
   if(r<dist){dist=r;target=when+.04*(x-cx)/rx+.046*(y-cy)/ry}
  }
  let rank=target+.037*(rand(j+20)-.5);
  order[coarse].push([rank,line,j])
 });
 for(let group of [1,0,2]){
  let paths=order[group].sort((a,b)=>a[0]-b[0]);
  const from=group===1?(portrait?.19:.109):group===0?(portrait?.264:.192):(portrait?.323:.264),to=group===1?.475:group===0?.524:.586;
  paths.forEach(([rank,line,j],i)=>{
   const coarse=group===1,strength=line[1],ps=[];
   let n=(line.length-2)/2;
   for(let q=0;q<n;q++){
    let h=q/(n-1),r=j*76+q;
    let taper=.11+.89*pow(sin(h*PI),.48),pressure=taper*(.69+.28*rand(r)+.15*sin(h*8+j));
    ps.push([line[q*2+2]*.25+(rand(r+75)-.5)*.41,line[q*2+3]*.25+(rand(r+17)-.5)*.41,pressure])
   }
   let power=sat((strength-3)/20),width=(portrait?1.19:1)*(coarse?.64:group===2?.405:.49)*(.76+.57*power+.15*rand(j));
   let duration=(portrait?.0052:.012)+min(.023,n*(portrait?.00026:.00055));
   add(ps,width,mix(from,to,i/paths.length),duration,coarse?'trace':'tooth',
    (coarse?.53:group===2?.292:.406)*(.61+.38*power)*(.86+.24*rand(j+9)))
  })
 }
 strokes.sort((a,b)=>a.start-b.start);
 const pack={strokes,easeDistance};
 tracedPlates.set(key,pack);
 return pack
}
function underdrawing(key,p,onBlue=false){
 const {strokes,easeDistance}=prepareStudy(key);
 const portrait=key==='reach';
 const pressure={
  guide:1-soft(range(p,.145,portrait?.345:.32)),
  draft:1-soft(range(p,.257,.468)),
  edge:1-soft(range(p,.47,.729)),
  trace:1-soft(range(p,.548,.814)),
  tooth:1-soft(range(p,.582,.868))
 };
 const blue=onBlue?{guide:'#a7c8ff',draft:'#a9bef6',edge:'#dbe9ff',trace:'#e8f0ff',tooth:'#b6cbff'}:{guide:'#6270a1',draft:'#525d98',edge:'#273883',trace:'#202e77',tooth:'#3b458d'};
 const opacity=G.globalAlpha;
 for(let st of strokes){
  if(st.start>=p)break;
  const weight=st.kind==='edge'?1.03:st.kind==='tooth'?1.64:1.42;
  let a=pressure[st.kind]*st.force*(onBlue?weight:1);
  if(a<.002)continue;
  let u=min(1,(p-st.start)/st.duration);
  G.globalAlpha=opacity*a*min(1,u*5);
  G.fillStyle=blue[st.kind];
  G.fill(u>=1?st.complete:ribbon(st,easeDistance(u)))
 }
 G.globalAlpha=opacity
}
// Partial strokes of original pigment arrive just ahead of the continuous fade.
// Build this transparent layer once per cel. It lifts out at full density.
const graphiteShadows=new Map();
function earlyWash(key){
 if(graphiteShadows.has(key))return graphiteShadows.get(key);
 const {w,h,at,edge,src,ids,tone}=reservoir(key);
 let im=create(w,h),ctx=im.getContext('2d'),pixels=ctx.createImageData(w,h),v=pixels.data;
 for(let i of ids){
  const j=4*i;
  v[j]=src[j];v[j+1]=src[j+1];v[j+2]=src[j+2];
  let c=.82*edge[i]/255+.65*(1-at[i])*sqrt(tone[i]);
  v[j+3]=src[j+3]*sat(c)
 }
 ctx.putImageData(pixels,0,0);graphiteShadows.set(key,im);return im;
}
// Let the final artwork emerge through the registration drawing. A soft,
// even base carries the whole pose, then shadows, then lifted highlights.
function traceStudy(key,x,y,w,h,p){
 const portrait=key==='reach',im=A[key];
 if(p<=0)return;
 if(p<.984){
  if(!portrait&&!key.startsWith('faces'))alpha(soft(range(p,.24,.51)),()=>whiteInk(key,x,y,w,h,P));
  if(p<.868)at(x,y,0,()=>{G.scale(w/im.width,h/im.height);underdrawing(key,p)});
  let wash=.29*soft(range(p,.445,.648))*(1-soft(range(p,.648,.93)));
  if(wash>.001)alpha(wash,()=>G.drawImage(earlyWash(key),x,y,w,h));
  const film=soft(range(p,.484,.958));
  if(film>0){
   // Keep the pale and dark passes registered to the same native pixels.
   // The light pass precedes full density by a fraction of a beat.
   alpha(film,()=>cel(key,x,y,w,h));
  }
 }else cel(key,x,y,w,h);
 if(portrait){
  if(p>.718)finishDrawing(x,p);
 }else if(p>.76){
  at(x,y,0,()=>{G.scale(w/im.width,h/im.height);alpha(soft(range(p,.76,.967)),()=>accents(key))})
 }
}
