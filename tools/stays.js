// Sezione "Un'arnia per te": tre quadri 488x600, frangia di foglie, bordo autunnale, fondi
const Q=[488,600],AUT={y:['#a8620c','#cf860f','#eba51e','#f8bf3c','#ffd76c'],o:['#8f3208','#bb4a0c','#e06a14','#f58a26','#ffb050'],r:['#6e1c0c','#98290f','#c43c14','#e2582a','#f58050'],g:['#1d3f1c','#355a22','#55782a','#7c9a38','#a5bb52']};
const BARK=['#1c0f0b','#38201a','#5a3423','#83502f','#b0713f','#d79a5e'];
function clump(g,x,y,rx,ry,pal,s=13){g.globalAlpha=1;g.fillStyle=pal[0];g.beginPath();g.ellipse(x,y,rx*.86,ry*.8,0,0,7);g.fill();const n=rx*ry/(s*s)*3.4;for(let i=0;i<n;i++){const a=rr(0,7),q=Math.sqrt(R()),u=Math.cos(a)*q,v=Math.sin(a)*q,li=cl(.42-v*.42+u*.2+rr(-.25,.25),0,1),c=pal[Math.round(li*(pal.length-1))],X=x+u*rx,Y=y+v*ry,an=rr(0,7);g.fillStyle=c;for(let k=0;k<5;k++){const b=an+k*.75-1.5;g.globalAlpha=.95;g.beginPath();g.ellipse(X+Math.cos(b)*s*.42,Y+Math.sin(b)*s*.42,s*.36,s*.22,b,0,7);g.fill()}hair(g,X,Y,an,s*.8,1,pal[0],.5)}g.globalAlpha=1}
function treeC(g,x,y,rx,ry,pal,n=9,s=13){const c=[];for(let i=0;i<n;i++){const a=i/n*6.283+rr(-.3,.3),q=rr(.35,.72);c.push([x+Math.cos(a)*rx*q,y+Math.sin(a)*ry*q])}c.push([x,y]);c.sort((a,b)=>a[1]-b[1]);for(const p of c)clump(g,p[0],p[1],rx*.46,ry*.42,pal,s)}
function trunk(g,x,w,y0,y1,pal=BARK,lean=0){const p=[[x-w*.42+lean,y0],[x+w*.42+lean,y0],[x+w*.5,y1-w*.9],[x+w*.86,y1],[x-w*.86,y1],[x-w*.5,y1-w*.9]];paint(g,poly(p),box(p),pal,{len:w*.5+8,w:w*.09+1.5,dir:()=>PI/2,jit:.12,al:.8,n:w*(y1-y0)/42,sh:(u)=>.36+(u-x)/w*.62,sp:w*3});for(let i=0;i<(y1-y0)*w/420;i++)hair(g,rr(x-w*.42,x+w*.42)+lean*.5,rr(y0,y1-10),PI/2+rr(-.2,.2),rr(12,34),rr(1.5,4),pal[0],.6);for(let i=0;i<(y1-y0)*w/700;i++)hair(g,rr(x,x+w*.44)+lean*.5,rr(y0,y1-10),PI/2+rr(-.25,.25),rr(6,18),2,'#f0c48c',.75)}
const NG=['#04140f','#08221a','#0f3326','#1a4630','#2c5c38','#48773f'],MG=['#0b2a22','#153f2c','#285833','#447238','#6d9242','#a0b757'];
function moon(g,x,y,r){const p=new Path2D();p.arc(x,y,r,0,7);paint(g,p,[x-r,y-r,x+r,y+r],['#cdbd97','#e2d3ab','#f0e2bd','#fff6de'],{len:9,w:3,jit:1.4,sh:()=>.7,sp:20,spc:['#8c8670']})}
function halo(g,x,y,r){g.globalAlpha=1;const G=g.createRadialGradient(x,y,r,x,y,r*3.4);G.addColorStop(0,'rgba(255,240,196,.34)');G.addColorStop(1,'rgba(255,240,196,0)');g.fillStyle=G;g.beginPath();g.arc(x,y,r*3.4,0,7);g.fill();moon(g,x,y,r)}
function sky(g,nt){if(nt){paper(g,0,0,488,600,'#0a3f94',['#0b4ba8','#07347e','#1257b8','#062c6c'],900,.25);specks(g,[0,0,488,330],90,['#f3e6c8','#fff'],.4,1.2,.9)}else paper(g,0,0,488,600,'#fbe3b9',['#fff3d6','#f3d29c','#fdeccb','#efcb92'],900,.14)}
// tinta notturna + luci calde
function tint(g,col){const c=document.createElement('canvas');c.width=g.canvas.width;c.height=g.canvas.height;c.getContext('2d').drawImage(g.canvas,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(c,0,0);g.restore()}
function dusk(g,al,glows){tint(g,'#6f83ad');for(const[x,y,r,a]of glows){g.globalCompositeOperation='lighter';const G=g.createRadialGradient(x,y,1,x,y,r);G.addColorStop(0,`rgba(255,176,70,${a})`);G.addColorStop(.4,`rgba(240,130,40,${a*.38})`);G.addColorStop(1,'rgba(200,90,20,0)');g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r);g.globalCompositeOperation='source-over'}}
// --- 1. bugno: arnia ricavata da un tronco
function logHive(g,x,y0,y1,w,band){const h=y1-y0,p=[[x-w*.46,y0],[x+w*.46,y0],[x+w*.49,y0+h*.5],[x+w*.52,y1],[x-w*.52,y1],[x-w*.49,y0+h*.5]],b=box(p);g.globalAlpha=.5;g.fillStyle='#04100c';g.beginPath();g.ellipse(x+w*.12,y1+3,w*.72,10,0,0,7);g.fill();
 paint(g,poly(p),b,['#4a2415','#74401f','#a0602e','#c98544','#e6ab66','#f6cd90'],{len:34,w:5,dir:()=>PI/2,jit:.07,al:.75,n:w*h/34,sh:(u)=>.44+(u-x)/w*.62,sp:w*.8,after:g=>{for(let i=0;i<w*h/520;i++){const u=rr(-.46,.46);hair(g,x+u*w,rr(y0,y1),PI/2+rr(-.05,.05),rr(16,50),2.2,u<0?'#38190e':'#6b3418',.65)}}});
 // cerchio dipinto e cerchi di ferro
 const ring=(yy,hh,pal)=>{const q=[];for(let i=0;i<=10;i++){const t=i/10*2-1;q.push([x+t*w*.5,yy+Math.sqrt(1-t*t)*w*.07])}for(let i=10;i>=0;i--){const t=i/10*2-1;q.push([x+t*w*.5,yy+hh+Math.sqrt(1-t*t)*w*.07])}paint(g,poly(q),box(q),pal,{len:16,w:3,dir:()=>0,sh:(u)=>.45+(u-x)/w*.7,sp:6})};
 ring(y0+h*.13,h*.09,band);ring(y0+h*.86,h*.035,['#0d1214','#1d2629','#36454a','#61747a']);ring(y0+h*.26,h*.025,['#0d1214','#1d2629','#36454a','#61747a']);
 // porticine con luce di miele
 for(const[u,v,r]of[[0,.50,.05],[0,.575,.05],[0,.65,.05]]){const X=x+u*w,Y=y0+h*v,z=r*w;g.globalAlpha=1;g.fillStyle='#4a2415';g.beginPath();g.ellipse(X,Y,z*1.45,z*1.45,0,0,7);g.fill();g.fillStyle='#170b07';g.beginPath();g.ellipse(X,Y,z,z,0,0,7);g.fill();g.globalAlpha=.9;g.fillStyle='#f3a01f';g.beginPath();g.ellipse(X,Y+z*.35,z*.62,z*.4,0,0,7);g.fill()}
 const lb=[[x-w*.2,y0+h*.70],[x+w*.2,y0+h*.70],[x+w*.24,y0+h*.735],[x-w*.24,y0+h*.735]];paint(g,poly(lb),box(lb),WOOD,{len:14,w:2.5,sh:()=>.95,sp:0});hair(g,x-w*.22,y0+h*.748,0,w*.44,4,'#2a120a',.7);
 // esagono intagliato
 const hx=[0,1,2,3,4,5].map(i=>[x-w*.01+Math.cos(i*PI/3+PI/6)*w*.13,y0+h*.37+Math.sin(i*PI/3+PI/6)*w*.13]);g.globalAlpha=.85;g.strokeStyle='#38190e';g.lineWidth=3;g.stroke(poly(hx));g.globalAlpha=.5;g.fillStyle='#38190e';g.fill(poly(hx));
 // tetto di scandole
 const t=w*.78,ry=y0-w*.52,rf=[[x-t*.98,y0+7],[x-t*.1,ry],[x+t*.14,ry-3],[x+t,y0+3],[x+t*.94,y0+13],[x-t*.94,y0+17]];paint(g,poly(rf),box(rf),['#16201f','#2a3a38','#4a5f58','#788d7e','#a9b79c'],{len:20,w:6,dir:(u)=>u<x?PI-.55+PI/2*0:.55,al:.8,sh:(u,v)=>.5+(u-x)/t*.3,sp:30});for(let r=1;r<5;r++){const yy=lerp(ry,y0+10,r/5),hw=t*r/5;for(let u=-hw;u<hw;u+=9)hair(g,x+u,yy-3,PI/2+u/hw*.5,9,3,'#0c1413',.6)}for(let i=0;i<w*.5;i++){const u=rr(-1,1);clumpDot(g,x+u*t*.8,lerp(ry,y0,Math.abs(u)*.8)+rr(0,8))}}
