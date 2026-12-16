'use strict';
function math(){
 const cx=1280,cy=524;
 if(t<33.319){
 slots();stamp('i   /   P (x, y, z)','01');
 let u=t-29.395,pr=pop(30.96,.75),r=.06+u*.24;
 let ps=[];
 for(let i=0;i<8;i++){
  let x=(i&1?1:-1),y=(i&2?1:-1),z=(i&4?1:-1);
  let xx=cos(r)*x+sin(r)*z,zz=-sin(r)*x+cos(r)*z;
  ps.push([cx+mix(335*cos(T*i/8),xx*244,pr),cy+mix(335*sin(T*i/8),y*207+zz*127,pr)])}
 alpha(.25,()=>{rule(743,cy,1920,cy,1.5);rule(cx,62,cx,1010,1.6);ring(cx,cy,417);ticks(cx,cy,418,E(29.4,31.09),B,96,PI)})
 arc(cx,cy,335,-PI/2,-PI/2+T*pop(29.395,1.5),1.4);
 for(let i=0;i<8;i++){
 let p=pop(29.47+i*.172,.2),[x,y]=ps[i];
 for(let k of [1,2,4])if(i&k){
 let a=ps[i-k];alpha(pr,()=>line(x,y,...a,pop(30.91+.077*i,.51),4.5))}
 if(p>0){dot(x,y,(10+22*(1-p)+2*attack)*p);mono(String.fromCharCode(65+i),x+16,y-12,23)}
 }
 if(l===13){txt("If I’m a",106,428,86,N,S,'left',550,'italic');sweep(()=>big("set of",94,595,191,B,'left',590),29.88,.64);sweep(()=>big("points",94,759,191,B,'left',602),30.36,.53)}
 else if(l===14){lyric(92,542,84,N,702,'left');line(97,590,710,590,pop(31.25,1),5)}
 else if(l===15){big('3',135,687,554,B,'left');mono(ly,104,813,66,N,'left',670);for(let i=0;i<3;i++)line(445+i*60,687,445+i*60,360-i*70,pop(start+i*.06,.19),5)}
 else if(l!==12)lyric(98,530,68,B,680,'left');
 let h=E(33.09,33.32);if(h)dot(cx,cy,1450*h,P);
 const take=E(32.74,33.102),move=E(33.064,33.319);
 if(take)dot(mix(ps[2][0],1157,move),mix(ps[2][1],549,move),take*16,N)
 }else if(t<37.011){
 // The blue arc issued by her hand has its own moving brush head.
 const a=PI+T*E(33.35,36.59),x=1458,y=549,r=301;
 slots();
 clip(1161,0,759,1080,()=>alpha(.35,()=>{ring(x,y,r);ring(x,y,r+98);ticks(x,y,r+75,step(33.32,36.27),B,96,PI,9);rule(x-414,y,x+410,y);rule(x,94,x,968)}))
 renderDrawing(-132,step(33.31,36.34))
 bow(x,y,r,PI,a,23);
 let xx=x+r*cos(a),yy=y+r*sin(a);
 if(a<T||l===18)rule(x,y,xx,yy,2.2,N);dot(xx,yy,16-7*E(33.425,34.275),N);cross(x,y,12);
 if(l===18){arcText(ly,x,y,r+35,-1.57,2.94,70,B,F,'bold',1);hand('2 π r',x,y+124,65)}
 else {lyric(x,y+112,65,N,490);if(a<T)hand('r',mix(x,xx,.65)+14,mix(y,yy,.65)-14,36)}
 }else if(t<40.68){
 slots();stamp('ii   /   y = sin θ','02')
 const p=t-37.011,x0=393,y0=557,r=229,a=p*3.08,end=E(37.19,38.61),s=106;
 alpha(.25,()=>{for(let i=0;i<15;i++)rule(x0+i*s,213,x0+i*s,895,1.2);for(let i=-2;i<=2;i++)rule(69,y0+r*i/2,1852,y0+r*i/2,1.3)})
 rule(69,y0,1852,y0,2);ring(x0,y0,r,2);ticks(x0,y0,r,1,B,64,0,7);
 let f=x=>y0-r*sin(a-(x-x0)/s);
 let x1=x0+r*cos(a),y1=f(x0);
 line(x0,y0,x1,y1,1,9);dot(x0,y0,6);dot(x1,y1,13);
 G.setLineDash([6,8]);rule(x1,y1,x0,y1,2);G.setLineDash([]);dot(x0,y1,7);if(end>0&&end<1)dot(x0+1470*end,f(x0+1470*end),10,N);
 if(end>0)pen(z=>{let x=x0+1470*z*end;return[x,f(x)]},max(4,ceil(end*240)),13);
 if(l<=19){lyric(1244,209,118,B,1100)}
 else{
 let x=1300+134*sin(p*1.6),y=f(x),angle=Math.atan(r*cos(a-(x-x0)/s)/s)
 clip(0,247,1920,745,()=>at(x,y,angle,()=>{line(-456,0,456,0,pop(38.55,.35),5,N);dot(0,0,11,N)}))
 if(l===20)lyric(1127,190,86,B,1350);else lyric(1115,196,138,N,1170,'center',F,false)
 }
 }else{
 const p=t-40.68,k=pop(40.68,.45);
 sheet(N);slots('#667cd2');
 let q=sin(p*1.5);
 for(let i=0;i<16;i++){
 let r=363+i*16+q*30*(i/16),a=PI*.18*i-.6*p;
 alpha(.62*(1-i/18),()=>arc(960,532,r,a,a+T*step(40.68+i*.06,42.6+i*.04),1.7,I))
 }
 const orb=z=>[960+687*cos(z),538+565*sin(z)*cos(z)];
 let progress=(1-Math.exp(-p*1.25))*.993;
 pen(z=>orb(PI*.5+z*T*progress),340,27,P,2);
 dot(...orb(PI*.5+T*progress),13+4*attack,P);alpha(E(41.83,43.1),()=>ring(960,538,17,2.5,I));
 if(l<=22){lyric(960,166,93,P,1510);hand('x → ∞',471,572,80,P)}
 else if(l===23)lyric(960,955,86,P,1450)
 else {clip(0,0,1920,1080,()=>{rect(0,395,1920,268,P);lyric(960,603,212,B,1680,'center',F,false)});line(111,712,1810,712,pop(43.48,.64),8,P)}
 }
}
// register the corners and the three holes independently on each sheet
function acetate(i,p,col,leave=0){
 const ang=(rand(i+19)-.5)*.7,dx=(rand(88+i)-.5)*273,dy=(rand(i+39)-.5)*156;
 at(960+dx+leave*(i%2?1980:-2060),535+dy-105*(1-p)+leave*1094,ang+(1-p)*.32+leave*(i%2?.25:-.24),()=>{
 alpha(.164*p,()=>block(-870,-491,1740,982,21,col));
 alpha(.47*p,()=>{block(-870,-491,1740,982,21,null,L,2.4);block(-864,-485,1728,970,18,null,I,1.2);slots('#f2eee2',-448,1740,-870);for(let s of [-1,1])cross(809*s,437,12,L)})
 })
}
const autograph='M-147 42 Q-45 -117 -65 3 C-95 126 -153 15 -63 -10 C-9 -29 -48 72 -17 16 Q3 -36 -8 34 L15 6 Q-8 55 39 -6 T57 20 Q32 51 71 14 C126 -40 160 -4 113 8 Q-13 28 -101 55 L148 21';
const nibPath=document.createElementNS('http://www.w3.org/2000/svg','path');
nibPath.setAttribute('d',autograph);
const autographLen=nibPath.getTotalLength(),autographPath=new Path2D(autograph);
function signature(p,col,r=1){
 if(p<=0)return;
 scope(()=>{G.scale(r,r);
  if(p<1){
   G.setLineDash([autographLen*p,autographLen*2]);
   let pt=nibPath.getPointAtLength(autographLen*p);
   dot(pt.x,pt.y,4,col)
  }
  G.strokeStyle=col;G.lineWidth=4.7;G.stroke(autographPath)
 })
}
function sunset(){
 studioDesk();
 block(185,30,1550,1015,44,'#101631','#818899',3);block(219,59,1482,951,21,P);
 block(878,981,164,7,4,'#9d9eae');
 bow(960,626,302,PI,T,27,B);
 alpha(E(201.9,202.51),()=>arc(962,628,310,3.3,4.97,1.7,'#3856c3ae'));
 overlayPaper();
 light=1-E(210.92,211.76)
}
