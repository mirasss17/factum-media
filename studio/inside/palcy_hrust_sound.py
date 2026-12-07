import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,47);K={e['k']:e['t'] for e in J['EV']}
def pad(fs,d,att=1.0): tt=T(d); return sum(np.sin(2*np.pi*f*tt)*(1+0.2*np.sin(2*np.pi*0.25*tt+f)) for f in fs)/len(fs)*np.minimum(1,tt/att)*np.minimum(1,(d-tt)/1.0)
# documentary ambient: low pad + soft pulse
m.add(pad([110,164.8,220],D-0.1,2.0),0.05,0.14)
t=0.05;i=0
while t<D-0.5:
    m.add(kick(),t,0.12 if t<K['flash'] else 0.2);m.add(hat(m.rng),t+0.3,0.03);t+=0.6;i+=1
m.add(whoosh(m.rng,0.9),K['b2']-0.6,0.4)   # zoom inside
m.add(chord([329.6,392,493.9],1.5,1.0),K['b2'],0.15)
for k in range(3): m.add(pop(600+k*150),K['b2']+0.4+k*1.0,0.18)  # labels
# pull: creak riser
m.add(riser(max(0.5,K['flash']-K['pull'])),K['pull'],0.1)
# CRACK
n=m.rng.standard_normal(int(0.08*SR))*np.exp(-T(0.08)*60);m.add(n,K['flash'],1.0);m.add(thud(0.3),K['flash'],0.7);m.add(pop(1400),K['flash']+0.02,0.4)
m.add(chord([523,659,784],1.2,1.2),K['flash']+0.1,0.25)
# timer ticks
t=K['b5']
while t<K['b6']-0.2: m.add(tick(1800,0.04),t,0.15);t+=0.5
m.add(whoosh(m.rng,0.5),K['b6']-0.3,0.3)
m.add(chord([392,494,587],1.0,1.0),K['none'],0.3);m.add(pop(900),K['none'],0.3)
m.add(chord([523,659,784,1047],1.5,1.5),K['cta'],0.3)
m.save('music.wav')
