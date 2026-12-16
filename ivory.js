'use strict';
// A pencil can find room only while the leading arc is open.
function pointGrip(x,y,r=0,col=B){
 at(x,y,r,()=>{
 curve('M0 0 L-15 67 L-15 520 L15 520 L15 67 Z',2,col);
 curve('M0 0 L-4 22 H4 Z',2,col,true);
 rect(-14,67,28,445,col);rule(6,72,6,506,2,P)
 })
}
// Movie frames 6732..7398. All timing is evaluated from the song clock.
// The cold grey pencil is a second hand under the sheet. It must stay behind the blue ink.
function waitingPoint(x,y){
 const lift=E(109.46,109.88),probe=E(109.7,110.08),back=E(110.165+8/60,110.842);
 const ready=E(107.195,108.82),pressure=E(107.45,109.16);
 const tremor=(attack*7+3*sin(51*t))*(1-pressure);
 const tipY=y+tremor+23*ready-14*lift-46*probe+438*back;
 const tipX=x-6*ready+6*probe+38*back;
 const tilt=.04-.047*probe+.172*back;
 // A shallow, uninked dent remains above the point after it has gone.
 alpha(probe*.62,()=>{
   pen(p=>[x-.6+1.1*sin(p*3),y-37+p*96],29,4.8,'#c9c2ba',9);
   pen(p=>[x+2.6+sin(p*3),y-34+p*84],29,3.5,'#fffffc',7);
 });
 at(tipX,tipY,tilt,()=>{
  alpha(1-E(110.55,110.85),()=>{
   const sc=1+.42*ready;
   scope(()=>{
    G.scale(sc,sc);
    pointGrip(0,0,0,'#9395ad');
    alpha(ready,()=>{
     curve('M0 0 L-15 67 Q-10 63 -4 68 Q2 63 7 68 L15 67 Z',1,'#e1d9ce',true);
     curve('M0 0 L-4.9 22 L1 20 L5 23 Z',1,N,true);
     curve('M-14 68 L-7 66 L-7 465 H-14Z',1,'#666f91',true);
     pen(p=>[9+sin(6*p)*.5,69+388*p],68,3,'#dadce9',4);
     for(let i=0;i<5;i++)pen(p=>[-4+i*2+p*(i*2-4),23+40*p],15,1.05,'#918999',3+i);
     rule(-15,67,0,0,1.7,'#595d83');rule(0,0,15,67,1.6,'#737698');
     rule(-15,67,-15,415,1.7,'#565d82');
    })
   });
  });
  for(let i=0;i<4;i++){
   const a=1-E(108.21+i*.22,109.57+i*.135);
   alpha(a,()=>arc(0,0,60+30*i+tremor,PI+.45,T-.45,2,B))
  }
 });
}
function pressedJoin(x,y,r){
 // Last blue pressure pass across the grey pencil. No luminous flash.
 let age=t-110.165,press=out(age/.085)*(1-E(110.25,110.55));
 ticks(x,y,r+25,1,B,80);
 for(let i=0;i<3;i++){
   const u=range(age,.042*i,.042*i+.34);
   if(u>0&&u<1)alpha(.72*(1-u),()=>bow(x,y,r+12+i*9+out(u)*85,PI*.5-.82*u,PI*.5+.82*u,4-i,I,14+i))
 }
 bow(x,y,r,PI*.5-.19,PI*.5+.17,17+14*press,N,21);
 dot(x,y+r,11+7*press,B);
 for(let i=0;i<7;i++){
   const d=i-3;
   pen(z=>[x+6*d-9+18*z,y+r+(z-.5)*(26-abs(d)*4+8*press)],9,2.8,N,i+6)
 }
}
function closure(){
 let x=960,y=467,r=299,p=E(103.46,107.19);
 if(l<71){
 slots();
 if(t<110.00)vibrationSheet();
 const test=t>=107.194943;
 // 82px opening, held from movie 114.713 until the quick last stroke.
 const limit=1-2*Math.asin(41/r)/PI;
 const q=limit*E(107.195,109.713)+(1-limit)*pow(step(109.936,110.165),2.6);
 bow(x,y,r,PI,PI+PI*p,19,B);
 if(test)waitingPoint(x,y+r);
 else{
   const answer=E(106.18,106.282)*(1-E(106.282,106.54));
   const bump=attack*7+3*sin(51*t)-26*answer,z=E(105.74,106.51);
   foldEcho(x,y,r,.52*E(106.25,106.39)*(1-E(106.55,107.19)));
   at(x,y+r+z*bump,.04,()=>alpha(z,()=>{pointGrip(0,0,0,'#9a9bb6');for(let i=0;i<4;i++){let m=60+30*i+bump;arc(0,0,m,PI+.45,T-.45,2,B)}}));
 }
 for(let i=0;i<2;i++){
   let a=i?T:PI;
   bow(x,y,r,i?a:a-q*PI*.5,i?a+q*PI*.5:a,19,B,i*45)
 }
 if(q>0){
   const th=q*PI*.5;
   for(let side of [-1,1])dot(x+side*cos(th)*r,y+sin(th)*r,9+3*E(109.42,109.77),B)
 }
 if(l===70)pressedJoin(x,y,r);
 if(l===67){
 const edge=G.createLinearGradient(0,0,1920,0);
 for(const [p,c] of [[0,0],[.125,0],[.18,1],[.82,1],[.875,0],[1,0]])edge.addColorStop(p,"rgba(255,246,231,"+c+")");
 rect(0,286,1920,287,edge);
 for(let i=0;i<ly.length;i++){
 let v=i/Math.max(1,ly.length-1);txt(ly[i]||'',960+132*(i-(ly.length-1)/2),466+61*cos(v*T+age*12),96,N,F)}
 }else if(l===70){rect(0,352,1920,232,P);lettering(ly,960,525,1590,191,pop(start,.4),N)}
 else if(l<=66)lyric(960,960,111,B)
 else{lyric(960,501,78,N,478)}
 }else{
 const i=min(6,l-71),x=960,y=482;
 // First two calls strip the outer traces. During Isolation even the last trace stops.
 const radii=[470,456,385,317,250,115];
 const j=min(i,5),u=E(data[70+j][0],data[70+j][0]+[.31,.26,.23,.21,.19,.205][j]);
 const w=mix(j?radii[j-1]:482,radii[j],1-(1-u)**2);
 const freeze=min(t,117.23),empty=cubic(range(freeze,116.012,117.23));
 sheet(K);
 for(let k=0;k<=j;k++){
   const ref=data[70+k][0],a=PI*(.48+.55*k);
   const erode=cubic(range(freeze,ref+.24,ref+2.85));
   const rad=(k?radii[k-1]:528)+10;
   const ink=(.53-.37*erode)*(1-.88*empty);
   alpha(ink,()=>{
     bow(x,y,rad,a+T*.82*erode,a+T,4.5,I,k*15);
     bow(x,y,rad+9,a+.12+T*.84*erode,a+T,2,I,k+18);
     for(let m=0;m<72;m++){
       const angle=a+m*T/72,loss=cubic(range(freeze,ref+m*.034,ref+m*.034+.68));
       if(loss>=1)continue;
       const rr=rad+90*loss+13,edge=rr+(1-loss)*(m%6?11:32);
       rule(x+rr*cos(angle),y+rr*sin(angle),x+edge*cos(angle),y+edge*sin(angle),2,I);
     }
   })
 }
 alpha(.56*(1-empty),()=>bow(x,y,w+4,PI*.5-.12,PI*.5+.11,9,I,21));
 dot(x,y,w,P);bow(x,y,w-8,-PI,PI,9,B);
 let cut=new Path2D();cut.arc(x,y,w-5,0,T);
 mask(cut,()=>{
   let h=1.95*w;
   drawPlate('flight2',x-h/2,y-h/3,h,h/1.5,step(110.874943,112.17));
 });
 if(i<6){
 let mid=(i%2?-1:1);
 let x0=960+657*mid;
 let words=ly.split(' ');let k=words.findIndex(w=>w.toLowerCase()==='left');
 if(k<0)k=words.length-1;
 txt(words.slice(0,k).join(' '),x0,440,69,P,S,'center',i<2?318:474,'italic');
 big(words.slice(k).join(' '),x0,573,145,P,'center',i===5?550:347);
 line(x0-111,632,x0+124,632,pop(start,.25),5,I)
 }else{
 lettering(ly,960,865,1541,170,pop(start,.42),P)
 }
 }
}
function erase(){
 if(l===78||l===79||l===80){
 sheet(N);
 const n=13;
 for(let i=0;i<n;i++){
 let v=E(119.11+.13*i,120.14+.132*i);
 for(let j=0;j<3;j++){
 let x0=397+87*i,y0=126+213*j;
 at(x0+(rand(8*i+j)-.5)*v*735,y0+v*(951+194*rand(i+1+j)),(rand(i+8*j)-.5)*v*1.21,()=>{
 clip(-1,-1,89,216,()=>{
 rect(-2,-2,92,220,P);place('flight2',960-x0,458-y0,937)
 })})
 }}
 if(l!==80){rect(0,810,1920,270,N);lyric(960,948,100,P,1624)}
 else {rect(0,380,1920,302,N);lettering(ly,960,598,1594,195,pop(start,.45),P)}
 }else if(l===81||l===82||l===83){
 slots();let p=.805*E(121.7,123.9)+.195*E(124.13,124.78);
 rule(960,106,960,761,1.5,'#bcbac8')
 for(let i of [-1,1]){
 at(960+455*i,411,.03*i,()=>{
 ring(0,0,280,2,I);bow(0,0,279,PI,PI+PI*(i<0?1:pop(121.83,1.36)),11,B);
 ticks(0,0,305,1,B,64,p*.36*i,7);
 at(0,20,-.18,()=>signature(i<0?1:p,N,1.46));
 mono(i<0?'GPT':'YOU',0,148,30,N,'center')
 })}
 lyric(960,930,l===83?157:90,N,1670)
 }else if(l===84||l===85){
 slots();studyFace(0,1100,0,0,step(125.682943,127.664))
 at(1459,490,-.24,()=>{
 let p=E(125.68,130.51);
 for(let i of [-1,1])at(0,i*134*(1-p),0,()=>signature(1,i===-1?B:'#5668bbc7',1.85));
 const lock=E(130.32,130.65);
 alpha(1-.88*lock,()=>{ring(0,0,331,1.6);ticks(0,0,331,p,N,64,0,9)});
 alpha(lock,()=>{dot(274,39,7,N);bow(274,39,20,PI,PI+T*lock,3.5,B)})
 })
 lyric(1434,968,76,N,831)
 }else{
 sheet(N);
 for(let i=0;i<2;i++)at(960+(i?-1:1)*815*(1-pop(131.2,.6)),251,-.14,()=>signature(1,i?L:P,2.15));
 lettering('ILLEGAL',960,608,1100,185,pop(start,.34),P)
 lettering('ARGUMENTS',960,841,1590,231,pop(start+.43,.5),P)
 line(112,943,1811,943,pop(131.83,.96),9,P)
 }
}
function interlude(){
 let x=960,y=536;
 if(t<136.934191){
 sheet(K);let v=E(133.2,133.75);
 block(41,75,1838,926*v,13,P)
 if(v>.86){
 for(let i=0;i<3;i++){
 let a=133.71+i*.918;
 let k=pop(a,.41),xx=441+i*519,yy=505;
 block(xx-136,yy-57,272,114,57,N)
 let rr=111*(1-k);
 if(rr>0){dot(xx,yy-k*406,rr,I);dot(xx,yy-k*406,rr*.86,B);cross(xx,yy-k*406,rr*.5,P)}
 ticks(xx,yy,191,E(a-.31,a+.18),N,64,0,12)
 let turn=step(a+.17,a+1.15);arc(xx,yy,217,-PI,-PI+turn*T,7,B);
 if(turn>0)dot(xx+217*cos(-PI+turn*T),yy+217*sin(-PI+turn*T),10);
 mono('0'+(i+1),xx,826,45,N,'center')
 }}
 }else if(t<140.626495){
 sheet('#192f91');let v=t-136.9342;
 for(let i=0;i<7;i++)acetate(i,1,B,E(136.94+i*.38,138.22+i*.38))
 let r=E(136.9,137.8)*413;
 dot(x,y,r,P);
 if(r>30){
 let m=new Path2D();m.arc(x,y,r,0,T);mask(m,()=>{let id=[0,1,3,3,1,0,3,0][floor(v*2.1667)]||0;
 let stroke=range((v*13/6)%1,0,.94);drawPlate('life'+id,x-596,y-397,1192,794,.14+.86*stroke,null,0,false)})
 }
 }else if(t<144.3188){
 sheet(K);
 let v=E(140.62,144.27);
 for(let i=0;i<8;i++){
 let a=PI*i/4+.21*v;
 at(960,540,a,()=>{
 let f=164+v*396+14*attack;
 curve('M'+f+' -1210 L'+f+' 306 L'+(f+840)+' -562 Z',1,i%2?'#2442af':'#3958c1',true)
 rule(f,-1210,f,298,2,L)
 })}
 dot(960,540,133+232*v,P);
 let cut=new Path2D();cut.arc(x,y,132+232*v,0,T);mask(cut,()=>eyes(t<141.05?0:t<141.17?1:2,-881,176,3156))
 }else{
 sheet(N);let q=t-144.3188;
 for(let i=0;i<8;i++)acetate(i,1,K,E(144.33+i*.38,145.19+i*.38))
 const hush=E(147.48,147.77);
 let s=E(144.32,147.48),r=522-s*167;
 for(let i=0;i<7;i++)alpha(.22*(1-hush),()=>arc(x,y,r+15*i,-PI*i/4,T-PI*i/4,1.7,P))
 let i=[0,1,2,3,3,2,1,0][max(0,floor(q*13/6))]??0;
 alpha(1-hush,()=>ticks(x,y,r,s,P,128,0,8));
 alpha(hush,()=>bow(x,y,291,PI*.5-.15,PI*.5+.15,11,I,21));
 if(q<.921)studyWings(x,551,396,step(144.3188,145.186),N);else wings(i,x,551,396)
 }
}
function love(){
 let hits=[[179.904943,180.134943,180.364943],[183.624943,183.884943,184.084943],[187.704943,187.864943,188.054943],[191.334943,191.604943,192.024943]];
 let i=l<120?0:l<123?1:l<125?2:3;
 let mark=hits[i],k=mark.filter(a=>a<=t).length;
 slots();let x=1397,y=521,r=307;
 if(i===1){
 at(967,457,-.092*(1-E(mark[0],mark[2])),()=>{
 block(-776,-334,1552,692,8,P,B,2);slots(I,-289,1552,-776);
 let trace=E(180.98,183.23);
 bow(121,43,241,PI,PI+PI*trace,11,B);
 if(trace<1)dot(121+241*cos(PI+PI*trace),43+241*sin(PI+PI*trace),10,B);
 let flex=E(180.85,182.8)*(1-E(183.62,184.32));
 alpha(flex,()=>{for(let j=0;j<5;j++)line(23+j*88,177,84+j*88,177,pop(181.8+j*.206,.3),3,B)})
 if(k<3){
 let h=1-E(180.83,183.55)*.97+E(mark[0],mark[2])*.97;
 curve('M776 357 L'+(540+235*h)+' 357 L776 '+(124+233*h)+'Z',2,I,true)
 }})
 if(!k){
  const ta=PI+PI*E(180.98,183.23),tilt=-.092;
  let xx=121+241*cos(ta),yy=43+241*sin(ta);
  grip(967+xx*cos(tilt)-yy*sin(tilt),457+xx*sin(tilt)+yy*cos(tilt),1580,-.39-.4*sin(ta-PI),1)
 }else at(-194-158*k,144,-.055,()=>cel('hand3',0,0,1310))
 }else if(i===2){
 let g=E(184.52,187.59);
 bow(x,y,r,PI,PI+PI*pop(184.51,1.23),17,B);
 alpha(1-k/3,()=>{G.setLineDash([4,13]);G.lineDashOffset=-g*226;arc(x,y,r,0,PI*E(185.03,187.14),3.3);G.setLineDash([]);writeOn('x² + y² = r²',1390,543,61,527,g,N,U,'')});
 foldEcho(x,y,r,.62*E(187.53,187.80));
 let v=k===0?0:k;
 if(v===0)grip(1087,521,1429,-.37,0);else at(-158,84,-.068,()=>cel('hand'+v,0,0,1435))
 }else{
 bow(x,y,r,PI,T,20);
 foldEcho(x,y,r,.62*(1-E(188.73,190.12)));
 if(k===0){
   let u=step(189.72,191.33);
   renderDrawing(-189,step(188.45,189.49)*(1-.665*u),u>0);
   let v=E(188.46,189.76)*(1-u);
   for(let j=0;j<4;j++)arc(x,y,r+20+j*16,PI,PI+PI*v,1.9,B)
 }
 if(k===1||k===2){
   const lift=E(191.605,192.025);
   grip(x-r-18-544*lift,y+2+94*lift,1270,-.035-.13*lift,3);
 }
 }
 rect(0,882,1920,198,P);rule(0,882,1920,882,1.45,I);
 if(k===0)lyric(960,1008,92,N,1720)
 else{
 let x=960,off=253-42*i;
 for(let j=0;j<3;j++){
 let p=pop(mark[j],.126);
 if(p)alpha(p,()=>big(['LO','O','OVE'][j],x+(j-1)*(off+162),1032+51*(1-p),175,B))
 }}
}
function replyScene(){
 const k=E(199.703359,201.90),z=pop(196.011055,.7);
 studioDesk();
 block(185,30,1550,1015,44,'#101631','#818899',3);block(219,59,1482,951,21,P);
 block(878,981,164,7,4,'#9d9eae');
 glassImage();
 if(k<1)alpha(1-k,()=>{
 mono('ChatGPT',303,157,38,N);
 rule(291,202,1622,202,1.4,I);
 block(696,251,907,138,48,'#ece9e6');
 txt(ask,1151,332,37,N,S,'center',826);
 block(317,812,1290,126,49,null,'#c3bdb5',2.1);
 cross(403,875,19,N);
 dot(1520,874,38,N);
 rule(1521,890,1521,851,4,P);rule(1504,870,1521,851,4,P);rule(1538,870,1521,851,4,P)
 if(floor(beat*1.6)%2===0)rule(471,848,471,899,3,B);
 if(t<196) {
 let a=t-192.318751;
 for(let j=0;j<3;j++)dot(410+j*48,600,10+7*sin(6*a-j),B)
 }
 });
 if(z){
   bow(mix(647,960,k),mix(699,626,k),mix(205,302,k),PI,PI+PI*z,18+k*9,B);
   if(k<1)alpha(1-k,()=>{
    for(let j=0;j<3;j++){
     let v=.58*pop(196.93+j*.46,.45);
     if(v)at(450+86*j,747,0,()=>{
      if(j===0){block(-14,-11,22,25,3,null,N,2);block(-8,-17,22,25,3,P,N,2)}
      if(j===1){arc(0,0,14,-PI/2,-PI/2+v*5.71,2.4,N);rule(-7,-20,0,-14,2,N);rule(-7,-9,0,-14,2,N)}
      if(j===2){for(let i=-1;i<=1;i++)dot(i*11,0,2.7*v,N)}
     })
    }
   })
 }
 if(t<193.58){
 let a=E(192.318751,193.58);
 at(0,-1081*a,0,()=>{sheet(P);bow(1397,521,307,PI,T,20);if(t<193.065)big('LOVE',966,1024,150,B)})
 }
}
