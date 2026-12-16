'use strict';
const ask="Let's draw a circle. One stroke each. You go first.";
function lettering(s,x,y,w,h,p,c=B,fn=F,st='bold'){
 let a=[...s],u=w/a.length;
 a.forEach((ch,i)=>{
 const j=out((p*(a.length+2)-i)/3);
 alpha(j,()=>txt(ch,x-w/2+u*(i+.5),y+h*.23*(1-j),h,c,fn,'center',u*1.02,st))
 })
}
function place(key,x,y,w,h){
 const im=A[key];let height=h||im.height/im.width*w;cel(key,x-w/2,y-height/2,w,height)
}
function needles(x,y,rad,v,col,n=48,shift=0){
 for(let i=0;i<n;i++){
 let a=i*T/n+shift,d=rad*(1.12+rand(i+43)*.94);
 let span=rad+(d-rad)*sat(v*1.98-i/n);
 if(span>rad)rule(x+cos(a)*rad,y+sin(a)*rad,x+cos(a)*span,y+sin(a)*span,1+rand(i+45)*3,col)
 }}
function eyeBand(y,i,height=423,off=0){
 clip(0,y,1920,height,()=>{rect(0,y,1920,height,P);eyes(i,-100+off,y-17,2120)})
 rule(0,y,1920,y,3,N);rule(0,y+height,1920,y+height,3,N);
}
function intro(){
 if(l<3){
 sheet(K);light=.34+.66*pop(.02,.26);
 let p=pop(.11,1.41),x=960,y=454;
 let v=pop(1.42,.23);
 line(0,y,x-109,y,p,6,L);
 bow(x,y,103,PI,PI+T*sat(2*p-1)*.914,9,P)
 if(t>1.03)alpha(pop(1.03,.19)*(1-v),()=>{
    const a=PI+T*sat(2*p-1)*.914;
    dot(x-103,y,5,P);dot(x+103*cos(a),y+103*sin(a),6,P)
 })
 if(t>1)line(x,y-133,x,y-15,pop(1,.2),10,P);
 if(v){dot(x,y,119*v,P);dot(x,y,103*v,B);line(x,y-60,x,y,1,7,P);arc(x,y,51,-1,PI+1,6,P)}
 lyric(960,751,96,P);
 mono('M I L I',84,1014,22,I)
 if(t>2.39)alpha(.62,()=>{for(let i=0;i<3;i++){let u=E(2.39+i*.08,2.915+i*.08);if(u)at(960,232-1120*(1-u),.04*(i-1),()=>block(-813,-483,1626,966,8,'#d9deef29',P))}})
 }else if(l<=6){
 sheet(N);
 for(let i=0;i<4;i++)at(960,540-(1-pop(2.53+i*.127,.38))*1098,(i-1.5)*.016,()=>{
 block(-910,-486,1820,972,8,i===3?P:'#c3c9db',N);slots('#949abc',-443,1820,-910)})
 for(let i=0;i<3;i++){
 const v=pop(3.86+i*.46,.21);if(v){dot(252+i*708,99,16*v,N);dot(253+i*708,96,10*v,I)}}
 if(l===3){lettering(ly,960,630,1620,228,pop(start,.55));line(118,715,1780,715,pop(start+.23,.46),12)}
 else if(l===4||l===5){lyric(960,585,136,N,1550)
 for(let i=0;i<3;i++)cross(438+i*521,745,19*pop(3.85+i*.46,.31))}
 else{
 lettering(ly,960,611,1630,154,pop(start,.42),B);line(172,681,1737,681,pop(start,.79),12)
 }
 }else if(t<11.069943){
 slots();stamp('01    /    YOU','→');
 let p=sat((t-7.38)/1.85),str=ask.slice(0,ceil(p*ask.length));
 block(307,286,1306,362,45,'#eae9e5',B,2)
 let x=390;mono('YOU',x,374,31,N);
 if(l<8)for(let j=0;j<3;j++){let u=pop(9.27+j*.178,.35);if(u)dot(1344+39*j,363,8*u,N)}
 txt(str,x,519,52,K,S,'left',1150);
 if(p<1||t<9.62){font(52,S);let dx=x+min(1150,G.measureText(str).width);rule(dx+3,473,dx+3,532,3,B)}
 lyric(960,858,l===8?132:88,B,1540)
 if(l===8){let a=pop(start,.92);ring(1492,372,42,1);arc(1492,372,42,-PI/2,T*a-PI/2,7)}
 }else if(t<13.865943){
 slots();stamp('02    /    GPT','←');
 let k=E(11.18,12.97),pt=PI*k,x=1117+302*cos(PI+pt),y=802+302*sin(PI+pt)
 bow(1117,802,302,PI,PI+pt,20,B)
 let release=E(12.99,13.82);
 grip(x-1008*release,y+554*release-96*sin(PI*release),1780,-.068-.218*sin(pt)-.18*release);
 rect(0,872,1920,208,P);rule(0,872,1920,872,1.45,I);lyric(960,978,87,N)
 }else if(t<21.55){
 birth()
 }else if(t<22.473){
 sheet(N);let r=E(21.55,21.71)*425;
 if(r)eyeBand(527-r/2,t<21.72?0:t<21.82?1:2,r)
 if(t>21.82)alpha(pop(21.82,.067),()=>dot(1086,451,5.4,P));
 let k=step(21.93,22.437);if(k){
 let y=532,x=1087;
 arc(x,y,296,-PI,-PI+T*k,2.1,P);ticks(x,y,323,k,P,64,PI,6)
 cross(x,y-360,14,P);cross(x,y+360,14,P)
 }
 mono('I  /  II',87,1000,23,L);
 }else if(t<26.165){
 slots();studyFace(2,1110,0,0,step(22.47278,24.03),wink(24.31));
 let s=E(22.55,24.27);at(1450,530,-.157,()=>{signature(s,B,2.43);line(-362,186,334,186,pop(23.38,.88),2);mono('01',-354,236,24,N);mono('GPT',323,236,25,N,'right')})
 if(t>24.83){bow(1457,539,378,PI,PI+T*E(24.83,26.16),6,B);dot(1112,536,5)}
 }else{
 let q=t-26.165;slots();
 const r=359;alpha(.45,()=>{ticks(960,520,r,E(26.18,27.63),B,72,0,7);ring(960,520,r)})
 needles(960,520,r,pop(26.24,1.78),B,62);

 for(let i=0;i<8;i++){
 let a=i*T/8,m=E(28.4,29.38);dot(mix(960+478*cos(a),1280+335*cos(a),m),mix(520+478*sin(a),524+335*sin(a),m),10,B)}
 if(q<1.24)studyWings(960,539,780,step(26.165,27.30),null);
 else wings(q<1.59?1:q<1.91?2:q<2.62?3:2,960,539,780)
 if(t>29.04)sweep(()=>sheet(),29.04,.356)
 }
}
function currentStudy(){
 if(l<=26){
 let p=pop(44.46,1),m=E(46.43,46.88);
 slots();stamp('iii   /   I (t)','03');
 const f=(x,i=0)=>[x,568+184*(1-m)*sin((x-120)*.011+4*(t-44.43)-i*.12)+m*(i==0?-114:114)];
 for(let i=6;i>=0;i--)alpha(i?.1:1,()=>pen(z=>f(118+1690*p*z,i),220,i?5:16,i?B:N))
 rule(110,569,1810,569,1.2,B);dot(...f(118+1690*p),11);
 for(let n=0;n<7;n++){
   let u=(t*1.08333+n/7)%1;
   let pos=118+1690*p*u;
   if(p>.34){dot(...f(pos),12,N);dot(...f(pos),5,P)}
   if(m>.27)dot(...f(1926-pos,1),9*m,B);
 }
 lyric(960,257,123,B)
 if(l===26){mono('AC',120,885,74,m<.5?N:I);mono('DC',1800,885,74,m>.5?N:I,'right');line(312,864,1604,864,pop(start,1.27),5)}
 }else if(l<=28){
 let k=l===28?E(49.5,51.3):0;
 sheet(N);eyeBand(273,l===27?(t<48.61?2:t<48.77?1:0):1,426);
 if(l===27)line(-100,522,2020,522,E(48.2,49.41),36,B);
 else for(let i=1;i<5;i++)clip(0,274+i*83,1920,81,()=>eyes(1,-100+165*sin(k*8+i*.86),256,2120))
 lyric(960,911,124,P)
 }else if(l<=30){
 slots();stamp('iv   /   t','04');
 let phase=E(51.42,54.87),year=round(mix(2026,-1140,phase));
 let x=960,y=913;
 for(let i=-22;i<=22;i++){
 let rot=(i+(year%10)*.1)*.068-PI/2,dx=cos(rot),dy=sin(rot),h=685+(i%5===0?70:19);
 rule(x+dx*656,y+dy*656,x+dx*h,y+dy*h,3,N)
 }
 rule(960,143,960,314,11,B);dot(960,155,12,B)
 txt(String(abs(year)).padStart(4,'0'),881,676,372,N,F);mono(year<0?'B.C.':'A.D.',1433,664,60,B);
 lyric(960,948,100,B)
 }else{
 let x=E(55.05,57.45),offset=mix(470,0,x),r=359;
 const shut=E(58.629,59.056);
 scope(()=>{G.translate(960,489);G.scale(1-shut*.999,1-shut*.999);G.translate(-960,-489);
 for(let i of [-1,1]){
 let a=PI+PI/2*(i+1);
 bow(960+i*offset,489,r,a,a+PI*pop(55.08,1.18),24,i===1?N:B);
 alpha(.4,()=>ticks(960+i*offset,489,r+16,1,B,64,a,6))}
 if(x>.92)for(let i=0;i<7;i++)bow(960,489,313-i*41,PI*.5,PI*.5+T*E(57+i*.147,57.9+i*.107),6,B)
 });
 if(shut)dot(960,489,11*shut,N);
 lyric(960,1001,85,N)
 }
}
function chorus(){
 if(l<=35){
 sheet(B);flightRings();
 if(t>59.655){
  const a=t-59.655;
  for(let side of [-1,1])for(let i=0;i<6;i++){
   let u=(a*.57+.11*i)%1;
   alpha((.55-.37*E(61.49,61.84))*sin(PI*u),()=>pen(z=>{
    let v=u-.13*(1-z);
    return [960+side*(184+1002*v),714-720*sin(2.03*v)+i*57+85*v*v]
   },48,i%3===0?10:2,P,i));
  }
  wingLift();
 }
 if(l===33)big(ly,960,595,230,P)
 else{rect(0,878,1920,202,B);lyric(960,1010,l===35?150:99,P,1710)}
 }else if(l<=38){
 slots();
 // Anchor the portrait to the musical phrase, independent of lyric boundaries.
 studyFace(3,1086,0,0,step(62.563943,64.24),wink(64.889));
 let x=1450,y=535;
 bow(x,y,351,PI,PI+PI*pop(62.563,1.06),22,B);
 let a=T+PI*.82*E(63.78,66.2);
 alpha(.4,()=>{arc(x,y,351,0,PI,1.7);ticks(x,y,376,1,B,80,PI,7)});
 bow(x,y,351,T,a,15,N);
 if(l<38)lyric(1448,566,78,N,592)
 else {at(x-10,y,-.14,()=>{rect(-460,-94,920,188,B);big(ly,0,42,104,P,'center',876)})}
 }else if(l<=41){
 let p=.942*E(66.56,68.931)+.058*E(69.153,69.234),r=276,x=1225,y=548,q=T+PI*p;
 bow(x,y,r,PI,T,19);bow(x,y,r,T,q,14);
 let w=1700,h=1133;
 if(l!==41){let px=x+r*cos(q),py=y+r*sin(q);grip(px,py,1778,-.225+.12*sin(q));
 rect(0,901,1920,179,P);rule(0,901,1920,901,1.45,I);lyric(960,1025,96,N)}
 else {loopSeam(x,y,r,1);ticks(x,y,r+26,1,B,72,0,13);dot(x,y,24+6*attack);big(ly,451,617,149,N,'center',817);line(41,664,860,664,pop(start,.37),11)}
 }else{
 slots();studyFace(2,1114,0,0,step(70.058943,71.89),wink(72.86));
 for(let j=0;j<5;j++)arc(1436,493,318+j*15,-PI/2,-PI/2+T*pop(70.08+j*.113,1.37),j?1.8:11,B)
 loopSeam(1436,493,318,.62*E(70.24,70.59));
 writeOn('One stroke each.',1435,522,74,495,step(70.26,71.65),N,F,'italic');
 line(1247,553,1627,553,E(71.67,72.55),8)
 lyric(1403,989,l===44?111:72,N,860)
 }
}
function atlas(){
 const i=min(3,floor((l-45)/3)),s=data[44+i*3][0],p=t-s;
 if(i<3){
 let k=i===2?3:i;
 slots();stamp(['i.   Solanum melongena','ii.   Solanum lycopersicum','iii.   Felis catus'][i],['01','02','03'][i]);
 let x=1274,r=376;
 bow(x,527,r,PI,PI+PI*pop(s,.54),10);
 alpha(.38,()=>{ticks(x,527,402,pop(s,1.5),N,96,PI,6);ring(x,527,424,1.4)})
 let lft=x-561;
 traceStudy('life'+k,lft,159,1122,748,step(s,s+[2.831,2.958,2.88][i]));
 atlasFinish(i,lft);
 // A measuring divot follows the new contour, then records three observations.
 for(let j=0;j<3;j++){
  let u=step(s+.88+j*.42,s+2.47+j*.414),a=PI+.6+j*T/3,b=a+u*1.95;
  arc(x,527,411,a,b,4,B);
  if(u>0){let xx=x+411*cos(b),yy=527+411*sin(b);
   dot(xx,yy,9,B);cross(xx+42*cos(b),yy+42*sin(b),8,N);
  }
 }
 let tx=88;
 big(['I.','II.','III.'][i],tx,345,191,B,'left');line(tx,405,737,405,pop(s,.85),6)
 if(l%3===2){big(ly,tx,632,97,B,'left',702);signatureSpot(135,765,B)}
 else lyric(94,618,97,N,665,'left')
 if(i===2&&p>1.49){
 const breath=sin(T*range(t,84.195,84.865)*2);
 for(let j=0;j<3;j++){let a=.2+j*.26;arc(1701,405,66+9*breath+34*j,-1.25+a,.012,5,B)}
 }
 }else{
 sheet(N);let r=351;
 alpha(1-E(85.05,85.388),()=>arc(1701,405,134,-.53,.012,5,P));
 for(let i=0;i<2;i++)needles(960,474,r+22*i,E(84.99,86.2),i?I:P,85,.024*i+(t-85.05)*.039*(i?1:-1))
 let w=1160;clip(0,0,1920,827,()=>drawPlate('flight0',960-w/2,58,w,w/1.5,step(85.05,86.49),N));rect(0,828,1920,252,N);
 rule(0,826,1920,826,4,P)
 lyric(960,1004,l===56?171:109,P,1740)
 }
}
function signatureSpot(x,y,col){at(x+117,y,-.13,()=>signature(pop(start,.47),col,.81))}
function mirror(){
 if(l<=59){
 slots();
 const turn=E(90.61,91.43),transfer=E(90.65,91.44);
 alpha(1-.84*transfer,()=>studyFace(0,906,0,12,step(88.56,89.87),0,true));
 const draft=.50*step(88.92,91.02)+.50*step(91.02,91.47);
 alpha(.31+.69*transfer,()=>traceStudy('facesM',1006,10,942,942,draft));
 at(960,480,.042*sin((t-88.56)*6.8),()=>{
 let k=turn;
 G.scale(.055+.945*abs(cos(PI*k)),1);
 block(-211,-234,422,467,5,P,B,3);lettering(k<.5?'F':'M',0,104,316,326,pop(88.56,.58),B,F,'italic');alpha(.25,()=>mono('f ( x )',0,189,27,B,'center'))
 })
 rect(0,899,1920,181,P);lyric(960,1012,91,N)
 }else if(l===60){
 sheet(N);let a=E(93.88,95.28)*PI;
 at(960,540,a,()=>{rect(-1220,-1360,1220,2720,P);ring(0,0,408,1.5,I);ticks(0,0,414,1,I,96);line(0,0,0,-443,1,10,I);dot(0,0,35,I)})
 rect(0,391,1920,283,'#0c1f6cf5');lyric(960,600,175,P,1660);
 }else if(l<=62){
 slots();
 for(let i=0;i<2;i++) {
 let p=E(97.6,98.9);
 let x=504+i*912;
 let roll=sin(PI*p),side=i?1:-1;
 at(x+side*roll*36,503+side*78*roll+802*(1-pop(95.44+i*.135,.51)),side*(.069+.19*roll),()=>{
 G.scale(.065+.935*abs(cos(PI*p)),1);
 block(-390,-320,779,630,9,i?B:P,N,3);let col=i?P:B;
 txt((i===0)===(p<.5)?'S':'M',0,104,448,col,F,'center',612,'italic');at(0,215,-.09,()=>signature(p,col,.83))
 })
 }
 lyric(960,1018,93,N)
 }else{
 sheet(N);let q=t-99.32;
 for(let j=0;j<9;j++){
 let d=(j+q*1.16)%9,r=d*122;
 alpha(min(1,d/2),()=>{arc(960,466,r,d*.4,d*.4+5.92,d*1.33,P);ticks(960,466,r,1,I,46,d,6)})}
 dot(960,466,339,P);mask((()=>{let p=new Path2D();p.arc(960,466,337,0,T);return p})(),()=>studyFace(2,791,545,115,step(99.323,100.46),wink(101.38),false))
 rect(0,882,1920,198,N);lyric(960,1021,111,P)
 }
}
