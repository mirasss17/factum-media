import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,44);E=J['EV'];K={e['k']:e['t'] for e in E}
def pad(fs,d,att=1.0): tt=T(d); return sum(np.sin(2*np.pi*f*tt)*(1+0.2*np.sin(2*np.pi*0.25*tt+f)) for f in fs)/len(fs)*np.minimum(1,tt/att)*np.minimum(1,(d-tt)/1.0)
# lofi night groove
b=0.5;t=0.0;i=0;ch=[[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7],[164.8,196,246.9]]
while t<K['doom']-0.1:
    if i%2==0: m.add(kick(),t,0.22)
    m.add(hat(m.rng),t+b/2,0.04)
    if i%4==0: m.add(chord(ch[(i//4)%4],1.9,0.8),t,0.10)
    t+=b;i+=1
for e in E:
    if e['k'].startswith('mom') and e['t']>0: m.add(pluck(1318,0.25),e['t'],0.25);m.add(pluck(1760,0.25),e['t']+0.08,0.2)
    if e['k'].startswith('you'): m.add(whoosh(m.rng,0.25),e['t']-0.05,0.18);m.add(pop(900),e['t'],0.2)
    if e['k'].startswith('type'):
        tt=e['t']
        while tt<e['t']+0.6: m.add(tick(3000,0.03),tt,0.08);tt+=0.11
m.add(pluck(1318,0.25),0.05,0.25)
m.add(thud(0.5),K['hat']+0.45,0.45);m.add(pop(500),K['hat']+0.5,0.25)
m.add(riser(1.5),K['panic']-0.2,0.06);m.add(chord([233,277,330],1.2,1),K['panic'],0.2)
m.add(tick(2400,0.06),K['photo']-0.1,0.4)  # camera shutter
m.add(thud(1.2),K['doom'],0.8);m.add(chord([110,130.8,155.6],2.5,1.5),K['doom'],0.35)
m.add(whoosh(m.rng,0.4),K['shock'],0.35);m.add(pop(1100),K['shock'],0.3)
m.add(chord([523,659,784],1.5,1.5),K['cta'],0.3)
m.save('music.wav')
