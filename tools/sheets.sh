# provini dello stagno: bash sheets.sh <cartella>
SP=$1
timeout 55 node sheet2.js $SP/w1.png 1 "pondDay,pondLeft,pondRight,pondReeds,tree,beeSprites,dfSprites" "stagno,0,0,.9;sponda,0,0,.9;ninfee,0,0,.9;ramo-autunno,0,0,.9;canne-d,0,0,.9;canne-s,0,0,.9;acq-corpo,104,446,.62;acq-ali,104,446,.62;acq-testa,104,446,.62;lib-su,1150,170,.6;lib-giu,1150,170,.6;lib-corpo,1150,170,.6" 1440 900 &
timeout 55 node sheet2.js $SP/w2.png 1 "pondNight" "stagno-n,0,0,.6" 960 600 &
timeout 55 node sheet2.js $SP/w3.png 2 "beeSprites,dfSprites,guides,leavesA,acorn" "acq-corpo,10,10,1.6;acq-ali,10,10,1.6;acq-testa,10,10,1.6;lib-su,520,70,1.3;lib-giu,520,70,1.3;lib-corpo,520,70,1.3;guida-ape,0,460,.8;guida-libellula,490,460,.8;guida-girini,980,460,.8;foglia-1,1000,20,1;foglia-2,1140,20,1;foglia-3,1280,20,1;scuoti,1000,180,2" 1470 800 &
timeout 55 node sheet2.js $SP/w4.png 1 "autumn2" "autumn,0,0,.85" 1420 550 & wait
