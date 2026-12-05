import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],22)
mel=[293.7,440,392,440,293.7,440,523.3,440,349.2,440,392,349.2,329.6,392,293.7,329.6];b=60/112;t=0;i=0
while t<J['DUR']-0.6:
    m.add(pluck(mel[i%16],0.3),t,0.11,0.3*np.sin(i))
    if i%2==0: m.add(pluck(mel[(i//4*4)%16]/2,0.5),t,0.12,-0.2)
    if i%4==0: m.add(kick(),t,0.2)
    t+=b/2;i+=1
n=np.convolve(m.rng.standard_normal(m.N),np.ones(60)/60,'same');m.out[:,0]+=n*0.15;m.out[:,1]+=np.roll(n,400)*0.15
for e in J['EV']:
    t=e['t'];k=e['k']
    if k=='grab': m.add(whoosh(m.rng,0.5),t-0.2,0.5); m.add(pop(400),t+0.35,0.4)
    if k=='enter':
        for j in range(6): m.add(tick(300,0.06),t+j*0.17,0.25)
    if k=='drop': m.add(whoosh(m.rng,0.3),t,0.4); m.add(thud(0.5),t+0.42,0.7); m.add(tick(2500,0.08),t+0.6,0.3)
    if k=='cta': m.add(chord([587,740,880,1175],1.4,2),t,0.4)
m.add(chord([523,659,784,1047],1.2,2),9.7+0.5,0.3)
m.save('music.wav')
