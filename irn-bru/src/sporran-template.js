
/* ---------- utils ---------- */
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const eio=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const eout=t=>1-Math.pow(1-t,3);
function mk(w,h){const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c}
function loadImg(src){return new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=src})}

const SG=[255,210,0],SL=[0,64,255];
const GOLDS=['#c99a2e','#dcb04a','#b5892a','#ecc865','#d2a33a','#a87e24','#e8c25a','#c4952f','#f3d77e'].map(hex);
const LAPIS=['#1f4fa0','#2a5fb6','#1b448c','#2f68c0','#234f9a','#16397a'].map(hex);
const PPAL=['#141214','#262326','#3a3639','#55524f','#6f6b66','#8b8680','#a8a39b','#c9c2b4','#e4dccb','#f4efe2',
 '#5e3a2c','#7a4c3a','#94604a','#b07a5e','#c99377','#ddb094','#ecc8ad','#8a2a22','#b8452f','#d9772e','#b9bcc0','#7d6a4c'].map(hex);
const d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;

/* ---------- drawing helpers ---------- */
function P(g,pts,fill,lw=9){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=INK;g.lineJoin='round';g.stroke()}}
function E(g,x,y,rx,ry,fill,lw=9,rot=0){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,Math.PI*2);if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=INK;g.stroke()}}
function L(g,pts,w,fill){g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.lineWidth=w+18;g.strokeStyle=INK;g.stroke();g.lineWidth=w;g.strokeStyle=fill;g.stroke()}
function line(g,pts,w=9,c=INK){g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function txt(g,s,x,y,size,color=INK,weight=800,spacing=6,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.font=`${weight} ${size}px Cinzel`;g.letterSpacing=spacing+'px';g.textAlign='center';g.textBaseline='alphabetic';g.fillStyle=color;g.fillText(s,0,0);g.lineWidth=2.5;g.strokeStyle=color;g.strokeText(s,0,0);g.restore()}
function tartan(g,base,band,ln,ln2){const c=mk(96,96),t=c.getContext('2d');t.fillStyle=base;t.fillRect(0,0,96,96);t.globalAlpha=.78;t.fillStyle=band;t.fillRect(0,24,96,30);t.fillRect(24,0,30,96);t.globalAlpha=1;t.fillStyle=ln;t.fillRect(0,68,96,7);t.fillRect(68,0,7,96);if(ln2){t.fillStyle=ln2;t.fillRect(0,8,96,5);t.fillRect(8,0,5,96)}return g.createPattern(c,'repeat')}

/* ---------- sporrans ---------- */
function sporran(g,type,x,y,k=1){
 g.save();g.translate(x,y);g.scale(k,k);
 if(type==='pouch'){
  g.beginPath();g.moveTo(-24,8);g.bezierCurveTo(-66,40,-60,112,0,114);g.bezierCurveTo(60,112,66,40,24,8);g.closePath();g.fillStyle='#7a4a26';g.fill();g.lineWidth=9;g.strokeStyle=INK;g.stroke();
  P(g,[-26,-2,26,-2,22,14,-22,14],'#5c3519');
  line(g,[-10,14,-22,70,-18,96],7,INK);line(g,[10,14,20,74,16,98],7,INK);
  E(g,-18,98,7,7,'#b27a3e',5);E(g,16,100,7,7,'#b27a3e',5);
 }else if(type==='cantle'||type==='silver'){
  const metal=type==='cantle'?'#caa040':'#c9ccd0';
  P(g,[-52,30,52,30,48,130,0,142,-48,130],'#5b3a22');
  g.beginPath();g.arc(0,36,52,Math.PI,0);g.closePath();g.fillStyle=metal;g.fill();g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.beginPath();g.arc(0,36,34,Math.PI,0);g.lineWidth=4;g.stroke();
  for(const tx of [-26,0,26]){line(g,[tx,70,tx,128],6,INK);E(g,tx,74,8,10,metal,5);E(g,tx,132,9,14,'#3e2716',5)}
 }else if(type==='badger'){
  P(g,[-62,40,62,40,70,200,40,236,-40,236,-70,200],'#8b857a');
  for(let i=-50;i<=50;i+=20)line(g,[i,80,i*1.1,220],5,'#5f5a52');
  E(g,0,30,58,48,'#efe9dc');
  P(g,[-22,-14,-8,-14,-12,62,-24,50],'#1b1714',0);P(g,[8,-14,22,-14,24,50,12,62],'#1b1714',0);
  E(g,0,30,58,48,null);
  E(g,-46,-6,13,13,'#1b1714',6);E(g,46,-6,13,13,'#1b1714',6);
  E(g,0,68,15,11,'#1b1714',6);E(g,-28,30,6,6,'#1b1714',0);E(g,28,30,6,6,'#1b1714',0);
  for(const tx of [-32,0,32]){line(g,[tx,236,tx,288],7,INK);E(g,tx,236,10,10,'#c9ccd0',5);E(g,tx,296,12,18,'#f2efe6',6)}
 }else if(type==='rabbit'){
  P(g,[-60,34,60,34,74,110,56,170,0,186,-56,170,-74,110],'#efe6d2');
  for(let i=0;i<26;i++){const a=i*2.4,r=12+(i*7)%44;line(g,[Math.cos(a)*r,100+Math.sin(a)*r*.9,Math.cos(a)*r+6,104+Math.sin(a)*r*.9],4,'#d6ccb4')}
  P(g,[-60,34,60,34,74,110,56,170,0,186,-56,170,-74,110],null);
  g.beginPath();g.arc(0,40,62,Math.PI,0);g.closePath();g.fillStyle='#c9ccd0';g.fill();g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.beginPath();g.arc(0,40,44,Math.PI,0);g.lineWidth=4;g.stroke();for(const a of[-2.4,-1.57,-.74])line(g,[Math.cos(a)*20,40+Math.sin(a)*20,Math.cos(a)*38,40+Math.sin(a)*38],3);
  for(const tx of [-30,0,30]){line(g,[tx,96,tx,150],6,INK);E(g,tx,100,9,11,'#c9ccd0',5);P(g,[tx-10,150,tx+10,150,tx+15,182,tx,196,tx-15,182],'#f4efe2',5)}
 }else if(type==='horsehair'){
  const Lh=g.__long||240;
  P(g,[-46,30,46,30,58,Lh,0,Lh+14,-58,Lh],'#f2efe6');
  for(let i=-36;i<=36;i+=12)line(g,[i,60,i*1.3,Lh-6],3,'#cfc8b8');
  P(g,[-24,90,-12,90,-14,Lh+4,-28,Lh],'#1b1714',0);P(g,[12,90,24,90,28,Lh,14,Lh+4],'#1b1714',0);
  P(g,[-46,30,46,30,58,Lh,0,Lh+14,-58,Lh],null);
  g.beginPath();g.arc(0,36,50,Math.PI,0);g.closePath();g.fillStyle='#c9ccd0';g.fill();g.lineWidth=8;g.strokeStyle=INK;g.stroke();g.beginPath();g.arc(0,36,32,Math.PI,0);g.lineWidth=4;g.stroke();
 }
 g.restore();
}

/* ---------- figure ---------- */
function face(g,f,skin){
 const eye=(x,y,r=5)=>E(g,x,y,r,r+1,INK,0);
 if(f==='shock'){E(g,-17,-566,11,12,'#f4efe2',5);E(g,17,-566,11,12,'#f4efe2',5);eye(-17,-566,4);eye(17,-566,4);E(g,0,-528,9,12,INK,0);line(g,[-28,-590,-8,-594],6);line(g,[8,-594,28,-590],6);return}
 if(f==='innocent'){E(g,-17,-566,10,11,'#f4efe2',5);E(g,17,-566,10,11,'#f4efe2',5);eye(-15,-572,4);eye(19,-572,4);E(g,0,-528,6,7,INK,0);line(g,[-28,-594,-8,-598],6);line(g,[8,-598,28,-594],6);
  P(g,[46,-600,54,-582,46,-574,38,-582],'#7fb6e0',4);return}
 if(f==='x'){line(g,[-24,-574,-10,-560],6);line(g,[-24,-560,-10,-574],6);line(g,[10,-574,24,-560],6);line(g,[10,-560,24,-574],6);E(g,0,-528,8,10,INK,0);return}
 eye(-17,-566);eye(17,-566);
 if(f==='stern'||f==='angry'){line(g,[-30,-586,-6,-578],7);line(g,[6,-578,30,-586],7);line(g,[-14,-526,14,-526],6)}
 else if(f==='smug'){line(g,[-30,-582,-6,-582],6);line(g,[6,-584,30,-580],6);g.beginPath();g.moveTo(-16,-530);g.quadraticCurveTo(4,-518,20,-534);g.lineWidth=6;g.strokeStyle=INK;g.stroke()}
 else if(f==='grin'){line(g,[-30,-584,-6,-588],6);line(g,[6,-588,30,-584],6);P(g,[-20,-534,20,-534,12,-518,-12,-518],'#f4efe2',5)}
 else {line(g,[-28,-584,-8,-586],6);line(g,[8,-586,28,-584],6);line(g,[-10,-528,10,-528],6)}
 line(g,[0,-560,-5,-544,4,-542],5);
}
function hat(g,h,o){
 if(h==='bonnet'){E(g,0,-602,62,18,o.bonnet||'#2b4c8c');E(g,0,-612,50,22,o.bonnet||'#2b4c8c');E(g,0,-638,11,11,'#c0352b',6)}
 else if(h==='tricorn'){P(g,[-78,-596,0,-640,78,-596,40,-610,0,-604,-40,-610],'#1f1b18');P(g,[-50,-604,-30,-650,30,-650,50,-604],'#1f1b18')}
 else if(h==='glengarry'){P(g,[-52,-600,50,-600,58,-628,-40,-640],'#1e2433');P(g,[-52,-604,50,-604,50,-596,-52,-596],'#c9ccd0',4);line(g,[54,-604,72,-560],6,'#1e2433');line(g,[60,-604,82,-566],6,'#1e2433')}
 else if(h==='feather'){P(g,[-58,-596,58,-596,62,-700,40,-770,-40,-770,-62,-700],'#141214');for(let i=-50;i<=50;i+=16)line(g,[i,-610,i*.85,-756],3,'#2e2b2c');P(g,[-58,-596,58,-596,58,-618,-58,-618],'#f2efe6',5);for(let i=-52;i<50;i+=20)P(g,[i,-618,i+10,-618,i+10,-607,i,-607],'#b52a22',0);P(g,[-58,-596,58,-596,58,-618,-58,-618],null,5)}
 else if(h==='sporran'){g.save();g.translate(0,-690);sporran(g,'cantle',0,0,.95);g.restore()}
}
function figure(g,o){
 g.save();g.translate(o.x,o.y);const s=o.s||1;g.scale(s,s);
 const skin=o.skin||'#e3b48e';
 if(o.trousers){L(g,[-34,-330,-38,-44],46,o.trousers);L(g,[34,-330,38,-44],46,o.trousers)}
 else{L(g,[-36,-200,-38,-150],30,skin);L(g,[36,-200,38,-150],30,skin);L(g,[-37,-165,-38,-46],36,o.hose||'#d9cdb0');L(g,[37,-165,38,-46],36,o.hose||'#d9cdb0');
  P(g,[-46,-168,-30,-168,-32,-140,-48,-140],'#c0352b',5);P(g,[30,-168,46,-168,48,-140,32,-140],'#c0352b',5)}
 E(g,-46,-24,38,20,'#2a2420');E(g,46,-24,38,20,'#2a2420');
 if(o.coatTails)P(g,[-86,-350,86,-350,104,-220,40,-210,0,-300,-40,-210,-104,-220],o.jacket);
 if(!o.trousers){P(g,[-84,-346,84,-346,104,-196,-104,-196],o.tartan);for(let i=-70;i<=70;i+=28)line(g,[i,-330,i*1.18,-200],4,'rgba(43,32,22,.55)')}
 P(g,[-90,-508,90,-508,76,-336,-76,-336],o.jacket||'#e9e1cc');
 if(o.buttons)for(let yy=-480;yy<-350;yy+=30){E(g,-22,yy,6,6,o.buttons,4);E(g,22,yy,6,6,o.buttons,4)}
 if(o.crossbelt){P(g,[-90,-506,-60,-508,80,-350,52,-338],'#f2efe6',6)}
 if(o.plaid)P(g,[-92,-500,-28,-514,88,-372,66,-334,14,-338],o.plaid);
 if(o.jabot)P(g,[-18,-508,18,-508,24,-470,0,-450,-24,-470],'#f6f1e4',5);
 P(g,[-80,-356,80,-356,80,-330,-80,-330],'#3a2a1c',6);P(g,[-14,-358,14,-358,14,-328,-14,-328],'#caa040',5);
 const aL=o.armL||[-90,-492,-114,-410,-108,-336],aR=o.armR||[90,-492,114,-410,108,-336];
 if(!o.noArmL){L(g,aL,34,o.sleeve||o.jacket||'#e9e1cc');E(g,aL[aL.length-2],aL[aL.length-1],15,15,skin,7)}
 if(!o.noArmR){L(g,aR,34,o.sleeve||o.jacket||'#e9e1cc');E(g,aR[aR.length-2],aR[aR.length-1],15,15,skin,7)}
 P(g,[-18,-520,18,-520,16,-500,-16,-500],skin,7);
 E(g,-46,-560,10,14,skin,6);E(g,46,-560,10,14,skin,6);
 E(g,0,-560,46,52,skin);
 if(o.beard)P(g,[-44,-552,-34,-520,-18,-494,0,-486,18,-494,34,-520,44,-552,30,-536,10,-540,-10,-540,-30,-536],o.beard,6);
 if(o.tache){P(g,[-6,-542,-30,-540,-52,-552,-40,-530,-8,-532],o.tache,5);P(g,[6,-542,30,-540,52,-552,40,-530,8,-532],o.tache,5)}
 face(g,o.face,skin);
 if(o.monocle){g.beginPath();g.arc(17,-566,14,0,Math.PI*2);g.lineWidth=5;g.strokeStyle=INK;g.stroke();line(g,[30,-560,40,-480],3)}
 if(o.hat)hat(g,o.hat,o);
 if(o.sporran){g.__long=o.long;sporran(g,o.sporran,0,-334,o.sk||1)}
 if(o.extra)o.extra(g);
 g.restore();
}
function thistle(g,x,y,h=300,k=1){
 g.save();g.translate(x,y);g.scale(k,k);
 line(g,[0,0,0,-h+40],22,INK);line(g,[0,0,0,-h+40],12,'#3f7a3a');
 P(g,[0,-h*.35,-70,-h*.5,-40,-h*.4,-80,-h*.32,-30,-h*.3],'#4f8c45',6);
 P(g,[0,-h*.55,70,-h*.7,44,-h*.6,84,-h*.52,30,-h*.5],'#4f8c45',6);
 E(g,0,-h+14,30,34,'#4f8c45',7);
 for(let i=-2;i<=2;i++)line(g,[i*10,-h-6,i*12,-h+34],3,'#2f5e2b');
 P(g,[-34,-h-6,34,-h-6,40,-h-44,22,-h-30,10,-h-58,0,-h-36,-10,-h-58,-22,-h-30,-40,-h-44],'#7b3f8c',6);
 g.restore();
}

/* ---------- panel frame ---------- */
function panelBase(g,w,title){
 g.fillStyle=`rgb(${SG})`;g.fillRect(0,0,w,1000);
 if(title!==null){
  g.fillStyle='#2f8f80';g.fillRect(0,800,w,80);line(g,[0,800,w,800],8,'#1f6b60');line(g,[0,880,w,880],7);
  txt(g,title,w/2,972,74,INK,800,7);
 }
}
function ground(g,w){}

/* ---------- scenes ---------- */
const TART={
 muted:null,red:null,stew:null,watch:null,green:null,grey:null
};
function scenes(g){
 TART.muted=tartan(g,'#5c6b3a','#2f4a2c','#b8423a');
 TART.red=tartan(g,'#b3302a','#1f3a6b','#e8d9a0');
 TART.stew=tartan(g,'#c0302a','#1d3f2e','#f2e6a6','#1f2f5a');
 TART.watch=tartan(g,'#1f3b2c','#1d2a52','#0e1612');
 TART.green=tartan(g,'#2f6b4a','#1d3366','#d9c66a');
 TART.bag=tartan(g,'#b3302a','#1d3f2e','#f2e6a6');
}
const SEG=[
 {key:'cap',w:620,seed:5,
  draw(g){
   panelBase(g,620,null);g.fillStyle=`rgb(${SL})`;g.fillRect(0,0,620,880);
   P(g,[0,0,70,0,620,810,620,880,550,880,0,70],'#f2efe6',9);P(g,[620,0,620,70,70,880,0,880,0,810,550,0],'#f2efe6',9);
   line(g,[0,880,620,880],7);txt(g,'ALBA',310,972,78,INK,800,14);
  }},
 {key:'p0',w:900,title:'SANCTVS MARCVS',seed:11,photo:'p0',
  draw(g){
   panelBase(g,900,null);
   g.fillStyle='#2f8f80';g.fillRect(0,880,900,0);
   line(g,[0,880,900,880],7);txt(g,'SANCTVS MARCVS',450,972,74,INK,800,8);
   E(g,450,440,400,400,'#2e8c7e',9);
   for(let a=0;a<360;a+=10){const r=a*Math.PI/180;E(g,450+Math.cos(r)*380,440+Math.sin(r)*380,8,8,'#efe6cf',0)}
   E(g,450,440,360,360,`rgb(${SL})`,9);
   E(g,468,219,128,128,`rgb(${SG})`,7);E(g,468,219,112,112,null,4);
   thistle(g,64,870,230,.8);thistle(g,836,870,230,.8);
  },
  photoDraw(g,img){g.save();g.beginPath();g.arc(450,440,356,0,Math.PI*2);g.clip();g.drawImage(img,90,80,720,720);g.restore()},
  region:(x,y)=>(x-450)**2+(y-440)**2<360*360,
  pts:6},
 {key:'p1',w:1000,seed:21,
  draw(g){
   panelBase(g,1000,'THE POVCH');
   P(g,[0,800,0,600,140,520,300,610,420,540,600,640,760,560,1000,660,1000,800],'#7a6497',8);
   P(g,[0,800,0,700,220,640,480,720,700,650,1000,720,1000,800],'#5d8a4a',8);
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   thistle(g,90,820,300);
   figure(g,{x:420,y:830,tartan:TART.muted,plaid:TART.muted,jacket:'#e9e1cc',beard:'#c0622e',hat:'bonnet',sporran:'pouch',face:'calm',
    armR:[90,-492,140,-440,150,-520],extra(g){E(g,158,-548,30,30,'#d8b97a',7);for(const[a,b]of[[-8,-8],[8,4],[-4,10],[10,-10]])E(g,158+a,-548+b,3,3,'#9a7a3e',0)}});
   // sheep
   const sx=760,sy=830;
   L(g,[sx-40,sy-120,sx-44,sy-20],14,'#2a2420');L(g,[sx+40,sy-120,sx+42,sy-20],14,'#2a2420');
   for(const[a,b,r]of[[-60,-170,48],[0,-190,54],[60,-170,48],[-40,-130,46],[40,-130,46],[0,-140,50]])E(g,sx+a,sy+b,r,r,'#f1ece0',8);
   for(const[a,b,r]of[[-60,-170,40],[0,-190,46],[60,-170,40],[-40,-130,38],[40,-130,38],[0,-140,42]])E(g,sx+a,sy+b,r,r,'#f1ece0',0);
   E(g,sx-100,sy-200,30,40,'#2a2420',8,-.4);E(g,sx-124,sy-216,14,8,'#2a2420',5,.5);E(g,sx-108,sy-210,6,6,'#f4efe2',0);
  }},
 {key:'p2',w:1000,seed:31,trans:{t:'bang',ox:390,oy:560,speed:900},
  draw(g,st){
   panelBase(g,1000,'THE CANTLE');
   thistle(g,80,820,280);thistle(g,930,820,240,.9);
   figure(g,{x:380,y:830,tartan:TART.red,jacket:'#2f5a3a',buttons:'#caa040',beard:'#5a3a22',hat:'bonnet',bonnet:'#1f2f5a',sporran:'cantle',face:st==='B'?'grin':'smug',
    armL:[-90,-492,-40,-430,40,-440],armR:[90,-492,40,-430,-30,-446]});
   if(st!=='B'){
    // thief reaching
    g.save();g.translate(700,830);
    P(g,[-70,0,70,0,60,-260,20,-330,-40,-320,-70,-240],'#6d6a66');
    E(g,-6,-330,52,50,'#55524f');E(g,-14,-322,32,30,'#2a2420',0);E(g,-26,-326,6,4,'#f4efe2',0);E(g,-6,-326,6,4,'#f4efe2',0);
    L(g,[-40,-240,-150,-250,-268,-262],26,'#6d6a66');E(g,-280,-262,14,14,'#e3b48e',7);
    g.restore();
   }else{
    // burst
    const bx=390,by=560,pts=[];for(let i=0;i<24;i++){const r=i%2?84:190,a=i/24*Math.PI*2;pts.push(bx+Math.cos(a)*r,by+Math.sin(a)*r*.85)}
    P(g,pts,'#f08a24',8);const p2=[];for(let i=0;i<24;i++){const r=i%2?52:128,a=i/24*Math.PI*2+.1;p2.push(bx+Math.cos(a)*r,by+Math.sin(a)*r*.85)}P(g,p2,'#ffe066',0);
    for(const[a,b,r]of[[540,500,34],[590,470,28],[630,520,30],[500,430,24]])E(g,a,b,r,r,'#b9b3a8',6);
    g.save();g.translate(820,700);g.rotate(.55);
    P(g,[-70,0,70,0,60,-230,20,-300,-40,-290,-70,-210],'#6d6a66');
    E(g,-6,-300,50,48,'#55524f');E(g,-14,-292,32,30,'#2a2420',0);line(g,[-30,-302,-20,-292],4,'#f4efe2');line(g,[-30,-292,-20,-302],4,'#f4efe2');line(g,[-8,-302,2,-292],4,'#f4efe2');line(g,[-8,-292,2,-302],4,'#f4efe2');
    L(g,[-40,-210,-110,-150],26,'#6d6a66');E(g,-118,-142,15,15,'#2a2420',7);
    g.restore();
   }
  }},
 {key:'p3',w:1000,seed:41,trans:{t:'ban',ox:700,oy:420,speed:800},
  draw(g,st){
   panelBase(g,1000,'THE BAN');
   L(g,[150,810,150,430],20,'#7a4a26');
   P(g,[26,300,274,300,274,530,26,530],'#efe6cf');
   txt(g,'NAE',150,400,78,'#9a2a22',900,6);txt(g,'KILTS',150,500,74,'#9a2a22',900,2);
   figure(g,{x:390,y:830,s:.98,trousers:'#e8e2d2',jacket:'#b52a22',coatTails:true,buttons:'#e8d9a0',hat:'tricorn',face:'stern',crossbelt:true,
    armL:[-90,-492,-150,-500,-210,-505],armR:[90,-492,120,-420,116,-360],
    extra(g){line(g,[132,-180,132,-700],12,'#6b4423');line(g,[132,-700,132,-770],6,'#9aa0a6')}});
   if(st==='B')txt(g,'?',470,170,110,INK,900,0);
   if(st!=='B')figure(g,{x:740,y:830,tartan:TART.green,jacket:'#e9e1cc',plaid:TART.green,beard:'#8a5a32',hat:'bonnet',sporran:'cantle',face:'calm'});
   else figure(g,{x:740,y:830,trousers:'#7a6a55',jacket:'#e9e1cc',beard:'#8a5a32',hat:'sporran',face:'innocent',
    armL:[-90,-492,-60,-420,-10,-400],armR:[90,-492,60,-420,10,-404]});
  }},
 {key:'p4',w:1000,seed:51,
  draw(g){
   panelBase(g,1000,'THE VICTORIAN');
   // castle
   const cx=560;P(g,[cx,800,cx,520,cx+300,520,cx+300,800],'#c7c0b2',8);
   for(let i=0;i<6;i++)P(g,[cx+i*52,520,cx+i*52+30,520,cx+i*52+30,496,cx+i*52,496],'#c7c0b2',6);
   P(g,[cx+250,800,cx+250,430,cx+340,430,cx+340,800],'#bdb5a6',8);P(g,[cx+240,432,cx+350,432,cx+295,340],'#4f5a6e',8);
   for(const[a,b]of[[40,600],[120,600],[200,600],[284,500],[284,620]])P(g,[cx+a,b,cx+a+24,b,cx+a+24,b+40,cx+a,b+40],'#2a2420',5);
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   thistle(g,70,820,260,.9);
   figure(g,{x:330,y:830,tartan:TART.stew,jacket:'#24483a',buttons:'#c9ccd0',jabot:true,tache:'#8c8580',hat:'glengarry',sporran:'badger',sk:1.05,face:'smug',monocle:true,
    armR:[90,-492,124,-420,150,-470]});
   // live badger
   const bx=790,by=830;
   L(g,[bx-30,by-90,bx-34,by-24],26,'#3a3639');L(g,[bx+30,by-90,bx+34,by-24],26,'#3a3639');
   E(g,bx,by-170,72,112,'#7f7a72');E(g,bx,by-150,40,70,'#a8a39b',0);
   E(g,bx,by-300,54,50,'#efe9dc');
   P(g,[bx-24,by-346,bx-10,by-346,bx-14,by-268,bx-26,by-280],'#1b1714',0);P(g,[bx+10,by-346,bx+24,by-346,bx+26,by-280,bx+14,by-268],'#1b1714',0);
   E(g,bx,by-300,54,50,null);E(g,bx-44,by-336,12,12,'#1b1714',6);E(g,bx+44,by-336,12,12,'#1b1714',6);
   E(g,bx,by-262,13,10,'#1b1714',0);
   line(g,[bx-36,by-322,bx-14,by-308],7,'#1b1714');line(g,[bx+14,by-308,bx+36,by-322],7,'#1b1714');
   E(g,bx-24,by-298,5,5,'#f4efe2',0);E(g,bx+24,by-298,5,5,'#f4efe2',0);
   L(g,[bx-64,by-210,bx-10,by-180,bx+50,by-200],22,'#5f5a52');L(g,[bx+64,by-210,bx+10,by-188,bx-46,by-204],22,'#5f5a52');
  }},
 {key:'p5',w:1000,seed:61,
  draw(g){
   panelBase(g,1000,'THE REGIMENT');
   thistle(g,40,820,200,.7);thistle(g,965,820,200,.7);
   const base={tartan:TART.watch,jacket:'#b52a22',buttons:'#e8d9a0',crossbelt:true,hat:'feather',sporran:'horsehair',hose:'#d9cdb0',tache:'#5a3a22',s:.86};
   figure(g,{...base,x:210,y:830,face:'stern',long:220});
   figure(g,{...base,x:500,y:830,face:'calm',long:250,armL:[-90,-492,-60,-420,0,-430],armR:[90,-492,70,-430,20,-440],
    extra(g){E(g,-70,-470,70,52,TART.bag,8);for(const dx of[-120,-90,-60]){line(g,[dx,-470,dx-30,-690],12,INK);line(g,[dx,-470,dx-30,-690],6,'#2a2420');E(g,dx-30,-696,9,9,'#efe6cf',4)}line(g,[10,-440,14,-300],14,INK);line(g,[10,-440,14,-300],7,'#2a2420')}});
   figure(g,{...base,x:790,y:830,face:'stern',long:420});
  }},
 {key:'p6',w:1000,seed:71,photo:'p6',
  draw(g){
   panelBase(g,1000,'SAN FRANCISCO');
   // ferry tower
   const tx=130;P(g,[tx-56,800,tx-56,300,tx+56,300,tx+56,800],'#e9e0c8',8);
   for(let yy=360;yy<780;yy+=70)P(g,[tx-30,yy,tx+30,yy,tx+30,yy+40,tx-30,yy+40],'#c9b98f',5);
   P(g,[tx-44,300,tx+44,300,tx+44,210,tx-44,210],'#e9e0c8',8);E(g,tx,255,30,30,'#f4efe2',6);line(g,[tx,255,tx,236],5);line(g,[tx,255,tx+14,262],5);
   P(g,[tx-52,212,tx+52,212,tx,120],'#c9b98f',8);line(g,[tx,120,tx,60],6);
   // palm
   const px=880;L(g,[px,800,px+10,640,px-8,480,px+6,360],26,'#8a6a46');
   for(const a of[-2.7,-2.2,-1.75,-1.3,-.85,-.4,.05]){const ex=px+6+Math.cos(a)*190,ey=360+Math.sin(a)*130+70,mx=(px+6+ex)/2,my=(360+ey)/2-30;P(g,[px+6,360,mx-Math.sin(a)*30,my+Math.cos(a)*20,ex,ey,mx+Math.sin(a)*24,my+46],'#3f7a3a',6)}
   E(g,px+6,362,22,18,'#5d4a32',6);
  },
  photoDraw(g,img){g.drawImage(img,298,62,407,764)},
  pts:5},
 {key:'fin',w:620,seed:81,
  draw(g){
   panelBase(g,620,null);line(g,[0,880,620,880],7);txt(g,'FINIS',310,972,78,INK,800,14);
   E(g,310,430,292,292,'#2e8c7e',9);for(let a=0;a<360;a+=12){const r=a*Math.PI/180;E(g,310+Math.cos(r)*274,430+Math.sin(r)*274,7,7,'#efe6cf',0)}
   E(g,310,430,256,256,`rgb(${SL})`,9);
   g.save();g.translate(310,250);g.scale(2.1,2.1);line(g,[-60,0,60,0],10,'#3a2a1c');sporran(g,'rabbit',0,0,1);g.restore();
   thistle(g,52,870,200,.7);thistle(g,568,870,200,.7);
  }},
];

/* ---------- layout ---------- */
let wx=0;SEG.forEach((s,i)=>{s.x0=wx;s.px=COL;s.sw=COL+s.w+(i===SEG.length-1?COL:0);wx+=COL+s.w});
const TOTAL=wx+COL;
const pc=i=>SEG[i].x0+COL+SEG[i].w/2;

function frameDecor(g,s){
 const sw=s.sw;
 // borders
 for(const y0 of[0,1050]){g.fillStyle='#2e8c7e';g.fillRect(0,y0,sw,50);line(g,[0,y0+3,sw,y0+3],6);line(g,[0,y0+47,sw,y0+47],6);
  const off=-(s.x0%60);for(let x=off;x<sw+60;x+=60)P(g,[x+30,y0+10,x+48,y0+25,x+30,y0+40,x+12,y0+25],'#efe6cf',4)}
 const cols=[0];if(s.sw>COL+s.w)cols.push(COL+s.w);
 for(const c of cols){g.save();g.beginPath();g.rect(c,50,COL,1000);g.clip();g.fillStyle='#efe6cf';g.fillRect(c,50,COL,1000);
  for(let y=-100;y<1150;y+=58){g.beginPath();g.moveTo(c-10,y);g.lineTo(c+COL+10,y-50);g.lineTo(c+COL+10,y-26);g.lineTo(c-10,y+24);g.closePath();g.fillStyle='#2e8c7e';g.fill();line(g,[c-10,y+30,c+COL+10,y-20],5,`rgb(${SG})`)}
  g.restore();line(g,[c+3,50,c+3,1050],6);line(g,[c+COL-3,50,c+COL-3,1050],6);
  for(const y0 of[50,1012]){g.fillStyle=`rgb(${SG})`;g.fillRect(c,y0,COL,38);line(g,[c,y0+2,c+COL,y0+2],5);line(g,[c,y0+36,c+COL,y0+36],5)}}
 g.save();g.translate(COL,50);g.lineWidth=8;g.strokeStyle=INK;g.strokeRect(4,4,s.w-8,992);g.restore();
}

/* ---------- mosaic building ---------- */
function buildSeg(s,imgs){
 const sw=s.sw;
 const drawState=st=>{const c=mk(sw,FH),g=c.getContext('2d');g.save();g.translate(COL,50);s.draw(g,st);g.restore();frameDecor(g,s);return c};
 const srcA=drawState('A');s.srcA=srcA;
 const dA=srcA.getContext('2d').getImageData(0,0,sw,FH).data;
 let dB=null;if(s.trans){const srcB=drawState('B');dB=srcB.getContext('2d').getImageData(0,0,sw,FH).data}
 let dP=null,dR=null;
 if(s.photo){
  const pcn=mk(sw,FH),pg=pcn.getContext('2d');pg.translate(COL,50);s.photoDraw(pg,imgs[s.photo]);dP=pg.getImageData(0,0,sw,FH).data;
  {const rc=mk(sw,FH),rg=rc.getContext('2d');rg.translate(COL,50);for(let a=0;a<16;a++){const r=a*Math.PI/8;rg.save();rg.translate(Math.cos(r)*6,Math.sin(r)*6);s.photoDraw(rg,imgs[s.photo]);rg.restore()}dR=rg.getImageData(0,0,sw,FH).data}
 }
 const inRegion=(x,y)=>{if(!s.photo)return false;x=x|0;y=y|0;if(x<0||y<0||x>=sw||y>=FH)return false;if(s.region)return s.region(x-COL,y-50);return dR[(y*sw+x)*4+3]>20};
 const rng=mulberry32(s.seed);
 const tiles=[];
 const add=(ts,gx,gy,mode)=>{
  const cx=gx+ts/2+(rng()-.5)*ts*.16,cy=gy+ts/2+(rng()-.5)*ts*.16;
  const sz=ts*(.83+rng()*.08)/2,rot=(rng()-.5)*.24;const xs=[],ys=[];
  for(let k=0;k<4;k++){const a=rot+Math.PI/4+k*Math.PI/2,r=sz*Math.SQRT2;xs.push(cx+Math.cos(a)*r+(rng()-.5)*ts*.09);ys.push(cy+Math.sin(a)*r+(rng()-.5)*ts*.09)}
  const j={k:.9+rng()*.15,n:[(rng()-.5)*12,(rng()-.5)*12,(rng()-.5)*12],pick:rng(),star:rng(),glint:rng()};
  const t={xs,ys,cx,cy,gx,gy,ts};
  t.a=colorOf(dA,cx,cy,ts,j,mode,dP);t.sa=`rgb(${t.a})`;
  if(dB){t.b=colorOf(dB,cx,cy,ts,j,mode,dP);t.sb=`rgb(${t.b})`;t.ch=t.sa!==t.sb}
  tiles.push(t);
 };
 function colorOf(d,cx,cy,ts,j,mode,dP){
  const ix=clamp(cx|0,0,sw-1),iy=clamp(cy|0,0,FH-1);
  if(mode==='photo'&&dP){
   let r=0,g=0,b=0,a=0,n=0;for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const x=clamp((cx+u*ts/3)|0,0,sw-1),y=clamp((cy+v*ts/3)|0,0,FH-1),o=(y*sw+x)*4;r+=dP[o];g+=dP[o+1];b+=dP[o+2];a+=dP[o+3];n++}
   const oi=(iy*sw+ix)*4;if(a/n<=140&&dR[oi+3]>60)return[43+((j.n[0])|0),32,22];
   if(a/n>140){r/=n;g/=n;b/=n;let c=[r,g,b].map(v=>clamp((v-128)*1.14+132,0,255));let best=PPAL[0],bd=1e9;for(const p of PPAL){const dd=d2(c,p);if(dd<bd){bd=dd;best=p}}
    c=c.map((v,i)=>lerp(v,best[i],.55)*(.96+(j.k-.9)*.5));return c.map(v=>clamp(Math.round(v),0,255))}
  }
  const o=(iy*sw+ix)*4,c=[d[o],d[o+1],d[o+2]];
  if(d2(c,SG)<4200){const gcol=GOLDS[(j.pick*GOLDS.length)|0];const k=j.glint>.9?1.12:(.93+(j.k-.9)*.6);return gcol.map((v,i)=>clamp(Math.round(v*k+j.n[i]*.6),0,255))}
  if(d2(c,SL)<8000){if(j.star>.986)return[243,233,198];const l=LAPIS[(j.pick*LAPIS.length)|0];return l.map((v,i)=>clamp(Math.round(v*(.95+(j.k-.9)*.5)+j.n[i]*.5),0,255))}
  return c.map((v,i)=>clamp(Math.round(v*j.k+j.n[i]),0,255));
 }
 const TS=8;
 for(let gy=0;gy<FH;gy+=TS)for(let gx=0;gx<sw;gx+=TS){if(inRegion(gx+TS/2,gy+TS/2))continue;add(TS,gx,gy,'illus')}
 if(s.photo){const ts=s.pts;for(let gy=0;gy<FH;gy+=ts)for(let gx=0;gx<sw;gx+=ts){if(!inRegion(gx+ts/2,gy+ts/2))continue;add(ts,gx,gy,'photo')}}
 s.tiles=tiles;
 s.S=s.key==='p0'?2:1.25;
 s.cA=renderCache(s,'a');if(dB)s.cB=renderCache(s,'b');
 if(s.trans){const T=s.trans;s.changed=tiles.filter(t=>t.ch);for(const t of s.changed)t.dd=Math.hypot(t.cx-(COL+T.ox),t.cy-(50+T.oy));T.maxd=Math.max(0,...s.changed.map(t=>t.dd))}
}
function tilePath(g,t,sy=1){g.beginPath();if(sy===1){g.moveTo(t.xs[0],t.ys[0]);g.lineTo(t.xs[1],t.ys[1]);g.lineTo(t.xs[2],t.ys[2]);g.lineTo(t.xs[3],t.ys[3])}else{for(let k=0;k<4;k++){const y=t.cy+(t.ys[k]-t.cy)*sy;k?g.lineTo(t.xs[k],y):g.moveTo(t.xs[k],y)}}g.closePath()}
function renderCache(s,which){const c=mk(s.sw*s.S,FH*s.S),g=c.getContext('2d');g.scale(s.S,s.S);g.fillStyle=GROUT;g.fillRect(0,0,s.sw,FH);
 for(const t of s.tiles){tilePath(g,t);g.fillStyle=which==='b'?t.sb:t.sa;g.fill()}return c}

