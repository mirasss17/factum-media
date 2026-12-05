import numpy as np, wave
SR=44100; D=14.5; N=int(SR*D); t=np.arange(N)/SR
out=np.zeros((N,2))
def add(sig,at,gain=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0: return
    out[i:i+n,0]+=sig[:n]*gain*(1-pan*0.5); out[i:i+n,1]+=sig[:n]*gain*(1+pan*0.5)
def env(n,a=0.005,r=0.2):
    tt=np.arange(n)/SR; return np.minimum(1,tt/a)*np.exp(-tt/r)
rng=np.random.default_rng(3)
# pad music: Am - F - C - G, 2.4s per chord
chords=[[220,261.6,329.6],[174.6,220,261.6],[130.8,196,261.6],[196,246.9,293.7]]
for k in range(int(D/2.4)+1):
    st=k*2.4; n=int(2.6*SR); tt=np.arange(n)/SR
    s=sum(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt) for f in chords[k%4])
    e=np.minimum(1,tt/0.4)*np.minimum(1,(2.6-tt)/0.4)
    add(s*e*0.05,st)
# pulse kick from 2.6, faster after 9.0
bt=2.6
while bt<10.8:
    n=int(0.25*SR); tt=np.arange(n)/SR
    k=np.sin(2*np.pi*(50+90*np.exp(-tt*30))*tt)*np.exp(-tt*12)
    add(k,bt,0.35); bt+= 0.5 if bt<9.0 else 0.25
K=[(2.6,1),(5.6,15),(6.8,15),(8.0,21),(9.0,21),(10.8,30)]
def day_at(x):
    if x<=K[0][0]: return 1
    for (a,da),(b,db) in zip(K,K[1:]):
        if x<=b: return da+(db-da)*(x-a)/(b-a)
    return 30
prev=1
for x in np.arange(2.6,11.0,1/600):
    d=int(day_at(x)+1e-6)
    if d>prev:
        prev=d; f=600*2**((d-1)/24); n=int(0.08*SR); tt=np.arange(n)/SR
        add(np.sin(2*np.pi*f*tt)*env(n,0.001,0.025),x,0.35,pan=0.3*np.sin(d))
# whoosh at 2.0
n=int(0.6*SR); w=rng.standard_normal(n); w=np.convolve(w,np.ones(30)/30,'same')*np.sin(np.pi*np.arange(n)/n)
add(w*0.6,1.95)
# day15 low thud
def thud(at,g):
    n=int(0.6*SR); tt=np.arange(n)/SR
    add(np.sin(2*np.pi*(40+60*np.exp(-tt*20))*tt)*np.exp(-tt*5),at,g)
thud(5.6,0.7)
# day21 impact + bright stab
thud(8.0,0.9); n=int(0.5*SR); tt=np.arange(n)/SR
add(sum(np.sin(2*np.pi*f*tt) for f in [523,659,784])*np.exp(-tt*6)*0.15,8.0)
# riser 9.0-10.8
n=int(1.8*SR); tt=np.arange(n)/SR; add(np.sin(2*np.pi*(200*tt+300*tt**2))*(tt/1.8)**2*0.12,9.0)
# finale hit + coin chimes
thud(10.8,1.0)
n=int(1.5*SR); tt=np.arange(n)/SR
add(sum(np.sin(2*np.pi*f*tt) for f in [440,554,659,880])*np.exp(-tt*2)*0.12,10.8)
for i in range(40):
    at=10.85+rng.random()*2.2; f=2000+rng.random()*2500; n=int(0.15*SR); tt=np.arange(n)/SR
    add((np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*f*1.5*tt))*np.exp(-tt*30),at,0.08,pan=rng.random()*2-1)
# CTA pop
n=int(0.2*SR); tt=np.arange(n)/SR; add(np.sin(2*np.pi*(500+800*tt)*tt)*np.exp(-tt*20),11.9,0.3)
fade=np.ones(N); fade[t>14.0]=np.clip((14.5-t[t>14.0])/0.5,0,1); out*=fade[:,None]
out/=np.abs(out).max()*1.05
with wave.open('sfx.wav','wb') as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((out*32767).astype('<i2').tobytes())
