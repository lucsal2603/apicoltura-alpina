// Apiario (al posto della casa) e alveare appeso
const WOOD=['#4a2415','#6b3720','#8d4e2b','#ab663a','#c98350','#e2a670'],DARKW=['#24140f','#3a2016','#54301f','#6d4029','#86532f','#9d683c'];
const COL={blu:['#04356f','#05468c','#0756a6','#1e6cba','#4d8fce'],aran:['#b8340c','#d9430f','#f4511e','#fa6e35','#ff9360'],oro:['#b9750f','#d9921d','#efae34','#f8c659','#ffde8f'],crema:['#b9a47b','#d6c49a','#ebdcb6','#f6ead0','#fff7e4'],verde:['#2b5a45','#3a6f52','#548a66','#76a57e','#a0c39c']};
const quad=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
function planks(g,p,pal,o={}){const b=box(p),v=o.v!==false,st=o.st||15;paint(g,poly(p),b,pal,{len:30,w:3.4,dir:()=>v?PI/2+(o.a||0):(o.a||0),jit:.04,al:.6,var:1,sh:o.sh||(()=>.5),sp:40,spc:['#2a140c','#e9b98a'],after:g=>{for(let t=v?b[0]:b[1];t<(v?b[2]:b[3]);t+=st*rr(.85,1.15)){if(v)hair(g,t,b[1]-5,PI/2+(o.a||0),b[3]-b[1]+14,2.6,'#1d0f0a',.8);else hair(g,b[0]-5,t,o.a||0,b[2]-b[0]+14,2.4,'#1d0f0a',.7);if(R()<.7){const X=rr(b[0],b[2]),Y=rr(b[1],b[3]);g.strokeStyle='#2a140c';g.globalAlpha=.45;g.lineWidth=.9;g.beginPath();g.ellipse(X,Y,v?1.8:5,v?5:1.8,0,0,7);g.stroke()}}}})}
// fronte di un'arnia
function hiveFront(g,x,y,w,h,pal,k=0){paint(g,poly(quad(x,y,w,h)),[x,y,x+w,y+h],pal,{len:w*.6,w:3.4,dir:()=>0,jit:.06,al:.55,n:w*h/16,sh:(u,v)=>.62-(v-y)/h*.35,sp:14});
 g.globalAlpha=.5;g.fillStyle='#0a0a12';g.fillRect(x,y,w,2.2);g.fillRect(x,y+h*.42,w,1.1);g.globalAlpha=.3;g.fillStyle='#fff3d6';g.fillRect(x+1,y+2.4,w-2,1.3);
 // maniglia e porticina di volo
 g.globalAlpha=.55;g.fillStyle=pal[0];g.fillRect(x+w*.34,y+h*.2,w*.32,3);
 g.globalAlpha=1;g.fillStyle='#120a08';g.fillRect(x+w*.2,y+h-8,w*.6,4.4);
 paint(g,poly([[x+w*.1,y+h-3.5],[x+w*.9,y+h-3.5],[x+w*.96,y+h+1.8],[x+w*.04,y+h+1.8]]),[x,y+h-4,x+w,y+h+2],WOOD,{len:14,w:2,sh:()=>.85,sp:0});
 // piccolo motivo dipinto
 const cx=x+w/2,cy=y+h*.55,c=k%2?'#f3e6c8':'#ffe29a';g.globalAlpha=.9;g.fillStyle=pal===COL.crema||pal===COL.oro?'#0756a6':c;if(k%3==0){for(let i=0;i<5;i++){g.beginPath();g.ellipse(cx+Math.cos(i*1.257)*3.2,cy+Math.sin(i*1.257)*3.2,2.3,1.6,i*1.257,0,7);g.fill()}}else if(k%3==1){g.beginPath();for(let i=0;i<6;i++)g.lineTo(cx+Math.cos(i*PI/3)*4.6,cy+Math.sin(i*PI/3)*4.6);g.fill()}else{g.beginPath();g.moveTo(cx,cy-5);g.lineTo(cx+4,cy);g.lineTo(cx,cy+5);g.lineTo(cx-4,cy);g.fill()}g.globalAlpha=1}