/* ---------- timeline ---------- */
const S0=SEG.find(s=>s.key==='p0');const I0=SEG.indexOf(S0);
const EYE={x:0,y:0};
const HOLD_Y=630;
// panel stops: [index, arrive, leave]
const STOPS=[[2,10.0,12.9],[3,14.0,17.7],[4,18.8,22.7],[5,23.8,26.8],[6,27.9,30.9],[7,32.0,36.4]];
const TR={3:14.0+1.3,4:18.8+1.35};
const DUR=42.5;
let KEYS=[];
function buildKeys(){
 EYE.x=S0.x0+COL+453;EYE.y=50+208;
 const k=[[0,EYE.x,EYE.y-6,3.1],[1.2,EYE.x+4,EYE.y,2.85],[5.6,pc(I0),470,1.18],[7.9,pc(I0),HOLD_Y,.8],[9.0,pc(I0)+15,HOLD_Y,.8]];
 let prev=[9.0,pc(I0)+15];
 for(const[i,a,l]of STOPS){const c=pc(i);const mid=(prev[0]+a)/2;k.push([mid,(prev[1]+c-25)/2,HOLD_Y-10,.7]);k.push([a,c-25,HOLD_Y,.8]);k.push([l,c+25,HOLD_Y,.8]);prev=[l,c+25]}
 const zf=1780/TOTAL;k.push([38.9,TOTAL/2,550+(540-400)/zf,zf]);k.push([DUR,TOTAL/2,550+(540-400)/zf,zf*1.02]);
 KEYS=k;
}
function camAt(t){
 if(t<=KEYS[0][0])return{x:KEYS[0][1],y:KEYS[0][2],z:KEYS[0][3]};
 for(let i=0;i<KEYS.length-1;i++){const a=KEYS[i],b=KEYS[i+1];if(t<=b[0]){const u=eio((t-a[0])/(b[0]-a[0]));return{x:lerp(a[1],b[1],u),y:lerp(a[2],b[2],u),z:Math.exp(lerp(Math.log(a[3]),Math.log(b[3]),u))}}}
 const z=KEYS[KEYS.length-1];return{x:z[1],y:z[2],z:z[3]};
}
const TEXT=[
 {t0:7.2,t1:9.6,kind:'title',a:'The Sporran',b:'A short history of the Scottish man purse'},
 {t0:10.2,t1:12.9,date:'c. 1500',b:'Belted plaid, zero pockets. Enter the deer-hide pouch: oatcakes, flint, grudges.'},
 {t0:14.2,t1:15.4,date:'c. 1700',b:'Brass clasps arrive. Some came with a hidden spring-loaded pistol.'},
 {t0:15.6,t1:17.7,date:'c. 1700',b:'Pickpocketing becomes a very short career.',nofade:'in'},
 {t0:19.0,t1:20.3,date:'1746',b:'After Culloden, Highland dress is banned for 36 years.'},
 {t0:20.5,t1:22.7,date:'1746',b:'The sporran goes undercover.',nofade:'in'},
 {t0:24.0,t1:26.8,date:'c. 1850',b:'Victoria falls for the Highlands. Sporrans get grand. Some include the entire badger.'},
 {t0:28.1,t1:30.9,date:'c. 1900',b:'Highland regiments go long. White horsehair, knee length, swinging with intent.'},
 {t0:32.2,t1:34.2,date:'2026, San Francisco',b:'Rabbit fur, chrome cantle. Contents: phone, keys, one strong opinion.'},
 {t0:34.4,t1:36.4,date:'2026, San Francisco',b:'And for the record, it is not a purse.',nofade:'in'},
 {t0:38.6,t1:DUR+1,kind:'end',a:'The Sporran',b:'(It’s a purse.)',c:'Mark Day'},
];

