#!/bin/bash
# uso: finalizar.sh NN [render]  — (render) + mix + mp4 + conferências
set -e
R=$(cd "$(dirname "$0")/../../.." && pwd); P=$R/projetos/ultima-linha/ep$1; cd $P
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/short.wav); N=$(python3 -c "print(int(($D+1.0)*30))")
[ "$2" = render ] && python3 $R/engine/cine/render.py $P/web/cena.html $P/frames $N 2
python3 mix.py .
F=/tmp/fr$1; rm -rf $F; mkdir -p $F
for i in 0 1 2 3 4 5; do ln -s $P/thumb.jpg $F/$(printf %05d $i).jpg; done
for ((i=0;i<N;i++)); do ln -s $P/frames/$(printf %05d $i).jpg $F/$(printf %05d $((i+6))).jpg; done
ffmpeg -v error -y -framerate 30 -i $F/%05d.jpg -i mix/mix.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart saida/ultima-linha-ep$1.mp4
cp thumb.jpg saida/thumb.jpg; V=saida/ultima-linha-ep$1.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,duration:format=size -of csv $V
ffmpeg -hide_banner -i $V -vf "freezedetect=n=-60dB:d=0.7,blackdetect=d=0.3" -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -a "freeze_\|black_\| I: \|Peak:" 
ffmpeg -v error -y -i $V -vf "fps=1/2,scale=216:-1,tile=9x3" -frames:v 1 /tmp/final$1.png