// arnia singola con tetto e zampe
function hiveBox(g,x,y,w,h,pal,k){const d=w*.3;g.globalAlpha=.4;g.fillStyle='#120806';g.beginPath();g.ellipse(x+w*.65,y+h+14,w*.85,6,0,0,7);g.fill();for(const q of[x+4,x+w-8,x+w+d-9])paint(g,poly(quad(q,y+h-2,5,q>x+w?9:15)),[q,y+h-2,q+5,y+h+14],DARKW,{len:8,w:2,dir:()=>PI/2,sp:0});
 paint(g,poly([[x+w,y],[x+w+d,y-7],[x+w+d,y+h-8],[x+w,y+h]]),[x+w,y-7,x+w+d,y+h],pal,{len:14,w:3,sh:()=>.12,sp:8});
 hiveFront(g,x,y,w,h*.5,pal,k);hiveFront(g,x,y+h*.5,w,h*.5,pal,k+1);
 paint(g,poly([[x-5,y+1],[x-3,y-7],[x+w*.28,y-15],[x+w+d+5,y-15],[x+w+d+6,y-7],[x+w+3,y+2]]),[x-5,y-15,x+w+d+6,y+2],['#3a4446','#5f6c6d','#8b9793','#b7beb2','#e2e2cf'],{len:22,w:2.6,sh:(u,v)=>.85-(v-y+15)/17*.7,sp:5})}
function apiary(){seed(51);const g=layer('apiary',60,370,560,340);
 // tetto, corpo, terrazza
 const dk=668;
 g.globalAlpha=1;g.fillStyle='#04171a';g.fill(poly([[100,dk+12],[590,dk+12],[560,dk+44],[120,dk+44]]));
 for(const x of[180,330,455,560])planks(g,quad(x,dk+8,13,34),DARKW,{st:40});
 // parete
 const wall=[[96,520],[212,470],[440,556],[440,dk],[96,dk]];planks(g,wall,WOOD,{st:17,sh:(u,v)=>.42-(u-96)/900+.1*Math.sin(u/9)});
 // ombra sotto il tetto
 g.save();g.clip(poly(wall));g.globalAlpha=.5;g.fillStyle='#1b0c0a';g.fill(poly([[90,515],[212,462],[446,552],[446,574],[212,488],[90,540]]));g.restore();
 // vano con le arnie
 g.fillStyle='#160c0c';g.globalAlpha=1;g.fillRect(118,562,310,dk-562+0);
 const cols=[COL.blu,COL.oro,COL.crema,COL.aran,COL.verde,COL.crema,COL.aran,COL.verde,COL.blu,COL.oro,COL.oro,COL.blu];
 for(let r=0;r<2;r++)for(let c=0;c<6;c++)hiveFront(g,122+c*51,566+r*51,47,46,cols[(r*6+c)%12],r+c*2);
 planks(g,quad(114,612,318,5),WOOD,{v:false,st:99,sh:()=>.8});for(const x of[112,427])planks(g,quad(x,556,9,dk-556),WOOD,{st:99,sh:()=>.75});planks(g,quad(110,555,328,8),WOOD,{v:false,st:99,sh:()=>.85});
 // insegna esagonale sul timpano
 const hx=(x,y,r)=>poly([0,1,2,3,4,5].map(i=>[x+Math.cos(i*PI/3+PI/6)*r,y+Math.sin(i*PI/3+PI/6)*r]));for(const[x,y]of[[212,517],[190.5,529.5+0],[233.5,529.5]]){paint(g,hx(x,y,12),[x-12,y-12,x+12,y+12],COL.oro,{len:10,w:3,sp:3});g.strokeStyle='#5a2c10';g.lineWidth=2;g.globalAlpha=.9;g.stroke(hx(x,y,12))}
 // tetto a due falde, con gronda aranciata
 const rf=[[62,527],[211,455],[486,562],[486,574],[211,469],[62,541]];paint(g,poly(rf),box(rf),WOOD,{len:50,w:4,dir:(u)=>u<211?-.45:.37,jit:.03,al:.7,sh:()=>.8,sp:30,spc:['#5a2c14']});
 const rt=[[56,520],[210,443],[494,555],[490,564],[211,456],[62,529]];paint(g,poly(rt),box(rt),['#1a2528','#28363a','#3c4c4f','#57686a','#7c8b88'],{len:40,w:3.4,dir:(u)=>u<211?-.45:.37,jit:.05,sh:(u,v)=>.55,sp:30});
 // camino in rame dell'affumicatore
 planks(g,[[292,428],[309,428],[310,486],[292,479]],['#101518','#1c2428','#2c373b','#46545a'],{st:99,sh:(u)=>.2+(u-292)/24});paint(g,poly(quad(287,420,27,9)),[287,420,314,429],['#101518','#1c2428','#2c373b','#46545a'],{len:16,w:3,sp:2});
 // terrazza
 paint(g,poly([[88,dk],[596,dk],[602,dk+7],[88,dk+7]]),[88,dk,602,dk+7],WOOD,{len:40,w:3,sh:()=>.9,sp:10});paint(g,poly([[88,dk+7],[602,dk+7],[600,dk+17],[90,dk+17]]),[88,dk+7,602,dk+17],WOOD,{len:44,w:3,sh:()=>.45,sp:10});
 // arnie singole in terrazza
 hiveBox(g,455,600,40,54,COL.aran,1);hiveBox(g,520,594,42,60,COL.blu,0);
 // lanterna
 g.globalAlpha=1;g.strokeStyle='#14100f';g.lineWidth=2;g.beginPath();g.moveTo(462,566);g.lineTo(462,578);g.stroke();g.fillStyle='#14100f';g.fillRect(455,577,14,3);g.fillRect(455,593,14,3);g.fillStyle='#ffc94f';g.fillRect(457,580,10,13);g.fillStyle='#14100f';g.fillRect(461.4,580,1.2,13)}
