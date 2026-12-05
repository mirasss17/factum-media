import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],25)
beat(m,0,J['DUR']-2.5,100,0.28,prog=[[293.7,370,440],[246.9,293.7,370],[196,246.9,293.7],[220,277.2,329.6]])
for e in J['EV']:
    if e['k']=='fact': m.add(whoosh(m.rng,0.5),e['t']-0.2,0.5); m.add(pop(900),e['t']+0.15,0.35)
    if e['k']=='launch':
        n=np.convolve(m.rng.standard_normal(int(3.5*SR)),np.ones(12)/12,'same');tt=T(3.5);m.add(n*np.minimum(1,tt/0.5)*np.exp(-tt*0.5),e['t']-0.4,0.6); m.add(thud(1.5),e['t'],0.6)
    if e['k']=='cta': m.add(chord([587,740,880],1.2),e['t'],0.4)
m.save('music.wav')
