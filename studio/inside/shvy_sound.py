import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,71);K={e['k']:e['t'] for e in J['EV']}
def pad(fs,d,att=1.0): tt=T(d); return sum(np.sin(2*np.pi*f*tt)*(1+0.2*np.sin(2*np.pi*0.25*tt+f)) for f in fs)/len(fs)*np.minimum(1,tt/att)*np.minimum(1,(d-tt)/1.0)
m.add(pad([110,164.8,220],D-0.1,1.5),0.05,0.13)
t=0.05
while t<D-0.5: m.add(kick(),t,0.12 if t<K['b2'] else 0.17);m.add(hat(m.rng),t+0.3,0.03);t+=0.6
m.add(whoosh(m.rng,0.9),1.0,0.4)
for k in ['b2','b3','b4','b5','b6']: m.add(whoosh(m.rng,0.5),K[k]-0.35,0.3)
m.add(riser(1.2),K['pull']-1.2,0.1);m.add(thud(0.3),K['pull'],0.6);m.add(pop(1200),K['pull']+0.05,0.3)
m.add(chord([523,659,784],1.2,1.2),K['clot'],0.2)
n=m.rng.standard_normal(int(0.05*SR))*np.exp(-T(0.05)*80);m.add(n,K['cut']+0.1,0.6);m.add(tick(2500,0.03),K['cut']+0.2,0.3)
m.add(chord([392,494,587],1.2,1.2),K['dis'],0.25)
m.add(chord([523,659,784,1047],1.5,1.5),K['b6'],0.3)
m.save('music.wav')
