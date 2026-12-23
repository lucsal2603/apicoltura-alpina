// Pie' di pagina: bosco che sfuma nel verde, sottobosco con ruscello, regina a passeggio
const FIR=['#04201a','#082c22','#0d3a2b','#164a34','#256040','#40794a','#6a9450'],PIG=['#03261b','#052c1f','#073224','#0a3a29','#0e4430'];
// fronda d'abete: ventaglio di aghi larghi che scende
function frond(g,x,y,a,l,pal,sh){for(let k=-2;k<=2;k++)for(let j=0;j<2;j++){const c=pal[cl(Math.round((sh+rr(-.16,.16)-Math.abs(k)*.05)*(pal.length-1)),0,pal.length-1)];hair(g,x+rr(-3,3),y+rr(-3,3),a+k*.3+rr(-.1,.1),l*rr(.7,1.1)*(1-Math.abs(k)*.12),l*.24,c,.95,rr(-3,3))}hair(g,x,y,a,l*.8,1.2,pal[0],.5)}
function fir(g,x,b,h,w,lt=0){g.globalAlpha=1;g.fillStyle=FIR[1];const n=Math.max(7,h/15|0);g.fill(poly([[x,b-h],[x+w*.34,b],[x-w*.34,b]]));hair(g,x,b-h+10,-PI/2,16,5,FIR[2],1);for(let i=0;i<n;i++){const t=(i+.6)/n,y=b-h+h*t,q=w*.5*Math.pow(t,.86)*rr(.84,1.1),m=Math.max(2,Math.round(q/9));for(const s of[-1,1])for(let k=m;k>=0;k--){const u=k/m;frond(g,x+s*q*u*.76,y-(1-u)*6+u*7,PI/2-s*(.2+u*.72),(14+w*.07)*rr(.8,1.15),FIR,.3+u*.2+s*.09+rr(-.08,.12)+lt)}}}
function selva(){seed(501);const g=layer('selva',0,50,1672,710);
 for(let i=0;i<30;i++){const x=(i+.5)/30*1740-34+rr(-16,16),h=rr(120,235);fir(g,x,300,h,h*.66,-.15)}
 g.globalAlpha=1;g.fillStyle=PIG[1];g.fill(poly([[-10,242],[1690,242],[1690,770],[-10,770]]));for(let i=0;i<700;i++)frond(g,rr(-10,1690),rr(236,310),PI/2+rr(-.6,.6),rr(24,44),FIR,rr(.05,.36));
 for(let i=0;i<700;i++){const y=690-Math.pow(R(),.8)*330;frond(g,rr(-10,1690),y,PI/2+rr(-.7,.7),rr(30,58),FIR,rr(.05,.4))}
 const X=[];for(let i=0;i<21;i++){const k=i%4;X.push([(i+.5)/21*1760-44+rr(-20,20),[300,196,250,170][k]*rr(.9,1.12),[352,330,430,470][k]+rr(-14,14),[.02,-.04,.08,.12][k]])}X.sort((a,b)=>a[2]-b[2]);for(const[x,h,b,l]of X)fir(g,x,b,Math.min(h,b-60),h*.74,l);
 for(let i=0;i<26;i++){const x=(i+.5)/26*1740-34+rr(-20,20),h=rr(130,200);g.save();fir(g,x,rr(500,600),h,h*.86,.02);g.restore()}
 for(let i=0;i<420;i++){const y=440+R()*280;frond(g,rr(-10,1690),y,PI/2+rr(-.7,.7),rr(28,54),FIR,rr(.1,.55))}
 g.globalCompositeOperation='destination-in';g.globalAlpha=1;const G=g.createLinearGradient(0,350,0,740);for(const[t,a]of[[0,1],[.25,.72],[.5,.4],[.75,.16],[1,0]])G.addColorStop(t,`rgba(0,0,0,${a})`);g.fillStyle=G;g.fillRect(0,0,1672,760);g.globalCompositeOperation='source-over'}
