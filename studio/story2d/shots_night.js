// ---------- f-08 shots ----------
function badge(){screen();g.fillStyle='rgba(255,90,74,0.12)';g.fillRect(350,232,380,60);g.strokeStyle=RED;g.lineWidth=3;g.strokeRect(350,232,380,60);T_('ЗА ГРАНЬЮ',540,263,34,RED,900);T_('factum.today',540,1560,28,MUTE,600);}
const MYNUM='+7 7•• ••• 31 17';
function bedroom(T,cx,cy,z,shake=0,up=0,ring=0){roomBG(T);setCam(cx,cy,z,0,shake,T);bed(560,1340,1.1);sleeper(400,1240,.75,T,up);phone(880,1250,.32,T,{ring,lit:ring?1:.0});clockSmall(T);}
function clockSmall(T){g.save();g.translate(880,1120);g.scale(.35,.35);clock(0,0,1,'03:17');g.restore();}
const B={
b1:[
 (T,u,lt)=>{night(T);setCam(540,960,1.25-u*.15,0,0,T);clock(540,900,1.4,lt<.6?'03:16':'03:17',1);flash(.5-(lt-.6)*2,'255,90,74');},
 (T,u,lt)=>{night(T);setCam(...camKeys(u,[[0,540,960,1.0],[1,540,980,1.2]]),0,0,T);phone(540,960,1.6,T,{ring:1,text:'ВХОДЯЩИЙ',name:'МОЙ НОМЕР',btn:1});pop(MYNUM,540,1380,44,lt-.2,MUTE,800);},
 (T,u,lt)=>{night(T);setCam(540,960,1.7+u*.2,0,0,T);phone(540,960,1,T,{text:'ВХОДЯЩИЙ',name:'МОЙ НОМЕР',btn:1,press:lt>.5});const fx=lerp(800,590,eob(cl(lt*2)));man(fx+150,1450,.9,{lean:0,head:0,la:.2,lb:0,ra:-2.4,rb:-.3,ll:.2,lk:0,rl:-.2,rk:0});pop('СЕГОДНЯ ОН ОТВЕТИЛ',540,520,62,lt-.5,INK);}
],
b2:[
 (T,u,lt)=>{night(T);setCam(540,960,1+u*.05);screen();for(let i=0;i<30;i++){const x=200+(i%6)*136,y=640+Math.floor(i/6)*130;g.strokeStyle='rgba(233,238,247,.25)';g.lineWidth=3;g.strokeRect(x-55,y-50,110,100);if(i<cl(lt/2.4)*30){g.strokeStyle=RED;g.lineWidth=7;g.beginPath();g.moveTo(x-35,y-30);g.lineTo(x+35,y+30);g.moveTo(x+35,y-30);g.lineTo(x-35,y+30);g.stroke();}}pop('МЕСЯЦ НАЗАД',540,500,80,lt,INK);},
 (T,u,lt)=>{bedroom(T,560,1250,1.25+u*.1,0,.6,1);pop('«СБОЙ СВЯЗИ»',540,560,90,lt,INK);}
],
b3:[
 (T,u,lt)=>{night(T);setCam(540,960,1.2);const k=eio(cl(lt*1.3));sim(lerp(540,1300,k),900,1.6,k*2);sim(lerp(-300,540,k),900,1.6,(1-k)*-2);cap('НОВАЯ СИМ-КАРТА',lt);},
 (T,u,lt)=>{night(T);setCam(540,960,1);const k=eio(cl(lt*1.3));phone(lerp(540,-300,k),900,1.1,T,{lit:.3});phone(lerp(1400,540,k),900,1.1,T,{lit:1,text:'',name:''});cap('НОВЫЙ ТЕЛЕФОН',lt);},
 (T,u,lt)=>{night(T);setCam(540,960,1.3-u*.2,0,4,T);phone(540,940,1.4,T,{ring:1,text:'ВХОДЯЩИЙ',name:'МОЙ НОМЕР',btn:1});pop('ВСЁ РАВНО',540,1450,90,lt,RED);}
],
b4:[
 (T,u,lt)=>{night(T);setCam(540,960,1.1-u*.2);for(let i=0;i<9;i++){const x=220+(i%3)*320,y=640+Math.floor(i/3)*300;if(cl(lt*4-i*.35)>0)clock(x,y,.55,'03:17',cl(lt*4-i*.35));}},
 (T,u,lt)=>{night(T);setCam(540,960,1.0+u*.3);clock(540,760,1.0,'03:17');phone(540,1250,.75,T,{ring:1,name:'МОЙ НОМЕР',text:'ВХОДЯЩИЙ'});pop('КАЖДУЮ НОЧЬ',540,520,70,lt,INK);}
],
b5:[
 (T,u,lt)=>{bedroom(T,...camKeys(u,[[0,640,1250,1.1],[1,700,1250,1.6]]),0,1,1);pop('ОН НЕ ВЫДЕРЖАЛ',540,560,90,lt,INK);},
 (T,u,lt)=>{night(T);setCam(540,980,2.2-u*.3,0,lt>.6?8*(1-cl((lt-.6)*3)):0,T);phone(540,960,1,T,{text:'ВХОДЯЩИЙ',name:'МОЙ НОМЕР',btn:1,press:lt>.6});const fx=lerp(800,590,eob(cl(lt*1.6)));man(fx+150,1450,.9,{lean:0,head:0,la:.2,lb:0,ra:-2.4,rb:-.3,ll:.2,lk:0,rl:-.2,rk:0});flash(.4-(lt-.6)*2,'63,212,106');}
],
b6:[
 (T,u,lt)=>{night(T);setCam(540,960,1.3+u*.15);phone(540,960,1.2,T,{text:'00:0'+Math.floor(lt),name:'МОЙ НОМЕР',wave:.35});cap('ДЫХАНИЕ',lt);},
 (T,u,lt)=>{night(T);setCam(540,960,1.5+u*.2);phone(540,960,1.2,T,{text:'00:0'+(3+Math.floor(lt)),name:'МОЙ НОМЕР',wave:1});cap('ГОЛОС',lt);},
 (T,u,lt)=>{night(T);setCam(...camKeys(u,[[0,540,1150,1.1],[1,540,1100,1.3]]));man(540,1260,1.0,breathe(PO.stand,T,2));g.save();g.translate(1080,0);g.scale(-1,1);g.globalAlpha=.35;man(540,1260,1.0,breathe(PO.stand,T+1,2));g.restore();pop('ЕГО ГОЛОС',540,560,100,lt,RED);}
],
b7:[
 (T,u,lt)=>{night(T);setCam(540,1150,1.15);man(330,1260,.95,breathe(PO.stand,T,2));older(760,1270,.95,T);g.strokeStyle='rgba(233,238,247,.2)';g.lineWidth=3;g.setLineDash([10,12]);g.beginPath();g.moveTo(540,700);g.lineTo(540,1450);g.stroke();g.setLineDash([]);T_('СЕЙЧАС',330,760,40,MUTE,800);pop('+10 ЛЕТ',760,760,60,lt-.4,RED);},
 (T,u,lt)=>{night(T);setCam(...camKeys(u,[[0,760,1000,1.6],[1,760,1050,2.0]]),0,2,T);older(760,1270,.95,T);cap('ХРИПЛЫЙ. УСТАЛЫЙ.',lt);}
],
b8:[
 (T,u,lt)=>{night(T);setCam(540,960,1+u*.08);const s='«ЗАВТРА НЕ САДИСЬ';const n=Math.floor(cl(lt/1.3)*s.length);T_(s.slice(0,n),540,820,70,INK,900);const s2='В МАШИНУ К АРТЁМУ»';const n2=Math.floor(cl((lt-1.3)/1.3)*s2.length);T_(s2.slice(0,n2),540,920,70,RED,900);},
 (T,u,lt)=>{night(T);setCam(540,1000,1.2+u*.2,0,0,T);car(540,1100,1.4);const k=eob(cl(lt*2));g.strokeStyle=RED;g.lineWidth=18*k;g.beginPath();g.moveTo(260,820);g.lineTo(820,1220);g.moveTo(820,820);g.lineTo(260,1220);g.stroke();}
],
b9:[
 (T,u,lt)=>{night(T);setCam(540,960,1.6);phone(540,960,1,T,{text:'ЗВОНОК ЗАВЕРШЁН',name:'',lit:1-cl((lt-.6)*1.5)});cap('СВЯЗЬ ОБОРВАЛАСЬ',lt);},
 (T,u,lt)=>{roomBG(T);const dawn=u;g.fillStyle=`rgba(120,150,210,${.05+dawn*.25})`;g.fillRect(124,424,352,462);setCam(560,1250,1.2);bed(560,1340,1.1);man(420,1260,.75,breathe({lean:.1,head:.2,la:.6,lb:-.4,ra:-.6,rb:.4,ll:1.5,lk:-1.4,rl:1.4,rk:-1.4},T,3));clock(880,1120,.35,lt<1.5?'04:02':'06:48',1,RED);pop('НЕ УСНУЛ',540,560,90,lt,INK);}
],
b10:[
 (T,u,lt)=>{night(T);setCam(540,960,1.3+u*.15);phone(540,960,1.3,T,{text:'АРТЁМ',name:'«Я внизу, выходи»',lit:1});glow(540,960,300,.1);cap('УТРО',lt);},
 (T,u,lt)=>{roomBG(T);g.fillStyle='rgba(120,150,210,.3)';g.fillRect(124,424,352,462);setCam(...camKeys(u,[[0,300,650,1.6],[1,300,650,1.9]]));car(300,840,.32);man(700,1300,.9,breathe({lean:0,head:.3,la:.3,lb:-1.8,ra:-.2,rb:.3,ll:.2,lk:0,rl:-.2,rk:0},T,2));pop('«Я ЗАБОЛЕЛ»',700,1450,60,lt,RED);}
],
b11:[
 (T,u,lt)=>{night(T);setCam(540,960,1.05+u*.05,0,lt>.9&&lt<1.5?18:0,T);tvNews(540,900,1,T,lt);},
 (T,u,lt)=>{night(T);setCam(540,1050,1.5-u*.2,0,4,T);car(540,1100,1.5,1);for(let i=0;i<10;i++){g.fillStyle='rgba(233,238,247,.5)';g.fillRect(300+rnd(i)*500,1180+rnd(i+3)*60,14,6);}pop('ПАССАЖИРСКОЕ МЕСТО',540,700,64,lt,RED);},
 (T,u,lt)=>{night(T);setCam(540,960,1);pop('ВОДИТЕЛЬ ВЫЖИЛ',540,960,90,lt,INK);}
],
b12:[
 (T,u,lt)=>{bedroom(T,640,1250,1.4,0,.9,0);pop('ОН ЖДАЛ',540,560,100,lt,INK);},
 (T,u,lt)=>{night(T);setCam(540,960,1.3+u*.2);clock(540,960,1.4,lt<1.3?'03:16':'03:17');},
 (T,u,lt)=>{night(T);setCam(540,960,1.6+u*.2);phone(540,960,1,T,{lit:0});pop('ТИШИНА',540,1450,100,lt,MUTE);}
],
b13:[
 (T,u,lt)=>{night(T);setCam(540,960,1.2-u*.1);clock(540,820,1.2,'03:17',.4+.6*Math.abs(Math.sin(T*2)));phone(540,1250,.6,T,{lit:0});pop('ЗВОНОК НЕ ПРИШЁЛ',540,520,70,lt,INK);},
 (T,u,lt)=>{night(T);setCam(...camKeys(u,[[0,760,1150,1.5],[1,760,1150,1.2]]));const a=1-eio(cl(lt/2.5));g.globalAlpha=a;older(760,1270,.95,T);g.globalAlpha=1;for(let i=0;i<30;i++){const k=cl(lt/2.5);if(rnd(i)<k){g.fillStyle=`rgba(233,238,247,${.6*(1-k)})`;g.fillRect(700+rnd(i+1)*140,900+rnd(i+2)*380-k*200,6,6);}}},
 (T,u,lt)=>{night(T);setCam(540,960,1);pop('ЕГО БОЛЬШЕ НЕ СУЩЕСТВУЕТ',540,960,58,lt,RED);clock(540,1250,.45,'03:17',.25);}
]};
function render(T){let i=0;TL.segs.forEach((s,k)=>{if(T>=s.s0)i=k;});const s=TL.segs[i];const shots=B[s.k];
 let st=(SH[s.k]||[s.s0]).slice(0,shots.length);st[0]=s.s0;
 while(st.length<shots.length){let bi=0,bl=0;const e=st.concat([s.s1]);for(let q=0;q<st.length;q++){const l=e[q+1]-e[q];if(l>bl){bl=l;bi=q;}}st.splice(bi+1,0,(e[bi]+e[bi+1])/2);}
 let j=0;for(let q=0;q<st.length;q++)if(T>=st[q])j=q;const t0=st[j],t1=j+1<st.length?st[j+1]:s.s1;const u=cl((T-t0)/(t1-t0)),lt=T-t0;
 g.save();shots[j](T,u,lt,t1-t0);g.restore();screen();grain(T);vign();badge();}
window.setTimeline=setTimeline;window.render=render;
