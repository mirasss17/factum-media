import numpy as np, wave, json
J=json.load(open('ev.json')); D=J['DUR']; EV=J['EV']
SR=44100; N=int(SR*D); out=np.zeros((N,2)); rng=np.random.default_rng(11)
def T(d): return np.arange(int(d*SR))/SR
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0 or i<0: return
    out[i:i+n,0]+=sig[:n]*g*(1-pan*0.5); out[i:i+n,1]+=sig[:n]*g*(1+pan*0.5)
PAY=[e['t'] for e in EV if e['k']=='pay'][0]
DR=[e['t'] for e in EV if e['k']=='drain']
RESET=[e['t'] for e in EV if e['k']=='reset'][0]
CTA=[e['t'] for e in EV if e['k']=='cta'][0]
bpm=104; b=60/bpm
# tactical beat: kick 4/4, hats 8ths, bass pulse in A minor (A, F, C, G roots... dark: A A F E)
roots_min=[55.0,55.0,43.65,41.2]; roots_maj=[65.4,98.0,87.3,98.0]
t=0.0;i=0
while t<D-0.2:
    inpay = PAY<=t<DR[0]-0.05
    indrain = DR[0]-0.05<=t<RESET
    bar=int(i//8)
    r=(roots_maj if inpay else roots_min)[bar%4]
    if not indrain:
        if i%2==0:
            tt=T(0.35); add(np.sin(2*np.pi*(42+90*np.exp(-tt*30))*tt)*np.exp(-tt*9),t,0.55)
        h=rng.standard_normal(int(0.04*SR)); h=h-np.convolve(h,np.ones(6)/6,'same'); add(h*np.exp(-T(0.04)*90),t,0.07 if i%2 else 0.04,0.3)
        if i%4==2:
            n=rng.standard_normal(int(0.18*SR)); add(np.convolve(n,np.ones(5)/5,'same')*np.exp(-T(0.18)*22),t,0.16)
        # bass pulse 8ths, saw-ish filtered
        tt=T(b/2*0.9); s=sum(np.sin(2*np.pi*r*k*tt)/k for k in range(1,6))
        add(s*np.exp(-tt*6)*0.22,t)
    t+=b/2;i+=1
# drone pad (minor) until pay, major during pay, minor after
def pad(st,en,fr,g):
    tt=T(en-st); s=sum(np.sin(2*np.pi*f*tt+0.4*np.sin(2*np.pi*0.3*tt)) for f in fr)
    e=np.minimum(1,tt/0.4)*np.minimum(1,(en-st-tt)/0.3); add(s*e*g,st)
pad(0,PAY,[110,130.8,164.8],0.025); pad(PAY,DR[0],[130.8,164.8,196,261.6],0.035); pad(RESET,D,[110,130.8,164.8,207.7],0.03)
def blip(at,f0,f1,d,g,shape='sin'):
    tt=T(d); f=f0+(f1-f0)*(tt/d); ph=2*np.pi*np.cumsum(f)/SR
    s=np.sin(ph) if shape=='sin' else np.sign(np.sin(ph))*0.5
    add(s*np.exp(-tt*(3/d)),at,g)
def thud(at,g):
    tt=T(0.3); add(np.sin(2*np.pi*(60+120*np.exp(-tt*35))*tt)*np.exp(-tt*12),at,g)
    n=rng.standard_normal(int(0.06*SR)); add(n*np.exp(-T(0.06)*60),at,g*0.35)
for e in EV:
    t=e['t'];k=e['k']
    if k=='type':
        kt=t
        while kt<t+e['d']:
            c=rng.standard_normal(int(0.025*SR)); c=c-np.convolve(c,np.ones(5)/5,'same'); add(c*np.exp(-T(0.025)*140),kt,0.28,0.25*rng.uniform(-1,1)); kt+=rng.uniform(0.045,0.075)
    if k=='stamp': thud(t,0.55); blip(t,880,880,0.08,0.10,'sq')
    if k=='minus': thud(t,0.5); blip(t,700,220,0.35,0.22,'sq')
    if k=='coin':
        thud(t,0.3)
        for j,f in enumerate([1318.5,1975.5]): tt=T(0.5); add(np.sin(2*np.pi*f*tt)*np.exp(-tt*7),t+j*0.08,0.22)
    if k=='pay':
        thud(t,0.8)
        for j,f in enumerate([523.3,659.3,784,1046.5]): tt=T(1.2); add((np.sin(2*np.pi*f*tt)+0.3*np.sin(4*np.pi*f*tt))*np.exp(-tt*2.5),t+j*0.06,0.12)
        # register bell
        tt=T(0.8); add(np.sin(2*np.pi*2093*tt)*np.exp(-tt*5),t+0.3,0.2); add(np.sin(2*np.pi*2637*tt)*np.exp(-tt*5),t+0.3,0.15)
    if k=='drain': thud(t,0.7); blip(t,900,120,0.45,0.3,'sq')
    if k=='reset':
        thud(t,1.0)
        for j in range(3): blip(t+0.1+j*0.32,960,960,0.2,0.16,'sq'); blip(t+0.26+j*0.32,720,720,0.16,0.14,'sq')
    if k=='cta': blip(t,520,1040,0.18,0.25)
fo=int(0.4*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.max(np.abs(out))*1.05
w=wave.open('sound.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
print('ok',D)
