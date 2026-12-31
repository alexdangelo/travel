#!/bin/sh
# Makes a WebP thumbnail (at most 800px wide) of every post's cover image.
# The home page cards and the previous/next tiles load these instead of the
# full-size photo. Run it after adding a post: sh scripts/thumbs.sh
#
# Requires cwebp (brew install webp) and sips (built into macOS).
set -eu
cd "$(dirname "$0")/.."

mkdir -p assets/uploads/thumbs

sed -n 's/^image: *//p' _posts/*.md | sort -u | while read -r image; do
  src=".$image"
  out="assets/uploads/thumbs/$(basename "$image").webp"
  [ -e "$out" ] && continue # to remake a thumbnail, delete it first

  width=$(sips -g pixelWidth "$src" | awk '/pixelWidth/ { print $2 }')
  if [ "$width" -gt 800 ]; then
    cwebp -quiet -q 75 -resize 800 0 "$src" -o "$out"
  else
    cwebp -quiet -q 75 "$src" -o "$out" # already small: don't enlarge it
  fi
  echo "made $out"
done