function pigmento(){seed(505);const g=layer('pigmento',0,0,1600,900);paper(g,0,0,1600,900,PIG[1],[PIG[0],PIG[2],PIG[3],PIG[0],'#02231a'],5200,.55);for(let i=0;i<2600;i++)dab(g,rr(0,1600),rr(0,900),-.7+rr(-.5,.5),rr(16,50),rr(5,12),pick(PIG),.3);for(let i=0;i<420;i++)hair(g,rr(0,1600),rr(0,900),-.7+rr(-.5,.5),rr(10,34),rr(1,3),pick(['#17553c','#1f6246','#0f4a35']),rr(.15,.4));specks(g,[0,0,1600,900],70,['#8fae78','#d9dba0'],.3,.9,.4)}
const ST=['#020f12','#05201f','#0a3230','#11484a','#1d6266','#4b8f8c'];
function rings(g,x,y,rx,n=5){for(let i=0;i<n;i++){const q=1.06+i*.13;g.globalAlpha=.75-i*.12;g.strokeStyle=i%2?'#7fb3a8':'#e9e2c4';g.lineWidth=2.2-i*.25;for(let k=0;k<3;k++){const a=rr(0,PI),b=a+rr(.4,1.1);g.beginPath();g.ellipse(x,y,rx*q,rx*q*.24,0,a,b);g.stroke()}}g.globalAlpha=1}
function thicket(g,x,b,w,h,n,o={}){for(let i=0;i<n;i++){const u=rr(-1,1),X=x+u*w,l=h*rr(.55,1)*(1-.35*Math.abs(u));oak(g,X,b-rr(0,h*.35),-PI/2+u*.75+rr(-.3,.3),l,{pal:o.pal||pick([GREEN.front,GREEN.front,GREEN.olive,GREEN.canopy]),wd:.42,n:4,light:.06,shadow:.5})}}
function frn(g,x,y,b,l,o={}){fern(g,[[x,y],[x+b*.25,y-l*.5],[x+b*.8,y-l*.86],[x+b*1.7,y-l*.98]],0,{sz:o.sz||46,n:o.n||28,w:4,pal:o.pal})}
const LIM=['#3f5a22','#6a7f2c','#94a03a','#b9be56','#d8d984'];
function sottobosco(){seed(511);const g=layer('sottobosco',0,0,1672,600);
 // massa scura di fondo, mai sopra le lettere
 const T=x=>x<430?312+x*.32:x<1200?462+Math.sin(x/90)*8:x<1300?462-(x-1200)*.4:420-(x-1300)*.12,m=[];for(let x=-40;x<=1712;x+=46)m.push([x,T(x)+rr(-10,10)]);m.push([1712,640],[-40,640]);paint(g,spline(m,true,.4),[-40,280,1712,640],['#04140f','#082017','#0c2c1e','#123b26','#1c4c2e'],{len:30,w:9,n:3400,dir:()=>1,jit:2});
 // quinte alte ai lati
 thicket(g,40,360,100,190,20);thicket(g,240,450,120,140,18);thicket(g,1636,360,84,200,20);thicket(g,1460,410,90,130,14);
 for(const[x,y,b,l]of[[110,400,40,190],[270,450,-40,150],[200,440,60,140],[1510,410,-50,150],[1580,390,30,200],[420,470,34,120],[1330,430,-36,120],[1262,456,24,100]])frn(g,x,y,b,l,{sz:54,pal:R()<.4?LIM:undefined});
 const er=(x,y,n,h,w)=>{for(let i=0;i<n;i++){const u=rr(-1,1);heather(g,x+u*w,y+rr(-8,12),h*rr(.5,1.08)*(1-.3*Math.abs(u)),u*.5+rr(-.14,.14))}};
 er(40,430,13,190,84);er(180,440,6,150,60);er(340,474,11,140,84);er(1250,450,6,96,50);er(1400,424,12,140,86);er(1630,420,15,196,84);er(1236,484,7,96,34);er(500,490,7,92,56);
 for(let i=0;i<31;i++){const x=1196+i*15.5;oak(g,x,rr(446,474),rr(-2.6,-.5),rr(46,84),{pal:pick([GREEN.front,GREEN.canopy,GREEN.olive]),n:4,wd:.42})}
 const RK=[[112,470,170,118],[-10,560,120,90],[360,520,140,84],[560,548,120,62],[300,590,130,74],[880,520,410,66],[1110,572,150,58]];
 // sponda lontana, poi acqua, poi sassi che emergono
 for(const q of[[1210,470,64,38],[1318,456,92,60],[1470,452,70,40],[1600,446,140,96]])mossRock(g,...q);
 const A=[[1070,610],[1130,544],[1190,508],[1290,496],[1400,498],[1500,490],[1600,500],[1700,494],[1700,630],[1070,630]];g.save();g.clip(spline(A,true,.3));paint(g,poly(A),box(A),ST,{len:80,w:6,n:3000,dir:()=>0,jit:.03,al:.8,sh:(x,y)=>.5+Math.sin(y/6+Math.sin(x/70)*1.8)*.22-(y-540)/500,sp:20});
 for(const[x,w,c]of[[1318,80,0],[1600,120,0],[1210,50,0],[1400,60,1],[1650,50,1]])for(let i=0;i<70;i++){const y=rr(494,560);hair(g,x+rr(-w,w),y,0,rr(10,38),rr(2,4),pick(c?['#e4689c','#c24a80','#8d2f5c']:['#94982e','#6b7a22','#48581a','#2c3a2c']),.5*(1-(y-494)/90))}
 for(let i=0;i<190;i++){const y=rr(500,600);hair(g,rr(1090,1670),y,rr(-.03,.03),rr(20,110)*(.4+(y-490)/130),rr(1.4,3.2),pick(['#f3e6c8','#e6d6a8','#9ccabc','#6fb0b0','#efc26a']),rr(.35,.85),rr(-2,2))}g.restore();
 const emerge=(x,y,rx,ry)=>{rings(g,x,y,rx,5);g.save();const P=new Path2D();P.rect(x-rx*1.6,y-ry*2,rx*3.2,ry*2);P.ellipse(x,y-1,rx*1.02,rx*.17,0,0,7);g.clip(P);mossRock(g,x,y,rx,ry);g.restore();g.globalAlpha=.8;g.strokeStyle='#f3e6c8';g.lineWidth=2;g.beginPath();g.ellipse(x,y,rx*1.04,rx*.19,0,.35,2.5);g.stroke();g.globalAlpha=1};
 for(const q of[[1250,528,40,24],[1372,512,26,16],[1452,546,54,36],[1566,520,30,18],[1624,566,62,40],[1330,584,44,26]])emerge(...q);
 for(const q of RK)mossRock(g,...q);
 for(const[x,y,r]of[[486,500,9],[640,494,7],[960,500,8],[250,440,8],[1470,420,8],[90,384,9]]){hair(g,x,y,-PI/2,20,4,'#f3e6c8',1);g.globalAlpha=1;g.fillStyle='#d1501c';g.beginPath();g.ellipse(x,y-19,r,r*.72,0,PI,0);g.fill();g.fillStyle='#fff1d6';for(const d of[-.5,.1,.55]){g.beginPath();g.arc(x+d*r,y-22,1.3,0,7);g.fill()}}}
