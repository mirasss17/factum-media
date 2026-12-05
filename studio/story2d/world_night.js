// ---------- f-08 night room world ----------
const PH='rgba(150,190,255,';
function night(T,a=1){screen();g.fillStyle='#050609';g.fillRect(0,0,W,H);}
function roomBG(T,lamp=0){night(T);g.strokeStyle='rgba(233,238,247,.12)';g.lineWidth=4;
 g.strokeRect(120,420,360,470);g.beginPath();g.moveTo(300,420);g.lineTo(300,890);g.moveTo(120,655);g.lineTo(480,655);g.stroke(); // window
 g.fillStyle='rgba(150,170,220,.06)';g.fillRect(124,424,352,462);
 g.strokeStyle='rgba(233,238,247,.25)';g.beginPath();g.moveTo(-200,1420);g.lineTo(1300,1420);g.stroke();}
function bed(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=INK;g.lineWidth=7;g.fillStyle='#0b0e16';
 g.beginPath();g.roundRect(-380,-90,760,110,18);g.fill();g.stroke();g.beginPath();g.roundRect(-400,-220,40,260,10);g.fill();g.stroke();
 g.beginPath();g.roundRect(-340,-140,170,60,26);g.fill();g.stroke();g.beginPath();g.moveTo(-170,-90);g.quadraticCurveTo(80,-150,380,-90);g.stroke();g.restore();}
function sleeper(x,y,s,T,up=0){// lying man; up 0..1 sits up
 const p={lean:-1.45+up*1.4,head:-.1+up*.2,la:.4,lb:-.3,ra:-.2,rb:.3,ll:1.5-up*.0,lk:.05,rl:1.5,rk:-.05};
 return man(x,y,s,breathe(p,T,2));}
function phone(x,y,s,T,o={}){g.save();g.translate(x,y);g.scale(s,s);const ring=o.ring||0;if(ring)g.rotate(Math.sin(T*60)*.05*ring);
 g.fillStyle='#090b12';g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.roundRect(-110,-220,220,440,34);g.fill();g.stroke();
 const lit=o.lit??1;if(lit>0){g.fillStyle=`rgba(20,28,48,${lit})`;g.beginPath();g.roundRect(-96,-200,192,400,22);g.fill();glow(0,0,320,.35*lit,'150,190,255');
  if(o.text){g.globalAlpha=lit;T_(o.text,0,-80,26,MUTE,700);}
  if(o.name){g.globalAlpha=lit;T_(o.name,0,-30,34,INK,900);}
  if(o.btn){g.globalAlpha=lit;g.fillStyle=RED;g.beginPath();g.arc(-50,130,30,0,7);g.fill();g.fillStyle=o.press?'#7dff9a':'#3fd46a';g.beginPath();g.arc(50,130,30*(o.press?1.25:1),0,7);g.fill();}
  if(o.wave){g.globalAlpha=lit;g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(let i=0;i<=40;i++){const xx=-80+i*4,yy=40+Math.sin(i*.8+T*12)*o.wave*30*Math.sin(i/40*Math.PI);i?g.lineTo(xx,yy):g.moveTo(xx,yy);}g.stroke();}
  g.globalAlpha=1;}
 if(ring){for(const sd of[-1,1]){g.strokeStyle=`rgba(233,238,247,${.6*ring})`;g.lineWidth=5;for(let k=0;k<2;k++){g.beginPath();g.arc(0,-60,150+k*40+((T*80)%40),sd>0?-.5:Math.PI-.5,sd>0?.5:Math.PI+.5);g.stroke();}}}
 g.restore();}
function clock(x,y,s,txt,a=1,col=RED){g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=a;g.fillStyle='#08090d';g.strokeStyle='rgba(233,238,247,.35)';g.lineWidth=5;g.beginPath();g.roundRect(-230,-90,460,180,24);g.fill();g.stroke();
 g.font='900 130px "SF Mono",Menlo,Consolas,monospace';g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.shadowColor=col;g.shadowBlur=30;g.fillText(txt,0,8);g.shadowBlur=0;g.restore();}
function sim(x,y,s,r=0){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.fillStyle='#0b1222';g.strokeStyle=INK;g.lineWidth=6;g.beginPath();g.moveTo(-70,-100);g.lineTo(40,-100);g.lineTo(70,-70);g.lineTo(70,100);g.lineTo(-70,100);g.closePath();g.fill();g.stroke();g.strokeStyle=SAND2;g.strokeRect(-35,-20,70,60);g.restore();}
const SAND2='#c9a36a';
function car(x,y,s,crushed=0){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0b1222';g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.moveTo(-220,0);g.lineTo(-220,-60);g.lineTo(-120,-70);g.lineTo(-70,-130+crushed*70);g.lineTo(90,-130+crushed*20);g.lineTo(150,-70);g.lineTo(220,-60);g.lineTo(220,0);g.closePath();g.fill();g.stroke();
 for(const wx of[-130,130]){g.beginPath();g.arc(wx,0,40,0,7);g.fill();g.stroke();}g.restore();}
function truck(x,y,s){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0b1222';g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.rect(-400,-260,520,260);g.fill();g.stroke();g.beginPath();g.moveTo(120,0);g.lineTo(120,-200);g.lineTo(230,-200);g.lineTo(290,-110);g.lineTo(290,0);g.closePath();g.fill();g.stroke();for(const wx of[-300,-180,200]){g.beginPath();g.arc(wx,0,46,0,7);g.fill();g.stroke();}g.restore();}
function older(x,y,S,T){const p=breathe({lean:.22,head:.35,la:.25,lb:-.15,ra:-.15,rb:.2,ll:.15,lk:-.05,rl:-.15,rk:.05},T,2);return man(x,y,S,p,{headCol:'#6b7280'});}
function tvNews(x,y,s,T,lt){g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#0b0e16';g.strokeStyle=INK;g.lineWidth=8;g.beginPath();g.roundRect(-420,-260,840,520,20);g.fill();g.stroke();
 g.save();g.beginPath();g.rect(-400,-240,800,480);g.clip();g.fillStyle='#10131c';g.fillRect(-400,-240,800,480);const k=eob(cl(lt*1.2));truck(lerp(-700,-60,k),120,.8);car(260,120,.9,cl(lt*1.2-.7));if(lt>.8&&lt<1.1){g.fillStyle='rgba(255,90,74,.5)';g.fillRect(-400,-240,800,480);}
 g.fillStyle=RED;g.fillRect(-400,170,800,70);g.font='900 40px Inter,Arial';g.fillStyle=INK;g.textAlign='left';g.fillText('СРОЧНО · ДТП НА ТРАССЕ',-380,208);g.restore();g.restore();}
