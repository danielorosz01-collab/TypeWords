/* Tananyag. words: [angol, magyar, kiejtés, példamondat, példamondat magyarul]
   sentences: [magyar, [elfogadott angol válaszok], [plusz zavaró szókártyák]] */
window.UNITS = [
{ id:'u1', level:'Kezdő', title:'Bemutatkozás', desc:'Köszönés, név, honnan jössz, hogy vagy.', lessons:[
 { id:'u1w', type:'words', title:'Köszönés és alapok', words:[
  ['hello','szia, helló','həˈləʊ','Hello! How are you?','Szia! Hogy vagy?'],
  ['goodbye','viszlát','ˌɡʊdˈbaɪ','Goodbye! See you tomorrow.','Viszlát! Holnap találkozunk.'],
  ['name','név','neɪm','My name is Anna.','A nevem Anna.'],
  ['from','-ból, -ből, -ról, -ről (honnan)','frɒm','I am from Hungary.','Magyarországról jöttem.'],
  ['nice','kedves, kellemes','naɪs','Nice to meet you.','Örülök, hogy megismertelek.'],
  ['meet','találkozik, megismer','miːt','Nice to meet you too.','Én is örülök.'],
  ['fine','jól (vagyok), rendben','faɪn',"I'm fine, thanks.",'Jól vagyok, köszönöm.'],
  ['thank you','köszönöm','ˈθæŋk juː','Thank you very much.','Nagyon szépen köszönöm.'],
  ['please','kérem, legyen szíves','pliːz','Sit down, please.','Ülj le, kérlek.'],
  ['sorry','bocsánat, sajnálom','ˈsɒri',"Sorry, I don't understand.",'Bocsánat, nem értem.'],
  ['yes','igen','jes','Yes, I am.','Igen, az vagyok.'],
  ['no','nem','nəʊ',"No, I'm not.",'Nem, nem vagyok.']],
  sentences:[['Szia, a nevem Péter.',["Hello, my name is Peter.","Hi, my name is Peter.","Hello, I'm Peter."],['is','am']],
   ['Örülök, hogy megismertelek.',['Nice to meet you.'],['to','you']]] },
 { id:'u1g', type:'grammar', title:'A „to be” ige: am / is / are', html:`
  <p>Az angolban a <b>„van”</b> igét (to be) <b>mindig ki kell mondani</b>, akkor is, ha magyarul elhagyjuk. Magyarul: „Boldog vagyok”, de „Anna tanár” (nincs ige). Angolul mindkettőben kell: <i>I <b>am</b> happy. Anna <b>is</b> a teacher.</i></p>
  <table><tr><th>Alany</th><th>Ige</th><th>Rövid alak</th></tr>
  <tr><td>I (én)</td><td>am</td><td>I'm</td></tr>
  <tr><td>you (te / ti)</td><td>are</td><td>you're</td></tr>
  <tr><td>he / she / it (ő / az)</td><td>is</td><td>he's, she's, it's</td></tr>
  <tr><td>we (mi)</td><td>are</td><td>we're</td></tr>
  <tr><td>they (ők)</td><td>are</td><td>they're</td></tr></table>
  <h3>Tagadás és kérdés</h3>
  <p>Tagadás: tedd utána a <b>not</b> szót: <i>I am <b>not</b> tired. She is<b>n't</b> here.</i></p>
  <p>Kérdés: az ige <b>előre kerül</b>: <i><b>Are</b> you Hungarian? <b>Is</b> he your brother?</i></p>
  <div class="tip">Tipp: magyarul az „ő” lehet férfi és nő is. Angolul férfi: <b>he</b>, nő: <b>she</b>, tárgy/állat: <b>it</b>.</div>`,
  drills:[
   {gap:'I ___ Hungarian.', hu:'Magyar vagyok.', opts:['am','is','are']},
   {gap:'She ___ my sister.', hu:'Ő a nővérem.', opts:['is','am','are']},
   {gap:'We ___ students.', hu:'Diákok vagyunk.', opts:['are','is','am']},
   {gap:'___ you tired?', hu:'Fáradt vagy?', opts:['Are','Is','Am']},
   {gap:'He ___ not at home.', hu:'Nincs otthon.', opts:['is','are','am']},
   {s:['Tanár vagyok.',["I am a teacher.","I'm a teacher."],['is','an']]},
   {s:['Péter nincs itt.',["Peter is not here.","Peter isn't here."],['are']]},
   {s:['Honnan jöttél?',['Where are you from?','Where are you from'],['is','do']]}]},
 { id:'u1d', type:'dialog', title:'Az első találkozás', scene:'Egy nyelvi kurzuson ülsz, és egy új csoporttárs megszólít.', lines:[
  {them:'Hi! I\'m Emma. What\'s your name?', hu:'Szia! Emma vagyok. Téged hogy hívnak?'},
  {hu:'Szia! Dani vagyok.', me:["Hi! I'm Dani.","Hello! I'm Dani.","Hi, my name is Dani.","Hello, my name is Dani.","I'm Dani."]},
  {them:'Nice to meet you, Dani. Where are you from?', hu:'Örülök, Dani. Honnan jöttél?'},
  {hu:'Magyarországról jöttem.', me:["I'm from Hungary.","I am from Hungary.","From Hungary."]},
  {them:'Oh, cool! How are you today?', hu:'Ó, de jó! Hogy vagy ma?'},
  {hu:'Jól vagyok, köszönöm. És te?', me:["I'm fine, thank you. And you?","I'm fine, thanks. And you?","Fine, thank you. And you?","I'm good, thanks. And you?"]},
  {them:'I\'m great, thanks!', hu:'Remekül, köszi!'}]},
 { id:'u1s', type:'sentences', title:'Mutatkozz be!', sentences:[
  ['A nevem Dani.',["My name is Dani.","I'm Dani.","I am Dani."],['is','am']],
  ['Huszonöt éves vagyok.',["I am twenty-five years old.","I'm twenty-five years old.","I'm 25 years old.","I am 25 years old.","I'm twenty five years old.","I'm twenty-five.","I am twenty-five."],['have']],
  ['Budapesten élek.',['I live in Budapest.'],['at','am']],
  ['Angolul tanulok.',["I am learning English.","I'm learning English.","I learn English."],['is']],
  ['Ő a barátom.',["He is my friend.","He's my friend.","She is my friend.","She's my friend."],['me','are']],
  ['Örülök, hogy megismertelek.',['Nice to meet you.'],['meeting']]]}
]},
{ id:'u2', level:'Kezdő', title:'A családom', desc:'Családtagok, a „have got” és a birtoklás.', lessons:[
 { id:'u2w', type:'words', title:'Családtagok', words:[
  ['mother','anya','ˈmʌðə','My mother is a doctor.','Az anyám orvos.'],
  ['father','apa','ˈfɑːðə','My father works in a bank.','Az apám egy bankban dolgozik.'],
  ['brother','fiútestvér (báty, öcs)','ˈbrʌðə','I have a younger brother.','Van egy öcsém.'],
  ['sister','lánytestvér (nővér, húg)','ˈsɪstə','My sister is twelve.','A húgom tizenkét éves.'],
  ['parents','szülők','ˈpeərənts','My parents live in Szeged.','A szüleim Szegeden élnek.'],
  ['son','fia vkinek','sʌn','Their son is a student.','A fiuk diák.'],
  ['daughter','lánya vkinek','ˈdɔːtə','They have two daughters.','Két lányuk van.'],
  ['husband','férj','ˈhʌzbənd','Her husband is very nice.','A férje nagyon kedves.'],
  ['wife','feleség','waɪf','This is my wife, Kata.','Ő a feleségem, Kata.'],
  ['grandmother','nagymama','ˈɡrænmʌðə','My grandmother lives in a village.','A nagymamám egy faluban él.'],
  ['children','gyerekek','ˈtʃɪldrən','They have three children.','Három gyerekük van.'],
  ['married','házas','ˈmærid','Are you married?','Házas vagy?']],
  sentences:[['Van egy bátyám.',["I have a brother.","I have got a brother.","I've got a brother.","I have an older brother.","I've got an older brother."],['am','is']],
   ['Az anyám tanár.',['My mother is a teacher.'],['are','an']]]},
 { id:'u2g', type:'grammar', title:'Birtoklás: have / has és a ’s', html:`
  <p>Magyarul azt mondjuk: „<b>van</b> egy testvérem”. Angolul ezt a <b>have</b> (birtokol) igével mondjuk: <i>I <b>have</b> a brother.</i> Brit angolban gyakori a <b>have got</b> is: <i>I'<b>ve got</b> a brother.</i></p>
  <table><tr><th>Alany</th><th>Ige</th></tr><tr><td>I / you / we / they</td><td><b>have</b></td></tr><tr><td>he / she / it</td><td><b>has</b></td></tr></table>
  <h3>Kérdés és tagadás</h3>
  <p><i><b>Do</b> you have a sister? – Yes, I do. / No, I <b>don't</b>.</i><br><i><b>Does</b> she have children? – She <b>doesn't</b> have children.</i></p>
  <h3>Kinek a …? – ’s</h3>
  <p>Ha azt mondod „Anna testvére”, angolul: <b>Anna's</b> brother. A birtokos után <b>’s</b> kerül.</p>
  <table><tr><th>Személy</th><th>„-m, -d, -ja…”</th></tr><tr><td>I</td><td>my (az én …-m)</td></tr><tr><td>you</td><td>your</td></tr><tr><td>he</td><td>his</td></tr><tr><td>she</td><td>her</td></tr><tr><td>we</td><td>our</td></tr><tr><td>they</td><td>their</td></tr></table>`,
  drills:[
   {gap:'She ___ two brothers.', hu:'Neki két fiútestvére van.', opts:['has','have','is']},
   {gap:'We ___ a dog.', hu:'Van egy kutyánk.', opts:['have','has','are']},
   {gap:'___ you have any children?', hu:'Vannak gyerekeid?', opts:['Do','Does','Are']},
   {gap:'This is ___ husband.', hu:'Ő a férje (a nőnek).', opts:['her','his','she']},
   {gap:'He ___ have a car.', hu:'Neki nincs autója.', opts:["doesn't","don't","isn't"]},
   {s:['Péter húga orvos.',["Peter's sister is a doctor."],['Peter','is']]},
   {s:['Van egy kutyám.',["I have a dog.","I've got a dog.","I have got a dog."],['has','am']]},
   {s:['A szüleim nyugdíjasok.',["My parents are retired."],['is','my']]}]},
 { id:'u2d', type:'dialog', title:'Fényképek a családról', scene:'Egy kolléga a telefonodon látja a családi fotókat, és kérdez róluk.', lines:[
  {them:'Is that your family in the photo?', hu:'Ez a családod a képen?'},
  {hu:'Igen, ők a szüleim és a húgom.', me:["Yes, these are my parents and my sister.","Yes, they are my parents and my sister.","Yes, that's my parents and my sister.","Yes, my parents and my sister.","Yes, these are my parents and sister."]},
  {them:'Your sister looks young. How old is she?', hu:'A húgod fiatalnak tűnik. Hány éves?'},
  {hu:'Tizenhét éves.', me:["She is seventeen.","She's seventeen.","She is 17.","She's 17.","She is seventeen years old.","She's seventeen years old."]},
  {them:'Do you have any brothers?', hu:'Van fiútestvéred?'},
  {hu:'Nem, nincs fiútestvérem.', me:["No, I don't have any brothers.","No, I don't.","No, I don't have a brother.","No, I haven't got any brothers.","No, I don't have brothers."]},
  {them:'It\'s a lovely photo!', hu:'Nagyon szép kép!'}]},
 { id:'u2s', type:'sentences', title:'Mesélj a családodról!', sentences:[
  ['Kis családom van.',["I have a small family.","I've got a small family.","My family is small."],['has','big']],
  ['Az apám mérnök.',["My father is an engineer.","My dad is an engineer."],['a','are']],
  ['A nővérem Londonban él.',["My sister lives in London."],['live','at']],
  ['Nincsenek gyerekeim.',["I don't have any children.","I don't have children.","I haven't got any children.","I have no children."],['doesn\'t']],
  ['A nagyszüleim egy faluban élnek.',["My grandparents live in a village."],['lives','at']],
  ['Szeretem a családomat.',["I love my family.","I like my family."],['me']]]}
]},
{ id:'u3', level:'Kezdő', title:'Kávézó és étterem', desc:'Rendelés, kérések udvariasan, árak.', lessons:[
 { id:'u3w', type:'words', title:'Étel és ital', words:[
  ['coffee','kávé','ˈkɒfi','A coffee, please.','Egy kávét kérek.'],
  ['tea','tea','tiː','Would you like some tea?','Kérsz egy kis teát?'],
  ['water','víz','ˈwɔːtə','A glass of water, please.','Egy pohár vizet kérek.'],
  ['milk','tej','mɪlk','With milk, please.','Tejjel, legyen szíves.'],
  ['sugar','cukor','ˈʃʊɡə','No sugar, thanks.','Cukor nélkül, köszönöm.'],
  ['sandwich','szendvics','ˈsænwɪtʃ','A cheese sandwich, please.','Egy sajtos szendvicset kérek.'],
  ['cake','sütemény, torta','keɪk','This cake is delicious.','Ez a sütemény isteni.'],
  ['menu','étlap','ˈmenjuː','Can I see the menu?','Megnézhetem az étlapot?'],
  ['bill','számla','bɪl','Can we have the bill, please?','Kérhetjük a számlát?'],
  ['table','asztal','ˈteɪbl','A table for two, please.','Egy asztalt kérek két főre.'],
  ['how much','mennyibe kerül, mennyi','haʊ mʌtʃ','How much is it?','Mennyibe kerül?'],
  ['delicious','isteni, nagyon finom','dɪˈlɪʃəs','The soup is delicious.','A leves nagyon finom.']],
  sentences:[['Egy kávét kérek.',["A coffee, please.","One coffee, please.","I'd like a coffee, please.","Can I have a coffee, please?"],['some']],
   ['Mennyibe kerül?',["How much is it?","How much does it cost?"],['many','are']]]},
 { id:'u3g', type:'grammar', title:'Udvarias kérés: I\'d like / Can I have…? és a / an / some', html:`
  <p>Rendeléskor ne azt mondd, hogy „I want” (akarok), az nyers. Udvariasan:</p>
  <table><tr><th>Angolul</th><th>Jelentés</th></tr>
  <tr><td><b>I'd like</b> a coffee.</td><td>Egy kávét szeretnék.</td></tr>
  <tr><td><b>Can I have</b> the menu, please?</td><td>Megkaphatnám az étlapot?</td></tr>
  <tr><td><b>Could I have</b> some water?</td><td>Kaphatnék egy kis vizet? (még udvariasabb)</td></tr>
  <tr><td><b>Would you like</b> some cake?</td><td>Kérsz egy kis süteményt?</td></tr></table>
  <h3>a / an / some</h3>
  <p><b>a</b> + mássalhangzóval kezdődő szó: <i>a sandwich</i>; <b>an</b> + magánhangzó<b>hanggal</b> kezdődő szó: <i>an apple, an orange</i>.</p>
  <p><b>some</b> = egy kevés, néhány – megszámlálhatatlan dolgoknál (víz, tej, cukor) és többes számban: <i>some water, some cookies</i>.</p>
  <div class="tip">A „please” (kérem) szinte minden kérés végére odakerül. Angol nyelvterületen ez nagyon fontos!</div>`,
  drills:[
   {gap:"I'd like ___ orange juice.", hu:'Egy narancslevet szeretnék.', opts:['an','a','some']},
   {gap:'Can I have ___ sandwich, please?', hu:'Kérhetek egy szendvicset?', opts:['a','an','some']},
   {gap:'Could I have ___ water, please?', hu:'Kaphatnék egy kis vizet?', opts:['some','a','an']},
   {gap:'___ you like some cake?', hu:'Kérsz egy kis süteményt?', opts:['Would','Do','Are']},
   {s:['Egy teát szeretnék, legyen szíves.',["I'd like a tea, please.","I would like a tea, please.","I'd like a cup of tea, please.","I would like a cup of tea, please."],['want','an']]},
   {s:['Kérhetjük a számlát?',["Can we have the bill, please?","Can we have the bill?","Could we have the bill, please?","Could we have the bill?"],['a','I']]},
   {s:['Asztalt kérek két főre.',["A table for two, please.","Can I have a table for two, please?","Could we have a table for two, please?"],['to','an']]}]},
 { id:'u3d', type:'dialog', title:'Rendelés a kávézóban', scene:'Londonban betérsz egy kávézóba. A pultos köszön.', lines:[
  {them:'Hi there! What can I get you?', hu:'Szia! Mit adhatok?'},
  {hu:'Egy kávét kérek tejjel.', me:["A coffee with milk, please.","I'd like a coffee with milk, please.","Can I have a coffee with milk, please?","Could I have a coffee with milk, please?","A white coffee, please."]},
  {them:'Sure. Anything else?', hu:'Persze. Még valamit?'},
  {hu:'Igen, egy csokis süteményt is.', me:["Yes, a chocolate cake, please.","Yes, and a chocolate cake, please.","Yes, a piece of chocolate cake, please.","Yes, I'd like a chocolate cake too.","Yes, a chocolate cake too, please."]},
  {them:'Is that for here or to go?', hu:'Itt fogyasztja vagy elviszi?'},
  {hu:'Itt fogyasztom.', me:["For here, please.","For here.","I'll have it here.","Here, please."]},
  {them:'That\'s six pounds fifty, please.', hu:'Hat font ötven lesz.'},
  {hu:'Tessék. Köszönöm!', me:["Here you are. Thank you!","Here you go. Thanks!","Here you are. Thanks!","Here you go. Thank you!"]}]},
 { id:'u3s', type:'sentences', title:'Rendelj magad!', sentences:[
  ['Megnézhetem az étlapot?',["Can I see the menu, please?","Can I see the menu?","Could I see the menu, please?","Can I have the menu, please?"],['a','look']],
  ['Egy pohár vizet szeretnék.',["I'd like a glass of water.","I would like a glass of water.","I'd like a glass of water, please.","Can I have a glass of water, please?"],['an','some']],
  ['Cukor nélkül, köszönöm.',["No sugar, thanks.","No sugar, thank you.","Without sugar, thanks.","Without sugar, thank you."],['with']],
  ['A leves nagyon finom.',["The soup is delicious.","The soup is very good.","The soup is very tasty."],['are']],
  ['Mennyibe kerül a szendvics?',["How much is the sandwich?","How much does the sandwich cost?"],['many','are']],
  ['Kártyával fizethetek?',["Can I pay by card?","Can I pay with a card?","Can I pay with card?"],['on','in']]]}
]},
{ id:'u4', level:'Kezdő', title:'A napirendem', desc:'Mindennapi tevékenységek, idő, egyszerű jelen idő.', lessons:[
 { id:'u4w', type:'words', title:'Hétköznapok', words:[
  ['get up','felkel','ɡet ʌp','I get up at seven.','Hétkor kelek.'],
  ['breakfast','reggeli','ˈbrekfəst','I have breakfast at eight.','Nyolckor reggelizem.'],
  ['work','dolgozik; munka','wɜːk','I work in an office.','Irodában dolgozom.'],
  ['go to bed','lefekszik','ɡəʊ tə bed','I go to bed at eleven.','Tizenegykor fekszem le.'],
  ['usually','általában','ˈjuːʒuəli','I usually walk to work.','Általában gyalog megyek dolgozni.'],
  ['always','mindig','ˈɔːlweɪz','She always drinks coffee.','Mindig kávét iszik.'],
  ['never','soha','ˈnevə','I never eat meat.','Soha nem eszem húst.'],
  ['sometimes','néha','ˈsʌmtaɪmz','Sometimes I cook dinner.','Néha vacsorát főzök.'],
  ['evening','este','ˈiːvnɪŋ','In the evening I watch TV.','Este tévét nézek.'],
  ['weekend','hétvége','ˌwiːkˈend','At the weekend I relax.','Hétvégén pihenek.'],
  ['early','korán','ˈɜːli','I get up early.','Korán kelek.'],
  ['late','későn; késő','leɪt',"Don't be late!",'Ne késs!']],
  sentences:[['Hétkor kelek.',["I get up at seven.","I get up at 7.","I wake up at seven."],['in','on']],
   ['Általában kávét iszom.',["I usually drink coffee.","I usually have coffee."],['drinks']]]},
 { id:'u4g', type:'grammar', title:'Egyszerű jelen idő (Present Simple)', html:`
  <p>Akkor használjuk, ha valami <b>rendszeresen</b>, <b>szokásból</b> történik vagy <b>mindig igaz</b>: <i>I work in an office. She drinks tea every morning.</i></p>
  <h3>Az -s szabály</h3>
  <p>Egyes szám 3. személyben (<b>he / she / it</b>) az ige kap egy <b>-s</b> végződést: <i>I work → she work<b>s</b>; I go → he go<b>es</b>; I have → she <b>has</b></i>.</p>
  <h3>Tagadás és kérdés: do / does</h3>
  <table><tr><th></th><th>I / you / we / they</th><th>he / she / it</th></tr>
  <tr><td>Tagadás</td><td>I <b>don't</b> work.</td><td>She <b>doesn't</b> work.</td></tr>
  <tr><td>Kérdés</td><td><b>Do</b> you work?</td><td><b>Does</b> he work?</td></tr></table>
  <div class="tip">Ha van does/doesn't, az ige <b>nem kap -s-t</b>: <i>She doesn't work</i> (nem: doesn't works).</div>
  <h3>Gyakoriság</h3>
  <p><i>always (mindig), usually (általában), often (gyakran), sometimes (néha), never (soha)</i> – az ige <b>elé</b> kerülnek: <i>I <b>usually</b> get up at seven.</i></p>`,
  drills:[
   {gap:'She ___ in a hospital.', hu:'Egy kórházban dolgozik.', opts:['works','work','working']},
   {gap:'I ___ like coffee.', hu:'Nem szeretem a kávét.', opts:["don't","doesn't","not"]},
   {gap:'___ he play football?', hu:'Ő focizik?', opts:['Does','Do','Is']},
   {gap:'My brother ___ to school by bus.', hu:'Az öcsém busszal jár iskolába.', opts:['goes','go','gos']},
   {gap:"He doesn't ___ meat.", hu:'Nem eszik húst.', opts:['eat','eats','eating']},
   {s:['Minden nap angolul tanulok.',["I learn English every day.","I study English every day."],['learns','in']]},
   {s:['Ő soha nem iszik kávét.',["He never drinks coffee.","She never drinks coffee."],['drink','not']]},
   {s:['Hol dolgozol?',["Where do you work?"],['does','are']]}]},
 { id:'u4d', type:'dialog', title:'Egy átlagos nap', scene:'Egy új ismerős a napirendedről kérdez.', lines:[
  {them:'What time do you usually get up?', hu:'Általában hánykor kelsz?'},
  {hu:'Általában hétkor kelek.', me:["I usually get up at seven.","I usually get up at 7.","Usually at seven.","I usually wake up at seven."]},
  {them:'And what do you do?', hu:'És mivel foglalkozol?'},
  {hu:'Egy irodában dolgozom.', me:["I work in an office.","I'm working in an office."]},
  {them:'Do you go to work by car?', hu:'Autóval jársz dolgozni?'},
  {hu:'Nem, busszal járok.', me:["No, I go by bus.","No, I go to work by bus.","No, I take the bus.","No, by bus."]},
  {them:'What do you do in the evening?', hu:'Mit csinálsz esténként?'},
  {hu:'Főzök, aztán angolul tanulok.', me:["I cook, then I learn English.","I cook and then I study English.","I cook, then I study English.","I cook and then I learn English.","I cook dinner, then I learn English."]},
  {them:'That\'s a busy day!', hu:'Ez egy sűrű nap!'}]},
 { id:'u4s', type:'sentences', title:'Írd le a napodat!', sentences:[
  ['Reggel lezuhanyozom.',["I have a shower in the morning.","I take a shower in the morning.","In the morning I have a shower.","In the morning I take a shower."],['at','on']],
  ['Nyolctól ötig dolgozom.',["I work from eight to five.","I work from 8 to 5.","I work from eight till five.","I work from eight until five."],['at','in']],
  ['A feleségem nem szereti a teát.',["My wife doesn't like tea.","My wife does not like tea."],["don't",'likes']],
  ['Hétvégén a barátaimmal találkozom.',["I meet my friends at the weekend.","At the weekend I meet my friends.","I meet my friends on the weekend.","On the weekend I meet my friends.","I meet my friends at weekends."],['meets','in']],
  ['Tizenegy körül fekszem le.',["I go to bed at about eleven.","I go to bed around eleven.","I go to bed at around eleven.","I go to bed at about 11."],['sleep','in']],
  ['Szombatonként sokáig alszol?',["Do you sleep late on Saturdays?","Do you get up late on Saturdays?"],['Does','in']]]}
]},
{ id:'u5', level:'Kezdő+', title:'Útbaigazítás a városban', desc:'Helyek, irányok, there is / there are.', lessons:[
 { id:'u5w', type:'words', title:'A városban', words:[
  ['station','állomás, pályaudvar','ˈsteɪʃn','Where is the station?','Hol van az állomás?'],
  ['street','utca','striːt','The shop is on this street.','A bolt ebben az utcában van.'],
  ['left','bal, balra','left','Turn left at the corner.','A saroknál fordulj balra.'],
  ['right','jobb, jobbra','raɪt','It\'s on the right.','A jobb oldalon van.'],
  ['straight on','egyenesen előre','streɪt ɒn','Go straight on.','Menj egyenesen előre.'],
  ['corner','sarok','ˈkɔːnə','The bank is on the corner.','A bank a sarkon van.'],
  ['near','közel, közelében','nɪə','Is there a pharmacy near here?','Van gyógyszertár a közelben?'],
  ['far','messze','fɑː','Is it far from here?','Messze van innen?'],
  ['next to','mellett','nekst tə','The café is next to the bank.','A kávézó a bank mellett van.'],
  ['opposite','szemben','ˈɒpəzɪt','The hotel is opposite the park.','A szálloda a parkkal szemben van.'],
  ['traffic lights','közlekedési lámpa','ˈtræfɪk laɪts','Turn right at the traffic lights.','A lámpánál fordulj jobbra.'],
  ['map','térkép','mæp','Can you show me on the map?','Megmutatnád a térképen?']],
  sentences:[['Hol van az állomás?',["Where is the station?","Where's the station?"],['are','a']],
   ['Fordulj balra!',["Turn left.","Turn left!"],['right','to']]]},
 { id:'u5g', type:'grammar', title:'There is / There are és a helyhatározók', html:`
  <p>Ha azt mondod, hogy „<b>van</b> valahol valami” (létezik), angolul <b>there is / there are</b> a szerkezet:</p>
  <table><tr><th>Angolul</th><th>Magyarul</th></tr>
  <tr><td><b>There is</b> a bank near here.</td><td>Van egy bank a közelben.</td></tr>
  <tr><td><b>There are</b> two cafés on this street.</td><td>Két kávézó van ebben az utcában.</td></tr>
  <tr><td><b>Is there</b> a pharmacy near here?</td><td>Van gyógyszertár a közelben?</td></tr>
  <tr><td><b>There isn't</b> a supermarket here.</td><td>Itt nincs szupermarket.</td></tr></table>
  <p>Egy dolog: <b>there is</b> (there's); több dolog: <b>there are</b>.</p>
  <h3>Hol van?</h3>
  <p><b>in</b> (-ban, -ben): in the park · <b>on</b> (-on, -en, utcán): on Main Street · <b>at</b> (-nál, -nél, pontos helyen): at the station · <b>next to</b> (mellett) · <b>opposite</b> (szemben) · <b>between</b> (között)</p>
  <h3>Útbaigazítás: felszólító mód</h3>
  <p>Egyszerűen az ige alapalakja: <i><b>Go</b> straight on. <b>Turn</b> left. <b>Take</b> the second street on the right.</i></p>`,
  drills:[
   {gap:'___ a bank near here?', hu:'Van bank a közelben?', opts:['Is there','Are there','There is']},
   {gap:'There ___ three hotels in the town.', hu:'Három szálloda van a városban.', opts:['are','is','be']},
   {gap:'The café is ___ the bank and the shop.', hu:'A kávézó a bank és a bolt között van.', opts:['between','next','opposite']},
   {gap:'I live ___ Kossuth Street.', hu:'A Kossuth utcában lakom.', opts:['on','at','to']},
   {gap:'Meet me ___ the station.', hu:'Találkozzunk az állomásnál.', opts:['at','on','in']},
   {s:['Van egy gyógyszertár a sarkon.',["There is a pharmacy on the corner.","There's a pharmacy on the corner."],['are','in']]},
   {s:['Menj egyenesen, aztán fordulj jobbra.',["Go straight on, then turn right.","Go straight, then turn right.","Go straight on and then turn right.","Go straight ahead, then turn right."],['left','to']]}]},
 { id:'u5d', type:'dialog', title:'Eltévedtél', scene:'Egy idegen városban keresed a vasútállomást. Megszólítasz valakit az utcán.', lines:[
  {hu:'Elnézést, hol van a vasútállomás?', me:["Excuse me, where is the train station?","Excuse me, where's the train station?","Excuse me, where is the station?","Excuse me, where's the station?"]},
  {them:'The station? Go straight on and turn left at the traffic lights.', hu:'Az állomás? Menjen egyenesen, és a lámpánál forduljon balra.'},
  {hu:'Messze van innen?', me:["Is it far from here?","Is it far?"]},
  {them:'No, it\'s about ten minutes on foot.', hu:'Nem, gyalog kb. tíz perc.'},
  {hu:'Van a közelben buszmegálló is?', me:["Is there a bus stop near here?","Is there a bus stop nearby?","Is there also a bus stop near here?","Is there a bus stop near here too?"]},
  {them:'Yes, there\'s one opposite the bank.', hu:'Igen, van egy a bankkal szemben.'},
  {hu:'Nagyon köszönöm!', me:["Thank you very much!","Thanks a lot!","Thank you so much!"]},
  {them:'You\'re welcome. Have a good day!', hu:'Szívesen. Szép napot!'}]},
 { id:'u5s', type:'sentences', title:'Mutasd meg az utat!', sentences:[
  ['A szálloda a parkkal szemben van.',["The hotel is opposite the park."],['front','to']],
  ['Van egy jó étterem ebben az utcában.',["There is a good restaurant on this street.","There's a good restaurant on this street.","There is a good restaurant in this street.","There's a good restaurant in this street."],['are','at']],
  ['A második utcánál fordulj jobbra.',["Take the second street on the right.","Turn right at the second street.","Take the second right.","Take the second turning on the right."],['two','left']],
  ['Megmutatná a térképen?',["Can you show me on the map?","Could you show me on the map?","Can you show me on the map, please?","Could you show me on the map, please?"],['in','see']],
  ['Nincs szupermarket a közelben.',["There isn't a supermarket near here.","There is no supermarket near here.","There isn't a supermarket nearby.","There is no supermarket nearby."],['aren\'t','not']],
  ['Eltévedtem.',["I'm lost.","I am lost.","I got lost."],['lose']]]}
]},
{ id:'u6', level:'Kezdő+', title:'A múlt hétvége', desc:'Mi történt? Múlt idő szabályos és rendhagyó igékkel.', lessons:[
 { id:'u6w', type:'words', title:'Múlt idejű igék', words:[
  ['went','ment (go)','went','I went to the cinema.','Moziba mentem.'],
  ['saw','látott (see)','sɔː','We saw a great film.','Láttunk egy jó filmet.'],
  ['had','volt neki; evett (have)','hæd','I had a great time.','Nagyon jól éreztem magam.'],
  ['ate','evett (eat)','eɪt','We ate pizza.','Pizzát ettünk.'],
  ['bought','vett, vásárolt (buy)','bɔːt','She bought new shoes.','Új cipőt vett.'],
  ['met','találkozott (meet)','met','I met my friends.','Találkoztam a barátaimmal.'],
  ['was','volt (I/he/she/it)','wɒz','It was a nice day.','Szép nap volt.'],
  ['were','voltak, voltál (you/we/they)','wɜː','We were at home.','Otthon voltunk.'],
  ['stayed','maradt (stay)','steɪd','I stayed at home.','Otthon maradtam.'],
  ['visited','meglátogatott (visit)','ˈvɪzɪtɪd','We visited my grandma.','Meglátogattuk a nagymamámat.'],
  ['yesterday','tegnap','ˈjestədeɪ','I was tired yesterday.','Tegnap fáradt voltam.'],
  ['last','múlt, előző','lɑːst','Last weekend was great.','A múlt hétvége nagyszerű volt.']],
  sentences:[['Tegnap moziba mentem.',["I went to the cinema yesterday.","Yesterday I went to the cinema."],['go','goed']],
   ['Otthon maradtam.',["I stayed at home.","I stayed home."],['stay','in']]]},
 { id:'u6g', type:'grammar', title:'Egyszerű múlt idő (Past Simple)', html:`
  <p>Lezárt, múltbeli eseményekre: <i>yesterday (tegnap), last week (múlt héten), two days ago (két napja)</i>.</p>
  <h3>Szabályos igék: -ed</h3>
  <p><i>work → work<b>ed</b>, visit → visit<b>ed</b>, stay → stay<b>ed</b>, watch → watch<b>ed</b></i>. Minden személyben ugyanaz: <i>I / she / they work<b>ed</b></i>.</p>
  <h3>Rendhagyó igék – ezeket meg kell tanulni</h3>
  <table><tr><th>Jelen</th><th>Múlt</th><th>Jelentés</th></tr>
  <tr><td>go</td><td>went</td><td>ment</td></tr><tr><td>have</td><td>had</td><td>volt neki</td></tr><tr><td>see</td><td>saw</td><td>látott</td></tr>
  <tr><td>eat</td><td>ate</td><td>evett</td></tr><tr><td>buy</td><td>bought</td><td>vett</td></tr><tr><td>meet</td><td>met</td><td>találkozott</td></tr><tr><td>be</td><td>was / were</td><td>volt</td></tr></table>
  <h3>Tagadás és kérdés: did</h3>
  <p><i>I <b>didn't</b> go. <b>Did</b> you see the film?</i> – Ilyenkor az ige <b>alapalakban</b> marad: <i>Did you <b>go</b>?</i> (nem: did you went).</p>
  <div class="tip">A „to be” múlt ideje: I / he / she / it <b>was</b>; you / we / they <b>were</b>. Kérdés: <i><b>Were</b> you at home?</i></div>`,
  drills:[
   {gap:'Yesterday I ___ to the shop.', hu:'Tegnap elmentem a boltba.', opts:['went','go','goed']},
   {gap:'We ___ a film last night.', hu:'Tegnap este megnéztünk egy filmet.', opts:['watched','watch','watching']},
   {gap:'___ you see Anna yesterday?', hu:'Láttad tegnap Annát?', opts:['Did','Do','Were']},
   {gap:"I didn't ___ anything.", hu:'Nem vettem semmit.', opts:['buy','bought','buys']},
   {gap:'They ___ at the lake last weekend.', hu:'Múlt hétvégén a tónál voltak.', opts:['were','was','are']},
   {s:['Múlt héten meglátogattam a nagymamámat.',["I visited my grandmother last week.","Last week I visited my grandmother.","I visited my grandma last week.","Last week I visited my grandma."],['visit','was']]},
   {s:['Nem mentünk sehova.',["We didn't go anywhere.","We did not go anywhere."],['went','nowhere']]},
   {s:['Mit csináltál a hétvégén?',["What did you do at the weekend?","What did you do on the weekend?","What did you do last weekend?"],['do','does']]}]},
 { id:'u6d', type:'dialog', title:'Hétfő reggel az irodában', scene:'Egy kolléga hétfő reggel arról kérdez, milyen volt a hétvégéd.', lines:[
  {them:'Morning! How was your weekend?', hu:'Jó reggelt! Milyen volt a hétvégéd?'},
  {hu:'Nagyon jó volt, köszönöm.', me:["It was great, thanks.","It was very good, thank you.","It was really good, thanks.","It was great, thank you.","It was very nice, thanks."]},
  {them:'What did you do?', hu:'Mit csináltál?'},
  {hu:'Szombaton a barátaimmal a tóhoz mentem.', me:["On Saturday I went to the lake with my friends.","I went to the lake with my friends on Saturday."]},
  {them:'Lovely! Did you swim?', hu:'De jó! Úsztatok?'},
  {hu:'Igen, és este pizzát ettünk.', me:["Yes, and we ate pizza in the evening.","Yes, and in the evening we ate pizza.","Yes, and we had pizza in the evening.","Yes, and in the evening we had pizza."]},
  {them:'Sounds perfect. And Sunday?', hu:'Tökéletesen hangzik. És vasárnap?'},
  {hu:'Otthon maradtam és pihentem.', me:["I stayed at home and relaxed.","I stayed home and relaxed.","I stayed at home and rested."]},
  {them:'Good for you!', hu:'Jól tetted!'}]},
 { id:'u6s', type:'sentences', title:'Meséld el, mi történt!', sentences:[
  ['Tegnap fáradt voltam.',["I was tired yesterday.","Yesterday I was tired."],['were','am']],
  ['Láttunk egy jó filmet.',["We saw a good film.","We saw a good movie.","We watched a good film.","We watched a good movie."],['see','seed']],
  ['Új telefont vettem.',["I bought a new phone."],['buy','buyed']],
  ['Hol voltál szombaton?',["Where were you on Saturday?"],['was','in']],
  ['Nem ettem reggelit.',["I didn't eat breakfast.","I didn't have breakfast.","I did not have breakfast.","I did not eat breakfast."],['ate','had']],
  ['Két éve kezdtem angolul tanulni.',["I started learning English two years ago.","I started to learn English two years ago.","I began learning English two years ago."],['before','start']]]}
]}
]