function sottoboscoF(){seed(521);const g=layer('sottobosco-f',0,300,1672,300);const er=(x,y,n,h,w)=>{for(let i=0;i<n;i++){const u=rr(-1,1);heather(g,x+u*w,y+rr(-6,8),h*rr(.5,1.08)*(1-.3*Math.abs(u)),u*.5+rr(-.14,.14))}};
 for(const[x,y,b,l]of[[20,600,40,150],[250,604,-46,110],[470,604,44,120],[620,606,-34,92],[742,606,30,84],[930,606,34,92],[1070,606,-30,100],[1660,606,-40,130]])frn(g,x,y,b,l,{sz:46,pal:R()<.5?LIM:undefined});
 thicket(g,60,620,110,130,14);thicket(g,400,626,90,96,10);thicket(g,560,626,60,78,7);thicket(g,850,628,90,76,9);thicket(g,1000,628,80,84,9);thicket(g,1670,624,34,120,7);thicket(g,1120,630,70,70,7);
 er(150,606,17,170,104);er(690,610,8,84,60);er(1060,608,8,100,56);thicket(g,230,636,100,84,9);thicket(g,-6,610,50,120,6)}
// --- la regina di profilo, verso destra (terra y=440)
const PA=[[452,232],[340,150],[190,186],[44,318]];
function abdo(g,AX,wmax){const ax=t=>{const u=1-t;return[0,1].map(i=>u*u*u*AX[0][i]+3*u*u*t*AX[1][i]+3*u*t*t*AX[2][i]+t*t*t*AX[3][i])},at=t=>{const p=ax(Math.max(0,t-.01)),q=ax(Math.min(1,t+.01));return Math.atan2(q[1]-p[1],q[0]-p[0])},aw=t=>t<.36?lerp(wmax*.56,wmax,Math.sin(t/.36*PI/2)):wmax*Math.pow(Math.cos((t-.36)/.64*PI/2),.8)+2,ap=(t,v,b=.05)=>{const T=cl(t+b*(1-v*v),0,1),p=ax(T),a=at(T),w=aw(T)*v;return[p[0]-Math.sin(a)*w,p[1]+Math.cos(a)*w]};
 const o=[];for(let i=0;i<=40;i++)o.push(ap(i/40,1,0));for(let i=40;i>=0;i--)o.push(ap(i/40,-1,0));const P=poly(o),lut={},inv=(x,y)=>{const k=(x>>2)+','+(y>>2);if(lut[k])return lut[k];let B=1e9,T=0;for(let i=0;i<=50;i++){const p=ax(i/50),d=(p[0]-x)**2+(p[1]-y)**2;if(d<B){B=d;T=i/50}}const p=ax(T),a=at(T);return lut[k]=[T,cl((-(x-p[0])*Math.sin(a)+(y-p[1])*Math.cos(a))/aw(T),-1,1)]};
 g.save();g.clip(P);g.fillStyle=FUR[2];g.fill(P);for(const[a0,a1,pal]of[[0,.14,FUR],[.14,.235,BLK],[.235,.36,FUR],[.36,.46,BLK],[.46,.575,FUR],[.575,.665,BLK],[.665,.765,FUR],[.765,.84,BLK],[.84,.91,FUR],[.91,1,BLK]]){const q=[];for(let i=0;i<=16;i++)q.push(ap(a0,(i/8-1)*1.04));for(let i=16;i>=0;i--)q.push(ap(a1+.012,(i/8-1)*1.04));const b=box(q);paint(g,poly(q),b,pal,{len:30,w:3.6,n:(b[2]-b[0])*(b[3]-b[1])/20,jit:.1,al:.65,var:.8,dir:(x,y)=>at(inv(x,y)[0]),sh:(x,y)=>{const v=inv(x,y)[1];return .42+v*.4+.2*Math.exp(-((v-.45)**2)*14)},sp:(b[2]-b[0])*.7,spc:pal===BLK?['#8f909c','#f3e6c8']:['#fff0d0','#7a2604']});if(pal===FUR&&a0>0)for(let i=0;i<170;i++){const v=rr(-1,1),p=ap(a0+rr(-.006,.012),v),a=at(cl(a0+.03,0,1));hair(g,p[0],p[1],a+v*.12+rr(-.12,.12),rr(8,20)*(1-a0*.4),2.2,pick(CRM.slice(1)),.88)}}
 for(let i=0;i<130;i++){const t=rr(.05,.9),p=ap(t,rr(.5,.74),0);hair(g,p[0],p[1],at(t)+rr(-.05,.05),rr(12,30),1.8,'#ffe3b5',rr(.15,.42))}g.restore();
 for(let i=0;i<150;i++){const t=rr(.02,.9),s=R()<.5?1:-1,p=ap(t,s*.98,0);hair(g,p[0],p[1],at(t)-s*.25,rr(7,14),2,inv(...p)[0]*0+(pick(FUR.slice(s>0?3:0,s>0?6:3))),.0+(Math.floor(t*100)%23<13?.7:0))}
 const e=ax(1),a=at(1);hair(g,e[0]-Math.cos(a)*10,e[1]-Math.sin(a)*10,a,30,6,'#0c0c12',1)}
