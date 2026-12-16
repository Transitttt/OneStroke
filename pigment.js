'use strict';
// Store once per drawing: a time of arrival, local pigment load and a ridge
// opacity. At render time there is no simulation state to carry across frames.
const reservoirs=new Map();
function waterField(key,w,h){
 const routes=flowFor(key,w,h),fac=.36,tw=ceil(w*fac)+3,th=ceil(h*fac)+3;
 let field=new Float32Array(tw*th).fill(.735);
 let lengths=routes.map(a=>{let d=0;for(let i=3;i<a.length;i+=2)d+=Math.hypot(a[i]-a[i-2],a[i+1]-a[i-1]);return d});
 let total=lengths.reduce((a,b)=>a+b,0),travel=0;
 for(const a of routes){
  let rad=a[0]*fac;
  for(let j=3;j<a.length;j+=2){
   let ax=fac*a[j-2],ay=fac*a[j-1],bx=a[j]*fac,by=a[j+1]*fac,dx=bx-ax,dy=by-ay;
   let den=dx*dx+dy*dy,len=sqrt(den)/fac;if(!len)continue;
   let x1=max(0,floor(min(ax,bx)-rad*2)),x2=min(tw,ceil(max(ax,bx)+rad*2));
   let y1=max(0,floor(min(ay,by)-rad*2)),y2=min(th,ceil(max(ay,by)+rad*2));
   for(let v=y1;v<y2;v++)for(let u=x1;u<x2;u++){
    let k=sat(((u-ax)*dx+(v-ay)*dy)/den),rx=u-ax-k*dx,ry=v-ay-k*dy;
    let d=sqrt(rx*rx+ry*ry)/rad;
    let contact=.035+.574*(travel+len*k)/total+.109*d+.64*max(0,d-.72)**2;
    if(contact<field[v*tw+u])field[v*tw+u]=contact
   }
   travel+=len
  }
 }
 let out=new Float32Array(w*h),line=new Float32Array(w),shear=new Float32Array(h);
 for(let x=0;x<w;x++)line[x]=sin(x*.17)*.0036+sin(x*.023)*.0041;
 for(let y=0;y<h;y++)shear[y]=sin(y*.13)*.0038+sin(y*.043)*.0031;
 for(let y=0;y<h;y++){
  let sy=y*fac,v=floor(sy),dy=sy-v;
  for(let x=0;x<w;x++){
   let sx=x*fac,u=floor(sx),dx=sx-u,i=v*tw+u;
   let stamp=mix(mix(field[i],field[i+1],dx),mix(field[i+tw],field[i+tw+1],dx),dy);
   let tooth=sin((x+y)*.092+cos(x*.03)*3)*.0023+line[x]+shear[y]+.006*(rand(x+y*w)-.5);
   out[y*w+x]=min(.698,max(.012,stamp+tooth))
  }
 }
 return out
}
function reservoir(key){
 if(reservoirs.has(key))return reservoirs.get(key);
 let source=A[key],w=source.width,h=source.height,n=w*h,layer=create(w,h),g=layer.getContext('2d');
 let src=source.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data;
 let at=waterField(key,w,h),paper=key==='reach'||key.startsWith('faces'),tone=new Float32Array(n),edge=new Uint8Array(n);
 let dest=g.createImageData(w,h),out=dest.data,ids=new Uint32Array(n),used=0;
 for(let i=0;i<n;i++){
  let j=i*4,a=src[j+3];
  if(!a)continue;
  ids[used++]=i;
  tone[i]=(a/255)*(1-src[j+1]/255);
  out[j]=src[j];out[j+1]=src[j+1];out[j+2]=src[j+2];out[j+3]=0;
 }
 // Fine contours emerge before the first wash. Preserve the original, smooth antialiased edges.
 for(let i=w*2+3;i<n-w*2-3;i++){
  if(!tone[i])continue;
  let base=min(tone[i-2],tone[i+2],tone[i-w*2],tone[i+w*2]);
  edge[i]=255*sat((tone[i]-base)*1.4-.03)
 }
 let obj={layer,g,src,at,dest,out,ids:ids.subarray(0,used),tone,edge,paper,w,h};
 reservoirs.set(key,obj);return obj
}
function soft(u){u=u<0?0:u>1?1:u;return u*u*(3-2*u)}
function paint(key,x,y,w,h,p,contours=1){
 if(p>=1){cel(key,x,y,w,h);return}
 if(p<=0&&contours<=0)return;
 let o=reservoir(key),{g,src,out,at,tone,edge,ids,paper}=o;
 for(let ni=0;ni<ids.length;ni++){
  let i=ids[ni],j=i<<2,tone0=tone[i],load=at[i],age=p-load;
  const sizing=soft((age+.057)*5.6);
  const wash=soft((age+.033)*6.3);
  const shade=soft((age-.035-.075*tone0)*7.0);
  const detail=soft((age-.125-.055*tone0)*8.3);
  const glint=soft((age-.156)*7.3);
  const rim=edge[i]/255*soft((contours-load*1.12)*7.2);
  const pigment=.255*wash+.47*shade+.275*detail;
  const depth=pigment+rim*(1-pigment)*.82;
  if(paper){
   // In the lightest patches a small lifting pass picks up excess pigment.
   const lift=.11*(1-tone0)*(shade-glint);
   out[j+3]=src[j+3]*(depth+lift);
  }else{
   let substrate=sizing+rim*(1-sizing);
   out[j+3]=src[j+3]*substrate;
   if(substrate<.002)continue;
   let v=depth,hilite=26*(shade-glint)*(1-tone0);
   out[j]=252+(src[j]-252)*v-hilite;
   out[j+1]=242+(src[j+1]-242)*v-hilite*.66;
   out[j+2]=228+(src[j+2]-228)*v-hilite*.09;
  }
 }
 g.putImageData(o.dest,0,0);
 G.drawImage(o.layer,x,y,w,h)
}
function etchFill(key,x,y,w,h,p){
 if(p<=0)return;
 if(p>=1){cel(key,x,y,w,h);return}
 if(!key.startsWith('faces')){
  // Keep graph paper, rays and wake marks outside the reserved object.
  whiteInk(key,x,y,w,h,key==='flight0'?N:key==='flight1'?B:P)
 }
 paint(key,x,y,w,h,range(p,.16,1),range(p,0,.64))
}
