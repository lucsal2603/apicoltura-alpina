/* Bottega di Apicoltura Alpina. Prezzi e disponibilità stanno in prodotti.js.
   Nessun pagamento e nessun invio automatico: l'ordine diventa una mail pronta. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
const store={get(k){try{return localStorage.getItem('regina-'+k)}catch(_){return null}},set(k,v){try{localStorage.setItem('regina-'+k,v)}catch(_){}}};
const calm=matchMedia('(prefers-reduced-motion: reduce)'),rnd=(a,b)=>a+Math.random()*(b-a);let paused=calm.matches;
const C=window.BOTTEGA,P=Object.fromEntries([...C.miele,...C.api].map(p=>[p.id,p]));

const T={it:{h1:'La bottega',sub:'Sei mieli di montagna, estratti a mano e senza calore.',home:'Torna al bosco',cart:'Ordine',cartN:n=>n===1?'Apri il tuo ordine: 1 pezzo':`Apri il tuo ordine: ${n} pezzi`,
 dice:'Dopo circa due mesi il miele cristallizza fine e diventa spalmabile. È un processo naturale.',
 rich:'Prezzo su richiesta',add:'Aggiungi',out:'Esaurito',less:n=>`Togli: ${n}`,more:n=>`Aggiungi: ${n}`,qty:n=>`Quantità: ${n}`,each:'l’una',eachN:'l’uno',from:(q,p)=>`${p} l’una da ${q} in su`,razza:'Razza',r:{carnica:'Carnica',mellifera:'Mellifera'},onlyC:'Con fuchi carnici',
 rT:'Regine e nuclei',rS:'Da maggio a settembre, solo su prenotazione.',
 cT:'Come ordinare',steps:[['Riempi l’ordine','Scegli mieli, regine e nuclei. Qui non si paga niente.'],['Invia la mail','La prepariamo noi con tutto l’elenco: tu controlli e premi invia.'],['Aspetta la conferma','Ti ricontattiamo con disponibilità e costi. Il miele arriva con corriere espresso e si paga in contrassegno.'],['Oppure passa a trovarci','Laboratorio e punto vendita sono nella piazza centrale di Mozzio di Crodo. Sabato, domenica e festivi, dalle 15 alle 17.']],shN:'Di notte si dorme',shD:'Bottega aperta',
 fA:'La bottega',fA0:'Il miele',fA1:'Regine e nuclei',fA2:'Come ordinare',fB:'Il bosco',fB0:'Home',fB1:'I nostri apiari',fC:'Contatti',fC0:'Scrivici',fC1:'Chiamaci',fC2:'Dove siamo',fD:{night:['Di notte','passa alla scena notturna'],day:['Di giorno','passa alla scena diurna']},
 oT:'Il tuo ordine',oV:'Qui è ancora vuoto. Comincia da un vasetto.',oVb:'Guarda i mieli',oC:'Come lo ricevi',oC1:'Spedizione',oC2:'Ritiro',oM:'Quando ti servono api e regine',mesi:['Il prima possibile','Maggio','Giugno','Luglio','Agosto','Settembre'],oN:'Nome e cognome',oP:'Telefono',oA:'Indirizzo per la spedizione',oO:'Note, facoltative',oI:'Prepara la mail',oK:'Copia il testo dell’ordine',oF:'Se la mail non si apre, copia il testo e invialo a info@apicolturalpina.it. I tuoi dati finiscono solo lì.',
 tot:'Totale',totP:'Totale regine e nuclei',conf:'Miele: prezzo da confermare',spese:'Le spese di spedizione te le confermiamo per mail.',
 aR:'Regine madri e nuclei si ritirano solo in apiario.',aA:'La consegna delle regine inseminate si concorda insieme.',aS:'Da 11 regine F1 il prezzo scende a 18 € l’una.',
 e:'Mancano: ',eN:'nome',eP:'telefono',eA:'indirizzo',okM:'Se la mail non si apre, copia il testo qui sotto.',okC:'Ordine copiato',noC:'Copia non riuscita: usa il pulsante della mail',added:n=>`${n}: aggiunto all’ordine`,
 mO:'Ordine dalla bottega',mH:'Buongiorno, vorrei ordinare:',mC:'Consegna',mM:'Periodo',mN:'Nome',mP:'Telefono',mA:'Indirizzo',mO2:'Note',mEnd:'Attendo conferma di disponibilità e costi. Grazie.',
 day:'Giorno',night:'Notte',vol:'Volume',soft:'Piano',loud:'Forte',pause:'Metti in pausa le animazioni',play:'Riprendi le animazioni',pnote:'Ferma api, foglie e regina. I comandi restano attivi.',a:{scene:'Scena',snd:'Suono',set:'Impostazioni',softer:'Più piano',louder:'Più forte',close:'Chiudi',fnav:'Fondo pagina',foot:'Fondo pagina'},view:['La regina dietro al bancone della bottega','La porta blu della bottega, chiusa per la notte']},
en:{h1:'The shop',sub:'Six mountain honeys, extracted by hand and without heat.',home:'Back to the forest',cart:'Order',cartN:n=>n===1?'Open your order: 1 item':`Open your order: ${n} items`,
 dice:'After about two months the honey sets fine and spreadable. It is a natural process.',
 rich:'Price on request',add:'Add',out:'Sold out',less:n=>`Remove: ${n}`,more:n=>`Add: ${n}`,qty:n=>`Quantity: ${n}`,each:'each',eachN:'each',from:(q,p)=>`${p} each from ${q} up`,razza:'Breed',r:{carnica:'Carnica',mellifera:'Mellifera'},onlyC:'With Carniolan drones',
 rT:'Queens and colonies',rS:'From May to September, by advance booking only.',
 cT:'How to order',steps:[['Fill your order','Choose honeys, queens and colonies. You pay nothing here.'],['Send the email','We write it for you with the full list: check it and press send.'],['Wait for our reply','We get back to you with availability and costs. Honey travels by express courier and you pay on delivery.'],['Or come and see us','Our workshop and store are in the main square of Mozzio di Crodo. Saturdays, Sundays and holidays, 3 to 5 pm.']],shN:'Asleep at night',shD:'Come on in',
 fA:'The shop',fA0:'Honey',fA1:'Queens and colonies',fA2:'How to order',fB:'The forest',fB0:'Home',fB1:'Our apiaries',fC:'Contact',fC0:'Write to us',fC1:'Call us',fC2:'Where we are',fD:{night:['By night','switch to the night scene'],day:['By day','switch to the day scene']},
 oT:'Your order',oV:'Nothing here yet. Start with a jar.',oVb:'See the honeys',oC:'How you get it',oC1:'Shipping',oC2:'Pickup',oM:'When you need bees and queens',mesi:['As soon as possible','May','June','July','August','September'],oN:'Full name',oP:'Phone',oA:'Shipping address',oO:'Notes, optional',oI:'Write the email',oK:'Copy the order text',oF:'If the email does not open, copy the text and send it to info@apicolturalpina.it. Your details only go there.',
 tot:'Total',totP:'Total for queens and colonies',conf:'Honey: price to be confirmed',spese:'We confirm shipping costs by email.',
 aR:'Mother queens and nucleus colonies are picked up at the apiary only.',aA:'Delivery of inseminated queens is agreed together.',aS:'From 11 F1 queens the price drops to €18 each.',
 e:'Missing: ',eN:'name',eP:'phone',eA:'address',okM:'If the email does not open, copy the text below.',okC:'Order copied',noC:'Could not copy: use the email button',added:n=>`${n}: added to your order`,
 mO:'Order from the shop',mH:'Hello, I would like to order:',mC:'Delivery',mM:'Period',mN:'Name',mP:'Phone',mA:'Address',mO2:'Notes',mEnd:'I look forward to your confirmation of availability and costs. Thank you.',
 day:'Day',night:'Night',vol:'Volume',soft:'Soft',loud:'Loud',pause:'Pause the animations',play:'Resume the animations',pnote:'Stops bees, leaves and queen. Controls still work.',a:{scene:'Scene',snd:'Sound',set:'Settings',softer:'Softer',louder:'Louder',close:'Close',fnav:'Footer menu',foot:'Footer'},view:['The queen behind the shop counter','The blue shop door, closed for the night']}};
let lang=store.get('lang')==='en'?'en':'it';const t=()=>T[lang],nome=p=>p[lang].n;
const eur=v=>lang==='it'?`${v.toLocaleString('it-IT',{minimumFractionDigits:v%1?2:0})} €`:`€${v.toLocaleString('en-GB',{minimumFractionDigits:v%1?2:0})}`;

/* ---------- ordine: { 'id' o 'id:razza' : quantità } ---------- */
let K={};try{const o=JSON.parse(store.get('ordine')||'{}');for(const k in o){const[i,r='']=k.split(':'),p=P[i],q=o[k]|0;if(p&&!p.esaurito&&q>0&&(!p.img||r in p.img))K[k]=Math.min(99,q)}}catch(_){}
const isApi=p=>!!p.img,part=k=>{const[i,r='']=k.split(':');return[P[i],r]};
const unit=k=>{const[p,r]=part(k);if(!isApi(p))return p.prezzo;return p.da&&K[k]>=p.da[0]?p.da[1]:p.prezzo[r]};
const full=k=>{const[p,r]=part(k);return nome(p)+(r?`, ${t().r[r].toLowerCase()}`:'')};
const count=()=>Object.values(K).reduce((a,b)=>a+b,0);
function put(k,q){q=Math.max(0,Math.min(99,q|0));if(q)K[k]=q;else delete K[k];store.set('ordine',JSON.stringify(K));sync(k);drawCart()}

