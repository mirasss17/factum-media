import numpy as np, wave, json
J=json.load(open('ev.json')); D=J['DUR']; EV=J['EV']
SR=44100; N=int(SR*D); out=np.zeros((N,2)); rng=np.random.default_rng(21)
def add(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0 or i<0: return
    out[i:i+n,0]+=sig[:n]*g*(1-pan*0.5); out[i:i+n,1]+=sig[:n]*g*(1+pan*0.5)
def T(d): return np.arange(int(d*SR))/SR
ev={e['k']:e['t'] for e in EV}; HAND=ev['hand']; FRZ=ev['freeze']; END=ev['end']
# market ambience: filtered noise murmur
n=rng.standard_normal(N); n=np.convolve(n,np.ones(60)/60,'same'); mod=0.6+0.4*np.sin(2*np.pi*0.3*np.arange(N)/SR)
amb=n*mod; amb[int(FRZ*SR):]*=np.linspace(1,0.2,N-int(FRZ*SR)); out[:,0]+=amb*0.25; out[:,1]+=np.roll(amb,500)*0.25
# playful pizzicato (D major-ish, dombra-like plucks) until hand
def pluck(f,d=0.35):
    tt=T(d); return (np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*2*f*tt)+0.25*np.sin(2*np.pi*3*f*tt))*np.exp(-tt*9)
mel=[293.7,370,440,370,293.7,440,493.9,440, 392,493.9,587.3,493.9,392,329.6,370,293.7]
b=60/112; t0=0; i=0
while t0<HAND:
    add(pluck(mel[i%16]),t0,0.12,0.3*np.sin(i)); 
    if i%2==0: add(pluck(mel[(i//2*4)%16]/2,0.5),t0,0.14,-0.2)
    t0+=b/2; i+=1
# voices: gibberish blips per syllable
for e in EV:
    if e['k']=='say':
        base=180 if e['who']=='A' else 300; t=e['t']+0.05
        while t<e['t']+e['d']:
            f=base*rng.uniform(0.85,1.3); tt=T(0.09); s=np.sign(np.sin(2*np.pi*f*tt))*0.4+np.sin(2*np.pi*f*tt); add(s*np.sin(np.pi*tt/0.09),t,0.13,-0.4 if e['who']=='A' else 0.4); t+=rng.uniform(0.09,0.14)
        tt=T(0.15); add(np.sin(2*np.pi*(500+700*tt/0.15)*tt)*np.exp(-tt*15),e['t'],0.2)  # bubble pop
# angry sting at apple 'Әлі көреміз'
tt=T(0.8); add(sum(np.sin(2*np.pi*f*tt) for f in [146.8,155.6])*np.exp(-tt*3)*0.25,8.8)
# hand: whoosh + drumroll until freeze
tt=T(0.6); w=np.convolve(rng.standard_normal(len(tt)),np.ones(20)/20,'same'); add(w*np.sin(np.pi*tt/0.6),HAND,0.8)
t=HAND+0.5; d=0.12
while t<FRZ:
    tt=T(0.06); s=rng.standard_normal(len(tt)); add(s*np.exp(-tt*50),t,0.25*min(1,(t-HAND)/2)+0.1,rng.uniform(-.3,.3)); t+=d; d=max(0.05,d*0.985)
# freeze: dun-dun-DUN
for k,(f,g) in enumerate([(110,0.5),(103.8,0.55),(82.4,0.8)]):
    tt=T(0.9 if k==2 else 0.35); s=(np.sin(2*np.pi*f*tt)+0.5*np.sin(2*np.pi*2*f*tt)+0.3*np.sign(np.sin(2*np.pi*f*tt)))*np.exp(-tt*(2 if k==2 else 6)); add(s,FRZ+k*0.33,g*0.4)
tt=T(0.8); add(np.sin(2*np.pi*(40+60*np.exp(-tt*15))*tt)*np.exp(-tt*4),FRZ+0.66,0.8)
# end chime + plucks
for k,f in enumerate([587.3,740,880,1174.7]): add(pluck(f,0.6),END+k*0.12,0.18)
fo=int(0.4*SR); out[-fo:]*=np.linspace(1,0,fo)[:,None]
out/=np.max(np.abs(out))*1.05
w=wave.open('sound.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
