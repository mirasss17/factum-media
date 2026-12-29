# prep_vo.sh <rundir> : vo/orig/bNN.wav -> vo/bNN.wav (trim silences, atempo 1.2), blocks.json, timeline, tl.js
set -e; cd "$1"; for f in vo/orig/b*.wav; do b=$(basename $f); ffmpeg -loglevel error -y -i $f -af "silenceremove=start_periods=1:start_threshold=-45dB:stop_periods=-1:stop_duration=0.35:stop_threshold=-45dB,atempo=1.2" -ar 24000 -ac 1 vo/$b; done
python3 -c "import json;print(json.dumps([l.split('\t')[1] for l in open('lines.tsv') if l.strip()],ensure_ascii=False))" > blocks.json
python3 build_vo.py blocks.json vo vo.wav timeline.json > /dev/null; python3 mk_tl.py lines.tsv timeline.json tl.js