/* ---------- scaffali ---------- */
const ico={q:'<svg viewBox="0 0 24 24"><path d="M1.500 20.500 9 6l4.200 7.600L16 9.500l6.500 11Z"/></svg>',m:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/></svg>',c:'<svg viewBox="0 0 24 24"><path d="M3 7.500 12 3l9 4.500v9L12 21l-9-4.500ZM3 7.500l9 4.500 9-4.500M12 12v9"/></svg>',casa:'<svg viewBox="0 0 24 24"><path d="M3 11.500 12 4l9 7.500M5.500 10v10h13V10M10 20v-6h4v6"/></svg>'};
const razza={};C.api.forEach(p=>razza[p.id]=Object.keys(p.img)[0]);
const key=p=>isApi(p)&&razza[p.id]?p.id+':'+razza[p.id]:p.id;
const step=(k,n)=>`<span class="qt" role="group" aria-label="${n}"><button data-k="${k}" data-s="-1" aria-label="${t().less(n)}">−</button><input inputmode="numeric" data-k="${k}" value="${K[k]}" maxlength="2" aria-label="${t().qty(n)}"><button data-k="${k}" data-s="1" aria-label="${t().more(n)}">+</button></span>`;
const buy=p=>{const k=key(p);return p.esaurito?`<button class="ag" disabled>${t().out}</button>`:K[k]?step(k,full(k)):`<button class="ag" data-k="${k}" data-add aria-label="${t().add}: ${full(k)}">${t().add}</button>`};
const cost=p=>{if(!isApi(p))return p.prezzo==null?t().rich:`<b>${eur(p.prezzo)}</b>${p.formato?`<small>${p.formato}</small>`:''}`;const v=p.prezzo[razza[p.id]];return`<b>${eur(v)}</b><small>${p.da?t().from(p.da[0],eur(p.da[1])):p.id==='nucleo'?t().eachN:t().each}</small>`};
const cell=(i)=>`--c:${i%4};--d:${i%3};--e:${i%2}`;
function drawShelves(){let n=0;const jars=C.miele.map((p,i)=>{const x=p[lang],h=`<article class="vz" style="--c:${(i<3?i:i+1)%4};--d:${i%3};--e:${i%2}" data-p="${p.id}"><div class="pz"><img class="vaso" src="assets/vaso-${p.id}.webp" alt="" width="720" height="744" draggable="false"></div><div class="tz"><h3>${x.n}</h3><p class="dt"><span>${ico.q}${x.q}</span><span>${ico.m}${x.m}</span></p><p class="d">${x.d}</p><div class="pr2"><span class="e">${cost(p)}</span><span class="b2">${buy(p)}</span></div></div></article>`;return h});
 jars.splice(3,0,`<div class="vz reg" style="--c:3"><div class="pz" aria-hidden="true"><div class="pq-w"><img src="assets/passo.webp" alt="" draggable="false"><img class="pa" src="assets/passo-ali.webp" alt="" draggable="false"><img class="pt2" src="assets/passo-testa.webp" alt="" draggable="false"></div></div><div class="tz"><p class="dice">${t().dice}</p></div></div>`);
 jars.push(`<div class="vz nt" style="--c:3" aria-hidden="true"><div class="pz"><div class="pila"><img src="assets/bugno.webp" alt="" draggable="false"></div></div></div>`);$('.scaf').innerHTML=jars.join('')}
function drawBees(){$('.alv').innerHTML=C.api.map((p,i)=>{const x=p[lang],R=Object.keys(p.img),r=razza[p.id];return`<article class="ap" data-p="${p.id}"><div class="qd" style="clip-path:url(#strappo-${i%3})">${R.map(k=>`<img src="assets/${p.img[k]}.webp" alt="" loading="lazy" draggable="false" data-r="${k}" style="opacity:${k===r?1:0}">`).join('')}</div><h3>${x.n}</h3><p class="d">${x.d}</p><div style="margin-top:auto">${R.length>1?`<div class="rz" role="group" aria-label="${t().razza}: ${x.n}">${R.map(k=>`<button data-rz="${k}" aria-pressed="${k===r}">${t().r[k]}</button>`).join('')}</div>`:`<p class="rz-v">${t().onlyC}</p>`}<p class="cs2">${p.consegna==='ritiro'?ico.casa:ico.c}${x.c}</p><div class="pr2"><span class="e">${cost(p)}</span><span class="b2">${buy(p)}</span></div></div></article>`}).join('')}
// aggiorna solo il pulsante toccato, senza perdere il fuoco
function sync(k){const p=part(k)[0],c=$(`[data-p="${p.id}"]`);if(!c||key(p)!==k)return;const b=$('.b2',c),a=document.activeElement,was=b.contains(a)?a.dataset.s||'in':null,i=$('input',b);if(i&&K[k]){i.value=K[k];return}b.innerHTML=buy(p);if(was)$(K[k]?'[data-s="1"]':'.ag',b).focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-add],[data-s],[data-rz]');if(!b)return;if(b.dataset.rz){const c=b.closest('.ap'),p=P[c.dataset.p];razza[p.id]=b.dataset.rz;$$('.rz button',c).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.qd img',c).forEach(i=>i.style.opacity=i.dataset.r===b.dataset.rz?1:0);$('.e',c).innerHTML=cost(p);$('.b2',c).innerHTML=buy(p);return}
 const k=b.dataset.k;if('add'in b.dataset){fly(b);put(k,1);toast(t().added(full(k)))}else{if(b.dataset.s==='1'&&!b.closest('.ord'))fly(b);put(k,(K[k]||0)+ +b.dataset.s)}});