/* ---------- assembly (panel 0) ---------- */
let bake=null,bakeIdx=0,lastT=-1,ASM_END=0,asmTiles=null;
function setupAssembly(){
 const rng=mulberry32(5);const ex=EYE.x-S0.x0,ey=EYE.y;
 asmTiles=S0.tiles.slice();let dm=0;for(const t of asmTiles){t.d=Math.hypot(t.cx-ex,(t.cy-ey)*1.1);dm=Math.max(dm,t.d)}
 for(const t of asmTiles){const f=t.d/dm;t.land=0.9+4.9*Math.pow(f,.8)+rng()*.55+(t.ts>6?.25:0)}
 asmTiles.sort((a,b)=>a.land-b.land);ASM_END=asmTiles[asmTiles.length-1].land+.4;
 bake=mk(S0.sw*S0.S,FH*S0.S);resetBake();
}
function resetBake(){const g=bake.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,bake.width,bake.height);g.setTransform(S0.S,0,0,S0.S,0,0);bakeIdx=0}
function drawAssembly(t){
 if(t<lastT)resetBake();lastT=t;
 const bg=bake.getContext('2d');
 while(bakeIdx<asmTiles.length&&asmTiles[bakeIdx].land+.36<=t){const a=asmTiles[bakeIdx++];bg.fillStyle=GROUT;bg.fillRect(a.gx-.3,a.gy-.3,a.ts+.6,a.ts+.6);tilePath(bg,a);bg.fillStyle=a.sa;bg.fill()}
 const x0=S0.x0;
 X.save();X.translate(x0,0);
 X.fillStyle='#ece0c4';X.fillRect(0,0,S0.sw,FH);
 // sinopia underdrawing
 const rv=eout(clamp(t/1.5));
 X.save();X.beginPath();X.arc(EYE.x-x0,EYE.y,20+rv*1500,0,Math.PI*2);X.clip();
 X.globalAlpha=.85;X.strokeStyle='#a8463a';X.lineWidth=3;
 X.beginPath();X.arc(COL+450,50+440,400,0,Math.PI*2);X.stroke();X.beginPath();X.arc(COL+450,50+440,360,0,Math.PI*2);X.stroke();
 X.beginPath();X.arc(COL+468,50+219,128,0,Math.PI*2);X.stroke();
 X.strokeRect(COL+4,54,S0.w-8,992);X.beginPath();X.moveTo(COL,50+880);X.lineTo(COL+S0.w,50+880);X.stroke();
 X.drawImage(IM.sk,COL+90,50+80,720,720);X.globalAlpha=1;X.restore();
 X.drawImage(bake,0,0,S0.sw,FH);
 for(let i=bakeIdx;i<asmTiles.length;i++){const a=asmTiles[i];if(a.land>t)break;const p=(t-a.land)/.36;const e=eout(clamp(p));
  const sc=1.9-.9*e;X.globalAlpha=clamp(p*3);X.save();X.translate(a.cx,a.cy-(1-e)*a.ts*2.2);X.scale(sc,sc);X.translate(-a.cx,-a.cy);tilePath(X,a);X.fillStyle=a.sa;X.fill();X.restore()}
 X.globalAlpha=1;X.restore();
}

