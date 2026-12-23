// Ape regina, in livelli: ali, addome, torace+zampe, testa sveglia/addormentata, antenne
const FUR=['#a83206','#cf4604','#ee5f06','#ff7a12','#ff9630','#ffb75c'],BLK=['#07070b','#101018','#1b1b26','#2b2c3a','#454757','#6b6c7a'],CRM=['#c9a078','#e3c29b','#f3dcbc','#fbecd6','#fff6e8','#ffffff'],GOLD=['#9a5a0b','#c87f12','#eaa524','#ffc544','#ffdc7c','#fff2bd'];
// pelliccia: ciuffi affusolati lungo dir, anche oltre il bordo
function fur(g,pts,pal,o){const P=spline(pts,true,o.k??.5),b=box(pts),c=document.createElement('canvas').getContext('2d');g.save();g.globalAlpha=1;g.fillStyle=pal[1];g.fill(P);const n=o.n;for(let i=0,k=0;i<n&&k<n*6;k++){const x=rr(b[0],b[2]),y=rr(b[1],b[3]);if(!c.isPointInPath(P,x,y))continue;i++;const m=pal.length-1,q=cl(Math.round(o.sh(x,y)*m+rr(-1,1)*(o.var??.8)),0,m);hair(g,x,y,o.dir(x,y)+rr(-1,1)*(o.jit??.16),o.len*rr(.55,1.2),(o.w||3)*rr(.5,1.2),pal[q],rr(.55,.95),rr(-2,2))}
 for(let i=0;i<n*.035;i++){const x=rr(b[0],b[2]),y=rr(b[1],b[3]);if(c.isPointInPath(P,x,y))hair(g,x,y,o.dir(x,y),o.len*rr(.3,.8),1,R()<.5?'#fff0d6':'#4a1804',.7)}g.restore();g.globalAlpha=1}
function wing(g,pts,veins,o){const P=spline(pts,true,.55),b=box(pts);paint(g,P,b,['#9fc0dc','#c3d8e6','#dfe9e6','#f1efdc','#faf4e2'],{len:46,w:6,dir:o.dir,jit:.1,al:.5,sh:(x,y)=>.62+rr(-.2,.2),sp:70,spc:['#5f8fc4','#fff'],after:g=>{for(const v of veins){branch(g,v,5,1.2,['#04356f','#0756a6','#1e6cba','#5a97d2'])}
  // celle fra le nervature
  g.globalAlpha=.7;g.strokeStyle='#0756a6';g.lineWidth=7;g.stroke(P);g.globalAlpha=.5;g.strokeStyle='#04356f';g.lineWidth=2;g.stroke(P)}});g.globalAlpha=1}
function queenWings(){seed(71);let g=layer('q-wing-b',1420,190,270,360);
 wing(g,[[1478,515],[1500,430],[1530,330],[1572,248],[1622,212],[1660,232],[1664,300],[1638,390],[1585,470],[1520,530]],[[[1484,512],[1530,410],[1590,290],[1636,226]],[[1490,515],[1560,430],[1625,330],[1660,270]],[[1500,470],[1545,455],[1590,465]],[[1530,405],[1575,412],[1625,405]],[[1562,340],[1600,350],[1648,350]]],{dir:()=>-1.05});
 seed(72);g=layer('q-wing-f',1430,330,250,270);
 wing(g,[[1470,560],[1500,490],[1548,420],[1602,375],[1648,372],[1664,410],[1648,470],[1600,530],[1540,570],[1494,582]],[[[1476,560],[1540,470],[1604,410],[1650,384]],[[1482,566],[1560,520],[1620,465],[1660,425]],[[1522,496],[1552,520],[1572,548]],[[1572,440],[1600,470],[1630,490]]],{dir:()=>-.75})}
