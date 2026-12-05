# pacing_check.py video.mp4 [timeline.json] — ClipsAI/PySceneDetect: где кадр «стоит» слишком долго (риск ухода зрителя)
import sys,json
from scenedetect import detect, ContentDetector
v=sys.argv[1]
s=detect(v,ContentDetector(threshold=12,min_scene_len=10))
cuts=[a.seconds for a,b in s][1:]
end=s[-1][1].seconds if s else 0
pts=[0]+cuts+[end]
bad=[(pts[i],pts[i+1]) for i in range(len(pts)-1) if pts[i+1]-pts[i]>6]
print(f"смен кадра: {len(cuts)}, в среднем каждые {end/max(1,len(cuts)+1):.1f} с")
print("первая смена кадра:",f"{cuts[0]:.1f} с" if cuts else "нет", "(норма ≤3 с)")
for a,b in bad: print(f"ДОЛГИЙ ПЛАН {a:.1f}–{b:.1f} с ({b-a:.1f} с): добавь смену крупности/движение/текст")
print("OK" if not bad and cuts and cuts[0]<=3 else "ЕСТЬ ЗАМЕЧАНИЯ")
