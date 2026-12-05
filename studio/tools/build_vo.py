# build_vo.py blocks.json vo2dir out.wav timeline.json [gaps json {"b8":1.0}] — concat per-block TTS, exact block + sentence times
import sys,json,re,subprocess,numpy as np,scipy.io.wavfile as w
bj,d,out,tlp=sys.argv[1:5];gaps=json.loads(sys.argv[5]) if len(sys.argv)>5 else {}
texts=json.load(open(bj));PAD=0.4;TAIL=2.8;GAP=0.35;sr=24000
parts=[];t=0;blocks=[];shots={}
for i,tx in enumerate(texts):
    f=f'{d}/b{i+1:02d}.wav';_,a=w.read(f)
    # trim leading/trailing silence
    e=np.abs(a.astype(float));th=0.02*e.max();idx=np.where(e>th)[0];a=a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.08*sr)]
    a=a.copy();n=int(.012*sr);a[:n]=(a[:n]*np.linspace(0,1,n)).astype(a.dtype);a[-n:]=(a[-n:]*np.linspace(1,0,n)).astype(a.dtype)
    sents=[s for s in re.findall(r'[^.!?…]+[.!?…]+',tx+' ') if s.strip()]
    # sentence starts: silences inside block, pick len(sents)-1 longest
    tf='/tmp/_b.wav';w.write(tf,sr,a)
    r=subprocess.run(['ffmpeg','-i',tf,'-af','silencedetect=noise=-38dB:d=0.07','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
    ends=[b for x,b in zip(st,en) if x>0.2];L=[len(x) for x in sents];dur0=len(a)/sr
    ss=[0]
    for q in range(1,len(sents)):
        p=dur0*sum(L[:q])/sum(L);c=[b for b in ends if abs(b-p)<0.9 and b>ss[-1]+0.4]
        ss.append(min(c,key=lambda b:abs(b-p)) if c else p)
    k=f'b{i+1}';dur=len(a)/sr
    blocks.append((k,t,dur));shots[k]=[round(PAD+t+x,3) for x in ss]
    parts.append(a);g=gaps.get(k,GAP);parts.append(np.zeros(int(g*sr),dtype=a.dtype));t+=dur+g
vo=np.concatenate(parts[:-1]);w.write(out,sr,vo)
segs=[]
for j,(k,t0,dur) in enumerate(blocks):
    s0=0.0 if j==0 else round(PAD+t0-0.12,3);segs.append({'k':k,'s0':s0,'vo':round(PAD+t0,3)})
total=round(PAD+len(vo)/sr+TAIL,3)
for j,s in enumerate(segs):s['s1']=segs[j+1]['s0'] if j+1<len(segs) else total;s['d']=round(s['s1']-s['s0'],3)
json.dump({'total':total,'pad':PAD,'segs':segs,'shots':shots},open(tlp,'w'),indent=1,ensure_ascii=False)
print('total',total);[print(s['k'],s['vo'],shots[s['k']]) for s in segs]