// asse dell'addome (Bezier) e profilo
const AB=[[1470,625],[1330,560],[1150,690],[948,832]],ax=t=>{const u=1-t;return[0,1].map(i=>u*u*u*AB[0][i]+3*u*u*t*AB[1][i]+3*u*t*t*AB[2][i]+t*t*t*AB[3][i])},at=t=>{const p=ax(Math.max(0,t-.01)),q=ax(Math.min(1,t+.01));return Math.atan2(q[1]-p[1],q[0]-p[0])},aw=t=>t<.3?lerp(88,124,Math.sin(t/.3*PI/2)):124*Math.pow(Math.cos((t-.3)/.7*PI/2),.82)+3;
const ap=(t,v,bulge=.045)=>{const T=cl(t+bulge*(1-v*v),0,1),p=ax(T),a=at(T),w=aw(T)*v;return[p[0]-Math.sin(a)*w,p[1]+Math.cos(a)*w]}; // v=+1 sopra? dipende dal verso
function queenAbdomen(){seed(73);const g=layer('q-abdomen',910,470,640,440);
 const o=[];for(let i=0;i<=40;i++)o.push(ap(i/40,1,0));for(let i=40;i>=0;i--)o.push(ap(i/40,-1,0));const P=spline(o,true,.5),b=box(o);
 // inversa approssimata: per ogni punto cerca t e v
 const inv=(x,y)=>{let B=1e9,T=0;for(let i=0;i<=50;i++){const p=ax(i/50),d=(p[0]-x)**2+(p[1]-y)**2;if(d<B){B=d;T=i/50}}const p=ax(T),a=at(T);return[T,cl((-(x-p[0])*Math.sin(a)+(y-p[1])*Math.cos(a))/aw(T),-1,1)]};
 g.fillStyle=FUR[2];g.fill(P);
 const band=[[0,.13,FUR],[.13,.225,BLK],[.225,.35,FUR],[.35,.45,BLK],[.45,.565,FUR],[.565,.655,BLK],[.655,.755,FUR],[.755,.83,BLK],[.83,.9,FUR],[.9,1,BLK]];
 g.save();g.clip(P);
 for(const[a0,a1,pal]of band){const q=[];for(let i=0;i<=16;i++)q.push(ap(a0,i/8-1));for(let i=16;i>=0;i--)q.push(ap(a1+.012,i/8-1));const bb=box(q);const cache={};
  paint(g,poly(q),bb,pal,{len:44,w:5,n:(bb[2]-bb[0])*(bb[3]-bb[1])/42,jit:.09,al:.62,var:.8,dir:(x,y)=>{const k=(x>>3)+','+(y>>3);const c=cache[k]||(cache[k]=inv(x,y));return at(cl(c[0]+.045*(1-c[1]**2),0,1))+PI*.0+(-c[1])*.12*-1},sh:(x,y)=>{const k=(x>>3)+','+(y>>3);const c=cache[k]||(cache[k]=inv(x,y));const v=-c[1];/* v>0 = sopra */const d=AB[0][0]>AB[3][0]?c[1]:-c[1];return .36+.42*-(-d)*1-.1+.18*Math.exp(-((d-.45)**2)*14)},sp:bb[2]-bb[0],spc:pal===BLK?['#8f909c','#f3e6c8']:['#fff0d0','#7a2604']});
  // peluria crema sul bordo di ogni anello arancio
  if(pal===FUR&&a0>0)for(let i=0;i<190;i++){const v=rr(-1,1),p=ap(a0+rr(-.006,.012),v),a=at(cl(a0+.03,0,1));hair(g,p[0],p[1],a+v*.12+rr(-.12,.12),rr(9,26)*(1-a0*.4),2.6,pick(CRM.slice(1)),.85)}}
 // luce radente e ombra propria
 for(let i=0;i<150;i++){const t=rr(.05,.9),v=rr(.5,.72),p=ap(t,v,0);hair(g,p[0],p[1],at(t)+rr(-.05,.05),rr(16,40),2,'#ffe3b5',rr(.12,.4))}
 g.restore();
 // punta: pungiglione liscio
 const e=ax(1),a=at(1);hair(g,e[0]+Math.cos(a)*-10,e[1]+Math.sin(a)*-10,a,34,6,'#0c0c12',1)}