function clumpDot(g,x,y){for(let k=0;k<3;k++){g.globalAlpha=.9;g.fillStyle=pick(['#69722a','#8d9034','#afaa42','#46541f']);g.beginPath();g.ellipse(x+rr(-3,3),y+rr(-2,2),rr(1.5,3.6),rr(1,2.4),0,0,7);g.fill()}g.globalAlpha=1}
function cardBosco(nt){seed(201);const g=layer('arnia-bosco'+(nt?'-n':''),0,0,...Q);sky(g,nt);
 paint(g,spline([[-20,150],[60,190],[130,214],[190,180],[260,206],[330,190],[400,214],[510,170],[510,430],[-20,430]],true,.5),[-20,150,510,430],['#06231f','#0b3029','#123f33','#1c5040'],{len:26,w:8,dir:()=>1.4,jit:.8,n:900});
 for(const[x,b,h,w]of[[40,420,360,60],[130,410,300,54],[215,400,330,58],[300,405,290,52],[380,400,350,60],[460,410,310,56]])conifer(g,x,b,h,w,['#0a2a28','#103830','#1a4a36','#2a5e40','#40764a']);
 for(const[x,y,rx,ry]of[[150,60,100,70],[330,40,120,70],[450,120,90,80],[250,120,80,56],[20,130,90,90]])treeC(g,x,y,rx,ry,MG,8,14);
 for(const[x,w]of[[190,20],[345,24],[468,30]])trunk(g,x,w,-10,400,['#1c0f0b','#38201a','#5a3423','#7c4a2c','#a06636']);
 for(const[x,y,rx,ry]of[[130,350,90,46],[290,345,110,50],[440,350,90,56]])treeC(g,x,y,rx,ry,NG,7,12);
 for(const[x,y,rx,ry]of[[200,18,90,44],[420,20,100,46]])treeC(g,x,y,rx,ry,GREEN.olive,7,14);
 // terreno
 const gd=spline([[-20,420],[120,400],[260,412],[400,398],[510,410],[510,620],[-20,620]],true,.4);paint(g,gd,[-20,395,510,620],['#0d2418','#1c3a20','#38552a','#5f7434','#8c9640'],{len:20,w:6,dir:()=>-1.4,jit:.7,al:.7,n:1300,sh:(x,y)=>.62-(y-400)/330});
 rock(g,405,452,84,30);logHive(g,398,306,440,66,COL.oro);rock(g,205,478,96,34);rock(g,318,474,80,30);logHive(g,308,262,456,88,COL.aran);logHive(g,196,222,466,108,COL.blu);
 trunk(g,66,82,-10,470,BARK,-8);for(const[x,y,a,l]of[[90,20,.5,90],[40,30,2.2,90],[110,4,1.0,80]])oak(g,x,y,a,l,{pal:MG});
 moss(g,60,478,110,34);moss(g,300,498,60,22);moss(g,440,490,80,26);
 for(const[x,y,h,a]of[[128,506,95,-.12],[150,510,110,.05],[172,508,84,.2],[262,512,66,0],[388,520,80,-.1],[410,522,96,.08],[470,520,100,.06]])heather(g,x,y,h,a);
 rock(g,120,560,140,62);moss(g,90,524,96,26);rock(g,360,580,120,48);moss(g,392,550,84,22);
 if(nt)dusk(g,.5,[[196,335,150,.62],[308,350,120,.52],[398,366,80,.4]])}
