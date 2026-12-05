# vo2.py spec.json out.wav DUR ; spec={"voices":{"A":{"model":..,"spk":"-","pitch":4}},"lines":[[st,en,"text","A"],...]}
# pitch via resampling (cartoon: also changes speed). Fits each line in window.
import sys,json,subprocess,wave,numpy as np,tempfile,os
spec=json.load(open(sys.argv[1]));out=sys.argv[2];D=float(sys.argv[3]);SR=22050;mix=np.zeros(int(D*SR))
def synth(v,text,ls):
    f=tempfile.mktemp(suffix='.wav');cmd=['piper','-m',v['model'],'-f',f,'--length-scale',str(ls),'--sentence-silence','0.1']
    if v.get('spk','-')!='-':cmd+=['-s',str(v['spk'])]
    subprocess.run(cmd,input=text.encode(),check=True,capture_output=True)
    w=wave.open(f);sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768;os.remove(f)
    if sr!=SR: a=np.interp(np.arange(0,len(a),sr/SR),np.arange(len(a)),a)
    fct=2**(v.get('pitch',0)/12)
    if fct!=1: a=np.interp(np.arange(0,len(a),fct),np.arange(len(a)),a)
    idx=np.where(np.abs(a)>0.01)[0];a=a[max(0,idx[0]-200):idx[-1]+600];return a
for st,en,text,vk in spec['lines']:
    v=spec['voices'][vk];ls=v.get('ls',1.0)
    for _ in range(6):
        a=synth(v,text,ls);d=len(a)/SR
        if d<=en-st or ls<=0.6:break
        ls=max(0.6,ls*(en-st)/d*0.98)
    a=a/max(1e-6,np.abs(a).max())*v.get('gain',1.0)
    i=int(st*SR);n=min(len(a),len(mix)-i);mix[i:i+n]+=a[:n]
    print(f'{st:5.2f}-{st+len(a)/SR:5.2f} (max {en}) ls={ls:.2f} [{vk}] {text}')
mix/=max(1e-6,np.abs(mix).max())*1.05
w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
