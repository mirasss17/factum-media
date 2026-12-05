import numpy as np, wave, json
J=json.load(open('ev.json')); D=J['DUR']; EV=J['EV']
SR=44100; N=int(SR*D); out=np.zeros((N,2)); rng=np.random.default_rng(11)
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0 or i<0: return
    out[i:i+n,0]+=sig[:n]*g*(1-pan*0.5); out[i:i+n,1]+=sig[:n]*g*(1+pan*0.5)
def T(d): return np.arange(int(d*SR))/SR
bpm=100; b=60/bpm
# synth arpeggio (Am - F - C - G), 16th notes, saw-ish filtered
prog=[[220,261.6,329.6,440],[174.6,220,261.6,349.2],[130.8,196,261.6,329.6],[196,246.9,293.7,392]]
t0=0.0;i=0
while t0<D-0.5:
    bar=int(t0/(4*b))%4; f=prog[bar][i%4]*(1 if (i//4)%2==0 else 2)
    tt=T(b/4*0.95); s=sum(np.sin(2*np.pi*f*h*tt)/h for h in range(1,6))*np.exp(-tt*9)
    g=0.05 if t0<3.2 else 0.07
    add(s,t0,g,0.4*np.sin(i)); t0+=b/4; i+=1
# bass + kick from 3.2
t0=3.2;k=0
while t0<14.6:
    tt=T(0.35); add(np.sin(2*np.pi*(48+80*np.exp(-tt*30))*tt)*np.exp(-tt*9),t0,0.4)
    bar=int(t0/(4*b))%4; tt=T(b*0.9); add(np.sin(2*np.pi*prog[bar][0]/2*tt)*np.exp(-tt*2)*0.5,t0,0.2)
    if k%2==1: n=rng.standard_normal(int(0.12*SR)); add(n*np.exp(-T(0.12)*30),t0,0.12)
    t0+=b if t0<6.3 else b/2; k+=1
# pad under all
tt=T(D); add(sum(np.sin(2*np.pi*f*tt) for f in [110,164.8,220])*0.03*np.minimum(1,tt/1)*np.minimum(1,(D-tt)/1.5),0)
def whoosh(at,d=0.3,g=0.5):
    tt=T(d); n=rng.standard_normal(len(tt)); n=np.convolve(n,np.ones(15)/15,'same'); add(n*np.sin(np.pi*tt/d)**2,at,g,rng.uniform(-.5,.5))
def tick(at,f=1800,g=0.25):
    tt=T(0.05); add(np.sin(2*np.pi*f*tt)*np.exp(-tt*80),at,g)
# order: items fly to shelf, land ticks
for j in range(10):
    s=3.3+j*0.12; whoosh(s,0.5,0.25); tick(s+0.7,1200+j*90,0.3)
tt=T(0.8); add(sum(np.sin(2*np.pi*f*tt) for f in [523,659,784])*np.exp(-tt*5)*0.12,4.6)
for e in EV:
    if e['k']=='shuf': whoosh(e['t'],0.28,0.45); tick(e['t']+0.2,700+rng.uniform(0,600),0.2)
    if e['k']=='chaos': tt=T(0.5); add(np.sin(2*np.pi*(60+60*np.exp(-tt*20))*tt)*np.exp(-tt*6),e['t'],0.6)
    if e['k']=='formula':
        tt=T(1.6); add(np.sin(2*np.pi*(40+70*np.exp(-tt*15))*tt)*np.exp(-tt*3),e['t'],0.9)
        add(sum(np.sin(2*np.pi*f*tt) for f in [220,277,330,440])*np.exp(-tt*1.5)*0.1,e['t'])
    if e['k']=='punch': whoosh(e['t']-0.1,0.4,0.4); tick(e['t'],900,0.3)
    if e['k']=='cta':
        tt=T(1.2); add(sum(np.sin(2*np.pi*f*tt) for f in [659,784,988])*np.exp(-tt*3)*0.15,e['t'])
# counter ticks 6.5-10.1 accelerating
t0=6.5;d=0.12
while t0<10.1: tick(t0,2400,0.08); t0+=d; d=max(0.04,d*0.97)
# riser into formula
tt=T(1.5); add(np.sin(2*np.pi*(150*tt+250*tt**2))*(tt/1.5)**2*0.1,9.1)
fo=int(0.4*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.max(np.abs(out))*1.05
w=wave.open('sound.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
