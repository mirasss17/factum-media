# Factum autopilot — playbook

Account: Instagram @factum.today (vidIQ platformAccountId `29301219259507132`).
Owner Miras approved: 3 Reels a day, fully automatic, no approval needed. Vary formats, topics, hooks, delivery. Goal: views, follows, comments.

## Hard rules
- Never anything about АО «Казпочта» or «СЕРПІН».
- No politics, religion, tragedies of real private people, medical/financial advice.
- Real facts: verify every fact by 2 sources (WebSearch). Never present invented events as real. Fiction only when it is obviously fiction (mystic, "А что, если…", metaphors).
- Do not copy other creators' scenes or captions. Same themes are fine.
- Quality gate before publishing (section below). If a video fails it, fix it; never publish a weak one.
- Free tools only. vidIQ: only `vidiq_video_upload` and `vidiq_instagram_publish_reel` (both free). Do not call paid vidIQ tools.

## One run = one video
1. `git pull`. Read `studio/LOG.md` — pick a format, topic and hook type NOT used in the last 6 entries. Rotate formats.
2. Build in `/home/claude/run-<date>-<n>/`. `npm i three@0.170 @fontsource/unbounded` (or symlink an existing node_modules). Serve with `python3 -m http.server <port> &`.
3. Contact sheet first: `node render.js http://localhost:<port>/scene.html frames 0 3 7 11`, look at it (Read the jpg). Fix, then `node render.js <url> video` (writes `video_tmp.mp4`, ~5 min for 12 s).
4. Sound: procedural with numpy (music + synced SFX), `loudnorm=I=-14:TP=-1.5`, mux with ffmpeg, `-movflags +faststart`.
5. Quality gate. Then copy mp4 + caption.txt to `reels/<YYYY-MM-DD>/`, commit (message ends with the attribution lines from the session), `git push`.
6. Publish: `vidiq_video_upload` with url `https://raw.githubusercontent.com/mirasss17/factum-media/main/reels/<date>/<file>.mp4`, then `vidiq_instagram_publish_reel` (platformAccountId above, caption from caption.txt, isAiGenerated true), continue with containerId until PUBLISHED. Never retry a failed publish; on a permission error write it to LOG.md and stop.
7. Append a line to `studio/LOG.md`: date time | format | topic | hook | duration | permalink or error. Commit + push.

## Formats (rotate)
A. **metaphor_dark** — `studio/neuron/dark_stairs.html`. Black void, glossy white capsule figures, one red accent. A vs B, visible progress, moral line at ~55%, fade to black. 11–14 s, no voice.
B. **metaphor_bright** — `studio/neuron/bright_books.html`, `bright_coins.html`. Saturated gradient, colourful props, crimson counter badge, confetti. 11–14 s.
C. **transformation** — `studio/neuron/room_build.html` (room that builds itself). Use for "что будет, если…", "до/после", "комната/город/тело через N лет". 12–20 s.
D. ~~**kinetic quiz / countdown**~~ RETIRED 09.12 by owner (no answer options) — new HTML+canvas each time (example: `studio/quiz/doubling_choice.html`): big type, 3 fast beats, answer reveal, "напиши ответ в комментариях". 8–15 s. Strong comment bait.
E. **relatable split-screen** — "Ты в понедельник vs ты в пятницу", "Ожидание vs реальность": top/bottom halves with stickmen. 8–12 s.
F. **story** — `studio/story2d/` (2D stickman canvas engine; examples: desert survival, night-phone mystery). 30–60 s. NO AI voiceover (see Voice rule) — large on-screen captions + music + SFX.
Invent new formats too; when one works, add it here.

Mechanics you can change inside templates: labels, moral line, colours, props (books/coins/blocks), counters, camera path, confetti, durations. The A-vs-B climb is only one mechanic — also try: pushing a boulder, filling a jar, a crowd walking one way, a bar chart growing, two paths splitting, a timer race.

## Owner feedback 13.12 + analytics (MUST)
Miras 13.12: «что будет если», научпоп про тело/мороз, бытовые мелочи — «фигня». Темы: актуальные, новостные, конкретные, для взрослых, острые/общественные (спорт vs соседи, деньги государства, коррупционные дела из Генпрокуратуры/АПК, громкие суды, экология, цены). Факты — 2 источника; оценки и «кто виноват» — только вопросом к зрителю; без призывов и без оскорблений. Захватывающие реальные истории — да.
Analytics 30 days (vidIQ, 13.12): топ — 1 200–1 500 просмотров у коротких (18–41 c) роликов с удержанием 47–73%; база ~110–160; ролики 50–70 c держат 16–25% и не растут. Делать 25–40 c, первая фраза = главный контраст/цифра, минимум вступлений.
Miras 13.12 (позже, ПЕРЕКРЫВАЕТ длину выше для тем-разборов): острые темы — НЕ мультфильм, а broadcast-инфографика (таблицы, счётчики, таймлайны, флаги, плашки источников; шаблон studio/infographic/sport_uz_kz_cifry/scene.html), длиннее (≈90–110 c), МНОГО фактов и цифр, каждая на экране.

