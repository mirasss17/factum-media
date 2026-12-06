import sys,json,numpy as np;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));D=J['DUR'];m=Mix(D,41);K={e['k']:e['t'] for e in J['EV']}
def pad(fs,d,att=1.0): tt=T(d); return sum(np.sin(2*np.pi*f*tt)*(1+0.2*np.sin(2*np.pi*0.25*tt+f)) for f in fs)/len(fs)*np.minimum(1,tt/att)*np.minimum(1,(d-tt)/1.0)
def wind(d): n=m.rng.standard_normal(int(d*SR)); n=np.convolve(n,np.ones(60)/60,'same'); tt=T(d); return n*(0.6+0.4*np.sin(2*np.pi*0.3*tt))
def rain(d): n=m.rng.standard_normal(int(d*SR)); n=n-np.convolve(n,np.ones(6)/6,'same'); return n*0.5
def bird(f): tt=T(0.25); return np.sin(2*np.pi*(f+f*0.3*np.sin(2*np.pi*14*tt))*tt)*np.exp(-tt*10)
# S1 falling: wind + dark pad
m.add(wind(K['s2']),0,0.5);m.add(pad([110,130.8,164.8],K['s2']),0,0.25)
m.add(thud(1.0),0.1,0.6);m.add(whoosh(m.rng,1.0),K['km']-0.3,0.6);m.add(riser(2.0),K['seat']-0.5,0.08)
# S2 plane: engine hum + calm pad, storm from peru
d=K['bolt']-K['s2'];tt=T(d);m.add(np.sin(2*np.pi*95*tt)*0.4+np.sin(2*np.pi*190*tt)*0.2,K['s2'],0.25);m.add(pad([146.8,220,261.6],d),K['s2'],0.2)
m.add(rain(K['wake']-K['peru']),K['peru'],0.18);m.add(thud(2.0),K['peru']+0.6,0.35)
# bolt
n=m.rng.standard_normal(int(1.5*SR))*np.exp(-T(1.5)*3);m.add(n,K['bolt'],0.8);m.add(thud(2.0),K['bolt'],1.0)
m.add(wind(K['wake']-K['yul']),K['yul'],0.6);m.add(pad([98,116.5,146.8],K['wake']-K['bolt']),K['bolt'],0.25)
# jungle: birds + soft marimba-like theme
jd=K['s7']-K['wake'];m.add(pad([196,246.9,293.7],K['s5']-K['wake']),K['wake'],0.15)
for i in range(int(jd/1.3)): m.add(bird(1800+m.rng.uniform(0,1600)),K['wake']+0.5+i*1.3+m.rng.uniform(0,0.5),0.06,m.rng.uniform(-0.8,0.8))
for t0,ic in [(K['kl'],0),(K['gl'],1),(K['sa'],2)]: m.add(pop(700+ic*150),t0,0.3)
m.add(chord([164.8,196,246.9],1.5,1.5),K['none'],0.3)
# hope theme (dad)
mel=[392,440,523,587,523,440,392,330];b=0.42;t=K['s5'];i=0
while t<K['s7']-0.3:
    if i%2==0: m.add(pluck(mel[(i//2)%8],0.6),t,0.12)
    if i%4==0: m.add(pluck(98 if (i//8)%2==0 else 130.8,0.8),t,0.16)
    t+=b;i+=1
m.add(chord([523,659,784],1.5,2),K['ruch'],0.25)
# water
d=K['s8']+4-K['voda'];n=m.rng.standard_normal(int(d*SR));n=np.convolve(n,np.ones(25)/25,'same')*(0.7+0.3*np.sin(2*np.pi*0.7*T(d)));m.add(n,K['voda'],0.25)
for t0 in [K['d1'],K['d2'],K['d5']]: m.add(tick(1400,0.1),t0,0.35)
m.add(chord([110,138.6,164.8],1.5,1.2),K['rana'],0.3);m.add(thud(0.6),K['food'],0.4)
# night: crickets + low drone + heartbeat
d=K['s8']-K['s7'];tt=T(d);cr=np.sin(2*np.pi*4200*tt)*(np.sin(2*np.pi*28*tt)>0.6)*(np.sin(2*np.pi*0.8*tt)>0);m.add(cr,K['s7'],0.05);m.add(pad([73.4,87.3,110],d),K['s7'],0.3)
t=K['lie']
while t<K['s8']-0.3: m.add(kick(),t,0.35);m.add(kick(),t+0.22,0.22);t+=1.1
# rescue
m.add(riser(1.0),K['s8']-1.0,0.12);m.add(chord([392,494,587],1.0,2),K['s8'],0.3);m.add(whoosh(m.rng,0.5),K['lumb'],0.3)
m.add(chord([523,659,784,1047],2.0,1.5),K['save'],0.45);m.add(thud(0.8),K['save'],0.5)
# recap theme warm
t=K['save'];i=0;mel=[523,587,659,784,659,587,523,440]
while t<D-0.5:
    if i%2==0: m.add(pluck(mel[(i//2)%8],0.6),t,0.12)
    if i%4==0: m.add(pluck(130.8 if (i//8)%2==0 else 174.6,0.9),t,0.18)
    t+=0.4;i+=1
for k in ['s9','km2','d11']: m.add(pop(850),K[k],0.3)
m.add(chord([523,659,784],1.2),K['q'],0.35)
m.save('music.wav')
