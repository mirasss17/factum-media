import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],7);ev={}
for e in J['EV']: ev.setdefault(e['k'],[]).append(e['t'])
GO,SLAM,AL,CTA=ev['go'][0],ev['slam'][0],ev['alert'][0],ev['cta'][0]
# tense pulse 120bpm 8ths low synth until slam
b=0.25;t=0;i=0
while t<SLAM:
    tt=T(0.22);f=55 if (i//8)%2==0 else 58.3
    m.add((np.sign(np.sin(2*np.pi*f*tt))*0.5+np.sin(2*np.pi*2*f*tt))*np.exp(-tt*10),t,0.12)
    if i%4==0: m.add(kick(),t,0.3)
    if i%2==1: m.add(hat(m.rng),t,0.08,0.3)
    t+=b;i+=1
# keys
for t0 in ev['type']:
    t=t0
    while t<t0+0.6: m.add(hat(m.rng)*2,t,0.25,m.rng.uniform(-.3,.3)); t+=m.rng.uniform(0.05,0.09)
for t0 in ev['ok']: m.add(tick(1500,0.1)+tick(2250,0.1),t0,0.3); m.add(tick(1500,0.1),t0+0.09,0.2)
# door + wind
m.add(whoosh(m.rng,1.2),GO,0.6)
n=np.convolve(m.rng.standard_normal(int((J['DUR']-SLAM)*SR)),np.ones(40)/40,'same'); tt=T(J['DUR']-SLAM); m.add(n*(0.6+0.4*np.sin(2*np.pi*0.7*tt))*np.minimum(1,tt/0.2),SLAM,0.6)
m.add(thud(0.6),SLAM,1.0); m.add(m.rng.standard_normal(int(0.08*SR))*np.exp(-T(0.08)*40),SLAM,0.5)
# alarm siren
tt=T(CTA-AL+0.3); m.add(np.sign(np.sin(2*np.pi*(700+250*np.sign(np.sin(2*np.pi*2.5*tt)))*tt))*0.4,AL,0.18)
m.add(thud(1.2),AL,0.8)
m.add(chord([392,494,587],1.5,2),CTA,0.45)
m.save('sound.wav')