function cardBoscoF(nt){seed(202);const g=layer('arnia-bosco-f'+(nt?'-n':''),0,360,488,280);for(const[x,y,a,l]of[[20,640,-1.0,170],[-10,600,-.5,150],[90,650,-1.5,150],[470,650,-2.0,130]])oak(g,x,y,a,l,{pal:x>80&&x<100?GREEN.canopy:GREEN.front,light:.04});fern(g,[[150,640],[200,580],[260,560],[300,565]],0,{sz:54,n:16});for(const[x,y,h,a]of[[300,640,110,-.15],[330,645,140,0],[362,645,120,.12],[420,650,150,-.05],[450,650,130,.1]])heather(g,x,y,h,a);if(nt){tint(g,'#7486a8')}}
// --- 2. bugne di paglia
const STRAW=['#6b3a0c','#96591a','#c0802a','#dfa544','#f2c76c','#ffe7a6'];
function skep(g,x,y,w){const h=w*1.02,n=7;g.globalAlpha=.55;g.fillStyle='#1a0c06';g.beginPath();g.ellipse(x+3,y+1,w*.6,5,0,0,7);g.fill();for(let i=0;i<n;i++){const t=i/(n-1),yy=y-h*.07-h*.86*t,rx=w*.5*Math.pow(1-Math.pow(t,2.3),.55)+w*.06*(1-t)+2,ry=h/n*.74,P=new Path2D();P.ellipse(x,yy,rx,ry,0,0,7);paint(g,P,[x-rx,yy-ry,x+rx,yy+ry],STRAW,{len:9,w:2.4,n:rx*2.6,dir:(u)=>.25*(u-x)/rx+rr(-.2,.2),al:.8,sh:(u,v)=>.6+(u-x)/rx*.3-(v-yy)/ry*.22,sp:5,spc:['#6b3a0c','#fff4cc']});g.globalAlpha=.55;g.strokeStyle='#5a2e08';g.lineWidth=1;g.beginPath();g.ellipse(x,yy,rx,ry,0,.25,PI-.25);g.stroke()}g.globalAlpha=1;g.fillStyle='#1b0b07';g.beginPath();g.ellipse(x-w*.03,y-h*.13,w*.13,h*.1,0,PI,2*PI);g.lineTo(x+w*.1,y-h*.05);g.lineTo(x-w*.16,y-h*.05);g.fill();hair(g,x,y-h*.98,-PI/2,7,5,STRAW[3])}
function cardBrughiera(nt){seed(211);const g=layer('arnia-brughiera'+(nt?'-n':''),0,0,...Q);sky(g,nt);vette(g,nt,[[250,60,190,190,420],[62,96,170,170,420],[438,110,170,150,420]],300,400);
 if(!nt){cloud(g,330,70,220,44,['#9cc4ee','#bcd6ee','#cfe0ee'],.5);cloud(g,410,128,150,30,['#a9cbee','#cfe0ee'],.5);cloud(g,390,175,200,40,['#fff8e6','#fff3d8'],.5)}
 for(const[x,b,h,w]of[[20,330,150,34],[62,325,110,28],[418,330,130,32],[462,335,170,38],[388,330,80,22]])conifer(g,x,b,h,w);for(const[x,y,rx,ry]of[[110,290,52,40],[440,300,50,36],[330,250,46,34],[10,315,40,40]])treeC(g,x,y,rx,ry,MG,6,11);
 for(const[x,y,rx,ry]of[[60,318,46,34],[200,300,60,40],[468,322,46,40]])treeC(g,x,y,rx,ry,NG,6,11);
 // campo d'erica
 const fd=spline([[-20,372],[120,360],[260,366],[400,356],[510,364],[510,620],[-20,620]],true,.4);paint(g,fd,[-20,352,510,620],['#5a4a24','#8a6a34','#b88a44','#dcae62','#f0cd8c'],{len:22,w:6,dir:()=>-1.4,jit:.6,al:.7,n:1300,sh:(x,y)=>.6-(y-360)/500});
 // riparo: parete, pali, mensole
 const wl=[[66,268],[424,262],[424,402],[66,408]];paint(g,poly(wl),box(wl),['#a98a64','#cbb088','#e8d4ac','#f8ecd0','#fffaf0'],{len:20,w:8,dir:()=>.4,jit:1.2,al:.6,n:900,sh:(x,y)=>.35+(y-262)/260,sp:120});g.save();g.clip(poly(wl));g.globalAlpha=.55;g.fillStyle='#3a1f14';g.fill(poly([[60,260],[430,254],[430,290],[60,304]]));g.restore();
 for(const y of[334,402]){planks(g,quad(60,y,370,9),WOOD,{v:false,st:99,sh:()=>.75});g.globalAlpha=.4;g.fillStyle='#2a140c';g.fillRect(66,y+9,358,5);g.globalAlpha=1}
 for(let i=0;i<5;i++)skep(g,108+i*68.5,334,50);for(let i=0;i<5;i++)skep(g,108+i*68.5,402,52);
 for(const x of[56,240,421])planks(g,quad(x,258,13,166),WOOD,{st:99,sh:(u)=>.35+(u-x)/20});for(const[x,s]of[[69,1],[240,-1],[253,1],[421,-1]])branch(g,[[x,300],[x+s*13,284],[x+s*26,276]],8,7,['#4a2415','#6b3720','#ab663a','#c98350']);
 // tetto di paglia
 const rf=[[22,292],[44,240],[96,168],[128,142],[180,134],[320,132],[372,140],[404,166],[448,236],[474,286],[452,306],[400,298],[330,306],[250,298],[170,308],[90,300],[44,312]];paint(g,spline(rf,true,.45),box(rf),STRAW,{len:44,w:5,dir:(x,y)=>PI/2-(x-245)/330,jit:.09,al:.75,n:2300,sh:(x,y)=>.66-(y-132)/420+(x-245)/900+.13*Math.sin(y/13+Math.sin(x/30)),sp:170,spc:['#5a2e08','#fff1c0']});
 for(let i=0;i<900;i++){const x=rr(30,466),y=rr(150,300);if(g.isPointInPath(spline(rf,true,.45),x*S,y*S))hair(g,x,y,PI/2-(x-245)/330+rr(-.08,.08),rr(14,34),1.7,R()<.45?'#74400e':'#ffe9ae',.6)}
 for(let x=34;x<462;x+=3.2)hair(g,x,292+Math.sin(x/26)*5,PI/2+rr(-.12,.12)-(x-245)/900,rr(12,22),3.4,pick(STRAW.slice(0,4)),.95);
 const rg=spline([[112,152],[150,128],[245,120],[345,126],[386,150],[345,150],[245,144],[150,152]],true,.5);paint(g,rg,[110,118,388,154],STRAW,{len:16,w:5,dir:()=>PI/2,jit:.3,sh:()=>.32,n:300,sp:20});for(let x=130;x<370;x+=17){hair(g,x,134,.8,20,2,'#5a2e08',.85);hair(g,x+13,134,2.34,20,2,'#5a2e08',.85)}
 // sentiero e cespugli di erica
 const pt=spline([[262,414],[300,412],[330,450],[380,500],[440,560],[470,620],[330,620],[330,560],[300,500],[268,450]],true,.5);paint(g,pt,[250,408,480,620],['#a8793c','#cf9f5a','#eac58a','#f8e0b0','#fff0cc'],{len:18,w:5,dir:()=>.2,jit:.3,al:.7,sh:()=>.6,sp:60,spc:['#7a5424','#fff']});
 for(let k=0;k<150;k++){const y=418+Math.pow(k/150,1.15)*170,x=rr(-10,498),pc=290+(y-414)*.55,hw=16+(y-414)*.3;if(Math.abs(x-pc)<hw)continue;const z=.3+(y-414)/190;if(k%3===0)bush(g,x,y+4,26*z+6,13*z+5,{pal:GREEN.olive,s:6+4*z});for(let j=0;j<3;j++)heather(g,x+rr(-12,12)*z,y+rr(0,6),rr(26,44)*z+10,rr(-.25,.25),{pal:R()<.45?['#4f1d44','#7a2b63','#a5427f','#c9649b','#dd8fb6','#eebbd0']:undefined})}
 rock(g,120,520,54,26);rock(g,290,588,70,30);
 treeC(g,20,20,110,58,MG,9,13);treeC(g,130,2,84,40,NG,7,12);branch(g,[[-10,66],[50,46],[120,30],[214,36]],10,2,BARK);treeC(g,176,38,54,22,MG,6,11);treeC(g,86,54,46,18,GREEN.olive,5,11);
 if(nt)dusk(g,.5,[[245,392,230,.42],[245,300,150,.28]]);
 // lanterna
 g.globalAlpha=1;g.strokeStyle='#14100f';g.lineWidth=2;g.beginPath();g.moveTo(247,300);g.lineTo(247,312);g.stroke();g.fillStyle='#14100f';g.fillRect(239,311,16,3);g.fillRect(239,329,16,3);g.fillStyle=nt?'#fff0b8':'#ffc94f';g.fillRect(241,314,12,15);g.fillStyle='#14100f';g.fillRect(246.3,314,1.4,15);if(nt)halo(g,396,82,25)}
