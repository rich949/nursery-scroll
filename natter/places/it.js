PLACES.it = `
@bakery
want: Ask for a piece of focaccia and half a kilo of bread./You want brown. Check it's fresh./Ask for it sliced./You'd like something sweet. Ask what's good.
twist: The focaccia has sold out, so suggest a slice of pizza.
Buongiorno!=good morning/Cosa=what/le do?=can I get you
*Un pezzo di=a piece of/focaccia=focaccia/e=and/mezzo chilo di=half a kilo of/*pane,=bread/per favore.=please | A piece of focaccia and half a kilo of bread, please.
*Bianco=white/o=or/integrale?=brown | White or brown?
*Integrale.=brown/È=is it/*fresco?=fresh
È appena uscito=it's just come/dal forno.=out of the oven
Perfetto.=perfect/Me lo taglia=can you cut it for me/*a fette?=in slices | Perfect. Can you slice it for me?
Vuole=do you want/*altro?=anything else | Do you want anything else?
Sì,=yes/*un dolce.=something sweet/Quale=which one/mi consiglia?=do you recommend | Yes, something sweet. Which one do you recommend?
>Mezzo chilo di=half a kilo of/pane,=bread/per favore.=please | Half a kilo of bread, please.
>Integrale,=brown/per favore.=please
>A fette,=in slices/per favore.=please
>Un dolce,=something sweet/per favore.=please | Something sweet, please.

@taverna
can: get a table at a restaurant
role: a busy waiter at a restaurant by the sea
Buonasera!=good evening/Avete=have you/prenotato?=booked | Good evening! Have you booked?
No.=no/Avete=do you have/*un tavolo=a table/*per due?=for two
*Dentro=inside/o=or/fuori?=outside
*Fuori,=outside/*vicino al mare,=near the sea/se possibile.=if possible
Tra=in/dieci minuti.=ten minutes/Va bene?=is that OK | In ten minutes. Is that OK?
Va bene,=that's fine/*aspettiamo.=we'll wait | That's fine, we'll wait.
Il tavolo=the table/è=is/*pronto.=ready/Prego,=please/da questa parte!=this way | Your table's ready. This way, please!
Perfetto!=perfect/Ci porta=can you bring us/*il menù?=the menu
>Un tavolo=a table/per due.=for two
>Fuori,=outside/per favore.=please
>Va bene.=that's fine | That's fine.
>Il menù,=the menu/per favore.=please

@order
want: Order a mozzarella and tomato salad to start./Ask what fish they have today./Say you'll have that./Order half a litre of white wine.
Siete=are you/pronti?=ready/Cosa=what/prendete?=will you have
*Un'insalata=a salad/caprese=with mozzarella and tomato/*per iniziare.=to start | A mozzarella and tomato salad to start.
E=and/come secondo?=for the main course | And for your main course?
Che=what/*pesce=fish/avete=do you have/*oggi?=today
Abbiamo=we have/il polpo=octopus/alla griglia.=grilled/Freschissimo!=really fresh | We have grilled octopus. Really fresh!
Che buono!=how tasty/*Prendo=I'll have/quello.=that one | How tasty! I'll have that one.
E=and/*da bere?=to drink
Mezzo litro di=half a litre of/*vino=wine/*bianco.=white
>Un'insalata,=a salad/per favore.=please
>Avete=do you have/pesce?=fish
>Prendo=I'll have/quello.=that one | I'll have that one.
>Vino=wine/bianco.=white

@menu
Avete=do you have/domande=questions/sul menù?=about the menu
Sì.=yes/Cos'è=what is/*questo piatto?=this dish
Sono=they're/melanzane=aubergines/con=with/*pomodoro=tomato/e=and/*formaggio.=cheese | It's aubergines with tomato and cheese.
Contiene=does it contain/*frutta a guscio?=tree nuts | Does it contain nuts?
No,=no/solo=just/*aglio=garlic/e=and/basilico.=basil | No, just garlic and basil.
Non mangio=I don't eat/*carne.=meat/Cosa=what/*mi consiglia?=do you recommend
I ravioli=the ravioli/di zucca.=with pumpkin/Sono=they're/la nostra=our/specialità.=speciality | The pumpkin ravioli. They're our speciality.
Perfetto!=perfect/*Li provo.=I'll try them | Perfect! I'll try them.
>Cos'è=what is/questo?=this
>Contiene=does it contain/frutta a guscio?=tree nuts | Does it contain nuts?
>Non mangio=I don't eat/carne.=meat
>Li provo.=I'll try them

@bar
want: Order two beers./One small, one medium./Yes, and a water with ice./Now. Then say cheers.
Ciao!=hi/Cosa=what/bevete?=are you drinking
*Due birre,=two beers/per favore.=please
Piccole=small/o=or/medie?=medium | Small or medium?
Una=one/*piccola=small/e=and/una=one/*media.=medium | One small and one medium.
Volete=do you want/anche=too/*le patatine?=crisps | Do you want some crisps too?
Sì,=yes/e=and/un'acqua=a water/*con ghiaccio.=with ice
Pagate=are you paying/adesso=now/o=or/*dopo?=later
*Adesso.=now/*Salute!=cheers
>Due birre.=two beers
>Piccole.=small ones
>Sì,=yes/grazie.=thank you | Yes, thank you.
>Adesso.=now

@souvlaki
title: Get a pizza slice
can: order pizza by the slice
role: a fast-talking pizza seller with a queue, who uses the friendly you
goals: Order for two/Say what you want on it/Ask what you owe
twist: The mushroom pizza needs five more minutes, so offer sausage straight away.
want: Ask for two slices of pizza./One with mushrooms, one without cheese./That size is fine. Ask them to heat them up./To take away. Ask what you owe.
Ciao!=hi/Cosa=what/ti do?=can I get you | Hi! What can I get you?
*Due pezzi=two slices/di pizza,=of pizza/per favore.=please | Two slices of pizza, please.
Che=what/gusti=toppings/vuoi?=do you want | What toppings do you want?
Uno=one/*con i funghi=with mushrooms/e=and/uno=one/*senza=without/*formaggio.=cheese | One with mushrooms and one without cheese.
Così=like this/o=or/*più grandi?=bigger | Like this or bigger?
Così=like that/va bene.=is fine/*Me li scaldi?=can you heat them up for me | Like that is fine. Can you heat them up for me?
Certo.=of course/Mangi=are you eating/qui=here/o=or/porti via?=taking away | Of course. Are you eating here or taking away?
*Da portare via.=to take away/*Quanto ti devo?=how much do I owe you | To take away. How much do I owe you?
>Due pezzi,=two slices/per favore.=please | Two slices, please.
>Con i funghi.=with mushrooms | With mushrooms.
>Va bene=it's fine/così.=like that | That's fine.
>Da portare via.=to take away

@bill
Tutto=everything/bene?=all right
Era=it was/tutto=all/*buonissimo.=very tasty
Mi fa piacere!=I'm glad/Volete=would you like/*un dolce?=a dessert | I'm glad! Would you like a dessert?
No,=no/*ho mangiato=I've eaten/tanto.=a lot/*Il conto,=the bill/per favore.=please
Pagate=are you paying/insieme=together/o=or/*separatamente?=separately | Are you paying together or separately?
*Insieme.=together/Ma=but/qui=here/c'è=there's/*un errore.=a mistake
Avete ragione,=you're right/scusate.=sorry/Lo correggo=I'll fix it/subito.=right away | You're right, sorry. I'll fix it right away.
Non c'è problema.=no problem/Tenga=keep/*il resto.=the change
>Buonissimo!=very tasty
>Il conto,=the bill/per favore.=please
>Insieme.=together
>Non c'è problema.=no problem

@book
role: the owner of a noisy trattoria called The Seagull, on the phone
Trattoria=restaurant/Il Gabbiano,=The Seagull/buonasera.=good evening | The Seagull restaurant, good evening.
Buonasera.=good evening/Vorrei=I'd like/*prenotare=to book/un tavolo.=a table
Per=for/quante=how many/*persone?=people
*Quattro.=four/*Domani=tomorrow/*sera.=evening
A che=at what/ora?=time
*Alle nove.=at nine/*È possibile?=is that possible
Certo.=certainly/A che=in what/*nome?=name
Mi chiamo=my name is/{n}.={n}/Grazie mille!=thanks very much | My name's {n}. Thanks very much!
>Un tavolo,=a table/per favore.=please
>Quattro.=four
>Alle nove.=at nine
>A nome=in the name of/{n}.={n}

@bus
Ciao,=hello/cerchi=are you looking for/qualcosa?=something
Sì,=yes/dov'è=where is/*la fermata=the stop/*per il centro?=for the centre
*Di fronte,=opposite/accanto=next/all'edicola.=to the newsstand | Opposite, next to the newsstand.
*Ogni quanto=how often/passa?=does it come
Ogni=every/venti=twenty/minuti.=minutes
E=and/dove=where/*compro=do I buy/*il biglietto?=the ticket | And where do I buy the ticket?
*Dal tabaccaio,=at the tobacconist's/lì=there/all'angolo.=on the corner | At the tobacconist's, there on the corner.
Grazie.=thank you/A quale=at which/fermata=stop/*scendo?=do I get off
>Dov'è=where is/la fermata?=the stop
>Ogni quanto?=how often
>Dove=where/compro=do I buy/il biglietto?=the ticket | Where do I buy the ticket?
>Quale=which/fermata?=stop

@taxi
want: To the port. Ask how much it is./That's fine. You're in a bit of a hurry./Your ferry leaves at ten./Here is fine. Tell them to keep the change.
Buongiorno!=good morning/Dove=where/andiamo?=are we going
*Al porto,=to the port/per favore.=please/*Quanto costa?=how much is it
*Circa=about/quindici=fifteen/euro.=euros
*Va bene.=OK/Ho=I'm in/un po' di=a bit of/*fretta.=a hurry
Oggi=today/c'è=there's/molto=a lot of/*traffico.=traffic
*Il traghetto=the ferry/*parte=leaves/alle dieci.=at ten | The ferry leaves at ten.
Ce la facciamo.=we'll make it/Dove=where/mi fermo?=shall I stop
Qui=here/va bene.=is fine/Tenga=keep/il resto.=the change
>Al porto,=to the port/per favore.=please
>Va bene.=OK
>Ho=I'm in/fretta.=a hurry
>Qui,=here/per favore.=please

@ferry
want: Two tickets for Elba. Ask when it leaves./At eleven. Ask how long it takes./No car, you're on foot. Ask which pier./Good. Now ask about the return.
Buongiorno,=good morning/dove=where/andate?=are you going | Good morning, where are you going?
*Due biglietti=two tickets/per l'Elba.=for Elba/*Quando=when/parte?=does it leave | Two tickets for Elba. When does it leave?
Alle otto=at eight/o=or/alle undici.=at eleven
Alle undici.=at eleven/*Quanto ci mette?=how long does it take
Un'ora.=one hour/Avete=do you have/*la macchina?=a car
No,=no/siamo=we're/*a piedi.=on foot/Da quale=from which/*molo?=pier | No, we're on foot. From which pier?
Dal molo=from pier/tre.=three/Arrivate=get there/*in anticipo.=early | From pier three. Get there early.
Bene.=good/E=and/*il ritorno?=the return
>Due biglietti,=two tickets/per favore.=please
>Alle undici.=at eleven
>No,=no/a piedi.=on foot
>E=and/il ritorno?=the return

@hire
want: A small car, for three days./Here you are. Ask if insurance is included./Point out a scratch and say you're taking a photo./OK. Ask if it takes petrol or diesel.
Buongiorno!=good morning/Ha=do you have/una prenotazione?=a booking
Sì,=yes/*una macchina=a car/piccola=small/per tre=for three/*giorni.=days
*La patente,=the driving licence/per favore.=please
*Ecco qui.=here you are/*L'assicurazione=insurance/è inclusa?=is it included
Sì,=yes/è=it's/tutto=all/incluso.=included | Yes, it's all included.
Qui=here/c'è=there's/*un graffio.=a scratch/Faccio=I'm taking/*una foto.=a photo | There's a scratch here. I'm taking a photo.
Non c'è problema.=no problem/La riporti=bring it back/con il pieno.=with a full tank | No problem. Bring it back with a full tank.
Va bene.=OK/*Benzina=petrol/o=or/diesel?=diesel | OK. Petrol or diesel?
>Una macchina=a car/piccola.=small
>Ecco qui.=here you are
>C'è=there's/un graffio.=a scratch | There's a scratch.
>Benzina=petrol/o=or/diesel?=diesel | Petrol or diesel?

@petrol
want: Petrol. Ask them to fill it up./No, but ask about the tyres./Say thanks. Ask if there's a toilet./Ask if you pay inside.
Buonasera!=good evening/Cosa=what/mettiamo?=are we putting in
*Benzina.=petrol/*Il pieno,=a full tank/per favore.=please | Petrol. Fill it up, please.
Controllo=shall I check/anche=too/*l'olio?=the oil | Shall I check the oil too?
No,=no/ma=but/può=can you/*controllare=check/*le gomme?=the tyres | No, but can you check the tyres?
Quella dietro=the back one/è=is/un po'=a bit/sgonfia.=flat | The back one is a bit flat.
Grazie.=thank you/C'è=is there/*un bagno?=a toilet | Thank you. Is there a toilet?
Sì,=yes/*a destra,=on the right/vicino=next/alla cassa.=to the till
Pago=do I pay/*dentro?=inside
>Il pieno,=a full tank/per favore.=please
>No,=no/grazie.=thank you
>C'è=is there/un bagno?=a toilet | Is there a toilet?
>Pago=do I pay/dentro?=inside

@checkin
want: Yes, a room for two nights./Here you are. Ask if it has a sea view./Ask if there's a lift./Ask what time breakfast is.
Buonasera!=good evening/Ha=do you have/una prenotazione?=a booking | Good evening! Do you have a booking?
Sì,=yes/*una camera=a room/per due=for two/*notti.=nights
*Il passaporto,=the passport/per favore.=please
Ecco qui.=here you are/Ha=does it have/*la vista=a view/sul mare?=of the sea | Here you are. Does it have a sea view?
Sì,=yes/è=it's/al terzo=on the third/piano.=floor | Yes, it's on the third floor.
C'è=is there/*l'ascensore?=a lift
Certo.=of course/Ecco=here's/*la chiave.=the key
Grazie.=thank you/*A che ora=what time/è=is/*la colazione?=breakfast
>Una camera,=a room/per favore.=please
>Ecco qui.=here you are
>C'è=is there/l'ascensore?=a lift
>A che ora=what time/è=is/la colazione?=breakfast

@ask
want: Ask for two more towels./Ask for the wifi password./You found it. The pillow is hard./Say thank you warmly. Ask when the pool closes.
Buongiorno!=good morning/Ha bisogno di=do you need/qualcosa?=something
Vorrei=I'd like/altri due=two more/*asciugamani.=towels
Certo.=certainly/Le serve=do you need/altro?=anything else | Certainly. Do you need anything else?
Qual è=what is/la password=the password/del wifi?=for the wifi | What's the wifi password?
È=it's/dietro=behind/*la porta.=the door
*L'ho trovata.=I found it/*Il cuscino=the pillow/è=is/*duro.=hard
Gliene porto=I'll bring you/uno=one/più=more/*morbido.=soft
Grazie mille!=thank you very much/Quando=when/*chiude=does it close/*la piscina?=the pool | Thank you very much! When does the pool close?
>Due asciugamani,=two towels/per favore.=please
>Qual è=what is/la password?=the password
>Il cuscino=the pillow/è=is/duro.=hard
>Quando=when/chiude?=does it close

@aircon
Reception,=reception/buongiorno.=hello
*L'aria condizionata=the air con/*non funziona.=isn't working
In che=in which/camera=room/è?=are you
Nella=in/*duecentotré.=203/Fa molto=it's very/*caldo.=hot
Mi dispiace!=I'm sorry/Mando=I'm sending/subito=right away/qualcuno.=someone
Grazie.=thank you/Anche=also/*il rubinetto=the tap/perde.=is dripping
Vuole=do you want/*cambiare=to change/camera?=rooms
Sì,=yes/una=one/*più tranquilla,=quieter/*se possibile.=if possible | Yes, a quieter one, if possible.
>Ho=I have/un problema.=a problem
>Duecentotré.=203 | 203.
>Grazie mille.=thank you very much
>Sì,=yes/se possibile.=if possible

@kiosk
title: Stop at a tobacconist's
can: get bits and pieces at a tobacconist's
role: a deadpan tobacconist who sells a bit of everything
want: A bottle of water and some chewing gum./Yes, cold. Ask for a phone charger./It's a bit expensive. Ask for something cheaper./All right, you'll take it. You have no small change.
Buongiorno!=good morning/Mi dica.=tell me | Good morning! What can I get you?
*Una bottiglia=a bottle/d'acqua=of water/e=and/delle=some/*gomme da masticare.=chewing gum
L'acqua=the water/la vuole=do you want it/*fredda?=cold
Sì,=yes/grazie.=thank you/Avete=do you have/*un caricabatterie=a charger/per il=for the/*cellulare?=mobile | Yes, thank you. Do you have a phone charger?
C'è=there's/questo,=this one/dieci=ten/euro.=euros | There's this one, ten euros.
È=it's/un po'=a bit/*caro.=expensive/Avete=do you have/qualcosa di=something/*più economico?=cheaper
No,=no/ma=but/questo=this one/è=is/buono.=good
Va bene,=all right/lo prendo.=I'll take it/Non ho=I don't have/*spiccioli.=small change | All right, I'll take it. I don't have any small change.
>Un'acqua,=a water/per favore.=please
>Sì,=yes/fredda.=cold
>È=it's/caro.=expensive
>Lo prendo.=I'll take it

@supermarket
twist: The parmesan is on offer if they buy half a kilo.
want: Ask where the eggs are./Ask for lactose-free milk./That's a shame. You'd like some parmesan too./Two hundred grams.
Posso=can I/aiutarti?=help you
Dove=where/sono=are/*le uova?=the eggs
*In fondo,=at the back/vicino=next/ai formaggi.=to the cheeses
Avete=do you have/*latte=milk/*senza=without/*lattosio?=lactose
*È finito.=it's run out/Arriva=it's coming/domani=tomorrow/mattina.=morning | It's run out. There's more coming tomorrow morning.
*Che peccato.=that's a shame/Vorrei=I'd like/anche=also/del parmigiano.=some parmesan | That's a shame. I'd like some parmesan too.
Quanto=how much/ne vuoi?=of it do you want
*Due etti,=200 grams/per favore.=please
>Le uova?=the eggs
>Avete=do you have/latte?=milk
>Che peccato.=that's a shame
>Due etti.=200 grams

@clothes
Ciao!=hello/Cerchi=are you looking for/qualcosa?=something
*Una camicia.=a shirt/Avete=do you have/questa=this one/*in blu?=in blue
Che=what/*taglia=size/porti?=do you wear | What size do you wear?
*Una media.=a medium/Posso=can I/*provarla?=try it on | A medium. Can I try it on?
Certo,=certainly/i camerini=the changing rooms/sono=are/a sinistra.=on the left | Certainly, the changing rooms are on the left.
*È stretta.=it's tight/Ne avete una=do you have one/*più grande?=bigger
Ecco qui.=here you are/Ti sta=it suits you/benissimo!=really well
Grazie!=thank you/*La prendo.=I'll take it
>Una camicia.=a shirt
>Una media.=a medium | A medium.
>È stretta.=it's tight
>La prendo.=I'll take it

@family
Hai=do you have/*una famiglia=a family/numerosa?=big
Ho=I have/*un fratello=a brother/e=and/*una sorella.=a sister
Hai=do you have/*figli?=children
Due,=two/*un maschio=a boy/e=and/*una femmina.=a girl
Che bello!=how lovely/*Quanti anni=how many years/hanno?=do they have
Cinque=five/e=and/otto.=eight/E tu,=and you/hai=do you have/figli?=children | Five and eight. And you, do you have children?
No,=no/ma=but/ho=I have/tanti=lots of/nipoti.=nieces and nephews
Abitano=do they live/*qui vicino?=nearby
>Un fratello.=a brother
>Sì,=yes/due.=two
>Cinque=five/e=and/otto.=eight
>Abitano=do they live/qui vicino?=nearby

@work
want: You work in a school./You like it but it's tiring. Ask what they do./That's hard! Ask when their day off is./You don't work at the weekend.
Che=what/lavoro=job/fai?=do you do
*Lavoro=I work/*in una scuola.=in a school
E=and/ti piace?=do you like it | And do you like it?
Sì,=yes/ma=but/è=it's/*stancante.=tiring/E tu,=and you/cosa fai?=what do you do | Yes, but it's tiring. And you, what do you do?
*Cucino=I cook/in un ristorante,=in a restaurant/tutte le sere.=every evening | I cook in a restaurant, every evening.
*È dura!=that's hard/Quando=when/hai=do you have/*il giorno libero?=your day off
Solo=only/*il lunedì.=on Mondays
Io=I/non lavoro=don't work/*nel fine settimana.=at the weekend | I don't work at the weekend.
>In una scuola.=in a school
>Sì,=yes/molto.=very much
>È dura!=that's hard
>Io=me/nel fine settimana.=at the weekend | Me, at the weekend.

@weather
want: Agree. It's raining in London./You like the sun, but it burns./They're right. Ask if it's windy in the evening./Good. You'll go for a walk later.
Che caldo=how hot it is/oggi!=today
Davvero!=really/A Londra=in London/*piove.=it's raining | It really is! It's raining in London.
Qui=here/c'è=there is/il sole=the sun/ogni giorno.=every day
*Mi piace=I like/*il sole,=the sun/ma=but/*scotta.=it burns
Ti serve=you need/*un cappello,=a hat/e=and/tanta acqua.=lots of water | You need a hat, and lots of water.
*Hai ragione.=you're right/La sera=in the evening/c'è=is there/*vento?=wind
Un po'.=a bit/Fa=it gets/più fresco.=cooler | A bit. It gets cooler.
Bene.=good/Dopo=later/faccio=I'm going for/*una passeggiata.=a walk | Good. I'm going for a walk later.
>Sì,=yes/che caldo!=how hot it is | Yes, it's so hot!
>Mi piace=I like/il sole.=the sun
>Hai ragione.=you're right
>Faccio=I'm going for/una passeggiata.=a walk

@plans
want: Nothing. Suggest a swim./Perfect. Ask where you'll meet./Ask if you can make it a bit later./Agree. See you tomorrow.
Cosa=what/fai=are you doing/domani?=tomorrow
*Niente.=nothing/Andiamo=shall we go/*a nuotare?=for a swim | Nothing. Shall we go for a swim?
Di mattina=in the morning/lavoro.=I'm working/*Nel pomeriggio?=in the afternoon | I'm working in the morning. In the afternoon?
Perfetto.=perfect/Dove=where/*ci vediamo?=shall we meet
*In piazza,=in the square/alle cinque.=at five
Facciamo=shall we make it/un po'=a bit/*più tardi?=later | Shall we make it a bit later?
Allora=then/alle sei.=at six
*Benissimo!=great/*A domani!=see you tomorrow
>Niente.=nothing
>Dove=where/ci vediamo?=shall we meet
>Un po'=a bit/più tardi?=later
>Va bene,=OK/a domani!=see you tomorrow | OK, see you tomorrow!

@beach
want: Two, and an umbrella. Ask how much they are./OK. At the front, by the sea./Never mind. Ask if the water's warm./Say thanks. Ask where the showers are.
Buongiorno!=good morning/Volete=do you want/*dei lettini?=some sunbeds
Sì,=yes/due=two/e=and/*un ombrellone.=an umbrella/Quanto=how much/costano?=do they cost
Venti=twenty/euro=euros/al giorno.=a day | Twenty euros a day.
Va bene.=OK/*Davanti,=at the front/*vicino al mare.=by the sea | OK. At the front, by the sea.
La prima=the first/*fila=row/è=is/piena.=full
Non importa.=never mind/L'acqua=the water/è=is/*calda?=warm | Never mind. Is the water warm?
È perfetta!=it's perfect/Attenzione=watch out/alle=for the/*meduse.=jellyfish | It's perfect! Watch out for the jellyfish.
Grazie.=thank you/Dove=where/sono=are/*le docce?=the showers
>Due,=two/per favore.=please
>Davanti,=at the front/per favore.=please
>Non importa.=never mind | Never mind.
>Dove=where/sono=are/le docce?=the showers

@invite
twist: Your mother-in-law is coming and she only speaks fast Italian.
want: You'd love to. Ask what to bring./You'll bring a dessert. Ask what time./You don't eat meat, the rest is fine./No. Ask them to send you the address.
Vieni=will you come/a cena=for dinner/*sabato?=on Saturday
*Volentieri!=I'd love to/Cosa=what/*porto?=shall I bring
Niente,=nothing/solo=just/l'appetito!=your appetite
Porto=I'll bring/*un dolce.=a dessert/A che=at what/ora?=time
Alle otto.=at eight/Mangi=do you eat/di tutto?=everything | At eight. Do you eat everything?
*Non mangio=I don't eat/*carne,=meat/ma=but/il resto=the rest/va bene.=is fine | I don't eat meat, but the rest is fine.
*Nessun problema.=no problem/Sai=do you know/dove=where/abitiamo?=we live
No.=no/Mi mandi=will you send me/*l'indirizzo?=the address
>Volentieri!=I'd love to
>A che=at what/ora?=time
>Non mangio=I don't eat/carne.=meat
>Qual è=what is/l'indirizzo?=the address

@guest
want: Ask politely if you may come in. You've brought a present./What a lovely house. Offer to help./A bit. It smells lovely./You can't eat any more, but it was very tasty.
Ciao!=hi/Entra,=come in/entra!=come in | Hi! Come in, come in!
*Permesso?=may I come in/Questo=this/è=is/*per te.=for you | May I come in? This is for you.
Ma=but/non dovevi!=you shouldn't have/Siediti.=sit down
Che bella=what a lovely/*casa!=house/*Posso aiutare?=can I help
No,=no/no.=no/*Hai fame?=are you hungry
Un po'.=a bit/*Che buon profumo!=what a lovely smell | A bit. What a lovely smell!
Prendine=have some/*ancora!=more | Have some more!
*Non ce la faccio più,=I can't manage any more/ma=but/era=it was/buonissimo.=very tasty | I can't manage any more, but it was very tasty.
>Permesso?=may I come in | May I come in?
>Che bella=what a lovely/casa!=house
>Un po'.=a bit | A bit.
>Non ce la faccio più.=I can't manage any more | I can't manage any more.

@nameday
title: Go to a birthday party
can: wish someone a happy birthday
role: a delighted host whose birthday it is, using the friendly you
goals: Wish them well/Give them a present/Talk about your own birthday
want: Wish them a happy birthday. You've brought a present./Yes, a little wine. Ask how many people are coming./How lovely. You love parties./In May. You're having a party too.
Entra!=come in/Oggi=today/è=is/*il mio compleanno.=my birthday | Come in! It's my birthday today.
*Tanti auguri!=happy birthday/Ti ho portato=I've brought you/*un regalo.=a present | Happy birthday! I've brought you a present.
Grazie!=thank you/Bevi=will you drink/qualcosa?=something | Thank you! Will you have something to drink?
Sì,=yes/un po' di=a little/*vino.=wine/Quante persone=how many people/*vengono?=are coming | Yes, a little wine. How many people are coming?
Tutto=the whole/*il quartiere!=neighbourhood
Che bello!=how lovely/Adoro=I love/*le feste.=parties | How lovely! I love parties.
E=and/il tuo=yours/quand'è?=when is it | And when's yours?
*A maggio.=in May/Faccio=I'm having/una festa=a party/anch'io!=too | In May. I'm having a party too!
>Tanti auguri!=happy birthday | Happy birthday!
>Un po' di=a little/vino.=wine
>Che bello!=how lovely
>A maggio.=in May

@late
want: Sorry, you're late. You missed the bus./In half an hour. You're taking a taxi./Yes, a beer. Tell them not to wait./You'll be there soon.
Ciao,=hi/dove=where/sei?=are you
Scusa,=sorry/*sono in ritardo.=I'm late/*Ho perso=I missed/l'autobus.=the bus | Sorry, I'm late. I missed the bus.
Tra=in/quanto=how long/arrivi?=will you be here | When will you be here?
Tra=in/*mezz'ora.=half an hour/Prendo=I'm getting/un taxi.=a taxi | In half an hour. I'm getting a taxi.
Ti ordino=shall I order you/qualcosa?=something
Sì,=yes/*una birra.=a beer/*Non aspettarmi.=don't wait for me
Va bene,=OK/*non ti preoccupare.=don't worry
*Arrivo=I'll be there/*tra poco!=soon
>Sono in ritardo.=I'm late | I'm late.
>Mezz'ora.=half an hour
>Una birra.=a beer
>Arrivo!=I'm coming | I'm coming!

@lost
Buongiorno.=good morning/Cos'è=what has/successo?=happened
*Ho perso=I lost/la mia=my/*borsa.=bag
Dove=where/l'ha vista=did you see it/*l'ultima volta?=the last time | Where did you last see it?
*Sul treno,=on the train/*un'ora fa.=an hour ago
Cosa=what/c'era=was there/dentro?=inside
*Il portafoglio=my wallet/e=and/*il telefono.=my phone
Di che=what/colore=colour/è?=is it
*Nera=black/e=and/piccola.=small/Mi chiamate=will you ring me/se la trovate?=if you find it
>Ho perso=I lost/la borsa.=my bag
>Sul treno.=on the train
>Il portafoglio.=my wallet
>Nera.=black

@doctor
role: a calm doctor in a small town surgery
Prego,=please/si accomodi.=have a seat/Che=what/problema ha?=problem do you have | Please have a seat. What's the problem?
Mi fa male=it hurts/*lo stomaco=my stomach/da ieri.=since yesterday
Ha=have you/vomitato?=been sick
*Una volta.=once/E=and/*mi gira la testa.=I feel dizzy
Prende=do you take/*medicine?=medicines | Do you take any medicines?
No,=no/ma=but/ho=I have/un'allergia=an allergy/*alla penicillina.=to penicillin | No, but I have an allergy to penicillin.
*Si riposi=rest/e=and/beva=drink/molta acqua.=lots of water | Rest and drink lots of water.
*Devo=do I have to/*tornare?=come back
>Mi fa male=it hurts/lo stomaco.=my stomach
>Una volta.=once
>No,=no/niente.=nothing
>Va bene,=all right/grazie.=thank you | All right, thank you.

@breakdown
twist: Your van is stuck in traffic, so ask if they're somewhere safe.
want: Your car won't start./On the road to the beach./You don't know. You can hear a strange noise./Say thanks. You'll wait for them here.
Soccorso stradale,=breakdown service/buongiorno.=hello
La mia=my/macchina=car/*non parte.=won't start
Dove=where/si trova?=are you
Sulla=on the/*strada=road/per la=to the/*spiaggia.=beach
È=is it/*la batteria?=the battery
*Non lo so.=I don't know/Sento=I can hear/*un rumore=a noise/strano.=strange | I don't know. I can hear a strange noise.
Arriviamo=we'll be there/tra=in/*mezz'ora.=half an hour
Grazie.=thank you/*Vi aspetto=I'll wait for you/qui.=here
>Ho bisogno di=I need/aiuto.=help
>Vicino=near/alla spiaggia.=the beach
>Non lo so.=I don't know
>Aspetto=I'll wait/qui.=here
`;
