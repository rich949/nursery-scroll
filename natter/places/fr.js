PLACES.fr = `
@bakery
twist: The quiche has sold out, so suggest a slice of pizza.
want: Ask for a slice of quiche and some bread./You want wholemeal. Check it's fresh./Ask them to slice it./You'd like something sweet. Ask what's good.
Bonjour !=good morning/Vous désirez ?=what would you like
Bonjour !=hello/Une part de=a slice of/*quiche=quiche/et=and/un=a/*pain,=loaf of bread/s'il vous plaît.=please | Hello! A slice of quiche and a loaf of bread, please.
*Blanc=white/ou=or/complet ?=wholemeal | White or wholemeal?
*Complet.=wholemeal/Il est=is it/*frais ?=fresh | Wholemeal. Is it fresh?
Il sort=it's just come out/du=of the/*four.=oven
Parfait.=perfect/Vous pouvez=can you/le=it/*trancher,=slice/s'il vous plaît ?=please | Perfect. Can you slice it, please?
Et=and/avec ceci ?=with this
Quelque chose de=something/*sucré.=sweet/Vous me conseillez=do you recommend/quoi ?=what
>Un pain,=a loaf of bread/s'il vous plaît.=please
>Complet,=wholemeal/s'il vous plaît.=please | Wholemeal, please.
>Tranché,=sliced/s'il vous plaît.=please
>Quelque chose de=something/sucré.=sweet

@taverna
can: get a table at a restaurant
role: a busy waiter at a restaurant by the sea
twist: The terrace is full, but a table might free up soon.
want: You haven't booked. Ask for a table for two./On the terrace, near the sea if possible./No problem, you'll wait./Perfect. Ask to see the menu.
Bonsoir !=good evening/Vous avez=have you/*réservé ?=booked | Good evening! Have you booked?
Non.=no/Vous avez=do you have/une=a/*table=table/*pour deux ?=for two
À l'intérieur=inside/ou=or/en terrasse ?=on the terrace | Inside or on the terrace?
*En terrasse,=on the terrace/près de=near/*la mer=the sea/si possible.=if possible | On the terrace, near the sea if possible.
Dans=in/dix minutes.=ten minutes/Ça vous va ?=is that all right | In ten minutes. Is that all right?
Pas de problème,=no problem/*on attend.=we'll wait
Votre table=your table/est=is/*prête.=ready/Suivez-moi !=follow me | Your table's ready. Follow me!
Parfait !=perfect/On peut=can we/voir=see/*la carte,=the menu/s'il vous plaît ?=please | Perfect! Can we see the menu, please?
>Une table=a table/pour deux.=for two
>En terrasse,=on the terrace/s'il vous plaît.=please | On the terrace, please.
>Pas de problème.=no problem
>La carte,=the menu/s'il vous plaît.=please

@order
twist: The sea bream has just run out, so offer the salmon.
want: Order a goat's cheese salad to start./Ask what fish they have today./Say you'll have that./Order half a litre of white wine.
Vous avez=have you/choisi ?=chosen | Have you chosen?
*En entrée,=as a starter/une=a/*salade=salad/de chèvre chaud.=of warm goat's cheese | A warm goat's cheese salad to start.
Et=and/ensuite ?=after that
Vous avez=do you have/quoi=what/comme=for/*poisson=fish/*aujourd'hui ?=today
On a=we have/de la dorade=sea bream/grillée.=grilled | We have grilled sea bream.
Très bien,=very good/*je prends=I'll have/ça.=that | Very good, I'll have that.
Et=and/*à boire ?=to drink
Un=a/*demi-litre=half litre/de=of/*vin blanc,=white wine/s'il vous plaît.=please | Half a litre of white wine, please.
>Une salade,=a salad/s'il vous plaît.=please
>Vous avez=do you have/du poisson ?=fish
>Je prends=I'll have/ça.=that
>Du vin blanc,=white wine/s'il vous plaît.=please | White wine, please.

@menu
want: Ask what this dish is./Ask if it has nuts in it./You don't eat meat. Ask what they recommend./Say it sounds perfect and you'll try it.
Vous avez=do you have/des questions=any questions/sur=about/la carte ?=the menu
Oui.=yes/C'est quoi,=what is/ce=this/*plat ?=dish
C'est=it's/un gratin=a gratin/d'aubergines,=of aubergines/avec de la=with/*tomate=tomato/et du=and/*fromage.=cheese | It's an aubergine gratin, with tomato and cheese.
Il y a=are there/des=any/*fruits à coque=tree nuts/dedans ?=in it | Are there any nuts in it?
Non,=no/juste=just/*de l'ail=garlic/et=and/des herbes.=herbs
Je ne mange pas de=I don't eat/*viande.=meat/*Vous me conseillez=do you recommend/quoi ?=what
La tarte=the tart/aux légumes.=with vegetables/C'est=it's/notre spécialité.=our speciality | The vegetable tart. It's our speciality.
Ça a l'air=that sounds/parfait.=perfect/Je vais=I'm going to/*goûter.=try it | That sounds perfect. I'll try it.
>C'est quoi ?=what is it | What is it?
>Il y a=are there/des fruits à coque ?=any tree nuts | Are there any nuts?
>Je ne mange pas de=I don't eat/viande.=meat
>Je vais=I'm going to/goûter.=try it | I'll try it.

@bar
want: Order two beers./One half pint, one pint./Yes, and a glass of water with ice./Now. Then say cheers.
Bonsoir !=good evening/Vous buvez=are you drinking/quoi ?=what | Good evening! What are you drinking?
Deux=two/*bières,=beers/s'il vous plaît.=please
Des demis=half pints/ou=or/des pintes ?=pints | Half pints or pints?
Un=one/*demi=half pint/et=and/une=one/*pinte.=pint | One half pint and one pint.
Vous voulez=do you want/des=some/*olives=olives/avec ça ?=with that | Do you want some olives with that?
Oui,=yes/et=and/un=a/*verre d'eau=glass of water/avec des=with/*glaçons.=ice cubes | Yes, and a glass of water with ice.
Vous payez=are you paying/maintenant=now/ou=or/plus tard ?=later
*Maintenant.=now/*Santé !=cheers
>Deux=two/bières.=beers
>Des pintes.=pints | Pints.
>Oui,=yes/s'il vous plaît.=please
>Maintenant.=now

@souvlaki
title: Get a kebab
can: order a kebab your way
role: a fast-talking kebab shop owner with a queue
twist: The chicken needs five more minutes, so offer lamb straight away.
want: Two chicken kebabs./No onion, but lots of white sauce./Yes, with a bit of salt./To take away. Ask what you owe.
Bonjour !=hello/Je vous écoute.=I'm listening | Hello! What can I get you?
Deux=two/*kebabs=kebabs/au=with/*poulet,=chicken/s'il vous plaît.=please | Two chicken kebabs, please.
Salade,=lettuce/tomate,=tomato/oignon ?=onion | Lettuce, tomato, onion?
*Sans=without/*oignon,=onion/mais avec=but with/beaucoup de=lots of/*sauce blanche.=white sauce | No onion, but with lots of white sauce.
Avec des=with/*frites ?=chips | With chips?
Oui,=yes/avec=with/un peu de=a bit of/*sel.=salt | Yes, with a bit of salt.
Sur place=for here/ou=or/à emporter ?=to take away
À emporter.=to take away/*Je vous dois=do I owe you/combien ?=how much
>Deux=two/kebabs.=kebabs | Two kebabs.
>Sans=without/oignon.=onion
>Oui,=yes/s'il vous plaît.=please
>À emporter.=to take away

@bill
want: Say it was very good./No dessert, you've eaten too much. Ask for the bill./Together. But there's a mistake./No problem. Tell them to keep the change.
Ça vous a plu ?=did you enjoy it | Did you enjoy it?
Oui,=yes/c'était=it was/très=very/*bon.=good | Yes, it was very good.
Tant mieux !=I'm glad/Vous voulez=do you want/un=a/*dessert ?=dessert | I'm glad! Would you like a dessert?
Non merci,=no thanks/*j'ai trop mangé.=I've eaten too much/*L'addition,=the bill/s'il vous plaît.=please | No thanks, I've eaten too much. The bill, please.
Ensemble=together/ou=or/*séparément ?=separately
*Ensemble.=together/Mais=but/il y a=there's/une=a/*erreur=mistake/ici.=here
Vous avez raison,=you're right/pardon.=sorry/Je corrige=I'll fix/ça.=that
Pas de problème.=no problem/Gardez=keep/la=the/*monnaie.=change
>C'était=it was/très bon !=very good | It was very good!
>L'addition,=the bill/s'il vous plaît.=please
>Ensemble.=together
>Pas de problème.=no problem

@book
role: the owner of a noisy restaurant called La Mouette (The Seagull), on the phone
twist: Eight o'clock is full, so offer half past eight.
want: Say you want to book a table./Four people, tomorrow evening./At eight. Ask if that's possible./Give your name and say thank you.
Restaurant=restaurant/La Mouette,=The Seagull/bonsoir.=good evening | The Seagull restaurant, good evening.
Bonsoir.=good evening/Je voudrais=I'd like/*réserver=to book/une table.=a table
Pour=for/combien de=how many/*personnes ?=people
*Quatre.=four/*Demain=tomorrow/*soir.=evening
À quelle heure ?=at what time
*À huit heures.=at eight/*C'est possible ?=is that possible | At eight. Is that possible?
Bien sûr.=of course/C'est=it's/à quel=in what/*nom ?=name | Of course. What name is it?
C'est=it's/{n}.={n}/Merci beaucoup !=thanks very much
>Une table,=a table/s'il vous plaît.=please
>Quatre.=four
>À huit heures.=at eight | At eight.
>C'est=it's/{n}.={n} | It's {n}.

@bus
Bonjour,=hello/vous cherchez=are you looking for/quelque chose ?=something
Bonjour.=hello/Oui,=yes/où est=where is/*l'arrêt=the stop/pour=for/le=the/*centre-ville ?=town centre | Hello. Yes, where's the stop for the town centre?
*En face,=opposite/à côté=next/du tabac.=to the tobacconist's | Opposite, next to the tobacconist's.
Il passe=does it come/*tous les combien ?=how often
Toutes les=every/vingt minutes.=twenty minutes
Et=and/où=where/je peux=can I/*acheter=buy/un=a/*ticket ?=ticket | And where can I buy a ticket?
Au=from the/*distributeur,=machine/là-bas.=over there
Merci.=thank you/*Je descends=do I get off/à quel=at which/arrêt ?=stop
>Où est=where is/l'arrêt ?=the stop
>Tous les combien ?=how often
>Où=where/je peux=can I/acheter=buy/un ticket ?=a ticket | Where can I buy a ticket?
>Quel=which/arrêt ?=stop

@taxi
goals: Say where you're going/Ask the price/Say you're short of time
want: To the airport. Ask how much it is./That's fine. You don't have much time./Your plane leaves at ten./Here is fine. Tell them to keep the change.
Bonjour !=good morning/Vous allez=are you going/où ?=where | Good morning! Where are you going?
Bonjour.=hello/À=to/*l'aéroport,=the airport/s'il vous plaît.=please/C'est combien ?=how much is it | Hello. To the airport, please. How much is it?
*Environ=about/quarante euros.=forty euros | About forty euros.
*D'accord.=OK/Je n'ai pas=I don't have/beaucoup de=much/*temps.=time | OK. I don't have much time.
Il y a=there's/beaucoup de=a lot of/*circulation=traffic/aujourd'hui.=today
Mon=my/*avion=plane/*part=leaves/à dix heures.=at ten | My plane leaves at ten.
On va=we're going to/y arriver.=make it/Je vous dépose=shall I drop you/où ?=where | We'll make it. Where shall I drop you?
*Ici,=here/c'est parfait.=is perfect/Gardez=keep/la monnaie.=the change | Here is perfect. Keep the change.
>À=to/l'aéroport,=the airport/s'il vous plaît.=please | To the airport, please.
>D'accord.=OK
>Je n'ai pas=I don't have/beaucoup de=much/temps.=time | I don't have much time.
>Ici,=here/s'il vous plaît.=please

@ferry
want: Two tickets for Belle-Île. Ask when the boat leaves./At eleven. Ask how long it takes./No car, you're on foot. Ask which quay./Good. Now ask about the return.
Bonjour,=hello/vous allez=are you going/où ?=where | Hello, where are you going?
Deux=two/*billets=tickets/pour=for/Belle-Île.=Belle-Île/Le=the/*bateau=boat/part=leaves/*quand ?=when | Two tickets for Belle-Île. When does the boat leave?
À huit heures=at eight/ou=or/à onze heures.=at eleven
À onze heures.=at eleven/Ça prend=does it take/*combien de temps ?=how long
Environ=about/une heure.=an hour/Vous avez=do you have/une=a/*voiture ?=car | About an hour. Do you have a car?
Non,=no/on est=we're/à pied.=on foot/C'est=is it/quel=which/*quai ?=quay | No, we're on foot. Which quay is it?
Quai deux.=quay two/Arrivez=arrive/*en avance.=early | Quay two. Arrive early.
Très bien.=very good/Et=and/le=the/*retour ?=return | Very good. And the return?
>Deux=two/billets,=tickets/s'il vous plaît.=please
>À onze heures.=at eleven
>Non,=no/à pied.=on foot
>Et=and/le retour ?=the return

@hire
want: A small car, for three days./Here you are. Ask if insurance is included./Point out a scratch and say you're taking a photo./OK. Ask what fuel to put in.
Bonjour !=good morning/Vous avez=have you/réservé ?=booked | Good morning! Have you booked?
Oui,=yes/une petite=a small/voiture=car/pour=for/trois=three/*jours.=days
Votre=your/*permis,=driving licence/s'il vous plaît.=please
*Voilà.=here you are/*L'assurance=the insurance/est comprise ?=is included
Oui,=yes/tout=everything/est compris.=is included
Il y a=there's/une=a/*rayure=scratch/ici.=here/Je prends=I'm taking/une=a/*photo.=photo | There's a scratch here. I'm taking a photo.
Pas de problème.=no problem/Rendez-la=bring it back/avec=with/*le plein.=a full tank | No problem. Bring it back with a full tank.
D'accord.=OK/Je mets=do I put in/quel=what/*carburant ?=fuel | OK. What fuel do I put in?
>Une petite=a small/voiture.=car
>Voilà.=here you are
>Il y a=there's/une rayure.=a scratch | There's a scratch.
>Quel=what/carburant ?=fuel | What fuel?

@petrol
title: Stop for petrol
can: get what you need at a petrol station
role: a cheerful cashier at a petrol station
goals: Say what you're paying for/Ask about the tyres/Find a toilet
twist: The air pump is broken, so suggest the garage down the road.
want: Pump number four, unleaded./Yes. You'd like to pump up your tyres./Say thanks. Ask if there's a toilet./Say thanks. Ask if you can leave the car here.
Bonjour !=hello/C'est=it's/quelle=which/*pompe ?=pump | Hello! Which pump is it?
La numéro=number/quatre.=four/Du=some/*sans-plomb.=unleaded | Number four. Unleaded.
Soixante euros,=sixty euros/s'il vous plaît.=please/Autre chose ?=anything else | Sixty euros, please. Anything else?
Oui,=yes/je voudrais=I'd like/*gonfler=to pump up/mes=my/*pneus.=tyres | Yes, I'd like to pump up my tyres.
Le gonfleur=the air pump/est=is/*dehors,=outside/*à droite.=on the right | The air pump's outside, on the right.
Merci.=thank you/Vous avez=do you have/des=some/*toilettes ?=toilets
Oui,=yes/au fond.=at the back/Voici=here's/la clé.=the key | Yes, at the back. Here's the key.
Merci.=thank you/Je peux=can I/*laisser=leave/la voiture=the car/ici ?=here | Thank you. Can I leave the car here?
>La quatre.=number four | Number four.
>Les pneus,=the tyres/s'il vous plaît.=please | The tyres, please.
>Vous avez=do you have/des toilettes ?=toilets
>Merci beaucoup !=thank you very much | Thank you very much!

@checkin
want: Yes, a room for two nights./Here you are. Ask if the room has a nice view./Ask if there's a lift./Ask what time breakfast is.
Bienvenue !=welcome/Vous avez=do you have/une réservation ?=a booking
Oui,=yes/une=a/*chambre=room/pour deux=for two/*nuits.=nights
Votre=your/*passeport,=passport/s'il vous plaît.=please
Voilà.=here you are/La chambre=the room/a=has/une belle=a nice/*vue ?=view | Here you are. Does the room have a nice view?
Oui,=yes/sur la mer.=of the sea/C'est=it's/au troisième=on the third/*étage.=floor
Il y a=is there/un=a/*ascenseur ?=lift
Bien sûr.=of course/Voici=here's/votre=your/*clé.=key | Of course. Here's your key.
Merci.=thank you/Le=the/*petit déjeuner=breakfast/est=is/à quelle heure ?=at what time
>Une chambre,=a room/s'il vous plaît.=please
>Voilà.=here you are
>Il y a=is there/un ascenseur ?=a lift
>Le petit déjeuner=breakfast/est=is/à quelle heure ?=at what time

@ask
want: Ask for two more towels./Ask for the wifi password./You found it. The pillow is too hard./Say thank you warmly. Ask what time the pool closes.
Bonjour !=good morning/Vous avez besoin de=do you need/quelque chose ?=something
Oui,=yes/deux=two/*serviettes=towels/de plus,=more/s'il vous plaît.=please | Yes, two more towels, please.
Bien sûr.=of course/Autre chose ?=anything else | Of course. Anything else?
C'est quoi,=what is/le=the/*mot de passe=password/du wifi ?=for the wifi | What's the wifi password?
Il est=it's/*derrière=behind/la=the/*porte.=door
J'ai trouvé.=I found it/*L'oreiller=the pillow/est=is/trop=too/*dur.=hard | I found it. The pillow is too hard.
Je vous apporte=I'll bring you/un oreiller=a pillow/plus moelleux.=softer | I'll bring you a softer pillow.
Merci beaucoup !=thank you very much/La=the/*piscine=pool/*ferme=closes/à quelle heure ?=at what time | Thank you very much! What time does the pool close?
>Deux=two/serviettes,=towels/s'il vous plaît.=please
>C'est quoi,=what is/le mot de passe ?=the password
>L'oreiller=the pillow/est=is/trop dur.=too hard | The pillow is too hard.
>La piscine=the pool/ferme=closes/quand ?=when | When does the pool close?

@aircon
want: The air con isn't working./Room 203. It's very hot./Say thanks. The tap's leaking too./Yes, a quieter room if possible.
Réception,=reception/bonjour.=hello
Bonjour,=hello/*la clim=the air con/*ne marche pas.=isn't working | Hello, the air con isn't working.
Vous êtes=are you/dans=in/quelle chambre ?=which room
La=the/*deux cent trois.=203/Il fait=it's/très=very/*chaud.=hot | 203. It's very hot.
Désolé !=sorry/J'envoie=I'm sending/quelqu'un=someone/tout de suite.=right away
Merci.=thank you/Le=the/*robinet=tap/fuit=is leaking/aussi.=too | Thank you. The tap's leaking too.
Vous voulez=do you want/*changer=to change/de chambre ?=rooms
Oui,=yes/une chambre=a room/*plus calme,=quieter/*si possible.=if possible | Yes, a quieter room, if possible.
>J'ai=I have/un problème.=a problem
>La=the/deux cent trois.=203 | 203.
>Merci beaucoup.=thank you very much
>Oui,=yes/si possible.=if possible

@kiosk
title: Stop at a corner shop
can: get bits and pieces at a corner shop
role: a deadpan corner shop owner who sells everything
Bonjour !=hello/Vous désirez ?=what would you like | Hello! What would you like?
Une=a/*bouteille d'eau=bottle of water/et=and/des=some/*chewing-gums.=chewing gum
L'eau,=the water/vous la voulez=do you want it/*fraîche ?=cold
Oui,=yes/très fraîche.=very cold/Vous avez=do you have/un=a/*chargeur=charger/de=for/téléphone ?=phone | Yes, very cold. Do you have a phone charger?
J'ai=I have/*celui-ci,=this one/à dix euros.=for ten euros | I have this one, for ten euros.
C'est=it's/un peu=a bit/*cher.=expensive/Vous avez=do you have/quelque chose de=something/*moins cher ?=cheaper
Non,=no/mais=but/celui-ci=this one/est bien.=is good
D'accord,=OK/*je le prends.=I'll take it/Je n'ai pas de=I don't have any/monnaie.=change | OK, I'll take it. I don't have any change.
>Une bouteille d'eau,=a bottle of water/s'il vous plaît.=please | A bottle of water, please.
>Oui,=yes/fraîche.=cold
>C'est=it's/cher.=expensive
>Je le prends.=I'll take it

@supermarket
twist: The Comté cheese is on offer if they buy half a kilo.
want: Ask where the eggs are./Ask for lactose-free milk./That's a shame. You'd like some Comté cheese too./Two hundred grams.
Je peux=can I/vous aider ?=help you
Oui,=yes/où sont=where are/les=the/*œufs ?=eggs | Yes, where are the eggs?
*Au fond,=at the back/à côté=next/des fromages.=to the cheeses
Vous avez=do you have/du=some/*lait=milk/*sans lactose ?=lactose-free
*Il n'y en a plus.=there's none left/On en aura=we'll have some/demain=tomorrow/*matin.=morning | There's none left. We'll have some tomorrow morning.
*Dommage.=that's a shame/Je voudrais=I'd like/aussi=also/du comté.=some Comté | That's a shame. I'd also like some Comté.
Vous en voulez=do you want/combien ?=how much
*Deux cents grammes,=200 grams/s'il vous plaît.=please
>Les œufs ?=the eggs
>Vous avez=do you have/du lait ?=milk
>Dommage.=that's a shame
>Deux cents grammes.=200 grams

@clothes
want: A shirt. Ask if they have this one in blue./Medium. Ask to try it on./It's too tight. Ask for a bigger one./Say you'll take it.
Bonjour !=hello/Vous cherchez=are you looking for/quelque chose ?=something
Oui,=yes/une=a/*chemise.=shirt/Vous avez=do you have/celle-ci=this one/*en bleu ?=in blue | Yes, a shirt. Do you have this one in blue?
Vous faites=are you/quelle=what/*taille ?=size
Du M.=medium/Je peux=can I/*l'essayer ?=try it on
Bien sûr,=of course/là-bas,=over there/à gauche.=on the left | Of course, over there on the left.
C'est=it's/trop=too/*serré.=tight/Vous avez=do you have/*plus grand ?=bigger | It's too tight. Do you have a bigger one?
Voilà.=here you are/*Ça vous va=it suits you/très bien !=very well
Merci !=thank you/*Je la prends.=I'll take it
>Une chemise.=a shirt
>Du M.=medium
>C'est=it's/trop serré.=too tight | It's too tight.
>Je la prends.=I'll take it

@family
Tu as=do you have/une grande=a big/*famille ?=family
J'ai=I have/un=a/*frère=brother/et=and/une=a/*sœur.=sister
Tu as=do you have/des=any/*enfants ?=children
Deux,=two/un=a/*garçon=boy/et=and/une=a/*fille.=girl
C'est chouette !=that's lovely/Ils ont=are they/*quel âge ?=how old | How lovely! How old are they?
Cinq=five/et=and/huit ans.=eight years old/Et toi,=and you/tu as=do you have/des enfants ?=children | Five and eight. And you, do you have children?
Non,=no/mais j'ai=but I have/beaucoup de=lots of/neveux=nephews/et de nièces.=and nieces | No, but I have lots of nephews and nieces.
Ils habitent=do they live/*près d'ici ?=near here | Do they live near here?
>Un frère.=a brother
>Oui,=yes/deux.=two
>Cinq=five/et=and/huit ans.=eight years old
>Ils habitent=do they live/près d'ici ?=near here | Do they live near here?

@work
Tu fais=do you do/quoi=what/dans la vie ?=in life | What do you do for a living?
*Je travaille=I work/dans=in/une=a/*école.=school
Ça te plaît ?=do you like it
Oui,=yes/mais=but/c'est=it's/*fatigant.=tiring/Et toi,=and you/tu fais=do you do/quoi ?=what | Yes, but it's tiring. And you, what do you do?
Je cuisine=I cook/dans=in/un restaurant,=a restaurant/*tous les soirs.=every evening | I cook in a restaurant, every evening.
C'est=that's/*dur !=hard/C'est quand,=when is/ton=your/*jour de repos ?=day off
Seulement=only/*le lundi.=on Mondays
Moi,=me/j'ai=I have/le=the/*week-end.=weekend
>Dans=in/une école.=a school
>Oui,=yes/beaucoup.=very much
>C'est=that's/dur !=hard
>Moi,=me/le week-end.=the weekend

@weather
want: Yes, very hot! It's raining in London./You like the sun, but it burns./They're right. Ask if it's windy in the evening./Great. You'll go for a walk later.
Il fait=it's/vraiment chaud=really hot/aujourd'hui !=today | It's really hot today!
Oui,=yes/très chaud !=very hot/À Londres,=in London/*il pleut.=it's raining | Yes, very hot! It's raining in London.
Ici,=here/il y a=there's/du soleil=sun/*tous les jours.=every day
*J'aime=I like/le=the/*soleil,=sun/mais=but/ça brûle.=it burns
Il te faut=you need/un=a/*chapeau=hat/et de l'eau.=and water
*Tu as raison.=you're right/Il y a=is there/du=some/*vent,=wind/le soir ?=in the evening
Un peu.=a bit/Il fait=it's/plus frais.=cooler | A bit. It's cooler.
Super.=great/Je vais=I'm going to/*me promener=go for a walk/plus tard.=later | Great. I'm going to go for a walk later.
>Oui,=yes/très chaud !=very hot | Yes, very hot!
>J'aime=I like/le soleil.=the sun
>Tu as raison.=you're right
>Je vais=I'm going to/me promener.=go for a walk

@plans
want: Nothing yet. Suggest a swim./Perfect. Ask where you'll meet./Ask if you can say a bit later./Agree. See you tomorrow.
Tu fais=are you doing/quoi=what/demain ?=tomorrow
*Rien=nothing/pour l'instant.=for now/On va=shall we go/*se baigner ?=for a swim
Le matin,=in the morning/je travaille.=I'm working/*L'après-midi,=the afternoon/ça te va ?=does that suit you | I'm working in the morning. Is the afternoon OK?
Parfait.=perfect/*On se retrouve=shall we meet/où ?=where
Sur=in/*la place,=the square/à cinq heures.=at five
On peut=can we/dire=say/un peu=a bit/*plus tard ?=later | Can we say a bit later?
*À six heures,=at six/alors.=then
Super !=great/*À demain.=see you tomorrow
>Rien.=nothing
>On se retrouve=shall we meet/où ?=where
>Un peu=a bit/plus tard ?=later
>Super,=great/à demain !=see you tomorrow | Great, see you tomorrow!

@beach
role: a barefoot attendant on a private beach who knows everyone
want: Two, with an umbrella. Ask how much it is./OK. At the front, near the water./Never mind. Ask if the water's warm./Say thanks. Ask where the showers are.
Bonjour !=hello/Vous voulez=do you want/des=some/*transats ?=sunbeds | Hello! Do you want sunbeds?
Oui,=yes/deux,=two/avec un=with a/*parasol.=beach umbrella/C'est combien ?=how much is it | Yes, two, with an umbrella. How much is it?
Quarante euros=forty euros/pour=for/*la journée.=the day | Forty euros for the day.
D'accord.=OK/*Devant,=at the front/près de=near/l'eau.=the water | OK. At the front, near the water.
Le=the/*premier rang=front row/est complet.=is full
*Tant pis.=never mind/L'eau=the water/est bonne ?=is it nice and warm | Never mind. Is the water warm?
Elle est=it's/parfaite !=perfect/Mais attention=but watch out/aux=for the/*méduses.=jellyfish | It's perfect! But watch out for jellyfish.
Merci.=thank you/Où sont=where are/les=the/*douches ?=showers
>Deux,=two/s'il vous plaît.=please
>Devant,=at the front/s'il vous plaît.=please
>Tant pis.=never mind | Never mind.
>Où sont=where are/les douches ?=the showers

@invite
twist: Your mother-in-law is coming and she speaks very fast.
want: You'd love to. Ask what to bring./You'll bring a dessert. Ask what time./You don't eat meat, but the rest is fine./No. Ask them to send you the address.
Tu viens=are you coming/*dîner=for dinner/*samedi ?=on Saturday
*Avec plaisir !=I'd love to/J'apporte=shall I bring/quoi ?=what
Rien,=nothing/juste=just/ta bonne humeur !=your good mood | Nothing, just your good mood!
*J'apporte=I'll bring/un dessert.=a dessert/À quelle heure ?=at what time
À huit heures.=at eight/Tu manges=do you eat/de tout ?=everything | At eight. Do you eat everything?
*Je ne mange pas=I don't eat/de viande,=meat/mais=but/le reste,=the rest/ça va.=is fine | I don't eat meat, but the rest is fine.
*Pas de problème.=no problem/Tu sais=do you know/où=where/on habite ?=we live
Non.=no/*Tu m'envoies=will you send me/*l'adresse ?=the address
>Avec plaisir !=I'd love to
>À quelle heure ?=at what time
>Je ne mange pas=I don't eat/de viande.=meat
>C'est quoi,=what is/l'adresse ?=the address

@guest
want: Say thanks for inviting you. You've brought a present./Their place is lovely. Offer to help./A bit. It smells very good./You're not hungry any more, but it was delicious.
Bienvenue !=welcome/*Entre.=come in
Merci pour=thanks for/*l'invitation !=the invitation/C'est=this is/*pour toi.=for you | Thanks for the invitation! This is for you.
Il ne fallait pas !=you shouldn't have/*Assieds-toi.=sit down
C'est=it's/très joli=very pretty/*chez toi !=at your place/Je peux=can I/t'aider ?=help you | Your place is lovely! Can I help you?
Non, non.=no, no/*Tu as faim ?=are you hungry
Un peu.=a bit/*Ça sent=it smells/très bon !=very good | A bit. It smells very good!
Reprends=have some more/un peu de gratin !=a bit of gratin | Have a bit more gratin!
*Je n'ai plus faim,=I'm not hungry any more/mais=but/c'était=it was/délicieux.=delicious | I'm not hungry any more, but it was delicious.
>Merci pour=thanks for/l'invitation !=the invitation | Thanks for the invitation!
>C'est=it's/très joli !=very pretty | It's very pretty!
>Un peu.=a bit
>Je n'ai plus faim.=I'm not hungry any more | I'm not hungry any more.

@nameday
title: Go to a birthday party
can: wish someone a happy birthday
role: a delighted host whose birthday it is, using the friendly you
goals: Wish them a happy birthday/Give them a present/Say when your birthday is
want: Wish them a happy birthday. You've brought a present./Yes, a glass of wine. Ask who's coming tonight./That's great. You love parties./In May. You'll have a party too.
Salut,=hi/entre !=come in/La fête=the party/*commence.=is starting | Hi, come in! The party's starting.
*Joyeux anniversaire !=happy birthday/Je t'ai apporté=I've brought you/un=a/*cadeau.=present | Happy birthday! I've brought you a present.
Merci !=thank you/Tu veux=do you want/boire=to drink/quelque chose ?=something | Thank you! Do you want something to drink?
Oui,=yes/un verre=a glass/de vin.=of wine/Qui vient=who's coming/*ce soir ?=tonight | Yes, a glass of wine. Who's coming tonight?
Tout le=the whole/*quartier !=neighbourhood
C'est=that's/*génial !=great/J'adore=I love/les fêtes.=parties | That's great! I love parties.
Et toi,=and you/ton anniversaire,=your birthday/c'est quand ?=when is it | And when's your birthday?
*En mai.=in May/Je vais faire=I'm going to have/une=a/*fête=party/aussi !=too | In May. I'm going to have a party too!
>Joyeux anniversaire !=happy birthday | Happy birthday!
>Un verre=a glass/de vin.=of wine | A glass of wine.
>C'est=that's/génial !=great | That's great!
>En mai.=in May

@late
want: Sorry, you'll be late. You missed the bus./In half an hour. You're taking a taxi./Yes, a beer. Tell them not to wait./Say thanks. See you in a bit.
*Allô,=hello/tu es=are you/où ?=where | Hello, where are you?
Pardon,=sorry/je vais être=I'm going to be/*en retard.=late/*J'ai raté=I missed/le bus.=the bus
Tu arrives=will you get here/dans combien de temps ?=in how long
Dans=in/une=a/*demi-heure.=half hour/Je prends=I'm taking/un=a/*taxi.=taxi | In half an hour. I'm taking a taxi.
Je te commande=shall I order you/quelque chose ?=something
Oui,=yes/une bière.=a beer/*Ne m'attends pas.=don't wait for me
D'accord,=OK/*ne t'inquiète pas.=don't worry
Merci.=thank you/*À tout à l'heure !=see you in a bit | Thank you. See you in a bit!
>Je vais être=I'm going to be/en retard.=late
>Une demi-heure.=half an hour
>Une bière.=a beer
>J'arrive !=I'm on my way | I'm on my way!

@lost
Bonjour.=hello/Qu'est-ce qui=what/s'est passé ?=happened | Hello. What happened?
*J'ai perdu=I lost/mon=my/*sac.=bag
Vous l'aviez=did you have it/où,=where/*la dernière fois ?=the last time
Dans=on/le=the/*train,=train/il y a une heure.=an hour ago
Il y avait=was there/quoi=what/dedans ?=in it
Mon=my/*portefeuille=wallet/et=and/mon téléphone.=my phone
Il est=is it/de quelle=what/*couleur ?=colour
*Noir=black/et petit.=and small/*Vous m'appelez=will you ring me/si=if/vous le trouvez ?=you find it
>J'ai perdu=I lost/mon sac.=my bag
>Dans=on/le train.=the train
>Mon portefeuille.=my wallet
>Noir.=black

@doctor
role: a calm doctor in a small village surgery
Entrez.=come in/Qu'est-ce qui=what/ne va pas ?=is wrong | Come in. What's wrong?
J'ai mal au=I have a pain in my/*ventre=stomach/depuis hier.=since yesterday
Vous avez=have you/vomi ?=been sick
*Une fois.=once/Et=and/*j'ai la tête qui tourne.=I feel dizzy
Vous prenez=do you take/des=any/*médicaments ?=medicines
Non,=no/mais=but/je suis=I'm/allergique à=allergic to/*la pénicilline.=penicillin
*Reposez-vous=rest/et=and/buvez=drink/de l'eau.=water
Merci.=thank you/*Je dois=do I have to/*revenir ?=come back | Thank you. Do I have to come back?
>J'ai mal au=I have a pain in my/ventre.=stomach
>Une fois.=once
>Non,=no/rien.=nothing
>Merci,=thank you/docteur.=doctor

@breakdown
twist: The nearest van is an hour away, so ask if they're somewhere safe.
*Dépannage,=breakdown service/bonjour.=hello
Bonjour,=hello/ma voiture=my car/*ne démarre pas.=won't start | Hello, my car won't start.
Vous êtes=are you/où ?=where
Sur=on/la=the/*route=road/de=to/*la plage.=the beach
C'est=is it/la=the/*batterie ?=battery
*Je ne sais pas.=I don't know/J'entends=I can hear/un=a/*bruit.=noise
On arrive=we'll be there/dans=in/une demi-heure.=half an hour
Merci.=thank you/*Je vous attends=I'll wait for you/ici.=here
>J'ai besoin=I need/d'aide.=help
>Près de=near/la plage.=the beach
>Je ne sais pas.=I don't know
>J'attends=I'll wait/ici.=here
`;