function cardBrughieraF(nt){seed(212);const g=layer('arnia-brughiera-f'+(nt?'-n':''),0,360,488,280);for(const[x,y,a,l]of[[-14,600,-.9,120],[10,650,-.8,150]])oak(g,x,y,a,l,{pal:GREEN.front});for(const[x,y,h,a]of[[70,650,150,-.1],[104,655,180,.02],[140,650,150,.14],[178,655,120,.05],[400,655,130,-.1],[432,655,170,0],[466,650,190,.08],[488,640,150,.12]])heather(g,x,y,h,a);if(nt){tint(g,'#7486a8')}}
// --- 3. padiglione sul pontile
function cardLago(nt){seed(221);const g=layer('arnia-lago'+(nt?'-n':''),0,0,...Q);sky(g,nt);vette(g,nt,[[70,84,170,170,380],[235,150,130,130,380],[430,120,170,150,380]],250,370);if(!nt)cloud(g,60,60,130,34,['#fff8e6','#fff3d8'],.5);
 for(const[x,b,h,w]of[[34,360,240,48],[92,350,170,38],[440,340,300,58],[482,350,240,50]])conifer(g,x,b,h,w);
 trunk(g,262,24,120,330,['#1c0f0b','#38201a','#5a3423','#7c4a2c','#a06636']);treeC(g,262,116,150,110,MG,12,14);treeC(g,410,220,80,56,GREEN.olive,7,12);treeC(g,20,300,60,46,MG,6,12);treeC(g,130,270,70,40,NG,6,12);
 // botte: fianco e tetto verde
 const cx=170,by=396,rx=150,ry=176,arc=(k,a)=>[cx+Math.cos(a)*rx*k,by-Math.sin(a)*ry*k];
 const roof=[];for(let i=0;i<=14;i++)roof.push(arc(1,PI*.62-i/14*PI*.62));roof.push([488,by-4],[488,282],[440,258],[330,234],[230,220]);const RP=poly([arc(1,PI*.62),[210,219],[330,230],[440,252],[492,274],[492,by-4],arc(1,0),...Array.from({length:12},(_,i)=>arc(1,i/12*PI*.62))]);
 paint(g,RP,[110,215,492,400],['#0c2620','#16392e','#24503c','#3a6a4a','#5c8a5a','#86a86c'],{len:26,w:6,dir:()=>.14,jit:.06,al:.75,n:1500,sh:(x,y)=>.86-(y-225)/190,sp:140});g.save();g.clip(RP);for(let k=0;k<9;k++){const x=250+k*30;g.globalAlpha=.55;g.strokeStyle='#07201a';g.lineWidth=2;g.beginPath();g.moveTo(x-40,220+k*4);g.quadraticCurveTo(x+34,262,x+42,400);g.stroke()}g.restore();
 const sd=[[322,346],[492,340],[492,by],[322,by]];planks(g,sd,WOOD,{v:false,st:11,sh:(x,y)=>.42});g.globalAlpha=.45;g.fillStyle='#1b0c0a';g.fillRect(322,340,170,11);
 // facciata: arco di legno, interno, arnie
 const face=[];for(let i=0;i<=24;i++)face.push(arc(1,PI-i/24*PI));paint(g,poly(face),box(face),WOOD,{len:26,w:5,dir:(x,y)=>Math.atan2((y-by)/ry,(x-cx)/rx)+PI/2,jit:.05,al:.8,n:1100,sh:(x,y)=>.86-(y-220)/500,sp:60});
 const inn=[];for(let i=0;i<=24;i++)inn.push(arc(.86,PI-i/24*PI));const IP=poly(inn);paint(g,IP,box(inn),['#2a1209','#4a220e','#7a3e14','#b0651c','#e09a34'],{len:24,w:8,dir:()=>PI/2,jit:.2,al:.6,n:500,sh:(x,y)=>.72-Math.abs(x-cx)/260-(by-y)/500,sp:20});
 g.save();g.clip(IP);const cs=[COL.blu,COL.crema,COL.oro,COL.aran,COL.verde];for(let r=0;r<4;r++)for(let c=0;c<6;c++){const w=38,h=33,x=cx-3*w-7.5+c*(w+3),y=by-(r+1)*(h+4)+2;if(Math.hypot((x+w/2-cx)/(rx*.86),(by-y)/(ry*.86))>1.02)continue;hiveFront(g,x,y,w,h,cs[(r*2+c*3)%5],r+c)}for(let r=1;r<4;r++)planks(g,quad(30,by-r*37-1.5,280,4),WOOD,{v:false,st:99,sh:()=>.75});g.restore();
 g.globalAlpha=.9;g.strokeStyle='#3a1a0c';g.lineWidth=2.4;g.stroke(poly(face));g.stroke(IP);for(const x of[cx-63,cx+61])planks(g,quad(x-3,by-ry*.78,7,ry*.78),['#0f362c','#16473a','#205848','#357560'],{st:99,sh:()=>.6});
 // esagono in cima
 const hx=[0,1,2,3,4,5].map(i=>[cx+Math.cos(i*PI/3+PI/6)*17,by-ry*.9+Math.sin(i*PI/3+PI/6)*17]);paint(g,poly(hx),box(hx),COL.oro,{len:10,w:3,sp:4});g.globalAlpha=.9;g.strokeStyle='#5a2c10';g.lineWidth=2.6;g.stroke(poly(hx));
 // acqua
 const wt=['#071f26','#0c3138','#164a4e','#2c6a68','#5c9488','#a8c8a8'];paint(g,poly([[-5,408],[495,408],[495,605],[-5,605]]),[-5,408,495,605],wt,{len:50,w:5,dir:()=>0,jit:.03,al:.75,n:900,sh:(x,y)=>.36+(y-424)/600,sp:0});
 for(let i=0;i<340;i++){const x=rr(10,330),y=rr(440,590),c=[COL.blu[3],COL.oro[2],COL.crema[2],COL.aran[2],'#e0903a'][(x/38|0)%5];hair(g,x,y,0,rr(12,38),rr(1.6,4),c,(nt?.75:.5)*(1-(y-440)/210))}for(let i=0;i<110;i++)hair(g,rr(-10,480),rr(440,598),0,rr(20,70),rr(1,2.6),nt?'#e8b060':'#f8ecc8',rr(.25,.6));
 // pontile
 for(const x of[30,120,214,300,392,470]){planks(g,quad(x,410,13,46),DARKW,{st:99,sh:(u)=>.3+(u-x)/20});for(let i=0;i<6;i++)hair(g,x-3,456+i*5,0,18,2.6,'#1c0f0b',.5)}
 paint(g,poly([[-5,by],[495,by],[495,by+12],[-5,by+14]]),[-5,by,495,by+14],WOOD,{len:44,w:3,sh:()=>.9,sp:20});paint(g,poly([[-5,by+13],[495,by+11],[495,by+22],[-5,by+24]]),[-5,by+11,495,by+24],WOOD,{len:44,w:3,sh:()=>.4,sp:10});for(let x=8;x<490;x+=19)hair(g,x,by,PI/2,13,1.6,'#3a1a0c',.7);
 hiveBox(g,348,340,38,44,COL.aran,1);hiveBox(g,418,336,40,48,COL.crema,0);
 // corda fra i paletti
 for(const x of[330,408,480])planks(g,quad(x,366,9,48),WOOD,{st:99,sh:(u)=>.4+(u-x)/12});g.strokeStyle='#e8d2a0';g.lineWidth=2.6;g.globalAlpha=1;for(const x of[334,412]){g.beginPath();g.moveTo(x,376);g.quadraticCurveTo(x+37,400,x+72,376);g.stroke()}
 // barca
 const bt=[[196,486],[250,510],[330,518],[404,506],[452,480],[436,528],[396,552],[270,552],[222,532]];g.globalAlpha=.45;g.fillStyle='#041418';g.beginPath();g.ellipse(326,556,130,13,0,0,7);g.fill();paint(g,spline(bt,true,.35),box(bt),WOOD,{len:40,w:4,dir:(x)=>(x-326)/-500,jit:.05,al:.8,sh:(x,y)=>.8-(y-490)/90,sp:30});const bi=spline([[206,488],[256,494],[330,497],[400,491],[446,482],[402,504],[330,515],[252,508]],true,.5);paint(g,bi,[200,480,450,516],DARKW,{len:22,w:3,sh:()=>.3,sp:5});for(const[x,y]of[[262,497],[326,502],[388,495]])paint(g,poly(quad(x,y,11,9)),[x,y,x+11,y+9],WOOD,{len:9,w:2,sh:()=>.85,sp:0});for(const o of[14,26])for(let x=226;x<430;x+=14)hair(g,x,512+o-Math.pow((x-328)/104,2)*12,-(x-328)/600,17,1.6,'#3a1a0c',.65);
 // vasi di miele sulla barca
 for(const x of[290,308,350]){const j=spline([[x-7,484],[x-7,500],[x,503],[x+7,500],[x+7,484],[x,482]],true,.3);paint(g,j,[x-8,481,x+8,504],['#b9640c','#e8961c','#ffb934','#ffd977'],{len:9,w:3,dir:()=>PI/2,sh:(u)=>.5+(u-x)/20,sp:0});g.globalAlpha=1;g.fillStyle='#f3e6c8';g.fillRect(x-6.5,478,13,5)}
 for(const[x,y]of[[60,560],[110,582],[40,596]]){g.globalAlpha=1;g.fillStyle='#2f6a3e';g.beginPath();g.ellipse(x,y,22,6,0,.3,6);g.fill();hair(g,x-14,y-1,0,30,3,'#7fa650',.7)}
 if(nt)dusk(g,.48,[[170,330,190,.5],[170,470,170,.22],[392,352,70,.22]]);if(nt)halo(g,64,66,24)}
