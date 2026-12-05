import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],23);ev={e['k']:e['t'] for e in J['EV'] if e['k']!='seed'}
# cozy music box waltz-ish
mel=[523.3,659.3,784,659.3,587.3,698.5,880,698.5,523.3,659.3,784,1046.5,987.8,784,659.3,587.3];b=0.42;t=0;i=0
while t<J['DUR']-0.5:
    g=0.1 if not(ev['winter']<=t<ev['share']) else 0.07
    m.add(pluck(mel[i%16],0.5),t,g)
    if i%3==0: m.add(pluck(mel[(i//3*3)%16]/2,0.8),t,0.12)
    t+=b if not(ev['ff']<=t<ev['winter']) else b/2;i+=1
for e in J['EV']:
    if e['k']=='seed': m.add(whoosh(m.rng,0.4),e['t'],0.3); m.add(pop(1200),e['t']+0.55,0.3); m.add(pop(700),e['t']+0.9,0.2)
m.add(riser(2.4),ev['ff'],0.1)
tt=T(3);n=np.convolve(m.rng.standard_normal(len(tt)),np.ones(50)/50,'same');m.add(n*np.sin(np.pi*tt/3),ev['winter'],0.6)
m.add(chord([392,523,659],1.6,1.5),ev['winter']+1.2,0.3)
m.add(chord([523,659,784,1047],1.8,1.2),ev['share'],0.4)
m.add(chord([659,784,988],1.2),ev['cta'],0.4)
m.save('music.wav')
