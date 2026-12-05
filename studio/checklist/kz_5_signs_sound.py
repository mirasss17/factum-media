import sys,json;sys.path.insert(0,'/home/claude/lib');from sfx import *
J=json.load(open('ev.json'));m=Mix(J['DUR'],10)
# upbeat dombra-ish plucks 124bpm (own melody)
mel=[293.7,440,392,440,293.7,440,523.3,440, 349.2,440,392,349.2,329.6,392,293.7,329.6]
b=60/124;t=0;i=0
while t<J['DUR']-0.6:
    m.add(pluck(mel[i%16],0.3),t,0.16,0.3*np.sin(i))
    if i%2==0: m.add(pluck(mel[(i//4*4)%16]/2,0.5),t,0.15,-0.2)
    if i%4==0: m.add(kick(),t,0.3)
    if i%4==2: m.add(hat(m.rng),t,0.1)
    t+=b/2;i+=1
for e in J['EV']:
    if e['k']=='row': m.add(whoosh(m.rng,0.3),e['t']-0.1,0.3); m.add(pop(800),e['t'],0.3); m.add(tick(1800,0.1)+tick(2700,0.1),e['t']+0.5,0.3)
    if e['k']=='fin': m.add(thud(),e['t'],0.6); m.add(chord([587,740,880,1175],1.5,2),e['t'],0.45)
m.save('sound.wav')
