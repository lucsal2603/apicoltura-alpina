# esporta bosco, sottobosco e regina a passeggio in ../assets
A=../assets
timeout 55 node render.js 1.25 selva save $A & timeout 55 node render.js 1.25 sottobosco,sottoboscoF save $A & timeout 55 node render.js 1.5 regina save $A & timeout 55 node render.js 1 pigmento save $A & wait
