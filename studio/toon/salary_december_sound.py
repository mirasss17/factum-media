import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,11);ev={}
for e in J['EV']: ev.setdefault(e['k'],[]).append(e['t'])
def bell(f,d=0.5): tt=T(d); return (np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*f*2.76*tt)+0.2*np.sin(2*np.pi*f*5.4*tt))*np.exp(-tt*7)
def jingle(rng): n=rng.standard_normal(int(0.09*SR)); n=n-np.convolve(n,np.ones(3)/3,'same'); return n*np.exp(-T(0.09)*45)*np.sin(2*np.pi*7000*T(0.09))
# original festive tune (C major, 140bpm), bright part until 'stop'
b=60/140;mel=[659,784,880,784,659,587,523,587,659,659,784,1047,988,880,784,0]
bass=[130.8,174.6,196,130.8];chords=[[261.6,329.6,392],[349.2,440,523],[392,493.9,587],[261.6,329.6,392]]
t=0.0;i=0;stop=ev['stop'][0];cta=ev['cta'][0]
while t<stop-0.1:
    bar=int(t/(4*b))%4
    if i%2==0 and mel[(i//2)%16]: m.add(bell(mel[(i//2)%16],0.45),t,0.13,0.2)
    if i%4==0: m.add(pluck(bass[bar],0.5),t,0.22); m.add(kick(),t,0.25)
    if i%2==1: m.add(jingle(m.rng),t,0.10,-0.3)
    if i%8==0: m.add(chord(chords[bar],4*b,1.2),t,0.08)
    t+=b/2;i+=1
# sad night pad stop..cta
tt=T(cta-stop);pad=sum(np.sin(2*np.pi*f*tt)*(1+0.3*np.sin(2*np.pi*0.3*tt)) for f in [110,130.8,164.8])/3*np.minimum(1,tt/0.8)
m.add(pad,stop,0.18)
t=ev['jan'][0]
while t<cta-0.5: m.add(tick(1200,0.06),t,0.12); t+=1.0
# music box at plead
mb=[523,659,784,659,587,523,494,523];t=ev['plead'][0]
for k,f in enumerate(mb): m.add(bell(f*2,0.7),t+k*0.45,0.07)
# CTA warm return
t=cta;i=0
while t<D-0.3:
    if i%2==0 and mel[(i//2)%16]: m.add(bell(mel[(i//2)%16],0.45),t,0.11)
    if i%4==0: m.add(pluck(bass[(i//8)%4],0.5),t,0.2)
    if i%2==1: m.add(jingle(m.rng),t,0.08)
    t+=b/2;i+=1
# sfx
m.add(thud(0.5),ev['land'][0],0.5);m.add(pop(700),ev['land'][0],0.35);m.add(chord([784,988,1175],0.8,4),ev['land'][0]+0.05,0.2)
for k in range(6): m.add(tick(2400 if k%2 else 1800,0.05),ev['tick'][0]+k*0.25,0.2)
m.add(whoosh(m.rng,0.5),ev['grab'][0]-0.2,0.5)
for t0 in ev['rip']:
    n=m.rng.standard_normal(int(0.22*SR));n=n*np.exp(-T(0.22)*14);m.add(n,t0+0.25,0.28)
    m.add(tick(2600,0.15)+tick(3900,0.15),t0+0.6,0.22);m.add(whoosh(m.rng,0.3),t0+0.1,0.3)
m.add(thud(1.0),ev['stop'][0],0.8);m.add(chord([98,116.5,146.8],1.6,1.5),ev['jan'][0],0.35)
m.add(pop(500),ev['pig'][0],0.35);m.add(bell(1568,0.6),ev['pig'][0]+0.9,0.12)
m.add(chord([523,659,784],1.2),cta,0.3)
m.save('music.wav')
