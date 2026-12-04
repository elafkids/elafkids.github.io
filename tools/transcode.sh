#!/bin/sh
# Usage: tools/transcode.sh videos/<id>.mp4   -> videos/<id>.mp4 (the 720 top tier; the 1080 original is no longer kept), -480.mp4, -360.mp4 (portrait, H.264/AAC, faststart)
# Also run tools/subs and seek sprite steps for each new video (see notes). The original file is the 1080p rendition.
set -e
f="$1"; base="${f%.mp4}"
for h in 720 480 360; do
  w=$(( h * 9 / 16 )); w=$(( w / 2 * 2 ))
  [ -f "${base}-${h}.mp4" ] && continue
  ffmpeg -y -v error -i "$f" -vf "scale=${w}:${h}:flags=lanczos" -c:v libx264 -preset veryfast -crf 27 -maxrate 1200k -bufsize 2400k -pix_fmt yuv420p -profile:v main -f mp4 -movflags +faststart -c:a aac -b:a 64k -ac 1 "${base}-${h}.tmp.mp4" && mv "${base}-${h}.tmp.mp4" "${base}-${h}.mp4"
done
