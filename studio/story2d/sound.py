import numpy as np,json
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
SR=48000;tl=json.load(open('timeline.json'));TOT=tl['total'];N=int(TOT*SR)+SR;SH=tl['shots'];SG={s['k']:s for s in tl['segs']}
rng=np.random.default_rng(7)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f):return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def t_(d):return np.arange(int(d*SR))/SR
def add(buf,x,at,g=1.0,pan=0.0):
    i=int(at*SR);x=x[:max(0,len(buf)-i)];l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4);buf[i:i+len(x),0]+=x*g*l;buf[i:i+len(x),1]+=x*g*r
def env(n,a,r):e=np.ones(n);na=max(1,int(a*SR));nr=max(1,int(r*SR));e[:na]=np.linspace(0,1,na);e[-nr:]*=np.linspace(1,0,nr);return e
sfx=np.zeros((N,2));mus=np.zeros((N,2))
# --- ambience: desert wind, storm b4-b6
inten={'b1':.25,'b2':.15,'b3':.2,'b4':.7,'b5':1,'b6':.6,'b7':.2,'b8':.15,'b9':.1,'b10':0,'b11':.15,'b12':.2,'b13':.1}
curve=np.zeros(N)
for s_ in tl['segs']:
    a,b=int(s_['s0']*SR),int(s_['s1']*SR);curve[a:b]=inten[s_['k']]
curve[int(SH['b6'][1]*SR):int(SG['b6']['s1']*SR)]=.12
k=int(.6*SR);curve=np.convolve(curve,np.ones(k)/k,'same')
n=rng.standard_normal(N);roar=lp(n,700)*.6+bp(n,300,3500)*.35*np.clip(curve*1.4,0,1)
gust=1+.4*np.sin(np.arange(N)/SR*2*np.pi*.29)+.2*np.sin(np.arange(N)/SR*2*np.pi*1.1)
w=roar*curve*gust*0.4;sfx[:,0]+=w;sfx[:,1]+=np.roll(w,300)
def boom(d=1.5,f=60):t=t_(d);return (np.sin(2*np.pi*f*t*np.exp(-t*2))*np.exp(-t*3)+lp(rng.standard_normal(len(t)),400)*np.exp(-t*6)*.8)
def whoosh(d=.45):t=t_(d);x=bp(rng.standard_normal(len(t)),500,4000)*np.sin(np.pi*t/d)**2;return x
def thud(d=.5):t=t_(d);return np.sin(2*np.pi*70*t)*np.exp(-t*12)+lp(rng.standard_normal(len(t)),300)*np.exp(-t*20)*.5
def tick(d=.06):t=t_(d);return np.sin(2*np.pi*1800*t)*np.exp(-t*80)
def flaps(d,rate=14):t=t_(d);return bp(rng.standard_normal(len(t)),250,1800)*(np.abs(np.sin(np.pi*rate*t))**6)
def drip():t=t_(.35);f=1400*np.exp(-t*6)+600;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*14)
def scratch(d):t=t_(d);return hp(rng.standard_normal(len(t)),2500)*(.5+.5*np.abs(np.sin(2*np.pi*3.3*t)))*.6
for k,v in SH.items():
    for x in v[1:]:add(sfx,whoosh(),x-.25,.16,rng.uniform(-.6,.6))
add(sfx,boom(2.0,50),0.35,.8)                         # hook hit
add(sfx,flaps(1.0),SH['b1'][2]-.1,.5,.2)              # bat
add(sfx,boom(1.6,45),SH['b4'][1],.6)                  # storm arrives
add(sfx,boom(1.2,80),SH['b4'][2],.5)
# plane drone b7: doppler pass then fade
p0=SG['b7']['vo'];d=SG['b7']['s1']-p0+.5;t=t_(d);f=110*(1+.06*np.tanh((d*.35-t)*1.5));drone=(np.sin(2*np.pi*np.cumsum(f)/SR)+.4*np.sin(4*np.pi*np.cumsum(f)/SR)+lp(rng.standard_normal(len(t)),500)*.6)*np.sin(np.pi*np.clip(t/d,0,1))**1.5
add(sfx,drone,p0,.45,-.6);add(sfx,np.roll(drone,2000),p0,.25,.6)
for i in range(5):                                    # heartbeat b8
    t0=SG['b8']['vo']+i*.8;add(sfx,thud(.25)*.8,t0,.45);add(sfx,thud(.25)*.6,t0+.22,.3)
add(sfx,flaps(2.5,9),SH['b9'][1]+.3,.25,-.3)          # bats in the dark
add(sfx,flaps(.6,22),SG['b10']['vo'],.7);add(sfx,boom(.9,90),SG['b10']['vo'],.6)
add(sfx,thud(.6),SH['b10'][1],.5)
add(sfx,scratch(2.6),SG['b11']['vo'],.18,.3)          # charcoal
for i in range(3):add(sfx,drip(),SH['b12'][1]+.2+i*.55,.35,rng.uniform(-.4,.4))
add(sfx,boom(2.4,48),SH['b13'][1],.5)
for k in ['b4','b5','b6','b7','b8']:
    for x in SH[k]:add(sfx,tick(),x,.22)
# --- music: dark pulse in D minor, 96 bpm
bpm=96;beat=60/bpm
def pad(f,d,a=.05):t=t_(d);x=sum(np.sin(2*np.pi*f*m*t+m)*(.5**i) for i,m in enumerate([1,2,3,1.498]));return x*env(len(t),1.2,1.5)*a
def pluck(f,d=.6):t=t_(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*np.exp(-t*7)
D=73.42;chords={'Dm':[D,D*1.189,D*1.498],'Bb':[D*.794,D,D*1.189],'F':[D*1.335,D*1.682,D*2.0],'C':[D*1.122,D*1.414,D*1.682],'D':[D,D*1.26,D*1.498]}
prog=['Dm','Bb','F','C']
t0=0.0;bar=beat*4;i=0
end_tension=SG['b12']['s0']
while t0<TOT-1:
    if SG['b8']['s0']-.3<t0<SG['b8']['s1']-bar*0.2: t0+=bar;i+=1;continue  # silence around «мёртв»
    ch=prog[i%4] if t0<end_tension else (['D','Bb','F','D'][i%4]);
    for f in chords[ch]:add(mus,pad(f*2,bar+1.2,.035),t0,1,0)
    add(mus,pad(chords[ch][0]/2,bar+1.0,.05),t0,1)
    if t0<end_tension:
        for b in range(8):add(mus,pluck(chords[ch][b%3]*4,.35)*.05,t0+b*beat/2,1,(-.4 if b%2 else .4))
    t0+=bar;i+=1
mus[-int(3*SR):]*=np.linspace(1,0,int(3*SR))[:,None]
wavfile.write('sfx.wav',SR,(sfx/np.abs(sfx).max()*0.8).astype(np.float32));wavfile.write('music.wav',SR,(mus/np.abs(mus).max()*0.8).astype(np.float32));print('ok',TOT)
