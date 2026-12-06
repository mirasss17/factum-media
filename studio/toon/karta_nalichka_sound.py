import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,43);K={e['k']:e['t'] for e in J['EV']}
b=0.45;t=0.1;i=0;bass=[130.8,130.8,110,98]
while t<D-1.0:
    if t<K['cta'] or i%4==0:
        if i%2==0: m.add(kick(),t,0.3)
        m.add(hat(m.rng),t+b/2,0.06)
        if i%2==0: m.add(pluck(bass[(i//8)%4],0.4),t,0.15)
        if i%4==2: m.add(pluck(bass[(i//8)%4]*3,0.3),t,0.06)
    t+=b;i+=1
m.add(thud(0.8),0.1,0.5);m.add(chord([392,494,587],0.8,1.0),0.1,0.2)
m.add(tick(2600,0.08),K['tap'],0.4);m.add(pop(1200),K['tap']+0.1,0.25)
for i in range(4): m.add(whoosh(m.rng,0.3),K['feel']+i*0.4,0.15)
m.add(pop(500),K['b3'],0.25)
m.add(whoosh(m.rng,0.4),K['b4']-0.3,0.35);m.add(pop(700),K['mit'],0.3);m.add(riser(1.2),K['mit']+0.8,0.08)
m.add(thud(1.0),K['x2'],0.6);m.add(chord([523,659,784],1.0,1.2),K['x2'],0.3)
m.add(chord([233,277],1.0,0.8),K['b5'],0.25);m.add(whoosh(m.rng,0.4),K['b6']-0.3,0.3)
for i in range(7): m.add(tick(1000+i*120,0.08),K['count']+i*0.18,0.35)
m.add(chord([523,659,784,1047],1.5,1.5),K['cta'],0.4)
m.save('music.wav')