## Market research 20.12.2026
- Веб (New Engen, MEAN CEO, Later; декабрь 2026): неделя «2026 Wrapped» — итоги года как формат; плюс ностальгия, праздничное настроение, мемы, личные истории. Данные из маркетинговых блогов, первичных цифр платформ нет.
- KZ-повестка: что меняется с 1.1.2027 (НДС на лекарства 5→10%, ОПВР 4,5%, МЗП 110 000). Концепт «что подорожает с 1 января» на примере ценника — сделан 20.12 (НДС на лекарства).
- Следующий эксперимент: «Казахстан 2026 Wrapped» в деньгах — итоги года цифрами (инфляция, курс, ставка), без политики.

## Market research 19.12.2026
- Декабрьские подборки (MEAN CEO, SocialPilot, ContentStudio): выигрывают ностальгия, итоги года, «что изменится с 1 января», праздничные edits; форматы Netflix-doc интервью и sketch→reality ещё живы, но устаревают.
- Хит-концепт «что изменится с нового года» (англ. «new laws/new prices from January 1») → пересобран на KZ: МЗП 85 000 → 110 000, контраст «зарплата +29% vs пенсии +8,5% vs инфляция 9,2%». Серия до 31.12: штрафы через МРП, налоги, тарифы с 1 января.
- Свежих новостей «на сегодня» по ценам нет в выдаче — опираемся на утверждённые законы/бюджет (проверяемо по 2 источникам).

## Market research 15.12.2026
- Reels ранжирует 3 сигнала (Mosseri): время просмотра (и %, и секунды), лайки на охват, «отправки» на охват. Sends — главный путь к не-подписчикам: делаем ролики, которые хочется переслать («сравни со своим»).
- Формат «если бы вложил X год назад» — вечнозелёный финансовый хук; рискованный, т.к. 70% вирусных финроликов вводят в заблуждение → всегда показываем проигравшие варианты и оговорку «без наценок, не инвестсовет».
- Конец года: рекапы/«итоги года» ещё впереди (до 31.12) — окно для серии «итоги 2026» в инфографике; держать коротко (≤50 с), YouTube-рекап 2025 прямо советует «keep it short».
- Reels перегружен (охват −22% г/г при росте объёма) → ставка на уникальные локальные цифры, которых нет у других.

## Market research 14.12.2026
- Тренды 2026 (viral.app, 3,3 млн роликов; Influencer Marketing Hub; Epidemic Sound): хэштегов ≤5 (6+ почти исчезли и не работают), охват на ролик падает при росте объёма — выигрывают сериальные «выпуски как ТВ» и нативные субтитры.
- Хит-концепт декабря — «Wrapped / год в цифрах» (Spotify Wrapped, YouTube Recap). Пересобрали на Казахстан: «Ваш 2026 в цифрах» — зарплаты, реальная зарплата, инфляция, НДС, ставка, тенге; цветные карточки, хук-контраст «+8% → а на самом деле упали».
- Можно делать серией: «2026 в цифрах: цены / ипотека / спорт».

## Market research (10.12.2026, web data)
- December: year-in-review / "итоги года", holiday edits, light shareable content; people scroll relaxed → saves/shares on "plan your 2027" content (выходные 2027, события 2027 — в тему).
- 2026 formats rising: dramatic reveal transitions (replays), multi-character debate, "Netflix documentary" interview style, sketch→reality transitions, "real or AI?" checks (наш тигр-ролик: ИИ-фейки про тигров — ровно этот концепт, пересобран под KZ).
- Hook in first 2 s still decisive; lo-fi/raw > overproduced. Sources: later.com reels trends (Oct 2026), vaizle, blog.mean.ceo (Dec 2026), vc.ru.