function regina(){queen();for(const k of Object.keys(L))if(!/^q-(head|antennae)$/.test(k))delete L[k];
 seed(531);let g=layer('passo',0,0,740,460);
 const foot=(x,y)=>{hair(g,x-4,y-2,.12,22,7,'#0c0c12',1);hair(g,x-2,y-3,-.5,13,4,'#23242f',1)};
 for(const p of[[[424,286],[366,300],[326,372],[296,436]],[[466,300],[486,352],[470,398],[452,436]],[[506,290],[570,312],[592,376],[606,436]]]){leg(g,p,20);const e=p[3];foot(e[0],e[1])}
 g.globalCompositeOperation='source-atop';g.globalAlpha=.5;g.fillStyle='#02060c';g.fillRect(0,0,740,460);g.globalCompositeOperation='source-over';g.globalAlpha=1;
 abdo(g,PA,86);
 const T=[];for(let i=0;i<16;i++){const a=i/16*2*PI;T.push([468+Math.cos(a)*76,232+Math.sin(a)*74])}
 fur(g,T,FUR,{n:4600,len:28,w:3.2,dir:(x,y)=>PI-.5+(y-232)/150*-1.1,sh:(x,y)=>.64-(y-226)/190,jit:.24});
 fur(g,[[424,172],[470,156],[516,168],[530,186],[474,190],[428,200]],BLK,{n:560,len:24,w:3,dir:()=>PI-.25,sh:(x,y)=>.5-(y-176)/90});
 for(const[p,w]of[[[[430,292],[372,322],[352,384],[378,440]],25],[[[474,304],[528,336],[534,392],[522,440]],24],[[[514,284],[588,298],[648,352],[672,440]],24]]){leg(g,p,w);const e=p[3];foot(e[0],e[1])}
 for(const[x,y]of[[430,288],[474,298],[512,282]])for(let i=0;i<60;i++)hair(g,x+rr(-16,16),y+rr(-16,6),PI/2+rr(-.5,.5),rr(10,22),3,pick(FUR.slice(0,4)),.95);
 seed(533);g=layer('passo-ali',0,-60,740,520);
 wing(g,[[482,176],[452,120],[396,52],[330,-10],[286,-36],[262,-14],[284,42],[340,104],[410,158],[460,184]],[[[480,178],[410,90],[290,-20]],[[474,182],[390,130],[280,20]],[[404,66],[384,92],[356,104]],[[440,112],[420,140],[404,148]]],{dir:()=>-2.3});
 wing(g,[[466,196],[430,150],[352,98],[258,60],[186,46],[156,66],[178,108],[258,154],[356,192],[432,210]],[[[464,196],[340,112],[172,64]],[[460,202],[330,160],[172,92]],[[352,106],[330,138],[300,166]],[[262,68],[250,100],[230,132]],[[414,148],[400,176],[380,192]]],{dir:()=>-2.75});for(let i=0;i<90;i++)hair(g,474+rr(-18,20),190+rr(-14,14),PI-.4+rr(-.4,.4),rr(12,22),3,pick(FUR.slice(2)),.95);
 seed(535);g=layer('passo-testa',420,-40,320,360);
 fur(g,[[520,160],[566,150],[600,200],[596,268],[556,304],[520,290],[500,240]],CRM,{n:1500,len:30,w:3.4,dir:(x,y)=>PI-.7-(y-220)/120,sh:(x,y)=>.66-(y-220)/260,jit:.24});
 for(const k of['q-head','q-antennae']){const q=L[k];g.save();g.translate(596,196);g.rotate(.06);g.scale(-.66,.66);g.translate(-1335,-420);g.globalAlpha=1;g.drawImage(q.c,q.x,q.y,q.w,q.h);g.restore()}delete L['q-head'];delete L['q-antennae']}