function leg(g,p,w){branch(g,p,w,w*.42,['#050508','#12121a','#23242f','#4b4d5c']);const L=p.length;for(let i=0;i<L-1;i++){const[a,b]=[p[i],p[i+1]],an=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let k=0;k<26;k++){const t=R();hair(g,lerp(a[0],b[0],t)+rr(-w,w)*.3,lerp(a[1],b[1],t),an+rr(-.5,.5),rr(8,17),1.8,pick(BLK),.95)}}}
function queenBody(){seed(74);const g=layer('q-body',1270,430,340,430);
 leg(g,[[1540,650],[1562,720],[1545,800],[1535,850]],25);
 // torace peloso
 const T=[[1395,500],[1440,470],[1500,462],[1553,495],[1582,560],[1580,640],[1545,705],[1480,732],[1412,715],[1372,655],[1362,575]];
 fur(g,T,FUR,{n:5200,len:34,w:3.6,dir:(x,y)=>Math.atan2(y-500,x-1450)*.55+PI/2*.5+.15,sh:(x,y)=>.62-(y-600)/330+(x<1440?-.1:.08)-Math.max(0,(x-1540)/160)});
 // sella scura sul dorso
 fur(g,[[1490,478],[1540,500],[1568,560],[1566,625],[1545,650],[1535,585],[1515,530]],BLK,{n:900,len:30,w:3.4,dir:()=>1.15,sh:(x,y)=>.4-(y-560)/300});
 for(let i=0;i<140;i++)hair(g,rr(1478,1545),rr(480,600)+0,1.3+rr(-.2,.2),rr(16,30),2.6,pick(FUR.slice(2)),.55);
 // zampa posteriore dietro il petto
 leg(g,[[1470,690],[1490,745],[1462,800],[1450,860]],27);
 // zampa anteriore: la radice sparisce sotto la stola
 leg(g,[[1420,590],[1366,622],[1322,690],[1322,765],[1296,800]],25);
 // petto crema, come una stola
 fur(g,[[1352,512],[1396,500],[1428,545],[1446,610],[1448,680],[1428,752],[1404,772],[1388,735],[1366,680],[1346,600]],CRM,{n:3000,len:40,w:4,dir:(x,y)=>1.42-(x-1395)/260,sh:(x,y)=>.62-(x-1395)/170-(y-640)/700,jit:.18});
 for(let i=0;i<230;i++){const t=R(),x=lerp(1424,1446,t)+rr(-6,10),y=lerp(520,730,t);hair(g,x,y,1.75+rr(-.25,.25),rr(16,40),4,pick(CRM.slice(1,5)),.95)}
 // zampe davanti
 leg(g,[[1392,690],[1362,745],[1372,800],[1350,850]],26)}
// testa: coordinate locali con centro 1335,420
const HX=1335,HY=420,HR=.10;function headG(name){const g=layer(name,1160,205,350,390);g.translate(HX,HY);g.rotate(HR);return g}
const HEAD=[[-20,-100],[40,-108],[96,-84],[124,-28],[114,30],[78,78],[26,112],[-14,116],[-52,92],[-88,44],[-108,-14],[-86,-72]];
const AMB=['#c2570a','#e07a10','#f39a1e','#fdb53a','#ffcb63','#ffe09a'];
function headBase(g){
 // collare di pelliccia crema, dietro la testa
 fur(g,[[-70,60],[-20,84],[40,84],[100,40],[132,34],[138,84],[104,128],[46,150],[-20,146],[-66,116]],CRM,{n:2600,len:34,w:4,dir:(x,y)=>Math.atan2(y-10,(x-20)*1.1),sh:(x,y)=>.55+(y-60)/400-(x-20)/420,jit:.22});
 // calotta: pelo corto e scuro sul bordo, viso ambra liscio
 fur(g,HEAD,FUR,{n:5600,len:17,w:3,dir:(x,y)=>Math.atan2(y-10,x-5)+.25,sh:(x,y)=>.6-(y+10)/360-(x-20)/420,jit:.2});
 const F=[[-44,-52],[-22,-74],[6,-60],[8,-20],[18,28],[56,42],[74,52],[52,82],[18,102],[-14,105],[-46,84],[-74,48],[-66,30],[-46,20],[-50,-14]];
 fur(g,F,AMB,{n:2600,len:15,w:3,dir:(x,y)=>Math.atan2(y+30,x+20)*.35+1.2,sh:(x,y)=>.66-(y-20)/330-(x-10)/330,jit:.3,var:.7});
 // clipeo: placca crema lucida da ape
 const C=[[-34,34],[-12,26],[14,36],[26,62],[12,86],[-14,90],[-38,76],[-46,54]],P=spline(C);paint(g,P,box(C),['#d9a35e','#efc78c','#fbe0b4','#fff1d6','#fffaf0'],{len:18,w:4,dir:(x,y)=>Math.atan2(y-58,x+8)+PI/2,sh:(x,y)=>.75-(y-55)/110-(x+8)/200,al:.6,sp:14,spc:['#b8752c']});
 // guance
 for(const[x,y,r]of[[62,58,20],[-68,46,10]])for(let i=0;i<70;i++)hair(g,x+rr(-r,r),y+rr(-9,9),.2+rr(-.2,.2),rr(8,15),2.6,'#f4511e',.34);
 // sorriso con mandibole
 g.lineCap='round';g.strokeStyle='#1a0d0a';g.lineWidth=4;g.globalAlpha=1;g.beginPath();g.moveTo(-38,72);g.quadraticCurveTo(-12,94,20,70);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(-42,69);g.lineTo(-35,74);g.moveTo(24,66);g.lineTo(18,72);g.stroke();
 // attacco delle antenne
 for(const[x,y]of[[-30,-46],[2,-50]]){g.fillStyle='#8a3a0c';g.globalAlpha=.7;g.beginPath();g.ellipse(x,y,10,8,0,0,7);g.fill()}g.globalAlpha=1}
