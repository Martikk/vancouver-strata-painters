#!/bin/bash
# Offline macOS build. Requires Apple Clang and FFmpeg only.
set -euo pipefail
cd "$(dirname "$0")/../.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
clang++ -O2 -std=c++17 scripts/room/render.cpp -o "$work/ray"
for plate in bare day evening; do
  ffmpeg -loglevel error -i "public/img/coast-$plate.webp" -vf scale=1536:1024 -pix_fmt rgb24 -f rawvideo - >> "$work/plates.rgb"
done
"$work/ray" "$work/plates.rgb" 1080 24 0 576 | ffmpeg -loglevel error -stats -f rawvideo -pix_fmt rgb24 -s 1080x720 -framerate 24 -i - -vf scale=1080:720:flags=lanczos -c:v libx264 -preset veryfast -crf 22 -g 6 -bf 0 -pix_fmt yuv420p -movflags +faststart -y "$work/roller.mp4"
mv "$work/roller.mp4" public/video/coast-room.mp4

ffmpeg -loglevel error -ss 0 -i public/video/coast-room.mp4 -frames:v 1 -y public/img/coast-start.webp