/* ---------- frame ---------- */
function drawSeg(s,t){
 if(s===S0&&t<ASM_END){drawAssembly(t);return}
 let c=s.cA;
 if(s.trans){const T=s.trans,t0=TR[SEG.indexOf(s)],sp=T.speed;
  if(t>=t0+T.maxd/sp+.45)c=s.cB;
  else if(t>t0){X.drawImage(s.cA,s.x0,0,s.sw,FH);
   X.save();X.translate(s.x0,0);
   for(const a of s.changed){const p=(t-t0-a.dd/sp)/.42;if(p<=0)continue;
    X.fillStyle=GROUT;X.fillRect(a.gx-.3,a.gy-.3,a.ts+.6,a.ts+.6);
    if(p>=1){tilePath(X,a);X.fillStyle=a.sb;X.fill();continue}
    const sy=Math.abs(Math.cos(p*Math.PI));tilePath(X,a,Math.max(.06,sy));
    const col=p<.5?a.a:a.b,br=1+.45*Math.sin(p*Math.PI);X.fillStyle=`rgb(${col.map(v=>Math.min(255,v*br)|0)})`;X.fill()}
   X.restore();return}
 }
 X.drawImage(c,s.x0,0,s.sw,FH);
}
function render(t){
 X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='source-over';
 const bgG=X.createLinearGradient(0,0,0,H);bgG.addColorStop(0,'#1d1813');bgG.addColorStop(1,'#110e0b');X.fillStyle=bgG;X.fillRect(0,0,W,H);
 const cam=camAt(t),z=cam.z;
 X.setTransform(z,0,0,z,W/2-cam.x*z,H/2-cam.y*z);
 X.imageSmoothingEnabled=true;X.imageSmoothingQuality='high';
 X.fillStyle='rgba(0,0,0,.45)';X.fillRect(-20,FH,TOTAL+40,30/z);
 const vx0=cam.x-W/2/z-50,vx1=cam.x+W/2/z+50;
 for(const s of SEG){if(s.x0+s.sw<vx0||s.x0>vx1)continue;drawSeg(s,t)}
 X.setTransform(1,0,0,1,0,0);
 // light sweep across the gold
 const sx=((t*420)%3600)-800;const sg=X.createLinearGradient(sx-500,0,sx+500,H*.4);
 sg.addColorStop(0,'rgba(255,240,200,0)');sg.addColorStop(.5,'rgba(255,240,200,.28)');sg.addColorStop(1,'rgba(255,240,200,0)');
 X.globalCompositeOperation='soft-light';X.fillStyle=sg;X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';
 const vg=X.createRadialGradient(W/2,H*.45,H*.35,W/2,H*.5,H*1.05);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');X.fillStyle=vg;X.fillRect(0,0,W,H);
 drawText(t);
}
function drawText(t){
 for(const it of TEXT){if(t<it.t0||t>it.t1)continue;
  let a=1;if(it.nofade!=='in')a=Math.min(a,clamp((t-it.t0)/.45));if(!it.nofade||it.nofade==='in')a=Math.min(a,clamp((it.t1-t)/.4));
  if(it.kind==='end'){a=clamp((t-it.t0)/.8);
   X.globalAlpha=a;X.textAlign='center';X.font='700 92px Cinzel';X.letterSpacing='10px';X.fillStyle='#e6bd57';X.fillText(it.a,W/2,720);
   X.font='italic 500 58px EBG';X.letterSpacing='0px';X.fillStyle='#efe3c4';X.fillText(it.b,W/2,800);
   X.globalAlpha=clamp((t-it.t0-1)/.8)*.8;X.font='600 26px Cinzel';X.letterSpacing='6px';X.fillStyle='#9c8c6c';X.fillText(it.c,W/2,900);X.globalAlpha=1;continue}
  const gr=X.createLinearGradient(0,H-220,0,H);gr.addColorStop(0,'rgba(12,9,6,0)');gr.addColorStop(1,`rgba(12,9,6,${.85*a})`);X.fillStyle=gr;X.fillRect(0,H-220,W,220);
  X.globalAlpha=a;X.textAlign='center';
  if(it.kind==='title'){X.font='700 70px Cinzel';X.letterSpacing='9px';X.fillStyle='#e6bd57';X.fillText(it.a,W/2,H-82);X.font='italic 500 40px EBG';X.letterSpacing='0px';X.fillStyle='#efe3c4';X.fillText(it.b,W/2,H-30)}
  else{const up=(1-eout(clamp((t-it.t0)/.5)))*(it.nofade==='in'?0:10);
   X.font='700 30px Cinzel';X.letterSpacing='7px';X.fillStyle='#e6bd57';X.fillText(it.date,W/2,H-96+up);
   X.font='italic 500 44px EBG';X.letterSpacing='0px';X.fillStyle='#f3e8cc';X.fillText(it.b,W/2,H-40+up)}
  X.globalAlpha=1}
}

