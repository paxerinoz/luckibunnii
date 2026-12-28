'use strict';
// Vsaka številka fotografije je izrecno povezana s položajem na njej.
const EX = {};
function defineMove(key, title, source, sets, reps, rest, target, first, second, warning, order=[0,1]) {
  EX[key]={title, source, sets, reps, rest, target, first, second, warning, order};
}
defineMove('thrust','Dvig bokov z drogom','Barbell_Hip_Thrust',3,'8–10',120,'Zadnjica',
 'Spodnji rob lopatic nasloni na stabilno klop. Oblazinjen drog naj leži v pregibu bokov. Stopala postavi v širino bokov.',
 'Pritisni s celimi stopali v tla in dvigni boke, da so rame, boki in kolena v liniji. Za hip stisni zadnjico, nato se počasi spusti.',
 'Rebra zadrži nad medenico. Dvig končaj brez usločanja križa. Za prvi poskus uporabi lastno težo.');
defineMove('press','Potisk z nogami','Leg_Press',3,'8–12',120,'Stegna in zadnjica',
 'Podpri hrbet, glavo in medenico. Stopala naj bodo na plošči približno v širini ramen. Nastavi varovala in rahlo pokrči kolena.',
 'Ploščo počasi približaj, dokler medenica še ostaja na naslonu. Potisni jo stran s celimi stopali, brez zaklepanja kolen.',
 'Kolena naj sledijo smeri prstov. Pred sestopom obvezno zapri varovala.');
defineMove('extend','Izteg kolen na napravi','Leg_Extensions',2,'10–15',75,'Sprednji del stegen',
 'Nastavi sedež, da je vrtišče naprave v višini kolen. Valjček naj leži na golenih tik nad gležnji.',
 'Iztegni kolena do udobnega položaja. Kratko zadrži in počasi spusti utež.',
 'Boki naj ostanejo na sedežu. Gib naredi brez zamaha.');
defineMove('abduct','Odmik kolkov na napravi','Thigh_Abductor',2,'12–18',60,'Stranski del zadnjice',
 'Sedi z naslonjenim hrbtom. Blazinici naj se dotikata zunanje strani stegen tik nad koleni.',
 'Potisni stegna narazen, za trenutek zadrži in se nadzorovano vrni do začetka.',
 'Ohrani miren trup in izberi obseg brez bolečine.');
defineMove('deadbug','Izmenični izteg nog leže','Dead_Bug',3,'6–10 na stran',45,'Stabilnost trupa',
 'Lezi na hrbet. Roke iztegni proti stropu, kolke in kolena pokrči približno do pravega kota.',
 'Med izdihom iztegni eno nogo proti tlom. Zadrži mirno medenico, vrni nogo in zamenjaj stran.',
 'Če se križ začne odmikati od tal, skrajšaj izteg. Dihaj enakomerno.');
defineMove('pallof','Potisk Pallof','Pallof_Press',2,'8–10 na stran',60,'Trup in stabilnost pri zasuku',
 'Stoj bočno ob škripcu. Ročaj primi pred prsnico, naredi majhen korak stran od naprave in zmehčaj kolena.',
 'Iztegni roke predse in za dve sekundi zadrži položaj. Vrni jih k prsim. Po seriji se obrni še na drugo stran.',
 'Upor naj bo lahek. Če se obračaš proti škripcu ali se utrudijo rame, zmanjšaj težo.');
defineMove('cycle','Sobno kolo','Bicycling_Stationary',1,'20–30 min',0,'Zmerna aerobna vadba',
 'Sedež nastavi tako, da je koleno na dnu obrata še rahlo pokrčeno. Dlani naj sproščeno počivajo na krmilu.',
 'Prve 3 minute vrti lahkotno, nato 14–24 minut zmerno, na koncu še 3 minute lahkotno.',
 'Pri zmernem naporu se lahko pogovarjaš v stavkih, petje pa je težko. Medenica naj se ne ziba.');
defineMove('rdl','Romunski mrtvi dvig','Romanian_Deadlift',3,'8–10',120,'Zadnjica in zadnji del stegen',
 'Začni stoje z drogom pred stegni. Stopala naj bodo v širini bokov, kolena rahlo pokrčena in trup napet.',
 'Potisni boke nazaj. Drog vodi tesno ob nogah samo do raztega v zadnjem delu stegen. S potiskom bokov naprej se vzravnaj.',
 'Ohrani nevtralen hrbet. Če so po sredinem treningu dlani ali hrbet utrujeni, uporabi lažji drog ali vajo izpusti.',[1,0]);
defineMove('lunge','Izpadni korak nazaj','Dumbbell_Rear_Lunge',2,'8–10 na nogo',90,'Zadnjica in stegna',
 'Stoj vzravnano. Začni brez uteži ali z lahkima ročkama ob telesu. Stopala naj bodo v širini bokov.',
 'Z eno nogo stopi nazaj, pokrči obe koleni in spusti zadnje koleno proti tlom. S sprednjim stopalom se odrini v stojo. Zamenjaj stran.',
 'Sprednja peta ostane na tleh. Koleno naj sledi stopalu. Za ravnotežje se lahko primeš opore.');
defineMove('curl','Upogib kolen sede','Seated_Leg_Curl',2,'10–15',75,'Zadnji del stegen',
 'Kolena poravnaj z vrtiščem naprave. Valjček nastavi na spodnji del meč, zgornjo blazinico pa na stegna.',
 'Pokrči kolena in povleci pete pod sedež. Kratko zadrži, nato počasi iztegni noge.',
 'Pri vračanju uteži naj se boki ne dvigujejo s sedeža.');