document.addEventListener('change',e=>{if(e.target.matches('.qt input')){const k=e.target.dataset.k;put(k,parseInt(e.target.value)||0)}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.qt input')){e.preventDefault();e.target.blur()}});
// un'ape porta il vasetto nell'ordine
const cest=$('.cest');
function fly(b){const v=b.closest('.vz')&&$('.vaso',b.closest('.vz'));if(v){v.classList.remove('su');void v.offsetWidth;v.classList.add('su')}const bump=()=>{cest.classList.remove('pop2');void cest.offsetWidth;cest.classList.add('pop2')};if(paused||calm.matches)return;const a=b.getBoundingClientRect(),z=cest.getBoundingClientRect(),e=document.createElement('i');e.className='vola';e.innerHTML='<img src="assets/bee-wing.webp" alt=""><img src="assets/bee-body.webp" alt="">';document.body.append(e);const x0=a.left+a.width/2,y0=a.top-10,x1=z.left+z.width/2-17,y1=z.top+10,m=[],d=x1>=x0?1:-1;for(let i=0;i<=14;i++){const u=i/14,s=u*u*(3-2*u);m.push({transform:`translate(${x0+(x1-x0)*s+Math.sin(u*9)*22*(1-u)}px,${y0+(y1-y0)*s-Math.sin(u*Math.PI)*60}px) scaleX(${d}) rotate(${-14+u*20}deg)`,opacity:u>.95?0:1})}e.animate(m,{duration:950,easing:'linear'}).onfinish=()=>{e.remove();bump()}}

/* ---------- pannello ordine ---------- */
const ord=$('.ord'),form=$('.ord form');
const kinds=()=>{const k=Object.keys(K).map(part).map(x=>x[0]);return{miele:k.some(p=>!isApi(p)),api:k.some(isApi),ship:k.some(p=>p.consegna==='spedizione'),pick:k.some(p=>p.consegna==='ritiro'),acc:k.some(p=>p.consegna==='accordo'),f1:K.f1||0}};
const ship=()=>kinds().ship&&form.consegna.value==='spedizione';
function totals(){let v=0,open=false;for(const k in K){const u=unit(k);u==null?open=true:v+=u*K[k]}return{v,open}}
function drawCart(){const n=count(),y=t(),num=$('.num');num.textContent=n;num.hidden=!n;cest.setAttribute('aria-label',y.cartN(n));$('.vuoto').hidden=!!n;form.hidden=!n;if(!n)return;
 const a=document.activeElement,fk=a&&a.closest('.righe')?[a.dataset.k,a.dataset.s||'']:null;
 $('.righe').innerHTML=[...C.miele,...C.api].flatMap(p=>Object.keys(K).filter(k=>part(k)[0]===p)).map(k=>{const[p,r]=part(k),u=unit(k);return`<li><img class="th ${isApi(p)?'q':''}" src="assets/${isApi(p)?p.img[r]:'vaso-'+p.id}.webp" alt=""><div><b>${full(k)}</b><small>${u==null?y.rich:K[k]>1?`${K[k]} × ${eur(u)} = ${eur(u*K[k])}`:eur(u)}</small></div>${step(k,full(k))}</li>`}).join('');
 if(fk){const s=$(`.righe [data-k="${fk[0]}"]${fk[1]?`[data-s="${fk[1]}"]`:'input'}`);(s||$('.ord .nx')).focus({preventScroll:true})}
 const g=kinds(),{v,open}=totals();$('.tot').innerHTML=(v?`<p><span>${open?y.totP:y.tot}</span><b>${eur(v)}</b></p>`:'')+(open?`<span class="n">${y.conf}</span>`:'')+(ship()?`<span class="n">${y.spese}</span>`:'');
 $('.cons').hidden=!g.ship;$('.mese').hidden=!g.api;$('.ind').hidden=!ship();form.ind.required=ship();
 $('.avv').innerHTML=[g.pick&&y.aR,g.acc&&y.aA,g.f1>5&&g.f1<11&&y.aS].filter(Boolean).join('<br>')}
form.addEventListener('change',e=>{if(e.target.name==='consegna')drawCart()});
function testo(){const y=t(),g=kinds(),f=form,{v,open}=totals(),L=[y.mH,''];for(const p of[...C.miele,...C.api])for(const k in K)if(part(k)[0]===p){const u=unit(k);L.push(`- ${K[k]} × ${full(k)}${u==null?'':` (${eur(u*K[k])})`}`)}L.push('');if(v)L.push(`${open?y.totP:y.tot}: ${eur(v)}`);
 const c=[];if(g.ship)c.push(ship()?y.oC1:y.oC2);if(g.pick)c.push(y.aR);if(g.acc)c.push(y.aA);L.push(`${y.mC}: ${c.join('. ').replace(/\.\. /g,'. ')}`);if(g.api)L.push(`${y.mM}: ${f.mese.selectedOptions[0].textContent}`);
 L.push('',`${y.mN}: ${f.nome.value.trim()}`,`${y.mP}: ${f.tel.value.trim()}`);if(ship())L.push(`${y.mA}: ${f.ind.value.trim().replace(/\s*\n\s*/g,', ')}`);if(f.note.value.trim())L.push(`${y.mO2}: ${f.note.value.trim()}`);L.push('',y.mEnd);return L.join('\n')}
function valid(){const y=t(),bad=[];for(const[n,l]of[['nome',y.eN],['tel',y.eP],['ind',y.eA]]){const f=form[n],no=f.required&&!f.value.trim();f.toggleAttribute('aria-invalid',no);if(no){f.setAttribute('aria-invalid','true');bad.push([f,l])}}$('.err').textContent=bad.length?y.e+bad.map(b=>b[1]).join(', ')+'.':'';if(bad.length)bad[0][0].focus();return!bad.length}
form.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')&&e.target.value.trim()){e.target.removeAttribute('aria-invalid');if(!$('[aria-invalid]',form))$('.err').textContent=''}});
form.onsubmit=e=>{e.preventDefault();if(!valid())return;const a=document.createElement('a');a.href=`mailto:${C.mail}?subject=${encodeURIComponent(t().mO)}&body=${encodeURIComponent(testo().replace(/\n/g,'\r\n'))}`;a.click();toast(t().okM,5000)};
$('.cop').onclick=async()=>{if(!valid())return;const s=`${C.mail}\n\n${testo()}`;try{await navigator.clipboard.writeText(s);toast(t().okC)}catch(_){const x=document.createElement('textarea');x.value=s;x.style.cssText='position:fixed;opacity:0';form.append(x);x.select();let ok=false;try{ok=document.execCommand('copy')}catch(_){}x.remove();toast(ok?t().okC:t().noC)}};
cest.onclick=()=>{shut();drawCart();ord.showModal();$('.oi').scrollTop=0;$('.ord .nx').focus({preventScroll:true})};$('.ord .nx').onclick=()=>ord.close();ord.addEventListener('click',e=>{if(e.target===ord&&e.clientX<ord.getBoundingClientRect().left)ord.close()});let torna=cest;ord.addEventListener('close',()=>{torna.focus({preventScroll:true});torna=cest});
$('.vuoto .ag').onclick=()=>{torna=$('#miele');torna.tabIndex=-1;ord.close();go(torna)};
let tt;function toast(s,ms=2600){const e=$('.toast'),h=ord.open?ord:document.body;if(e.parentNode!==h)h.append(e);e.textContent=s;requestAnimationFrame(()=>e.classList.add('v'));clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('v'),ms)}

/* ---------- lingua, scena, comandi: stesse scelte della home ---------- */
const go=e=>e.scrollIntoView({behavior:calm.matches?'auto':'smooth',block:'start'});
function setLang(l){lang=l;store.set('lang',l);root.lang=l;$$('[data-t]').forEach(e=>{const s=t()[e.dataset.t];if(s!=null)e.textContent=s});$$('[data-ta]').forEach(e=>{const s=t().a[e.dataset.ta];if(s)e.setAttribute('aria-label',s)});$('.lg').textContent=l.toUpperCase();$('.pause span').textContent=t()[paused?'play':'pause'];$('.tx ol').innerHTML=t().steps.map(([a,b])=>`<li><b>${a}</b><p>${b}</p></li>`).join('');$('.inq>img').alt=t().view[0];$('.inq .night>img').alt=t().view[1];const m=form.mese,i=Math.max(0,m.selectedIndex);m.innerHTML=t().mesi.map(x=>`<option>${x}</option>`).join('');m.selectedIndex=i;document.title=l==='it'?'La bottega di Apicoltura Alpina':'The Apicoltura Alpina shop';drawShelves();drawBees();drawCart();drawDawn()}
$('.lg').onclick=()=>setLang(lang==='it'?'en':'it');
function drawDawn(){const n=root.dataset.scene==='night'?'day':'night',[a,b]=t().fD[n],e=$('.alba');e.textContent=a;e.setAttribute('aria-label',`${a}: ${b}`)}
let audio=null,vol=+(store.get('vol')??55);
function scene(s){root.dataset.scene=s;store.set('scene',s);$$('.switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===s));drawDawn();if(audio)audio.mood(s);if(paused)move(0,.016)}
$$('.switch button').forEach(b=>b.onclick=()=>scene(b.dataset.set));$('.alba').onclick=()=>scene(root.dataset.scene==='night'?'day':'night');
const pop=$('.pop');function shut(){pop.hidden=true;$('.set').setAttribute('aria-expanded',false)}
$('.set').onclick=()=>{const o=pop.hidden;pop.hidden=!o;$('.set').setAttribute('aria-expanded',o)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!ord.open&&!pop.hidden){shut();$('.set').focus()}});addEventListener('pointerdown',e=>{if(!e.target.closest('.ui'))shut()});
$('.snd').onclick=()=>{try{audio??=creaAudio({scena:()=>root.dataset.scene,ferma:()=>paused,volume:()=>vol,acqua:()=>Math.max(0,Math.min(1,(innerHeight-$('.sb').getBoundingClientRect().top)*1.6/innerHeight))*.24})}catch(_){return}const v=!audio.on,b=$('.snd');audio.mood(root.dataset.scene);b.setAttribute('aria-pressed',v);audio.toggle(v).catch(()=>{audio.toggle(false);b.setAttribute('aria-pressed',false)})};
const range=$('#vol');function setVol(v){vol=Math.max(0,Math.min(100,v));range.value=vol;range.style.setProperty('--f',vol+'%');$('.pop output').textContent=vol+'%';store.set('vol',vol);if(audio)audio.lvl()}
range.oninput=()=>setVol(+range.value);$$('[data-v]').forEach(b=>b.onclick=()=>setVol(vol+ +b.dataset.v));
function setPause(p){paused=p;root.classList.toggle('paused',p);$('.pause').setAttribute('aria-pressed',p);$('.pause span').textContent=t()[p?'play':'pause']}$('.pause').onclick=()=>setPause(!paused);
const onS=()=>root.classList.toggle('past',scrollY>innerHeight*.45);addEventListener('scroll',onS,{passive:true});
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();const x=$(a.getAttribute('href'));x.tabIndex=-1;go(x);x.focus({preventScroll:true});history.replaceState(null,'',a.getAttribute('href'))});

