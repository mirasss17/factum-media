import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],9);ev={e['k']:e['t'] for e in J['EV']}
F0,F1,BK,CTA=ev['jump'],ev['arrive'],ev['back'],ev['cta']
# space pad
tt=T(J['DUR']); m.add(sum(np.sin(2*np.pi*f*tt+0.5*np.sin(2*np.pi*0.2*tt)) for f in [55,82.4,110,164.8])*0.25*np.minimum(1,tt/1.5),0,0.5)
beat(m,F0,CTA,110,0.3,prog=[[110,130.8,164.8],[98,123.5,146.8],[87.3,110,130.8],[82.4,103.8,123.5]])
# wind rush follows speed (sin)
n=np.convolve(m.rng.standard_normal(int((F1-F0)*SR)),np.ones(25)/25,'same'); tt=T(F1-F0); env=np.sin(np.pi*tt/(F1-F0))**1.5
m.add(n*env*1.4,F0,0.5)
m.add(whoosh(m.rng,0.5),F0-0.1,0.6); m.add(pop(500),F0,0.4)
m.add(thud(1.5),ev['core'],0.7); m.add(chord([220,330,440],2,1.5),ev['core'],0.3)
m.add(chord([523,659,784,1047],1.5,2),F1,0.4); m.add(m.rng.standard_normal(int(0.6*SR))*np.exp(-T(0.6)*6)*0.3,F1,0.4)  # splash
n=np.convolve(m.rng.standard_normal(int(3*SR)),np.ones(25)/25,'same'); tt=T(3); m.add(n*np.sin(np.pi*tt/3)*0.8,BK,0.35)
m.add(pop(700),ev['note'],0.3)
m.add(chord([659,784,988],1.2),CTA,0.4)
m.save('sound.wav')
