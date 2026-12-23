/* Suoni veri (CC0), usati da home e bottega. Il file grande suoni.js si carica solo al primo tocco. */
{
const BED={giorno:29,notte:6.6,acqua:25};
window.creaAudio=({scena,ferma,volume,acqua})=>{const rnd=(a,b)=>a+Math.random()*(b-a);const A=new(window.AudioContext||window.webkitAudioContext)(),m=A.createGain(),lim=A.createDynamicsCompressor();m.gain.value=0;lim.threshold.value=-16;lim.knee.value=12;lim.ratio.value=5;lim.attack.value=.004;lim.release.value=.25;const out=A.createGain();out.gain.value=.34;m.connect(lim).connect(out).connect(A.destination); // il limitatore del browser alza da solo di circa 8 dB: qui si riabbassa
 const B={},bed={},busy={};let on=false,night=scena()==='night',ready=null,offT,beeT,owlT;
 const load=()=>ready??=new Promise((ok,no)=>{if(window.SUONI)return ok();const s=document.createElement('script');s.src='suoni.js';s.onload=ok;s.onerror=no;document.head.append(s)}).then(()=>Promise.all(Object.entries(window.SUONI).map(([n,b])=>new Promise((ok,no)=>A.decodeAudioData(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer,d=>{B[n]=d;ok()},no))))).then(()=>{window.SUONI=null;
  // i tappeti girano senza stacco: ogni file prosegue un po' oltre il punto in cui ricomincia
  for(const n in BED){const s=A.createBufferSource(),g=A.createGain();s.buffer=B[n];s.loop=true;s.loopStart=.1;s.loopEnd=.1+BED[n];g.gain.value=0;s.connect(g).connect(m);s.start(0,.1+Math.random()*(BED[n]-.2));bed[n]=g}}).catch(e=>{ready=null;throw e});
 // quanto si sente ogni tappeto dipende da dove ti trovi nella pagina
 const mix=()=>{if(!bed.giorno)return;const W=acqua(),to=(n,v,k)=>bed[n].gain.setTargetAtTime(v,A.currentTime,k);to('giorno',night?0:.8-W*.3,.9);to('notte',night?.8+.2*Math.sin(A.currentTime/5):0,.9);to('acqua',W,.8)};
 // un suono singolo: volume, posizione, distanza (Hz), sempre un po' diverso
 const play=(n,g0,{pan=0,to=pan,far=12000,rate=1,gap=.09,at=0}={})=>{const k=n.split('-')[0];if(!on||!B[n]||A.currentTime<(busy[k]||0))return;busy[k]=A.currentTime+gap;const t=A.currentTime+at,s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=B[n];s.playbackRate.value=rate;f.type='lowpass';f.frequency.value=far;g.gain.value=g0;let e=s.connect(f).connect(g);if(A.createStereoPanner){const p=A.createStereoPanner();p.pan.setValueAtTime(pan,t);p.pan.linearRampToValueAtTime(to,t+B[n].duration/rate);e=e.connect(p)}e.connect(m);s.start(t)};
 const one=(k,n)=>`${k}-${1+Math.random()*n|0}`;
 // di giorno ogni tanto passa un'ape, di notte un allocco chiama da lontano
 const fly=()=>{const l=Math.random()<.5?-1:1,near=Math.random();play(one('ape',4),.1+.13*near,{pan:-.8*l,to:.8*l,far:1300+2400*near,rate:rnd(.82,.98),gap:1})};
 const bees=(first)=>{clearTimeout(beeT);if(on)beeT=setTimeout(()=>{if(!night&&!ferma()&&!document.hidden)fly();bees()},first||rnd(7000,17000))};
 const owl=(first)=>{clearTimeout(owlT);if(on)owlT=setTimeout(()=>{if(night&&!ferma()&&!document.hidden)play(one('gufo',3),rnd(.09,.14),{pan:rnd(-.7,.7),far:1700,rate:rnd(.94,1),gap:6});owl()},first||rnd(18000,38000))};
 const lvl=()=>m.gain.setTargetAtTime(on?Math.pow(volume()/100,1.6)*1.5:0,A.currentTime,on?.7:.18);
 setInterval(()=>{if(on)mix()},400);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)A.suspend();else if(on)A.resume()});
 return{toggle(v){on=v;clearTimeout(offT);clearTimeout(beeT);clearTimeout(owlT);if(!v){lvl();offT=setTimeout(()=>on||A.suspend(),1500);return Promise.resolve()}A.resume();return load().then(()=>{if(on){mix();lvl();bees(1800);owl(3500)}})},lvl,mood(s){const was=night;night=s==='night';mix();if(on&&night&&!was)owl(3000)},
  swarm(){play('sciame',.3,{far:2200,rate:rnd(.94,1.04),gap:2.2})},thud(){play('porta',.5,{gap:.5})},plop(){play(one('goccia',3),rnd(.22,.38),{pan:rnd(-.5,.5),rate:rnd(.8,1.15),far:5000,gap:.12})},rustle(){play('fronde',.75,{pan:.35,far:6500,rate:rnd(.88,1.02),gap:.6})},get on(){return on}}}
}
