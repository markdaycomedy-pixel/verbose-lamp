/* ---------- irn-bru props ---------- */
function bottle(g,x,y,k=1,rot=0){
 g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);
 P(g,[-48,0,48,0,52,-22,42,-100,17,-150,17,-180,-17,-180,-17,-150,-42,-100,-52,-22],'#d9561a',8);
 P(g,[-34,-16,-24,-16,-16,-94,-24,-94],'#f39a3a',0);
 P(g,[-46,-30,46,-30,40,-94,-40,-94],'#2a8fd0',6);
 line(g,[-40,-38,40,-38],5,'#f2d23a');line(g,[-36,-86,36,-86],5,'#f2d23a');
 g.font='900 24px Cinzel';g.letterSpacing='1px';g.fillStyle='#f4efe2';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('IRN BRU',0,-53);
 P(g,[-21,-180,21,-180,21,-206,-21,-206],'#c8202a',6);
 g.restore();
}
function girder(g,x0,y0,x1,y1,w=34,c='#b8452f'){
 L(g,[x0,y0,x1,y1],w,c);
 const a=Math.atan2(y1-y0,x1-x0),nx=-Math.sin(a)*w*.32,ny=Math.cos(a)*w*.32;
 line(g,[x0+nx,y0+ny,x1+nx,y1+ny],4,INK);line(g,[x0-nx,y0-ny,x1-nx,y1-ny],4,INK);
 for(let i=1;i<8;i++){const u=i/8,px=lerp(x0,x1,u),py=lerp(y0,y1,u);E(g,px,py,4,4,INK,0)}
}
function crate(g,x,y,w=150){
 P(g,[x-w/2,y,x+w/2,y,x+w/2,y-70,x-w/2,y-70],'#94604a',7);
 line(g,[x-w/2,y-35,x+w/2,y-35],4,'#5e3a2c');
 for(let i=0;i<4;i++){const bx=x-w/2+w*(i+.5)/4;P(g,[bx-11,y-70,bx+11,y-70,bx+8,y-104,bx-8,y-104],'#d9561a',5);P(g,[bx-8,y-104,bx+8,y-104,bx+8,y-114,bx-8,y-114],'#c8202a',4)}
}
function burst(g,bx,by,k=1){
 const pts=[];for(let i=0;i<24;i++){const r=(i%2?84:190)*k,a=i/24*Math.PI*2;pts.push(bx+Math.cos(a)*r,by+Math.sin(a)*r*.85)}
 P(g,pts,'#f08a24',8);const p2=[];for(let i=0;i<24;i++){const r=(i%2?52:128)*k,a=i/24*Math.PI*2+.1;p2.push(bx+Math.cos(a)*r,by+Math.sin(a)*r*.85)}P(g,p2,'#ffe066',0);
}
function hills(g,w){
 P(g,[0,800,0,600,140,520,300,610,420,540,600,640,760,560,w,660,w,800],'#7a6497',8);
 P(g,[0,800,0,700,220,640,480,720,700,650,w,720,w,800],'#5d8a4a',8);
 g.fillStyle='#2f8f80';g.fillRect(0,800,w,80);line(g,[0,800,w,800],8,'#1f6b60');
}
function boat(g,x,dir=1){
 P(g,[x-150,792,x+150,792,x+110,852,x-110,852],'#7a4c3a',8);
 line(g,[x-dir*120,792,x-dir*120,560],10);P(g,[x-dir*118,570,x-dir*118,770,x-dir*20,770],'#efe6cf',7);
}
function saltire(g,x,y,w,h){
 P(g,[x,y,x+w,y,x+w,y+h,x,y+h],'#1f4fa0',7);
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();line(g,[x,y,x+w,y+h],h*.2,'#f4efe2');line(g,[x+w,y,x,y+h],h*.2,'#f4efe2');g.restore();
 P(g,[x,y,x+w,y,x+w,y+h,x,y+h],null,7);
}
/* hand positions in the two cutouts (image px) */
const HAND0={x:640,y:556,k:1.05},HAND6={x:452,y:404,k:.78};

