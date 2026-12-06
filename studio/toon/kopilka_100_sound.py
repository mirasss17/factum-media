import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,45);E=J['EV'];K={e['k']:e['t'] for e in E if e['k']!='coin'}
# bouncy groove accelerating
t=0.05;i=0;mel=[523,659,784,659,587,698,880,698]
while t<K['but']-0.1:
    b=0.4 if t<K['year'] else 0.3
    if i%2==0: m.add(kick(),t,0.3)
    m.add(hat(m.rng),t+b/2,0.06)
    m.add(pluck(mel[i%8],0.25),t,0.07)
    if i%4==0: m.add(pluck(130.8 if (i//8)%2==0 else 98,0.5),t,0.16)
    t+=b;i+=1
for e in E:
    if e['k']=='coin': m.add(tick(2600,0.05),e['t'],0.25);m.add(pluck(1975,0.2),e['t']+0.02,0.12)
tt=K['y0']
while tt<K['y365']: m.add(tick(2400+m.rng.uniform(0,600),0.04),tt,0.12);tt+=0.07
m.add(thud(0.4),0.05,0.45);m.add(chord([523,659,784],0.8,1),0.05,0.2)
m.add(chord([523,659,784],1.0,1.2),K['m30'],0.3);m.add(pop(800),K['year'],0.3)
m.add(riser(3.0),K['y0'],0.07);m.add(chord([523,659,784,1047],1.3,1.5),K['y365'],0.4)
m.add(thud(1.2),K['but'],0.9);m.add(chord([110,130.8,155.6],2.0,1.5),K['but'],0.3)
m.add(pop(500),K['twist'],0.3);m.add(pop(700),K['twist']+0.25,0.3)
# tension sad trombone-ish
for k,f in enumerate([392,370,349,311]): m.add(pluck(f,0.5 if k<3 else 1.0),K['twist']+0.7+k*0.4,0.18)
m.add(whoosh(m.rng,0.4),K['cta']-0.3,0.3);m.add(chord([523,659,784],1.5,1.5),K['cta'],0.3)
m.save('music.wav')
