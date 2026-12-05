import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],6)
beat(m,0,15.3,104,0.35)
for k in range(5):
    for t in [0.4+k/1.0,0.4+k/1.3]:
        if t<4.0: m.add(tick(2400,0.12)+tick(1800,0.12)*0.5,t,0.25,0.4)
for e in J['EV']:
    t=e['t'];k=e['k']
    if k=='stat': m.add(whoosh(m.rng,0.5),t-0.2,0.5); m.add(thud(),t+0.2,0.6)
    if k=='pop': m.add(pop(700),t,0.4)
    if k=='hit': m.add(thud(1.2),t,0.9); m.add(chord([220,277,330,440],1.5,1.5),t,0.4)
    if k=='cta': m.add(chord([659,784,988],1.2),t,0.4)
m.add(riser(1.4),11.2,0.12)
m.save('sound.wav')
