import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],8)
beat(m,0,15.2,96,0.33,prog=[[196,246.9,293.7],[164.8,196,246.9],[130.8,164.8,196],[146.8,185,220]])
for e in J['EV']:
    t=e['t'];k=e['k']
    if k=='hit': m.add(thud(1.0),t,0.8); m.add(chord([392,494,587],1.2,2),t,0.3)
    if k=='whoosh': m.add(whoosh(m.rng,0.5),t-0.2,0.5)
    if k=='eq': m.add(pop(900),t,0.4); m.add(pop(1350),t+0.07,0.3)
    if k=='grow':
        n=int(e['d']*12)
        for i in range(n): m.add(tick(900+i*40,0.06),t+i*e['d']/n,0.18)   # coin ticks rising
        m.add(chord([784,988,1175],0.8,4),t+e['d'],0.35)
    if k=='cta': m.add(chord([587,740,880],1.2),t,0.4)
m.add(np.array(pluck(98,1.2)),0.0,0.3)
m.save('sound.wav')