const E1=[[20,-20],[30,-62],[62,-86],[98,-70],[112,-30],[102,14],[76,40],[44,38],[24,14]],E2=[[-104,-22],[-92,-62],[-72,-74],[-54,-54],[-52,-14],[-60,20],[-76,32],[-94,16]];
function eyesOpen(g){for(const[E,c]of[[E1,[66,-22]],[E2,[-77,-22]]]){const b=box(E),P=spline(E),big=c[0]>0;g.strokeStyle='#07070b';g.lineWidth=6;g.globalAlpha=1;g.stroke(P);
  paint(g,P,b,['#05050a','#090914','#10122a','#142055','#0f3f8a','#2a6fc0'],{len:16,w:4,dir:(x,y)=>Math.atan2(y-c[1],x-c[0])+PI/2,al:.6,var:.5,sh:(x,y)=>.04+Math.max(0,(y-c[1])/(b[3]-b[1]))*1.35,sp:0});
  g.save();g.clip(P);
  // trama dell'occhio composto
  g.fillStyle='#4d8fce';for(let y=b[1],r=0;y<b[3];y+=6.5,r++)for(let x=b[0]+(r%2)*3.7;x<b[2];x+=7.4){g.globalAlpha=cl(.05+(y-b[1])/(b[3]-b[1])*.42,0,1)*rr(.5,1);g.beginPath();g.arc(x,y,1.5,0,7);g.fill()}
  const s=big?1:.62;g.globalAlpha=1;g.fillStyle='#fffaf0';g.beginPath();g.ellipse(c[0]-17*s,c[1]-20,11*s+1,17,.35,0,7);g.fill();g.beginPath();g.ellipse(c[0]+15*s,c[1]+20,5*s+1,7,.3,0,7);g.fill();g.globalAlpha=.5;g.strokeStyle='#8fc0ee';g.lineWidth=3;g.lineCap='round';g.beginPath();if(big){g.moveTo(46,30);g.quadraticCurveTo(88,36,104,-6)}else{g.moveTo(-88,14);g.quadraticCurveTo(-70,30,-58,2)}g.stroke();g.globalAlpha=1;
  // palpebra morbida
  const l=big?[[10,-100],[120,-100],[120,-52],[92,-58],[60,-62],[30,-46],[12,-20]]:[[-114,-92],[-44,-92],[-46,-42],[-62,-54],[-80,-54],[-98,-38],[-112,-20]];fur(g,l,FUR,{n:700,len:16,w:3,dir:()=>big?-.1:.1,sh:()=>.42,k:.45});g.restore();
  g.lineCap='round';g.strokeStyle='#07070b';g.lineWidth=7;g.globalAlpha=1;g.beginPath();if(big){g.moveTo(21,-26);g.quadraticCurveTo(48,-74,111,-48)}else{g.moveTo(-104,-24);g.quadraticCurveTo(-78,-68,-52,-40)}g.stroke()}
 for(const[x,y,a,l]of[[108,-50,-.35,30],[100,-57,-.65,29],[88,-62,-.95,24]])hair(g,x,y,a,l,8,'#07070b',1,4);for(const[x,y,a,l]of[[-102,-28,-2.75,17],[-98,-38,-2.4,16]])hair(g,x,y,a,l,6,'#07070b',1,-3)}
