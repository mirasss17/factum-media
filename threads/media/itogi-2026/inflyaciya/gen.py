S=[]
N=10
def f(v): return str(v).replace('.',',')
def slide(body,n,dark=False,src="БНС, Нацбанк РК · ноябрь 2026"):
    S.append(f'<section class="s{" d" if dark else ""}"><div class="top"><span>итоги 2026 · инфляция</span><span>{n}/{N}</span></div>{body}<div class="src">данные: {src}</div></section>')
def bar(lbl,v,mx,c,sign='+'): return f'<div class="br"><div class="bl">{lbl}<b>{sign}{f(v)}%</b></div><div class="bt"><i style="width:{v/mx*100:.0f}%;background:{c}"></i></div></div>'
def row(a,b,cls=''): return f'<div class="{cls}"><span>{a}</span><b>{b}</b></div>'
# 1
slide('<div class="cv"><div class="kick">🇰🇿 итоги года</div><div class="t">инфляция<br>2026</div><div class="hero">9,2<small>%</small></div><div class="sub">годовая инфляция в ноябре<br>в конце 2025 было <b>12,3%</b></div><div class="hint">10 слайдов · листай →</div></div>',1,True)
# 2 monthly
m=[('дек<br>25',12.3),('янв',12.2),('фев',11.7),('мар',11.0),('апр',10.6),('май',10.4),('июн',10.3),('июл',10.2),('авг',9.8),('сен',9.3),('окт',9.2),('ноя',9.2)]
cols=''.join(f'<div class="col"><div class="cv2">{f(v)}</div><div class="cb" style="height:{(v-7)/5.5*430:.0f}px;background:{"#9a907e" if i==0 else ("#e24a2b" if v>=11 else "#f08a24" if v>=10 else "#2f9e6e")}"></div><div class="cl">{l}</div></div>' for i,(l,v) in enumerate(m))
slide(f'<h2>как менялась<br>за год</h2><p class="lead">годовая инфляция по месяцам, %</p><div class="chart">{cols}</div><div class="note">весь год цены росли всё медленнее:<br>с <b>12,3%</b> до <b>9,2%</b> — минус 3 п.п.</div>',2,src="БНС, Halyk Finance · ноябрь 2026")
# 3 categories
slide('<h2>что дорожало<br>сильнее всего</h2><p class="lead">рост цен за год, по группам</p>'+bar('услуги',11.3,12,'#e24a2b')+bar('непродовольственные товары',10.3,12,'#f08a24')+bar('продукты',6.9,12,'#2f9e6e')+'<div class="note">продукты дорожают медленнее всего,<br>а сильнее всего бьют по карману услуги</div><p class="lead">вклад в инфляцию: продукты <b>2,6 п.п.</b> · коммуналка <b>1,4 п.п.</b></p>',3)
# 4 utilities
slide('<h2>коммуналка 🔥</h2><p class="lead">рост тарифов за год</p><div class="cardx sm"><div class="num">+31,4%</div><div class="what">газ — антирекорд года</div></div><div class="rows">'+row('водоотведение','+24,9%')+row('холодная вода','+21,5%')+row('электроэнергия','+13,6%')+row('центральное отопление','+12,1%')+row('лифт','+5,6%')+'</div>',4)
# 5 goods
slide('<h2>магазин и рынок</h2><p class="lead">рост цен за год</p><div class="grp">🛒 продукты</div><div class="rows">'+row('колбасы','+10,3%')+row('хлеб и выпечка','+9,9%')+row('яйца','+8,8%')+row('мясо и птица','+7,9%')+'</div><div class="grp">👟 вещи и бензин</div><div class="rows">'+row('обувь','+11,4%')+row('одежда','+10,7%')+row('бензин','+9,1%')+'</div>',5)
# 6 cheaper
slide('<h2>а это подешевело</h2><div class="two"><div class="mini"><div class="em">🍆</div><div><div class="num g">−46,4%</div><div class="what">баклажаны</div></div></div><div class="mini"><div class="em">🥒</div><div><div class="num g">−40,6%</div><div class="what">огурцы</div></div></div></div><div class="note">на этом фоне продукты в целом<br>выросли всего на <b>6,9%</b><br>(в 2025 было <b>+13,5%</b>)</div>',6)
# 7 regions
slide('<h2>где дороже<br>всего жить</h2><p class="lead">годовая инфляция по регионам, ноябрь</p><div class="cmp"><div class="grp">🔺 выше всего</div>'+bar('СКО',10.8,11,'#e24a2b')+bar('Астана',10.5,11,'#e24a2b')+bar('Алматы, Алматинская, Туркестанская',10.0,11,'#f08a24')+'<div class="grp">🔻 ниже всего</div>'+bar('Павлодарская',6.6,11,'#2f9e6e')+bar('Актюбинская',7.2,11,'#2f9e6e')+bar('Абайская',7.3,11,'#2f9e6e')+'</div>',7)
# 8 wages
slide('<h2>а зарплаты?</h2><p class="lead">III квартал 2026</p><div class="duo"><div class="dc"><div class="cap">средняя</div><div class="dn">463 834 ₸</div><div class="up">+8% за год</div></div><div class="dc"><div class="cap">медианная</div><div class="dn">332 259 ₸</div><div class="cap">половина получает меньше</div></div></div><div class="cardx sm"><div class="num">−1,6%</div><div class="what">реальная зарплата<br><span class="cap">с учётом инфляции — купить можно меньше, чем год назад</span></div></div><p class="lead">быстрее всего росли: сельское хозяйство <b>+20,2%</b>,<br>Туркестанская обл. <b>+15,2%</b></p>',8,src="БНС · декабрь 2026")
# 9 rate
slide('<h2>кредиты и депозиты</h2><div class="rate"><div class="cap">базовая ставка · ноябрь 2025</div><div class="rn">18%</div><div class="arr">↓</div><div class="cap">базовая ставка · декабрь 2026</div><div class="rn r">15,75%</div></div><p class="lead">ниже ставка → дешевле кредиты,<br>но и проценты по депозитам падают</p><p class="lead">нацбанк ждёт инфляцию<br>2026: <b>9–9,5%</b> · 2027: <b>7–9%</b></p>',9)
# 10
slide('<div class="cv"><div class="t2">а вы<br>почувствовали?</div><div class="sub">что у вас подорожало сильнее всего за этот год?<br>пишите в комментах 👇</div><div class="hint">сохрани, чтобы сравнить в 2027 📌</div></div>',10,True)
css='''*{box-sizing:border-box;margin:0;padding:0}body{background:#000}
.s{width:1080px;height:1350px;background:#f6f1e7;color:#161616;font-family:"DejaVu Sans",sans-serif;padding:120px 84px 90px;position:relative;overflow:hidden}
.s.d{background:#14161c;color:#fff}
.top{position:absolute;top:48px;left:84px;right:84px;display:flex;justify-content:space-between;font-size:26px;color:#8a7f6c;letter-spacing:1px}
.d .top{color:#8b90a0}
.src{position:absolute;bottom:44px;left:84px;font-size:24px;color:#9a907e}.d .src{color:#6d7282}
.cv{display:flex;flex-direction:column;justify-content:center;height:100%}
.kick{font-size:38px;color:#ffcf3f}.t{font-size:120px;font-weight:800;line-height:1;margin-top:18px;letter-spacing:-3px}
.hero{font-size:300px;font-weight:800;color:#ff5a3c;line-height:1;margin-top:40px;letter-spacing:-10px}.hero small{font-size:150px}
.sub{font-size:44px;line-height:1.35;margin-top:30px;color:#c9ccd6}.sub b{color:#fff}
.s:not(.d) .sub{color:#3b352c}
.hint{font-size:34px;color:#ffcf3f;margin-top:70px}
.t2{font-size:96px;font-weight:800;line-height:1.02;color:#ffcf3f}
h2{font-size:84px;font-weight:800;line-height:1.05;letter-spacing:-2px}
.lead{font-size:38px;color:#5f584c;margin-top:28px;line-height:1.35}.lead b{color:#161616}
.br{margin-top:40px}.bl{display:flex;justify-content:space-between;font-size:40px;margin-bottom:16px}.bl b{font-size:52px}
.bt{height:54px;background:#e6dece;border-radius:27px;overflow:hidden}.bt i{display:block;height:100%;border-radius:27px}
.note{margin-top:50px;font-size:34px;background:#fff;border:4px solid #161616;border-radius:28px;padding:30px 34px;line-height:1.35;box-shadow:0 8px 0 #161616}
.cardx{margin-top:60px;background:#fff;border:5px solid #161616;border-radius:44px;box-shadow:0 12px 0 #161616;padding:60px;text-align:center}
.em{font-size:120px}.num{font-size:190px;font-weight:800;color:#e24a2b;letter-spacing:-6px;line-height:1.05}.num.g{color:#2f9e6e;font-size:120px;letter-spacing:-3px}
.what{font-size:60px;font-weight:700}
.two{display:flex;flex-direction:column;gap:40px;margin-top:60px}.mini{display:flex;align-items:center;gap:40px;background:#fff;border:5px solid #161616;border-radius:40px;box-shadow:0 10px 0 #161616;padding:40px 50px}
.rate{margin-top:60px;background:#fff;border:5px solid #161616;border-radius:40px;box-shadow:0 10px 0 #161616;padding:60px 50px}
.cap{font-size:32px;color:#6b6254;line-height:1.3}.rn{font-size:130px;font-weight:800;letter-spacing:-4px}.rn.r{color:#2f9e6e}.arr{font-size:70px;color:#b3a993;margin:6px 0}.rows{margin-top:30px}.rows div{display:flex;justify-content:space-between;font-size:42px;padding:22px 0;border-bottom:3px dashed #cfc5b2}.rows b{color:#e24a2b}.chart{display:flex;align-items:flex-end;gap:12px;height:560px;margin-top:30px;border-bottom:4px solid #161616}
.col{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
.cv2{font-size:25px;font-weight:700;margin-bottom:10px}.cb{width:100%;border-radius:14px 14px 0 0}
.cl{position:relative;top:0;font-size:24px;color:#5f584c;margin-top:12px;text-align:center;line-height:1.1;height:56px}
.chart{margin-bottom:70px}
.cardx.sm{padding:34px;margin-top:36px}.cardx.sm .num{font-size:150px}.cardx.sm .what{font-size:44px}
.cmp .br{margin-top:22px}.cmp .bt{height:34px}.cmp .bl{font-size:36px;margin-bottom:10px}.cmp .bl b{font-size:42px}.grp{font-size:40px;font-weight:800;margin-top:44px}
.duo{display:flex;gap:30px;margin-top:40px}.dc{flex:1;background:#fff;border:5px solid #161616;border-radius:36px;box-shadow:0 10px 0 #161616;padding:34px}
.dn{font-size:62px;font-weight:800;letter-spacing:-2px;margin:8px 0}.up{font-size:36px;color:#2f9e6e;font-weight:700}
'''
open('index.html','w').write(f'<html><head><meta charset="utf-8"><style>{css}</style></head><body>{"".join(S)}</body></html>')
