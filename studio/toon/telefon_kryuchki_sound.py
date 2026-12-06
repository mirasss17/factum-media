import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,42);K={e['k']:e['t'] for e in J['EV']}
def pad(fs,d,att=1.0): tt=T(d); return sum(np.sin(2*np.pi*f*tt)*(1+0.2*np.sin(2*np.pi*0.25*tt+f)) for f in fs)/len(fs)*np.minimum(1,tt/att)*np.minimum(1,(d-tt)/1.0)
# mysterious groove: kick+hat, minor bass
b=0.5;t=0.1;i=0;bass=[110,110,98,87.3]
while t<D-1.0:
    if t<K['cta']-0.2 or i%4==0:
        if i%2==0: m.add(kick(),t,0.32)
        m.add(hat(m.rng),t+b/2,0.07)
        if i%2==0: m.add(pluck(bass[(i//8)%4],0.45),t,0.16)
    t+=b;i+=1
m.add(pad([220,261.6,329.6],D-0.2,2.0),0.1,0.10)
m.add(thud(0.8),0.1,0.5)
for k in ['three','h1','h2','h3']: m.add(whoosh(m.rng,0.5),K[k]-0.3,0.4);m.add(pop(700),K[k],0.3)
m.add(tick(1400,0.1),K['nobody'],0.3)
# feed scroll ticks
t=K['feed']
while t<K['aza']: m.add(tick(2200,0.05),t,0.12);t+=0.18
m.add(pop(600),K['aza'],0.25);m.add(chord([164.8,196,246.9],1.4,1.2),K['sorry'],0.25)
# pull + slot
m.add(whoosh(m.rng,0.4),K['pull'],0.3);m.add(thud(0.4),K['slot']+0.15,0.5)
t=K['slot']+0.3
while t<K['luck']+0.3: m.add(tick(1800,0.04),t,0.15);t+=0.09
for i in range(3): m.add(tick(900,0.1),K['luck']+0.3+i*0.25,0.4)
m.add(chord([523,659,784],1.0,1.5),K['luck']+0.9,0.25)
# badge
m.add(pop(900),K['badge'],0.3);m.add(pop(500),K['blue'],0.3);m.add(chord([130.8,155.6],1.0,0.8),K['noclick'],0.2)
m.add(riser(1.0),K['red']-0.9,0.1);m.add(thud(1.0),K['red'],0.6);m.add(pop(1100),K['red'],0.35)
m.add(chord([523,659,784,1047],1.8,1.5),K['up'],0.4)
m.add(whoosh(m.rng,0.5),K['cta']-0.3,0.35);m.add(pop(850),K['honest'],0.3)
m.save('music.wav')
