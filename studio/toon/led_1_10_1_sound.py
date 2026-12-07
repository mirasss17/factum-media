import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,53);K={e['k']:e['t'] for e in J['EV']}
def pad(fs,d,att=1.0): tt=T(d); return sum(np.sin(2*np.pi*f*tt)*(1+0.2*np.sin(2*np.pi*0.25*tt+f)) for f in fs)/len(fs)*np.minimum(1,tt/att)*np.minimum(1,(d-tt)/1.0)
m.add(pad([98,146.8,196],D-0.1,1.5),0.05,0.13)
t=0.05
while t<D-0.5:
    m.add(kick(),t,0.12 if t<K['b2'] else 0.17);m.add(hat(m.rng),t+0.27,0.03);t+=0.55
n=m.rng.standard_normal(int(0.12*SR))*np.exp(-T(0.12)*40);m.add(n,K['crack'],0.9);m.add(thud(0.4),K['crack'],0.8);m.add(whoosh(m.rng,0.6),K['crack']+0.05,0.5)
for k in range(3): m.add(pop(500+k*200),1.8+k*0.5,0.3)
t=K['b2']
while t<K['b3']-0.2: m.add(tick(1800,0.04),t,0.12);t+=1.0
for k in ['b3','b4','b5','b6']: m.add(whoosh(m.rng,0.5),K[k]-0.35,0.3)
m.add(pop(900),K['turn'],0.3);m.add(chord([392,494,587],1.0,1.0),K['kick'],0.2)
m.add(chord([329.6,392,493.9],1.5,1.5),K['hour'],0.25)
m.add(chord([523,659,784,1047],1.5,1.5),K['cta'],0.3)
m.save('music.wav')
