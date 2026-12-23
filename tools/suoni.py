# Prepara i suoni: python3 suoni.py <cartella con gli mp3 originali di Freesound, nome = id>
# Tutte registrazioni CC0. I tappeti si ripetono senza stacco: la coda e' fusa con l'inizio e il file prosegue 0,4 s oltre il giro.
import numpy as np,subprocess,sys,os,base64
D=sys.argv[1];O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../suoni');SR=44100
os.makedirs(O,exist_ok=True)
def load(i,a,n,f='',ch=2):
    r=subprocess.run(['ffmpeg','-loglevel','quiet','-i',f'{D}/{i}.mp3','-af',f'atrim={a}:{a+n},asetpts=PTS-STARTPTS'+(','+f if f else ''),'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,ch).astype(np.float64)
def save(n,x,q=5):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac',str(x.shape[1]),'-i','-','-c:a','libmp3lame','-q:a',str(q),'-map_metadata','-1',f'{O}/{n}.mp3'],input=x.astype(np.float32).tobytes(),check=True)
db=lambda v:20*np.log10(v+1e-9);rms=lambda x:np.sqrt((x**2).mean())
def calm(x,lim):  # doma i picchi con un guadagno lento, senza schiacciare
    h=SR//50;n=len(x)//h;p=np.abs(x[:n*h]).reshape(n,h,-1).max((1,2));w=np.ones(9)/9;p=np.array([p[max(0,k-6):k+7].max() for k in range(n)]);g=np.convolve(np.minimum(1,(lim/np.maximum(p,1e-6))**.8),w,'same');g[:5]=g[5];g[-5:]=g[-6];return x*np.interp(np.arange(len(x)),np.arange(n)*h+h/2,g)[:,None]
def bed(n,i,a,L,F,f,level,q=5,top=15):
    x=load(i,a,L+F,f);l,m=int(L*SR),int(F*SR);x=x[:l+m];x*=10**(level/20)/rms(x);x=calm(x,10**((level+top)/20));x*=10**(level/20)/rms(x);t=np.linspace(0,1,m)[:,None];y=x[:l].copy();y[:m]=x[:m]*np.sin(t*np.pi/2)+x[l:l+m]*np.cos(t*np.pi/2);save(n,np.vstack([y,y[:int(.4*SR)]]),q);print(n,L,'s livello',round(db(rms(y)),1),'picco',round(db(abs(y).max()),1),'salto alla giunta',round(float(abs(y[0]-y[-1]).max()),4))
def one(n,i,a,L,fi,fo,f='',peak=-6,ch=1):
    x=load(i,a,L,f,ch);x*=10**(peak/20)/abs(x).max();k=len(x);e=np.ones(k);a1,b1=int(fi*SR),int(fo*SR);e[:a1]=np.sin(np.linspace(0,np.pi/2,a1))**2;e[-b1:]*=np.cos(np.linspace(0,np.pi/2,b1))**2;save(n,x*e[:,None],4);print(n,L,'s livello',round(db(rms(x*e[:,None])),1))
SOFT='highpass=f=%d,equalizer=f=5500:t=q:w=.8:g=-3,lowpass=f=%d:p=1'
bed('s-giorno','632620',97,29,3,SOFT%(170,8000)+',treble=g=-5:f=4600:w=.7',-26,5,10)
bed('s-notte','719558',2.1,6.6,1.2,'highpass=f=300,bass=g=-16:f=1300:w=.6,equalizer=f=7400:t=q:w=1:g=-6,lowpass=f=8500:p=1',-33)
bed('s-acqua','853672',2,25,3,'highpass=f=200,lowpass=f=2600:p=1,treble=g=-6:f=3500:w=.7',-28)
for k,(a,L) in enumerate([(19.4,1.35),(22.72,1.25),(31.0,1.62),(34.3,1.6)]):one(f's-ape-{k+1}','588533',a,L,.45,.55,'highpass=f=110,lowpass=f=4200:p=1')
one('s-sciame','546934',18,4.6,.5,2.6,'highpass=f=120,lowpass=f=2600')
for k,(a,L) in enumerate([(1.0,1.5),(5.3,3.3),(29,2.3)]):one(f's-gufo-{k+1}','745208',{0:.1,1:5.4,2:16.7}[k],{0:1.5,1:2.6,2:2.0}[k],.12,.5,'highpass=f=300,lowpass=f=2400')
one('s-fronde','840568',.5,1.65,.06,.5,'highpass=f=160,lowpass=f=8000:p=1,acompressor=threshold=.03:ratio=5:attack=1:release=60',-9)
for k,(i,a) in enumerate([('792932',.13),('792927',.095),('792924',0)]):one(f's-goccia-{k+1}',i,a,[.23,.3,.42][k],.004,.12,'highpass=f=120,lowpass=f=7000:p=1')
one('s-porta','367221',.78,2.1,.006,.9,'highpass=f=45,lowpass=f=5000:p=1',-4)
# tutto in un file solo, caricato al primo tocco sull'altoparlante: funziona anche aprendo index.html dal disco
N=sorted(f[:-4] for f in os.listdir(O) if f.startswith('s-') and f.endswith('.mp3'));open(f'{O}/../suoni.js','w').write('window.SUONI={'+','.join(f'"{n[2:]}":"'+base64.b64encode(open(f'{O}/{n}.mp3','rb').read()).decode()+'"' for n in N)+'};\n');print(len(N),'file',sum(os.path.getsize(f'{O}/{n}.mp3') for n in N)//1024,'KB')