/* ---------- scenes ---------- */
const TART={muted:null};
function scenes(g){TART.muted=tartan(g,'#5c6b3a','#2f4a2c','#b8423a')}
const SEG=[
 {key:'cap',w:620,seed:5,
  draw(g){
   panelBase(g,620,null);g.fillStyle=`rgb(${SL})`;g.fillRect(0,0,620,880);
   P(g,[0,0,70,0,620,810,620,880,550,880,0,70],'#f2efe6',9);P(g,[620,0,620,70,70,880,0,880,0,810,550,0],'#f2efe6',9);
   line(g,[0,880,620,880],7);txt(g,'ALBA',310,972,78,INK,800,14);
  }},
 {key:'p0',w:900,seed:11,photo:'p0',
  draw(g){
   panelBase(g,900,null);
   line(g,[0,880,900,880],7);txt(g,'SANCTVS MARCVS',450,972,74,INK,800,8);
   E(g,450,440,400,400,'#2e8c7e',9);
   for(let a=0;a<360;a+=10){const r=a*Math.PI/180;E(g,450+Math.cos(r)*380,440+Math.sin(r)*380,8,8,'#efe6cf',0)}
   E(g,450,440,360,360,`rgb(${SL})`,9);
   E(g,468,219,128,128,`rgb(${SG})`,7);E(g,468,219,112,112,null,4);
   thistle(g,64,870,230,.8);thistle(g,836,870,230,.8);
  },
  photoDraw(g,img){g.save();g.beginPath();g.arc(450,440,356,0,Math.PI*2);g.clip();g.drawImage(img,90,80,720,720);
   g.translate(90,80);g.scale(.9,.9);bottle(g,HAND0.x,HAND0.y,HAND0.k,.08);g.restore()},
  region:(x,y)=>(x-450)**2+(y-440)**2<360*360,
  pts:6},
 {key:'p1',w:1000,seed:21,
  draw(g){
   panelBase(g,1000,'FALKIRK');
   hills(g,1000);
   for(const[a,b,r]of[[620,150,70],[700,120,86],[790,150,70],[700,180,64],[560,175,50],[860,180,52]])E(g,a,b,r,r*.8,'#8b8680',8);
   for(const[a,b,r]of[[620,150,62],[700,120,78],[790,150,62],[700,180,56],[560,175,42],[860,180,44]])E(g,a,b,r,r*.8,'#8b8680',0);
   for(let i=0;i<11;i++){const x=540+i*36;line(g,[x,236+(i%3)*22,x-18,300+(i%3)*22],6,'#2a5fb6');line(g,[x-6,330+(i%2)*30,x-24,394+(i%2)*30],6,'#2a5fb6')}
   figure(g,{x:300,y:830,trousers:'#3a3639',jacket:'#5e3a2c',buttons:'#caa040',tache:'#3a2a1c',hat:'flat',face:'smug',
    armR:[90,-492,150,-560,160,-630],extra(g){P(g,[146,-660,174,-660,178,-700,142,-700],'#c99377',5)}});
   P(g,[60,640,560,640,560,672,60,672],'#94604a',8);L(g,[100,672,100,800],22,'#5e3a2c');L(g,[520,672,520,800],22,'#5e3a2c');
   for(const[a,b]of[[140,626],[180,628],[222,624],[420,627],[470,625]])P(g,[a-14,b+14,a+14,b+14,a+12,b-12,a-12,b-12],'#c99377',4);
   crate(g,760,800,200);crate(g,760,730,200);
  }},
 {key:'p2',w:1000,seed:31,photo:'iron',pal:'L',mix:.28,
  draw(g){
   panelBase(g,1000,'IRON BREW');
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   P(g,[236,18,764,18,764,814,236,814],'#c8202a',9);
   thistle(g,110,820,300);thistle(g,890,820,300);
  },
  photoDraw(g,img){g.drawImage(img,256,36,488,762)},
  pts:5},
 {key:'p3',w:1000,seed:41,trans:{t:'bang',ox:640,oy:390,speed:900},
  draw(g,st){
   panelBase(g,1000,'MCMXLVI');
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   P(g,[380,170,920,170,920,580,380,580],'#efe6cf',8);E(g,380,375,26,215,'#ddb094',8);E(g,920,375,26,215,'#ddb094',8);
   if(st!=='B'){txt(g,'IRON',650,350,130,'#b8452f',900,12);txt(g,'BREW',650,510,130,'#b8452f',900,12)}
   else{txt(g,'IRN',650,350,130,'#b8452f',900,12);txt(g,'BRU',650,510,130,'#b8452f',900,12);
    txt(g,'O',500,792,120,'#8a2a22',900,0,.5);txt(g,'E',680,798,120,'#8a2a22',900,0,-.4);txt(g,'W',860,792,120,'#8a2a22',900,0,.3);
    E(g,860,580,74,74,'#c8202a',8);E(g,860,580,58,58,null,4);txt(g,'OK',860,604,58,'#f4efe2',900,4,-.2)}
   figure(g,{x:180,y:830,s:.95,trousers:'#3a3639',jacket:'#262326',buttons:'#c9ccd0',tache:'#55524f',hat:'bowler',face:st==='B'?'smug':'stern',
    armR:[90,-492,150,-430,200,-470],extra(g){P(g,[176,-520,262,-520,262,-420,176,-420],'#8a2a22',7);line(g,[219,-520,219,-420],4)}});
  }},
 {key:'p4',w:1000,seed:51,
  draw(g){
   panelBase(g,1000,'XXXII FLAVOVRS');
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   figure(g,{x:170,y:800,s:.78,trousers:'#262326',jacket:'#141214',sleeve:'#262326',hat:'hood',face:'stern',
    armR:[90,-492,130,-430,150,-480],extra(g){line(g,[150,-500,190,-560],10,'#caa040');E(g,196,-570,14,14,'#caa040',6)}});
   figure(g,{x:830,y:800,s:.78,trousers:'#262326',jacket:'#141214',sleeve:'#262326',hat:'hood',face:'stern',
    armL:[-90,-492,-130,-430,-150,-480],extra(g){line(g,[-150,-500,-190,-560],10,'#caa040');E(g,-196,-570,14,14,'#caa040',6)}});
   boat(g,170,1);boat(g,830,-1);
   P(g,[370,640,630,640,630,450,370,450],'#94604a',8);P(g,[356,450,644,450,620,380,380,380],'#7a4c3a',8);
   line(g,[420,450,420,640],8,'#caa040');line(g,[580,450,580,640],8,'#caa040');
   g.beginPath();g.arc(500,470,26,Math.PI,0);g.lineWidth=10;g.strokeStyle=INK;g.stroke();P(g,[470,470,530,470,530,520,470,520],'#caa040',7);
   txt(g,'XXXII',500,610,52,'#f3d77e',900,4);
   line(g,[500,640,500,792],6);
  }},
 {key:'p5',w:1100,seed:61,
  draw(g){
   panelBase(g,1100,'GIRDERS');
   g.fillStyle='#2f8f80';g.fillRect(0,800,1100,80);line(g,[0,800,1100,800],8,'#1f6b60');
   for(const c of[200,560,920]){
    for(const[a,b,cc,d]of[[c-250,520,c-30,330],[c+250,520,c+30,330],[c-250,520,c-30,740],[c+250,520,c+30,740],[c-30,330,c-30,800],[c+30,330,c+30,800],[c-30,330,c+30,330],
     [c-170,450,c-30,740],[c-110,400,c-170,580],[c+170,450,c+30,740],[c+110,400,c+170,580],[c-30,330,c+30,740],[c+30,330,c-30,740]])L(g,[a,b,cc,d],c===560?18:16,'#b8452f');
   }
   L(g,[0,520,1100,520],20,'#b8452f');
   girder(g,700,150,1010,310,40,'#8b8680');
   bottle(g,1010,800,1.6,-.08);
  }},
 {key:'p6',w:1000,seed:71,trans:{t:'bang',ox:520,oy:430,speed:900},
  draw(g,st){
   panelBase(g,1000,'THE JOVST');
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   line(g,[60,800,60,120],10);saltire(g,62,124,170,110);
   line(g,[940,800,940,120],10);P(g,[938,124,760,124,760,234,938,234],'#c8202a',7);txt(g,'ATLANTA',849,196,30,'#f4efe2',900,3);
   const kn={trousers:'#a8a39b',hat:'helm',face:'calm'};
   figure(g,{...kn,x:280,y:830,s:.92,jacket:'#e8701e',sleeve:'#a8a39b',plume:'#e8701e',
    armR:[90,-492,150,-430,200,-440],extra(g){L(g,[60,-420,st==='B'?330:290,-470],16,'#f4efe2')}});
   if(st!=='B'){
    figure(g,{...kn,x:720,y:830,s:.92,jacket:'#c8202a',sleeve:'#a8a39b',plume:'#c8202a',
     armL:[-90,-492,-150,-430,-200,-440],extra(g){L(g,[-60,-420,-290,-470],16,'#f4efe2')}});
   }else{
    burst(g,520,430,.9);
    g.save();g.translate(800,520);g.rotate(1.15);
    figure(g,{...kn,x:0,y:330,s:.8,jacket:'#c8202a',sleeve:'#a8a39b',plume:'#c8202a',face:'x'});
    g.restore();
    L(g,[640,780,900,700],16,'#f4efe2');
   }
  }},
 {key:'p7',w:1000,seed:81,photo:'crates',pal:'L',mix:.25,
  draw(g){
   panelBase(g,1000,'MMXVIII');
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   P(g,[40,24,680,24,680,786,40,786],'#2e8c7e',9);
   figure(g,{x:845,y:830,s:.82,trousers:'#3a3639',jacket:'#2f68c0',face:'shock',
    armL:[-90,-492,-110,-600,-70,-700],armR:[90,-492,110,-600,70,-700],
    extra(g){crate(g,0,-700,190);crate(g,0,-770,190);crate(g,0,-840,190)}});
  },
  photoDraw(g,img){g.drawImage(img,60,44,600,722)},
  pts:5},
 {key:'p8',w:1000,seed:91,photo:'p6',
  draw(g){
   panelBase(g,1000,'SLÀINTE');
   g.fillStyle='#2f8f80';g.fillRect(0,800,1000,80);line(g,[0,800,1000,800],8,'#1f6b60');
   thistle(g,110,820,420,1.1);thistle(g,890,820,420,1.1);
   crate(g,190,800,170);crate(g,810,800,170);
  },
  photoDraw(g,img){g.drawImage(img,298,62,407,764);g.save();g.translate(298,62);g.scale(407/534,407/534);bottle(g,HAND6.x,HAND6.y,HAND6.k,.1);g.restore()},
  pts:5},
 {key:'fin',w:620,seed:101,
  draw(g){
   panelBase(g,620,null);line(g,[0,880,620,880],7);txt(g,'FINIS',310,972,78,INK,800,14);
   E(g,310,430,292,292,'#2e8c7e',9);for(let a=0;a<360;a+=12){const r=a*Math.PI/180;E(g,310+Math.cos(r)*274,430+Math.sin(r)*274,7,7,'#efe6cf',0)}
   E(g,310,430,256,256,`rgb(${SL})`,9);
   bottle(g,310,640,2);
   thistle(g,52,870,200,.7);thistle(g,568,870,200,.7);
  }},
];
