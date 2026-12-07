import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,49);K={e['k']:e['t'] for e in J['EV']}
def pad(fs,d,att=1.0): tt=T(d); return sum(np.sin(2*np.pi*f*tt)*(1+0.2*np.sin(2*np.pi*0.25*tt+f)) for f in fs)/len(fs)*np.minimum(1,tt/att)*np.minimum(1,(d-tt)/1.0)
m.add(pad([110,164.8,220],K['b8']-0.2,2.0),0.05,0.13)
m.add(pad([98,146.8,196],K['b9']-K['b8'],1.0),K['b8'],0.12)
m.add(pad([110,164.8,220],D-K['b9']-0.1,1.5),K['b9'],0.12)
t=0.05
while t<D-0.5:
    if not (K['dead']-0.3<t<K['b9']): m.add(kick(),t,0.14 if t<K['b6'] else 0.18);m.add(hat(m.rng),t+0.3,0.03)
    t+=0.6
for k in ['b2','b3','b4','b5','b6','b7','b9','b10']: m.add(whoosh(m.rng,0.5),K[k]-0.35,0.3)
m.add(pop(1200),K['cap'],0.4);m.add(chord([523,659,784],1.0,1.0),K['prize'],0.25)
m.add(riser(2.0),K['num']-2.0,0.12);m.add(thud(0.3),K['num'],0.6);m.add(chord([523,659,784,1047],1.5,1.5),K['num'],0.3)
m.add(pop(900),K['two'],0.35)
for i in range(12): m.add(tick(1500+i*40,0.03),K['k800']-1.2+i*0.12,0.12)
m.add(thud(0.3),K['k800']+0.2,0.5)
m.add(chord([220,261.6,311],1.2,1.2),K['cold'],0.25);m.add(thud(0.3),K['nocode'],0.5)
m.add(chord([329.6,392,493.9],1.5,1.5),K['spend'],0.2)
m.add(chord([523,659,784,1047],1.5,1.5),K['cta'],0.3)
m.save('music.wav')
