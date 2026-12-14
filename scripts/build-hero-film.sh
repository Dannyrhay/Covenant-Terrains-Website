#!/usr/bin/env bash
# Join hero shots with crossfades and encode them for the web.
# usage: scripts/build-hero-film.sh <landscape|portrait> shot1.mp4 shot2.mp4 [shot3.mp4 ...]
# Writes public/development/hero-<cut>.mp4, plus -first.jpg (poster) and -still.jpg (reduced-motion still).
# Override the frame size with W/H (e.g. W=1920 H=1080) and the output path (without extension) with OUT.
# CROP_X picks which part of a wider shot survives a narrow crop: 0 keeps the left edge, 1 the right, 0.5 the
# centre (default). Give one value for every shot, or a comma list with one per shot, e.g. CROP_X=0.5,0.6,0.35,0.78.
set -euo pipefail

cut=${1:-}; shift || true
[ $# -ge 2 ] || { echo "usage: $0 <landscape|portrait> shot1 shot2 [shot3 ...]" >&2; exit 1; }
case $cut in
  landscape) W=${W:-2560} H=${H:-1440} ;;
  portrait)  W=${W:-720} H=${H:-1280} ;;
  *) echo "first argument must be landscape or portrait" >&2; exit 1 ;;
esac
for f in "$@"; do [ -f "$f" ] || { echo "missing shot: $f" >&2; exit 1; }; done

out=${OUT:-public/development/hero-$cut}
fade=0.8
IFS=, read -r -a crops <<< "${CROP_X:-0.5}"

inputs=() graph="" prev="v0" offset=0 i=0
for f in "$@"; do
  inputs+=(-i "$f")
  x=${crops[$i]:-${crops[0]}}
  # Fill the frame, then normalise rate and pixel format so xfade accepts every input.
  graph+="[$i:v]scale=${W}:${H}:force_original_aspect_ratio=increase:flags=lanczos:out_range=tv,crop=${W}:${H}:(iw-ow)*$x:(ih-oh)/2,fps=30,setsar=1,format=yuv420p[v$i];"
  if [ $i -gt 0 ]; then
    graph+="[$prev][v$i]xfade=transition=fade:duration=$fade:offset=$offset[x$i];"
    prev="x$i"
  fi
  # The next fade starts $fade seconds before the joined clip so far ends.
  offset=$(awk -v o="$offset" -v d="$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f")" -v f=$fade -v first=$((i == 0)) \
    'BEGIN{print first ? d - f : o + d - f}')
  i=$((i + 1))
done

# Dip through black at both ends so the looping <video> wraps softly instead of hard-cutting.
total=$(awk -v o="$offset" -v f=$fade 'BEGIN{print o + f}')
graph+="[$prev]fade=t=in:st=0:d=0.5,fade=t=out:st=$(awk -v t="$total" 'BEGIN{print t - 0.5}'):d=0.5[out]"

ffmpeg -v error -y "${inputs[@]}" -filter_complex "$graph" -map "[out]" -an -pix_fmt yuv420p \
  -c:v libx264 -preset slow -crf 23 -maxrate 5M -bufsize 10M -profile:v high -movflags +faststart "$out.mp4"

ffmpeg -v error -y -ss 0.6 -i "$out.mp4" -frames:v 1 -q:v 3 "$out-first.jpg"
ffmpeg -v error -y -sseof -0.8 -i "$out.mp4" -frames:v 1 -q:v 3 "$out-still.jpg"
ls -la "$out.mp4" "$out-first.jpg" "$out-still.jpg"