/* ---------- api fra gli scaffali e nel sottobosco, lucciole di notte ---------- */
const mk=(host,n,c)=>Array.from({length:n},()=>{const e=document.createElement('i');e.className=c;if(c==='bee')e.innerHTML='<img src="assets/bee-wing.webp" alt=""><img src="assets/bee-body.webp" alt="">';host.append(e);return{e,host,x:Math.random(),y:Math.random(),p:rnd(0,9),s:rnd(.6,1.1),dir:1}});
const bees=$$('.cb').flatMap(h=>mk(h,h.dataset.w?9:9,'bee')),flies=$$('.glow').flatMap(h=>mk(h,16,'fly')),vis=new Map();
const io=new IntersectionObserver(es=>es.forEach(e=>{vis.set(e.target,e.isIntersecting);e.target.classList.toggle('off',!e.isIntersecting)}),{rootMargin:'80px'});$$('.vt,.rg2,.come,.foot').forEach(s=>io.observe(s));
// di giorno le api restano all'altezza dei vasetti, non sopra i testi
let bande=[];const misura=()=>{const y=$('.vt').getBoundingClientRect().top;bande=[...new Map($$('.pz').filter(e=>e.offsetWidth).map(e=>{const r=e.getBoundingClientRect();return[Math.round(r.top),[r.top-y,r.height]]})).values()]};new ResizeObserver(()=>{misura();if(paused)move(0,.016)}).observe($('.scaf'));
function move(s,dt){const night=root.dataset.scene==='night',size=new Map(),wh=h=>size.get(h)||(size.set(h,[h.clientWidth,h.clientHeight]),size.get(h));
 for(const b of night?flies:bees){if(vis.get(b.host.closest('section,footer'))===false)continue;const[w,h]=wh(b.host),k=b.s;
  if(night){b.e.style.transform=`translate(${(b.x+Math.sin(s*.11*k+b.p)*.05)*w}px,${(.05+b.y*.9+Math.sin(s*.19*k+b.p*2)*.02)*h}px) scale(${k})`;b.e.style.opacity=(.5+.5*Math.sin(s*1.3*k+b.p*3)).toFixed(2);continue}
  const X=(b.x+Math.sin(s*.13*k+b.p)*.09)*w+Math.sin(s*1.2+b.p)*13,B=b.host.dataset.w||!bande.length?[h*.12,h*.76]:bande[bees.indexOf(b)%bande.length],Y=B[0]+(b.y*.82+Math.sin(s*.17*k+b.p*2)*.08)*B[1]+Math.cos(s*1.6+b.p)*9,v=X-(b.lx??X);b.lx=X;if(Math.abs(v)>.12)b.dir=v>0?1:-1;b.e.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) translate(-50%,-50%) scaleX(${b.dir}) rotate(${(Math.sin(s*1.6+b.p)*8).toFixed(1)}deg)`}
 if(!night)for(const f of flies)if(f.e.style.opacity!=='0')f.e.style.opacity=0}
let last=0;function loop(ms){const s=ms/1000,dt=Math.min(.05,s-last);last=s;if(!paused&&!document.hidden&&!ord.open)move(s,dt);requestAnimationFrame(loop)}

/* ---------- avvio: chi arriva dalle porte della home le vede riaprirsi ---------- */
const wantH=location.hash;setLang(lang);setVol(vol);scene(root.dataset.scene);if(calm.matches)setPause(true);onS();move(0,.016);requestAnimationFrame(loop);
if(/^#(miele|regine|come)$/.test(wantH))$(wantH).scrollIntoView({behavior:'instant'});
if(root.classList.contains('porte')){try{sessionStorage.removeItem('regina-porte')}catch(_){}const d=$('.doors');d.hidden=false;$$('i',d).forEach(i=>i.style.transition='none');d.classList.add('shut');void d.offsetWidth;root.classList.remove('porte');$$('i',d).forEach(i=>i.style.transition='');const end=()=>d.hidden=true;if(calm.matches)end();else setTimeout(()=>{d.classList.remove('shut');setTimeout(end,860)},320)}
}