defineMove('calf','Dvig na prste stoje','Standing_Calf_Raises',2,'12–15',60,'Meča',
 'Na napravo stopi s sprednjim delom stopal. Blazinice naj udobno ležijo na ramenih. Kolena naj ostanejo mehka.',
 'Počasi dvigni pete, za hip zadrži in se brez poskakovanja spusti do udobnega raztega.',
 'Če ti po treningu pritisk na ramena ne ustreza, se primi stabilne opore in naredi dvige na ravnih tleh brez uteži.');
defineMove('row','Veslanje sede na škripcu','Seated_Cable_Rows',2,'10–12',90,'Sredina hrbta',
 'Sedi vzravnano, opri stopala in rahlo pokrči kolena. Z iztegnjenimi rokami primi ročaj.',
 'Povleci komolce ob telesu nazaj in ročaj približaj trebuhu. Nadzorovano iztegni roke.',
 'Rame naj ostanejo stran od ušes. Izogni se zibanju v križu.');
defineMove('chest','Potisk s prsi na napravi','Machine_Bench_Press',2,'8–12',90,'Prsi in triceps',
 'Višino sedeža prilagodi tako, da sta ročaja v višini sredine prsi. Stopala opri na tla, lopatice na naslon.',
 'Ročaja potisni naprej, nato ju počasi približaj prsim do udobnega položaja.',
 'Zapestja naj ostanejo poravnana s podlaktmi. Ramen ne potiskaj k ušesom.');
defineMove('lat','Priteg droga na prsi','Wide-Grip_Lat_Pulldown',2,'8–12',90,'Široka hrbtna mišica',
 'Nastavi stegensko oporo. Drog primi malo širše od ramen in se rahlo nagni nazaj.',
 'Komolce vodi navzdol ob bokih. Drog približaj zgornjemu delu prsi ter ga počasi spusti nazaj navzgor.',
 'Drog vodi pred glavo. Trup naj ostane skoraj pri miru.');
defineMove('side','Stranski dvig ročk','Side_Lateral_Raise',2,'12–15',60,'Srednji del ramen',
 'Primi lahki ročki, sprosti ramena in rahlo pokrči komolce. Dlani naj bodo ob stegnih.',
 'Roki dvigni nekoliko pred linijo telesa do višine ramen ali nižje. Nadzorovano ju spusti.',
 'Začni z majhno težo in se izogni zamahu. Ob utrujenih ramenih vajo izpusti.');
defineMove('bridge','Most za zadnjico','Butt_Lift_Bridge',2,'12–15',60,'Zadnjica brez uteži',
 'Lezi na hrbet. Pokrči kolena in položi stopala na tla v širini bokov. Roke naj počivajo ob telesu.',
 'Med izdihom dvigni boke do ravne linije med rameni in koleni. Za hip stisni zadnjico in počasi spusti boke.',
 'Gib naj prihaja iz kolkov. Križa na vrhu ne usloči.');
defineMove('walk','Hoja na stezi','Walking_Treadmill',1,'5–10 min',0,'Ogrevanje',
 'Zapni varnostno sponko in stezo zaženi pri najnižji hitrosti. Glej naprej ter sprosti ramena.',
 'Začni počasi in postopno preidi v živahno hojo. Uporabi naravno dolg korak in prosto gibaj z rokami.',
 'Pred sestopom stezo povsem ustavi.');
const SESSIONS={
 a:{title:'Noge in zadnjica A',focus:'Sprednji del stegen in zadnjica',time:'40–50 min',moves:['thrust','press','extend','abduct'],tip:'Največ energije nameni prvim dvem vajama. Naprave razbremenijo prijem po nedeljskem treningu.'},
 b:{title:'Noge in zadnjica B',focus:'Zadnji del stegen in zadnjica',time:'40–50 min',moves:['rdl','lunge','curl','calf'],tip:'Pri dvigih najprej preveri prijem po sredi. Če si utrujena, uporabi lažji drog in pri izpadnih korakih lastno težo.'},
 core:{title:'Trup in kardio',focus:'Stabilnost in vzdržljivost',time:'35–45 min',moves:['deadbug','pallof','cycle'],tip:'Najprej naredi vaji za trup. Pri potisku Pallof ohrani lahek upor, da prihraniš moči za sredo.'},
 upper:{title:'Zgornji del telesa',focus:'Lažji potiski in potegi',time:'30–40 min',moves:['row','chest','lat','side'],tip:'Ker imaš v sredo in nedeljo intenziven trening zgornjega dela, pusti vsaj tri ponovitve v rezervi. Če se še nisi regenerirala, izberi počitek.'},
 rest:{title:'Počitek',focus:'Dan za regeneracijo',time:'Po občutku',moves:[],tip:'Danes imaš prosto. Če se po četrtku počutiš spočito, lahko izbereš kratko vadbo za zadnjico.'},
 mini:{title:'Zadnjica na lahko',focus:'Neobvezna tretja vadba',time:'15–20 min',moves:['bridge','abduct'],tip:'Ostani pri lahkem uporu in ohrani vsaj štiri ponovitve v rezervi. Če so noge utrujene, si vzemi prost dan.'},
 gym:{title:'Trening',focus:'Tvoj redni trening',time:'Po tvojem urniku',moves:[],tip:'Danes imaš svoj trening. Dodatnih vaj za roke ali zgornji del telesa ni na urniku.'}
};
const SPLIT=['a','core','gym','b','upper','rest','gym'];
