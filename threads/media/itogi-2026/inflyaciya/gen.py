S=[]
def slide(body,n,dark=False):
    S.append(f'<section class="s{" d" if dark else ""}"><div class="top"><span>итоги 2026 · инфляция</span><span>{n}/6</span></div>{body}<div class="src">данные: БНС, Нацбанк РК · ноябрь 2026</div></section>')
slide('<div class="cv"><div class="kick">🇰🇿 итоги года</div><div class="t">инфляция<br>2026</div><div class="hero">9,2<small>%</small></div><div class="sub">годовая инфляция в ноябре<br>в конце 2025 было <b>12,3%</b></div><div class="hint">листай →</div></div>',1,True)
def bar(lbl,v,mx,c): return f'<div class="br"><div class="bl">{lbl}<b>+{str(v).replace('.',',')}%</b></div><div class="bt"><i style="width:{v/mx*100:.0f}%;background:{c}"></i></div></div>'
slide('<h2>что дорожало<br>сильнее всего</h2><p class="lead">рост цен за год, по группам</p>'+bar('услуги',11.3,12,'#e24a2b')+bar('непродовольственные товары',10.3,12,'#f08a24')+bar('продукты',6.9,12,'#2f9e6e')+'<div class="note">продукты дорожают медленнее всего,<br>а сильнее всего бьют по карману услуги</div>',2)
slide('<h2>антирекорд года</h2><div class="cardx"><div class="em">🔥</div><div class="num">+31,4%</div><div class="what">газ</div></div><div class="rows"><div><span>твёрдое топливо</span><b>+5,9%</b></div><div><span>лифт</span><b>+5,6%</b></div></div><p class="lead">вклад в общую инфляцию:<br>продукты <b>2,6 п.п.</b> · коммуналка <b>1,4 п.п.</b></p>',3)
slide('<h2>а это подешевело</h2><div class="two"><div class="mini"><div class="em">🍆</div><div><div class="num g">−46,4%</div><div class="what">баклажаны</div></div></div><div class="mini"><div class="em">🥒</div><div><div class="num g">−40,6%</div><div class="what">огурцы</div></div></div></div><p class="lead">в сравнении с ноябрём 2025</p>',4)
slide('<h2>кредиты и депозиты</h2><div class="rate"><div class="cap">базовая ставка · ноябрь 2025</div><div class="rn">18%</div><div class="arr">↓</div><div class="cap">базовая ставка · декабрь 2026</div><div class="rn r">15,75%</div></div><p class="lead">ниже ставка → дешевле кредиты,<br>но и проценты по депозитам падают</p><p class="lead">нацбанк ждёт инфляцию<br>2026: <b>9–9,5%</b> · 2027: <b>7–9%</b></p>',5)
slide('<div class="cv"><div class="t2">а вы<br>почувствовали?</div><div class="sub">что у вас подорожало сильнее всего за этот год?<br>пишите в комментах 👇</div><div class="hint">сохрани, чтобы сравнить в 2027 📌</div></div>',6,True)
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
.br{margin-top:56px}.bl{display:flex;justify-content:space-between;font-size:40px;margin-bottom:16px}.bl b{font-size:52px}
.bt{height:54px;background:#e6dece;border-radius:27px;overflow:hidden}.bt i{display:block;height:100%;border-radius:27px}
.note{margin-top:70px;font-size:34px;background:#fff;border:4px solid #161616;border-radius:28px;padding:30px 34px;line-height:1.35;box-shadow:0 8px 0 #161616}
.cardx{margin-top:60px;background:#fff;border:5px solid #161616;border-radius:44px;box-shadow:0 12px 0 #161616;padding:60px;text-align:center}
.em{font-size:120px}.num{font-size:190px;font-weight:800;color:#e24a2b;letter-spacing:-6px;line-height:1.05}.num.g{color:#2f9e6e;font-size:120px;letter-spacing:-3px}
.what{font-size:60px;font-weight:700}
.two{display:flex;flex-direction:column;gap:40px;margin-top:60px}.mini{display:flex;align-items:center;gap:40px;background:#fff;border:5px solid #161616;border-radius:40px;box-shadow:0 10px 0 #161616;padding:40px 50px}
.rate{margin-top:60px;background:#fff;border:5px solid #161616;border-radius:40px;box-shadow:0 10px 0 #161616;padding:60px 50px}
.cap{font-size:32px;color:#6b6254;line-height:1.3}.rn{font-size:130px;font-weight:800;letter-spacing:-4px}.rn.r{color:#2f9e6e}.arr{font-size:70px;color:#b3a993;margin:6px 0}.rows{margin-top:50px}.rows div{display:flex;justify-content:space-between;font-size:42px;padding:22px 0;border-bottom:3px dashed #cfc5b2}.rows b{color:#e24a2b}'''
open('index.html','w').write(f'<html><head><meta charset="utf-8"><style>{css}</style></head><body>{"".join(S)}</body></html>')