function hive(){seed(61);const cx=466,x0=370,y0=272,g=layer('hive',x0,y0,200,240);
 // corda
 for(const s of[-1,1])branch(g,[[cx+s*2,y0+2],[cx+s*3,y0+24],[cx+s*13,y0+48]],4,3,['#7a5a2c','#a07c42','#c5a062','#e2c48a']);
 for(let i=0;i<5;i++)hair(g,cx-7,y0+18+i*3.4,.18,14,3,i%2?'#c5a062':'#a07c42',1);
 // favo a spirali
 const n=8,top=y0+42,ht=158,pr=[.42,.66,.84,.95,1,.97,.86,.64],pal=['#8a4a10','#b56a16','#d98d22','#efaa38','#f8c661','#ffe09a'];
 for(let i=n-1;i>=0;i--){const y=top+ht*(i+.5)/n,rx=61*pr[i],ry=ht/n*.86,P=new Path2D();P.ellipse(cx,y,rx,ry,0,0,7);g.save();g.globalAlpha=.4;g.fillStyle='#3d1c08';g.translate(0,4);if(i<n-1){g.globalCompositeOperation='source-atop';g.fill(P)}g.restore();
  paint(g,P,[cx-rx,y-ry,cx+rx,y+ry],pal,{len:17,w:3.2,n:rx*5.4,dir:(u,v)=>(u-cx)/rx*.34*((v-y)/ry>0?-1:1)+.05+Math.sin(u/5)*.18,jit:.16,al:.75,sh:(u,v)=>.68+(u-cx)/rx*.28-Math.pow((v-y)/ry+.2,2)*.42,sp:26,spc:['#6b3408','#fff0c0']});
  for(let k=0;k<rx*.28;k++){const u=rr(-.95,.95);hair(g,cx+u*rx,y+Math.sqrt(1-u*u)*ry*rr(-.9,.4),PI/2-u*.4,rr(6,12),1.2,'#7d430f',.55)}}
 // ingresso e api di guardia
 const ey=top+ht*.6;g.globalAlpha=1;g.fillStyle='#7d430f';g.beginPath();g.ellipse(cx+4,ey,19,16,0,0,7);g.fill();g.fillStyle='#1b0b07';g.beginPath();g.ellipse(cx+4,ey+1.5,14.5,12,0,0,7);g.fill();for(let i=0;i<34;i++){const a=rr(0,7);hair(g,cx+4+Math.cos(a)*16,ey+Math.sin(a)*13.5,a+PI/2,10,2.6,pick(pal.slice(2)),.9)}
 // goccia di miele
 const d=spline([[cx+4,ey+12],[cx+9,ey+24],[cx+11,ey+34],[cx+5,ey+40],[cx-1,ey+35],[cx,ey+24]]);paint(g,d,[cx-3,ey+12,cx+12,ey+41],['#c4640c','#e88b12','#ffb52b','#ffd46a'],{len:9,w:3,dir:()=>PI/2,sp:0});hair(g,cx+7.5,ey+27,PI/2,8,2,'#fff6d8',.9)}
