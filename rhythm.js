'use strict';
// Small finishing passes share the existing drawing's registration and paper texture.
// Build coverage only from original marks. No extra outline at the plate boundary.
const finishingPlates=new Map();
function liftedMarks(key){
 if(finishingPlates.has(key))return finishingPlates.get(key);
 const im=A[key],w=im.width,h=im.height,cv=create(w,h),ctx=cv.getContext('2d');
 const {src,tone,edge,ids}=reservoir(key),data=ctx.createImageData(w,h),v=data.data;
 for(const i of ids){
  const x=i%w,y=floor(i/w),j=i*4;
  const region=(cx,cy,rx,ry)=>1-soft(range(((x-cx)/rx)**2+((y-cy)/ry)**2,.3,1));
  const gain=key==='flight1'?max(region(132,152,152,125),region(628,165,119,135),region(239,418,203,83),region(570,47,97,54)):
    key==='life0'?region(364,416,257,109):0;
  if(gain<=0)continue;
  const ink=key==='life0'?[15,30,106]:[255,250,234];
  for(let ch=0;ch<3;ch++)v[j+ch]=ink[ch];
  v[j+3]=src[j+3]*gain*sat((.18+.78*edge[i]/255+.33*tone[i])*(.8+.2*rand(i+19)));
 }
 ctx.putImageData(data,0,0);finishingPlates.set(key,cv);return cv
}
function wingLift(){
 const strike=61.932943;
 // Move from a pale lay-in to heavier pressure on the stressed syllable.
 const pass=step(59.655,61.71),early=step(59.655,61.932943);
 drawPlate('flight1',341,42,1230,820,mix(pass,early,soft(range(pass,.45,.93))),B);
 const rise=step(strike-.064,strike+.133),cool=E(strike+.148,strike+.523);
 alpha(.98*rise*(1-cool),()=>G.drawImage(liftedMarks('flight1'),341,42,1230,820));
}
function flightRings(){
 const rise=E(61.823,62.127),fade=E(62.127,62.557);
 const hold=1-.63*E(61.4,61.85);
 for(let i=0;i<11;i++){
  let r=(t-59.19)*282-i*103+rise*390;
  if(r>0)alpha(sat(1-r/1150)*(hold+.57*rise),()=>ring(960,510,r,i%3===0?5:1.4,P))
 }
 // Leave the tips in clean negative space when the wings are fully visible.
 for(let side of [-1,1])for(let j=0;j<6;j++){
  const q=out((t-61.883-j*.013)/.405);
  alpha(.83*q*(1-fade),()=>pen(u=>{
   const v=q*(.2+.8*u);
   return [960+side*(485+580*v),548+42*j-420*v-78*sin(v*2.4+j*.17)]
  },44,j===2?9:3,P,j+41));
 }
}
function atlasFinish(index,x){
 if(index===0){
  alpha(.82*E(76.9,77.174),()=>G.drawImage(liftedMarks('life0'),x,159,1122,748));
  return
 }
 if(index===1){
  at(x,159,0,()=>{
   G.scale(1122/A.life1.width,748/A.life1.height);
   fruitSeeds.forEach(([a,b,r,angle],j)=>{
    const lag=(Math.hypot(a-362,b-261)-71)*.00168+.016*rand(j);
    const u=range(t,80.555+lag,80.824+lag);
    if(u>0)alpha(.93*sin(u*PI),()=>{
     at(a,b,angle,()=>{
      pen(f=>[(f-.5)*3,(f-.5)*1.42*r],12,5,P,j+4);
      dot(-1.3,-.34*r,2.3,P)
     })
    })
   });
  });return
 }
 if(index===2){
  const u=E(84.18,84.36);
  if(u)at(x,159,0,()=>{
   G.scale(1122/A.life3.width,748/A.life3.height);
   alpha(.89*u,()=>{dot(450.5,168,2.6,P);dot(526,135,2,P)})
  });
 }
}
function loopSeam(x,y,r,p){
 if(p<=0)return;
 alpha(p,()=>{
   bow(x,y,r,PI-.13,PI+.13,19,N,21);
   for(let i=-3;i<=3;i++)pen(z=>[x-r+(z-.5)*(26-abs(i)*3.6),y+i*5+7-14*z],9,2.2,N,17+i);
 });
}
function foldEcho(x,y,r,gain){
 alpha(gain,()=>{
   pen(p=>[x+.54*sin(4*p),y+r-37+p*70],24,4.6,'#b1abb1',9);
   pen(p=>[x+3+.5*sin(4*p),y+r-35+p*65],24,3.7,'#fffefa',8);
   bow(x,y,r,PI*.5-.122,PI*.5+.12,4,'#c9c2bd',12)
 });
}
