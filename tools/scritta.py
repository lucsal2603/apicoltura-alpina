# Scritta gigante del fondo: lettere del font -> tracciato 0..1 per il clipPath. Uso: python3 scritta.py ALPINA
import sys,re
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
f=TTFont('../assets/regina-display.woff2');gs=f.getGlyphSet();cm=f.getBestCmap();x=0;pos=[]
for c in sys.argv[1]:pos.append((cm[ord(c)],x));x+=f['hmtx'][cm[ord(c)]][0]*1.0
def run(p,t):
    for n,dx in pos:gs[n].draw(TransformPen(p,(t[0],0,0,t[3],t[0]*dx+t[4],t[5])))
b=BoundsPen(gs);run(b,(1,0,0,1,0,0));x0,y0,x1,y1=b.bounds;print('rapporto',(x1-x0)/(y1-y0),file=sys.stderr)
p=SVGPathPen(gs,ntos=lambda v:('%.4f'%v).rstrip('0').rstrip('.').replace('0.','.',1) if abs(v)<1 else '%g'%round(v,4))
sx,sy=1/(x1-x0),1/(y1-y0);run(p,(sx,0,0,-sy,-x0*sx,y1*sy));d=p.getCommands()
t=open('template.html').read();t,n=re.subn(r'(<clipPath id="scritta"[^>]*><path d=")[^"]*',lambda m:m[1]+d,t);assert n==1;open('template.html','w').write(t);print(len(d),'caratteri',file=sys.stderr)
