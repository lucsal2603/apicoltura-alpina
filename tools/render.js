const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const [,,S,fns,mode,out]=process.argv; // scala, funzioni, preview|save, cartella/file
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1672,height:941}});p.on('pageerror',e=>console.log('ERR',e.message,e.stack.split('\n')[1]));p.on('console',m=>console.log(m.text()));
await p.setContent('<body style="margin:0;background:#fbe3b9"></body>');
await p.addScriptTag({content:['engine.js','flora.js','apiary.js','queen.js','extra.js','stays.js','pond.js','heath.js','foot.js','alpi.js','negozio.js'].filter(f=>fs.existsSync(path.join(__dirname,f))).map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')});
const names=await p.evaluate(([s,f])=>{S=s;f.split(',').forEach(n=>{const t=performance.now();eval(n)();console.log(n,Math.round(performance.now()-t)+'ms')});return Object.keys(L)},[+S,fns]);
if(mode==='preview'){await p.evaluate(()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');for(const k in L){const l=L[k];g.drawImage(l.c,l.x,l.y,l.w,l.h)}c.style.display='block';document.body.append(c)});await p.screenshot({path:out})}
else{const meta={};for(const n of names){const r=await p.evaluate(n=>{const l=L[n];return{x:l.x,y:l.y,w:l.w,h:l.h,d:l.c.toDataURL('image/webp',n.startsWith('bg-')?.98:.86)}},n);fs.writeFileSync(path.join(out,n+'.webp'),Buffer.from(r.d.split(',')[1],'base64'));delete r.d;meta[n]=r}console.log(JSON.stringify(meta))}
await b.close()})()
