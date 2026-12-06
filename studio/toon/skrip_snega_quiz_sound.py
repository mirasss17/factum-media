import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,23);ev={}
for e in J['EV']: ev.setdefault(e['k'],[]).append(e['t'])
def bell(f,d=0.5): tt=T(d); return (np.sin(2*np.pi*f*tt)+0.4*np.sin(2*np.pi*f*2.76*tt))*np.exp(-tt*7)
def crunch(rng,d=0.25,f=3000):
    n=rng.standard_normal(int(d*SR));env=np.zeros_like(n)
    for k in range(9):
        i=int(rng.uniform(0,0.8)*len(n));env[i:i+int(0.012*SR)]+=1
    sq=np.sin(2*np.pi*f*T(d)*(1+0.3*np.sin(2*np.pi*40*T(d))))
    return (n*0.5+sq)*np.convolve(env,np.ones(80)/80,'same')
# quiz music: playful staccato (Dm pentatonic), stops for countdown
b=60/124;mel=[587,698,880,698,587,523,440,523];t=0;i=0
while t<ev['cd'][0]-0.1:
    if i%2==0: m.add(bell(mel[(i//2)%8]*2,0.3),t,0.07)
    if i%4==0: m.add(pluck(146.8 if (i//8)%2==0 else 110,0.4),t,0.2)
    t+=b/2;i+=1
for t0 in ev['cd']: m.add(tick(1500,0.08),t0,0.45); m.add(tick(1500,0.05),t0+0.5,0.2)
m.add(riser(0.8),ev['rev'][0]-0.8,0.12)
m.add(chord([523,659,784,1047],1.4,2.5),ev['rev'][0],0.45);m.add(thud(0.6),ev['rev'][0],0.6)
# explainer bed: soft pad + light pulse
t=ev['zoom'][0];tt=T(ev['cta'][0]-t);m.add(sum(np.sin(2*np.pi*f*tt) for f in [146.8,220,293.7])/3*np.minimum(1,tt/0.6),t,0.12)
m.add(whoosh(m.rng,0.6),ev['zoom'][0]-0.2,0.4)
m.add(chord([880,1109],0.8,4)*0.6,ev['mute'][0],0.15)
m.add(whoosh(m.rng,0.4),ev['freeze'][0]-0.1,0.3);m.add(bell(2093,0.8),ev['freeze'][0],0.12)
m.add(crunch(m.rng,0.35,2600),ev['crack'][0],0.45)
for k in range(5): m.add(crunch(m.rng,0.22,2200+k*200),ev['rub'][0]+k*0.28,0.3)
m.add(crunch(m.rng,0.5,3200),ev['skrip'][0],0.75);m.add(thud(0.5),ev['skrip'][0],0.5)
t=ev['cta'][0];i=0
while t<D-0.3:
    if i%2==0: m.add(bell(mel[(i//2)%8]*2,0.3),t,0.07)
    if i%4==0: m.add(pluck(146.8,0.4),t,0.18)
    t+=b/2;i+=1
m.add(pop(800),ev['cta'][0],0.3);m.add(pop(600),0.15,0.3)
m.save('music.wav')
