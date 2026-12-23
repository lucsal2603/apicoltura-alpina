# esporta montagne, quadri con le vette, ape nera, bugno e guide in ../assets
A=../assets
timeout 55 node render.js 1.25 montiG save $A & timeout 55 node render.js 1.25 montiN save $A & timeout 55 node render.js 2 bugno save $A & timeout 55 node render.js 2 guideAlpi save $A & timeout 55 node render.js 3.4 apeNera save $A & timeout 55 node render.js ${1:-2} cardBrughiera,cardLago save $A & timeout 55 node render.js 1.6 cardsNight save $A & wait