## Market research (05.12.2026, web data)
- Most-viewed Reels: short, faceless-friendly, list-based or "wait for it", under 15 s, built for rewatches. Before/after under 20 s also strong.
- Faceless performs on par with face-on-camera on Instagram; breakouts most often in MONEY, fitness, lifestyle. Best hook type: shock statement.
- Skits get ~1.7× views but are rare (opening); side-by-side comparisons, mystery and POV setups, TikTok trends that migrate to Reels.
- Stick-figure "What if" thought experiments, mindset comparisons, 3D "how it works" explainers reach 1–11M on TikTok/Shorts.
- Text-message story format (a dramatic/funny/shocking chat unfolding) is one of the most viral faceless formats.
- Multi-character debate format growing; jump cuts every 3–5 s.
- 05.12 12:13 run: adapted the classic English viral "a million now or a penny doubled for 30 days" (compound-interest choice) as a KZ quiz in ₸ — template `studio/quiz/doubling_choice.html` (+ doubling_sound.py). Reusable mechanic: choice on frame 0 → counter + bars race → "boring middle" sticker → overtake flash → result + "A или B" CTA. Other foreign money hits worth rebuilding later: latte-factor (daily coffee → 10 years), "rule of 72", rich vs poor daily routine split.
- 06.12 12:13 run (web data, weak sources — mostly vendor blogs): December roundups name festive edits, year-end recaps and animation-led content; RU sources: absurd AI animals (кот с трубой) and Pixar-style talking fruits/objects. Took the EN "POV: you are X" object-POV pattern + seasonal angle → toon «POV: ты — зарплата в декабре» (money, seasonal, Google voice). Reusable: an object character (money/phone/fridge) that loses pieces on each spoken word, counter ₸ going down, dark "January" turn, plea + CTA. Next: holiday object-POV series (ты — мандарин, ты — ёлка 2 января), year-end recap formats.
- 12.12 12:13 run (web: New Engen, mean.ceo, vc.ru — vendor blogs, weak data): December = year-end recaps («2026 Wrapped»), nostalgia, festive mood, multi-character debate, POV, quiz. Took the Wrapped recap → «Твой 2026 в деньгах»: Spotify-style numbered cards (01/04 progress bars, vivid gradients, one big number per card), conflict hook on frame 0 (доллар −45 ₸ vs коммуналка +19%). Project: /home/claude/today/wrap26. Next: «Алматы Wrapped», «Wrapped твоей зарплаты», 2026 in one number per month.
## Deep research EN + CN (05.12.2026 evening, web data)
Data (viral.app, 3.3M videos Oct-25→Aug-26): median length TikTok 16 s, Reels 18 s, Shorts 19 s; 66–74% under 30 s. Reels get ~1.35× the views of the same TikTok. 5 hashtags is the norm (6+ almost gone). Original sound = no penalty. Doubling posting volume → 2.4× total views (per-post ~0.94×) → 3/day is right.
EN hits Oct-2026 (AdAnt, >1M each): looping dense checklist under a bold rule (10.5M), street "one question" (5.0M), deadpan "tactical protocol" POV about a trivial thing (4.9M), beat-synced montage with cuts every ~2 s (3.6M), "did you know you could just…" hack (3.2M), pets with human voice (2.4M), sketch→reality build (1.5M).
CN hits:
- **"Vibe knowledge" (氛围知识)** on Bilibili/Douyin/Xiaohongshu: abstract science (entropy, game theory, Bayes) as an MV-like code-generated animation, no face, music; structure = famous setup → visual breakdown → tie to your life. Douyin tag 1.17B views; small accounts (<1.5k followers) break out. Our version: 15–25 s, one concept, one life punchline.
- **AI micro-dramas with pets/fruit** (duanju): fruit/animals living human drama (jealousy, rich vs poor, betrayal), 1–2 min episodes, every episode ends on a cliffhanger → series = return viewers. Our version: 15–20 s episodes, local setting (Алматы базар, апорт), Kazakh speech bubbles + Russian subtitle, "жалғасы керек пе?" CTA.
- Micro-drama hook grammar: conflict in the first line, status reversal, freeze on the decision, "continue?".
Adaptation rules for KZ/RU: bilingual on-screen text (big Kazakh line + small Russian line) for Kazakh videos — reaches both audiences; local props (тенге, базар, апорт, маршрутка, бешбармак, зима −30); keep Kazakh lines short and simple, re-check spelling (ә ғ қ ң ө ұ ү һ і).
Weekly mix to test: vibe-knowledge (RU) ×3, fruit drama series (KZ+RU) ×2, chat story ×2, quiz/money ×4, checklist loop ×2, metaphor ×2, story ×2, deadpan POV ×1–2. Turn the winners into series.
=> Weighting for runs: ~40% money/habits (owner likes it), ~20% stories/scary/mystery, ~20% what-if/how-it-works, ~20% new experiments (text-chat story, quiz, debate, POV).

## Adapting foreign hits
Allowed and encouraged: take a winning English/foreign concept (idea, structure, hook pattern, pacing) and REBUILD it from scratch for the Russian/Kazakh audience — own visuals, own script, local details (₸, Astana/Almaty, local life). Never re-upload someone else's footage, music or verbatim script (copyright strikes kill reach and can get the account blocked). Find candidates with WebSearch ("viral what if animation", "stickman mindset reel", trending audio formats) once a day in the 12:13 run.

## New formats to try
G. **chat story** — fake-phone chat bubbles appearing with typing dots + notification sound; twist in the last message. 15–30 s. Obviously fictional scenarios only. Template: `studio/chat/future_self.html` (edit MSG array; timeline auto-computed, `window.EV` → ev.json → `chat_sound.py`; loudness: volume+alimiter, check ebur128 I≈−14, peak<0).
H. **debate** — two or three characters with name tags argue (A/B/C bubbles), jump cut every 3–5 s, viewer picks a side in comments.
I. **wait for it** — slow build with a counter/progress, punchline at the end; loopable.
K. **deadpan protocol** — tactical HUD (terminal/hazard tape), dry military checklist about a trivial life thing, balance/countdown counters, twist + loop to frame 0. Template: `studio/protocol/do_zarplaty.html` (edit STEPS; EV → ev.json → protocol_sound.py). 18–22 s.
J. **list / top-3** — "3 привычки, которые делают тебя бедным", big numbers, 1 beat each, under 15 s.

