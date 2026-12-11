import calendar, datetime as d, json
cal=calendar.Calendar(firstweekday=0)
MON=['','январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь']
def month(m, off, work=(), note=()):
    rows=''
    for wk in cal.monthdayscalendar(2027,m):
        rows+='<tr>'+''.join(
            '<td></td>' if x==0 else
            f'<td class="{"off" if x in off else ("work" if x in work else ("we" if d.date(2027,m,x).weekday()>=5 else ""))}">{x}</td>' for x in wk)+'</tr>'
    return f'<div class="m"><div class="mt">{MON[m]}</div><table><tr>'+''.join(f'<th>{w}</th>' for w in ['пн','вт','ср','чт','пт','сб','вс'])+'</tr>'+rows+'</table></div>'
slides=[]
def slide(body, n):
    slides.append(f'<section class="s"><div class="tag">factum.today · {n}/8</div>{body}</section>')
slide('<div class="cover"><div class="big">как<br>отдыхаем<br>в <span>2027</span></div><div class="sub">все праздники и длинные выходные<br>в казахстане 🇰🇿</div><div class="hint">листай →</div></div>',1)
slide(month(1,{1,2,3,4,7})+'<ul><li><b>1–4 января</b> · 4 дня · новый год<br><i>2 января суббота, выходной переносится на пн 4-е</i></li><li><b>7 января</b> · чт · рождество</li></ul>',2)
slide(month(3,{6,7,8,13,14,15,20,21,22,23,24})+'<ul><li><b>6–8 марта</b> · 3 дня</li><li><b>13–15 марта</b> · 3 дня · новый день конституции</li><li><b>20–24 марта</b> · <u>5 дней</u> · наурыз 🔥</li></ul>',3)
slide(month(5,{1,2,3,7,8,9,10})+'<ul><li><b>1–3 мая</b> · 3 дня</li><li><b>7–10 мая</b> · 4 дня · 7 и 9 мая</li><li><b>16 мая</b> · курбан айт выпал на воскресенье, доп выходного нет</li></ul>',4)
slide(month(7,{4,5,6},work={3})+'<ul><li><b>4–6 июля</b> · 3 дня · день столицы</li><li class="warn">сб 3 июля рабочая · перенос пока в проекте минтруда</li></ul>',5)
slide(month(10,{23,24,25})+'<ul><li><b>23–25 октября</b> · 3 дня · день республики</li></ul>',6)
slide(month(12,{16,17,18,19},work={11})+'<ul><li><b>16–19 декабря</b> · 4 дня · день независимости</li><li class="warn">сб 11 декабря рабочая · перенос пока в проекте</li><li>31 декабря пт · рабочий</li></ul>',7)
slide('<div class="cover"><div class="big2">итого<br><span>самые длинные:</span></div><ul class="fin"><li>🔥 наурыз · 20–24 марта · 5 дней</li><li>новый год · 1–4 января</li><li>май · 7–10 мая</li><li>декабрь · 16–19 декабря</li></ul><div class="sub">сохрани чтобы не забыть 📌<br>какие выходные ждёшь больше всего?</div></div>',8)
css='''*{box-sizing:border-box;margin:0;padding:0}body{background:#111}
.s{width:1080px;height:1350px;background:#f6f1e7;color:#1b1b1b;font-family:"DejaVu Sans",sans-serif;padding:80px 80px;position:relative;overflow:hidden;page-break-after:always}
.tag{position:absolute;top:44px;right:60px;font-size:26px;color:#8a7f6c}
.cover{display:flex;flex-direction:column;justify-content:center;height:100%}
.big{font-size:150px;font-weight:800;line-height:1.02;letter-spacing:-4px}.big span{color:#e24a2b}
.big2{font-size:110px;font-weight:800;line-height:1.05}.big2 span{font-size:64px;color:#e24a2b}
.sub{font-size:44px;margin-top:50px;line-height:1.35;color:#3b352c}.hint{font-size:36px;margin-top:80px;color:#e24a2b}
.m{background:#fff;border-radius:36px;padding:44px 40px;box-shadow:0 8px 0 #1b1b1b;border:4px solid #1b1b1b;margin-top:40px}
.mt{font-size:72px;font-weight:800;margin-bottom:24px}
table{width:100%;border-collapse:separate;border-spacing:10px}th{font-size:28px;color:#8a7f6c;font-weight:600}
td{font-size:40px;text-align:center;height:84px;border-radius:20px}
td.we{color:#b3a993}td.off{background:#e24a2b;color:#fff;font-weight:800}td.work{background:#1b1b1b;color:#fff}
ul{list-style:none;margin-top:44px}li{font-size:38px;line-height:1.35;margin-bottom:22px}li i{font-size:30px;color:#6b6254;font-style:normal}
li.warn{font-size:32px;color:#6b6254}u{text-decoration:none;background:#ffd84d;padding:0 8px}
.fin li{font-size:52px;margin-bottom:28px}'''
open('index.html','w').write(f'<html><head><meta charset="utf-8"><style>{css}</style></head><body>{"".join(slides)}</body></html>')
