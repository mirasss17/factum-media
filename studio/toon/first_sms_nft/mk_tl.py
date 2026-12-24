# mk_tl.py lines.tsv timeline.json tl.js — SH/TOTAL from timeline + SUBS (sentences; long ones split at , : —)
import sys,json,re
lines=[l.split('\t')[1] for l in open(sys.argv[1]) if l.strip()];tl=json.load(open(sys.argv[2]))
segs={s['k']:s for s in tl['segs']};subs=[]
def split(s):
    if len(s)<=62: return [s]
    best=None
    for m in re.finditer(r'[,:—] ',s):
        p=m.end();sc=abs(p-len(s)/2)
        if best is None or sc<best[0]: best=(sc,p)
    if not best:
        ws=s.split(' ');h=len(ws)//2;return split(' '.join(ws[:h]))+split(' '.join(ws[h:]))
    return split(s[:best[1]].strip())+split(s[best[1]:].strip())
for i,tx in enumerate(lines):
    k=f'b{i+1}';sh=tl['shots'][k];s=segs[k]
    nxt=segs[f'b{i+2}']['vo']-0.3 if f'b{i+2}' in segs else tl['total']-0.6
    sents=[x.strip() for x in re.findall(r'[^.!?…]+[.!?…]+',tx+' ') if x.strip()]
    for j,se in enumerate(sents):
        t0=sh[j] if j<len(sh) else sh[-1];t1=(sh[j+1]-0.05) if j+1<len(sh) else nxt
        parts=split(se);L=sum(len(p) for p in parts);c=t0
        for p in parts:
            d=(t1-t0)*len(p)/L;subs.append({'t0':round(c,3),'t1':round(c+d,3),'text':p});c+=d
open(sys.argv[3],'w').write('export const SH='+json.dumps(tl['shots'])+';export const TOTAL='+str(tl['total'])+';export const SUBS='+json.dumps(subs,ensure_ascii=False)+';\n')
print(len(subs),'subs, total',tl['total'])