function cardLagoF(nt){seed(222);const g=layer('arnia-lago-f'+(nt?'-n':''),0,360,488,280);for(const[x0,n]of[[20,26],[466,22]])for(let i=0;i<n;i++){const x=x0+rr(-34,34),h=rr(90,190),a=-PI/2+(x-x0)/150+rr(-.08,.08);hair(g,x,645,a,h,7,pick(GREEN.olive),1,rr(-8,8));if(i%5==0){const X=x+Math.cos(a)*h*.98,Y=645+Math.sin(a)*h*.98;hair(g,X,Y+20,a,34,9,'#5a2c14',1);hair(g,X+1,Y+18,a,26,3,'#a86434',.9)}}for(const[x,y,a,l]of[[-16,640,-.6,130],[500,650,-2.4,120]])oak(g,x,y,a,l,{pal:GREEN.front});for(const[x,y,h,a]of[[78,655,100,.05],[104,655,80,.16],[410,655,90,-.1]])heather(g,x,y,h,a);if(nt){tint(g,'#7486a8')}}
// --- frangia di foglie che scende dalla hero
function fringe(){seed(231);let g=layer('fringe-b',0,-40,1672,600);const m=[[-20,70]];for(let x=0;x<=1700;x+=95)m.push([x,rr(48,78)]);m.push([1700,170],[1500,235],[1330,205],[1180,235],[1010,210],[830,250],[640,205],[470,235],[250,215],[90,230],[-20,180]);paint(g,spline(m,true,.4),[-20,40,1700,260],['#041418','#061d20','#08262a','#0b312f','#113c35'],{len:40,w:10,n:1800,dir:()=>1.4,jit:1});
 for(const[x,y,a,l]of[[60,120,1.75,210],[210,130,1.3,230],[430,140,1.75,230],[640,130,1.35,210],[800,140,1.75,220],[1080,130,1.5,240],[1290,130,1.8,220],[1470,130,1.35,240],[1640,120,1.8,220],[330,120,1.5,200],[950,120,1.45,210]])oak(g,x,y,a,l,{pal:GREEN.deep,wd:.42});
 fern(g,[[520,110],[570,230],[600,340],[606,440]],0,{sz:84,n:22,light:-.1});fern(g,[[1240,110],[1220,230],[1240,350],[1290,455]],0,{sz:86,n:22,light:-.1});fern(g,[[20,120],[30,220],[10,310]],0,{sz:70,n:15,light:-.1});
 g=layer('fringe-f',0,-40,1672,600);for(const[x,y,a,l,c]of[[120,80,1.95,300,0],[290,70,1.22,380,1],[700,70,1.05,250,0],[770,60,1.72,430,1],[900,80,1.0,270,0],[1420,70,1.9,330,0],[1500,60,1.25,410,1],[1650,90,1.75,290,0],[430,90,.95,170,0],[1130,80,2.0,210,0]])oak(g,x,y,a,l,{pal:c?GREEN.canopy:GREEN.front,wd:.40,light:c?.06:.02});
 for(const p of[[[-20,40],[70,74],[190,96],[300,150]],[[620,40],[700,80],[745,120],[762,180]],[[1010,60],[930,84],[900,120]],[[1700,40],[1600,70],[1520,92],[1480,140]],[[1240,56],[1330,74],[1410,110]]])branch(g,p,13,4);
 for(let i=0;i<44;i++){const x=i/43*1712-20+rr(-14,14),u=i%3;oak(g,x,rr(128,176),u===0?rr(-2.500,-1.900):u===1?rr(-1.250,-.6):rr(-1.750,-1.400),rr(84,122),{pal:pick([GREEN.front,GREEN.front,GREEN.canopy]),wd:.4})}
 for(let i=0;i<17;i++){const x=i/16*1712-20+rr(-30,30);oak(g,x,rr(118,150),rr(.9,2.200),rr(96,140),{pal:pick([GREEN.front,GREEN.canopy]),wd:.4})}}
