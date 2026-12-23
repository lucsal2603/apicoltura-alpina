/* ============================================================
   CATALOGO DELLA BOTTEGA: qui si cambiano prezzi e disponibilità
   ------------------------------------------------------------
   prezzo    numero in euro (es. 9.5). null = "Prezzo su richiesta"
   formato   testo accanto al prezzo (es. 'vasetto 500 g'). '' = niente
   esaurito  true = il prodotto resta visibile ma non si può ordinare
   da        sconto per quantità: [pezzi minimi, prezzo l'uno]
   consegna  'spedizione' | 'ritiro' (solo in apiario) | 'accordo'
   ============================================================ */
window.BOTTEGA={
 mail:'info@apicolturalpina.it',
 miele:[
  {id:'rododendro',prezzo:null,formato:'',esaurito:false,consegna:'spedizione',
   it:{n:'Rododendro',q:'Oltre 1800 m',m:'Giugno e luglio',d:'Il più pregiato. Nasce a Bondolero, in alta Valle Ossola.'},
   en:{n:'Rhododendron',q:'Above 1800 m',m:'June and July',d:'The finest of all. Made at Bondolero, in the upper Ossola Valley.'}},
  {id:'millefiori',prezzo:null,formato:'',esaurito:false,consegna:'spedizione',
   it:{n:'Millefiori alpini',q:'Bondolero',m:'Luglio e agosto',d:'Rododendro, timo serpillo, lampone e fiori alpini.'},
   en:{n:'Alpine wildflower',q:'Bondolero',m:'July and August',d:'Rhododendron, wild thyme, raspberry and alpine flowers.'}},
  {id:'tiglio',prezzo:null,formato:'',esaurito:false,consegna:'spedizione',
   it:{n:'Tiglio',q:'1100 m',m:'Luglio',d:'Dall’ultima fascia di tigli dell’Alpe Flecchio, sotto la Colmine.'},
   en:{n:'Linden',q:'1100 m',m:'July',d:'From the highest linden trees at Alpe Flecchio, below the Colmine.'}},
  {id:'melata',prezzo:null,formato:'',esaurito:false,consegna:'spedizione',
   it:{n:'Melata di abete',q:'1200-1600 m',m:'Agosto',d:'Dagli abeti bianchi dell’Alpe Flecchio. Riesce una volta ogni 4-5 anni.'},
   en:{n:'Fir honeydew',q:'1200-1600 m',m:'August',d:'From the silver firs of Alpe Flecchio. It comes once every 4-5 years.'}},
  {id:'castagno',prezzo:null,formato:'',esaurito:false,consegna:'spedizione',
   it:{n:'Castagno',q:'800 m',m:'Luglio',d:'Dall’apiario di Mozzio, il paese del nostro laboratorio.'},
   en:{n:'Chestnut',q:'800 m',m:'July',d:'From the apiary in Mozzio, the village where we work.'}},
  {id:'acacia',prezzo:null,formato:'',esaurito:false,consegna:'spedizione',
   it:{n:'Acacia',q:'Bassa Ossola',m:'Maggio',d:'Da Bracchio di Mergozzo, ai piedi della Val Grande.'},
   en:{n:'Acacia',q:'Lower Ossola',m:'May',d:'From Bracchio di Mergozzo, at the foot of Val Grande.'}}
 ],
 api:[
  {id:'f1',img:{'':'q-f1'},prezzo:{'':20},da:[11,18],esaurito:false,consegna:'spedizione',
   it:{n:'Regine F1',d:'Fecondate a mezza montagna, con fuchi carnici allevati con la stessa cura delle regine.',c:'Spedizione o ritiro'},
   en:{n:'F1 queens',d:'Mated halfway up the mountain, with Carniolan drones raised with the same care as the queens.',c:'Shipping or pickup'}},
  {id:'madre',img:{carnica:'q-madre',mellifera:'q-madre-nera'},prezzo:{carnica:300,mellifera:380},esaurito:false,consegna:'ritiro',
   it:{n:'Regine madri',d:'Pure, di 3 anni, fecondate a più di 2000 metri. Con 2 favi delle loro api e la scheda di valutazione.',c:'Solo ritiro in apiario'},
   en:{n:'Mother queens',d:'Pure, 3 years old, mated above 2000 metres. With 2 combs of their own bees and an evaluation sheet.',c:'Pickup at the apiary only'}},
  {id:'inseminata',img:{carnica:'q-ins',mellifera:'q-ins-nera'},prezzo:{carnica:100,mellifera:150},esaurito:false,consegna:'accordo',
   it:{n:'Regine inseminate',d:'Inseminate strumentalmente e osservate per un mese, per essere certi che depongano bene.',c:'Consegna da concordare'},
   en:{n:'Inseminated queens',d:'Instrumentally inseminated, then watched for a month to be sure they lay well.',c:'Delivery to be agreed'}},
  {id:'nucleo',img:{carnica:'q-nucleo',mellifera:'q-nucleo-nera'},prezzo:{carnica:110,mellifera:110},esaurito:false,consegna:'ritiro',
   it:{n:'Nuclei',d:'Piccole famiglie su 4 telaini, 2 di scorte e 2 di covata, nella loro arnietta di polistirolo.',c:'Solo ritiro in apiario'},
   en:{n:'Nucleus colonies',d:'Small colonies on 4 frames, 2 of stores and 2 of brood, in their own polystyrene hive.',c:'Pickup at the apiary only'}}
 ]
};
