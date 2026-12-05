// toon.js — tiny cartoon kit for 1080x1920 canvas reels (Factum).
// Usage: <script src="toon.js"></script> then T.init(ctx). All draw fns are deterministic in time t.
(function(){
const T={};let x;
T.init=c=>{x=c;};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
T.cl=cl;
T.ease=t=>1-Math.pow(1-cl(t),3);
T.eio=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
T.back=(t,s=1.8)=>{t=cl(t);return 1+(s+1)*Math.pow(t-1,3)+s*Math.pow(t-1,2)};
T.elastic=t=>{t=cl(t);if(t===0||t===1)return t;return Math.pow(2,-10*t)*Math.sin((t*10-0.75)*(2*Math.PI)/3)+1};
T.wob=(t,f=3,a=1,ph=0)=>Math.sin(t*f+ph)*a;
T.rnd=seed=>{let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280;}};
T.rr=(X,Y,w,h,r)=>{x.beginPath();x.roundRect(X,Y,w,h,r);};
T.EMO='"Noto Color Emoji"';
// deterministic blink: returns 0..1 eyelid closed amount
T.blink=(t,seed=0)=>{const p=3.3+seed%1.7;const k=((t+seed*1.37)%p);return k<0.14?Math.sin(k/0.14*Math.PI):0;};
// talk mouth openness from time (speaking windows [[a,b],...])
T.talk=(t,wins)=>{for(const [a,b] of wins){if(t>=a&&t<b){const k=t-a;return 0.25+0.75*Math.abs(Math.sin(k*13))*(0.6+0.4*Math.sin(k*5.3));}}return 0;};
// ---------- text ----------
T.text=(s,X,Y,o={})=>{const size=o.size||64,font=o.font||'U9',w=o.weight||900;x.save();x.font=`${w} ${size}px ${font}, ${T.EMO}`;x.textAlign=o.align||'center';x.textBaseline='middle';
 if(o.stroke!==false&&o.stroke!==undefined||o.sticker){x.lineJoin='round';x.lineWidth=o.lw||size*0.22;x.strokeStyle=o.stroke||'#1b1030';if(o.shadow!==false){x.save();x.translate(0,size*0.08);x.strokeText(s,X,Y);x.restore();}x.strokeText(s,X,Y);}
 x.fillStyle=o.color||'#fff';x.fillText(s,X,Y);x.restore();};
// sticker title: white text with thick dark outline, pop-in scale
T.sticker=(s,X,Y,size,t0,t,o={})=>{const p=o.static?1:T.back((t-t0)/0.35,2.2);if(p<=0)return;x.save();x.translate(X,Y);x.rotate(o.rot||0);x.scale(p,p);T.text(s,0,0,{size,sticker:true,color:o.color||'#fff',stroke:o.stroke||'#1b1030',font:o.font,weight:o.weight});x.restore();};
// speech bubble with tail to (tx,ty); lines: [str], pops in at t0, out at t1
T.bubble=(lines,cx,cy,tx,ty,t,t0,t1,o={})=>{const a=(t0<=0?1:cl((t-t0)/0.12))*(1-cl((t-t1+0.15)/0.15));if(a<=0)return;const p=t0<=0?1:T.back((t-t0)/0.3,2.2);
 const size=o.size||54,font=o.font||'M',w=o.weight||800;x.save();x.font=`${w} ${size}px ${font}, ${T.EMO}`;let bw=Math.max(...lines.map(l=>x.measureText(l).width))+size*1.4;const lh=size*1.25,bh=lines.length*lh+size*0.9;
 x.globalAlpha=a;x.translate(tx,ty);x.scale(p,p);x.translate(-tx,-ty);
 const bx=cx-bw/2,by=cy-bh/2;x.fillStyle='rgba(20,10,40,.25)';T.rr(bx+6,by+12,bw,bh,size*0.8);x.fill();
 x.fillStyle=o.bg||'#fff';x.strokeStyle=o.line||'#1b1030';x.lineWidth=7;
 // tail
 const bxm=Math.max(bx+60,Math.min(bx+bw-60,tx));x.beginPath();x.moveTo(bxm-34,cy+bh/2-6);x.quadraticCurveTo(bxm,cy+bh/2+20,tx,ty);x.quadraticCurveTo(bxm+10,cy+bh/2+10,bxm+30,cy+bh/2-6);x.closePath();x.fill();x.stroke();
 T.rr(bx,by,bw,bh,size*0.8);x.fill();x.stroke();
 x.fillStyle=o.bg||'#fff';x.fillRect(bxm-30,cy+bh/2-12,60,10);
 x.fillStyle=o.color||'#1b1030';x.textAlign='center';x.textBaseline='middle';lines.forEach((l,i)=>x.fillText(l,cx,by+size*0.45+lh*(i+0.5)));x.restore();};
// ---------- face ----------
// eyes at (X,Y) relative, size s; o: look[-1..1,-1..1], blink 0..1, mood: 'happy'|'angry'|'sad'|'shock'|'sleepy'|'smug'
T.eyes=(X,Y,s,o={})=>{const lk=o.look||[0,0],bl=o.blink||0,gap=o.gap||0.95;const mood=o.mood||'happy';
 for(const d of [-1,1]){const ex=X+d*s*gap,ey=Y;const rw=s*0.62,rh=s*(mood==='shock'?0.9:0.78);
  x.save();x.beginPath();x.ellipse(ex,ey,rw,rh,0,0,7);x.fillStyle='#fff';x.fill();x.lineWidth=s*0.09;x.strokeStyle='#1b1030';x.stroke();x.clip();
  const pr=s*(mood==='shock'?0.26:0.36);const px=ex+lk[0]*rw*0.45,py=ey+lk[1]*rh*0.4+s*0.08;
  x.fillStyle='#1b1030';x.beginPath();x.arc(px,py,pr,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(px+pr*0.35,py-pr*0.4,pr*0.38,0,7);x.fill();x.beginPath();x.arc(px-pr*0.35,py+pr*0.35,pr*0.15,0,7);x.fill();
  // lids
  let lid=bl;if(mood==='sleepy')lid=Math.max(lid,0.55);if(mood==='smug')lid=Math.max(lid,0.4);if(mood==='angry')lid=Math.max(lid,0.25);
  if(lid>0){x.fillStyle=o.lid||'#f2c6a0';x.fillRect(ex-rw,ey-rh,rw*2,rh*2*lid);x.strokeStyle='#1b1030';x.lineWidth=s*0.09;x.beginPath();x.moveTo(ex-rw,ey-rh+rh*2*lid);x.lineTo(ex+rw,ey-rh+rh*2*lid);x.stroke();}
  x.restore();
  if(mood==='happy'&&bl<0.5&&o.squint){}
  // brows
  x.strokeStyle='#1b1030';x.lineWidth=s*0.16;x.lineCap='round';x.beginPath();
  const by=ey-rh-s*0.25;let a=0,b=0;if(mood==='angry'){a=d*0.35;b=s*0.1}else if(mood==='sad'){a=-d*0.3}else if(mood==='shock'){b=-s*0.2}else if(mood==='smug'){a=d===1?-0.25:0.1}
  x.save();x.translate(ex,by+b);x.rotate(a);x.moveTo(-rw*0.7,0);x.quadraticCurveTo(0,-s*0.15,rw*0.7,0);x.restore();x.stroke();}};
// mouth: open 0..1, mood
T.mouth=(X,Y,s,o={})=>{const op=o.open||0,mood=o.mood||'happy';x.save();x.translate(X,Y);x.strokeStyle='#1b1030';x.lineWidth=s*0.12;x.lineCap='round';x.lineJoin='round';
 if(op>0.05||mood==='shock'){const h=s*(0.18+0.55*Math.max(op,mood==='shock'?0.6:0)),w=s*(mood==='shock'?0.38:0.55);x.beginPath();
  if(mood==='shock'){x.ellipse(0,0,w,h,0,0,7);}else{x.moveTo(-w,-h*0.2);x.quadraticCurveTo(0,-h*0.45,w,-h*0.2);x.quadraticCurveTo(w*0.8,h,0,h);x.quadraticCurveTo(-w*0.8,h,-w,-h*0.2);}
  x.fillStyle='#5a1630';x.fill();x.stroke();x.save();x.clip();x.fillStyle='#ff7d97';x.beginPath();x.ellipse(0,h*0.85,w*0.55,h*0.45,0,0,7);x.fill();x.fillStyle='#fff';x.fillRect(-w*0.6,-h*0.5,w*1.2,h*0.28);x.restore();}
 else{x.beginPath();if(mood==='sad'){x.arc(0,s*0.35,s*0.4,1.15*Math.PI,1.85*Math.PI);}else if(mood==='angry'){x.moveTo(-s*0.35,s*0.05);x.quadraticCurveTo(0,-s*0.08,s*0.35,s*0.05);}else if(mood==='smug'){x.moveTo(-s*0.35,0);x.quadraticCurveTo(0,s*0.2,s*0.42,-s*0.15);}else if(mood==='sleepy'){x.moveTo(-s*0.2,0);x.quadraticCurveTo(0,s*0.08,s*0.2,0);}else{x.arc(0,-s*0.12,s*0.4,0.2*Math.PI,0.8*Math.PI);}x.stroke();}
 x.restore();};
T.blush=(X,Y,s,a=0.5)=>{x.save();x.globalAlpha=a;x.fillStyle='#ff6f91';for(const d of[-1,1]){x.beginPath();x.ellipse(X+d*s*1.55,Y+s*0.55,s*0.38,s*0.22,0,0,7);x.fill();}x.restore();};
// noodle limb from (ax,ay) with angle & length, bend; returns end point
T.limb=(ax,ay,ang,len,bend,w,col)=>{const ex=ax+Math.cos(ang)*len,ey=ay+Math.sin(ang)*len;const mx=(ax+ex)/2+Math.cos(ang+Math.PI/2)*bend,my=(ay+ey)/2+Math.sin(ang+Math.PI/2)*bend;
 x.save();x.strokeStyle='#1b1030';x.lineCap='round';x.lineWidth=w+8;x.beginPath();x.moveTo(ax,ay);x.quadraticCurveTo(mx,my,ex,ey);x.stroke();x.strokeStyle=col;x.lineWidth=w;x.stroke();x.restore();return[ex,ey];};
T.hand=(X,Y,r,col)=>{x.save();x.fillStyle=col;x.strokeStyle='#1b1030';x.lineWidth=6;x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.stroke();x.restore();};
// soft shaded body fill for current path
T.shade=(cx,cy,r,col,dark)=>{const g=x.createRadialGradient(cx-r*0.35,cy-r*0.45,r*0.1,cx,cy,r*1.15);g.addColorStop(0,T.light(col,0.35));g.addColorStop(0.55,col);g.addColorStop(1,dark||T.light(col,-0.35));x.fillStyle=g;x.fill();x.lineWidth=8;x.strokeStyle='#1b1030';x.stroke();};
T.light=(hex,k)=>{const n=parseInt(hex.slice(1),16);let r=n>>16,g=(n>>8)&255,b=n&255;if(k>0){r+=(255-r)*k;g+=(255-g)*k;b+=(255-b)*k;}else{r*=1+k;g*=1+k;b*=1+k;}return `rgb(${r|0},${g|0},${b|0})`;};
T.shadow=(X,Y,w,a=0.25)=>{x.save();x.fillStyle=`rgba(20,10,40,${a})`;x.beginPath();x.ellipse(X,Y,w,w*0.18,0,0,7);x.fill();x.restore();};
// generic blob character. o: x,y(feet),s(scale),col,shape('round'|'tall'|'square'),squash, tilt, mood, talk, look, blink, arms:[angL,angR], legs:bool, extra(fn before face), acc(fn after)
T.blobChar=(o)=>{const s=o.s||1,sq=o.squash||0;x.save();x.translate(o.x,o.y);x.scale(s*(1+sq*0.5),s*(1-sq*0.5));x.rotate(o.tilt||0);
 const W2=o.w||150,H2=o.h||170,cy=-H2-((o.legs===false)?0:40);
 T.shadow(0,4,W2*0.9,0.22);
 // legs
 if(o.legs!==false){const lp=o.legPhase||0;for(const d of[-1,1]){const k=Math.sin(lp+(d>0?Math.PI:0))*14;T.limb(d*W2*0.35,cy+H2*0.85,Math.PI/2+d*0.05,52,k*0.3,22,o.limbCol||T.light(o.col,-0.25));x.save();x.fillStyle='#1b1030';x.beginPath();x.ellipse(d*W2*0.35+d*8,cy+H2*0.85+50,26,14,0,0,7);x.fill();x.restore();}}
 // arms behind
 const arms=o.arms||[2.4,0.7];const aY=cy+H2*0.1;
 const armL=T.limb(-W2*0.85,aY,arms[0],o.armLen||95,o.armBend!==undefined?o.armBend:-20,20,o.limbCol||T.light(o.col,-0.15));const armR=T.limb(W2*0.85,aY,arms[1],o.armLen||95,o.armBend!==undefined?-o.armBend:20,20,o.limbCol||T.light(o.col,-0.15));
 T.hand(armL[0],armL[1],18,o.handCol||'#fff');T.hand(armR[0],armR[1],18,o.handCol||'#fff');
 // body
 x.beginPath();if(o.shape==='square')T.rr(-W2,cy-H2,W2*2,H2*2,W2*0.55);else x.ellipse(0,cy,W2,H2,0,0,7);T.shade(0,cy,Math.max(W2,H2),o.col);
 if(o.extra)o.extra(cy,W2,H2);
 const fy=cy-H2*0.15+(o.faceY||0);
 T.eyes((o.look?o.look[0]*10:0),fy,o.eye||40,{look:o.look,blink:o.blink,mood:o.mood,lid:o.lid||T.light(o.col,-0.1)});
 T.mouth((o.look?o.look[0]*8:0),fy+(o.eye||40)*1.5,o.eye||40,{open:o.talk,mood:o.mood});
 if(o.blushA!==0)T.blush(0,fy,o.eye||40,o.blushA||0.45);
 if(o.acc)o.acc(cy,W2,H2);
 x.restore();return {armL,armR,cy};};
// ---------- backgrounds ----------
T.sky=(c1,c2)=>{const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,1080,1920);};
T.cloud=(X,Y,s,a=0.9)=>{x.save();x.globalAlpha=a;x.fillStyle='#fff';x.beginPath();x.arc(X,Y,50*s,0,7);x.arc(X+55*s,Y-20*s,62*s,0,7);x.arc(X+120*s,Y,48*s,0,7);x.arc(X+60*s,Y+18*s,55*s,0,7);x.fill();x.restore();};
T.hills=(Y,col,amp,ph,t,speed=0)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,1920);for(let i=0;i<=1080;i+=20){x.lineTo(i,Y+Math.sin(i*0.006+ph+t*speed)*amp+Math.sin(i*0.017+ph*2)*amp*0.3);}x.lineTo(1080,1920);x.closePath();x.fill();};
T.vignette=(a=0.35)=>{const g=x.createRadialGradient(540,960,500,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(10,5,30,${a})`);x.fillStyle=g;x.fillRect(0,0,1080,1920);};
T.sparkles=(t,n,seed,col='#fff',area=[0,0,1080,1920])=>{const r=T.rnd(seed);for(let i=0;i<n;i++){const X=area[0]+r()*area[2],Y=area[1]+r()*area[3],ph=r()*6,sz=6+r()*14;const a=Math.max(0,Math.sin(t*3+ph));if(a<=0.05)continue;x.save();x.globalAlpha=a;x.fillStyle=col;x.translate(X,Y);x.rotate(t+ph);x.beginPath();for(let k=0;k<8;k++){const rr=k%2?sz*0.3:sz;x.lineTo(Math.cos(k*Math.PI/4)*rr,Math.sin(k*Math.PI/4)*rr);}x.fill();x.restore();}};
T.confetti=(t,t0,seed,n=90)=>{if(t<t0)return;const r=T.rnd(seed);const cols=['#ff4d6d','#ffd23f','#3ff0a0','#4fd8ff','#b388ff','#ff9f43'];const k=t-t0;for(let i=0;i<n;i++){const vx=(r()-.5)*1400,vy=-900-r()*900,X=540+vx*k,Y=900+vy*k+1300*k*k,rot=k*(r()*12-6);if(Y>2000)continue;x.save();x.translate(X,Y);x.rotate(rot);x.fillStyle=cols[i%6];x.fillRect(-9,-5,18,10);x.restore();}};
T.puff=(X,Y,t,t0,n=6,col='rgba(255,255,255,.9)')=>{const k=t-t0;if(k<0||k>0.7)return;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,d=40+k*160;x.save();x.globalAlpha=1-k/0.7;x.fillStyle=col;x.beginPath();x.arc(X+Math.cos(a)*d,Y+Math.sin(a)*d*0.5,26*(1-k*0.6),0,7);x.fill();x.restore();}};
T.speedLines=(t,a=1,col='rgba(255,255,255,.5)')=>{const r=T.rnd(9);x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineCap='round';for(let i=0;i<40;i++){const ang=r()*Math.PI*2,d0=520+((t*1600+r()*800)%700),L=80+r()*160;x.lineWidth=3+r()*6;x.beginPath();x.moveTo(540+Math.cos(ang)*d0,960+Math.sin(ang)*d0);x.lineTo(540+Math.cos(ang)*(d0+L),960+Math.sin(ang)*(d0+L));x.stroke();}x.restore();};
T.zzz=(X,Y,t)=>{for(let i=0;i<3;i++){const k=((t*0.6+i/3)%1);x.save();x.globalAlpha=Math.sin(k*Math.PI);T.text('z',X+k*60+i*10,Y-k*160,{size:40+i*12,sticker:true,color:'#cfe3ff'});x.restore();}};
T.sweat=(X,Y,t)=>{const k=(t*1.5)%1;x.save();x.globalAlpha=1-k;x.fillStyle='#7fd3ff';x.strokeStyle='#1b1030';x.lineWidth=4;x.beginPath();const y=Y+k*40;x.moveTo(X,y-22);x.quadraticCurveTo(X+16,y+4,X,y+12);x.quadraticCurveTo(X-16,y+4,X,y-22);x.fill();x.stroke();x.restore();};
// camera punch: call before drawing scene
T.camera=(t,punches=[],shake=[])=>{let z=1,sx=0,sy=0;for(const [pt,amt] of punches){const k=t-pt;if(k>=0&&k<0.6)z+=amt*(1-T.ease(k/0.6))*Math.min(1,k/0.06);}for(const [st,dur,amp] of shake){const k=t-st;if(k>=0&&k<dur){const f=(1-k/dur)*amp;sx+=Math.sin(t*95)*f;sy+=Math.cos(t*83)*f;}}x.translate(540+sx,960+sy);x.scale(z,z);x.translate(-540,-960);};
T.grain=(t,a=0.04)=>{const r=T.rnd(Math.floor(t*30));x.save();x.globalAlpha=a;for(let i=0;i<300;i++){x.fillStyle=r()>0.5?'#fff':'#000';x.fillRect(r()*1080,r()*1920,3,3);}x.restore();};
window.T=T;
})();
