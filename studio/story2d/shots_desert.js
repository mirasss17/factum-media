// ---------- f-07 shots ----------
function badge(){screen();g.fillStyle='rgba(255,90,74,0.12)';g.fillRect(340,232,400,60);g.strokeStyle=RED;g.lineWidth=3;g.strokeRect(340,232,400,60);T_('ВЫЖИВАНИЕ',540,263,34,RED,900);T_('factum.today',540,1560,28,MUTE,600);}
function water(T,lvl){screen();g.fillStyle='rgba(5,8,16,0.6)';g.fillRect(780,318,260,58);g.strokeStyle=INK;g.lineWidth=3;g.strokeRect(800,334,110,26);g.fillStyle=lvl>0.15?'rgba(120,190,255,.9)':RED;g.fillRect(803,337,104*lvl,20);if(lvl<=0.02&&Math.sin(T*8)>0){g.fillStyle=RED;g.fillRect(803,337,104,20);}T_('ВОДА',975,348,28,INK,800);}
const RUN={lean:.25,head:.1,la:-.7,lb:-1.2,ra:.9,rb:-1.3,ll:.75,lk:-.2,rl:-.55,rk:.9};
const RUN2={lean:.25,head:.1,la:.9,lb:-1.3,ra:-.7,rb:-1.2,ll:-.55,lk:.9,rl:.75,rk:-.2};
function runner(x,y,S,T,sp=9,o={}){const k=(Math.sin(T*sp)+1)/2;return man(x,y-Math.abs(Math.sin(T*sp))*14*S,S,mix(RUN,RUN2,k),o);}
const WALK2={lean:.08,head:.05,la:.4,lb:-.2,ra:-.35,rb:-.3,ll:-.35,lk:.4,rl:.45,rk:-.1};
function walker(x,y,S,T,sp=4,o={}){const k=(Math.sin(T*sp)+1)/2;const p=mix(PO.walk1,WALK2,k);p.lean+=.18;p.head+=.35;return man(x,y,S,p,o);}
const CROUCH={lean:.5,head:.5,la:.9,lb:-1.2,ra:.7,rb:-1.1,ll:1.6,lk:-2.2,rl:1.3,rk:-2.0};
const WAVE={lean:-.05,head:-.5,la:2.9,lb:.3,ra:-2.9,rb:-.3,ll:.2,lk:0,rl:-.2,rk:0};
function num(x,y,s,t='123'){g.fillStyle=INK;g.fillRect(x-28*s,y-20*s,56*s,40*s);T_(t,x,y+1,26*s,'#0b1222',900);}
const B={
b1:[
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,900,1.25],[1,540,960,1.0]]),0,0,T);sun(540,640,90);dunes(T,lt*40);walker(540,1080,.42,T,3);heat(T,1);pop('9 ДНЕЙ',540,470,170,lt/1.1,INK);},
 (T,u,lt)=>{desertSky(T);setCam(540,960,1.1+u*.15);flask(540,920,1.5,0,eob(cl(u*2))*.9);for(let i=0;i<3;i++){const d=cl(lt*2-i*.25);drop(640+i*40,1080+d*220,.25,'rgba(120,190,255,1)',(1-d)*(d>0));}cap('БЕЗ ВОДЫ',lt);},
 (T,u,lt)=>{desertSky(T);setCam(...camKeys(u,[[0,540,900,1.7],[1,540,940,1.2]]),0,3,T);bat(540,820,2.6,T,1,1);drop(540,1180,1.3*eob(cl(lt*1.5)),RED);cap('КРОВЬ ЛЕТУЧИХ МЫШЕЙ',lt-.2);}
],
b2:[
 (T,u,lt)=>{desertSky(T);setCam(540,960,1+u*.06);pop('1994',540,880,230,lt,INK);pop('МАРАФОН ПЕСКОВ · МАРОККО',540,1060,46,lt-.3,SAND,800);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,560,1000,1.5],[1,540,1020,1.25]]),0,0,T);sun(880,560,60);dunes(T,lt*240,1350);const m=runner(540,1260,1.0,T,9);num(m.sh[0]+6,m.sh[1]+40,1.1);cap('МАУРО ПРОСПЕРИ',lt);pop('полицейский · олимпиец',540,1420,40,lt-.4,MUTE,700);}
],
b3:[
 (T,u,lt)=>{desertSky(T);setCam(...camKeys(u,[[0,540,960,1.15],[1,540,960,1.0]]));screen();g.strokeStyle='rgba(233,238,247,.25)';g.lineWidth=3;g.strokeRect(150,560,780,760);
   g.setLineDash([18,16]);g.strokeStyle=RED;g.lineWidth=8;g.beginPath();const pts=[[230,1230],[360,1050],[520,1110],[650,880],[800,760],[860,640]];const n=Math.floor(cl(lt/1.6)*(pts.length-1));g.moveTo(...pts[0]);for(let i=1;i<=n;i++)g.lineTo(...pts[i]);g.stroke();g.setLineDash([]);glow(...pts[n],50,.9,'255,90,74');T_('САХАРА',540,520,44,SAND,900);pop('250 КМ',540,1420,120,lt-.3,INK);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1050,.9],[1,600,1050,1.05]]));sun(200,600,70);dunes(T,lt*300,1300);for(let i=0;i<6;i++)runner(180+i*150,1230+(i%2)*30,.55,T+i*.37,9);heat(T,1);pop('6 ДНЕЙ',540,500,130,lt,INK);}
],
b4:[
 (T,u,lt)=>{desertSky(T,1);setCam(540,960,1.05+u*.1);sun(540,700,80,1-u*.6);dunes(T,0);pop('ДЕНЬ 4',540,560,150,lt,INK);},
 (T,u,lt)=>{desertSky(T);setCam(...camKeys(u,[[0,540,1000,1.0],[1,540,1000,1.2]]),0,6,T);dunes(T,0);const wall=lerp(-900,300,eio(u));screen();const gr=g.createLinearGradient(wall-400,0,wall+500,0);gr.addColorStop(0,`rgba(${SANDR},.95)`);gr.addColorStop(1,`rgba(${SANDR},0)`);g.fillStyle=gr;g.fillRect(-100,300,wall+600,1700);runner(780,1260,.8,T,9);sandStorm(T,u*.7,80);cap('БУРЯ',lt);},
 (T,u,lt)=>{desertSky(T);setCam(540,940,1.6,0,22,T);const m=man(540,1150,1.1,breathe({lean:.5,head:.7,la:2.4,lb:1.6,ra:2.2,rb:1.7,ll:.6,lk:-.4,rl:-.4,rk:.5},T,3));sandStorm(T,1,220);pop('КАК ИГЛЫ',540,1420,110,lt*2,INK);}
],
b5:[
 (T,u,lt)=>{desertSky(T);setCam(...camKeys(u,[[0,520,1050,1.2],[1,560,1050,1.35]]),0,10,T);dunes(T,lt*200,1300);runner(540,1250,.9,T,9);sandStorm(T,.8,160);cap('ОН НЕ ОСТАНАВЛИВАЕТСЯ',lt);},
 (T,u,lt)=>{desertSky(T);setCam(...camKeys(u,[[0,540,1100,1.0],[1,540,1000,1.3]]),0,6,T);dunes(T,0,1350);g.setLineDash([22,18]);g.strokeStyle=`rgba(233,238,247,${.8*(1-u)})`;g.lineWidth=7;g.beginPath();g.moveTo(540,1500);g.quadraticCurveTo(700,1250,560,1000);g.stroke();g.setLineDash([]);runner(560,1330,.6,T,9);sandStorm(T,.6+u*.4,140);pop('«ВИЖУ ТРОПУ»',540,560,90,lt,INK);}
],
b6:[
 (T,u,lt)=>{desertSky(T);setCam(540,980,1.15);dunes(T,0);man(540,1180,.8,breathe(PO.stand,T,4));sandStorm(T,1-eio(u),120);cap('БУРЯ СТИХАЕТ',lt);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1170,1.6],[1,540,1100,.45]]),0,0,T);sun(540,400,70);dunes(T,0,1250);man(540,1180,.8,breathe(PO.stand,T,4));heat(T,1);},
 (T,u,lt)=>{desertSky(T,1);setCam(540,1050,.55+u*.03);sun(540,300,60);dunes(T,0,1250);dune(1650,240,2400,'#4a3620');man(540,1180,.8,breathe({lean:0,head:-.3,la:.3,lb:.2,ra:-.3,rb:-.2,ll:.18,lk:-.05,rl:-.18,rk:.05},T,4));pop('НИ ОДНОГО БЕГУНА',540,1500,70,lt,INK);}
],
b7:[
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1000,1.0],[1,540,960,1.08]]));dunes(T,0,1350);const m=man(540,1300,.85,poseAt([[0,'stand'],[.25,WAVE]],u));const sw=Math.sin(lt*9)*.3;screen();smallPlane(lerp(-200,1300,u),lerp(520,440,u),.9,-.05);pop('ПОИСКОВЫЙ САМОЛЁТ',540,700,58,lt,SAND,900);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1200,1.5],[1,540,1100,.9]]));dunes(T,0,1350);man(540,1300,.85,poseAt([[0,WAVE],[.35,CROUCH]],u));screen();smallPlane(lerp(1100,1500,u),lerp(380,300,u),.35*(1-u*.6),-.1);pop('…И УЛЕТАЕТ',540,1500,90,lt-.4,RED);}
],
b8:[
 (T,u,lt)=>{desertSky(T);setCam(540,960,1.25+u*.1,0,2,T);flask(540,900,1.6,0,lerp(.3,2.9,eob(cl(u*1.6))));cap('ВОДА КОНЧИЛАСЬ',lt);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1100,1.4],[1,540,1100,1.6]]),0,3,T);sun(820,500,70);dunes(T,0,1300);man(540,1230,1.0,breathe(CROUCH,T,6));heat(T,1);pop('СОБСТВЕННУЮ МОЧУ',540,600,74,lt,INK);}
],
b9:[
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1000,.8],[1,540,1050,1.05]]));sun(250,500,60);dunes(T,0,1350);shrine(560,1180,1);walker(lerp(150,380,u),1250,.5,T,4);cap('ЗАБРОШЕННАЯ ГРОБНИЦА',lt);},
 (T,u,lt)=>{screen();g.fillStyle='#030305';g.fillRect(0,0,W,H);setCam(540,900,1.0+u*.2,0,0,T);g.strokeStyle='rgba(233,238,247,.25)';g.lineWidth=6;g.beginPath();g.moveTo(80,1500);g.lineTo(80,900);g.quadraticCurveTo(540,180,1000,900);g.lineTo(1000,1500);g.stroke();
   for(let i=0;i<7;i++){const x=260+(i%4)*180+(i>3?90:0),y=560+(i>3?120:0)+Math.sin(T*2+i)*6;g.save();g.translate(x,y);g.scale(1,-1);bat(0,0,.5,T,0,cl(lt*3-i*.4));g.restore();}glow(540,1400,500,.15,'255,226,170');cap('ЛЕТУЧИЕ МЫШИ',lt);}
],
b10:[
 (T,u,lt)=>{screen();g.fillStyle='#030305';g.fillRect(0,0,W,H);setCam(540,900,1.4,0,26*(1-cl(lt*2)),T);bat(540+noise1(T*12,1)*40,800,1.6,T,1.6,1);man(540,1300,1.1,PO.reach);flash(.6-lt*2,'255,90,74');pop('ЕСТ СЫРЫМИ',540,1500,90,lt,INK);},
 (T,u,lt)=>{desertSky(T);setCam(540,940,1+u*.25);drop(540,900,2.4*eob(cl(lt*1.4)),RED);pop('ЧТОБЫ НЕ УМЕРЕТЬ',540,1300,80,lt-.3,INK);}
],
b11:[
 (T,u,lt)=>{screen();g.fillStyle='#0d0a07';g.fillRect(0,0,W,H);setCam(540,960,1.05+u*.05);for(let i=0;i<40;i++){g.fillStyle=`rgba(233,238,247,${.03*rnd(i)})`;g.fillRect(rnd(i+1)*W,rnd(i+2)*H,90,6);}
   const k=cl(lt/2.6);for(let r=0;r<4;r++){const rr=cl(k*4-r);if(rr<=0)continue;g.strokeStyle='rgba(233,238,247,.85)';g.lineWidth=7;g.lineCap='round';g.beginPath();for(let x=0;x<=560*rr;x+=8){const y=680+r*130+Math.sin(x*.09+r*3)*16*Math.abs(Math.sin(x*.023+r));x?g.lineTo(220+x,y):g.moveTo(220,y);}g.stroke();}
   man(880,1350,1.1,breathe(PO.point,T,2),{rot:-.2});cap('ПРОЩАЛЬНАЯ ЗАПИСКА',lt);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1050,1.3],[1,600,1000,.95]]));sun(540,1000,70+u*20,.9);dunes(T,lt*60,1300);prints(300,1450,lerp(320,700,u),lerp(1450,1260,u),10,u,INK);walker(lerp(320,700,u),1260,.7,T,4);pop('ИДЁТ ДАЛЬШЕ',540,560,100,lt-.2,INK);}
],
b12:[
 (T,u,lt)=>{desertSky(T,1);setCam(540,960,1+u*.08);sun(540,720,80);dunes(T,0);pop('ДЕНЬ 8',540,560,150,lt,INK);},
 (T,u,lt)=>{desertSky(T,1);setCam(540,1180,1.6-u*.2);dunes(T,0,1300);g.fillStyle='rgba(120,190,255,.9)';g.beginPath();g.ellipse(540,1360,260,46,0,0,7);g.fill();glow(540,1360,300,.4+Math.sin(T*6)*.15,'150,205,255');walker(300,1330,.6,T,4);cap('ЛУЖА',lt);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,400,1300,1.6],[1,700,1250,1.4]]));dunes(T,0,1350);prints(200,1420,900,1330,14,u*1.6,SAND,1);cap('КОЗЬИ СЛЕДЫ',lt);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,640,1150,1.4],[1,600,1150,1.05]]));sun(880,560,60);dunes(T,0,1330);man(700,1260,.5,breathe({lean:0,head:-.2,la:2.6,lb:.3,ra:-2.5,rb:-.3,ll:.2,lk:0,rl:-.2,rk:0},T,8),{headCol:SAND});goat(470,1300,.55,T);goat(870,1330,.5,T,2);walker(230,1260,.75,T,3);cap('ДЕВОЧКА С КОЗАМИ',lt);}
],
b13:[
 (T,u,lt)=>{desertSky(T);setCam(540,960,1+u*.05);screen();g.strokeStyle='rgba(233,238,247,.5)';g.lineWidth=5;g.beginPath();g.moveTo(560,520);g.lineTo(520,800);g.lineTo(600,1040);g.lineTo(540,1380);g.stroke();T_('МАРОККО',330,760,46,SAND,900);T_('АЛЖИР',800,1040,46,SAND,900);
   const e=eio(cl(lt/2));g.strokeStyle=RED;g.lineWidth=10;g.beginPath();g.moveTo(330,900);g.quadraticCurveTo(560,700,lerp(330,820,e),lerp(900,1180,e));g.stroke();glow(lerp(330,820,e),lerp(900,1180,e),60,.9,'255,90,74');pop('≈300 КМ',540,1500,110,lt-.6,INK);},
 (T,u,lt)=>{desertSky(T);setCam(540,960,1);pop('4 ГОДА СПУСТЯ',540,960,100,lt,INK);},
 (T,u,lt)=>{desertSky(T,1);setCam(...camKeys(u,[[0,540,1100,1.5],[1,540,1000,1.0]]));sun(880,560,60);dunes(T,0,1350);g.fillStyle=INK;for(let i=0;i<12;i++)g.fillRect(-100+i*120+(i%2)*60,1340,60,14);const m=man(540,1260,1.0,breathe(PO.stand,T,9));num(m.sh[0]+6,m.sh[1]+40,1.1);drop(540,640,.9*(1-eio(cl((lt-1)*1.5))),RED);pop('СНОВА НА СТАРТЕ',540,1500,80,lt-1.4,INK);}
]};
const WATER={b4:.35,b5:.25,b6:.15,b7:.06,b8:0};
function render(T){let i=0;TL.segs.forEach((s,k)=>{if(T>=s.s0)i=k;});const s=TL.segs[i];const shots=B[s.k];
 let st=(SH[s.k]||[s.s0]).slice(0,shots.length);st[0]=s.s0;
 while(st.length<shots.length){let bi=0,bl=0;const e=st.concat([s.s1]);for(let q=0;q<st.length;q++){const l=e[q+1]-e[q];if(l>bl){bl=l;bi=q;}}st.splice(bi+1,0,(e[bi]+e[bi+1])/2);}
 let j=0;for(let q=0;q<st.length;q++)if(T>=st[q])j=q;const t0=st[j],t1=j+1<st.length?st[j+1]:s.s1;const u=cl((T-t0)/(t1-t0)),lt=T-t0;
 g.save();shots[j](T,u,lt,t1-t0);g.restore();screen();
 if(WATER[s.k]!==undefined)water(T,WATER[s.k]);
 grain(T);vign();badge();}
window.setTimeline=setTimeline;window.render=render;
