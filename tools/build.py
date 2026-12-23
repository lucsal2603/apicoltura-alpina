# Genera index.html: posizioni dei livelli -> HTML statico
P={"monti":(0,350,1672,470),"land":(0,0,1672,941),"apiary":(60,370,560,340),"bough-left":(-60,-60,780,620),"bough-top":(560,-80,420,330),"bough-right":(1140,-40,560,640),"hive":(370,272,200,240),"front":(0,480,1672,461),
"q-wing-b":(1420,190,270,360),"q-wing-f":(1430,330,250,270),"q-abdomen":(910,470,640,440),"q-body":(1270,430,340,430),"q-head":(1160,205,350,390),"q-head-sleep":(1160,205,350,390),"q-lids":(1160,205,350,390),"q-antennae":(1130,190,280,220)}
def im(n,c="",f=None,lazy=False):
    x,y,w,h=P[n]; return f'<img class="p {c}" src="assets/{f or n}.webp" alt="" draggable="false" style="--x:{x};--y:{y};--w:{w};--h:{h}"{" loading=lazy" if lazy else ""}>'
def dn(n,c=""): return im(n,c+" day")+im(n,c+" night",n+"-n")
queen=lambda menu=False: '<div class="q-wings">'+im("q-wing-b","wb")+im("q-wing-f","wf")+'</div>'+im("q-abdomen","abd")+im("q-body")+'<div class="q-head">'+im("q-head","" if menu else "day")+("" if menu else im("q-head-sleep","night")+im("q-lids","lids day"))+im("q-antennae","ant")+'</div>'
def card(n,k):
    q=lambda f,c: f'<img class="{c} day" src="assets/{f}.webp" alt="" draggable="false" decoding="sync"><img class="{c} night" src="assets/{f}-n.webp" alt="" draggable="false" loading="lazy" decoding="async">'
    icon={"bosco":'<path class="f" d="M12 1.500 6.800 8.300h2.300L5 13.800h2.700L3 20h7.600v3h2.800v-3H21l-4.700-6.200H19l-4.100-5.500h2.300Z"/>',"brughiera":'<path d="M1.500 20.500 9 6l4.200 7.600L16 9.500l6.500 11ZM6.300 11.300l2 1.500 1.700-1.800 1.700 1.200"/>',"lago":'<path d="M2 7.500c2.500-2.700 4.200-2.700 6.700 0s4.200 2.700 6.700 0 4.200-2.700 6.600 0M2 13c2.500-2.700 4.200-2.700 6.700 0s4.200 2.700 6.700 0 4.200-2.700 6.600 0M2 18.500c2.500-2.700 4.200-2.700 6.700 0s4.200 2.700 6.700 0 4.200-2.700 6.600 0"/>'}[n]
    return f'''<article class="card" data-card="{k}"><a href="#arnia-{n}">
      <span class="vis" style="clip-path:url(#strappo-{k})" role="img" data-c="alt"><span class="scn">{q("arnia-"+n,"art")}{q("arnia-"+n+"-f","art af")}<span class="cb" aria-hidden="true"></span></span></span>
      <h3 data-c="t"></h3>
      <span class="det"><span class="fact"><svg viewBox="0 0 24 24"><path d="M6.500 3h11v3h-11ZM7 6c-2 1.500-3 3-3 5v7c0 2 1 3 3 3h10c2 0 3-1 3-3v-7c0-2-1-3.500-3-5"/><path class="f" d="m12 10 3 1.700v3.500L12 17l-3-1.800v-3.500Z"/></svg><span data-c="n"></span></span><span class="fact where"><svg viewBox="0 0 24 24">{icon}</svg><span data-c="w"></span></span><span class="go"><svg viewBox="0 0 40 32"><path d="M3 16h32M24 4l12 12-12 12"/></svg></span></span></a></article>'''
