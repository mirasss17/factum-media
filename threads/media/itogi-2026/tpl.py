import sys
CSS=r"""*{box-sizing:border-box;margin:0;padding:0}body{background:#000}
.s{width:1080px;height:1350px;background:#f6f1e7;color:#161616;font-family:"DejaVu Sans",sans-serif;padding:120px 84px 90px;position:relative;overflow:hidden}
.s.d{background:#14161c;color:#fff}
.top{position:absolute;top:48px;left:84px;right:84px;display:flex;justify-content:space-between;font-size:26px;color:#8a7f6c;letter-spacing:1px}
.d .top{color:#8b90a0}
.src{position:absolute;bottom:44px;left:84px;font-size:24px;color:#9a907e}.d .src{color:#6d7282}
.cv{display:flex;flex-direction:column;justify-content:center;height:100%}
.kick{font-size:38px;color:#ffcf3f}.t{font-size:120px;font-weight:800;line-height:1;margin-top:18px;letter-spacing:-3px}
.hero{font-size:300px;font-weight:800;color:#ff5a3c;line-height:1;margin-top:40px;letter-spacing:-10px}.hero small{font-size:150px}
.sub{font-size:44px;line-height:1.35;margin-top:30px;color:#c9ccd6}.sub b{color:#fff}
.s:not(.d) .sub{color:#3b352c}
.hint{font-size:34px;color:#ffcf3f;margin-top:70px}
.t2{font-size:96px;font-weight:800;line-height:1.02;color:#ffcf3f}
h2{font-size:84px;font-weight:800;line-height:1.05;letter-spacing:-2px}
.lead{font-size:38px;color:#5f584c;margin-top:28px;line-height:1.35}.lead b{color:#161616}
.br{margin-top:40px}.bl{display:flex;justify-content:space-between;font-size:40px;margin-bottom:16px}.bl b{font-size:52px}
.bt{height:54px;background:#e6dece;border-radius:27px;overflow:hidden}.bt i{display:block;height:100%;border-radius:27px}
.note{margin-top:50px;font-size:34px;background:#fff;border:4px solid #161616;border-radius:28px;padding:30px 34px;line-height:1.35;box-shadow:0 8px 0 #161616}
.cardx{margin-top:60px;background:#fff;border:5px solid #161616;border-radius:44px;box-shadow:0 12px 0 #161616;padding:60px;text-align:center}
.em{font-size:120px}.num{font-size:190px;font-weight:800;color:#e24a2b;letter-spacing:-6px;line-height:1.05}.num.g{color:#2f9e6e;font-size:120px;letter-spacing:-3px}
.what{font-size:60px;font-weight:700}
.two{display:flex;flex-direction:column;gap:40px;margin-top:60px}.mini{display:flex;align-items:center;gap:40px;background:#fff;border:5px solid #161616;border-radius:40px;box-shadow:0 10px 0 #161616;padding:40px 50px}
.rate{margin-top:60px;background:#fff;border:5px solid #161616;border-radius:40px;box-shadow:0 10px 0 #161616;padding:60px 50px}
.cap{font-size:32px;color:#6b6254;line-height:1.3}.rn{font-size:130px;font-weight:800;letter-spacing:-4px}.rn.r{color:#2f9e6e}.arr{font-size:70px;color:#b3a993;margin:6px 0}.rows{margin-top:30px}.rows div{display:flex;justify-content:space-between;font-size:42px;padding:22px 0;border-bottom:3px dashed #cfc5b2}.rows b{color:#e24a2b}.chart{display:flex;align-items:flex-end;gap:12px;height:560px;margin-top:30px;border-bottom:4px solid #161616}
.col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
.cv2{font-size:25px;font-weight:700;margin-bottom:10px}.cb{width:100%;border-radius:14px 14px 0 0}
.cl{position:relative;top:0;font-size:24px;color:#5f584c;margin-top:12px;text-align:center;line-height:1.1;height:56px}
.chart{margin-bottom:70px}
.cardx.sm{padding:34px;margin-top:36px}.cardx.sm .num{font-size:150px}.cardx.sm .what{font-size:44px}
.cmp .br{margin-top:22px}.cmp .bt{height:34px}.cmp .bl{font-size:36px;margin-bottom:10px}.cmp .bl b{font-size:42px}.grp{font-size:40px;font-weight:800;margin-top:44px}
.duo{display:flex;gap:30px;margin-top:40px}.dc{flex:1;background:#fff;border:5px solid #161616;border-radius:36px;box-shadow:0 10px 0 #161616;padding:34px}
.dn{font-size:62px;font-weight:800;letter-spacing:-2px;margin:8px 0}.up{font-size:36px;color:#2f9e6e;font-weight:700}

.big{font-size:150px;font-weight:800;letter-spacing:-5px;line-height:1}
.medals{display:flex;gap:24px;margin-top:40px}.md{flex:1;background:#fff;border:5px solid #161616;border-radius:36px;box-shadow:0 10px 0 #161616;padding:30px;text-align:center}
.md .e{font-size:80px}.md .n{font-size:110px;font-weight:800;letter-spacing:-3px;line-height:1.05}.md .c{font-size:30px;color:#6b6254}
.hero2{font-size:200px;font-weight:800;color:#ff5a3c;line-height:1;margin-top:40px;letter-spacing:-8px}
.tag{display:inline-block;background:#ffcf3f;color:#161616;font-size:30px;font-weight:800;padding:8px 20px;border-radius:14px;margin-top:20px}
.person{margin-top:40px;background:#fff;border:5px solid #161616;border-radius:40px;box-shadow:0 10px 0 #161616;padding:44px 50px}
.person .nm{font-size:64px;font-weight:800;line-height:1.1}.person .ds{font-size:36px;color:#5f584c;margin-top:16px;line-height:1.35}.person .ds b{color:#161616}
.list{margin-top:30px}.li{display:flex;gap:26px;align-items:flex-start;font-size:42px;line-height:1.35;padding:32px 0;border-bottom:3px dashed #cfc5b2}.li .ic{font-size:50px;line-height:1}
.cmp .br{margin-top:22px}.cmp .bt{height:34px}.cmp .bl{font-size:36px;margin-bottom:10px}.cmp .bl b{font-size:42px}
.hero2 small{font-size:110px;letter-spacing:-3px}
"""
class Deck:
    def __init__(s,topic,src):
        s.topic=topic;s.src=src;s.S=[]
    def add(s,body,dark=False,src=None):
        s.S.append((body,dark,src or s.src))
    def save(s,path='index.html'):
        N=len(s.S);out=[]
        for i,(b,d,src) in enumerate(s.S,1):
            out.append(f'<section class="s{" d" if d else ""}"><div class="top"><span>итоги 2026 · {s.topic}</span><span>{i}/{N}</span></div>{b}<div class="src">данные: {src}</div></section>')
        open(path,'w').write(f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{"".join(out)}</body></html>')
def f(v): return str(v).replace('.',',')
def bar(lbl,v,mx,c,txt=None): return f'<div class="br"><div class="bl">{lbl}<b>{txt or f(v)}</b></div><div class="bt"><i style="width:{v/mx*100:.0f}%;background:{c}"></i></div></div>'
def row(a,b): return f'<div><span>{a}</span><b>{b}</b></div>'
def rows(*r): return '<div class="rows">'+''.join(row(a,b) for a,b in r)+'</div>'
def li(ic,t): return f'<div class="li"><span class="ic">{ic}</span><span>{t}</span></div>'
def cover(kick,title,hero,sub,n): return f'<div class="cv"><div class="kick">{kick}</div><div class="t">{title}</div><div class="hero2">{hero}</div><div class="sub">{sub}</div><div class="hint">{n} слайдов · листай →</div></div>'
def end(q,sub): return f'<div class="cv"><div class="t2">{q}</div><div class="sub">{sub}</div><div class="hint">сохрани, чтобы вспомнить через год 📌</div></div>'
