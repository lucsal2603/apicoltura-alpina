// Pittore: strumenti di base. Coordinate sulla tavola 1672x941.
const W=1672,H=941; let S=1.6;
let _s=1; const seed=n=>{_s=n>>>0}; const R=()=>{_s|=0;_s=_s+0x6D2B79F5|0;let t=Math.imul(_s^_s>>>15,1|_s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rr=(a,b)=>a+(b-a)*R(), pick=a=>a[R()*a.length|0], cl=(v,a,b)=>Math.max(a,Math.min(b,v)), PI=Math.PI, lerp=(a,b,t)=>a+(b-a)*t;
const L={}; // livelli finiti
function layer(name,x=0,y=0,w=W,h=H){const c=document.createElement('canvas');c.width=Math.round(w*S);c.height=Math.round(h*S);const g=c.getContext('2d');g.scale(S,S);g.translate(-x,-y);L[name]={c,x,y,w,h};return g}
// curva chiusa/aperta morbida per punti
function spline(p,closed=true,k=.5){const P=new Path2D(),n=p.length,at=i=>closed?p[(i+n)%n]:p[cl(i,0,n-1)];P.moveTo(p[0][0],p[0][1]);for(let i=0;i<(closed?n:n-1);i++){const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2),m=k/3*2;P.bezierCurveTo(b[0]+(c[0]-a[0])*m/2,b[1]+(c[1]-a[1])*m/2,c[0]-(d[0]-b[0])*m/2,c[1]-(d[1]-b[1])*m/2,c[0],c[1])}if(closed)P.closePath();return P}
const poly=p=>{const P=new Path2D();p.forEach((q,i)=>i?P.lineTo(q[0],q[1]):P.moveTo(q[0],q[1]));P.closePath();return P};
const box=p=>{const x=p.map(q=>q[0]),y=p.map(q=>q[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
// pelo / tratto affusolato
function hair(g,x,y,a,len,w,col,al=1,bend=0){const c=Math.cos(a),s=Math.sin(a),ex=x+c*len,ey=y+s*len,mx=x+c*len*.45-s*bend,my=y+s*len*.45+c*bend,h=w/2;g.globalAlpha=al;g.fillStyle=col;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(mx-s*h,my+c*h,ex,ey);g.quadraticCurveTo(mx+s*h,my-c*h,x,y);g.fill()}
// pennellata secca: fascio di setole
function dab(g,x,y,a,len,w,col,al=.6){const n=2+(w/2.2|0),c=Math.cos(a),s=Math.sin(a);for(let i=0;i<n;i++){const o=(i/(n-1||1)-.5)*w,j=rr(-.25,.15)*len;hair(g,x-s*o+c*j,y+c*o+s*j,a+rr(-.05,.05),len*rr(.6,1.05),w/n*2.2,col,al*rr(.55,1),rr(-1,1)*len*.04)}}
function blot(g,x,y,r,col,al){const n=7,p=[];const e=rr(.5,1),t=rr(0,PI);for(let i=0;i<n;i++){const a=i/n*2*PI,q=r*rr(.6,1.15);const u=Math.cos(a)*q,v=Math.sin(a)*q*e;p.push([x+u*Math.cos(t)-v*Math.sin(t),y+u*Math.sin(t)+v*Math.cos(t)])}g.globalAlpha=al;g.fillStyle=col;g.fill(spline(p))}
function specks(g,b,n,cols,r0=.4,r1=1.1,al=.7){for(let i=0;i<n;i++){g.globalAlpha=al*rr(.4,1);g.fillStyle=pick(cols);g.beginPath();g.ellipse(rr(b[0],b[2]),rr(b[1],b[3]),rr(r0,r1),rr(r0,r1)*.7,rr(0,3),0,7);g.fill()}g.globalAlpha=1}
// forma dipinta: base, macchie, pennellate orientate secondo dir(), luce secondo sh()
function paint(g,path,b,pal,o={}){const dir=o.dir||(()=>0),sh=o.sh||(()=>.5),A=(b[2]-b[0])*(b[3]-b[1]),n=o.n??A/((o.len||24)*(o.w||5))*2.2|0,k=pal.length-1;g.save();g.clip(path);g.globalAlpha=1;g.fillStyle=o.base||pal[Math.floor(k*.4)];g.fill(path);
 const col=(x,y)=>pal[cl(Math.round(sh(x,y)*k+rr(-1,1)*(o.var??.9)),0,k)];
 for(let i=0;i<(o.blots??n*.12);i++){const x=rr(b[0],b[2]),y=rr(b[1],b[3]);blot(g,x,y,(o.len||24)*rr(.5,1.3),col(x,y),.45)}
 for(let i=0;i<n;i++){const x=rr(b[0],b[2]),y=rr(b[1],b[3]);dab(g,x,y,dir(x,y)+rr(-1,1)*(o.jit??.2),(o.len||24)*rr(.5,1.2),(o.w||5)*rr(.5,1.2),col(x,y),o.al??.6)}
 if(o.sp!==0)specks(g,b,o.sp??A/900,o.spc||['#f3e6c8','#d9dba0'],.35,1,.55);
 if(o.after)o.after(g);g.restore();g.globalAlpha=1}
// ramo affusolato lungo punti
function branch(g,pts,w0,w1,pal=['#6e3426','#8c4530','#a9573c','#c4704e']){const N=pts.length*10,q=[];const at=t=>{const u=t*(pts.length-1),i=Math.min(u|0,pts.length-2),f=u-i,p=j=>pts[cl(j,0,pts.length-1)],a=p(i-1),b=p(i),c=p(i+1),d=p(i+2),h=m=>.5*(2*b[m]+(c[m]-a[m])*f+(2*a[m]-5*b[m]+4*c[m]-d[m])*f*f+(3*b[m]-a[m]-3*c[m]+d[m])*f*f*f);return[h(0),h(1)]};
 const l=[],r=[];for(let i=0;i<=N;i++){const t=i/N,p=at(t),p2=at(Math.min(1,t+.01)),p0=at(Math.max(0,t-.01)),a=Math.atan2(p2[1]-p0[1],p2[0]-p0[0]),w=lerp(w0,w1,Math.pow(t,.8))/2*(1+.12*Math.sin(t*37+w0));q.push([p,a,w]);l.push([p[0]-Math.sin(a)*w,p[1]+Math.cos(a)*w]);r.unshift([p[0]+Math.sin(a)*w,p[1]-Math.cos(a)*w])}
 const o=[...l,...r];g.globalAlpha=1;g.fillStyle=pal[1];const P=poly(o);g.fill(P);g.save();g.clip(P);for(const[p,a,w]of q)for(let i=0;i<4;i++){const v=rr(-1,1);hair(g,p[0]-Math.sin(a)*w*v,p[1]+Math.cos(a)*w*v,a+rr(-.12,.12),rr(8,26),Math.max(.8,w*.35),v>.25?pal[0]:v<-.2?pal[3]:pal[2],.7)}
 if(w0>9)for(let i=0;i<q.length;i+=2){const[p,a,w]=q[i];hair(g,p[0]+rr(-w,w),p[1]+rr(-w,w),a+rr(-.3,.3),rr(3,8),1,'#f0c9a0',.6)}g.restore();g.globalAlpha=1;return at}
const GREEN={canopy:['#082722','#0d352c','#134632','#1f5a35','#35703a','#5b8a3e'],front:['#0b2c28','#14403a','#205140','#33663f','#4e7d42','#7a9a4c'],deep:['#051a26','#07232b','#0b2f30','#103a34','#184838'],olive:['#1d3f28','#355a2f','#527538','#749044','#98ab52']};
// foglia di quercia. Base in x,y, lunga len, direzione ang
function oak(g,x,y,ang,len,o={}){const wd=o.wd??.36,n=o.n??4,pal=o.pal||GREEN.front,flip=R()<.5?1:-1;g.save();g.translate(x,y);g.rotate(ang);
 const T=i=>.17+.6*i/n, A0=.92;
 const side=s=>{const p=[],sp=len*.6/n;for(let i=0;i<n;i++){const t=T(i)+(s>0?0:.35*.6/n),e=[.62,.95,1,.8,.7,.6][Math.round(i*3/(n-1||1))]*rr(.9,1.12),h=len*wd*1.12*e,an=A0-i*.1+rr(-.08,.08),dx=Math.cos(an),dy=s*Math.sin(an),nx=-dy*s,ny=dx*s,r=sp*rr(.43,.54)*(.75+.35*e),q=(u,v)=>[len*t+dx*h*u-nx*r*v*-1*0+nx*r*v,dy*h*u+ny*r*v];
   // seno fra i lobi, poi lobo tondo
   p.push([len*(t-.028),s*h*.26]);p.push(q(.55,-.78*-1*-1));p.push(q(.86,-1.02));p.push(q(1.08,-.6));p.push(q(1.16,.1));p.push(q(1.05,.72));p.push(q(.8,.98));p.push(q(.5,.62))}return p};
 // il verso di percorrenza deve andare dalla base alla punta
 const ord=(p,s)=>{for(let i=0;i<p.length;i+=8){const m=p[i+1],k=p[i+7];if(m[0]>k[0]){const z=p.slice(i+1,i+8).reverse();for(let j=0;j<7;j++)p[i+1+j]=z[j]}}return p};
 const a=ord(side(1),1),b=ord(side(-1),-1).reverse(),tip=[[len*.8,len*wd*.2],[len*.86,len*wd*.34],[len*.96,len*wd*.36],[len*1.04,len*wd*.2],[len*1.06,-len*wd*.04],[len*1.02,-len*wd*.26],[len*.93,-len*wd*.38],[len*.85,-len*wd*.33],[len*.8,-len*wd*.2]];
 const pts=[[0,0],[len*.1,len*wd*.1],...a,...tip,...b,[len*.1,-len*wd*.1]],P=spline(pts,true,.62),B=box(pts);
 if(o.shadow!==0){g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=o.shadow??.5;g.fillStyle='#03151b';const q=len*.035+2,c=Math.cos(-ang),s=Math.sin(-ang);g.translate(-Math.sin(-ang)*q*.9,Math.cos(-ang)*q*.9);g.fill(P);g.restore()}
 const ls=len>200?34:Math.max(9,len*.17),lt=o.light??0;
 paint(g,P,B,pal,{len:ls,w:ls*.32,n:Math.min(2600,(B[2]-B[0])*(B[3]-B[1])/(ls*ls*.32)*1.7),dir:(u,v)=>(v>0?1:-1)*.75,jit:.35,al:.55,var:1.5,sh:(u,v)=>.38+lt+(v*flip/(len*wd))*.2+.24*Math.sin(u/len*7+x)*Math.cos(v/len*9+y)+.1*(u/len),blots:len>200?150:26,sp:len*len*wd/ (len>200?420:300),
  after:g=>{if(len>150)for(let i=0;i<len*1.1;i++){const u=rr(0,len),v=rr(-1,1)*len*wd;hair(g,u,v,(v>0?1:-1)*.75+rr(-.35,.35),rr(8,30),rr(1,3.4),pick(R()<.62?pal.slice(3):['#06202a','#0a3a44']),rr(.18,.5),rr(-3,3))}g.globalAlpha=.3;g.strokeStyle=pal[0];g.lineWidth=len*.012+1;g.stroke(P);
   // luce sul bordo
   g.globalAlpha=.35;g.strokeStyle=pal[pal.length-1];g.lineWidth=.9;g.setLineDash([len*.1,len*.06,len*.03,len*.09]);g.stroke(P);g.setLineDash([])}});
 const vw=o.vein??(len>200?len*.017:len*.02),vp=o.vp||['#7a3c2a','#95503a','#b1634a','#cc805e'];
 for(let i=0;i<n;i++)for(const s of[1,-1]){const t=T(i)+(s>0?0:.35*.6/n)-.03,e=[.62,.95,1,.8,.7,.6][Math.round(i*3/(n-1||1))],h=len*wd*1.0*e,an=A0-i*.1;branch(g,[[len*t,0],[len*t+Math.cos(an)*h*.5+len*.012,s*Math.sin(an)*h*.42],[len*t+Math.cos(an)*h*.98,s*Math.sin(an)*h*.98]],vw*.5,.4,vp)}
 branch(g,[[o.stem??-len*.08,0],[len*.3,len*.01*flip],[len*.65,-len*.01*flip],[len*.95,0]],vw*1.25,.7,vp);g.restore()}
function fern(g,pts,len,o={}){const pal=o.pal||['#2c5230','#43703a','#5f8a42','#80a04e','#a3b862'],sz=o.sz||70,n=Math.round((o.n||17)*.72);const tmp=branch(g,pts,o.w||5,1,['#3f5d2c','#5c7a38','#7b9646','#9db35c']);
 for(let i=n-1;i>=1;i--){const t=i/n,p=tmp(t),q=tmp(Math.min(1,t+.02)),a=Math.atan2(q[1]-p[1],q[0]-p[0]),l=sz*Math.sin(PI*Math.pow(1-t*.92,.75))*1.02+5;for(const s of[1,-1]){g.save();g.translate(p[0],p[1]);g.rotate(a+s*(1.12-.35*t));const k=6,P=[[0,0]];for(let j=1;j<=k;j++){const u=j/k;P.push([l*(u-.09),l*.12*(1-u*.8)+.6]);P.push([l*(u+.03),l*.16*(1-u*.8)+1])}P.push([l*1.06,0]);for(let j=k;j>=1;j--){const u=j/k;P.push([l*(u+.03),-l*.16*(1-u*.8)-1]);P.push([l*(u-.09),-l*.12*(1-u*.8)-.6])}
  const Z=poly(P);g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=.35;g.fillStyle='#04191a';g.translate(2,3);g.fill(Z);g.restore();paint(g,Z,box(P),pal,{len:l*.4,w:l*.09+1,n:16,dir:(u,v)=>v>0?.5:-.5,al:.6,sh:(u,v)=>.5+(v*s<0?.18:-.12)+(o.light||0),sp:3,blots:3});hair(g,0,0,0,l*.95,1.3,'#b9c877',.75);g.restore()}}}
function heather(g,x,y,h,ang=0,o={}){g.save();g.translate(x,y);g.rotate(ang);hair(g,0,0,-PI/2,h,4,'#3a2430',1,3);const C=o.pal||['#8d2f5c','#c24a80','#e4689c','#f28fb4','#fbc3d2','#fde3e4'],n=h/3.1|0;for(let i=0;i<n;i++){const t=i/n,yy=-h*(.18+.82*t),wd=h*.115*(1.12-t)*1.25+2;for(let s=0;s<3;s++){const xx=rr(-wd,wd),r=rr(2.2,4.4)*(1.1-t*.55)*(h/90)**.4;hair(g,xx*.2,yy+5,-PI/2+xx/wd,8,1.6,'#28402c',.8);for(let k=0;k<4;k++){const a=k*PI/2+rr(-.4,.4);g.globalAlpha=.95;g.fillStyle=C[cl((R()*4|0)+(xx>0?1:0)+(k==0?1:0),0,5)];g.beginPath();g.ellipse(xx+Math.cos(a)*r*.7,yy+Math.sin(a)*r*.7,r*.75,r*.45,a,0,7);g.fill()}if(R()<.4){g.fillStyle='#6d2046';g.fillRect(xx-.6,yy-.6,1.3,1.3)}}}g.restore();g.globalAlpha=1}
function bush(g,x,y,rx,ry,o={}){const pal=o.pal||GREEN.olive,n=o.n||(rx*ry/26|0);for(let i=0;i<n;i++){const a=rr(PI,2*PI),q=Math.sqrt(i/n<.5?rr(.5,1):R()),u=Math.cos(a)*q,v=Math.sin(a)*q,X=x+u*rx,Y=y+v*ry,l=rr(.6,1.2)*(o.s||9),li=cl(.15-v*.62+u*.12+rr(-.2,.2),0,1);const c=pal[Math.round(li*(pal.length-1))],an=Math.atan2(v-.4,u)+rr(-.7,.7);for(let k=-1;k<=1;k++){hair(g,X,Y,an+k*.65,l*(k?1:1.3),l*.62,c,.95)}hair(g,X,Y,an,l,.8,pal[0],.5)}g.globalAlpha=1}
function rock(g,x,y,rx,ry){const p=[];for(let i=0;i<=12;i++){const a=PI+i/12*PI;p.push([x+Math.cos(a)*rx*rr(.94,1.04),y+Math.sin(a)*ry*rr(.92,1.05)])}p.push([x+rx,y+ry*.5],[x-rx,y+ry*.5]);const P=spline(p,true,.4);paint(g,P,box(p),['#343d3b','#565d58','#7d8078','#a3a294','#c6c2b0','#e2ddca'],{len:rx*.2,w:rx*.09,dir:(u,v)=>.5+(u-x)/rx,jit:.9,al:.75,sh:(u,v)=>.45-(v-y)/ry*.42+(u-x)/rx*.22-.25,sp:rx*1.2,spc:['#2f3836','#eee8d5']})}
function moss(g,x,y,rx,ry,o={}){const p=[];for(let i=0;i<=10;i++){const a=PI+i/10*PI;p.push([x+Math.cos(a)*rx*.95,y+Math.sin(a)*ry*.92])}p.push([x+rx*.9,y+ry*.45],[x-rx*.9,y+ry*.45]);g.fillStyle='#26351d';g.globalAlpha=1;g.fill(spline(p,true,.5));bush(g,x,y+ry*.3,rx,ry*1.32,{pal:['#2b3a1c','#46541f','#69722a','#8d9034','#afaa42','#ccc25c'],s:o.s||7,n:rx*ry/13})}
function conifer(g,x,b,h,w,pal=['#0a2a28','#0f3630','#164336','#20513c','#2f6242']){const n=Math.max(6,h/26|0),l=[],r=[];const S1=s=>{const p=[];for(let i=0;i<n;i++){const t=(i+1)/n,wd=w*Math.pow(t,.9)*rr(.85,1.12),yy=b-h+h*t;const u=h/n;p.push([x+s*wd*.5,yy-u*.35]);p.push([x+s*wd*.78,yy-u*.02]);p.push([x+s*wd*1.04,yy+u*.34]);p.push([x+s*wd*.86,yy+u*.27]);p.push([x+s*wd*.8,yy+u*.5]);p.push([x+s*wd*.66,yy+u*.33]);p.push([x+s*wd*.58,yy+u*.52])}return p};
 const P=[[x,b-h],...S1(1),[x,b+4],...S1(-1).reverse()];paint(g,poly(P),box(P),pal,{len:h/n*.8,w:4+w*.04,n:w*h/38,dir:(u,v)=>PI/2-(u-x)/w*1.0,al:.65,sh:(u,v)=>.32+(u-x)/w*.28+(Math.sin((v-b)/h*n*2*PI)*.22),sp:w*h/500,spc:['#9fb88a','#d9dba0']})}
