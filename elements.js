window.WIRE_COLORS={brown:'#8b451d',black:'#222222',gray:'#7d8590',blue:'#1e78d7',pe:'#2bae4f'};

window.ELEKTRA_TASKS={

  obicni_prekidac:{
    id:'obicni_prekidac',
    title:'Zadatak 1',
    description:'Spoji obični prekidač i jednu žarulju s dolaza 230 V. Prekidač mora paliti i gasiti žarulju.',
    elements:[
      {id:'supply',type:'supply',title:'DOLAZ 230 V',x:90,y:120,w:90,h:112,terms:[{id:'L',x:18,y:34,label:'L'},{id:'N',x:18,y:64,label:'N'},{id:'PE',x:18,y:94,label:'PE'}]},
      {id:'lamp',type:'lamp',title:'ŽARULJA',x:900,y:110,w:105,h:130,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'sw',type:'simple',title:'PREKIDAČ',x:520,y:490,w:105,h:105,terms:[{id:'c',x:25,y:77,label:'',lx:0,ly:0},{id:'out',x:78,y:77,label:'',lx:0,ly:0}]}
    ]
  },
  izmjenicni:{
    id:'izmjenicni',
    title:'Zadatak 3',
    description:'Spoji instalaciju izravno, bez razvodne kutije, tako da se žarulja pali i gasi s oba izmjenična prekidača.',
    elements:[
      {id:'supply',type:'supply',title:'DOLAZ 230 V',x:555,y:80,w:90,h:112,terms:[{id:'L',x:18,y:34,label:'L'},{id:'N',x:18,y:64,label:'N'},{id:'PE',x:18,y:94,label:'PE'}]},
      {id:'s1',type:'switch',title:'PREKIDAČ S1',x:220,y:330,w:105,h:105,terms:[{id:'t1',x:25,y:38},{id:'c',x:25,y:77,label:'COM',lx:0,ly:18},{id:'t2',x:78,y:77}]},
      {id:'lamp',type:'lamp',title:'ŽARULJA',x:548,y:315,w:105,h:130,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'s2',type:'switch',title:'PREKIDAČ S2',x:875,y:330,w:105,h:105,terms:[{id:'t1',x:78,y:38},{id:'t2',x:25,y:77},{id:'c',x:78,y:77,label:'COM',lx:0,ly:18}]}
    ]
  },
  krizno_2x2_2lampe:{
    id:'krizno_2x2_2lampe',
    title:'Zadatak 4',
    description:'Spoji liniju s dva izmjenična prekidača, dva križna prekidača i dvije paralelne žarulje. Raspored je namjerno izmiješan: lijevo su S1 i S2, u sredini su dvije žarulje, a desno K1 i K2.',
    elements:[
      {id:'supply',type:'supply',title:'DOLAZ 230 V',x:555,y:80,w:90,h:112,terms:[{id:'L',x:18,y:34,label:'L'},{id:'N',x:18,y:64,label:'N'},{id:'PE',x:18,y:94,label:'PE'}]},
      {id:'s1',type:'switch',title:'IZMJENIČNI S1',x:90,y:350,w:105,h:105,terms:[{id:'t1',x:25,y:38},{id:'c',x:25,y:77,label:'COM',lx:0,ly:18},{id:'t2',x:78,y:77}]},
      {id:'s2',type:'switch',title:'IZMJENIČNI S2',x:250,y:350,w:105,h:105,terms:[{id:'t1',x:78,y:38},{id:'t2',x:25,y:77},{id:'c',x:78,y:77,label:'COM',lx:0,ly:18}]},
      {id:'lamp1',type:'lamp',title:'ŽARULJA 1',x:455,y:330,w:105,h:120,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'lamp2',type:'lamp',title:'ŽARULJA 2',x:605,y:330,w:105,h:120,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'k1',type:'cross',title:'KRIŽNI K1',x:825,y:344,w:112,h:118,terms:[{id:'a1',x:24,y:42},{id:'a2',x:24,y:82},{id:'b1',x:88,y:42},{id:'b2',x:88,y:82}]},
      {id:'k2',type:'cross',title:'KRIŽNI K2',x:980,y:344,w:112,h:118,terms:[{id:'a1',x:24,y:42},{id:'a2',x:24,y:82},{id:'b1',x:88,y:42},{id:'b2',x:88,y:82}]}
    ]
  },
  prekidac_uticnica:{
    id:'prekidac_uticnica',
    title:'Zadatak 2',
    description:'Spoji prekidač, utičnicu i žarulju s istog dolaza 230 V. Utičnica mora biti stalno pod naponom, a prekidač mora upravljati žaruljom.',
    elements:[
      {id:'supply',type:'supply',title:'DOLAZ 230 V',x:90,y:110,w:90,h:112,terms:[{id:'L',x:18,y:34,label:'L'},{id:'N',x:18,y:64,label:'N'},{id:'PE',x:18,y:94,label:'PE'}]},
      {id:'lamp',type:'lamp',title:'ŽARULJA',x:900,y:95,w:105,h:130,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'sw',type:'simple',title:'PREKIDAČ',x:420,y:485,w:105,h:105,terms:[{id:'c',x:25,y:77,label:'L',lx:-18,ly:18},{id:'out',x:78,y:77,label:'',lx:0,ly:0}]},
      {id:'socket',type:'socket',title:'UTIČNICA',x:660,y:470,w:120,h:120,terms:[{id:'N',x:20,y:60,label:'N',lx:-15,ly:5},{id:'L',x:100,y:60,label:'L',lx:15,ly:5},{id:'PE',x:60,y:105,label:'PE',lx:0,ly:20}]}
    ]
  }
,
  zavrsni_razvodna_kutija:{
    id:'zavrsni_razvodna_kutija',
    title:'Zadatak 5',
    description:'Završni zadatak: sve vodiče i grananja izvedi preko razvodne kutije. U1 mora biti stalno pod naponom, U2 se napaja preko križno-izmjenične linije, a L1, L2 i L3 rade kao jedna rasvjetna grupa.',
    elements:[
      {id:'supply',type:'supply',title:'DOLAZ 230 V',x:705,y:55,w:90,h:112,terms:[{id:'L',x:18,y:34,label:'L'},{id:'N',x:18,y:64,label:'N'},{id:'PE',x:18,y:94,label:'PE'}]},
      {id:'s1',type:'switch',title:'IZMJENIČNI S1',x:95,y:235,w:105,h:105,terms:[{id:'t1',x:25,y:38},{id:'c',x:25,y:77,label:'COM',lx:0,ly:18},{id:'t2',x:78,y:77}]},
      {id:'s2',type:'switch',title:'IZMJENIČNI S2',x:250,y:235,w:105,h:105,terms:[{id:'t1',x:78,y:38},{id:'t2',x:25,y:77},{id:'c',x:78,y:77,label:'COM',lx:0,ly:18}]},
      {id:'box',type:'junction',title:'RAZVODNA KUTIJA',x:570,y:180,w:360,h:230,terms:[
        {id:'top1',x:115,y:18},{id:'top2',x:180,y:18},{id:'top3',x:245,y:18},
        {id:'left1',x:18,y:58},{id:'left2',x:18,y:103},{id:'left3',x:18,y:148},{id:'left4',x:18,y:193},
        {id:'right1',x:342,y:58},{id:'right2',x:342,y:103},{id:'right3',x:342,y:148},{id:'right4',x:342,y:193},
        {id:'bottom1',x:115,y:212},{id:'bottom2',x:180,y:212},{id:'bottom3',x:245,y:212}
      ]},
      {id:'k1',type:'cross',title:'KRIŽNI K1',x:1115,y:228,w:112,h:118,terms:[{id:'a1',x:24,y:42},{id:'a2',x:24,y:82},{id:'b1',x:88,y:42},{id:'b2',x:88,y:82}]},
      {id:'k2',type:'cross',title:'KRIŽNI K2',x:1290,y:228,w:112,h:118,terms:[{id:'a1',x:24,y:42},{id:'a2',x:24,y:82},{id:'b1',x:88,y:42},{id:'b2',x:88,y:82}]},
      {id:'lamp1',type:'lamp',title:'ŽARULJA L1',x:315,y:505,w:105,h:120,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'lamp2',type:'lamp',title:'ŽARULJA L2',x:575,y:505,w:105,h:120,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'lamp3',type:'lamp',title:'ŽARULJA L3',x:835,y:505,w:105,h:120,terms:[{id:'N',x:14,y:76,label:'N',lx:-14,ly:-12},{id:'L',x:92,y:76,label:'L',lx:14,ly:-12},{id:'PE',x:52,y:112,label:'PE',lx:0,ly:20}]},
      {id:'socket1',type:'socket',title:'UTIČNICA U1',x:355,y:700,w:120,h:120,terms:[{id:'N',x:20,y:60,label:'N',lx:-15,ly:5},{id:'L',x:100,y:60,label:'L',lx:15,ly:5},{id:'PE',x:60,y:105,label:'PE',lx:0,ly:20}]},
      {id:'socket2',type:'socket',title:'UTIČNICA U2',x:1035,y:700,w:120,h:120,terms:[{id:'N',x:20,y:60,label:'N',lx:-15,ly:5},{id:'L',x:100,y:60,label:'L',lx:15,ly:5},{id:'PE',x:60,y:105,label:'PE',lx:0,ly:20}]}
    ]
  }


};
window.ELEKTRA_CURRENT_TASK='izmjenicni';
window.ELEKTRA_ELEMENTS=window.ELEKTRA_TASKS[window.ELEKTRA_CURRENT_TASK].elements;
