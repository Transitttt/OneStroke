'use strict';
// Registered paper cels. Estimate fractional coverage only on the
// outside slope of a contour. Never key the light parts of the figure.
function cleanPlateEdge(id,v,w,h){
 const solo=id==='flight1';
 const n=w*h,ink=new Float32Array(n),distance=new Uint8Array(n);
 const original=solo?v.slice():null;
 const d=[1,-1,w,-w,w+1,w-1,1-w,-w-1];
 // The last few pixels between fingers and pencil are closed off by
 // the one-pixel barrier. Keep the actual pointed openings registered.
 const openings={
  hand0:'M596 275 L602.8 276.5 L606.3 289 Z',
  hand1:'M597.3 225 L602.3 226 L605 234.2 Z',
  hand2:'M546 259 L569.5 268 L576.4 282 L583 292 L579 294 Q574 287 566.5 284 L561 271 Z M546 220 L561 224 L557 227 Z',
  hand3:'M574.5 205.2 L597 205.2 L606 210 L601 214 L596 212 Z M539 228 L564 233.3 L564 241.2 Z'
 };
 if(openings[id]){
  const m=create(w,h).getContext('2d');
  m.fill(new Path2D(openings[id]));
  const gap=m.getImageData(0,0,w,h).data;
  for(let j=3;j<v.length;j+=4)if(gap[j]>106&&v[j-2]>172)v[j]=0
 }
 distance.fill(255);
 for(let i=0;i<n;i++){
  const x=i%w+.5,y=floor(i/w)+.5,j=4*i;
  // A broken arc in the original paper scan seals a pocket at the lips.
  // Follow the face, preserving the upturned chin.
  if(solo&&x>459&&x<477&&y>48&&y<73){
   const border=y<56?459.2+.52*(y-48):y<64?463.7:463.7+.33*(y-64);
   if(x>border+.7)v[j+3]=0
  }
  if(!v[j+3])distance[i]=0;
  else if(id==='flight0'&&y<1)distance[i]=1;
  ink[i]=255-min(v[j],v[j+1]);
 }
 // Narrow bands are grown in order, without propagating through a dark ridge.
 for(let ring=1;ring<=3;ring++){
  for(let i=w+1;i<n-w-1;i++){
   if(distance[i]!==255||i%w<3&&id.startsWith('hand')&&i>=130*w)continue;
   for(let off of d){
    const k=i+off;
    if(distance[k]===ring-1 && (ring===1 || ink[k]<38 && ink[i]+4>=ink[k])){
     distance[i]=ring;break
    }
   }
  }
 }
 for(let i=0;i<n;i++){
  if(!distance[i]||distance[i]===255)continue;
  let j=i*4,peak=ink[i];
  for(let off of d)peak=max(peak,ink[i+off]||0);
  const a=cubic(range(ink[i],15,max(122,peak*.88)));
  // Subtract the scanned paper before compositing with the cobalt background.
  if(a<.998){
   let gain=1/max(.1,.84*a+.16);
   v[j]=max(20,255-(255-v[j])*gain);
   v[j+1]=max(36,255-(255-v[j+1])*gain);
   v[j+2]=max(130,234-(234-v[j+2])*gain);
   v[j+3]=255*a
  }
 }
 if(solo)registerEdges(v,w,h,original);
 quietRim(v,w,h);
}

