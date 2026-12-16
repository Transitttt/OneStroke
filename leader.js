'use strict';
const LEAD=5,END_FRAME=13015;
function leader(v){
 // Silent projection leader. Keep the stock, ink and registration of the first bar.
 const p=sat(v/LEAD), settle=cubic(sat(v/.58)), exit=cubic(sat((v-4.41)/.57));
 const x=1441,y=480,r=371,ink='#fffaee';
 sheet(K);
 scope(()=>{
  dot(x,y,r+28,N);
  for(let i=0;i<4;i++)arc(x,y,r+28+i*7,-2.06+i*.25,-2.06+i*.25+T*(.69+.26*settle),i===1?3:1.2,i===1?L:'#8397d0');
  ticks(x,y,446,1,'#96a8d4',100,-PI/2,10);
  const theta=-PI*.5+T*p;
  arc(x,y,429,-PI*.5,theta,8,ink);
  dot(x+429*cos(theta),y+429*sin(theta),10,ink);
  circCrop(x,y,r+20,()=>{
    dot(x,y,r+20,P);
    studyFace(3,881,x-527,y-390,range(v,-.23,2.12),wink(3.61,v));
  });
  ring(x,y,r+20,4,ink);
  mono('G P T    /    M I L I',131,157,30,L);
  line(130,197,864,197,.31+settle*.69,2.1,I);
  txt('One Stroke',116,417,191,ink,F,'left',854,'bold');
  txt('Each',116,614,228,ink,F,'left',726,'italic');
  at(772,532,-.15,()=>signature(out((v-.19)/1.74),I,1.14));
  mono('world.execute(me);',135,715,49,P,'left',808);
  let k=min(4,floor(v));
  for(let j=0;j<5;j++){
   let u=sat(v-j),left=136+119*j;
   rule(left,836,left+91,836,3,'#526999');
   if(u)line(left,836,left+91,836,u,8,ink);
  }
  mono('STARTS IN   0'+(5-k),721,847,36,P);
  rule(132,944,1788,944,1.75,'#768bbc');
  txt('Photosensitivity notice',132,1007,34,L,S,'left',600,'italic');
  txt('Rapid cuts and changes in brightness',1788,1004,32,L,S,'right',1000);
 });
 if(exit)alpha(exit,()=>sheet(K));light=1-.66*exit
}
function present(seconds){
 if(seconds>=LEAD){frame(seconds-LEAD);return}
 clearType();t=seconds-LEAD;light=1;beat=0;attack=0;ly='';age=0;l=0;start=0;
 G.setTransform(W/1920,0,0,W/1920,0,0);G.lineJoin=G.lineCap='round';
 scope(()=>leader(seconds));printSheet()
}
