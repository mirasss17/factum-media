import numpy as np, wave
SR=44100
class Mix:
    def __init__(s,D,seed=1): s.D=D;s.N=int(SR*D);s.out=np.zeros((s.N,2));s.rng=np.random.default_rng(seed)
    def add(s,sig,at,g=1.0,pan=0.0):
        i=int(at*SR); n=min(len(sig),s.N-i)
        if n<=0 or i<0: return
        s.out[i:i+n,0]+=sig[:n]*g*(1-pan*0.5); s.out[i:i+n,1]+=sig[:n]*g*(1+pan*0.5)
    def save(s,path,fade=0.4):
        fo=int(fade*SR); s.out[-fo:]*=np.linspace(1,0,fo)[:,None]; o=s.out/(np.max(np.abs(s.out))*1.05)
        w=wave.open(path,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*32767).astype('<i2').tobytes());w.close()
def T(d): return np.arange(int(d*SR))/SR
def kick(): tt=T(0.35); return np.sin(2*np.pi*(48+80*np.exp(-tt*30))*tt)*np.exp(-tt*9)
def thud(d=0.8): tt=T(d); return np.sin(2*np.pi*(40+70*np.exp(-tt*18))*tt)*np.exp(-tt*4)
def tick(f=1800,d=0.05): tt=T(d); return np.sin(2*np.pi*f*tt)*np.exp(-tt*80)
def chord(fs,d=1.0,dec=3): tt=T(d); return sum(np.sin(2*np.pi*f*tt) for f in fs)*np.exp(-tt*dec)/len(fs)
def pluck(f,d=0.35): tt=T(d); return (np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*2*f*tt)+0.25*np.sin(2*np.pi*3*f*tt))*np.exp(-tt*9)
def pop(f=880): tt=T(0.18); return np.sin(2*np.pi*(f+f*0.6*np.exp(-tt*40))*tt)*np.exp(-tt*22)
def whoosh(rng,d=0.4): tt=T(d); n=np.convolve(rng.standard_normal(len(tt)),np.ones(15)/15,'same'); return n*np.sin(np.pi*tt/d)**2
def hat(rng): h=rng.standard_normal(int(0.05*SR)); h=h-np.convolve(h,np.ones(8)/8,'same'); return h*np.exp(-T(0.05)*80)
def riser(d=1.5): tt=T(d); return np.sin(2*np.pi*(150*tt+250*tt**2))*(tt/d)**2
def beat(m,start,end,bpm,g=0.35,prog=None,arp=True):
    b=60/bpm; t=start; i=0
    prog=prog or [[220,261.6,329.6],[174.6,220,261.6],[130.8,196,261.6],[196,246.9,293.7]]
    while t<end:
        if i%4==0: m.add(kick(),t,g)
        if i%4==2: m.add(hat(m.rng),t,g*0.4,0.3)
        if i%8==4: n=m.rng.standard_normal(int(0.15*SR)); m.add(np.convolve(n,np.ones(4)/4,'same')*np.exp(-T(0.15)*25),t,g*0.35)
        bar=int((t-start)/(4*b))%len(prog)
        if arp: m.add(pluck(prog[bar][i%3]*2,0.3),t,g*0.18,0.4*np.sin(i))
        if i%16==0: tt=T(4*b); m.add(sum(np.sin(2*np.pi*f*tt) for f in prog[bar])*np.minimum(1,tt/0.3)*np.exp(-tt*0.6)/3,t,g*0.25)
        t+=b/4; i+=1
