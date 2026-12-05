# duck.py music.wav vo.wav out.wav  — sidechain-like ducking, voice on top
import sys,wave,numpy as np
def rd(p):
    w=wave.open(p);sr=w.getframerate();ch=w.getnchannels();a=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768
    a=a.reshape(-1,ch); return a,sr
m,sr=rd(sys.argv[1]);v,vsr=rd(sys.argv[2])
v=v[:,0]
if vsr!=sr: idx=np.arange(0,len(v),vsr/sr); v=np.interp(idx,np.arange(len(v)),v)
v=np.pad(v,(0,max(0,len(m)-len(v))))[:len(m)]
env=np.convolve(np.abs(v),np.ones(int(0.25*sr))/(0.25*sr),'same'); env=np.clip(env/0.03,0,1)
g=1-0.65*env
out=m*0.8*g[:,None]+v[:,None]*1.0
out/=np.abs(out).max()*1.05
w=wave.open(sys.argv[3],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
