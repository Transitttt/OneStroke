'use strict';
// A single drawing camera. Everything in design units, 1920 × 1080.
const $=s=>document.getElementById(s),view=$('view'),params=new URLSearchParams(location.search);
const W=+params.get('w')||1280,H=W*9/16,D=211.906667,PI=Math.PI,T=PI*2,{sin,cos,pow,sqrt,abs,min,max,floor,ceil,round}=Math;
const create=(w,h)=>{let a=document.createElement('canvas');a.width=w;a.height=h;return a}
const flat=create(W,H),G=flat.getContext('2d',{alpha:false}),A={},data=score.lines;
view.width=W;view.height=H;
const gl=view.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
function build(v,f){
 const pr=gl.createProgram();
 for (let [st,k] of [[v,gl.VERTEX_SHADER],[f,gl.FRAGMENT_SHADER]]){
 const s=gl.createShader(k);gl.shaderSource(s,st);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(pr,s)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);return pr;
}
const prog=build(`#version 300 es
out vec2 uv;
void main(){vec2 a = vec2((gl_VertexID<<1)&2,gl_VertexID&2);uv=vec2(a.x,1.-a.y);gl_Position=vec4(a*2.-1.,0.,1.);}`,
`#version 300 es
precision highp float;
in vec2 uv; out vec4 outColor;
uniform sampler2D paper;
uniform sampler2D graphite;
uniform float tick;
uniform float lamp;
float grain(vec2 x){vec3 p=fract(x.xyx*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 p){
 vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
 return mix(mix(grain(i),grain(i+vec2(1,0)),u.x),mix(grain(i+vec2(0,1)),grain(i+1.),u.x),u.y)-.5;
}
void main(){
 vec2 p=uv*vec2(1920.,1080.);
 vec2 b=vec2(p.x*.78+p.y*.62,p.x*.62-p.y*.78);
 float g=grain(floor(p*1.75))-.5;
 float k=grain(floor(p*1.35)+vec2(mod(tick,7.),0.))-.5;
 float n=noise(b*vec2(.13,.79)), fiber=noise(b*vec2(.025,.65));
 float q=noise(p*.25)+noise(p*.06)*.46;
 vec2 drift=vec2(n+.65*g,q+.37*k);
 vec2 texel=1./vec2(textureSize(paper,0));
 // The old proof's paper displacement belongs to the type, not the portrait.
 float letters=smoothstep(.02,.96,texture(graphite,uv).a);
 vec2 cord=uv+drift*mix(texel*.29,vec2(.00065,.00115),letters);
 vec3 c=texture(paper,cord).rgb;
 vec3 d=texture(paper,cord+vec2(texel.x,0.)).rgb+texture(paper,cord-vec2(texel.x,0.)).rgb+
        texture(paper,cord+vec2(0.,texel.y)).rgb+texture(paper,cord-vec2(0.,texel.y)).rgb;
 c=clamp(c+clamp((c-.25*d)*(.34*(1.-letters)),vec3(-.042),vec3(.042)),0.,1.);
 float ink=clamp((1.-c.g)*1.3,0.,1.);
 float f=mix(.42*g+.075*k+.44*n+.44*fiber+.4*q,
             .52*g+.18*k+.54*n+.5*fiber+.43*q, letters);
 c*=1.+.072*f-.072*dot(uv-.5,uv-.5);
 c+=vec3(.89,.92,1.)*(.085*f+.14*max(0.,f-.16))*ink;
 c+=vec3(.83,.86,.94)*smoothstep(.55,.8,f)*.24*ink;
 outColor=vec4(c*lamp,1.);
}`);
const tick=gl.getUniformLocation(prog,'tick'),lamp=gl.getUniformLocation(prog,'lamp');
// This plate carries only a soft coverage field. Characters are always
// composited on the original canvas in the original stacking order.
const typeField=create(960,540),graphite=typeField.getContext('2d');
gl.uniform1i(gl.getUniformLocation(prog,'graphite'),1);
for(let textureUnit of [1,0]){
gl.activeTexture(gl.TEXTURE0+textureUnit);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)
}
function markType(s,x,y,mw){
 const d=G.getTransform(),ratio=typeField.width/W;
 graphite.setTransform(d.a*ratio,d.b*ratio,d.c*ratio,d.d*ratio,d.e*ratio,d.f*ratio);
 graphite.font=G.font;graphite.textAlign=G.textAlign;
 graphite.textBaseline=G.textBaseline;
 graphite.lineJoin='round';
 const scale=max(.04,min(Math.hypot(d.a,d.b),Math.hypot(d.c,d.d))*ratio);
 graphite.lineWidth=7.6/scale;graphite.globalAlpha=.36;graphite.strokeText(s,x,y,mw);
 graphite.globalAlpha=1;graphite.lineWidth=4.6/scale;graphite.strokeText(s,x,y,mw);graphite.fillText(s,x,y,mw)
}
function printSheet(){
 gl.activeTexture(gl.TEXTURE1);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,typeField);
 gl.activeTexture(gl.TEXTURE0);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,flat);
 gl.uniform1f(tick,floor(t*9));gl.uniform1f(lamp,light);gl.drawArrays(gl.TRIANGLES,0,3)
}
const P='#fff6e7',B='#1838ba',N='#0c1f6c',K='#07164c',I='#a5b5ee',L='#e0e5fa',O='#ed5414',M='"Courier New",monospace',S='"Baskerville Old Face","Times New Roman",serif',F='"Bodoni MT","Times New Roman",serif',U='"Segoe Print","Ink Free",cursive',X='"Franklin Gothic Demi Cond","Arial Narrow",sans-serif';
let t=0,beat,light=1,attack,ly,l,age,start,curr;
const sat=x=>min(1,max(0,x)), mix=(a,b,x)=>a+(b-a)*x,range=(x,a,b)=>sat((x-a)/(b-a)),step=(a,b)=>range(t,a,b),cubic=x=>x*x*(3-2*x),E=(a,b)=>cubic(step(a,b)),out=x=>1-(1-sat(x))**3, pop=(a,d=.38)=>out((t-a)/d), pulse=b=>Math.exp(-7*(b-floor(b))),rand=i=>{let n=sin(93.219*i+36.7)*7213.37;return n-floor(n)};
function scope(fn){G.save();fn();G.restore()}
function at(x,y,r,fn){scope(()=>{G.translate(x,y);G.rotate(r);fn()})}
function alpha(a,fn){if(a>.001)scope(()=>{G.globalAlpha*=sat(a);fn()})}
function clip(x,y,w,h,fn){if(w<=0||h<=0)return;scope(()=>{G.beginPath();G.rect(x,y,w,h);G.clip();fn()})}
function mask(path,fn){scope(()=>{G.clip(path);fn()})}
function rule(x,y,u,v,w=1,col=B){G.beginPath();G.moveTo(x,y);G.lineTo(u,v);stroke(w,col)}
function stroke(w,col){G.lineWidth=w;G.strokeStyle=col;G.stroke()}
function fill(col){G.fillStyle=col;G.fill()}
function rect(x,y,w,h,col){G.fillStyle=col;G.fillRect(x,y,w,h)}
function block(x,y,w,h,r,col,edge,sz=1){G.beginPath();G.roundRect(x,y,w,h,r);if(col)fill(col);if(edge)stroke(sz,edge)}
function arc(x,y,r,a,b,w=2,col=B){if(r<=0||b<=a)return;G.beginPath();G.arc(x,y,r,a,b);stroke(w,col)}
function ring(x,y,r,w=2,col=B){arc(x,y,r,0,T,w,col)}
function dot(x,y,r,col=B){if(r<=0)return;G.beginPath();G.arc(x,y,r,0,T);fill(col)}
function cross(x,y,r=9,col=B){rule(x-r,y,x+r,y,1.7,col);rule(x,y-r,x,y+r,1.7,col)}
function curve(str,w=1,col=B,paint=false){let a=new Path2D(str);if(paint){G.fillStyle=col;G.fill(a)}else{G.lineWidth=w;G.strokeStyle=col;G.stroke(a)}}
function sheet(col=P){rect(0,0,1920,1080,col)}
function font(size,f=S,style=''){G.font=style+' '+size+'px '+f}
function txt(s,x,y,h,col=B,f=S,align='center',mw=1840,st=''){
 if(!s||h<1||mw<1||flowType<=0)return;const oldAlpha=G.globalAlpha;G.globalAlpha*=flowType;font(h,f,st);G.textAlign=align;G.textBaseline='alphabetic';G.fillStyle=col;G.fillText(s,x,y,mw);G.globalAlpha=oldAlpha;markType(s,x,y,mw)
}
function mono(s,x,y,sz=24,col=B,a='left',mw=1800){txt(s,x,y,sz,col,M,a,mw,'bold')}
function big(s,x,y,h,col=B,a='center',w=1760){txt(s,x,y,h,col,F,a,w,'bold italic')}
function hand(s,x,y,h,col=B,a='center',w=1760){txt(s,x,y,h,col,U,a,w)}
function slots(col='#cbc7bd',y=42,w=1920,x=0){
 for(let a of [.113,.5,.887]){
 let r=a===.5?21:37;block(x+a*w-r,y-9,2*r,18,9,col);rule(x+a*w-r+7,y+8,x+a*w+r-7,y+8,1,'#ffffffab')
 }}
