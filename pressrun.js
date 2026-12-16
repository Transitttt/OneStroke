'use strict';
// Each bar of the press inherits the same four voice accents.
// Keep the black key at the same density across hard cuts.
function loopWord(x,y,w,h,z,ink=P,ff=F){
 let str='EXECUTION',pos=[0,0,.235,.235,.485,.705,.705,.705,.705];
 let sw=w/9;
 for(let j=0;j<9;j++){
  let v=out((z-pos[j])*6.9),x0=x+(j-4)*sw;
  alpha(.29+.71*v,()=>txt(str[j],x0,y+h*.22*(1-v),h,ink,ff,'center',sw*1.03,'bold'))
 }
}
const reverseInk=new Map();
function whiteInk(key,x,y,w,h,tint=P){
 const id=key+tint;
 if(!reverseInk.has(id)){
   let img=A[key],a=create(img.width,img.height),d=a.getContext('2d');
   d.drawImage(img,0,0);d.globalCompositeOperation='source-in';d.fillStyle=tint;
   d.fillRect(0,0,img.width,img.height);reverseInk.set(id,a);
 }
 let img=reverseInk.get(id);
 G.drawImage(img,x,y,w,h||w*img.height/img.width)
}
function blueBand(y,w,i,x=0){
 let h=w*.219;
 clip(0,y-h/2,1920,h,()=>{rect(0,y-h/2,1920,h,P);eyes(i,x,y-h/2-2,w)})
}
function filmBox(w,h,fn,light=P){
 scope(()=>{G.beginPath();G.roundRect(-w/2,-h/2,w,h,7);G.clip();sheetIn();fn()});
 function sheetIn(){rect(-w/2,-h/2,w,h,light)}
 block(-w/2,-h/2,w,h,7,null,'#c8d4f6b8',2)
}
function circCrop(x,y,r,fn){
 if(r<1)return;let m=new Path2D();m.arc(x,y,r,0,T);mask(m,fn)
}
function edgeMarks(i,z){
 for(let j=0;j<12;j++){
 let x=73+j*29;
 rule(x,1000,x,1008+(j===i?32:11),5,j<=i?P:'#8c9ddd')
 }
 mono(String(i+1).padStart(2,'0')+' / 12',1848,1021,26,P,'right')
}
function spinInk(cx,cy,r,v,col,amount=31){
 alpha(.75,()=>{
 for(let j=0;j<amount;j++){
 let a=T*rand(j+12)+v*(.48+rand(j+4)),rr=r+j*5;
 arc(cx,cy,rr,a,a+(1+rand(j+35)*1.6),j%5===0?4:1.3,col)
 }})
}
function folio(i,z){
 let a=i+z,x=960,y=526;
 sheet(N);
 let h=pop(t-z*12/13,.173);
 // Across each cut paper depth increases.
 for(let m=0;m<=i;m++){
    const weight=m===i?h:1;
    if(m<4){
      alpha(weight*.62,()=>{
        block(65+3*m,51+3*m,1790-6*m,968-6*m,13,null,I,1.4);
        slots(I,81,1790,65);
      });
    }else acetate(m,weight,m%2?K:B);
 }
 if(i<4)alpha(.26,()=>rule(960,84,960,981,1.6,I));
 if(i===0){
  dot(x,y,433,K);ticks(x,y,450,1,I,96,PI,8)
  bow(x,y,424,PI,PI+T*sat(z*1.5),14,P)
  wings(z<.2?2:z<.64?3:2,x,523,436)
  arcText('EXECUTION',x,y,315,-PI*.5,2.59,100,P,F,'bold')
  at(x,848,0,()=>signature(out((z-.5)*2.4),P,1))
  for(let side of [-1,1])line(90+1740*(side===1),520,454+1012*(side===1),520,step(148.05,148.43),7,P)
 }else if(i===1){
  let v=E(148.99,149.65);
  for(let j=0;j<5;j++)at(1290-j*29,513+j*4,.19-j*.069,()=>filmBox(774,794,()=>{
   let r=259;bow(0,0,r,PI,T,12,B);bow(0,0,r,0,PI*v,11,B);slots(I,-340,774,-387);
   if(j===4)at(0,10,-.2,()=>signature(out(z*2.7),B,1.27))
  }))
  const a=PI*v-.086;
  let hx=1174+259*cos(a),hy=529+259*sin(a);
  grip(hx,hy,1772,-.49+.24*sin(PI*v));
  rect(0,30,725,135,K);loopWord(365,136,657,115,z)
 }else if(i===2){
  let r=397+38*sat(1-z*4);
  spinInk(598,513,r,z,I,35);
  circCrop(598,513,r,()=>{dot(598,513,r,P);studyFace(2,965,49,130,range(z,-.12,.68),wink(150.53),false)})
  loopWord(1469,555,774,167,z)
  at(1469,716,-.15,()=>signature(out((z-.4)*2.2),P,1.63))
  for(let j=0;j<3;j++)line(1100,337-j*34,1833,337-j*34,sat(4*z-j),5,P)
 }else if(i===3){
  for(let m=0;m<4;m++){
   let q=out((z-m/4)*6),X0=960+(m%2?1:-1)*423,Y0=m<2?292:761;
   at(X0,Y0+(m<2?-1:1)*104*(1-q),(.058*(1-q))*(m%2?-1:1),()=>{
    filmBox(807,438,()=>{
     alpha(q,()=>wings(3-m,-97,4,339))
     alpha(.18+.82*q,()=>big(['EX','EC','U','TION'][m],267,158-49*q,m===3?82:108,P,'center',230))
     slots('#8592c8',-191,807,-403)
    },m%2?'#102679':'#223d96')
   })
  }
 }else if(i===4){
  for(let m=0;m<5;m++){
   let q=out((z-m*.119)*4.3);
   at(960+(m-2)*(35+284*q),610+36*abs(m-2)-115*q,(m-2)*.064*q,()=>{
    filmBox(640,805,()=>{
      alpha(.96,()=>whiteInk('faces'+[0,1,2,1,0][m],-330,-321,630,630,L));
      rect(-317,139,634,266,'#102379ef')
      at(0,232,-.2,()=>signature(sat((z-.12*m)*3.9),P,1.56));
      mono('0'+(1+m),-265,-296,34,P)
    },m<4?'#264394db':'#213677')
   })
  }
  rect(0,0,1920,210,K);loopWord(x,155,1318,150,z)
 }else if(i===5){
  let open=z<.10?0:z<.20?1:2;
  blueBand(478,2530,open,-409);
  let cx=988;
  for(let m=0;m<6;m++){
   let s=sat((z-.08*m)*1.9);
   if(s)ring(cx,446,92+647*s,5-4*s,'#123594aa')
  }
  rect(0,796,1920,189,K);loopWord(x,932,1521,167,z)
  rule(0,196,1920,196,6,P);rule(0,759,1920,759,6,P)
 }else if(i===6){
  // Only the left half owns a real mark; the other is another copy.
  let p=cubic(sat(z/.493)),back=pop(154.11,.285);
  const leave=E(154.11,154.393);
  let dist=372*(1-p)+213*back;
  rule(960,52,960,726,2,I);
  for(let k=0;k<3;k++){let v=sat((z-.604-k*.065)*3.1);if(v)alpha(.47,()=>ring(960,648,9+292*v,4-v*3,P))}
  if(z>.493)dot(960,648,7,P);
  if(leave)line(960,648,960-dist,648-73*back,1,11,P);
  clip(0,0,1920,774,()=>{for(let j of [-1,1])scope(()=>{
    G.translate(x+j*dist,648-(1-p)*255-73*back-(j>0?63*back:0));G.scale(-j,1);
    grip(0,0,1306,-.152-.34*(1-p));
    dot(0,0,5,P)
  })})
  rule(0,774,1920,774,2,I);
  loopWord(x,940,1390,172,z)
 }else if(i===7){
  for(let row=0;row<2;row++)for(let j=-1;j<5;j++){
   let shift=row?z:1-z;
   at((j+.5+shift)*480,265+row*500,0,()=>{
    filmBox(446,437,()=>{
     let phase=(row*4+j+floor(z*4)+8)%4;
     wings(phase,0,8,281)
     slots('#8394cd',-185,438,-219)
     at(16,157,-.07,()=>signature(sat(z*1.75),P,.46))
    },row?'#183590':'#0c215b')
   })
  }
  rect(0,450,1920,179,K);loopWord(x,588,1279,154,z);
  alpha(.78*(1-z),()=>line(960,648,747,575,1,10,P))
 }else if(i===8){
  cel('full',0,0,1920,1080)
  for(let j=0;j<12;j++){
    let q=PI*j/6+.14*z,dist=620-432*cubic(z)+14*sin(2*q);
    at(960,540,q,()=>{
     const p='M'+dist+' -1230 L'+dist+' 350 L'+(dist+1290)+' -857 Z';
     curve(p,1,j%2?'#1c3379ea':'#101f58fa',true);
     rule(dist,-1280,dist,350,2.3,'#a6b9f6cb')
    })
  }
  arcText('EXECUTION',960,540,379,-PI/2,2.64,90,P,F,'bold')
  arc(960,540,443,PI*.5,PI*.5+T*z,8,P)
 }else if(i===9){
  for(let i=0;i<5;i++)for(let j=-1;j<3;j++){
   let dx=i%2===0?z:1-z;
   let x0=960+(j+dx-1)*1530;
   alpha(i===2?1:.29,()=>loopWord(x0,164+i*206,1420,185,z,i===2?P:I,X))
  }
  let q=E(156.31,157.22);
  for(let sign of [-1,1]){
    const x0=960+sign*(881-698*q);
    rect(x0-5,0,10,1080,P);rect(x0+sign*22,0,3,1080,I)
  }
 }else if(i===10){
  cel('full',0,0,1920,1080);
  alpha(.41,()=>sheet(K))
  for(let m=0;m<11;m++){
    let j=(m+z*2)%11,k=pow(.82,j);
    at(960,540,.013*(11-j),()=>{
     block(-1060*k,-598*k,2120*k,1196*k,21*k,null,m%3===0?P:I,m%3===0?5:2);
     slots('#aec2eda3',-554*k,2074*k,-1037*k)
    })
  }
  wings(0,x,y,330-90*E(157.26,158.1))
  rect(0,825,1920,147,'#051338eb');loopWord(x,937,1240,137,z)
 }else{
  cel('full',0,0,1920,1080)
  const crush=cubic(sat(z*1.83));
  dot(960,534,308,K);
  spinInk(960,532,291-166*crush,z,I,22);
  wings(0,960,532,241-91*crush)
  alpha(1-E(158.958,159.089),()=>loopWord(960,941,1658,229,z));
  for(let i of [-1,1]){let x0=960+677*i;alpha(1-E(158.51,158.90),()=>at(x0,535,.03*i,()=>signature(out((z-.04)*1.55),P,1.07)))}
 }
 if(i===4||i===5){
    alpha(.33,()=>bow(960,557,378,.51*PI,.86*PI,7,I,21))
 }
 alpha(i===11?1-z:1,()=>edgeMarks(i,z))
}
function numbers(j,z){
 // Register six alphabets over a common pen movement.
 cel('full',0,0,1920,1080);alpha(.55+.089*j,()=>sheet(K));
 let q=out(z*4.5),r=pow(sat((z-.82)/.18),2);
 let dir=j%2?1:-1;
 at(960+dir*110*(1-q),538-43*r,dir*.06*(1-q),()=>{
  let sig=[-1,1,-1,1,-1,1][j];
  let x1=sig*387,x2=-x1;
  if(j%3===0)for(let k=0;k<7-j;k++){
    let rad=317-k*17;arc(x1,0,rad,-PI,-PI+T*sat(2*z-k*.062),1.8,I)
  }
  if(j%3===1){
    for(let k=0;k<6-j;k++)at(x1,0,(k-(5-j)*.5)*.083,()=>block(-287,-340,574,680,7,null,I,1.5))
  }
  if(j%3===2){
    for(let k=0;k<6-j;k++)alpha(.16,()=>big(String(j+1),x1+dir*44*k,216,644,I,'center',618))
  }
  big(String(j+1),x1,222-32*q,611,P,'center',570);
  txt(['eins','dos','trois','넷','fem','six'][j],x2,-42,205,P,j===3?'Malgun Gothic, Microsoft YaHei':F,'center',607,'bold')
  mono(data[98+j][1],x2,70,49,L,'center')
  alpha(1-j/5,()=>at(x2,230,-.16,()=>signature(out((z-.23)*2),P,1.4)))
 })
 for(let k=0;k<=j;k++)line(90+293*k,992,354+293*k,992,k===j?z:1,9,P)
}
function reprint(){
 const b=(t-148.011103)*13/12;
 if(b<12){folio(floor(b),b-floor(b));return}
 if(t<161.857243){let v=(b-12)*2,i=min(5,floor(v));numbers(i,v-i);return}
 sheet(K);let z=step(161.85724,162.73);
 for(let j=0;j<4;j++)alpha(j===2?1:.26,()=>loopWord(960,91+j*278,1760,260,z,j===2?P:I))
 let h=E(162.27,162.63)*331;
 if(h>1)blueBand(540,h*4.56,2,960-h*2.28);
 if(l===106){rect(0,828,1920,252,K);lyric(960,994,106,P)}
}
