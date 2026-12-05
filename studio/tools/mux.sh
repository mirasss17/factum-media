#!/bin/bash
set -e
meas(){ ffmpeg -i "$1" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print $2}'; }
G=10
for k in 1 2 3; do
 ffmpeg -y -v error -i sound.wav -af "volume=${G}dB,alimiter=limit=0.6:level=false" lim.wav
 I=$(meas lim.wav); G=$(python3 -c "print(round($G+(-14-($I)),2))")
done
ffmpeg -y -v error -i sound.wav -af "volume=${G}dB,alimiter=limit=0.6:level=false" lim.wav
ffmpeg -y -v error -i video_tmp.mp4 -i lim.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$1"
ffmpeg -i "$1" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"
ffmpeg -y -v error -i "$1" -vf "fps=1/1.6,scale=180:320,tile=6x2" -frames:v 1 cs.jpg
