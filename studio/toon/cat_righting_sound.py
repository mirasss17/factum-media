import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],24);ev={e['k']:e['t'] for e in J['EV'] if e['k']!='step'}
# playful pizzicato + slow-mo pad
prog=[[261.6,329.6,392],[293.7,349.2,440],[246.9,293.7,392],[261.6,329.6,392]];b=0.5;t=0;i=0
while t<J['DUR']-0.5:
    slow=ev['slow']<=t<ev['land']
    ch=prog[int(t/(4*b))%4];m.add(pluck(ch[i%3]*(1 if slow else 2),0.5 if slow else 0.3),t,0.1)
    if i%2==0: m.add(pluck(ch[0]/2,0.6),t,0.12)
    t+=b*(1.5 if slow else 0.5);i+=1
tt=T(ev['land']-ev['slow']);m.add(sum(np.sin(2*np.pi*f*tt) for f in [110,165,220])*0.25*np.sin(np.pi*tt/tt[-1]),ev['slow'],0.4)
m.add(whoosh(m.rng,1.0),ev['slow']-0.3,0.5)
for e in J['EV']:
    if e['k']=='step': m.add(whoosh(m.rng,0.6),e['t']+0.2,0.35); m.add(pop(800),e['t'],0.3)
m.add(thud(0.6),ev['land'],0.8);m.add(pop(500),ev['land']+0.05,0.4)
m.add(chord([523,659,784],1.4,2),ev['fact'],0.35);m.add(chord([659,784,988],1.2),ev['cta'],0.4)
m.save('music.wav')
