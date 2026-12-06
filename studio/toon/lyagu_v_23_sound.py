import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,46);E=J['EV'];K={e['k']:e['t'] for e in E if e['k']!='st'};ST=[e['t'] for e in E if e['k']=='st']
# lofi night that slows/darkens
t=0.05;i=0;ch=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,196,246.9]]
while t<K['alarm']-0.1:
    b=0.5
    if i%2==0: m.add(kick(),t,0.2)
    m.add(hat(m.rng),t+b/2,0.04)
    if i%4==0: m.add(chord(ch[(i//4)%4],1.9,0.8),t,0.09)
    t+=b;i+=1
for t0 in ST[1:]:
    if t0<K['alarm']-0.1: m.add(tick(1500,0.06),t0,0.35);m.add(tick(1100,0.06),t0+0.08,0.3);m.add(whoosh(m.rng,0.3),t0-0.15,0.12)
m.add(pluck(659,0.3),0.05,0.2)
# alarm: beeping
tt=K['alarm']
while tt<K['promise']-0.2:
    for k in range(4): m.add(np.sin(2*np.pi*2000*T(0.06))*np.exp(-T(0.06)*5),tt+k*0.09,0.25)
    tt+=0.6
m.add(thud(1.2),K['alarm'],0.8)
m.add(chord([233,277,330],1.2,1.0),K['promise'],0.25);m.add(pop(600),K['promise'],0.25)
for k,f in enumerate([392,370,349,311]): m.add(pluck(f,0.45 if k<3 else 1.0),K['promise']+0.7+k*0.35,0.18)
m.add(whoosh(m.rng,0.4),K['cta']-0.3,0.3);m.add(chord([523,659,784],1.5,1.5),K['cta'],0.3)
t=K['cta'];i=0
while t<D-0.5:
    if i%2==0: m.add(kick(),t,0.18)
    m.add(hat(m.rng),t+0.25,0.04);t+=0.5;i+=1
m.save('music.wav')
