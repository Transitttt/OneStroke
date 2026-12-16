'use strict';

// Movement IV: break the sheet. 352..390 are song beats, not MP4 timestamps.
const rag='#fef7e7',lapis='#132fa6',deep='#050f39',wedge='#445bb9', rust='#e85a29';
// Keep the original Bodoni style and advance, including the staggered
// baselines. Size is a real font size. No per-axis type stretching.
function paperWord(text,x,cy,span,size,c,p=1){
 lettering(text,x,cy+size*.335,span,size,p,c)
}
function chorusWord(y,c){
 const p=pop(start,.54);
 // Let the baseline and paper edge descend as one, like the original proof.
 at(960,y,(1-p)*.13,()=>{
  rect(-1120,-113,2240,370,c===P?deep:P);
  rect(-1120,-113,2240,c===P?6:2,c===P?rust:I);
  lettering(ly,0,76,1505,212,p,c)
 })
}
function brokenSheet(sign,shift,angle,fillColor,fg,seed,fn){
 at(960+sign*shift,436,angle,()=>{
  let p=new Path2D();p.moveTo(sign*2100,-1160);p.lineTo(sign*2100,1140);
  let border=new Path2D();
  for(let i=0;i<=165;i++){
   let y=1140-i*14,x=sin(y*.014+seed)*28+sin(y*.053+seed)*13+41*(rand(i+seed)-.5)+.066*y;
   p.lineTo(x,y);border.lineTo(x,y)
  }
  p.closePath();
  mask(p,()=>{rect(-2000,-1200,4000,2400,fillColor);fn()});
  G.strokeStyle=fg;G.lineWidth=6;G.stroke(border);
  alpha(.38,()=>{G.translate(6*sign,0);G.lineWidth=3;G.stroke(border)})
 })
}
function folioBorder(num,col){
 rule(66,88,223,88,2,col);rule(1697,88,1854,88,2,col);
 mono('0'+num+'   /   03',66,67,24,col);
 mono('ONE STROKE EACH',1854,67,23,col,'right');
}
function captionBar(c=deep,fg=P){
 rect(0,868,1920,212,c);
 rule(66,873,1854,873,1.65,fg);
 lyric(960,1011,111,fg,1645)
}
function corona(cx,cy,r0,r1,how,color,phase=0,amt=100){
 // Repeated lengths come from the twelve numbered originals.
 if(how<=0)return;
 for(let j=0;j<amt;j++){
  let a=phase+j*T/amt,b=(j%12)/11;
  let start=r0+(r1-r0)*.125*sin(5*a+.53);
  let rr=start+(r1-start)*sat(how*1.31-b*.31)*(.68+.31*cos(12*a));
  if(rr>start)rule(cx+start*cos(a),cy+start*sin(a),cx+rr*cos(a),cy+rr*sin(a),j%9?1.8:6,color)
 }
}
function unseal(){
 sheet(deep);
 const x=960,y=432,a=step(162.780319,165.088009),b=beat-352;
 let crack=E(162.79,164.466);
 dot(x,y,389,N);
 for(let k=0;k<12;k++){
  let ang=k*PI/6-PI/2,hop=out((b-k*.19)*1.8);
  at(x,y,ang,()=>{
    let radius=302+52*hop;
    rule(radius-56,-7,radius+12,-7,k%3===0?6:2,I);
    at(radius,17,PI/2,()=>mono(String(k+1).padStart(2,'0'),0,0,24,P,'center'))
  })
 }
 arc(x,y,324,PI,PI+T*out(a),4,P)
 studyWings(x,y,566,range(a,.055,.775),N);
 for(let side of [-1,1])for(let j=3;j>=0;j--){
   let k=E(162.78+.137*(3-j),164.09+.271*(3-j));
   let shift=64*j+k*(742+117*j)+out((b-j*.21)/1.07)*52;
   let z=side*k*(.10+j*.036);
   brokenSheet(side,shift,z,[N,B,'#5367b3','#b0bddb'][j],P,21,()=>{
    if(j===0){
     for(let u=-1;u<=1;u++){
      paperWord('EXECUTION',0,u*291,2004,296,u===0?P:'#34488b')
     }
    }else{for(let i=0;i<24;i++)rule(side*(31+i*11),-563,side*(31+i*11),563,2,P)}
   })
 }
 if(a>.53)for(let side of [-1,1]){
  at(x+side*632,431,side*.059,()=>{
   let k=E(164.06,164.74);
   for(let i=0;i<4;i++){
    let y=(i-1.5)*116,dx=side*336*(1-pop(164.023+i*.115,.36));
    alpha(k,()=>{rule(-123+dx,y,123+dx,y,i===1?5:1.9,L);mono(String((side<0?1:9)+i).padStart(2,'0'),dx+side*171,y+9,29,L,'center')})
   }
  })
 }
 const seal=E(164.66,165.085);
 if(seal>0){dot(x,y,73*seal,rust);cross(x,y,21*seal,P)}
 captionBar()
}
function firstStrike(){
 let z=t-165.088009;
 sheet(lapis);
 let k=out(z/.32),r=387+109*(1-k);
 for(let j=-1;j<=1;j++){
  let y=425+j*284;
  paperWord('EXECUTION',960+(j===0?-1:1)*287*(1-k),y,2080,304,j===0?'#1d39b1':'#1c36af')
 }
 dot(960,425,r,deep);
 ring(960,425,r+8,3,P);
 // All four original pencil drawings stay between these registration rails.
 const expand=E(165.45,165.70);
 alpha(.56,()=>corona(960,425,338,685+210*expand,pop(165.09,.52),I,0,96));
 for(const side of [-1,1]){
   const rail=960+side*498;
   alpha(.7,()=>{
    for(const y of [61,787]){
     line(rail,y,rail-123*side,y,k,3.3,P);
     line(rail,y,rail,y+(y<400?134:-134),k,3.3,P)
    }
   });
 }
 // The two long arcs are the paths of the wingtips.
 for(let side of [-1,1]){
   const sweep=range(z,.19,.626);
   alpha(.88*(1-range(z,.625,.859)),()=>{
    if(sweep)pen(q=>{
      const m=q*sweep;
      return [960+side*(218+261*sin(PI*.5*m)),613-406*m*m-35*m]
    },73,4.6,L,22)
   })
 }
 let stage=z<.195?0:z<.42?1:z<.612?2:3;
 let h=567+55*k+12*expand;
 wings(stage,960,428,h);
 let offset=49*(1-k);
 for(let side of [-1,1]){
  let x=960+side*(721+offset);
  alpha(.58,()=>paperWord(side<0?'EX':'EC',x,376,409,268,P,pop(165.088009+(side>0?.095:0),.26)));
  mono(side<0?'I   /   IV':'− 04',x,634,32,L,'center')
 }
 chorusWord(925,P);
}
function onlyCopy(){
 let a=t-165.990943;
 let zz=E(166.24,168.29);
 sheet(N);
 // Eight duplicates slide apart. Left and right panes carry different states.
 for(let sign of [-1,1])for(let j=3;j>=0;j--){
  let start=166.02+j*.041,open=E(166.69+(3-j)*.309,167.32+(3-j)*.315);
  let x=960+sign*(223+j*194+550*(1-pop(start,.51))+1070*open);
  at(x,422,sign*((j*3.4-3)*.015+.19*open),()=>{
   clip(-101,-512,202,1024,()=>{
    sheet(j%2?lapis:deep);
    rule(-99,-500,-99,500,3,L);
    whiteInk('faces'+[3,2,1,0][j],-359,-354,648,648,j%2?I:L);
    mono(String(j+(sign<0?1:5)).padStart(2,'0'),5,-337,42,P,'center');
    at(0,327,-.16,()=>signature(pop(start,.65),P,.61))
   })
  })
 }
 let w=236+zz*1054;
 clip(960-w/2,0,w,866,()=>{
  rect(960-w/2,0,w,866,P);
  dot(960,438,358,B);
  ticks(960,438,371,range(a,0,1.5),B,78,PI,12);
  studyWings(960,450,562,range(a,-.016,1.403),B);
  for(let i=0;i<2;i++){
   let xx=960+(i?1:-1)*491;
   paperWord(i?'1':'0',xx,431,222,395,N);
   rule(xx-85,673,xx+85,673,5,rust)
  }
 });
 if(a>1.84){
  let k=E(167.85,168.77);
  clip(574,0,772,868,()=>ring(960,432,382+398*k,3+8*k,P));
 }
 captionBar(deep,P)
}
function secondStrike(){
 sheet(deep);
 let z=t-168.885943,v=out(z/.183);
 const height=248+255*v,top=512-height*.5;
 const c=z<.21?0:z<.276?1:2;
 const w=2534+238*(1-v),x=960-w*.576;
 // Hold the lid on the same registration line while the aperture opens.
 clip(0,top,1920,height,()=>{sheet(P);eyes(c,x,512-w*.1095,w)});
 rule(0,top,1920,top,5,rust);
 rule(0,top+height,1920,top+height,4,rust);
 for(let k of [0,1]){
  let shift=61*(1-out((z-k*.08)/.21));
  paperWord(k?'UTION':'EXEC',960+(k?shift:-shift),k?928:125,(k?5:4)*240,274,P,pop(168.885943+k*.104,.39))
 }
 // The open eye gets eight unobstructed frames. Close only the strip, never the type.
 const focus=range(z,.41,.675);
 clip(0,top,1920,height,()=>{
  if(focus>0){
   const rr=278-109*out(focus);
   alpha(out(focus*3)*.83,()=>{
     const span=1.41*out(focus);
     for(let k=0;k<4;k++){
      const a=k*PI/2+.079;
      bow(965,513,rr,a,a+span,4,B,k+30);
      arc(965,513,rr+10,a,a+span,1.8,B)
     }
     ticks(965,513,rr+18,out(focus),N,48,0,7)
   });
   let k=out((z-.49)/.18);
   line(42,513,739,513,k,5,B);line(1878,513,1190,513,k,5,B);
  }
  if(z>.706)dot(965,513,1088*E(169.592,169.799),N)
 })
}
function reachBack(){
 sheet(N);
 const q=E(170,171.61),cx=960,cy=432;
 const pinch=E(171.78,172.575);
 for(let j=0;j<6;j++)alpha(.5-.33*pinch,()=>{
  let gap=127+j*61,u=E(169.84+.047*j,171.28+.047*j);
  arc(960,432,gap,PI+.29,PI+.29+T*.84*u,1.3,L);
  arc(960,432,gap+12,PI+.29,PI+.29+T*.89*u,1.5,I);
 })
 dot(cx,cy,193+71*q,deep);
 // Leave the central figure intact until the hands start closing on it.
 alpha(1-.83*pinch,()=>studyWings(960,437,427,step(169.795,170.89),deep));
 if(t>171.78){
  const u=E(171.78,172.68);
  for(let sign of [-1,1]){
   let x0=cx+sign*(840-836*u);
   rule(x0,17,x0,860,7,P);rule(x0+sign*17,17,x0+sign*17,860,1.8,I)
  }
 }
 for(let s of [-1,1]){
  const k=E(169.87+(s+1)*.095,171.78);
  const pull=E(171.78+(s>0?.053:0),172.578);
  const gap=563-235*k-304*pull;
  const y=438+80*sin(k*PI)-7*pull;
  at(cx+s*gap,y,s*(.17-.25*pull),()=>{
   if(s>0)G.scale(-1,1);
   grip(0,0,1302,0,3);
  })
 }
 // The fingers stop first. The fold is the last moving mark before the tear.
 if(t>171.82)line(960,872,960,0,E(171.85,172.68),6,rust);
 captionBar();
}
// A torn blue sheet is kept under each outer wing. The cream register is
// drawn before the cel: at full extension it disappears behind both wings.
function lastStrike(){
 const z=t-172.686943,q=out(z/.382),full=E(173.022,173.22);
 sheet(P);
 const cx=960,cy=430;
 const spread=460*q+25*sin(PI*q);
 const h=683+157*q;
 const stage=z<.11?1:z<.37?2:3;
 const half=435;
 dot(cx,cy,396*q,N);
 alpha(.55,()=>corona(cx,cy,245,680,q,B,0,96));
 for(const side of [-1,1]){
   // The deckle edges share one fracture line at the start.
   brokenSheet(side,spread,side*.088*q,deep,B,21,()=>{
    alpha(1-.82*q,()=>paperWord('EXECUTION',0,-15,1940,284,P));
    alpha(q*.58,()=>{
     const u=out((z-.089)/.24);
     for(let i=0;i<35;i++){
       const dy=(i-17)*30,sz=182+326*(.33+.67*rand(i+37));
       const d=16+64*rand(i+7);
       line(side*d,dy*.55,side*sz,dy*1.23,u,i%6===0?4.4:1.65,I)
     }
    })
   })
 }
 // Ink caught on the two edges, pulled diagonally by the last pose.
 alpha(q,()=>{
   for(let side of [-1,1]){
     const rx=cx+side*half;
     line(rx,45,rx,808,1,6,N);
     line(rx+10*side,45,rx+10*side,808,1,1.6,B);
     line(rx,45,rx-143*side,45,1,4,B);
     line(rx,808,rx-143*side,808,1,4,B);
   }
 });
 // Lift the first pose from behind the tear, then place the tips in front.
 const aperture=stage===1?max(2,spread+34*q):1010;
 clip(cx-aperture,0,2*aperture,855,()=>wings(stage,cx,cy,h));
 if(full>0)for(let side of [-1,1]){
   const head=out(full),fade=1-E(173.22,173.467);
   alpha(.86*fade,()=>{
    for(let j=0;j<5;j++){
     const a=side*(628+7*j),dx=126+rand(j*8)*139;
     const yy=194+18*j;
     line(cx+a,yy,cx+a+side*dx,yy-85+36*j,head,j===2?6:2.3,P);
    }
   })
 }
 chorusWord(925,N)
}
function holdStill(){
 sheet(P);
 // Three stops. Hit a wingtip, wait four frames, then cut to the folded pose.
 const cx=960,cy=439;
 const a=E(173.618,174.036),b=E(174.111,174.460),c=E(174.53,174.793);
 const finish=E(174.86,175.076),open=E(175.10,176.48);
 const converge=.32*a+.29*b+.25*c+.14*finish;
 const w=1490-260*a-194*b-524*c-46*finish+1462*open;
 const hh=859-19*a-85*b-57*c-13*finish-365*open;
 const h=840-12*a-118*b-62*c-19*finish;
 const stage=t<174.103?3:t<174.527?2:t<174.86?1:0;
 clip(cx-w*.5,cy-hh*.5,w,hh,()=>{
  sheet(N);
  alpha(1-converge,()=>corona(cx,cy,212,1115,1-converge,'#8395d0',0,108));
  for(let j=0;j<4;j++){
   let r=396-j*21;
   ring(cx,cy,r-109*converge,2,I)
  }
  wings(stage,cx,cy,h)
  if(open>0){
    const ph=E(175.152,176.29);
    clip(cx-991*ph,cy-hh*.5,1982*ph,hh,()=>{
     sheet(P);eyes(t<175.68?0:t<175.801?1:2,-321,cy-256,2322)
    })
  }
 })
 for(let sign of [-1,1])for(let j=0;j<4;j++){
  let x0=cx+sign*(w/2+5+j*(27+94*converge)),dx=sign*39;
  rule(x0,cy-hh*.5,x0,cy+hh*.5,j?2:8,N);
  if(j&&converge>.45)at(x0+dx,cy,sign*PI/2,()=>paperWord('TRAPPED',0,0,hh,69,j===2?B:I))
 }
 for(let sign of [-1,1]){
  let y=cy+sign*(hh*.5+8);
  rule(960-w/2,y,960+w/2,y,5,N);
  rule(960-w/2,y+sign*9,960+w/2,y+sign*9,1.8,N)
 }
 if(open>.6)alpha(range(open,.6,.97),()=>{
   let k=E(176.03,177.2);
   bow(971,464,141+89*k,PI,PI+PI*k,8,B)
 })
 rect(0,881,1920,199,P);lyric(960,1011,111,N,1645)
}
function learn(){
 sheet(P);
 let p=step(177.220943,179.739);
 let cx=1411,cy=430;
 for(let i=1;i<=4;i++){
  let r=239+28*i;
  alpha(.58,()=>arc(cx,cy,r,-PI*.95,-PI*.95+T*range(p,i*.08,.86+.03*i),1.9,I))
 }
 let u=E(177.3,179.85);
 ticks(cx,cy,363,u,N,72,PI,9);
 bow(cx,cy,313,PI,PI+T*u,9,B);
 at(cx,cy,T*u,()=>{rule(0,0,-312,0,4,N);dot(-312,0,13,B);dot(0,0,13,N)});
 writeOn('x² + y² = r²',cx,400,64,438,step(178.10,179.28),N,U,'')
 if(t>178.96)writeOn('r = 1',cx,543,71,360,step(178.96,179.73),N,U,'')
 studyFace(3,1034,0,0,p,wink(179.5));
 if(t<179.904943){rect(0,876,1920,204,P);lyric(960,1008,92,N,1720);return}
 let section=t<180.134943?1:t<180.364943?2:3;
 let a=E(179.904943,180.425),z=pop(180.366,.37);
 let wide=303+110*a;
 dot(cx,cy,wide,N);
 ring(cx,cy,wide+10,3,B);
 if(section===3)clip(1000,0,920,870,()=>corona(cx,cy,wide+18,682,z,B,0,83));
 for(let i=0;i<section;i++)ring(cx,cy,206-i*33,4+i*5,P);

 rect(0,882,1920,198,P);rule(0,882,1920,882,1.45,I);
 for(let j=0;j<section;j++){
  let q=pop([179.904943,180.134943,180.364943][j],.126);
  if(q)alpha(q,()=>big(['LO','O','OVE'][j],960+(j-1)*415,1032+51*(1-q),175,B))
 }
 if(z)line(1002,cy,1861,cy,z,6,rust)
}
function releasePaper(){
 if(t<165.088009)unseal();
 else if(t<165.990943)firstStrike();
 else if(t<168.885943)onlyCopy();
 else if(t<169.798943)secondStrike();
 else if(t<172.686943)reachBack();
 else if(t<173.617943)lastStrike();
 else if(t<177.220943)holdStill();
 else learn()
}
