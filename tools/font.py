# Font per titoli: parte da Anton (licenza OFL), lo allarga e svasa le aste.
import sys,math
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools import subset
src,dst=sys.argv[1:3]
f=TTFont(src); 
opt=subset.Options(); opt.layout_features=['kern']; s=subset.Subsetter(opt)
s.populate(text="ABCDEFGHIJKLMNOPQRSTUVWXYZÀÈÉÌÒÙ0123456789 .,'’!?-&·/"); s.subset(f)
gs=f.getGlyphSet(); cap=f['OS/2'].sCapHeight; SX=1.36; K=.046
glyf=f['glyf']; out={}
def bow(a,b,pen):
    dx,dy=b[0]-a[0],b[1]-a[1]; n=math.hypot(dx,dy)
    if abs(dy)>.2*cap and abs(dy)>1.2*abs(dx):      # asta: si stringe al centro
        d=K*n*(1 if n>.5*cap else .8); nx,ny=dy/n*d,-dx/n*d
        p1=(a[0]+dx*.22+nx,a[1]+dy*.22); p2=(a[0]+dx*.78+nx,a[1]+dy*.78)
        pen.curveTo(p1,p2,b)
    else: pen.lineTo(b)
for name in f.getGlyphOrder():
    r=DecomposingRecordingPen(gs); gs[name].draw(r)
    tp=TTGlyphPen(None); pen=Cu2QuPen(tp,1.0); sc=lambda p:(p[0]*SX,p[1]); cur=st=None
    for op,a in r.value:
        a=[sc(p) if p else p for p in a]
        if op=='moveTo': pen.moveTo(a[0]); cur=st=a[0]
        elif op=='lineTo': bow(cur,a[0],pen); cur=a[0]
        elif op=='qCurveTo': pen.qCurveTo(*a); cur=a[-1]
        elif op=='curveTo': pen.curveTo(*a); cur=a[-1]
        elif op in('closePath','endPath'):
            if cur!=st: bow(cur,st,pen)
            pen.closePath()
    out[name]=tp.glyph()
for n,g in out.items():
    glyf[n]=g; w,l=f['hmtx'][n]; g.recalcBounds(glyf); f['hmtx'][n]=(round(w*SX+cap*.03),getattr(g,'xMin',0) if g.numberOfContours else 0)
for t in('fpgm','prep','cvt ','hdmx','LTSH','VDMX','gasp'):
    if t in f: del f[t]
for r in f['name'].names:
    if r.nameID in(1,3,4,6,16): r.string='Regina Display' if r.nameID!=6 else 'ReginaDisplay-Regular'
f.flavor='woff2'; f.save(dst); print('font ok',len(f.getGlyphOrder()))
