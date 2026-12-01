#!/bin/sh
# Generates web-sized copies of camera originals dropped into src/assets/photos/
# (macOS only — uses the built-in `sips`).
#
#   thumb/  ~900px long edge, for the grid tiles
#   large/  2560px long edge, for the PhotoSwipe lightbox
#   manifest.json  filename + large dimensions (PhotoSwipe needs them up front)
#
# Originals are gitignored and NOT kept in the repo — after running this, move
# them back out (they're archived in ~/Pictures/website-photo-originals).
# The script is incremental: existing thumb/large copies are kept, so it never
# needs the originals of photos already on the site.
#
#   Add a photo:    drop the original in src/assets/photos/, run this, move it out.
#   Remove a photo: delete its thumb/ and large/ copies, then run this.
set -e
cd "$(dirname "$0")/../src/assets/photos"
mkdir -p thumb large

for src in *.jpg *.jpeg *.JPG *.JPEG; do
  [ -f "$src" ] || continue
  name="${src%.*}.jpg"
  sips -Z 900 -s format jpeg -s formatOptions 72 "$src" --out "thumb/$name" >/dev/null
  sips -Z 2560 -s format jpeg -s formatOptions 82 "$src" --out "large/$name" >/dev/null
  echo "processed $src"
done

# Manifest lists every photo that has both web copies.
first=1
printf '[\n' > manifest.json
for large in large/*.jpg; do
  [ -f "$large" ] || continue
  name="${large#large/}"
  [ -f "thumb/$name" ] || { echo "skipping $name (no thumb)"; continue; }
  w=$(sips -g pixelWidth "$large" | awk '/pixelWidth/ {print $2}')
  h=$(sips -g pixelHeight "$large" | awk '/pixelHeight/ {print $2}')
  [ $first -eq 1 ] || printf ',\n' >> manifest.json
  printf '  { "file": "%s", "width": %s, "height": %s }' "$name" "$w" "$h" >> manifest.json
  first=0
done
printf '\n]\n' >> manifest.json
echo "Optimized photos:"
du -sh thumb large
