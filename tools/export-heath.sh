# esporta riva, bottega, porte in ../assets
A=../assets
timeout 55 node render.js 1.3 riva save $A & timeout 55 node render.js 1.5 bottega save $A & timeout 55 node render.js 1.5 bottegaNotte,cartello save $A & timeout 55 node render.js 1.1 porte save $A & wait
