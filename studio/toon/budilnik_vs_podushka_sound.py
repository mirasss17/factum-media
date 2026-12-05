import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],21);ev=J['EV']
# morning ukulele-ish plucks, C - Am - F - G, 100bpm
prog=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]];b=0.6;t=0;i=0
while t<J['DUR']-0.5:
    ch=prog[int(t/(4*b))%4]
    for k,f in enumerate(ch): m.add(pluck(f*2 if i%2 else f,0.4),t+k*0.025,0.09)
    if i%2==0: m.add(pluck(ch[0]/2,0.6),t,0.14)
    t+=b/2;i+=1
def ring(t0,d):
    tt=T(d);s=(np.sin(2*np.pi*2400*tt)+np.sin(2*np.pi*3100*tt))*(np.sin(2*np.pi*22*tt)>0)*0.5;m.add(s,t0,0.11)
ring(0.0,2.4);ring(5.5,2.2);ring(10.9,2.7)
m.add(whoosh(m.rng,0.8),10.6,0.6);m.add(riser(0.8),10.4,0.1)
m.add(thud(0.8),13.3,0.7)
m.add(chord([523,659,784],1.2,2),16.0,0.45)
for e in ev:
    if e['k']=='say': m.add(pop(900 if e['who']=='A' else 500),e['t'],0.2)
m.save('music.wav')
