#!/bin/sh
# dipinti della bottega: vasetti, mensola, quadri di regine e nuclei
cd "$(dirname "$0")"
for f in vasi,mensola vasi2 quadri1 quadri2 quadri3; do node render.js 2 $f save ../assets & done
wait
