'use strict';
// Vsaka številka fotografije je izrecno povezana s položajem na njej.
const EX = {};
function defineMove(key, title, source, sets, reps, rest, target, first, second, warning, order=[0,1]) {
  EX[key]={title, source, sets, reps, rest, target, first, second, warning, order};
}
defineMove('press','Potisk z nogami','Leg_Press',3,'8–12',120,'Stegna in zadnjica',
 'Podpri hrbet, glavo in medenico. Stopala naj bodo na plošči približno v širini ramen. Nastavi varovala in rahlo pokrči kolena.',
 'Ploščo počasi približaj, dokler medenica še ostaja na naslonu. Potisni jo stran s celimi stopali, brez zaklepanja kolen.',
 'Kolena naj sledijo smeri prstov. Pred sestopom obvezno zapri varovala.');
defineMove('abduct','Odmik kolkov na napravi','Thigh_Abductor',2,'12–18',60,'Stranski del zadnjice',
 'Sedi z naslonjenim hrbtom. Blazinici naj se dotikata zunanje strani stegen tik nad koleni.',
 'Potisni stegna narazen, za trenutek zadrži in se nadzorovano vrni do začetka.',
 'Ohrani miren trup in izberi obseg brez bolečine.');
defineMove('cycle','Sobno kolo','Bicycling_Stationary',1,'20–30 min',0,'Zmerna aerobna vadba',
 'Sedež nastavi tako, da je koleno na dnu obrata še rahlo pokrčeno. Dlani naj sproščeno počivajo na krmilu.',
 'Prve 3 minute vrti lahkotno, nato 14–24 minut zmerno, na koncu še 3 minute lahkotno.',
 'Pri zmernem naporu se lahko pogovarjaš v stavkih, petje pa je težko. Medenica naj se ne ziba.');
defineMove('rdl','Romunski mrtvi dvig','Romanian_Deadlift',3,'8–10',120,'Zadnjica in zadnji del stegen',
 'Začni stoje z drogom pred stegni. Stopala naj bodo v širini bokov, kolena rahlo pokrčena in trup napet.',
 'Potisni boke nazaj. Drog vodi tesno ob nogah samo do raztega v zadnjem delu stegen. S potiskom bokov naprej se vzravnaj.',
 'Ohrani nevtralen hrbet. Če so po sredinem treningu dlani ali hrbet utrujeni, uporabi lažji drog ali vajo izpusti.',[1,0]);
defineMove('curl','Upogib kolen sede','Seated_Leg_Curl',3,'10–12',75,'Zadnji del stegen',
 'Kolena poravnaj z vrtiščem naprave. Valjček nastavi na spodnji del meč, zgornjo blazinico pa na stegna.',
 'Pokrči kolena in povleci pete pod sedež. Kratko zadrži, nato počasi iztegni noge.',
 'Pri vračanju uteži naj se boki ne dvigujejo s sedeža.');
defineMove('calf','Dvig na prste stoje','Standing_Calf_Raises',3,'10–12',60,'Meča',
 'Na napravo stopi s sprednjim delom stopal. Blazinice naj udobno ležijo na ramenih. Kolena naj ostanejo mehka.',
 'Počasi dvigni pete, za hip zadrži in se brez poskakovanja spusti do udobnega raztega.',
 'Če ti po treningu pritisk na ramena ne ustreza, se primi stabilne opore in naredi dvige na ravnih tleh brez uteži.');
defineMove('row','Veslanje sede na škripcu','Seated_Cable_Rows',3,'8–12',90,'Sredina hrbta',
 'Sedi vzravnano, opri stopala in rahlo pokrči kolena. Z iztegnjenimi rokami primi ročaj.',
 'Povleci komolce ob telesu nazaj in ročaj približaj trebuhu. Nadzorovano iztegni roke.',
 'Rame naj ostanejo stran od ušes. Izogni se zibanju v križu.');
defineMove('chest','Potisk s prsi na napravi','Machine_Bench_Press',3,'8–12',90,'Prsi in triceps',
 'Višino sedeža prilagodi tako, da sta ročaja v višini sredine prsi. Stopala opri na tla, lopatice na naslon.',
 'Ročaja potisni naprej, nato ju počasi približaj prsim do udobnega položaja.',
 'Zapestja naj ostanejo poravnana s podlaktmi. Ramen ne potiskaj k ušesom.');
