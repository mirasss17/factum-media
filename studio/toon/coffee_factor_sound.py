import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],31);ev={}
for e in J['EV']: ev.setdefault(e['k'],[]).append(e['t'])
# cafe jazz-ish: walking bass + plucked 7th chords
prog=[[220,261.6,329.6,392],[146.8,220,261.6,349.2],[196,246.9,293.7,349.2],[261.6,329.6,392,493.9]];b=0.55;t=0;i=0;bass=[110,146.8,98,130.8]
while t<J['DUR']-0.6:
    ch=prog[int(t/(4*b))%4]
    if i%2==0:
        for k,f in enumerate(ch): m.add(pluck(f,0.45),t+k*0.02,0.06)
    m.add(pluck(bass[int(t/(4*b))%4]*(1+0.125*(i%4)),0.4),t,0.16)
    if i%4==2: m.add(hat(m.rng),t,0.08)
    t+=b/2 if ev['ff'][0]<=t<ev['reveal'][0] else b;i+=1
for t0 in ev['coin']: m.add(tick(2600,0.15)+tick(3900,0.15),t0+0.7,0.3)
t0=ev['ff'][0]
while t0<ev['reveal'][0]: m.add(tick(2600,0.08),t0,0.12); t0+=0.22
m.add(riser(1.6),ev['reveal'][0]-1.6,0.12)
m.add(thud(1.2),ev['reveal'][0],0.9);m.add(chord([233,277,349],1.5,2),ev['reveal'][0],0.4)
m.add(pop(900),ev['note'][0],0.3);m.add(chord([523,659,784],1.2),ev['cta'][0],0.4);m.add(thud(0.6),0.1,0.5)
m.save('music.wav')
