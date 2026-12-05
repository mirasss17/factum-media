// ---------- f-07 desert world ----------
const SAND='#c9a36a',SANDR='201,163,106',DUNE_D='#1a130c',DUNE_M='#2a1f13',DUNE_L='#3d2d1b';
function desertSky(T,heat=0){screen();const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,heat>0?'#1c0f08':'#070608');gr.addColorStop(.6,heat>0?'#4a2512':'#15100b');gr.addColorStop(1,'#0a0705');g.fillStyle=gr;g.fillRect(0,0,W,H);}
function sun(x,y,r,a=1){glow(x,y,r*4,.35*a,'255,190,110');g.fillStyle=`rgba(255,226,170,${a})`;g.beginPath();g.arc(x,y,r,0,7);g.fill();}
// dune band: baseline y, amplitude, phase offset px, colour
function dune(y,amp,off,col,edge=MUTE){g.fillStyle=col;g.beginPath();g.moveTo(-1500,2600);for(let x=-1500;x<=2600;x+=40){const t=(x+off)/430;g.lineTo(x,y-amp*(Math.sin(t)*.6+Math.sin(t*2.3+1)*.25+Math.sin(t*.37+3)*.4));}g.lineTo(2600,2600);g.closePath();g.fill();
 g.strokeStyle=edge;g.lineWidth=4;g.beginPath();for(let x=-1500;x<=2600;x+=40){const t=(x+off)/430;const yy=y-amp*(Math.sin(t)*.6+Math.sin(t*2.3+1)*.25+Math.sin(t*.37+3)*.4);x==-1500?g.moveTo(x,yy):g.lineTo(x,yy);}g.stroke();}
function dunes(T,drift=0,base=1250){dune(base-220,140,300+drift*.3,DUNE_D,'rgba(233,238,247,.18)');dune(base,170,900+drift*.6,DUNE_M,'rgba(233,238,247,.3)');dune(base+260,200,1600+drift,DUNE_L,'rgba(233,238,247,.45)');}
function sandStorm(T,a,n=140){screen();g.fillStyle=`rgba(${SANDR},${.25*a})`;g.fillRect(0,0,W,H);for(let i=0;i<n;i++){const y=rnd(i+.4)*H,len=40+rnd(i+.8)*160,x=((rnd(i+.1)*W*2-T*(2600+rnd(i)*1800))%(W*2)+W*2)%(W*2)-200;g.strokeStyle=`rgba(240,215,170,${a*(.25+rnd(i+.6)*.6)})`;g.lineWidth=1.5+rnd(i)*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y+len*.18);g.stroke();}}
function flask(x,y,s,level,tilt=0){g.save();g.translate(x,y);g.rotate(tilt);g.scale(s,s);g.lineWidth=8;g.strokeStyle=INK;g.fillStyle='#0b1222';
 g.beginPath();g.roundRect(-70,-150,140,260,40);g.fill();g.stroke();g.fillRect(-26,-200,52,52);g.strokeRect(-26,-200,52,52);
 if(level>0){g.save();g.beginPath();g.roundRect(-62,-142,124,244,34);g.clip();g.fillStyle='rgba(120,190,255,.85)';g.fillRect(-70,102-244*level,140,244*level);g.restore();}g.restore();}