defineMove('lat','Priteg droga na prsi','Wide-Grip_Lat_Pulldown',3,'8–12',90,'Široka hrbtna mišica',
 'Nastavi stegensko oporo. Drog primi malo širše od ramen in se rahlo nagni nazaj.',
 'Komolce vodi navzdol ob bokih. Drog približaj zgornjemu delu prsi ter ga počasi spusti nazaj navzgor.',
 'Drog vodi pred glavo. Trup naj ostane skoraj pri miru.');
defineMove('side','Stranski dvig ročk','Side_Lateral_Raise',3,'10–12',60,'Srednji del ramen',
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
defineMove('abductA','Odmik kolkov na napravi','Thigh_Abductor',3,'10–20',75,'Stranski del zadnjice',
 'Sedi z naslonjenim hrbtom. Blazinici naj se dotikata zunanje strani stegen tik nad koleni.',
 'Potisni stegna narazen, za trenutek zadrži in se nadzorovano vrni do začetka.',
 'Ohrani miren trup in izberi obseg brez bolečine.');
defineMove('warm10','Kardio · hitra hoja','Walking_Treadmill',1,'10 min',0,'Ogrevanje',
 'Zapni varnostno sponko in stezo zaženi pri najnižji hitrosti. Glej naprej ter sprosti ramena.',
 'Prvi dve minuti se ogrevaj počasi, nato hodi osem minut v pogovornem tempu. Lahko izbereš tudi sobno kolo. Uporabi naravno dolg korak in prosto gibaj z rokami.',
 'Pred sestopom stezo povsem ustavi.');

// Vaje na Smithovi napravi in dodatne vaje za roke.
defineMove('smithHip','Hip thrust na Smithu','@smith',3,'8–8–8',150,'Zadnjica',
 'Klop zavaruj pred drsenjem. Spodnji rob lopatic nasloni na klop, podložen drog namesti v pregib kolkov. Pred dodajanjem teže nastavi varovala in preveri pot droga.',
 'Naredi 8 polnih dvigov, 8 kratkih pulzov v zgornjem delu giba in 8 sekund zadrži na vrhu. Vse troje šteje kot ena serija. Na vrhu naj bodo goleni približno navpične.',
 'Trup in stegna na vrhu poravnaj. Dihaj tudi med zadržkom. Če začneš dvigovati križ, zmanjšaj breme.');
EX.smithHip.hold=8;
defineMove('bulgarian','Bolgarski počep na Smithu','Smith_Single-Leg_Split_Squat',3,'6 na nogo',120,'Zadnjica in stegna',
 'Stabilno klop postavi za seboj. Drog naj počiva na zgornjem delu hrbta. Nastavi varovala, eno stopalo postavi naprej, nart druge noge pa na klop. Položaj najprej preizkusi brez bremena.',
 'Spusti zadnje koleno proti tlom, s celim sprednjim stopalom se odrini navzgor. Naredi 6 ponovitev z eno nogo in 6 z drugo. Pred menjavo nog varno zapni drog.',
 'Sprednje koleno naj sledi prstom. Po potrebi počivaj tudi med stranema. Ko zaključiš obe, označi eno serijo.');
defineMove('smithSquat','Počep na Smithu','Smith_Machine_Squat',3,'10',120,'Sprednji del stegen in zadnjica',
 'Varovala nastavi tik pod najnižjim udobnim položajem. Drog položi na mišice zgornjega dela hrbta, stran od vratu. Stopala prilagodi vodilom, da imaš oporo po celih podplatih.',
 'Napni trup in hkrati pokrči kolke in kolena. Spusti se le do globine, pri kateri ostaneš stabilna. S celimi stopali potisni v tla in se vzravnaj.',
 'Nadzoruj smer kolen in ohrani pete na tleh. Pred izstopom zapni obe kljuki droga.',[1,0]);
defineMove('backExt','Izteg trupa na klopi','Hyperextensions_Back_Extensions',3,'12 z utežjo + 10 brez',90,'Zadnjica in zadnji del stegen',
 'Blazino poravnaj tik pod pregibom kolkov in učvrsti stopala. Za prvih 12 ponovitev objemi ploščo ob prsih. Stabilno odlagališče pripravi na dosegu rok.',
 'S pregibom v kolkih spusti trup. S stiskom zadnjice se vrni v ravno linijo z nogami. Po 12 ponovitvah varno odloži utež in naredi še 10 brez nje. To je ena serija.',
 'Fotografiji prikazujeta del brez uteži. Če je ne moreš varno odložiti, sestopi in začni drugi del posebej. Na vrhu se ustavi v ravni liniji.');
defineMove('biceps','Upogib komolcev z ročkami','Dumbbell_Bicep_Curl',3,'8–12',75,'Biceps',
 'Stoj stabilno z ročkama ob bokih. Komolca ohrani ob telesu, rame sprosti in dlani obrni naprej.',
 'Z upogibom komolcev približaj ročki ramenom. Kratko zadrži in ju počasi spusti do udobnega iztega. Obe roki delata hkrati.',
 'Če se moraš za dvig nagniti nazaj, izberi lažji ročki. Zapestji naj ostaneta ravni.');
defineMove('triceps','Izteg komolcev z vrvjo','Triceps_Pushdown_-_Rope_Attachment',3,'8–12',75,'Triceps',
 'Na visoki škripec pritrdi vrv. Postavi se dovolj blizu, rahlo pokrči kolena in komolca postavi ob rebra.',
 'Vrv potisni proti stegnom. Na dnu rahlo razmakni konca in se nadzorovano vrni do pokrčenih komolcev.',
 'Izogni se pritisku s težo trupa. Nadlakti ohrani pri miru.');

// A. Dvojici vaj predstavljata po eno serijo, zato se kljukata skupaj.
defineMove('books','Knjige + zadržek','Jackknife_Sit-Up',3,'25 + 10–15 s',60,'Trebuh in upogibalke kolka',
 'Lezi na hrbet, roke iztegni za glavo. Če raje delaš skrčene knjige, pokrči kolena in jih ob dvigu povleci k prsim.',
 'S sočasnim dvigom trupa in nog približaj dlani stopalom. Počasi se vrni. Po 25 ponovitvah takoj preidi v zadržek, prikazan spodaj.',
 'Če izgubljaš stik s tlemi v križu, pokrči kolena ali skrajšaj serijo. Gib ostane počasen.');
EX.books.follow=['@hollow','Grbica · 10–15 s','Z ledvenim delom ob tleh odlepi lopatice in stopala. Roke iztegni ob stegnih in mirno dihaj. Za lažjo izvedbo pokrči kolena.'];
EX.books.hold=15;
defineMove('slide','Trebušnjaki + pingvinčki','@slide',3,'20 + 25–40',60,'Trebušne in poševne trebušne mišice',
 'Lezi na hrbet, pokrči kolena in stopala položi na tla. Dlani nasloni na sprednjo stran stegen.',
 'Z izdihom dvigni lopatice in z dlanmi zdrsni proti kolenom. Nadzorovano se spusti. Po 20 ponovitvah takoj nadaljuj s pingvinčki.',
 'Med brado in prsnico ohrani prostor. Glave ne vleci naprej.');
EX.slide.follow=['Alternate_Heel_Touchers','Pingvinčki · 25–40 dotikov','Lopatice zadrži malo nad tlemi. Izmenično se s prsti pomikaj k levi in desni peti. En dotik šteje kot ena ponovitev.'];
defineMove('legDown','Spuščanje iztegnjenih nog','@lower',3,'10–12',60,'Spodnji del trupa',
 'Leže se opri na podlakti, komolca postavi pod ramena. Nogi dvigni navpično, kolena so lahko rahlo pokrčena.',
 'Nogi skupaj počasi spuščaj proti vodoravnemu položaju. Gib obrni tik preden začneš izgubljati nadzor nad medenico.',
 'Izteg skrajšaj ali pokrči kolena, če se križ usloči. Ne lovi tal za vsako ceno.');
defineMove('hipSide','Bočni dvigi bokov + zadržek','@sideR',3,'10 + 10 s na stran',60,'Poševne trebušne mišice',
 'Ulezi se na bok in podpri s podlaktjo. Komolec poravnaj pod ramo, nogi iztegni in stopali postavi eno pred drugo ali eno na drugo.',
 'Dvigni boke, dokler telo ni poravnano. Spusti jih tik nad podlogo. Po desetem dvigu zadrži 10 sekund na vrhu. Ponovi še na drugem boku.',
 'Za krajšo ročico se opri na pokrčeni koleni. Obe strani skupaj štejeta kot ena serija.');
EX.hipSide.hold=10;
defineMove('twist','Ruski zasuki s ploščo','Plate_Twist',3,'10–15 zasukov',60,'Nadzor rotacije trupa',
 'Sedi z rahlo pokrčenimi koleni, v roke primi lahko ploščo. Nagneš se lahko rahlo nazaj. Za več stabilnosti naj bosta peti na tleh.',
 'Ramena in ploščo počasi obrni v eno in nato v drugo smer. En zasuk na eno stran šteje kot ena ponovitev. Stran začetka zamenjaj v naslednji seriji.',
 'Obseg naj bo majhen, hrbet dolg in medenica mirna. Če ne moreš zavirati giba, odloži utež.');
defineMove('wallRaise','Dvigi nog na letveniku','@hang',3,'5–8',90,'Trebuh in upogibalke kolka',
 'Pri stabilnem letveniku se obrni s hrbtom proti letvam. Z nadhvatom primi dovolj visoko letev z obema rokama. Preveri oprijem in aktivno podpri ramena.',
 'Brez zamaha dvigni nogi predse, kolikor dopušča miren trup. Počasi ju spusti. Za lažjo izvedbo dviguj pokrčena kolena.',
 'Ob utrujenih rokah ali če ramena ne prenašajo visenja, naredi enako število počasnih pritegov kolen leže na podlogi.');

// B. Seznam intervalov poganja prikaz, časovnik in napredek.
const PLANKS=[];
function timed(k,name,pose,sec,start,action,cue){
 defineMove(k,name,'@'+pose,1,sec+' s',0,'Stabilnost trupa',start,action,cue);
 EX[k].seconds=sec;PLANKS.push(k);
}
const forearm='Opri se na podlakti s komolci pod rameni. Iztegni nogi in se opri na prste. Napni zadnjico in trup.';
const straight='Ohrani linijo od ramen do pet in mirno dihaj. Za lažjo izvedbo spusti kolena na podlogo.';
const ease='Če se boki pogreznejo, skrajšaj interval. Če čutiš bolečino v ramenih, prekini oporo.';
timed('plank1','Plank na podlakteh','plank',60,forearm,straight,ease);
for(const [id,direction,side,leg] of [['R','desno','desni','desno'],['L','levo','levi','levo']]){
 timed('side'+id,'Bočni plank · '+direction,'side'+id,30,'Obrni se na '+side+' bok. Spodnji komolec poravnaj pod ramo. Zgornjo dlan položi na bok.',
 'Dvigni boke in ohrani ravno linijo od glave do stopal. Ostani na '+side+' podlakti. Medenico obdrži obrnjeno naprej.',ease);
 timed('up'+id,'Plank gor in dol · '+(id==='R'?'desna vodi':'leva vodi'),'up',30,forearm,
 'Začni z '+leg+' roko. Postavi prvo in nato drugo dlan pod ramo ter se dvigni v visoko oporo. Po isti poti se vrni na podlakti. Nadaljuj počasi.',
 'Razmakni stopali za več stabilnosti. Izogni se zibanju medenice. Po potrebi ostani na kolenih.');
 timed('leg'+id,'Plank z dvigom '+(id==='R'?'desne':'leve')+' noge','lift'+id,30,forearm,
 'Dvigni '+leg+' nogo nekaj centimetrov nad tla. Za hip stisni zadnjico in spusti. V tem intervalu ponavljaj z isto nogo.',
 'Boka ohrani vzporedna s tlemi. Noge ne dviguj čez višino bokov.');
}
timed('plank2','Plank na podlakteh · še enkrat','plank',60,forearm,straight,ease);
timed('hipTwist','Plank z zasuki bokov','rotate',30,forearm,'Boke počasi obrni malo proti desni in nato čez sredino proti levi. Z njima se le približaj podlogi. Stopala naj sledijo gibu.',
 'Ne sili v globok zasuk. Če se opora podre, ostani v navadnem planku ali počivaj.');
defineMove('pulses','Kratki dvigi lopatic','@pulse',1,'30 pulzov',0,'Trebušne mišice',
 'Lezi na hrbet s pokrčenimi koleni in stopali na tleh. Roke iztegni ob telesu, lopatice rahlo odlepi od tal.',
 'Naredi 30 kratkih dvigov lopatic proti kolenom. Vsakič se vrni skoraj do izhodišča in ohrani napetost v trebuhu.',
 'Pogled usmeri poševno navzgor in sprosti vrat.');
defineMove('deadCombo','Dead bug · leva, desna, obe','Dead_Bug',1,'12 krogov',0,'Nadzor položaja medenice',
 'Lezi na hrbet, roke dvigni proti stropu. Kolena postavi nad kolke in pokrči pod pravim kotom.',
 'Iztegni levo nogo in jo vrni. Enako naredi z desno. Nato počasi iztegni in vrni obe hkrati. To je en krog. Ponovi 12-krat.',
 'Če se križ odlepi, skrajšaj izteg ali z obema pokrčenima nogama le približaj peti tlom.');
EX.deadCombo.follow=['@double','Tretji gib · obe nogi','Izteg obeh nog naj bo tako kratek, da trup ves čas ostane pri miru. Med iztegom izdihni.'];
defineMove('toes','Dotiki prstov na nogah','@toes',1,'30 dotikov',0,'Trebušne mišice',
 'Leže dvigni obe nogi proti stropu in roke iztegni nad prsi. Kolena lahko malo pokrčiš.',
 'Lopatice odlepi od podloge, s prsti sezi proti stopalom in se počasi vrni. Šteje vsak nadzorovan dvig, tudi če ne dosežeš stopal.',
 'Nogi naj mirujeta. Ne uporabljaj zagona z glavo.');
defineMove('flutter','Izmenični zamahi nog','Scissor_Kick',1,'30 zamahov',0,'Trebuh in upogibalke kolka',
 'Lezi na hrbet, dlani postavi ob telo in zadrži mirno medenico. Obe nogi privzdigni od tal.',
 'Izmenično dviguj in spuščaj nogi v kratkih navpičnih zamahih. En dvig šteje kot en zamah. Naredi 15 z vsako nogo.',
 'Če se križ odmika od tal, dvigni nogi višje ali pokrči kolena.');
const A_CORE=['books','slide','legDown','hipSide','twist','wallRaise'];
const B_FLOOR=['pulses','deadCombo','toes','flutter'];
const SESSIONS={
 a:{title:'Noge in zadnjica A',focus:'Smithova naprava',time:'60–75 min',warm:'warm10',moves:['smithHip','bulgarian','smithSquat','backExt','abductA'],tip:'Po 10 minutah kardia preveri varovala na Smithu in naredi lažjo pripravljalno serijo. Pri dvigu bokov poveži 8 dvigov, 8 pulzov in 8 sekund zadržka.'},
 b:{title:'Noge in zadnjica B',focus:'Zadnji del stegen',time:'45–60 min',warm:'warm10',moves:['rdl','press','curl','calf'],tip:'Po 10 minutah kardia preizkusi prijem z lahkim drogom. Če so roke od srede še utrujene, začni s potiskom z nogami in izpusti dvig z drogom.'},
 coreA:{title:'Trebuh A in kardio',time:'45–65 min',warm:'walk',moves:[...A_CORE,'cycle'],tip:'Vsako dvojico naredi brez vmesnega premora, nato počivaj. Dokončaj vse serije ene vaje, preden greš na naslednjo. Na koncu dodaj sobno kolo.'},
 coreB:{title:'Trebuh B in kardio',time:'35–50 min',warm:'walk',moves:[...PLANKS,...B_FLOOR,'cycle'],tip:'Začni s planki, nadaljuj s štirimi vajami na podlogi in zaključi na kolesu. Ker imaš jutri trening za roke, pri utrujenih ramenih skrajšaj opore ali izberi A.'},
 upper:{title:'Roke in zgornji del',time:'50–65 min',warm:'walk',moves:['row','chest','lat','biceps','triceps','side'],tip:'Po ogrevanju razgibaj ramena in naredi lažjo serijo prvih dveh vaj. Začni s tremi serijami. Če si spočita, odpri izbrano vajo in dodaj četrto. Za nedeljo ohrani približno dve ponovitvi v rezervi.'},
 rest:{title:'Počitek',time:'Po občutku',moves:[],tip:'Danes imaš prosto. Če se po četrtku počutiš spočito, lahko izbereš kratko vadbo za zadnjico.'},
 mini:{title:'Zadnjica na lahko',time:'15–20 min',warm:'walk',moves:['bridge','abduct'],tip:'Ostani pri lahkem uporu in ohrani vsaj štiri ponovitve v rezervi. Če so noge utrujene, si vzemi prost dan.'},
 gym:{title:'Trening',time:'Po tvojem urniku',moves:[],tip:'Danes imaš svoj intenzivni trening za roke in zgornji del telesa. Po njem si vzemi čas za regeneracijo.'}
};
const SPLIT=['a','core','gym','b','upper','rest','gym'];
