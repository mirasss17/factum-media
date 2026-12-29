# mix.sh <rundir> <out.mp4> : music (sound2.py) + vo -> -14 LUFS, mux with video_tmp.mp4
set -e; cd "$1"; python3 sound2.py >/dev/null
ffmpeg -loglevel error -y -i music.wav -af "volume=0.16" -ar 44100 music16.wav
ffmpeg -loglevel error -y -i vo.wav -af "adelay=400|400,aresample=44100" -ac 2 vo44.wav
python3 duck.py music16.wav vo44.wav mix.wav
ffmpeg -loglevel error -y -i mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 mixn.wav
L=$(ffmpeg -i mixn.wav -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | grep -o "\-[0-9.]* LUFS" | tail -1 | grep -o "\-[0-9.]*")
G=$(python3 -c "print(round(-14.0-($L),2))"); ffmpeg -loglevel error -y -i mixn.wav -af "volume=${G}dB,alimiter=limit=0.89" mixn2.wav
ffmpeg -loglevel error -y -i video_tmp.mp4 -i mixn2.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest "$2"
ffmpeg -i "$2" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | tail -1
# post-AAC correction: AAC encode lifts loudness ~+1 LU; re-measure and fix so the file lands at -14
L2=$(ffmpeg -i "$2" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | grep -o "\-[0-9.]* LUFS" | tail -1 | grep -o "\-[0-9.]*")
G2=$(python3 -c "print(round(-14.0-($L2),2))"); ffmpeg -loglevel error -y -i "$2" -map 0:v -map 0:a -c:v copy -af "volume=${G2}dB" -c:a aac -b:a 192k "$2.tmp.mp4" && mv "$2.tmp.mp4" "$2"
ffmpeg -i "$2" -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | tail -1