function drop(x,y,s,col=RED,a=1){g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=a;g.fillStyle=col;g.beginPath();g.moveTo(0,-60);g.bezierCurveTo(30,-20,45,10,45,30);g.arc(0,30,45,0,Math.PI);g.bezierCurveTo(-45,10,-30,-20,0,-60);g.fill();glow(0,20,110,.4,'255,90,74');g.restore();}
function bat(x,y,s,T,flap=1,eyes=1){g.save();g.translate(x,y);g.scale(s,s);const f=Math.sin(T*18*flap)*.5*flap;g.fillStyle='#05070c';g.strokeStyle=INK;g.lineWidth=5;
 for(const sd of [-1,1]){g.save();g.scale(sd,1);g.rotate(f*.6);g.beginPath();g.moveTo(10,0);g.quadraticCurveTo(70,-60,150,-30);g.quadraticCurveTo(120,-5,125,20);g.quadraticCurveTo(95,5,85,30);g.quadraticCurveTo(55,10,40,35);g.quadraticCurveTo(25,15,10,20);g.closePath();g.fill();g.stroke();g.restore();}
 g.beginPath();g.ellipse(0,10,24,36,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-16,-18);g.lineTo(-22,-44);g.lineTo(-4,-24);g.moveTo(16,-18);g.lineTo(22,-44);g.lineTo(4,-24);g.stroke();
 if(eyes>0){g.fillStyle=`rgba(255,90,74,${eyes})`;g.beginPath();g.arc(-9,0,5,0,7);g.arc(9,0,5,0,7);g.fill();glow(0,0,40,.5*eyes,'255,90,74');}g.restore();}
function shrine(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#120d08';g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.moveTo(-200,0);g.lineTo(-200,-180);g.quadraticCurveTo(-200,-420,0,-430);g.quadraticCurveTo(200,-420,200,-180);g.lineTo(200,0);g.closePath();g.fill();g.stroke();
 g.fillStyle='#000';g.beginPath();g.moveTo(-55,0);g.lineTo(-55,-120);g.quadraticCurveTo(0,-190,55,-120);g.lineTo(55,0);g.fill();g.stroke();g.restore();}
function smallPlane(x,y,s,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle='#0b1222';g.strokeStyle=INK;g.lineWidth=7;
 g.beginPath();g.ellipse(0,0,170,26,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(-20,0);g.lineTo(-70,-150);g.lineTo(-30,-150);g.lineTo(50,0);g.lineTo(-30,150);g.lineTo(-70,150);g.closePath();g.fill();g.stroke();
 g.beginPath();g.moveTo(-140,0);g.lineTo(-175,-55);g.lineTo(-155,-55);g.lineTo(-120,0);g.lineTo(-155,55);g.lineTo(-175,55);g.closePath();g.fill();g.stroke();g.restore();}
function goat(x,y,s,T,ph=0){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=INK;g.lineWidth=7;g.lineCap='round';g.fillStyle='#0b1222';
 g.beginPath();g.ellipse(0,-70,70,32,0,0,7);g.fill();g.stroke();const b=Math.sin(T*3+ph)*8;
 for(const lx of [-45,-25,30,50]){g.beginPath();g.moveTo(lx,-45);g.lineTo(lx+(lx>0?b:-b)*.4,0);g.stroke();}
 g.beginPath();g.moveTo(60,-85);g.lineTo(95,-120+b*.3);g.stroke();g.beginPath();g.arc(100,-124+b*.3,16,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(96,-138);g.quadraticCurveTo(80,-170,70,-160);g.stroke();g.restore();}
function prints(x0,y0,x1,y1,n,a,col=INK,small=0){for(let i=0;i<n;i++){const t=i/(n-1),x=lerp(x0,x1,t),y=lerp(y0,y1,t)+(i%2?14:-14);const al=cl(a*n-i);if(al<=0)continue;g.fillStyle=col;g.globalAlpha=al*.8;g.beginPath();small?g.arc(x,y,7,0,7):g.ellipse(x,y,9,16,0.2,0,7);g.fill();if(small){g.beginPath();g.arc(x+12,y,7,0,7);g.fill();}}g.globalAlpha=1;}
function heat(T,a){screen();g.globalAlpha=a*.25;for(let i=0;i<6;i++){g.strokeStyle='rgba(255,226,170,.4)';g.lineWidth=3;g.beginPath();for(let x=0;x<=W;x+=20){const y=1180+i*28+Math.sin(x/60+T*4+i)*6;x?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}g.globalAlpha=1;}
