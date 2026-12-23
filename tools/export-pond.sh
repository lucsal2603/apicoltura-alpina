# esporta i livelli dello stagno in ../assets
A=../assets
timeout 55 node render.js 1.3 pondDay,pondNight save $A & timeout 55 node render.js 1.6 pondLeft,pondRight,tree save $A & timeout 55 node render.js 1.4 pondReeds save $A & timeout 55 node render.js 1.25 autumn2 save $A &
timeout 55 node render.js 3.4 beeSprites,dfSprites save $A & timeout 55 node render.js 2 guides,leavesA,acorn save $A & wait
python3 -c "
import base64
d=lambda n:'data:image/webp;base64,'+base64.b64encode(open('$A/'+n+'.webp','rb').read()).decode()
open('../pond-tex.js','w').write('/* acqua dello stagno come testo: serve solo se la pagina viene aperta dal disco */window.STAGNO={d:\"'+d('stagno')+'\",n:\"'+d('stagno-n')+'\"}')"
