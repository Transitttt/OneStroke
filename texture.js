'use strict';
// Reconstruct the printed plates on the output grid. The underlying ink and the
// alpha channel are filtered together at the cut edge. Restrict ringing locally.
const fineCache=new Map(),smallCache=new Map();
function halfSize(key,im){
 if(smallCache.has(key))return smallCache.get(key);
 let a=create(ceil(im.width*.5),ceil(im.height*.5)),c=a.getContext('2d',{willReadFrequently:true});
 c.imageSmoothingQuality='high';c.drawImage(im,0,0,a.width,a.height);smallCache.set(key,a);return a;
}
function finePlate(key,width){
 const im=A[key];
 if(key.startsWith('wings')&&width*W/1920<im.width*.51)return halfSize(key,im);
 if(key==='full'||im.width>=width*W/1920*1.04||W<1200)return im;
 if(fineCache.has(key))return fineCache.get(key);
 const mult=W>=2500?(key.startsWith('faces')||key.startsWith('hand')?4:key==='reach'?2:3):2;
 const w=im.width,h=im.height,n=w*mult,m=h*mult;
 const dst=create(n,m),ctx=dst.getContext('2d',{willReadFrequently:false});
 const src=im.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
 const temp=new Float32Array(n*h*4),frame=ctx.createImageData(n,m),v=frame.data;
 function kernel(size){
  let a=[];
  for(let j=0;j<size*mult;j++){
   let x=(j+.5)/mult-.5,i=floor(x),t=x-i,q=1-t,l=-.62*t*q*q,r=-.62*t*t*q;
   a.push([max(0,i-1),max(0,i),min(i+1,size-1),min(i+2,size-1),l,q*q*(1+2*t)-r,t*t*(1+2*q)-l,r])
  }return a
 }
 const xs=kernel(w),ys=kernel(h);
 const monoInk=key==='reach'||key.startsWith('faces')||key.startsWith('eye');
 for(let y=0;y<h;y++)for(let x=0;x<n;x++){
   let k=xs[x],i=(y*w+k[0])*4,j=(y*w+k[1])*4,b=(y*w+k[2])*4,c=(y*w+k[3])*4,g=(y*n+x)*4;
   let ca=src[i+3]*k[4],cb=src[j+3]*k[5],cc=src[b+3]*k[6],cd=src[c+3]*k[7];
   temp[g+3]=ca+cb+cc+cd;
   if(!monoInk)for(let o=0;o<3;o++)temp[g+o]=src[i+o]*ca+src[j+o]*cb+src[b+o]*cc+src[c+o]*cd
 }
 for(let y=0;y<m;y++){
  let k=ys[y],i=k[0]*4*n,j=k[1]*4*n,b=k[2]*4*n,c=k[3]*4*n;
  for(let x=0;x<4*n;x+=4){
   let g=y*4*n+x,p=x+3;
   let a=temp[i+p]*k[4]+temp[j+p]*k[5]+temp[b+p]*k[6]+temp[c+p]*k[7];
   if(a<.5)continue;
   v[g+3]=a;
   if(monoInk){v[g]=10;v[g+1]=29;v[g+2]=158}
   else for(let o=x;o<x+3;o++)v[g+o-x]=(temp[i+o]*k[4]+temp[j+o]*k[5]+temp[b+o]*k[6]+temp[c+o]*k[7])/a
  }
 }
 // Edge-limited clarity pass at the scale of the original pen.
 const delta=max(1,round(mult*.69)),dx=4*delta,dy=dx*n, copy=v.slice();
 for(let y=delta;y<m-delta;y++)for(let x=delta;x<n-delta;x++){
  let i=(y*n+x)*4;if(!copy[i+3])continue;
  let j=monoInk?i+3:i+1;
  let d=copy[j]-.25*(copy[j-dx]+copy[j+dx]+copy[j-dy]+copy[j+dy]);
  d=max(-19,min(19,d*.50));
  if(monoInk)v[j]+=d;
  else if(copy[i+3]===255&&copy[i+3-dx]===255&&copy[i+3+dx]===255&&copy[i+3-dy]===255&&copy[i+3+dy]===255){v[i]+=d;v[i+1]+=d;v[i+2]+=.62*d}
 }
 ctx.putImageData(frame,0,0);
 if(fineCache.size>=8)fineCache.delete(fineCache.keys().next().value);
 fineCache.set(key,dst);return dst
}
