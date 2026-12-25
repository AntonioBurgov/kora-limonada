#!/bin/zsh
# Всички картинки за сайта на най-високо качество, около 50 минути. Готовите кадри се прескачат.
cd ${0:A:h}/..; B=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}; R=render/x; mkdir -p $R assets/{t,tm,p,pm}
$B -b -P tools/scene.py -- 320 1400 $R fruit:{lime,lime-slice,grapefruit,grapefruit-half,grapefruit-slice,lemon,lemon-slice,blossom,leaf} 2>&1 | grep -E "Error|line [0-9]"
$B -b -P tools/scene.py -- 256 1600 $R turn:{laim,greipfrut,limon}:{0..47}:48 2>&1 | grep -E "Error|line [0-9]"
$B -b -P tools/scene.py -- 256 1600 $R peel:lemon:{0..59}:60 2>&1 | grep -E "Error|line [0-9]"
W=(-quiet -m 6 -sharp_yuv -alpha_q 95)
for f in $R/fruit-*.png; do cwebp $W -q 92 $f -o assets/img/${f:t:r}.webp; done
for f in $R/{laim,greipfrut,limon}-*.png; do cwebp $W -q 88 $f -o assets/t/${f:t:r}.webp; cwebp $W -q 86 -resize 0 900 $f -o assets/tm/${f:t:r}.webp; done
for f in $R/<->.png; do cwebp $W -q 88 $f -o assets/p/${f:t:r}.webp; cwebp $W -q 86 -resize 0 900 $f -o assets/pm/${f:t:r}.webp; done; echo край