/* ---------- boot ---------- */
const IM={};
async function boot(){
 await Promise.all([document.fonts.load('800 74px Cinzel'),document.fonts.load('italic 500 44px EBG')]);
 const [p0,p6,sk]=await Promise.all([loadImg(IMG.p0),loadImg(IMG.p6),loadImg(IMG.sk)]);IM.p0=p0;IM.p6=p6;IM.sk=sk;
 scenes(X);
 for(const s of SEG)buildSeg(s,IM);
 buildKeys();setupAssembly();
 render(0);
}
window.__DUR=DUR;window.__render=render;
window.__ready=boot().then(()=>{document.getElementById('load').remove();ui()});

function ui(){
 const stage=document.getElementById('stage'),btn=document.getElementById('play'),fill=document.getElementById('fill'),track=document.getElementById('track');
 if(new URLSearchParams(location.search).has('record')){document.getElementById('bar').remove();return}
 let playing=false,t=0,last=0;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function loop(now){if(!playing)return;t+=(now-last)/1000;last=now;if(t>=DUR){t=DUR;playing=false;stage.classList.add('paused');btn.textContent='Play'}render(t);fill.style.width=(t/DUR*100)+'%';if(playing)requestAnimationFrame(loop)}
 function play(){if(t>=DUR)t=0;playing=true;stage.classList.remove('paused');btn.textContent='Pause';last=performance.now();requestAnimationFrame(loop)}
 function pause(){playing=false;stage.classList.add('paused');btn.textContent='Play'}
 btn.onclick=()=>playing?pause():play();
 cv.onclick=()=>playing?pause():play();
 document.getElementById('replay').onclick=()=>{t=0;play()};
 track.onclick=e=>{const r=track.getBoundingClientRect();t=clamp((e.clientX-r.left)/r.width)*DUR;render(t);fill.style.width=(t/DUR*100)+'%'};
 if(!reduce)play();
}
})();
</script>
</body>
</html>
