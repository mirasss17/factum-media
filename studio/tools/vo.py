# usage: vo.py model.onnx speaker_id lines.json out.wav total_dur
# lines.json: [[start, end_max, "text"], ...] ; fits each line into its window by speeding up
import sys,json,subprocess,wave,numpy as np,tempfile,os
model,spk,lf,out,D=sys.argv[1],sys.argv[2],sys.argv[3],sys.argv[4],float(sys.argv[5])
L=json.load(open(lf)); SR=None; mix=None
def synth(text,ls):
    f=tempfile.mktemp(suffix='.wav')
    cmd=['piper','-m',model,'-f',f,'--length-scale',str(ls),'--sentence-silence','0.15']
    if spk!='-': cmd+=['-s',spk]
    subprocess.run(cmd,input=text.encode(),check=True,capture_output=True)
    w=wave.open(f);sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float32)/32768;os.remove(f)
    # trim silence
    idx=np.where(np.abs(a)>0.01)[0]; a=a[max(0,idx[0]-200):idx[-1]+800]
    return a,sr
for st,en,text in L:
    ls=1.0
    for _ in range(6):
        a,sr=synth(text,ls); d=len(a)/sr
        if d<=en-st or ls<=0.72: break
        ls=max(0.72,ls*(en-st)/d*0.98)
    if mix is None: SR=sr; mix=np.zeros(int(D*SR))
    i=int(st*SR); n=min(len(a),len(mix)-i); mix[i:i+n]+=a[:n]
    print(f'{st:5.2f}-{st+len(a)/sr:5.2f} (max {en}) ls={ls:.2f} {text}')
mix/=max(1e-6,np.abs(mix).max())*1.05
w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