// Project a few small holdouts onto the scan. One path describes the
// centre of the drawn line. Antialias the coverage at 6x before reducing.
function registerEdges(v,w,h,original){
 function edge(box,path,exterior,radius=1.55){
  const [x,y,a,b]=box,s=6,canvas=create(a*s,b*s),ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.scale(s,s);ctx.translate(-x,-y);
  ctx.lineWidth=radius*2;ctx.lineJoin='round';
  ctx.strokeStyle='red';ctx.stroke(new Path2D(path));
  ctx.fillStyle='blue';ctx.fill(new Path2D(path+exterior+' Z'));
  const bytes=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  for(let j=0;j<b;j++)for(let i=0;i<a;i++){
   let ix=((j+y)*w+x+i)*4,coverage=0,blank=0;
   for(let dy=0;dy<s;dy++)for(let dx=0;dx<s;dx++){
    const k=4*((j*s+dy)*canvas.width+i*s+dx);
    coverage+=bytes[k+3];blank+=bytes[k+2]*bytes[k+3]/255;
   }
   if(coverage){
    const keep=1-coverage/(s*s*255),rest=(coverage-blank)/(s*s*255);
    const old=keep*v[ix+3]/255,amount=old+rest;
    if(amount>0)for(let k=0;k<3;k++)v[ix+k]=(old*v[ix+k]+rest*original[ix+k])/amount;
    v[ix+3]=amount*255;
   }
  }
 }
 edge([447,32,28,55],'M446 32 Q456 39 459.5 48 C461.6 51 460 53.1 463.25 56 Q463.9 57.6 463.3 60 L463.7 62.1 L462.85 63.35 Q465 65.4 465.1 69 C465.6 72.4 470 74.45 463.6 76.9 Q453.7 81.25 453.35 86.5',' L477 87 L477 30',2.2);
 // The two uppermost wisps, the fine point of the horn and its underside.
 edge([315,10,60,23],'M315.5 23.85 Q324 13 345 16.4 Q361.5 18.4 372.4 31.75',' L374 3 H316');
 edge([316,18,41,16],'M316 23.5 Q332 12.7 347 25 Q354 30 355.5 34.2',' L341 32 L317 28');
 edge([360,4,46,24],'M362.2 14.9 C370.7 2.5 395 9.2 404.6 26.1',' L406 3 H360',1.1);
 edge([360,9,44,19],'M362.2 14.9 C373.2 5.6 393 10.6 402.65 26.9',' L387 25 L375 21 L357 16',1.1);
 // The two small spines, and the paper below the rearmost spine.
 edge([90,188,83,36],'M90 218 Q99.5 207 115.5 199.35 Q106.4 209 101 216.2 Q109 210 118 206 Q131.5 190 171 192.8',' V188 H90',1.25);
 edge([145,192,29,13],'M171 192.8 Q159 194 150.2 201 Q159 199.4 166 201.1 L174 198.4',' V195 L171 194',1);
 edge([191,196,47,22],'M191 198.7 C204 201.9 215 198 221.5 210 Q231.9 210 235.5 216',' L234 193 H191',1.45);
}
// Average along a contour instead of defocusing the whole artwork. All
// sampling here is in associated colour; transparent areas have no white RGB.
function quietRim(v,w,h){
 const src=v.slice(),a=new Float32Array(w*h);
 for(let i=0;i<w*h;i++)a[i]=src[i*4+3]/255;
 for(let y=3;y<h-3;y++)for(let x=3,i=y*w+x;x<w-3;x++,i++){
  if(!a[i]||a[i]===1&&a[i-w-1]*a[i-w]*a[i-w+1]*a[i-1]*a[i+1]*a[i+w-1]*a[i+w]*a[i+w+1]===1)continue;
  let dx=0,dy=0;
  for(let l=-2;l<=2;l++)for(let k=-2;k<=2;k++){
   const f=a[i+k+l*w]/(1+k*k+l*l);dx+=f*k;dy+=f*l
  }
  const norm=Math.hypot(dx,dy);if(norm<.3)continue;
  dx/=norm;dy/=norm;
  let sum=0,coverage=0,r=0,g=0,b=0;
  for(let l=-2;l<=2;l++)for(let k=-2;k<=2;k++){
   const wt=Math.exp(-.42*(k*k+l*l)-2.55*(dx*k+dy*l)**2),j=i+k+l*w;
   const amt=wt*a[j];
   sum+=wt;coverage+=amt;r+=amt*src[j*4];g+=amt*src[j*4+1];b+=amt*src[j*4+2]
  }
  v[i*4+3]=255*coverage/sum;v[i*4]=r/coverage;v[i*4+1]=g/coverage;v[i*4+2]=b/coverage
 }
}
