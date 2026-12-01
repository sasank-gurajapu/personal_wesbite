#!/bin/sh
# Generates web-sized copies of the original photos in src/assets/photos/
# (macOS only — uses the built-in `sips`). Re-run after adding/removing photos.
#
#   thumb/  ~900px long edge, for the grid tiles
#   large/  2560px long edge, for the PhotoSwipe lightbox
#   manifest.json  filename + large dimensions (PhotoSwipe needs them up front)
#
# The originals themselves are never imported by the app, so they don't ship.
set -e
cd "$(dirname "$0")/../src/assets/photos"

rm -rf thumb large
mkdir -p thumb large

first=1
printf '[\n' > manifest.json
for src in *.jpg *.jpeg *.JPG *.JPEG; do
  [ -f "$src" ] || continue
  name="${src%.*}.jpg"
  sips -Z 900 -s format jpeg -s formatOptions 72 "$src" --out "thumb/$name" >/dev/null
  sips -Z 2560 -s format jpeg -s formatOptions 82 "$src" --out "large/$name" >/dev/null
  w=$(sips -g pixelWidth "large/$name" | awk '/pixelWidth/ {print $2}')
  h=$(sips -g pixelHeight "large/$name" | awk '/pixelHeight/ {print $2}')
  [ $first -eq 1 ] || printf ',\n' >> manifest.json
  printf '  { "file": "%s", "width": %s, "height": %s }' "$name" "$w" "$h" >> manifest.json
  first=0
done
printf '\n]\n' >> manifest.json
echo "Optimized photos:"
du -sh thumb large
