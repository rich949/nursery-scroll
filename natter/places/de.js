PLACES.de = `
@bakery
twist: The pretzels have sold out, so suggest a cheese roll.
want: Ask for a pretzel and a loaf of bread./You want a dark loaf. Check it's fresh./Ask for it sliced./You'd like something sweet. Ask what's good.
Guten Morgen!=good morning/Was=what/darf's sein?=would you like
Eine=a/*Brezel=pretzel/und=and/ein=a/*Brot,=loaf of bread/bitte.=please | A pretzel and a loaf of bread, please.
*~Ein helles=a light one/oder=or/ein dunkles?=a dark one | A light loaf or a dark one?
*~Ein dunkles.=a dark one/Ist es=is it/*frisch?=fresh | A dark one. Is it fresh?
Das kommt=it's come/gerade=just now/aus dem=out of the/*Ofen.=oven
Super,=great/dann=then/bitte=please/*geschnitten.=sliced | Great, sliced then, please.
Sonst noch=else/etwas?=anything
*~Etwas Süßes.=something sweet/Was=what/empfehlen Sie?=do you recommend
>Ein Brot,=a loaf of bread/bitte.=please
>Ein dunkles,=a dark one/bitte.=please | A dark one, please.
>Geschnitten,=sliced/bitte.=please
>Etwas Süßes.=something sweet

@taverna
can: get a table at a restaurant
role: a busy waiter at a restaurant by a lake
want: You haven't booked. Ask for a table for two./Outside, by the water if possible./No problem, you'll wait./Perfect. Ask for the menu.
Guten Abend!=good evening/Haben Sie=have you/*reserviert?=booked | Good evening! Have you booked?
Nein.=no/Haben Sie=do you have/einen=a/*Tisch=table/*für zwei?=for two
Drinnen=inside/oder=or/draußen?=outside
*~Draußen,=outside/*am Wasser,=by the water/wenn möglich.=if possible | Outside, by the water if possible.
In zehn Minuten=in ten minutes/wird=becomes/einer frei.=one free/Geht das?=is that OK | One will be free in ten minutes. Is that OK?
*~Kein Problem,=no problem/*wir warten.=we'll wait
Ihr Tisch=your table/ist jetzt=is now/frei.=free/Kommen Sie=come/bitte mit!=with me, please | Your table's free now. Come with me, please!
Perfekt!=perfect/Können Sie=can you/uns=us/die=the/*Speisekarte=menu/bringen?=bring
>Einen Tisch=a table/für zwei.=for two
>Draußen,=outside/bitte.=please
>Kein Problem.=no problem
>Die Speisekarte,=the menu/bitte.=please

@order
twist: The trout has just run out, so offer the salmon.
want: Order the tomato soup to start./Ask what fish they have today./Say it sounds good and you'll have that./Order a glass of white wine.
Haben Sie=have you/schon=already/gewählt?=chosen | Have you decided?
*~Als Vorspeise=as a starter/die=the/*Tomatensuppe,=tomato soup/bitte.=please | The tomato soup to start, please.
Und=and/*danach?=after that
Welchen=which/*Fisch=fish/haben Sie=do you have/*heute?=today
Wir haben=we have/frische=fresh/Forelle=trout/vom Grill.=from the grill | We have fresh grilled trout.
Klingt gut,=sounds good/*die nehme ich.=I'll have that | Sounds good, I'll have that.
Und=and/zu trinken?=to drink
*~Ein Glas=a glass of/*Weißwein,=white wine/bitte.=please | A glass of white wine, please.
>Eine Suppe,=a soup/bitte.=please | A soup, please.
>Haben Sie=do you have/Fisch?=fish
>Die nehme ich.=I'll have that
>Einen Weißwein,=a white wine/bitte.=please | A white wine, please.

@menu
want: Ask what kind of dish this is./Ask if there are nuts in it./You don't eat meat. Ask what they recommend./Say it sounds perfect and you'll try them.
Haben Sie=do you have/Fragen=questions/zur=about the/Speisekarte?=menu
Ja.=yes/Was ist das=what is this/für ein=kind of/*Gericht?=dish | Yes. What kind of dish is this?
Das sind=those are/Nudeln=noodles/mit=with/*Käse=cheese/und=and/Zwiebeln.=onions | It's noodles with cheese and onions.
Sind da=are there/*Nüsse=nuts/drin?=in it | Are there nuts in it?
Nein,=no/nur=just/Eier=eggs/und=and/*Sahne.=cream | No, just eggs and cream.
Ich esse=I eat/kein=no/*Fleisch.=meat/Was=what/*empfehlen Sie?=do you recommend
Die Maultaschen=the pasta parcels/mit=with/*Gemüse.=vegetables/Die sind=they're/unsere=our/Spezialität.=speciality | The pasta parcels with vegetables. They're our speciality.
Klingt=sounds/perfekt.=perfect/*~Die probiere ich.=I'll try them | Sounds perfect. I'll try them.
>Was=what/ist das?=is this
>Sind da=are there/Nüsse=nuts/drin?=in it | Are there nuts in it?
>Ich esse=I eat/kein=no/Fleisch.=meat
>Die probiere ich.=I'll try them

@bar
role: a lively bartender on a warm night, using the friendly you
want: Order two beers./One small, one large./Yes, a water with ice./Now. Then say cheers.
Hi!=hi/Was=what/trinkt ihr?=are you drinking
Zwei=two/*Bier,=beer/bitte.=please
Klein=small/oder=or/groß?=large
*~Ein kleines=a small one/und=and/*ein großes.=a large one
Sonst noch=else/was?=anything | Anything else?
Ja,=yes/ein=a/*Wasser=water/*mit Eis,=with ice/bitte.=please | Yes, a water with ice, please.
Zahlt ihr=are you paying/gleich=right away/oder=or/*später?=later
*~Gleich.=right away/*~Prost!=cheers
>Zwei Bier.=two beers
>Zwei kleine.=two small ones | Two small ones.
>Ja,=yes/ein Wasser.=a water | Yes, a water.
>Gleich.=right away

@souvlaki
title: Get a doner kebab
can: order a doner kebab your way
role: a fast-talking kebab shop owner with a queue, who uses the friendly you
twist: The chicken needs five more minutes, so offer veal straight away.
want: Two doners with chicken./No onions, but lots of garlic sauce./Yes, but only a little./To take away. Ask how much that is.
Hallo!=hello/Was=what/möchtest du?=would you like
Zwei=two/*Döner=doner kebabs/*mit Hähnchen,=with chicken/bitte.=please | Two doner kebabs with chicken, please.
*~Mit allem?=with everything
*~Ohne=without/*Zwiebeln,=onions/aber=but/mit viel=with lots of/*Knoblauchsoße.=garlic sauce | No onions, but with lots of garlic sauce.
Möchtest du=would you like/es=it/*scharf?=spicy | Would you like it spicy?
Ja,=yes/aber nur=but only/ein bisschen.=a little | Yes, but only a little.
Zum Hieressen=to eat here/oder=or/zum Mitnehmen?=to take away
Zum Mitnehmen.=to take away/*~Was macht das?=how much is that | To take away. How much is that?
>Zwei Döner,=two doner kebabs/bitte.=please | Two doner kebabs, please.
>Ohne=without/Zwiebeln.=onions | No onions.
>Nur=only/ein bisschen.=a little | Only a little.
>Zum Mitnehmen.=to take away

@bill
want: Say yes, it was very tasty./No dessert, you're full. Ask for the bill./Together. But there's a mistake./No problem. Tell them to keep the change.
Hat es=has it/Ihnen=to you/geschmeckt?=tasted good | Did you enjoy your meal?
Ja,=yes/es war=it was/sehr=very/lecker.=tasty | Yes, it was very tasty.
*~Das freut mich!=I'm glad/Möchten Sie=would you like/noch=as well/einen=a/*Nachtisch?=dessert | I'm glad! Would you like a dessert as well?
Nein danke,=no thanks/*ich bin satt.=I'm full/Die=the/*Rechnung,=bill/bitte.=please | No thanks, I'm full. The bill, please.
Zusammen=together/oder=or/*getrennt?=separately
*~Zusammen.=together/Aber=but/hier ist=here is/ein=a/*Fehler.=mistake
Sie haben recht,=you're right/Entschuldigung.=sorry/Ich ändere=I'll change/das.=that
Kein Problem.=no problem/*~Stimmt so.=keep the change
>Sehr=very/lecker!=tasty
>Die Rechnung,=the bill/bitte.=please
>Zusammen.=together
>Kein Problem.=no problem

@book
role: the owner of a noisy restaurant called Seeblick, on the phone
twist: Seven o'clock is full, so offer half past seven.
want: Say you want to book a table./Four people, tomorrow evening./At seven. Ask if that's possible./Give your name and say thank you.
Restaurant Seeblick,=Restaurant Seeblick/guten Abend.=good evening | Restaurant Seeblick, good evening.
Guten Abend.=good evening/*~Ich möchte=I'd like/einen Tisch=a table/*reservieren.=to book
Für=for/wie viele=how many/*Personen?=people
Für vier.=for four/*~Morgen Abend.=tomorrow evening | For four. Tomorrow evening.
*~Um wie viel Uhr?=at what time
*~Um sieben.=at seven/*~Geht das?=is that possible | At seven. Is that possible?
Gern.=certainly/Auf welchen=in which/Namen?=name
Auf den Namen=in the name of/{n}.={n}/*~Vielen Dank!=thanks very much | In the name of {n}. Thanks very much!
>Einen Tisch,=a table/bitte.=please
>Für vier.=for four | For four.
>Um sieben.=at seven | At seven.
>Auf den Namen=in the name of/{n}.={n}

@bus
want: Ask where the stop for the centre is./Ask how often the bus comes./Ask where to buy a ticket./Ask where to get off.
Hallo,=hello/suchen Sie=are you looking for/etwas?=something
Ja,=yes/wo ist=where is/die=the/*Haltestelle=stop/Richtung=towards/*Zentrum?=centre
*~Gegenüber,=opposite/*neben=next to/dem Kiosk.=the kiosk
*~Wie oft=how often/kommt=comes/der Bus?=the bus | How often does the bus come?
Alle=every/zwanzig=twenty/Minuten.=minutes
Und wo=and where/kaufe ich=do I buy/eine=a/*Fahrkarte?=ticket
*~Am Automaten,=from the machine/da drüben.=over there
Danke.=thank you/Wo=where/muss ich=do I have to/*aussteigen?=get off | Thank you. Where do I get off?
>Wo ist=where is/die Haltestelle?=the stop
>Wie oft?=how often
>Wo=where/kaufe ich=do I buy/eine Fahrkarte?=a ticket
>Wo=where/muss ich=do I have to/aussteigen?=get off | Where do I get off?

@taxi
want: To the airport. Ask how much it is./That's fine. You're in a bit of a hurry./Your flight leaves at ten./Here is fine. Tell them to keep the change.
Guten Morgen!=good morning/Wohin=where to/geht's?=are we going
Zum=to the/*Flughafen,=airport/bitte.=please/Was=what/kostet das?=does that cost | To the airport, please. How much is it?
Etwa=about/dreißig=thirty/Euro.=euros | About thirty euros.
*~In Ordnung.=OK/Ich habe es=I'm/ein bisschen=a bit/*eilig.=in a hurry
Heute=today/ist viel=there's a lot of/*Verkehr.=traffic
Mein=my/*Flug=flight/geht=leaves/um zehn.=at ten | My flight leaves at ten.
*~Das schaffen wir.=we'll make it/Wo=where/soll ich=shall I/*halten?=stop
*~Hier=here/ist gut.=is fine/Stimmt so.=keep the change
>Zum Flughafen,=to the airport/bitte.=please | To the airport, please.
>In Ordnung.=OK
>Ich habe es=I'm/eilig.=in a hurry
>Hier,=here/bitte.=please

@ferry
twist: It's windy and the eight o'clock ferry is cancelled.
want: Two tickets for Norderney. Ask when the ferry leaves./At eleven. Ask how long the trip takes./No car, you're on foot. Ask which pier./Good. Now ask about the return.
Guten Tag,=hello/wohin=where to/möchten Sie?=would you like | Hello, where would you like to go?
Zwei=two/Fahrkarten=tickets/nach Norderney,=to Norderney/bitte.=please/Wann=when/fährt=leaves/die=the/*Fähre?=ferry | Two tickets for Norderney, please. When does the ferry leave?
Um acht=at eight/oder=or/um elf.=at eleven
*~Um elf.=at eleven/*~Wie lange=how long/dauert=takes/die Fahrt?=the trip | At eleven. How long does the trip take?
*~Eine Stunde.=one hour/Haben Sie=do you have/ein=a/*Auto=car/dabei?=with you | One hour. Do you have a car with you?
Nein,=no/wir sind=we're/*zu Fuß.=on foot/Welcher=which/*Anleger?=pier | No, we're on foot. Which pier?
Anleger drei.=pier three/Seien Sie=be/bitte=please/früh=early/da.=there | Pier three. Please be there early.
Gut.=good/Und=and/die=the/*Rückfahrt?=return trip
>Zwei Fahrkarten,=two tickets/bitte.=please
>Um elf.=at eleven
>Nein,=no/zu Fuß.=on foot
>Und=and/die Rückfahrt?=the return trip

@hire
want: A small car, for three days./Here you are. Ask if insurance is included./Point out a scratch and say you're taking a photo./OK. Ask what fuel it needs.
Guten Morgen!=good morning/Haben Sie=have you/reserviert?=booked | Good morning! Have you booked?
Ja,=yes/ein=a/kleines=small/Auto=car/für=for/*drei Tage.=three days
Ihren=your/*Führerschein,=driving licence/bitte.=please
Hier, bitte.=here you are/Ist=is/die=the/*Versicherung=insurance/*inklusive?=included
Ja,=yes/es ist=it is/alles=all/inklusive.=included
Hier ist=here is/ein=a/*Kratzer.=scratch/Ich mache=I'm taking/ein=a/*Foto.=photo | There's a scratch here. I'm taking a photo.
Kein Problem.=no problem/Bitte=please/geben Sie=give/das Auto=the car/*vollgetankt=with a full tank/zurück.=back | No problem. Please bring the car back with a full tank.
Okay.=OK/Was=what/muss ich=do I have to/*tanken?=fill up with | OK. What do I have to fill it up with?
>Ein kleines=a small/Auto.=car
>Hier, bitte.=here you are
>Hier ist=here is/ein Kratzer.=a scratch | There's a scratch here.
>Was=what/muss ich=do I have to/tanken?=fill up with | What do I fill it up with?

@petrol
can: pay for your petrol
role: a cheerful cashier at a petrol station
goals: Say which pump you used/Ask about air for the tyres/Pay and get a receipt
twist: The air pump is broken, so send them to the garage down the road.
want: Yes, pump four. You filled up./Yes, your tyres need air./Say thanks. Ask if there's a toilet./By card. Ask for a receipt.
Guten Abend!=good evening/Haben Sie=have you/getankt?=got petrol | Good evening! Did you get petrol?
Ja,=yes/*Säule=pump/vier.=four/Ich habe=I have/vollgetankt.=filled up | Yes, pump four. I filled up.
Sechzig=sixty/Euro, bitte.=euros, please/Sonst noch=else/etwas?=anything | Sixty euros, please. Anything else?
Ja,=yes/die=the/*Reifen=tyres/*brauchen=need/*Luft.=air | Yes, the tyres need air.
Luft=air/gibt es=there is/draußen,=outside/hinten=at the back/*rechts.=on the right | There's air outside, at the back on the right.
Danke.=thank you/Haben Sie=do you have/eine=a/*Toilette?=toilet
Ja,=yes/gleich hier.=just here/Zahlen Sie=are you paying/*bar=in cash/oder=or/mit Karte?=by card | Yes, just here. Are you paying in cash or by card?
Mit Karte.=by card/Und=and/eine=a/*Quittung,=receipt/bitte.=please | By card. And a receipt, please.
>Säule vier.=pump four | Pump four.
>Nein danke.=no thanks | No thanks.
>Haben Sie=do you have/eine Toilette?=a toilet
>Mit Karte.=by card | By card.

@checkin
want: Yes, a room for two nights./Here you are. Ask if it has a nice view./Ask if there's a lift./Ask what time breakfast is.
Willkommen!=welcome/Haben Sie=have you/reserviert?=booked | Welcome! Have you booked?
Ja,=yes/ein=a/*Zimmer=room/für=for/*zwei Nächte.=two nights
Ihren=your/*Pass,=passport/bitte.=please
Hier, bitte.=here you are/Hat es=does it have/eine schöne=a nice/*Aussicht?=view | Here you are. Does it have a nice view?
Ja,=yes/auf den See.=of the lake/Es ist=it's/*im dritten Stock.=on the third floor | Yes, of the lake. It's on the third floor.
Gibt es=is there/einen=a/*Aufzug?=lift
Natürlich.=of course/Hier ist=here is/der=the/*Schlüssel.=key
Danke.=thank you/Wann=when/gibt es=is there/*Frühstück?=breakfast
>Ein Zimmer,=a room/bitte.=please
>Hier, bitte.=here you are
>Gibt es=is there/einen Aufzug?=a lift
>Wann=when/gibt es=is there/Frühstück?=breakfast

@ask
want: Ask for two more towels./Ask for the wifi password./OK. Your pillow is too hard./Say thank you warmly. Ask when the pool closes.
Guten Morgen!=good morning/Brauchen Sie=do you need/etwas?=something
Ja,=yes/ich hätte gern=I'd like/noch zwei=two more/*Handtücher.=towels | Yes, I'd like two more towels.
Natürlich.=certainly/Sonst noch=else/etwas?=anything
Ja.=yes/Wie ist=what is/das=the/*Passwort=password/fürs=for the/*WLAN?=wifi | Yes. What's the wifi password?
Das=that/steht=is written/an der=on the/*Tür.=door | It's on the door.
Alles klar.=OK/Mein=my/*Kissen=pillow/ist zu=is too/*hart.=hard | OK. My pillow is too hard.
Ich bringe=I'll bring/Ihnen=you/ein=a/*weicheres.=softer one
Vielen Dank!=thank you very much/Wann=when/*schließt=closes/der Pool?=the pool | Thank you very much! When does the pool close?
>Zwei Handtücher,=two towels/bitte.=please
>Wie ist=what is/das Passwort?=the password
>Das Kissen=the pillow/ist zu=is too/hart.=hard | The pillow is too hard.
>Wann=when/schließt=closes/der Pool?=the pool | When does the pool close?

@aircon
twist: The engineer can't come until tomorrow, so offer extra blankets.
want: The heating isn't working./Room 203. It's very cold./Say thanks. The tap's dripping too./Yes, somewhere quieter if possible.
Rezeption,=reception/guten Abend.=good evening | Reception, good evening.
Guten Abend.=good evening/Die=the/*Heizung=heating/*funktioniert nicht.=isn't working | Good evening. The heating isn't working.
In welchem=in which/Zimmer=room/sind Sie?=are you
In zweihundertdrei.=in 203/Es ist=it's/sehr=very/*kalt.=cold | In 203. It's very cold.
Das tut mir leid!=I'm sorry/Ich schicke=I'm sending/*sofort=right away/jemanden.=someone
Danke.=thank you/Der=the/*Wasserhahn=tap/*tropft=is dripping/auch.=too
Möchten Sie=would you like/das Zimmer=the room/*wechseln?=to change | Would you like to change rooms?
Ja,=yes/*etwas Ruhigeres,=something quieter/wenn möglich.=if possible
>Ich habe=I have/ein Problem.=a problem
>In zweihundertdrei.=in 203
>Vielen Dank.=thank you very much
>Ja,=yes/wenn möglich.=if possible

@kiosk
goals: Buy a drink/Ask for a charging cable/Talk about the price
twist: The cheap cables never last, so say so honestly.
want: A bottle of water and some chewing gum./Still. Ask for a charging cable./That's a bit expensive. Ask for something cheaper./All right, you'll take it. You have no small change.
Guten Morgen!=good morning/Was=what/darf's sein?=can I get you
Eine=a/*Flasche=bottle of/Wasser=water/und=and/*Kaugummi,=chewing gum/bitte.=please | A bottle of water and some chewing gum, please.
Still=still/oder=or/mit Kohlensäure?=with bubbles | Still or sparkling?
*~Still,=still/bitte.=please/Haben Sie=do you have/ein=a/*Ladekabel?=charging cable | Still, please. Do you have a charging cable?
Ja,=yes/das hier,=this one/für=for/zehn Euro.=ten euros | Yes, this one, for ten euros.
Das ist=that's/ein bisschen=a bit/*teuer.=expensive/Haben Sie=do you have/*etwas Günstigeres?=something cheaper | That's a bit expensive. Do you have something cheaper?
Nein,=no/aber=but/das hier=this one/ist gut.=is good
Na gut,=all right/*ich nehme es.=I'll take it/Ich habe=I have/kein=no/*Kleingeld.=small change
>Ein Wasser,=a water/bitte.=please
>Still,=still/bitte.=please | Still, please.
>Das ist=that's/teuer.=expensive | That's expensive.
>Ich nehme es.=I'll take it

@supermarket
twist: The mountain cheese is on offer if they buy half a kilo.
want: Ask where to find the eggs./Ask for lactose-free milk./That's a shame. You'd like some mountain cheese too./Two hundred grams.
Kann ich=can I/Ihnen=you/helfen?=help
Ja,=yes/wo=where/finde ich=do I find/die=the/*Eier?=eggs | Yes, where do I find the eggs?
*~Ganz hinten,=right at the back/neben=next to/dem Käse.=the cheese | Right at the back, next to the cheese.
Haben Sie=do you have/*laktosefreie=lactose-free/Milch?=milk
Die ist=it is/*leider=unfortunately/aus.=sold out/Morgen früh=tomorrow morning/kommt=comes/neue.=new milk | It's sold out, sorry. There'll be more tomorrow morning.
*~Schade.=that's a shame/Ich hätte=I would/auch gern=also like/etwas=some/*Bergkäse.=mountain cheese | That's a shame. I'd like some mountain cheese too.
*~Wie viel=how much/möchten Sie?=would you like
Zweihundert=two hundred/*Gramm,=grams/bitte.=please
>Die Eier?=the eggs
>Haben Sie=do you have/Milch?=milk
>Schade.=that's a shame
>Zweihundert=two hundred/Gramm.=grams

@clothes
want: A shirt. Ask if they have this in blue./Size M. Ask to try it on./It's too tight. Ask for a bigger size./Say you'll take it.
Hallo!=hello/Suchen Sie=are you looking for/etwas=something/Bestimmtes?=in particular | Hello! Are you looking for anything in particular?
Ja,=yes/ein=a/*Hemd.=shirt/Haben Sie=do you have/das=this/*in Blau?=in blue | Yes, a shirt. Do you have this in blue?
Welche=which/*Größe=size/haben Sie?=do you have
Größe M.=size M/Kann ich=can I/es=it/*anprobieren?=try on | Size M. Can I try it on?
Natürlich,=certainly/da drüben=over there/*links.=on the left
Es ist=it's/zu=too/*eng.=tight/Haben Sie=do you have/das auch=this also/*größer?=bigger | It's too tight. Do you have this in a bigger size?
Hier, bitte.=here you are/Das=that/*steht Ihnen=suits you/wirklich=really/gut!=well
Danke!=thank you/Ich nehme es.=I'll take it
>Ein Hemd.=a shirt
>Größe M.=size M | Size M.
>Es ist=it's/zu eng.=too tight | It's too tight.
>Ich nehme es.=I'll take it

@family
want: You have a brother and a sister./Two, a boy and a girl./Five and eight. Then ask if they have children too./Ask if they live nearby.
Hast du=do you have/eine=a/große=big/*Familie?=family
Ich habe=I have/einen=a/*Bruder=brother/und=and/eine=a/*Schwester.=sister
Hast du=do you have/*Kinder?=children
Zwei,=two/einen Jungen=a boy/und=and/ein=a/*Mädchen.=girl
Wie schön!=how lovely/*~Wie alt=how old/sind sie?=are they
Fünf=five/und=and/acht.=eight/Hast du=do you have/auch=too/Kinder?=children | Five and eight. Do you have children too?
Nein,=no/aber=but/viele=lots of/*Nichten=nieces/und=and/Neffen.=nephews | No, but lots of nieces and nephews.
Wohnen sie=do they live/*in der Nähe?=nearby
>Einen Bruder.=a brother
>Ja,=yes/zwei.=two
>Fünf=five/und=and/acht.=eight
>Wohnen sie=do they live/in der Nähe?=nearby

@work
want: You work in a school./You enjoy it but it's tiring. Ask what they do./That's hard! Ask when they have time off./You're off at the weekend.
Was=what/machst du=do you do/beruflich?=for work
*~Ich arbeite=I work/in einer=in a/*Schule.=school
Macht es=is it/dir=for you/Spaß?=fun | Do you enjoy it?
Ja,=yes/aber=but/es ist=it's/*anstrengend.=tiring/Und was=and what/machst du?=do you do | Yes, but it's tiring. And what do you do?
*~Ich koche=I cook/*jeden Abend=every evening/in einem=in a/Restaurant.=restaurant | I cook in a restaurant every evening.
Das ist=that's/hart!=hard/Wann=when/hast du=do you have/*frei?=time off | That's hard! When do you have time off?
Nur=only/*montags.=on Mondays
Ich habe=I have/*am Wochenende=at the weekend/frei.=time off | I'm off at the weekend.
>In einer=in a/Schule.=school
>Ja,=yes/sehr.=very much
>Das ist=that's/hart!=hard
>Ich=me/am Wochenende.=at the weekend

@weather
want: Yes, very! It's raining in London./You like the sun, but it's strong./They're right. Ask if it's windy in the evenings./Good. You'll go for a walk later.
Heute=today/ist es=it's/so=so/*heiß!=hot
Ja,=yes/sehr!=very/In London=in London/*regnet es.=it's raining | Yes, very! It's raining in London.
Hier=here/scheint=has been shining/seit Tagen=for days/die Sonne.=the sun | The sun's been shining here for days.
Ich mag=I like/die=the/*Sonne,=sun/aber=but/sie ist=it's/*stark.=strong | I like the sun, but it's strong.
Du brauchst=you need/einen=a/*Hut=hat/und=and/viel=lots of/Wasser.=water | You need a hat and lots of water.
Du hast recht.=you're right/Ist es=is it/abends=in the evenings/*windig?=windy | You're right. Is it windy in the evenings?
Ein bisschen.=a bit/Dann=then/wird es=it gets/*kühler.=cooler | A bit. It gets cooler then.
Gut.=good/Ich gehe=I'll go/später=later/*spazieren.=for a walk
>Sehr=very/heiß!=hot
>Ich mag=I like/die Sonne.=the sun
>Du hast recht.=you're right
>Ich gehe=I'm going/spazieren.=for a walk

@plans
Was=what/machst du=are you doing/morgen?=tomorrow
*~Noch nichts.=nothing yet/Wollen wir=shall we/*schwimmen=swimming/gehen?=go | Nothing yet. Shall we go swimming?
*~Am Vormittag=in the morning/arbeite ich.=I'm working/Und=and/*am Nachmittag?=in the afternoon | I'm working in the morning. How about the afternoon?
Perfekt.=perfect/Wo=where/*treffen wir uns?=shall we meet
Am=at the/*Marktplatz,=market square/um fünf.=at five | At the market square, at five.
Geht es=is it possible/auch=also/*etwas später?=slightly later | Can we make it a bit later?
Dann=then/um sechs.=at six
Super!=great/*~Bis morgen!=see you tomorrow
>Nichts.=nothing
>Wo=where/treffen wir uns?=shall we meet
>Etwas später?=a bit later
>Super,=great/abgemacht!=done

@beach
title: Hire a beach chair
goals: Get a beach chair/Say where you'd like it/Ask about the sea
want: Yes, for two people. Ask how much it is./Good. Right at the front, by the sea./OK. Ask if the water's warm./Say thanks. Ask where the showers are.
Guten Morgen!=good morning/Möchten Sie=would you like/einen=a/*Strandkorb?=beach chair | Good morning! Would you like a beach chair?
Ja,=yes/für=for/zwei Personen.=two people/Was=what/kostet der?=does it cost | Yes, for two people. How much is it?
Zwölf Euro=twelve euros/für=for/*den ganzen Tag.=all day | Twelve euros for the whole day.
Gut.=good/*~Ganz vorne,=right at the front/*am Meer,=by the sea/bitte.=please | Good. Right at the front, by the sea, please.
Die=the/*erste Reihe=front row/ist=is/leider=unfortunately/voll.=full | I'm afraid the front row is full.
Okay.=OK/Ist=is/das Wasser=the water/*warm?=warm
Nein,=no/ziemlich=quite/kalt!=cold/Und=and/Vorsicht,=watch out/*Quallen!=jellyfish | No, quite cold! And watch out for jellyfish!
Danke.=thank you/Wo sind=where are/die=the/*Duschen?=showers
>Ja,=yes/für zwei.=for two | Yes, for two.
>Ganz vorne,=right at the front/bitte.=please | Right at the front, please.
>Okay.=OK
>Wo sind=where are/die Duschen?=the showers

@invite
twist: Your mother-in-law is coming and she speaks very fast German.
Kommst du=will you come/*am Samstag=on Saturday/zum Essen?=for dinner
*~Sehr gern!=I'd love to/Was=what/soll ich=shall I/*mitbringen?=bring
Nichts,=nothing/nur=just/viel=lots of/*Hunger!=hunger | Nothing, just a big appetite!
Ich bringe=I'll bring/einen Nachtisch=a dessert/mit.=along/Um wie viel Uhr?=at what time
Um sieben.=at seven/Isst du=do you eat/alles?=everything | At seven. Do you eat everything?
Ich esse=I eat/kein Fleisch,=no meat/aber=but/*sonst=otherwise/alles.=everything | I don't eat meat, but I eat everything else.
Kein Problem.=no problem/*~Weißt du,=do you know/wo wir=where we/wohnen?=live
Nein.=no/*~Schickst du mir=will you send me/die=the/*Adresse?=address
>Sehr gern!=I'd love to
>Um wie viel Uhr?=at what time
>Ich esse=I eat/kein Fleisch.=no meat
>Wie ist=what is/die Adresse?=the address

@guest
want: Say thanks for the invitation. You've brought a present./What a lovely flat. Offer to help./A bit. It smells so good./You can't eat any more, but it was very tasty.
Willkommen!=welcome/*~Komm rein.=come in
Danke=thanks/für die=for the/*Einladung!=invitation/Das ist=this is/*für dich.=for you | Thanks for the invitation! This is for you.
Das wäre doch=that really would/nicht nötig=not have been/gewesen!=necessary/*~Setz dich.=sit down
Was für eine=what a/schöne=lovely/*Wohnung!=flat/Kann ich=can I/*helfen?=help | What a lovely flat! Can I help?
Nein, nein.=no, no/Hast du=do you have/Hunger?=hunger
Ein bisschen.=a bit/*~Es riecht=it smells/so gut!=so good | A bit. It smells so good!
Nimm=take/doch=do/noch etwas!=some more | Do have some more!
*~Ich kann nicht mehr,=I can't eat any more/aber=but/es war=it was/sehr lecker.=very tasty
>Danke=thanks/für die=for the/Einladung!=invitation | Thanks for the invitation!
>Schöne=lovely/Wohnung!=flat | Lovely flat!
>Ein bisschen.=a bit
>Ich kann nicht mehr.=I can't eat any more

@nameday
title: Go to a birthday party
can: wish someone a happy birthday
role: a delighted host whose birthday it is, using the friendly you
goals: Wish them well/Give them a present/Talk about your own birthday
want: Wish them a happy birthday. You have a present./Yes, a glass of sparkling wine. Ask how many people are coming./Great! You usually only celebrate with your family./In May. You'll have a party too.
Komm rein!=come in/Ich habe=I have/heute=today/Geburtstag.=birthday | Come in! It's my birthday today.
*~Alles Gute=all the best/zum=for your/*Geburtstag!=birthday/Ich habe=I have/ein=a/*Geschenk=present/für dich.=for you | Happy birthday! I have a present for you.
Danke!=thank you/Möchtest du=would you like/etwas=something/trinken?=to drink | Thank you! Would you like something to drink?
Ja,=yes/ein Glas=a glass of/*Sekt.=sparkling wine/Wie viele=how many/*Leute=people/kommen?=are coming | Yes, a glass of sparkling wine. How many people are coming?
Die ganze=the whole/Nachbarschaft!=neighbourhood
Toll!=great/*~Ich feiere=I celebrate/meistens=usually/nur=only/mit der=with the/Familie.=family | Great! I usually only celebrate with my family.
Wann=when/hast du=do you have/Geburtstag?=birthday | When's your birthday?
*~Im Mai.=in May/Dann=then/mache ich=I'll have/auch=too/eine=a/*Party!=party | In May. I'll have a party too!
>Alles Gute!=all the best | All the best!
>Ein Glas=a glass of/Sekt.=sparkling wine | A glass of sparkling wine.
>Toll!=great | Great!
>Im Mai.=in May

@late
Hi,=hi/wo=where/bist du?=are you
*~Tut mir leid,=sorry/ich komme=I'm coming/*zu spät.=too late/Ich habe=I have/den Bus=the bus/*verpasst.=missed
Wie lange=how long/brauchst du=do you need/noch?=still | How much longer will you be?
Etwa=about/*eine halbe Stunde.=half an hour/Ich nehme=I'm taking/ein=a/*Taxi.=taxi
Soll ich=shall I/dir=you/etwas=something/*bestellen?=order
Ja,=yes/ein Bier.=a beer/*~Warte nicht=don't wait/auf mich.=for me
Okay,=OK/kein Stress.=no stress | OK, no stress.
Ich bin=I'm/*gleich da!=nearly there | I'm nearly there!
>Ich komme=I'm coming/zu spät.=too late
>Eine halbe Stunde.=half an hour
>Ein Bier.=a beer
>Ich bin=I'm/gleich da!=nearly there

@lost
want: You lost your bag./On the train, an hour ago./Your wallet and your phone./Small and black. Ask them to ring if they find it.
Guten Morgen.=good morning/Was ist=what has/passiert?=happened
Ich habe=I have/meine=my/*Tasche=bag/*verloren.=lost
Wo=where/hatten Sie=did you have/sie=it/zuletzt?=last
*~Im Zug,=on the train/*vor einer Stunde.=one hour ago
Was war=what was/drin?=in it
Meine=my/*Geldbörse=wallet/und=and/mein=my/*Handy.=phone
Welche=which/*Farbe=colour/hat sie?=does it have
Klein=small/und=and/*schwarz.=black/Rufen Sie=will you ring/mich an,=me/wenn Sie=if you/sie=it/finden?=find | Small and black. Will you ring me if you find it?
>Ich habe=I have/meine Tasche=my bag/verloren.=lost
>Im Zug.=on the train
>Meine=my/Geldbörse.=wallet
>Schwarz.=black

@doctor
role: a calm doctor in a small village surgery
want: You've had stomach ache since yesterday./Yes, once. And you feel dizzy./No, but you're allergic to penicillin./Ask if you need to come back.
Kommen Sie=come/rein.=in/Was=what/fehlt Ihnen?=is wrong with you
Ich habe=I've had/*seit gestern=since yesterday/*Bauchschmerzen.=stomach ache | I've had stomach ache since yesterday.
Mussten Sie=did you have to/sich übergeben?=be sick
Ja,=yes/*einmal.=once/Und=and/mir ist=I feel/*schwindlig.=dizzy | Yes, once. And I feel dizzy.
Nehmen Sie=do you take/*Medikamente?=medicines | Do you take any medicines?
Nein,=no/aber=but/ich bin=I'm/*allergisch=allergic/gegen=to/*Penicillin.=penicillin
Ruhen Sie sich aus=rest/und=and/trinken Sie=drink/viel Wasser.=lots of water | Rest and drink lots of water.
Muss ich=do I have to/*noch mal=again/kommen?=come
>Ich habe=I have/Bauchschmerzen.=stomach ache | I have stomach ache.
>Einmal.=once
>Nein,=no/keine.=none | No, none.
>Vielen Dank.=thank you very much | Thank you very much.

@breakdown
twist: Your van is on the other side of town, so ask if they're somewhere safe.
want: Your car won't start./On the road to the lake./You don't know. You can hear a noise./Say thanks. You'll wait for them here.
*Pannendienst,=breakdown service/guten Tag.=hello
Guten Tag.=hello/Mein Auto=my car/*springt nicht an.=won't start | Hello. My car won't start.
Wo=where/sind Sie=are you/gerade?=right now | Where are you right now?
Auf der=on the/*Straße=road/zum=to the/*See.=lake | On the road to the lake.
Ist es=is it/die=the/*Batterie?=battery
*~Ich weiß es nicht.=I don't know/Ich höre=I can hear/ein=a/*Geräusch.=noise
Wir sind=we'll be/in einer=in a/halben Stunde=half hour/da.=there
Danke.=thank you/*~Ich warte=I'll wait/hier=here/auf Sie.=for you
>Ich brauche=I need/Hilfe.=help
>Am See.=by the lake | By the lake.
>Ich weiß es nicht.=I don't know
>Ich warte=I'll wait/hier.=here
`;