function eyesShut(g){for(const E of[E1,E2]){const m=E===E1?[66,-22]:[-77,-22];fur(g,E.map(p=>[m[0]+(p[0]-m[0])*1.06,m[1]+(p[1]-m[1])*1.06]),FUR,{n:E===E1?1700:800,len:16,w:3,dir:(x,y)=>Math.atan2(y-10,x-5)*.4+.7,sh:(x,y)=>.55-(y+20)/220-(x-20)/420})}g.lineCap='round';g.strokeStyle='#0a0709';g.globalAlpha=1;g.lineWidth=7.5;g.beginPath();g.moveTo(24,-10);g.quadraticCurveTo(62,28,108,-16);g.stroke();g.lineWidth=6.5;g.beginPath();g.moveTo(-100,-12);g.quadraticCurveTo(-78,18,-54,-8);g.stroke();for(const[x,y,a,l]of[[106,-14,.4,26],[96,-4,.8,25],[82,4,1.1,22]])hair(g,x,y,a,l,7.5,'#0a0709',1,-3);for(const[x,y,a,l]of[[-98,-10,2.7,16],[-91,-1,2.3,15]])hair(g,x,y,a,l,6,'#0a0709',1,3)}
function crown(g){g.save();g.translate(24,-104);g.rotate(.12);const c=[[-58,6],[-70,-52],[-40,-26],[-26,-74],[0,-30],[26,-78],[40,-28],[70,-56],[58,6],[30,14],[-30,14]];
 g.globalAlpha=.35;g.fillStyle='#4a1504';g.beginPath();g.ellipse(0,14,60,12,0,0,7);g.fill();g.globalAlpha=1;
 const P=poly(c);paint(g,P,box(c),GOLD,{len:26,w:4,dir:()=>-1.45,jit:.16,al:.7,sh:(x,y)=>.6-x/150+(-y)/260,sp:40,spc:['#fff6d0','#8a4a08']});g.globalAlpha=.8;g.strokeStyle='#8a4a08';g.lineWidth=2.4;g.lineJoin='round';g.stroke(P);
 const B=spline([[-60,-6],[0,3],[60,-6],[58,10],[0,20],[-58,10]],true,.45);paint(g,B,[-62,-8,62,22],GOLD,{len:20,w:3,sh:(x)=>.8-x/140,sp:12});g.strokeStyle='#8a4a08';g.lineWidth=2;g.globalAlpha=.8;g.stroke(B);
 for(const[x,y,r]of[[-70,-55,6.5],[-26,-78,7.5],[26,-82,7.5],[70,-59,6.5]]){g.globalAlpha=1;const Q=new Path2D();Q.arc(x,y,r,0,7);paint(g,Q,[x-r,y-r,x+r,y+r],GOLD,{len:7,w:3,sh:(u,v)=>.8-(v-y)/r*.35,sp:0});g.globalAlpha=.8;g.stroke(Q)}
 const gem=(x,y,r,pal)=>{const Q=poly([[x,y-r],[x+r*.8,y],[x,y+r],[x-r*.8,y]]);g.globalAlpha=1;paint(g,Q,[x-r,y-r,x+r,y+r],pal,{len:7,w:3,dir:()=>.8,sp:0,sh:(u,v)=>.6-(v-y)/r*.4});g.globalAlpha=.9;g.lineWidth=1.8;g.strokeStyle='#5a2c06';g.stroke(Q)};gem(0,8,9,['#04356f','#0756a6','#2d7bc8','#9cc6ec']);gem(-34,5,6.5,['#b8340c','#f4511e','#ff7a4c','#ffc0a4']);gem(34,5,6.5,['#b8340c','#f4511e','#ff7a4c','#ffc0a4']);g.restore();g.globalAlpha=1;
 for(let i=0;i<90;i++)hair(g,24+rr(-60,60),-86+rr(-2,8),-1.5+rr(-.5,.5),rr(9,17),3,pick(FUR.slice(2)),.95)}
function queenHead(){seed(75);let g=headG('q-head');headBase(g);eyesOpen(g);crown(g);seed(75);g=headG('q-head-sleep');headBase(g);eyesShut(g);crown(g);
 seed(76);g=headG('q-lids');eyesShut(g);
 seed(77);g=layer('q-antennae',1130,190,280,220);g.translate(HX,HY);g.rotate(HR);for(const p of[[[2,-50],[-8,-112],[-26,-160],[-62,-184],[-104,-172],[-134,-140]],[[-30,-46],[-60,-98],[-94,-134],[-132,-136],[-164,-112],[-180,-78]]]){branch(g,p,8,6.5,['#050508','#12121a','#23242f','#5b5d6c']);const e=p[p.length-1];g.globalAlpha=1;g.fillStyle='#12121a';g.beginPath();g.ellipse(e[0],e[1]-3,6,10,.2,0,7);g.fill();hair(g,e[0]-2,e[1]-9,1.5,10,2.4,'#7a7c8a',.8)}}
function queen(){queenWings();queenAbdomen();queenBody();queenHead();const o=['q-head-sleep','q-lids'];if(!window.KEEP)o.forEach(k=>delete L[k])}
