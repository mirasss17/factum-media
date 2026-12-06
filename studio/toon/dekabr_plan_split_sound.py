import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,31);ev={}
for e in J['EV']: ev.setdefault(e['k'],[]).append(e['t'])
sw=ev['switch'][0];cta=ev['cta'][0]
# top: upbeat workout pop 128bpm
beat(m,0,sw-0.05,128,g=0.32,prog=[[261.6,329.6,392],[293.7,349.2,440],[349.2,440,523],[392,493.9,587]])
# bottom: lazy lo-fi 70bpm
b=60/70;t=sw;i=0;prog=[[220,261.6,329.6,392],[174.6,220,261.6,329.6]]
while t<cta-0.2:
    ch=prog[int((t-sw)/(4*b))%2]
    if i%2==0:
        for k,f in enumerate(ch): m.add(pluck(f*0.5,0.9)*0.7,t+k*0.05,0.08)
    if i%4==0: m.add(kick(),t,0.18)
    if i%4==2: m.add(hat(m.rng),t,0.05)
    t+=b/2;i+=1
tt=T(cta-sw);m.add(m.rng.standard_normal(len(tt))*0.02,sw,0.4)  # vinyl hiss
m.add(whoosh(m.rng,0.5),sw-0.25,0.4);m.add(thud(0.6),sw,0.4)
m.add(chord([784,988,1175],0.7,4),ev['pop'][0],0.3);m.add(pop(900),ev['pop'][0],0.3)
for t0 in ev['item']: m.add(pop(1100),t0,0.35);m.add(tick(3000,0.08),t0+0.05,0.2)
for t0 in ev['cross']:
    n=m.rng.standard_normal(int(0.18*SR))*np.exp(-T(0.18)*12);m.add(n,t0,0.3);m.add(tick(400,0.15),t0,0.4)
m.add(chord([196,233,293],1.0,2),ev['shrug'][0],0.3)
t=cta;i=0
while t<D-0.3:
    if i%2==0: m.add(pluck([523,659,784,659][i//2%4],0.35),t,0.12)
    if i%4==0: m.add(kick(),t,0.2)
    t+=0.25;i+=1
m.add(chord([523,659,784],1.2),cta,0.35)
m.save('music.wav')