// --- bordo autunnale
function autumn(){seed(241);const g=layer('autumn',0,0,1672,420);const m=[[-20,210]];for(let x=0;x<=1700;x+=85)m.push([x,190+Math.sin(x/170)*26+rr(-14,14)]);m.push([1700,430],[-20,430]);paint(g,spline(m,true,.4),[-20,150,1700,430],['#1a1408','#2a2a10','#33401a','#4a3a14','#5c2c10'],{len:30,w:9,n:2200,dir:()=>1,jit:2});
 const lf=(x,y,l,a)=>oak(g,x,y,a,l,{pal:pick([AUT.y,AUT.y,AUT.o,AUT.o,AUT.r,AUT.r,AUT.g]),n:3,wd:.4,vein:l*.022,vp:['#5a2408','#7a3a10','#a85c1c','#d08a34'],shadow:.55});
 for(let i=0;i<64;i++){const x=i/63*1700-14+rr(-14,14);lf(x,212+Math.sin(x/170)*26+rr(-6,30),rr(84,142),-PI/2+rr(-.85,.85))}
 for(let i=0;i<60;i++){const x=i/59*1700-14;lf(x+rr(-18,18),rr(225,300),rr(80,118),-PI/2+rr(-1.7,1.7))}
 for(let i=0;i<84;i++){const x=rr(-20,1690);lf(x,rr(270,440),rr(80,130),rr(0,6.283))}
 branch(g,[[-20,268],[150,232],[280,262],[420,250],[560,292]],16,4,['#1c0f0b','#3a2016','#6b4024','#b58a5c']);branch(g,[[200,246],[270,320],[340,400]],10,4,['#1c0f0b','#3a2016','#6b4024','#b58a5c']);branch(g,[[1692,170],[1590,224],[1440,232],[1300,290],[1180,300]],18,4,['#1c0f0b','#3a2016','#6b4024','#b58a5c']);branch(g,[[1440,232],[1370,320],[1340,420]],10,4,['#1c0f0b','#3a2016','#6b4024','#b58a5c']);branch(g,[[600,360],[760,320],[900,340],[1040,310]],11,3,['#1c0f0b','#3a2016','#6b4024','#b58a5c']);
 for(let i=0;i<40;i++){const x=rr(-20,1690);lf(x,rr(300,440),rr(80,130),rr(0,6.283))}}
function grounds(){seed(251);let g=layer('bg-day');paper(g,0,0,W,H,'#f5e6c6',['#fbf0d6','#ecd9b2','#f8ebcf','#e9d4a8','#fff6e2'],3600,.2);for(const[x,y,w,h]of[[1380,330,420,120],[260,620,420,110],[900,820,520,110]])cloud(g,x,y,w,h,['#fdf3dc','#fff8e8'],.22);
 g=layer('bg-night');paper(g,0,0,W,H,'#0a3527',['#0d4030','#072a1f','#114a36','#06241b','#165240'],4600,.3)}
function cards(n){for(const f of[cardBosco,cardBoscoF,cardBrughiera,cardBrughieraF,cardLago,cardLagoF])f(n)}
function cardsDay(){cards(false)}function cardsNight(){cards(true)}