## Owner feedback 05.12 (MUST)
- ONE language per video: either Russian or Kazakh. Never duplicate text in two languages (viewers can't read both in a short video). Caption in the same language.
- PIPER IS BANNED (06.12, Miras: sounds dead — no emotion, wrong stress, not tied to the video). Do NOT use piper, vo.py, vo2.py. Voice only via Google Gemini TTS (see «Voice rule»). No Gemini key in the session → no voice: speech bubbles, sticker text, SFX, music.

## Owner feedback 05.12 night: CARTOON QUALITY (MUST)
- Owner wants cartoon, beautiful, alive animation. Build every video on `studio/toon/toon.js` (blob characters with blinking eyes, brows/moods, talking mouths, noodle arms/legs, squash & stretch, soft shading + dark outline, sticker text, speech bubbles, parallax bg, sparkles/confetti/puffs/zzz/sweat, camera punch & shake, vignette).
- Every scene needs constant life: idle bob/breathing, blinks, secondary motion (leaves, tails, curtains), camera punch on beats. No static frames > 1 s.
- Characters big in frame (fill ≥ 40% of width), warm saturated palettes, one clear focal point.
- Examples: studio/toon/budilnik_vs_podushka.html, homa_bublik.html, cat_righting.html, kz_3_facts.html; studio/fruitdrama/ep2_alma_banan.html (multi-voice KZ).
- Talking mouths animate on speech-bubble timing (no audio voice).

## Voice rule (Miras, 06.12.2026)
Miras: piper voices are dead and robotic. 06.12 he listened to the Google sample and said «классная озвучка, теперь озвучку делай с Гуглом» — Google voice is THE voice for every video where voice fits — it was «более-менее нормально» before. Voice = ONLY `studio/tools/tts.py` (Gemini TTS; key from env GEMINI_API_KEY or ~/.secrets/gemini_key_chat). Check: `[ -n "$GEMINI_API_KEY" ] || [ -f ~/.secrets/gemini_key_chat ]`. If no key: make the video without voice, never fall back to piper. Generate line by line, each with its own acting direction in the style prompt (e.g. «Скажи шёпотом, с напряжением:», «Быстро и возбуждённо:», «С усмешкой, после паузы:»). Try 2–3 voices for the narrator (Fenrir, Charon, Puck, Kore, Aoede) and keep the most alive one. Write acting notes in English; tts.py puts them in a DIRECTOR'S NOTES block (the old version read the notes aloud — always ASR every line, also catches doubled phrases). Free-tier quota is small: generate lines one by one with TRIES=2; on 429 fall back to TTSM=gemini-2.5-flash-preview-tts (same voice). Trim silence per line, then set the scene constants FROM the voice timings (voice drives the edit). Reference sample 06.12: Fenrir, coffee video re-timed to voice, 23.8 s.
TTS model chain (free tier = 10 requests/day PER MODEL): gemini-3.8-flash-tts → gemini-2.5-flash-preview-tts → gemini-3.1-flash-tts-preview → gemini-3.8-flash-lite-tts (set TTSM). Keep one model per video so the voice matches. Loudness: if mux.sh gives peak > −1 dBFS, use loudnorm I=-14:TP=-1.5 + alimiter.
NEVER commit the API key: the repo is PUBLIC (raw links are used for publishing).
His exact complaints (06.12): no emotion, no word stress, no connection to what happens on screen, "dead" delivery. A sample must fix all of them:
- Emotion: every line gets its own acting note tied to the scene (whisper in the dark, fast and tense at the climax, a pause before the twist, a smile on the joke). Never one flat style for the whole script.
- Stress: write the script for the ear: short phrases, ё everywhere, stress marks on ambiguous words; listen for wrong stress and re-generate that line.
- Sync: voice drives the edit. Cut or change the shot on each phrase, show the key word on screen at the moment it is spoken, put SFX on the spoken action. Check the timing frame by frame.
- Mix: duck music −8…−10 dB under speech, light room reverb, de-ess; voice ≈ −14 LUFS total, clearly on top.
- If any line still sounds flat, the whole sample is not sent.

## Daily long story (Miras, 06.12.2026)
On top of the 3 autopilot reels and the day videos: ONE long story a day, 45–75 s (format F, examples in studio/story2d/ and LOG 28.11: Проспери 9 дней в Сахаре, Звонок в 3:17). Real stories (survival, history, incredible cases) only with every fact checked by 2 sources; mystic/fiction only when it is obviously fiction. Cartoon quality on studio/toon/toon.js (alive characters, scene change every 2–4 s), voice ONLY Google TTS per Voice rule (one narrator + character lines, acting note per line); no quota → large captions + music + SFX, never piper. Structure: hook in the first 2 s, second hook in the middle, cliffhanger before the twist, final line echoes the hook, CTA question. Log it as «story (long)».

## Hit strategy (06.12.2026 evening analysis — MUST, overrides rotation when they conflict)
Miras: our reels top out ~4 000 views; target is 100k–300k. Copy the TOPIC and STRUCTURE of proven foreign hits (EN YouTube Shorts/TikTok, CN Douyin), rebuilt from scratch in Russian for KZ.
Evidence (web data, 06.12):
- Zack D. Films (≈84B views, ~20M avg per Short): 3D-look curiosity Shorts. Biggest: «How Stitches Work» ≈253M (viewers "felt the pain" → shares), «How A Bullet Works» ≈79M; weekly charts lead with «What If…» («What If Humans Had Hummingbird Hearts», «What If The Hoover Dam Was Made Of Humans»).
- «What If You Dig A Hole Through Earth and jump in?» ≈171M; «You Teleport Every Hour» ≈21.6M; «What If Everyone JUMPED At Once?» ≈23.8M.
- Douyin: 3D organ/body animation accounts grow fastest in 科普; AI animated stories with a local accent hit 250M (locality = relatability). Break-100M rate <0.5% — hits are topic-driven.
- RU reels study (Kaufman Lab, 265 reels): TOPIC gives 2.4× median views; editing tricks change comments, not views; all 48 strongest reels had a twist.
- Instagram ranking: watch-through (short, rewatched) and SENDS per reach (DM shares) matter most for non-followers. 20–35 s with high completion beats 60 s.
What we do now:
1. Two main formats: (a) «Как это работает внутри» — visceral inside-body / inside-object process the viewer has felt but never seen (cross-section, x-ray, macro zoom); (b) «Что будет, если…» — absurd or extreme what-if, answered step by step with escalating stakes and a twist.
2. Frame 0 = the most striking image + the question in ≤6 words, spoken at 0–1.5 s. Second person «ты».
3. 20–35 s, one continuous visual process, a new escalation every 3–4 s, twist at ~70 %, last frame loops into frame 0.
4. Look: «3D-look», not flat stickers — volumetric shading, specular highlights, cross-sections, depth blur, continuous camera dolly (Three.js allowed: `npm i three` in the run dir). Characters only if they serve the process.
5. Voice: one narrator, calm curious documentary tone, 5–7 short lines, Google TTS.
6. Caption line 1 = the question; CTA aimed at SENDS: «Отправь тому, кто…».
7. Each run takes its slot from `studio/PLAN_<date>.md`; log the foreign analog in the LOG row.
8. Measure: views at 24 h per reel → keep formats that beat the median ×3, drop the rest. vidIQ analytics costs 5 credits/call (balance 2, refills 08.12) — use when available.

## ⛔ ANTI-REPEAT RULE 25.12.2026 (владелец)
1. Перед выбором темы — `grep -i` по ВСЕМУ studio/LOG.md по ключевым словам (имя, место, событие), а не только по последним 10 строкам. Совпадение = тема запрещена.
2. Не брать «интернет-классику», которую крутят все фактовые паблики: Люстиг/башня, «Мэри Селест», Эрик-угорь, почтальон Шеваль, петух Майк, Джессоп, Корриган, Спайерс, пицца за биткоины, Mizuho, банан на скотче и т. п. Тест: если тема в топе выдачи «удивительные факты/истории» — не берём.
3. Приоритет: свежие события (последние 1–4 недели), Казахстан и Центральная Азия, малоизвестные реальные случаи с проверкой по 2 источникам.

## ⛔ BRAND RULE 24.12.2026 (из аналитики)
Ролики с названием бренда/компании в хуке, озвучке или надписях кадра (Nokia, KFC, Monopoly, Apple, Mizuho, Bitcoin) получили 0–2 показа против 100–140 у остальных. Не писать товарные знаки на экране и в озвучке; компанию описывать словами, имя — только в подписи ниже первой строки. Темы про бренды — минимальный вес, пока гипотеза не опровергнута.

## ⛔ OWNER RULE 09.12 (Мирас): «Делай нормальные темы с хуками, а не вопросы с вариантами ответов»
- NO quizzes / polls / «А, Б или В» / «ТОЙ или НЕТ» chips on frame 0 or anywhere. Format D (kinetic quiz) is RETIRED.
- Frame 0 = a hook STATEMENT that hits: shock number, bold claim, conflict, secret, open loop («Казахстан ждал этого 32 года», «20 зарплат за один вечер», «В Германии платят в 5 раз больше — но есть подвох»).
- Pick real, current, discussable topics (money, life in KZ, news people argue about) — not «who pays / what would you choose» debates.
- CTA at the end may ask for an opinion in the comments, but never as a list of lettered options.

## Hooks (rotate types)
Shocking number · bold claim · conflict on frame 0 · "Это одна и та же…" · countdown "3 секунды" · forbidden/secret ("никто не говорит…") · POV · open loop ("в конце поймёшь").

## Topics (Russian-speaking audience, Kazakhstan)
Money and habits, discipline, phone/scrolling, sleep, procrastination, relationships (light), work vs boss, students and exams, survival stories (real, verified), mysteries, "А что, если…" science, history curiosities, psychology tricks, self-improvement, KZ everyday life (prices in ₸, Astana/Almaty winters) — keep it light.

## Caption
Line 1 = hook/aphorism. 2–4 short lines. CTA that triggers comments (opinion, own experience, tag a friend — NO lettered options). 5 hashtags incl. #factum.

## Quality gate (all must pass)
- Frame 0 tells the conflict with sound off in 1 second; nothing important cut by frame edges; safe zone y 220–1500 for text.
- Text never overlaps faces/figures or other text; fonts load (Unbounded: also load the latin subset for digits).
- No stale state (update moving things before render). No broken geometry, no black frames.
- Duration matches the format; loudness ≈ −14 LUFS; sound synced to actions.
- If voiced: ASR transcript equals the script word-for-word.

## Analytics
Paid vidIQ analytics is off-limits. When Claude in Chrome is connected, open instagram.com/factum.today/reels/, read view counts, and write a short "what works" note at the top of LOG.md; bias the next runs toward the winners.

## Market research 22.12.2026
- Обзоры декабря (MEAN CEO, Virlo, Vaizle): растут «спор персонажей» (multi-character debate) и сериалы с персонажами-предметами с быстрым эмоциональным разворотом; ролики до 30 с дают лучшую досмотренность; ностальгия и праздничный вайб в топе.
- Сделано 22.12: «Наличка vs Карта» — спор двух персонажей toon.js без голоса, разворот через реальный факт (MIT: $29 vs $61) + факт КЗ (≈90% безнала). 28 с.
- Идея серии: «X vs Y» о деньгах (аренда vs ипотека, депозит vs золото, такси vs своя машина) — каждый раз один проверенный факт как «удар».

## Инструменты: lemo-opuscar + rea-video (с 22.12.2026, по просьбе владельца)

Владелец: «лемо опускар делай класные мультяшные видео». Мультики теперь делаем на движке lemo-opuscar вместо своего toon.js.

**Установка** (контейнер одноразовый, после перезапуска ставить заново):
- `git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar.git /home/claude/ext/lemo-opuscar`
- `cd /home/claude/ext/lemo-opuscar && sh plugin/skills/lemo-opuscar/scripts/setup.sh deps` (только core, ~350 МБ, несколько минут)
- Шрифты демо-стиля: `sh styles/<style>/demo/tools/fonts.sh` (Google Fonts разрешены сетью).
- Проверка: `node core/render/still.mjs <проект> 6` — кадр рендерится за ~0,1–0,2 с.

**Ограничения контейнера:**
- ffmpeg 6.x, поэтому `core/render/mux.sh` не годится: сводим своим pipeline (duck.py → loudnorm −14 → mux).
- Kokoro не говорит по-русски, поэтому озвучка как раньше: Google Gemini TTS по Voice rule.
- Стили с ✦ (Comic History, Manga Panels) требуют генератор картинок, его нет. Не используем.

**Какие стили брать:**
- мультики и истории: `scifi-toon` (толстый «кипящий» контур, большие глаза, дуэт с разной реакцией), `midcentury` (Mid-century Cartoon), `rubber-hose` (1930s), `stick-explainer`;
- острые темы с цифрами: `news-package` (Broadcast News Package: стинг, плашка lower-third, сплит-флап табло, штамп-вердикт, одна цифра на экран);
- архивные истории: `newsreel` (но только с реальными архивными материалами, не генерировать «архив»).

**Как делать** (по AGENTS.md и DIRECTOR.md библиотеки):
- STYLE.md стиля неизменен; сюжет, кадры и тайминги свои. Сначала короткий TREATMENT, демо смотрим только ради техники.
- Свой проект в /home/claude/run-<date>-<name>/, страница `window.render(t)`, `DUR`, `READY`; размер `--size 1080x1920` для всех инструментов, вёрстка от innerWidth×innerHeight.
- Персонажи на «двойках» (12 fps), камера на 24 fps; контур «кипит» всегда; липсинк по RMS голоса.
- Звук: каждое действие со звуком, минимум две паузы-тишины перед поворотом, ≥2 звуковых перехода (J/L-cut).
- Субтитры держим ≥ max(1,8 с, речь + 0,6 с); `node core/render/readcheck.mjs <проект>` проверяет, что текст успевают прочитать.
- Copyright: никаких узнаваемых персонажей и шоу, только свои.

**rea-video** (разбор чужих вирусных и наших роликов): `git clone --depth 1 https://github.com/JuneYaooo/rea-video.git`, `.venv` + `pip install -e ".[ocr]"`, затем `rea-video decompose <mp4> -o out --no-ocr --no-asr` (OCR только zh/en/ja/ko, русский не умеет). Даёт раскадровку, ритм монтажа, разделение голос/музыка/эффекты. Использовать для market research: разобрать 1–2 вирусных референса и перенять ритм и приёмы, не копируя контент.

**Wan2.2** не запускается: нет GPU (4 CPU, 15 ГБ RAM), Hugging Face закрыт сетью.

## Частота: 20 публикаций в день (с 22.12.2026, по просьбе владельца)

Владелец: «в день 20 публикации делай на разные темы, с мультиками».
- Автопилот (trig_01VfpZ8eHDKDbrZV4BZ4qmuR) теперь каждый час в :13 по Алматы, с 07:13 до 01:13 (19 запусков) + длинная история в 14:51 = 20.
- Каждый запуск = один мультик на lemo-opuscar, 18–40 с, тема отличается от всех роликов этого дня и последних 10 строк LOG. Стили мультиков чередовать.
- Если vidIQ даёт pacing too_close, ставим публикацию на suggestedPublishAt, а не ждём.
- Gemini TTS быстро упирается в 429: при лимите резервная модель, иначе мультик без голоса с крупными подписями.
- Риск: при 20 постах в день охват одного ролика обычно падает, Instagram может резать частые публикации. Следить по аналитике; если охват резко просел, предложить владельцу снизить частоту.

## Скиллы на каждом этапе и самообучение (с 22.12.2026, по просьбе владельца)

Владелец: «у тебя много скиллов для генерации видео, применяй их все, делай качественное видео, улучшай и учись». В каждом запуске загружать скиллы (Skill tool) по этапам:
1. **Идея и факты:** social-media-skills:idea-generation-and-ideation, content-research-and-sourcing (2 источника на факт), trend-jacking, если есть свежий инфоповод.
2. **Хук и сценарий:** social-media-skills:hook-writer, reels-script / short-form-video-script, storytelling-and-narrative (напряжение → поворот → вывод), scripting-and-storyboarding (раскадровка до кода).
3. **Картинка:** lemo-opuscar (мультстили) — основной; metaphor-stickman-reel — для бессловесных метафор «А против Б»; dataviz + social-media-skills:infographic-and-data-viz — для цифр и графиков.
4. **Звук:** social-media-skills:ai-music-and-sound (как рекомендации по структуре звука; сам звук numpy), DIRECTOR.md §6 lemo-opuscar.
5. **Упаковка:** social-media-skills:caption-writer, hashtag-strategy, instagram-reels-publishing.
6. **Рынок:** social-media-skills:viral-reverse-engineering + rea-video для разбора вирусных референсов (в 12:00-запуске).

Не использовать (платно или недоступно): генерация видео vidIQ (≈120 кредитов за ролик, на счету 75), creative-claw (сервер закрыт сетью), Kling, Runway, Veo, Luma, HeyGen, Synthesia, Wan2.2 (нет GPU). Скиллы-подсказки к ним (kling, veo-3 и т.п.) можно читать ради приёмов промптинга и монтажа, но не генерировать.

**Самообучение:** файл studio/LESSONS.md. Перед каждым роликом прочитать его; после каждого ролика дописать 1–3 урока: что было криво на контакт-листе и как исправил, что сработало. Уроки, повторившиеся 2+ раза, переносить в контрольный лист качества.

## Ежедневная статистика (с 22.12.2026, владелец разрешил 5 кредитов vidIQ в день)
- Один раз в день, в запуске 23:13 по Алматы: vidiq_instagram_my_post_analytics (platformAccountId 29301219259507132, period last_7_days, limit 25). Это стоит 5 кредитов; больше одного раза в день не вызывать.
- По результату дописать в studio/LESSONS.md сводку «что держит, что проваливается» и при необходимости поправить веса тем в PLAYBOOK.
- Вывод первой сводки (22.12): истории и бытовой юмор > сухие инфографики про деньги. Деньги ~40% оставляем, но подаём через историю, героя и конфликт.

## Market research — 24.12.2026 (12:13 Алматы, 3 поиска; источники — блоги маркетинговых сервисов, цифры ориентировочные)
- **Сигналы ранжирования Reels:** главное — время просмотра + досмотры/повторы и «отправки в личку на охват» (sends per reach, по словам Моссери — сильнейший сигнал для не-подписчиков); лайки весят меньше. Ролик сначала идёт в маленький тестовый пул, дальше — по его реакции (SocialPilot, Sprout Social, Later, Hootsuite).
  → Для нас: короче и плотнее (28–36 с), финальный кадр, который хочется переслать («перешли тому, кто…» как альтернатива вопросу в комментарии — тестировать).
- **Декабрь:** заходят праздничный/ностальгический контент, итоги года, «скрытый смысл», анимация (mean.ceo, Vaizle, New Engen). Наши «Рождественское перемирие» и «Jingle Bells» попадают в тему — сравнить в вечерней сводке.
- **Faceless-история:** хук = конкретный удивительный факт или «этот человек изменил…» в первые 1,5–3 с; формат «хук → 2–3 факта → CTA»; анимация + закадровый голос (fluxnote, ShortsFast, ReelForge).
- **Частота:** блоги советуют 3–5 Reels в неделю — у нас 20 в день по поручению владельца. Наши данные (сводка 23.12): посты с шагом ~1 ч часто получают 0–2 просмотра. Держать минимум 1 ч между постами и следить, не режет ли Instagram охват из‑за частоты; при подтверждении — предложить владельцу снизить частоту.

## Market research — 25.12.2026
Поиски: тренды Reels декабрь 2026; вирусные форматы исторических фактов; алгоритм Instagram 2026 (sends, оригинальность).
- Порядок сигналов Reels (Mosseri янв. 2025, сводки Buffer/Emplifi/SocialPilot авг. 2026): время просмотра и досмотр → **отправки в директ на охват** (особенно для не-подписчиков) → лайки на охват. Вывод: финал должен давать повод **переслать другу** («скинь тому, кто…»), а не только комментировать. Эксперимент: в 2 ролика добавить в подпись строку «Отправь тому, кто…» и сравнить sends в аналитике 23:13.
- Оригинальность: аккаунты-репостеры не рекомендуются не-подписчикам — наш собственный мультик-движок плюс; никаких чужих клипов.
- Исторические шортсы: сильнейший формат — анимированный эксплейнер; хорошо работают «миф vs правда» и «знаешь ли ты» (совпадает с Лонгйиром/кораблём-призраком). Анимированные субтитры у ~79 % вирусных Reels (вендорская оценка) — держим крупные субтитры.
- Удержание: хук в первые 2–3 с, **второй хук в середине** («но была одна зацепка…»), быстрые смены планов. Декабрь: итоги года и праздничные темы повышают досмотр — завтра-послезавтра попробовать «самые невероятные факты 2026 года» в виде рекапа (без брендов и политики).
- Цифры из вендорских блогов (проценты охвата, множители sends) не подтверждены первоисточником — использовать как гипотезы.

### Market research — 2026-12-29 (12:13 Алматы)
Источники (3 поиска, в основном маркетинговые блоги — цифры не первичны): Keywords Everywhere (сигналы, названные Моссери), SocialPilot/Metricool (алгоритм 2026), vc.ru/SMMplanner (досмотры).
- Сигналы ранжирования Reels: время просмотра, лайки на охват и особенно **пересылки в личку на охват (sends per reach)**. Вывод: CTA можно чередовать — вопрос в комменты и «перешлите тому, кто…» (без вариантов ответа, по-прежнему личный).
- Метрика сместилась к досмотру и повторам: короткий ролик с «вторым хуком» в середине (наш приём «почему именно 72») — держать.
- Оригинальность растёт в весе; перезаливы штрафуются. Наш оригинальный мультик — плюс, не использовать чужие клипы.
- По одному блогу (не подтверждено Meta напрямую): с 02.12.2026 нереалистичная/немаркированная **реалистичная** ИИ-графика может терять рекомендации. Мы ставим метку AI (isAiGenerated true) и рисуем мультяшно — продолжать.
- Образовательные ролики набирают больше сохранений; текст на экране обязателен (часть зрителей без звука) — наши субтитры на плашке это закрывают.

## Market research 30.12.2026 (1 поиск, приоритет — серия «Итоги 2026»)
- Metricool (анализ 24 млн постов): вовлечённость Reels за год +24,76%; карусели сохраняют в 9 раз чаще. → Идея: дублировать каждый выпуск «Итоги 2026» каруселью из 4 карточек-цифр (финальная панель ролика), ради сохранений. Делать только с согласия владельца.
- Later: формат «реакция только мимикой на тему ниши» вызывает споры в комментариях. Для нас годится как CTA: «какая цифра года вас удивила?»

## Market research 01.01.2027 (12:13 Алматы)
Источники: Later, SocialPilot, Sprout Social, Buffer, Metricool (блоги о маркетинге, не официальные данные Instagram — ориентир, а не правило).
- Главный сигнал — досмотр и первые 3 секунды: быстрый свайп = Instagram режет показы. Наш хук на кадре 0 сохранить; сухую цифру без интриги в хуке больше не ставить (серия «Итоги» — 0–52 просмотра).
- Регулярность важнее объёма: несколько блогов советуют 1–2 Reels в день или 3–5 в неделю; показывать подряд много постов одного автора алгоритм избегает. Наши ряды по 1 посту в час 31.12 получали 0–5 просмотров — согласуется. Рекомендация: разносить посты минимум на 2–3 часа и проверить по статистике, растут ли просмотры на пост.
- Оригинальность: перезаливы и водяные знаки подавляются — у нас весь контент свой, держать так.
- Январь: темы «итоги/новый год, новые цели» в трендах; для нас — истории КЗ с поворотом, рекорды с героем, «как это изменило город».

## Market research 02.01.2027
Источники: buffer.com, socialpilot.co, later.com, sproutsocial.com (сигналы Reels), about.fb.com и creators.instagram.com (Trial Reels), fluxnote.io и opus.pro (хуки для коротких исторических роликов).
- Главные сигналы Reels, как их назвал Моссери, и большинство источников до сих пор с этим согласны: время просмотра и процент досмотра, лайки на охват и пересылки на охват. Пересылка в личку весит примерно как репост в сторис. Для нас вывод такой: CTA «отправь другу, который был в Туркестане или Алматы» полезнее, чем просто «пиши в комменты». Пробовать в 1 ролике из 3, в подписи.
- Первые 3 секунды — главная точка потерь. Для истории работают яркий кадр, вопрос или неожиданное утверждение плюс анимированный текст. Склейка каждые 3–5 секунд, а в первых 2–3 кадрах ещё чаще. У нас досмотр держится на 31–48%. Следующий шаг — первую смену кадра делать на 1,5–2 с, а не на 5 с.
- Trial Reels (официальная функция Meta с 12.2024) показывают ролик только неподписчикам, их потом можно «выпустить» для всех. В vidIQ это trialParams.graduationStrategy. Охват у них обычно ниже, так что это для проверки хуков, а не для основного потока. Для обычных роликов не включать без решения владельца.
- Цифры вроде «60% досмотра — порог» или «пересылки весят в 3–5 раз больше лайков» — заявления вендоров без подтверждения. В веса не закладывать.