def im2(n,c,x,y,w,h): return f'<img class="p {c}" src="assets/{n}.webp" alt="" draggable="false" style="--x:{x};--y:{y};--w:{w};--h:{h}">'
def poi(i,c): return f'<button class="poi {c}" data-poi="{i}" aria-haspopup="dialog"><i>•••</i><span></span></button>'
POND=f'''<div class="scene">
      <img class="wtr day" src="assets/stagno.webp" alt="" draggable="false"><img class="wtr night" src="assets/stagno-n.webp" alt="" draggable="false" loading="lazy">
      <canvas class="gl" aria-hidden="true"></canvas>
      <div class="pg tads" aria-hidden="true"><canvas></canvas></div>
      <div class="pg isola" data-focus="2">{im2("bugno","",0,0,380,470)}{poi(2,"")}</div>
      <div class="pg pr">{im2("ninfee","",0,0,640,560)}<div class="rg" data-focus="1"><i class="ombra"></i><img src="assets/passo.webp" alt="" draggable="false"><img class="pa" src="assets/passo-ali.webp" alt="" draggable="false"><img class="pt2" src="assets/passo-testa.webp" alt="" draggable="false">{poi(1,"")}</div></div>
      <div class="pg fl" aria-hidden="true"><img class="a1" src="assets/foglia-1.webp" alt=""><img class="a2" src="assets/foglia-2.webp" alt=""><img class="a3" src="assets/foglia-3.webp" alt=""></div>
      <div class="pg pl">{im2("sponda","",0,0,900,760)}<div class="acq" data-focus="0">{im2("acq-corpo","",0,0,300,230)}{im2("acq-ali","wa",0,0,300,230)}{im2("acq-testa","hd",0,0,310,230)}{poi(0,"")}</div><span class="cb" data-w="900" aria-hidden="true"></span></div>
      <div class="pg pt"><div class="tree">{im2("ramo-autunno","",0,-20,840,520)}</div></div>
      <div class="pg cs">{im2("canne-s","",0,0,420,1000)}</div>
      <div class="pg cd"><div class="blade">{im2("canne-d","",0,0,520,1000)}</div></div>
      <div class="pg lib" aria-hidden="true">{im2("lib-giu","wlo",0,0,340,320)}{im2("lib-su","wup",0,-40,340,320)}{im2("lib-corpo","",0,0,340,320)}</div>
    </div>'''
t=open('tools/template.html').read().replace("{{POND}}",POND).replace("{{CARDS}}","\n    ".join(card(n,k) for k,n in enumerate(["bosco","brughiera","lago"])))
for k,v in {"MONTI":dn("monti"),"LAND":dn("land")+dn("apiary","tap-apiary"),"FRONT2":dn("front"),"BL":'<div class="sway s1">'+dn("bough-left")+'</div><div class="hive-swing">'+dn("hive")+'</div>',"BT":'<div class="sway s2">'+dn("bough-top")+'</div>',"BR":'<div class="sway s3">'+dn("bough-right")+'</div>',"QUEEN":queen(),"MQUEEN":queen(True),"FRONT":dn("front"),"MBOUGH":im("bough-left")}.items(): t=t.replace("{{"+k+"}}",v)
open('index.html','w').write(t)

# bottega: riusa comandi e fondo pagina della home
import re
m=open('tools/template.html').read();q=open('tools/bottega.html').read()
ui=m[m.index('<div class="ui">'):m.index('<section class="adv"')]
ui=re.sub(r'<button class="chip menu-btn".*?</button>','<button class="chip cest" aria-haspopup="dialog"><svg viewBox="0 0 24 24"><path d="M3.500 9.500h17l-2 11h-13ZM7.500 9.500 11 3M16.500 9.500 13 3M9.500 13v4M14.500 13v4"/></svg><span data-t="cart">Ordine</span><b class="num" hidden>0</b></button>',ui,flags=re.S)
ui=re.sub(r' *<button class="badge".*?</button>\n','',ui,flags=re.S)
ft=m[m.index('<footer class="foot"'):m.index('</footer>')+9]
nav=q[q.index('<!--NAV-->')+10:q.index('<!--/NAV-->')]
ft=re.sub(r'<nav .*?</nav>',lambda _:nav,ft,flags=re.S)
q=q[:q.index('<!--NAV-->')]+q[q.index('<!--/NAV-->')+11:]
st=m[m.index('<svg width="0" height="0" class="defs"'):];st=st[:st.index('</svg>')+6]
eg=re.search(r'<svg class="eg v".*?</svg>',m,re.S)[0]
for k,v in {'UI':ui,'FOOT':ft,'STRAPPI':st,'EG':eg}.items():
    assert '{{'+k+'}}' in q,k;q=q.replace('{{'+k+'}}',v.strip())
open('bottega.html','w').write(q)