function stamp(a,b,col=B){
 mono(a,82,1008,21,col);mono(b,1838,1008,21,col,'right');cross(84,96,10,col);cross(1836,96,10,col)
}
function sweep(fn,from,dur,reverse=false){
 let m=E(from,from+dur);if(m>=1)return fn();if(m<=0)return;
 let path=new Path2D(),x=m*2230-150,r=reverse?-1:1;
 path.moveTo(reverse?1920:0,0);
 for(let i=0;i<=54;i++)path.lineTo((reverse?1920-x:x)+r*((i-27)*4+19*rand(i+floor(t*12))),i*20);
 path.lineTo(reverse?1920:0,1080);mask(path,fn)
}
function arcText(s,x,y,r,mid,span,h,col=B,f=F,sty='bold',shift=1){
 let n=Array.from(s);n.forEach((ch,i)=>{let a=mid+span*((i+.5)/n.length-.5)*shift;
 at(x+cos(a)*r,y+sin(a)*r,a+PI/2*shift,()=>txt(ch,0,0,h,col,f,'center',span*r/n.length*1.16,sty))})
}
function pen(path,n,w,col=B,seed=1,raw=1){
 if(n<=1||w<=0)return;
 let pts=Array.from({length:n+1},(_,i)=>path(i/n));
 let a=[],b=[];
 for(let i=0;i<=n;i++){
 let [x,y]=pts[i],p=pts[max(i-1,0)],q=pts[min(i+1,n)];
 let rot=Math.atan2(q[1]-p[1],q[0]-p[0]),z=i/n,pr=w*(.43+.08*sin(z*11+seed)+.13*(rand(i+seed)-.5))*(.22+.78*min(1,z*18,(1-z)*22)),
 dx=-sin(rot)*pr,dy=cos(rot)*pr;
 a.push([x+dx,y+dy]);b.push([x-dx,y-dy])}
 G.beginPath();for(let pt of a)G.lineTo(...pt);for(let i=n;i>=0;i--)G.lineTo(...b[i]);G.closePath();fill(col);
 if(raw)alpha(.54,()=>{for(let off of [-1,1]){G.beginPath();for(let i=0;i<=n;i++){
 const e=off>0?a[i]:b[i],d=pts[i];let m=1.15+rand(i+3)*.23;
 G.lineTo(mix(d[0],e[0],m)+rand(i)*2-1,mix(d[1],e[1],m)+rand(i+1)*2-1)}stroke(max(.8,w*.075),col)}})
}
function bow(x,y,r,a,b,w=13,col=B,seed=0){
 if(b-a<.008||r<2)return;
 pen(z=>{let h=mix(a,b,z),k=r+sin(h*5+seed)*r*.004+sin(h*12+seed)*.53;return [x+k*cos(h),y+k*sin(h)]},max(6,ceil((b-a)*r/8)),w,col,seed)
}
function line(x,y,u,v,p,w=8,col=B){if(p>0)pen(k=>[mix(x,u,k*p),mix(y,v,k*p)+1.5*sin(9*k*p)],max(8,ceil(85*p)),w,col)}
function hatch(x,y,r,p=1,color=B,gap=14,a=-.62){
 at(x,y,a,()=>{G.beginPath();for(let z=-r;z<min(r,2*p*r-r);z+=gap){let m=sqrt(r*r-z*z);G.moveTo(z,-m);G.lineTo(z,m)}stroke(1.7,color)})
}
function ticks(x,y,r,p=1,col=B,n=80,phase=0,wide=14){
 G.beginPath();for(let k=0;k<n*p;k++){let a=phase+T*k/n,l=r+(k%5===0?wide*2.4:wide);G.moveTo(x+r*cos(a),y+r*sin(a));G.lineTo(x+l*cos(a),y+l*sin(a))}stroke(1.7,col)
}
function lyric(x,y,sz,col=B,width=1500,a='center',f=S,italic=true){
 if(!ly)return;
 const style=italic?'italic':'bold',dur=min(1.12,((data[l]?.[0]||D)-start)*.71);
 if(age>=dur||dur<.1){txt(ly,x,y,sz,col,f,a,width,style);return}
 font(sz,f,style);
 let full=G.measureText(ly).width,scale=min(1,width/full),left=x-(a==='center'?full*.5:a==='right'?full:0)*scale;
 let unit=age/dur,groups=[...ly.matchAll(/\S+/g)];
 at(left,y,0,()=>{
  G.scale(scale,1);
  // Keep a light impression of the whole line while the ink travels through it.
  for(let j of groups){
   let word=j[0],pos=G.measureText(ly.slice(0,j.index)).width;
   let k=out((unit-j.index/ly.length*.74)*3.86);
   alpha(.53+.47*k,()=>txt(word,pos,(1-k)*sz*.126,sz,col,f,'left',8000,style))
  }
 })
}
function indexOf(arr,s){
 let lo=0,hi=arr.length;
 while(lo<hi){let m=(hi+lo)>>1;if(arr[m][0]<=s)lo=m+1;else hi=m}return lo-1
}
// Index the outside sheet only. A one-pixel barrier bridges broken contours.
// The interior pigment and its opacity are independent, including white highlights.
function cutImage(img,x,y,w,h,opaque=false,id=''){
 const a=create(w,h),d=a.getContext('2d',{willReadFrequently:true});
 d.drawImage(img,x,y,w,h,0,0,w,h);
 let px=d.getImageData(0,0,w,h),v=px.data,n=w*h;
 if(opaque){
  let wall=new Uint8Array(n),state=new Uint8Array(n),todo=new Int32Array(n),q=0,k=0;
  for(let i=0;i<n;i++){
   let j=i*4,lo=min(v[j],v[j+1],v[j+2]),hi=max(v[j],v[j+1],v[j+2]);
   if(lo<239||hi-lo>11)wall[i]=1
  }
  for(let i=w+1;i<n-w-1;i++)if(wall[i]){
   state[i-w-1]=state[i-w]=state[i-w+1]=state[i-1]=state[i]=state[i+1]=state[i+w-1]=state[i+w]=state[i+w+1]=1
  }
  function push(i){if(!state[i]&&!wall[i]){state[i]=2;todo[q++]=i}}
  // A cropped sleeve or bodice continues beyond the edge of the sheet.
  const wrist=id.startsWith('hand');
  for(let i=0;i<w;i++){
   push(i);
   if(wrist&&i<291 || id==='flight0'&&i>=130&&i<626)continue;
   push(i+n-w)
  }
  for(let i=0;i<n;i+=w){if(!wrist||i<125*w)push(i);push(i+w-1)}
  // Internal paper pockets, identified on the individual native cels.
  const gaps={
   flight1:[[157,265],[249,265],[312,275],[219,186],[247,194],[254,36],[351,52],[344,72],[351,43],[383,23],[367,32],[280,203],[405,209]],
   flight0:[[102,201],[509,136],[533,200],[114,329],[655,333],[377,12],[254,207],[230,261],[554,261],[634,487],[124,484]],
   wings0:[[489,407]],wings1:[[490,408],[319,194]],
   wings2:[[302,114],[451,116],[251,190]],wings3:[[309,106],[457,105],[311,96]],
   flight2:[[643,377]],
   hand0:[[341,352]],hand1:[[342,346]],hand2:[[343,334]],hand3:[[342,338]]
  };
  for(const [sx,sy] of gaps[id]||[])push(sy*w+sx);
  while(k<q){
   let i=todo[k++];if(i%w)push(i-1);if(i%w<w-1)push(i+1);
   if(i>=w)push(i-w);if(i<n-w)push(i+w)
  }
  // The portrait opens onto the cropped lower boundary. An explicit holdout
  // follows the neckline, overlapping hands, pendant, cuffs and skirt folds.
  let cover=null;
  if(id==='flight0'){
   const cc=create(w,h),ctx=cc.getContext('2d');
   ctx.translate(-3,-3);
   const body=new Path2D('M335 282 Q371 260 383 223 L419 210 L452 284 L488 282 L512 332 L537 369 Q570 397 573 432 L615 493 L629 512 H147 Q172 487 211 465 L243 407 L270 353 L303 289 Z');
   ctx.fill(body);cover=ctx.getImageData(0,0,w,h).data;
  }
  for(let i=0;i<n;i++){
   let j=i*4;
   const keep=!!(cover&&cover[j+3]>0)||wrist&&i%w<6&&i>=128*w;
   if(wrist&&i%w<6&&i>=128*w)state[i]=1;
   if(!keep&&state[i]===2){v[j+3]=0;continue}
   let rim=state[i-1]===2||state[i+1]===2||state[i-w]===2||state[i+w]===2||state[i+w+1]===2||state[i-w-1]===2||state[i-w+1]===2||state[i+w-1]===2;
   if(!keep&&rim&&!wall[i]){v[j+3]=0;continue}
   v[j]=max(5,v[j]*1.09-23);v[j+1]=max(22,v[j+1]*1.08-20);v[j+2]=v[j+2]*.919;
   v[j+3]=255
  }
  if(/^(wings[0-3]|flight[012]|hand[0-3])$/.test(id))cleanPlateEdge(id,v,w,h);
 }else{
  for(let j=0;j<v.length;j+=4){
   let b=1-min(v[j],v[j+1])/255;
   v[j]=10;v[j+1]=29;v[j+2]=158;v[j+3]=255*sat(1.23*b-.012)
  }
 }
 d.putImageData(px,0,0);return a
}
// The lead of the pencil is the pivot. Keep the bottom edge of the sleeve
// off the stage throughout the arc and composite the drawing below the hand.
function grip(x,y,width,tilt=-.15,id=0){
 const im=A['hand'+id],s=width/im.width;
 const [px,py]=[[678.2,432.3],[698,375.5],[727,435],[685,143]][id];
 at(x,y,tilt,()=>{let p=t>=11.06&&t<11.73?step(11.064,11.70):t>66.56&&t<67.1?step(66.565,67.08):1;
 if(id===0&&p<1)drawPlate('hand0',-px*s,-py*s,width,s*im.height,p);
 else cel('hand'+id,-px*s,-py*s,width,s*im.height)})
}
function cel(key,x,y,w,h){
 const img=A[key];h=h||img.height*w/img.width;
 G.drawImage(finePlate(key,w),x,y,w,h);
}
function wings(i,cx,cy,h){cel('wings'+i,cx-h*.75,cy-h/2,h*1.5,h)}
function face(i,w=1125,x=0,y=0){cel('faces'+i,x,y,w,w)}
function eyes(i,x,y,w){cel('eye'+i,x,y,w)}
async function loadCels(){
 for(const name of score.pics){
 const img=new Image();img.src='art/'+name+'.png';await img.decode();A[name]=img;
 if(name==='male'){
   // Single left-facing portrait, registered in full source coordinates.
   A.facesM=cutImage(img,0,0,img.width,img.height,false,'facesM');continue
 }
 if(name==='frame'){
 let o=cutImage(img,0,0,1672,941),ctx=o.getContext('2d'),d=ctx.getImageData(0,0,1672,941);
 for(let i=0;i<d.data.length;i+=4){
  let x=(i/4)%1672,y=floor(i/4/1672);
  const under= y>780 && x>925+(y-780)*1.27 || y>815 && x>977+(y-815)*1.02;
  d.data[i+3]=(x>1114||x>959&&y<474||y<50&&x>815||under||y>858&&x>1076)?0:max(0,d.data[i+3]-26)*1.31
 }
 ctx.putImageData(d,0,0);A.reach=o;continue
 }if(name==='full')continue;
 let nx=name==='eye'?1:2,ny=nx===1?3:2;
 for(let i=0;i<nx*ny;i++){let w=floor(img.width/nx),h=floor(img.height/ny);A[name+i]=cutImage(img,w*(i%nx)+3,floor(i/nx)*h+3,w-6,h-6,['wings','life','flight','hand'].includes(name),name+i)}
 }
}
function clearType(){
 graphite.resetTransform();graphite.clearRect(0,0,typeField.width,typeField.height);
}
function frame(s){
 if(!paintJoin(s))paintSheet(s);
 printSheet()
}
function paintSheet(s){
 clearType();
 t=s;light=1;beat=(t-.31894)*13/6;
 let ix=indexOf(data,t);l=ix+1;ly=l?data[ix][1]:'';start=l?data[ix][0]:0;age=t-start;
 const p=score.acc[indexOf(score.acc,t)];attack=p?p[1]*Math.exp(-19*(t-p[0])):0;
 G.setTransform(W/1920,0,0,W/1920,0,0);G.lineJoin=G.lineCap='round';
 sheet();scope(()=>direct())
}
