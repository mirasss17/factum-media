import numpy as np, wave, json
J=json.load(open('ev.json')); D=J['DUR']; EV=J['EV']
SR=44100; N=int(SR*D); out=np.zeros((N,2)); rng=np.random.default_rng(7)
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0 or i<0: return
    out[i:i+n,0]+=sig[:n]*g*(1-pan*0.5); out[i:i+n,1]+=sig[:n]*g*(1+pan*0.5)
def T(d): return np.arange(int(d*SR))/SR
END=[e['t'] for e in EV if e['k']=='end'][0]
# lofi pad: Em7 - Cmaj7 - G - D, 2.8s each, soft
ch=[[164.8,196,246.9,293.7],[130.8,164.8,196,246.9],[98,146.8,196,246.9],[146.8,185,220,293.7]]
k=0;st=0.0
while st<D:
    tt=T(3.1); s=sum(np.sin(2*np.pi*f*tt+0.3*np.sin(2*np.pi*0.5*tt))+0.2*np.sin(2*np.pi*2*f*tt) for f in ch[k%4])
    e=np.minimum(1,tt/0.5)*np.minimum(1,(3.1-tt)/0.6); add(s*e*0.035,st); st+=2.8;k+=1
# soft beat: kick on 1, hat on offbeats, tempo 86 bpm, starts 1.7, stops at END
b=60/86; bt=1.7; i=0
while bt<END:
    tt=T(0.3)
    if i%2==0: add(np.sin(2*np.pi*(45+70*np.exp(-tt*28))*tt)*np.exp(-tt*10),bt,0.32)
    if i%4==2: n=rng.standard_normal(int(0.15*SR)); add(np.convolve(n,np.ones(4)/4,'same')*np.exp(-T(0.15)*25),bt,0.12)
    h=rng.standard_normal(int(0.05*SR)); h=h-np.convolve(h,np.ones(8)/8,'same'); add(h*np.exp(-T(0.05)*80),bt+b/2,0.06,0.4)
    bt+=b/2*1; i+=1
def pop(at,f0,g):  # incoming message
    tt=T(0.18); s=np.sin(2*np.pi*(f0+f0*0.6*np.exp(-tt*40))*tt)*np.exp(-tt*22); add(s,at,g)
for e in EV:
    t=e['t']
    if e['k']=='recv': pop(t,880,0.45); pop(t+0.07,1320,0.3)
    if e['k']=='send':
        tt=T(0.25); n=rng.standard_normal(len(tt)); n=np.convolve(n,np.ones(20)/20,'same'); add(n*np.sin(np.pi*tt/0.25)*0.9,t-0.08,0.5,0.3); pop(t,660,0.25)
    if e['k']=='keys':
        kt=t
        while kt<t+e['d']:
            c=rng.standard_normal(int(0.03*SR)); c=c-np.convolve(c,np.ones(6)/6,'same'); add(c*np.exp(-T(0.03)*120),kt,0.35,0.2*rng.uniform(-1,1)); kt+=rng.uniform(0.06,0.11)
    if e['k']=='alert':
        tt=T(0.8); add(np.sin(2*np.pi*(40+80*np.exp(-tt*20))*tt)*np.exp(-tt*5),t,0.9)
        add(sum(np.sin(2*np.pi*f*tt) for f in [233,277,349])*np.exp(-tt*4)*0.15,t)
        pop(t,600,0.4)
# glitch at start ~0.9 and at end
def glitch(at,d):
    tt=T(d); n=rng.standard_normal(len(tt)); sq=np.sign(np.sin(2*np.pi*(300+900*rng.random())*tt)); add((n*0.4+sq*0.2)*(np.sin(np.pi*tt/d))*((tt*30%1)<0.6),at,0.35)
glitch(0.75,0.3); glitch(END-0.3,0.5)
# end: soft chord swell
tt=T(D-END); s=sum(np.sin(2*np.pi*f*tt) for f in [329.6,392,493.9,587.3]); add(s*np.minimum(1,tt/0.3)*np.exp(-tt*0.6)*0.08,END)
# fade out last 0.3s
fo=int(0.3*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.max(np.abs(out))*1.05
w=wave.open('sound.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
