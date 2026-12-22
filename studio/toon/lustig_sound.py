# original music bed (pluck + bass + soft kick, C major-ish jazzy loop) + SFX on shot changes; numpy only
import numpy as np,scipy.io.wavfile as w,json,re
sr=44100;tl=open('tl.js').read();E=float(re.search(r'const E=([\d.]+)',tl).group(1));DUR=E+2.6
SH=json.loads(re.search(r'const SH=(\{.*?\});',tl).group(1))
n=int(DUR*sr);t=np.arange(n)/sr;m=np.zeros(n)
def note(f,st,d,amp,kind='pluck'):
    a=int(st*sr);b=min(n,a+int(d*sr));tt=np.arange(b-a)/sr
    if kind=='pluck':s=(np.sin(2*np.pi*f*tt)+0.4*np.sin(4*np.pi*f*tt)+0.15*np.sin(6*np.pi*f*tt))*np.exp(-tt*6)
    elif kind=='bass':s=np.sin(2*np.pi*f*tt)*np.exp(-tt*3)
    else:s=np.sin(2*np.pi*(60+80*np.exp(-tt*30))*tt)*np.exp(-tt*12)
    m[a:b]+=amp*s
bpm=112;beat=60/bpm
chords=[[261.6,329.6,392.0,493.9],[220.0,261.6,329.6,392.0],[174.6,220.0,261.6,329.6],[196.0,246.9,293.7,349.2]]
k=0;tb=0.0
while tb<DUR:
    ch=chords[(k//8)%4]
    note(ch[0]/2,tb,beat*0.9,0.35,'bass') if k%2==0 else None
    if k%2==0:note(0,tb,0.3,0.5,'kick')
    note(ch[(k*3)%4]*2 if k%4==3 else ch[(k*3)%4],tb+beat*0.5,beat*0.8,0.12)
    tb+=beat;k+=1
# hush during the cliffhanger freeze and pump up on win
f0=SH['b8'][2]+1.6;f1=SH['b9'][0]
env=np.ones(n);env[int(f0*sr):int(f1*sr)]=0.15
m*=env
def sfx(st,kind):
    a=int(st*sr)
    if kind=='pop':tt=np.arange(int(0.12*sr))/sr;s=np.sin(2*np.pi*(900-3000*tt)*tt)*np.exp(-tt*35)*0.5
    elif kind=='ding':tt=np.arange(int(1.2*sr))/sr;s=(np.sin(2*np.pi*1318*tt)+0.6*np.sin(2*np.pi*1975*tt))*np.exp(-tt*4)*0.35
    elif kind=='whoosh':tt=np.arange(int(0.35*sr))/sr;s=np.random.RandomState(1).randn(len(tt))*np.sin(np.pi*tt/0.35)*0.18
    else:tt=np.arange(int(0.9*sr))/sr;s=np.sin(2*np.pi*55*tt)*np.exp(-tt*4)*0.6
    b=min(n,a+len(s));m[a:b]+=s[:b-a]
for k,v in SH.items():
    for i,st in enumerate(v):sfx(st,'whoosh' if i==0 else 'pop')
sfx(SH['b1'][1],'boom');sfx(SH['b1'][2],'ding');sfx(SH['b5'][1],'boom');sfx(SH['b6'][1]+2.0,'ding');sfx(SH['b8'][2]+1.6,'boom');sfx(SH['b9'][1],'boom');sfx(SH['b10'][2],'ding')
for q in range(14):sfx(0.1+q*0.06,'pop') if q<6 else None
m/=np.abs(m).max()*1.1
w.write('music.wav',sr,np.stack([m,m],1).astype(np.float32))
print('music',DUR)
